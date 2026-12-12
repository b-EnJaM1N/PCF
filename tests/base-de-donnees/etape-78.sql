-- Tests de supabase/etape-78-poignets-animaux.sql : les poignets vache et girafe à la boutique.
\set QUIET on
\echo Tests de la base de données (étape 78 : poignets vache et girafe)
create or replace function pg_temp.verifier(ok boolean, msg text) returns void language plpgsql as $$
begin if not coalesce(ok, false) then raise exception 'ÉCHEC : %', msg; end if; raise notice 'ok : %', msg; end $$;
select pg_temp.verifier((select count(*) from _catalogue()) = 100, '100 articles au catalogue (étape 97 : les onze gants à grand motif)');
select pg_temp.verifier((select count(*) from _catalogue() where id like 'gantMotif:grand_%' and prix = 800) = 11, 'gants à grand motif : 800 jetons chacun');
select pg_temp.verifier((select count(*) from _catalogue() where (id, prix) in (('camp:guirlande_or', 300), ('camp:cadeaux', 500))) = 2, 'décors de camp : 300 et 500 jetons');
select pg_temp.verifier(not exists (select 1 from _vitrine(current_date) where id like 'camp:%'), 'pas de décor dans la vitrine du jour');
select pg_temp.verifier((select count(*) from _catalogue() where id in ('poignet:vache', 'poignet:girafe') and prix = 800) = 2, 'poignets vache et girafe : 800 jetons chacun');
select pg_temp.verifier((select count(*) from _catalogue() where id in ('poignet:dalmatien', 'gantMotif:dalmatien') and prix = 800) = 2, 'poignet et gant dalmatien : 800 jetons chacun');
