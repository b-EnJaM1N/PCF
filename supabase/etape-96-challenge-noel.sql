-- HandSlam — Étape 96 : le Challenge de Noël (28 novembre, idée et barème du porteur du projet ; construit le 4 décembre).
-- À coller dans Supabase : « SQL Editor » → « New query » → coller → « Run ». Nécessite les étapes 4, 21 et 89.
-- Peut être relancé sans risque. À coller avant le 15 décembre.
--
-- Un classement du 15 décembre au 6 janvier (dates de Paris), pour les joueurs qui ont un compte (pas les bots).
--  * Duels en ligne contre d'autres joueurs (pas contre les bots ; ceux qui comptent pour le niveau officiel) : victoire +10, +5 de plus contre un meilleur niveau officiel,
--    défaite −5 ; par jour, les 3 premiers duels seulement, et un seul contre le même adversaire ; le total des duels ne descend
--    jamais sous 0.
--  * Assiduité : case de l'Avent ouverte (rattrapages compris) +4 ; jour joué (un duel, le match du jour ou une case) +2.
--  * Diversité : match du jour gagné +3, perdu +1 (envoyé par le téléphone, un par jour) ; journée complète (le match du jour,
--    une case et un duel le même jour) +5.
--  * À égalité de points : le plus de victoires en duel. Si l'égalité reste pour la 1re place à la fin, le premier duel entre
--    les ex æquo après le 6 janvier désigne le Champion de Noël (choix du porteur du projet, 4 décembre).
-- Le 1er, à la fin : le trophée « Champion de Noël » (accordé par l'appli, comme les autres trophées), qui débloque le décor de
-- camp Nuit étoilée et la bague du Champion de Noël.

-- Les dates : du 15 décembre au 6 janvier. En dehors, celles du dernier challenge (son classement final reste visible).
create or replace function public._challenge_debut() returns date language sql stable as $$
  select make_date(case when extract(month from _aujourdhui()) = 12 then extract(year from _aujourdhui())::int
                        else extract(year from _aujourdhui())::int - 1 end, 12, 15)
$$;
create or replace function public._challenge_fin() returns date language sql stable as $$
  select (_challenge_debut() + interval '22 days')::date   -- le 6 janvier
$$;

-- Le match du jour, envoyé par le téléphone (le premier résultat du jour compte, les suivants sont ignorés).
create table if not exists public.challenge_mdj (
  joueur uuid not null references public.profils (id) on delete cascade,
  jour date not null,
  gagne boolean not null,
  le timestamptz not null default now(),
  primary key (joueur, jour)
);
alter table public.challenge_mdj enable row level security;
revoke all on public.challenge_mdj from anon, authenticated;

create or replace function public.noter_mdj_challenge(p_gagne boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or p_gagne is null then return; end if;
  if _aujourdhui() not between _challenge_debut() and _challenge_fin() then return; end if;
  insert into challenge_mdj (joueur, jour, gagne) values (auth.uid(), _aujourdhui(), p_gagne) on conflict do nothing;
end $$;

-- Les points de chacun : une ligne par joueur qui a marqué quelque chose.
create or replace function public._challenge_scores()
returns table (joueur uuid, points int, victoires int, pts_duels int, duels int, cases int, jours int, mdj_gagnes int, mdj_perdus int, completes int)
language sql stable security definer set search_path = public as $$
  with b as (select _challenge_debut() d, _challenge_fin() f),
  -- chaque duel compté, vu de chacun des deux joueurs
  vus as (
    select x.joueur, x.adv, x.gagne, x.bonus, (du.maj_le at time zone 'Europe/Paris')::date jour, du.maj_le, du.id
    from duels du, b,
    lateral (values (du.j0, du.j1, du.vainqueur = 0, du.classement_avant[2] > du.classement_avant[1]),
                    (du.j1, du.j0, du.vainqueur = 1, du.classement_avant[1] > du.classement_avant[2])) as x (joueur, adv, gagne, bonus)
    where du.phase = 'termine' and du.j1 is not null and du.classement_apres is not null
      and (du.maj_le at time zone 'Europe/Paris')::date between b.d and b.f
      and not _est_bot(du.j0) and not _est_bot(du.j1)   -- (4 décembre, choix du porteur du projet) pas les duels contre les bots
  ),
  -- un seul duel par jour contre le même adversaire (le premier)
  uniques as (select *, row_number() over (partition by joueur, jour, adv order by maj_le, id) n from vus),
  -- puis les 3 premiers du jour
  comptes as (select *, row_number() over (partition by joueur, jour order by maj_le, id) k from uniques where n = 1),
  d as (select * from comptes where k <= 3 and not _est_bot(joueur)),
  c as (select a.joueur, a.jour from avent a, b where a.jour between b.d and b.f and a.annee = extract(year from b.d)),
  m as (select x.joueur, x.jour, x.gagne from challenge_mdj x, b where x.jour between b.d and b.f),
  jours as (select joueur, jour from d union select joueur, jour from c union select joueur, jour from m),
  completes as (select joueur, count(*)::int n from (
    select distinct m.joueur, m.jour from m join c on c.joueur = m.joueur and c.jour = m.jour join d on d.joueur = m.joueur and d.jour = m.jour) z
    group by joueur),
  tous as (select joueur from jours group by joueur)
  select t.joueur,
    (greatest(0, coalesce(dd.pts, 0)) + 4 * coalesce(cc.n, 0) + 2 * coalesce(jj.n, 0) + 3 * coalesce(mm.g, 0) + coalesce(mm.p, 0)
      + 5 * coalesce(co.n, 0))::int,
    coalesce(dd.v, 0)::int, greatest(0, coalesce(dd.pts, 0))::int, coalesce(dd.n, 0)::int, coalesce(cc.n, 0)::int, coalesce(jj.n, 0)::int,
    coalesce(mm.g, 0)::int, coalesce(mm.p, 0)::int, coalesce(co.n, 0)::int
  from tous t
  left join (select joueur, sum(case when gagne then 10 + case when bonus then 5 else 0 end else -5 end) pts,
                    count(*) filter (where gagne) v, count(*) n from d group by joueur) dd on dd.joueur = t.joueur
  left join (select joueur, count(*) n from c group by joueur) cc on cc.joueur = t.joueur
  left join (select joueur, count(*) n from jours group by joueur) jj on jj.joueur = t.joueur
  left join (select joueur, count(*) filter (where gagne) g, count(*) filter (where not gagne) p from m group by joueur) mm on mm.joueur = t.joueur
  left join completes co on co.joueur = t.joueur
  where not _est_bot(t.joueur)
$$;

-- Le classement : les dates, l'état (avant, en cours, fini), les 20 premiers et ma ligne (avec le détail de mes points).
-- Le Champion de Noël, une fois le challenge fini : le seul 1er, ou, à égalité, le vainqueur du premier duel entre les ex æquo
-- joué après le 6 janvier (null tant que ce duel n'a pas eu lieu).
create or replace function public._champion_noel() returns uuid
language sql stable security definer set search_path = public as $$
  with cc as (select s.joueur, rank() over (order by s.points desc, s.victoires desc) rang from _challenge_scores() s where s.points > 0),
  tete as (select joueur from cc where rang = 1)
  select case
    when _aujourdhui() <= _challenge_fin() then null
    when (select count(*) from tete) = 1 then (select joueur from tete)
    else (select case when du.vainqueur = 0 then du.j0 else du.j1 end from duels du
          where du.phase = 'termine' and du.vainqueur is not null and du.j0 in (select joueur from tete) and du.j1 in (select joueur from tete)
            and (du.maj_le at time zone 'Europe/Paris')::date > _challenge_fin()
          order by du.maj_le limit 1)
  end
$$;

-- Le classement : les dates, l'état (avant, en cours, fini), les 20 premiers, ma ligne (avec le détail de mes points), le Champion
-- de Noël et, à égalité en tête à la fin, les ex æquo qui doivent se départager en duel.
create or replace function public.classement_challenge() returns jsonb
language sql stable security definer set search_path = public as $$
  with cc as (select s.*, rank() over (order by s.points desc, s.victoires desc)::int rang from _challenge_scores() s where s.points > 0),
  ch as (select _champion_noel() id)
  select jsonb_build_object('debut', _challenge_debut(), 'fin', _challenge_fin(), 'aujourdhui', _aujourdhui(),
    'etat', case when _aujourdhui() < _challenge_debut() then 'avant' when _aujourdhui() <= _challenge_fin() then 'en_cours' else 'fini' end,
    'joueurs', (select count(*) from cc),
    'top', coalesce((select jsonb_agg(jsonb_build_object('rang', x.rang, 'joueur', _carte(x.joueur), 'points', x.points, 'victoires', x.victoires)
                     order by x.rang, p.pseudo_min, p.numero)
                     from (select * from cc order by rang limit 20) x join profils p on p.id = x.joueur), '[]'::jsonb),
    'moi', (select jsonb_build_object('rang', rang, 'points', points, 'victoires', victoires, 'pts_duels', pts_duels, 'duels', duels,
              'cases', cases, 'jours', jours, 'mdj_gagnes', mdj_gagnes, 'mdj_perdus', mdj_perdus, 'completes', completes)
            from cc where joueur = auth.uid()),
    'champion', (select case when id is null then null else _carte(id) end from ch),
    'a_departager', case when _aujourdhui() > _challenge_fin() and (select id from ch) is null and (select count(*) from cc where rang = 1) > 1
      then (select jsonb_agg(_carte(joueur)) from cc where rang = 1) end)
$$;

revoke all on function public._challenge_debut(), public._challenge_fin(), public._challenge_scores(), public._champion_noel() from public, anon, authenticated;
revoke all on function public.noter_mdj_challenge(boolean), public.classement_challenge() from public, anon;
grant execute on function public.noter_mdj_challenge(boolean), public.classement_challenge() to authenticated;
