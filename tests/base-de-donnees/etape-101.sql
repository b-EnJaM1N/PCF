-- Tests de supabase/etape-101-copie-des-fiches.sql : copie de secours d'une fiche qui perd beaucoup de matchs d'un coup.
\set QUIET on
\echo Tests de la base de données (étape 101 : copie de secours des fiches)

insert into auth.users select ('00000000-0000-0000-0000-0000000000' || lpad(i::text, 2, '0'))::uuid, 'j' || i || '@x.fr' from generate_series(1, 2) i;
insert into profils (id, pseudo, numero, fiche) values ('00000000-0000-0000-0000-000000000001', 'J1', 1001, '{"matchs":297,"titres":{"premier":1}}');
create or replace function pg_temp.j(i int) returns uuid language sql as $$ select ('00000000-0000-0000-0000-0000000000' || lpad(i::text, 2, '0'))::uuid $$;
create or replace function pg_temp.en_tant_que(uid text) returns void language plpgsql as $$
begin
  execute 'reset role';
  perform set_config('request.jwt.claim.sub', uid, false);
  execute format('set role %I', case when uid = '' then 'anon' else 'authenticated' end);
end $$;
create or replace function pg_temp.verifier(ok boolean, msg text) returns void language plpgsql as $$
begin if not coalesce(ok, false) then raise exception 'ÉCHEC : %', msg; end if; raise notice 'ok : %', msg; end $$;
create or replace function pg_temp.copies() returns int language sql as $$ select count(*)::int from fiches_copies where joueur = pg_temp.j(1) $$;

update profils set fiche = '{"matchs":298}' where id = pg_temp.j(1);
update profils set fiche = '{"matchs":290}' where id = pg_temp.j(1);
select pg_temp.verifier(pg_temp.copies() = 0, 'un match de plus, ou quelques-uns de moins : pas de copie');
update profils set fiche = '{"matchs":4}' where id = pg_temp.j(1);
select pg_temp.verifier(pg_temp.copies() = 1, 'de 290 à 4 matchs : une copie');
select pg_temp.verifier((select (fiche->>'matchs')::int = 290 and matchs = 290 and matchs_apres = 4 from fiches_copies where joueur = pg_temp.j(1)), 'la copie garde l''ancienne fiche');
select pg_temp.verifier((select (fiche->>'matchs')::int from profils where id = pg_temp.j(1)) = 4, 'la nouvelle fiche est bien enregistrée');
update profils set drapeau = '🇧🇪' where id = pg_temp.j(1);
select pg_temp.verifier(pg_temp.copies() = 1, 'un changement sans la fiche : pas de copie');

-- le joueur, lui, envoie sa fiche (comme l'appli) et ne voit pas les copies
select pg_temp.en_tant_que(pg_temp.j(1)::text);
update profils set fiche = '{"matchs":300}' where id = pg_temp.j(1);
update profils set fiche = '{"matchs":0}' where id = pg_temp.j(1);
do $$ begin
  perform 1 from fiches_copies;
  raise exception 'ÉCHEC : un joueur lit les copies';
exception when insufficient_privilege then raise notice 'ok : un joueur ne lit pas les copies';
end $$;
reset role;
select pg_temp.verifier(pg_temp.copies() = 2, 'remise à zéro par le joueur : copiée aussi');

-- seulement les 5 dernières
do $$ begin for i in 1..6 loop
  update profils set fiche = jsonb_build_object('matchs', 100) where id = pg_temp.j(1);
  update profils set fiche = '{"matchs":1}' where id = pg_temp.j(1);
end loop; end $$;
select pg_temp.verifier(pg_temp.copies() = 5, 'les 5 dernières copies seulement');

-- la remise en place décrite en tête de l'étape
update profils set fiche = '{"matchs":2}' where id = pg_temp.j(1);
update profils p set fiche = c.fiche, maj_le = now() from (select joueur, fiche from fiches_copies where joueur = (select id from profils where pseudo = 'J1') order by copie_le desc, id desc limit 1) c where p.id = c.joueur;
select pg_temp.verifier((select (fiche->>'matchs')::int from profils where id = pg_temp.j(1)) = 100, 'remise en place de la dernière copie');

delete from auth.users where id = pg_temp.j(1);
select pg_temp.verifier(pg_temp.copies() = 0, 'compte supprimé : ses copies aussi');
