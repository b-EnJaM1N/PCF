-- Tests de supabase/etape-100-notifications-android.sql : les jetons Firebase de l'appli Android sont des abonnements.
\set QUIET on
\echo Tests de la base de données (étape 100 : notifications de l appli Android)
insert into auth.users select '00000000-0000-0000-0000-000000010001'::uuid, 'android@x.fr';
insert into profils (id, pseudo, numero) values ('00000000-0000-0000-0000-000000010001', 'Android', 0);
create or replace function pg_temp.verifier(ok boolean, msg text) returns void language plpgsql as $$
begin if not coalesce(ok, false) then raise exception 'ÉCHEC : %', msg; end if; raise notice 'ok : %', msg; end $$;
create or replace function pg_temp.refuse(adresse text) returns boolean language plpgsql as $$
begin perform enregistrer_abonnement_push(adresse, '', ''); return false; exception when check_violation then return true; end $$;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000010001', false);
set role authenticated;
select enregistrer_abonnement_push('fcm:dGVzdA:APA91b_x-y.z', '', '');
select pg_temp.refuse('fcm:<script>') as r1 \gset
select pg_temp.refuse('http://exemple.fr') as r2 \gset
reset role;
select pg_temp.verifier(exists (select 1 from abonnements_push where endpoint = 'fcm:dGVzdA:APA91b_x-y.z'
  and joueur = '00000000-0000-0000-0000-000000010001'), 'un jeton Firebase est rangé comme abonnement');
select pg_temp.verifier(:'r1', 'un jeton avec des caractères bizarres est refusé');
select pg_temp.verifier(:'r2', 'une adresse web sans https reste refusée');
