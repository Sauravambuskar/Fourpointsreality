revoke all on table public.leads from anon, authenticated;
grant insert on table public.leads to anon;
grant insert, select, update, delete on table public.leads to authenticated;

drop policy if exists "Anyone can submit a lead" on public.leads;
create policy "Anyone can submit a lead"
  on public.leads for insert
  to anon, authenticated
  with check (
    consent_contact = true
    and consent_privacy = true
    and char_length(btrim(name)) between 1 and 200
    and char_length(btrim(email)) between 3 and 320
    and btrim(email) ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    and char_length(btrim(phone)) between 7 and 40
    and char_length(regexp_replace(phone, '\D', '', 'g')) between 7 and 15
    and (project is null or char_length(project) <= 200)
    and (message is null or char_length(message) <= 4000)
    and char_length(btrim(source)) between 1 and 100
  );

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'leads_valid_submission_check'
      and conrelid = 'public.leads'::regclass
  ) then
    alter table public.leads
      add constraint leads_valid_submission_check check (
        consent_contact = true
        and consent_privacy = true
        and char_length(btrim(name)) between 1 and 200
        and char_length(btrim(email)) between 3 and 320
        and btrim(email) ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
        and char_length(btrim(phone)) between 7 and 40
        and char_length(regexp_replace(phone, '\D', '', 'g')) between 7 and 15
        and char_length(btrim(source)) between 1 and 100
      ) not valid;
  end if;
end $$;

create index if not exists leads_created_at_idx
  on public.leads (created_at desc);
