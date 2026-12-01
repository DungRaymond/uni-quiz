begin;
-- Separate archive table for out-of-scope questions kept for future reuse.
create table if not exists public.archived_questions (
  id text primary key,
  subject text not null,
  archive_category text not null,
  archive_reason text not null,
  data jsonb not null check (
    jsonb_typeof(data) = 'object'
    and data ?& array['sourceNumber', 'prompt', 'options']
    and jsonb_typeof(data->'prompt') = 'string'
    and jsonb_typeof(data->'options') = 'array'
    and jsonb_array_length(data->'options') between 2 and 5
  ),
  correct_key text not null check (correct_key in ('A', 'B', 'C', 'D', 'E')),
  explanation text not null check (length(explanation) > 0),
  archived_at timestamptz not null default now()
);

alter table public.archived_questions enable row level security;
revoke all on public.archived_questions from anon, authenticated;
grant select, insert, update, delete on public.archived_questions to service_role;
commit;
