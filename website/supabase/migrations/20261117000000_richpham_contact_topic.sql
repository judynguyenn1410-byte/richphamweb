-- What the enquiry is about (chosen on the contact page). Optional.
alter table public.richpham_contacts
  add column if not exists topic text
  check (topic is null or topic in ('speaking', 'coaching', 'board', 'other'));
