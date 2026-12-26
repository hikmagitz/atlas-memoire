-- Une sauvegarde Atlas & Mémoire par compte. Chacun ne voit et ne modifie que la sienne.
create table public.atlas_saves (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) < 500000),
  -- Augmente à chaque envoi : un appareil en retard est refusé et doit d'abord fusionner.
  rev integer not null default 1
);

alter table public.atlas_saves enable row level security;
revoke all on public.atlas_saves from anon, authenticated;
grant select, insert, update on public.atlas_saves to authenticated;

create policy "lire sa sauvegarde" on public.atlas_saves
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "créer sa sauvegarde" on public.atlas_saves
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "modifier sa sauvegarde" on public.atlas_saves
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
