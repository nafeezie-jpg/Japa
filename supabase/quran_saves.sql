-- My Quran cloud save. Run this whole file once in the Supabase SQL editor.
-- Each phone gets a private 12-character code (letters and digits, no I, O, 0 or 1).
-- The game saves its progress under that code and can load it back on a new phone.
-- Nobody can list or read the table directly: the two functions below are the only way in,
-- and both need the exact code.

create table if not exists public.quran_saves (
  code       text primary key check (code ~ '^[A-HJ-NP-Z2-9]{12}$'),
  data       jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.quran_saves enable row level security;
revoke all on public.quran_saves from anon, authenticated;

create or replace function public.quran_save(p_code text, p_data jsonb)
returns timestamptz
language plpgsql
security definer
set search_path = public
as $$
declare t timestamptz := now();
begin
  if p_code !~ '^[A-HJ-NP-Z2-9]{12}$' then raise exception 'bad code'; end if;
  if pg_column_size(p_data) > 300000 then raise exception 'save too large'; end if;
  insert into public.quran_saves (code, data, updated_at) values (p_code, p_data, t)
  on conflict (code) do update set data = excluded.data, updated_at = t;
  return t;
end $$;

create or replace function public.quran_load(p_code text)
returns jsonb
language sql
stable
security definer
set search_path = public
as $$ select data from public.quran_saves where code = upper(p_code) $$;

revoke all on function public.quran_save(text, jsonb) from public;
revoke all on function public.quran_load(text) from public;
grant execute on function public.quran_save(text, jsonb) to anon, authenticated;
grant execute on function public.quran_load(text) to anon, authenticated;
