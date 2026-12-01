import { useEffect, useState, type FormEvent } from 'react'
import {
  MALAYSIAN_BANKS,
  bankName,
  formatMYR,
  normalizeAccountNumber,
  ringgitToSen,
  senToRinggit,
} from '@hawary/shared'
import { errorMessage } from '@/lib/errors'
import { personName } from '@/lib/format'
import { useT } from '@/lib/i18n'
import { ErrorBlock, LoadingBlock } from '@/components/patterns/QueryState'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useStudentBankAccount } from '@/features/bank/api'
import type { DocumentStudent } from '@/features/documents/api'
import { todayInMalaysia } from '@/features/kwsp-letter/letter'
import {
  useKwspRefundBasis,
  useSaveKwspRefund,
  type KwspRefund,
} from './api'

/**
 * Create or edit one student's refund letter. The reference is typed from
 * KWSP's own paper; the bank opens on the student's own details when they have
 * given them. The fee and what the student paid are the database's, shown and
 * never typed — and once a transaction number is saved, the sums are fixed.
 */
export function KwspRefundDialog({
  student,
  refund,
  onClose,
}: {
  /** Null while the dialog is closed. */
  student: DocumentStudent | null
  refund: KwspRefund | null
  onClose: () => void
}) {
  const { t } = useT()
  const basis = useKwspRefundBasis(student?.id)
  const account = useStudentBankAccount(student?.id)
  const error = basis.error ?? account.error

  return (
    <Dialog open={!!student} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t('sdoc.refund.title')}</DialogTitle>
          <DialogDescription>
            {student
              ? (personName(student.full_name, student.email) ??
                student.student_no)
              : null}
          </DialogDescription>
        </DialogHeader>
        {error ? (
          <ErrorBlock error={error} />
        ) : !student || !basis.data || account.isLoading ? (
          <LoadingBlock />
        ) : (
          <RefundForm
            key={student.id}
            student={student}
            refund={refund}
            basis={basis.data}
            account={
              account.data
                ? {
                    bank: bankName(account.data.bank_code),
                    number: account.data.bank_account_number,
                  }
                : null
            }
            onClose={onClose}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

function RefundForm({
  student,
  refund,
  basis,
  account,
  onClose,
}: {
  student: DocumentStudent
  refund: KwspRefund | null
  basis: { fee_sen: number; paid_sen: number; unreceipted_sen: number }
  account: { bank: string; number: string } | null
  onClose: () => void
}) {
  const { t } = useT()
  const save = useSaveKwspRefund()
  const fixed = !!refund?.transaction_ref
  const feeSen = fixed ? refund.fee_sen : basis.fee_sen
  const paidSen = fixed ? refund.paid_sen : basis.paid_sen

  const [reference, setReference] = useState(refund?.kwsp_reference ?? '')
  const [letterDate, setLetterDate] = useState(
    () => refund?.letter_date ?? todayInMalaysia(),
  )
  const [refundDate, setRefundDate] = useState(
    () => refund?.refund_date ?? todayInMalaysia(),
  )
  const [kwsp, setKwsp] = useState(() =>
    senToRinggit(refund?.kwsp_sen ?? feeSen),
  )
  const [bank, setBank] = useState(refund?.bank_name ?? account?.bank ?? '')
  const [accountNo, setAccountNo] = useState(
    refund?.bank_account_number ?? account?.number ?? '',
  )
  const [transaction, setTransaction] = useState(refund?.transaction_ref ?? '')
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => setErr(null), [reference, kwsp, bank, accountNo])

  const refundSen = ringgitToSen(kwsp) + paidSen - feeSen
  // A stored name the list does not offer still has to be shown.
  const banks = MALAYSIAN_BANKS.map((x) => x.name)
  if (bank && !banks.includes(bank)) banks.unshift(bank)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setErr(null)
    if (!bank) return setErr(t('incentives.bank.error.bank'))
    try {
      await save.mutateAsync({
        studentId: student.id,
        kwspReference: reference,
        letterDate,
        refundDate,
        kwspSen: ringgitToSen(kwsp),
        bankName: bank,
        bankAccountNumber: normalizeAccountNumber(accountNo),
        transactionRef: transaction,
      })
      onClose()
    } catch (e2) {
      setErr(errorMessage(e2, t('common.error')))
    }
  }

  const sums: [string, number][] = [
    [t('sdoc.refund.fee'), feeSen],
    [t('sdoc.refund.paid'), paidSen],
    ...(!fixed && basis.unreceipted_sen > 0
      ? ([[t('sdoc.refund.unreceipted'), basis.unreceipted_sen]] as [
          string,
          number,
        ][])
      : []),
    [t('sdoc.refund.amount'), Math.max(0, refundSen)],
  ]

  return (
    <form onSubmit={(e) => void onSubmit(e)} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="refund-reference">{t('sdoc.refund.reference')}</Label>
        <Input
          id="refund-reference"
          required
          maxLength={60}
          autoComplete="off"
          value={reference}
          onChange={(e) => setReference(e.target.value)}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="refund-letter-date">
            {t('sdoc.kwsp.letter_date')}
          </Label>
          <Input
            id="refund-letter-date"
            type="date"
            required
            value={letterDate}
            onChange={(e) => setLetterDate(e.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="refund-date">{t('sdoc.refund.date')}</Label>
          <Input
            id="refund-date"
            type="date"
            required
            value={refundDate}
            onChange={(e) => setRefundDate(e.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="refund-bank">{t('sdoc.refund.bank')}</Label>
          <Select value={bank} onValueChange={setBank}>
            <SelectTrigger id="refund-bank" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {banks.map((name) => (
                <SelectItem key={name} value={name}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="refund-account">{t('sdoc.refund.account')}</Label>
          <Input
            id="refund-account"
            required
            inputMode="numeric"
            maxLength={30}
            autoComplete="off"
            value={accountNo}
            onChange={(e) => setAccountNo(e.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="refund-kwsp">{t('sdoc.refund.from_kwsp')}</Label>
          <Input
            id="refund-kwsp"
            type="number"
            min="0.01"
            step="0.01"
            required
            disabled={fixed}
            value={kwsp}
            onChange={(e) => setKwsp(e.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="refund-transaction">
            {t('sdoc.refund.transaction')}
          </Label>
          <Input
            id="refund-transaction"
            maxLength={60}
            autoComplete="off"
            value={transaction}
            onChange={(e) => setTransaction(e.target.value)}
          />
        </div>
      </div>

      <dl className="grid gap-1 text-sm">
        {sums.map(([label, sen], i) => (
          <div
            key={label}
            className={
              i === sums.length - 1
                ? 'flex justify-between font-medium'
                : 'text-muted-foreground flex justify-between'
            }
          >
            <dt>{label}</dt>
            <dd className="tabular-nums">{formatMYR(sen)}</dd>
          </div>
        ))}
      </dl>

      {err ? <p className="text-destructive text-sm">{err}</p> : null}
      <DialogFooter>
        <Button type="submit" disabled={save.isPending}>
          {t('common.save')}
        </Button>
      </DialogFooter>
    </form>
  )
}
