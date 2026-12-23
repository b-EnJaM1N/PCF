-- Tests de supabase/etape-103-salle-avant-l-heure.sql : la salle d'attente d'un défi programmé ouvre dès qu'il est accepté.
\set QUIET on
\echo Tests de la base de données (étape 103 : salle d'attente avant l'heure)

insert into auth.users select ('00000000-0000-0000-0000-0000000000' || lpad(i::text, 2, '0'))::uuid, 'j' || i || '@x.fr' from generate_series(1, 2) i;
insert into profils (id, pseudo, numero) select ('00000000-0000-0000-0000-0000000000' || lpad(i::text, 2, '0'))::uuid, 'Joueur' || i, 1000 + i from generate_series(1, 2) i;
create or replace function pg_temp.u(i int) returns uuid language sql as $$ select ('00000000-0000-0000-0000-0000000000' || lpad(i::text, 2, '0'))::uuid $$;
create or replace function pg_temp.en_tant_que(uid uuid) returns void language plpgsql as $$
begin execute 'reset role'; perform set_config('request.jwt.claim.sub', uid::text, false); execute 'set role authenticated'; end $$;
create or replace function pg_temp.verifier(ok boolean, msg text) returns void language plpgsql as $$
begin if not coalesce(ok, false) then raise exception 'ÉCHEC : %', msg; end if; raise notice 'ok : %', msg; end $$;
create or replace function pg_temp.refuse(sql text, msg text) returns void language plpgsql as $$
begin
  begin execute sql; exception when others then raise notice 'ok : % (%)', msg, sqlerrm; return; end;
  raise exception 'ÉCHEC : % (accepté)', msg;
end $$;

insert into duels (id, j0, j1, points_par_set, sets_gagnants, phase) values
  ('66666666-6666-6666-6666-666666666666', pg_temp.u(1), pg_temp.u(2), 11, 2, 'attente');

do $$
declare r jsonb; d uuid := '66666666-6666-6666-6666-666666666666'; x public.duels;
begin
  -- Un défi programmé dans deux heures, accepté par les deux.
  perform pg_temp.en_tant_que(pg_temp.u(1));
  r := proposer_creneaux_duel(d, jsonb_build_array(jsonb_build_object('debut', now() + interval '2 hours', 'fin', now() + interval '2 hours 15 minutes')));
  perform pg_temp.en_tant_que(pg_temp.u(2));
  r := choisir_creneau_duel(d, now() + interval '2 hours');
  reset role;
  x := (select dd from duels dd where id = d);
  perform pg_temp.verifier(x.phase = 'attente' and x.rdv0 is null and x.rdv1 is null, 'accepter un horaire ne met personne dans la salle d''attente');
  -- Seul dans la salle, deux heures avant : on attend.
  perform pg_temp.en_tant_que(pg_temp.u(2));
  x := rendez_vous(d);
  perform pg_temp.verifier(x.phase = 'attente' and x.rdv1 is not null, 'seul dans la salle avant l''heure : on attend');
  perform pg_temp.verifier((select phase from duels where id = d) = 'attente', 'personne d''autre dans la salle : le match ne démarre pas');
  -- Les deux dans la salle, deux heures avant : le match démarre.
  perform pg_temp.en_tant_que(pg_temp.u(1));
  x := rendez_vous(d);
  perform pg_temp.verifier(x.phase = 'presentation', 'tous les deux dans la salle, même deux heures avant : le match démarre');
end $$;
reset role;
