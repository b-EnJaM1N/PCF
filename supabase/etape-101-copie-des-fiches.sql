-- Étape 101 : une copie de secours de la fiche quand elle perd beaucoup de matchs d'un coup (21 décembre, après la fiche du
-- porteur du projet retombée de 297 à 4 matchs : envoyée par un téléphone qui était reparti de zéro ; le plan gratuit de
-- Supabase ne garde aucune sauvegarde, il a fallu la reconstituer à partir des duels).
-- Avant d'enregistrer une fiche qui a au moins 10 matchs de moins que celle en ligne, le serveur en garde l'ancienne version.
-- Les 5 dernières copies de chaque joueur sont gardées ; elles partent avec le compte s'il est supprimé.
-- Remise en place (éditeur SQL, une ligne ; remplacer le pseudo et le numéro) :
--   update profils p set fiche = c.fiche, maj_le = now() from (select joueur, fiche from fiches_copies where joueur = (select id from profils where pseudo = 'Pseudo' and numero = 1234) order by copie_le desc, id desc limit 1) c where p.id = c.joueur returning p.pseudo, (p.fiche->>'matchs')::int as matchs;
-- Peut être relancé sans risque.

create table if not exists public.fiches_copies (
  id bigint generated always as identity primary key,
  joueur uuid not null references public.profils (id) on delete cascade,
  fiche jsonb not null,
  matchs int not null,            -- matchs de la fiche copiée
  matchs_apres int not null,      -- matchs de la fiche qui l'a remplacée
  copie_le timestamptz not null default now()
);
create index if not exists fiches_copies_joueur on public.fiches_copies (joueur, copie_le desc);
alter table public.fiches_copies enable row level security;   -- aucune règle : lisible seulement depuis l'éditeur SQL
revoke all on public.fiches_copies from anon, authenticated;

create or replace function public._copier_fiche() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  avant int := coalesce((old.fiche->>'matchs')::int, 0);
  apres int := coalesce((new.fiche->>'matchs')::int, 0);
begin
  if avant - apres >= 10 then
    insert into fiches_copies (joueur, fiche, matchs, matchs_apres) values (old.id, old.fiche, avant, apres);
    delete from fiches_copies where joueur = old.id and id not in
      (select id from fiches_copies where joueur = old.id order by copie_le desc, id desc limit 5);
  end if;
  return new;
exception when others then
  return new;   -- (jamais de fiche refusée à cause de la copie)
end $$;
revoke all on function public._copier_fiche() from public, anon, authenticated;

drop trigger if exists copier_fiche on public.profils;
create trigger copier_fiche before update of fiche on public.profils
  for each row execute function public._copier_fiche();
