-- Étape 98 : le Challenge de Noël commence le 20 décembre au lieu du 15 (14 décembre, décision du porteur du projet :
-- l'appli n'est pas encore sur le Play Store). Il finit toujours le 6 janvier.
-- Peut être relancé sans risque. À coller avant le 20 décembre.

create or replace function public._challenge_debut() returns date language sql stable as $$
  select make_date(case when extract(month from _aujourdhui()) = 12 then extract(year from _aujourdhui())::int
                        else extract(year from _aujourdhui())::int - 1 end, 12, 20)
$$;
create or replace function public._challenge_fin() returns date language sql stable as $$
  select (_challenge_debut() + interval '17 days')::date   -- le 6 janvier
$$;

revoke all on function public._challenge_debut(), public._challenge_fin() from public, anon, authenticated;
