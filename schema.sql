-- Run once in Supabase: SQL Editor -> New query -> paste -> Run
create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz default now()
);
-- Only the server (service_role key) may touch this table
alter table messages enable row level security;

-- Let the server (service_role key) read and write this table
grant all on table public.messages to service_role;
