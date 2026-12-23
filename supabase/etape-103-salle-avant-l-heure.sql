-- HandSlam — Étape 103 : la salle d'attente d'un défi programmé ouvre dès qu'il est accepté.
-- À coller dans Supabase : « SQL Editor » → « New query » → coller → « Run ». Peut être relancé sans risque. Nécessite les étapes 2 à 86.
--
-- 23 décembre (demande du porteur du projet) : on peut entrer dans la salle d'attente d'un défi programmé avant l'heure (avant,
-- seulement 5 minutes avant le rendez-vous). Si les deux joueurs sont dans la salle, le match démarre tout de suite, comme pour un
-- défi normal ; être tous les deux dans l'appli, sans être dans la salle, ne le démarre pas (la présence n'est notée qu'ici, par
-- rendez_vous). Le reste ne change pas : pas de salle tant qu'un nouvel horaire attend sa réponse ; le défi est gardé jusqu'à une
-- heure après l'heure prévue.

create or replace function public.rendez_vous(p_id uuid)
returns public.duels language plpgsql security definer set search_path = public as $$
declare d public.duels; moi smallint; c public.creneaux_duel;
begin
  select * into d from duels where id = p_id for update;
  if d is null or auth.uid() is null or auth.uid() not in (d.j0, d.j1) then raise exception 'Duel introuvable'; end if;
  if d.phase <> 'attente' or d.accepte_le is null then return d; end if;     -- déjà commencé, annulé…
  if now() > d.accepte_le + _attente_rdv() then
    update duels set phase = 'annule', maj_le = now() where id = p_id returning * into d;
    return d;
  end if;
  select * into c from creneaux_duel where duel_id = p_id;
  if c.duel_id is not null and c.statut = 'propose' then raise exception 'Un nouvel horaire attend sa réponse'; end if;
  moi := case when auth.uid() = d.j0 then 0 else 1 end;
  if moi = 0 then d.rdv0 := now(); else d.rdv1 := now(); end if;
  if d.rdv0 > now() - _ensemble_rdv() and d.rdv1 > now() - _ensemble_rdv() then
    update duels set rdv0 = d.rdv0, rdv1 = d.rdv1, phase = 'presentation', echeance = now() + interval '45 seconds', maj_le = now()
    where id = p_id returning * into d;
  else
    update duels set rdv0 = d.rdv0, rdv1 = d.rdv1, maj_le = now() where id = p_id returning * into d;
    perform _prevenir_attente(d.id, case when moi = 0 then d.j1 else d.j0 end);
  end if;
  return d;
end $$;
