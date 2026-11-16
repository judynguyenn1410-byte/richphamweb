-- Contact and newsletter forms for the Rich Pham site.
-- Prefixed tables: this database is shared with other projects.
-- The public (anon) key may INSERT only; nobody can read rows through it.
create table if not exists public.richpham_contacts (
  id          uuid primary key default gen_random_uuid(),
  full_name   text not null check (char_length(full_name) between 1 and 200),
  company     text not null check (char_length(company) between 1 and 200),
  email       text not null check (char_length(email) between 3 and 320),
  message     text not null check (char_length(message) between 1 and 5000),
  created_at  timestamptz not null default now()
);
alter table public.richpham_contacts enable row level security;
drop policy if exists "Anyone can submit the contact form" on public.richpham_contacts;
create policy "Anyone can submit the contact form" on public.richpham_contacts
  for insert to anon, authenticated with check (true);
grant insert on public.richpham_contacts to anon, authenticated;

create table if not exists public.richpham_newsletter (
  id          uuid primary key default gen_random_uuid(),
  email       text not null unique check (char_length(email) between 3 and 320),
  created_at  timestamptz not null default now()
);
alter table public.richpham_newsletter enable row level security;
drop policy if exists "Anyone can subscribe" on public.richpham_newsletter;
create policy "Anyone can subscribe" on public.richpham_newsletter
  for insert to anon, authenticated with check (true);
grant insert on public.richpham_newsletter to anon, authenticated;
