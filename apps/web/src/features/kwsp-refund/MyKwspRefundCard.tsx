import { useState } from 'react'
import { Download } from 'lucide-react'
import { formatMYR } from '@hawary/shared'
import { errorMessage } from '@/lib/errors'
import { fmtDate } from '@/lib/format'
import { useT } from '@/lib/i18n'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import type { DocumentStudent } from '@/features/documents/api'
import { SignaturePad } from '@/features/offer-letter/SignaturePad'
import {
  kwspRefundLetterInput,
  kwspRefundState,
  useSignKwspRefund,
  type KwspRefund,
} from './api'
import { REFUND_DECLARATION, refundDeclaration } from './build'
import { downloadKwspRefundLetter } from './letter'

/**
 * The student's own refund letter, on /learn/kwsp: to download from the day it
 * is created, and to sign for once the money has been transferred. The
 * signature is given once; a mistake after that is the academy's to undo.
 */
export function MyKwspRefundCard({
  student,
  refund,
}: {
  student: DocumentStudent
  refund: KwspRefund
}) {
  const { t } = useT()
  const sign = useSignKwspRefund(student.id)
  const [signature, setSignature] = useState<string | null>(null)
  const [drawing, setDrawing] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const state = kwspRefundState(refund)

  async function download() {
    setDrawing(true)
    setErr(null)
    try {
      await downloadKwspRefundLetter(await kwspRefundLetterInput(student))
    } catch {
      setErr(t('sdoc.download_failed'))
    } finally {
      setDrawing(false)
    }
  }

  function onSign() {
    setErr(null)
    if (!signature) return setErr(t('sdoc.offer.signature_required'))
    sign.mutate(
      { refundSen: refund.refund_sen, signature },
      { onError: (e) => setErr(errorMessage(e, t('common.error'))) },
    )
  }

  return (
    <Card>
      <CardContent className="grid gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium">{t('sdoc.refund.title')}</p>
            <p className="text-muted-foreground text-xs">
              {formatMYR(refund.refund_sen)}
              {state === 'signed'
                ? ` · ${t('sdoc.offer.signed_on', { date: fmtDate(refund.signed_at) })}`
                : null}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            disabled={drawing}
            onClick={() => void download()}
          >
            <Download /> {t('common.download')}
          </Button>
        </div>

        {state === 'transferred' ? (
          <>
            {/* The academy's wording, in Malay whatever the app's language. */}
            <div
              lang="ms"
              className="bg-muted/40 grid gap-2 rounded-md border p-4 text-sm"
            >
              <p className="font-semibold">{REFUND_DECLARATION.title}</p>
              {refundDeclaration({
                fullName: student.full_name,
                icNumber: student.ic_number,
                refundSen: refund.refund_sen,
              }).map((runs, i) => (
                <p key={i}>
                  {runs.map((run, j) =>
                    typeof run === 'string' ? (
                      run
                    ) : (
                      <strong key={j}>{run.text}</strong>
                    ),
                  )}
                </p>
              ))}
            </div>
            <SignaturePad
              className="max-w-md"
              label={t('sdoc.offer.signature')}
              clearLabel={t('common.clear')}
              onChange={setSignature}
            />
          </>
        ) : null}

        {err ? <p className="text-destructive text-sm">{err}</p> : null}

        {state === 'transferred' ? (
          <div>
            <Button disabled={sign.isPending} onClick={onSign}>
              {t('sdoc.refund.sign')}
            </Button>
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}
