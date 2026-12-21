create extension if not exists moddatetime schema extensions;

create trigger notes_updated_at before update on public.notes
  for each row execute function extensions.moddatetime(updated_at);

create index notes_user_id_created_at_idx
  on public.notes (user_id, created_at desc);