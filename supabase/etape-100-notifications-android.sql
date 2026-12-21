-- PCF — Étape 100 : les notifications dans l'appli Android (Firebase Cloud Messaging, 21 décembre).
--
-- À coller dans Supabase : « SQL Editor » → « New query » → coller → « Run ». Nécessite l'étape 11. Peut être relancé sans risque.
--
-- L'appli Android (une WebView) n'a pas les notifications du web : elle reçoit les siennes par Firebase (Google).
-- Son « abonnement » est un jeton Firebase, rangé dans la même table que ceux du web (abonnements_push), sous la forme
-- « fcm:<jeton> », avec p256dh et auth vides. Ainsi, tout ce qui vérifie « ce joueur a-t-il un abonnement ? » (étapes 11 à 90)
-- marche sans changement ; c'est la fonction « Notifier » qui choisit la façon d'envoyer selon le début de l'adresse.

alter table public.abonnements_push drop constraint if exists endpoint_valide;
alter table public.abonnements_push add constraint endpoint_valide
  check ((endpoint ~ '^https://' or endpoint ~ '^fcm:[A-Za-z0-9_:.-]+$') and char_length(endpoint) < 1000);
