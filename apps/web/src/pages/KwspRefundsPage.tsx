import { useCallback, useState } from 'react'
import { Download, MoreHorizontal, Pencil, Plus } from 'lucide-react'
import { formatMYR } from '@hawary/shared'
import { useAcademy } from '@/lib/academy'
import { errorMessage } from '@/lib/errors'
import { fmtDate, personName } from '@/lib/format'
import { useT, type TKey } from '@/lib/i18n'
import { PageHeader } from '@/components/patterns/PageHeader'
import { ErrorBlock, LoadingBlock } from '@/components/patterns/QueryState'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { DocumentStudentList } from '@/features/documents/DocumentStudentList'
import { kwspState, type DocumentStudent } from '@/features/documents/api'
import {
  kwspRefundLetterInput,
  kwspRefundState,
  useKwspPaidStudentIds,
  useKwspRefunds,
  useRemoveKwspRefund,
  type KwspRefundState,
} from '@/features/kwsp-refund/api'
import { KwspRefundDialog } from '@/features/kwsp-refund/KwspRefundDialog'
import { downloadKwspRefundLetter } from '@/features/kwsp-refund/letter'

const STATE_LABEL: Record<KwspRefundState, TKey> = {
  none: 'sdoc.kwsp.not_created',
  created: 'sdoc.refund.awaiting_transfer',
  transferred: 'sdoc.refund.awaiting_signature',
  signed: 'sdoc.refund.signed',
}
const STATES = Object.keys(STATE_LABEL) as KwspRefundState[]

/**
 * The KWSP refund letter — for the students who have applied to KWSP, have the
 * academy's letter to it, or have KWSP money on an invoice. See
 * docs/documents.md.
 *
 * Created one at a time: every letter carries the reference of its own cheque.
 * The transaction number is added to it once the money is transferred, and the
 * student signs after that, on /learn/kwsp.
 */
export function KwspRefundsPage() {
  const { t } = useT()
  const { activeAcademyId } = useAcademy()
  const refunds = useKwspRefunds(activeAcademyId)
  const paid = useKwspPaidStudentIds(activeAcademyId)
  const remove = useRemoveKwspRefund()
  const [editing, setEditing] = useState<DocumentStudent | null>(null)
  const [removing, setRemoving] = useState<DocumentStudent | null>(null)
  const [drawing, setDrawing] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const byStudent = refunds.data
  const paidIds = paid.data
  const onPage = useCallback(
    (s: DocumentStudent) =>
      kwspState(s) !== 'none' ||
      !!paidIds?.has(s.id) ||
      !!byStudent?.has(s.id),
    [paidIds, byStudent],
  )

  async function download(s: DocumentStudent) {
    setDrawing(s.id)
    setError(null)
    try {
      await downloadKwspRefundLetter(await kwspRefundLetterInput(s))
    } catch {
      setError(t('sdoc.download_failed'))
    } finally {
      setDrawing(null)
    }
  }

  function removeLetter() {
    if (!removing) return
    setError(null)
    remove.mutate(removing.id, {
      onError: (e) => setError(errorMessage(e, t('common.error'))),
    })
  }

  const readError = refunds.error ?? paid.error

  return (
    <div className="mx-auto w-full max-w-6xl">
      <PageHeader title={t('sdoc.refund.title')} />
      {error ? <p className="text-destructive mt-4 text-sm">{error}</p> : null}
      {readError ? (
        <ErrorBlock error={readError} />
      ) : !byStudent || !paidIds ? (
        <LoadingBlock />
      ) : (
        <DocumentStudentList
          only={onPage}
          emptyLabel={t('sdoc.refund.empty')}
          statusFilter={{
            label: t('common.status'),
            allLabel: t('sdoc.offer.all_statuses'),
            options: STATES.map((value) => ({
              value,
              label: t(STATE_LABEL[value]),
            })),
            matches: (s, value) =>
              kwspRefundState(byStudent.get(s.id)) === value,
          }}
          lastHead={t('sdoc.refund.title')}
          lastCell={(s) => {
            const refund = byStudent.get(s.id)
            if (!refund) {
              return (
                <Button size="sm" onClick={() => setEditing(s)}>
                  <Plus /> {t('common.create')}
                </Button>
              )
            }
            const state = kwspRefundState(refund)
            return (
              <div className="flex items-center justify-end gap-2">
                <div className="mr-1 text-right">
                  <div className="tabular-nums">
                    {formatMYR(refund.refund_sen)}
                  </div>
                  <div className="text-muted-foreground text-xs">
                    {state === 'signed'
                      ? t('sdoc.offer.signed_on', {
                          date: fmtDate(refund.signed_at),
                        })
                      : t(STATE_LABEL[state])}
                  </div>
                </div>
                {state === 'signed' ? null : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditing(s)}
                  >
                    <Pencil /> {t('common.edit')}
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  disabled={drawing === s.id}
                  onClick={() => void download(s)}
                >
                  <Download /> {t('common.download')}
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={t('common.actions')}
                    >
                      <MoreHorizontal />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      variant="destructive"
                      onClick={() => setRemoving(s)}
                    >
                      {t('common.remove')}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )
          }}
        />
      )}
      <KwspRefundDialog
        student={editing}
        refund={editing ? (byStudent?.get(editing.id) ?? null) : null}
        onClose={() => setEditing(null)}
      />
      <AlertDialog
        open={!!removing}
        onOpenChange={(open) => !open && setRemoving(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('sdoc.refund.remove_title')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('sdoc.refund.remove_body', {
                name: removing
                  ? (personName(removing.full_name, removing.email) ??
                    removing.student_no)
                  : '',
              })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('common.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={removeLetter}>
              {t('common.remove')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
