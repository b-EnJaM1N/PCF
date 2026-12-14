# Consignes pour Claude (projet HandSlam)

## Le porteur du projet
- Il est français, non-développeur, sur un téléphone Android. Explique simplement, en français, une étape à la fois.
- **Demande-lui avant tout choix qui coûte de l'argent ou qui est difficile à changer ensuite.**
- **Aucun mot de passe ni clé secrète dans le code : le projet GitHub est public.** Pas non plus de détails sur ses démarches commerciales ou administratives (prestataires, remboursements, prix, budgets, dotations, statut d'entreprise) dans les fichiers du dépôt : il les garde de son côté (décision du 27 octobre). (La clé « publishable » de Supabase dans `app/js/config.js` est publique par nature.)
- Quand il faut coller du SQL dans Supabase depuis son téléphone, donne un lien `raw.githubusercontent.com` vers le fichier, ou une requête sur une seule ligne (le collage de plusieurs lignes se passe mal sur téléphone). Éditeur SQL (le redonner **à chaque fois** qu'on lui donne une requête, demande du 6 novembre) : https://supabase.com/dashboard/project/fvfdcyglwngosxfougje/sql/new

## Façon de travailler
- On travaille sur la branche indiquée par la session, on pousse, puis on donne le lien de test https://handslam.fr/preview/ et on ouvre une demande de fusion (dépôt b-EnJaM1N/PCF). Il valide lui-même la fusion → version officielle https://handslam.fr/.
- Après une fusion, repartir de `origin/main` (même nom de branche). Toujours `git fetch` pour vérifier si la fusion a eu lieu avant de lui demander de valider. **Attendre la fin de la mise en ligne de `main`** avant de pousser la branche remise à jour : les mises en ligne partagent une file où une seule peut attendre, et la nouvelle annule celle qui attendait (le 7 novembre, la mise en ligne d'une fusion a ainsi été annulée).
- **Plus de nouvelles fonctionnalités : seulement l'amélioration de l'existant** (décision du 21 novembre, après l'audit). Si une idée ajoute quelque chose de neuf, la noter dans `docs/feuille-de-route.md` et le lui rappeler plutôt que de la coder. Exception validée le 24 novembre : l'événement de Noël (décor, bots, gants, chant, tournoi ; `app/js/noel.js`, actif sur handslam.fr du 1er décembre au 6 janvier).
- **Toujours attendre son feu vert avant de publier** (décision du 4 novembre) : un texte (article des Cahiers, répliques, citations…) se propose d'abord dans la conversation, ou s'envoie en fichier ; il n'entre dans l'appli, même sur la version de test, qu'après son accord. Avant de remplacer ou de réécrire un contenu qu'il a validé, lui proposer les changements. Ne jamais fusionner sans qu'il le demande.
- Le robot « Voix » (enregistrement des répliques avec ElevenLabs) : Claude le lance lui-même (décision du 4 novembre), sur la branche de la session, en annonçant les répliques et les crédits estimés ; pour un gros lot (plus de 1 000 crédits environ), lui demander d'abord.
- Avant de pousser : `npm test` (tests de l'appli) et `npm run lint` (variables inconnues, après un `npm install` ; le robot de mise en ligne le vérifie aussi). Le robot de mise en ligne joue aussi deux vrais matchs dans un navigateur (`npm run test:navigateur`, environ 4 minutes) et bloque la mise en ligne à la moindre erreur. Les tests de la base (`tests/base-de-donnees/lancer.sh`) demandent un PostgreSQL local. Après un changement de répliques : `npm run script-voix`.
- Tout nouveau fichier de l'appli doit être ajouté à la liste de `app/sw.js` (un test le vérifie).
- L'appli : JavaScript sans étape de compilation (`app/`), base et serveur : Supabase (`supabase/`, étapes SQL numérotées + LISEZMOI.md), fonction « Notifier » (N majuscule).

## Où en est le projet
Voir `docs/feuille-de-route.md` (étapes faites, décisions, prochain lot à faire).
- **Transmission entre sessions (demande du 2 décembre)** : la session suivante ne sait que ce qui est écrit. Dès qu'une décision
  importante est prise ou qu'une démarche avance (Play Store, changement de technique, test en cours, choix du porteur du projet),
  mettre à jour **le jour même** le bloc « Où on en est » en haut de la feuille de route (avec la date), pas seulement un fichier
  annexe ni le message de commit. Une démarche qu'il garde pour lui (prestataire…) s'y note sans détails : ce qui se passe et les
  dates, sans nom ni prix.
HandSlam Invaders (jeu à part, prototype `docs/prototypes/handslam-invaders.html`) : voir `docs/invaders.md`. Il est suivi dans une session à part ; ne pas y toucher depuis une session HandSlam (et inversement).
Tirs au but (jeu à part, nom provisoire, prototype `docs/prototypes/tirs-au-but.html`) : voir `docs/tirs-au-but.md`. Même règle : session à part, on n'y touche pas depuis HandSlam (et inversement).
