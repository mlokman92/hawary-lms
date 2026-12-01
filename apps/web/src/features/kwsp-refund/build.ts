import type { jsPDF } from 'jspdf'
import { pdfText } from '@/features/payments/pdf'
import {
  L,
  b,
  block,
  letterDate,
  letterFileName,
  letterIc,
  letterhead,
  setFont,
  widthOf,
  type BlockOptions,
  type Images,
  type Run,
} from '@/features/offer-letter/letter'

/**
 * The KWSP refund letter (Surat Pemulangan Bayaran Yuran Pengajian) — see
 * docs/documents.md.
 *
 * Two A4 pages under the offer letter's letterhead, footer and signature,
 * drawn on demand as that letter is. The sums, the dates, the bank and the two
 * reference numbers are the stored row's (`student_kwsp_refunds`): the student
 * signs for them. The name and the IC number are the record's. Always Malay.
 *
 * This only draws: the images come from the caller and the file goes back to
 * it (./letter.ts in the browser).
 */

export type KwspRefundLetterInput = {
  /** `students.full_name`. */
  fullName: string | null
  /** `students.ic_number`. */
  icNumber: string | null
  /** `courses.title` of the student's course. */
  courseTitle: string | null
  kwspReference: string
  /** 'YYYY-MM-DD'. */
  letterDate: string
  refundDate: string
  feeSen: number
  kwspSen: number
  paidSen: number
  refundSen: number
  bankName: string
  bankAccountNumber: string
  transactionRef: string | null
  /** A PNG data URL, and the moment it was given. Blank lines without them. */
  signature?: string | null
  signedAt?: string | null
}

// --- page geometry (pt, A4 portrait) ----------------------------------------

const R = 513.6
const SIZE = 11
const LEAD = 14
const PARA = LEAD * 2
const TOP = 148
const X_NO = L + 18
const X_TEXT = L + 36
const X_COLON = L + 160
const X_VALUE = L + 168
const ROW = 17 // one row of the table
const X_DETAIL = L + 245 // the table's second column

const SIGN_W = 160 // the room a signature has above its line
const SIGN_H = 46

// --- the row, as the letter prints it ---------------------------------------

/** 250000 -> 'RM2,500.00', as the academy writes it. */
export function letterRinggit(sen: number): string {
  const [whole = '0', cents = '00'] = (sen / 100).toFixed(2).split('.')
  return `RM${whole.replace(/\B(?=(\d{3})+$)/g, ',')}.${cents}`
}

/** '2026-12-10' -> '10/12/2026'. */
const shortDate = (day: string) => day.split('-').reverse().join('/')

/** '2026-12-01' -> '1 Disember 2026': this letter has no leading zero. */
const longDate = (day: string) => letterDate(day).replace(/^0/, '')

/**
 * 'DKM Prasekolah Siri 1/2026' -> 'Diploma Kemahiran Malaysia Siri 1', which is
 * how the letter names an intake. A title that names none prints as it is.
 */
export function letterProgramme(title: string | null): string {
  const siri = /\bsiri\s*(\d+)/i.exec(title ?? '')?.[1]
  return siri ? `Diploma Kemahiran Malaysia Siri ${siri}` : (title ?? '').trim()
}

/** The reference as printed: the academy's prefix, the letter's year, KWSP's. */
export function letterReference(input: {
  kwspReference: string
  letterDate: string
}): string {
  return `HA/KEW/${input.letterDate.slice(0, 4)}/${input.kwspReference}`
}

/** The day a moment fell on in Malaysia (UTC+8, no daylight saving). */
const malaysiaDay = (t: Date) =>
  new Date(t.getTime() + 8 * 60 * 60 * 1000).toISOString().slice(0, 10)

const nameOf = (input: KwspRefundLetterInput) =>
  (input.fullName ?? '').trim().toUpperCase()

// --- pages ------------------------------------------------------------------

function text(doc: jsPDF, y: number, runs: Run[], options: BlockOptions = {}) {
  return block(doc, y, runs, { right: R, size: SIZE, lead: LEAD, ...options })
}

function line(doc: jsPDF, y: number, runs: Run[], options: BlockOptions = {}) {
  return text(doc, y, runs, { justify: false, ...options })
}

function rightAligned(doc: jsPDF, y: number, value: string) {
  setFont(doc, 'normal', SIZE)
  const printed = pdfText(value)
  doc.text(printed, R - widthOf(doc, printed), y)
}

function numbered(doc: jsPDF, y: number, no: string, runs: Run[]) {
  line(doc, y, [no], { x: X_NO })
  return text(doc, y, runs, { x: X_TEXT })
}

function pageOne(doc: jsPDF, input: KwspRefundLetterInput) {
  rightAligned(doc, TOP, `No. Rujukan: ${letterReference(input)}`)
  rightAligned(doc, TOP + LEAD, `Tarikh: ${longDate(input.letterDate)}`)

  let y = line(doc, TOP + LEAD + PARA, ['Kepada,'])

  const field = (at: number, label: string, value: string) => {
    line(doc, at, [label])
    line(doc, at, [':'], { x: X_COLON })
    return line(doc, at, [value], { x: X_VALUE, maxLines: 2 })
  }
  y = field(y + PARA, 'Nama', nameOf(input))
  y = field(y + LEAD, 'No. Kad Pengenalan', letterIc(input.icNumber))
  y = field(y + LEAD, 'Program', letterProgramme(input.courseTitle))

  y = line(doc, y + PARA, ['Tuan/Puan,'])
  y = text(doc, y + PARA, [
    b(
      'PERKARA: PEMAKLUMAN PEMULANGAN BAYARAN YURAN PENGAJIAN MELALUI PENGELUARAN KUMPULAN WANG SIMPANAN PEKERJA (KWSP)',
    ),
  ])
  y = line(doc, y + PARA, ['Dengan segala hormatnya perkara di atas adalah dirujuk.'])

  y = numbered(doc, y + PARA, '2.', [
    'Pihak pengurusan Hawary Academy ingin memaklumkan bahawa proses pemulangan bayaran yuran pengajian bagi calon yang menggunakan kemudahan Pengeluaran Pendidikan Kumpulan Wang Simpanan Pekerja (KWSP) akan dilaksanakan setelah proses semakan dan pengesahan rekod kewangan calon selesai.',
  ])
  y = numbered(doc, y + PARA, '3.', [
    'Berikut merupakan butiran pemulangan bayaran:',
  ])

  const rows: [string, string][] = [
    ['Nama Calon', nameOf(input)],
    ['Jumlah Keseluruhan Yuran Pengajian', letterRinggit(input.feeSen)],
    ['Jumlah Bayaran Diterima Daripada KWSP', letterRinggit(input.kwspSen)],
    ['Jumlah Bayaran Yang Telah Dibayar Oleh Calon', letterRinggit(input.paidSen)],
    ['Jumlah Pemulangan Bayaran', letterRinggit(input.refundSen)],
    ['Tarikh Pemulangan Bayaran', shortDate(input.refundDate)],
    ['Kaedah Pemulangan Bayaran', 'Perbankan Online'],
    ['No. Rujukan Transaksi', input.transactionRef ?? ''],
    ['No. Akaun Calon', input.bankAccountNumber],
    ['Nama Bank Calon', input.bankName],
  ]
  y += PARA
  line(doc, y, [b('Perkara')])
  line(doc, y, [b('Butiran')], { x: X_DETAIL })
  rows.forEach(([label, value]) => {
    y += ROW
    line(doc, y, [label])
    y = line(doc, y, [value], { x: X_DETAIL, maxLines: 2 })
  })
}

function pageTwo(doc: jsPDF, input: KwspRefundLetterInput, images: Images) {
  let y = numbered(doc, TOP - 8, '4.', [
    'Proses pemulangan bayaran ini tertakluk kepada pengesahan dokumen, rekod pembayaran serta syarat dan prosedur yang berkaitan dengan Pengeluaran Pendidikan KWSP.',
  ])
  y = numbered(doc, y + PARA, '5.', [
    'Calon dikehendaki membuat semakan terhadap jumlah bayaran yang diterima serta menandatangani ruangan pengesahan penerimaan bayaran di bawah setelah transaksi selesai bagi tujuan dokumentasi, rekod kewangan dan audit Hawary Academy.',
  ])
  y = text(doc, y + PARA, [
    'Pihak pengurusan Hawary Academy merakamkan ucapan terima kasih atas segala kerjasama dan kepercayaan tuan/puan sepanjang mengikuti program pengajian bersama kami.',
  ])
  y = line(doc, y + PARA, ['Sekian, terima kasih.'])
  y = line(doc, y + PARA, [
    b('"MEMPERKASA TVET, MELAHIRKAN TENAGA MAHIR YANG BERKUALITI"'),
  ])
  y = line(doc, y + PARA, ['Yang menjalankan amanah,'])

  // Drawn before the dots, which have to land on top of the ink: the scan is
  // ink on white, as on the offer letter.
  doc.addImage(images.signature, 'PNG', L + 9, y + 6, 78.8, 63.6)
  y = line(doc, y + 58, ['.'.repeat(59)])
  y = line(doc, y + LEAD, [b('ROSZLINDA BINTI SHAM')])
  y = line(doc, y + LEAD, ['Penyelaras PPA'])
  y = line(doc, y + LEAD, [b('Hawary Academy')])

  y += 20
  doc.setDrawColor(150)
  doc.setLineWidth(1)
  doc.line(L, y, R, y)

  y = line(doc, y + 24, [b(REFUND_DECLARATION.title)])
  const [received, checked] = refundDeclaration(input)
  y = text(doc, y + PARA, received)
  y = text(doc, y + PARA, checked)

  y += 62
  if (input.signature) {
    const { width, height } = doc.getImageProperties(input.signature)
    const scale = Math.min(SIGN_W / width, SIGN_H / height)
    const w = width * scale
    const h = height * scale
    doc.addImage(input.signature, 'PNG', L + 116, y + 2 - h, w, h)
  }
  line(doc, y, [b('Tandatangan Calon: '), '_'.repeat(26)])
  line(doc, y + PARA, [
    b('Tarikh: '),
    input.signedAt
      ? longDate(malaysiaDay(new Date(input.signedAt)))
      : '_'.repeat(26),
  ])
}

// --- the declaration --------------------------------------------------------

/** What the student signs, on the letter and on their own page. */
export const REFUND_DECLARATION = {
  title: 'PENGESAHAN PENERIMAAN PEMULANGAN BAYARAN OLEH CALON',
}

export function refundDeclaration(
  input: Pick<KwspRefundLetterInput, 'fullName' | 'icNumber' | 'refundSen'>,
): [Run[], Run[]] {
  return [
    [
      `Saya, ${(input.fullName ?? '').trim().toUpperCase()}, No. Kad Pengenalan ${letterIc(input.icNumber)}, dengan ini mengesahkan bahawa saya telah menerima pemulangan bayaran daripada pihak Hawary Academy sebanyak `,
      b(letterRinggit(input.refundSen)),
      '.',
    ],
    [
      'Saya mengesahkan bahawa jumlah bayaran tersebut telah disemak dan diterima dengan sempurna.',
    ],
  ]
}

// --- entry point ------------------------------------------------------------

const TITLE = 'Surat Pemulangan Bayaran KWSP'

export async function buildKwspRefundLetter(
  input: KwspRefundLetterInput,
  images: Images | Promise<Images>,
) {
  const [{ jsPDF: JsPDF }, loaded] = await Promise.all([
    import('jspdf'),
    images,
  ])
  const doc = new JsPDF({ unit: 'pt', format: 'a4', compress: true })
  doc.setProperties({ title: TITLE, creator: 'Hawary Academy' })

  letterhead(doc, loaded)
  pageOne(doc, input)
  doc.addPage()
  letterhead(doc, loaded)
  pageTwo(doc, input, loaded)
  return { doc, fileName: letterFileName(TITLE, input.fullName) }
}
