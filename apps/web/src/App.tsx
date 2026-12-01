import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useParams,
} from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './lib/query'
import { ThemeProvider } from './lib/theme'
import { LanguageProvider } from './lib/i18n'
import { TooltipProvider } from './components/ui/tooltip'
import { AuthProvider } from './lib/auth'
import { AcademyProvider } from './lib/academy'
import { ProtectedRoute } from './components/ProtectedRoute'
import { PendingInviteRedirect } from './components/PendingInviteRedirect'
import { BuildRefresh } from './components/BuildRefresh'
import { AppShell } from './components/AppShell'
import { AdminRoute } from './components/AdminRoute'
import { DirectorRoute } from './components/DirectorRoute'
import { AnalyticsRoute } from './components/AnalyticsRoute'
import { StudentShell } from './components/StudentShell'
import { LearnDashboardPage } from './pages/learn/LearnDashboardPage'
import { LearnHomePage } from './pages/learn/LearnHomePage'
import { LearnWorkPage } from './pages/learn/LearnWorkPage'
import { LearnTaskListPage } from './pages/learn/LearnTaskListPage'
import { LearnCoursePage } from './pages/learn/LearnCoursePage'
import { LearnNotePage } from './pages/learn/LearnNotePage'
import { LearnAssignmentPage } from './pages/learn/LearnAssignmentPage'
import { LearnAssessmentPage } from './pages/learn/LearnAssessmentPage'
import { LearnBillingPage } from './pages/learn/LearnBillingPage'
import { LearnInvoicePage } from './pages/learn/LearnInvoicePage'
import { LearnProfilePage } from './pages/learn/LearnProfilePage'
import { LearnAppointmentsPage } from './pages/learn/LearnAppointmentsPage'
import { LearnReportsPage } from './pages/learn/LearnReportsPage'
import { LearnReportPage } from './pages/learn/LearnReportPage'
import { LearnOfferLetterPage } from './pages/learn/LearnOfferLetterPage'
import { LearnIcCopyPage } from './pages/learn/LearnIcCopyPage'
import { LearnEmploymentLetterPage } from './pages/learn/LearnEmploymentLetterPage'
import { LearnKwspPage } from './pages/learn/LearnKwspPage'
import { SignIn } from './pages/SignIn'
import { SignUp } from './pages/SignUp'
import { ForgotPassword } from './pages/ForgotPassword'
import { ResetPassword } from './pages/ResetPassword'
import { AuthCallback } from './pages/AuthCallback'
import { AcceptInvitePage } from './pages/AcceptInvitePage'
import { Onboarding } from './pages/Onboarding'
import { DashboardRoute } from './pages/DashboardRoute'
import { CoursesPage } from './pages/CoursesPage'
import { CourseDetailPage } from './pages/CourseDetailPage'
import { CourseGradingPage } from './pages/CourseGradingPage'
import { CourseBillingPage } from './pages/CourseBillingPage'
import { GradeSubmissionPage } from './pages/GradeSubmissionPage'
import { GradeAttemptPage } from './pages/GradeAttemptPage'
import { StudentsPage } from './pages/StudentsPage'
import { StudentDetailPage } from './pages/StudentDetailPage'
import { InstructorsPage } from './pages/InstructorsPage'
import { InstructorDetailPage } from './pages/InstructorDetailPage'
import { NoteEditorPage } from './pages/NoteEditorPage'
import { AssessmentEditorPage } from './pages/AssessmentEditorPage'
import { GradingQueuePage } from './pages/GradingQueuePage'
import { AssignmentEditorPage } from './pages/AssignmentEditorPage'
import { PaymentsPage } from './pages/PaymentsPage'
import { InvoiceDetailPage } from './pages/InvoiceDetailPage'
import { PaymentLogPage } from './pages/PaymentLogPage'
import { PaymentReportPage } from './pages/PaymentReportPage'
import { PaymentReceiptsPage } from './pages/PaymentReceiptsPage'
import { SettingsPage } from './pages/SettingsPage'
import { AnalyticsPage } from './pages/AnalyticsPage'
import { MembersPage } from './pages/MembersPage'
import { ProfilePage } from './pages/ProfilePage'
import { PublicPayPage } from './pages/PublicPayPage'
import { PayResultPage } from './pages/PayResultPage'
import { EnrollPage } from './pages/EnrollPage'
import { EnrollmentsPage } from './pages/EnrollmentsPage'
import { AppointmentsPage } from './pages/AppointmentsPage'
import { AppointmentListPage } from './pages/AppointmentListPage'
import { AppointmentSettingsPage } from './pages/AppointmentSettingsPage'
import { ReportsPage } from './pages/ReportsPage'
import { ReportDetailPage } from './pages/ReportDetailPage'
import { IncentivesPage } from './pages/IncentivesPage'
import { IncentiveBatchPage } from './pages/IncentiveBatchPage'
import { OfferLettersPage } from './pages/OfferLettersPage'
import { IcCopiesPage } from './pages/IcCopiesPage'
import { EmploymentLettersPage } from './pages/EmploymentLettersPage'
import { KwspLettersPage } from './pages/KwspLettersPage'
import { KwspRefundsPage } from './pages/KwspRefundsPage'
import { StaffNotificationsPage } from './pages/NotificationsPage'
import { LearnNotificationsPage } from './pages/learn/LearnNotificationsPage'

function LegacyReportRedirect() {
  const { id } = useParams<{ id: string }>()
  return <Navigate to={`/lpkc/${id}`} replace />
}

export default function App() {
  return (
    <ThemeProvider defaultTheme="system">
      {/* Outside the router on purpose: the language is a device preference,
          not route state, and every tree — auth, back-office, learner — reads
          it. */}
      <LanguageProvider>
      {/* SidebarProvider used to supply this; upstream moved it out, so every
          tooltip (sidebar rail included) needs a provider at the root. */}
      <TooltipProvider delayDuration={0}>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <AcademyProvider>
              <BrowserRouter>
                <PendingInviteRedirect />
                <BuildRefresh />
                <Routes>
                  <Route path="/signin" element={<SignIn />} />
                  <Route path="/signup" element={<SignUp />} />
                  <Route path="/forgot" element={<ForgotPassword />} />
                  <Route path="/reset-password" element={<ResetPassword />} />
                  <Route path="/auth/callback" element={<AuthCallback />} />
                  <Route path="/accept-invite" element={<AcceptInvitePage />} />
                  <Route path="/pay/:token" element={<PublicPayPage />} />
                  <Route path="/pay/:token/result" element={<PayResultPage />} />
                  {/* The academy's one public join link. Outside ProtectedRoute
                      on purpose: it must be readable signed out, and joining
                      bounces through /signup?next= like the invite flow. */}
                  <Route path="/enroll/:slug" element={<EnrollPage />} />
                  <Route
                    path="/onboarding"
                    element={
                      <ProtectedRoute>
                        <Onboarding />
                      </ProtectedRoute>
                    }
                  />
                  {/* Legacy landing: the student experience is /learn now. */}
                  <Route path="/student" element={<Navigate to="/learn" replace />} />
                  <Route
                    element={
                      <ProtectedRoute>
                        <StudentShell />
                      </ProtectedRoute>
                    }
                  >
                    <Route path="/learn" element={<LearnDashboardPage />} />
                    <Route path="/learn/courses" element={<LearnHomePage />} />
                    <Route path="/learn/work" element={<LearnWorkPage />} />
                    {/* Sub-nav under My courses. Declared before the :id routes
                        below so the literal path wins the match. */}
                    <Route
                      path="/learn/assessments"
                      element={<LearnTaskListPage kind="assessment" />}
                    />
                    <Route
                      path="/learn/assignments"
                      element={<LearnTaskListPage kind="assignment" />}
                    />
                    <Route path="/learn/courses/:id" element={<LearnCoursePage />} />
                    <Route path="/learn/notes/:id" element={<LearnNotePage />} />
                    <Route
                      path="/learn/assignments/:id"
                      element={<LearnAssignmentPage />}
                    />
                    <Route
                      path="/learn/assessments/:id"
                      element={<LearnAssessmentPage />}
                    />
                    <Route path="/learn/billing" element={<LearnBillingPage />} />
                    <Route
                      path="/learn/billing/:id"
                      element={<LearnInvoicePage />}
                    />
                    <Route
                      path="/learn/appointments"
                      element={<LearnAppointmentsPage />}
                    />
                    {/* Report checks. The list is keyed on courses, so the
                        literal path is declared before the :id one. */}
                    <Route path="/learn/reports" element={<LearnReportsPage />} />
                    <Route
                      path="/learn/reports/:id"
                      element={<LearnReportPage />}
                    />
                    {/* Documents. The parent has no page of its own: it is
                        the rail's heading for the three below. */}
                    <Route
                      path="/learn/documents"
                      element={<Navigate to="/learn/documents/offer-letter" replace />}
                    />
                    <Route
                      path="/learn/documents/offer-letter"
                      element={<LearnOfferLetterPage />}
                    />
                    <Route
                      path="/learn/documents/ic-copy"
                      element={<LearnIcCopyPage />}
                    />
                    <Route
                      path="/learn/documents/employment-letter"
                      element={<LearnEmploymentLetterPage />}
                    />
                    {/* Asking the academy for its letter to KWSP, and signing
                        for the refund that follows. Not under Documents: the
                        student applies and reads a status, and never holds
                        the letter to KWSP. */}
                    <Route path="/learn/kwsp" element={<LearnKwspPage />} />
                    <Route path="/learn/profile" element={<LearnProfilePage />} />
                    <Route
                      path="/learn/notifications"
                      element={<LearnNotificationsPage />}
                    />
                    {/* In-tree catch-all. Without it an unknown /learn/* URL hits
                        the global '*' below, which sends it to '/' — and AppShell
                        bounces a student straight back to /learn. */}
                    <Route
                      path="/learn/*"
                      element={<Navigate to="/learn" replace />}
                    />
                  </Route>
                  <Route
                    element={
                      <ProtectedRoute>
                        <AppShell />
                      </ProtectedRoute>
                    }
                  >
                    <Route index element={<DashboardRoute />} />
                    <Route path="/courses" element={<CoursesPage />} />
                    <Route path="/courses/:id" element={<CourseDetailPage />} />
                    <Route
                      path="/courses/:id/grading"
                      element={<CourseGradingPage />}
                    />
                    <Route
                      path="/grading/submissions/:id"
                      element={<GradeSubmissionPage />}
                    />
                    <Route path="/grading/attempts/:id" element={<GradeAttemptPage />} />
                    <Route path="/students" element={<StudentsPage />} />
                    <Route path="/students/:id" element={<StudentDetailPage />} />
                    <Route path="/instructors" element={<InstructorsPage />} />
                    <Route path="/appointments" element={<AppointmentsPage />} />
                    {/* The register: every session ever, not the week grid.
                        Declared before /appointments/settings for readability;
                        both are literal segments so order does not decide. */}
                    <Route
                      path="/appointments/list"
                      element={<AppointmentListPage />}
                    />
                    {/* The booking policy, hours and pool — set up once, kept
                        off the diary. */}
                    <Route
                      path="/appointments/settings"
                      element={<AppointmentSettingsPage />}
                    />
                    {/* The checking queue and one thread. No AdminRoute: RLS
                        narrows a trainer to the reports assigned to them, so
                        the page is correct for both roles rather than empty
                        for one — the opposite of the money screens. */}
                    <Route path="/lpkc" element={<ReportsPage />} />
                    <Route path="/lpkc/:id" element={<ReportDetailPage />} />
                    {/* The old address. Emails already sent link to
                        /reports/:id, and send-report-notice still writes it. */}
                    <Route path="/reports" element={<Navigate to="/lpkc" replace />} />
                    <Route path="/reports/:id" element={<LegacyReportRedirect />} />
                    <Route
                      path="/instructors/:id"
                      element={<InstructorDetailPage />}
                    />
                    {/* Sub-nav under Courses: the academy-wide grading queue for
                        each kind. Authoring still happens inside a course; the
                        :id editors below are unchanged. */}
                    <Route
                      path="/assessments"
                      element={<GradingQueuePage kind="assessment" />}
                    />
                    <Route
                      path="/assignments"
                      element={<GradingQueuePage kind="assignment" />}
                    />
                    <Route path="/enrollments" element={<EnrollmentsPage />} />
                    <Route
                      path="/notifications"
                      element={<StaffNotificationsPage />}
                    />
                    <Route path="/notes/:id" element={<NoteEditorPage />} />
                    <Route
                      path="/assessments/:id"
                      element={<AssessmentEditorPage />}
                    />
                    <Route
                      path="/assignments/:id"
                      element={<AssignmentEditorPage />}
                    />
                    {/* Money is admin-only, and the guard is on the ROUTE
                        because the sidebar not linking to a page has never
                        stopped anyone typing its URL. The matching RLS change
                        means a trainer who got in would see an empty ledger
                        with a live Export button — a closed door that reads as
                        data loss — so this redirects rather than explains. */}
                    <Route element={<AdminRoute />}>
                      {/* A course's money. Under the course because that is
                          what the question is about, but behind the same guard
                          as the rest of Payments — a trainer reading it would
                          get the roster with no invoices joined to it and every
                          student reported as never billed, which is worse than
                          the empty ledger this guard was invented for. */}
                      <Route
                        path="/courses/:id/billing"
                        element={<CourseBillingPage />}
                      />
                      <Route path="/payments" element={<PaymentsPage />} />
                      {/* Before /payments/:id in source order for readability —
                          the router ranks the static segment higher regardless. */}
                      <Route path="/payments/log" element={<PaymentLogPage />} />
                      <Route
                        path="/payments/report"
                        element={<PaymentReportPage />}
                      />
                      <Route
                        path="/payments/receipts"
                        element={<PaymentReceiptsPage />}
                      />
                      <Route path="/payments/:id" element={<InvoiceDetailPage />} />
                      <Route path="/incentives" element={<IncentivesPage />} />
                      <Route path="/incentives/:id" element={<IncentiveBatchPage />} />
                      <Route
                        path="/documents"
                        element={<Navigate to="/documents/offer-letters" replace />}
                      />
                      <Route
                        path="/documents/offer-letters"
                        element={<OfferLettersPage />}
                      />
                      <Route path="/documents/ic-copies" element={<IcCopiesPage />} />
                      <Route
                        path="/documents/employment-letters"
                        element={<EmploymentLettersPage />}
                      />
                      <Route
                        path="/documents/kwsp-letters"
                        element={<KwspLettersPage />}
                      />
                      <Route
                        path="/documents/kwsp-refunds"
                        element={<KwspRefundsPage />}
                      />
                      {/* The roster RPC is admin-only too. No /members/:id: a
                          member's page *is* their instructor or student record,
                          so the roster links straight there rather than
                          mirroring those pages badly. */}
                      <Route path="/members" element={<MembersPage />} />
                    </Route>
                    {/* Every control on /settings is a Director write. */}
                    <Route element={<DirectorRoute />}>
                      <Route path="/settings" element={<SettingsPage />} />
                    </Route>
                    {/* Directors, plus the one account the database names —
                        which is why this is not under DirectorRoute. */}
                    <Route element={<AnalyticsRoute />}>
                      <Route path="/analytics" element={<AnalyticsPage />} />
                    </Route>
                    {/* The staff counterpart of /learn/profile — reached by
                        clicking your own name in the sidebar footer. */}
                    <Route path="/profile" element={<ProfilePage />} />
                  </Route>
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </BrowserRouter>
              </AcademyProvider>
            </AuthProvider>
        </QueryClientProvider>
      </TooltipProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}
