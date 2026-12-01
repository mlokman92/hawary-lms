import { loadImages } from '@/features/offer-letter/letter'
import { buildKwspRefundLetter, type KwspRefundLetterInput } from './build'

/** The KWSP refund letter in the browser, saved as a download. See ./build.ts. */
export async function downloadKwspRefundLetter(input: KwspRefundLetterInput) {
  const { doc, fileName } = await buildKwspRefundLetter(input, loadImages())
  doc.save(fileName)
}
