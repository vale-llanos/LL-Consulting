create table public.contact_messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 200),
  company text not null default '' check (char_length(company) <= 200),
  email text not null check (char_length(email) between 3 and 320),
  goal text not null default '' check (char_length(goal) <= 5000)
);

-- Visitors can only add messages. They cannot read, change or delete them.
alter table public.contact_messages enable row level security;

revoke all on public.contact_messages from anon, authenticated;
grant insert (name, company, email, goal) on public.contact_messages to anon;

create policy "Visitors can send a message"
  on public.contact_messages for insert
  to anon
  with check (true);
