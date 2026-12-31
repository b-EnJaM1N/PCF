# HandSlam sur itch.io

Préparé le 31 décembre (proposition, à valider par le porteur du projet avant toute mise en ligne).

## Le principe

- itch.io affiche le jeu dans sa page grâce au petit fichier `handslam-itch.zip` (une seule page, `lanceur/index.html`).
- Cette page **ouvre le vrai site handslam.fr** à l'intérieur : le jeu sur itch.io est donc toujours à jour, rien à renvoyer quand l'appli change.
- Gratuit, sans exclusivité : handslam.fr et le Play Store restent comme ils sont.

## Les réglages, dans l'ordre de la page « Create new project »

| Champ | Ce qu'on met |
|---|---|
| Title | HandSlam |
| Project URL | handslam |
| Short description or tagline | Rock Paper Scissors played like a real sport. Can you read your opponent? |
| Classification | Games |
| Kind of project | HTML |
| Release status | Released |
| Pricing | No payments |
| Uploads | `handslam-itch.zip`, puis cocher « This file will be played in the browser » |
| Embed options | Embed in page ; taille 412 × 780 ; cocher « Mobile friendly » (orientation : Portrait) et « Fullscreen button » |
| Description | le texte anglais ci-dessous (le texte français peut suivre en dessous) |
| Genre | Strategy |
| Tags | rock-paper-scissors, multiplayer, sports, casual, strategy, 2d, singleplayer, short |
| App store links | Google Play : https://play.google.com/store/apps/details?id=fr.handslam.app |
| Community | Comments |
| Visibility | Draft pour vérifier, puis Public |
| Cover image | `couverture-630x500.png` |
| Screenshots | les captures de `docs/play-store/en/` (et `docs/play-store/` en français) |

## Description (anglais)

**You think Rock Paper Scissors is just luck? Think again.**

Nobody really plays at random. We repeat the sign that just won, switch after a loss, have a favourite sign… Without knowing it, everyone leaves clues. In HandSlam, reading those reflexes becomes an art. And watch out: your opponent is reading you too.

**A real match**
- Sets of 11 points, set points and match points, an umpire and two commentators who don't let anything slide.
- A roaring stadium, fan chants and boos.
- 8 seconds to pick your throw: enough time to think, not enough to hesitate.
- After every match, your own front page in the newspaper, ready to share.

**Read your opponent**
- Before each match, their scouting report: favourite signs and reflexes.
- The game also tells you when *you* are becoming predictable.

**Play your way**
- A solo career: 5 tours, 64 bots with their own personality, seasons, playoffs and cups.
- The match of the day: the same challenge for everyone, one try only.
- **Challenge a friend with a link: they play right away, no account needed.**

Free, no download, plays on phone and computer. Also on Google Play.

## Description (français)

**Tu crois que pierre-feuille-ciseaux, c'est du hasard ? Détrompe-toi.**

Personne ne joue vraiment au hasard. On rejoue le signe qui vient de gagner, on change après une défaite, on a son signe fétiche… Sans le savoir, chacun laisse des indices. Sur HandSlam, deviner ces réflexes devient un art. Et méfie-toi : ton adversaire te lit aussi.

**Un vrai match**
- Des sets de 11 points, des balles de set et de match, un arbitre et deux commentateurs qui ne laissent rien passer.
- Un stade en délire, des chants de supporters et des huées.
- 8 secondes pour choisir ton coup : de quoi réfléchir, pas de quoi hésiter.
- À la fin de chaque match, ta Une du journal, à partager.

**Lis ton adversaire**
- Avant chaque match, son dossier : ses signes préférés et ses réflexes.
- Le jeu te dit aussi quand c'est *toi* qui deviens prévisible.

**Joue comme tu veux**
- Une carrière solo : 5 circuits, 64 bots avec chacun sa personnalité, saisons, play-offs et coupes.
- Le match du jour : le même défi pour tous, un seul essai.
- **Défie un ami avec un lien : il joue tout de suite, sans créer de compte.**

Gratuit, sans téléchargement, sur téléphone et ordinateur. Aussi sur Google Play.

## L'en-tête et les couleurs de la page (« Edit theme »)

- Banner : `entete-960x240.png` (les trois mains et le titre).
- Hide game title : coché (le titre est déjà dans l'en-tête).
- Couleurs : BG `#0B3524`, BG2 `#123F2B`, Text `#F2F5F1`, Link `#E9C46A`, Button `#E9C46A`.
