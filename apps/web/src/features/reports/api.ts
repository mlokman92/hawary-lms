import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import type { Enums, Tables } from '@hawary/shared'
import { supabase } from '@/lib/supabase'
import { translate, type TKey } from '@/lib/i18n'
import type { Tone } from '@/lib/tone'

/**
 * Report checks — the data layer for both surfaces.
 *
 * Writes go through four RPCs and never through PostgREST: clients have no DML
 * on any of the three tables, because assignment has to be fair and a status
 * change has to be the same statement as the timeline entry and the
 * notification that reports it. Reads split: the staff queue is a plain select
 * (staff can read `students` and `courses`), but a single thread is an RPC,
 * because it carries the checker's name and a student cannot read `instructors`
 * at all — the same reason `get_my_appointments` exists.
 * Full note: docs/report-checks.md
 */

export type ReportSubmission = Tables<'report_submissions'>
export type ReportStatus = Enums<'report_status'>
export type ReportEventKind = Enums<'report_event_kind'>

/**
 * A part of the LPKC, in the order they are produced. A course says which
 * parts it is taking (`courses.lpkc_stages`, an admin's setting) and every
 * thread is one of them, so a student can have a report and its slides being
 * checked side by side. Not `ReportStage` below, which is where one thread sits
 * in the checking queue (docs/report-checks.md → "The parts of an LPKC").
 */
export type LpkcStage = Enums<'lpkc_stage'>
export const LPKC_STAGES: LpkcStage[] = ['summary', 'report', 'slide']
export const LPKC_STAGE_LABEL: Record<LpkcStage, TKey> = {
  summary: 'courses.lpkc_stage.summary',
  report: 'courses.lpkc_stage.report',
  slide: 'courses.lpkc_stage.slide',
}

/**
 * The files a student may send on each part, by extension — the same lists
 * `app.assert_lpkc_files` enforces on every door. The summary takes none; a
 * PDF is either a report or exported slides, so the part decides which. The
 * report takes one document per send (`max`), so it cannot carry the slides
 * or the summary along with it. `label` is product names, the same in both
 * languages.
 */
export const LPKC_FILE_TYPES: Record<
  LpkcStage,
  { exts: readonly string[]; label: string; max?: number }
> = {
  summary: { exts: [], label: '' },
  report: { exts: ['pdf', 'doc', 'docx'], label: 'PDF / Word', max: 1 },
  slide: { exts: ['pptx', 'ppt', 'pdf'], label: 'PowerPoint / PDF' },
}

/**
 * What staff read a report as. In an academy with a system admin everything
 * still `in_review` reads `moderating`; elsewhere it stays `in_review`, the
 * checker's turn. A reading, not a column: the student's own copy of the report
 * never carries it, and `stage` equals `status` for them
 * (docs/report-checks.md → "Stages staff see").
 */
export type ReportStage = ReportStatus | 'moderating'

/**
 * The report and the slides are sent once; a summary can be sent again, which
 * puts it back to `in_review`. The academy's reply (the corrected copy and
 * the trainer's message) makes it `changes_requested`, read as "Correction
 * complete"; a student's reply moves nothing. Nothing is approved any more:
 * `approved` and `submitted` are no longer written and are here for rows and
 * timeline entries from before.
 */
export const REPORT_STATUS: Record<
  ReportStage,
  { labelKey: TKey; tone: Tone }
> = {
  submitted: { labelKey: 'report.status.submitted', tone: 'info' },
  in_review: { labelKey: 'report.status.in_review', tone: 'warning' },
  moderating: { labelKey: 'report.status.moderating', tone: 'info' },
  changes_requested: {
    labelKey: 'report.status.changes_requested',
    tone: 'positive',
  },
  approved: { labelKey: 'report.status.approved', tone: 'positive' },
}

/** Waiting on whoever checks it. The trainer dashboard's whole question. */
export const AWAITING_CHECKER: ReportStatus[] = ['submitted', 'in_review']

/** How many are waiting on the checking side, whatever stage they are at. */
export function awaitingChecker(
  counts: Record<ReportStage, number> | undefined,
): number {
  if (!counts) return 0
  return counts.submitted + counts.in_review + counts.moderating
}

/**
 * The stage that is this reader's to act on: an admin's (a Director's and the
 * system admin's with them) is the reports still being moderated; a trainer's
 * is `in_review`, which only an academy with no system admin has — where there
 * is one, the trainer's reply goes out with the corrected copy. It is what the
 * sidebar counts. The counts themselves come through RLS, so a trainer's is of
 * the reports assigned to them and an admin's is of the academy's.
 */
export function deskStage(role: string | null | undefined): ReportStage {
  return role === 'admin' ? 'moderating' : 'in_review'
}

/** The stage a row is read as; the plain status where the server gave none. */
export function stageOf(r: {
  status: ReportStatus
  report_stage?: string | null
}): ReportStage {
  return (r.report_stage as ReportStage | null | undefined) ?? r.status
}

export type ReportRow = ReportSubmission & {
  /** The computed column: only on rows selected with `report_stage`. */
  report_stage?: string | null
  students: {
    id: string
    full_name: string | null
    student_no: string | null
    email: string | null
  } | null
  courses: { id: string; title: string; code: string | null } | null
  instructors: { id: string; full_name: string | null } | null
}

/** One entry in the thread. Shaped by `get_report`, not by the table. */
export type ReportEvent = {
  id: string
  kind: ReportEventKind
  body: string | null
  to_status: ReportStatus | null
  version: number | null
  actor_id: string | null
  actor_name: string | null
  actor_role: 'student' | 'instructor' | 'admin' | 'system'
  created_at: string
  files: ReportFile[]
  /**
   * The "Hawary Academy LMS" copy the checker starts from. A student's thread
   * carries it only once their checker has answered it (the server decides).
   */
  staff_only?: boolean
}

export type ReportFile = {
  id: string
  file_name: string
  mime_type: string | null
  size_bytes: number | null
}

/** The whole thread, as `get_report` projects it. */
export type ReportThread = {
  id: string
  academy_id: string
  lpkc_stage: LpkcStage
  title: string
  /** Asked for on the summary only; null on every other part. */
  introduction: string | null
  objectives: string | null
  problem_statement: string | null
  status: ReportStatus
  /** What staff read it as. Equal to `status` in a student's copy. */
  stage: ReportStage
  version: number
  auto_assigned: boolean
  submitted_at: string
  reviewed_at: string | null
  approved_at: string | null
  /** What the reader may do, decided by the server so it cannot drift. */
  my_role: 'student' | 'instructor' | 'admin'
  student: {
    id: string
    full_name: string | null
    student_no: string | null
    email: string | null
    phone: string | null
  }
  course: { id: string; title: string; code: string | null }
  instructor: {
    id: string
    full_name: string | null
    avatar_url: string | null
    email: string | null
  } | null
  events: ReportEvent[]
}

/** One of the student's own threads, as the learner's list carries it. */
export type MyReport = {
  id: string
  lpkc_stage: LpkcStage
  title: string
  introduction: string | null
  objectives: string | null
  problem_statement: string | null
  status: ReportStatus
  version: number
  submitted_at: string
  reviewed_at: string | null
  instructor_name: string | null
  last_at: string
}

/**
 * One part of the LPKC on one course: what the student has sent for it, if
 * anything. `is_open` is whether the course is taking it — a part that has
 * since been closed stays listed while the student has a thread on it.
 */
export type MyReportStage = {
  stage: LpkcStage
  is_open: boolean
  report: MyReport | null
}

/** One course on the learner's list, and the parts of the LPKC under it. */
export type MyReportRow = {
  course_id: string
  course_title: string
  course_code: string | null
  /**
   * The single report a course had before there were parts. Kept for the
   * mobile screens, which still list one per course; the web reads `stages`.
   */
  report: MyReport | null
  stages: MyReportStage[]
}

/** What a send is aimed at: one part of the LPKC on one course. */
export type ReportTarget = {
  courseId: string
  courseTitle: string
  stage: LpkcStage
  report: MyReport | null
  /** The project's title from another part, to start a new one from. */
  titleHint: string
  /**
   * The slides wait for the report: a student with no LPKC report on this
   * course cannot send slides yet (`app.submit_report_impl` refuses it too).
   */
  needsReport: boolean
}

/** Every (course, part) a student can see, in list order. */
export function reportTargets(courses: MyReportRow[]): ReportTarget[] {
  return courses.flatMap((c) => {
    const titleHint = c.stages.find((s) => s.report)?.report?.title ?? ''
    const hasReport = c.stages.some((s) => s.stage === 'report' && !!s.report)
    return c.stages.map((s) => ({
      courseId: c.course_id,
      courseTitle: c.course_title,
      stage: s.stage,
      report: s.report,
      titleHint,
      needsReport: s.stage === 'slide' && !hasReport,
    }))
  })
}

/**
 * A summary can be sent again once the student has made their correction, at
 * any status but approved; the report and the slides are sent once
 * (`app.submit_report_impl`). What the send dialog opens on for that, or null
 * when this thread takes no more versions.
 */
export function resendTarget(r: ReportThread): ReportTarget | null {
  if (
    r.my_role !== 'student' ||
    r.lpkc_stage !== 'summary' ||
    r.status === 'approved'
  ) {
    return null
  }
  return {
    courseId: r.course.id,
    courseTitle: r.course.title,
    stage: r.lpkc_stage,
    report: {
      id: r.id,
      lpkc_stage: r.lpkc_stage,
      title: r.title,
      introduction: r.introduction,
      objectives: r.objectives,
      problem_statement: r.problem_statement,
      status: r.status,
      version: r.version,
      submitted_at: r.submitted_at,
      reviewed_at: r.reviewed_at,
      instructor_name: r.instructor?.full_name ?? null,
      last_at: r.submitted_at,
    },
    titleHint: r.title,
    needsReport: false,
  }
}

export type MyReports = { is_open: boolean; courses: MyReportRow[] }

/** A file that has been uploaded but not yet attached to a thread. */
export type PendingFile = {
  path: string
  name: string
  mime: string
  size: number
}

export const REPORT_PAGE_SIZE = 50

export type ReportFilters = {
  status: ReportStage | 'all'
  /** Which part of the LPKC. Left out, or 'all', is every part. */
  part?: LpkcStage | 'all'
  /** One course's reports. Left out, or 'all', is every course. */
  course?: string | 'all'
  /**
   * Leave out the reports still being moderated. What `/lpkc` lists for a
   * trainer, whose turn those have not reached — a choice of what to show, not
   * a boundary: the rows are theirs under RLS either way.
   */
  hideModerating?: boolean
  /**
   * 'waiting' (the default): longest since it was sent first. 'stage': by
   * stage — moderating, being checked, correction complete —
   * and within one, longest since anything changed first.
   */
  order?: 'waiting' | 'stage'
  /** Matched against the student's name, through an inner embed. */
  search: string
}

// ---------------------------------------------------------------------------
// Keys
// ---------------------------------------------------------------------------

const queueKey = (a: string | null, f: ReportFilters, page: number) =>
  [
    'reports',
    a,
    'queue',
    f.status,
    f.part ?? 'all',
    f.course ?? 'all',
    f.hideModerating ?? false,
    f.order ?? 'waiting',
    f.search,
    page,
  ] as const
const countsKey = (a: string | null) => ['reports', a, 'counts'] as const
const courseCountsKey = (a: string | null) =>
  ['reports', a, 'course-part-counts'] as const
const threadKey = (id: string | null) => ['report', id] as const
const mineKey = (a: string | null) => ['reports', a, 'mine'] as const
const poolKey = (a: string | null) => ['report-pool', a] as const

/**
 * One place a report write invalidates everything that counts reports. Six
 * lists read the same rows, and a comment that moves a status has to move the
 * tile above it, the queue behind it and both dashboards.
 */
function invalidateReports(
  qc: ReturnType<typeof useQueryClient>,
  academyId: string | null,
  reportId?: string | null,
) {
  void qc.invalidateQueries({ queryKey: ['reports', academyId] })
  if (reportId) void qc.invalidateQueries({ queryKey: threadKey(reportId) })
}

// ---------------------------------------------------------------------------
// Staff — the queue
// ---------------------------------------------------------------------------

/**
 * Paged on the server from the start rather than when it hurts. One report per
 * (student, course) means this table's ceiling is the enrolment count — already
 * 677 here — and PostgREST silently caps a request at the project maximum, so a
 * queue that stops at row 1000 would be a queue that lies.
 *
 * `id` is the final tie-break on every ordering: reports genuinely share a
 * `submitted_at` (a whole cohort uploads the night before a deadline), and
 * OFFSET paging over a non-unique sort repeats one row and skips another.
 */
export function useReportQueue(
  academyId: string | null,
  filters: ReportFilters,
  page: number,
) {
  return useQuery({
    queryKey: queueKey(academyId, filters, page),
    enabled: !!academyId,
    // Without this a page turn blanks the table through the empty state and
    // back, which reads as an error rather than as a page turn.
    placeholderData: keepPreviousData,
    queryFn: async () => {
      const from = page * REPORT_PAGE_SIZE
      const search = filters.search.trim()

      // `!inner` on students so the name filter can be expressed at all —
      // PostgREST cannot filter on a left-joined embed. Reports always have a
      // student, so the inner join changes no result.
      let q = supabase
        .from('report_submissions')
        .select(
          `*,
           report_stage,
           students!inner(id, full_name, student_no, email),
           courses(id, title, code),
           instructors(id, full_name)`,
          { count: 'exact' },
        )
        .eq('academy_id', academyId!)

      // Moderating is a reading of the thread, so it filters on the computed
      // column; the stored statuses stay on the indexed column.
      if (filters.status === 'moderating') {
        q = q.filter('report_stage', 'eq', filters.status)
      } else if (filters.status !== 'all') {
        q = q.eq('status', filters.status)
      }
      if (filters.part && filters.part !== 'all') {
        q = q.eq('lpkc_stage', filters.part)
      }
      if (filters.course && filters.course !== 'all') {
        q = q.eq('course_id', filters.course)
      }
      if (filters.hideModerating) {
        q = q.filter('report_stage', 'neq', 'moderating')
      }
      // Each word on its own: names are stored as "AMUTHA A/P SELLAN", so
      // "Amutha Sellan" has to match both words, not the phrase. `%`, `_` and
      // `,` would be read as patterns or as PostgREST syntax, so they go.
      for (const word of search.split(/\s+/)) {
        const w = word.replace(/[%_,()]/g, '')
        if (w) q = q.ilike('students.full_name', `%${w}%`)
      }

      // Oldest first either way: a queue is answered from the top. By stage,
      // `report_stage_rank` is a computed column like `report_stage`, so the
      // server sorts and pages on it; `updated_at` moves whenever the report
      // itself does (a send, a reply, a decision, a handover).
      q =
        filters.order === 'stage'
          ? q
              .order('report_stage_rank', { ascending: true })
              .order('updated_at', { ascending: true })
          : q.order('submitted_at', { ascending: true })

      const { data, error, count } = await q
        .order('id', { ascending: true })
        .range(from, from + REPORT_PAGE_SIZE - 1)

      if (error) throw error
      return {
        rows: (data ?? []) as unknown as ReportRow[],
        total: count ?? 0,
      }
    },
  })
}

/**
 * The four tiles. Their own call, because a page of 50 cannot answer "how many
 * are waiting" and a tile derived from the page would answer a different
 * question than the one it is labelled with.
 */
export function useReportCounts(academyId: string | null) {
  return useQuery({
    queryKey: countsKey(academyId),
    enabled: !!academyId,
    queryFn: async () => {
      const { data, error } = await supabase.rpc('report_stage_counts', {
        _academy_id: academyId!,
      })
      if (error) throw error
      const out: Record<ReportStage, number> = {
        submitted: 0,
        in_review: 0,
        moderating: 0,
        changes_requested: 0,
        approved: 0,
      }
      for (const r of data ?? []) {
        if (r.stage in out) out[r.stage as ReportStage] = Number(r.n)
      }
      return out
    },
  })
}

/** How many reports sit at each stage, for each part of the LPKC. */
export type ReportPartCounts = Record<LpkcStage, Record<ReportStage, number>>

/** One row of `report_course_part_counts`: a course, a part, a stage. */
export type ReportCourseCount = {
  course_id: string
  course_title: string
  part: LpkcStage
  stage: ReportStage
  n: number
}

/**
 * The same counts as the tiles', split by part and by course. `/lpkc` filters
 * on a course, a part and a stage at once, so a card has to count within the
 * course and the status that are picked — one grid answers all three, and no
 * number can then disagree with the list under it. The course select is filled
 * from the same rows, so it offers only the courses this reader has reports in.
 */
export function useReportCourseCounts(academyId: string | null) {
  return useQuery({
    queryKey: courseCountsKey(academyId),
    enabled: !!academyId,
    queryFn: async () => {
      const { data, error } = await supabase.rpc('report_course_part_counts', {
        _academy_id: academyId!,
      })
      if (error) throw error
      return (data ?? []).map((r) => ({
        ...r,
        stage: r.stage as ReportStage,
        n: Number(r.n),
      })) as ReportCourseCount[]
    },
  })
}

/** The rows of one course, or of every course, folded into a part × stage grid. */
export function partCountsOf(
  rows: ReportCourseCount[] | undefined,
  course: string | 'all',
): ReportPartCounts {
  const none = (): Record<ReportStage, number> => ({
    submitted: 0,
    in_review: 0,
    moderating: 0,
    changes_requested: 0,
    approved: 0,
  })
  const out: ReportPartCounts = {
    summary: none(),
    report: none(),
    slide: none(),
  }
  for (const r of rows ?? []) {
    if (course !== 'all' && r.course_id !== course) continue
    const row = out[r.part]
    if (row && r.stage in row) row[r.stage] += r.n
  }
  return out
}

/**
 * What is waiting on this trainer, for their dashboard. A display narrowing,
 * not a boundary — RLS already limits a trainer to the reports assigned to
 * them; this narrows an admin's academy-wide view to their own desk.
 */
export function useMyReportQueue(
  academyId: string | null,
  instructorId: string | null,
  limit = 5,
  /** Leave out what is still being moderated — see `ReportFilters`. */
  hideModerating = false,
) {
  return useQuery({
    queryKey: [
      'reports',
      academyId,
      'mine-to-check',
      instructorId,
      limit,
      hideModerating,
    ] as const,
    enabled: !!academyId && !!instructorId,
    queryFn: async () => {
      let q = supabase
        .from('report_submissions')
        .select(
          `*,
           report_stage,
           students(id, full_name, student_no, email),
           courses(id, title, code),
           instructors(id, full_name)`,
        )
        .eq('academy_id', academyId!)
        .eq('instructor_id', instructorId!)
        .in('status', AWAITING_CHECKER)
      if (hideModerating) q = q.filter('report_stage', 'neq', 'moderating')

      const { data, error } = await q
        .order('submitted_at', { ascending: true })
        .order('id', { ascending: true })
        .limit(limit)
      if (error) throw error
      return (data ?? []) as unknown as ReportRow[]
    },
  })
}

// ---------------------------------------------------------------------------
// The thread — both surfaces
// ---------------------------------------------------------------------------

export function useReport(reportId: string | null) {
  return useQuery({
    queryKey: threadKey(reportId),
    enabled: !!reportId,
    queryFn: async () => {
      const { data, error } = await supabase.rpc('get_report', {
        _report_id: reportId!,
      })
      if (error) throw error
      return data as unknown as ReportThread
    },
  })
}

// ---------------------------------------------------------------------------
// Learner
// ---------------------------------------------------------------------------

/**
 * Keyed on enrolments, not on reports: a course with nothing submitted is a row
 * with a Submit button, not an absence the student has to interpret.
 * `is_open` is false when the academy has nobody in the checking rota — the
 * pool IS the switch, so there is no setting to read.
 */
export function useMyReports(academyId: string | null) {
  return useQuery({
    queryKey: mineKey(academyId),
    enabled: !!academyId,
    queryFn: async () => {
      const { data, error } = await supabase.rpc('my_reports', {
        _academy_id: academyId!,
      })
      if (error) throw error
      return data as unknown as MyReports
    },
  })
}

// ---------------------------------------------------------------------------
// Uploads
// ---------------------------------------------------------------------------

type UploadResponse = {
  ok?: boolean
  path?: string
  file_name?: string
  mime_type?: string
  size_bytes?: number
  error?: string
  code?: string
}

/**
 * Upload one document into the private `student-reports` bucket and get back
 * what `submit_report` needs. The path is not a grant: it is checked against
 * the caller's own upload prefix again inside the RPC.
 *
 * A student's own upload is the reason `upload-media` grew a member branch —
 * every other bucket it serves is staff-only.
 */
export async function uploadReportFile(
  academyId: string,
  file: File,
): Promise<PendingFile> {
  const body = new FormData()
  body.append('file', file)
  body.append('bucket', 'student-reports')
  body.append('academy_id', academyId)

  const { data, error } = await supabase.functions.invoke<UploadResponse>(
    'upload-media',
    { body },
  )
  if (error) {
    // FunctionsHttpError keeps the JSON body on `context`; surface the real
    // reason (unsupported type, too large, wrong account) not "failed".
    const ctx = (error as { context?: Response }).context
    const detail = ctx?.json
      ? ((await ctx.json().catch(() => null)) as UploadResponse | null)
      : null
    throw new Error(detail?.error ?? translate('upload.failed'))
  }
  if (!data?.path) throw new Error(data?.error ?? translate('upload.failed'))

  return {
    path: data.path,
    // The name as it was picked, not as the server read it back: a phone's
    // upload percent-encodes the filename in transit ("My%20report.pdf").
    name: file.name || data.file_name || 'document',
    mime: data.mime_type ?? file.type,
    size: data.size_bytes ?? file.size,
  }
}

/**
 * A short-lived signed URL for one file on a thread.
 *
 * Minted per click rather than held on the row: the URL is the only thing
 * between a private bucket and the open internet, and this bucket holds
 * somebody's unfinished coursework, so it is worth nothing 60 seconds later.
 */
export async function reportFileUrl(
  fileId: string,
  download = false,
): Promise<string> {
  const { data, error } = await supabase.functions.invoke<{
    url?: string
    error?: string
  }>('report-url', { body: { file_id: fileId, download } })
  if (error) throw error
  if (!data?.url) throw new Error(data?.error ?? translate('report.no_url'))
  return data.url
}

// ---------------------------------------------------------------------------
// Writes — and the email that follows each one
// ---------------------------------------------------------------------------

/**
 * Every write is followed by a second call to `send-report-notice`, which is
 * told the report and the EVENT and works out the rest for itself. Its failure
 * is never thrown: the row has already committed, and the in-app notification
 * went out in the same transaction as it, so a missing email is a missing
 * email, not a missing comment.
 */
async function notify(reportId: string, eventId: string | null) {
  if (!eventId) return
  try {
    await supabase.functions.invoke('send-report-notice', {
      body: {
        report_id: reportId,
        event_id: eventId,
        origin: window.location.origin,
      },
    })
  } catch {
    // Deliberately silent. See above.
  }
}

/**
 * Submit, or submit a summary again. The same RPC either way: a resubmission is
 * not a new thread, it is the next version of one, and the checker who asked for
 * the changes is the person who should see them.
 */
export function useSubmitReport(academyId: string | null) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (input: {
      courseId: string
      /**
       * Which part this is. Left out by a screen that does not know about
       * parts yet, and the server then carries on with whatever the student
       * has open — and asks for the summary's fields, as it always did.
       */
      stage?: LpkcStage
      title: string
      introduction: string
      objectives: string
      problemStatement: string
      files: PendingFile[]
    }) => {
      const args = {
        _academy_id: academyId!,
        _course_id: input.courseId,
        _title: input.title,
        _introduction: input.introduction,
        _objectives: input.objectives,
        _problem_statement: input.problemStatement,
        _files: input.files,
      }
      const { data, error } = await supabase.rpc(
        'submit_report',
        input.stage ? { ...args, _stage: input.stage } : args,
      )
      if (error) throw error
      const res = data as unknown as {
        id: string
        version: number
        is_new: boolean
      }
      // The submitted event is the last one on the thread; read it back rather
      // than have the RPC return a second id it does not otherwise need.
      const { data: ev } = await supabase
        .from('report_events')
        .select('id')
        .eq('report_id', res.id)
        .eq('kind', 'submitted')
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle()
      await notify(res.id, ev?.id ?? null)
      return res
    },
    onSuccess: (res) => invalidateReports(qc, academyId, res.id),
  })
}

/**
 * Fill in the introduction, objectives or problem statement a report was sent
 * without. The server only writes a field that is still empty and moves
 * nothing else, so a blank argument is "leave it" and this is not a reply.
 */
export function useSetReportBrief(academyId: string | null) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (input: {
      reportId: string
      introduction?: string
      objectives?: string
      problemStatement?: string
    }) => {
      const { error } = await supabase.rpc('set_report_brief', {
        _report_id: input.reportId,
        _introduction: input.introduction?.trim() || undefined,
        _objectives: input.objectives?.trim() || undefined,
        _problem_statement: input.problemStatement?.trim() || undefined,
      })
      if (error) throw error
    },
    onSuccess: (_res, input) =>
      invalidateReports(qc, academyId, input.reportId),
  })
}

/**
 * Say something. The server moves the status by itself — the academy's reply
 * makes it "correction complete", a student's moves nothing — so the clients
 * pass no `toStatus` (the server refuses `approved`, and drops a student's).
 */
export function useCommentOnReport(academyId: string | null) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (input: {
      reportId: string
      body: string
      toStatus?: ReportStatus | null
      files?: PendingFile[]
    }) => {
      const { data, error } = await supabase.rpc('comment_on_report', {
        _report_id: input.reportId,
        _body: input.body,
        _to_status: input.toStatus ?? undefined,
        _files: input.files?.length ? input.files : undefined,
      })
      if (error) throw error
      const res = data as unknown as { id: string; status: ReportStatus }
      await notify(input.reportId, res.id)
      return res
    },
    onSuccess: (_res, input) =>
      invalidateReports(qc, academyId, input.reportId),
  })
}

/**
 * Hand a report to somebody else. `instructorId` null means the rota decides,
 * excluding whoever holds it now — reassigning a report to its current holder
 * is not a handover, and the server says so.
 */
export function useReassignReport(academyId: string | null) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (input: {
      reportId: string
      instructorId?: string | null
    }) => {
      const { data, error } = await supabase.rpc('reassign_report', {
        _report_id: input.reportId,
        _instructor_id: input.instructorId ?? undefined,
      })
      if (error) throw error
      const res = data as unknown as { id: string; instructor_id: string }
      const { data: ev } = await supabase
        .from('report_events')
        .select('id')
        .eq('report_id', input.reportId)
        .eq('kind', 'assigned')
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle()
      await notify(input.reportId, ev?.id ?? null)
      return res
    },
    onSuccess: (_res, input) =>
      invalidateReports(qc, academyId, input.reportId),
  })
}

// ---------------------------------------------------------------------------
// The pool — who checks reports
// ---------------------------------------------------------------------------

export type ReportChecker = {
  id: string
  full_name: string | null
  status: string
  is_report_checker: boolean
}

export function useReportPool(academyId: string | null) {
  return useQuery({
    queryKey: poolKey(academyId),
    enabled: !!academyId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('instructors')
        .select('id, full_name, status, is_report_checker')
        .eq('academy_id', academyId!)
        .is('archived_at', null)
        .order('full_name')
      if (error) throw error
      return (data ?? []) as ReportChecker[]
    },
  })
}

/** Optimistic: a switch that waits for a round trip before moving reads as
 *  broken. Same treatment as `useSetInstructorBookable`. */
export function useSetReportChecker(academyId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (input: { id: string; is_report_checker: boolean }) => {
      const { error } = await supabase
        .from('instructors')
        .update({ is_report_checker: input.is_report_checker })
        .eq('id', input.id)
      if (error) throw error
    },
    onMutate: async (input) => {
      await qc.cancelQueries({ queryKey: poolKey(academyId) })
      const previous = qc.getQueryData<ReportChecker[]>(poolKey(academyId))
      qc.setQueryData<ReportChecker[]>(poolKey(academyId), (rows) =>
        (rows ?? []).map((r) =>
          r.id === input.id
            ? { ...r, is_report_checker: input.is_report_checker }
            : r,
        ),
      )
      return { previous }
    },
    onError: (_e, _v, ctx) => {
      if (ctx?.previous) qc.setQueryData(poolKey(academyId), ctx.previous)
    },
    onSettled: () => {
      void qc.invalidateQueries({ queryKey: poolKey(academyId) })
      void qc.invalidateQueries({ queryKey: ['instructors', academyId] })
    },
  })
}
