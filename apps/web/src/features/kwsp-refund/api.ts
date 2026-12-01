import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { Tables } from '@hawary/shared'
import { supabase } from '@/lib/supabase'
import type { DocumentStudent } from '@/features/documents/api'
import type { KwspRefundLetterInput } from './build'

/**
 * The KWSP refund letter: what the academy gives back to a student whose fee
 * KWSP has paid, and the student's signature for it. See docs/documents.md.
 *
 * Admin-or-own, as a KWSP letter is. The amounts come from the database
 * (`kwsp_refund_basis`); nothing here works one out.
 */

/** A refund without its picture, which is read for the letter only. */
export type KwspRefund = Omit<
  Tables<'student_kwsp_refunds'>,
  'signature' | 'created_by'
>

const REFUND_COLUMNS =
  'student_id, academy_id, kwsp_reference, letter_date, refund_date, fee_sen, kwsp_sen, paid_sen, refund_sen, bank_name, bank_account_number, transaction_ref, signed_at, created_at, updated_at'

/** Created, then transferred (a transaction number), then signed for. */
export type KwspRefundState = 'none' | 'created' | 'transferred' | 'signed'

export function kwspRefundState(
  r: Pick<KwspRefund, 'transaction_ref' | 'signed_at'> | null | undefined,
): KwspRefundState {
  if (!r) return 'none'
  if (r.signed_at) return 'signed'
  return r.transaction_ref ? 'transferred' : 'created'
}

const refundsKey = ['kwsp-refunds'] as const

/** Every refund letter of the academy, by student. */
export function useKwspRefunds(academyId: string | null) {
  return useQuery({
    queryKey: [...refundsKey, academyId] as const,
    enabled: !!academyId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('student_kwsp_refunds')
        .select(REFUND_COLUMNS)
        .eq('academy_id', academyId!)
      if (error) throw error
      return new Map((data as KwspRefund[]).map((r) => [r.student_id, r]))
    },
  })
}

/** The students with KWSP money on an invoice: who a refund can be due to. */
export function useKwspPaidStudentIds(academyId: string | null) {
  return useQuery({
    queryKey: [...refundsKey, 'paid', academyId] as const,
    enabled: !!academyId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('invoices')
        .select('student_id')
        .eq('academy_id', academyId!)
        .gt('kwsp_paid_sen', 0)
      if (error) throw error
      return new Set(data.map((i) => i.student_id))
    },
  })
}

/** One student's refund, for their own page. */
export function useKwspRefund(studentId: string | undefined) {
  return useQuery({
    queryKey: [...refundsKey, 'student', studentId] as const,
    enabled: !!studentId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('student_kwsp_refunds')
        .select(REFUND_COLUMNS)
        .eq('student_id', studentId!)
        .maybeSingle()
      if (error) throw error
      return data as KwspRefund | null
    },
  })
}

/**
 * The fee and what the student has paid of it themselves, as the letter will
 * carry them. `unreceipted_sen` is bank transfers not counted for want of a
 * receipt.
 */
export function useKwspRefundBasis(studentId: string | undefined) {
  return useQuery({
    queryKey: [...refundsKey, 'basis', studentId] as const,
    enabled: !!studentId,
    staleTime: 0,
    queryFn: async () => {
      const { data, error } = await supabase
        .rpc('kwsp_refund_basis', { _student_id: studentId! })
        .single()
      if (error) throw error
      return data
    },
  })
}

export type KwspRefundInput = {
  studentId: string
  kwspReference: string
  letterDate: string
  refundDate: string
  kwspSen: number
  bankName: string
  bankAccountNumber: string
  transactionRef: string
}

export function useSaveKwspRefund() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (input: KwspRefundInput) => {
      const { error } = await supabase.rpc('save_kwsp_refund', {
        _student_id: input.studentId,
        _kwsp_reference: input.kwspReference,
        _letter_date: input.letterDate,
        _refund_date: input.refundDate,
        _kwsp_sen: input.kwspSen,
        _bank_name: input.bankName,
        _bank_account_number: input.bankAccountNumber,
        _transaction_ref: input.transactionRef,
      })
      if (error) throw error
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: refundsKey }),
  })
}

export function useRemoveKwspRefund() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (studentId: string) => {
      const { error } = await supabase.rpc('remove_kwsp_refund', {
        _student_id: studentId,
      })
      if (error) throw error
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: refundsKey }),
  })
}

/** The student's own act: they have received `refundSen`, and sign for it. */
export function useSignKwspRefund(studentId: string | undefined) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (input: { refundSen: number; signature: string }) => {
      const { error } = await supabase.rpc('sign_kwsp_refund', {
        _student_id: studentId!,
        _refund_sen: input.refundSen,
        _signature: input.signature,
      })
      if (error) throw error
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: refundsKey }),
  })
}

/**
 * What a refund letter is drawn from. Read again for the click, signature and
 * all, so the letter is never an older copy of the row than the database's.
 */
export async function kwspRefundLetterInput(
  student: Pick<DocumentStudent, 'id' | 'full_name' | 'ic_number' | 'course'>,
): Promise<KwspRefundLetterInput> {
  const { data: r, error } = await supabase
    .from('student_kwsp_refunds')
    .select('*')
    .eq('student_id', student.id)
    .single()
  if (error) throw error
  return {
    fullName: student.full_name,
    icNumber: student.ic_number,
    courseTitle: student.course?.title ?? null,
    kwspReference: r.kwsp_reference,
    letterDate: r.letter_date,
    refundDate: r.refund_date,
    feeSen: r.fee_sen,
    kwspSen: r.kwsp_sen,
    paidSen: r.paid_sen,
    refundSen: r.refund_sen,
    bankName: r.bank_name,
    bankAccountNumber: r.bank_account_number,
    transactionRef: r.transaction_ref,
    signature: r.signature,
    signedAt: r.signed_at,
  }
}
