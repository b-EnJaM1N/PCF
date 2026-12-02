-- HandSlam — Étape 94 : dans le parcours des nouveaux, ceux qui passent l'écran du logo (« Touche l'écran pour entrer »).
-- À coller dans Supabase : « SQL Editor » → « New query » → coller → « Run ».
-- Nécessite les étapes 58 et 59. Peut être relancé sans risque.
--
-- Question du 30 novembre : 16 nouveaux du site en trois jours, 2 seulement touchent « Jouer mon premier match ». L'écran du
-- logo, à la première ouverture de la journée, les fait-il partir ? Une colonne de plus, toujours rangée par jour d'arrivée :
--   entre : ceux qui ont touché l'écran du logo pour entrer (une seule fois par téléphone).
-- Toujours anonyme : le téléphone n'envoie que son jour d'arrivée et son origine.
--
-- Pour lire les chiffres (éditeur SQL, une ligne) :
-- select to_char(arrivee,'DD/MM') arrivee, origine, sum(nouveaux) n, sum(entre) entre, sum(premier_lance) lance, sum(premier_coup) un_coup, sum(premier_match) fini, sum(retour_1j) j1 from parcours where arrivee >= date '2026-12-03' group by arrivee, origine order by arrivee desc, origine;

alter table public.parcours add column if not exists entre int not null default 0;

create or replace function public.compter_parcours(p_origine text, p_arrivee date, p_etape text) returns void
language plpgsql security definer set search_path = public as $$
declare
  aujourdhui date := (now() at time zone 'Europe/Paris')::date;
  ecart int := aujourdhui - p_arrivee;
begin
  if p_origine is null or p_origine not in ('site', 'android', 'installee') or p_arrivee is null then return; end if;
  if not (p_etape = 'arrive' and ecart = 0
       or p_etape in ('entre', 'premier_lance', 'premier_coup', 'premier_match') and ecart between 0 and 30
       or p_etape = 'retour_1j' and ecart = 1
       or p_etape = 'retour_7j' and ecart between 7 and 13) then return; end if;
  insert into parcours (arrivee, origine, nouveaux, entre, premier_lance, premier_coup, premier_match, retour_1j, retour_7j)
  values (p_arrivee, p_origine, (p_etape = 'arrive')::int, (p_etape = 'entre')::int, (p_etape = 'premier_lance')::int,
    (p_etape = 'premier_coup')::int, (p_etape = 'premier_match')::int, (p_etape = 'retour_1j')::int, (p_etape = 'retour_7j')::int)
  on conflict (arrivee, origine) do update set
    nouveaux = parcours.nouveaux + (p_etape = 'arrive')::int,
    entre = parcours.entre + (p_etape = 'entre')::int,
    premier_lance = parcours.premier_lance + (p_etape = 'premier_lance')::int,
    premier_coup = parcours.premier_coup + (p_etape = 'premier_coup')::int,
    premier_match = parcours.premier_match + (p_etape = 'premier_match')::int,
    retour_1j = parcours.retour_1j + (p_etape = 'retour_1j')::int,
    retour_7j = parcours.retour_7j + (p_etape = 'retour_7j')::int;
end $$;
revoke all on function public.compter_parcours(text, date, text) from public;
grant execute on function public.compter_parcours(text, date, text) to anon, authenticated;
