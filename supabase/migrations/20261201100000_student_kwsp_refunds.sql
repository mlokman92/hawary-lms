-- ============================================================================
-- The KWSP refund letter (Surat Pemulangan Bayaran Yuran Pengajian).
--
-- KWSP pays the academy a student's whole fee by cheque, and the academy gives
-- the student back what they had paid themselves. This is the letter saying so,
-- which the student signs for once the money is with them. See
-- docs/documents.md.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- 1. One refund per student.
--
--    Unlike the other letters this one is a receipt: the student signs for a
--    sum, so the sum is stored and not read again from the ledger. `fee_sen`
--    and `paid_sen` are the database's own reading (app.kwsp_refund_basis);
--    an admin never types them. They follow the ledger until a transaction
--    number is on the row, and are fixed from then on. Nothing here touches
--    an invoice or a payment.
--
--    `kwsp_reference` is the number on KWSP's own letter, different for every
--    student, and it is what says a cheque really came: the LMS records KWSP
--    payments weeks before one does.
-- ---------------------------------------------------------------------------
create table if not exists public.student_kwsp_refunds (
  student_id          uuid primary key references public.students(id) on delete cascade,
  academy_id          uuid not null references public.academies(id) on delete cascade,
  kwsp_reference      text not null check (char_length(kwsp_reference) between 1 and 60),
  letter_date         date not null,
  refund_date         date not null,
  fee_sen             integer not null check (fee_sen > 0),
  kwsp_sen            integer not null check (kwsp_sen > 0),
  paid_sen            integer not null check (paid_sen >= 0),
  refund_sen          integer not null generated always as (kwsp_sen + paid_sen - fee_sen) stored,
  bank_name           text not null check (char_length(bank_name) between 1 and 80),
  bank_account_number text not null check (bank_account_number ~ '^[0-9]{5,20}$'),
  transaction_ref     text check (char_length(transaction_ref) between 1 and 60),
  signature           text check (
    signature like 'data:image/png;base64,iVBORw0KGgo%'
    and char_length(signature) <= 300000
  ),
  signed_at           timestamptz,
  created_by          uuid references auth.users(id) on delete set null,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  constraint student_kwsp_refunds_kwsp_within_fee check (kwsp_sen <= fee_sen),
  constraint student_kwsp_refunds_something_due check (kwsp_sen + paid_sen > fee_sen),
  constraint student_kwsp_refunds_signed_whole
    check ((signature is null) = (signed_at is null)),
  constraint student_kwsp_refunds_signed_after_transfer
    check (signature is null or transaction_ref is not null)
);

comment on table public.student_kwsp_refunds is
  'The KWSP refund letter, one per student: what the academy gives back, and the student''s signature for it. Clients have no DML: save_kwsp_refund / sign_kwsp_refund / remove_kwsp_refund.';

-- Every cheque has its own reference: the same one twice is a slip of the hand.
create unique index if not exists student_kwsp_refunds_reference_key
  on public.student_kwsp_refunds (academy_id, kwsp_reference);
create index if not exists student_kwsp_refunds_created_by_idx
  on public.student_kwsp_refunds (created_by);

alter table public.student_kwsp_refunds enable row level security;

-- Money, a bank account and a signature: an admin, and the student whose it is.
create policy "kwsp refunds: admin or own read"
  on public.student_kwsp_refunds for select to authenticated
  using (app.is_admin(academy_id) or app.owns_student(student_id));

revoke all on public.student_kwsp_refunds from anon, authenticated;
grant select on public.student_kwsp_refunds to authenticated;

-- ---------------------------------------------------------------------------
-- 2. What the ledger says of one student: their course's fee, and what they
--    have paid of it themselves.
--
--    `collected_sen` is everything but KWSP and a bank transfer with no receipt
--    yet, so a refund is only ever of money the academy holds a receipt for.
-- ---------------------------------------------------------------------------
create or replace function app.kwsp_refund_basis(_student_id uuid)
returns table (fee_sen integer, paid_sen integer, unreceipted_sen integer)
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(sum(i.total_sen), 0)::integer,
         coalesce(sum(i.collected_sen), 0)::integer,
         coalesce(sum(i.unreceipted_sen), 0)::integer
    from public.invoices i
    join public.enrollments e
      on e.student_id = i.student_id
     and e.course_id = i.course_id
     and e.status <> 'cancelled'
   where i.student_id = _student_id
     and i.status not in ('draft', 'void', 'cancelled');
$$;

revoke execute on function app.kwsp_refund_basis(uuid) from public, anon, authenticated;

-- The same, for the admin filling the letter in.
create or replace function public.kwsp_refund_basis(_student_id uuid)
returns table (fee_sen integer, paid_sen integer, unreceipted_sen integer)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1 from public.students s
     where s.id = _student_id and app.is_admin(s.academy_id)
  ) then
    raise exception 'Student not found';
  end if;
  return query select * from app.kwsp_refund_basis(_student_id);
end;
$$;

revoke execute on function public.kwsp_refund_basis(uuid) from public, anon;
grant  execute on function public.kwsp_refund_basis(uuid) to authenticated;

-- ---------------------------------------------------------------------------
-- 3. Creating and editing, by an admin.
--
--    The reference is kept without the academy's own prefix, which the letter
--    prints, and without spaces. A signed letter is closed: remove it and start
--    again. Once the transaction number is on the row the three amounts stay
--    as they were, so a later change to the ledger cannot rewrite a sum that
--    has been transferred.
-- ---------------------------------------------------------------------------
create or replace function public.save_kwsp_refund(
  _student_id          uuid,
  _kwsp_reference      text,
  _letter_date         date,
  _refund_date         date,
  _kwsp_sen            integer,
  _bank_name           text,
  _bank_account_number text,
  _transaction_ref     text default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  _uid       uuid := (select auth.uid());
  _academy   uuid;
  _old       public.student_kwsp_refunds;
  _reference text;
  _fee       integer;
  _paid      integer;
  _kwsp      integer := _kwsp_sen;
begin
  if _uid is null then raise exception 'You must be signed in'; end if;

  select s.academy_id into _academy
    from public.students s
   where s.id = _student_id
     and s.archived_at is null
     and app.is_admin(s.academy_id);
  if not found then raise exception 'Student not found'; end if;

  _reference := upper(regexp_replace(coalesce(_kwsp_reference, ''), '\s+', '', 'g'));
  _reference := regexp_replace(_reference, '^HA/KEW/[0-9]{4}/', '');
  if _reference = '' then raise exception 'Enter the KWSP reference number'; end if;
  if _letter_date is null or _refund_date is null then
    raise exception 'Enter both dates';
  end if;
  if nullif(btrim(_bank_name), '') is null
     or coalesce(_bank_account_number, '') !~ '^[0-9]{5,20}$' then
    raise exception 'Enter the bank and the account number, digits only';
  end if;

  if exists (
    select 1 from public.student_kwsp_refunds r
     where r.academy_id = _academy
       and r.kwsp_reference = _reference
       and r.student_id <> _student_id
  ) then
    raise exception 'Another letter already has this KWSP reference number';
  end if;

  -- Locked, so a save cannot cross the student's signature.
  select * into _old
    from public.student_kwsp_refunds r
   where r.student_id = _student_id
     for update;

  if _old.signed_at is not null then
    raise exception 'The student has signed this letter';
  end if;

  if _old.transaction_ref is not null then
    _fee := _old.fee_sen; _paid := _old.paid_sen; _kwsp := _old.kwsp_sen;
  else
    select b.fee_sen, b.paid_sen into _fee, _paid
      from app.kwsp_refund_basis(_student_id) b;
    if _fee <= 0 then raise exception 'This student has no course invoice'; end if;
    if _kwsp is null or _kwsp <= 0 or _kwsp > _fee then
      raise exception 'The amount from KWSP cannot be more than the fee';
    end if;
    if _kwsp + _paid <= _fee then
      raise exception 'Nothing is due back to this student';
    end if;
  end if;

  insert into public.student_kwsp_refunds
         (student_id, academy_id, kwsp_reference, letter_date, refund_date,
          fee_sen, kwsp_sen, paid_sen, bank_name, bank_account_number,
          transaction_ref, created_by)
  values (_student_id, _academy, _reference, _letter_date, _refund_date,
          _fee, _kwsp, _paid, btrim(_bank_name), _bank_account_number,
          nullif(btrim(_transaction_ref), ''), _uid)
  on conflict (student_id) do update
     set kwsp_reference      = excluded.kwsp_reference,
         letter_date         = excluded.letter_date,
         refund_date         = excluded.refund_date,
         fee_sen             = excluded.fee_sen,
         kwsp_sen            = excluded.kwsp_sen,
         paid_sen            = excluded.paid_sen,
         bank_name           = excluded.bank_name,
         bank_account_number = excluded.bank_account_number,
         transaction_ref     = excluded.transaction_ref,
         updated_at          = now();
end;
$$;

revoke execute on function public.save_kwsp_refund(uuid, text, date, date, integer, text, text, text) from public, anon;
grant  execute on function public.save_kwsp_refund(uuid, text, date, date, integer, text, text, text) to authenticated;

-- ---------------------------------------------------------------------------
-- 4. Signing, by the student — once, and only after the transfer.
--
--    What is signed says the money has been received, so it waits for the
--    transaction number. The caller must be the account the record is linked
--    to, as in sign_offer_letter.
--
--    The sum is sent back with the signature and must be the one on the row:
--    a page left open while an admin corrected it would otherwise sign for a
--    figure the student never read.
-- ---------------------------------------------------------------------------
create or replace function public.sign_kwsp_refund(
  _student_id uuid,
  _refund_sen integer,
  _signature  text
)
returns timestamptz
language plpgsql
security definer
set search_path = ''
as $$
declare
  _uid uuid := (select auth.uid());
  _row public.student_kwsp_refunds;
  _at  timestamptz;
begin
  if _uid is null then raise exception 'You must be signed in'; end if;

  if _signature is null
     or _signature not like 'data:image/png;base64,iVBORw0KGgo%' then
    raise exception 'The signature is not a PNG image';
  end if;
  if char_length(_signature) > 300000 then
    raise exception 'The signature is too large';
  end if;

  select r.* into _row
    from public.student_kwsp_refunds r
    join public.students s on s.id = r.student_id
   where r.student_id = _student_id
     and s.user_id = _uid
     and s.archived_at is null
     for update of r;
  if not found then raise exception 'Refund letter not found'; end if;
  if _row.signed_at is not null then
    raise exception 'You have signed this letter';
  end if;
  if _row.transaction_ref is null then
    raise exception 'The refund has not been transferred yet';
  end if;
  if _refund_sen is distinct from _row.refund_sen then
    raise exception 'The refund has changed. Reload the page and check it again';
  end if;

  update public.student_kwsp_refunds r
     set signature = _signature, signed_at = now(), updated_at = now()
   where r.student_id = _student_id
  returning r.signed_at into _at;

  return _at;
end;
$$;

revoke execute on function public.sign_kwsp_refund(uuid, integer, text) from public, anon;
grant  execute on function public.sign_kwsp_refund(uuid, integer, text) to authenticated;
