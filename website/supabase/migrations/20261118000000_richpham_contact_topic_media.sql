-- Allow "media" as a contact topic (from the new Media page).
alter table public.richpham_contacts drop constraint if exists richpham_contacts_topic_check;
alter table public.richpham_contacts add constraint richpham_contacts_topic_check
  check (topic is null or topic in ('speaking', 'coaching', 'board', 'media', 'other'));
