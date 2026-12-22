-- Tests de supabase/etape-96-challenge-noel.sql : le Challenge de Noël (dates, barème, limites, classement).
\set QUIET on
\echo Tests de la base de données (étape 96 : le Challenge de Noël)

insert into auth.users select ('00000000-0000-0000-0000-0000000000' || lpad(i::text, 2, '0'))::uuid, 'j' || i || '@x.fr' from generate_series(1, 6) i;
insert into profils (id, pseudo, numero) select ('00000000-0000-0000-0000-0000000000' || lpad(i::text, 2, '0'))::uuid, 'J' || i, 0 from generate_series(1, 6) i;
-- le joueur 6 est un bot
insert into bots_en_ligne (joueur, modele, favori, elo) values ('00000000-0000-0000-0000-000000000006', 'test', 0, 1200);

create or replace function pg_temp.j(i int) returns uuid language sql as $$ select ('00000000-0000-0000-0000-0000000000' || lpad(i::text, 2, '0'))::uuid $$;
create or replace function pg_temp.en_tant_que(uid text) returns void language plpgsql as $$
begin
  execute 'reset role';
  perform set_config('request.jwt.claim.sub', uid, false);
  execute format('set role %I', case when uid = '' then 'anon' else 'authenticated' end);
end $$;
create or replace function pg_temp.verifier(ok boolean, msg text) returns void language plpgsql as $$
begin if not coalesce(ok, false) then raise exception 'ÉCHEC : %', msg; end if; raise notice 'ok : %', msg; end $$;
create or replace function public._aujourdhui() returns date language sql stable as $$
  select coalesce(nullif(current_setting('test.jour', true), '')::date, (now() at time zone 'Europe/Paris')::date)
$$;
create or replace function pg_temp.le(d text) returns void language plpgsql as $$ begin perform set_config('test.jour', d, false); end $$;
-- un duel officiel terminé : a contre b, le vainqueur, les niveaux avant, le jour et l'heure (Paris)
create or replace function pg_temp.duel(a int, b int, gagnant int, na int, nb int, quand text, officiel boolean default true) returns void language sql as $$
  insert into duels (j0, j1, points_par_set, sets_gagnants, phase, vainqueur, fin, classement_avant, classement_apres, maj_le, coups)
  values (pg_temp.j(a), pg_temp.j(b), 7, 2, 'termine', case when gagnant = a then 0 else 1 end, 'score', array[na, nb],
          case when officiel then array[na, nb] end, (quand::timestamp at time zone 'Europe/Paris'), '[{"a":0,"b":1,"g":0}]')
$$;
create or replace function pg_temp.moi(i int) returns jsonb language plpgsql as $$
declare r jsonb; begin perform pg_temp.en_tant_que(pg_temp.j(i)::text); r := classement_challenge(); execute 'reset role'; return r; end $$;

-- les dates
select pg_temp.le('2026-12-04');
select pg_temp.verifier(_challenge_debut() = '2026-12-20' and _challenge_fin() = '2027-01-06', 'en décembre : du 20 décembre au 6 janvier');
select pg_temp.verifier((pg_temp.moi(1)->>'etat') = 'avant', 'le 4 décembre : pas encore commencé');
select pg_temp.le('2027-01-06');
select pg_temp.verifier(_challenge_debut() = '2026-12-20' and (pg_temp.moi(1)->>'etat') = 'en_cours', 'le 6 janvier : encore en cours');
select pg_temp.le('2027-01-07');
select pg_temp.verifier((pg_temp.moi(1)->>'etat') = 'fini', 'le 7 janvier : fini');

-- le match du jour : seulement pendant le challenge, un par jour
select pg_temp.le('2026-12-19');
select pg_temp.en_tant_que(pg_temp.j(1)::text);
select noter_mdj_challenge(true);
reset role;
select pg_temp.verifier((select count(*) = 0 from challenge_mdj), 'le 19 : le match du jour ne compte pas encore');
select pg_temp.le('2026-12-20');
select pg_temp.en_tant_que(pg_temp.j(1)::text);
select noter_mdj_challenge(true);
select noter_mdj_challenge(false);
reset role;
select pg_temp.verifier((select count(*) = 1 and bool_and(gagne) from challenge_mdj), 'le 20 : un seul résultat, le premier');
select pg_temp.en_tant_que('');
select pg_temp.verifier((select count(*) = 0 from (select 1) x where has_function_privilege('anon', 'public.classement_challenge()', 'execute')), 'pas de classement sans compte');
reset role;

-- le 20 : J1 a gagné le match du jour (+3), ouvre une case (+4), joue des duels
insert into avent (joueur, annee, num, via, jour) values (pg_temp.j(1), 2026, 20, 'jour', '2026-12-20');
-- une case ouverte le 19 ne compte pas
insert into avent (joueur, annee, num, via, jour) values (pg_temp.j(1), 2026, 19, 'jour', '2026-12-19');
-- un rattrapage pendant le challenge ne compte pas non plus (étape 99), ni pour le jour joué du 21
insert into avent (joueur, annee, num, via, jour) values (pg_temp.j(1), 2026, 5, 'rattrapage', '2026-12-21');
select pg_temp.duel(1, 2, 1, 1200, 1300, '2026-12-20 10:00');   -- J1 bat un meilleur (100 points de plus, le minimum depuis l'étape 102) : +15 ; J2 −5
select pg_temp.duel(1, 2, 1, 1215, 1285, '2026-12-20 10:30');   -- même adversaire le même jour : ne compte pas
select pg_temp.duel(1, 3, 3, 1215, 1100, '2026-12-20 11:00');   -- J1 perd : −5 ; J3 bat un meilleur : +15
select pg_temp.duel(1, 4, 1, 1215, 1250, '2026-12-20 12:00');   -- +10 : 35 points de plus seulement, pas de bonus (étape 102)
select pg_temp.duel(1, 5, 1, 1230, 1200, '2026-12-20 13:00');   -- 4e duel du jour : ne compte pas (J5 : −5, jour joué)
select pg_temp.duel(1, 5, 1, 1230, 1200, '2026-12-19 13:00');   -- avant le challenge : ne compte pas
select pg_temp.duel(1, 3, 1, 1230, 1200, '2026-12-21 09:00', false);   -- pas officiel : ne compte pas
-- le 21 : contre le bot : ne compte pas (4 décembre, choix du porteur du projet), ni pour le jour joué
select pg_temp.duel(6, 1, 1, 1200, 1230, '2026-12-21 10:00');
select pg_temp.duel(6, 1, 1, 1200, 1230, '2026-12-20 09:00');   -- (ni dans les 3 premiers du jour)

select pg_temp.le('2026-12-21');
do $$ declare m jsonb := pg_temp.moi(1)->'moi'; begin
  perform pg_temp.verifier((m->>'duels')::int = 3 and (m->>'victoires')::int = 2, 'J1 : 3 duels comptés, 2 victoires (ni le 4e du jour, ni le bot)');
  perform pg_temp.verifier((m->>'pts_duels')::int = 15 - 5 + 10, 'J1 : duels 15 − 5 + 10');
  perform pg_temp.verifier((m->>'cases')::int = 1 and (m->>'jours')::int = 1 and (m->>'completes')::int = 1 and (m->>'mdj_gagnes')::int = 1,
    'J1 : une case, un jour joué, une journée complète, un match du jour gagné');
  perform pg_temp.verifier((m->>'points')::int = 20 + 4 + 2 + 3 + 5, 'J1 : 20 + 4 + 2 + 3 + 5 = 34 points');
  perform pg_temp.verifier((m->>'rang')::int = 1, 'J1 : 1er');
end $$;
do $$ declare m jsonb := pg_temp.moi(2)->'moi'; begin
  perform pg_temp.verifier((m->>'pts_duels')::int = 0 and (m->>'points')::int = 2, 'J2 : un duel perdu, jamais sous 0 ; un jour joué : 2 points');
end $$;
do $$ declare r jsonb := pg_temp.moi(3); begin
  perform pg_temp.verifier((r->'moi'->>'points')::int = 15 + 2, 'J3 : une victoire contre un meilleur, un jour joué : 17');
  perform pg_temp.verifier((r->>'joueurs')::int = 5, 'cinq joueurs classés (pour J5, ce duel est son 1er du jour : il compte ; le bot n''y est pas)');
  perform pg_temp.verifier(not exists (select 1 from jsonb_array_elements(r->'top') e where (e->'joueur'->>'id')::uuid = pg_temp.j(6)), 'le bot n''est pas dans le classement');
  perform pg_temp.verifier((r->'top'->0->'joueur'->>'pseudo') = 'J1' and (r->'top'->1->'joueur'->>'pseudo') = 'J3', 'J1 (34) puis J3 (17)');
  perform pg_temp.verifier(r->'champion' = 'null'::jsonb and r->'a_departager' = 'null'::jsonb, 'pas de champion pendant le challenge');
end $$;
do $$ declare r jsonb := pg_temp.moi(4); begin
  perform pg_temp.verifier((r->'moi'->>'rang')::int = 3 and (pg_temp.moi(2)->'moi'->>'rang')::int = 3, 'J2 et J4 : 3es ex æquo (2 points, aucune victoire)');
end $$;
-- un second scénario, du 20 au 21 décembre (sans J1)
delete from duels where j0 = pg_temp.j(1) or j1 = pg_temp.j(1);
delete from avent; delete from challenge_mdj;
select pg_temp.duel(3, 2, 3, 1200, 1200, '2026-12-22 10:00');   -- J3 +10, J2 −5
select pg_temp.duel(4, 2, 4, 1200, 1200, '2026-12-22 10:00');   -- J4 +10
insert into challenge_mdj (joueur, jour, gagne) values (pg_temp.j(2), '2026-12-22', true), (pg_temp.j(2), '2026-12-23', false);
-- J2 : 0 (duels) + 2 jours × 2 + 3 + 1 = 8 ; J3 et J4 : 10 + 2 = 12
do $$ declare r jsonb := pg_temp.moi(2); begin
  perform pg_temp.verifier((r->'moi'->>'points')::int = 8 and (r->'moi'->>'rang')::int = 3, 'J2 : 8 points, 3e');
end $$;
insert into challenge_mdj (joueur, jour, gagne) values (pg_temp.j(3), '2026-12-22', false);   -- J3 : +1 → 13
select pg_temp.duel(4, 3, 3, 1210, 1210, '2026-12-23 10:00');   -- J3 : duels 20, 2 jours, match du jour perdu ; J4 : 10 − 5 + 2 jours = 9
do $$ declare r jsonb := pg_temp.moi(3); begin
  perform pg_temp.verifier((r->'moi'->>'points')::int = 25 and (r->'moi'->>'rang')::int = 1, 'J3 : 20 + 4 + 1 = 25, 1er');
end $$;
-- la fin : un seul 1er, champion
select pg_temp.le('2027-01-07');
select pg_temp.verifier((pg_temp.moi(2)->'champion'->>'pseudo') = 'J3', 'le 7 janvier : J3, seul en tête, Champion de Noël');
-- à égalité de points en tête, même avec plus de victoires : à départager par un duel (4 décembre, choix du porteur du projet)
delete from duels; delete from challenge_mdj;
select pg_temp.duel(3, 2, 3, 1200, 1200, '2026-12-22 10:00');   -- J3 : +10, un jour → 12, 1 victoire
-- J4, sans duel : match du jour gagné le 22 (+3), perdu le 23 (+1), une case le 23 (+4), deux jours joués (+4) → 12
insert into challenge_mdj (joueur, jour, gagne) values (pg_temp.j(4), '2026-12-22', true), (pg_temp.j(4), '2026-12-23', false);
insert into avent (joueur, annee, num, via, jour) values (pg_temp.j(4), 2026, 23, 'jour', '2026-12-23');
do $$ declare r jsonb := pg_temp.moi(3); begin
  perform pg_temp.verifier((pg_temp.moi(4)->'moi'->>'points')::int = 12 and (r->'moi'->>'points')::int = 12, 'J3 (1 victoire) et J4 (aucune) : 12 points chacun');
  perform pg_temp.verifier(r->'champion' = 'null'::jsonb and jsonb_array_length(r->'a_departager') = 2, 'à égalité de points : pas de départage aux victoires, un duel');
end $$;
delete from avent;
-- à égalité en tête : un duel les départage (4 décembre, choix du porteur du projet)
delete from duels; delete from challenge_mdj;
select pg_temp.duel(3, 2, 3, 1200, 1200, '2026-12-22 10:00');
select pg_temp.duel(4, 2, 4, 1200, 1200, '2026-12-22 10:00');
do $$ declare r jsonb := pg_temp.moi(3); begin
  perform pg_temp.verifier(r->'champion' = 'null'::jsonb and jsonb_array_length(r->'a_departager') = 2, 'J3 et J4 à égalité (12 points) : à départager');
end $$;
select pg_temp.duel(3, 4, 4, 1210, 1210, '2027-01-05 10:00');   -- pendant le challenge : il compte au classement, pas pour départager
do $$ declare r jsonb := pg_temp.moi(3); begin
  perform pg_temp.verifier((r->'champion'->>'pseudo') = 'J4', 'le duel du 5 janvier a fait la différence : J4 seul en tête');
end $$;
delete from duels;
select pg_temp.duel(3, 2, 3, 1200, 1200, '2026-12-22 10:00');
select pg_temp.duel(4, 2, 4, 1200, 1200, '2026-12-22 10:00');
select pg_temp.duel(3, 5, 3, 1200, 1200, '2027-01-07 09:00');   -- un autre duel après la fin : ne départage rien
select pg_temp.verifier(pg_temp.moi(3)->'champion' = 'null'::jsonb, 'pas encore de duel entre les ex æquo');
select pg_temp.duel(4, 3, 3, 1200, 1200, '2027-01-07 15:00');
select pg_temp.duel(4, 3, 4, 1200, 1200, '2027-01-08 15:00');
do $$ declare r jsonb := pg_temp.moi(4); begin
  perform pg_temp.verifier((r->'champion'->>'pseudo') = 'J3' and r->'a_departager' = 'null'::jsonb, 'le premier duel entre eux après le 6 janvier : J3 Champion de Noël');
end $$;
select pg_temp.verifier(true, 'fin');
delete from duels; delete from challenge_mdj; delete from avent; delete from bots_en_ligne;
select set_config('test.jour', '', false);
