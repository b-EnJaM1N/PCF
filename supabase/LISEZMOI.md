# Réglages du projet Supabase de PCF

Projet : `https://fvfdcyglwngosxfougje.supabase.co` (région Europe, Paris).
Tous ces réglages se font une seule fois, depuis le site supabase.com (le navigateur du téléphone suffit).

## 1. Créer la base de données (étape 2)

1. Ouvre https://supabase.com/dashboard/project/fvfdcyglwngosxfougje/sql/new
2. Copie **tout** le contenu du fichier [`etape-2-comptes.sql`](etape-2-comptes.sql) et colle-le dans l'éditeur.
3. Touche **Run**. Le message attendu est « Success. No rows returned ».

Le script peut être relancé sans risque. Il est testé automatiquement (`tests/base-de-donnees/`).

## 1 bis. Duels en ligne (étape 3)

Même manipulation avec le fichier [`etape-3-duels.sql`](etape-3-duels.sql), **après** celui de l'étape 2 :
SQL Editor → New query → coller tout le fichier → **Run** (confirmer si Supabase affiche
« Potential issue detected »). Le script active aussi les mises à jour en direct (Realtime) des duels.

## 1 ter. Niveau officiel, amis et cercles (étape 4)

Même manipulation avec le fichier [`etape-4-classement.sql`](etape-4-classement.sql), **après** celui de l'étape 3.
Il ajoute le niveau officiel (calculé par le serveur à la fin de chaque duel officiel), les amis et les cercles.
À relancer après l'étape 3 si celle-ci est relancée un jour (la recherche afficherait sinon l'ancien niveau).

## 1 quater. Formats courts (match en 1 set, sets de 3 et 1 point)

Même manipulation avec le fichier [`etape-4b-formats.sql`](etape-4b-formats.sql), **après** celui de l'étape 4.
Si un jour on relance les étapes 3 ou 4, il faut relancer ensuite celui-ci.

## 1 quinquies. Tournois en ligne (étape 5)

Même manipulation avec le fichier [`etape-5-tournois.sql`](etape-5-tournois.sql), **après** ceux des étapes 4 et 4b.

## 1 sexies. Sit & Go publics (étape 6)

Même manipulation avec le fichier [`etape-6-sit-and-go.sql`](etape-6-sit-and-go.sql), **après** celui de l'étape 5.
Si un jour on relance les étapes 3 ou 5, il faut relancer celui-ci ensuite.

## 1 septies. Partie rapide (étape 7)

Même manipulation avec le fichier [`etape-7-partie-rapide.sql`](etape-7-partie-rapide.sql), **après** celui de l'étape 6.
Si un jour on relance les étapes 3, 5 ou 6, il faut relancer celui-ci ensuite.

## 1 octies. Calibrage du niveau officiel (étape 8)

Même manipulation avec le fichier [`etape-8-calibrage.sql`](etape-8-calibrage.sql), **après** celui de l'étape 7.
Si un jour on relance l'étape 4, il faut relancer celui-ci ensuite.

## 1 nonies. Poignée de main (étape 9)

Même manipulation avec le fichier [`etape-9-poignee.sql`](etape-9-poignee.sql), **après** celui de l'étape 8.

## 1 decies. Signalements et réveil quotidien (étape 10)

Même manipulation avec le fichier [`etape-10-moderation.sql`](etape-10-moderation.sql), **après** celui de l'étape 9.

**Voir les signalements** : dans Supabase, **Table Editor** → dans la liste à gauche, **signalements_a_traiter**.
Chaque ligne indique le motif, le pseudo signalé, les précisions éventuelles et qui a signalé.

**Retirer un pseudo toi-même** (sans attendre 3 signalements) : copie l'« identifiant_du_joueur » de la ligne,
puis dans **SQL Editor** : `select moderer_pseudo('colle-l-identifiant-ici');` → **Run**.
Le pseudo devient « Joueur » et ne pourra plus être repris.

**Classer un signalement** (comportement, avatar) une fois traité : dans **SQL Editor** :
`update signalements set traite = true where id = 12;` (le numéro est la colonne « id » de la vue).

**Réveil quotidien** : chaque jour, GitHub appelle Supabase pour éviter la mise en pause du projet gratuit
(onglet **Actions** du dépôt → « Réveil de Supabase »). Rien à faire.

## 1 undecies. Notifications (étape 11)

Deux choses à faire, dans cet ordre :

1. **Le fichier SQL** : même manipulation que d'habitude avec [`etape-11-notifications.sql`](etape-11-notifications.sql).
2. **La fonction « notifier »** (le petit programme qui envoie les notifications) :
   1. Dans Supabase, menu de gauche : **Edge Functions** → **Deploy a new function** → **Via Editor**.
   2. Nom de la fonction : `Notifier` (exactement, avec la majuscule : c'est le nom utilisé par le projet).
   3. Efface l'exemple, puis colle tout le contenu de
      [`functions/notifier/index.ts`](functions/notifier/index.ts)
      (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/functions/notifier/index.ts).
   4. **Deploy function**.
   5. Dans la page de la fonction : **Details** (ou **Settings**) → désactive **Verify JWT with legacy secret**
      (ou « Enforce JWT verification ») → **Save**. Sans ça, la base ne peut pas l'appeler.

Aucune clé à copier : la fonction crée elle-même ses clés d'envoi au premier appel et les garde dans la base.
Pour vérifier : dans l'appli, **Options (⚙️)** → **Notifications** → **Activer les notifications**.

## 1 duodecies. Notification de test (étape 12)

1. Même manipulation que d'habitude avec [`etape-12-test-notification.sql`](etape-12-test-notification.sql).
2. **Mettre à jour la fonction « notifier »** : **Edge Functions** → **notifier** → onglet **Code** →
   remplace tout le code par la nouvelle version de [`functions/notifier/index.ts`](functions/notifier/index.ts) →
   **Deploy** (les réglages, dont « Verify JWT » désactivé, sont conservés).

Ensuite, dans l'appli : **Options (⚙️)** → **Notifications** → **Envoyer une notification de test**.

## 1 terdecies. Les jetons (étape 13)

Même manipulation que d'habitude avec [`etape-13-jetons.sql`](etape-13-jetons.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-13-jetons.sql).
Elle crée les portefeuilles : 1 000 jetons de bienvenue, bonus quotidien en série (50 à 200), renflouement
sous 100 jetons (+200, une fois par jour) et quelques jetons pour les victoires contre les bots (100 par jour au plus).

## 1 quattuordecies. Les mises en jetons (étape 14)

Même manipulation avec [`etape-14-mises.sql`](etape-14-mises.sql), **après** l'étape 13
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-14-mises.sql).
Supabase peut afficher « Potential issue detected » : c'est normal, confirmer.
Elle ajoute les mises (50, 100, 200, 500 ou 1 000 jetons) aux défis, à la Partie rapide et aux Sit & Go à 8,
avec 10 % de commission.

## 1 quindecies. Freeroll, défis du jour, classement du mois (étape 15)

Même manipulation avec [`etape-15-freeroll.sql`](etape-15-freeroll.sql), **après** l'étape 14
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-15-freeroll.sql).
Supabase peut afficher « Potential issue detected » : c'est normal, confirmer.

## 1 sedecies. Rappel du freeroll (étape 16)

1. Même manipulation avec [`etape-16-rappel-freeroll.sql`](etape-16-rappel-freeroll.sql)
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-16-rappel-freeroll.sql).
   Elle active le minuteur du serveur (pg_cron) : chaque soir vers 19 h 50, les inscrits au freeroll sont prévenus.
2. **Mettre à jour la fonction « Notifier »** : **Edge Functions** → **Notifier** → onglet **Code** →
   remplace tout le code par la nouvelle version de [`functions/notifier/index.ts`](functions/notifier/index.ts)
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/functions/notifier/index.ts) → **Deploy**.

## 1 septendecies. La boutique (étape 17)

Même manipulation avec [`etape-17-boutique.sql`](etape-17-boutique.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-17-boutique.sql).

## 1 duodevicies. Les tournois programmés (étape 18)

1. Même manipulation avec [`etape-18-tournois-programmes.sql`](etape-18-tournois-programmes.sql)
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-18-tournois-programmes.sql).
   Supabase peut afficher « Potential issue detected » : c'est normal, confirmer.
   Elle crée le programme (Le Midi, L'Apéro, Le Nocturne, le Grand Chelem du dimanche) et un minuteur (toutes les 5 minutes)
   qui prévient les inscrits 10 minutes avant le départ.
2. **Mettre à jour la fonction « Notifier »** (même manipulation qu'à l'étape 16) : le message du rappel des tournois programmés.

## 1 undevicies. Les dotations façon poker (étape 19)

Même manipulation avec [`etape-19-dotations.sql`](etape-19-dotations.sql), **après** l'étape 18
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-19-dotations.sql).

## 1 vicies. Les Sit & Go à mise façon poker (étape 20)

Même manipulation avec [`etape-20-dotations-sit-and-go.sql`](etape-20-dotations-sit-and-go.sql), **après** l'étape 19
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-20-dotations-sit-and-go.sql).

## 1 unvicies. Les bots dans les tournois (étape 21)

Même manipulation avec [`etape-21-bots-tournois.sql`](etape-21-bots-tournois.sql), **après** l'étape 20
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-21-bots-tournois.sql).
Elle crée les comptes des bots (Rocky 🤖, Papyrus 🤖… : ils apparaissent dans **Authentication → Users** avec une adresse
en `@bots.handslam.fr`, personne ne peut s'y connecter), allège le programme (freeroll chaque soir, Grand Chelem le dimanche)
et ajoute un minuteur qui lance les tournois à l'heure, chaque minute.

## 1 duovicies. Les messages rapides en duel (étape 22)

Même manipulation avec [`etape-22-messages-rapides.sql`](etape-22-messages-rapides.sql), **après** l'étape 21
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-22-messages-rapides.sql).
Elle permet d'envoyer un message tout fait à son adversaire, un avant le match et un après. Le serveur vérifie
que le message existe, qu'il arrive au bon moment, et que le chambrage n'est envoyé qu'entre amis.

## 1 tervicies. Le tirage au sort des tableaux (étape 23)

Même manipulation avec [`etape-23-tirage-au-sort.sql`](etape-23-tirage-au-sort.sql), **après** l'étape 22
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-23-tirage-au-sort.sql).
Elle tire les tableaux au sort, comme au tennis : seuls les meilleurs niveaux sont têtes de série (la moitié du tableau,
32 au plus : 4 sur 8, 8 sur 16, 16 sur 32, 32 à partir de 64), les autres joueurs sont placés au hasard,
et le hasard départage les joueurs de même niveau. Elle envoie aussi le score en direct du match voisin, pour l'écran d'attente.

## 1 quater vicies. 32 bots, choisis selon la mise (étape 24)

Même manipulation avec [`etape-24-bots-par-niveau.sql`](etape-24-bots-par-niveau.sql), **après** l'étape 23
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-24-bots-par-niveau.sql).
Elle crée 17 nouveaux bots (32 en tout, tous différents) et les rend plus ou moins forts contre les humains ; les bots
sont choisis selon la mise (faibles à 50, moyens à 100 et 200, forts à 500, 1 000 et au Grand Chelem). Un seul humain suffit
pour lancer le freeroll, un tournoi programmé ou un Sit & Go (après 2 minutes d'attente). Les bots comptent dans la cagnotte
comme s'ils avaient payé (sauf au freeroll), et chaque humain est payé selon sa vraie place dans le tableau.
Si on relance un jour l'étape 21, il faut relancer celle-ci ensuite.

## 1 quinquies vicies. Partie rapide à mise contre un bot (étape 25)

Même manipulation avec [`etape-25-mise-contre-bot.sql`](etape-25-mise-contre-bot.sql), **après** l'étape 24
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-25-mise-contre-bot.sql).
En partie rapide à mise, quand personne n'arrive, le match contre un bot se joue pour de vrai sur le serveur : la mise est
prélevée au début, le joueur qui gagne remporte 1,8 fois la mise, et si le bot gagne, la mise est perdue. Le bot est choisi
selon la mise (faibles à 50, moyens à 100 et 200, forts à 500 et 1 000). Les bots ne paient rien et ne gagnent rien.
Si on relance un jour l'étape 14 ou 21, il faut relancer celle-ci ensuite.

## 1 sexies vicies. Plus de sets à rallonge (étape 26)

Même manipulation avec [`etape-26-plafond-des-sets.sql`](etape-26-plafond-des-sets.sql), **après** l'étape 25
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-26-plafond-des-sets.sql).
Il faut toujours 2 points d'écart en sets de 11 et de 7, mais à 14 partout (sets de 11) ou 9 partout (sets de 7),
point décisif : le premier à 15 (ou 10) gagne le set. Si on relance un jour l'étape 3 ou 4b, il faut relancer celle-ci ensuite.

## 1 septies vicies. Partie rapide amicale et heads-up (étape 27)

Même manipulation avec [`etape-27-heads-up.sql`](etape-27-heads-up.sql), **après** l'étape 26
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-27-heads-up.sql).
La partie rapide devient toujours amicale (sans effet sur le niveau officiel). Les Sit & Go gagnent des salles à deux
(heads-up), sans mise ou à 50, 100, 200, 500 ou 1 000 jetons : le gagnant prend toute la cagnotte (1,8 fois la mise) ;
seul depuis 2 minutes, un bot choisi selon la mise complète la salle.
Si on relance un jour l'étape 14, 18 ou 24, il faut relancer celle-ci ensuite.

## 1 duodetricies. Mises dans toutes les salles de Sit & Go (étape 28)

Même manipulation avec [`etape-28-mises-toutes-tailles.sql`](etape-28-mises-toutes-tailles.sql), **après** l'étape 27
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-28-mises-toutes-tailles.sql).
On peut miser dans toutes les salles (2, 8, 16, 32, 64) ; la cagnotte se partage comme au poker selon la taille.
Si on relance un jour l'étape 27, il faut relancer celle-ci ensuite.

## 1 undetricies. Une vraie échelle de bots (étape 29)

Même manipulation avec [`etape-29-echelle-des-bots.sql`](etape-29-echelle-des-bots.sql), **après** l'étape 28
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-29-echelle-des-bots.sql).
Les bots qui complètent les salles et les tournois sont plus forts à chaque mise : 50 (850 à 1 050), 100 (1 000 à 1 200),
200 (1 150 à 1 350), 500 (1 300 à 1 500), 1 000 et Grand Chelem (1 450 et plus). Sans mise et freeroll : n'importe lesquels.
Si on relance un jour l'étape 24 ou 25, il faut relancer celle-ci ensuite.

## 1 tricies. Patience en salle de Sit & Go (étape 30)

Une seule ligne, dans [`etape-30-patience-en-salle.sql`](etape-30-patience-en-salle.sql) : en salle, un joueur sans signe de vie
(téléphone en veille, autre appli ouverte) reste inscrit 3 minutes au lieu de 45 secondes, le temps que les bots arrivent (2 minutes).

## 1 untricies. Les divisions (étape 31)

Même manipulation avec [`etape-31-divisions.sql`](etape-31-divisions.sql), **après** l'étape 30
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-31-divisions.sql).
Divisions selon le niveau officiel : Bronze, Argent (1 100), Or (1 250), Platine (1 400), Diamant (1 550) ; on monte dès le seuil,
on ne redescend que 20 points sous le seuil. Classement dans chaque division : 10 duels officiels minimum, actif depuis 30 jours.
**À coller avant de valider la demande de fusion** (l'appli lit la nouvelle colonne « division »).

## 1 duotricies. Le dossier de l'adversaire (étape 32)

Même manipulation avec [`etape-32-dossier.sql`](etape-32-dossier.sql), **après** l'étape 31
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-32-dossier.sql).
Avant un match en ligne, l'appli demande au serveur les coups des 50 derniers matchs en ligne de l'adversaire
(vus de son côté, sans le nom de ses adversaires) et en tire ses habitudes. Sans cette étape, le dossier affiche
simplement « Dossier indisponible » : on peut la coller avant ou après la fusion.

## 1 tritricies. 64 bots en ligne (étape 33)

Même manipulation avec [`etape-33-64-bots.sql`](etape-33-64-bots.sql), **après** l'étape 32
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-33-64-bots.sql).
32 bots de plus (Chamalou, Petit Scarabée, La Sorcière, Big Bang…), répartis sur toute l'échelle des niveaux : une salle de 64
joueurs peut maintenant être complétée par des bots tous différents. L'entraînement garde ses 15 bots.
Si on relance un jour l'étape 21 ou 24, il faut relancer celle-ci ensuite.

## 1 quatertricies. Défi avec enjeu entre amis (étape 34)

Même manipulation avec [`etape-34-enjeux.sql`](etape-34-enjeux.sql), **après** l'étape 33
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-34-enjeux.sql).
En défiant un ami, on peut ajouter un enjeu court (« Qui fait la vaisselle ce soir ? ») : 60 caractères au plus,
sans argent ni gros mots, et seulement entre amis. L'ami accepte le défi et l'enjeu ; le perdant est annoncé à la fin.
Sans cette étape, l'envoi d'un défi avec enjeu affiche une erreur (les défis sans enjeu marchent normalement).

## 1 quinquatricies. Le championnat du cercle (étape 35)

Même manipulation avec [`etape-35-championnat.sql`](etape-35-championnat.sql), **après** l'étape 34
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-35-championnat.sql).
Dans un cercle, « Organiser un tournoi du cercle » propose aussi un **championnat** : chacun contre tous (aller simple ou
aller-retour), pendant 3 jours, 1 semaine ou 2 semaines, de 3 à 10 joueurs. 2 points par victoire ; à égalité, le match entre
les deux joueurs, puis les sets gagnés, puis les points gagnés. Match pas joué à la fin : gagné par celui qui a essayé, perdu
pour les deux sinon. Enjeu facultatif (le dernier s'y colle), que l'organisateur ou le responsable du cercle peut effacer.
Sans cette étape, la création d'un championnat affiche une erreur (les tournois à élimination marchent normalement).

## 1 sextricies. Le championnat de chaque semaine (étape 36)

Même manipulation avec [`etape-36-championnat-hebdo.sql`](etape-36-championnat-hebdo.sql), **après** l'étape 35
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-36-championnat-hebdo.sql).
Un championnat peut se répéter **chaque semaine** : du lundi 12 h au dimanche 22 h (heure de Paris). À la fin, l'édition suivante
est créée avec les mêmes réglages et les mêmes joueurs (chacun peut se désinscrire jusqu'au lundi 12 h) ; elle part toute seule
le lundi à 12 h s'il y a au moins 3 joueurs. La série s'arrête si l'organisateur ou le responsable l'arrête, si une édition est
annulée, ou si personne n'a joué de la semaine. Le minuteur (pg_cron, comme pour les tournois) passe toutes les 5 minutes.


## 1 septtricies. Le rendez-vous des défis (étape 37)

Même manipulation avec [`etape-37-rendez-vous.sql`](etape-37-rendez-vous.sql), **après** l'étape 36
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-37-rendez-vous.sql).
Accepter un défi (ou rejoindre un défi par lien) ne lance plus le match tout de suite : celui qui accepte entre dans une salle
d'attente, celui qui a défié reçoit la notification « accepté », et le match démarre dès que les deux sont dans la salle d'attente.
Un défi accepté mais jamais joué est annulé au bout de 24 heures, sans vainqueur (les mises ne sont prélevées qu'au vrai départ).
Les matchs de tournoi ne changent pas. **À coller avant de fusionner** : sinon, la nouvelle appli ne trouve pas la salle d'attente.


## 1 octotricies. Le genre dans la carte d'un joueur (étape 38)

Même manipulation avec [`etape-38-genre.sql`](etape-38-genre.sql), **après** l'étape 37
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-38-genre.sql).
La carte d'un joueur (amis, membres d'un cercle) donne son genre, pour écrire « Défiée ✓ » à une amie.
Sans cette étape, tout le monde reste « Défié ✓ » : on peut la coller avant ou après la fusion.


## 1 noventricies. Qui est en ligne (étape 39)

Même manipulation avec [`etape-39-en-ligne.sql`](etape-39-en-ligne.sql), **après** l'étape 38
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-39-en-ligne.sql).
L'appli ouverte signale « je suis là » toutes les minutes ; les amis et les membres d'un même cercle voient un point vert
(en ligne) ou orange (en match). Rien d'autre (ni l'heure, ni « vu il y a… »). Option dans Options › Confidentialité pour ne
pas se montrer. Sans cette étape, aucun point ne s'affiche : on peut la coller avant ou après la fusion.


## 1 quadragies. Prévenir celui qu'on attend (étape 40)

1. Même manipulation avec [`etape-40-rappel-rdv.sql`](etape-40-rappel-rdv.sql), **après** l'étape 39
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-40-rappel-rdv.sql).
   Quand un joueur entre dans la salle d'attente d'un défi accepté et que l'autre n'y est pas, l'autre reçoit
   « ⏳ X t'attend ! » (au plus une fois toutes les 10 minutes).
2. **Mettre à jour la fonction « Notifier »** : **Edge Functions** → **Notifier** → onglet **Code** →
   remplace tout le code par la nouvelle version de [`functions/notifier/index.ts`](functions/notifier/index.ts)
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/functions/notifier/index.ts) → **Deploy**.
   (Nouveau message « X t'attend », et « X a accepté ton défi » parle maintenant de la salle d'attente.)

## 1 quadragies semel. Personne n'annule le Grand Chelem (étape 41)

Même manipulation avec [`etape-41-tournois-automatiques.sql`](etape-41-tournois-automatiques.sql), **après** l'étape 40
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-41-tournois-automatiques.sql).
Correction : un inscrit (ou même n'importe qui) pouvait lancer avant l'heure ou annuler un tournoi automatique
(Grand Chelem, freeroll, Sit & Go), ou un tournoi dont le créateur avait supprimé son compte. Désormais, les tournois
automatiques partent tout seuls et personne ne les annule ; un tournoi entre amis sans créateur reste géré par ses inscrits.
À coller dès que possible (avant ou après la fusion).

## 1 quadragies bis. Un Sit & Go n'est pas le Grand Chelem (étape 42)

Même manipulation avec [`etape-42-salles-sit-and-go.sql`](etape-42-salles-sit-and-go.sql), **après** l'étape 41
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-42-salles-sit-and-go.sql).
Correction : « Entrer » dans un Sit & Go de 64 joueurs à 1 000 jetons envoyait dans le Grand Chelem (erreur
« duplicate key… » si on y était déjà inscrit), et un Sit & Go de 64 sans mise, dans le freeroll. À coller dès que possible.

## 1 quadragies ter. Le compteur de visites (étape 43)

Même manipulation avec [`etape-43-visites.sql`](etape-43-visites.sql), **après** l'étape 42
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-43-visites.sql).
Chaque téléphone signale au plus une fois par jour « j'ai ouvert l'appli », sans identifiant ; le serveur garde des totaux
par jour et par origine (site, appli Android, appli installée). La version de test ne compte pas.
Pour lire les chiffres (éditeur SQL, une ligne) : `select * from visites order by jour desc, origine limit 60;`

## 1 quadragies quater. La fidélité des joueurs (étape 44)

Même manipulation avec [`etape-44-fidelite.sql`](etape-44-fidelite.sql), **après** l'étape 43
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-44-fidelite.sql).
Deux chiffres de plus, toujours anonymes : les visiteurs revenus de la veille, et les téléphones qui viennent de jouer
leur 3e match. Ne pas relancer l'étape 43 ensuite (elle remettrait l'ancienne version du compteur).
Pour lire les chiffres (une ligne) : `select jour, sum(visiteurs) visiteurs, sum(nouveaux) nouveaux, sum(revenus) revenus, sum(trois_matchs) trois_matchs from visites group by jour order by jour desc limit 30;`

## 1 quadragies quinquies. Des bots de tous les niveaux (étape 45)

Même manipulation avec [`etape-45-bots-panaches.sql`](etape-45-bots-panaches.sql), **après** l'étape 44
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-45-bots-panaches.sql).
Sans mise, à 50 et à 100 jetons (et au freeroll), les bots qui complètent une salle sont panachés : débutants, moyens,
forts et redoutables à tour de rôle. Le jour où les grosses mises reviennent, relancer l'étape 29 remet l'échelle d'origine.

## 1 quadragies sexies. 8 secondes par coup (étape 46)

Même manipulation avec [`etape-46-huit-secondes.sql`](etape-46-huit-secondes.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-46-huit-secondes.sql).
**À coller avant de valider la version de l'appli à 8 secondes** : sinon, en ligne, le serveur jouerait un coup au hasard
au bout de 5 secondes alors que la barre de l'appli n'est pas finie.

## 1 quadragies septies. Nouveaux gestes de victoire (étape 47)

Même manipulation avec [`etape-47-nouveaux-gestes.sql`](etape-47-nouveaux-gestes.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-47-nouveaux-gestes.sql).
Ajoute au catalogue de la boutique le poing sur le cœur, le salut militaire et le micro qui tombe. **À coller avant de valider
l'appli** : sinon, ces trois gestes s'afficheraient dans la boutique mais l'achat serait refusé.

## 1 quadragies octies. Écrire son message à un ami (étape 48)

Même manipulation avec [`etape-48-message-ecrit.sql`](etape-48-message-ecrit.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-48-message-ecrit.sql).
Entre amis, avant ou après un duel, on peut écrire son propre message (60 caractères au plus, sans gros mots, sans argent,
sans lien). **À coller avant de valider l'appli** : sinon, le message écrit est refusé (les phrases toutes faites marchent).

## 1 quadragies novies. La réserve de temps (étape 49)

Même manipulation avec [`etape-49-reserve-de-temps.sql`](etape-49-reserve-de-temps.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-49-reserve-de-temps.sql).
Plus aucun coup joué au hasard : après les 8 secondes d'un coup, on puise dans une réserve de 20 secondes pour tout le match ;
réserve épuisée, un avertissement la première fois, puis un point de pénalité à chaque fois. **À coller avant de tester la
version de test** (elle utilise le même serveur). En attendant la fusion, l'ancienne version de l'appli continue de marcher ;
seul l'affichage du score peut se tromper d'un point après une pénalité (le serveur, lui, compte juste).

## 1 quinquagies. Le nombre de matchs par jour (étape 50)

Même manipulation avec [`etape-50-matchs-par-jour.sql`](etape-50-matchs-par-jour.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-50-matchs-par-jour.sql).
Chaque téléphone signale « un match terminé » à la fin de chaque match, toujours sans aucun identifiant (en ligne, chacun des
deux joueurs compte le sien). Pour lire les chiffres (une ligne) :
`select to_char(jour,'DD/MM') j, sum(visiteurs) v, sum(nouveaux) n, sum(revenus) r, sum(trois_matchs) t, sum(matchs) m from visites group by jour order by jour desc limit 30;`

## 1 quinquagies semel. Rattrapage du championnat de chaque semaine (étape 51)

Même manipulation avec [`etape-51-rattrapage-championnat-hebdo.sql`](etape-51-rattrapage-championnat-hebdo.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-51-rattrapage-championnat-hebdo.sql).
Constaté le 29 octobre : l'étape 36 n'avait jamais été collée, et « Créer le championnat » échouait. Ce fichier reprend l'étape 36
sans écraser la version plus récente de `arreter_serie` (étape 41). **Ne pas recoller l'étape 36 seule.**

## 1 quinquagies bis. Le smash (étape 52)

Même manipulation avec [`etape-52-smash.sql`](etape-52-smash.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-52-smash.sql).
Un appui long sur un signe joue un « smash » (gros son, secousse, vibration), un par set et par joueur, pour le spectacle :
le serveur le transmet à l'adversaire, dont le téléphone vibre aussi. **À coller avant de valider l'appli** (sans elle, en
ligne, le smash n'est vu que par celui qui le joue). Si on relance un jour l'étape 49, relancer celle-ci ensuite.

## 1 quinquagies ter. Les messages entre les sets et les annonces (étape 53)

Même manipulation avec [`etape-53-messages-entre-sets.sql`](etape-53-messages-entre-sets.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-53-messages-entre-sets.sql).
Pendant la pause entre deux sets, chacun peut envoyer un message (ouvrir la fenêtre laisse 30 secondes au moins) ; des
« annonces » au début de chaque set (« J'ouvre avec Pierre. », « Ne joue pas Feuille. »…). **À coller avant de valider l'appli.**

## 1 quinquagies quater. Le smash réussi sonne l'adversaire (étape 54)

Même manipulation avec [`etape-54-smash-sonne.sql`](etape-54-smash-sonne.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-54-smash-sonne.sql).
Un smash qui gagne le point sonne l'adversaire : au coup suivant, pas de coup pendant les 4 premières secondes (le serveur
refuse un coup trop tôt). **À coller avant de valider l'appli.** Si on relance un jour l'étape 49 ou 52, relancer celle-ci ensuite.
Mise à jour du 1er novembre : un smash qui donne le set (ou le match) ne sonne plus personne (pas de KO au début du set
suivant) : **recoller cette étape une fois**.

## 1 quinquagies quinquies. Roland dit les surnoms d'un trait (étape 55 et fonction « Surnoms »)

Seuls les surnoms vraiment portés sont enregistrés, une fois chacun, par la fonction « Surnoms » (ElevenLabs, voix de Roland),
puis servis à tous ceux qui les portent. Limites pour protéger les crédits : 3 surnoms nouveaux par joueur et par jour,
60 par jour en tout. Trois choses à faire, dans cet ordre :

1. **Le fichier SQL** : même manipulation que d'habitude avec [`etape-55-surnoms-voix.sql`](etape-55-surnoms-voix.sql)
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-55-surnoms-voix.sql).
   Il crée le stockage public « surnoms » et la table qui compte les enregistrements.
2. **La clé ElevenLabs, en secret** : menu de gauche **Edge Functions** → **Secrets** → **Add new secret** :
   nom `ELEVENLABS_API_KEY`, valeur : une clé d'API ElevenLabs (sur elevenlabs.io : profil → **API Keys** → en créer une).
   La clé ne s'écrit nulle part ailleurs (ni dans le code, ni dans une conversation).
3. **La fonction « Surnoms »** : **Edge Functions** → **Deploy a new function** → **Via Editor** → nom `Surnoms`
   (avec la majuscule et le s) → efface l'exemple, colle tout le contenu de [`functions/surnom/index.ts`](functions/surnom/index.ts)
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/functions/surnom/index.ts) → **Deploy function**.
   Puis, dans la page de la fonction : **Details** (ou **Settings**) → désactive **Verify JWT with legacy secret** → **Save**
   (comme pour Notifier : sinon les joueurs connectés sont refusés ; la fonction vérifie elle-même que le joueur est connecté).

Pour vérifier : connecté, joue un match ; au match suivant, Roland dit ton surnom. Les fichiers sont visibles dans **Storage** → **surnoms**.

## 1 quinquagies sexies. Retrait des surnoms dits par Roland (étape 56)

Abandonnés le 3 novembre (les surnoms restent écrits dans l'appli). Quatre choses à faire :
1. **Le fichier SQL** : même manipulation que d'habitude avec [`etape-56-retrait-surnoms-voix.sql`](etape-56-retrait-surnoms-voix.sql)
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-56-retrait-surnoms-voix.sql).
2. **Supprimer la fonction** : **Edge Functions** → **Surnoms** → **Settings** (ou les trois points) → **Delete function**.
3. **Supprimer le stockage « surnoms »** (Supabase interdit de le faire en SQL) : **Storage** → **surnoms** → **Delete bucket**.
4. **Supprimer le secret** : **Edge Functions** → **Secrets** → `ELEVENLABS_API_KEY` → supprimer. (Et, sur elevenlabs.io, supprimer
   la clé d'API créée pour l'occasion.)

## 1 quinquagies septies. Plus de mises ; des jetons gagnés en jouant (étape 57)

Même manipulation que d'habitude avec [`etape-57-sans-mises.sql`](etape-57-sans-mises.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-57-sans-mises.sql).
Les mises de jetons entre joueurs sont refusées partout (défis, partie rapide, heads-up, Sit & Go, tournois programmés) ; les
entrées déjà payées sont rendues. Chaque match terminé rapporte des jetons (+5, +10 de plus pour une victoire, exploits), au plus
150 par jour. **À coller avant de valider l'appli.**

## 1 quinquagies octies. Le parcours des nouveaux joueurs (étape 58)

Même manipulation que d'habitude avec [`etape-58-parcours-nouveaux.sql`](etape-58-parcours-nouveaux.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-58-parcours-nouveaux.sql).
Un nouveau tableau « parcours », rangé par **jour d'arrivée** : combien de nouveaux sont arrivés ce jour-là, combien ont fini
leur premier match, combien sont revenus le lendemain, combien une semaine plus tard (entre le 7e et le 13e jour). Toujours
sans aucun identifiant : le téléphone garde lui-même son jour d'arrivée. Seuls les téléphones arrivés avec la nouvelle version
sont suivis. **À coller avant la fusion.** Pour lire les chiffres (une ligne) :
`select to_char(arrivee,'DD/MM') arrivee, sum(nouveaux) n, sum(premier_match) fini_1er_match, sum(retour_1j) revenu_j1, sum(retour_7j) revenu_j7 from parcours group by arrivee order by arrivee desc limit 30;`

## 1 quinquagies nonies. Le premier match des nouveaux : lancé, un coup joué (étape 59)

Même manipulation que d'habitude avec [`etape-59-premier-match-lance.sql`](etape-59-premier-match-lance.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-59-premier-match-lance.sql).
Deux colonnes de plus dans « parcours » : les nouveaux qui ont **lancé** leur premier match, et ceux qui y ont **joué un coup**
(pour savoir où décrochent ceux qui ne le finissent pas). Toujours anonyme. **À coller avant la fusion.** Pour lire (une ligne) :
`select to_char(arrivee,'DD/MM') arrivee, sum(nouveaux) n, sum(premier_lance) lance, sum(premier_coup) un_coup, sum(premier_match) fini, sum(retour_1j) j1, sum(retour_7j) j7 from parcours group by arrivee order by arrivee desc limit 30;`

## 1 sexagies. Plus de défi « freeroll » dans les défis du jour (étape 60)

Même manipulation que d'habitude avec [`etape-60-defis-sans-freeroll.sql`](etape-60-defis-sans-freeroll.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-60-defis-sans-freeroll.sql).
Le freeroll étant caché dans la version de lancement, le défi « Participe au freeroll de 20 h » n'est plus tiré au sort ;
les 3 défis du jour sont tirés parmi les 8 autres. Rien à changer dans l'appli.

## 1 sexagies semel. Les objets du club à la boutique (étape 61)

Même manipulation que d'habitude avec [`etape-61-objets-du-club.sql`](etape-61-objets-du-club.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-61-objets-du-club.sql).
Quatre articles de plus : le gant « Trois signes » (800), le gant Club HandSlam (2 000), la chevalière HandSlam (800) et le
poignet Club (300). Ils ne se vendent que sur la version de test pour l'instant, et restent hors de la vitrine du jour
(le tirage des autres articles ne change pas). **À coller avant de les essayer sur la version de test.**

## 1 sexagies bis. Les gants à un seul signe (étape 62)

Même manipulation que d'habitude avec [`etape-62-gants-un-signe.sql`](etape-62-gants-un-signe.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-62-gants-un-signe.sql).
Trois articles de plus (800 chacun) : le gant « Pierre », le gant « Feuille » et le gant « Ciseaux ». Comme ceux de l'étape 61 :
version de test seulement, hors de la vitrine du jour. Le gant « Trois signes » (étape 61) sort du catalogue.

## 1 octogies primo. La pause de 45 secondes entre les sets, pour le replay (étape 81)

Même manipulation que d'habitude avec [`etape-81-pause-replay.sql`](etape-81-pause-replay.sql), **après** l'étape 80
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-81-pause-replay.sql).
En duel, la pause entre deux sets dure 45 secondes au lieu de 30 : le replay du moment fort du set passe d'abord (on peut le
passer), puis il reste 30 secondes. Le set repart toujours dès que les deux joueurs sont prêts. **À coller avant la fusion.**

## 1 octogies secundo. Le dossier de l'adversaire, plus complet (étape 82)

Même manipulation que d'habitude avec [`etape-82-dossier-complet.sql`](etape-82-dossier-complet.sql), **après** l'étape 81
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-82-dossier-complet.sql).
Le dossier renvoie en plus ses smashs et le format de chaque match (pour retrouver ses débuts de set) ; les anciennes versions
de l'appli ignorent ces champs. À recoller aussi : l'étape 68 corrigée le 19 novembre (Supabase refusait sa fonction).

## 1 octogies tertio. Le dossier, seulement contre de vrais joueurs (étape 83)

Même manipulation que d'habitude avec [`etape-83-dossier-humains.sql`](etape-83-dossier-humains.sql), **après** l'étape 82
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-83-dossier-humains.sql).
Le dossier d'un joueur (et son fantôme) ne compte plus ses matchs contre les bots des tournois en ligne ; le dossier d'un bot
en ligne compte toujours les siens.

## 1 octogies quarto. Programmer un match de tournoi (étape 84)

1. Même manipulation que d'habitude avec [`etape-84-creneaux-match.sql`](etape-84-creneaux-match.sql), **après** l'étape 83
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-84-creneaux-match.sql).
   Dans un tournoi ou un championnat à date limite, « 📅 Programmer le match » : un joueur propose des plages, l'autre choisit une
   heure (rendez-vous), propose d'autres plages ou décline ; rappels 10 minutes avant et à l'heure (minuteur, chaque minute) ;
   15 minutes après l'heure, celui qui était là peut réclamer la victoire par forfait.
2. **Mettre à jour la fonction « Notifier »** : **Edge Functions** → **Notifier** → onglet **Code** →
   remplace tout le code par la nouvelle version de [`functions/notifier/index.ts`](functions/notifier/index.ts)
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/functions/notifier/index.ts) → **Deploy**.

## 1 octogies quinto. Programmer un défi entre joueurs (étape 85)

1. Même manipulation que d'habitude avec [`etape-85-programmer-defi.sql`](etape-85-programmer-defi.sql), **après** l'étape 84
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-85-programmer-defi.sql).
   Sur un défi pas encore commencé (envoyé, reçu ou accepté), « 📅 » : les mêmes créneaux que pour les tournois ; choisir une heure
   accepte le défi, gardé jusqu'à une heure après l'heure prévue (pas de forfait : ensuite, annulé sans vainqueur).
2. **Mettre à jour la fonction « Notifier »** (même manipulation) : une notification de défi programmé ouvre « Défis »

## 1 centies tertius. La salle d'attente d'un défi programmé ouvre dès qu'il est accepté (étape 103)

1. Même manipulation que d'habitude avec [`etape-103-salle-avant-l-heure.sql`](etape-103-salle-avant-l-heure.sql), **après**
   l'étape 86 (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-103-salle-avant-l-heure.sql).
   On peut entrer dans la salle d'attente d'un défi programmé avant l'heure (avant : 5 minutes avant seulement) ; si les deux
   joueurs y sont, le match démarre, même avant l'heure ; être tous les deux dans l'appli sans être dans la salle ne le démarre
   pas (23 décembre, demande du porteur du projet). Sans danger pour la version officielle d'avant (elle n'ouvre la salle que
   5 minutes avant).

## 1 centies alter. Challenge de Noël : le bonus contre un adversaire nettement plus fort (étape 102)

1. Même manipulation que d'habitude avec [`etape-102-challenge-bonus-ecart.sql`](etape-102-challenge-bonus-ecart.sql), **après**
   l'étape 99 (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-102-challenge-bonus-ecart.sql).
   Le +5 d'une victoire en duel ne vaut que contre un adversaire qui avait au moins 100 points de niveau officiel de plus avant
   le match (au lieu de 1) ; aussi pour les duels déjà joués (22 décembre, demande du porteur du projet).

## 1 centies primus. Copie de secours des fiches (étape 101)

1. Même manipulation que d'habitude avec [`etape-101-copie-des-fiches.sql`](etape-101-copie-des-fiches.sql), **après** l'étape 99
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-101-copie-des-fiches.sql ; l'étape 100,
   les notifications Android, peut venir avant ou après). Quand une fiche enregistrée a au moins 10 matchs de moins que celle en
   ligne, le serveur garde l'ancienne dans `fiches_copies` (les 5 dernières par joueur ; invisibles pour les joueurs). Le plan
   gratuit de Supabase ne garde aucune sauvegarde (21 décembre : fiche du porteur du projet retombée de 297 à 4 matchs).
2. Pour remettre la dernière copie d'un joueur : la requête d'une ligne écrite en tête du fichier (pseudo et numéro à remplacer).
   Pour voir les copies : `select p.pseudo, c.matchs, c.matchs_apres, c.copie_le from fiches_copies c join profils p on p.id = c.joueur order by c.copie_le desc;`

## 1 centies. Les notifications dans l'appli Android (étape 100, Firebase)

1. Même manipulation que d'habitude avec [`etape-100-notifications-android.sql`](etape-100-notifications-android.sql), **après**
   l'étape 11 (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-100-notifications-android.sql).
   Les téléphones Android rangent leur jeton Firebase dans `abonnements_push`, sous la forme « fcm:<jeton> ».
2. **La clé du compte de service Firebase, en secret** (jamais dans le dépôt ni dans la conversation) : dans la console Firebase,
   ⚙️ **Paramètres du projet** → **Comptes de service** → **Générer une nouvelle clé privée** (un fichier `.json` est téléchargé).
   Puis dans Supabase : **Edge Functions** → **Secrets** → **Add new secret** : nom `FIREBASE_COMPTE_SERVICE`, valeur : **tout le
   contenu** du fichier `.json` (l'ouvrir, tout sélectionner, copier, coller) → **Save**. Ensuite, supprimer le fichier du téléphone.
3. **Mettre à jour la fonction « Notifier »** : **Edge Functions** → **Notifier** → onglet **Code** → remplace tout le code par la
   nouvelle version de [`functions/notifier/index.ts`](functions/notifier/index.ts)
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/functions/notifier/index.ts) → **Deploy**.

## 1 nonagies novem. Challenge de Noël : seule la case du jour compte (étape 99)

1. Même manipulation que d'habitude avec [`etape-99-challenge-case-du-jour.sql`](etape-99-challenge-case-du-jour.sql), **après**
   l'étape 98 (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-99-challenge-case-du-jour.sql).
   Dans le Challenge de Noël, une case de l'Avent ne rapporte des points que si c'est la case du jour, ouverte le jour même ;
   les rattrapages ne comptent plus (20 décembre, demande du porteur du projet).

## 1 nonagies octo. Le Challenge de Noël commence le 20 décembre (étape 98)

1. Même manipulation que d'habitude avec [`etape-98-challenge-20-decembre.sql`](etape-98-challenge-20-decembre.sql), **après**
   l'étape 96 (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-98-challenge-20-decembre.sql),
   **avant le 20 décembre**. Le classement compte du 20 décembre (au lieu du 15) au 6 janvier, l'appli n'étant pas encore sur
   le Play Store (décision du 14 décembre).

## 1 nonagies septem. Les gants à grand motif (étape 97)

1. Même manipulation que d'habitude avec [`etape-97-grands-motifs.sql`](etape-97-grands-motifs.sql), **après** l'étape 96
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-97-grands-motifs.sql).
   Onze motifs de gant de plus à la boutique (grand cœur, grande étoile, grande pierre, grande feuille, grands ciseaux, tête de
   chat, tête de chien, smiley à lunettes, couronne, flamme, éclair), 800 jetons chacun. Sans cette étape, le serveur refuse de les vendre.

## 1 nonagies sex. Le Challenge de Noël (étape 96)

1. Même manipulation que d'habitude avec [`etape-96-challenge-noel.sql`](etape-96-challenge-noel.sql), **après** l'étape 89
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-96-challenge-noel.sql), **avant le 15 décembre**.
   Le classement du 15 décembre au 6 janvier : les duels en ligne, les cases de l'Avent, les jours joués, le match du jour (envoyé
   par le téléphone) et les journées complètes, comptés par le serveur. Les bots ne sont pas classés.

## 1 nonagies quinque. « Commencer » dans le parcours des nouveaux (étape 95)

1. Même manipulation que d'habitude avec [`etape-95-commencer.sql`](etape-95-commencer.sql), **après** l'étape 94
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-95-commencer.sql).
   Une colonne « commence » dans le parcours des nouveaux : ceux qui touchent « Commencer » sur la présentation de leur premier
   match. Anonyme, comme le reste du parcours. La requête pour lire les chiffres est en tête du fichier.

## 1 nonagies quattuor. L'écran du logo dans le parcours des nouveaux (étape 94)

1. Même manipulation que d'habitude avec [`etape-94-ecran-logo.sql`](etape-94-ecran-logo.sql), **après** l'étape 59
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-94-ecran-logo.sql).
   Une colonne « entre » dans le parcours des nouveaux : ceux qui ont touché l'écran du logo (« Touche l'écran pour entrer »).
   Anonyme, comme le reste du parcours. La requête pour lire les chiffres est en tête du fichier.

## 1 nonagies tres. Les décors de camp de Noël (étape 93)

1. Même manipulation que d'habitude avec [`etape-93-decors-camp.sql`](etape-93-decors-camp.sql), **après** l'étape 92
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-93-decors-camp.sql).
   Deux décors de camp à la boutique (Guirlande dorée 300, Pile de cadeaux 500, pas dans la vitrine du jour) ; dans le
   calendrier, les cases 1 et 3 donnent la Guirlande rouge et blanche et la Forêt de sapins. À coller avant le 1er décembre.

## 1 nonagies duo. Les cadeaux de Noël du calendrier de l'Avent (étape 92)

1. Même manipulation que d'habitude avec [`etape-92-cadeaux-avent.sql`](etape-92-cadeaux-avent.sql), **après** l'étape 89
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-92-cadeaux-avent.sql).
   Plus de jetons dans le calendrier : à leur place, des breloques, des fonds et des poignets de Noël. Et des cadeaux
   d'assiduité : la case du jour ouverte le jour même 3, 5, 7… 23 jours de suite donne un cadeau en plus (un rattrapage ne
   compte pas). À coller avant le 1er décembre.

## 1 nonagies unus. Les réactions sous les articles des Cahiers (étape 91)

1. Même manipulation que d'habitude avec [`etape-91-reactions-revue.sql`](etape-91-reactions-revue.sql), **après** l'étape 90
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-91-reactions-revue.sql).
   Sous chaque article : 👍 👎 😂 🔥 👏, pour tout le monde, même sans compte (une réaction de chaque sorte par navigateur ;
   👍 et 👎 s'excluent). Seuls les compteurs se lisent.

## 1 nonagies. L'annonce du calendrier de l'Avent (étape 90)

1. Même manipulation que d'habitude avec [`etape-90-annonce-avent.sql`](etape-90-annonce-avent.sql), **après** l'étape 89
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-90-annonce-avent.sql).
   Le 1er décembre au matin, une notification à chaque joueur abonné : « 🎄 Le calendrier de l'Avent est ouvert ! » (une fois par an).
2. **Mettre à jour la fonction « Notifier »** (même manipulation) : le texte de cette notification.

## 1 octogies nono. Le calendrier de l'Avent (étape 89)

1. Même manipulation que d'habitude avec [`etape-89-calendrier-avent.sql`](etape-89-calendrier-avent.sql), **après** l'étape 88
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-89-calendrier-avent.sql).
   Du 1er au 24 décembre, une case par jour (le défi du jour, vérifié par l'appli) ; une case ratée se rattrape jusqu'au
   31 décembre, deux par jour au plus. Les cadeaux : des jetons, ou un objet de Noël enregistré comme un achat à 0 jeton
   (pulls moches, Gant du Père Noël…), pas en vente à la boutique. À coller avant le 1er décembre.

## 1 octogies octavo. Disqualifier un joueur du championnat (étape 88)

1. Même manipulation que d'habitude avec [`etape-88-disqualifier.sql`](etape-88-disqualifier.sql), **après** l'étape 87
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-88-disqualifier.sql).
   L'organisateur disqualifie un joueur (❌ dans le classement), pendant les poules ou les playoffs : ses matchs joués restent,
   les autres sont gagnés par forfait par ses adversaires ; il ne joue pas les playoffs ; avec un enjeu, il s'y colle.
   Le classement montre aussi le nombre de forfaits de chacun.
   L'organisateur peut aussi annuler un championnat en cours (les matchs joués restent ; pas de champion ; personne ne s'y colle).
2. **Mettre à jour la fonction « Notifier »** (même manipulation) : le joueur disqualifié est prévenu.

## 1 octogies septimo. L'organisateur décide du calendrier du championnat (étape 87)

1. Même manipulation que d'habitude avec [`etape-87-calendrier-championnat.sql`](etape-87-calendrier-championnat.sql), **après**
   l'étape 86 (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-87-calendrier-championnat.sql).
   À la création : la durée des poules (ou du championnat) et celle des playoffs, en jours entiers (1 à 30) ; pendant les poules,
   l'organisateur avance ou recule leur date limite ; rappel 24 h avant à ceux qui ont encore un match à jouer.
   **À coller avant la fusion** : sinon, une durée autre que 3, 7 ou 14 jours est refusée à la création.
2. **Mettre à jour la fonction « Notifier »** (même manipulation) : le rappel 24 h avant et la nouvelle date limite.

## 1 octogies sexto. Le défi programmé, version complète (étape 86)

1. Même manipulation que d'habitude avec [`etape-86-defi-programme.sql`](etape-86-defi-programme.sql), **après** l'étape 85
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-86-defi-programme.sql).
   La notification dit l'horaire ; « Décliner » refuse le défi ; un défi programmé ne se lance jamais avant l'heure (salle
   d'attente ouverte 5 minutes avant) et ne s'accepte qu'en choisissant un horaire.
2. **Mettre à jour la fonction « Notifier »** (même manipulation) : l'horaire dans la notification.

## 1 octogies. Les smileys dans les messages du duel (étape 80)

Même manipulation que d'habitude avec [`etape-80-smileys.sql`](etape-80-smileys.sql), **après** l'étape 79
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-80-smileys.sql).
Neuf smileys tout faits (👏 🔥 😂 😱 😎 😤 💪 🙏 🤝), avec n'importe quel joueur, à tous les moments du duel ; entre amis, un
message écrit fait d'un seul smiley est accepté. **À coller avant la fusion** : sinon les smileys envoyés sont refusés.

## 1 septuagies nonies. Les notifications des amis et des cercles (étape 79)

1. Même manipulation avec [`etape-79-notifications-amis-cercles.sql`](etape-79-notifications-amis-cercles.sql), **après** l'étape 78
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-79-notifications-amis-cercles.sql).
   Une notification pour une demande d'ami reçue, une demande acceptée, une invitation dans un cercle (une seule par demande).
2. **Mettre à jour la fonction « Notifier »** : **Edge Functions** → **Notifier** → onglet **Code** → remplace tout le code par la
   nouvelle version de [`functions/notifier/index.ts`](functions/notifier/index.ts)
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/functions/notifier/index.ts) → **Deploy**.

## 1 septuagies octies. Les poignets vache, girafe et dalmatien, et le gant dalmatien (étape 78)

Même manipulation que d'habitude avec [`etape-78-poignets-animaux.sql`](etape-78-poignets-animaux.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-78-poignets-animaux.sql).
Trois poignets (vache à grandes taches, girafe, dalmatien à points) et le gant dalmatien, rares (800 jetons). **À coller avant
la fusion** (si une première version a déjà été collée, la recoller : elle remplace le catalogue).

## 1 septuagies septies. Les routines d'entrée à la boutique (étape 77)

Même manipulation que d'habitude avec [`etape-77-routines.sql`](etape-77-routines.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-77-routines.sql).
Les routines d'entrée (pendant la présentation du match) entrent dans le catalogue de la boutique : rares (800 jetons) ou
épiques (2 000) ; le salut à la foule reste gratuit. **À coller avant la fusion.**

## 1 septuagies sexies. Inviter des membres à un tournoi de cercle (étape 76)

1. Même manipulation avec [`etape-76-invitations-tournoi.sql`](etape-76-invitations-tournoi.sql), **après** l'étape 75
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-76-invitations-tournoi.sql).
   L'organisateur d'un tournoi (ou d'un championnat) de cercle encore en inscriptions coche des membres à inviter ; chacun
   reçoit « 📨 X t'invite au tournoi … » et répond « M'inscrire » ou « Non merci ». Personne n'est inscrit d'office.
2. **Mettre à jour la fonction « Notifier »** : **Edge Functions** → **Notifier** → onglet **Code** →
   remplace tout le code par la nouvelle version de [`functions/notifier/index.ts`](functions/notifier/index.ts)
   (version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/functions/notifier/index.ts) → **Deploy**.

## 1 septuagies quinquies. Le ménage du journal des tâches automatiques (étape 75)

Même manipulation que d'habitude avec [`etape-75-menage-journal.sql`](etape-75-menage-journal.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-75-menage-journal.sql).
Chaque nuit, les lignes de plus de 7 jours du journal de pg_cron (`cron.job_run_details`, 13 Mo sur 32 le 13 novembre) sont
effacées ; une première fois au moment où on colle l'étape. Aucune donnée de joueur n'est touchée ; rien ne change dans l'appli.

## 1 septuagies quater. Les records du cercle (étape 74)

Même manipulation que d'habitude avec [`etape-74-records-cercle.sql`](etape-74-records-cercle.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-74-records-cercle.sql).
Sur la page d'un cercle, « 📊 Records du cercle » (tous les duels entre membres, ou les tournois du cercle) : le serveur donne qui a
gagné chaque point, jamais les signes d'un joueur. Et « 📊 Records du tournoi » sur la page d'un tournoi. **À coller avant la fusion.**

## 1 septuagies ter. Le pouce levé retiré de la vente (étape 73)

Même manipulation que d'habitude avec [`etape-73-pouce-retire.sql`](etape-73-pouce-retire.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-73-pouce-retire.sql).
Le geste « Le pouce levé » ne passe plus dans la vitrine du jour et ne s'achète plus ; ceux qui l'ont le gardent.
**À coller avant la fusion.**

## 1 septuagies bis. Gants vache, girafe et léopard (étape 72)

Même manipulation que d'habitude avec [`etape-72-motifs-animaux.sql`](etape-72-motifs-animaux.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-72-motifs-animaux.sql).
Trois motifs de gant de plus à la boutique (rares, 800 jetons). **À coller avant la fusion** (sinon l'achat est refusé).

## 1 septuagies semel. Le Dossard 1 (étape 71)

Même manipulation que d'habitude avec [`etape-71-dossard.sql`](etape-71-dossard.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-71-dossard.sql).
Le tenant du titre de chaque cercle (vainqueur du dernier tournoi terminé, coupe ou championnat, au moins 3 vrais joueurs)
porte le Dossard 1 ; le fil du cercle annonce les passages. Rien n'est stocké : tout se déduit des tournois terminés.
**À coller avant la fusion.**

## 1 septuagies. Le pseudo définitif (étape 70)

Même manipulation que d'habitude avec [`etape-70-pseudo-definitif.sql`](etape-70-pseudo-definitif.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-70-pseudo-definitif.sql).
Le pseudo ne se change plus une fois le compte créé (une demande de changement est ignorée, la fiche est quand même
sauvegardée). Exception : un pseudo retiré par la modération (« Joueur ») ; le joueur en choisit un nouveau, une seule fois.
**À coller avant la fusion.**

## 1 sexagies novies. Le smash récupéré (étape 69)

Même manipulation que d'habitude avec [`etape-69-smash-recupere.sql`](etape-69-smash-recupere.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-69-smash-recupere.sql).
Double smash (les deux smashent au même coup) : celui qui gagne le point récupère un smash pour la suite du set.
**À coller avant la fusion.**

## 1 sexagies octies. La fiche complète d'un joueur (étape 68)

Même manipulation que d'habitude avec [`etape-68-fiche-joueur.sql`](etape-68-fiche-joueur.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-68-fiche-joueur.sql).
Sur la fiche d'un joueur en ligne : 📊 ses stats, 🤝 ses face-à-face, 📜 son historique (seulement les duels entre joueurs, jamais
contre un bot) ; option « Cacher mes adversaires sur ma fiche » dans Options › Confidentialité. **À coller avant la fusion.**

## 1 sexagies septies. « Tu vas pleurer. » (étape 67)

Même manipulation que d'habitude avec [`etape-67-message-pleurer.sql`](etape-67-message-pleurer.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-67-message-pleurer.sql).
Un message de chambrage de plus avant le match, entre amis. **À coller avant la fusion.**

## 1 sexagies sexies. Le championnat du cercle avec poules, playoffs et playouts (étape 66)

Même manipulation que d'habitude avec [`etape-66-championnat-poules-playoffs.sql`](etape-66-championnat-poules-playoffs.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-66-championnat-poules-playoffs.sql).
Supabase peut afficher « Potential issue detected » : c'est normal, confirmer. En créant un championnat : une poule ou 2, 3, 4 poules
(serpentin par niveau, aller simple), playoffs à la fin (finale, demies, Top 14 ou quarts croisés selon le nombre), playouts entre les
derniers quand il y a un enjeu, un format de match au choix pour les poules, l'élimination directe et la finale. Les championnats
déjà créés ne changent pas. **À coller avant la fusion.**

## 1 sexagies quinquies. Le fil d'actualité du cercle (étape 65)

Même manipulation que d'habitude avec [`etape-65-fil-du-cercle.sql`](etape-65-fil-du-cercle.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-65-fil-du-cercle.sql).
Sur la page d'un cercle, « 📰 Le fil du cercle » : les résultats des duels entre membres, les nouveaux membres, le champion, les
séries de victoires, des réactions (👏 🔥 😂 😱) et la Une d'un duel quand un des deux joueurs la publie (« 📰 Publier dans le fil du
cercle » sous La Une). Aucun texte libre : rien à modérer. Seuls les membres voient le fil. **À coller avant la fusion.**

## 1 sexagies quater. Les nouveaux bijoux à la boutique (étape 64)

Même manipulation que d'habitude avec [`etape-64-bijoux.sql`](etape-64-bijoux.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-64-bijoux.sql).
16 bijoux de plus : gourmettes, jonc, cuir clouté, bracelets tressés, breloques Pierre, Feuille et Ciseaux (800, le brésilien 300) ;
bagues au saphir, à l'émeraude (800), au diamant (2 000), chevalières Pierre, Feuille et Ciseaux (800). Ils peuvent passer dans la
vitrine du jour. **À coller avant la fusion.**

## 1 sexagies ter. « Ton avis sur HandSlam » (étape 63)

Même manipulation que d'habitude avec [`etape-63-avis.sql`](etape-63-avis.sql)
(version brute : https://raw.githubusercontent.com/b-EnJaM1N/PCF/main/supabase/etape-63-avis.sql).
Dans Options, chacun (avec ou sans compte) peut envoyer une note de 1 à 5 et/ou un petit mot. Personne ne peut les lire depuis
l'appli. **À coller avant la fusion.** Pour les lire (une ligne) :
`select to_char(cree_le at time zone 'Europe/Paris','DD/MM HH24:MI') quand, pseudo, note, texte, origine from avis order by cree_le desc limit 50;`

## 2. Adresses du site (connexion par lien)

Sans service d'envoi personnel (« custom SMTP »), Supabase n'autorise pas à modifier les e-mails :
le joueur reçoit donc l'e-mail par défaut « Your sign-in link » et touche **« Sign in »**.
Le lien le ramène dans PCF, connecté. Il faut autoriser les adresses de retour :

1. Ouvre https://supabase.com/dashboard/project/fvfdcyglwngosxfougje/auth/url-configuration
2. **Site URL** : `https://handslam.fr/` → **Save**.
3. **Redirect URLs** → **Add URL** : `https://handslam.fr/**` → **Save**.
   (Les deux étoiles couvrent aussi la version de test `/preview/`. On garde aussi l'ancienne adresse
   `https://b-enjam1n.github.io/PCF/**`, qui renvoie désormais vers handslam.fr.)

## 3. E-mails en français, avec un code à 6 chiffres (Brevo)

Service d'envoi : **Brevo** (gratuit jusqu'à 300 e-mails par jour), compte contact.handslam@gmail.com.

1. **Domaine** : dans Brevo, domaine handslam.fr authentifié (4 lignes dans la zone DNS d'OVH :
   TXT « brevo-code » sur @, CNAME brevo1._domainkey et brevo2._domainkey, TXT _dmarc), et une seule ligne SPF :
   `v=spf1 include:mx.ovh.com include:spf.brevo.com ~all`. Expéditeur `noreply@handslam.fr` vérifié dans Brevo
   grâce à une redirection OVH (Emails → Redirections) : noreply@ et contact@handslam.fr → contact.handslam@gmail.com.
2. **SMTP** : Brevo → https://app.brevo.com/settings/keys/smtp → clé SMTP « Supabase » (secrète : seulement dans Supabase).
   Supabase → **Authentication → Emails → SMTP Settings** : Enable Custom SMTP, Sender email `noreply@handslam.fr`,
   Sender name `HandSlam`, Host `smtp-relay.brevo.com`, Port `587`, Username = l'identifiant Brevo (`…@smtp-brevo.com`),
   Password = la clé SMTP.
3. **Modèles** : Supabase → **Authentication → Emails → Templates**, « Magic Link » et « Confirm signup » :
   - **Subject** : `Ton code HandSlam : {{ .Token }}`
   - **Body** (en une ligne) :

```html
<h2>Ton code de connexion à HandSlam</h2><p style="font-size:32px;font-weight:bold;letter-spacing:6px">{{ .Token }}</p><p>Tape ce code dans l'application. Il est valable une heure.</p><p>Tu peux aussi <a href="{{ .ConfirmationURL }}">te connecter avec ce lien</a>.</p><p>Si tu n'as rien demandé, ignore cet e-mail.</p>
```

L'application accepte les deux : le code (conseillé, surtout pour l'appli installée sur l'écran d'accueil) et le lien.

4. **Jouer sans compte** (27 décembre : un joueur invité par un lien de défi joue tout de suite, avec un pseudo, sans e-mail) :
   Supabase → **Authentication → Sign In / Providers** → **Allow anonymous sign-ins** : activé. Le joueur ajoute son e-mail
   plus tard (même compte, même fiche) : il reçoit un code avec le modèle **« Change Email Address »**, à régler comme les
   deux autres (même sujet, même texte, avec `{{ .Token }}`).

## Bon à savoir

- **Limite d'e-mails** : Brevo gratuit envoie jusqu'à 300 e-mails par jour. Supabase limite aussi le nombre
  d'e-mails de connexion par heure (Authentication → Rate Limits), réglable si besoin.
- **Pause** : un projet gratuit sans aucune activité pendant une semaine est mis en pause ;
  on le relance d'un clic depuis le tableau de bord.
- **Clés** : seule la clé publique (`sb_publishable_…`) figure dans le code (`app/js/config.js`).
  La clé secrète et le mot de passe de la base ne doivent **jamais** être écrits dans le projet.
