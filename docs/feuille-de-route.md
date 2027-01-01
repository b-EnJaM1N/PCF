# Feuille de route de HandSlam

Appli : https://handslam.fr/ · version de test : https://handslam.fr/preview/ · contact : contact.handslam@gmail.com

**Décision du 21 novembre (après l'audit)** : on n'ajoute plus de fonctionnalités, on améliore l'existant. L'acquisition et
l'entonnoir d'entrée seront regardés à l'ouverture au public ; la seule vraie inconnue restante : des groupes qui ne connaissent pas
le porteur du projet jouent-ils entre eux dans la durée ?

**Où on en est (31 décembre) — à tenir à jour à chaque décision importante, c'est ce que lit la session suivante** :
- **Eleanor (anglais), 23 décembre** : trouvée « étouffée, elle marmonne » par le porteur du projet ; elle parlait 40 % plus vite que sa voix d'origine (accélérée dans le fichier puis à la lecture). Version choisie à l'écoute : plus lente (plus d'accélération à la lecture) et plus claire (égaliseur et compression sur ses 1 213 fichiers).
- **Classement dans les recherches du Play Store (relevé par le porteur du projet)** : « chifoumi » : 35ᵉ le 22 décembre, 14ᵉ le 23 ; « pierre-feuille-ciseaux » : absent le 22, très loin le 23. À suivre. Le nom reste « HandSlam » (décision du 23 décembre). Nouvelle description courte choisie : « Le temple du chifoumi : Pierre-Feuille-Ciseaux en duel, en ligne et entre amis » (78 caractères), à envoyer avec la mise à jour de la fiche du 18 décembre, devant l'ordinateur. Pour l'anglais : une fiche anglaise dans la Play Console (traduction de la fiche, montrée selon la langue du téléphone), et à la sortie, passer `LANGUE_DU_TELEPHONE` à true dans `app/js/langue.js`.
- **Chants de supporters en anglais (23 décembre au soir, faits par le porteur du projet avec Suno)** : « Let's go Scissors », « We want Rock », « MVP », « Big bad Rock » (coupé avant les rires), « We'll carry you home », et l'hymne anglais « Fists to the Sky » (« Long live our heroes… » : avant les finales, à la cérémonie, à la présentation et entre les sets ; `stade_chant_en_06`) ; cinq chants pour la présentation et la pause (« Hand-Slam » ×2, « Stand up for the HandSlam », « Rock! Paper! Scissors! Slam! », « HandSlam, here we are » ; `stade_chant_en_07` à `11`) ; « Rock! Paper! Scissors! Slam! », « HandSlam, here we are » et le « Hand-Slam » court aussi en match ; `stade_chant_en_01` à `05`. Les quatre premiers seulement pendant le match ; « We'll carry you home » aussi à la présentation et entre les sets (demande du porteur du projet ; il prépare des chants pour l'avant-match et la pause,). En anglais, plus de chants à paroles françaises (gardés : les sons sans paroles, « Let's go, Hand-Slam » et « Hand-Slam ! ») ; la version française ne change pas.
- **Défis programmés plus clairs (23 décembre au soir, demande du porteur du projet ; étape SQL 103 collée le soir même ; test avec son testeur prévu le soir)** : rubrique « 📅 Duels programmés » en tête de « Mes défis » (« 📅 Duel programmé aujourd'hui à 21 h ») ; la salle d'attente s'ouvre à tout moment (avant : 5 minutes avant l'heure) ; si les deux y sont, le match démarre tout seul, même avant l'heure (choix du porteur du projet : pas de bouton « Démarrer maintenant ») ; être tous les deux dans l'appli sans être dans la salle ne le démarre pas.
- **L'ANGLAIS EST SORTI le 24 décembre en fin de matinée (version d6d0293)** : l'appli suit la langue du téléphone. **Envoyé à l'examen de Google le 24 décembre vers 11 h** par le porteur du projet : tous les pays (154 + le reste du monde), 5 fiches anglaises (en-US, désormais langue par défaut, en-GB, en-CA, en-AU, en-IN ; avec la bannière anglaise et « Roshambo »), fiche française mise à jour (nom « HandSlam : Temple du chifoumi », description courte du 23 décembre, description complète, vidéo). Publié par Google le jour même (vu par le porteur du projet dans la Play Console).
- **Surveillance du vrai site toutes les 2 heures (24 décembre, accord du porteur du projet, avant ses vacances)** : `.github/workflows/surveillance.yml`. Le robot des matchs joue sur https://handslam.fr/ (`SITE=https://handslam.fr/ npm run test:navigateur`, sans se connecter au serveur : aucun compte, aucune statistique), et on vérifie que Supabase et le site répondent. Au moindre problème, un signalement GitHub « 🚨 Problème trouvé sur handslam.fr » (étiquette `surveillance`) est ouvert, puis commenté si le problème dure : e-mail et notification au porteur du projet. Limites : pas de duel entre deux vraies personnes, et rien ne remonte des téléphones des joueurs (l'envoi des erreurs au serveur serait une nouvelle fonctionnalité : idée notée pour après les vacances).
- **Choix de la langue dans les Options (26 décembre, accord du porteur du projet)** : carte « 🌐 Langue · Language » en tête des Options, boutons 🇫🇷 Français / 🇬🇧 English (`#segLangue`) ; le choix est gardé sur le téléphone (`pcf:langue`, comme `?langue=`), puis l'appli se recharge. Sans choix, elle suit la langue du téléphone.
- **Deux corrections (26 décembre, remarques du porteur du projet)** : 1. le bouton « 📤 Partager » des statistiques de fin de match ne faisait plus rien depuis l'anglais (une variable locale `tr`, les temps de réponse, cachait la traduction `tr` : erreur avalée sans message) ; renommée, et une autre du même genre. 2. « Coup par coup » des matchs d'un autre joueur : le trait blanc de fin de set manquait (le dossier du serveur n'a pas les fins de set) ; `mainDossier` les retrouve avec le format du match (points par set, sur le premier coup), et le vainqueur se compte aux sets, plus aux points.
- **Pseudos du classement de Noël cliquables (27 décembre, accord du porteur du projet)** : un ami → sa page d'ami (« ← Retour » ramène au classement) ; un autre joueur → la fiche « Joueur en ligne » (`ouvrirFicheAdv`), avec deux nouveaux boutons, **⚔️ Défier** (la fenêtre de défi habituelle) et **➕ Ajouter en ami** (« Demande d'ami envoyée à {pseudo}. ») ; sa propre ligne ne s'ouvre pas. Les deux boutons apparaissent partout où cette fiche s'ouvre pour un joueur en ligne qui n'est pas ami (Derniers matchs…). Rien à changer sur le serveur (on peut déjà défier un joueur qui n'est pas ami). **Même chose dans les deux recherches de pseudo** (👥 Amis → « Ajouter un ami », ⚔️ Duel → « Défier un joueur ») : toucher la ligne d'un joueur trouvé, ailleurs que sur ses boutons, ouvre la page de l'ami ou sa fiche (27 décembre, demande du porteur du projet).
- **Mains nues en photo (27 décembre, essai demandé par le porteur du projet, publiées le 27 décembre, PR 533)** : les trois signes (vus de dos) sont des photos du porteur du projet retravaillées par lui avec ChatGPT (il en a les droits), en homme et en femme, choisies selon le genre du joueur (« il » / « elle », choix A du porteur du projet ; le genre est maintenant aussi dans l'avatar, `P.av.genre`). Une photo par signe (`app/mains/*.webp`, détourées et ramenées à une même peau), teintée à la couleur de peau choisie ; vernis, bague et bracelet posés dessus (`MAINS_PHOTO` dans `app/js/avatar.js`). Le pouce, l'index, les routines et les lames tordues restent dessinés. Interrupteur : `MAINS_EN_PHOTO`. Les images à partager reçoivent les photos dans le dessin (`avecPhotosDesMains`).
- **L'accueil des nouveaux allégé (27 décembre, essai sur la version de test, accord du porteur du projet)** : parcours du 24 au 26 décembre : 16 nouveaux passent le logo, 1 seul touche « Jouer mon premier match ». L'encadré d'accueil perd le grand logo (déjà vu à l'entrée), le bouton passe en jaune vif sur toute la largeur et remonte en haut de l'écran ; avant le premier match, « Défier un ami », « Carrière solo » et « Entraînement » sont cachés (`data-palier="1"`). À mesurer : la colonne `premier_lance` de `parcours`.
- **Relever un défi sans compte (27 décembre, demande du porteur du projet : « il faut tout simplifier »)** : un nouveau qui arrive par un lien de défi (`?duel=`) choisit un pseudo (définitif) et touche « ⚔️ Relever le défi » : un compte invité est créé (connexion anonyme de Supabase), sa fiche en ligne aussi, et il entre dans la salle d'attente du duel. Plus d'e-mail avant de jouer. Ensuite, dans « Ma fiche », « Mon compte » lui propose d'ajouter son e-mail (même compte, même fiche ; code par e-mail). « J'ai déjà un compte : me connecter » reste possible. **Réglages Supabase à faire par le porteur du projet** (sinon le bouton répond « Le jeu sans compte n'est pas encore ouvert ») : activer « Allow anonymous sign-ins », et mettre le code dans le modèle d'e-mail « Change Email Address » (`supabase/LISEZMOI.md`, point 4). À voir plus tard : le même « jouer sans compte » pour « Défier un ami » et les parties en ligne ; nettoyer les comptes invités jamais utilisés.
- **Le smash sur la main nue en photo (27 décembre, accord du porteur du projet , publié le 27 décembre, PR 534)** : les lames tordues (Ciseaux contre Pierre) ne font plus revenir la main dessinée pour tout le set : la photo reste, avec un pansement sur un bleu autour d'un doigt levé des Ciseaux (les deux au 2e smash) ; le poing et la main ouverte restent intacts. La fissure (Feuille contre Pierre) devient sur la photo une plaie légère, une écorchure rouge aux bords irréguliers (plus grande, avec un bleu, au 2e smash). Le pansement de la Feuille déchirée ne change pas.
- **Classement du Challenge de Noël replié (30 décembre, demande du porteur du projet ; version de test)** : les 5 premiers en vue, « Voir tout le classement (n joueurs) » déroule la suite ; ma ligne reste visible sous un trait si je suis plus loin. Le serveur n'envoie que les 20 premiers (étape 96) : au-delà de 20 joueurs, le bouton dit « Voir les 20 premiers ».
- **Attirer des joueurs (31 décembre)** : l'entourage du porteur du projet n'est pas intéressé ; visites du 27 au 30 : presque aucun nouveau. Sites de jeux en ligne étudiés : **itch.io d'abord** (gratuit, sans exclusivité ; page préparée dans `docs/itch/` ; **page publiée le 31 décembre : https://handslam.itch.io/handslam**, le jeu s'y lance bien ; l'IA est déclarée (images, voix, textes, code)), **CrazyGames peut-être ensuite** (règles lues le 31 décembre : pas de connexion par e-mail, tout le monde en invité ; aucun lien vers le Play Store ni vers handslam.fr dans le jeu ; pas de bouton plein écran ; fichiers envoyés chez eux, 50 Mo et 1 500 fichiers au plus, alors que l'appli fait 177 Mo, surtout les voix. Il faudrait donc une version « CrazyGames », un chantier de plusieurs heures. **Décision du porteur du projet : itch.io d'abord, puis on voit.**), **Poki déconseillé** (exclusivité sur le web).
- **Défi par lien : « As-tu déjà un compte HandSlam ? » (31 décembre, demande du porteur du projet , publié le 31 décembre, PR 536)** : une proche, dont l'appli n'était pas à jour (avant le 21 décembre, les liens ne s'ouvraient pas dans l'appli), a ouvert un lien de défi dans le navigateur et s'est créé un compte invité sous son pseudo. L'arrivée par un lien pose maintenant la question avec deux boutons (« Non, je joue tout de suite » / « Oui, je me connecte ») et conseille de mettre l'appli à jour. Les deux comptes ont été fusionnés à la main le 31 décembre (le duel et son effet sur le classement passés sur le vrai compte, le compte invité supprimé ; les statistiques de la fiche, calculées par le téléphone, n'incluent pas ce match).
- **Bandeau « Mettre à jour » de l'appli Android (31 décembre, demande du porteur du projet , publié le 31 décembre, PR 537)** : l'appli donne sa version au site (« HandSlamApp/1.2.0 ») ; plus ancienne que `DERNIERE_APPLI` (`app/js/visites.js`), un bandeau propose la mise à jour sur le Play Store (« Plus tard » : 3 jours). ⚠️ Ne changer `DERNIERE_APPLI` qu'**après** la publication d'une nouvelle version sur le Play Store. Pas de mise à jour automatique possible depuis l'appli : c'est le Play Store qui le fait, selon le réglage du téléphone.
- **La carte de joueur en plein écran (31 décembre, demande du porteur du projet ; version de test)** : « 🔍 Voir en plein écran » sous ma carte dépliée (ou toucher la carte dépliée), et toucher la carte d'un autre joueur (ou La Une) ; l'image prend tout l'écran ; toucher, ✕ ou le bouton retour referment.
- **À reprendre au retour de vacances du porteur du projet (vers le 28-29 décembre)** : 1. faire venir des joueurs (il s'en inquiète le 26 décembre ; l'appli marche, c'est la visibilité qui manque) : choisir **une seule** piste et la suivre deux semaines, chiffres à l'appui (duels lancés par son entourage, lieux et groupes où le chifoumi plaît, vidéos qui commencent par un moment fort) ; 2. les erreurs vécues par les joueurs (envoi au serveur : nouvelle fonctionnalité, à proposer avant de coder) ; 3. une deuxième source pour l'image PostgreSQL des tests de mise en ligne (« Data limit exceeded » les 24 et 26 décembre, relances à la main) ; 4. relire le tableau « parcours » pour les 10 nouveaux du site du 24 décembre, sans aucun match (robots ?).
- **Sortie de l'anglais : le 24 décembre en fin de matinée (décision du porteur du projet, en vacances du 24 après-midi au 29)** : les Cahiers cachés en anglais (pas traduits ni relus ; lien de l'accueil et mention du podium du Challenge) ; au lancement : `LANGUE_DU_TELEPHONE = true`, puis l'envoi à Google depuis l'ordinateur (voir ci-dessous).
- **Test en duel avec un ami (24 décembre au matin)** : l'anglais et l'ambiance sonore « super » ; l'ami a vu la pause entre les sets en français (« Fin du deuxième set », « Lancer le set décisif »…) : traduite, ainsi que l'aide du format (« first to 2 sets, about 25 to 45 throws ») ; « 1 set à 2 » au singulier.
- **Pays du Play Store à la sortie de l'anglais (24 décembre, décision du porteur du projet)** : **tous les pays** (« plus on met de chances de notre côté, mieux c'est » ; d'abord l'Inde, les États-Unis et l'Australie, puis tous) ; pas de souci d'heure pour les tournois, cachés dans l'appli. À envoyer le jour de la sortie, en un seul examen : pays, fiche anglaise, mise à jour de la fiche française (description courte du 23 décembre, ligne « Hand Slam » du 18, vidéo, « En français et en anglais. » ; la mise à jour du 18 décembre est bien restée en attente) ; tout est prêt dans `docs/play-store/fiche.md`.
- **Répondre à des créneaux : on fixe une heure (24 décembre, demande du porteur du projet)** : « Choisis l'heure du match : », bouton « ✅ Rendez-vous demain à 20 h 30 » (suit l'heure choisie ; au lieu de « ✅ Accepter »), message « Rendez-vous fixé : … On a prévenu Léa. » (défis et tournois) ; notification « ✅ Léa a fixé le rendez-vous : … » (fonction « Notifier » à remettre dans Supabase).
- **Chants personnalisés plus rares (24 décembre, demande du porteur du projet)** : avant le match, 1 fois sur 3 (avant : à chaque match d'un joueur qui en a) ; entre les sets, 1 pause sur 4 (avant : une sur deux environ) ; en duel, le même tirage des deux côtés. Les cris courts en match ne changent pas. Son avis sur les chants anglais : « c'est super ».
- **Réplique coupée au début du match (24 décembre, remarque du porteur du projet après son test)** : « Premier set » de l'arbitre coupait la réplique en cours de la présentation (« C'est parti », ou le départ du duel) ; maintenant la réplique finit, puis l'arbitre (`direEnSuite` dans lecteur.js) ; « Passer » coupe toujours tout. Son test du soir : le son de Boomer et Eleanor ensemble est bon.
- **Réplique coupée à la présentation d'un duel (23 décembre au soir)** : remarque du porteur du projet (« Eleanor commence, ça se coupe et Boomer commence »). En duel, la réplique sur l'ambiance du stade partait tout de suite et la présentation la coupait 1,3 s après ; elle passe maintenant en tête de la présentation (ou attend qu'elle soit finie).
- **Boomer et Eleanor dans la même cabine (23 décembre au soir)** : le porteur du projet trouvait qu'on dirait qu'ils ne sont pas au même endroit (Eleanor plus sourde : +10 dB sous 200 Hz, -5 dB entre 500 et 3 000 Hz). Trois versions écoutées, **version C choisie** : Eleanor rapprochée du timbre de Boomer, et la même petite salle pour les deux (détails dans `app/js/voix/lecteur.js`). À essayer en jeu ; retour en arrière possible (les fichiers d'avant sont dans l'historique du projet).
- **Fiche anglaise du Play Store (23 décembre)** : nom « HandSlam: Rock Paper Scissors », description courte et complète validées par le porteur du projet, et 7 captures en anglais : tout est dans `docs/play-store/en/` (à coller dans la Play Console à la sortie de l'anglais). En faisant les captures : la devise du bot entre guillemets anglais, l'image de comparaison des cartes et deux phrases du dossier (« Based on your 3 matches… », « Head-to-head no. 3. ») traduites.
- **Relecture des textes anglais (23 décembre)** : tous les menus et textes relus ; corrections validées par le porteur du projet : les tournures trop littérales (« Meeting » → « Match time » pour les rendez-vous, « Mind games » pour les annonces, « Out of time… », « Consistency » pour l'assiduité…) et l'harmonisation (« wristband » pour le poignet, « court decor » pour le décor de camp, « circle manager », orthographe britannique « Organise », « playoffs », heures en 20:00). On garde « their » (« See their card ») : la forme normale en anglais quand on ne sait pas si c'est un joueur ou une joueuse.
- **Gant « Pull moche HandSlam » (23 décembre, case du jour du calendrier de l'Avent)** : le bonnet de Noël retiré du logo, à la demande du porteur du projet (le logo reste).
- **Cris de victoire en anglais (22 décembre, idées du porteur du projet)** : 11 cris proposés seulement en anglais (Yippee ki yay!,
  No, no, no!, Get back, baby!, Cry, baby, cry!, Boomshakalaka!, Piece of cake!, In your face!, You shall not pass!, Hail to the
  Hand King!, No pain, no gain!, Winner takes all!) ; « Next » existait déjà (Suivant.). Retirés en anglais car trop littéraux :
  Je suis là, Allez allez allez, La main est chaude (toujours proposés en français ; un cri déjà choisi reste valable). Cris de
  boutique retraduits : « That's gotta hurt! », « Boom! ». Bots en anglais : Cyclo → No pain, no gain!, Titan → Hail to the Hand King!.
  Branche claude/anglais, à vérifier sur l'aperçu.
- **Challenge de Noël : bonus de +5 seulement contre un adversaire nettement plus fort (22 décembre, demande du porteur du projet)** :
  il fallait 1 point de niveau officiel de plus (Coco Punch l'a eu contre Le Chirurgien, de niveau presque égal) ; maintenant au
  moins 100 points de plus avant le match (`POINTS.ecartMeilleur`), aussi pour les duels déjà joués. Étape SQL 102 (PR #519, fusionnée et collée dans Supabase le 22 décembre).
- **🎙️ Répliques propres à l'anglais (22 décembre, liste du porteur du projet)** : 45 phrases de commentaire à l'américaine
  (« From downtown! », « Boomshakalaka! », « Not in my house! »…), triées par moment du match avec lui (« roshambo » au lieu de
  « chifoumi », « Black Mamba » retirée). Dans `repliques.js` avec `en: true` (texte déjà anglais, numérotation à part
  `…_en_01`, jamais dites en français ; `adv: true` = seulement sur un smash de l'adversaire) ; « What a banger! » et « He's
  running on fumes! », enregistrées le 16 décembre mais jamais branchées, le sont maintenant. Enregistrement : lot 6 de
  `outils/voix-anglaises.json` (61 fichiers, environ 3 000 crédits, accord du porteur du projet). Pas fait : le dialogue
  « banger » avec la réponse d'Eleanor (aucun dialogue de smash n'existe) ; « Nice move, bad result » / « Bad move, nice result »
  sont deux répliques séparées d'Eleanor (faille ratée, point contre le cours du jeu) plutôt qu'un dialogue.
- **Visibilité sur le Play Store (22 décembre, décision du porteur du projet)** : personne ne vient encore par le Play Store ni par
  les vidéos (1 nouveau, 3 visites le 22) ; priorité : améliorer la fiche. À faire avec lui devant l'ordinateur : 1. envoyer la mise à
  jour de fiche du 18 décembre (description courte, vidéo, pays ; vérifier si elle est partie) ; 2. proposer un nom avec
  « pierre-feuille-ciseaux » ; 3. avis de proches ; 4. fiche en anglais.
- **Eleanor éclaircie (22 décembre, demande du porteur du projet)** : en anglais, les chants couvraient encore sa voix. Mesures :
  réglages de la salle identiques en français et en anglais ; Boomer et l'arbitre aussi forts ou plus que Roland et l'arbitre
  français ; Eleanor aussi forte que Monique mais plus sourde (2,2 dB de moins entre 1 et 4 kHz). Ses 1 213 fichiers anglais
  passés à l'égaliseur (+5 dB à 2,5 kHz, puis loudnorm -17,9 LUFS) : un peu plus nette que Monique. À refaire (même réglage)
  sur toute nouvelle réplique anglaise d'Eleanor. **Validé par le porteur du projet** (« beaucoup mieux »).
  **Traductions des Cahiers (22 décembre)** : proposées dans un document partagé (article 1 validé) ; le porteur du projet prend
  son temps et les fait aussi relire par un testeur anglophone. Il hésite à les montrer dans la version anglaise : à défaut, les
  cacher en anglais à la mise en ligne.
- **Idée pour plus tard : l'espagnol (22 décembre, idée du porteur du projet, rien de commencé)** : environ 500 millions
  d'hispanophones. À reconsidérer après la sortie de l'anglais, selon les joueurs qu'il amène. Voix : environ 170 000 caractères
  pour tout (comme l'anglais), il reste environ 85 000 crédits ElevenLabs (les répliques fréquentes d'abord) ; il faudra un
  relecteur hispanophone. **Date limite : 18 janvier** (22 décembre) : les crédits ElevenLabs disponibles ne passeront pas ce
  renouvellement (choix d'abonnement du porteur du projet, détails gardés de son côté) ; si on fait l'espagnol, enregistrer avant.
  Ordre : textes traduits et relus d'abord, puis les voix (crédits non utilisés perdus : les enregistrer ne coûte rien de plus).
  **Lancé le 22 décembre (choix du porteur du projet)** : espagnol latino neutre, tutoiement ; commentateur façon foot latino
  (nom proposé : Rodrigo Fuentes), commentatrice ancienne championne de 1997 (Mercedes Altamira, « Doña Mercedes ») : noms à
  valider ; signes Piedra, Papel, Tijera. Voix d'abord, textes de l'appli ensuite. Paquet 1 (les 679 répliques du lot 1 anglais,
  traduites du français, références françaises adaptées) envoyé en tableur au porteur du projet pour son relecteur hispanophone.
  Ton validé par le porteur du projet ; le même jour, **toutes les répliques traduites à l'écrit** (2 662 lignes, paquets 1 à 5 =
  lots 1 à 5 anglais ; le lot 6, propre à l'anglais, n'est pas traduit), tableur complet envoyé pour relecture. **Pas d'enregistrement
  pour l'instant** (demande du porteur du projet). Retirées de l'espagnol : les 6 répliques « como dicen los jóvenes » ;
  « damas y damas » devient « damas y caballeros ». Répliques propres à l'espagnol choisies : ¡Manazo!, ¡Puntooo, puntooo, puntooo!,
  ¡Lo dejó sentado!, « Juego bonito. Para variar. », et « la manita » à 5-0 dans le set (condition à créer quand l'espagnol
  entrera dans l'appli). Dans `nouvelles` du brouillon.
  Brouillon : `outils/voix-espagnoles-brouillon.json` (id → fr, es ; rien dans l'appli).
- **🔔 Notifications dans l'appli Android (21 décembre)** : secret `FIREBASE_COMPTE_SERVICE`, étape SQL 100 et « Notifier » faits
  par le porteur du projet ; notification de test reçue sur « HandSlam essai » ; PR #514 fusionnée (le site a le pont) ;
  **version 1.2.0 (versionCode 11) envoyée à l'examen de Google le 21 décembre vers 21 h 40** (notes de version validées :
  notifications, Challenge du 20 décembre au 6 janvier, fiche mieux protégée). **Testées avec un ami le 21 décembre au soir : elles marchent.** **Version 1.2.0 acceptée par Google le 22 décembre** (la mise à jour de fiche du 18 décembre n'est pas encore envoyée). **Notification vérifiée sur l'appli du Play Store** (porteur du projet, 21 décembre au soir). **Ménage (22 décembre)** : un seul projet Firebase visible, le bon (`handslam-fa173`) : plus rien à supprimer. Une fois acceptée : vérifier qu'une notification
  arrive sur l'appli du Play Store, supprimer « HandSlam essai » et le 2e projet Firebase créé en double.
- **⚠️ Fiche du porteur du projet retombée à 4 matchs (21 décembre) — réglé le jour même** : après un rechargement de la version
  de test, le téléphone était reparti d'une fiche à 0 (cause encore cherchée) ; quand la lecture de la fiche en ligne échouait,
  l'appli restait connectée et envoyait ensuite la fiche du téléphone par-dessus celle en ligne, sans comparer. Correction
  (`ecran-compte.js`, drapeau `comparee` : rien n'est envoyé avant la comparaison) **fusionnée sur la version officielle** (PR
  #516). Plan gratuit Supabase : aucune sauvegarde. **Fiche reconstituée** : ses 303 duels exportés (une ligne `json_agg`, l'éditeur
  coupe à 100 lignes), rejoués avec le moteur de l'appli (`enregistrerMatch`) et ajoutés à sa fiche du moment, remise en ligne par
  une requête `update` : 297 matchs, 171 victoires, 19 titres (avec leur date). Perdus : ses anciens matchs contre les bots de
  l'appli. **Copie de secours côté serveur** : étape SQL 101 (`fiches_copies`, PR #517), **collée dans Supabase le 21 décembre**.
  **Cause probable du retour à 0** : le bouton « Remettre ma fiche à zéro » (« Reset my profile ») : la fiche à 4 matchs gardait
  ses 55 achats, sa tenue, son cri et sa routine (ce que garde `remettreAZero`, pas une fiche neuve), et elle a été envoyée à
  15 h 40, avant le premier match (15 h 47). Accord du porteur du projet : il faut maintenant écrire « ZÉRO » pour confirmer
  (`confirmeRemiseAZero`, PR #518, fusionnée).
- **🎉 HandSlam est sorti sur le Play Store (18 décembre)** : version de production acceptée par Google (envoyée le 11 décembre,
  7 jours d'examen) ; « HandSlam : temple du chifoumi » apparaît dans la recherche « handslam ». À faire maintenant (décisions
  déjà prises) : vérifier avec quelqu'un qui n'est pas testeur ; ajouter les pays francophones d'Afrique et Haïti ; Challenge de
  Noël le 20 décembre ; publier les vidéos (lien YouTube dans la fiche) ; corriger la date du Challenge (15 → 20) dans les notes de
  version à la prochaine mise à jour ; puis l'anglais (voix déjà enregistrées).
  **Bande-annonce sur YouTube (18 décembre)** : version longue sur l'hymne avec les vers d'Invictus (« … maître de ma main,
  capitaine de mon âme »), validée par le porteur du projet et mise en ligne en Short public :
  https://www.youtube.com/watch?v=lBSkkvpaXKA (à mettre dans la fiche Play Store, sous cette forme « watch?v= »).
  **Écran de fin de toutes les vidéos désormais (18 décembre, demande du porteur du projet)** : « REJOINS LE CLUB ! » puis
  « Télécharge HandSlam » et « Gratuit sur le Play Store » (au lieu de « Le chifoumi devient un sport »). Vidéo du Challenge de
  Noël en montage (programmée le 19 décembre en fin de journée) : musique épique de Noël sans paroles faite par lui avec Suno,
  puis essai avec la voix off. Vidéo de présentation corrigée (flash à 18 s retiré, « et match » de l'arbitre complet) à
  reposter à la place de la première (qui disait « bientôt disponible »).
  **Présentation publiée sur TikTok le 18 décembre** (compte « HandSlam » créé le jour même ; 130 vues en 10 minutes ; épingler
  son propre commentaire n'est pas proposé). **Anglais : on commence le 21 décembre** (décision du porteur du projet, 18 décembre),
  par étapes passées par la version de test : 1. textes de l'appli et langue choisie selon le téléphone ; 2. branchement des
  commentaires et des voix anglaises (branche voix-anglaises) ; 3. fiche Play Store en anglais. Mise en ligne visée début janvier.
  **Anglais, étape 1 commencée le 21 décembre (branche `claude/anglais`)** : système de langue (`app/js/langue.js`) : chaque texte
  affiché qui est dans le dictionnaire `app/js/textes-en.js` est remplacé à l'affichage (page et changements faits par le code,
  trous `{nom}` pour les morceaux variables, `t("…")` dans le code pour le reste) ; **caché : seulement avec
  https://handslam.fr/preview/?langue=en** (retour : `?langue=fr`), la langue du téléphone plus tard (`LANGUE_DU_TELEPHONE`) ;
  en anglais, voix françaises coupées (commentateurs et arbitre) jusqu'à l'étape 2. **Validation (choix du porteur du projet,
  21 décembre) : directement sur la version de test**, il signale ce qu'il faut changer. Lot 1 : en-tête, onglets, menu Jouer,
  Options et fenêtres communes (défi, poignée de main, signalement…). Choix de mots à lui faire confirmer : jetons → « chips »,
  cercle → « circle », Ma fiche → « My profile », gage → « dare », Coupe Monique-Latour → « Eleanor Pendleton Cup », Les Cahiers
  du HandSlam gardés en français (« The review (in French) ») : **mots validés par le porteur du projet le 21 décembre**. Lot 2
  (21 décembre) : l'écran de match (préparation, match, analyse, fins de set, replay, fin de match, statistiques) ; coup →
  « throw », Pierre / Feuille / Ciseaux → Rock / Paper / Scissors. Lot 3 (21 décembre, demande du porteur du projet) : les noms,
  styles, descriptions et spécialités des 68 bots (`BOTS_EN` dans textes-en.js, appliqué dans bots.js ; noms gardés quand ils
  marchent en anglais, « Santa Claus » et « Boomerang » comme dans les voix anglaises ; Tic-Tac → Tick-Tock, Miroir → Mirror,
  Rancune → Grudge, Petit Scarabée → Grasshopper…), à faire valider par le porteur du projet et son testeur sur la version de
  test. Lot 4 (21 décembre, demande du porteur du projet) : Ma fiche (compte, carte de joueur dessinée et ses notes, détail du
  calcul, tables, vestiaire, célébrations, stats, records, vitrine, palmarès), les 52 titres, les objets du vestiaire et de la
  boutique, les pays, les surnoms (`SURNOMS_EN` dans surnoms.js ; en anglais l'adjectif passe avant le nom : « The Relentless
  Cobra », sinon « The Quiche of Steel »). Notes : Imprévisibilité → Unpredictability (UNP), Polyvalence → Versatility (VER),
  Sang-froid → Composure (COM), Victoires → Wins (WIN), GÉNÉRAL → OVERALL ; rangs de carte Bois → Wood… ; Fanny → « Bagel ».
  Le système écrit les nombres à l'anglaise (42,3 → 42.3 ; 1 000 → 1,000). Le tout reste à faire valider sur la version de test.
  Lot 5 (21 décembre, demande du porteur du projet, propositions du lot 4 validées) : Amis et cercles (défier un ami, salle
  d'attente, défis programmés et leurs créneaux, page d'un ami, face-à-face, sa fiche, classement des divisions, page d'un cercle,
  fil, records, invitations, défis du jour). Vocabulaire : niveau officiel → « official level » partout (match « official » /
  « friendly »), enjeu → « dare » (corrigé au lot 6 : « forfeit » est le forfait), Dossard 1 → « Bib 1 », responsable du cercle → « manager ». En anglais, les heures
  s'écrivent 20:00, les dates « 21 Dec ». Ces écrans demandent un compte et le serveur : vérifiés par les tests, pas encore à
  l'œil ; à regarder avec le testeur.
  Lot 6 (21 décembre, demande du porteur du projet) : les tournois (partie rapide, Sit & Go, freeroll, tournois programmés,
  mes tournois, créer un tournoi ou un championnat, page d'un tournoi : infos, état, mon match, rendez-vous, tableau, poules,
  résultat, enjeu, série, invitations). Vocabulaire : championnat → « league », poule → « group », tableau → « bracket »,
  tête de série → « seed », entrée → « buy-in », cagnotte → « prize pool », Grand Chelem → « Grand Slam », Le Midi →
  « Lunchtime », L'Apéro → « Happy Hour », Le Nocturne → « The Night Owl », 2 sets gagnants → « Best of 3 », playouts → « last-place play-off » (choix du porteur du projet). Une ligne
  « A · B · C » inconnue en entier est traduite morceau par morceau. Écrans en ligne : vérifiés par les tests, à regarder avec
  le testeur.
  Lot 7 (21 décembre, demande du porteur du projet) : la carrière solo (écran, classement, calendrier, coupe, palmarès, enjeux et
  cérémonies, bilans de saison), les petits tutos, et des oublis des lots précédents (« Choisis ton premier coup », l'égalité
  en fin de set, quelques mots seuls). Vocabulaire : circuit → « Tour » (« Amateur Tour »), Coupe Monique-Latour →
  « Eleanor Pendleton Cup », journée → « matchday » (J3 → MD3), barrage → « play-off », 16e de finale → « Round of 32 », palmarès
  → « Honours », Espoir du circuit → « Rookie » (choix du porteur du projet). Vérifié dans un navigateur (une saison commencée, un match joué, les onglets).
  Lot 8 (21 décembre, demande du porteur du projet) : la boutique, les jetons, le calendrier de l'Avent (cases, défis,
  cadeaux, rattrapages, pouvoirs des bots de Noël) et le Challenge de Noël. Vocabulaire : case → « box », rattrapage →
  « catch-up », jetons → « chips » (« play money »), vitrine du jour → « Today's showcase ». Vérifié dans un navigateur (sans
  compte : calendrier, Challenge, boutique).
  Lot 9 (21 décembre, demande du porteur du projet) : les images à partager. La Une : « The HandSlam Echo » (devenu « The HandSlam Herald » le 21 décembre, choix du porteur du projet), titres anglais écrits
  dans l'esprit des titres français validés (TITRES_EN dans une-logique.js, à relire avec le testeur ; « Fanny » devient
  « bagelled » / « whitewash »), chapô, chiffre et clé du match ; sans pseudo (« You »), seulement des titres qui ne le nomment
  pas. Pas de « phrase du match » en anglais tant que les commentateurs parlent français (« The commentators were left
  speechless. ») : à rebrancher avec les voix anglaises (étape 2). L'image des statistiques : traduite.
  Logo (21 décembre, validé par le porteur du projet sur image) : `app/icons/logo-en.svg`, même dessin, texte en cercle
  « ROCK · PAPER · SCISSORS CLUB » et « EST. 2026 » (police d'origine retrouvée : Cormorant Garamond 700, taille 24 en haut,
  22 en bas). Affiché seulement en anglais (langue.js remplace l'image) ; le logo français ne change pas, l'icône non plus.
  Lot 10 (21 décembre) : les messages d'erreur du serveur (« Pas assez de jetons », « Ce cercle est complet »…), environ 180,
  traduits dans le dictionnaire ; un test vérifie que chaque `raise exception` des étapes SQL a son anglais (en ajouter un
  nouveau demande donc sa traduction). Le surnom de l'adversaire en duel : pas de souci, il est calculé par l'appli du joueur
  à partir de la fiche de l'adversaire (donc déjà en anglais).
  **Voix anglaises branchées (21 décembre, demande du porteur du projet : « quitte à tester, qu'il y ait les commentaires »)** :
  les 2 667 fichiers de la branche voix-anglaises copiés dans `app/audio-en/` (61 Mo) ; en anglais, le lecteur prend les voix
  là (les bruits du stade restent dans `app/audio/`), une réplique sans version anglaise (Chiromancien, speaker des bots) se tait,
  un féminin non enregistré (identique au masculin) joue le masculin ; texte anglais des répliques (`audio-en/textes.json`, fait
  par `outils/liste-audio.js` à chaque mise en ligne) pour la règle des 55 caractères pendant l'échange. Vitesses anglaises
  (`VITESSES_EN`) : Boomer 1,2, Eleanor 1,15 (déjà +22 % dans le fichier), arbitre 1, speaker 1,1 ; mesuré sur 220 répliques :
  l'anglais à 1× dure 1,2 fois le français joué. À régler à l'écoute avec le testeur. La « phrase du match » de La Une reste
  coupée en anglais (à rebrancher).
  Eleanor trop faible (22 décembre, porteur du projet : étouffée par les chants) : ses 1 205 enregistrements anglais étaient
  3,4 dB plus bas que ceux de Monique (-21,3 contre -17,9 LUFS) ; remis à -17,9 LUFS (ffmpeg loudnorm, crête -1,5 dB, mp3 64k
  mono) et volume 0,95 en anglais (`VOLUMES_EN`). **À refaire sur toute nouvelle réplique anglaise d'Eleanor.**
  Vestiaire en anglais (21 décembre, porteur du projet) : « ✋ Hand » et « 🖼️ Background » (sans « The »). « Magnifique ciseau
  retourné ! » (« bicycle kick ») retirée en anglais seulement (`fr: true` dans repliques.js).
  La Une en anglais (21 décembre, demande du porteur du projet) : la phrase du match revient, choisie parmi les répliques qui ont
  leur texte anglais (`r.en`, posé par app.js ; sinon une phrase française aurait pu être citée).
  Correctif (même jour, test du porteur du projet : pas de commentaires en anglais) : une règle du lot 1 coupait toutes les voix
  en anglais (en attendant les voix anglaises) ; retirée. L'arbitre anglais trop bas (porteur du projet) : enregistré 2 à 3 dB plus bas que le
  français, son volume passe de 0,55 à 0,95 en anglais (`VOLUMES_EN`). Il suit la même règle qu'en français (débuts de set,
  « Game, set and match », silence, forfait, abandon) : ses balles de set et de match n'ont pas été enregistrées en anglais.
  **Fiche retombée à 4 matchs (21 décembre, porteur du projet, version de test)** : Ma fiche affichait 4 matchs alors que les
  face-à-face (218 matchs contre des joueurs) étaient justes. Trou trouvé dans la synchro, **aussi présent sur la version
  officielle** : si la lecture de la fiche en ligne échoue au démarrage (réseau), la session restait ouverte et, après le match
  suivant, le téléphone envoyait sa fiche (presque vide) par-dessus celle en ligne, sans comparer. Corrigé sur `claude/anglais`
  (`ecran-compte.js`, drapeau `comparee`) : rien n'est envoyé avant la comparaison ; si elle a échoué, on la refait d'abord.
  Pas de copie de secours des fiches côté serveur. Piste pour récupérer : une autre installation (appli officielle) qui aurait
  gardé la fiche complète la renvoie en ligne à l'ouverture (la fiche qui a le plus de matchs gagne). Aussi traduits :
  « Niveau officiel : … » et « provisoire, encore N duels de calibrage ».
  Lot 11 (21 décembre, captures du porteur du projet) : Ma fiche avec des matchs (Mon jeu, Mon dossier, failles et réflexes au
  « tu », « il » et « elle »), le vestiaire (« 🔒 Shop », « 🔒 Calendar », « 🔒 Locked », décors de Noël), l'accueil (série du
  match du jour). Leçon : mes vérifications se faisaient sans compte ni matchs ; un robot joue maintenant un match puis relève
  le français restant dans Ma fiche. Lot 12 (même jour, capture du porteur du projet : « Mon compte ») : compte et connexion,
  notifications, test du son, messages pendant le match, et les phrases complètes restées en français dans tout le code
  (relevé automatique des textes, environ 170). Puis : la fiche Play Store en anglais, et l'anglais automatique selon la langue du
  téléphone (LANGUE_DU_TELEPHONE).
  **Pays ajoutés le 18 décembre (envoyés à l'examen de Google)** : Burkina Faso, Bénin, Cameroun, Congo-Brazzaville, Côte d'Ivoire,
  Djibouti, Gabon, Gambie, Guinée, Haïti, Mali, Maroc, Niger, Rwanda, Seychelles, Sénégal, Togo (23 pays en tout ; 27 installations
  ce jour-là). Pas encore ajoutés (à chercher avec l'ajout de la vidéo dans la fiche) : RD Congo, Tchad, Centrafrique, Algérie,
  Tunisie, Madagascar, Maurice, Comores, Burundi.
  **Challenge de Noël : seule la case du jour compte (20 décembre, décision du porteur du projet)** : les rattrapages de l'Avent
  ne rapportent plus de points (ni case, ni jour joué), sinon celui qui arrive tard rattrape tout d'un coup. Étape SQL 99 et texte
  du barème dans l'appli.
  **Notifications dans l'appli Android : priorité (20 décembre, décision du porteur du projet)** : sans elles, les joueurs ne se
  trouvent pas pour les défis. On garde l'appli WebView (pas de retour à PWABuilder) et on ajoute les notifications Android de
  Google (Firebase, gratuit) : projet Firebase créé par le porteur du projet, clé d'envoi seulement dans les réglages de Supabase
  (jamais dans le dépôt), appli Android et fonction « Notifier » adaptées, puis nouvelle version sur le Play Store. Commencé le
  20 décembre, en parallèle de l'anglais. Match du jour gardé avec le compte (fusion #512, même jour).
  **Plan des notifications Android (pour la session suivante)** : 1. le porteur du projet crée le projet Firebase « HandSlam »
  (gratuit, plan Spark, sans Google Analytics ; prévu le soir du 20 décembre) ; 2. il y déclare l'appli Android (paquets
  `fr.handslam.app` et `fr.handslam.app.essai`) et envoie le fichier `google-services.json` dans la conversation ; 3. Claude
  ajoute Firebase Cloud Messaging à `android/` (permission de notification sur Android 13+, jeton envoyé au serveur par le pont
  `HandSlamAndroid`) ; 4. étape SQL : les jetons Android à côté de `abonnements_push` (étape 11) ; 5. la fonction « Notifier »
  envoie aussi par FCM (API HTTP v1), avec la clé du compte de service Firebase rangée dans les secrets de Supabase par le porteur
  du projet (jamais dans le dépôt ni dans la conversation) ; 6. essai avec l'appli « HandSlam essai » (.apk), puis nouvelle
  version sur le Play Store.
  **Notifications Android, étapes 3 à 5 codées (21 décembre, branche `claude/notifications-android`)** : appli 1.2.0
  (versionCode 11) avec Firebase (`Messagerie.java`, `Notifs.java`, pont `HandSlamAndroid`), étape SQL 100 (jetons « fcm:… »
  dans `abonnements_push`), fonction « Notifier » qui envoie aussi par Firebase (secret Supabase `FIREBASE_COMPTE_SERVICE`).
  L'appli se construit sans `google-services.json`, mais sans notifications. Étapes 1 et 2 faites le 21 décembre : projet
  Firebase « HandSlam », **ID `handslam-fa173`** (un 2e projet créé en double par erreur, à supprimer quand tout marchera), les
  deux applis déclarées, `android/app/google-services.json` ajouté. **Reste** : la clé du compte de service dans les secrets de
  Supabase (`FIREBASE_COMPTE_SERVICE`), l'étape SQL 100, redéployer « Notifier » : **faits le 21 décembre au soir**. Reste :
  essai avec « HandSlam essai » (le .apk d'essai ouvre la version de test, https://handslam.fr/preview/) : **notification de test
  reçue le 21 décembre au soir**. Reste : fusionner la PR #514 (le site doit avoir le pont avant l'appli du Play Store), puis
  envoyer le .aab 1.2.0 (versionCode 11, « handslam-play-store ») dans la Play Console.
  **Fiche Play Store (18 décembre, accord du porteur du projet)** : nouvelle description courte avec « pierre-feuille-ciseaux » et
  « Hand Slam » en deux mots dans la description complète (`docs/play-store/fiche.md`), à envoyer avec la vidéo et les pays.
- **Challenge de Noël décalé au 20 décembre (14 décembre, décision du porteur du projet)** : l'appli n'est pas encore sur le
  Play Store ; il commence le 20 décembre au lieu du 15 et finit toujours le 6 janvier (étape SQL 98, appli, tests). Les notes
  de version déjà envoyées à Google parlent encore du 15 décembre (impossible à changer pendant l'examen).
- **Commentaires en anglais (16 décembre, porteur du projet)** : traduction du 11 décembre (1 741 phrases, dossier envoyé en PDF)
  **relue et validée** ; annonces de l'arbitre traduites (les réclamations laissées de côté : pas mises en place). **Nouveaux noms et
  nouvelles voix en anglais** : la Monique anglaise avec un accent britannique, le Roland anglais dans le style des commentateurs
  NBA ; noms choisis : **Eleanor Pendleton** (Monique, voix ElevenLabs « Harriet », Voice ID `aAsWcN5jdLdiYG7Hq0YL`) et **Boomer Jackson** (Roland, voix
  « Grant », Voice ID `QvlD90AkjGTCqc9685Rq`). Arbitre anglais : Voice ID `XFQFwy8OEb9lvFQIMZ5a`. Essai du 16 décembre écouté : Eleanor et l'arbitre **accélérés de 22 %** (choix du
  porteur du projet, fait après coup sur le fichier, sans crédits).
  **Enregistrement (16 décembre)** : 2 662 répliques dans `outils/voix-anglaises.json` (indications de ton raccourcies, « Madam »
  → « Eleanor », féminins tirés du masculin, ceux identiques au masculin ignorés), en 5 lots d'environ 40 000 crédits, les plus
  fréquentes d'abord ; robot « Voix », mode **anglais** (ids : le numéro du lot), fichiers sur la branche **voix-anglaises**.
  Lot 1 lancé le 16 décembre (accord du porteur du projet) ; la suite ce week-end. Mis de côté : le Chiromancien (pas traduit),
  les noms des bots, le journaliste (pas de voix en français non plus). **Lot 1 fait le 16 décembre** (686 répliques,
  sans erreur) : il a coûté environ 25 000 crédits, soit à peu près le texte seul (les indications de ton entre crochets ne
  semblent pas comptées) ; il reste donc de la marge pour les lots 2 à 5 (environ 95 000 caractères de texte). **Lot 2 fait le 16 décembre** (651
  répliques, avec les ajouts propres à l'anglais : « He's running on fumes! », « What a banger! » et la réponse d'Eleanor ;
  « As the young people say » retiré, « ladies and… ladies » → « ladies and gentlemen ») ; 9 dialogues essayés (duo validé).
  **Lots 3 à 5 faits le 18 décembre** (crédits renouvelés, accord du porteur du projet) : **toutes les répliques anglaises
  sont enregistrées** (2 667 fichiers sur la branche voix-anglaises, environ 65 000 crédits pour les lots 3 à 5). Reste à faire,
  après la sortie : le système de langue dans l'appli pour les brancher ; le Chiromancien et les noms des bots en anglais. Prochaine étape : choix des voix, essai de 10 répliques, puis enregistrement par lots (son accord à chaque
  lot) avant mi-janvier. Les voix restent cachées dans la version officielle jusqu'à l'activation de l'anglais.
- **ElevenLabs (16 décembre)** : renouvellement des crédits le **18 décembre** (date donnée par le porteur du projet). Les
  enregistrements en attente (répliques du replay, etc.) pourront se faire après ; lui demander avant un gros lot.
- **Visites (14 décembre)** : baisse depuis le 10 (≈ 24 visiteurs/jour fin novembre → 10 à 12, puis 3 le 14). Normal d'après le
  porteur du projet : les testeurs ne joueront plus, sauf un ou deux ; **on sera environ 3 joueurs jusqu'à la sortie** sur le Play
  Store. Ne pas s'en alarmer : le vrai test sera la sortie (Challenge du 20 décembre, vidéo).
- **Panne du 14 décembre (signalée par le porteur du projet et un testeur)** : l'appli s'ouvrait sans mise en page ni logo.
  Cause : la publication de GitHub Pages du 13 décembre au soir (déclenchée par une mise en ligne de la version de test) a
  servi **une quarantaine de fichiers vides** sur handslam.fr (`js/app.js`, `sw.js`, `audio/index.json`, une trentaine de
  modules…), alors que la branche gh-pages et la version de test étaient intactes. Réparé en relançant une publication
  complète. À envisager : une vérification après chaque mise en ligne (aucun fichier publié vide).
- **Anglais préparé à l'avance (13 décembre, décision du porteur du projet ; exception à la règle « pas de nouvelles
  fonctionnalités »)** : **quelques jours après la sortie sur le Play Store** (appli acceptée et stable), mettre en place un
  système de langue (chaque texte passe par un dictionnaire français / anglais) puis traduire les menus et les écrans par petits
  lots (accueil et menu Jouer, écran de match, Ma fiche…), chaque lot vérifié par le robot de matchs. **Dans la version
  officielle, mais caché** : l'anglais ne s'active que par un lien spécial (par exemple `?langue=en`) ou un réglage caché ;
  pas seulement sur la version de test (elle repart de `main` à chaque fusion). Les commentaires et les voix (environ 1 750
  phrases, réenregistrement payant) attendent la décision de début janvier ; en mode anglais, commentateurs coupés en attendant.
- **Bande-annonce « L'arène » pour la sortie sur le Play Store (12 décembre, idée du porteur du projet)** : deux personnages,
  Alex et Léa, qui se préparent à un combat (attente sous l'arène, flash-back sur leurs échecs, préparation, entrée dans l'arène,
  face-à-face, **sans vainqueur**), sur l'hymne. Ouverture sur la citation de Mike Tyson (« Tout le monde a un plan, jusqu'à ce
  qu'il se prenne un coup. »), puis PIERRE, FEUILLE, CISEAUX, « PLUS QU'UN SIMPLE JEU ». Mots à l'écran : HUMILITÉ, DOUTE, VOLONTÉ,
  RÉSILIENCE, INSTINCT, STRATÉGIE, COURAGE. Titre « HANDSLAM » doré encadré en haut à gauche. Fin : zoom sur le V du logo, puis
  **« Entre dans l'arène »** et « Installe HandSlam sur le Play Store » (handslam.fr ira dans la description et la bio, pour
  l'iPhone). Pas de voix off. Plans humains faits par le porteur du projet avec un outil de vidéo par IA (abonnement d'un mois
  sans engagement, **à résilier avant le renouvellement**) ; montage par Claude. **Où on en est (12 décembre)** : version courte
  de 50 s (v11 : sans cloche, DOUTE puis HUMILITÉ, tableau du vestiaire à 3-11, COURAGE 2 s sur Léa ; passage Alex et Léa validé, on n'y touche plus) et **version longue** de 1 min 11 (longue v5, et un essai « téléphone » : l'appli dans un téléphone sur fond d'arène floue, avec « DÉFIE TES POTES », « LIS TON ADVERSAIRE », « SMASH ! ») qui continue sur la fin de l'hymne avec de
  vraies images de l'appli (duel officiel, coups, smash, main en feu, puis 14-14 « Point décisif » et coupure avant le dernier
  coup ; voix de l'arbitre « Point décisif »). À faire : remplacer les plans 1 et 2 par leur version haute qualité (lien Google
  Drive), puis validation finale des deux versions. Les fichiers de montage sont dans le dossier de travail de la session.
- **Gants à grand motif (12 décembre, demande du porteur du projet ; version de test)** : onze motifs de gant à la boutique,
  un seul grand dessin sur le dos de la main, sans déborder sur les doigts (grand cœur, grande étoile, pierre ✊, feuille ✋ sans
  pouce, ciseaux ✌️, tête de chat, tête de chien, smiley à lunettes, couronne, flamme, éclair), 800 jetons, blanc par défaut,
  couleur du motif au choix comme les autres (noir par défaut sur un gant clair).
  **Boutique rangée (même jour)** : sous « 🧤 Main », les onglets ✨ Nouveau (les 11 gants, avec la mention « Nouveau »,
  jusqu'au 27 décembre inclus, `NOUVEAUX` dans `catalogue.js`), Unis, Motifs, Pelages, Grands motifs (après le 27), Poignets…
  **En ligne sur handslam.fr le 12 décembre** (fusions #504 et #505).
- **Changement de compte sur un même téléphone (12 décembre, remarque du porteur du projet)** : un nouveau compte reprenait
  les stats de l'ancien (la fiche restait sur le téléphone après la déconnexion). Corrigé : le téléphone retient à quel compte
  appartient sa fiche (`ficheDe`) ; avec un autre compte, on repart d'une fiche neuve (ou de celle de ce compte en ligne). **Étape SQL 97** (`supabase/etape-97-grands-motifs.sql`) à lancer par lui, sinon le
  serveur refuse de les vendre.
- **Deux retouches de l'appli (11 décembre, demandes du porteur du projet ; fusionnées le 11 au soir)** : (1) quand l'arbitre
  demande le silence, **le jeu n'est plus arrêté** (plus de « 🤫 Jeu arrêté », ça hachait le jeu) : il parle pendant que le jeu
  continue, comme en duel ; (2) **les surnoms sont cachés partout** (section « Mon surnom » de la fiche, présentation du match,
  annonces de surnoms débloqués par les rangs et les trophées), sans rien effacer des profils (réversible). Le choix « il / elle »
  des commentateurs passe dans « Mon pseudo et mon pays ».
- **Google Play : accès à la production accordé (11 décembre au soir, courriel de Google)** pour « HandSlam : temple du chifoumi »
  (fr.handslam.app). **Version de production créée et envoyée à l'examen de Google le 11 décembre vers 21 h 30** : 10 (1.1.4),
  la même que le test fermé, déploiement complet, pays : France (et outre-mer), Belgique, Suisse, Luxembourg, Monaco, Canada.
  Notes de version : « Première version officielle de HandSlam ! » + résumé (sets, commentateurs, duels en ligne, classement,
  Challenge de Noël du 15 décembre). Pas de publication gérée : l'appli sort dès l'accord de Google.
  **Décision du 11 décembre (porteur du projet)** : ajouter les pays francophones d'Afrique et Haïti (mêmes fuseaux horaires,
  plus de joueurs sans traduire), **une fois l'appli en ligne** (pour ne pas retarder l'examen en cours). L'anglais : décision
  début janvier selon les chiffres des vrais joueurs (une à deux semaines de travail à fond : système de langue dans l'appli,
  commentaires adaptés, voix réenregistrées, budget à décider avec lui). Ensuite : publier l'hymne
  épique et la vidéo de présentation (lien YouTube dans la fiche).
- **Hymne épique v6 (11 décembre)** : mots seuls façon bande-annonce, choisis par le porteur du projet : L'ARÈNE. (stade) /
  GLADIATEURS. (entrée) / SANG-FROID. (tribune) / COURAGE. (bras de fer) / STRATÉGIE. (smash) / INTUITION. (main en feu) /
  ÉCRIS TA LÉGENDE. (coupe, en or). Coupe : seulement « 2026 » et « LE CHIROMANCIEN » (plaque « Pour les vainqueurs » enlevée).
  Voix du speaker accélérée (×1,6). Fin : « Rejoins le club ! / Disponible sur le Play Store / et sur handslam.fr ».
  À publier une fois l'appli en production. Fichiers hors dépôt.
- **Vidéo de présentation pour la fiche du Play Store (11 décembre, demande du porteur du projet)** : la 1re vidéo publiée
  (« Le chifoumi devient un vrai sport », 30 novembre, 57 s) raccourcie à 41 s sans couper la voix off : le logo du début enlevé,
  la fin du match réduite à la balle de match et à la célébration. Version Play Store : écran de fin « Disponible sur le Play
  Store et sur handslam.fr ». À publier sur YouTube (lien à mettre dans le champ « Vidéo » de la fiche) si la production est
  acceptée. Fichiers hors dépôt.
  **Puis une nouvelle version courte (même jour, 21 s, script validé, voix `vo_18a` à `vo_18e`)** : ouverture sur la balle de
  match 14-14 → 15-14 avec « Balle de match… au chifoumi 😳 », puis l'appli (« Le chifoumi a enfin son appli. Et c'est un vrai
  sport. »), le dossier (« Lis le jeu de ton adversaire… et punis ses habitudes. »), la carte, le défi, et « HandSlam point fr.
  Rejoins le club ! » sur l'écran de fin « Disponible sur le Play Store ». Images reprises des tournages précédents (décor de Noël).
  **v3 (même jour, choix du porteur du projet)** : toutes les phrases réenregistrées avec le ton de la 1re vidéo (modèle par
  défaut, sans `[excited]` ; `vo_19a` à `vo_19e`), et la fin pour la fiche : « Installe HandSlam… et rejoins le club. »
  (sur la fiche, les gens sont déjà sur le Play Store : ni « handslam.fr », ni « Disponible sur le Play Store »). 21 s.
  v3 jugée trop calme : **v4** avec le ton d'un présentateur de réseaux sociaux (`[upbeat] [energetic, like a social media
  presenter]`, modèle `eleven_v3`, `vo_20a` à `vo_20e`). Pas pleinement satisfaisante pour le porteur du projet.
  **v5 (même jour, sa demande)** : la voix off démarre dès 1 s avec le son de la 1re vidéo (« Le chifoumi a enfin son
  appli… comme un vrai sport ») sur l'ouverture 14-14, et la carte reprend aussi le son de la 1re vidéo (« Tu as ta propre
  carte de joueur… match après match ») ; dossier, défi et fin gardent `vo_20b`, `vo_20d`, `vo_20e`. 25 s.
  **v6 (même jour)** : le son de la carte repris plus loin dans la 1re vidéo (de 23,5 à 29,8 s), sans la phrase de Monique « Entre amis,
  il n'y a pas de pitié » qui le précédait (les commentaires de l'appli ne changent pas). Validée sur ce point par le porteur du
  projet ; il reste des défauts à corriger plus tard (à lui demander).
  **v7-v8 (même soir)** : sans décor de Noël (balle de match et début du match refilmés dans une copie de l'appli, gants tigre
  et étoiles), la carte animée (zoom lent), la notification du défi sur l'écran clair du duel, fin « Installe HandSlam / et
  rejoins le club ! ». **v8** : toute la voix off réenregistrée (le son de la 1re vidéo débordait : « des sets et des balles de
  match… », et le début de la phrase sur la carte manquait) : « Le chifoumi a enfin son appli. Et il devient un vrai sport. » /
  « Lis le jeu de ton adversaire… et punis ses habitudes. » / « Tu as ta propre carte de joueur, avec tes compétences à faire
  monter, match après match. » / « Et tu peux défier tes potes en duel ! » / « Installe HandSlam… et rejoins le club ! »
  (`vo_22` ton calme, `vo_23` plus d'énergie). **Aucune des deux ne va** (pas le ton de la 1re vidéo : même voix et mêmes réglages,
  mais chaque enregistrement est une nouvelle « prise » différente). **v9** : les prises d'origine du 29 novembre, récupérées sans
  repayer (robot Voix, mode voix-off-recuperer, passages 46244992362 et 46251376398) et découpées proprement : `vo_01_appli`
  (début du match), fin de `vo_05_stats` « Parce que le chifoumi, ce n'est pas que du hasard… lecture de jeu » (dossier),
  `vo_04_carte` (carte), début de `vo_06_fin_b` « Tu veux savoir si tu es meilleur que tes potes ? Envoie-leur l'invitation. »
  (défi), « Rejoins le club. » (fin). 25 s. À valider.
  **v10 (sa demande)** : la voix démarre dès 1 s sur la balle de match (« Le chifoumi a enfin son appli… vrai sport »), puis
  l'ordre de la 1re vidéo : la carte (`vo_04_carte`), les stats du match (« Et tes stats. Parce que le chifoumi, ce n'est pas que
  du hasard »), le dossier (« c'est surtout de la lecture de jeu »), le défi (`vo_03_amis` « Défie tes amis, ou joue en ligne. »),
  le logo (« Rejoins le club. »). Le début du match est enlevé. 21,6 s.
  **v11** : seule la fin change, toujours avec la prise d'origine : « Tu veux savoir si tu es meilleur que tes potes ?
  Envoie-leur l'invitation. Rejoins le club. » (choix du porteur du projet). 23,3 s. **v11 retenue** (11 décembre) pour la fiche.
- **Vidéo « hymne » (11 décembre, demande du porteur du projet, v1 à écouter)** : 28 s sur l'hymne de HandSlam (« La Main sacrée »,
  remix, à partir de 1:55), les paroles à l'écran et les images calées sur le chant : « Que vivent nos héros ! » (balle de match
  15-14 de l'appli), « Le poing bien haut » (gants Pierre), « La main sur le cœur » (gants Feuille), « L'index et le majeur »
  (gants Ciseaux), puis « Dressés en V… pour les vainqueurs ! » avec un zoom sur la main en V du logo, et « Rejoins le club ! » écrit.
  Gants dessinés par l'appli (`avatar.js`). Fichiers hors dépôt.
  **v2 (même jour)** : jugée trop « caricaturale » (on montrait ce qu'on entend), le porteur du projet veut des images du jeu.
  Premier plan : trois gants ensemble (pierre, feuille, ciseaux) ; puis un nouveau tournage sans le décor de Noël (copie de
  l'appli, beaux gants) : l'entrée des joueurs, un smash, la main enflammée (série de points), la célébration ; fin inchangée.
  **v3 (même jour)** : à la place des paroles, des textes (« Le chifoumi a enfin son appli. », « Et elle le prend très au
  sérieux. », les smashs, la main qui s'enflamme, la célébration) ; fin « Rejoins le club ! » et handslam.fr gardée tant que l'appli
  n'est pas sur le Play Store. **À faire quand elle y sera : une version qui finit sur « Disponible sur le Play Store ».**
  v4 : « HANDSLAM » en grand au début, gros plan plus serré sur le V ; **v5** : zoom progressif sur la main enflammée.
  **Version « épique » (même jour, idées de ses proches)** : même hymne, tout dessiné et animé : le court central la nuit avec
  l'annonce du speaker (`vo_21a_combat`, accélérée ; « Let's get ready to rumble » écarté, marque déposée) et une cloche de ring
  (son fabriqué, sans crédits), l'entrée des deux mains en peignoir (projecteurs, feux d'artifice), la tribune (mains géantes en
  mousse, fumigènes), un bras de fer, le smash et la main enflammée du jeu, la coupe aux noms gravés, puis le logo.
  **v2** : textes de bande-annonce épique (version A choisie : « CE SOIR… », « DEUX MAINS. UN SEUL VAINQUEUR. », « LA FOULE A
  CHOISI SON CAMP. », « PAS DE QUARTIER. », « CHAQUE COUP PEUT TOUT CHANGER. », « L'HISTOIRE RETIENDRA TON NOM. »).
  **v3** : beaucoup plus de feux d'artifice au début, 23 mains de supporters avec tous les motifs de gants (rayé, girafe, cœurs
  roses, léopard, zèbre…), bras de fer en gros plan sur les deux poings, sans les barres. À valider.
- **Stat « Sets gagnés après une ouverture gagnée » (11 décembre, demande du porteur du projet, *fait, à valider*)** : dans le
  dossier (« Tes ouvertures » / « Ses ouvertures », sous le résultat des ouvertures) et dans le face-à-face avec un joueur (de chaque côté, sur tous vos duels),
  pas dans « Mon jeu » : le porteur du projet
  y garde les stats les plus marquantes, celle-ci est « poussée ». Quand on gagne le tout premier coup d'un set (une égalité ne
  compte pas), la part de ces sets gagnés ensuite, sur les 50 derniers matchs en ligne ; au hasard ≈ 60 % (un point d'avance).
  Chiffres du serveur ce jour-là : 65 % sur 520 sets (tous les matchs en ligne) ; dans le duel Benja-Main contre Le Chiromancien,
  65 % pour l'un, 60 % pour l'autre. Un article des Cahiers sur ce sujet (« Le premier point ne vaut qu'un point ») a été proposé
  puis laissé de côté.
- **3e demande d'accès en production envoyée le 10 décembre** (15e jour du test sur 16, 15 testeurs ; réponses dans
  `docs/play-store/demande-production.md`). Réponse de Google attendue en « sept jours ou moins » (vers le 17 décembre). Ne retirer
  aucun testeur d'ici là. Si c'est accepté : créer la version de production (promouvoir la 1.1.4), puis diffuser les vidéos sur
  TikTok et Instagram (décision du 9 décembre).
- **Si la 3e demande est refusée : priorité à passer l'appli en anglais** (décision du porteur du projet, 10 décembre ; exception
  à la règle « pas de nouvelles fonctionnalités »). Gros chantier, à découper et chiffrer avant de commencer : textes de l'appli
  (menus, écrans), puis les commentaires (environ 1 750 phrases, dont l'humour et les jeux de mots sont à adapter, pas à traduire
  mot à mot), puis les voix (réenregistrer en anglais : crédits ElevenLabs à prévoir, lui demander avant), la fiche du Play Store
  et les Cahiers. Langue choisie selon le téléphone, avec un réglage dans les Options.
- **Stratégie pour faire venir et rester le vrai public (9 décembre, réflexion du porteur du projet)** : les chiffres actuels
  (15-16 « revenus » Android par jour, peu de matchs) sont surtout ceux des testeurs du service de test, qui ouvrent l'appli par
  obligation ; ils ne disent rien de l'envie de jouer (s'attendre à une baisse à la fin de leur test, vers le 12-13 décembre).
  Cible : les 12-25 ans qui jouent entre potes (humour, défi, « POV »). Les portes, dans l'ordre : (1) le Play Store, une fois en
  production (recherches « chifoumi », « pierre feuille ciseaux » ; soigner la fiche après le 10 décembre : titre, 1re capture,
  1re phrase) ; (2) les Shorts réguliers (mercredi et samedi), et **après la sortie sur le Play Store, les mêmes vidéos sur
  Instagram (Reels) et TikTok** (décision du porteur du projet : il attend la sortie pour diffuser ailleurs ; Facebook en
  question) ; (3) le bouche-à-oreille (« Défie un ami » en haut de l'écran de fin du premier match). Rester : juger l'appli sur
  les vrais nouveaux (premier match, deuxième match, retour le lendemain : requête du parcours), pas sur les testeurs.
- **Fin du premier match (9 décembre, accord du porteur du projet)** : en haut de l'écran de fin, un gros « ▶ Encore un match
  contre Tic-Tac » (un peu plus fort que Boomerang) et « 🤝 Défie un ami » ; « Rejouer un match » tout en bas est caché à ce
  match-là. Le reste ne change pas. À juger avec la requête du parcours vers le 12-13 décembre.
- **Heures de publication des Shorts (8 décembre, décision du porteur du projet)** : essai du **samedi 11 h** pour la vidéo du
  week-end (au lieu du dimanche 17 h : la vidéo du dimanche 6 décembre s'est arrêtée dans la nuit, surtout à cause de 51 % de
  « balayé »), à comparer avec ses 1 309 vues ; le mercredi, **début d'après-midi** (13 h-14 h, après-midi sans école). Le rythme
  (3 vidéos par semaine ?) se décidera selon la date d'acceptation sur le Play Store, avec un stock de vidéos préparé à l'avance.
- **Écran du logo retiré pour les nouveaux du site (8 décembre, accord du porteur du projet)** : la mesure de l'étape 94 a parlé
  (du 3 au 8 décembre, 1 seul nouveau du site sur 6 avait touché « Touche l'écran pour entrer », aucun n'avait lancé de match).
  Pour un nouveau venu du site (aucun match joué), le logo passe en 1 s et l'accueil apparaît directement (« Jouer mon premier
  match ») ; il compte comme « entré ». À suivre : la colonne `lance` du parcours pour le site. Ensuite (proposé, pas décidé) :
  alléger le premier match (environ 6 Mo de sons téléchargés avant de jouer).
- **Commentaires communs en duel (8 décembre, idée du porteur du projet ; « après jeudi, peut-être »)** : aujourd'hui, en duel,
  chaque téléphone tire ses commentaires de son côté (seules les répliques personnalisées, ex. le Chiromancien, passent par le
  tirage commun `etat.tirage`). Idée : tout faire passer par ce tirage commun, pour que les deux joueurs entendent les mêmes moments
  (chacun de son point de vue : « smash réussi » d'un côté, « sonné » de l'autre). Gros chantier (le hasard est utilisé partout
  dans annonces.js), sans risque de plantage mais à tester de près ; utile surtout quand les deux joueurs sont dans la même pièce.
- **Entrée des joueurs sur le court (8 décembre)** : exception à la règle « pas de nouvelles fonctionnalités », accordée par le
  porteur du projet, **à coder après le jeudi 10 décembre** : plusieurs entrées (la classique pour tous, les autres dont le moonwalk
  à gagner ou à acheter en jetons), toutes terminées par un check des deux gants au centre
  (détails dans « Idées notées en chemin », Entrée en scène « moonwalk »).
- **Boutique, motifs de gant (7 décembre, remarque du porteur du projet)** : avec un gant de Noël (ou la main nue), l'aperçu
  d'un motif (carbone, camouflage…) montrait le gant porté ; il montre maintenant le motif sur un gant blanc, et l'acheter met le
  gant blanc avec ce motif. Dans le Vestiaire, sous un gant de Noël, une phrase (validée par lui) explique que les motifs se
  mettent sur un gant de couleur. **Les bijoux de près** (sa demande) : dans la boutique, bracelets, poignets et bagues
  s'affichent en gros plan (sur sa main, sans le bracelet porté pour un poignet) ; en touchant l'image (🔍), on voit la main
  entière habillée (✋). Un poignet acheté se met par-dessus un gant de Noël (avant, il restait invisible). Demande de fusion #496.
  **Sous-catégories de la Main** (sa demande) : Gants, Motifs, Poignets, Bracelets, Bagues, Fonds, Décors de Noël (petits onglets
  sous les catégories, dans l'ordre de la main ; « Gants » ouvert d'abord).
- **Notifications en retard (7 décembre)** : sur le site, le porteur du projet recevait la notification d'un défi 5 à 10 minutes
  après. La fonction « Notifier » demande maintenant un envoi prioritaire (`urgency: "high"`). **Fonction Notifier redéployée
  dans Supabase par lui le 8 décembre** ; reste à vérifier sur un vrai défi, téléphone en veille, que le retard a disparu.
- **Short « POV : t'as trop la confiance avant de défier ton pote » (idée du porteur du projet, 7 décembre ; vers le 23 décembre)** :
  vidéo entièrement maison (plus de remix) : le gant camouflage d'Alex (dessin de l'appli) fait le moonwalk sur deux doigts
  (musique faite par lui avec Suno, bandeau « POV : t'as trop la confiance quand tu défies ton pote sur HandSlam 😎 », voix off
  `vo_15a_confiance_p1`), puis **enchaînement direct** (sans fiche de match, sa demande) : la vraie bulle d'avant-match de l'appli
  « Je vais te démonter 😎 » sort de l'avatar d'Alex (zoom dessus), Léa smashe Alex au premier coup (Pierre contre Ciseaux),
  Roland commente, Alex sonné, **zoom sur ses ciseaux abîmés à la fin du flou**, puis la fin avec la voix off
  `vo_15b_tete_froide_p1`. **Version 12 retenue le 7 décembre** (18,5 s). **Publiée le 9 décembre** (avancée : prévue vers le 23), titre « POV : t'as trop la confiance au chifoumi ✂️😏 », lien handslam.fr
  dans la description et en commentaire épinglé. En réserve : « vaisselle » v4, « bots de Noël », « Cahiers ».
  Bilan après 5 h (9 décembre) : 518 vues, 70 % de la vidéo vue en moyenne, mais **65,6 % de « balayé »** (51 % pour « Lecture et
  hasard ») : l'entrée (gant de dos, texte POV de 3 lignes) n'accroche pas. **Règle retenue pour les Shorts : la première image
  montre l'action ou le résultat, avec 5-6 mots au plus ; pas de logo au début.** **Et chaque vidéo finit par « Rejoins le club ! » dit par la voix off** (demande du 11 décembre ; « Défier un pote » v4 et « Vaisselle » v7 refaites pour ça, à faire aussi pour « bots de Noël » et « Cahiers »). « chifoumi » dans le titre : 44 % des recherches.
- **« Défier un pote » v3 (9 décembre, retenue pour le samedi 12 décembre à 11 h)** : le logo du début remplacé par 1,6 s de la
  balle de match (14-14 → 15-14, frappe et ovation) avec « Ton pote ? Démoli 15-14 😎 », puis la suite de la v2 inchangée (24,5 s). **Le 11 décembre, la v4 la remplace** : la voix off de fin dit aussi « Rejoins le club ! »
  (`vo_13e_fin_v4`), l'écran de fin dure 0,7 s de plus et l'hymne baisse sous la voix (25,2 s).
- **« Vaisselle » v5 (9 décembre, retenue pour le samedi 19 décembre à 11 h)** : le logo du début remplacé par 1,7 s de la balle de
  match (10-11, battement de cœur, public nerveux) avec « Balle de match… Le perdant fait la vaisselle 🍽️ », puis la suite de la
  v4 inchangée (20,3 s). **Le 11 décembre, la v6b la remplace** : même vidéo, mais la voix off de fin dit « …ça se joue sur Hand
  Slam ! » (`vo_14a_vaisselle_v4b`, prononciation anglaise, choisie contre « Hènde-Slam ») et l'hymne baisse sous la voix pour
  qu'on l'entende bien. **Puis la v7 (même jour, 21,2 s)** : la fin dit en plus « Rejoins le club ! » (`vo_14a_vaisselle_v5b`).
  Reste à retravailler de la même façon : « bots de Noël » et « Cahiers ».
- **Short « La vaisselle se joue au chifoumi » (dimanche 20 décembre, version retenue le 7 décembre)** : tournage neuf (Alex
  avec le Pull moche Sapin, Léa avec le Gant du Père Noël ; Léa gagne 2-0, 12-10 au 2e set ; la Une « ALEX FAIT LA VAISSELLE »
  datée du 20 décembre). Le dialogue Roland/Monique (« … Pour savoir qui fait la vaisselle. ») ouvre la vidéo ; avant le dernier
  coup, Monique dit « L'éponge attend son propriétaire. » (réplique propre à la vidéo, `vo_14c_eponge_p1` enregistrée avec sa voix,
  accélérée ×1,5 ; elle remplace « Toute une carrière pour ce point », pas adaptée) ; la voix off `vo_14a_vaisselle_v3` la clôt
  sur le logo. **Version 4 retenue le 7 décembre.** (Une variante « Le perdant paie sa tournée » a été essayée puis écartée.)
- **Short « Défier un pote en 10 secondes » (samedi 12 décembre, 11 h)** : version 2 retenue, avec une notification identique à la
  vraie (« ⚔️ Alex te défie ! / Sets de 11 points · 2 sets gagnants · duel officiel. Touche pour répondre. »).
- **Appli Android 1.1.4 (paquet 10) envoyée à l'examen de Google le 7 décembre (matin), acceptée le 7 décembre vers midi** (message « UPDATE 1.1.4 » ajouté à la fin des instructions du service de test le 8 décembre), dans le test fermé, sans erreur, avec la
  note : Noël (calendrier de l'Avent, décor, adversaires de Noël), plus de commentaires, la Une revue, la carte de joueur plus
  complète. Prochaine étape : la **3e demande d'accès en production, décidée pour le jeudi 10 décembre** (choix du porteur du
  projet : une seule demande, avec les deux groupes de testeurs, que le tableau de bord ne distingue pas ; ne retirer aucun
  testeur d'ici là ; préparer les réponses avec le rapport du service de test et `docs/play-store/demande-production.md`).
- **Short « Lecture et hasard » publié sur YouTube (6 décembre, en fin d'après-midi)** : image d'arrêt = le logo (fin de la
  vidéo, choix du porteur du projet), description courte avec handslam.fr et les hashtags. À vérifier dans les visites du 6 et du
  7 décembre (colonnes `n` et, dans le parcours, `entre`). Bilan du soir : 1 240 vues en 5 h (premier Short à passer 1 000), 12 « J'aime », 6 commentaires, 5 partages, +3 abonnés, 46 %
  ont continué de regarder (le début, l'écran calme de présentation, retient peu) ; **aucun nouveau visiteur** dans les visites.
  **Bilan du 7 décembre au soir** : 1 309 vues, la diffusion s'est arrêtée net dans la nuit (48,9 % ont continué de regarder,
  51,1 % ont balayé : sous le seuil d'environ 60-70 % qui fait élargir la diffusion) ; 650 vues engagées ; 92 % des vues viennent
  du fil Shorts, quelques-unes de la recherche « chifoumi » ; 24 % du temps vu sur une télé. Le 7 décembre, 4 nouveaux visiteurs
  sur le site (aucun match). Proposé au porteur du projet : enlever le flash du logo au début de « vaisselle » v4 pour ouvrir
  directement sur le dialogue ; **pas pour l'instant** (sa réponse du 7 décembre), à lui reproposer avant le 20 décembre.
  Leçons : commencer les prochains Shorts par un moment fort, et compter sur la notoriété plus que sur des visites immédiates.
- **Shorts suivants (6 décembre, choix du porteur du projet)** : (1) remix YouTube « Couper cette vidéo » : 5 s d'une danse d'un autre
  créateur + texte « POV : tu gagnes 15-14 au set décisif sur HandSlam », puis notre séquence 15-14 + célébration + logo (8,5 s),
  **programmé mercredi 9 décembre à 14 h** ; (2) « POV : 14-14 au set décisif » (version 2 du 7 décembre, 20,6 s : le logo qui claque, voix off vo_12a/vo_12b, Alex–Léa 11-7 8-11 15-14, Monique et Roland,
  la Une « TITANESQUE », le logo), prévu **mercredi 16 décembre vers 18 h**. (3) « Défier un pote en 10 secondes » (7 décembre, 23,7 s : le chrono s'arrête à
  8 s, étapes ①②③, voix off vo_13a à e, la notification chez Léa, le duel, le 15-14, le logo), pour le **samedi 12 décembre à 11 h** (avancé, voir ci-dessous) ;
  idée suivante validée : « À Noël, qui fait la vaisselle ? » (défi avec enjeu, réplique de Monique « Tous les jours. Pour savoir
  qui fait la vaisselle. »), vers le dimanche 20 décembre. Rythme visé : une vidéo chaque mercredi. Fichiers
  vidéo hors dépôt (session du 6 décembre) ; le tournage passe par une copie de l'appli avec un crochet `globalThis.__T`
  (coups de Léa imposés) et l'adresse de la Une forcée à handslam.fr. Fusions du jour : #494 (pourcentages qui font toujours 100 %).
- **Matchs non comptés corrigés (4 décembre)** : un match ne s'enregistrait qu'à la fin de la séquence d'après-match (cri,
  poignée de main, statistiques) ; en enchaînant un autre match avant, il était perdu (case de l'Avent non ouverte chez un testeur,
  compteurs, trophées, défis, jetons). Désormais tout s'enregistre dès le dernier point (`enregistrerFin` dans app.js). Les chiffres
  de matchs par jour d'avant le 5 décembre sont donc sous-estimés ; les relire vers le 11 décembre.
- **Le Challenge de Noël construit (4 décembre, barème du 28 novembre)** : étape SQL 96 (`etape-96-challenge-noel.sql`, **à coller
  avant le 15 décembre**), carte sous le sapin de l'écran du calendrier (`ecran-challenge.js`, `challenge-logique.js`), match du
  jour envoyé au serveur, bague du Champion de Noël (`BAGUES.perenoel`, chaton dans bijoux.js) débloquée avec le trophée et le
  décor Nuit étoilée. Choix du porteur du projet le 4 décembre : « un seul duel contre le même adversaire » = par jour ; **les duels
  contre les bots ne comptent pas** ; jour joué = un duel, le match du jour ou une case ; match du jour abandonné = rien ; égalité
  de points en tête à la fin = **un duel organisé entre les deux** (le premier entre eux après le 6 janvier) désigne le
  Champion ; pas de départage aux victoires, les ex æquo partagent leur rang. En janvier, l'appli
  relit le classement à l'ouverture pour remettre le trophée au Champion.
  5 décembre (choix du porteur du projet, textes validés) : page allégée (la bague en grand avec « 2026 » gravé, l'accroche
  « Une seule bague. Un seul Champion de Noël. Ce sera toi ? », les autres récompenses à déplier). **Récompenses ajoutées pour
  le 1er : le poignet brodé à son pseudo (`gants-brodes.js`) et un chant de supporters à son nom (`chants-perso.js`, ElevenLabs
  Music) : à fabriquer à la main début janvier, une fois le Champion connu.**
- **5 décembre** : aucun compte créé ces derniers jours (requête sur `profils.cree_le`, sans les bots) ; normal sans promotion,
  à relancer la semaine après la sortie sur le Play Store pour comparer. Idée du nom de la fiche notée dans « À faire en priorité ».
- **5 décembre** : la bulle « 🟢 N en ligne » de l'en-tête ouverte à tous (choix du porteur du projet), **seulement à partir de 2
  joueurs en ligne**, et visible sur téléphone (plus petite, entre le logo et les jetons).
- **5 décembre, commentaires** : « Les flocons tombent » seulement quand ils tombent ; « monumental » réenregistré (prononciation
  dans `outils/voix.json`) ; 33 répliques du porteur du projet ajoutées (série perdue, mauvais départ, 2e balle de set ratée,
  3 égalités, point casquette, nouveaux moments « clignotant » et « deux signes », « La main adverse brûle »), jouées plus vite
  que les autres (`VITESSES_5_DECEMBRE` dans `voix/lecteur.js`), vitesse validée à l'écoute.
- **La Une, lot fait le 5 décembre (liste des titres validée par le porteur du projet, avec ceux d'Antho)** : (1) sous le score, entre parenthèses, « (38 points · 7 min 12) » (durée réelle : heure de début
  à noter ; pour une Une du fil, la durée du duel sur le serveur) ; (2) « LA CLÉ DU MATCH » au lieu de « LE CHIFFRE » : la stat
  où le gagnant a fait la plus grosse différence, avec les chiffres des deux (smashs gagnants, réflexes lus, points après une
  égalité, points décisifs, balles converties ou sauvées, plus longue série ; sinon le chiffre marquant actuel) ; (3) titres :
  3 ou 4 par situation, nouvelles situations, et environ un sur trois **sans pseudo** (« POUR L'ÉTERNITÉ » après un titre,
  « ABSOLUMENT GÉANTS » après un gros combat) ; (4) la phrase du match : la réplique de Monique la plus marquante (dite au
  moment le plus fort), plus seulement la dernière. Code : `une-logique.js`, `une.js`, `btnUne` dans app.js.
- **Calendrier des vidéos (pas encore arrêté)** : celui du 4 décembre avait des jours de la semaine faux (le 7 décembre est un
  lundi). **Décision du 5 décembre : pas d'annonce publique du Challenge de Noël tant que l'appli n'est pas sûre d'être sur le
  Play Store** (demande de production vers le 10 décembre, examen de Google jusqu'à 7 jours). Calendrier à refaire en fonction.
  Rythme envisagé : dimanche soir une vidéo complète, mercredi soir une courte.
- **Vidéo « Lecture et hasard » refaite (4 décembre, validée par le porteur du projet)** : match Alex–Léa en 2 sets (11-9 11-8),
  face-à-face 4-3, statistiques réalistes (aucun 100 %), nouveau reflexe lu : « Après un point perdu, elle rejoue le signe de son
  adversaire (8 fois sur 10) », bandeau à 10-8 + réplique `vo_11_copie_v3` (outils/voix-off.json) en vitesse 1,30, voix
  harmonisées (loudnorm), 27 s. Fichier final hors dépôt (session du 4 décembre). Il la fait voir à quelques personnes avant
  de décider de la publier ; conseil donné : la publier en décembre (décor de Noël visible), après la mise à jour Android 1.1.4,
  un soir de semaine ou un dimanche vers 18 h-20 h, en restant disponible pour répondre aux commentaires.
- **Sang-froid enrichi (4 décembre, choix du porteur du projet, textes validés)** : les points décisifs (14 partout en sets de 11,
  9 partout en sets de 7 ; pas en sets de 3 ni d'1 point, trop fréquents) comptent dans son pourcentage, pour 2 (set) ou 4 (match),
  moitié moins à 9 partout ; bonus ±3 selon le point
  qui suit un smash gagnant de l'adversaire (au hasard 50 %, complet à 100). Ligne « Le point après un smash subi » dans Mon jeu ;
  `parAdvVersion` 15 (recalcul depuis les duels passés). Le Mental reste tel quel (choix du porteur du projet).
  Le même jour : « Mon jeu » par parties (le jeu, 🎭 imprévisibilité, 🔍 flair, 🧊 sang-froid avec les points décisifs de set et
  de match, 🧠 mental : la carte « Mon mental » à part disparaît) ; dans le dossier, le flair et la résistance séparés, les points
  décisifs avec le sang-froid ; des pourcentages qui font toujours 100 (`centPourCent`, lecture-adversaire.js).
  Encore le même jour : « Le détail du calcul » en lignes (l'explication, puis un repère par ligne, « 1 sur 2 : 67 », puis les
  bonus ; `calcul` devient un tableau de lignes) et la case de mon % surlignée dans la table des bonus (`mesBonus`).
- **Aide de la carte (4 décembre, demande du porteur du projet)** : dans « Comment sont calculées les notes ? », « 📊 Table des notes »
  et « 🧮 Le détail du calcul » deviennent deux gros boutons (`.carte-gros`, le détail du calcul en premier), placés au-dessus du détail des notes (`#carteNotes`) ; l'explication du haut raccourcie (texte validé).
  Le même jour : le rang sous la carte en deux lignes (« Carte Or · rang 4 sur 10 » / « Prochain : Platine, niveau 1300 ou 1 tournoi
  + 30 matchs », texte validé), « Comment sont calculées les notes ? » plus gros, et plus de phrase « Enregistre l'image, puis
  partage-la… » sous la carte et la Une (les boutons suffisent).
- **Parcours des nouveaux (4 décembre)** : depuis le 25 novembre, Android 31 nouveaux → 19 lancent le 1er match → 6 jouent un
  coup → 4 le finissent (site : 11 → 4 → 6, le compteur du 1er coup perd parfois un envoi). La perte est sur la **présentation
  du match** (écran sans limite, statistiques vides, dossier vide, « Retour »). Choix du porteur du projet : pour le tout premier
  match, présentation allégée (les deux joueurs et « Commencer » ; `#faceoff.premier`), et une mesure de plus, « commence »
  (**étape SQL 95**, à coller avant la fusion) ; lire vers le 11 décembre. Corrigé aussi : « HandSlam » coupé sous le bonnet.
- **Vestiaire refait (3 décembre, demande du porteur du projet)** : une tuile par partie (la main, les bijoux, le fond, Noël) ;
  la toucher ouvre des cartes comme à la boutique (la main dessinée avec chaque choix, « Porté ✓ », 🔒 et comment l'obtenir).
  Le décor de Noël est en deux : celui du tableau de score (`av.campScore`) et celui de la case de jeu (`av.campJeu`) ; l'ancien
  `av.camp` sert aux deux pour une fiche ancienne. « Mes célébrations » (entrée, cri, geste, célébration, cadre) passe aussi en tuiles et en cartes
  (le même jour) ; la poignée de main habituelle garde ses 4 boutons.
- **Smashs repoussés (3 décembre, demande du porteur du projet)** : dans « Mon jeu » (vue 👥 Joueurs et Tout), le % des smashs
  adverses qui n'ont pas donné le point (au hasard : 67 %), retrouvé dans les duels passés (`parAdvVersion` 13). Seulement
  Le même jour, choix du porteur du projet : il compte un peu dans l'Imprévisibilité de la carte, bonus ou malus
  = (% repoussés − 67) ÷ 2, au plus ±3, complet à partir de 100 smashs encaissés (`bonusRepousses`, carte-logique.js).
- **Ouvertures dans le Flair (3 décembre, choix du porteur du projet)** : les ouvertures de set gagnées en duel contre un joueur
  déjà affronté au moins 3 fois (`RENCONTRES_OUVERTURES`) : bonus ou malus = (% gagnées − 33) ÷ 2, au plus ±3, complet à 150
  ouvertures (`bonusOuvertures`) ; retrouvées dans les duels passés (`parAdvVersion` 14) ; ligne « Ouvertures contre les
  habitués » dans Mon jeu. **Idée gardée pour plus tard** (son choix) : le point qui suit un smash adverse gagnant (on est
  « sonné ») compterait dans le **Sang-froid** (au hasard : 1 sur 2).
- **Table des notes (3 décembre, demande du porteur du projet)** : sous la carte, pli « 📊 Table des notes », comme une table
  hongroise : chaque note de 99 à 50 et le % qu'il faut (Imprévisibilité, Punch, Flair, Mental, Sang-froid, Résistance,
  Victoires), tirée des barèmes (`tableDesNotes`) ; les notes du joueur surlignées.
  Le même jour : la table des bonus en dessous (de +5 à −5 points, la fourchette de % ; `tableDesBonus`) et, sous la carte, le
  détail de chaque note du joueur (« 35,8 % → 89 au barème · ramenée à … faute de preuves · smashs +3 · ouvertures +2 = 94 »).
- **Appli Android : version WebView depuis le 25 novembre** (dossier `android/`, mode d'emploi dans `android/LISEZMOI.md`) ; plus
  de PWABuilder. Sans notifications. Versions : 1.1.0 (paquet 6), 1.1.1, 1.1.2, 1.1.3 (2 décembre), 1.1.4 (paquet 10, préparée le 5 décembre). Pourquoi : en TWA, Android
  comptait le temps de jeu pour Chrome, et la Play Console ne voyait que quelques secondes d'utilisation par jour pour tous les
  testeurs (716 matchs dans l'appli en un mois) → deux refus « testeurs pas assez engagés » (10 et 24 novembre).
- **Play Store : nouveau test fermé en cours** avec l'appli WebView et des testeurs en plus (le porteur du projet garde les
  détails de son côté) : **6e jour sur 16 le 2 décembre** (le programme du test dure 16 jours) → fin vers le **12 décembre**,
  puis nouvelle demande d'accès à la production (Google : pas avant le 8 décembre). 15 testeurs sur 15. Version 1.1.3
  annoncée aux testeurs le 2 décembre. Consignes du service de test : publier 2 à 3 mises à jour pendant le test (faites :
  1.1.1 et 1.1.2 le 27 novembre, 1.1.3 le 2 décembre ; en prévoir une petite de plus vers le 7 décembre) ; **au 14e jour (vers le
  10 décembre)**, télécharger leur rapport (onglet Reports, réponses pré-remplies) et faire la demande de production dans la
  Play Console sans attendre la fin des 16 jours.
  Bon signe (2 décembre) : dans le Play Store du porteur du projet, « Réussites Play » (le temps de jeu compté par Google)
  avance depuis le passage en WebView (9 heures), alors qu'il ne bougeait presque pas lors des deux tests précédents en TWA :
  Google compte enfin le temps passé dans HandSlam. **Confirmé dans la Play Console › Statistiques (vu le 3 décembre)** : durée
  d'utilisation à 0 h tous les jours jusqu'au 24 novembre, puis 0,92 h le 25 et 3,31 h le 26 (les jours suivants pas encore
  remplis : Google a quelques jours de retard) ; durée moyenne par appareil actif passée d'environ 0 à près de 50 min par jour ;
  11 à 14 utilisateurs ayant installé l'appli (France, 1 à 2 en Indonésie). Vérifier dans Play Console › Statistiques que la
  durée d'utilisation est enfin comptée. Réponses et journal : `docs/play-store/demande-production.md`.
- Dernière fusion en ligne : **#464** (2 décembre). Événement de Noël actif (calendrier de l'Avent, guirlande).
- **Priorité 1 en cours** : mesure « a passé l'écran du logo » dans le parcours des nouveaux (2 décembre, étape SQL 94) ;
  chiffres à lire vers le 9 décembre. **Pour la lecture (3 décembre)** : une partie des « nouveaux du site » sont des robots qui
  passent le filtre (ils se présentent comme un Chrome ordinaire ; le porteur du projet relie les 10 nouveaux du 2 décembre à ses
  démarches de référencement sur Google) ; un robot ne touche jamais l'écran du logo, donc pour le site le vrai chiffre des
  humains est la colonne `entre`, pas `n`. Les deux premiers Shorts (30 novembre, 2 décembre) ne se voient pas dans les visites. Bracelets posés sur le poignet du gant (fusion #467).
- **Vidéos (2 décembre)** : « Lecture et hasard » montée (Alex contre Léa, 25 s, version retenue le 2 décembre). Choix du porteur
  du projet : pour la voix off, le **modèle expressif `eleven_v3`** (indication `[excited]` en tête de phrase, voir
  `outils/voix-off.json`) sonne bien mieux ; préférer aussi les affirmations aux questions (dites à plat). Vidéos suivantes
  envisagées : « Personne ne bat le Père Noël », la sortie Play Store, « Défie ta famille au réveillon ».
- **Notes de la carte (3 décembre, choix du porteur du projet)** : barème resserré autour de 70 pour le Punch, le Flair, le Mental,
  la Résistance et le Sang-froid (entre vrais joueurs, les écarts au hasard ne sont que de 1 à 3 points : ex. Punch et Flair 36 % = 90, 38,5 % = 99,
  Résistance 55 % = 90, 30 % / 45 % = 50), et deux fois plus de preuves avant qu'une note compte pleinement (pour ne pas
  récompenser la chance sur peu de matchs). `app/js/carte-logique.js`. Le même jour, **bonus de smash dans le Flair** (on smashe
  quand on croit avoir lu l'adversaire) : 1 point tous les 2 % de smashs gagnants au-dessus d'un tiers (et 1 de moins en
  dessous), au plus ±5, pleinement à partir de 150 smashs. Pas dans le Punch : un smash gagnant y compte déjà.
- Abandonné : le paquet PWABuilder n° 6 pour l'icône des notifications (la WebView n'en a pas).

**Entraînement (24 novembre au soir, amélioration demandée par le porteur du projet)** : les bots rangés en Débutants, Confirmés,
Experts (catégories repliées), le bot choisi et les derniers affrontés en haut ; les bots de la carrière se débloquent à
l'entraînement une fois battus (rétroactif), les autres sont grisés avec un cadenas.

**Idée notée pour l'ouverture au public (24 novembre)** : des notes de carte selon le rang parmi les joueurs (70 = le joueur du
milieu, 60 = 25 % des joueurs font moins bien, 80 = 75 %, 90 et plus = le haut du classement). Juste et calibré tout seul, mais il
faut beaucoup de joueurs ; en attendant, on garde le barème actuel (plancher à 50, décidé le 24 novembre).

## À faire en priorité (décisions du 30 novembre et du 1er décembre)

   - **À la sortie publique** : la vidéo de présentation pour la fiche du Play Store (champ « Vidéo », lien YouTube au format
     watch?v=…), avec un écran de fin « Disponible sur le Play Store et sur handslam.fr » au lieu de « Bientôt sur le Play
     Store » ; voir si une version horizontale s'affiche mieux sur la fiche.
   - **À la sortie publique, à rediscuter** (5 décembre, idée de Claude, rien de décidé) : mettre « Pierre Feuille Ciseaux » dans le
     **nom** de la fiche (ex. « HandSlam : Pierre Feuille Ciseaux » au lieu de « HandSlam : temple du chifoumi »). Pourquoi : les
     petites applis de pierre-feuille-ciseaux aux milliers de téléchargements portent ce mot dans leur nom, c'est ce qui pèse le
     plus dans la recherche du Play Store (le mot est déjà dans la description depuis le 2 décembre). Changeable à tout moment
     (revu par Google) ; c'est la marque, décision du porteur du projet. Plus tard : une fiche traduite en anglais, seulement si
     l'appli l'est aussi.
1. **Les nouveaux venus du site ne jouent pas** (30 novembre : 16 nouveaux du site en trois jours, 2 seulement touchent « Jouer mon
   premier match »). D'abord mesurer : une étape « a passé l'écran du logo » dans le parcours (anonyme), pour savoir si l'écran
   « Touche l'écran pour entrer » les fait partir ; puis améliorer l'accueil selon le résultat.
   **2 décembre : la mesure est faite** (étape SQL 94, colonne `entre` du parcours, envoyée au toucher de l'écran du logo, une
   seule fois par téléphone). Lire les chiffres d'ici une semaine environ (requête en tête de `supabase/etape-94-ecran-logo.sql`) :
   si beaucoup de nouveaux n'entrent pas, alléger ou retirer l'écran du logo pour eux ; sinon, regarder l'accueil lui-même.
2. **Sets et matchs arrachés / envolés** (idée et choix du porteur du projet, 1er décembre) :
   - arraché : set (ou match) gagné après avoir eu au moins une balle de set (de match) contre soi ; envolé : set (match) perdu
     après avoir eu au moins une balle de set (de match). Un même set ne compte qu'une fois (dans la catégorie match s'il y avait
     une balle de match) ;
   - affichés en nombre et en pourcentage des occasions (« Sets arrachés : 3 sur 8 (38 %) »), le pourcentage à partir de 3
     occasions ; dans les records du face-à-face (rétroactif ; « envolés » : le moins est le mieux, à part) et dans le dossier ;
   - dans la note Mental, avec un vrai poids : une balle compte 1 (comme aujourd'hui) ; un set arraché ou envolé 3 (une balle
     sauvée ou ratée), 4 (deux), 5 (trois ou plus) ; un match : 5, 6, 7 (proposition, 1er décembre) ;
     barème à vérifier d'abord avec la simulation entre bots (`outils/simuler-notes.js`). Compteurs de la note : à partir de la
     mise à jour (pas rétroactif).
3. **Vidéos** : série « un aspect de l'appli par vidéo », 20 à 30 secondes : les commentaires (prête, Alex contre Titan), puis les
   stats et la lecture du jeu, les cercles, la personnalisation du gant. Pas de promotion payante avant la sortie sur le Play Store.

## Pour reprendre (session du 10 novembre au soir)

Test fermé prolongé de 14 jours (refus de Google du 10 novembre) : **nouvelle demande d'accès à la production vers le 24 novembre**,
avec le journal `docs/play-store/retours-testeurs.md` (avis des testeurs → mises à jour). Tout ce qui suit est fusionné et en ligne.

**Fait le 10 novembre** : la série de jours ouverte à tous ; « 💬 Ton avis sur HandSlam » (Options, étape 63) ; les nouveautés
s'ouvrent une par une (`app/js/nouveautes.js` : seule « serie » est ouverte) ; Mes amis (3 plus joués en tête, « Annuler » un défi,
retirer un ami en bas de sa page : idée d'un testeur) ; chants personnalisés de Kikou#1743, Emi#6263, Shishyo#2931,
Pierre la feuill#1473 ; chants équilibrés entre amis ; correctif du bandeau « Cannot read properties of null » (la page se recharge
si sa version diffère du programme) ; couleur du motif du gant ; La Une : gros titre d'après l'enjeu, sans les surnoms ; bijoux
redessinés et diversifiés (étape 64) ; vestiaire en trois groupes ; objets du club et gants à un signe (version de test seulement,
étapes 61-62) ; trophée « Fondé en 2026 » (version de test seulement) ; bandes-annonces sur l'hymne refaites (validées).

**À faire** :
1. Paquet Android **2 (1.0.0.1)** envoyé dans le test fermé (Alpha) le 11 novembre au matin (PWABuilder, « Use mine » avec sa clé
   d'octobre : empreinte 2C:47:F7:B9…, déjà dans `assetlinks.json` ; note de version : série de jours, bouton d'avis, Mes amis,
   chants). C'était la première mise à jour depuis le 9 octobre. Ensuite : une nouvelle version à chaque nouveauté ouverte
   (code de version 3, puis 4…).
2. Questionnaire validé et envoyé aux testeurs le 11 novembre (texte dans `docs/play-store/retours-testeurs.md`) ; noter chaque
   réponse dans le journal.
3. **Note de version du paquet Android 3 (1.0.0.2), validée le 13 novembre** (457 caractères) : `<fr-FR>`
   « • Nouveau : le fantôme 👻 Sur la page d'un ami, défie son fantôme : un bot qui joue comme lui, d'après ses matchs.
   • Nouveau : le fil du cercle 📰 Résultats, Une de vos matchs et réactions. • Championnat de cercle avec poules et playoffs 🏆
   • La fiche d'un joueur : stats, face-à-face, historique • Smash : nouveaux sons, marques sur la main adverse, smash récupéré 💥
   • Bouton Retour plus visible (merci aux testeurs !) • Le match du jour : ta série continue 🔥 » `</fr-FR>` (une ligne par puce).
   Le porteur du projet fait le paquet le 13 au soir sur ordinateur (PWABuilder, code 3, « Use mine » avec sa clé d'octobre).
   **Fait le 14 novembre au soir** : paquet 3 (1.0.0.2) envoyé dans le test fermé (Alpha), en cours d'examen, avec une note mise à
   jour et validée (478 caractères) : `<fr-FR>` « • Nouveau : la main en feu 🔥 quand tu enchaînes les points, et des effets pour
   les doubles smashs » « • Tournois de cercle : invite tes membres, ils s'inscrivent en un geste depuis la notification 📨 »
   « • Le Dossard 1 pour le vainqueur du dernier tournoi de ton cercle 🏆 » « • Page du cercle rangée : podium, classement du
   cercle, records » « • Le fantôme 👻 Défie le fantôme d'un ami, même s'il n'est pas connecté » « • Bouton Retour plus visible
   et défis du jour plus clairs (merci aux testeurs !) » `</fr-FR>`. (Leçon : extraire le zip de PWABuilder avant d'envoyer le
   `.aab`, sinon « fichier ZIP archive non valide ».) Prochaine version : code 4 (1.0.0.3).
   (Ancienne note du 11 novembre, remplacée : voir ci-dessous.)
2 ter. **Avant la sortie officielle (vers le 24 novembre), dans un moment calme : alléger les questions des duels au serveur**
   (décision du 13 novembre). Pendant un duel, chaque téléphone demande l'état du match **toutes les secondes** (`battement` dans
   `app/js/app.js`, `D.boucle`), en plus de l'écoute en direct (`ecouter` dans `app/js/duel-serveur.js`). Avec 1 000 duels en
   même temps, ce serait 2 000 questions par seconde : le serveur gratuit de Supabase saturerait bien avant (et le direct de
   l'offre gratuite ne tient qu'environ 200 connexions ; le battement sert de plan B). À faire : ne demander que toutes les 3 à 5
   secondes, ou seulement quand on attend vraiment quelque chose (le coup adverse, la fin du délai), le direct faisant le reste.
   Gratuit, environ 1 heure ; à tester sur la version de test (deux téléphones) avant de l'ouvrir. Repères du 13 novembre : base
   32 Mo sur 500 (dont 13 Mo de journal pg_cron, ménage chaque nuit depuis l'étape 75) ; au plus quelques duels en même temps.
2 bis. **Décision du 13 novembre : lancement en français uniquement** (pays francophones au choix dans la Play Console). L'anglais
   plus tard, seulement si le jeu retient bien les joueurs : d'abord les textes de l'appli, puis les voix (réécriture de l'humour
   et nouvel enregistrement, budget à décider avec le porteur du projet).
   **27 novembre** : version anglaise rediscutée (répliques adaptées sur les mêmes situations, sans références françaises,
   plus les écrans essentiels). **Décision : on attend la fin du test fermé** ; en cas de nouveau refus, on l'envisagera
   (commencer par un échantillon d'une cinquantaine de répliques).
3 bis. **13 novembre : ouverts à tous** (fait le 13 au matin : `OUVERTES` = série, fantôme, fil, poules, avis, fiche ; le Dossard 1 reste en test). **Ouvrir le fantôme à tous** (accord du porteur du projet le 11 novembre ; ajouter « fantome » à `OUVERTES`
   dans `app/js/nouveautes.js`), puis paquet Android 3 (1.0.0.2) avec la note validée :
   `<fr-FR>` « • Nouveau : le fantôme 👻 Sur la page d'un ami, défie son fantôme : un bot qui joue comme lui, d'après ses matchs.
   Pas besoin qu'il soit connecté ! » « • Nouveau : le fil du cercle 📰 Les résultats entre membres, la Une de vos matchs et vos
   réactions. » « • Le match du jour : ta série de jours continue 🔥 » `</fr-FR>` (ligne du fil validée le 11 novembre) ; message aux testeurs validé :
   « Nouveauté dans HandSlam : le fantôme 👻 Va sur la page d'un ami et défie son fantôme : il joue comme lui, avec ses habitudes.
   Tu arrives à le battre ? Dis-moi ce que tu en penses ! ». Ensuite le replay (seul, sans la palette), l'écran titre avec l'hymne, les objets du
   club (et à la sortie : boutique → récompenses de fidélité en jours de jeu, voir plus bas).
4. Les chants des autres testeurs (le porteur du projet les envoie ensemble ; pseudo#numéro exact, « il »/« elle » dans Ma fiche).
5. Idée validée, pas encore faite : le bracelet gravé à son pseudo.
6. À regarder : les nouveaux arrivés des 8 et 9 novembre n'ont lancé aucun match (requête par origine proposée le 10 novembre).
7. Toujours en attente : les 7 répliques du replay (crédits ElevenLabs), la chronique « Le Clasico » (mise de côté).
8. **La palette du replay** (11 novembre, idée du porteur du projet ; *faite, mais cachée* : décision du porteur du projet, pas de
   palette sans la voix de Monique ; le replay s'ouvrira d'abord seul) :
   sous chaque action rejouée, les 5 coups d'avant et le point, l'habitude qui comptait (surlignée) et le verdict de Monique
   (`paletteDuPoint` dans `app/js/replay.js`) : tactiquement pertinent, techniquement très propre, mauvais choix, « le jeu n'était
   pas là ». Roland lance le replay, Monique donne le verdict. La palette n'apparaît que si la réplique du verdict est
   enregistrée : elle viendra d'elle-même avec ses 10 répliques (en attente de crédits, `outils/a-refaire.txt`). À enrichir si besoin.
9. **Le fil d'actualité du cercle** (11 novembre, idée du porteur du projet ; *fait, version de test*, à ouvrir avec le fantôme le
   13 novembre ; étape SQL 65 à coller avant la fusion) : pas de chat (modération, déclarations Google : gardé pour après la sortie) ;
   sur la page d'un cercle, « 📰 Le fil du cercle » : résultats des duels entre membres (automatiques), Une publiée au choix par un
   des deux joueurs (« 📰 Publier dans le fil du cercle » sous La Une ; refaite sur chaque téléphone à partir des coups, sans
   aucun texte libre), réactions 👏 🔥 😂 😱 (une par joueur), nouveaux membres, champion du cercle, séries de 3, 5 et 10 victoires
   (`app/js/fil-cercle.js`, `nouveautes.js` : « fil »). Pas les trophées (choix du porteur du projet).
   Le fil est plié : les 3 dernières infos, « Voir tout le fil » pour déplier (demande du porteur du projet, 11 novembre).
10. **Le championnat du cercle avec poules et playoffs** (11 novembre, idée et décisions du porteur du projet ; *fait, version de
   test* (`nouveautes.js` : « poules »), étape SQL 66 à coller avant la fusion ; `_construire_playoffs`, `tableauFinal`) : une option du championnat (pas un nouveau type). Formule : une seule poule (3 à 10 joueurs)
   ou 2, 3, 4 poules (3 à 10 joueurs chacune, aller simple), composées en serpentin par niveau officiel ; à chaque nouvelle
   édition, l'organisateur garde les mêmes poules ou les recompose. Playoffs (obligatoires avec des poules) : une poule → finale
   1er-2e à 3 joueurs, demies 1-4 / 2-3 à 4-5 joueurs, façon Top 14 dès 6 (1er et 2e en demies, barrages 3-6 et 4-5) ; 2 poules →
   les 2 premiers en demies croisées (1A-2B, 1B-2A), ou les 4 premiers en quarts croisés dès 5 joueurs par poule (1A-4B, 2B-3A,
   1B-4A, 2A-3B) ; 3 poules → les 2 premiers et les 2 meilleurs 3es en quarts (pas deux joueurs d'une même poule en quart) ;
   4 poules → les 2 premiers en quarts croisés (1A-2B, 1B-2A, 1C-2D, 1D-2C). Format des matchs au choix à trois endroits :
   poules (ou championnat), élimination directe, finale (pré-remplis avec la phase d'avant). Calendrier : deux tiers pour les
   poules, un tiers pour les playoffs ; 10 jours minimum avec des quarts ; répétition chaque semaine, ou toutes les 2 semaines
   avec des quarts. Match de playoffs non joué : le mieux classé passe. Playouts seulement avec un enjeu : les derniers de chaque
   poule entre eux (une poule : le dernier contre l'avant-dernier), en même temps que les playoffs, le perdant s'y colle (match
   non joué : le meilleur bilan est sauvé). Classement final : le haut par les playoffs, le dernier par les playouts, les autres
   par leur bilan (pas de matchs de classement). Champion = vainqueur de la finale (trophée, 🏆, fil) ; le 1er de la saison cité
   dans le fil ; le perdant des playouts aussi.
11. **Messages rapides** (11 novembre, demande du porteur du projet) : retirés « Quelle chatoune ! », « Il y avait un faux rebond ! »,
   « Je suis ton père ! », « Déculottée ! », « Bien joué jeune padawan. » (plus proposés ; encore affichés s'ils arrivent d'une
   ancienne version, le serveur les accepte toujours) ; les messages de la fenêtre rangés en deux colonnes de même largeur.
   Ajouté « Tu vas pleurer. » à côté de « Prépare-toi à souffrir. » (étape SQL 67).
12. **La carte « Ton avis ? »** (11 novembre, choix du porteur du projet : aucun testeur n'avait utilisé Options › 💬) : à la fin
   d'un match, une seule fois, à partir du 5e match et si l'avis n'est pas déjà donné ; « 💬 Donner mon avis » ouvre le
   formulaire des Options (`proposerAvis` dans `nouveautes.js` : « avis » ; version de test, à ouvrir le 13 novembre).
13. **La fiche complète d'un joueur en ligne** (11 novembre, choix du porteur du projet ; étape SQL 68 ; `fiche-joueur.js`,
   `nouveautes.js` : « fiche » ; version de test, à ouvrir le 13 novembre) : sur sa fiche (ami, cercle, « Derniers matchs »),
   3 onglets : 📊 ses stats (tous ses duels contre des joueurs, jamais contre un bot ; les matchs hors ligne ne sont pas sur le
   serveur), 🤝 ses face-à-face (ses 10 adversaires les plus fréquents), 📜 son historique (ses 20 derniers duels). Visible par
   tous les joueurs connectés ; option « Cacher mes adversaires sur ma fiche » (Options › Confidentialité : ses stats chiffrées
   restent visibles) ; mentions légales complétées.
   Le championnat avec poules s'ouvre à tous le 13 novembre, avec le fantôme et le fil (décision du porteur du projet).
14. **Les sons du smash** (11 novembre, demande du porteur du projet : « le smash avec les ciseaux ne fait pas de bruit ») :
   l'enregistrement « Ciseaux fort » est muet (l'appli prenait le normal) et le normal commençait par 0,6 s de silence, couvert
   par les commentateurs : le silence du début de chaque coup de raquette est maintenant enlevé. Le smash gagnant des Ciseaux
   ajoute un craquement et une déchirure ; le smash bloqué (renvoyé) a son impact sourd et la balle qui rebondit, le smash raté
   un souffle dans le vide (sons fabriqués, `sons.js` : `dechirure`, `smashBloque`, `smashRate`). Le gros son du smash gagnant
   suit maintenant le signe de celui qui a smashé (avant : toujours le signe du joueur, même quand le bot smashait).
15. **Le smash récupéré** (11 novembre, décision du porteur du projet ; étape SQL 69, à coller avant la fusion) : quand les deux
   joueurs smashent au même coup, celui qui gagne le point récupère le smash adverse : un smash de plus pour la suite du set
   (perdu à la fin du set, comme le smash normal ; on dépense d'abord le smash du set). Smash bloqué ou smash simple repoussé :
   rien. « 🔄 Smash récupéré ! » s'affiche (`regles.js` : `recupererSmash` ; le serveur : colonne `recups`). Le bot s'en sert aussi.
16. **Le pseudo définitif** (12 novembre, décision du porteur du projet ; étape SQL 70, à coller avant la fusion) : on ne change
   plus de pseudo une fois le compte créé. Sans compte, il se change (personne d'autre ne le voit) ; à la création du compte, on
   le choisit ou on le confirme (« il ne pourra plus être changé »). Après un retrait par la modération (« Joueur »), on en
   choisit un nouveau, une seule fois (colonne `pseudo_libre`, bouton « Valider mon nouveau pseudo »). Le surnom, le pays et
   l'avatar se changent toujours. Côté serveur, un changement demandé est ignoré sans erreur (anciennes versions de l'appli).
17. **Les marques du smash** (12 novembre, idée et choix du porteur du projet ; `app/js/degats.js`, dessins dans `avatar.js`) :
   un smash qui gagne le point abîme la main de celui qui perd le point, jusqu'à la fin du set (décor seulement) :
   Ciseaux contre Feuille, le gant déchiré (sur la main nue : un pansement) ; Pierre contre Ciseaux, les lames tordues (les
   deux doigts du V pliés vers l'extérieur, version B choisie sur aperçu) ; Feuille contre Pierre, une fissure (sur tous les signes, le dos de la main) qui part d'un
   petit creux (visible aussi pendant que les poings se secouent). Au 2e smash du set, la marque grandit. La main touchée
   tremble au moment du smash. Contre les bots et en duel (chaque téléphone la calcule à partir des coups) ; pas dans le replay.
   Testeurs : les nouveaux sons du smash sont appréciés (retour du 12 novembre).
   Le smash gagnant de la Feuille renforcé (même jour, demande du porteur du projet) : une grosse claque fabriquée (`claqueFeuille`
   dans `sons.js`) par-dessus son coup de raquette, plus doux que ceux de la Pierre et des Ciseaux.
18. **Le Dossard 1** (12 novembre, idée et décisions du porteur du projet ; étape SQL 71 ; `nouveautes.js` : « dossard », version
   de test) : le tenant du titre d'un cercle (vainqueur du dernier tournoi terminé du cercle, coupe ou championnat, au moins
   3 vrais joueurs) peut porter le Dossard 1 : un gant jaune avec un dossard blanc « 1 » droit, coutures et liseré d'or (version B
   choisie sur aperçu). Il passe au vainqueur du tournoi suivant (comme le maillot jaune) et n'expire pas ; titre perdu : le gant
   redevient jaune simple. Le fil du cercle affiche le tenant et annonce les passages (« 🟨 X prend le Dossard 1 à Y ! »).
   Nouveau trophée « Vainqueur de coupe » (coupe de cercle, au moins 3 vrais joueurs), à côté de « Champion du cercle » ;
   les trophées restent pour toujours, seul le gant change de main.
19. **Gants vache, girafe et léopard** (12 novembre, demande du porteur du projet ; étape SQL 72) : trois motifs de gant de plus à
   la boutique (rares, 800 jetons, comme tigré et zébré ; dans la vitrine du jour aussi). Le léopard n'existait qu'en poignet.
20. **Le bouton « ← Retour » et la touche retour du téléphone** (12 novembre, demande du porteur du projet et plainte de
   testeurs : la touche retour quittait l'appli) : tous les liens « ← Jouer », « ← Tournois », « ← Ma fiche » deviennent un
   bouton « ← Retour » bien visible (gras, plus grand, encadré). Chaque changement d'écran est noté dans l'historique du
   navigateur : la touche retour du téléphone ramène à l'écran d'avant (depuis le premier écran, elle quitte l'appli comme
   d'habitude) ; pendant un match, elle ne fait rien et un message dit comment quitter le match. Pas encore : fermer une
   fenêtre par-dessus (Une, fiche d'un joueur…) ou revenir de la page d'un cercle à la liste avec la touche retour.
21. **Trois répliques retirées** (12 novembre, demande du porteur du projet) : « Allô ? Non mais allô, quoi ! » (Monique),
   « T'es pas venu ici pour souffrir, ok ? » (Roland), « Les calculs sont pas bons, Kevin. » (Monique). « Houston, on a un
   problème ! » l'était déjà depuis le 6 novembre. Les enregistrements restent dans app/audio mais ne sont plus joués.
22. **Le pouce levé retiré de la vente** (12 novembre, décision du porteur du projet ; étape SQL 73) : le dessin du geste n'était
   pas assez beau (trois essais, dont un d'après l'emoji 👍). Il sort de la boutique et de la vitrine du jour et ne s'achète plus
   (`RETIRES` dans `catalogue.js`, `_retires()` côté serveur) ; ceux qui l'ont acheté le gardent, avec le dernier dessin.
23. **Les records du cercle** (13 novembre, idée et choix du porteur du projet ; étape SQL 74 ; `app/js/records-cercle.js` ;
   `nouveautes.js` : « records », version de test) : sur la page d'un cercle, « 📊 Records du cercle », avec « Tous les duels » ou
   « Tournois du cercle ». Records de match (seulement les matchs allés au bout) : plus longue série de points, plus grosse raclée,
   plus belle remontée dans un set, plus long match, balles de match sauvées. Records du cercle (abandons et forfaits compris) :
   séries de victoires et de défaites, roi du smash, smash le plus précis (en %, à partir de 5 smashs tentés), grande rivalité
   (au moins 2 duels), le pilier ; et les signes joués dans le
   cercle en pourcentage. Le serveur donne qui a gagné chaque point (et les smashs), jamais les signes d'un joueur ; l'appli
   rejoue les matchs avec les règles du jeu. Jamais les matchs contre un bot ; les 400 duels les plus récents. Les records d'un
   seul tournoi (idée du porteur du projet : à côté des résultats et du calendrier) : « 📊 Records du tournoi » sur la page du
   tournoi, pendant et après (`records_tournoi`, mêmes règles de visibilité que la page ; pas pour les Sit & Go en direct).
24. **L'ouverture de Kolodrov** (13 novembre, demande du porteur du projet) : la réplique de Monique « L'ouverture de Kolodrov,
   1956… mais ça ne lui sourit pas » n'est plus dite au premier point perdu, mais après le 3e coup du match, quand le joueur a
   ouvert Pierre, Feuille, Ciseaux (dans cet ordre), qu'il ne mène pas et que ce 3e coup ne lui a pas donné le point (égalité comprise).
25. **Les effets du match** (13 novembre, idées choisies par le porteur du projet ; `app/js/effets.js` ; clé « effets » de
   `nouveautes.js`, ouverte à tous le soir même après son test) : pour le décor seulement, rien ne change au jeu (décision : aucun effet qui change les règles).
   - **La main en feu** : 4 points gagnés de suite, la main fume ; 6, une petite flamme ; 8, la main est en feu (au départ 3, 5
     et 7 ; décalé le 13 novembre au soir pour le rendre plus rare ; derrière la main : le signe reste visible). Les égalités ne
     cassent pas la série (on compte les points gagnés sans en perdre un). Une égalité baisse le feu d'un niveau (on repart du seuil d'en dessous : 2 points pour
     retrouver la flamme) ; un point perdu l'éteint (« pschhh » et bouffée de fumée). Le feu reste d'un set à l'autre.
   - **Les égalités en chaîne** : les mains tremblent à partir de la 2e égalité de suite, plus fort à la 3e ; à la 4e, une
     étincelle (décalé d'une égalité le 13 novembre au soir, demande du porteur du projet).
   - **Le double smash avec le même signe** : 2 Pierres, un séisme (l'arène tremble, le tableau vacille) ; 2 Feuilles, un coup
     de vent (poussière, tableau qui bat) ; 2 Ciseaux, les lames qui se croisent (« cling ! » et étincelles).
   - **La fissure** (smash de la Feuille contre la Pierre) plus grande, et encore plus au 2e smash du set (pour tous).
   - **L'usure au 2e smash du set** (13 novembre au soir, demande du porteur du projet) : les lames tordues sont en plus ébréchées
     et fendues (main nue : un bleu et un pansement au pli du doigt) ; le gant déchiré a un lambeau de tissu qui pend.
   - Idée laissée de côté pour l'instant : la balle de match au ralenti. Les gestes de victoire existent déjà (boutique).
26. **Les invitations à un tournoi de cercle** (14 novembre, demande du porteur du projet : « je préfère inviter plutôt
   qu'inscrire d'office », choix B ; étape SQL 76 et fonction « Notifier » ; en test d'abord, clé « invitations » de
   `nouveautes.js`). Sur la page d'un tournoi ou d'un championnat de cercle en inscriptions, l'organisateur touche « 📨 Inviter
   des membres du cercle », coche qui il veut (« Tout cocher » possible ; il voit qui est inscrit, invité ou a dit « Non merci »,
   et peut réinviter ces derniers). L'invité reçoit une notification (une seule par tournoi), une carte en haut du menu Jouer et
   un encadré « 📨 Tu es invité » sur la page du cercle, avec « M'inscrire » (ou « … et accepter l'enjeu ») et « Non merci ».
   Les tournois hors cercle restent sur le lien à partager. Toucher la notification (14 novembre, remarque du porteur du projet :
   « le chemin pour s'inscrire est trop long ») ouvre directement une fenêtre sur l'invitation la plus récente : « M'inscrire »,
   « Non merci », « Voir le tournoi » ou « Plus tard » (après l'écran titre si l'appli était fermée).
   **Ouvertes à tous le 14 novembre** (accord du porteur du projet), avec le Dossard 1.
29. **Les routines d'entrée** (14 novembre au soir, idée d'un testeur ; `app/js/routines.js` ; intégrées le 15 novembre, en test
   d'abord, clé « routines », étape SQL 77 ; page d'essai `app/routines.html`) : pendant la présentation
   du match, la main de chaque joueur fait sa routine d'avant-match, à choisir comme les célébrations. Premier lot (choix du porteur du
   projet, aperçu animé envoyé) : salut à la foule, shadow boxing, échauffement du pianiste, « viens par ici », ciseaux qui claquent
   (idée du porteur du projet), Pierre-Feuille-Ciseaux en rafale (idem). Plus tard : moonwalk des doigts, doigts chassés, ombres
   chinoises ; ajoutées aussi : craquer les doigts, regarder sa montre, « chut » au public, la vague (10 routines). Intégration :
   « Ma routine d'entrée » dans le Vestiaire (Mes célébrations), le salut gratuit, les autres à la boutique (onglet « 🥊 Routines »,
   rares 800 jetons, « Viens par ici » et « Chut » épiques 2 000), animées dans leur carte ; sur l'écran de présentation, la main
   de chaque joueur fait sa routine sur le fond immobile (en duel, celle de l'adversaire d'après sa fiche ; un bot : toujours la
   même, tirée de son nom) ; mes « crac » (craquer les doigts) et « clac » (ciseaux) s'entendent. La bague reste sur l'annulaire
   pour tous les signes (avant, sur l'index pour les Ciseaux et l'index levé). Plus tard peut-être : un commentaire de Roland ou
   Monique sur la routine, le public qui baisse au « chut ».
31. **Les notifications des amis et des cercles** (15 novembre, accord du porteur du projet ; étape SQL 79 et fonction « Notifier ») :
   « 🤝 X veut être ton ami », « ✅ X a accepté ta demande d'ami », « 🏰 X t'invite dans le cercle … » ; une seule par demande
   (pas de rappel, rien de plus si on réinvite). En la touchant : l'onglet Amis, la demande en haut (« Accepter » / « Refuser »,
   « Rejoindre » / « Non »), avec un petit éclat. Faites par des déclencheurs sur les tables amities et invitations_cercle.
30. **15 novembre, petites demandes du porteur du projet** : le surnom « L'Hippocampe » (famille des animaux) ; les poignets
   vache (grandes taches, comme son gant), girafe et dalmatien (à points), et le gant dalmatien, à la boutique (rares, 800 jetons,
   étape SQL 78).
28. **Le gant en or du FIAC Club** (14 novembre, idée et validation du porteur du projet ; choix A : il passe au vainqueur de chaque
   nouveau tournoi du cercle, comme le Dossard 1 ; seulement pour le FIAC Club, `CERCLE_FIAC` dans `profil.js`) : gant en or
   métallique, coutures d'or, dossard « 1 », « Fiac Club » brodé en or (police Lobster, comme le pseudo du Chiromancien) sur un poignet
   bleu nuit (gant « fiac » d'`avatar.js`, broderie « @fiac » de `gants-brodes.js`). Sur la page d'un tournoi de cercle (inscriptions
   et en cours), la carte « 🏆 À gagner » montre le gant en grand (le gant en or pour le FIAC Club, le Dossard 1 jaune ailleurs).
   Le Dossard 1 est ouvert à tous le même jour.
27. **La page du cercle rangée et le classement interne** (14 novembre, demande du porteur du projet : « ça fait bazar » ; en test
   d'abord, clé « pageCercle » de `nouveautes.js`). L'accueil du cercle : l'invitation éventuelle, le fil, le podium (les 3 premiers
   du classement interne ; le toucher ouvre le classement), puis une grille de boutons : 🏆 Tournois (pastille s'il y a une
   invitation), 📋 Classement (« Tu es 3e »), 📊 Stats et records, ➕ Inviter des amis, ⚙️ Gérer (responsable seulement ; « Quitter
   le cercle » y passe, les autres membres le gardent en petit en bas de l'accueil). Chaque bouton ouvre sa rubrique seule, avec
   « ← Retour au cercle » (la touche retour du téléphone aussi). « Derniers matchs » : fusionné avec le fil (décision du porteur du
   projet). **Classement interne** (choix A, tournois compris ; `app/js/classement-cercle.js`) : le niveau du cercle, chacun part de
   1000 points, seuls les duels entre membres comptent (amicaux, officiels, matchs de tournoi ; les 400 plus récents depuis la
   création du cercle, lus avec les records), système Elo (K = 32) : battre un membre bien classé rapporte plus. Sous chaque nom :
   V – D, pourcentage, niveau officiel. Les membres sans duel dans le cercle viennent après, sans rang. **Le classement interne est
   ouvert à tous le 14 novembre** (clé « classementCercle », demande du porteur du projet : l'ancien rangeait Emi 2e avec un seul
   duel, perdu). La page rangée et le podium ouverts à tous le même jour, après l'essai du porteur du projet, puis les records
   (« 📊 Stats et records »). Correctif du même jour : le classement interne ignorait tous les duels (la base donne le vainqueur
   sous la forme 0 ou 1, pas l'identifiant du joueur) ; tout le monde restait « pas encore de duel », et le podium était vide.

## En bref (14 octobre 2026)

**Le cap (audit du 28 octobre, décisions du porteur du projet)** :
- **Objectif** : un projet dont il est fier, pas une source de revenus ; devenir la référence du chifoumi (en France d'abord).
- **Deux publics, deux rôles** : le **duel entre amis avec enjeu** fait venir le grand public (chaque défi amène quelqu'un) ;
  les **amateurs de stratégie et de duels psychologiques** (deviner le coup de l'autre) sont le cœur qui reste. L'appli doit
  rester simple au premier contact et révéler sa profondeur ensuite. À vérifier avec les testeurs : le compte obligatoire
  pour défier un ami est-il un frein ?
- **La ligne d'arrivée de la version 1** : la sortie sur le Play Store ; un son homogène et les nouveaux commentaires ; un accueil
  simple pour les nouveaux ; les 3 vidéos publiées. Jusque-là, pas de nouvelle fonction : seulement des corrections. Tout le
  reste (idées listées plus bas) attend la version 2.
- **Critère de réussite, 3 mois après la sortie** : une vingtaine de joueurs qui jouent chaque semaine, quelques cercles actifs.
- **Version 2, en premier** : la rivalité entre deux joueurs (face-à-face, revanche, historique des mains, poignées de main) et
  la mémoire des matchs précédents dans les commentaires : *fait (à valider)*, 28 octobre, avec les derniers crédits ElevenLabs :
  avant le match, Roland ou Monique rappellent le dernier match contre le même adversaire (son ouverture, une défaite sèche,
  une balle de match sauvée, un match serré, la belle, une série), 6 fois sur 10 ; au premier coup, Monique relève s'il rejoue
  la même ouverture (`memoireDuDernier` dans `app/js/historique-mains.js`, `commentaireMemoire` dans `app/js/annonces.js`).
  L'historique des mains est maintenant gardé aussi pour les duels en ligne (sur le téléphone), avec les balles de match sauvées.
  Deuxième lot (28 octobre) : bilan des face-à-face, revanche, jamais battu, dernier vainqueur, dialogues ; 14 répliques attendent
  des crédits (`outils/a-refaire.txt`, lignes en #).
- **Décision du 28 octobre : HandSlam est le circuit, pas la discipline.** La discipline, c'est le Pierre-Feuille-Ciseaux ;
  HandSlam est l'endroit où on la joue sérieusement (comme Roland-Garros pour le tennis, ou la NBA pour le basket). On écrit
  « jouer au Pierre-Feuille-Ciseaux sur HandSlam », « un joueur de HandSlam », « le circuit HandSlam » ; jamais « jouer au
  HandSlam ». Avec l'article quand on parle du circuit (« le HandSlam », « L'Écho du HandSlam », « Les Cahiers du HandSlam ») ;
  sans article pour le site ou l'appli (« jouer sur HandSlam »). Les répliques enregistrées (« le monde du HandSlam », « champion du monde du HandSlam ») se lisent comme un circuit.
- **Le nombre de matchs par jour** (28 octobre, étape 50) : « trois_matchs » ne compte qu'une fois par téléphone (le jour de son
  tout premier 3e match : il mesure si les nouveaux accrochent) ; la nouvelle colonne « matchs » compte tous les matchs terminés,
  anciens joueurs compris (en ligne, chacun des deux joueurs compte le sien). Lecture (une ligne) :
  `select to_char(jour,'DD/MM') j, sum(visiteurs) v, sum(nouveaux) n, sum(revenus) r, sum(trois_matchs) t, sum(matchs) m from visites group by jour order by jour desc limit 30;`
- **Le parcours des nouveaux joueurs** (3 novembre, étape SQL 58, priorité n° 1 de l'audit) — *fait (à valider)* : un tableau
  « parcours » rangé par jour d'arrivée (première ouverture sur ce téléphone) : nouveaux, premier match fini (sans abandon),
  revenus le lendemain, revenus une semaine plus tard (du 7e au 13e jour, une seule fois). Anonyme : le téléphone garde son jour
  d'arrivée (`compterVisite`, `compterPremierMatch`, `retoursParcours` dans `app/js/visites.js`) ; seuls les téléphones arrivés
  avec cette version sont suivis. Mentions légales mises à jour. Lecture (une ligne) :
  `select to_char(arrivee,'DD/MM') arrivee, sum(nouveaux) n, sum(premier_match) fini_1er_match, sum(retour_1j) revenu_j1, sum(retour_7j) revenu_j7 from parcours group by arrivee order by arrivee desc limit 30;`
  Le chiffre « revenu à 7 jours » d'un jour d'arrivée n'est complet que 13 jours plus tard.
  **12 novembre : les robots ne comptent plus** (accord du porteur du projet) : du 4 au 11 novembre, 14 « nouveaux » du site et
  aucun n'avait lancé son premier match (Android : 4 nouveaux, 1 match) ; sans doute des robots (moteurs de recherche, aperçus
  de liens, outils de mesure) qui ouvrent la page. Le compteur ignore maintenant les robots connus (`estRobot` dans
  `app/js/visites.js` : leur « carte d'identité » de navigateur, ou un navigateur piloté par un programme). Les chiffres d'avant
  le 12 novembre en contiennent encore.
  Étape 59 (6 novembre) : le parcours compte aussi les nouveaux qui lancent leur premier match et ceux qui y jouent un coup
  (1 nouveau sur 5 seulement finissait son premier match). Lecture :
  `select to_char(arrivee,'DD/MM') arrivee, sum(nouveaux) n, sum(premier_lance) lance, sum(premier_coup) un_coup, sum(premier_match) fini, sum(retour_1j) j1, sum(retour_7j) j7 from parcours group by arrivee order by arrivee desc limit 30;`
  **10 novembre : refusée par Google** (« More testing required » : testeurs pas assez actifs, pas assez de mises à jour qui suivent leurs avis) ; **14 jours de test fermé de plus** (13 testeurs), nouvelle demande vers le 24 novembre. Le plan (accord du porteur du projet) : ouvrir les nouveautés à tous une par une (`app/js/nouveautes.js` : la série de jours d'abord, puis le fantôme, le replay, l'écran titre avec l'hymne, les objets du club), une nouvelle version du paquet Android dans le test fermé à chaque étape (PWABuilder, avec une note de version), un bouton « 💬 Ton avis sur HandSlam » dans Options (étape 63) et un questionnaire aux testeurs ; garder la trace des avis reçus et de ce qui a changé, pour la nouvelle demande. Avant : **Demande d'accès en production envoyée le 8 novembre à 21 h 04** (14 jours de test fermé avec 12 testeurs atteints le même soir ; réponses dans `docs/play-store/demande-production.md`) : examen de Google en « sept jours ou moins ». Ensuite : créer la version de production (promouvoir la version du test fermé), choisir les pays, envoyer pour examen. Fiche du Store revue le 6 novembre (accord du
  porteur du projet) : description courte avec « chifoumi », plus de tournois dans la description, 6 captures refaites dont la Carrière
  solo à la place des tournois (`docs/play-store/fiche.md`) ; déposée dans la Play Console et envoyée pour examen le 6 novembre.
- **Messages entre les sets** (1er novembre, étape SQL 53) : en duel, pendant la pause entre deux sets, un bouton « 💬 Envoyer un message »
  dans la fenêtre de fin de set ; ouvrir la fenêtre laisse 30 secondes au moins avant le set suivant ; les messages sortent des
  avatars au début du set. Des **annonces** au début de chaque set (avant le match et entre les sets, avec n'importe quel joueur) :
  « J'ouvre avec Pierre. », « Je sais : tu ouvres avec Ciseaux. », « Ne joue pas Feuille. », « Joue Pierre ! ». Le message écrit
  (entre amis) est en haut de la fenêtre, et le bouton est juste sous les deux joueurs sur l'écran de présentation.
- **La banque de commentaires** (*branchée le 1er novembre*, à enregistrer avec les crédits du 2 novembre) : beau coup selon le signe
  gagnant, 3 Pierres d'affilée, séries de 3 à 8 points et plus (une réserve par longueur), première égalité, point après des égalités,
  premier point perdu, dialogue sur une balle de match, une seule phrase avant le match (tous, grands matchs, revanche, entre amis),
  et des répliques en plus pour les moments existants. Nouvelles règles : jamais une réplique non enregistrée, jamais une réplique
  trop longue pendant l'échange (une autre plutôt qu'un silence), une phrase unique déjà entendue n'est pas redite.
- **Le smash** (décision du 30 octobre, *fait, à valider* ; étape SQL 52) : appui long sur un signe ; gros son de raquette, secousse
  de l'arène, vibration (Android) ; en duel, les deux téléphones. Pour le spectacle seulement (le point ne change pas), un par set
  et par joueur ; les bots d'entraînement smashent aussi, de temps en temps. Smash réussi (1er novembre, étape 54) : l'adversaire est **sonné** au coup suivant, 4 secondes sans pouvoir jouer (boutons
  grisés et tremblants, vibration par secousses ; depuis le 3 novembre, la vibration du smash seulement quand il marque le point, plus longue, et un son plus fort : raquette doublée et clameur du public, écran flou qui redevient net peu à peu pendant les 4 secondes ; le message « Sonné » reste net) ; pas de KO si ce smash donne le set (début du set suivant normal) ; pourcentage de smashs réussis dans la fiche et dans le face-à-face. Selon l'issue (31 octobre) : smash gagnant, le grand effet ; perdu, « 💨 Smash raté ! » et une petite vibration ;
  égalité, « 🧱 Smash bloqué ! » (le point ne change jamais). Pas de mention sous la barre (retirée le 30 octobre, à la demande du porteur du projet) : le geste se découvre ou
  s'explique de vive voix. Plus tard : des répliques de Roland sur le smash.
- **La revue « Les Cahiers du HandSlam »** (28 octobre, nom choisi par le porteur du projet, idée d'un testeur dont écrire est le métier) : sur le
  site (`app/revue.html`, modèle d'article `app/revue-modele.html`, un fichier `revue-<titre>.html` par article). Rubriques :
  philosophie de la discipline, analyse technique, chroniques du court central ; un article toutes les deux semaines ; ton sérieux
  décalé. Le forum attendra qu'il y ait du monde (après la sortie sur le Play Store). Premier article publié le 29 octobre (« L'ouverture, la feinte et la
  contre-feinte », signé « La rédaction », `app/revue-ouverture-feinte-contre-feinte.html`) ; bouton « 📜 Les Cahiers du HandSlam »
  sur l'écran d'accueil (dès le 1er match) ; chaque article finit par « Jouer sur HandSlam ». En réserve (`docs/revue-brouillons.md`) :
  « Pourquoi perd-on si souvent contre un débutant ? » et « Miroir, ou l'anti-Narcisse ».
- **La réserve de temps** (décision du 28 octobre, *fait, à valider* ; étape SQL 49) : plus aucun coup joué au hasard (un coup au
  hasard est imprévisible, donc il pouvait avantager). 8 secondes par coup, puis une réserve de 20 secondes pour tout le match
  (pas remise à zéro à chaque set) ; réserve épuisée : avertissement de l'arbitre la première fois (et 8 secondes de plus),
  puis un point de pénalité à chaque fois (le point va à l'adversaire, sans signes montrés). Même règle contre les bots.

**À faire ensuite, dans l'ordre** (pas de précipitation, faire les choses bien) :
1. **Finir de valider** ce qui reste « à valider » (sur la version de test) : les tournois programmés et le freeroll de 20 h (à tester un soir), puis la version de lancement.
2. **Tests avec les proches** : 10 à 20 personnes dans un cercle « Testeurs HandSlam », invitées par petites vagues, avec une soirée freeroll (message d'invitation déjà préparé dans une conversation précédente). **Test fermé Google lancé le dimanche 25 octobre au soir : 14 testeurs inscrits** (il en faut 12 inscrits sans interruption pendant 14 jours chacun ; un nouveau venu repart de zéro pour lui). Demande d'accès à la production possible au plus tôt vers le **8 novembre** (bouton « Demander l'accès à la production » du tableau de bord de la Play Console ; questionnaire sur le test à préparer ensemble).
   - **Prochain lot demandé** (25 octobre, porteur du projet ; rien de fait) :
     1. **Fin de match** : laisser le commentaire de fin de match se terminer avant la poignée de main (*fait, 2 novembre* : la poignée
        attend la fin de la suite de répliques, 8 secondes au plus, `finiDeParler` dans `lecteur.js`) ; pendant la poignée de main,
        des commentaires selon les styles (*fait, 2 novembre*, 9 répliques choisies par le porteur du projet : moments
        `poignee_franche`, `poignee_contraste`, `poignee_froide`, `poignee_legere` ; une poignée normale n'est pas commentée ;
        dites seulement une fois enregistrées, robot Voix « liste »).
     2. **Mémoire des poignées de main** entre deux joueurs : en début de match, Roland et Monique disent s'ils s'entendent bien ou
        pas (« Ils ne s'apprécient guère… », « Les meilleurs amis du monde… » : voir `docs/repliques-banque-brouillon.md`).
     3. **Message à un ami** : l'écran n'est pas clair et prend trop de place (capture d'écran demandée au porteur du projet).
     4. ~~L'enjeu~~ — *fait (à valider)*, 25 octobre : la fenêtre « Défier » raccourcie (3 formats rapides : Éclair 1 set de 7, Express
        1 set de 11, Classique 2 sets de 11 ; « Personnaliser » et la mise repliés) ; un gros bouton « 🎯 Ajouter un enjeu » ouvre une page d'idées en grandes
        cartes (`IDEES` de `app/js/enjeux.js`) ou son propre texte ; l'enjeu choisi s'affiche dans la fenêtre (Changer, ✕),
        en bandeau pendant le match, et La Une dit qui s'y colle.
   - **Idées à développer** (26 octobre, porteur du projet ; avis de Claude donné, rien de décidé) :
     1. **Des tutos courts dans l'appli** — *fait (à valider)*, 2 novembre (`app/js/tutos.js`, choix du porteur du projet : Défier un ami,
        Cercle et championnat, Carrière solo ; **le smash reste un secret**, pas de tuto) : la première fois qu'un écran s'ouvre, 2 à 4
        bulles l'une après l'autre (le bouton dans un cadre, le reste assombri ; « Suivant », « Passer »), une seule fois chacun :
        Défier un ami (recherche, lien), la fenêtre Défier (format, officiel, enjeu, envoyer), Amis et cercles, la page d'un cercle
        (inviter, classement, tournoi), Organiser un championnat, la Carrière. Jamais pendant un match ni
        par-dessus une autre fenêtre. Options › 🎓 Les tutos : un bouton par tuto (Défier un ami, Amis et cercles, Carrière solo) qui ouvre son écran et le remontre tout de suite, et « Tout revoir ». Chacun peut devenir une vidéo courte.
     2. **Des cercles plus vivants** (classement de la semaine, joueur de la semaine, invitation en 2 gestes), pour les lycéens
        et les adultes : avant 15 ans, accord des parents pour les données et règles Google « Familles » à vérifier avant de viser
        les collégiens.
     3. **1 ou 2 mini-jeux en « échauffement »** dans l'entraînement (ceux qui apprennent à lire l'adversaire), quand ils seront prêts
        (session Chifoumania).
     4. Après le lancement : les **interclubs** (cercle contre cercle) et le **match par équipe façon escrime** (relais à
        l'américaine : équipes de 3, chaque joueur affronte chacun des 3 adversaires, 9 relais, le score continue d'un relais à
        l'autre et chaque relais s'arrête au multiple de 5 suivant, 5, 10… jusqu'à 45 ; à 2 contre 2 : 4 relais jusqu'à 20).
     5. Après le lancement : en tournoi, pendant qu'on attend son prochain adversaire, **regarder son match en direct** (avis de
        Claude : avant un mini-jeu, qui viendrait ensuite et s'arrêterait dès que le match est prêt).
     6. **Le tournoi de la semaine accessible par ticket** : le ticket se gagne par la régularité (match du jour, défis du jour,
        un match en ligne ; avis de Claude : 5 jours sur 7 plutôt que 7).
        Avis de Claude sur une dotation en argent chaque semaine : plutôt des récompenses dans l'appli (titre « Champion de la semaine »,
        gant, jetons) ; un ticket ne doit jamais pouvoir s'acheter.
     7. **Une version internationale**, après le lancement et seulement si la Play Console montre de l'intérêt à l'étranger
        (27 octobre) : d'abord l'interface en anglais (un système de langues à mettre en place : tous les textes sont écrits en
        français dans le code), l'arbitre et une soixantaine de commentaires simples ; ensuite de vrais commentateurs anglais,
        avec leur propre humour. Au lancement : publication limitée aux pays francophones.
     8. **Plus de commentaires pendant les sets** (28 octobre ; avant : 2 ou 3 par set). Premier pas *fait* le 28 octobre
        (décision : « un peu plus », 3 à 4 par set) : la jauge de parole se remplit plus vite, les séries, l'obstination, la lecture
        subie et les figures sont relevées plus souvent (simulation : +17 %). **Ensuite, 5 à 6 par set, quand la nouvelle
        banque sera enregistrée** (sinon, trop de répétitions).
     9. **Le public qui gronde** (28 octobre) : de temps en temps, des huées ou un gros brouhaha pendant lequel on ne peut pas
        jouer (le compteur du coup s'arrête, « Silence, s'il vous plaît », puis on reprend). Facile contre les bots ; en duel en
        ligne, le compteur est tenu par le serveur : une étape SQL. Le son des huées est à faire avec la bible sonore.
     10. **La vitesse selon la surface** (28 octobre, idée d'un testeur ; va avec « Varier les terrains ») : gazon 5 s, dur 8 s
        (comme aujourd'hui), terre battue 10 à 12 s, une surface ultra-rapide 3 s. Facile contre les bots ; en ligne, le temps du
        coup est fixé par le serveur (étape 46) : une étape SQL, et 3 s y serait risqué (délai du réseau).
   - **Le son** (27 octobre, retours des testeurs : « artisanal », pas homogène) : priorité dès qu'il y a des crédits ElevenLabs.
     11. **Un hymne HandSlam** (28 octobre) : une courte musique originale (20 à 30 s) jouée à l'entrée des joueurs pour les
        grands matchs (finales, Grand Chelem, finales de carrière et de coupe), dans l'esprit de la Ligue des champions mais sans
        lui ressembler (son hymne est protégé). À faire avec la bible sonore ; vérifier que la musique générée peut servir dans
        une appli publiée.
     12. **Le public qui scande le pseudo** (« Allez Benji ! », « Let's go Benji ! ») : à fabriquer pour chaque pseudo, donc
        plutôt réservé à une future offre (comme le pseudo prononcé par Roland et Monique) ; seulement des pseudos vérifiés
        (jamais de pseudo grossier scandé), avec une prononciation à contrôler.
     Plan : `docs/bible-sonore.md` (un seul univers, une phrase commune pour tous les sons, essai de 4 sons puis le reste, puis les
     nouveaux commentaires). Fait sans crédits : la salle baisse sous la voix des commentateurs.
   - **En attente jusqu'après les tests** (décision du 24 octobre) : le **grand tournoi de lancement** et les démarches qui vont avec (détails gardés par le porteur du projet, hors du dépôt public : les lui redemander). Aussi en attente : les sons de stade et les répliques de carrière (crédits ElevenLabs à 84 %).
3. **Google Play Store** (plan ci-dessous) : le test fermé de 14 jours sert aussi de test avec les proches.
4. **Après le lancement** (décision du porteur du projet, 22 octobre) : **le grand rangement de `app/js/app.js`** (environ 2 100 lignes, cinq fois plus que les autres fichiers ; point 7 de l'audit). Sortir, un morceau à la fois et sans rien changer pour les joueurs, l'écran de la Carrière solo, l'éditeur d'avatar et Ma fiche, l'écran de fin de match, le match du jour et l'entraînement, vers leurs propres fichiers `ecran-….js` (comme les tournois, les duels, la boutique) ; tests après chaque étape, vérification sur la version de test.
5. Puis : réactiver Le Midi, L'Apéro et Le Nocturne quand il y aura du monde ; finir le passage de « PCF » à « HandSlam » dans le code ; classement du match du jour ; enregistrer les voix des surnoms (liste version 3) et les dialogues du Grand Chelem (au renouvellement des crédits ElevenLabs). **Abandonné le 3 novembre** (décision du porteur du projet) : les surnoms ne sont plus dits par Roland (code, fonction et présentation retirés, étape 56) ; ils restent écrits. Historique : **Surnoms d'un trait** (2 novembre, décision du porteur du projet après l'essai : en deux morceaux, on entendait la coupure) : seuls les surnoms vraiment portés sont enregistrés, une fois chacun, par la fonction « Surnoms » (étape 55, `supabase/functions/surnom/index.ts`, `app/js/surnom-voix.js`) : au premier match d'un joueur connecté, son surnom est demandé (3 par joueur et par jour, 60 par jour en tout), puis servi à tous ceux qui le portent (stockage public « surnoms ») ; Roland le dit dès le match suivant. Les morceaux de surnoms sont abandonnés. **En suspens (2 novembre, au calme sur ordinateur)** : la fonction (créée sous le nom « Surnoms ») n'a reçu aucun appel et le dossier « surnoms » reste vide malgré plusieurs matchs connectés contre Tic-Tac ; à vérifier : les journaux de la fonction (Logs, le compteur peut avoir du retard), le nom exact dans l'adresse de la fonction (minuscules ?), « Verify JWT » désactivé, la version de l'appli à jour sur le téléphone ; puis enregistrer les 21 répliques de présentation (`outils/a-refaire.txt`). **Décision du 1er novembre** : pas de speaker, c'est **Roland qui dit les surnoms** (rôle « speaker » enregistré avec sa voix, `outils/voix.json`) : avant ses commentaires, il présente les deux joueurs (« Côté jaune, on retrouve… La Quiche… du PMU… Et en face… Tic-Tac ! »), seulement quand tous les morceaux sont enregistrés. Il dira aussi « Place aux quarts… », « la finaaale » et « votre champion ». Essai de 10 morceaux le 2 novembre (robot Voix, choix « essai »), puis le reste (environ 2 500 crédits) si le porteur du projet valide l'écoute. **Encouragements du public** (2 novembre, idée du porteur du projet) : d'abord des cris sans nom (« Come on », « Vamos », « Allez, on y croit », « Lâche rien »), rares et aux bons moments ; essai de 8 candidats (robot Voix, choix « sons-candidats », page `essais-sons.html`). Plus tard, « Allez + surnom » (gratuit, voix d'un supporter) si l'essai des surnoms est bon ; le pseudo prononcé, éventuellement en premium.

**Fait, à valider** (détails plus bas) :
- **la répartition des répliques** (22 octobre, remarque du porteur du projet : certaines jamais entendues, d'autres trop souvent ; contrôle par simulation de 400 matchs contre des bots) : pendant l'échange, la limite de longueur passe de 32 à **55 caractères** (8 secondes par coup depuis le 20 octobre : environ 90 répliques enregistrées n'étaient jamais dites) ; une réplique écartée faute de temps n'est plus comptée comme « déjà entendue » ; les petites listes d'avant et d'après match passent moins souvent (2 dialogues après une défaite à l'entraînement, entendus à chaque fois) ; « Pleine lucarne ! » (bonne lecture) et « Le changement, c'est maintenant ! » moins souvent ; le seul dialogue de fin de match pas s'il vient d'être entendu. Résultat de la simulation : 380 répliques différentes entendues au lieu de 328 (sur 645). Restent jamais entendues hors ligne : les 108 répliques du Grand Chelem (caché pour le lancement). Brouillon des **répliques de carrière** et des compléments à enregistrer : [`repliques-carriere-brouillon.md`](repliques-carriere-brouillon.md) ;
- **les messages d'avant et d'après-match** (22 octobre, demande du porteur du projet) : un seul bouton « 💬 Envoyer un message à … » ouvre une **fenêtre** qui monte du bas de l'écran, rangée en rubriques (😊 Fair-play ; entre amis : 😈 Chambrage et ✍️ **Écrire mon message**). Le message écrit : **seulement entre amis**, 60 caractères au plus, mêmes garde-fous que l'enjeu (gros mots, argent, liens), vérifiés aussi par le serveur (**étape 48**, à coller avant de valider) ; on peut toujours masquer les messages et signaler un joueur. **Le temps d'écrire** (même jour) : ouvrir la fenêtre prévient l'adversaire (« ✍️ Julie t'écrit un message… ») et, avant le match, repousse le départ automatique de 40 s (3 fois au plus, tant qu'on n'a pas envoyé son message ; étape 48 aussi) ; après le match, l'écran de fin guette le message 3 minutes, et en tournoi le match suivant attend que la fenêtre soit fermée ; au début du match, les messages d'avant-match **sortent des avatars** en bulle, au-dessus du tableau des scores (6 s) ;
- **la main nue et les petits accessoires** (22 octobre, idée du porteur du projet) : un nouveau joueur commence **main nue**, dessinée comme une vraie main (style « cartoon fin » choisi parmi 3 aperçus : doigts fins, ongles, plis, vrai poignet, sans bandeau ; Ciseaux toujours vus de dos, l'annulaire et l'auriculaire repliés cachés) ; 7 couleurs de peau (neutre comme les emojis, claire, rosée, dorée, mate, brune, ébène), **toujours gratuites** ; les gants se débloquent après le premier match, et **le gant blanc est offert** à la fin du premier match (message 🧤) ; accessoires gratuits dans Ma fiche › Mon avatar : vernis (sur la main nue : rouge, rose, noir, bleu, or), bracelet (cuir, perles, argent, or), bague (argent, or, rubis). Visibles partout, y compris sur les mains pendant le match. Plus tard : accessoires gagnés (trophées, défis, saisons), bague de champion, pseudo brodé sur le gant (premium), tatouages choisis par nous ;
- **le logo complet dans l'appli** (22 octobre, choix A + B + C du porteur du projet) : en grand sur l'écran de bienvenue (première visite) ; écran de démarrage de 3 secondes à chaque ouverture (logo en grand ; 2 s le 22 octobre, 3 s le 23) (logo sur fond vert, s'efface tout seul sans bloquer l'appli) ; rubrique « ℹ️ À propos » dans les Options (logo, phrase, commentateurs, jetons fictifs, contact, version) ;
- **toutes les mises entre amis** (21 octobre) : dans « Défier un ami », les mises de 200, 500 et 1 000 sont de nouveau proposées (cachées par erreur avec la version de lancement : un défi entre proches n'a besoin de personne d'autre) ; les Sit & Go restent à 100 au plus. Limite : son solde (vérifié par le serveur pour les deux joueurs) ; **Monique Latouffe devient Monique Latour** (21 octobre ; 2 répliques de Roland réenregistrées) ;
- **5 nouveaux gestes de victoire** (21 octobre, choix du porteur du projet) : à la boutique, le poing sur le cœur (rare, 800), le salut militaire 🫡 (épique, 2 000 ; à la place du shaka, refusé par le porteur du projet), le micro qui tombe 🎤 (légendaire, 5 000) ; gagnés avec un trophée : le check à l'adversaire (« Gentleman ») et le doigt « non, non, non » (« Phénix »). Étape 47 pour les prix du serveur ;
- **la carte des autres joueurs** (20 octobre, demande du porteur du projet) : bouton « 🃏 Voir sa carte » sur la page d'un ami (onglet Amis) et sur la fiche d'un adversaire humain (Ma fiche › Derniers matchs), d'après sa fiche en ligne, à enregistrer ou partager ; option « Ne pas montrer ma carte de joueur aux autres joueurs » dans Options › Confidentialité (gardée dans la fiche en ligne) ;
- **8 secondes par coup** (20 octobre, remarque de deux testeurs : « pas le temps de réfléchir ») au lieu de 5, partout (étape 46 pour le serveur, à coller avant de valider l'appli) ; **« Lire l'adversaire » caché pendant le match** (visible à la fin, et le dossier avant le match) ;
- **version de lancement** (décision du porteur du projet, 19 octobre : épurer plutôt qu'ajouter, tout miser sur le spectacle, les défis entre proches et le match du jour). Tout ce qui a besoin de monde est **caché, pas supprimé** (`app/js/lancement.js` : passer `actif` à `false` réaffiche tout) : Grand Chelem, Sit & Go de 16 à 64, mises de 200 à 1 000, divisions (et la division dans « Ma fiche »), classement du mois. Les championnats et tournois de cercle restent (choix du porteur du projet). Page Tournois : le freeroll de 20 h en premier, puis « Heads-up et Sit & Go » (2 et 8 joueurs, sans mise, 50 ou 100), puis Mes tournois. Le match du jour s'ouvre dès le 1er match (jetons, défis et boutique au 3e, tournois au 5e). Ajouts : bouton **« 🔁 Revanche »** qui garde le même enjeu ; compteur de **fidélité** (étape 44 : visiteurs revenus de la veille, téléphones qui ont joué 3 matchs ; lecture : `select jour, sum(visiteurs) visiteurs, sum(nouveaux) nouveaux, sum(revenus) revenus, sum(trois_matchs) trois_matchs from visites group by jour order by jour desc limit 30;`) ;
- tournois programmés et freeroll du soir (étapes 15, 18, 19, 21) ;

**Validé** (par lots, sur la version de test ; lots 1 à 4 le 14 octobre) :
- lot 1 : première visite guidée, menu qui s'ouvre au fil des matchs, navigation allégée (carte « Tournois » unique, « Ma fiche » en 3 sous-onglets, solde en haut à droite) ;
- lot 2 : match du jour et partage, « Lire l'adversaire », dossier de l'adversaire, son à la carte ;
- lot 3 : partie rapide (amicale, bot au bout de 30 s), jetons, bonus du jour, +10 contre un bot, défis du jour, boutique ;
- lot 4 : Sit & Go (rangée de mises, toutes les tailles, heads-up, bots au bout de 2 minutes, 3 minutes de patience), tirage au sort des tableaux et écran d'attente, plus de sets à rallonge, corrections des étapes 41 et 42, divisions ;
- lot 5 : surnoms version 3, trophées et avatars, face-à-face avec un ami et avec un adversaire, ma place et mes gains à la fin d'un tournoi ;
- lot 6 : défis entre amis, enjeux, salle d'attente, « qui est en ligne », messages rapides, championnat du cercle (tests à deux) ; fond sonore plus présent et réactions variées du public après un point (sons fabriqués), rires du public à la 4e égalité d'affilée (puis à la 7e).

**Fait et validé** : mode solo, comptes, duel en ligne, niveau officiel, amis, cercles, tournois en ligne, Sit & Go, navigation en trois onglets, voix ElevenLabs (demande n° 59).

## Étapes

### 1. Mode solo — *fait et validé*
Bots, fiche joueur, tournoi, statistiques gardées sur le téléphone.

### 2. Comptes joueurs — *fait et validé*
Inscription, pseudo, avatar, fiche joueur sauvegardée en ligne. Service : Supabase (projet en Europe, Paris). Compte facultatif ; la fiche du téléphone est transférée à la création du compte. Connexion par e-mail avec un code à 6 chiffres (voir « Décisions »).

### 3. Duel en ligne — *fait et validé*
Un serveur vérifie les coups (anti-triche) ; pause de 60 s après une déconnexion, puis forfait ; arbitre et commentateurs avec répliques adaptées.
- **Défier un ami** avec une barre de recherche (avatar, niveau, bouton « Défier ») ; l'ami reçoit l'invitation dans l'appli.
- **Défi par lien**, pour inviter quelqu'un qui n'a pas encore l'appli.
- Option « Ne pas apparaître dans la recherche ».

### 4. Niveau officiel, amis et cercles — *fait et validé*
- **Deux niveaux séparés** : le **niveau officiel** (calculé par le serveur, uniquement avec les duels entre humains, départ à 1200) et le niveau d'entraînement contre les bots.
- **Calibrage** (étape 8) : pendant les 10 premiers duels officiels, le niveau bouge deux fois plus vite et s'affiche « 1200 ? ».
- Duel **officiel par défaut**, avec une case pour un match amical. Anti-arrangement : au plus 5 duels officiels par jour entre les deux mêmes joueurs ; un duel sans aucun coup joué ne compte pas.
- **Amis** : demande puis acceptation.
- **Cercle** : un nom, un blason (emblème + couleur), des invitations par lien ou parmi ses amis, un responsable (👑) qui peut renommer, retirer un membre, changer le lien ou supprimer le cercle. Le **classement du cercle** range les membres par niveau officiel, avec leurs victoires et défaites entre membres. 20 cercles au plus par joueur, 100 membres au plus par cercle.
- **Formats** (étape 4b), en solo et en duel : match en **1 set**, sets de **3** ou **1 point** en plus de 7 et 11. Sans écart de 2 points pour 3 et 1 (3–2 gagne ; à 1 point, le premier point gagne le set). En duel, ces formats courts sont toujours amicaux.
- **Face-à-face avec un ami** — *fait et validé* : dans Cercles › Mes amis, toucher un ami ouvre le bilan de tous nos duels (victoires, sets, points, signes préférés, série en cours, son réflexe après un point gagné, 5 derniers duels) et un bouton Défier. Sans nouvelle étape SQL.
- **Divisions** — *à valider*, étape 31 : Bronze, Argent (1 100), Or (1 250), Platine (1 400), Diamant (1 550), marge de 20 points pour redescendre ; classement dans chaque division (onglet Cercles), 10 duels officiels minimum, masqué après 30 jours sans duel officiel.

### 5. Tournois en ligne et tournois de cercle — *fait et validé*
- **Élimination directe**, de 3 à 32 joueurs, en sets de 11 ou 7.
- **Tournois de cercle** (tout membre peut en organiser un, réservé aux membres) et **tournois privés** par lien.
- **Chaque tour a une date limite** (15 min, 1 h, 24 h ou 3 jours) ; les joueurs jouent leur match quand ils veulent ; le tour suivant commence dès que tous les matchs sont joués.
- **Match non joué à temps** : il revient à la personne qui a essayé de le jouer ; si personne, à la meilleure tête de série.
- L'organisateur choisit le format ; au format officiel, les matchs comptent pour le niveau officiel.

- **Programmer un match** (20 novembre, idée et choix du porteur du projet ; étape SQL 84, `creneaux.js`, version d'essai d'abord) : dans un tournoi ou un championnat à date limite, « 📅 Programmer le match » : un joueur propose des plages (jusqu'à 5, avant la date limite ; plages rapides « Ce soir 20 h – 22 h »…), l'autre choisit une heure précise dans une plage (le rendez-vous est fixé), propose d'autres plages ou décline ; notifications à chaque étape, rappels 10 minutes avant et à l'heure ; 15 minutes après l'heure, celui qui était là (« Jouer mon match » touché depuis 15 minutes avant) peut réclamer la victoire par forfait.
- **Programmer un défi** (20 novembre, choix du porteur du projet ; étape SQL 85, `creneaux-ui.js`, version d'essai d'abord) : sur un défi pas encore commencé (entre amis ou par pseudo ; envoyé, reçu ou accepté), « 📅 » propose les mêmes plages ; choisir une heure accepte le défi, gardé jusqu'à une heure après l'heure prévue ; rappels comme pour les tournois ; pas de forfait (ensuite, annulé sans vainqueur).

### 6. Tournois en direct, façon poker
Tout le monde est présent, les matchs s'enchaînent automatiquement, on reste connecté tant qu'on est en lice. **Jamais d'argent en jeu** (réglementation des jeux d'argent).

**Sit & Go** — *fait et validé* (étape 6), complété ensuite :
- salles **publiques**, départ dès que la salle est pleine ; un seul Sit & Go à la fois par joueur ;
- chaque match démarre dès que les deux joueurs sont libres ; **60 secondes pour arriver**, sinon forfait (si aucun des deux ne vient : la meilleure tête de série passe) ;
- format officiel, compte pour le niveau officiel ;
- **3 minutes de patience en salle** — *à valider*, étape 30 : un inscrit sans signe de vie est retiré au bout de 3 minutes (au lieu de 45 s), pour qu'un téléphone mis en veille ne fasse plus échouer la salle avant l'arrivée des bots ;
- **une rangée de mises, toutes les tailles** — *à valider*, étape 28 : en haut, la mise (sans mise, 50 à 1 000) ; en dessous, les salles de 2 (heads-up) à 64 joueurs, toutes possibles avec mise ; partage façon poker selon la taille ;
- **heads-up** — *à valider*, étape 27 : salles à deux, sans mise ou de 50 à 1 000 jetons ; le gagnant prend 1,8 fois la mise ; un bot complète la salle au bout de 2 minutes.

**Tirage au sort des tableaux** — *à valider*, étape 23, pour tous les tournois en ligne :
- têtes de série façon tennis, la moitié du tableau, 32 au plus (4 sur 8, 8 sur 16, 16 sur 32, 32 à partir de 64) ;
- têtes de série placées par groupes tirés au sort (1 ; 2 ; 3-4 ; 5-8 ; 9-16 ; 17-32) pour ne pas se croiser trop tôt ; places vides et bots face aux meilleurs ; tous les autres au hasard ; à niveau égal, le hasard départage ;
- écran d'attente en direct : le match d'où sortira le prochain adversaire, son score en direct et une estimation de l'attente ;
- pas de format plus court dans les premiers tours.

**Tournois programmés** — *à valider*, étape 18 (+ mise à jour de « Notifier ») :
- menu Jouer › Tournois › Tournois programmés (avec le freeroll de 20 h et le classement du mois) ;
- programme complet (heure de Paris) : **Le Midi** 12 h 30 (100 jetons), **L'Apéro** 18 h (100), **Le Nocturne** 21 h 30 du lundi au samedi (200), **Le Grand Chelem** le dimanche à 21 h (1 000, cagnotte garantie 5 000, finale en 3 sets gagnants) ;
- **programme allégé en ce moment** (étape 21) : freeroll chaque soir à 20 h + Grand Chelem le dimanche ; Le Midi, L'Apéro et Le Nocturne sont en pause (`_programmes_actifs()` dans l'étape 21) ;
- sets de 11, 2 sets gagnants (officiel) ; entrées illimitées ; désinscription remboursée avant le départ ; un absent n'est pas remboursé (son entrée reste dans la cagnotte) ; cagnotte : entrées moins 10 % ;
- rappel par notification 10 minutes avant (pg_cron toutes les 5 min) ;
- le vainqueur du Grand Chelem gagne le trophée « Champion du dimanche » et s'affiche en « Tenant du titre ».

**Dotations façon poker** (étape 19 pour les tournois programmés et le freeroll, étape 20 pour les Sit & Go à mise) :
- places payées = la plus grande puissance de 2 qui ne dépasse pas 15 % des joueurs (2 jusqu'à 26 joueurs, 4 de 27 à 53, 8 de 54 à 106… au plus 64), par tour éliminé (1er, 2e, 3e-4e, 5e-8e…) ;
- le 1er touche de 65 % (petit tournoi) à 23 % (très gros) ; le plus petit gain vaut au moins 1,5 fois l'entrée ; à 8 joueurs : 65 / 35 ;
- grille dans `app/js/programmes-logique.js` et `supabase/etape-19-dotations.sql` (un test vérifie qu'elles sont identiques).

**Bots dans les tournois** — *à valider*, étapes 21, 24 et 29 :
- freeroll et tournois programmés : départ dès 2 joueurs présents, tableau d'au moins 8 complété par des bots (dernières têtes de série) ;
- Sit & Go : 2 minutes après le premier arrivé, des bots complètent la salle ; un seul humain suffit ;
- minuteur pg_cron chaque minute (`veille-tournois`) : les tournois partent à l'heure même si personne n'a l'appli ouverte ;
- les bots jouent sur le serveur ; deux bots qui se rencontrent : résultat tiré au sort selon leur niveau ; match contre un bot : amical ; joueur parti pendant son match contre un bot : forfait au bout de 90 s ;
- **32 bots** (étape 24, dont 17 nouveaux : Pantoufle, Flanby, Glaçon 97, Boss Final…), plus ou moins forts contre les humains (les faibles jouent souvent leur signe favori, les forts lisent le joueur) ;
- **échelle des bots** (étape 29), une marche par mise : 50 : 850-1 050 ; 100 : 1 000-1 200 ; 200 : 1 150-1 350 ; 500 : 1 300-1 500 ; 1 000 et Grand Chelem : 1 450 et plus ; sans mise : n'importe lesquels ;
- **bots panachés** (étape 45, 20 octobre, à valider) : avec la version de lancement (mises 0, 50 et 100 seulement), les bots forts ne jouaient plus ; désormais, sans mise, à 50 et à 100 (et au freeroll), les bots sont pris à tour de rôle dans les 4 quarts de niveau (débutant, moyen, fort, redoutable), dans un ordre tiré au sort : un heads-up tombe sur n'importe quel niveau, une salle de 8 a toujours un mélange équilibré. Les mises de 200 à 1 000 gardent leur marche ; relancer l'étape 29 le jour où les grosses mises reviennent ;
- les bots ne gagnent jamais de jetons ; ils comptent dans la cagnotte (sauf freeroll) et les gains vont aux humains selon leur vraie place.

**Plus de sets à rallonge** — *à valider*, étape 26 : à 14 partout (sets de 11) ou 9 partout (sets de 7), point décisif : le premier à 15 (ou 10) gagne le set. Un set sur 100 environ allait au-delà et bloquait les tournois.

**À surveiller** : au-delà de quelques centaines de joueurs connectés en même temps, l'offre gratuite de Supabase ne suffira plus (environ 25 $/mois).

### 7. Navigation — *faite et validée* (allègement *à valider*)
- Trois onglets (🎮 Jouer, 👥 Cercles, 🧑 Ma fiche) et la roue ⚙️ des Options. « Jouer » est un menu de grandes cartes : défis reçus et matchs à jouer en haut, puis Partie rapide, Défier un ami, Tournois, Entraînement. Le match se joue en plein écran.
- *Allègement (à valider)* :
  - une seule carte « 🏆 Tournois » mène à Tournois programmés, Sit & Go et Mes tournois ;
  - la carte « Aujourd'hui » tient sur une ligne (match du jour + bouton Jouer, puis 📤 pour partager) ; les défis du jour sont repliés en dessous (ils s'ouvrent seuls quand une récompense est à encaisser) ;
  - solde de jetons en haut à droite (🪙 1 250, mène à la boutique), à côté de 🔊/🔇 et de ⚙️ ; en haut de « Jouer » ne reste que ce qu'il y a à prendre (bonus du jour, renflouement) ;
  - en-tête : logo et nom plus grands ; la ligne du format n'apparaît que pendant un match ;
  - « Ma fiche » : l'identité et les chiffres en haut, la carte de joueur en vignette (on la touche pour l'agrandir et la partager), tous les autres blocs repliés avec un résumé ; dans l'avatar, un réglage déplié à la fois ; « Mon compte » reste ouvert tant qu'on n'est pas connecté ;
  - même principe ailleurs (on replie ce qu'on lit rarement, jamais ce qui sert à agir) : règlements sous « ℹ️ Comment ça marche ? », classement du mois replié, rubriques des Options repliées ;
  - onglet Cercles : commence par les invitations, les cercles et les amis ; le niveau officiel est dans « Ma fiche », avec « D'où vient ce niveau ? » replié.
- Plus tard peut-être : les rayons de la boutique.

### 8. Partie rapide — *à valider*
- Deux files : **classique** (sets de 11, 2 sets gagnants) et **éclair** (un set de 7).
- Depuis l'étape 27 (décision du 4 octobre) : la partie rapide est **toujours amicale et sans mise** ; les mises se jouent en Sit & Go (heads-up). L'étape 25 (mise contre un bot en partie rapide) n'est plus utilisée par l'appli.
- Adversaire du niveau le plus proche ; il faut rester sur l'écran. Au bout de 30 s sans adversaire, un bot est proposé, annoncé clairement comme un bot. Adversaire jamais arrivé : partie annulée, sans effet.

### 9. Jetons fictifs et boutique — *à valider*
**3 novembre (étape 57, décision du porteur du projet après l'audit)** : plus aucune mise entre joueurs (défis, partie rapide, heads-up, Sit & Go, tournois programmés : entrées gratuites) ; les jetons se gagnent en jouant : match terminé +5, victoire +10 de plus, match du jour +15, balle de match sauvée +15, set gagné sans perdre un point +20, série de 5 points +5, smash gagnant +3, au plus 150 par jour (barème calé sur la boutique : un article rare tous les 3 ou 4 jours pour un joueur régulier, tout en 9 à 10 mois). Plus tard : des tickets pour un tournoi de la semaine à récompenses (pas de dotation en argent) : pseudo brodé sur le gant, pseudo scandé par les supporters, titre et couronne de champion de la semaine, présentation spéciale par Roland et Monique, célébration exclusive, trophée en vitrine, Une spéciale, Panthéon, cadre doré, parrainage du tournoi suivant ; des récompenses aussi pour le 2e et le 3e. Ce qui suit (mises, cagnottes) est l'historique.
Trois règles d'or : **jamais d'achat de jetons avec de l'argent réel ni de revente** (sinon : jeu d'argent) ; la boutique ne vend que de l'apparence, jamais d'avantage en jeu ; tout est géré par le serveur.
1. **Portefeuille** (étape 13) : 1 000 jetons à la création du compte ; bonus quotidien en série (50, 75, 100… jusqu'à 200 au 7e jour, la série repart à zéro après un jour manqué) ; renflouement sous 100 jetons (+200, une fois par jour) ; +10 par victoire contre un bot (100 par jour au plus).
2. **Mises** (étape 14) : défi entre amis avec ou sans mise (le gagnant prend 1,8 fois la mise) ; Sit & Go à mise ; 5 niveaux : 50, 100, 200, 500, 1 000 ; 10 % de commission sur les cagnottes (pour que les jetons gardent leur valeur).
3. **Freeroll et défis** (étapes 15 et 16) : freeroll gratuit chaque soir à 20 h (sets de 11 en 2 sets gagnants, cagnotte 1 000 + 50 par joueur répartie façon poker), rappel vers 19 h 50 ; 3 défis du jour (les mêmes pour tous) ; classement du mois sur le bénéfice des jeux à mise et du freeroll.
4. **Boutique d'apparence** (étape 17) : 46 articles (gants, motifs, fonds, poignets, 9 cris dont « C'est qui le patron ?! », 7 gestes de victoire animés, 5 célébrations, 4 cadres de carte), prix par rareté 300 / 800 / 2 000 / 5 000, vitrine du jour à −30 %, achats définitifs vérifiés par le serveur.

### 10. Le spectacle — *en cours*
- **Le grand stade de foot, suite** (19 novembre, les 8 sons de l'essai gardés par le porteur du projet ; anciens sons conservés, dont la trompette) : la montée du stade à l'entrée des joueurs (une fois sur deux à la place du chœur ou de la clameur), le kop et ses tambours (un extrait du match sur trois), les clappements en rythme (3 points d'affilée, 4 fois sur 10, une fois par set), les applaudissements faibles (un point ordinaire, une fois sur deux) et forts (point arraché après une égalité, smash gagnant une fois sur deux, fin de set une fois sur deux), un second « ooh » (en alternance), l'explosion de la balle de match gagnée (avant l'ovation), la ola entre les sets (environ une fois sur trois, le chant ensuite). Volumes ramenés à ceux des anciens (`VOLUME_GRAND_STADE` dans `ambiance.js`).
- **Script des voix** validé (`docs/script-v2-brouillon.md`) : speaker, arbitre, commentateurs, journaliste d'après-finale ; surnoms en deux parties ; fausse histoire de la discipline. Toutes les répliques s'affichent aussi par écrit.
- **Voix ElevenLabs** — *faites et fusionnées* (demande n° 59, abonnement Starter pris le 2 octobre 2026) : Roland, Monique (Camille Martin, `[deadpan]`) et l'arbitre, tons selon la situation, commentaires selon l'enjeu, bruitages du court ; speaker et journaliste reportés. Génération automatique par le robot GitHub « Voix » (clé dans les secrets GitHub), fichiers chargés à la demande. Détails : `docs/voix-elevenlabs.md`.
- **Commentaires selon l'enjeu et figures techniques** — *fait* : 144 dialogues d'avant et d'après match (entraînement, petit tournoi, Grand Chelem — ce dernier à enregistrer) ; 10 figures inventées (triple loop, double boucle piqué, valse à trois temps…) annoncées par Roland quand un enchaînement gagne le point ; Monique plutôt cassante (écoles hongroise, soviétique et lyonnaise régulières, les autres très rares) ; la triple buse inversée, au hasard en fin de set ; plus de répliques de Monique sur la poignée de main.
- **La Une** : à la fin de chaque match, une image façon journal sportif à partager.
- **Carte de joueur** : dans « Ma fiche », une carte à collectionner en 10 rangs (Bois, Bronze, Argent, Or, Platine, Diamant, Rubis, Maître, Grand Maître, Légende) avec le niveau, le signe favori, le surnom et six notes sur 99, à partager.
- **Surnoms, version 3** — *fait et validé* (`docs/surnoms-v3-tri.md`) : un nom + un qualificatif (47 noms, dont La Girafe ajoutée le 20 octobre, 65 qualificatifs, plus de 2 900 combinaisons ; 6 surnoms d'exploit gagnés avec un trophée (10 octobre)), dans « Ma fiche » › Mon surnom, avec un bouton 🎲 ; les familles s'ouvrent avec le rang de la carte (Novice/Bois : noms et humour ; Bronze : lieux ; Argent : matières ; Or : éléments ; Platine : titres, caractère, ombre ; Diamant : prestige), le plus haut rang atteint est retenu et l'écran de fin annonce chaque palier ; Le Menhir, Le Sécateur et L'Origami selon le signe favori ; un nouveau joueur reçoit un surnom de départ au hasard. Voix à enregistrer. Le 10 octobre : 5 noms **rigolos** ajoutés (Le Croque-Monsieur, La Saucisse, La Quiche, La Loutre, La Limace), disponibles dès le départ, et le surnom de départ d'un nouveau joueur est tiré parmi eux (« La Quiche du PMU »). Les autres noms ne changent pas.
- **Messages rapides** — *à valider*, étape 22 : en duel contre un humain, phrases toutes faites (6 par liste, écrites par le porteur du projet, `docs/messages-rapides-brouillon.md`) : un message avant le match, un après au moment de la poignée de main, listes différentes pour le gagnant et le perdant ; vérifiées par le serveur (un test compare `app/js/messages-rapides.js` et le serveur) ; option « Masquer les messages de mes adversaires » dans Options › Messages rapides. **Pas de messagerie libre** (modération impossible seul, obligations légales et Google Play). Plus tard : messages des bots, réactions des commentateurs, messages en plus à la boutique.
- **Célébrations et cérémonie** (fait) : bouton « Passer » la présentation (en duel, les deux joueurs doivent appuyer) ; cri de victoire en bulle en fin de set, en grand avec confettis en fin de match, plus fort après une balle de match sauvée ; poignée de main (étape 9 : franche, normale, légère ou froide, 3 secondes pour choisir, comptée dans la fiche pour un futur titre fair-play). Cris : « Vamos ! », « Allez ! », « Come on ! », « Hija ! » (orthographe à confirmer), « Yes ! », « Let's go ! », « Forza ! », « Andiamo ! », « Dale ! », « Kom igen ! », « Davai ! », « Auf geht's ! », « Ouiii ! », « Voilààà ! », « C'est ça ! », « Je suis là ! », « Allez, allez, allez ! », « Ciseaux, bébé ! », « Caillou ! », « Pas aujourd'hui ! », « La main est chaude ! », « Merci. », « Suivant. », et le poing serré en silence.

### Pour accrocher les nouveaux joueurs — *à valider*
- **Première visite guidée** (`app/js/decouverte.js`) : écran de bienvenue, premier match contre Bambi (un set de 7, sans compte) avec des conseils ; le menu « Jouer » s'ouvre au fil des matchs (1 : Partie rapide ; 3 : jetons, défis du jour, boutique ; 5 : tournois), avec une annonce à chaque ouverture ; lien « Tout afficher » pour les pressés.
- **Le match du jour**, façon Wordle (`app/js/match-du-jour.js`) : chaque jour (heure de Paris) le même bot et le même tirage pour tout le monde, un set de 7, un seul essai (quitter = abandon), de plus en plus dur dans la semaine (le dimanche : Titan) ; résultat à partager avec une grille 🟩🟥⬜ et la série de jours joués ; gardé sur le téléphone. Visible après 3 matchs, dans la carte « Aujourd'hui ». Plus tard : un classement du jour sur le serveur.
- **Lire l'adversaire** (`app/js/lecture-adversaire.js`) : encadré « 🔎 Lire l'adversaire » pendant le match (répartition de ses signes, ses réflexes avec « X fois sur Y », piste 💡), et à la fin « Tu as lu l'adversaire N fois » ; repliable ; caché pendant les matchs officiels (affiché à la fin), visible partout ailleurs. **Changé le 20 octobre** (remarque de testeurs : ça perturbe plus que ça n'aide) : l'encadré n'apparaît plus pendant aucun match, seulement à la fin ; avant le match, on lit l'adversaire avec son dossier.
- **Trophées et avatars** — *fait et validé* : 36 trophées en 7 familles (fair-play, remontées, séries, endurance, tournois, cercles, duels), dans « Ma fiche » › Palmarès. Le plus dur de chaque famille débloque un élément d'avatar (gant bicolore, poignet argent, coutures dorées, gant argent, bandeau de champion, fonds minuit et rubis). Motifs libres : rayé, à pois. Les trophées des cercles et des tournois en ligne sont donnés en ouvrant l'onglet Cercles. « Derby » : 10 duels contre les membres d'un même cercle.

## Google Play Store : plan décidé (3 octobre)
1. Le porteur du projet trouve une quinzaine de testeurs, dont au moins 12 sur Android.
2. Compte développeur personnel (25 $ une fois, vérification d'identité) au nom de studio **B-Dev Labs** (décision du 7 octobre : un nom neutre, pour pouvoir publier d'autres applis plus tard ; compte Google dédié, distinct de contact.handslam@gmail.com qui reste l'adresse de contact de la fiche HandSlam). *Fait le 7 octobre* : compte créé et payé, pièces d'identité envoyées (validation par Google en attente), téléphone Android vérifié. Paquet Android fait avec PWABuilder (identifiant `fr.handslam.app`, définitif ; clé de signature gardée par le porteur du projet, hors de GitHub) ; `app/.well-known/assetlinks.json` ajouté avec l'empreinte de cette clé. Test interne publié le 7 octobre, appli installée sur le téléphone du porteur du projet ; empreintes des clés de signature de Google (actuelle et précédente) ajoutées à `assetlinks.json` le 8 octobre (Play Console › Protégé avec Play › Protection Play Store › Signature d'application) : l'appli s'ouvre en plein écran, sans barre d'adresse (vérifié). **Prochaine étape** : remplir la fiche du Store (`docs/play-store/fiche.md`) et le contenu de l'appli (`docs/play-store/questionnaires.md`), puis lancer le test fermé avec les testeurs.
3. Claude prépare l'appli Android (TWA qui ouvre handslam.fr en plein écran, avec PWABuilder ; fichier `.well-known/assetlinks.json` sur le site ; clé de signature gardée hors de GitHub), une page web de suppression de compte (*faite, à valider* : `app/suppression-compte.html`, lien à donner à Google : https://handslam.fr/suppression-compte.html), une icône adaptée aux ronds d'Android (*faite, à valider* : `app/icons/icon-maskable-*.png`), la fiche du Store (*faite, à valider* : `docs/play-store/`, textes, 6 captures, bannière, icône) et les réponses aux questionnaires (*faites, à valider* : `docs/play-store/questionnaires.md` ; données, classification par âge, « jeux d'argent simulés » : oui, jetons fictifs, ni achat ni revente ; public visé 13 ans et plus).
4. Test fermé Google de 14 jours avec les testeurs Android (les testeurs iPhone restent sur le site). *Envoyé à Google pour examen le 9 octobre* (canal « Tests fermés - Alpha », version 1 (1.0.0.0), tous les pays, déclaration identifiant publicitaire : Non). Peu de réponses des proches. Un service payant de testeurs a été envisagé puis abandonné (il refusait les applis TWA, en disant que Google compterait mal l'activité de leurs testeurs). Décision : on garde la TWA (une WebView perdrait les notifications et demanderait Android Studio) ; on n'étudiera la WebView que si Google refuse la publication à cause de l'activité des testeurs. Testeurs : liste d'e-mails des proches dans l'onglet Testeurs (Google n'accepte pas liste et groupe à la fois). **20 octobre** : les testeurs voyaient « Élément introuvable » / « App not available » : la liste de testeurs (« Moi ») n'avait jamais été reliée au canal Alpha (modification non envoyée). Envoyée pour examen le 20 octobre ; personne n'avait donc pu rejoindre le test fermé, les 14 jours n'ont pas commencé. 12 testeurs rassemblés, dont 2 comptes du porteur du projet : décision de trouver 12 autres personnes (viser 14-15), le compte du développeur et un compte créé exprès risquant de ne pas compter. À retenir : après chaque ajout de testeurs, passer par « Vue d'ensemble de la publication » › « Envoyer les modifications pour examen ». Lien à envoyer : « Participer sur le Web » (onglet Testeurs du canal Alpha). **21 octobre** : modification validée par Google, les testeurs arrivent à « Devenir testeur » ; 7 ont installé l'appli. 22 octobre : 7 inscrits au compteur de Google (dont 1 compte du porteur du projet). Réponses à préparer pour la demande de production : brouillon et journal des retours dans [`play-store/demande-production.md`](play-store/demande-production.md). **Les 14 jours ne commencent qu'à partir de 12 testeurs inscrits en même temps** (s'ils repassent sous 12, le compteur peut repartir de zéro) : date de début à noter le jour où le Tableau de bord de la Play Console (« Accéder à la production ») indique 12 testeurs ; c'est ce compteur qui fait foi. Viser 14-15 inscrits, et que chacun installe l'appli et y joue un peu.
5. Corrections, puis demande de publication.

## Modèle économique (rien de décidé ni de mis en place)

Les réflexions chiffrées (coûts, prix, revenus, statut) sont gardées par le porteur du projet, hors du dépôt public.

**Règles à ne jamais casser** : jamais de vente de jetons (et aucun achat n'en donne : sinon, avec les mises, ce serait un jeu d'argent) ; jamais d'avantage en match à vendre (apparence, confort, spectacle seulement) ; pas de « boîtes à surprise » payantes.

## Organisation en onglets (idée du 15 octobre, pour plus tard)
- **Simulation** : l'appli actuelle, l'identité « faux sport sérieux ».
- **Arcade** : objets spéciaux, pouvoirs, un peu de stratégie et de fun (pour répondre à la lassitude du chifoumi pur, si les retours des testeurs la confirment) ; décision du 15 octobre : on lance d'abord la version actuelle, l'Arcade viendra selon les retours du test fermé (avant la publication si plusieurs testeurs trouvent le jeu répétitif, sinon en mise à jour).
- **Aventure** : plus tard (projet à part sur la branche `aventure-experimentale`).
- Mise à jour du 18 octobre : les modes trop différents de la simulation (Aventure, plateforme, Invaders, mini-jeux) iraient plutôt dans une **appli à part** (voir la partie suivante). L'Arcade dans HandSlam se limiterait à des variantes du match (objets, pouvoirs).

## Seconde appli « Shifumi en folie » (idée du 18 octobre, après le lancement de HandSlam)
**Décision de principe** : HandSlam sort seul, simulation sportive pure et dure avec son côté décalé. Les autres modes sortiront plus tard dans une appli indépendante (nom de travail : « Shifumi en folie »). Raisons : un message clair pour chaque appli, deux fiches Play Store qui touchent des publics différents, et chaque appli peut faire connaître l'autre (compte, jetons ou avatar communs possibles, à décider). Point d'attention : deux applis à suivre (mises à jour, testeurs, fiches). Rien ne commence avant le lancement de HandSlam.

**Modes envisagés** : l'Aventure (déjà commencée, branche `aventure-experimentale`), un mode plateforme (sauter sur des plateformes en forme de mains ; contrer par réflexe les pierres lancées avec Feuille, sauter par-dessus les ciseaux ou leur lancer une pierre ; le plus lourd à faire : physique, niveaux, dessins), le mode Invaders (voir [`invaders.md`](invaders.md)), des mini-jeux façon Mario Party (à creuser).

**Mode Invaders** : tout est dans [`invaders.md`](invaders.md) (prototype, mondes, idées, première version publique). Une session Claude à part s'en occupe ; les sessions HandSlam n'y touchent pas.

## Décisions prises
- **Nom : HandSlam** (marque vérifiée à l'INPI). C'est le nom de l'appli et des compétitions (HandSlam Open, L'Écho du HandSlam) ; le sport reste le Pierre-Feuille-Ciseaux dans la bouche des commentateurs. Le code dit encore « PCF » par endroits (à finir).
- **Nom de domaine** : handslam.fr (OVH ; handslam.com était pris). Zone DNS OVH : 4 lignes A vers GitHub Pages + www en CNAME ; GitHub : Custom domain + HTTPS. Mentions légales et confidentialité : `app/mentions.html`.
- **Service en ligne** : Supabase (gratuit au démarrage).
- **Connexion** : par e-mail, sans mot de passe, code à 6 chiffres ; compte facultatif. E-mails envoyés par **Brevo** (gratuit, 300 par jour) depuis noreply@handslam.fr, en français (voir `supabase/LISEZMOI.md`). Reste, facultatif : redéployer « Notifier » pour la nouvelle adresse (l'ancienne redirige).
- **Pseudos** : pseudo avec numéro (ex. « Benji#4821 »).
- **Groupe privé** : le **Cercle**.
- **Langue** : français seulement au lancement (l'anglais sera une réécriture, pas une traduction).
- **Voix** : ElevenLabs (synthèse), un comédien plus tard si le concept prend.
- **Vocabulaire** : un **niveau** est un chiffre (ex. 1200) ; un **classement** est une place (1er, 2e…). Un duel qui compte est **officiel**, sinon **amical**.
- **Commentateurs** : Roland Pignon et Monique Latour.
- **Cérémonie** : pas de temps mort ni de réclamation, pour garder le rythme. Le spectacle se concentre sur le début (présentation), le milieu (entre les sets) et la fin (poignée de main, La Une, interview).
- **Logo** : médaillon vert et or, « Club de Pierre · Feuille · Ciseaux — Fondé en 2026 », gant blanc qui fait le V des Ciseaux, nom en écriture attachée (Pinyon Script). L'icône du téléphone ne garde que la main dans le médaillon. Fichiers : `app/icons/logo.svg` et `app/icons/icon.svg`.
- **Lancement** : signalement des joueurs et réveil quotidien de Supabase (étape 10) ; notifications (étape 11).

## Idées notées en chemin
- **Motif personnel sur le gant** (15 décembre, idée du porteur du projet, *pas codée : nouvelle fonctionnalité, à revoir après la
  sortie*) : le joueur choisit une photo de son téléphone, recadrée et réduite, posée comme motif sur son gant (comme les motifs
  actuels ; image stockée dans Supabase). **Contrôle des images indispensable** : filtre automatique (service d'analyse d'images :
  nudité, violence, symboles haineux) **plus validation à la main** par le porteur du projet (l'image n'est visible que par son
  propriétaire tant qu'elle n'est pas acceptée). Points à peser : règles Google Play sur le contenu des utilisateurs dès que les
  autres le voient (bouton « signaler », blocage, retrait rapide, questionnaire de la fiche à mettre à jour) ; droits (logos,
  personnages, visages d'autrui : règle dans les conditions d'utilisation). Version plus simple possible : motif visible par le
  joueur seul (presque sans risque, mais moins d'intérêt).
- **Entrée en scène « moonwalk »** (7 décembre, idée du porteur du projet, *pas encore codée : nouvelle fonctionnalité*) : le gant
  du joueur, retourné, fait le moonwalk sur deux doigts avant le match (animation déjà dessinée pour le Short « trop la
  confiance », avec le vrai dessin des gants de `avatar.js` ; brouillon dans le dossier de travail de la session, à refaire).
  **Décision du 8 décembre (porteur du projet) : exception accordée, à faire après la demande d'accès en production du jeudi
  10 décembre.** Après la fiche d'avant-match (« Commencer »), les deux joueurs entrent sur le court (≈ 2 s, passable d'une touche) :
  une **entrée classique** pour tout le monde, et le **moonwalk à gagner ou à acheter en jetons** (boutique). Restent à choisir
  avec lui : la forme de l'entrée classique, et comment on gagne le moonwalk. **Précision du 8 décembre** : **plusieurs entrées**
  (une collection, comme les gants : la classique offerte, les autres à gagner ou en jetons ; idées : glissade, sautillement de
  boxeur, projecteur avec le speaker, moonwalk) et **le check au centre généralisé** : quelle que soit l'entrée, les deux gants
  finissent par se faire un check au milieu du court avant le premier coup.
- **Le Challenge de Noël** (28 novembre, idée et choix du porteur du projet ; *construit le 4 décembre*, voir « Où on en est ») :
  un classement **du 15 décembre au 6 janvier** (décision du 28 novembre : pour les nouveaux venus du Play Store ; date fixe,
  même si la sortie tarde), avec un compte ; annoncé dès le 1er décembre sur l'écran du calendrier ; cases de l'Avent comptées
  à partir du 15 (rattrapages compris). Qualité (duels en ligne) : victoire +10, défaite −5, bonus +5
  contre un meilleur niveau officiel, jamais sous 0 ; **3 duels comptés par jour (les 3 premiers), 1 seul contre le même
  adversaire**. Assiduité : case de l'Avent +4, jour joué +2. Diversité : match du jour gagné +3 / perdu +1, journée complète
  (match du jour, case et un duel le même jour) +5. Égalité : le plus de victoires en duel. Récompenses : le 1er, trophée
  « Champion de Noël », décor de camp Nuit étoilée et **bague du Champion de Noël** (or, le Père Noël à la barbe fournie dans un
  médaillon rouge entouré de diamants, maquette validée : `docs/prototypes/bague-pere-noel.mjs`), toute l'année ; le podium, un
  article dans les Cahiers. Le match du jour serait envoyé au serveur par le téléphone. Étape SQL à prévoir.
  **Résultats et palmarès : dans les Cahiers** (décision du 28 novembre), pas de nouvelle section : le classement en direct sur
  l'écran du calendrier pendant le challenge ; à la fin, un article des Cahiers (proposé au porteur du projet avant publication) ;
  une rubrique « Palmarès » en tête des Cahiers (Champion de Noël 2026, tenants du FIAC Club, champions des cercles…).
- **Le générique TV** (19 novembre, idée du porteur du projet ; *gardée pour plus tard*, rien de codé) : un générique de 4 à 5 secondes
  avant la retransmission : le logo du club sur le volet blanc cassé et or, un jingle de quelques notes (ElevenLabs Music, 2 ou 3
  versions à écouter avant de choisir ; coût exact à donner avant de lancer), « HandSlam, la retransmission » en dessous. Seulement
  aux grandes occasions (le premier match de la journée, les finales et le tournoi du soir, le Grand Chelem), avec « Passer » :
  à chaque match, il s'ajouterait à la présentation, aux routines, aux 10 à 15 secondes de commentaires et au volet, et lasserait.
- **Varier les terrains** (idée du porteur du projet, 21 octobre ; aperçu validé visuellement, *gardé sous la main*, rien de codé) : 6 terrains aux couleurs de l'écran de match, avec leur nom en haut (« 📍 Le Court des Tilleuls · terre battue ») — aperçu : [`terrains-apercu.png`](terrains-apercu.png). Le Court Central (dur bleu, l'actuel : `#173F73` / `#0F2C52`), le Court des Tilleuls (terre battue `#B4562F` / `#8C3E1E`, grain léger ; éclaircir le rouge de l'adversaire), la Pelouse (gazon `#3E7B39` / `#2B5A28`, bandes de tonte), le Court Nocturne (`#0E1E45` / `#08122C`, halos de projecteurs), le Palais (salle couverte, parquet `#5C3F27` / `#2E2015`), le Court n° 7 (dur vert délavé `#4E7C69` / `#3A5F50`). Répartition proposée : entraînement au Court n° 7 (finale du HandSlam Open au Central), match du jour un terrain par jour (dimanche au Central), partie rapide et défis entre amis aux Tilleuls ou à la Pelouse, freeroll au Court Nocturne, Sit & Go et tournois au Palais avec la finale au Central. Plus tard : annonces du speaker et de Roland (voix), terrain préféré pour les défis, terrains à la boutique.
- **Autres gestes de victoire** (idées du 21 octobre, *pour plus tard*) : le moulinet (poing qui tourne, façon smash), le OK 👌 avec un éclat, le shaka 🤙 redessiné plus fidèlement, les cornes du rock 🤘, le pistolet du cowboy (souffler sur le canon), le marteau (le poing frappe le sol, l'écran tremble), le bisou envoyé.
- **L'icône de l'appli au centre du court, façon parquet** (3 novembre, idée du porteur du projet, *mise de côté* : « j'attends de voir ») : choix F (l'icône ronde, petite et très pâle, derrière les mains), non fusionnée. Puis, le même jour, le logo officiel près du tableau des scores : préférence du porteur du projet pour la **K** (le logo officiel en filigrane derrière le score) ; à soumettre à son testeur avant de décider.
- **L'ambiance sonore homogène** (3 novembre, demande du porteur du projet : « j'y attache beaucoup d'importance ») : partie 1 faite (sans nouveau son) : le murmure de fond plus présent (0,45 entre les points, 0,2 pendant l'échange) et qui monte avec l'enjeu (`intensiteMatch` dans `ambiance.js` : fin de set serrée, set décisif, balles de set et de match, point décisif) ; une couche « tension » (le brouhaha agité, en boucle) qui monte par-dessus aux moments chauds ; les réactions du public plus rares en début de match, plus nombreuses quand ça chauffe ; la salle baisse toujours sous les commentaires. Ajustement (même jour, demande du porteur du projet) : le public monte plus fort en fin de match (jusqu'à 2,1 fois le murmure, couche « tension » jusqu'à 0,45 ; +0,1 d'intensité quand un joueur n'est plus qu'à un set de la victoire, +0,25 au set décisif) ; quelques sifflets courts, sans l'arbitre, aux moments chauds (point disputé ou balle sauvée, une fois par set au plus). Le 3 novembre aussi : après les gros sifflets (rares), le jeu s'arrête contre un bot le temps que l'arbitre rappelle le public à l'ordre (« 🤫 Jeu arrêté… », depuis le 4 novembre affiché seulement quand l'arbitre intervient, pour garder la surprise ; même chose après la trompette ou « Olé ») ; en duel, les gros sifflets restent mais le temps continue (le serveur le tient) ; « Vous êtes le maillon faible. Au revoir ! » seulement en fin de match (défaite), plus en fin de set (même enregistrement). **Vrais sons de foule** (3 novembre, Pixabay, choisis à l'écoute par le porteur du projet ; originaux dans `outils/sons-a-trier/`) : l'ovation de fin de match et les applaudissements après un point remplacés, des huées (longues avec les gros sifflets, courtes au point de pénalité et parfois aux moments chauds), un « Ohhh » de déception en plus ; le murmure de fond aussi (vrai son, mis en boucle sans coupure, au niveau de l'ancien). Après le test du porteur du projet (murmure validé ; huées et applaudissements nourris jamais entendus) : applaudissements après un point environ deux fois plus fréquents, applaudissements de fin de set remplacés par les vrais (version moyenne), ovation aussi en fin de match perdue (moins forte), huées ou sifflets courts plus fréquents aux moments chauds (dès 0,5 d'intensité, 6 fois sur 10, une fois par set). Trompette de stade et « Olé, olé » (vrais sons, Pixabay) : avant une balle de set ou de match, de temps en temps (35 %, une fois par set), puis « Silence, s'il vous plaît » de l'arbitre (contre un bot, le coup suivant attend) ; « Olé » aussi après 5 points d'affilée. L'hymne « Que vivent nos héros » chanté par le stade (ElevenLabs Music, version 2 « voix renforcées » choisie par le porteur du projet, 3 novembre) : avant les finales (présentation du match) et pendant la cérémonie du champion. Pseudo brodé sur le gant (4 novembre, essai avec Le Chiromancien#6047, choix du porteur du projet : « Lobster élargi ») : « Le Chiromancien » brodé en or, en cursive, sur un poignet élargi, partout où son gant est dessiné en grand (match, présentation, geste de victoire, Ma fiche, sa carte), et chez ses adversaires en duel (`app/js/gants-brodes.js`, texte transformé en dessin : police Lobster, licence libre OFL). Piste pour la récompense du champion de la semaine ou une offre premium. Chants personnalisés (essai du 3 novembre avec le testeur le plus actif, Le Chiromancien#6047 : 3 chants à son pseudo, `app/js/chants-perso.js`) : au début de chacun de ses matchs (avec une réplique de la banque « perso_supporters » : « Les supporters ont fait le déplacement pour lui ! »…) et à la pause entre les sets, en alternance avec les chants habituels ; un cri court « Allez le Chiromancien ! » quand une balle de set ou de match est sauvée ; piste pour une offre premium. Chants de supporters « Hand-Slam » (ElevenLabs Music, 2 créés par le porteur du projet ; environ 900 crédits chacun) : pendant la pause entre les sets (une fois sur deux), pendant la présentation des grands matchs (quarts, demies, finale, matchs décisifs de la carrière) avec une réplique de Roland ou Monique (« Écoutez-moi cette ambiance ! »…), et un extrait de 7 secondes après une balle de set ou de match sauvée ; les deux chants alternent. Le fond de stade (ElevenLabs, en boucle, n° 3 « très animé » choisi par le porteur du projet) remplace le murmure de tennis, trop calme pour les chants ; les chants sortent de la foule (fondu d'entrée de 1,2 à 1,5 s) et le public enfle de 30 % pendant un chant. L'arbitre varie (4 novembre, choix du porteur du projet après écoute) : 4 façons de demander le calme, tirées au hasard, jamais deux fois de suite la même, « Silence, s'il vous plaît » restant la plus fréquente (environ une fois sur trois) : « Mesdames et messieurs, s'il vous plaît », « Mesdames et messieurs, les joueurs sont prêts », « Merci de respecter les joueurs ». « Je vous demande de vous arrêter » est retiré : après les gros sifflets, l'arbitre dit une de ces phrases. Leçon : ElevenLabs v3 mâche les phrases courtes de l'arbitre (ou mélange les langues avec des consignes en anglais) ; multilingual v2 les prononce bien mais sans son ton ; les autres phrases essayées (« S'il vous plaît… Merci », « Un peu de silence… », « Pas pendant le point », « Merci ») ont été retirées. Chant « Pierre, feuille, ciseaux, hissez haut le drapeau ! » (4 novembre, ElevenLabs Music, paroles du porteur du projet, a cappella ; `stade_chant_05`) dans la rotation des chants « Hand-Slam » (pause entre les sets, grands matchs), et son extrait de 7,5 s (`stade_chant_court_03`) après une balle de set ou de match sauvée. La remontée en cours de set plus souvent commentée (4 novembre, remarque du porteur du projet : jamais entendue) : mené d'au moins 4 points, je reviens à un point ou moins (avant : il fallait revenir à égalité, à 4-4 ou plus). Vérification ajoutée le 4 novembre (accord du porteur du projet) : ESLint (`npm run lint`, règle no-undef) dans le robot de mise en ligne, qui bloque la mise en ligne en cas de variable inconnue. Tous les chants à égalité (6 novembre, demande du porteur du projet) : chaque tour (début de match, pause, extraits) part d'un chant au hasard à chaque ouverture de l'appli, et « Pour les vainqueurs » rejoint le tour de la pause comme les autres (au lieu d'une pause chantée sur deux). Chants personnalisés de Benja-Main#3528 (6 novembre, compte du porteur du projet) et 2 de plus pour Le Chiromancien (5 en tout). En duel entre amis, les chants des deux joueurs alternent (le premier au hasard) : chacun entend aussi ceux de son adversaire ; entre inconnus, chacun n'entend que les siens. Avant la présentation, seul le chant qui va passer est téléchargé. Deux chants « virages qui se répondent », a cappella (6 novembre, ElevenLabs Music, porteur du projet ; `stade_chant_10` et `11`) : en tête des tours du début de match, de la pause entre les sets et des extraits pendant le match. Sons chargés à la demande (5 novembre, accord du porteur du projet) : les chants entiers, l'hymne et le stade du début de match ne sont plus téléchargés au démarrage ; chacun l'est la première fois qu'il sert, et le suivant de chaque tour est préparé à l'avance (`STADE_A_LA_DEMANDE`, `preparer`, `prechargerChants` dans `ambiance.js`). Mesuré par le robot : 4,3 Mo de sons au premier match au lieu de 6,8 Mo (voix comprises). Quatre nouveaux chants de supporters (5 novembre, envoyés par le porteur du projet, avec un tambour ; `stade_chant_06` à `09`) : dans la rotation de la pause entre les sets et des grands matchs, et dans les extraits joués pendant le match, en alternance avec les anciens. Robot de matchs dans un navigateur (5 novembre, accord du porteur du projet) : avant chaque mise en ligne, Playwright ouvre l'appli comme un nouveau joueur, joue le premier match contre Bambi puis un match d'entraînement en 11 points (`tests/navigateur/matchs.mjs`) ; la moindre erreur bloque la mise en ligne (vérifié : il attrape « chaud is not defined » en 36 secondes). Appli allégée (5 novembre, décisions du porteur du projet) : le bouton Tournois du menu Jouer caché pendant le lancement (rien de supprimé ; les tournois et championnats de cercle restent dans la page du cercle) ; « HandSlam Open » retiré de la description de l'Entraînement ; « main » au lieu d'« avatar » dans ce que voit le joueur ; un 4e sous-onglet « 🧤 Vestiaire » dans Ma fiche (Ma main, Mes célébrations, la boutique), le pseudo et le pays restant dans « Ma carte ». Répliques du porteur du projet (5 novembre) : une soixantaine de nouvelles phrases, dans les situations existantes (remontée, séries de 3 points, égalités, Pierre, changement de signe, premier point perdu, smash) et dans des situations nouvelles (`annonces.js` : 1 ou 2 points gagnés d'entrée, égalités d'ouverture, contre le cours du jeu, riposte, cadrage Feuille puis Pierre, 4 fois le même signe, chasse-patate, money time à 8-8 ou 5-5, le break, tout est à refaire, faille ratée, et des répliques « divers » rares) ; retirées : « Emballé, c'est pesé », « Pieeeerre ! Pierre ! Pierre ! » (et ses variantes), « Allez, petit bonhomme ! », « Oublie que t'as aucune chance ». Enregistré le 5 novembre (environ 3 600 crédits) : les 54 des situations existantes ; le 2e lot (51 enregistrements : situations nouvelles, « divers », fin de set) aussi, le même jour ; les 8 répliques de 3 points perdus d'affilée réenregistrées au ton enflammé (demande du porteur du projet). Coût réel bien plus bas que le calcul par caractères (les consignes de ton ne semblent pas comptées) : environ 1 000 crédits pour les 62 premiers. Pour garder 3 à 4 commentaires par set : « beau coup » à 0,04 (au lieu de 0,15), égalités en série 3 fois sur 4. Correctif du 4 novembre au soir : « chaud is not defined » en plein match (erreur introduite avec les chants pendant le match), et le niveau officiel jamais affiché sur la carte d'un autre joueur (`classements` non importé) ; vérification faite avec ESLint (règle no-undef) sur tout `app/js`. Des chants plus présents pendant le match (4 novembre, demande du porteur du projet) : de temps en temps entre deux points (au moins 5 points d'écart, plus souvent quand ça chauffe), 7 secondes prises au hasard dans les chants de la pause et du début de match (`extraitMatch` dans `ambiance.js`), qui continuent sous l'échange et baissent sous les commentaires. La bronca (4 novembre, ElevenLabs Sound Effects) : sifflets et huées de tout le stade, plus forte que les anciennes huées, avec les gros sifflets (l'une puis l'autre ; `public_bronca_01` et `_02`) ; moins rare : 1 fois sur 4 après un « Ooh » du public, au plus toutes les 30 minutes au lieu de 12 heures, dès le premier match). Réplique de Roland « Il l'attendait dans le zig, il lui a mis dans le zag ! » (lecture réussie, 4 novembre). 12 nouvelles répliques d'ambiance (4 novembre, choisies par le porteur du projet ; « avant_ambiance » : 7 de Roland, 5 de Monique), dites avant les grands matchs et, une fois sur deux, au début d'un match ordinaire quand le stade chante. Le stade au début du match (4 novembre, ElevenLabs Music, sans instruments) : un chœur sans paroles ou une clameur avec claquements, l'un après l'autre, pendant la présentation d'un match ordinaire (6 fois sur 10 ; les grands matchs gardent leurs chants, les finales l'hymne). « Pour les vainqueurs » (Suno, forfait Pro du porteur du projet ; 4 novembre) : les 53 premières secondes, pendant la pause entre les sets, une fois sur deux quand un chant est joué (en alternance avec les chants « Hand-Slam » ; `stade_chant_04`). « Défense ! » (ElevenLabs, essai du 3 novembre, n° 2 choisi par le porteur du projet) quand je dois sauver une balle de set ou de match (une fois sur deux, une fois par set). « Po po po » mis de côté (mélodie de *Seven Nation Army*, protégée) : chercher un chant sur un air traditionnel pour la pause entre les sets. Partie 2 à venir : les huées, plus de sifflets et de « Allez ! » (enregistrements réels du porteur du projet, ou nouvel essai).
- **Faire revenir les joueurs** (6 novembre, question du porteur du projet : « le pierre-feuille-ciseaux peut lasser vite » ; *pour après la sortie*, gel des nouveautés à partir du 7 novembre). Les techniques des jeux qui fidélisent, appliquées à HandSlam :
  1. **Un rendez-vous chaque jour** : **fait le 7 novembre, visible seulement sur la version de test** (`apresSortie`, à ouvrir après l'accord de Google) : la série du match du jour mise en valeur (« 🔥 6 jours · encore 1 pour la Pluie de flammes » sous le match du jour, « 🔥 7 JOURS » au pied de ma carte, « 🔥 Série : 7 jours d'affilée ! » à la fin du match du jour) et trois paliers avec un trophée et un objet à gagner, pas dans la boutique (choix du porteur du projet) : 3 jours « Le rendez-vous » → poignet Braise ; 7 jours « Une semaine sans faute » → célébration « Pluie de flammes » ; 30 jours « Le feu sacré » → cadre de carte « Feu sacré » (des flammes dorées). Les défis du jour existent aussi déjà (3 par jour, avec un compte) ; des défis du jour aussi sans compte : écarté par le porteur du projet (7 novembre). Le projet de départ : le match du jour existe ; ajouter la **série de jours** (« 🔥 5 jours d'affilée » sur l'accueil et la carte, petit cadeau à 7 et 30 jours). *Priorité 1.*
  2. **Des missions courtes** (2 ou 3 par jour ou par semaine) : « gagne en ouvrant avec Ciseaux », « réussis un smash », « bats Rancune », « sauve une balle de set ». Font aussi découvrir l'appli. *Priorité 3.*
  3. **Jouer entre proches sans être connectés en même temps.** *Priorité 2.* **Le fantôme : version 1 faite le 6 novembre** (choix du porteur du projet), visible seulement sur la version de test jusqu'à la sortie (`fantomeVisible` dans `app/js/fantome.js`) : sur la page d'un ami, « 👻 Défier son fantôme », un bot qui joue comme lui d'après ses derniers matchs en ligne (son ouverture, ses réflexes après un point gagné, perdu ou une égalité, avec un peu de hasard ; au moins 3 matchs et 40 coups), en un set de 7 ; compte dans le total de matchs joués, mais ni dans le niveau, ni dans les duels, ni dans le classement ; bilan à part contre chaque fantôme. Version 2 (avec une étape SQL) : prévenir l'ami du résultat (« X a battu ton fantôme 7-5 »). Remarque du porteur du projet : jouer d'avance tous ses coups d'un set (une vingtaine avec les égalités), ce n'est plus le même jeu, puisqu'en direct on joue d'après les coups précédents ; ça peut avoir son intérêt, mais comme un autre mode. Pistes qui gardent le jeu de lecture : le **duel par correspondance** (chacun joue un coup quand il veut, une notification prévient l'autre, le match dure une journée ou deux, comme les échecs par correspondance) ; le **fantôme** (un bot qui imite les habitudes d'un ami, d'après son dossier, à défier quand on veut, l'ami voit ensuite le résultat).
  4. **Du nouveau régulièrement** : un bot de la semaine avec une manie à découvrir, des événements (Noël, « semaine des Ciseaux »), des saisons.
  5. **Se sentir progresser** : un bilan de la semaine (« ta prévisibilité est passée de 62 à 48 »), une énigme du jour (« ce bot a une habitude, trouve-la en un set »).
  6. **La personnalisation qui rend unique** (chants, broderie, comme pour Le Chiromancien) : piste pour les récompenses et une offre premium.
  7. **Des notifications rares et utiles** (« X t'a défié », « ta série se termine ce soir ») ; jamais de rappels à la chaîne.
  8. **Le partage** (la Une, la grille du match du jour) : déjà en place.
  À éviter : ce qui fait revenir par la frustration (coffres payants, peur de perdre, notifications en rafale), contraire à l'esprit de HandSlam. Mesurer avant de choisir : le parcours des nouveaux (étapes 58 et 59) dira si le problème est le premier match ou la lassitude après quelques jours.
- **Les objets du club** (9 novembre, choix du porteur du projet ; dans l'appli seulement, pas de produits dérivés pour l'instant) : **faits, visibles seulement sur la version de test** (`bientot` dans `catalogue.js` et `profil.js`). À la boutique : gant « Trois signes » (rare), gant Club HandSlam (le symbole de l'appli au milieu de la main, épique), chevalière HandSlam (rare), poignet Club (courant) ; étape 61 (hors de la vitrine du jour pour l'instant). Un trophée « Fondé en 2026 » : 50 matchs joués en 2026 → le poignet doré aux trois étoiles (ne se gagne plus après le 31 décembre). Puis les gants à un seul signe, à la place du « Trois signes » (retiré) : « Pierre », « Feuille », « Ciseaux » (rares, étape 62 ; le signe du gant ne dépend pas du signe que montre la main). Écartés : la bague « H », le fond Club HandSlam, le gant « Trois signes ». *À la sortie* (choix du porteur du projet, 9 novembre) : ils quittent la boutique et deviennent des **récompenses de fidélité**, comptées en **jours de jeu** (un jour où l'on joue au moins un match ; pas forcément d'affilée), tout le monde partant de zéro (le porteur du projet remet sa carte et celle de son testeur à zéro à la sortie). Paliers proposés : 3 jours → poignet Club ; 10 → un gant à un seul signe (au choix ?) ; 20 → célébration « Pluie de signes » (✊ ✋ ✌️ dorés, à faire) ; 30 → chevalière HandSlam ; 50 → cadre de carte « Club » (vert et or, à faire) ; 100 → gant Club HandSlam À faire alors : le compteur de jours de jeu, les trophées, une étape SQL qui les retire du catalogue de la boutique.
- **Le smash récupéré** (8 novembre, idée du porteur du projet ; *juste après l'accord de Google*) : dans un double smash (les deux joueurs smashent au même coup), le gagnant du point récupère son smash pour le reste du set ; le perdant l'a perdu. À trancher : double smash bloqué (égalité), les deux le perdent (comme aujourd'hui) ou le récupèrent. À faire : la règle dans `regles.js` (`peutSmasher`, `noterSmash`), une étape SQL pour les duels (le serveur vérifie le smash, étapes 52 et 54), le test de parité appli/serveur, un message « 💥 Smash récupéré ! » (et peut-être une réplique de Roland, à proposer).
- **Le Panthéon (Hall of Fame)** (8 novembre, idée du testeur Le Chiromancien, *gardée pour plus tard* par le porteur du projet) : entrée à 100 victoires, avec le pseudo, la main au moment de la 100e victoire et la date d'intronisation ; une cérémonie avec l'hymne (la main sous les projecteurs, Roland qui l'annonce) ; une galerie de plaques que tout le monde peut voir (étape SQL : la liste est partagée). Pistes : des plaques argent, or, diamant à 250, 500 et 1 000 victoires. À décider : quelles victoires comptent (toutes, avec un compte obligatoire, conseillé par Claude ; ou seulement les duels en ligne, vérifiés par le serveur) et le nom (« Le Panthéon du HandSlam » proposé).
- **Le replay, les temps forts** (6 novembre, idée du porteur du projet) : **essai fait le 6 novembre, visible seulement sur la version de test** (`app/js/replay.js`, `replayVisible`) : le moment du set pendant la pause (en solo), « ▶️ Les temps forts » sur l'écran de fin (3 actions : balle de match, balle de set ou de match sauvée, smash réussi, set, série de 5, point après 3 égalités) ; commentaires à choisir puis enregistrer. Le projet de départ : à la fin du match, un bouton « ▶️ Les temps forts » (jamais lancé tout seul, toujours passable) : les 3 moments clés (balle de set ou de match sauvée, smash, série de 5, remontée, point décisif ; déjà repérés par les commentateurs) rejoués au ralenti, avec le tableau d'affichage du moment, un bandeau « REPLAY » et une réplique de Roland ou Monique (une quinzaine de secondes en tout). Entre les sets : « le moment du set » (une action, pendant la pause ; court en duel, où la pause est chronométrée). Nouvelles répliques à proposer (« Revoyons ça… », « Regardez bien sa main… »). Plus tard : les temps forts en petite vidéo à partager, comme la Une. **La palette** (11 novembre, idée du porteur du projet, 4 verdicts, 5 coups et répliques validés) : après le dévoilement de chaque action, un encadré « La palette » montre les 5 coups d'avant et le point rejoué (bord jaune ou rouge : qui a gagné le coup), surligne le joueur dont l'habitude comptait (« Bambi joue souvent le même signe (6 fois sur 7) ») et donne le verdict de Monique, calculé avec les réflexes de « Lire l'adversaire » (`lecture-adversaire.js`) : **tactiquement pertinent** (le gagnant a joué le signe conseillé par la lecture de l'autre), **techniquement très propre** (le gagnant avait une habitude et l'a cassée), **mauvais choix** (le perdant a suivi son habitude), **le jeu n'était pas là** (rien à lire). Quand la palette suit, seul Roland parle avant (« Revoyons ça ! »), Monique donne le verdict. **Pas de palette sans sa voix** (décision du porteur du projet, 11 novembre) : elle n'apparaît que si la réplique du verdict est enregistrée ; en attendant, le replay reste comme avant.
- **Le tournoi en un point** (6 novembre, idée du porteur du projet ; *pour après la sortie*) : un tournoi à élimination directe où chaque tour se joue en **un point** (égalité : on rejoue) ; avant chaque tour, on voit l'historique des coups de son prochain adversaire aux tours précédents (on le lit en accéléré). Deux usages : dans la **carrière** (un par saison, à côté de la Coupe Monique-Latour, 32 ou 64 joueurs, son trophée ; finale **en un point elle aussi, jusqu'au bout** : la part de hasard fait la magie de ce tournoi, décision du porteur du projet), et **en ligne** dans les tournois, quand il y aura du monde (chaque tour se joue quand on veut : le format s'y prête sans être connectés en même temps ; à organiser avec les tournois). Réglages pour que la lecture compte plus que le hasard : le premier point gagné (les égalités font le suspense) ; donner aux bots une **manie d'ouverture** (aujourd'hui la plupart ouvrent au hasard). **Nom choisi : « Balle de match »** (6 novembre). **Commentaires** : ne pas répéter à chaque tour « Balle de match » ni « Silence, s'il vous plaît » (l'arbitre et les commentateurs, qui le disent avant une vraie balle de match, doivent se taire là-dessus dans ce tournoi) ; des répliques propres à ce format, variées (l'entrée dans le tableau, un tour passé, une égalité qui dure, la finale).
- **Nouvelles célébrations de fin de match** (idées du 21 octobre, *mises de côté*) : pluie de balles de tennis 🎾, roses sur le court 🌹, flashs des photographes 📸, bulles de champagne du podium 🍾, lancer de casquettes 🧢, pluie du signe gagnant ✊✋✌️, feuilles d'automne 🍂, avalanche de cailloux 🪨, pluie de croissants 🥐, couleurs de son drapeau, couronne qui se pose sur l'avatar 👑 ; saisonnières (citrouilles 🎃 à Halloween, flocons ❄️ en décembre, cœurs à la Saint-Valentin). À la boutique pour la plupart, quelques-unes gagnées avec un trophée.
- **Mode carrière contre les bots** — *fait (à valider)*, 22 octobre, sans étape SQL (idée du 3 octobre ; relancée pour le lancement : l'appli sera vide au début). Menu Jouer › « 🏅 Ma carrière », ouvert dès le départ. **5 circuits de 12 joueurs** (Amateur, Régional, National, Pro, Élite) : toi et 59 des 64 bots, rangés par niveau (les 49 bots qui ne jouaient qu'en ligne sont maintenant aussi dans l'appli, `AUTRES_BOTS` de `app/js/bots.js`, et jouent comme sur le serveur). Une **saison** : 11 journées, chacun rencontre une fois les 11 autres (un set de 11, tes adversaires du plus faible au plus fort), 2 points par victoire. **Places 1 à 8 : playoffs** (élimination directe, 2 sets gagnants) : le vainqueur monte ; le finaliste joue un **barrage** contre le gagnant du match pour le maintien du circuit du dessus. **Places 9 à 12 (sauf en Amateur) : le maintien à 4** : les vainqueurs des demi-finales restent, les deux perdants se rencontrent, le perdant descend, le gagnant joue un barrage contre le finaliste du circuit du dessous. Les matchs entre bots sont simulés selon leur niveau ; les autres circuits vivent aussi (montées et descentes de bots). Pas de limite de matchs par jour. Classement, tableau, palmarès ; gardée sur le téléphone seulement (pas sur le compte). Règles : `app/js/carriere-logique.js` (tests : `tests/carriere.test.js`). Ajouts du 22 octobre : « Mon calendrier » (les 11 journées, résultats, prochain match), classement en gras, palmarès de chaque saison (champion, finaliste, montées et descentes des 5 circuits). **Récompenses** (décisions du porteur du projet) : une **coupe par circuit** pour le vainqueur des playoffs (bronze, argent, or, cristal, et la Coupe HandSlam de l'Élite, en or avec diamants), un **bouclier** pour le 1er de la saison régulière, dans « Ma vitrine » (Ma carrière et Ma fiche ; en gris tant que pas gagnés ; dessins : `app/js/coupes.js`) ; trophée **« Champion de l'Élite »**, qui débloque le **gant de l'Élite** (noir, coutures d'or) ; **pas de jetons en plus** (la carrière est sur le téléphone : on pourrait tricher) ; pas de coupe sur la carte. **Coupe Monique-Latour** (décisions du 22 octobre : nom choisi par le porteur du projet, pas d'avance pour le « petit poucet ») : 64 joueurs toutes divisions confondues (toi et 63 bots, les bots hors carrière sont « invités »), tirage au sort intégral à chaque tour, 6 tours glissés dans la saison (après les journées 2, 4, 6, 8, 10 ; la finale après la 11e, avant les playoffs) ; un set de 11 jusqu'aux 8es, puis 2 sets gagnants ; éliminé, la coupe continue sans toi ; son trophée dans la vitrine (choix C : une coupe d'or sur un bouclier rubis entouré de lauriers, monogramme « ML »), son vainqueur au palmarès de chaque saison. **Récompenses de carrière** (22 octobre, tout validé par le porteur du projet ; dernier ajout prévu à la carrière) : famille de trophées « 🏅 Carrière » (`app/js/profil.js`, accordés par `titresCarriere`) : Promu → poignet bronze ; Joueur national → fond Tribunes ; Professionnel → geste « Brandir la coupe » ; Élite → cadre de carte Élite (or et noir) ; Vainqueur de la Coupe → motif de gant Lauriers ; Leader (1er d'une saison) → surnom « Le Patron » + « du Circuit » (voix du speaker à générer avec les autres surnoms) ; Champion de l'Élite → gant de l'Élite. Rien de tout ça ne s'achète. **Équilibrage de l'Amateur** (22 octobre, remarque du porteur du projet : « on gagne tous les matchs, c'est vite lassant ») : la saison de l'Amateur se joue en **un set de 7** ; en carrière seulement, les bots faibles sont **renforcés** (de temps en temps, ils contrent ton signe préféré sur tes 6 derniers coups : 25 % des coups sous le niveau 1 000, 12 % sous 1 150, rien au-dessus ; `renfort` et `coupCarriere`). Mesuré contre les joueurs types : un joueur qui lit bien son adversaire gagne environ 71 % de ses matchs d'Amateur au lieu de 95 %, un joueur à réflexes 73 % au lieu de 84 %. Les matchs simulés entre bots ne changent pas : la hiérarchie des circuits reste la même. **Marquer le coup** (23 octobre, demande du porteur du projet) : avant un match décisif (quarts, demies et finale des playoffs et de la coupe, maintien, barrages), un **écran d'enjeu** en grand (« FINALE — Gagne, et tu montes en Circuit Régional ! », avec le speaker pour les quarts, demies et finales) ; après un titre (playoffs ou Coupe Monique-Latour), une **cérémonie** : la coupe qui arrive en tournant dans des rayons de lumière, « CHAMPION ! », confettis, ovation et « Mesdames et messieurs… votre champion ! ». **L'élimination** (23 octobre, demande du porteur du projet) : après une défaite dans un match décisif (playoffs, quarts et plus de la coupe, maintien, barrages), un écran sobre : la coupe en gris, « ÉLIMINÉ » (ou « Finale perdue », « Relégué », « Barrage perdu ») et ce que ça veut dire (« Tu restes en Circuit Amateur : rendez-vous la saison prochaine ! »), avec un « ohhh » déçu du public. **La page en onglets** (23 octobre, demande du porteur du projet : tout aligné, pas lisible) : en arrivant, seulement l'essentiel (le prochain match, ma place, où j'en suis en coupe, le bouton Jouer) ; le reste dans 4 onglets fermés au départ : 📊 Classement (et le tableau des playoffs), 📅 Calendrier, 🏆 Coupe, 🏅 Palmarès (vitrine, palmarès, règles, recommencer). **L'Amateur en poules** (22 octobre, demande du porteur du projet : 11 matchs contre des joueurs aussi faibles, trop long) : **2 poules de 6** (réparties en serpentin selon le niveau), **5 journées** en un set de 7, puis les **4 premiers de chaque poule en quarts croisés** (1er A – 4e B, 2e B – 3e A, 1er B – 4e A, 2e A – 3e B), puis demies et finale ; pas de maintien en Amateur ; la coupe y joue un tour après chaque journée (la finale avec la demie). Une saison d'Amateur commencée en 11 journées repart en poules (`migrerCarriere`). **L'Amateur et le Régional** (24 octobre, demande du porteur du projet ; le National, le Pro et l'Élite ne changent pas) : le Régional passe à **16 joueurs en 2 poules de 8** (7 journées), les 4 premiers de chaque poule en quarts croisés ; les circuits font 12, 16, 12, 12, 12 (64 places : toi et 63 bots ; une carrière déjà commencée complète son Régional à la saison suivante, `ajusterTailles`). Entre l'Amateur et le Régional : **les 2 finalistes de l'Amateur montent** ; les 2 perdants des demies jouent le **barrage des demi-finalistes**, le gagnant joue un barrage d'accession contre le barragiste du Régional. En bas du Régional (confirmé par le porteur du projet) : les deux **8es descendent** ; les deux **7es** jouent un match pour le maintien, le perdant est le barragiste. Le vainqueur du Régional monte, son finaliste joue le barrage du National (comme avant). **Après l'audit du 22 octobre** : la carrière est gardée dans la fiche (donc sur le compte, plus seulement sur le téléphone ; le détail des circuits n'est gardé que pour les 10 dernières saisons, la fiche en ligne étant limitée) ; le menu s'appelle « 🏅 Carrière solo » (le porteur du projet garde les matchs en face à face en tête du menu) ; le HandSlam Open (tournoi d'entraînement) est caché avec la version de lancement, la carrière le remplace. **La fiche d'un joueur hors match** (24 octobre, demande du porteur du projet) : en touchant le nom d'un bot dans la carrière (classement, calendrier), dans « Derniers matchs » ou depuis l'entraînement, sa fiche s'ouvre avec notre face-à-face, son dossier et **l'historique des mains** : mes **10 derniers matchs** contre lui, coup par coup, set par set (gardés sur le téléphone seulement, à partir de cette version ; `app/js/historique-mains.js`). Pour un joueur en ligne (fiche ouverte depuis « Derniers matchs » ou depuis un ami) : son dossier et l'historique en 2 onglets, « Contre toi » (nos 10 derniers duels) et « Tous ses matchs » (ses 10 derniers matchs en ligne, sans le nom de ses adversaires, lus avec l'étape 32 ; sans étape SQL). Les matchs entre bots étant simulés, il n'y a pas de « Tous ses matchs » pour un bot. **Nouveaux noms** (24 octobre, demande du porteur du projet) : le Régional s'appelle **Circuit Future** et le National **Circuit Challenger** (Amateur, Future, Challenger, Pro, Élite ; le trophée « Joueur national » devient « Joueur Challenger »). Seuls les noms affichés changent : les carrières déjà commencées les prennent d'elles-mêmes. **Les playoffs façon Top 14** (25 octobre, demande du porteur du projet) : au Challenger, au Pro et à l'Élite, **6 qualifiés** au lieu de 8 : les 1er et 2e vont directement en demi-finales ; les 3e à 6e jouent les quarts (3e – 6e, 4e – 5e) ; en demies, 1er – vainqueur de 4e-5e, 2e – vainqueur de 3e-6e. **Montées et descentes** (25 octobre, demande du porteur du projet) : partout, **les 2 finalistes montent** ; les 2 perdants des demies jouent le **match pour la 3e place** (nouveau nom du « barrage des demi-finalistes »), le 3e joue un barrage d'accession contre le barragiste du circuit du dessus (à l'Élite, pas de 3e place). En bas du Challenger, du Pro et de l'Élite : **11e et 12e descendent, le 10e joue le barrage** ; les 7e à 9e n'ont rien à jouer (le maintien à 4 disparaît). Le Future suit aussi (ses 2 finalistes montent, son 3e en barrage contre le 10e du Challenger) ; son bas ne change pas. Les saisons commencées avant cette version se finissent avec l'ancienne formule (`C.formule`). Pistes : répliques de Roland et Monique propres à la carrière.
- Applaudissements à l'entrée des joueurs : à garder ou à retirer.
- **Dossier de l'adversaire** — *fait (à valider)*, étape 32 (décision du 8 octobre, option B) : avant chaque match, l'écran de présentation montre « 📁 Son dossier » : répartition de ses signes, son premier coup favori, ses réflexes (après un point gagné ou perdu, boucle, copie…). Joueur en ligne (humain ou bot du serveur) : d'après ses 50 derniers matchs en ligne ; bot d'entraînement : d'après mes matchs contre lui. Pas d'option pour cacher son dossier ; pendant un match officiel, « Lire l'adversaire » reste caché. Aussi dans Entraînement : toucher un bot affiche « 📁 Son dossier » (bilan contre lui + habitudes). Les matchs joués avant le 8 octobre ne comptent pas (les compteurs n'existaient pas). Plus tard : le dossier depuis la fiche d'un ami.
- **64 bots en ligne** — *fait (à valider)*, étape 33 (8 octobre) : 32 nouveaux bots, 8 par tranche de niveau — débutants : Doudou, Chamalou, Biscotte, Petit Scarabée, Guimauve, Croquette, Brindille, Toupie ; moyens : Zigzag, Galet, Pivert, Ricochet, Sardine, Pistache, Lasso, Moustique ; forts : Scorpion, Vautour, Mirage, Sablier, Faucon, Typhon, La Sorcière, Le Notaire ; redoutables : Le Devin, Le Baron, Minotaure, La Comtesse, Le Pharaon, Hydre, Big Bang, La Reine Mère. Une salle de 64 se complète avec 63 bots différents. L'entraînement garde ses 15 bots.
- **Son à la carte** — *fait (à valider)*, 8 octobre : dans Options › Le son, couper seulement les commentaires (Roland, Monique, la journaliste) ou seulement les bruitages et le public ; le bouton 🔊 coupe tout ; l'arbitre parle tant que le son est allumé.
- **Les enjeux entre proches** (idée du 8 octobre) : pour que les défis entre amis, en couple, en famille ou au bureau aient du piquant.
  - **Défi avec enjeu** — *fait (à valider)*, étape 34 (8 octobre) : dans « Défier un joueur », la case « 🎯 Mettre un enjeu (entre amis) » ; texte libre de 60 caractères au plus, avec 4 exemples à toucher. Seulement entre amis, ni argent ni gros mots (vérifié par l'appli et par le serveur). L'ami voit l'enjeu et touche « Accepter le défi et l'enjeu ». L'enjeu est rappelé avant le match, et le perdant est annoncé à la fin (« C'est Benji qui s'y colle ! »). Plus tard : sur la Une.
  - **Championnat du cercle** — *fait (à valider)*, étape 35 (9 octobre ; décisions : récompense 1A, tout membre peut l'organiser, égalités confirmées) : dans un cercle, « Organiser un tournoi du cercle » › Type « Championnat » ; formule aller simple ou aller-retour, points par set, format, durée (3 jours, 1 semaine, 2 semaines), enjeu facultatif. De 3 à 10 joueurs ; tous les matchs se jouent quand on veut pendant la période. Classement (2 points par victoire ; égalité : match direct, puis sets gagnés, puis points gagnés) ; à la fin, le champion gagne le trophée « Champion du cercle » et 🏆 à côté de son nom dans le cercle jusqu'au championnat suivant ; le dernier est désigné pour l'enjeu. **Chaque semaine** — *fait (à valider)*, étape 36 (9 octobre) : choix « Répétition : une seule fois / chaque semaine » ; chaque édition du lundi 12 h au dimanche 22 h (Paris), départ automatique à 3 joueurs ou plus (sinon reporté d'une semaine), édition suivante créée à la fin avec les mêmes réglages et les mêmes joueurs (désinscription possible jusqu'au lundi 12 h), palmarès de la série, bouton « Arrêter la répétition » (organisateur ou responsable) ; la série s'arrête aussi après une semaine sans aucun match joué. Pistes : notification à la fin de la semaine (champion et gage), Une de « L'Écho du HandSlam ».
  - **Idée de départ du championnat de la semaine** : un mini-championnat entre les membres inscrits, en **matchs aller-retour**, réglé **en début de semaine** par les membres (participants, format, enjeu facultatif : « le dernier ramène les chocolatines lundi »). Classement de la semaine, perdant annoncé à tout le cercle le dimanche soir.
  - Garde-fous prévus : texte libre visible seulement par les amis concernés ou les membres du cercle (jamais avec des inconnus), court (~60 caractères), filtre des gros mots et de l'argent (« € », « euros » : des gages, pas des paris), bouton « Signaler », le responsable peut effacer l'enjeu du cercle. L'enjeu repose sur l'honneur : l'appli annonce, elle ne vérifie pas.
  - Décisions du 8 octobre pour le championnat : réglé par le **responsable du cercle** (participants, formule : aller-retour ou aller simple, format des matchs, par exemple un set de 7, enjeu facultatif) ; **2 points par victoire** ; égalité départagée par la **confrontation directe**, puis le **nombre de sets gagnés** (à confirmer) ; match non joué à la fin de la semaine : **gagné par celui qui a essayé de le jouer**, **perdu pour les deux** si personne n'a essayé.
- **Rendez-vous des défis** — *fait (à valider)*, étape 37 (10 octobre) : accepter un défi n'impose plus de jouer tout de suite (l'ami n'était plus là et perdait par forfait). Celui qui accepte entre dans une salle d'attente ; l'autre reçoit la notification « accepté » ; le match démarre dès que les deux sont là. On peut quitter la salle et revenir (« Défis acceptés » › Rejoindre, aussi en haut du menu Jouer). Annulé sans vainqueur au bout de 24 heures (choix B) ; l'un ou l'autre peut annuler avant. Même chose pour les défis par lien. Pendant le match, rien ne change (absent 60 secondes : forfait).
- **Qui est en ligne** — *fait (à valider)*, étape 39 (10 octobre, choix A + option) : point vert « En ligne » ou orange « En match » à côté des amis (Défier un ami, Mes amis, page d'un ami) et des membres d'un cercle ; amis en ligne en premier. Visible seulement des amis et des membres d'un même cercle ; pas de « vu il y a… ». Option « Montrer… quand je suis en ligne » dans Options › Confidentialité.
- **Se retrouver pour un défi** — *fait (à valider)*, 10 octobre : fenêtre « ⚔️ X te défie ! » à l'ouverture de l'appli (accepter, refuser, plus tard) ; fenêtre « ✅ X a accepté ton défi ! » ou « ⏳ X t'attend ! » pour rejoindre la salle d'attente ; notification « ⏳ X t'attend ! » quand l'autre est dans la salle d'attente (étape 40, au plus toutes les 10 minutes) ; dans la salle d'attente, bouton pour activer les notifications.
- **Correction des tournois automatiques** — *fait (à valider)*, étape 41 (11 octobre) : un inscrit voyait « Lancer le tournoi » et « Annuler le tournoi » sur le Grand Chelem (et pouvait vraiment l'annuler pour tout le monde, sans remboursement des entrées). Ces boutons disparaissent des tournois automatiques (Grand Chelem, freeroll, Sit & Go), qui partent tout seuls ; la ligne d'état affiche l'heure de départ au lieu de « de 3 à 32 ». Corrigé au passage : pour un tournoi ou un championnat sans créateur, la vérification laissait passer n'importe qui.
- **Correction des salles de Sit & Go** — *fait (à valider)*, étape 42 (12 octobre) : « Entrer » dans un Sit & Go de 64 joueurs à 1 000 jetons affichait « duplicate key… » (le serveur prenait le Grand Chelem pour une salle de Sit & Go ; de même, le freeroll pour un Sit & Go de 64 sans mise).
- **Compteur de visites** — *fait (à valider)*, étape 43 (12 octobre, choix 1 : compteur maison plutôt qu'un service extérieur) : une ouverture par jour et par téléphone, sans identifiant ; totaux par jour et par origine (site, appli Android, appli installée), avec les nouveaux visiteurs. Mentions légales et déclaration Google Play (finalité « Analyse ») mises à jour. Lecture : `select * from visites order by jour desc, origine limit 60;`
- **Audit de l'interface** (10 octobre) — préconisations : A. une seule fenêtre « Défier X » (*fait, à valider*) ; B. onglet « 👥 Amis » à la place de « Cercles » (invitations, amis, cercles, classement replié en bas) (*fait, à valider*) ; C. un seul bloc « Mes défis » (*fait, à valider*) ; D. « Ma fiche » en 3 sous-onglets (Ma carte, Stats, Palmarès), « Mon compte » dans Options une fois connecté (*fait, à valider*) ; E. un seul nom « Défier un ami », « Points par set » dans Entraînement (*fait, à valider*).
- **Réflexion sur la lassitude** (10 octobre, *rien de décidé*) : le chifoumi lasse au bout de 2 ou 3 parties (peu de profondeur). Piste notée : un mode « Chifoumi à cartes » (main limitée par set, par ex. 4 de chaque signe, cartes jouées perdues, un ou deux jokers) pour ajouter planification et variété ; le mode carrière irait dans le même sens. À regarder d'abord : combien de parties font les testeurs, et s'ils reviennent.
- **Mode Aventure** (idée du 13 octobre ; **projet à part, hors de l'appli**, décision du 13 octobre : trop différent du ton « simulation sportive » de HandSlam, peut-être jamais ajouté) : le Monde 1 est programmé en pixel art sur la branche `aventure-experimentale`, jouable à l'adresse https://handslam.fr/aventure/aventure.html (aucun lien depuis l'appli). un mode solo façon RPG, 5 ou 6 mondes d'adversaires de plus en plus forts jusqu'à un boss, avec vie, force qui grandit à chaque victoire et pouvoirs (loupe, bouclier, coup double, potion). Monique Latour en mentore qui ouvre l'aventure et donne les missions. Scénario du Monde 1 (la Forêt des Ombres) : [`aventure-monde-1.md`](aventure-monde-1.md). Dessins en pixel art à prévoir à part.
- **Un autre jeu sur la même recette** (idée du 10 octobre, *pour plus tard*) : les **tirs au but** ⚽ (tireur : gauche, centre ou droite ; gardien : plonger d'un côté ; rôles alternés, mort subite). Idée partagée par le porteur du projet. Même fonctionnement que HandSlam (3 choix en même temps, lire l'adversaire), public plus large ; on réutiliserait sets, tournois, cercles, défis, enjeux, dossier de l'adversaire, commentateurs. Autres pistes notées : duel de cowboys (recharger, tirer, se protéger), mourre ; le 27 novembre : pair ou impair, le service au tennis, partager ou voler (dilemme du prisonnier). Les tirs au but restent la piste conseillée. Mis de côté le 27 novembre : on finit HandSlam d'abord.
- **Une appli de pétanque** (27 novembre, question du porteur du projet : quel jeu universel ou populaire en appli ? *pour plus tard*, après HandSlam) : connue de tous, peu d'applis de qualité, et la recette HandSlam s'y prête (commentateurs à l'accent du Sud, bots à forte personnalité : le pointeur méticuleux, le tireur fanfaron, le papy qui mesure avec son pied ; parties courtes en 13 points, tournois, fanny). Le geste au doigt : doser la force, pointer ou tirer. Autres pistes comparées : le Yams (le plus sûr, parties à tour de rôle), la belote (gros public, mais déjà très occupée), les petits chevaux (trop de hasard).
- **Le verdict de Monique** (20 octobre, *en attente des phrases du porteur du projet*) : en duel entre humains, la phrase de Monique sur La Une n'avait été entendue que par un des deux joueurs. Solution retenue (A) : un verdict d'après-match, le même sur les deux téléphones, prononcé après « Jeu, set et match » et repris sur La Une. Brouillon des phrases : [`verdicts-monique-brouillon.md`](verdicts-monique-brouillon.md).
- **Commentaires différents en duel** (constaté le 17 octobre, *rien de fait, décision : on laisse pour l'instant*) : en duel entre deux humains, chaque téléphone tire ses phrases au hasard de son côté, chacun se voit en jaune, certaines phrases sont personnelles (« tu… ») et l'historique des phrases déjà dites est propre à chaque téléphone ; les deux joueurs n'entendent donc pas les mêmes commentaires. Piste si on veut corriger : tirer les phrases avec le même hasard des deux côtés (calculé à partir du duel et du numéro du coup), pas de phrases personnelles en duel, et des couleurs ou surnoms identiques pour les deux.
- **Bouton « Bloquer ce joueur »** (8 octobre) : empêcher un joueur précis de vous défier ou de vous envoyer des messages rapides. Apprécié par Google Play (questionnaire de classification : réponse « Non » pour l'instant, à passer à « Oui » ensuite).
- **Numéros des bots** : dans « Derniers matchs », ne plus afficher le #numéro des bots en ligne (« Shuriken 🤖 » au lieu de « Shuriken 🤖#8955 »). Proposé le 8 octobre.

## Annexe : sons du court
Les sons se créent avec ElevenLabs (Sound Effects) **sur un ordinateur** (le site ne génère pas les sons depuis le téléphone). Fichiers à déposer dans `app/audio/` (voir `app/audio/LISEZMOI.md`) ; sans fichier, l'appli utilise un son fabriqué ou rien. Texte à donner à ElevenLabs :

| Fichier | Quand | Durée | Texte pour ElevenLabs |
|---|---|---|---|
| raquette_01 à 04 | chaque coup | 1 s | Single tennis ball hit with a racket, crisp pop, close-up, no crowd |
| public_fond_01 | fond, en boucle | 30 s | Tennis stadium crowd ambience, quiet murmurs, soft whispers, calm, seamless loop |
| public_tension_01 | balles de set et de match | 6 s | Tennis crowd murmuring nervously, rising tension, buzzing anticipation |
| public_ooh_01 | point disputé | 2 s | Tennis crowd "ooh" reaction to a near miss |
| public_point_01 | point gagné | 3 s | Polite tennis applause, short |
| public_clameur_01 | point spectaculaire | 3 s | Tennis crowd cheering burst after a great point |
| public_set_01 | fin de set | 5 s | Warm tennis crowd applause with a few cheers |
| public_ovation_01 | fin de match | 8 s | Standing ovation in a tennis stadium, loud cheers and whistles |
| public_allez_01 à 03 | réaction après un point (série qui se construit, de temps en temps) | 1,5 à 2 s | A single French spectator shouting "Allez !" … / A few French tennis fans chanting "Allez, allez, allez !" |
| public_oh_decu_01, 02 | une série de 4 points ou plus vient d'être brisée | 2 s | Tennis crowd disappointed groan "ohhh", falling tone / crowd sighing "aww" |
| public_bravo_01, 02 | point arraché après des égalités | 2 à 2,5 s | A French tennis spectator shouting "Bravo !" followed by a few claps |
| public_brouhaha_01, 02 | de temps en temps entre deux points | 4 s | Tennis crowd chatter swelling briefly after a point then settling down |
