-- Tests de supabase/etape-94-ecran-logo.sql : l'écran du logo passé.
\set QUIET on
\echo Tests de la base de données (étape 94 : écran du logo passé)

create or replace function pg_temp.verifier(ok boolean, msg text) returns void language plpgsql as $$
begin if not coalesce(ok, false) then raise exception 'ÉCHEC : %', msg; end if; raise notice 'ok : %', msg; end $$;
delete from parcours;

set role anon;
select compter_parcours('site', (now() at time zone 'Europe/Paris')::date, 'arrive');
select compter_parcours('site', (now() at time zone 'Europe/Paris')::date, 'entre');
select compter_parcours('site', (now() at time zone 'Europe/Paris')::date, 'arrive');
select compter_parcours('site', (now() at time zone 'Europe/Paris')::date, 'premier_lance');
-- refusés : trop ancien, dans le futur
select compter_parcours('site', (now() at time zone 'Europe/Paris')::date - 31, 'entre');
select compter_parcours('site', (now() at time zone 'Europe/Paris')::date + 1, 'entre');
reset role;

do $$ declare j date := (now() at time zone 'Europe/Paris')::date; begin
  perform pg_temp.verifier((select nouveaux = 2 and entre = 1 and premier_lance = 1 from parcours where arrivee = j and origine = 'site'), 'deux arrivés, un a passé l''écran du logo, un a lancé son match');
  perform pg_temp.verifier((select count(*) = 1 from parcours), 'les envois incohérents sont ignorés');
end $$;
delete from parcours;
