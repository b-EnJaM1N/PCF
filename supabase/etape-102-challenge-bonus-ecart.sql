-- Étape 102 : dans le Challenge de Noël, le bonus de +5 d'une victoire en duel ne vaut plus que contre un adversaire d'un
-- niveau officiel supérieur d'au moins 100 points avant le match (22 décembre, demande du porteur du projet : avec 1 point
-- d'écart, les deux joueurs ont le même niveau). Le classement est recalculé à chaque lecture : la règle vaut aussi pour les
-- duels déjà joués depuis le 20 décembre (choix du porteur du projet). Le reste est celui de l'étape 99.
-- Peut être relancé sans risque.

create or replace function public._challenge_scores()
returns table (joueur uuid, points int, victoires int, pts_duels int, duels int, cases int, jours int, mdj_gagnes int, mdj_perdus int, completes int)
language sql stable security definer set search_path = public as $$
  with b as (select _challenge_debut() d, _challenge_fin() f),
  -- chaque duel compté, vu de chacun des deux joueurs
  vus as (
    select x.joueur, x.adv, x.gagne, x.bonus, (du.maj_le at time zone 'Europe/Paris')::date jour, du.maj_le, du.id
    from duels du, b,
    -- (22 décembre) le bonus : un adversaire d'au moins 100 points de niveau officiel de plus avant le match
    lateral (values (du.j0, du.j1, du.vainqueur = 0, du.classement_avant[2] >= du.classement_avant[1] + 100),
                    (du.j1, du.j0, du.vainqueur = 1, du.classement_avant[1] >= du.classement_avant[2] + 100)) as x (joueur, adv, gagne, bonus)
    where du.phase = 'termine' and du.j1 is not null and du.classement_apres is not null
      and (du.maj_le at time zone 'Europe/Paris')::date between b.d and b.f
      and not _est_bot(du.j0) and not _est_bot(du.j1)   -- (4 décembre, choix du porteur du projet) pas les duels contre les bots
  ),
  -- un seul duel par jour contre le même adversaire (le premier)
  uniques as (select *, row_number() over (partition by joueur, jour, adv order by maj_le, id) n from vus),
  -- puis les 3 premiers du jour
  comptes as (select *, row_number() over (partition by joueur, jour order by maj_le, id) k from uniques where n = 1),
  d as (select * from comptes where k <= 3 and not _est_bot(joueur)),
  -- (20 décembre, demande du porteur du projet) seule la case du jour compte, pas les rattrapages : sinon un joueur arrivé le 20
  -- rattraperait les cases 1 à 19 et marquerait des points que le joueur régulier, qui les a ouvertes avant le 20, n'a pas.
  c as (select a.joueur, a.jour from avent a, b where a.jour between b.d and b.f and a.annee = extract(year from b.d) and a.via = 'jour'),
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

revoke all on function public._challenge_scores() from public, anon, authenticated;
