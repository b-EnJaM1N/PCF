// Les répliques des voix (texte validé : docs/script-v2-brouillon.md, version 6).
//
// Chaque entrée : { r, t, f?, clin?, si?, signe? }
//   r     : qui parle — "c" le commentateur, "d" la commentatrice
//   t     : le texte ; ou un tableau de 3 textes, un par signe [Pierre, Ciseaux, Feuille] (ordre de regles.js)
//   f     : la version quand le joueur dont on parle est une joueuse (même forme que t)
//   clin  : "sport" ou "cine" — clin d'œil, tiré plus rarement
//   si    : condition — "onze_zero", "serie6", "trois_zero", "cinq_egalites", "balle_match", "balle_contre", "un_partout", "finale"
//   quand : "set" ou "match" — dit seulement sur une balle de set, ou seulement sur une balle de match
//   seul  : jeu de mots sur un signe — dit seulement si le joueur vient de jouer ce signe (0 Pierre, 1 Ciseaux, 2 Feuille)
//   signe : pour les textes par signe, le signe de qui — "moi" (défaut) ou "adv"
//   gagnantSet : (replay) seulement sur un point du gagnant du set (ou du match, aux temps forts) : elle laisse croire que le point a
//            tout changé (21 novembre, choix du porteur du projet)
//   signes : (replay) seulement si l'historique le confirme, pour le joueur dont on parle — "meme" (il a rejoué son signe du coup
//            d'avant), "change" (il en a changé), "trois" (trois fois de suite le même), "alterne" (deux signes en alternance avant)
//
// Le moteur (annonces.js) choisit la réplique ; script.js en fait des fichiers audio nommés
// qui_moment_NN (+ _pierre / _ciseaux / _feuille pour les signes, + _f pour la version au féminin).

// ---------------------------------------------------------------- les moments du match
export const MOMENTS = {
  craquage: [
    { r: "c", t: "Il est en train de craquer sous la pression !", f: "Elle est en train de craquer sous la pression !" },
    { r: "c", t: "Il avait le set au bout des doigts… et il l'a laissé filer !", f: "Elle avait le set au bout des doigts… et elle l'a laissé filer !", quand: "set" },
    { r: "c", t: "Chute à l'avant ! Il avait le set en poche !", f: "Chute à l'avant ! Elle avait le set en poche !", clin: "sport", quand: "set" },
    { r: "c", t: "Coiffé sur le poteau !", f: "Coiffée sur le poteau !", clin: "sport" },
    { r: "c", t: "Il enfourche la dernière porte !", f: "Elle enfourche la dernière porte !", clin: "sport" },
    { r: "c", t: "J'ai glissé, chef !", clin: "cine", retiree: true },   // (retirée le 16 novembre, demande du porteur du projet)
    { r: "d", t: "Oh… la main a tremblé." },
    { r: "d", t: "Elle était là, cette balle. Juste là." },
    { r: "d", t: "La tête a dit Pierre. Le cœur a dit Feuille. Le cœur a tort, en général." },
    { r: "d", t: "Quand l'enjeu monte, la lucidité s'en va. Chez certains." },
    { r: "d", t: "Quel mental de chips.", clin: "sport" },
    { r: "d", t: "Il a vu la ligne d'arrivée. Et il a freiné. Fascinant.", f: "Elle a vu la ligne d'arrivée. Et elle a freiné. Fascinant." },
    { r: "d", t: "Il ne faut jamais vendre la Feuille avant de l'avoir jouée." },
    { r: "c", t: "Il avait le match au bout des doigts… et il l'a laissé filer !", f: "Elle avait le match au bout des doigts… et elle l'a laissé filer !", quand: "match" },
    { r: "c", t: "Chute à l'avant ! Il avait le match en poche !", f: "Chute à l'avant ! Elle avait le match en poche !", clin: "sport", quand: "match" },
    { r: "c", t: "Oh non, pas ça ! Pas aujourd'hui ! Pas comme ça ! Pas après tout ce que tu as fait…", quand: "match" },
    // (banque de commentaires du porteur du projet, branchée le 1er novembre : docs/repliques-banque-brouillon.md)
    { r: "c", t: "Attaque audacieuse… et riposte de maître !", clin: "sport" },
    { r: "c", t: "Erreur tactique ! Il a perdu la main !", f: "Erreur tactique ! Elle a perdu la main !", clin: "sport" },
    { r: "d", t: "L'estocade ? Non : cueilli sur la riposte.", f: "L'estocade ? Non : cueillie sur la riposte.", clin: "sport" },
    { r: "c", t: "Oh non… Il a tremblé au pire moment !", f: "Oh non… Elle a tremblé au pire moment !" },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "d", t: "La main a tremblé." },
    { r: "c", t: "Aïe ! Il se prend les pieds dans le tapis, là !", f: "Aïe ! Elle se prend les pieds dans le tapis, là !" },   // (17 novembre, écrite par le porteur du projet)
    { r: "d", t: "L'enjeu le paralyse. Ça se voit d'ici.", f: "L'enjeu la paralyse. Ça se voit d'ici." },
    { r: "d", t: "Tout était bien… sauf le dernier geste." },
    { r: "d", t: "Le bras a tremblé au moment de conclure." },   // (18 novembre, gros lot 2, choisie par le porteur du projet)
    { r: "c", t: "Oula, il avait le set dans les mains !", f: "Oula, elle avait le set dans les mains !", quand: "set" },
    { r: "c", t: "Il vendange une deuxième occasion de conclure !", f: "Elle vendange une deuxième occasion de conclure !", quand: "set", si: "deuxieme_balle" },   // (5 décembre, écrite par le porteur du projet)
    { r: "d", t: "Encore une occasion vendangée.", quand: "set", si: "deuxieme_balle" },   // (5 décembre, écrite par le porteur du projet)
    { r: "c", t: "He chokes, he chokes!", f: "She chokes, she chokes!", en: true, quand: "match" },   // (22 décembre, en anglais seulement : liste du porteur du projet)
    { r: "d", t: "Worst moment for the worst decision.", en: true, quand: "match" },
  ],
  // Une balle de match sauvée, ou le point qui donne le titre : la main entre dans la légende.
  main_legendaire: [
    { r: "c", t: "La main du siècle !" },
    { r: "c", t: "Une main pour l'histoire !" },
    { r: "c", t: "La main du destin !" },
    { r: "c", t: "Une main qui entre dans la légende !" },
    { r: "c", t: "Arrêtez tout ! Nous venons d'assister à un moment d'histoire !" },
    { r: "c", t: "On pourra parler de cette main pendant des années !" },
    { r: "c", t: "Mesdames et mesdames… quelle main !" },
    { r: "c", t: "Dans cinquante ans, on racontera encore cette main !" },
    { r: "d", t: "Je note l'heure. Pour les archives." },
    { r: "d", t: "Dinguerie ! Comme disent les jeunes." },
    { r: "d", t: "C'est un vrai banger. Comme disent les jeunes." },
    { r: "c", t: "On a assisté à quelque chose d'unique !" },   // (18 novembre, gros lot 2, choisie par le porteur du projet)
    { r: "c", t: "Oh, la main du siècle, peut-être même du millénaire !" },
  ],
  balle_sauvee: [
    { r: "c", t: "Sauvée ! Quel sang-froid !" },
    { r: "c", t: "Pas aujourd'hui ! Pas comme ça ! Pas après tout ce que tu as fait…", retiree: true },   // déplacée : balle de match ratée (craquage)
    { r: "c", t: "Il refuse de mourir ! Encore en vie ! Toujours en vie !", f: "Elle refuse de mourir ! Encore en vie ! Toujours en vie !" },
    { r: "c", t: ["Sauvé par le gong ! Enfin… par la Pierre !", "Sauvé par le gong ! Enfin… par les Ciseaux !", "Sauvé par le gong ! Enfin… par la Feuille !"],
      f: ["Sauvée par le gong ! Enfin… par la Pierre !", "Sauvée par le gong ! Enfin… par les Ciseaux !", "Sauvée par le gong ! Enfin… par la Feuille !"], clin: "sport" },
    { r: "c", t: "Il était dans les cordes, et il en sort !", f: "Elle était dans les cordes, et elle en sort !", clin: "sport" },
    { r: "c", t: ["Parade réflexe ! Il a vu la Pierre arriver !", "Parade réflexe ! Il a vu les Ciseaux arriver !", "Parade réflexe ! Il a vu la Feuille arriver !"],
      f: ["Parade réflexe ! Elle a vu la Pierre arriver !", "Parade réflexe ! Elle a vu les Ciseaux arriver !", "Parade réflexe ! Elle a vu la Feuille arriver !"], clin: "sport", signe: "adv" },
    { r: "d", t: "Glacial. Absolument glacial. J'approuve." },
    { r: "d", t: "Tout le monde la voyait perdue. Sauf lui. C'est touchant.", f: "Tout le monde la voyait perdue. Sauf elle. C'est touchant." },
    { r: "d", t: "Des nerfs d'acier. Ou aucune conscience du danger. On ne saura jamais." },
    { r: "c", t: "Madame, vous n'auriez pas fait mieux ! Enfin… sauf en 1997 !" },
    { r: "c", t: "Vous ne passerez pas !", clin: "cine" },
    // (banque de commentaires du porteur du projet, branchée le 1er novembre : docs/repliques-banque-brouillon.md)
    { r: "c", t: "Une riposte fulgurante, aucune chance pour son adversaire !", clin: "sport" },
    { r: "c", t: "Oh, il n'est pas mort ! Il n'est pas mort !", f: "Oh, elle n'est pas morte ! Elle n'est pas morte !" },   // (16 novembre, choisie par le porteur du projet)
    { r: "c", t: "Ah ! Il ressuscite ! Le public n'en revient pas !", f: "Ah ! Elle ressuscite ! Le public n'en revient pas !" },
    { r: "d", t: "Tiens. Il aime vivre dangereusement.", f: "Tiens. Elle aime vivre dangereusement." },
    { r: "c", t: "Ouf ! Le danger est écarté !" },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "c", t: "Sauvée sur la ligne !" },
    { r: "d", t: "Le dos rond… et c'est passé." },
    { r: "c", t: "Et coup de tonnerre avec ce point, qui lui permet de rester dans la course !" },   // (17 novembre, écrite par le porteur du projet)
    { r: "c", t: "Attention, il ne baisse pas la garde !", f: "Attention, elle ne baisse pas la garde !" },
    { r: "c", t: "Sauvée ! Le public est debout !" },   // (18 novembre, gros lot 2, choisie par le porteur du projet)
    { r: "d", t: "Il refuse de partir. Têtu, en plus d'être doué.", f: "Elle refuse de partir. Têtue, en plus d'être douée." },
    { r: "c", t: ["He rocks his way out!", "He scissors his way out!", "He papers his way out!"], f: ["She rocks her way out!", "She scissors her way out!", "She papers her way out!"], en: true },   // (22 décembre, en anglais seulement : liste du porteur du projet)
  ],
  remontee: [
    { r: "c", t: "Quelle remontée extraordinaire !" },
    { r: "c", t: "On l'avait enterré un peu trop vite !", f: "On l'avait enterrée un peu trop vite !" },
    { r: "c", t: "Le vent a tourné, mesdames et mesdames !" },
    { r: "c", t: "De l'enfer au paradis en quelques coups !" },
    { r: "c", t: "La cabane est tombée sur le chien !", clin: "sport" },
    { r: "c", t: "Il a fait l'élastique, et le revoilà dans la roue !", f: "Elle a fait l'élastique, et la revoilà dans la roue !", clin: "sport" },
    { r: "c", t: "C'est dingue ! C'est dingue !" },
    { r: "d", t: "Personne n'y croyait. Lui, si. C'est bien le seul.", f: "Personne n'y croyait. Elle, si. C'est bien la seule." },
    { r: "d", t: "Ne jamais enterrer un joueur de Pierre. Jamais.", f: "Ne jamais enterrer une joueuse de Pierre. Jamais." },
    { r: "d", t: "Son adversaire a avalé la trompette.", clin: "sport" },
    { r: "d", t: "Un match n'est jamais fini. Surtout quand on joue mal." },
    { r: "d", t: "C'est abracadabrantesque.", clin: "cine" },
    // (banque de commentaires du porteur du projet, branchée le 1er novembre : docs/repliques-banque-brouillon.md)
    { r: "c", t: "Il était au fond du trou, le revoilà à la surface !", f: "Elle était au fond du trou, la revoilà à la surface !" },
    { r: "c", t: "Magnifique remontada !" },
    { r: "c", t: "Encore un point ! Le doute change de camp !" },
    // (5 novembre, répliques du porteur du projet)
    { r: "c", t: "Il est revenu du diable Vauvert !", f: "Elle est revenue du diable Vauvert !" },
    { r: "c", t: "Il revient de nulle part !", f: "Elle revient de nulle part !" },
    { r: "c", t: "Nous assistons à une véritable remontada !" },
    { r: "c", t: "C'est un retour d'entre les morts !" },
    { r: "c", t: "Et voilà, il recolle au score !", f: "Et voilà, elle recolle au score !" },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "c", t: "Il revient de nulle part !", f: "Elle revient de nulle part !" },
    { r: "d", t: "Tiens, tiens. Le match est relancé." },
  ],
  serie_pour: [
    { r: "c", t: "Plus rien ne l'arrête !" },
    { r: "c", t: "Quatre à la suite !", si: "pile4" },
    { r: "c", t: "Ça déroule, ça déroule !" },
    { r: "c", t: "Il a mis une mine, ça explose derrière !", f: "Elle a mis une mine, ça explose derrière !", clin: "sport" },
    { r: "c", t: "C'est du Pierre-Feuille-Ciseaux champagne !", clin: "sport" },
    { r: "c", t: "Vers l'infini et au-delà !", clin: "cine", retiree: true },
    { r: "c", t: "Cours, Forrest, cours !", clin: "cine", si: "serie6", retiree: true },   // (retirée le 16 novembre, demande du porteur du projet)
    { r: "d", t: "Il a trouvé la faille. Il appuie dessus. Enfin quelqu'un de sérieux.", f: "Elle a trouvé la faille. Elle appuie dessus. Enfin quelqu'un de sérieux." },
    { r: "d", t: "Il gagne dans un fauteuil.", f: "Elle gagne dans un fauteuil.", clin: "sport" },
    { r: "d", t: "Une démonstration. Je note." },
    { r: "c", t: "Il marche sur son adversaire !", f: "Elle marche sur son adversaire !", long: 5 },
    { r: "c", t: "Qui va réussir à l'arrêter ?" },
    { r: "c", t: "La main est chaude ! Très chaude !" },
    { r: "d", t: "Il ne joue plus. Il distribue des corrections.", f: "Elle ne joue plus. Elle distribue des corrections." },
    { r: "d", t: "Six points d'affilée. Ça devient indécent.", si: "serie6" },
    // (banque de commentaires du porteur du projet, branchée le 1er novembre : docs/repliques-banque-brouillon.md)
    { r: "c", t: "Il est lancé !", f: "Elle est lancée !", long: 3 },
    { r: "c", t: "Il est en train de prendre le contrôle de ce match !", f: "Elle est en train de prendre le contrôle de ce match !", long: 3 },
    { r: "c", t: "Rien ne semble pouvoir l'arrêter !", long: 4 },
    { r: "c", t: "Il commence sérieusement à donner une leçon !", f: "Elle commence sérieusement à donner une leçon !", long: 4 },
    { r: "d", t: "Il lui fait la musique.", f: "Elle lui fait la musique.", long: 4 },
    { r: "c", t: "C'est un récital !", long: 5 },
    { r: "c", t: "Mais qui va pouvoir l'arrêter ?!", long: 6 },
    { r: "c", t: "Il est en état de grâce !", f: "Elle est en état de grâce !", long: 6 },
    { r: "c", t: "C'est une démonstration !", long: 7 },
    { r: "c", t: "Il est en train de ridiculiser son adversaire !", f: "Elle est en train de ridiculiser son adversaire !", long: 7 },
    { r: "c", t: "C'est le Mozart du chifoumi !", long: 8 },
    { r: "c", t: "Ce n'est plus un match, c'est une légende !", long: 8 },
    // (5 novembre, répliques du porteur du projet)
    { r: "c", t: "Il est en feu !", f: "Elle est en feu !", long: 3 },
    { r: "c", t: "Il martyrise son adversaire !", f: "Elle martyrise son adversaire !", long: 3 },
    { r: "c", t: "Il est en train de produire son effort !", f: "Elle est en train de produire son effort !", long: 3 },
    { r: "c", t: "Il est en jambes !", f: "Elle est en jambes !", long: 3 },
    { r: "c", t: "Il est en train de nous faire un sacré numéro !", f: "Elle est en train de nous faire un sacré numéro !", long: 3 },
    { r: "c", t: "Il creuse l'écart !", f: "Elle creuse l'écart !", long: 3 },
    { r: "c", t: "Il dicte le tempo !", f: "Elle dicte le tempo !", long: 3 },
    { r: "c", t: "Ça déroule !" },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "c", t: "Oh, il est sur un nuage !", f: "Oh, elle est sur un nuage !" },
    { r: "c", t: "Rien ne lui résiste ce soir !" },
    { r: "d", t: "Dans sa bulle. Personne ne le dérange.", f: "Dans sa bulle. Personne ne la dérange." },
    { r: "c", t: "Il garde la main !", f: "Elle garde la main !" },   // (16 novembre, les expressions avec « main », choisies par le porteur du projet)
    { r: "c", t: "Ah, il travaille au corps son adversaire !", f: "Ah, elle travaille au corps son adversaire !" },   // (17 novembre, écrite par le porteur du projet)
    { r: "c", t: "Et là, il passe à la vitesse supérieure !", f: "Et là, elle passe à la vitesse supérieure !" },
    { r: "c", t: "Il s'est mis en danseuse et a déposé son adversaire !", f: "Elle s'est mise en danseuse et a déposé son adversaire !", clin: "sport" },
    { r: "c", t: "Course en tête pour lui !", f: "Course en tête pour elle !" },
    { r: "c", t: "Pas le moindre espace pour son adversaire !" },
    { r: "c", t: "Oh, il est inarrêtable !", f: "Oh, elle est inarrêtable !" },   // (18 novembre, gros lot 3, choisie par le porteur du projet)
    { r: "d", t: "Tout lui sourit. Même ses erreurs." },
    { r: "c", t: "Il enchaîne, il enchaîne !", f: "Elle enchaîne, elle enchaîne !" },
    { r: "d", t: "Une série comme ça, on la garde en mémoire. Et en vidéo." },
    { r: "c", t: "Il a trouvé la clé !", f: "Elle a trouvé la clé !" },
    { r: "c", t: "For the threepeat, yes!", en: true, long: 3 },   // (22 décembre, en anglais seulement : liste du porteur du projet)
    { r: "c", t: "He's cooking now!", f: "She's cooking now!", en: true },
  ],
  serie_contre: [
    { r: "c", t: "Quelqu'un peut arrêter ça ?!" },
    { r: "c", t: "Il est dans les cordes ! Il faut réagir !", f: "Elle est dans les cordes ! Il faut réagir !", clin: "sport" },
    { r: "c", t: "Allez, petit bonhomme !", f: "Allez, petite bonne femme !", retiree: true },   // (retirée le 5 novembre)
    { r: "c", t: "Oublie que t'as aucune chance, vas-y, fonce !!", clin: "cine", retiree: true },   // (retirée le 5 novembre)
    { r: "d", t: "Ça commence à ressembler à une correction." },
    { r: "d", t: "Muscle ton jeu, Robert. Muscle ton jeu.", clin: "sport", rare: 0.08 },   // (très rare : 14 novembre, demande du porteur du projet)
    { r: "d", t: "Jusqu'ici, tout va bien… jusqu'ici.", clin: "cine" },
    { r: "d", t: "Sur un malentendu, ça peut marcher.", clin: "cine" },
    { r: "d", t: "La main adverse brûle, et il regarde ailleurs.", f: "La main adverse brûle, et elle regarde ailleurs.", si: "adv_flamme" },   // (5 décembre, porteur du projet : au lieu de « Sa maison brûle », quand la main adverse est en flammes)
    { r: "d", t: "Il faudrait peut-être arrêter pour aujourd'hui." },
    { r: "d", t: "Son adversaire connaît maintenant son jeu par cœur." },
    { r: "d", t: "Une série noire. Absolument magnifique." },
    { r: "d", t: "Il faudrait peut-être essayer… autre chose." },
    { r: "d", t: "Fidèle à lui-même : toujours du mauvais côté.", f: "Fidèle à elle-même : toujours du mauvais côté." },
    { r: "d", t: "Les calculs sont pas bons, Kevin.", clin: "cine", retiree: true },   // (retirée le 12 novembre, demande du porteur du projet)
    { r: "c", t: "T'es pas venu ici pour souffrir, ok ?", f: "T'es pas venue ici pour souffrir, ok ?", clin: "cine", retiree: true },   // (retirée le 12 novembre)
    { r: "c", t: "Houston, on a un problème !", clin: "cine", retiree: true },
    { r: "d", t: "Il est en PLS. Comme disent les jeunes.", f: "Elle est en PLS. Comme disent les jeunes." },
    // (banque de commentaires du porteur du projet, branchée le 1er novembre : docs/repliques-banque-brouillon.md)
    { r: "c", t: "Il est en train de perdre le fil !", f: "Elle est en train de perdre le fil !", long: 3 },
    { r: "d", t: "Le doute commence sérieusement à s'installer.", long: 3 },
    { r: "c", t: "Attention, il se fait acculer !", f: "Attention, elle se fait acculer !", long: 4 },
    { r: "c", t: "Ça tourne au cauchemar !", long: 5 },
    { r: "c", t: "Il n'y arrive plus !", f: "Elle n'y arrive plus !", long: 5 },
    { r: "d", t: "La main ferme. Le cerveau en bouillie.", long: 5 },
    { r: "c", t: "Arrêtez le massacre !", long: 6 },
    { r: "d", t: "Il va falloir appeler du renfort.", long: 6 },
    { r: "c", t: "C'est une boucherie !", long: 7 },
    { r: "d", t: "Ce n'est plus un match, c'est une exécution.", long: 7 },
    { r: "c", t: "Appelez les secours, il ne répond plus !", f: "Appelez les secours, elle ne répond plus !", long: 8 },
    // (5 novembre, répliques du porteur du projet)
    { r: "c", t: "Il pédale avec les oreilles !", f: "Elle pédale avec les oreilles !", long: 3 },
    { r: "c", t: "C'est terrible !", long: 3 },
    { r: "c", t: "C'est un long chemin de croix !", long: 3 },
    { r: "c", t: "Le calvaire se poursuit !", long: 3 },
    { r: "c", t: "Il est à la peine !", f: "Elle est à la peine !", long: 3 },
    { r: "d", t: "Il doit avoir le moral dans les chaussettes.", f: "Elle doit avoir le moral dans les chaussettes.", long: 3 },
    { r: "d", t: "Il tend le bâton pour se faire battre.", f: "Elle tend le bâton pour se faire battre.", long: 3 },
    { r: "c", t: "Et un vieux ciseau rouillé pour finir : attention au tétanos !", long: 3, seul: 1 },
    { r: "d", t: "Ciseaux mal affûtés, échec assuré.", long: 3, seul: 1 },
    { r: "c", t: "Oula… il prend l'eau !", f: "Oula… elle prend l'eau !" },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "c", t: "Il subit, il subit !", f: "Elle subit, elle subit !" },
    { r: "d", t: "Il faut arrêter l'hémorragie." },
    { r: "d", t: "Il a besoin d'un temps mort. Il n'y en a pas.", f: "Elle a besoin d'un temps mort. Il n'y en a pas." },
    { r: "c", t: "Aïe, il a perdu la main !", f: "Aïe, elle a perdu la main !" },   // (16 novembre, les expressions avec « main », choisies par le porteur du projet)
    { r: "d", t: "Il cherche sa main. Elle est partie sans lui.", f: "Elle cherche sa main. Elle est partie sans elle." },
    { r: "c", t: "Oula, il est en train de prendre le bouillon !", f: "Oula, elle est en train de prendre le bouillon !" },   // (17 novembre, écrite par le porteur du projet)
    { r: "d", t: "C'est le moment d'arrêter les frais." },
    { r: "d", t: "Pour le moment, sa stratégie ne paie pas." },
    { r: "d", t: "La ligne d'arrivée est encore loin, mais attention à ne pas se laisser distancer." },
    { r: "d", t: "Hmm. Il est en train de déjouer.", f: "Hmm. Elle est en train de déjouer." },
    { r: "d", t: "Il est en difficulté, son jeu est trop stéréotypé.", f: "Elle est en difficulté, son jeu est trop stéréotypé." },   // (18 novembre, gros lot 2, choisie par le porteur du projet)
    { r: "c", t: "Oula, rien ne va plus pour lui !", f: "Oula, rien ne va plus pour elle !" },   // (18 novembre, gros lot 3, choisie par le porteur du projet)
    { r: "d", t: "Il cherche des solutions. Il n'en trouve pas.", f: "Elle cherche des solutions. Elle n'en trouve pas." },
    { r: "c", t: "L'adversaire déroule, et lui subit !", f: "L'adversaire déroule, et elle subit !" },
    { r: "d", t: "Il va falloir sortir de ce trou. Vite." },
    { r: "c", t: "Aïe, la série noire continue !" },
    { r: "c", t: "Il y a des jours où la main ne répond plus." },   // (19 novembre, bibliothèque du porteur du projet)
    { r: "c", t: "Il n'y arrive plus ! Il pédale dans la semoule depuis plusieurs coups !", f: "Elle n'y arrive plus ! Elle pédale dans la semoule depuis plusieurs coups !" },   // (5 décembre, écrite par le porteur du projet)
    { r: "c", t: "Oh là là, il a le capot qui fume !", f: "Oh là là, elle a le capot qui fume !" },   // (5 décembre, écrite par le porteur du projet)
    { r: "d", t: "Allez, à dégager, voie 12. Bonsoir tout le monde." },   // (5 décembre, écrite par le porteur du projet)
    { r: "d", t: "Il est en train de manger la feuille de match, là.", f: "Elle est en train de manger la feuille de match, là." },   // (5 décembre, écrite par le porteur du projet)
    { r: "d", t: "Encore une occasion vendangée." },   // (5 décembre, écrite par le porteur du projet)
    { r: "c", t: "Il est dans le dur ! Il souffre, il souffre !", f: "Elle est dans le dur ! Elle souffre, elle souffre !" },   // (5 décembre, écrite par le porteur du projet)
    { r: "d", t: "Il est complètement aux fraises.", f: "Elle est complètement aux fraises." },   // (5 décembre, écrite par le porteur du projet)
    { r: "d", t: "Encore une sortie très hasardeuse. Il accumule les bourdes.", f: "Encore une sortie très hasardeuse. Elle accumule les bourdes." },   // (5 décembre, écrite par le porteur du projet)
    { r: "c", t: "He's running on fumes!", f: "She's running on fumes!", en: true },   // (22 décembre, en anglais seulement : liste du porteur du projet)
  ],
  obstination: [
    { r: "c", t: ["Troisième Pierre d'affilée ! C'est audacieux !", "Troisièmes Ciseaux d'affilée ! C'est audacieux !", "Troisième Feuille d'affilée ! C'est audacieux !"] },
    { r: "c", t: "Soit c'est du génie, soit c'est de l'entêtement !" },
    { r: "c", t: ["Sa Pierre… son précieux…", "Ses Ciseaux… son précieux…", "Sa Feuille… son précieux…"], clin: "cine" },
    { r: "d", t: ["Encore Pierre. C'est de la provocation.", "Encore Ciseaux. C'est de la provocation.", "Encore Feuille. C'est de la provocation."] },
    { r: "d", t: "Culot ou manque d'imagination ? Je penche pour l'imagination." },
    { r: "d", t: ["Il gare le bus devant sa Pierre.", "Il gare le bus devant ses Ciseaux.", "Il gare le bus devant sa Feuille."],
      f: ["Elle gare le bus devant sa Pierre.", "Elle gare le bus devant ses Ciseaux.", "Elle gare le bus devant sa Feuille."], clin: "sport" },
    { r: "d", t: ["La Pierre, ça ose tout. C'est même à ça qu'on la reconnaît.", "Les Ciseaux, ça ose tout. C'est même à ça qu'on les reconnaît.", "La Feuille, ça ose tout. C'est même à ça qu'on la reconnaît."], clin: "cine" },
    { r: "d", t: ["C'est une bonne situation, ça, Pierre ?", "C'est une bonne situation, ça, Ciseaux ?", "C'est une bonne situation, ça, Feuille ?"], clin: "cine" },
    { r: "d", t: "Le Mur de Clermont aurait approuvé. Moi, non." },
    { r: "d", t: "C'est de la poudre de perlimpinpin.", clin: "cine" },
    { r: "c", t: "Tous les chemins mènent à la Pierre !", seul: 0 },
    { r: "d", t: "Quand on veut, on peut. Quand on peut, on choisit Pierre, apparemment.", seul: 0 },
    { r: "d", t: "Mieux vaut une Feuille en main que deux Ciseaux dans le pot. C'est sa philosophie.", seul: 2 },
    { r: "c", t: ["Des pierres, des pierres, des pierres, des pierres, des pierres !", "Ciseaux, ciseaux, ciseaux, ciseaux, ciseaux !", "Des feuilles, des feuilles, des feuilles, des feuilles, des feuilles !"], clin: "cine", retiree: true },   // (retirée le 16 novembre, demande du porteur du projet)
    { r: "d", t: "Allô ? Non mais allô, quoi !", clin: "cine", retiree: true },   // (retirée le 12 novembre, demande du porteur du projet)
    { r: "d", t: "Bon. Il est décidé à mourir avec ses idées.", f: "Bon. Elle est décidée à mourir avec ses idées." },   // (17 novembre, écrite par le porteur du projet)
    { r: "d", t: "Il faut savoir varier ses sorties." },   // (19 novembre, bibliothèque du porteur du projet)
    { r: "d", t: "Scissors won't pay, big fellow: didn't you get the memo?!", f: "Scissors won't pay, young lady: didn't you get the memo?!", en: true, seul: 1, point: "perdu" },   // (22 décembre, en anglais seulement : liste du porteur du projet)
    { r: "d", t: "Back to school, paperboy!", f: "Back to school, papergirl!", en: true, seul: 2, point: "perdu" },
  ],
  // Il change enfin de signe après une obstination.
  changement: [
    { r: "c", t: "Le changement, c'est maintenant !", clin: "cine" },
    { r: "c", t: "Il change enfin de signe !", f: "Elle change enfin de signe !" },
    { r: "c", t: "Magnifique dégagement !" },
    { r: "d", t: "Il a changé. Il était temps.", f: "Elle a changé. Il était temps." },
    { r: "d", t: "Une autre idée. Enfin." },
    // (5 novembre, répliques du porteur du projet)
    { r: "c", t: "Il renverse complètement le jeu !", f: "Elle renverse complètement le jeu !" },
    { r: "c", t: ["Belle transition vers la Pierre !", "Belle transition vers les Ciseaux !", "Belle transition vers la Feuille !"] },
    { r: "c", t: "Ah ! Il a enfin trouvé les autres boutons !", f: "Ah ! Elle a enfin trouvé les autres boutons !" },   // (16 novembre, choisie par le porteur du projet)
    { r: "d", t: "Tiens, il découvre qu'il existe trois signes. Bonne nouvelle.", f: "Tiens, elle découvre qu'il existe trois signes. Bonne nouvelle." },
    { r: "c", t: ["Contre toute attente, il revient Pierre !", "Contre toute attente, il revient Ciseaux !", "Contre toute attente, il revient Feuille !"], f: ["Contre toute attente, elle revient Pierre !", "Contre toute attente, elle revient Ciseaux !", "Contre toute attente, elle revient Feuille !"] },   // (17 novembre, écrite par le porteur du projet)
    { r: "d", t: "Le joueur a manifestement voulu surprendre son adversaire.", f: "La joueuse a manifestement voulu surprendre son adversaire." },   // (19 novembre, bibliothèque du porteur du projet)
  ],
  duel_esprits: [
    { r: "c", t: "Ils se lisent dans les pensées !" },
    { r: "c", t: "Télépathie sur le court !", retiree: true },
    { r: "c", t: "Surplace sur la piste ! Personne ne veut lancer le sprint !", clin: "sport" },
    { r: "c", t: "Coude à coude ! Impossible de les séparer !", clin: "sport" },
    { r: "c", t: "Cinq égalités ! On n'avait pas vu ça depuis le schisme de la Feuille !", si: "cinq_egalites" },
    { r: "d", t: "Deux esprits. Une seule idée. Jamais la bonne." },
    { r: "d", t: "On pourrait rester là toute la nuit. Je préférerais éviter." },
    { r: "d", t: "Une partie d'échecs à trois pièces. Sans les échecs." },
    { r: "d", t: "À ce niveau, l'égalité, c'est de la politesse.", retiree: true },
    { r: "d", t: ["Il n'a pas le monopole de la Pierre.", "Il n'a pas le monopole des Ciseaux.", "Il n'a pas le monopole de la Feuille."],
      f: ["Elle n'a pas le monopole de la Pierre.", "Elle n'a pas le monopole des Ciseaux.", "Elle n'a pas le monopole de la Feuille."], clin: "cine" },
    { r: "d", t: "Laissez du temps au temps.", clin: "cine", retiree: true },   // (retirée le 2 novembre, à la demande du porteur du projet)
    { r: "d", t: "Ennuyeux." },
    { r: "c", t: "Deux mains, zéro vainqueur !" },
    { r: "c", t: "Égalité ! Les cerveaux sont connectés !" },
    { r: "c", t: "Ils se regardent… et ils recommencent !" },
    { r: "c", t: "Égalité parfaite ! La tension monte !" },
    { r: "d", t: "Ils ont exactement la même idée. Inquiétant." },
    { r: "d", t: "Personne ne veut prendre de risque aujourd'hui." },
    { r: "d", t: "Encore la même chose. Ça sent le duel interminable." },
    // (banque de commentaires du porteur du projet, branchée le 1er novembre : docs/repliques-banque-brouillon.md)
    { r: "c", t: "Ils se rendent coup pour coup !" },
    { r: "c", t: "Une nouvelle égalité sur le central !" },
    { r: "c", t: "Ils se regardent, ils se jaugent… Qui va craquer ?" },
    { r: "d", t: "Même signe. Une prolongation que personne n'a demandée." },
    { r: "d", t: ["Deux Pierres, égalité. Trois semaines d'étude pour ça…", "Deux Ciseaux, égalité. Trois semaines d'étude pour ça…", "Deux Feuilles, égalité. Trois semaines d'étude pour ça…"] },
    // (5 novembre, répliques du porteur du projet)
    { r: "c", t: "Les adversaires se jaugent !" },
    { r: "c", t: "Ils se regardent en chiens de faïence !" },
    { r: "c", t: "On assiste à une rencontre très fermée !" },
    { r: "c", t: "Une véritable partie de poker menteur !" },
    { r: "c", t: "Il y a du KO dans l'air !" },
    { r: "d", t: "Les supporters s'impatientent." },
    { r: "c", t: "Personne ne lâche rien !" },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "c", t: "Ça bataille au milieu du terrain !" },
    { r: "d", t: "Deux murs face à face." },
    { r: "c", t: "Ils avancent main dans la main !" },   // (16 novembre, les expressions avec « main », choisies par le porteur du projet)
    { r: "c", t: "Les deux adversaires sont sur le fil, ils se regardent droit dans les yeux !" },   // (17 novembre, écrite par le porteur du projet)
    { r: "c", t: "Ils se neutralisent encore !" },   // (18 novembre, gros lot 3, choisie par le porteur du projet)
    { r: "d", t: "Deux esprits qui se lisent. Ou deux esprits qui ne lisent rien." },
    { r: "c", t: "Oula, personne ne passe !" },
    { r: "d", t: "On pourrait jouer comme ça toute la nuit. Je préférerais pas." },
    { r: "d", t: "Les deux mains jouent la possession." },   // (5 décembre, écrite par le porteur du projet)
    { r: "c", t: "Les deux mains s'efforcent d'occuper le terrain !" },   // (5 décembre, écrite par le porteur du projet)
    { r: "d", t: "Aucune des deux mains ne veut se livrer." },   // (5 décembre, écrite par le porteur du projet)
  ],
  // L'adversaire a lu mon réflexe.
  lecture_subie: [
    { r: "d", t: "Lu comme un livre ouvert." },
    { r: "d", t: "Trop prévisible." },
    { r: "d", t: "Ses tics sont en train de le trahir.", f: "Ses tics sont en train de la trahir." },
    { r: "d", t: "C'était écrit. En gros caractères." },
    // (banque de commentaires du porteur du projet, branchée le 1er novembre : docs/repliques-banque-brouillon.md)
    { r: "d", t: "Défense sicilienne, un classique. Mais ça ne lui réussit pas.", clin: "sport" },
    { r: "d", t: "Trois coups d'avance. Sauf celui de l'adversaire.", clin: "sport" },
    { r: "d", t: "Il avait tout anticipé. Sauf ça.", f: "Elle avait tout anticipé. Sauf ça." },
    { r: "d", t: "C'était téléphoné. Mais il était en mode avion.", f: "C'était téléphoné. Mais elle était en mode avion.", clin: "sport" },
    { r: "d", t: "Il veut lire le jeu adverse. Qu'il commence par le sien.", f: "Elle veut lire le jeu adverse. Qu'elle commence par le sien.", clin: "sport" },
    { r: "c", t: "Le bluff du siècle ! L'autre n'a pas cillé !", clin: "sport" },
    { r: "d", t: "Les mêmes causes produisent les mêmes effets." },   // (17 novembre, écrite par le porteur du projet)
    { r: "d", t: "Complètement à côté de son sujet." },
    { r: "d", t: "Son jeu manque de variation, il est encore sur les vieux schémas de la veille.", f: "Son jeu manque de variation, elle est encore sur les vieux schémas de la veille." },   // (18 novembre, gros lot 2, choisie par le porteur du projet)
    { r: "d", t: "C'est une erreur tactique assez élémentaire." },   // (19 novembre, bibliothèque du porteur du projet)
    { r: "d", t: "La pierre est souvent surestimée dans les milieux amateurs.", seul: 0 },
    { r: "d", t: "Il existe une école japonaise qui aurait désapprouvé ce geste." },
    { r: "d", t: "Ce joueur manque cruellement de culture tactique.", f: "Cette joueuse manque cruellement de culture tactique.", rare: true },
  ],
  // J'ai lu le réflexe de l'adversaire.
  lecture_reussie: [
    { r: "c", t: "Il l'attendait ! Il l'attendait !", f: "Elle l'attendait ! Elle l'attendait !" },
    // (retirées le 28 octobre, énervantes à l'usage : « Pleine lucarne ! », « Second poteau » avec la Pierre et les Ciseaux ;
    // « Second poteau, la Feuille ! » reste, mais très rare)
    { r: "c", t: "Pleine lucarne !", clin: "sport", retiree: true },
    { r: "c", t: ["Second poteau, la Pierre !", "Second poteau, les Ciseaux !", "Second poteau, la Feuille !"], clin: "sport", seul: 2, rare: 0.08 },
    { r: "c", t: "Il vous a compris !", f: "Elle vous a compris !", clin: "cine" },
    { r: "c", t: "Il est entré dans son cerveau !", f: "Elle est entrée dans son cerveau !", si: "serie4" },   // seulement après 4 points d'affilée ou plus
    { r: "d", t: "Coup de maître.", clin: "sport", rare: true },
    // (banque de commentaires du porteur du projet, branchée le 1er novembre : docs/repliques-banque-brouillon.md)
    { r: "d", t: "Bien vu l'aveugle.", clin: "sport" },
    // (4 novembre, réplique du porteur du projet)
    { r: "c", t: "Il l'attendait dans le zig, il lui a mis dans le zag !", f: "Il l'attendait dans le zig, elle lui a mis dans le zag !" },
    { r: "c", t: "Mais quelle lecture ! Il a vu le coup venir avant même l'adversaire !", f: "Mais quelle lecture ! Elle a vu le coup venir avant même l'adversaire !" },   // (16 novembre, choisie par le porteur du projet)
    { r: "d", t: "Il joue aux échecs. L'autre joue aux dames.", f: "Elle joue aux échecs. L'autre joue aux dames." },
    { r: "c", t: "Pris la main dans le sac !" },   // (16 novembre, les expressions avec « main », choisies par le porteur du projet)
    { r: "d", t: "Il y a une vraie lecture du jeu." },   // (19 novembre, bibliothèque du porteur du projet)
    { r: "c", t: "High roshambo IQ on this play!", en: true },   // (22 décembre, en anglais seulement : liste du porteur du projet)
    { r: "c", t: "He fools his opponent like a real puppet master!", f: "She fools her opponent like a real puppet master!", en: true },
  ],
  temps_ecoule: [
    { r: "c", t: "Il a oublié de jouer !", f: "Elle a oublié de jouer !" },
    { r: "c", t: "Calé sur la grille de départ !", f: "Calée sur la grille de départ !", clin: "sport" },
    { r: "c", t: "Faux départ… enfin, pas de départ du tout !", clin: "sport" },
    { r: "d", t: "Le chrono ne pardonne pas. Moi non plus." },
    { r: "d", t: "Trop de réflexion tue la réflexion." },
    { r: "d", t: "Jouer au hasard, c'est avouer qu'on n'a plus de plan.", retiree: true },   // (retirée le 28 octobre : plus de coup au hasard)
    { r: "d", t: "L'affaire du chronomètre. On n'en parle pas." },
    { r: "d", t: "Le ridicule ne tue pas. Heureusement pour lui.", f: "Le ridicule ne tue pas. Heureusement pour elle.", si: "balle_match" },
    { r: "c", t: "Oula ! Il est resté sur le banc de touche !", f: "Oula ! Elle est restée sur le banc de touche !" },   // (16 novembre, choisie par le porteur du projet)
    { r: "d", t: "Il réfléchit encore. On lui enverra le résultat par courrier.", f: "Elle réfléchit encore. On lui enverra le résultat par courrier." },
    { r: "c", t: "Carton jaune pour la lenteur !" },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "d", t: "L'horloge, elle, ne s'arrête jamais." },
    { r: "d", t: "Il réfléchissait encore. Le chrono, lui, a décidé.", f: "Elle réfléchissait encore. Le chrono, lui, a décidé." },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "c", t: "Oh, il a laissé filer le temps !", f: "Oh, elle a laissé filer le temps !" },
    { r: "d", t: "La montre a joué pour lui. Pas sûr qu'elle joue bien.", f: "La montre a joué pour elle. Pas sûr qu'elle joue bien." },
    { r: "c", t: "Finders keepers!", en: true },   // (22 décembre, en anglais seulement : liste du porteur du projet)
  ],
  // Balle de match (dite à voix basse, avant le point).
  tension: [
    { r: "c", t: "Silence dans la salle…" },
    { r: "c", t: "Tout un match… pour un seul signe." },
    { r: "d", t: "C'est maintenant que les champions se révèlent. Et les autres aussi." },
    { r: "d", t: "Pas de Pierre ici. Tout le monde attend la Pierre." },
    { r: "d", t: "Pas d'enflammade, pas d'enflammade.", clin: "sport" },
    { r: "c", t: "Le côté jaune a peur.", clin: "cine", si: "balle_contre" },
    { r: "c", t: "Un point pour l'Éternité…", si: "enjeu" },
    { r: "c", t: "Le titre est au bout de ce point…", si: "finale_tournoi" },
    { r: "d", t: "Toute une carrière pour ce point. Aucune pression.", si: "enjeu" },
    // (banque de commentaires du porteur du projet, branchée le 1er novembre : docs/repliques-banque-brouillon.md)
    { r: "c", t: "C'est irrespirable !" },
    { r: "d", t: "Il a la victoire au bout des doigts. Littéralement.", f: "Elle a la victoire au bout des doigts. Littéralement.", si: "balle_pour" },
    { r: "c", t: "Et le voilà à un signe du paradis !", f: "Et la voilà à un signe du paradis !", si: "balle_pour" },   // (16 novembre, choisie par le porteur du projet)
    { r: "d", t: "Que la force soit avec lui. Il va en avoir besoin.", f: "Que la force soit avec elle. Elle va en avoir besoin.", clin: "cine", si: "balle_pour" },
    { r: "d", t: "C'est le moment de ne pas jouer Pierre. Ou de jouer Pierre. Je ne sais plus." },
    { r: "c", t: "Balle de match ! Le stade retient son souffle !" },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "c", t: "C'est maintenant ou jamais !" },
    { r: "c", t: "Allez ! Il a le match en main !", f: "Allez ! Elle a le match en main !", si: "balle_pour" },   // (16 novembre, les expressions avec « main », choisies par le porteur du projet)
    { r: "d", t: "Les mains sont moites." },
    { r: "c", t: "Attention : plus le choix, il faut marquer pour rester en vie !", si: "balle_contre" },   // (17 novembre, écrite par le porteur du projet)
    { r: "d", t: "Maintenant, il faut marquer pour continuer à espérer.", si: "balle_contre" },
    { r: "c", t: "Le moment de vérité !" },   // (18 novembre, gros lot 2, choisie par le porteur du projet)
  ],
  point_decisif: [
    { r: "c", t: "Un point. Un seul. Pour tout !" },
    { r: "d", t: "Ici, pas de deuxième chance. Comme dans la vie." },
    { r: "c", t: "Un point pour entrer dans l'Histoire !", si: "enjeu" },
    { r: "c", t: "Il ne peut en rester qu'un !", clin: "cine" },   // (16 novembre, choisie par le porteur du projet)
    { r: "c", t: "Quatorze partout ! Le prochain point écrit l'histoire !", si: "quatorze" },
    { r: "d", t: "Celui qui cligne des yeux a perdu." },
    { r: "d", t: "Respirez. Moi, j'ai arrêté il y a trois points." },
    { r: "d", t: "J'entends mon cœur. Ou le sien. Peut-être les deux." },
    { r: "c", t: "Mort subite !" },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "c", t: "Celui qui marque gagne !" },
    { r: "c", t: "Tout le match tient dans cette main !" },   // (16 novembre, le point décisif, choisies par le porteur du projet)
    { r: "c", t: "On n'a jamais été aussi près… des deux côtés !" },
    { r: "d", t: "Le prochain qui bouge a perdu. Ou gagné." },
    { r: "c", t: "Quatorze partout en finale ! Mesdames et mesdames, levez-vous !", si: "quatorze_finale" },
    { r: "c", t: "Un point pour un titre ! Un point pour l'éternité !", si: "en_finale" },
    { r: "c", t: "La main du sacre est peut-être dans ce point !", si: "en_finale" },
    { r: "c", t: "Je n'ai jamais vu ça ! Jamais ! En trente ans de carrière !", si: "en_finale" },
    { r: "c", t: "Les livres d'histoire attendent ce point !", si: "en_finale" },
    { r: "d", t: "Respirez. Non, ne respirez pas. C'est irrespirable.", si: "en_finale" },
    { r: "c", t: "Quatorze partout : c'est désormais la mort subite !", si: "quatorze" },   // (17 novembre, écrite par le porteur du projet)
  ],
  // Après le point décisif (15-14 en sets de 11, 10-9 en sets de 7 ; 16 novembre, choisies par le porteur du projet).
  // « Il » : moi. Un set gagné ou perdu ainsi (le match continue) :
  set_point_decisif: [
    { r: "c", t: "Quinze à quatorze ! Ça passe sur le fil !", si: "quinze" },
    { r: "c", t: "Oh ! Il arrache le point décisif !", f: "Oh ! Elle arrache le point décisif !", si: "gagne" },
    { r: "c", t: "It looks good… and it's good!", en: true, si: "gagne" },   // (22 décembre, en anglais seulement : liste du porteur du projet)
  ],
  // Le match gagné au point décisif :
  match_point_decisif: [
    { r: "c", t: "Au bout du bout ! Il l'a fait !", f: "Au bout du bout ! Elle l'a fait !" },
    { r: "c", t: "Au point décisif ! Quelle main !" },
    { r: "d", t: "Le genre de match qu'on raconte à ses petits-enfants." },
  ],
  // Le match perdu au point décisif :
  match_perdu_point_decisif: [
    { r: "c", t: "Oh non… Il s'incline sur le point décisif ! Cruel !", f: "Oh non… Elle s'incline sur le point décisif ! Cruel !" },
    { r: "d", t: "Le sport est cruel. Ce soir, très cruel." },
    { r: "c", t: "La main a tremblé au pire moment !" },   // (19 novembre, bibliothèque du porteur du projet)
  ],
  // Une finale gagnée au point décisif : Roland enchaîne deux de ces répliques.
  sacre_point_decisif: [
    { r: "c", t: "LA MAIN DU SACRE !" },
    { r: "c", t: "La main de Dieu !", clin: "sport" },
    { r: "c", t: "Un moment pour l'éternité !" },
    { r: "c", t: "Il est champion ! Il est champion ! Sur le point décisif !", f: "Elle est championne ! Elle est championne ! Sur le point décisif !" },
    { r: "c", t: "Gravez son nom ! Gravez-le dans le marbre !" },
    { r: "c", t: "Le plus beau jour de ma vie de commentateur !" },
    { r: "c", t: "Que les cloches sonnent ! Nous avons un champion !", f: "Que les cloches sonnent ! Nous avons une championne !" },
  ],
  // Une finale perdue au point décisif :
  finale_perdue_point_decisif: [
    { r: "c", t: "Si près… si près du sacre !" },
    { r: "c", t: "Pourtant, il a tout donné ! Absolument tout !", f: "Pourtant, elle a tout donné ! Absolument tout !" },
    { r: "d", t: "Perdre une finale à quinze-quatorze… Il y a des cicatrices qui ne se referment pas.", si: "quinze" },
  ],
  // Temps morts : fin de set, fin de match.
  set_ecrasant: [
    { r: "c", t: "Une leçon ! Une démonstration de force !" },
    { r: "c", t: "Au tapis ! L'arbitre peut compter jusqu'à dix !", clin: "sport" },
    { r: "c", t: "Fanny ! Onze à zéro, il va falloir embrasser Fanny !", clin: "sport", si: "onze_zero" },
    { r: "d", t: "Sèche correction." },
    { r: "d", t: "Il n'y a pas eu de match dans ce set." },
    { r: "d", t: "Il aurait dû rester au vestiaire." },
    { r: "d", t: "Vous êtes le maillon faible. Au revoir !", clin: "cine", retiree: true },   // (déplacée en fin de match, « defaite », le 3 novembre)
    { r: "d", t: "Un set à oublier. Je l'ai déjà oublié." },
    { r: "d", t: "Qu'on m'apporte un café. Et un autre match." },
    { r: "d", t: "Bref. Il a perdu le set.", f: "Bref. Elle a perdu le set.", clin: "cine" },
    // (banque de commentaires du porteur du projet, branchée le 1er novembre : docs/repliques-banque-brouillon.md)
    { r: "d", t: "Un set vite expédié, pas de chichifoumi.", net: true },
    { r: "d", t: "Le coup du berger. Plié en quelques coups.", net: true },
    { r: "c", t: "Une démonstration !" },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "c", t: "Sans appel !" },
    { r: "d", t: "Rien à redire. Ou si peu." },
    { r: "c", t: "Haut la main !" },   // (16 novembre, les expressions avec « main », choisies par le porteur du projet)
    { r: "d", t: "C'est une parodie de chifoumi à laquelle nous assistons." },   // (17 novembre, écrite par le porteur du projet)
    { r: "c", t: "Oh, il est passé complètement à travers !", f: "Oh, elle est passée complètement à travers !", si: "perdu" },
    { r: "c", t: "A tanking masterclass!", en: true, si: "perdu" },   // (22 décembre, en anglais seulement : liste du porteur du projet)
  ],
  set_couteau: [
    { r: "c", t: "Irrespirable !" },
    { r: "c", t: "Quel set, mesdames et messieurs !" },
    { r: "c", t: "Photo-finish ! Il faut la photo pour les départager !", clin: "sport" },
    { r: "c", t: "Arrivée au sprint, et ça passe d'un boyau !", clin: "sport" },
    { r: "d", t: "Arraché. Mérité, on en reparlera." },
    { r: "d", t: "Il fallait des nerfs solides pour conclure celui-là. Il y en avait. Juste assez." },
    { r: "d", t: "Personne ne méritait de le perdre. L'un des deux l'a quand même perdu." },
    { r: "d", t: "La goutte d'eau qui fait déborder la Feuille." },
    { r: "c", t: "Oula, ça s'est joué à un souffle !" },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "c", t: "Ça passe… et de justesse !" },
    { r: "d", t: "Les deux méritaient. Un seul l'emporte. C'est le sport." },
    { r: "c", t: "Le suspense est insoutenable, même pour ceux qui ne comprennent pas les règles !" },   // (19 novembre, bibliothèque du porteur du projet)
  ],
  // La fin du premier set (17 novembre, écrites par le porteur du projet), selon l'écart de points : 3 ou 4, 5 ou 6, 7 et plus.
  // « gagne » / « perdu » : quand la phrase parle du vainqueur (ou du vaincu) du set comme de « il » (moi).
  // Un set partout, à la fin du 2e set d'un match en 2 sets gagnants (18 novembre, écrites par un testeur, choisies par le porteur
  // du projet). « gagne » : la phrase parle de celui qui vient d'égaliser comme de « il » (moi).
  un_set_partout: [
    { r: "c", t: "Nous sommes désormais à un set partout. Il a su rectifier le tir pour rester dans la course.", f: "Nous sommes désormais à un set partout. Elle a su rectifier le tir pour rester dans la course.", si: "gagne" },
    { r: "d", t: "Bien malin qui pourra prédire maintenant l'issue de cette rencontre." },
    { r: "c", t: "Ce second set s'achève sur un score de parité. C'est le moment d'inventer la séquence qui surprendra l'adversaire, pour prendre une option sur la victoire." },
    { r: "d", t: "Le début de la troisième manche sera crucial." },
    { r: "c", t: "Les deux mains rentrent aux vestiaires sans un regard. Il faut rester concentré, et ne rien montrer que l'adversaire puisse exploiter pour sa prochaine ouverture." },
    { r: "c", t: "Un retour qui fait du bien au moral, et un troisième set qui s'annonce très disputé. On se retrouve dans un instant sur HandSlam TV pour le dénouement de ce duel." },
    { r: "d", t: "Un deuxième set très bien négocié pour continuer d'y croire. À l'aube de ce troisième set, c'est l'heure d'ajuster ses séquences et d'affirmer son caractère, en évitant tout péché d'orgueil." },
    { r: "c", t: "Il a su produire son effort pour revenir à hauteur de la main adverse. Il faut à présent supporter la pression, et donner son meilleur chifoumi, sans oublier les fondamentaux.", f: "Elle a su produire son effort pour revenir à hauteur de la main adverse. Il faut à présent supporter la pression, et donner son meilleur chifoumi, sans oublier les fondamentaux.", si: "gagne" },
  ],
  premier_set_net: [
    { r: "c", t: "Un set bien maîtrisé. Son adversaire doit maintenant réagir.", si: "gagne" },
    { r: "c", t: ["Ce premier set prend fin sur une Pierre bien sentie. La main adverse n'a pas su réellement l'inquiéter.", "Ce premier set prend fin sur des Ciseaux bien sentis. La main adverse n'a pas su réellement l'inquiéter.", "Ce premier set prend fin sur une Feuille bien sentie. La main adverse n'a pas su réellement l'inquiéter."] },   // (le signe du point qui donne le set, quel que soit le vainqueur)
    { r: "d", t: "Patiemment, il a assis sa victoire, sans laisser à son adversaire le temps d'installer sa riposte.", f: "Patiemment, elle a assis sa victoire, sans laisser à son adversaire le temps d'installer sa riposte.", si: "gagne" },
  ],
  premier_set_large: [
    { r: "c", t: "Une victoire sans bavure, et une piètre prestation de la main adverse. Il faut se remobiliser, sans quoi la messe est dite." },
    { r: "d", t: "Au terme de ce set, une classe d'écart semble séparer les deux mains. Il doit repenser complètement ses séquences et se montrer plus agressif dans les duels.", f: "Au terme de ce set, une classe d'écart semble séparer les deux mains. Elle doit repenser complètement ses séquences et se montrer plus agressive dans les duels.", si: "perdu" },
    { r: "c", t: "Entame de match parfaite. S'il reste en rythme pour le second set, la victoire ne lui échappera pas.", f: "Entame de match parfaite. Si elle reste en rythme pour le second set, la victoire ne lui échappera pas.", si: "gagne" },
    { r: "c", t: "Large sourire d'un côté et soupe à la grimace de l'autre. Il faudra montrer un autre visage pour rester au contact et renverser la vapeur." },
  ],
  premier_set_ecrase: [
    { r: "c", t: "Une victoire en mode rouleau compresseur. Il n'a laissé que des miettes à un adversaire dépassé par l'enjeu.", f: "Une victoire en mode rouleau compresseur. Elle n'a laissé que des miettes à un adversaire dépassé par l'enjeu.", si: "gagne" },
    { r: "c", t: "Chifoumi champagne ce soir sur le central. Les séquences se sont enchaînées comme à l'entraînement, face à une main fantomatique." },
    { r: "d", t: "Un premier set dominé de la tête et des épaules. Aucun répit pour son adversaire, qui doit à présent se ressaisir s'il veut exister à nouveau dans cette rencontre.", si: "gagne" },
  ],
  resume_set: [
    { r: "c", t: "Set bouclé, et quelle bataille !" },
    { r: "c", t: "Un set maîtrisé de bout en bout !" },
    { r: "c", t: "Un set partout, tout se jouera maintenant !", si: "un_partout" },
    { r: "c", t: "Le public retient son souffle avant la suite !" },
    { r: "d", t: "L'un a pris les commandes. À l'autre de réagir. S'il sait comment." },
    { r: "d", t: "Il faudra changer de plan. Ou en avoir un." },
    { r: "d", t: "Le rapport de force est clair. Pour l'instant." },
    // (5 novembre, répliques du porteur du projet)
    { r: "c", t: "Attention, je crois qu'il s'est foulé le poignet… non, rien de grave a priori.", f: "Attention, je crois qu'elle s'est foulé le poignet… non, rien de grave a priori.", rare: "true" },
    { r: "d", t: "Il revient bien depuis la tendinite qui l'a éloigné du central pendant plusieurs mois.", f: "Elle revient bien depuis la tendinite qui l'a éloignée du central pendant plusieurs mois.", rare: "true" },
    { r: "c", t: "Un set plein, bien construit, de bout en bout !" },   // (18 novembre, gros lot 2, choisie par le porteur du projet)
    { r: "d", t: "Un set propre. Pas spectaculaire, mais propre." },
    { r: "c", t: "Ah, quel set ! On a vu de tout !" },
    { r: "c", t: "Il a su accélérer au bon moment !", f: "Elle a su accélérer au bon moment !", si: "gagne" },
    { r: "d", t: "Le vainqueur a fait moins d'erreurs. C'est souvent comme ça que ça marche." },
    { r: "d", t: "Dans ce genre de situation, l'expérience fait toute la différence." },   // (19 novembre, bibliothèque du porteur du projet)
    { r: "d", t: "C'est typiquement le genre de point qu'on travaille à l'entraînement." },
    { r: "d", t: "C'est précisément pour ce genre de situation que la préparation mentale existe." },
    { r: "c", t: "Je me souviens d'une finale en 1997 où vous aviez réalisé le même geste, Madame !" },
  ],
  set_decisif: [
    { r: "c", t: "Set décisif ! Tout se joue maintenant !" },
    { r: "d", t: "Les statistiques ne servent plus à rien. C'est le caractère qui parle. Quand il y en a." },
    { r: "c", t: "C'est la der des ders !" },
    { r: "c", t: "Set décisif, et une place dans l'Histoire en jeu !", si: "enjeu" },
    { r: "d", t: "Un set pour un titre. Je reste calme. Pour deux.", si: "finale_tournoi" },
    { r: "d", t: "Winter is coming.", clin: "cine", retiree: true },   // (retirée le 16 novembre, demande du porteur du projet)
    { r: "c", t: "Un set ! Un seul ! Tout ce qu'ils ont, c'est maintenant !" },   // (16 novembre, choisie par le porteur du projet)
    { r: "c", t: "Les compteurs sont remis à zéro !" },
    { r: "d", t: "Rien ne va plus. Faites vos jeux." },
    { r: "d", t: "Deux sets pour s'échauffer. Le vrai match commence.", si: "troisieme_set" },
    { r: "d", t: "La fatigue va parler. Et la tête aussi." },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "c", t: "Tout se jouera dans ce dernier set !" },   // (18 novembre, gros lot 2, choisie par le porteur du projet)
    { r: "d", t: "On efface tout. Il ne reste que l'essentiel." },
    { r: "c", t: "Oh, le parfum des grands soirs ! Un set pour tout décider !" },
    { r: "d", t: "Maintenant, on va voir qui a le plus envie." },
  ],
  renversement: [
    { r: "c", t: "Mené un set à zéro, il renverse tout !", f: "Menée un set à zéro, elle renverse tout !" },
    { r: "c", t: "Le retour du siècle !" },
    { r: "c", t: "Il était dans les cordes, c'est l'autre qui finit au tapis !", f: "Elle était dans les cordes, c'est l'autre qui finit au tapis !", clin: "sport" },
    { r: "c", t: "Tête-à-queue complet dans ce match !", clin: "sport" },
    { r: "d", t: "Il a perdu une bataille. Il gagne la guerre. Classique.", f: "Elle a perdu une bataille. Elle gagne la guerre. Classique." },
    { r: "c", t: "C'est la remontada !", clin: "sport" },
    { r: "c", t: "Personne n'y croyait, sauf lui !", f: "Personne n'y croyait, sauf elle !" },   // (16 novembre, choisie par le porteur du projet)
    { r: "c", t: "Mené, et pourtant il a tout retourné !", f: "Menée, et pourtant elle a tout retourné !" },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "d", t: "Comme quoi, un match n'est jamais fini." },
    { r: "c", t: "Quel retournement de situation !" },   // (18 novembre, gros lot 2, choisie par le porteur du projet)
    { r: "d", t: "Il était parti pour perdre. Il a changé d'avis.", f: "Elle était partie pour perdre. Elle a changé d'avis." },
    { r: "c", t: "Oh, la remontée fantastique !" },
  ],
  balle_match_convertie: [
    { r: "c", t: ["Pieeeeerre ! Pierre ! Pierre !", "Ciseaaaaux ! Ciseaux ! Ciseaux !", "Feuiiiiille ! Feuille ! Feuille !"], clin: "sport", retiree: true },   // (retirée le 5 novembre)
    { r: "c", t: "Il franchit la ligne les bras levés !", f: "Elle franchit la ligne les bras levés !", clin: "sport" },
    { r: "c", t: "Après avoir vu ça, on peut dormir tranquille !", clin: "sport" },
    { r: "d", t: "Échec et mat.", clin: "sport" },
    { r: "d", t: "Hasta la vista, baby.", clin: "cine" },
    { r: "d", t: "C'est tout." },
    { r: "c", t: "Et un, et deux, et trois sets à zéro !", clin: "sport", si: "trois_zero" },
    { r: "c", t: "Une victoire gravée dans la Pierre !", seul: 0 },
    { r: "c", t: "Un coup de Pierre, un coup de maître !", seul: 0 },
    { r: "c", t: "Pierre de taille, victoire de taille !", seul: 0 },
    { r: "c", t: "Il a jeté la Pierre… et elle a fait mouche !", f: "Elle a jeté la Pierre… et elle a fait mouche !", seul: 0 },
    { r: "c", t: "C'est du solide !", seul: 0 },
    { r: "d", t: "La Pierre a parlé. Elle n'a demandé l'avis de personne.", seul: 0 },
    { r: "d", t: "La Pierre angulaire de la victoire. Évidemment.", seul: 0 },
    { r: "d", t: "On ne fait pas d'omelette sans casser des Ciseaux.", seul: 0 },
    { r: "c", t: "Il a tourné la page de son adversaire !", f: "Elle a tourné la page de son adversaire !", seul: 2 },
    { r: "c", t: "Il a écrit l'histoire… sur une belle Feuille !", f: "Elle a écrit l'histoire… sur une belle Feuille !", seul: 2 },
    { r: "c", t: "Il vient de découper son adversaire en deux !", f: "Elle vient de découper son adversaire en deux !", seul: 1 },
    { r: "c", t: "Il a taillé son adversaire en pièces !", f: "Elle a taillé son adversaire en pièces !", seul: 1 },
    { r: "c", t: "Il a coupé l'herbe sous le pied de son adversaire !", f: "Elle a coupé l'herbe sous le pied de son adversaire !", seul: 1 },
    { r: "c", t: "Il vient de couper les ponts avec la défaite !", f: "Elle vient de couper les ponts avec la défaite !", seul: 1 },
    { r: "c", t: "Il a pris les choses en main… et les Ciseaux aussi !", f: "Elle a pris les choses en main… et les Ciseaux aussi !", seul: 1 },
    { r: "d", t: "Il a tranché la question.", f: "Elle a tranché la question.", seul: 1 },
    { r: "d", t: "Il a coupé court au suspense. Merci.", f: "Elle a coupé court au suspense. Merci.", seul: 1 },
    { r: "d", t: "Une victoire taillée sur mesure.", seul: 1 },
    { r: "d", t: "Une victoire au scalpel.", seul: 1 },
    { r: "d", t: "Quelle violence… pour une Feuille.", seul: 1 },
    { r: "c", t: ["La lumière est venue de la Pierre !", "La lumière est venue des Ciseaux !", "La lumière est venue de la Feuille !"], clin: "sport" },
    { r: "c", t: "Il entre dans la légende !", f: "Elle entre dans la légende !", si: "finale_tournoi" },
    { r: "c", t: "Qualifié ! Le tableau tremble !", f: "Qualifiée ! Le tableau tremble !", si: "tableau" },
    { r: "d", t: "Un tour de plus. Ne nous emballons pas.", si: "tableau" },
    { r: "d", t: "Un titre. Enfin quelque chose à accrocher au frigo.", si: "finale_tournoi" },
    { r: "c", t: "Jeu, set et match !" },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "c", t: "C'est terminé ! Il l'a fait !", f: "C'est terminé ! Elle l'a fait !" },
    { r: "c", t: "Victoire haut la main !", si: "sans_set_perdu" },   // (16 novembre, les expressions avec « main », choisies par le porteur du projet)
    { r: "c", t: "Et c'est fini ! Il conclut avec autorité !", f: "Et c'est fini ! Elle conclut avec autorité !" },   // (18 novembre, gros lot 3, choisie par le porteur du projet)
    { r: "d", t: "Une balle de match, une seule. Efficace." },
    { r: "c", t: "Oh, la balle de match est transformée !" },
    { r: "c", t: "He's got that killer mentality!", f: "She's got that killer mentality!", en: true },   // (22 décembre, en anglais seulement : liste du porteur du projet)
  ],
  // Une victoire en deux sets à zéro, dans un match en 2 sets gagnants (18 novembre, répliques d'un testeur, ajoutées à la
  // demande du porteur du projet ; Monique, en experte). « Il » : le vainqueur (moi).
  victoire_deux_zero: [
    { r: "d", t: "Une victoire sans trembler. Il n'a jamais réellement été mis en difficulté et a su maintenir son avance tout au long de la rencontre. Pour son adversaire, il faudra un sursaut lors du prochain rendez-vous.",
      f: "Une victoire sans trembler. Elle n'a jamais réellement été mise en difficulté et a su maintenir son avance tout au long de la rencontre. Pour son adversaire, il faudra un sursaut lors du prochain rendez-vous." },
    { r: "d", t: "Victoire logique, contre une main qui n'a pas su contrarier ses offensives. Il a pris le contrôle du match et joué une partition bien rodée.",
      f: "Victoire logique, contre une main qui n'a pas su contrarier ses offensives. Elle a pris le contrôle du match et joué une partition bien rodée." },
    { r: "d", t: "Un set qui conclut une rencontre à sens unique. Il a su prendre l'initiative dès le premier set, sans laisser son opposant revenir dans le rythme de la rencontre.",
      f: "Un set qui conclut une rencontre à sens unique. Elle a su prendre l'initiative dès le premier set, sans laisser son opposant revenir dans le rythme de la rencontre." },
    { r: "d", t: "Une victoire et beaucoup de confiance après une prestation impeccable. Pour son adversaire, le manque d'engagement et l'attentisme ont rendu l'issue prévisible." },
  ],
  victoire: [
    { r: "c", t: "C'est fini ! Quel combat !" },
    { r: "c", t: "Il l'a fait !", f: "Elle l'a fait !" },
    { r: "c", t: "Et c'est la délivrance !" },
    { r: "c", t: "Un match qui fera date !" },
    { r: "c", t: "Bravo aux deux joueurs, quel spectacle !" },
    { r: "d", t: "Rideau." },
    { r: "d", t: "Mission accomplie. Sans éclat, mais accomplie." },
    { r: "d", t: "Rien à dire. Et je trouve toujours quelque chose à dire." },
    { r: "c", t: "Et c'est gagné ! Quelle démonstration de maîtrise !" },
    { r: "c", t: "Il l'a vu venir à trois kilomètres !", f: "Elle l'a vu venir à trois kilomètres !" },
    { r: "c", t: "Quel match ! Quelle audace ! Quel poignet !" },
    { r: "c", t: "Une victoire qui ne souffre d'aucune contestation !" },
    { r: "c", t: "Il avait la bonne main au bon moment !", f: "Elle avait la bonne main au bon moment !" },
    { r: "c", t: "Masterclass !" },
    { r: "c", t: "Ça, c'est du Pierre-Feuille-Ciseaux de très haut niveau !" },
    { r: "c", t: "Mesdames et messieurs, quel duel !" },
    { r: "c", t: "Ce duel va rester dans les mémoires !" },
    { r: "c", t: "Une main en or, une victoire en béton !" },
    { r: "c", t: "Une victoire en trois actes : Pierre. Feuille. Ciseaux. Légende." },
    { r: "c", t: "Ce n'était pas un simple duel. C'était une bataille pour l'éternité !", si: "finale" },
    { r: "c", t: "Il vient peut-être de changer l'histoire du Pierre-Feuille-Ciseaux !", f: "Elle vient peut-être de changer l'histoire du Pierre-Feuille-Ciseaux !", si: "finale" },
    { r: "d", t: "Propre. Net. Sans bavure." },
    { r: "d", t: "On ne reverra peut-être jamais ça. Tant mieux, j'ai eu mon compte." },
    { r: "c", t: "Et il lève les mains au ciel !", f: "Et elle lève les mains au ciel !" },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "d", t: "Une victoire construite point par point." },
    { r: "c", t: "Victoire ! Et quelle victoire !" },   // (18 novembre, gros lot 2, choisie par le porteur du projet)
    { r: "d", t: "Il l'a voulue, il l'a eue.", f: "Elle l'a voulue, elle l'a eue." },
    { r: "c", t: "Le travail paie ! Bravo !" },
    { r: "d", t: "Une victoire méritée. Je le dis rarement, profitez-en." },
    { r: "c", t: "Oh, la joie du vainqueur !" },
    { r: "c", t: "Victoire ! C'est historique !" },   // (19 novembre, bibliothèque du porteur du projet)
    { r: "c", t: "Il l'a fait ! Il l'a vraiment fait !", f: "Elle l'a fait ! Elle l'a vraiment fait !" },
    { r: "c", t: "Quel champion ! Quel mental ! Quelle main !", f: "Quelle championne ! Quel mental ! Quelle main !" },
    { r: "c", t: "Il entre dans la légende du chifoumi !", f: "Elle entre dans la légende du chifoumi !" },
    { r: "c", t: "On ne joue pas avec le destin, on le prend à pleine main !" },
    { r: "c", t: "C'est une victoire qui va laisser des traces dans les annales du sport !" },
    { r: "d", t: "La victoire est méritée, même si le déroulement reste discutable." },
    { r: "d", t: "Une bonne décision au bon moment." },
    { r: "d", t: "Il a su exploiter la faiblesse adverse.", f: "Elle a su exploiter la faiblesse adverse." },
    { r: "d", t: "C'est une victoire qui récompense une certaine discipline." },
    { r: "c", t: "He's got the whole package!", f: "She's got the whole package!", en: true },   // (22 décembre, en anglais seulement : liste du porteur du projet)
  ],
  defaite: [
    { r: "d", t: "Au revoir.", clin: "cine", retiree: true },
    { r: "c", t: "Battu, mais pas abattu !", f: "Battue, mais pas abattue !" },
    { r: "c", t: "Il reviendra !", f: "Elle reviendra !", clin: "cine", retiree: true },   // (retirée le 16 novembre, demande du porteur du projet)
    { r: "d", t: "Il faudra revoir ce match. Ou l'oublier. Je conseille l'oubli." },
    { r: "d", t: "On apprend plus d'une défaite. Il a beaucoup appris, ce soir.", f: "On apprend plus d'une défaite. Elle a beaucoup appris, ce soir." },
    { r: "d", t: "Quelqu'un peut lui expliquer les règles ?" },
    { r: "d", t: "C'est officiel : la stratégie n'était pas au rendez-vous.", retiree: true },   // (retirée le 28 octobre)
    { r: "d", t: "Il va falloir se remettre en question. Ou changer de main." },
    { r: "c", t: "Il cherche encore où il a perdu la Feuille !", f: "Elle cherche encore où elle a perdu la Feuille !", seul: 2, retiree: true },
    { r: "d", t: "La sentence est irrévocable.", clin: "cine" },
    { r: "d", t: "Il a le seum. Comme disent les jeunes.", f: "Elle a le seum. Comme disent les jeunes." },
    // (banque de commentaires du porteur du projet, branchée le 1er novembre : docs/repliques-banque-brouillon.md)
    { r: "d", t: "Le vainqueur repart avec la gloire. Le vaincu repart avec une remise en question existentielle." },
    // (le 3 novembre : seulement en fin de match, à la demande du porteur du projet ; avant, en fin de set écrasant)
    { r: "d", t: "Vous êtes le maillon faible. Au revoir !", clin: "cine" },
    { r: "c", t: "Défaite, oui, mais avec les honneurs !" },   // (16 novembre, choisie par le porteur du projet)
    { r: "d", t: "Le résultat est sévère. Mais juste. Surtout juste." },
    { r: "c", t: "Il s'incline, mais la tête haute !", f: "Elle s'incline, mais la tête haute !" },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "d", t: "Ce n'était pas son jour." },
    { r: "d", t: "Il y a eu match. Mais pas assez longtemps." },
    { r: "d", t: "Une défaite, ce n'est pas une fin. C'est une leçon. Coûteuse." },   // (18 novembre, gros lot 2, choisie par le porteur du projet)
    { r: "c", t: "Il n'a pas à rougir ! Il s'est battu jusqu'au bout !", f: "Elle n'a pas à rougir ! Elle s'est battue jusqu'au bout !" },
    { r: "d", t: "Il rentrera chez lui en refaisant le match. Plusieurs fois.", f: "Elle rentrera chez elle en refaisant le match. Plusieurs fois." },
    { r: "c", t: "Oula, la soirée a été difficile…" },
    { r: "d", t: "Il y a des jours où rien ne veut sortir. C'était celui-là." },
    { r: "c", t: "Aïe aïe aïe ! Le couperet est tombé !" },   // (19 novembre, bibliothèque du porteur du projet)
    { r: "c", t: "Quelle désillusion ! On y croyait pourtant !" },
    { r: "c", t: "C'est terrible ! Il était si près du bonheur !", f: "C'est terrible ! Elle était si près du bonheur !", si: "serre" },
    { r: "c", t: "Un silence assourdissant dans le camp des perdants !" },
    { r: "d", t: "Une défaite qui était malheureusement prévisible.", si: "outsider_moi" },
    { r: "d", t: "Il a manqué de lucidité.", f: "Elle a manqué de lucidité." },
    { r: "d", t: "Ce choix était une faute technique." },
    { r: "d", t: "Il faudra revoir les fondamentaux." },
    { r: "d", t: "Il n'a pas su lire le jeu adverse.", f: "Elle n'a pas su lire le jeu adverse." },
    { r: "d", t: "C'est le genre de défaite qui doit faire réfléchir." },
  ],
  // (« domination », « Je suis ton père », dit avant le match quand l'adversaire dominait nos face-à-face : retiré le 2 novembre,
  // à la demande du porteur du projet)
  // (« Je vous demande de vous arrêter », de Monique, est retirée le 28 octobre : c'est désormais l'arbitre qui le dit, après
  // les sifflets du public ; retirée aussi chez lui le 4 novembre : il demande le calme)
  // La mémoire du dernier match entre les deux mêmes joueurs (28 octobre, idée du porteur du projet) : dite avant le match,
  // une fois de temps en temps (annonces.js, memoireAvantMatch). « Il » : le joueur dont on parle (voir chaque moment).
  // L'ouverture de l'adversaire au dernier match (par signe : celui qu'il avait joué en premier).
  memoire_ouverture: [
    { r: "c", t: ["La dernière fois, il avait ouvert avec la Pierre !", "La dernière fois, il avait ouvert avec les Ciseaux !", "La dernière fois, il avait ouvert avec la Feuille !"],
      f: ["La dernière fois, elle avait ouvert avec la Pierre !", "La dernière fois, elle avait ouvert avec les Ciseaux !", "La dernière fois, elle avait ouvert avec la Feuille !"], signe: "adv" },
    { r: "d", t: ["Il avait ouvert avec la Pierre la dernière fois. Il a peut-être appris. Peut-être.", "Il avait ouvert avec les Ciseaux la dernière fois. Il a peut-être appris. Peut-être.", "Il avait ouvert avec la Feuille la dernière fois. Il a peut-être appris. Peut-être."],
      f: ["Elle avait ouvert avec la Pierre la dernière fois. Elle a peut-être appris. Peut-être.", "Elle avait ouvert avec les Ciseaux la dernière fois. Elle a peut-être appris. Peut-être.", "Elle avait ouvert avec la Feuille la dernière fois. Elle a peut-être appris. Peut-être."], signe: "adv" },
  ],
  // L'adversaire rejoue la même ouverture qu'au dernier match (dit après le premier coup).
  // (la première, « La mémoire, ce n'est pas son fort », est retirée le 28 octobre : rejouer la même ouverture peut être un choix)
  memoire_meme_ouverture: [
    { r: "d", t: "Il rejoue la même ouverture que la dernière fois. La mémoire, ce n'est pas son fort.", retiree: true },
    { r: "d", t: "Il rejoue la même ouverture que la dernière fois. Simple habitude, ou piège ?", f: "Elle rejoue la même ouverture que la dernière fois. Simple habitude, ou piège ?" },
    { r: "d", t: "Même ouverture. Il assume.", f: "Même ouverture. Elle assume." },
    { r: "d", t: "La même ouverture que la dernière fois. Il teste la mémoire de son adversaire.", f: "La même ouverture que la dernière fois. Elle teste la mémoire de son adversaire." },
    { r: "c", t: "Il rouvre comme au dernier match ! Il ose ! Il ose !", f: "Elle rouvre comme au dernier match ! Elle ose ! Elle ose !" },
    { r: "d", t: "Une ouverture assez prévisible." },   // (19 novembre, bibliothèque du porteur du projet)
  ],
  // Il change d'ouverture par rapport au dernier match (dit après le premier coup, une fois sur deux).
  memoire_change_ouverture: [
    { r: "d", t: "Il change d'ouverture. La dernière fois lui a servi de leçon.", f: "Elle change d'ouverture. La dernière fois lui a servi de leçon." },
    { r: "c", t: "Nouvelle ouverture ! Il a préparé ce match !", f: "Nouvelle ouverture ! Elle a préparé ce match !" },
  ],
  // Beaucoup de matchs entre eux (5 ou plus).
  memoire_habitues: [
    { r: "c", t: "Ces deux-là se connaissent par cœur ! Et ça promet !" },
    { r: "d", t: "Ils se connaissent par cœur. Ça va être un match d'échecs." },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
  ],
  // « Il » mène dans leurs face-à-face (3 matchs ou plus).
  memoire_mene: [
    { r: "d", t: "Il mène dans leurs face-à-face. Mais ça ne veut rien dire. Enfin, un peu.", f: "Elle mène dans leurs face-à-face. Mais ça ne veut rien dire. Enfin, un peu." },
    { r: "c", t: "Il mène dans leurs confrontations ! L'autre veut sa revanche !", f: "Elle mène dans leurs confrontations ! L'autre veut sa revanche !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
  ],
  // Je n'ai jamais battu cet adversaire (2 défaites ou plus).
  memoire_jamais_battu: [
    { r: "c", t: "Il n'a jamais battu cet adversaire ! Ce soir, peut-être ?", f: "Elle n'a jamais battu cet adversaire ! Ce soir, peut-être ?" },
    { r: "d", t: "Jamais battu cet adversaire. Il y a un début à tout." },
  ],
  // Le dernier match remonte à plus d'une semaine.
  memoire_retrouvailles: [
    { r: "c", t: "Ils se retrouvent pour la première fois depuis un moment !" },
    { r: "d", t: "Ça fait un moment qu'ils ne se sont pas vus. Ils ont eu le temps de réviser." },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
  ],
  // « Il » avait gagné le dernier match.
  memoire_dernier_gagne: [
    { r: "d", t: "Il avait gagné la dernière fois. Le plus dur, c'est de recommencer.", f: "Elle avait gagné la dernière fois. Le plus dur, c'est de recommencer." },
    { r: "c", t: "Il reste sur une victoire contre lui ! Il veut la confirmer !", f: "Elle reste sur une victoire ! Elle veut la confirmer !" },
    { r: "d", t: "La dernière fois, il avait gagné. Il aimerait bien que ça continue.", f: "La dernière fois, elle avait gagné. Elle aimerait bien que ça continue." },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
  ],
  // « Il » avait perdu le dernier match.
  memoire_dernier_perdu: [
    { r: "d", t: "Il reste sur une défaite contre lui. Il a eu le temps d'y penser.", f: "Elle reste sur une défaite. Elle a eu le temps d'y penser." },
    { r: "c", t: "La dernière fois, il avait perdu ! Il revient pour se venger !", f: "La dernière fois, elle avait perdu ! Elle revient pour se venger !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
  ],
  // Le vainqueur du dernier match l'avait renversé (premier set perdu).
  memoire_renverse: [
    { r: "c", t: "La dernière fois, il avait renversé le match ! Le public n'a pas oublié !", f: "La dernière fois, elle avait renversé le match ! Le public n'a pas oublié !" },
    { r: "d", t: "La dernière fois, il avait renversé le match. L'autre s'en souvient.", f: "La dernière fois, elle avait renversé le match. L'autre s'en souvient." },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
  ],
  // Son signe le plus joué au dernier match (45 % ou plus).
  memoire_favori: [
    { r: "d", t: ["La dernière fois, il avait beaucoup joué la Pierre. Il a dû y repenser.", "La dernière fois, il avait beaucoup joué les Ciseaux. Il a dû y repenser.", "La dernière fois, il avait beaucoup joué la Feuille. Il a dû y repenser."],
      f: ["La dernière fois, elle avait beaucoup joué la Pierre. Elle a dû y repenser.", "La dernière fois, elle avait beaucoup joué les Ciseaux. Elle a dû y repenser.", "La dernière fois, elle avait beaucoup joué la Feuille. Elle a dû y repenser."], signe: "adv" },
  ],
  // Le dernier match avait été très long (40 coups ou plus).
  memoire_long: [
    { r: "d", t: "Leur dernier match a duré une éternité. J'ai prévu un thermos." },
    { r: "d", t: "Leur dernier match a duré une éternité. J'ai prévu un coussin." },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
  ],
  // J'avais perdu nettement le dernier match.
  memoire_defaite_seche: [
    { r: "c", t: "Le dernier match s'était soldé par une défaite sèche… l'heure de la revanche a sonné !" },
    { r: "d", t: "La dernière fois, c'était une correction. On espère un match, cette fois." },
  ],
  // J'avais sauvé une balle de match au dernier match.
  memoire_balle_sauvee: [
    { r: "c", t: "Au dernier match, il avait sauvé une balle de match ! Le public s'en souvient !", f: "Au dernier match, elle avait sauvé une balle de match ! Le public s'en souvient !" },
  ],
  // Le dernier match s'était joué de très peu.
  memoire_serre: [
    { r: "d", t: "La dernière fois, ça s'était joué à un point. Prévoyez du temps." },
    { r: "c", t: "Leur dernier match s'était joué sur un fil ! Ça promet !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
  ],
  // Égalité dans nos face-à-face (au moins 2 victoires chacun).
  memoire_belle: [
    { r: "c", t: "Égalité parfaite dans leurs face-à-face : c'est la belle, mesdames et messieurs !" },
    { r: "d", t: "Égalité dans leurs confrontations. Il faut bien que quelqu'un passe devant." },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
  ],
  // Le même joueur a gagné les 3 derniers face-à-face (« il » : ce joueur).
  memoire_habitude: [
    { r: "d", t: "Il a gagné les derniers face-à-face. À ce stade, ce n'est plus un duel, c'est une habitude.", f: "Elle a gagné les derniers face-à-face. À ce stade, ce n'est plus un duel, c'est une habitude." },
    { r: "c", t: "Il a gagné les trois derniers ! Peut-on l'arrêter ?", f: "Elle a gagné les trois derniers ! Peut-on l'arrêter ?" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
  ],
  // Avant un grand match, le chant des supporters (3 novembre, répliques choisies par le porteur du projet).
  avant_ambiance: [
    { r: "c", t: "Écoutez-moi cette ambiance ! Les supporters sont déchaînés ce soir !" },
    { r: "c", t: "Vous entendez ça, Madame ? Le public est déjà chaud bouillant !" },
    { r: "d", t: "On ne s'entend plus. C'est presque agréable." },
    { r: "d", t: "Autant de bruit pour trois signes. J'adore ce sport." },
    { r: "c", t: "Quelle ferveur ! On se croirait en finale de Coupe du monde !" },
    // (4 novembre, choisies par le porteur du projet : aussi au début d'un match ordinaire quand le stade chante)
    { r: "c", t: "Les supporters sont chauds bouillants aujourd'hui !" },
    { r: "c", t: "Les supporters se sont déplacés en masse, et ça s'entend !" },
    { r: "c", t: "Chaude ambiance ce soir dans les gradins !" },
    { r: "c", t: "Les tribunes sont pleines à craquer ! Quel accueil pour les joueurs !" },
    { r: "c", t: "Ça chante dans tous les coins du stade ! Les joueurs vont avoir des frissons !" },
    { r: "c", t: "Le virage est en feu, et on n'a pas encore joué un seul point !" },
    { r: "c", t: "Les supporters donnent de la voix avant même le premier signe !" },
    { r: "d", t: "Beaucoup d'énergie dans les tribunes. Espérons qu'il en reste sur le court." },
    { r: "d", t: "Ils ont plus de souffle que certains joueurs." },
    { r: "d", t: "Le public est prêt. Les joueurs, on verra." },
    { r: "d", t: "Ça chante faux, mais avec conviction." },
    { r: "d", t: "Tout ce monde pour trois signes. J'en suis presque émue." },
  ],
  // Un joueur a ses chants de supporters personnalisés (chants-perso.js) : dit au début de ses matchs, pendant son chant
  // (3 novembre, répliques validées par le porteur du projet). « Il » : le joueur que le public soutient.
  perso_supporters: [
    { r: "c", t: "Écoutez ça ! Les supporters ont fait le déplacement pour lui !", f: "Écoutez ça ! Les supporters ont fait le déplacement pour elle !" },
    { r: "c", t: "Ils sont venus nombreux pour le soutenir ce soir ! Quelle ferveur !", f: "Ils sont venus nombreux pour la soutenir ce soir ! Quelle ferveur !" },
    { r: "c", t: "Tout le public scande son nom ! Il joue à domicile ce soir !", f: "Tout le public scande son nom ! Elle joue à domicile ce soir !" },
    { r: "d", t: "Il a son fan-club. Je me demande combien il les paie.", f: "Elle a son fan-club. Je me demande combien elle les paie." },
    { r: "d", t: "Des supporters rien que pour lui. Il ne faudra pas les décevoir.", f: "Des supporters rien que pour elle. Il ne faudra pas les décevoir." },
    { r: "d", t: "Un chant à son nom. Moi, à mes débuts, j'avais juste un thermos." },
  ],
  // Les répliques personnalisées d'un joueur (chants-perso.js, COMMENTAIRES_PERSO ; 18 novembre, répliques choisies par le porteur
  // du projet pour son testeur « Le Chiromancien », d'accord pour être cité) : dites seulement dans ses matchs, de temps en temps.
  // (prononcé « Kiromancien » : voir « prononciation » dans outils/voix.json)
  perso_chiromancien_presentation: [   // avant le match
    { r: "c", t: "Mesdames et mesdames… celui qui lit dans les mains de ses adversaires… le Chiromancien !" },
    { r: "c", t: "Il a vu votre défaite dans les lignes de votre main… Accueillez le Chiromancien !" },
    { r: "d", t: "Le Chiromancien. Il prétend connaître l'avenir. Moi, je connais déjà son ouverture." },
  ],
  perso_chiromancien_lecture: [   // il enchaîne les points (pendant l'échange : seulement les courtes) ou gagne un set
    { r: "c", t: "Le Chiromancien l'avait lu dans sa main !" },
    { r: "c", t: "Encore une prédiction réussie pour le Chiromancien !" },
    { r: "d", t: "Les lignes de la main ne mentent pas. Celles de son adversaire, en tout cas." },
    { r: "c", t: "Le Chiromancien voit tout venir !" },
  ],
  perso_chiromancien_perd: [   // il perd plusieurs points de suite
    { r: "d", t: "Même les voyants ont des jours sans." },
    { r: "c", t: "Oula, le Chiromancien n'avait pas vu celle-là venir !" },
  ],
  perso_chiromancien_victoire: [
    { r: "c", t: "Le Chiromancien l'avait prédit ! Victoire !" },
    { r: "d", t: "Il savait comment ça finirait. Nous, on a dû attendre." },
    { r: "c", t: "Le Chiromancien est un vrai magicien !" },   // (18 novembre, écrite par le porteur du projet)
  ],
  perso_chiromancien_feu: [   // sa main s'enflamme (6 points de suite : la petite flamme), Roland s'emballe (18 novembre, écrites par le porteur du projet)
    { r: "c", t: "Mesdames et mesdames, le Chiromancien est en feu !" },
    { r: "c", t: "Le Chiromancien est en feu, mesdames et messieurs !", retiree: true },   // (retirée le 18 novembre, demande du porteur du projet)
  ],
  perso_chiromancien_craque: [   // il menait de 3 points ou plus dans le set et se fait dépasser (8 décembre, écrite par le porteur du projet)
    { r: "c", t: "Oh ! Le Chiromancien a craqué son slip !" },
  ],
  perso_chiromancien_defaite: [
    { r: "d", t: "Sa boule de cristal était embuée ce soir." },
  ],
  // Les bots de Noël (noel.js ; 24 novembre, répliques validées par le porteur du projet) : comme les répliques personnalisées d'un
  // joueur (présentation, points, fin du match), plus le smash réussi du bot (son pouvoir).
  perso_perenoel_presentation: [
    { r: "c", t: "Ho ho ho ! Le Père Noël en personne descend sur le court central !" },
    { r: "d", t: "Il a vérifié sa liste. Deux fois. Son adversaire est sur la mauvaise." },
  ],
  perso_perenoel_lecture: [   // il enchaîne les points
    { r: "c", t: "Ho ho ho ! Le Père Noël est en pleine distribution !" },
    { r: "d", t: "Le traîneau est chargé, et il n'a pas l'intention de repartir à vide." },
  ],
  perso_perenoel_perd: [   // il perd plusieurs points de suite
    { r: "d", t: "Quelqu'un vient de se faire rayer de la liste des enfants sages." },
  ],
  perso_perenoel_smash: [   // son smash réussi (Avalanche de cadeaux : le gant emballé)
    { r: "c", t: "Et un gros smash au visage… Joyeux Noël !" },
    { r: "c", t: "Et en cadeau, un gros smash bien senti !" },
    { r: "d", t: "Il distribue des cadeaux. Pas ceux qu'on attendait." },
    { r: "c", t: "Le gant est emballé, il ne manque plus que l'étiquette !" },
    { r: "d", t: "Joli paquet. On l'ouvre à la fin du set." },
  ],
  perso_perenoel_victoire: [
    { r: "c", t: "Le Père Noël l'emporte ! Il a été très sage cette année !" },
    { r: "d", t: "Il faudra écrire une lettre plus convaincante l'an prochain." },
  ],
  perso_perenoel_defaite: [
    { r: "c", t: "Incroyable ! Le Père Noël est battu ! Il repart en traîneau, la hotte vide !" },
    { r: "d", t: "Il y aura du charbon dans certaines chaussettes cette année." },
  ],
  perso_lutin_presentation: [
    { r: "c", t: "Le Lutin entre sur le court… méfiez-vous, il adore les farces !" },
    { r: "d", t: "Il a l'air innocent. C'est justement ça, le problème." },
  ],
  perso_lutin_smash: [   // La farce : les boutons mélangés
    { r: "c", t: "Oh, le coquin ! Il a mélangé tous les boutons !" },
    { r: "c", t: "Une farce du Lutin ! Attention où vous mettez les doigts !" },
    { r: "d", t: "Pierre, Feuille, Ciseaux… mais plus dans le même ordre." },
  ],
  perso_renne_presentation: [
    { r: "c", t: "Attention, voici Comète, le renne le plus rapide du Pôle Nord !" },
    { r: "d", t: "Il paraît qu'il ne connaît pas la marche arrière. Enfin… sauf quand on l'a repéré." },
  ],
  perso_renne_smash: [   // Coup de sabot
    { r: "c", t: "Un coup de sabot à la vitesse de la lumière !" },
    { r: "c", t: "Une comète vient de traverser le court central !" },
    { r: "d", t: "Ça laisse une trace. Au sens propre." },
  ],
  perso_neige_presentation: [
    { r: "c", t: "Le Bonhomme de neige entre sur le court… et il a l'air de fondre de trac !" },
    { r: "d", t: "Il ne bouge pas beaucoup. C'est souvent le cas des bonshommes de neige." },
  ],
  perso_neige_smash: [   // Gelé
    { r: "c", t: "Brrr ! Le gant est complètement gelé !" },
    { r: "c", t: "Un smash glacial du Bonhomme de neige !" },
    { r: "d", t: "Il fallait prévoir des moufles." },
  ],
  // Le 25 décembre au matin (24 novembre, répliques choisies par le porteur du projet) : à la première ouverture de l'appli, une fois.
  noel_25: [
    { r: "c", t: "Joyeux Noël, mesdames et messieurs ! Bienvenue sur le court central, même aujourd'hui !" },
    { r: "d", t: "Joyeux Noël. J'espère que vous avez été sages. Le Père Noël, lui, vous attend pour le match du jour." },
  ],
  // L'ambiance des matchs pendant les fêtes (noel.js), de temps en temps, une fois par match au plus.
  noel_ambiance: [
    { r: "c", t: "Les flocons tombent sur le court central, quelle ambiance !", si: "flocons" },   // (5 décembre : seulement quand ils tombent vraiment)
    { r: "d", t: "Même en décembre, le chifoumi ne prend pas de vacances." },
  ],
  // Le replay (replay.js ; 6 novembre, répliques validées par le porteur du projet) : pour lancer le replay, puis selon l'action
  // (« il » : le joueur qui a fait l'action).
  replay_intro: [
    { r: "c", t: "Revoyons ça !" },
    { r: "c", t: "On le revoit au ralenti… Regardez-moi ça !" },
    { r: "c", t: "Attention, on revoit l'action !" },
    { r: "d", t: "Revoyons les images. Calmement." },
    { r: "d", t: "Au ralenti, c'est encore plus clair." },
    { r: "c", t: "Attention, ça va repasser au ralenti !" },   // (18 novembre, choisie par le porteur du projet)
    { r: "c", t: "Revivons ce moment ensemble !" },
    { r: "c", t: "On rembobine ! Regardez bien !" },
    { r: "c", t: "Et maintenant, place aux images !" },   // (19 novembre, bibliothèque du porteur du projet)
    { r: "c", t: "Ce point mérite bien un deuxième visionnage !" },
    { r: "c", t: "Quel moment de sport ! On ne s'en lasse pas !" },
    { r: "d", t: "Une séquence riche en enseignements techniques." },
    { r: "d", t: "Voilà pourquoi il ne faut jamais relâcher sa concentration." },
  ],
  // Les temps forts de fin de match : Roland annonce chaque action (18 novembre, répliques choisies par le porteur du projet).
  replay_debut: [
    { r: "c", t: "On revoit les moments forts de ce match ! D'abord, celui-ci !" },
    { r: "c", t: "Les temps forts de ce match ! On commence par ce coup-là !" },
    { r: "c", t: "Revivons les grands moments de ce match ! Le premier…" },
  ],
  replay_ensuite: [
    { r: "c", t: "Ensuite, il y a eu ce coup !" },
    { r: "c", t: "Et puis, il y a eu ce moment-là !" },
    { r: "c", t: "Un peu plus tard, regardez bien !" },
  ],
  replay_enfin: [
    { r: "c", t: "Et enfin, on revoit ce coup !" },
    { r: "c", t: "Et pour finir, le moment que tout le monde attendait !" },
    { r: "c", t: "Enfin, le dernier temps fort de ce match !" },
  ],
  replay_sauvee: [
    { r: "c", t: "Regardez ce sang-froid ! Il était au bord du gouffre !", f: "Regardez ce sang-froid ! Elle était au bord du gouffre !" },
    { r: "d", t: "Au ralenti, on voit la peur. Et puis non." },
    { r: "c", t: "On revoit la balle sauvée ! Quel sang-froid !" },   // (18 novembre, gros lot 2, choisie par le porteur du projet)
    { r: "d", t: "Au ralenti, on voit tout. Même ce qu'il ne fallait pas faire." },
    { r: "c", t: "Il a bien résisté à la pression adverse, et s'est dégagé magistralement !", f: "Elle a bien résisté à la pression adverse, et s'est dégagée magistralement !" },   // (19 novembre, commentaires d'un testeur, retouchés et choisis par le porteur du projet)
    { r: "d", t: "Face à un adversaire trop sûr de lui, il a joué juste et il est resté en vie.", f: "Face à un adversaire trop sûr de lui, elle a joué juste et elle est restée en vie." },
  ],
  replay_smash: [
    { r: "c", t: "Regardez cette belle technique ! Le geste était parfait !" },
    { r: "d", t: "Toute la puissance est dans le poignet." },
    { r: "c", t: "Revoyons ce smash ! Quelle frappe !" },   // (18 novembre, gros lot 2, choisie par le porteur du projet)
    { r: "d", t: "Même au ralenti, ça va vite." },
    { r: "d", t: "Bonne lecture, qui lui a permis de marquer son territoire." },   // (19 novembre, commentaires d'un testeur, retouchés et choisis par le porteur du projet)
    { r: "c", t: "On revoit ce choc : il n'y est pas allé de main morte !", f: "On revoit ce choc : elle n'y est pas allée de main morte !" },
    { r: "d", t: "Au ralenti, l'impact est encore plus impressionnant." },
  ],
  replay_set: [
    { r: "c", t: "Le coup qui a fait basculer le set !" },
    { r: "d", t: "Tout s'est joué là." },
    { r: "c", t: "Le point du set, au ralenti !" },   // (18 novembre, gros lot 2, choisie par le porteur du projet)
    { r: "d", t: "Tout s'est joué là. À une main près." },
  ],
  replay_serie: [
    { r: "c", t: "Il n'a rien lâché !", f: "Elle n'a rien lâché !" },
    { r: "d", t: "La patience a payé." },
    { r: "c", t: "Regardez cette série ! Il n'a rien lâché !", f: "Regardez cette série ! Elle n'a rien lâché !", type: "serie" },   // (18 novembre, gros lot 2, choisie par le porteur du projet)
    { r: "d", t: "Cinq points d'affilée. Ça ne s'improvise pas.", type: "serie" },
  ],
  // La palette du replay (11 novembre, répliques validées par le porteur du projet) : le verdict de Monique sur le point
  // (« il » : le gagnant ; pour « mauvais », le perdant). cle : seulement quand l'habitude lue est celle-là.
  replay_palette_pertinent: [
    { r: "d", t: "Il l'avait lu. Après une défaite, l'autre changeait toujours.", f: "Elle l'avait lu. Après une défaite, l'autre changeait toujours.", cle: "change_defaite" },
    { r: "d", t: "Tout était sur la palette. Il n'a eu qu'à se servir.", f: "Tout était sur la palette. Elle n'a eu qu'à se servir." },
    { r: "d", t: "Tout était écrit dans les coups d'avant. Il a su lire entre les lignes.", f: "Tout était écrit dans les coups d'avant. Elle a su lire entre les lignes." },   // (18 novembre, choisie par le porteur du projet)
    { r: "d", t: "Il connaissait la réponse avant que la question soit posée.", f: "Elle connaissait la réponse avant que la question soit posée." },
  ],
  replay_palette_propre: [
    { r: "d", t: "Il a cassé sa propre habitude au bon moment. Très propre.", f: "Elle a cassé sa propre habitude au bon moment. Très propre." },
    { r: "d", t: "Il a cassé son propre rythme juste quand il fallait. Rien à redire.", f: "Elle a cassé son propre rythme juste quand il fallait. Rien à redire." },   // (18 novembre)
    { r: "d", t: "Il a changé au bon moment. C'est tout un art.", f: "Elle a changé au bon moment. C'est tout un art." },   // (18 novembre, choisie par le porteur du projet)
    { r: "d", t: "L'habitude, il l'a créée exprès. Pour mieux la casser.", f: "L'habitude, elle l'a créée exprès. Pour mieux la casser." },
  ],
  replay_palette_mauvais: [
    { r: "d", t: "Il a rejoué la même chose. On ne peut pas faire ça à ce niveau.", f: "Elle a rejoué la même chose. On ne peut pas faire ça à ce niveau.", signes: "meme" },
    { r: "d", t: ["Il n'a pas senti le coup. Le jeu n'était clairement pas là : choisir la Pierre n'était pas la bonne option dans cette situation.", "Il n'a pas senti le coup. Le jeu n'était clairement pas là : choisir les Ciseaux n'était pas la bonne option dans cette situation.", "Il n'a pas senti le coup. Le jeu n'était clairement pas là : choisir la Feuille n'était pas la bonne option dans cette situation."], f: ["Elle n'a pas senti le coup. Le jeu n'était clairement pas là : choisir la Pierre n'était pas la bonne option dans cette situation.", "Elle n'a pas senti le coup. Le jeu n'était clairement pas là : choisir les Ciseaux n'était pas la bonne option dans cette situation.", "Elle n'a pas senti le coup. Le jeu n'était clairement pas là : choisir la Feuille n'était pas la bonne option dans cette situation."] },   // (18 novembre ; le signe : celui qu'il a joué)
    { r: "d", t: "Il a joué ce que tout le monde attendait. Son adversaire le premier.", f: "Elle a joué ce que tout le monde attendait. Son adversaire le premier." },
    { r: "d", t: "Une fois, c'est une idée. Trois fois, c'est une habitude. Et l'adversaire l'a vue.", signes: "trois" },
  ],
  // « Le jeu n'était pas là » : le perdant du point a pris la mauvaise décision (18 novembre, précision du porteur du projet : pas
  // un pari réussi). « Il » : celui qui a perdu le point ; le signe : celui qu'il a joué. (Les répliques « pari » d'avant sont
  // retirées : trois sont reprises pendant le match, dans apres_egalites_gagne ; les deux autres sont mises de côté.)
  replay_palette_pas_la: [
    { r: "d", t: "Honnêtement ? Il n'y avait rien à lire. Il a eu raison d'oser.", f: "Honnêtement ? Il n'y avait rien à lire. Elle a eu raison d'oser.", retiree: true },
    { r: "d", t: "Pas de lecture possible ici. Il a tenté sa chance, et ça a souri.", f: "Pas de lecture possible ici. Elle a tenté sa chance, et ça a souri.", retiree: true },
    { r: "d", t: "Rien sur la palette. Il fallait de l'instinct, il en avait.", f: "Rien sur la palette. Il fallait de l'instinct, elle en avait.", retiree: true },
    { r: "d", t: "Un pari. Réussi, mais un pari.", retiree: true },
    { r: "d", t: "Il n'y avait rien à voir. Il a joué quand même.", f: "Il n'y avait rien à voir. Elle a joué quand même.", retiree: true },
    { r: "d", t: "Le jeu n'était pas là. Tout indiquait un autre signe." },   // (18 novembre, choisies par le porteur du projet)
    { r: "d", t: "Il a joué ce qu'il avait envie de jouer. Pas ce que le match demandait.", f: "Elle a joué ce qu'elle avait envie de jouer. Pas ce que le match demandait." },
    { r: "d", t: ["La Pierre, ici ? Non. Le jeu n'était clairement pas là.", "Les Ciseaux, ici ? Non. Le jeu n'était clairement pas là.", "La Feuille, ici ? Non. Le jeu n'était clairement pas là."] },
    { r: "d", t: "Il s'est entêté. Le bon coup était sous ses yeux.", f: "Elle s'est entêtée. Le bon coup était sous ses yeux." },
    { r: "d", t: "Une décision difficile à défendre. Même pour moi." },
    { r: "d", t: "Un mauvais réflexe, et le point qui lui était promis lui a échappé." },   // (19 novembre, commentaires d'un testeur, retouchés et choisis par le porteur du projet)
  ],
  // La palette du replay (18 novembre, répliques choisies par le porteur du projet). Roland décrit l'action au dévoilement
  // (replay_r_…, à la place de la réplique habituelle du replay), Monique donne le verdict (replay_palette_…).
  // « Il » : le joueur dont parle le verdict (le gagnant ; pour « mauvais » et « smash_subi », celui qui a perdu le point).
  // Le piège : paire [signe répété, signe qui marque] ; n : combien de fois il l'a répété (6 : six fois ou plus).
  replay_r_piege: [
    { r: "c", t: "On voit le coup : il a enchaîné les Pierres, et il est venu cueillir son adversaire avec les Ciseaux. Magnifique mouvement !", f: "On voit le coup : elle a enchaîné les Pierres, et elle est venue cueillir son adversaire avec les Ciseaux. Magnifique mouvement !", paire: [0, 1] },
    { r: "c", t: "On voit le coup : il a enchaîné les Pierres, et il est venu cueillir son adversaire avec la Feuille. Magnifique mouvement !", f: "On voit le coup : elle a enchaîné les Pierres, et elle est venue cueillir son adversaire avec la Feuille. Magnifique mouvement !", paire: [0, 2] },
    { r: "c", t: "On voit le coup : il a enchaîné les Ciseaux, et il est venu cueillir son adversaire avec la Pierre. Magnifique mouvement !", f: "On voit le coup : elle a enchaîné les Ciseaux, et elle est venue cueillir son adversaire avec la Pierre. Magnifique mouvement !", paire: [1, 0] },
    { r: "c", t: "On voit le coup : il a enchaîné les Ciseaux, et il est venu cueillir son adversaire avec la Feuille. Magnifique mouvement !", f: "On voit le coup : elle a enchaîné les Ciseaux, et elle est venue cueillir son adversaire avec la Feuille. Magnifique mouvement !", paire: [1, 2] },
    { r: "c", t: "On voit le coup : il a enchaîné les Feuilles, et il est venu cueillir son adversaire avec la Pierre. Magnifique mouvement !", f: "On voit le coup : elle a enchaîné les Feuilles, et elle est venue cueillir son adversaire avec la Pierre. Magnifique mouvement !", paire: [2, 0] },
    { r: "c", t: "On voit le coup : il a enchaîné les Feuilles, et il est venu cueillir son adversaire avec les Ciseaux. Magnifique mouvement !", f: "On voit le coup : elle a enchaîné les Feuilles, et elle est venue cueillir son adversaire avec les Ciseaux. Magnifique mouvement !", paire: [2, 1] },
    { r: "c", t: "Regardez bien : Pierre, Pierre, Pierre… et là, les Ciseaux ! L'adversaire n'a rien vu venir !", paire: [0, 1] },
    { r: "c", t: "Regardez bien : Pierre, Pierre, Pierre… et là, la Feuille ! L'adversaire n'a rien vu venir !", paire: [0, 2] },
    { r: "c", t: "Regardez bien : Ciseaux, Ciseaux, Ciseaux… et là, la Pierre ! L'adversaire n'a rien vu venir !", paire: [1, 0] },
    { r: "c", t: "Regardez bien : Ciseaux, Ciseaux, Ciseaux… et là, la Feuille ! L'adversaire n'a rien vu venir !", paire: [1, 2] },
    { r: "c", t: "Regardez bien : Feuille, Feuille, Feuille… et là, la Pierre ! L'adversaire n'a rien vu venir !", paire: [2, 0] },
    { r: "c", t: "Regardez bien : Feuille, Feuille, Feuille… et là, les Ciseaux ! L'adversaire n'a rien vu venir !", paire: [2, 1] },
  ],
  replay_r_pertinent: [
    { r: "c", t: "Oh, regardez : il avait repéré l'habitude, et il a frappé au bon moment !", f: "Oh, regardez : elle avait repéré l'habitude, et elle a frappé au bon moment !" },
    { r: "c", t: "Il l'avait vu venir de loin ! Lecture parfaite !", f: "Elle l'avait vu venir de loin ! Lecture parfaite !" },   // (18 novembre, choisie par le porteur du projet)
    { r: "c", t: "Ah, regardez-moi ça ! Il a lu dans son jeu comme dans un livre ouvert !", f: "Ah, regardez-moi ça ! Elle a lu dans son jeu comme dans un livre ouvert !" },
    { r: "c", t: "Et voilà le travail ! Il attendait ce moment depuis trois coups !", f: "Et voilà le travail ! Elle attendait ce moment depuis trois coups !" },
    { r: "c", t: "Oh, la patience ! Il a attendu, attendu… et paf !", f: "Oh, la patience ! Elle a attendu, attendu… et paf !" },
  ],
  replay_r_propre: [
    { r: "c", t: "Et là, il a tout changé ! L'adversaire attendait encore la même chose !", f: "Et là, elle a tout changé ! L'adversaire attendait encore la même chose !", signes: "change" },
    { r: "c", t: "Et là, surprise ! Personne ne s'y attendait !" },   // (18 novembre, choisie par le porteur du projet)
    { r: "c", t: "Oh, le changement de rythme ! L'adversaire a été pris à contre-pied !" },
    { r: "c", t: "Ah, il a senti le moment ! Il a changé, et ça a payé !", f: "Ah, elle a senti le moment ! Elle a changé, et ça a payé !" },
    { r: "c", t: "Il a cassé la routine au moment parfait ! Superbe !", f: "Elle a cassé la routine au moment parfait ! Superbe !" },
  ],
  replay_r_mauvais: [
    { r: "c", t: "Oula… Il est retombé dans ses travers, et ça s'est payé cash !", f: "Oula… Elle est retombée dans ses travers, et ça s'est payé cash !" },
    { r: "c", t: "Aïe… Encore le même signe ! L'adversaire n'attendait que ça !", signes: "meme" },   // (18 novembre, choisie par le porteur du projet)
    { r: "c", t: "Oula, il s'est fait cueillir ! Trop prévisible !", f: "Oula, elle s'est fait cueillir ! Trop prévisible !" },
    { r: "c", t: "Oh non… Il a répété une fois de trop !", f: "Oh non… Elle a répété une fois de trop !", signes: "meme" },
    { r: "c", t: "Et voilà le prix de l'habitude ! Ça ne pardonne pas !" },
  ],
  replay_r_smash: [
    { r: "c", t: "Ce smash, c'est un message : le patron, c'est moi !", gagnantSet: true },
    { r: "c", t: "Revoyez-moi cette frappe ! Ça fait mal rien qu'à regarder !" },   // (18 novembre, choisie par le porteur du projet)
    { r: "c", t: "Oh, le smash ! Au ralenti, c'est encore plus violent !" },
    { r: "c", t: "Quel coup de massue ! L'adversaire n'a rien vu venir !" },
  ],
  replay_r_smash_subi: [
    { r: "c", t: "Oula, il l'a pris en pleine figure, ce smash !", f: "Oula, elle l'a pris en pleine figure, ce smash !" },
    { r: "c", t: "Aïe, aïe, aïe ! Regardez ses doigts, il ne s'en est pas remis !", f: "Aïe, aïe, aïe ! Regardez ses doigts, elle ne s'en est pas remise !" },   // (18 novembre, choisie par le porteur du projet)
    { r: "c", t: "Oula, ce smash, il va le sentir encore demain !", f: "Oula, ce smash, elle va le sentir encore demain !" },
    { r: "c", t: "Il a encaissé… et il n'a jamais vraiment récupéré !", f: "Elle a encaissé… et elle n'a jamais vraiment récupéré !" },
  ],
  replay_r_pas_la: [   // le mauvais choix (voir replay_palette_pas_la ; les trois « pari » sont reprises dans apres_egalites_gagne)
    { r: "c", t: "Un pari ! Un pur pari ! Et ça passe !", retiree: true },
    { r: "c", t: "Rien à lire, tout à risquer ! Et il ose !", f: "Rien à lire, tout à risquer ! Et elle ose !", retiree: true },
    { r: "c", t: "Ah, à pile ou face, et il tombe du bon côté !", f: "Ah, à pile ou face, et elle tombe du bon côté !", retiree: true },
    { r: "c", t: "Oh là là, mauvais choix ! Il ne fallait pas faire ça !" },   // (18 novembre, choisies par le porteur du projet)
    { r: "c", t: "Oula, c'était évident ! Il ne fallait surtout pas jouer ce coup-là !" },
    { r: "c", t: "Aïe, aïe, aïe… La mauvaise décision au pire moment !" },
    { r: "c", t: "Mais qu'est-ce qu'il a fait ? Tout le monde l'avait vu venir, sauf lui !", f: "Mais qu'est-ce qu'elle a fait ? Tout le monde l'avait vu venir, sauf elle !" },
    { r: "c", t: ["Oh non, pas la Pierre ! Pas là !", "Oh non, pas les Ciseaux ! Pas là !", "Oh non, pas la Feuille ! Pas là !"] },
    { r: "c", t: "Aïe… Il n'a pas été attentif, et il s'est fait surprendre !", f: "Aïe… Elle n'a pas été attentive, et elle s'est fait surprendre !" },   // (19 novembre, commentaires d'un testeur, retouchés et choisis par le porteur du projet)
  ],
  replay_palette_piege: [
    { r: "d", t: "Il l'a amené exactement où il voulait.", f: "Elle l'a amené exactement où elle voulait." },
    { r: "d", t: "Magnifique changement de rythme, qui a laissé son adversaire sur place." },
    { r: "d", t: "Trois coups pour endormir, un pour frapper. C'est du travail d'orfèvre.", n: 3 },
    { r: "d", t: "Quatre coups pour endormir, un pour frapper. C'est du travail d'orfèvre.", n: 4 },
    { r: "d", t: "Cinq coups pour endormir, un pour frapper. C'est du travail d'orfèvre.", n: 5 },
    { r: "d", t: "Six coups pour endormir, un pour frapper. C'est du travail d'orfèvre.", n: 6 },
    { r: "d", t: "Il a fait semblant d'être prévisible. C'est tout un art.", f: "Elle a fait semblant d'être prévisible. C'est tout un art." },
  ],
  replay_palette_smash: [
    { r: "d", t: "Il a marqué son territoire, et il a fait mal psychologiquement à son adversaire.", f: "Elle a marqué son territoire, et elle a fait mal psychologiquement à son adversaire." },
    { r: "d", t: "Il a pris le dessus mentalement après ce point.", f: "Elle a pris le dessus mentalement après ce point." },
    { r: "d", t: "Un smash au bon moment, ça vaut plus qu'un point. Ça laisse des traces." },
  ],
  replay_palette_smash_subi: [
    { r: "d", t: "Il a été marqué par ce smash. Il ne s'en est jamais vraiment remis.", f: "Elle a été marquée par ce smash. Elle ne s'en est jamais vraiment remise." },
    { r: "d", t: "Après ça, il a joué avec la peur au ventre. Et ça s'est vu.", f: "Après ça, elle a joué avec la peur au ventre. Et ça s'est vu." },
    { r: "d", t: "Ce smash-là, ses doigts s'en souviendront." },   // (18 novembre, choisie par le porteur du projet)
  ],
  // La série en cours dans leurs face-à-face (3 novembre, répliques validées par le porteur du projet) : victoires d'affilée
  // (« il » : le joueur qui enchaîne) et défaites d'affilée (« il » : le joueur qui les subit), à 3, 4, 5 et plus.
  memoire_serie_3: [
    { r: "d", t: "Il reste sur trois victoires d'affilée contre lui.", f: "Elle reste sur trois victoires d'affilée contre lui." },
    { r: "c", t: "Trois victoires de suite ! Il arrive en confiance !", f: "Trois victoires de suite ! Elle arrive en confiance !" },
  ],
  memoire_serie_4: [
    { r: "c", t: "Quatre victoires d'affilée ! Qui va enfin l'arrêter ?" },
    { r: "d", t: "Quatre de suite. L'autre commence à le prendre personnellement." },
  ],
  memoire_serie_5: [
    { r: "c", t: "Cinq victoires de suite contre lui ! C'est une série historique !" },
    { r: "d", t: "Cinq victoires d'affilée. À ce niveau, ce n'est plus une série, c'est un abonnement." },
  ],
  memoire_serie_plus: [
    { r: "d", t: "Il a gagné tous leurs derniers matchs. J'ai arrêté de compter. Lui, non.", f: "Elle a gagné tous leurs derniers matchs. J'ai arrêté de compter. Elle, non." },
    { r: "c", t: "Une série incroyable ! Il est intouchable dans ce face-à-face !", f: "Une série incroyable ! Elle est intouchable dans ce face-à-face !" },
  ],
  memoire_defaites_3: [{ r: "d", t: "Il reste sur trois défaites consécutives contre lui.", f: "Elle reste sur trois défaites consécutives contre lui." }],
  memoire_defaites_4: [{ r: "d", t: "Il reste sur quatre défaites consécutives contre lui.", f: "Elle reste sur quatre défaites consécutives contre lui." }],
  memoire_defaites_5: [{ r: "d", t: "Il reste sur cinq défaites consécutives contre lui.", f: "Elle reste sur cinq défaites consécutives contre lui." }],
  memoire_defaites_plus: [{ r: "d", t: "Il reste sur une longue série de défaites contre lui. On a arrêté de compter.", f: "Elle reste sur une longue série de défaites contre lui. On a arrêté de compter." }],
  // ---------------------------------------------------------------- banque du porteur du projet (branchée le 1er novembre)
  // Un point gagné avec un signe (« beau coup ») : de temps en temps, quand rien d'autre n'est à dire ; le texte dépend du signe
  // gagnant (seul : 0 Pierre, 1 Ciseaux, 2 Feuille). « Il » : moi.
  beau_coup: [
    { r: "c", t: "Il l'a pétrifié !", f: "Elle l'a pétrifié !", seul: 0 },
    { r: "d", t: "Sur cette pierre, il bâtit son église.", f: "Sur cette pierre, elle bâtit son église.", seul: 0 },
    { r: "c", t: "Pierre après pierre, il bâtit sa légende !", f: "Pierre après pierre, elle bâtit sa légende !", seul: 0 },
    { r: "d", t: "Un roc. Et un adversaire en miettes.", seul: 0 },
    { r: "c", t: "Il lui jette la pierre, Pierre !", f: "Elle lui jette la pierre, Pierre !", seul: 0, clin: "cine" },
    { r: "c", t: "Un coup magnifiquement ciselé !", seul: 1 },
    { r: "c", t: "C'est l'effet ciseaux !", seul: 1 },
    { r: "c", t: "Un coup de ciseaux chirurgical !", seul: 1 },
    { r: "c", t: "Magnifique ciseau retourné !", seul: 1, clin: "sport", si: "ciseau_retourne", fr: true },   // (fr : pas en anglais, « bicycle kick » retiré le 21 décembre)   // (Ciseaux gagnants juste après les Ciseaux de l'adversaire)
    { r: "c", t: "Une coupe parfaite ! Sanction immédiate !", seul: 1 },
    { r: "c", t: "Il vient de raccourcir les ambitions de son rival !", f: "Elle vient de raccourcir les ambitions de son rival !", seul: 1 },
    { r: "c", t: "La feuille est en deux, et les espoirs aussi !", seul: 1 },
    { r: "d", t: "Il a sorti les lames. Et pas pour couper le gâteau.", f: "Elle a sorti les lames. Et pas pour couper le gâteau.", seul: 1 },
    { r: "d", t: "Il taille dans le vif et découpe les espoirs adverses.", f: "Elle taille dans le vif et découpe les espoirs adverses.", seul: 1 },
    { r: "d", t: "Il lui coupe l'herbe sous le pied !", f: "Elle lui coupe l'herbe sous le pied !", seul: 1 },
    { r: "d", t: "Certains écrivent l'histoire, lui la découpe aux ciseaux.", f: "Certains écrivent l'histoire, elle la découpe aux ciseaux.", seul: 1 },
    { r: "c", t: "Et c'est le coup du millefeuille !", seul: 2 },
    { r: "d", t: "Il vient de mettre son adversaire sous pli.", f: "Elle vient de mettre son adversaire sous pli.", seul: 2 },
    { r: "c", t: "La Feuille enveloppe tout !", seul: 2 },
    { r: "c", t: "Un coup tout en douceur ! La Feuille a parlé !", seul: 2 },
    { r: "d", t: "Une feuille. Et la pierre n'y peut rien.", seul: 2 },
    { r: "d", t: "Emballé, c'est pesé.", seul: 2, retiree: true },   // (retirée le 5 novembre, à la demande du porteur du projet)
    // (5 novembre, répliques du porteur du projet)
    { r: "c", t: "Il reste solide sur ses appuis !", f: "Elle reste solide sur ses appuis !", seul: 0 },
    { r: "c", t: "Oh, quel geste !" },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "c", t: "Du grand art !" },
    { r: "c", t: "Somptueux !" },
    { r: "d", t: "Propre. Net. Sans bavure." },
    { r: "c", t: "Une main de fer dans un gant de velours !" },   // (16 novembre, les expressions avec « main », choisies par le porteur du projet)
    { r: "c", t: "De main de maître !" },
    { r: "c", t: "Ah, la main heureuse !" },
    { r: "d", t: "On connaît ses qualités chifoumistiques." },   // (17 novembre, écrite par le porteur du projet)
    { r: "d", t: "Une belle séquence, à enseigner dans les écoles de chifoumi." },
    { r: "d", t: "Un geste peu académique, mais ça passe." },
    { r: "c", t: "Un geste de grande classe !" },   // (18 novembre, gros lot 3, choisie par le porteur du projet)
    { r: "d", t: "Joli. Je n'ai rien d'autre à ajouter." },
    { r: "c", t: "Ah, la belle inspiration !" },
    { r: "d", t: "Celui-là, on le mettra dans le résumé." },
    { r: "d", t: "Classique, mais efficace." },   // (19 novembre, bibliothèque du porteur du projet)
    { r: "c", t: "Il a sorti une pierre ! Une pierre de caractère !", f: "Elle a sorti une pierre ! Une pierre de caractère !", seul: 0 },
    { r: "c", t: "If you don't like this, you don't like HandSlam!", en: true },   // (22 décembre, en anglais seulement : liste du porteur du projet)
    { r: "c", t: "A spectacular move!", en: true },
    { r: "c", t: "An MVP-calibre play!", en: true },
    { r: "c", t: "Half hand, half amazing!", en: true },
    { r: "c", t: "Slicing his opponent up!", f: "Slicing her opponent up!", en: true, seul: 1 },
    { r: "c", t: "It's Paper time on national television!", en: true, seul: 2 },
    { r: "c", t: "Paper: bull's eye!", en: true, seul: 2 },
  ],
  // Trois points d'affilée gagnés avec la Pierre.
  trois_pierres: [
    { r: "d", t: "Pierre qui roule n'amasse pas mousse.", rare: 0.08 },   // (très rare : 14 novembre, demande du porteur du projet)
    // (5 novembre, répliques du porteur du projet)
    { r: "c", t: "Il opte pour une défense en catenaccio !", f: "Elle opte pour une défense en catenaccio !" },
    { r: "c", t: "Trois Pierres, trois points ! Du béton armé !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "La Pierre, encore et toujours. Ça a le mérite d'être solide." },
  ],
  // Trois points d'affilée gagnés avec les Ciseaux, avec la Feuille.
  trois_ciseaux: [
    { r: "d", t: "Trois Ciseaux, trois points. Le coiffeur est en forme." },
    { r: "c", t: "Trois fois les Ciseaux ! Ça coupe, ça coupe, ça coupe !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Trois Ciseaux gagnants. On sent le travail de précision." },
    { r: "c", t: "Oh, trois Ciseaux d'affilée ! Coupe nette !" },
    { r: "c", t: "Scissors again, and it's in!", en: true },   // (22 décembre, en anglais seulement : liste du porteur du projet)
  ],
  trois_feuilles: [
    { r: "c", t: "Trois Feuilles gagnantes ! Il écrit son roman !", f: "Trois Feuilles gagnantes ! Elle écrit son roman !" },
    { r: "d", t: "Trois Feuilles, trois points. On tourne la page." },
    { r: "c", t: "Trois Feuilles gagnantes ! Il enveloppe tout !", f: "Trois Feuilles gagnantes ! Elle enveloppe tout !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Trois Feuilles. Il a dû recevoir une ramette pour son anniversaire.", f: "Trois Feuilles. Elle a dû recevoir une ramette pour son anniversaire." },
  ],
  // Le tout premier coup du match est une égalité.
  premiere_egalite: [
    { r: "c", t: "Premier coup… même signe ! Ils se neutralisent !" },
    { r: "c", t: "Même idée dès le premier coup ! Ça promet !" },
    { r: "d", t: "Ça commence bien. Enfin, ça ne commence pas." },
    { r: "d", t: "Premier coup, premier match nul." },
    { r: "c", t: "Ah, ils pensent pareil ! Ça va être long !" },   // (16 novembre, choisie par le porteur du projet)
    { r: "d", t: "Deux esprits, une seule idée. C'est rare. Surtout ici." },
    { r: "c", t: "Oh, même idée dès le départ !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Le premier coup ne dit rien. Sauf qu'ils pensent pareil." },
    { r: "c", t: "Ils se sont lus avant même de commencer !" },
  ],
  // Un point enfin gagné après des égalités (2 ou plus) : par moi, ou par l'adversaire.
  apres_egalites_gagne: [
    { r: "c", t: "Une feinte, une parade, une riposte ! Quel échange !" },
    { r: "c", t: "Il a fini par trouver la faille !", f: "Elle a fini par trouver la faille !" },
    { r: "c", t: "Enfin ! Le duel d'esprits a un vainqueur !" },
    { r: "c", t: "Il a lu dans ses pensées !", f: "Elle a lu dans ses pensées !" },
    { r: "d", t: "Il fallait bien que quelqu'un se décide." },
    { r: "d", t: "La patience a payé. Pour une fois." },
    { r: "c", t: "Ah, enfin ! Le verrou saute !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Il fallait bien que quelqu'un change d'avis. Ce fut lui.", f: "Il fallait bien que quelqu'un change d'avis. Ce fut elle." },
    { r: "c", t: "Après la guerre des nerfs, la délivrance !" },
    { r: "d", t: "La patience paie. Parfois. Là, oui." },
    // (18 novembre : les répliques « pari » du replay, reprises ici, enregistrements compris ; demande du porteur du projet)
    { r: "c", t: "Un pari ! Un pur pari ! Et ça passe !" },
    { r: "c", t: "Rien à lire, tout à risquer ! Et il ose !", f: "Rien à lire, tout à risquer ! Et elle ose !" },
    { r: "c", t: "Ah, à pile ou face, et il tombe du bon côté !", f: "Ah, à pile ou face, et elle tombe du bon côté !" },
    { r: "d", t: "Un pari. Réussi, mais un pari." },
    { r: "d", t: "Il n'y avait rien à voir. Il a joué quand même.", f: "Il n'y avait rien à voir. Elle a joué quand même." },
    { r: "d", t: "Honnêtement ? Il n'y avait rien à lire. Il a eu raison d'oser.", f: "Honnêtement ? Il n'y avait rien à lire. Elle a eu raison d'oser." },
    { r: "c", t: "Pump fake, pump fake again, and he scores!", f: "Pump fake, pump fake again, and she scores!", en: true },   // (22 décembre, en anglais seulement : liste du porteur du projet)
    { r: "c", t: "That's a bank shot!", en: true },
  ],
  apres_egalites_perdu: [
    { r: "c", t: "Oh, la feinte de la feinte de la feinte… ça a failli passer !" },
    { r: "c", t: "Le duel d'esprits a tourné court !" },
    { r: "d", t: "Il a cligné le premier.", f: "Elle a cligné la première." },
    { r: "d", t: "À force d'attendre, il s'est fait prendre.", f: "À force d'attendre, elle s'est fait prendre." },
    { r: "d", t: "L'autre a tenu un coup de plus." },
    { r: "c", t: "Oula, il a craqué le premier !", f: "Oula, elle a craqué la première !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Il a changé d'idée une seconde trop tôt.", f: "Elle a changé d'idée une seconde trop tôt." },
    { r: "c", t: "Le duel d'esprits a choisi son camp, et ce n'est pas le sien !" },
  ],
  // Le premier point du match perdu (de temps en temps). L'ouverture Kolodrov est inventée : l'érudition de Monique.
  // « Mauvais départ » et « Ça commence mal » : seulement à 0-3 au début du match, pas dès le premier point (remarque du
  // porteur du projet, 3 novembre : perdre le premier coup n'est pas forcément un mauvais départ).
  // Situations ajoutées le 5 novembre (répliques du porteur du projet). « Il » : moi, sauf mention.
  // 1 ou 2 points gagnés d'entrée de match.
  cueilli_a_froid: [
    { r: "c", t: "Il a cueilli à froid son adversaire !", f: "Elle a cueilli à froid son adversaire !" },
    { r: "c", t: "Il vient de climatiser l'arène !", f: "Elle vient de climatiser l'arène !" },
    { r: "c", t: "Une ouverture magistrale : ça fait trois à zéro !", si: "trois_zero_debut" },   // (17 novembre, écrite par le porteur du projet)
    { r: "c", t: "Quelle entame ! Il part pied au plancher !", f: "Quelle entame ! Elle part pied au plancher !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Il est entré dans le match avant l'autre. C'est un avantage.", f: "Elle est entrée dans le match avant l'autre. C'est un avantage." },
    { r: "c", t: "Oh, le départ canon !" },
  ],
  // Égalités sur les premiers coups du match.
  ouverture_egalites: [
    { r: "c", t: "On est en plein round d'observation !" },
    { r: "c", t: "Duel à haute intensité !" },
    { r: "c", t: "Personne ne recule !" },
    { r: "c", t: "Ça se jauge, ça se renifle !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Personne ne veut se dévoiler. Ça pourrait durer." },
    { r: "c", t: "Prudence de part et d'autre !" },
    { r: "d", t: "Deux joueurs qui se regardent en chiens de faïence." },
  ],
  // Un point gagné alors que l'adversaire venait d'en gagner 3 ou plus d'affilée.
  contre_cours: [
    { r: "c", t: "Il marque contre le cours du jeu !", f: "Elle marque contre le cours du jeu !" },
    { r: "c", t: "Ah, il reprend la main !", f: "Ah, elle reprend la main !" },   // (16 novembre, les expressions avec « main », choisies par le porteur du projet)
    { r: "d", t: "Les mouches ont changé d'âne." },   // (17 novembre, écrite par le porteur du projet)
    { r: "c", t: "Ah ! Le point qui casse la série adverse !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Enfin un point. Il commençait à oublier la sensation.", f: "Enfin un point. Elle commençait à oublier la sensation." },
    { r: "c", t: "Il stoppe l'hémorragie ! Et au bon moment !", f: "Elle stoppe l'hémorragie ! Et au bon moment !" },
    { r: "d", t: "Un point qui ne compte qu'un, mais qui pèse lourd." },
    { r: "c", t: "La série est brisée ! Tout est relancé !" },
    { r: "d", t: "Bad move, nice result.", en: true },   // (22 décembre, en anglais seulement : liste du porteur du projet)
  ],
  // Un point repris juste après en avoir perdu un.
  riposte: [
    { r: "c", t: "La réponse du berger à la bergère !" },
    { r: "c", t: "Il répond du tac au tac !", f: "Elle répond du tac au tac !" },
    { r: "c", t: "Retour à l'envoyeur !" },
    { r: "c", t: "Il répond immédiatement !", f: "Elle répond immédiatement !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Un point perdu, un point repris. L'équilibre est rétabli." },
    { r: "c", t: "Pas le temps de gamberger, il recolle aussitôt !", f: "Pas le temps de gamberger, elle recolle aussitôt !" },
    { r: "c", t: "Coup pour coup ! Quel duel !" },
    { r: "c", t: "In transition!", en: true },   // (22 décembre, en anglais seulement : liste du porteur du projet)
    { r: "c", t: "Good defence, better offence!", en: true },
  ],
  // (5 décembre, répliques du porteur du projet) Deux points perdus de suite avec le même signe, puis un point gagné à Pierre.
  clignotant: [
    { r: "c", t: "Il a mis le clignotant et s'est sagement rangé à Pierre !", f: "Elle a mis le clignotant et s'est sagement rangée à Pierre !" },
  ],
  // (5 décembre, répliques du porteur du projet) Deux points gagnés de suite, avec deux signes différents.
  deux_signes: [
    { r: "c", t: "Oh, la virgule ! La virgule qui mystifie la main d'en face !" },
    { r: "c", t: "Magnifiquement joué ! Il a enrhumé la main adverse !", f: "Magnifiquement joué ! Elle a enrhumé la main adverse !" },
    { r: "c", t: "Back to back!", en: true },   // (22 décembre, en anglais seulement : liste du porteur du projet)
    { r: "c", t: "Oh, he crosses his opponent over!", f: "Oh, she crosses her opponent over!", en: true },
    { r: "c", t: "Sidestep and bang!", en: true },
  ],
  // Feuille gagnante, puis Pierre gagnante.
  cadrage: [
    { r: "c", t: "Cadrage avec la Feuille et débordement avec la Pierre !" },
    { r: "c", t: "La Feuille pour fixer, la Pierre pour conclure ! Du grand classique !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Il prépare avec la Feuille, il finit avec la Pierre. Propre.", f: "Elle prépare avec la Feuille, elle finit avec la Pierre. Propre." },
    { r: "c", t: "Oh, le une-deux parfait !" },
  ],
  // Quatre fois le même signe d'affilée.
  quatre_meme: [
    { r: "d", t: "Il s'enferme dans un jeu stéréotypé.", f: "Elle s'enferme dans un jeu stéréotypé." },
    { r: "d", t: "Il est en panne d'inspiration.", f: "Elle est en panne d'inspiration." },
    { r: "d", t: "Quatre fois. Il a trouvé un signe qui lui plaît.", f: "Quatre fois. Elle a trouvé un signe qui lui plaît." },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "c", t: "Encore ! Il ne veut plus le lâcher, ce signe !", f: "Encore ! Elle ne veut plus le lâcher, ce signe !" },
    { r: "d", t: "Soit c'est une stratégie, soit c'est une habitude. On le saura bientôt." },
    { r: "c", t: "Oh, la même chose, encore et encore !" },
    { r: "d", t: "L'adversaire n'a plus qu'à se servir. S'il regarde." },
  ],
  // Revenu plusieurs fois à égalité dans le set.
  chasse_patate: [
    { r: "c", t: "Il est en chasse-patate !", f: "Elle est en chasse-patate !" },
    { r: "c", t: "Il reste dans la roue de son adversaire !", f: "Elle reste dans la roue de son adversaire !" },
    { r: "c", t: "Il ne lâche pas l'affaire ! Il revient encore !", f: "Elle ne lâche pas l'affaire ! Elle revient encore !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "c", t: "Toujours à la poursuite, jamais distancé !", f: "Toujours à la poursuite, jamais distancée !" },
    { r: "d", t: "Il colle au score comme un chewing-gum à une semelle.", f: "Elle colle au score comme un chewing-gum à une semelle." },
  ],
  // 8-8 (5-5 dans un set de 7).
  money_time: [
    { r: "c", t: "On entre dans le money time, chaque main compte !" },
    { r: "c", t: "Ils sont à la lutte, au coude à coude !" },   // (17 novembre, écrite par le porteur du projet)
    { r: "c", t: "On arrive dans le dur ! Chaque point vaut de l'or !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "c", t: "Huit partout ! Le set entre dans sa dernière ligne droite !", huit: true },   // (24 novembre, remarque du porteur du projet : elle était dite à 5-5 dans un set de 7)
    { r: "d", t: "C'est maintenant que les jambes tremblent. Enfin, les mains." },
    { r: "c", t: "Oh, ça se resserre ! Plus personne ne peut se permettre la moindre erreur !" },
    { r: "d", t: "Huit partout. Les calculatrices sont rangées, place au caractère.", huit: true },
    { r: "c", t: "Le money time, mesdames et messieurs ! Accrochez-vous !" },
    { r: "c", t: "Attention ! Ça peut basculer à tout moment !" },   // (19 novembre, bibliothèque du porteur du projet)
  ],
  // Un point perdu à 8-8 (5-5 dans un set de 7).
  rate_money_time: [
    { r: "c", t: "Oh non, pas ça, pas maintenant !" },
    { r: "d", t: ["Une Pierre qui fait très mal à ce moment de la partie.", "Des Ciseaux qui font très mal à ce moment de la partie.", "Une Feuille qui fait très mal à ce moment de la partie."], signe: "adv" },   // (17 novembre, écrite par le porteur du projet)
    { r: "c", t: "Aïe ! Le point qui fait mal au pire moment !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Mauvais timing. Très mauvais timing." },
    { r: "c", t: "Oula, ça, ça peut coûter le set !" },
    { r: "d", t: "On ne perd pas ce point-là. Et pourtant." },
    { r: "c", t: "Le coup est rude ! Il va falloir réagir tout de suite !" },
    { r: "d", t: "J'ai déjà vu cette erreur en finale de championnat du monde." },   // (19 novembre, bibliothèque du porteur du projet)
  ],
  // Deux points d'avance pour la première fois du set.
  le_break: [
    { r: "c", t: "Il fait le break !", f: "Elle fait le break !" },
    { r: "c", t: "Et un nouveau point : il a désormais deux longueurs d'avance !", f: "Et un nouveau point : elle a désormais deux longueurs d'avance !" },   // (17 novembre, écrite par le porteur du projet)
    { r: "d", t: "Voilà une option sérieuse sur la victoire." },
    { r: "d", t: "Ce choix traduit probablement une volonté de contrôle." },   // (19 novembre, bibliothèque du porteur du projet)
  ],
  // (17 novembre, écrites par le porteur du projet) Je mène de 6 points ou plus dans le set (une fois par set).
  lecon: [
    { r: "c", t: "Ah, c'est une leçon qu'il est en train de lui donner !", f: "Ah, c'est une leçon qu'elle est en train de lui donner !" },
    { r: "c", t: "C'est un récital !" },
    { r: "c", t: "Il dicte le tempo, l'autre a du mal à suivre !", f: "Elle dicte le tempo, l'autre a du mal à suivre !" },
    { r: "c", t: "C'est un cavalier seul !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Il joue à domicile, même quand il est à l'extérieur.", f: "Elle joue à domicile, même quand elle est à l'extérieur." },
    { r: "c", t: "Oula, l'écart se creuse dangereusement !" },
    { r: "d", t: "On commence à avoir de la peine pour l'autre." },
  ],
  // L'égalité après 10 partout (11 partout, 12 partout… ; 7 partout en sets de 7), une fois par set.
  prolongations: [
    { r: "c", t: "Oh, on est dans le temps additionnel !" },
    { r: "c", t: "Ça ne veut pas finir ! Quel set !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Ils jouent les prolongations. J'espère qu'ils ont pris une collation." },
    { r: "c", t: "Personne ne veut lâcher ce set !" },
    { r: "d", t: "Deux points d'écart. Ça a l'air simple, dit comme ça." },
  ],
  // Gagné, gagné, perdu, perdu.
  tout_a_refaire: [
    { r: "c", t: "Il avait fait le plus dur, et tout est à refaire !", f: "Elle avait fait le plus dur, et tout est à refaire !" },
    { r: "c", t: "Retour à la case départ !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Deux pas en avant, deux pas en arrière. Ça s'appelle danser." },
    { r: "c", t: "Oula, tout le bénéfice s'envole !" },
    { r: "d", t: "Il avait de l'avance. Il l'a rendue. Avec les intérêts.", f: "Elle avait de l'avance. Elle l'a rendue. Avec les intérêts." },
  ],
  // J'avais lu le réflexe de l'adversaire (il rejoue son signe), il a changé : point perdu.
  faille_ratee: [
    { r: "d", t: "Il a vu la faille, mais ça n'a pas souri.", f: "Elle a vu la faille, mais ça n'a pas souri." },
    { r: "d", t: "Son adversaire n'a pas mordu à l'hameçon." },   // (17 novembre, écrite par le porteur du projet)
    { r: "d", t: "Bien pensé. Mal tombé." },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "c", t: "Il a tenté le coup de maître… raté !", f: "Elle a tenté le coup de maître… raté !" },
    { r: "d", t: "L'idée était bonne. L'adversaire, meilleur." },
    { r: "c", t: "Oula, il s'est fait lire à son tour !", f: "Oula, elle s'est fait lire à son tour !" },
    { r: "d", t: "Nice move, bad result.", en: true },   // (22 décembre, en anglais seulement : liste du porteur du projet)
  ],
  // Quand rien d'autre n'est à dire (rarement) ; « varie » : mes trois derniers signes sont différents ; « mene » : je suis mené.
  divers: [
    { r: "c", t: "Il alterne bien son jeu !", f: "Elle alterne bien son jeu !", si: "varie" },
    { r: "c", t: "Il varie bien son jeu !", f: "Elle varie bien son jeu !", si: "varie" },
    { r: "c", t: "Il est en rythme, en jambes !", f: "Elle est en rythme, en jambes !" },
    { r: "c", t: "Un enchaînement parfaitement exécuté !" },
    { r: "c", t: "Il se bat comme un beau diable !", f: "Elle se bat comme un beau diable !", si: "mene" },
    { r: "c", t: "Il joue juste, gros QI chi-fou-mi sur le central !", f: "Elle joue juste, gros QI chi-fou-mi sur le central !" },
    { r: "c", t: "Le joueur affiche une très belle attitude.", f: "La joueuse affiche une très belle attitude." },
    { r: "c", t: "Si vous n'aimez pas ça, vous n'aimez pas le chi-fou-mi !" },
    { r: "d", t: "Il a faux, et ça lui réussit.", f: "Elle a faux, et ça lui réussit." },
    { r: "d", t: "Le chi-fou-mi, c'est très simple et c'est très compliqué." },
    { r: "c", t: "Quelle ambiance ce soir sur le central !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Le public est connaisseur. Il applaudit au bon moment." },
    { r: "c", t: "Le chifoumi, c'est la vie !" },
    { r: "d", t: "J'ai vu des matchs plus spectaculaires. Mais rarement plus serrés." },
    { r: "c", t: "On ne s'ennuie pas une seconde !" },
    { r: "d", t: "Les deux mains sont vraiment très concentrées. Leurs propriétaires aussi, j'espère." },
    { r: "c", t: "Ah, quel plaisir de commenter un tel match !" },
    { r: "c", t: "Quelle audace ! Quelle prise de risque !" },   // (19 novembre, bibliothèque du porteur du projet)
    { r: "c", t: "Les mains ont parlé !" },
    { r: "c", t: "Quel duel psychologique ! On est à deux doigts du génie !" },
    { r: "c", t: "Il a joué sa carte… enfin, sa main !", f: "Elle a joué sa carte… enfin, sa main !" },
    { r: "c", t: "Le destin vient de choisir son camp !" },
    { r: "d", t: "J'aurais personnellement joué différemment." },
    { r: "c", t: "Très beau point en transition !", point: "gagne" },   // (5 décembre, écrite par le porteur du projet)
    { r: "c", t: "Oh, le point casquette !", point: "perdu" },   // (5 décembre, écrite par le porteur du projet)
  ],
  premier_point_perdu: [
    // (13 novembre, demande du porteur du projet : après le 3e coup du match, quand il a ouvert Pierre, Feuille, Ciseaux, qu'il ne mène
    // pas et que le 3e coup ne lui a pas donné le point)
    { r: "d", t: "L'ouverture de Kolodrov, 1956… mais ça ne lui sourit pas.", clin: "sport", si: "kolodrov" },
    { r: "c", t: "Premier point pour l'adversaire ! Rien n'est joué !", si: "premier_point" },
    { r: "d", t: "Un mauvais départ. Il reste du temps. Heureusement.", si: "depart_rate" },
    { r: "d", t: "Ça commence mal. On a déjà vu pire. Rarement.", si: "depart_rate" },
    // (5 novembre, répliques du porteur du projet)
    { r: "c", t: "Il se fait surprendre !", f: "Elle se fait surprendre !", si: "premier_point" },
    { r: "d", t: "Un peu de retard à l'allumage.", si: "depart_rate" },   // (17 novembre, écrite par le porteur du projet)
    { r: "c", t: "Ce n'est qu'un point ! Le match est long !", si: "premier_point" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Un point. Ce n'est rien. Sauf si ça continue.", si: "premier_point" },
    { r: "c", t: "Oula, il démarre au ralenti !", f: "Oula, elle démarre au ralenti !", si: "depart_rate" },
    { r: "c", t: "Il est parti la fleur au fusil !", f: "Elle est partie la fleur au fusil !", si: "depart_rate" },   // (5 décembre, écrite par le porteur du projet)
    { r: "d", t: "Il est en mode diesel.", f: "Elle est en mode diesel.", si: "depart_rate" },   // (5 décembre, écrite par le porteur du projet)
  ],
  // Avant le match, parfois une seule phrase au lieu d'un dialogue : tous les matchs, les grands matchs, une revanche, entre amis.
  // Le signe porte-bonheur de Monique (18 novembre, idée du porteur du projet : elle brouille les pistes) : à la question du
  // dialogue avant_monique n° 3, sa réponse est la Feuille (dans le dialogue), la Pierre ou les Ciseaux, une fois sur trois chacune.
  monique_porte_bonheur: [
    { r: "d", t: "La Pierre. Elle ne bouge jamais. Comme mes convictions." },
    { r: "d", t: "Les Ciseaux. Parce qu'ils découpent les ambitions de l'adversaire." },
  ],
  // La formule d'ouverture avant le dialogue avec Monique (18 novembre, demande du porteur du projet) : bonjour ou bonsoir.
  presentation_direct: [
    { r: "c", t: "Bienvenue ! Nous sommes en direct du court central. Mesdames et messieurs, bonsoir !", si: "soir" },
    { r: "c", t: "Bienvenue ! Nous sommes en direct du court central. Mesdames et messieurs, bonjour !", si: "jour" },
    // (18 novembre, d'autres formules choisies par le porteur du projet ; « bonjour » avant 18 h)
    { r: "c", t: "Nous sommes en direct du court central. Bonsoir !", si: "soir" },
    { r: "c", t: "Nous sommes en direct du court central. Bonjour !", si: "jour" },
    { r: "c", t: "Bienvenue pour ce match de gala, en direct du court central. Mesdames et messieurs, bonsoir !", si: "soir" },
    { r: "c", t: "Bienvenue pour ce match de gala, en direct du court central. Mesdames et messieurs, bonjour !", si: "jour" },
    { r: "c", t: "Mesdames et messieurs, bonsoir, et bienvenue sur le court central !", si: "soir" },
    { r: "c", t: "Mesdames et messieurs, bonjour, et bienvenue sur le court central !", si: "jour" },
    { r: "c", t: "Bonsoir à toutes et à tous ! Nous voici en direct du court central.", si: "soir" },
    { r: "c", t: "Bonjour à toutes et à tous ! Nous voici en direct du court central.", si: "jour" },
    { r: "c", t: "Le court central est plein à craquer. Bonsoir, et bienvenue !", si: "soir" },
    { r: "c", t: "Le court central est plein à craquer. Bonjour, et bienvenue !", si: "jour" },
    { r: "c", t: "En direct du court central, bonsoir et bienvenue dans ce rendez-vous du HandSlam !", si: "soir" },
    { r: "c", t: "En direct du court central, bonjour et bienvenue dans ce rendez-vous du HandSlam !", si: "jour" },
    { r: "c", t: "Bonsoir et bienvenue ! Les lumières sont allumées sur le court central.", si: "soir" },
    { r: "c", t: "Bonjour et bienvenue ! Les lumières sont allumées sur le court central.", si: "jour" },
    { r: "c", t: "Bienvenue sur le court central !" },
    { r: "c", t: "Bienvenue à vous qui nous rejoignez en direct du court central !" },
    { r: "c", t: "Bienvenue au cœur du court central, où tout est prêt pour le spectacle !" },
    { r: "c", t: "Mesdames et messieurs, installez-vous : nous sommes en direct du court central !" },
  ],
  avant_seul: [
    { r: "c", t: "Affrontement sous haute tension !" },
    { r: "c", t: "Les deux joueurs entrent dans l'arène. Pas un sourire. Pas un regard de trop." },
    { r: "c", t: "Les mains sont prêtes, les esprits sont affûtés. Le spectacle peut commencer !" },
    { r: "c", t: "La pression monte, les poignets sont chauds !" },
    { r: "d", t: "Ce soir, il n'y aura qu'un vainqueur. Et probablement un mauvais perdant." },
    { r: "d", t: "Deux joueurs, trois signes, un seul objectif : humilier son prochain." },
    { r: "d", t: "Ce soir, on ne règle pas ses comptes. On les découpe." },
    { r: "c", t: "Les supporters adverses, qui ont fait le déplacement, font entendre leur voix. Un dispositif de sécurité renforcé a été déployé, et toutes les mains à l'effigie des Ciseaux ont été retirées." },   // (17 novembre, écrite par le porteur du projet)
    { r: "c", t: "C'est l'heure de vérité pour les deux compétiteurs qui entrent en lice. On va voir si les séances vidéo, l'analyse des data et les gammes répétées tout au long de la semaine vont porter leurs fruits." },
  ],
  avant_seul_grand: [
    { r: "c", t: "Parfum de Ligue des champions ce soir !", clin: "sport" },
    { r: "c", t: "La victoire ou la misère : pas d'autre alternative pour les deux mains qui rejoignent le central." },   // (17 novembre, écrite par le porteur du projet)
    { r: "c", t: "Bienvenue pour notre match grand format. Le central est à guichet fermé, pour une rencontre au parfum de Ligue des champions.", clin: "sport" },
    { r: "d", t: "Match sous haute tension. Les deux adversaires ont beaucoup à perdre. On risque d'assister à une entame très crispée, les deux mains ne voulant pas être poussées à la faute." },
  ],
  avant_seul_revanche: [
    { r: "d", t: "Ils se connaissent par cœur. Malheureusement, ils se connaissent aussi les défauts." },
    { r: "d", t: "Une vieille rivalité, quelques rancœurs, et trois signes pour régler tout ça." },
    { r: "d", t: "Il paraît qu'ils ne s'apprécient guère. Heureusement, le chifoumi ne nécessite aucun dialogue." },
    { r: "c", t: "Rencontre de gala ce soir sur le central, avec deux adversaires qui se connaissent parfaitement." },   // (17 novembre, écrite par le porteur du projet)
  ],
  avant_seul_amis: [
    { r: "c", t: "Amis dans la vie, ennemis dans l'arène ! Enfin, c'est ce qu'ils racontent avant le premier coup." },
    { r: "d", t: "Il paraît qu'ils sont très bons amis. On va voir combien de temps cette amitié résiste à une défaite." },
    { r: "d", t: "Ils sont venus ensemble, ils repartiront ensemble… enfin, si le perdant accepte de suivre." },
    { r: "d", t: "Les meilleurs amis du monde. Jusqu'au moment où l'un des deux sort une pierre avec un sourire suspect." },
    { r: "d", t: "Ils se connaissent, ils s'apprécient, ils se respectent. Enfin, pour l'instant." },
    { r: "d", t: "Il y a des amitiés qui durent toute une vie. Et puis il y a celles qui se terminent sur un ciseau mal anticipé." },
  ],
  // ---------------------------------------------------------------- le smash (validé le 1er novembre)
  // « Il » : moi. deMoi : la phrase parle du smasheur, donc seulement pour mes smashs (pour ceux de l'adversaire, les autres).
  // Mon smash gagne le point (l'adversaire est sonné).
  smash_reussi: [
    { r: "c", t: "QUEL SMASH !" },
    { r: "c", t: "Il a tout mis dans ce coup !", f: "Elle a tout mis dans ce coup !" },
    { r: "c", t: "Le smash est passé ! Imparable !" },
    { r: "c", t: "Ça, c'est un coup de massue !" },
    { r: "d", t: "Un smash. Et un adversaire en morceaux." },
    { r: "d", t: "Il a frappé fort. Pour une fois, il a frappé juste.", f: "Elle a frappé fort. Pour une fois, elle a frappé juste." },
    // (idées d'un testeur, validées le 1er novembre ; seul : selon le signe du smash)
    { r: "c", t: "Avec autorité !" },
    { r: "c", t: "Il monte au filet, et ça paye !", f: "Elle monte au filet, et ça paye !" },
    { r: "c", t: "C'est le point du K.-O. !" },
    { r: "c", t: "Il éteint son adversaire !", f: "Elle éteint son adversaire !" },
    { r: "c", t: "Il fait montre de tout son talent !", f: "Elle fait montre de tout son talent !" },
    { r: "c", t: "Il est en train de rentrer dans la tête de son adversaire !", f: "Elle est en train de rentrer dans la tête de son adversaire !" },
    { r: "d", t: "Un point d'exclamation sur sa victoire." },
    { r: "d", t: "Retour à l'école pour son adversaire !" },
    { r: "d", t: "Il amuse la galerie.", f: "Elle amuse la galerie." },
    { r: "d", t: "Celui-là, c'était pour les photographes." },
    { r: "c", t: "La feuille A4 ! Format grand smash !", seul: 2 },
    { r: "d", t: "Une feuille A4. Pliée en quatre, l'adversaire.", seul: 2 },
    { r: "c", t: "La cisaille ! Il a tout tranché !", f: "La cisaille ! Elle a tout tranché !", seul: 1 },
    { r: "d", t: "La cisaille. Net et sans bavure.", seul: 1 },
    { r: "c", t: "Le rocher dévale ! Rien ne l'arrête !", seul: 0 },
    { r: "d", t: "Un rocher. L'adversaire ne s'en relèvera pas tout de suite.", seul: 0 },
    // (5 novembre, répliques du porteur du projet)
    { r: "c", t: "Il secoue le cocotier !", f: "Elle secoue le cocotier !", si: "apres_egalites" },
    { r: "c", t: "Il tape du poing sur la table !", f: "Elle tape du poing sur la table !", si: "apres_egalites" },
    { r: "c", t: "Coup de canon !" },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "c", t: "Imparable !" },
    { r: "d", t: "Bon. Il a tapé comme une mule.", f: "Bon. Elle a tapé comme une mule.", deMoi: true },
    { r: "c", t: "Oula ! Il n'y est pas allé de main morte !", f: "Oula ! Elle n'y est pas allée de main morte !", deMoi: true },   // (16 novembre, les expressions avec « main », choisies par le porteur du projet)
    { r: "d", t: "Il a eu la main lourde. Pour l'autre, surtout.", f: "Elle a eu la main lourde. Pour l'autre, surtout.", deMoi: true },
    { r: "c", t: "Oh, le smash spectaculaire ! Il épate la galerie !", f: "Oh, le smash spectaculaire ! Elle épate la galerie !", deMoi: true },   // (17 novembre, écrite par le porteur du projet)
    { r: "c", t: "C'était à quitte ou double : ce sera double !" },
    { r: "c", t: "Un gros smash qui lui claque en pleine figure !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "c", t: "Oula, le smash lui claque en pleine face !" },
    { r: "c", t: "Quelle frappe !" },   // (18 novembre, gros lot 3, choisie par le porteur du projet)
    { r: "d", t: "Ça claque. Et ça compte." },
    { r: "c", t: "Oh, le smash dévastateur !" },
    { r: "d", t: "Il fallait le sortir. Il l'a sorti.", f: "Il fallait le sortir. Elle l'a sorti.", deMoi: true },
    { r: "c", t: "What a banger!", en: true },   // (22 décembre, en anglais seulement : liste du porteur du projet)
    { r: "c", t: "From downtown!", en: true },
    { r: "c", t: "From deep!", en: true },
    { r: "c", t: "And he slams it home with authority!", f: "And she slams it home with authority!", en: true },
    { r: "c", t: "Watch out, that's gonna hurt!", en: true },
    { r: "c", t: "Boomshakalaka!", en: true },
  ],
  // Le smash de l'adversaire gagne le point : je suis sonné.
  smash_sonne: [
    { r: "c", t: "Il est sonné ! Il cherche ses repères !", f: "Elle est sonnée ! Elle cherche ses repères !" },
    { r: "c", t: "Il titube ! Il est groggy !", f: "Elle titube ! Elle est groggy !" },
    { r: "d", t: "Il voit des étoiles. Moi aussi, parfois.", f: "Elle voit des étoiles. Moi aussi, parfois." },
    { r: "d", t: "Comptez jusqu'à quatre. Il revient.", f: "Comptez jusqu'à quatre. Elle revient." },
    { r: "c", t: "Oula, il accuse le coup !", f: "Oula, elle accuse le coup !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Ça résonne encore dans ses doigts." },
    { r: "c", t: "Il est touché ! Il doit se reprendre !", f: "Elle est touchée ! Elle doit se reprendre !" },
    { r: "d", t: "Un smash comme ça, ça laisse des traces. Et des bleus." },
    { r: "c", t: "Il doit secouer la tête et repartir !", f: "Elle doit secouer la tête et repartir !" },
  ],
  // Un smash qui perd le point.
  smash_rate: [
    { r: "c", t: "Il a tout tenté… et tout raté !", f: "Elle a tout tenté… et tout raté !", deMoi: true },
    { r: "c", t: "Le smash finit dans le filet !" },
    { r: "d", t: "Beaucoup d'élan. Peu de résultat." },
    { r: "d", t: "Frapper fort, c'est bien. Frapper juste, c'est mieux." },
    { r: "d", t: "Il a smashé dans le vide. Le vide a gagné.", f: "Elle a smashé dans le vide. Le vide a gagné.", deMoi: true },
    { r: "c", t: "Le smash s'envole dans les tribunes !" },   // (16 novembre, choisie par le porteur du projet)
    { r: "d", t: "Il a frappé comme un sourd. Et visé comme un aveugle.", f: "Elle a frappé comme une sourde. Et visé comme une aveugle.", deMoi: true },
    { r: "c", t: "Raté ! Il a voulu forcer le passage !", f: "Raté ! Elle a voulu forcer le passage !", deMoi: true },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "d", t: "Trop appuyé." },
    { r: "c", t: "Et le smash fait pschitt !" },   // (17 novembre, écrite par le porteur du projet)
    { r: "d", t: "Ça manque un peu de percussion." },
    { r: "c", t: "He just pulled the chair, and his opponent fell backwards!", f: "She just pulled the chair, and her opponent fell backwards!", en: true, adv: true },   // (22 décembre, en anglais seulement : liste du porteur du projet)
    { r: "d", t: "Unlucky shot on this play.", en: true },
  ],
  // Un smash sur une égalité.
  smash_bloque: [
    { r: "c", t: "Bloqué ! Le mur a tenu !" },
    { r: "c", t: "Smash contré ! Quelle lecture !" },
    { r: "d", t: "Il a smashé dans un mur. Le mur ne s'est pas excusé.", f: "Elle a smashé dans un mur. Le mur ne s'est pas excusé.", deMoi: true },
    { r: "d", t: "Tout ce bruit pour une égalité." },
    { r: "c", t: "Contre monumental !" },   // (16 novembre, choisie par le porteur du projet)
    { r: "d", t: "Enfoncer la porte, c'était l'idée. La porte était blindée.", deMoi: true },
    { r: "c", t: "La main ferme pour stopper le smash !" },   // (16 novembre, les expressions avec « main », choisies par le porteur du projet)
    { r: "d", t: "Main de fer. Le smash s'est cassé les dents." },
    { r: "c", t: "Rien ne passe ! Le mur a tenu !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Toute cette énergie pour une égalité. Quel gâchis." },
    { r: "c", t: "Oh, le smash s'écrase sur une défense de fer !" },
    { r: "c", t: "With the rejection!", en: true, adv: true },   // (22 décembre, en anglais seulement : liste du porteur du projet)
    { r: "c", t: "No, no, no, not in my house!", en: true, adv: true },
    { r: "c", t: "Oh, he gives his opponent the finger wag!", f: "Oh, she gives her opponent the finger wag!", en: true, adv: true },
  ],
  // Les deux joueurs smashent le même coup.
  smash_double: [
    { r: "c", t: "Double smash ! Ça tape de partout !" },
    { r: "d", t: "Deux smashs. Aucune finesse. Beaucoup de bruit." },
    { r: "c", t: "Les deux smashent en même temps ! C'est la guerre totale !" },   // (16 novembre, choisie par le porteur du projet)
    { r: "d", t: "Deux marteaux, zéro clou." },
    { r: "c", t: "Choc des titans au milieu du court !" },
    { r: "d", t: "Tout en délicatesse." },   // (16 novembre, plus classiques, choisies par le porteur du projet)
    { r: "c", t: "Ils en viennent aux mains !" },   // (16 novembre, les expressions avec « main », choisies par le porteur du projet)
    { r: "c", t: "Les deux en même temps ! Ça fait des étincelles !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Deux smashs. Personne ne voulait être poli." },
    { r: "c", t: "Oula, quel fracas au milieu du court !" },
    { r: "d", t: "Les deux mains ont la même inspiration, et se neutralisent.", si: "egalite" },   // (19 novembre, commentaires d'un testeur, retouchés et choisis par le porteur du projet)
    { r: "c", t: "Ils accélèrent ensemble… et personne ne prend le dessus !", si: "egalite" },
  ],
  // Les effets du match (16 novembre, répliques choisies par le porteur du projet) : ma main prend feu (8 points de suite),
  // un feu (la flamme ou plus) qui s'éteint, chez l'un ou l'autre.
  // Le signe abîmé par un smash (18 novembre, répliques choisies par le porteur du projet) : plus tard dans le même set, le joueur
  // rejoue ce signe et perd le point. seul : le signe abîmé ; deMoi : seulement quand c'est moi (pour « il » ou « elle »).
  signe_abime: [
    { r: "c", t: "Il n'impressionne plus vraiment avec ses Ciseaux tout pétés !", f: "Elle n'impressionne plus vraiment avec ses Ciseaux tout pétés !", seul: 1, deMoi: true },
    { r: "d", t: "Des Ciseaux ébréchés, ça ne coupe plus grand-chose.", seul: 1 },
    { r: "c", t: "Oula, ces Ciseaux tout cabossés ne font plus peur à personne !", seul: 1 },
    { r: "c", t: "Il n'impressionne plus vraiment avec sa Pierre fissurée !", f: "Elle n'impressionne plus vraiment avec sa Pierre fissurée !", seul: 0, deMoi: true },
    { r: "d", t: "Une Pierre fêlée, c'est déjà presque du gravier.", seul: 0 },
    { r: "c", t: "Oh, cette Pierre en morceaux ne fait plus trembler personne !", seul: 0 },
    { r: "c", t: "Il n'impressionne plus vraiment avec sa Feuille déchirée !", f: "Elle n'impressionne plus vraiment avec sa Feuille déchirée !", seul: 2, deMoi: true },
    { r: "d", t: "Une Feuille en lambeaux, ça n'enveloppe plus rien.", seul: 2 },
    { r: "c", t: "Ah, cette Feuille toute froissée ne fait plus illusion !", seul: 2 },
  ],
  // Le gros lot 3 (18 novembre, nouvelles situations choisies par le porteur du projet) :
  //   signe_fetiche : 5 points gagnés avec le même signe dans le set (le signe dit : celui-là ; deMoi : seulement pour moi) ;
  //   match_long : 60 coups ou plus (une fois par match) ; david_mene / favori_mene / david_gagne : un écart de niveau d'au
  //   moins 200 points (le moins bien classé mène de 3 points, le favori mène de 3 points, le moins bien classé gagne le match).
  signe_fetiche: [
    { r: "c", t: ["Encore la Pierre ! C'est son arme fatale ce soir !", "Encore les Ciseaux ! C'est son arme fatale ce soir !", "Encore la Feuille ! C'est son arme fatale ce soir !"] },   // (18 novembre, gros lot 3, choisie par le porteur du projet)
    { r: "d", t: ["La Pierre lui réussit. Il aurait tort de s'en priver. Pour l'instant.", "Les Ciseaux lui réussissent. Il aurait tort de s'en priver. Pour l'instant.", "La Feuille lui réussit. Il aurait tort de s'en priver. Pour l'instant."], f: ["La Pierre lui réussit. Elle aurait tort de s'en priver. Pour l'instant.", "Les Ciseaux lui réussissent. Elle aurait tort de s'en priver. Pour l'instant.", "La Feuille lui réussit. Elle aurait tort de s'en priver. Pour l'instant."], deMoi: true },
    { r: "c", t: ["Oh, la Pierre, toujours la Pierre ! Et ça marche !", "Oh, les Ciseaux, toujours les Ciseaux ! Et ça marche !", "Oh, la Feuille, toujours la Feuille ! Et ça marche !"] },
    { r: "d", t: ["Cinq points avec la Pierre. L'adversaire devrait peut-être s'en apercevoir.", "Cinq points avec les Ciseaux. L'adversaire devrait peut-être s'en apercevoir.", "Cinq points avec la Feuille. L'adversaire devrait peut-être s'en apercevoir."] },
    { r: "c", t: "Ah, ce signe-là, il le maîtrise sur le bout des doigts !", f: "Ah, ce signe-là, elle le maîtrise sur le bout des doigts !", deMoi: true },
    { r: "c", t: "This hand is my hand, my dear friend!", en: true, deMoi: true },   // (22 décembre, en anglais seulement : liste du porteur du projet)
  ],
  match_long: [
    { r: "c", t: "Quel marathon, mesdames et messieurs !" },   // (18 novembre, gros lot 3, choisie par le porteur du projet)
    { r: "d", t: "On a commencé ce match en automne. Je crois qu'on est en hiver." },
    { r: "c", t: "Oula, ce match est interminable ! Et on adore ça !" },
    { r: "d", t: "Ils ont dû oublier qu'il y a un vainqueur à la fin." },
    { r: "c", t: "Les deux refusent de céder ! Quel combat !" },
    { r: "d", t: "Je propose une pause. Personne ne m'écoute." },
  ],
  david_mene: [
    { r: "c", t: "Le petit est en train de faire trembler le grand !" },   // (18 novembre, gros lot 3, choisie par le porteur du projet)
    { r: "d", t: "Le classement, c'est sur le papier. Le papier ne joue pas." },
  ],
  favori_mene: [
    { r: "c", t: "Oh, la logique est respectée pour l'instant !" },   // (18 novembre, gros lot 3, choisie par le porteur du projet)
    { r: "d", t: "Le favori fait son travail. Sans éclat, mais il le fait." },
  ],
  david_gagne: [
    { r: "c", t: "Quel exploit ! David a terrassé Goliath !" },   // (18 novembre, gros lot 3, choisie par le porteur du projet)
    { r: "d", t: "Un résultat qui va faire parler dans les vestiaires." },
  ],
  main_en_feu: [
    { r: "c", t: "Attention, il est en feu ! Appelez les pompiers !", f: "Attention, elle est en feu ! Appelez les pompiers !" },
    { r: "d", t: "Quelqu'un a un extincteur ?" },
    { r: "c", t: "Oh, la main chaude !" },   // (16 novembre, les expressions avec « main », choisies par le porteur du projet)
    { r: "c", t: "Ça brûle ! Il est intouchable !", f: "Ça brûle ! Elle est intouchable !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Attention, ça chauffe. Je recule ma chaise." },
    { r: "c", t: "Oh, il met le feu au court central !", f: "Oh, elle met le feu au court central !" },
  ],
  feu_eteint: [
    { r: "d", t: "Et le feu s'éteint. Il restera un peu de fumée." },
    { r: "d", t: "Et pschitt. Il ne reste que la fumée." },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "c", t: "Le feu s'éteint ! L'adversaire a trouvé l'extincteur !" },
    { r: "d", t: "Les flammes sont retombées. Les cendres, elles, restent." },
  ],
  // La poignée de main (2 novembre, répliques choisies par le porteur du projet ; voir poignee.js : situationPoignee).
  // Une poignée normale n'est pas commentée.
  poignee_franche: [
    { r: "c", t: "Ça, c'est du respect ! Deux vraies poignées de main !" },
    { r: "d", t: "Une belle poignée de main, on sent un grand respect mutuel." },
    { r: "c", t: "Une vraie poignée de main d'hommes ! Et de femmes !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Une poignée de main sincère. Ça se fait rare." },
    { r: "c", t: "Bel exemple de fair-play sur le central !" },
  ],
  poignee_contraste: [
    { r: "c", t: "Très belle accolade…" },
    { r: "d", t: "Un des deux avait envie de serrer. L'autre, non." },
    { r: "d", t: "La chaleur humaine, à sens unique." },
    { r: "d", t: "L'un serre, l'autre glisse. C'est toute une histoire." },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "c", t: "Oh, pas le même enthousiasme des deux côtés !" },
  ],
  poignee_froide: [
    { r: "c", t: "Brrr… un vent de fraîcheur sur le court, Madame !" },
    { r: "d", t: "Ils ne partiront pas en vacances ensemble." },
    { r: "c", t: "Oula, il fait froid tout à coup !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Ils se serrent la main comme on signe un constat." },
  ],
  poignee_legere: [
    { r: "d", t: "Du bout des doigts. Le strict minimum." },
    { r: "c", t: "Une poignée de main… minimaliste !" },
    { r: "c", t: "Une poignée de main du bout des doigts !" },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Effleurée. À peine." },
  ],
  humain: [
    { r: "c", t: "C'est un duel ! Un vrai ! Les yeux dans les yeux !" },
    { r: "d", t: "Ils se connaissent. Et ça se voit." },
    { r: "d", t: "Entre amis, il n'y a pas de pitié." },
    { r: "d", t: "Ils se connaissent. Les surprises seront rares. Ou nombreuses." },   // (18 novembre, gros lot 1, choisie par le porteur du projet)
    { r: "d", t: "Un duel entre amis. Les plus cruels." },
  ],
  // L'avant-match en trois temps, 10 à 15 secondes (19 novembre, bibliothèque du porteur du projet) : l'ouverture (Roland),
  // le cœur (les dialogues habituels, ou Monique qui pose le décor), le lancement (si le temps manque). Voir annoncesAvantMatch.
  avant_ouverture: [
    { r: "c", t: "Mesdames et messieurs, ils sont deux, ils n'ont que leurs mains, mais ils vont tout donner !" },
    { r: "c", t: "Mesdames et messieurs, c'est le choc du soir ! Le public retient son souffle… Enfin, ceux qui regardent." },
    { r: "c", t: "C'est un grand jour pour le sport, Monique ! La tension monte, et on n'a pas encore joué un seul coup !" },
    { r: "c", t: "Mesdames et messieurs, c'est le choc du soir ! On sent une tension absolument phénoménale !" },
    { r: "c", t: "Deux joueurs, trois possibilités, une seule vérité ! Mesdames et messieurs, la tension monte !" },
    { r: "c", t: "L'histoire est en marche ! Enfin… elle attend le premier geste. Mais elle est en marche !" },
    { r: "c", t: "Mesdames et messieurs, bonsoir ! Le court central est plein, et l'ambiance est électrique !" },
    { r: "c", t: "Mesdames et messieurs, installez-vous : ça va commencer, et ça va chauffer !" },
    { r: "c", t: "Mesdames et messieurs, bonsoir et bienvenue ! Les mains sont échauffées, le public est chaud : c'est le choc du soir !" },   // (19 novembre, choisies par le porteur du projet)
    { r: "c", t: "Mesdames et messieurs, les lumières s'allument sur le court central… La tension monte !" },
    { r: "c", t: "Ah, mesdames et messieurs, quelle soirée ! Le chifoumi est à l'honneur, et le court central est en ébullition !" },
    { r: "c", t: "Mesdames et messieurs, il y a des matchs qu'on attend toute une saison. Celui-ci en fait partie !" },
    { r: "c", t: "Bonsoir à tous ! Deux mains, un seul vainqueur, et des millions de possibilités !" },
    { r: "c", t: "Mesdames et messieurs, retenez votre souffle : le grand frisson est pour maintenant !" },
    { r: "c", t: "Oh, quelle ambiance ! Mesdames et messieurs, on va vivre un grand moment de sport !" },
    { r: "c", t: "Mesdames et messieurs, les gradins tremblent ! Le match peut commencer d'une seconde à l'autre !" },
    { r: "c", t: "Mesdames et messieurs, posez vos téléphones… Enfin, non, gardez-les : c'est là que ça se passe !" },
    { r: "c", t: "Bienvenue sur le central ! Pierre, Feuille, Ciseaux : trois armes, deux joueurs, une seule gloire !" },
    { r: "c", t: "Mesdames et messieurs, c'est l'heure ! Les mains sont prêtes, les cœurs battent, la tension est à son comble !" },
    { r: "c", t: "Ah, mesdames et messieurs, je le sens : ce soir, il va se passer quelque chose !" },
    { r: "c", t: "Mesdames et messieurs, l'arbitre est en place, les joueurs aussi… L'histoire peut s'écrire !" },
    { r: "c", t: "Mesdames et mesdames, bonsoir ! On m'annonce un duel de très haute volée !" },
    { r: "c", t: "Mesdames et messieurs, le central est plein à craquer ! On n'a jamais vu ça… depuis hier soir !" },
    { r: "c", t: "Bonsoir et bienvenue ! Monique est à mes côtés, le public est en feu : tout est réuni pour un grand match !" },
    { r: "c", t: "Mesdames et messieurs, on y est ! Le moment que tout le monde attendait !" },
    { r: "c", t: "Mesdames et messieurs, faites du bruit pour les deux joueurs ! Le choc peut commencer !" },
    { r: "c", t: "Ah, le parfum des grands soirs ! Mesdames et messieurs, bienvenue sur le court central !" },
    { r: "c", t: "Mesdames et messieurs, accrochez-vous à vos sièges : ça va secouer !" },
  ],
  avant_coeur: [
    { r: "d", t: "Il faut observer attentivement la posture des doigts. Tout commence là." },
    { r: "d", t: "Le premier lancer est souvent révélateur, mais rarement décisif. Patience." },
    { r: "d", t: "Dans ma carrière, j'ai appris à me méfier des joueurs trop confiants. On verra ce soir qui l'est trop." },
    { r: "d", t: "Le chifoumi est un sport mental avant d'être digital. Retenez bien ça." },
    { r: "d", t: "La précipitation est l'ennemie de la stratégie. On va voir qui l'a compris." },
    { r: "d", t: "Le premier signe donne souvent le ton. Pas toujours la fin." },   // (19 novembre, choisies par le porteur du projet)
    { r: "d", t: "On croit que c'est le hasard. Ce n'est presque jamais le hasard." },
    { r: "d", t: "Il faudra rester froid. Le chifoumi punit les impatients." },
    { r: "d", t: "Regardez les poignets. Ils parlent avant les mains." },
    { r: "d", t: "Un match se gagne souvent sur trois ou quatre coups. Encore faut-il savoir lesquels." },
    { r: "d", t: "Celui qui garde le même signe trop longtemps finira par le payer." },
    { r: "d", t: "J'ai vu des favoris tomber pour moins que ça. Restons prudents." },
    { r: "d", t: "Le public est bruyant. Les meilleurs, eux, n'entendent rien." },
    { r: "d", t: "L'important, ce n'est pas de deviner. C'est de ne pas être deviné." },
    { r: "d", t: "Ce soir, on va surtout voir qui sait changer d'avis au bon moment." },
  ],
  avant_lancement: [
    { r: "c", t: "Les mains sont prêtes… C'est parti !" },
    { r: "c", t: "Que le meilleur gagne ! Place au jeu !" },
    { r: "d", t: "Bien. Assez parlé. Jouons." },
    { r: "c", t: "Silence sur le central… Le match commence !" },
    { r: "c", t: "Allez, place au chifoumi !" },   // (19 novembre, choisies par le porteur du projet)
    { r: "c", t: "Que le spectacle commence !" },
    { r: "c", t: "C'est l'heure de vérité !" },
    { r: "c", t: "Les mains sont en position… Le match commence !" },
    { r: "d", t: "Bien. Voyons ce qu'ils ont dans le ventre. Et dans les mains." },
    { r: "c", t: "Trois, deux, un… C'est parti !" },
    { r: "c", t: "Attention, ça commence, ne quittez pas !" },
    { r: "d", t: "Silence. On joue." },
    { r: "c", t: "Le match est lancé, mesdames et messieurs !" },
    { r: "c", t: "En avant pour un grand moment de HandSlam !" },
    { r: "c", t: "It's showtime on the court!", en: true },   // (22 décembre, en anglais seulement : liste du porteur du projet)
  ],
  // « Quelle attaque ! » / « Roland, il a simplement fait une feuille. » : Roland s'emballe sur un point gagné, Monique le
  // ramène au signe joué (19 novembre) ; les deux listes vont ensemble (même rang).
  decale_r: [
    { r: "c", t: "Quelle attaque ! Une main exceptionnelle !" },
    { r: "c", t: "Il a sorti le grand jeu !", f: "Elle a sorti le grand jeu !" },
  ],
  decale_m: [
    { r: "d", t: ["Roland, il a simplement fait une pierre.", "Roland, il a simplement fait des ciseaux.", "Roland, il a simplement fait une feuille."], f: ["Roland, elle a simplement fait une pierre.", "Roland, elle a simplement fait des ciseaux.", "Roland, elle a simplement fait une feuille."] },
    { r: "d", t: ["C'était une pierre.", "C'étaient des ciseaux.", "C'était une feuille."] },
  ],
  // Le replay d'un point réussi (19 novembre, commentaires d'un testeur) : « il » est le gagnant du point
  replay_reussite: [
    { r: "c", t: "Regardez ! Voyez comment il a installé sa séquence pour finalement porter l'estocade !", f: "Regardez ! Voyez comment elle a installé sa séquence pour finalement porter l'estocade !" },
    { r: "c", t: "Ah, c'est à ce moment-là qu'il a trompé la main adverse !", f: "Ah, c'est à ce moment-là qu'elle a trompé la main adverse !" },
    { r: "d", t: "C'est très finement joué : il a poussé son adversaire à la faute.", f: "C'est très finement joué : elle a poussé son adversaire à la faute." },
    { r: "c", t: "Il a renversé le jeu, et son adversaire n'a pu que constater les dégâts !", f: "Elle a renversé le jeu, et son adversaire n'a pu que constater les dégâts !", gagnantSet: true },
    { r: "d", t: "Un très beau geste technique, que peu maîtrisent aussi bien que lui.", f: "Un très beau geste technique, que peu maîtrisent aussi bien qu'elle." },
    { r: "c", t: "Oh, voyez avec quelle virtuosité il a contrecarré la main adverse !", f: "Oh, voyez avec quelle virtuosité elle a contrecarré la main adverse !" },
    { r: "c", t: "Son adversaire a mordu à l'hameçon, et il n'a plus eu qu'à remonter la prise !", f: "Son adversaire a mordu à l'hameçon, et elle n'a plus eu qu'à remonter la prise !" },
    { r: "d", t: "Peu auraient choisi de jouer ainsi, mais c'est bien le signe fort qui lui a donné le point." },
    { r: "d", t: "Bonne alternance sur deux signes avant de convertir la séquence.", signes: "alterne" },
    { r: "d", t: "Une prime à l'audace sur cet enchaînement, qui a laissé son adversaire impuissant." },
    { r: "c", t: "Il a attiré la main adverse sur un signe pour mieux la prendre à contre-pied !", f: "Elle a attiré la main adverse sur un signe pour mieux la prendre à contre-pied !" },
    { r: "c", t: "Oula ! Il l'a littéralement fusillé à bout portant !", f: "Oula ! Elle l'a littéralement fusillé à bout portant !" },
  ],
  // Le replay d'une balle de set ou de match sauvée, du côté de celui qui l'a ratée (« il » ; 19 novembre, commentaires d'un testeur)
  replay_balle_ratee: [
    { r: "d", t: "Une faute de main au plus mauvais moment, qui lui a coûté très cher." },
    { r: "d", t: "Il n'a pas respecté le jeu, et l'adversaire n'a plus eu qu'à conclure dans un fauteuil.", f: "Elle n'a pas respecté le jeu, et l'adversaire n'a plus eu qu'à conclure dans un fauteuil." },
    { r: "c", t: "Oh, une main en forme de prière… mais les dieux du HandSlam sont restés sourds à son appel !" },
    { r: "c", t: "Le geste du désespoir, contré sans pitié par la main adverse !" },
  ],
  // Le replay d'un smash gagnant, selon son signe (seul : 0 Pierre, 1 Ciseaux, 2 Feuille ; 19 novembre, commentaires d'un testeur)
  replay_smash_signe: [
    { r: "c", t: "Il a vu la main adverse se tendre, et il a tranché dans le vif !", f: "Elle a vu la main adverse se tendre, et elle a tranché dans le vif !", seul: 1 },
    { r: "c", t: "Ah ! Il a anticipé un déploiement, et n'a pas hésité à lui couper la feuille sous le pied !", f: "Ah ! Elle a anticipé un déploiement, et n'a pas hésité à lui couper la feuille sous le pied !", seul: 1 },
    { r: "d", t: "La main adverse s'est détendue… et s'est fait hacher menu.", seul: 1 },
    { r: "d", t: "Son adversaire avait anticipé une feuille, mais il a fini avec des ciseaux en piteux état.", seul: 0 },
    { r: "c", t: "Les ciseaux adverses sont venus se casser les dents sur une pierre jouée avec une grande assurance !", seul: 0 },
    { r: "c", t: "Regardez cette action : l'adversaire s'est recroquevillé sur la pierre, et a reçu immédiatement la sanction redoutée !", seul: 2 },
    { r: "c", t: "Oh, un plat de la main cinglant, qui est venu ébrécher une pierre très hasardeuse !", seul: 2 },
    { r: "d", t: "Ces enveloppements, toujours risqués, restent très impressionnants.", seul: 2 },
  ],
  // Le replay d'un double smash qui a un vainqueur (« il » ; 19 novembre, commentaires d'un testeur)
  replay_double: [
    { r: "c", t: "Les deux mains se sont engagées dans le choc, mais l'une d'elles en a fait les frais !" },
    { r: "d", t: "Un fort engagement de part et d'autre, mais une main est restée au tapis." },
    { r: "c", t: "Il a asséné un coup au moral de son adversaire, totalement déséquilibré par l'impact !", f: "Elle a asséné un coup au moral de son adversaire, totalement déséquilibré par l'impact !", gagnantSet: true },
  ],
  // Les commentaires génériques du replay (21 novembre, choisis par le porteur du projet, en attendant le grand tri des
  // commentaires du replay) : ils passent pour n'importe quel point (« il » : celui qui a marqué le point).
  replay_generique: [
    { r: "c", t: "Revoyons ce point au ralenti !" },
    { r: "c", t: "Regardez bien les deux mains !" },
    { r: "c", t: "Voilà un point bien construit !" },
    { r: "c", t: "Admirez le geste !" },
    { r: "d", t: "On voit toute la concentration des deux joueurs." },
    { r: "d", t: "À ce niveau, chaque point se mérite." },
    { r: "d", t: "Une séquence intéressante, à revoir calmement." },
  ],
  // Un point du perdant du set, rejoué entre les sets (« il » : lui ; 21 novembre, choisis par le porteur du projet)
  replay_perdant_set: [
    { r: "d", t: "Il n'a pas démérité sur ce set, comme le montre ce point… mais ça n'a pas suffi pour le remporter.", f: "Elle n'a pas démérité sur ce set, comme le montre ce point… mais ça n'a pas suffi pour le remporter." },
    { r: "d", t: "Un beau point de sa part. Malheureusement pour lui, le set lui a échappé.", f: "Un beau point de sa part. Malheureusement pour elle, le set lui a échappé." },
    { r: "d", t: "Il a montré de belles choses. Il lui a juste manqué un petit quelque chose pour prendre ce set.", f: "Elle a montré de belles choses. Il lui a juste manqué un petit quelque chose pour prendre ce set." },
  ],
  // Un point du perdant du match, aux temps forts (« il » : lui)
  replay_perdant_match: [
    { r: "d", t: "Il n'a pas démérité. Mais ça n'a pas suffi pour remporter le match.", f: "Elle n'a pas démérité. Mais ça n'a pas suffi pour remporter le match." },
    { r: "d", t: "Il a eu ses moments, comme celui-ci. Il lui a manqué un peu de réussite pour aller au bout.", f: "Elle a eu ses moments, comme celui-ci. Il lui a manqué un peu de réussite pour aller au bout." },
    { r: "d", t: "Une très belle action… qui n'a malheureusement pas suffi à faire basculer le match." },
  ],
  // Un point du gagnant du set (entre les sets) ou du match (aux temps forts) (« il » : lui)
  replay_gagnant_set: [
    { r: "d", t: "Il a été le plus solide dans ce set, et ce point le montre bien.", f: "Elle a été la plus solide dans ce set, et ce point le montre bien." },
    { r: "d", t: "Il a su faire la différence quand il le fallait.", f: "Elle a su faire la différence quand il le fallait." },
  ],
  replay_gagnant_match: [
    { r: "d", t: "Ce point montre bien pourquoi il a remporté ce match.", f: "Ce point montre bien pourquoi elle a remporté ce match." },
    { r: "d", t: "Il a su faire la différence quand il le fallait.", f: "Elle a su faire la différence quand il le fallait." },
  ],
  // Le score du point rejoué (21 novembre, phrases choisies par le porteur du projet, au passé composé ; « il » : celui qui a marqué).
  // A. Une fin de set serrée (11 points : 6-6 ou au-delà ; 7 points : 4-4), et il a gagné le set
  replay_sit_serre: [
    { r: "c", t: "À ce stade du set, chaque point pesait une tonne !" },
    { r: "c", t: "Dans le money time, il a trouvé la solution !", f: "Dans le money time, elle a trouvé la solution !" },
    { r: "d", t: "Dans une fin de set aussi serrée, c'est ce genre de point qui a fait la différence." },
    { r: "d", t: "Il a pris l'ascendant au moment où tout se jouait.", f: "Elle a pris l'ascendant au moment où tout se jouait." },
    { r: "d", t: "Quand tout était serré, il a eu les nerfs les plus solides.", f: "Quand tout était serré, elle a eu les nerfs les plus solides." },
  ],
  // B. Une large avance (11 points : 4 points d'avance ; 7 points : 3), et il a gagné le set
  replay_sit_avance: [
    { r: "c", t: "Il a creusé l'écart, tranquillement !", f: "Elle a creusé l'écart, tranquillement !" },
    { r: "c", t: "Et un point de plus ! Il a déroulé !", f: "Et un point de plus ! Elle a déroulé !" },
    { r: "d", t: "Avec une telle avance, il a pu jouer libéré. Et ça s'est vu.", f: "Avec une telle avance, elle a pu jouer libérée. Et ça s'est vu." },
    { r: "d", t: "Il a confirmé sa domination dans ce set.", f: "Elle a confirmé sa domination dans ce set." },
    { r: "d", t: "Pas de relâchement malgré l'avance. C'est la marque des grands." },
  ],
  // C. La relance : il était mené de 2 points ou plus, et il a gagné le set
  replay_sit_relance: [
    { r: "c", t: "Et là, il s'est relancé !", f: "Et là, elle s'est relancée !" },
    { r: "c", t: "Mené, il a refusé de lâcher ! Et tout est reparti de là !", f: "Menée, elle a refusé de lâcher ! Et tout est reparti de là !" },
    { r: "d", t: "C'est ce point qui lui a permis de se relancer. Et il a pris l'ascendant.", f: "C'est ce point qui lui a permis de se relancer. Et elle a pris l'ascendant." },
    { r: "d", t: "Le début de la remontée. Son adversaire ne le savait pas encore." },
    { r: "d", t: "Il était dos au mur. Ce point a tout changé.", f: "Elle était dos au mur. Ce point a tout changé." },
  ],
  // D. Il était mené de 2 points ou plus, et il a perdu le set
  replay_sit_mene_perd: [
    { r: "c", t: "Il s'est accroché ! Il ne voulait pas lâcher ce set !", f: "Elle s'est accrochée ! Elle ne voulait pas lâcher ce set !" },
    { r: "d", t: "Il a réduit l'écart… mais le retard était trop important.", f: "Elle a réduit l'écart… mais le retard était trop important." },
    { r: "d", t: "Une belle réaction, qui n'a malheureusement pas suffi pour revenir." },
    { r: "d", t: "Il a essayé de revenir. Il lui a manqué un peu de temps.", f: "Elle a essayé de revenir. Il lui a manqué un peu de temps." },
  ],
  // E. La bascule du set : le point après lequel le gagnant du set a mené jusqu'à la fin
  replay_sit_bascule: [
    { r: "c", t: "Là, il est passé devant ! Et il n'a plus jamais été rejoint !", f: "Là, elle est passée devant ! Et elle n'a plus jamais été rejointe !" },
    { r: "c", t: "Le point de la bascule ! Tout est parti de là !" },
    { r: "d", t: "C'est ce point qui l'a fait passer devant pour de bon." },
    { r: "d", t: "À partir de là, son adversaire a couru après le score." },
  ],
  // E bis. La bascule du match (la bascule du set décisif, aux temps forts)
  replay_sit_bascule_match: [
    { r: "c", t: "Le point qui a fait basculer le match !" },
    { r: "d", t: "Dans ce set décisif, c'est ce point qui l'a fait passer devant. Il n'a plus jamais été rejoint.", f: "Dans ce set décisif, c'est ce point qui l'a fait passer devant. Elle n'a plus jamais été rejointe." },
    { r: "d", t: "Tout le match s'est joué sur ce point." },
  ],
  // (28 novembre, demande du porteur du projet : pas de bascule en début de set ; sur le moment, il ne menait que d'un point ;
  // c'est du replay : au passé)
  // E sexies. Le point clé : le même point, tout à la fin (11 points : à partir de 9-9 ; 7 points : 5-5) ; il a donné une balle de set
  replay_sit_point_cle: [
    { r: "c", t: "Le point clé ! Il s'est offert une balle de set !", f: "Le point clé ! Elle s'est offert une balle de set !" },
    { r: "c", t: "Le point décisif ! Et il ne l'a pas laissé passer !", f: "Le point décisif ! Et elle ne l'a pas laissé passer !" },
    { r: "d", t: "Tout s'est joué là. Ce point lui a donné la balle de set." },
    { r: "d", t: "À ce moment-là, il n'y avait plus de place pour l'erreur. Il a trouvé la solution.", f: "À ce moment-là, il n'y avait plus de place pour l'erreur. Elle a trouvé la solution." },
  ],
  // E septies. Le point clé du match (le point clé du set décisif, aux temps forts) : il a donné une balle de match
  replay_sit_point_cle_match: [
    { r: "c", t: "Le point clé du match ! Il s'est offert une balle de match !", f: "Le point clé du match ! Elle s'est offert une balle de match !" },
    { r: "d", t: "Tout le match s'est joué sur ce point. Il lui a donné la balle de match." },
    { r: "d", t: "Dans ce set décisif, c'est ce point qui a tout décidé." },
  ],
  // E ter. L'entame : il est passé devant au début du set (11 points : jusqu'à 2-2 ; 7 points : 1-1) et il y est resté
  replay_sit_entame: [
    { r: "c", t: "Belle entame ! Il est passé devant… et il y est resté !", f: "Belle entame ! Elle est passée devant… et elle y est restée !" },
    { r: "c", t: "Belle entame ! Et il n'a plus jamais lâché les commandes !", f: "Belle entame ! Et elle n'a plus jamais lâché les commandes !" },
    { r: "d", t: "Une très belle entame. Il a pris les commandes du set, et ne les a plus lâchées.", f: "Une très belle entame. Elle a pris les commandes du set, et ne les a plus lâchées." },
    { r: "d", t: "Dès le début, il a donné le ton. Son adversaire n'a jamais pu passer devant.", f: "Dès le début, elle a donné le ton. Son adversaire n'a jamais pu passer devant." },
  ],
  // E quater. L'échappée : le même point, en milieu de set (11 points : 3-3 ou 4-4 ; 7 points : 2-2)
  replay_sit_echappee: [
    { r: "c", t: "Là, il est passé devant ! Et c'était pour de bon !", f: "Là, elle est passée devant ! Et c'était pour de bon !" },
    { r: "c", t: "Un petit point d'avance… et il ne l'a plus jamais rendu !", f: "Un petit point d'avance… et elle ne l'a plus jamais rendu !" },
    { r: "d", t: "Sur le moment, ce n'était qu'un point d'avance. Mais son adversaire n'est plus jamais revenu." },
    { r: "d", t: "À partir de ce point, il a mené jusqu'au bout.", f: "À partir de ce point, elle a mené jusqu'au bout." },
  ],
  // E quinquies. Le break : le point qui lui a donné 2 points d'avance, et l'écart n'est plus jamais redescendu sous 2
  replay_sit_break: [
    { r: "c", t: "Il a fait le break !", f: "Elle a fait le break !" },
    { r: "c", t: "Deux points d'avance ! Il s'est détaché !", f: "Deux points d'avance ! Elle s'est détachée !" },
    { r: "c", t: "Et là, il a pris le large !", f: "Et là, elle a pris le large !" },
    { r: "d", t: "Avec ce point, il s'est détaché. Son adversaire n'est plus jamais revenu à moins de deux points.", f: "Avec ce point, elle s'est détachée. Son adversaire n'est plus jamais revenu à moins de deux points." },
    { r: "d", t: "C'est là qu'il a fait le break. Et il ne l'a plus jamais laissé filer.", f: "C'est là qu'elle a fait le break. Et elle ne l'a plus jamais laissé filer." },
  ],
  // F. Le début du set (11 points : 2 points ou moins chacun ; 7 points : 1 ou moins)
  replay_sit_debut: [
    { r: "c", t: "Il a bien lancé son set !", f: "Elle a bien lancé son set !" },
    { r: "c", t: "Premier coup de semonce dans ce set !" },
    { r: "d", t: "Un bon départ, ça l'a mis en confiance.", f: "Un bon départ, ça l'a mise en confiance." },
    { r: "d", t: "Il a posé les bases dès le début du set.", f: "Elle a posé les bases dès le début du set." },
  ],
  // Un smash réussi par le perdant du set, rejoué entre les sets (21 novembre, phrase du porteur du projet)
  replay_smash_perdant_set: [
    { r: "d", t: "Malgré ce beau smash, ça n'a pas suffi à déstabiliser son adversaire, et il a perdu le set.", f: "Malgré ce beau smash, ça n'a pas suffi à déstabiliser son adversaire, et elle a perdu le set." },
  ],
  // Le même, par le perdant du match, aux temps forts
  replay_smash_perdant_match: [
    { r: "d", t: "Malgré ce beau smash, ça n'a pas suffi à déstabiliser son adversaire, et il a perdu le match.", f: "Malgré ce beau smash, ça n'a pas suffi à déstabiliser son adversaire, et elle a perdu le match." },
  ],
  // Un beau point du perdant du set (ou du match, aux temps forts), selon le verdict de la palette : « … mais ça n'a pas suffi »
  // (21 novembre, choisies par le porteur du projet ; « il » : celui qui a marqué le point).
  replay_verdict_perdant_set: [
    { r: "d", t: "Belle lecture de sa part… mais ça n'a pas suffi pour remporter le set.", verdict: "pertinent" },
    { r: "d", t: "Il a cassé son habitude au bon moment… mais ça n'a pas suffi pour remporter le set.", f: "Elle a cassé son habitude au bon moment… mais ça n'a pas suffi pour remporter le set.", verdict: "propre" },
    { r: "d", t: "Un très joli piège… mais ça n'a pas suffi pour remporter le set.", verdict: "piege" },
  ],
  replay_verdict_perdant_match: [
    { r: "d", t: "Belle lecture de sa part… mais ça n'a pas suffi pour remporter le match.", verdict: "pertinent" },
    { r: "d", t: "Il a cassé son habitude au bon moment… mais ça n'a pas suffi pour remporter le match.", f: "Elle a cassé son habitude au bon moment… mais ça n'a pas suffi pour remporter le match.", verdict: "propre" },
    { r: "d", t: "Un très joli piège… mais ça n'a pas suffi pour remporter le match.", verdict: "piege" },
  ],
  // Un match en trois sets, à la fin (19 novembre, commentaires d'un testeur) : « gagne » seulement si je gagne
  fin_trois_sets: [
    { r: "c", t: "Au bout du suspense, ce match a trouvé un vainqueur ! Les mains ont beaucoup donné et sont épuisées : séance de manucure demain, en prévision du prochain match !" },
    { r: "d", t: "Nous avons assisté à une belle rencontre, et les deux mains ont su se hisser à la hauteur de l'événement. Rendez-vous est pris pour une revanche qui s'annonce palpitante." },
    { r: "c", t: "Les supporters peuvent libérer leur joie : leur champion a su trouver le chemin de la victoire ! Le kop adverse peine à cacher sa déception : ils y ont cru jusqu'au bout !", f: "Les supporters peuvent libérer leur joie : leur championne a su trouver le chemin de la victoire ! Le kop adverse peine à cacher sa déception : ils y ont cru jusqu'au bout !", si: "gagne" },
    { r: "d", t: "L'arbitre siffle la fin de la rencontre sur cet ultime point. On peut se satisfaire du spectacle proposé par les deux mains, dans cette passe d'armes aux allures de chassé-croisé." },
  ],
  // L'accueil des nouveaux joueurs, pendant leur premier match (19 novembre, choisies par le porteur du projet ; voir annoncerCoup) : son tout premier point gagné
  accueil_point_gagne: [
    { r: "c", t: "Oh, le premier point de sa carrière ! On s'en souviendra !" },
    { r: "c", t: "Et voilà ! Premier point, et déjà le goût de la victoire !" },
  ],
  // son tout premier point perdu
  accueil_point_perdu: [
    { r: "d", t: "Un point pour Boomerang. Ce n'est rien : on apprend en perdant." },
    { r: "c", t: "Pas de panique, il y a encore le temps de se rattraper !" },
  ],
  // la première égalité
  accueil_egalite: [
    { r: "d", t: "Même signe des deux côtés : on rejoue le coup. C'est la règle." },
  ],
  // vers le 5e coup : apprendre à lire l'adversaire
  accueil_lecture: [
    { r: "d", t: "Un conseil : regardez ce que Boomerang vient de jouer. Quand il gagne, il recommence." },
    { r: "c", t: "L'historique en bas de l'écran, c'est le trésor des grands joueurs !" },
  ],
  // vers le 8e coup : le smash
  accueil_smash: [
    { r: "c", t: "Et n'oubliez pas le smash : un appui long sur le signe, une fois par set ! Ça ne change pas le point, mais quel spectacle !" },
  ],
  // les 8 secondes passées : la réserve de temps (dit par l'appli, au minuteur)
  accueil_reserve: [
    { r: "d", t: "Attention au temps. Après huit secondes, on puise dans sa réserve. Et elle ne se remplit pas." },
  ],
  // Le commentaire des statistiques du match (19 novembre, choisies par le porteur du projet) : Roland lance (stats_lance), Monique
  // (parfois Roland) analyse le chiffre le plus marquant de CE match, comparé à ses habitudes (voir commentaireStats, annonces.js).
  // « Il » : le joueur du téléphone ; les textes par signe : [Pierre, Ciseaux, Feuille].
  stats_lance: [
    { r: "c", t: "Jetons un œil aux statistiques de ce match, Monique !" },
    { r: "c", t: "Les chiffres du match, Madame ! Qu'est-ce qu'ils nous disent ?" },
    { r: "c", t: "Monique, vous qui aimez les statistiques… Que retenez-vous de ce match ?" },
  ],
  stats_signe_habitude: [
    { r: "d", t: ["Beaucoup de Pierre dans ce match… Comme d'habitude. Ses adversaires finiront par le savoir.", "Beaucoup de Ciseaux dans ce match… Comme d'habitude. Ses adversaires finiront par le savoir.", "Beaucoup de Feuille dans ce match… Comme d'habitude. Ses adversaires finiront par le savoir."] },
  ],
  stats_signe_inhabituel: [
    { r: "d", t: ["Beaucoup de Pierre dans ce match, lui qui en joue si peu d'habitude. Un vrai changement de plan.", "Beaucoup de Ciseaux dans ce match, lui qui en joue si peu d'habitude. Un vrai changement de plan.", "Beaucoup de Feuille dans ce match, lui qui en joue si peu d'habitude. Un vrai changement de plan."], f: ["Beaucoup de Pierre dans ce match, elle qui en joue si peu d'habitude. Un vrai changement de plan.", "Beaucoup de Ciseaux dans ce match, elle qui en joue si peu d'habitude. Un vrai changement de plan.", "Beaucoup de Feuille dans ce match, elle qui en joue si peu d'habitude. Un vrai changement de plan."] },
  ],
  stats_signe_inconnu: [
    { r: "d", t: ["Il a beaucoup joué la Pierre dans ce match. Un choix de stratégie, ou un réflexe ? On le saura la prochaine fois.", "Il a beaucoup joué les Ciseaux dans ce match. Un choix de stratégie, ou un réflexe ? On le saura la prochaine fois.", "Il a beaucoup joué la Feuille dans ce match. Un choix de stratégie, ou un réflexe ? On le saura la prochaine fois."], f: ["Elle a beaucoup joué la Pierre dans ce match. Un choix de stratégie, ou un réflexe ? On le saura la prochaine fois.", "Elle a beaucoup joué les Ciseaux dans ce match. Un choix de stratégie, ou un réflexe ? On le saura la prochaine fois.", "Elle a beaucoup joué la Feuille dans ce match. Un choix de stratégie, ou un réflexe ? On le saura la prochaine fois."] },
  ],
  stats_favori_oublie: [
    { r: "d", t: ["Lui qui adore la Pierre, il l'a presque oubliée dans ce match. Il a changé ses habitudes pour surprendre.", "Lui qui adore les Ciseaux, il les a presque oubliés dans ce match. Il a changé ses habitudes pour surprendre.", "Lui qui adore la Feuille, il l'a presque oubliée dans ce match. Il a changé ses habitudes pour surprendre."], f: ["Elle qui adore la Pierre, elle l'a presque oubliée dans ce match. Elle a changé ses habitudes pour surprendre.", "Elle qui adore les Ciseaux, elle les a presque oubliés dans ce match. Elle a changé ses habitudes pour surprendre.", "Elle qui adore la Feuille, elle l'a presque oubliée dans ce match. Elle a changé ses habitudes pour surprendre."] },
  ],
  stats_equilibre_inhabituel: [
    { r: "d", t: "D'habitude, il a son signe préféré. Cette fois, il a tout mélangé. Impossible à lire.", f: "D'habitude, elle a son signe préféré. Cette fois, elle a tout mélangé. Impossible à lire." },
  ],
  stats_equilibre: [
    { r: "d", t: "Dans ce match, il a parfaitement équilibré ses trois signes. Impossible à lire.", f: "Dans ce match, elle a parfaitement équilibré ses trois signes. Impossible à lire." },
  ],
  stats_plus_imprevisible: [
    { r: "d", t: "Dans ce match, il a été bien plus difficile à lire que d'habitude. Ça s'est vu au score.", f: "Dans ce match, elle a été bien plus difficile à lire que d'habitude. Ça s'est vu au score." },
  ],
  stats_plus_lisible: [
    { r: "d", t: "Lui d'habitude si imprévisible, il a été très lisible dans ce match.", f: "Elle d'habitude si imprévisible, elle a été très lisible dans ce match." },
  ],
  stats_reussite: [
    { r: "d", t: "Dans ce match, quand il n'y avait pas égalité, il gagnait presque à chaque fois. Remarquable.", f: "Dans ce match, quand il n'y avait pas égalité, elle gagnait presque à chaque fois. Remarquable." },
  ],
  stats_change_egalite: [
    { r: "d", t: "Dans ce match, après chaque égalité, il a changé de signe. Une stratégie… ou une habitude qui se lit ?", f: "Dans ce match, après chaque égalité, elle a changé de signe. Une stratégie… ou une habitude qui se lit ?" },
  ],
  stats_apres_egalite: [
    { r: "d", t: "C'est lui qui sortait gagnant des duels d'esprits, dans ce match. Les égalités lui ont souri.", f: "C'est elle qui sortait gagnante des duels d'esprits, dans ce match. Les égalités lui ont souri." },
  ],
  stats_egalites: [
    { r: "d", t: "Beaucoup d'égalités dans ce match. Deux joueurs qui ont pensé pareil du début à la fin." },
  ],
  stats_insiste: [
    { r: "d", t: "Dans ce match, quand ça marchait, il insistait. Son adversaire ne l'a pas vu venir. Ou trop tard.", f: "Dans ce match, quand ça marchait, elle insistait. Son adversaire ne l'a pas vu venir. Ou trop tard." },
  ],
  stats_smashs: [
    { r: "d", t: "Ses smashs ont pesé lourd dans ce match. Bien choisis, bien placés." },
  ],
  stats_balles_converties: [
    { r: "d", t: "Dans ce match, les balles importantes, il les a toutes converties. C'est la marque des grands.", f: "Dans ce match, les balles importantes, elle les a toutes converties. C'est la marque des grandes." },
  ],
  stats_balles_gachees: [
    { r: "d", t: "Des balles de set, il en a eu dans ce match. Il en a laissé filer beaucoup trop.", f: "Des balles de set, elle en a eu dans ce match. Elle en a laissé filer beaucoup trop." },
  ],
  stats_serie: [
    { r: "d", t: "La série de points de ce match a tout changé. Après ça, il n'y avait plus qu'un joueur.", f: "La série de points de ce match a tout changé. Après ça, il n'y avait plus qu'une joueuse." },
  ],
  stats_serre: [
    { r: "d", t: "Si peu de points d'écart au total dans ce match. Il aurait pu basculer de l'autre côté." },
  ],
  stats_domination: [
    { r: "d", t: "Les chiffres de ce match sont sans appel. Il n'y a pas eu de match." },
  ],
  stats_rien: [
    { r: "d", t: "Des chiffres sans surprise pour ce match. Un duel honnête, de bout en bout." },
  ],
  stats_insaisissable: [
    { r: "d", t: "Dans ce match, il a été insaisissable. Jamais deux fois le même signe, ou presque.", f: "Dans ce match, elle a été insaisissable. Jamais deux fois le même signe, ou presque." },
    { r: "c", t: "Quel feu follet ! Dans ce match, impossible de savoir où il allait frapper !", f: "Quel feu follet ! Dans ce match, impossible de savoir où elle allait frapper !" },
    { r: "d", t: "Il a changé de signe sans arrêt dans ce match. Son adversaire a couru après lui toute la partie.", f: "Elle a changé de signe sans arrêt dans ce match. Son adversaire a couru après elle toute la partie." },
  ],
  stats_entete: [
    { r: "d", t: ["Dans ce match, il s'est entêté. La Pierre, encore et encore, quitte à se faire lire.", "Dans ce match, il s'est entêté. Les Ciseaux, encore et encore, quitte à se faire lire.", "Dans ce match, il s'est entêté. La Feuille, encore et encore, quitte à se faire lire."], f: ["Dans ce match, elle s'est entêtée. La Pierre, encore et encore, quitte à se faire lire.", "Dans ce match, elle s'est entêtée. Les Ciseaux, encore et encore, quitte à se faire lire.", "Dans ce match, elle s'est entêtée. La Feuille, encore et encore, quitte à se faire lire."] },
    { r: "d", t: "Il a joué le même signe quatre, cinq fois d'affilée dans ce match. Du courage… ou de l'obstination.", f: "Elle a joué le même signe quatre, cinq fois d'affilée dans ce match. Du courage… ou de l'obstination." },
  ],
  stats_change_perte: [
    { r: "d", t: "Dans ce match, après chaque point perdu, il a changé de signe. Un réflexe que son adversaire aurait pu exploiter.", f: "Dans ce match, après chaque point perdu, elle a changé de signe. Un réflexe que son adversaire aurait pu exploiter." },
  ],
  stats_garde_perte: [
    { r: "d", t: "Même après un point perdu, il gardait son signe dans ce match. Têtu, mais cohérent.", f: "Même après un point perdu, elle gardait son signe dans ce match. Têtue, mais cohérente." },
  ],
  stats_lecture: [
    { r: "d", t: "Dans ce match, il a lu son adversaire comme un livre ouvert. Les habitudes de l'autre, il les a toutes punies.", f: "Dans ce match, elle a lu son adversaire comme un livre ouvert. Les habitudes de l'autre, elle les a toutes punies." },
    { r: "c", t: "Quelle lecture du jeu dans ce match ! Il voyait tout venir !", f: "Quelle lecture du jeu dans ce match ! Elle voyait tout venir !" },
  ],
  stats_adv_contre: [
    { r: "d", t: ["Son adversaire a beaucoup joué la Pierre dans ce match. Lui l'a vu, et l'a puni.", "Son adversaire a beaucoup joué les Ciseaux dans ce match. Lui l'a vu, et l'a puni.", "Son adversaire a beaucoup joué la Feuille dans ce match. Lui l'a vu, et l'a puni."], f: ["Son adversaire a beaucoup joué la Pierre dans ce match. Elle l'a vu, et l'a puni.", "Son adversaire a beaucoup joué les Ciseaux dans ce match. Elle l'a vu, et l'a puni.", "Son adversaire a beaucoup joué la Feuille dans ce match. Elle l'a vu, et l'a puni."] },
  ],
  stats_adv_ignore: [
    { r: "d", t: ["Son adversaire a joué la Pierre encore et encore dans ce match. Et lui ne l'a jamais vraiment contrée.", "Son adversaire a joué les Ciseaux encore et encore dans ce match. Et lui ne les a jamais vraiment contrés.", "Son adversaire a joué la Feuille encore et encore dans ce match. Et lui ne l'a jamais vraiment contrée."], f: ["Son adversaire a joué la Pierre encore et encore dans ce match. Et elle ne l'a jamais vraiment contrée.", "Son adversaire a joué les Ciseaux encore et encore dans ce match. Et elle ne les a jamais vraiment contrés.", "Son adversaire a joué la Feuille encore et encore dans ce match. Et elle ne l'a jamais vraiment contrée."] },
  ],
  stats_meme_favori: [
    { r: "d", t: "Dans ce match, ils avaient le même signe préféré. Forcément, beaucoup d'égalités." },
  ],
  stats_styles: [
    { r: "d", t: "Deux styles opposés dans ce match : un joueur insaisissable, l'autre très lisible. Ça s'est vu au score." },
  ],
  stats_remontee: [
    { r: "d", t: "Dans ce match, il est revenu de loin. Mené de plusieurs points, il n'a jamais lâché.", f: "Dans ce match, elle est revenue de loin. Menée de plusieurs points, elle n'a jamais lâché." },
  ],
  stats_renverse: [
    { r: "c", t: "Mené d'un set dans ce match, et pourtant vainqueur ! Quel caractère !", f: "Menée d'un set dans ce match, et pourtant victorieuse ! Quel caractère !" },
  ],
  stats_fins_serrees: [
    { r: "d", t: "Dans ce match, c'est dans les fins de set serrées qu'il a fait la différence. Les nerfs, ça ne s'apprend pas.", f: "Dans ce match, c'est dans les fins de set serrées qu'elle a fait la différence. Les nerfs, ça ne s'apprend pas." },
  ],
  stats_sans_smash: [
    { r: "d", t: "Pas un seul smash dans ce match. Prudent. Peut-être trop." },
  ],
  stats_smashs_rates: [
    { r: "d", t: "Dans ce match, ses smashs sont tombés à côté. L'audace, ça se paie aussi." },
  ],
  stats_depart: [
    { r: "d", t: "Il est entré dans ce match plus vite que son adversaire. Les premiers points ont donné le ton.", f: "Elle est entrée dans ce match plus vite que son adversaire. Les premiers points ont donné le ton." },
  ],
  stats_reaction: [
    { r: "c", t: "Un départ difficile dans ce match… et quelle réaction ensuite !" },
  ],
  stats_reflechi: [
    { r: "d", t: "Dans ce match, il a pris son temps. Beaucoup de réflexion, parfois trop.", f: "Dans ce match, elle a pris son temps. Beaucoup de réflexion, parfois trop." },
  ],
  stats_vite: [
    { r: "d", t: "Il a joué vite dans ce match. Très vite. Ça a mis la pression sur son adversaire.", f: "Elle a joué vite dans ce match. Très vite. Ça a mis la pression sur son adversaire." },
  ],
  stats_exploit: [
    { r: "c", t: "Dans ce match, il a fait mentir le classement ! Superbe performance !", f: "Dans ce match, elle a fait mentir le classement ! Superbe performance !" },
  ],
  stats_favori_souffre: [
    { r: "d", t: "Favori sur le papier, il a beaucoup souffert dans ce match. Les classements ne jouent pas.", f: "Favorite sur le papier, elle a beaucoup souffert dans ce match. Les classements ne jouent pas." },
  ],
};

// ---------------------------------------------------------------- les dialogues (temps morts)
// Chaque dialogue : une réplique du commentateur, puis la réponse de la commentatrice
// (texte, ou { t, f } quand la version au féminin diffère).
export const DIALOGUES = {
  // Avant un match du Chiromancien (voir perso_chiromancien_presentation, plus haut)
  perso_chiromancien_avant: [
    ["Le Chiromancien est sur le central, Madame !", "J'ai caché mes mains. On ne sait jamais."],
    ["Madame, croyez-vous aux pouvoirs du Chiromancien ?", "Je crois surtout à ses statistiques."],
  ],
  // Le tout premier match d'un joueur, en duel (18 novembre, gros lot 3, choisis par le porteur du projet).
  avant_debutant: [
    ["Un nouveau venu sur le central ! Bienvenue !", "On sera indulgents. Pendant trois coups."],
    ["Son tout premier match officiel, Madame !", "Il y a toujours une première fois. Espérons qu'elle ne soit pas la dernière."],
    ["Un baptême du feu pour ce joueur !", "Les mains tremblent un peu. C'est normal. Les miennes aussi, en 1981."],
  ],
  // Avant le match, Roland interroge Monique (18 novembre, dialogues choisis par le porteur du projet ; jamais un mot de sa finale
  // de 1997 : elle n'en parle pas). Précédés de « Bienvenue… en direct du court central » (presentation_direct).
  avant_monique: [
    ["Monique, aviez-vous un rituel d'avant-match ?", "Je ne mettais mon gant qu'à la dernière seconde. Pour que l'adversaire ne sache pas de quelle main je jouais."],
    ["Monique, que mangiez-vous avant une finale ?", "Rien. Un champion joue le ventre vide et l'esprit plein. Enfin, c'est ce qu'on disait à mon époque."],
    ["Monique, vous aviez un signe porte-bonheur ?", "La Feuille. Elle couvre tout. Même mes erreurs de jeunesse."],
    ["Monique, vous étiez nerveuse avant vos grands matchs ?", "Jamais. Sauf avant les petits. Les grands, on sait pourquoi on les perd."],
    ["Monique, vous échauffiez vos doigts comment ?", "Au piano. Trois gammes, deux arpèges, et une Pierre pour finir."],
    ["Monique, un conseil pour nos deux joueurs ce soir ?", "Respirer. Et ne pas commencer par la Pierre. Tout le monde commence par la Pierre."],
    ["Monique, qu'est-ce qui fait un grand joueur, selon vous ?", "La patience. Et une bonne mémoire. Surtout celle des erreurs des autres."],
    ["Monique, faut-il regarder son adversaire dans les yeux ?", "Dans les yeux, non. Dans les mains, oui. Les yeux mentent, les poignets jamais."],
    ["Monique, le hasard existe-t-il au chifoumi ?", "Le hasard, c'est le nom qu'on donne à ce qu'on n'a pas su lire."],
    ["Monique, vous sentez la tension monter ?", "Je sens surtout le courant d'air, Roland. Quelqu'un a laissé la porte ouverte."],
    ["Monique, vous avez vu l'ambiance ce soir ?", "J'ai vu. J'ai entendu, surtout. Votre micro est trop fort, Roland."],
    ["Monique, un pronostic ?", "L'un des deux va gagner. Je prends peu de risques, c'est ce qui a fait ma carrière."],
    ["Monique, comment occupiez-vous vos jours de repos ?", "Je regardais les autres jouer. Et je prenais des notes."],   // (18 novembre, gros lot 3, choisie par le porteur du projet)
    ["Monique, avez-vous déjà perdu contre un débutant ?", "Non, jamais. Je me suis battue moi-même, en sa présence."],
    ["Monique, quel est le secret d'une bonne ouverture ?", "Ne pas avoir de secret. Sinon, tout le monde le connaît."],
    ["Monique, que dites-vous aux jeunes qui commencent ?", "Qu'il y a trois signes, et que c'est déjà beaucoup."],
    ["Monique, le chifoumi a-t-il changé depuis votre époque ?", "Les règles, non. Les commentateurs, oui. Ils parlent plus fort."],
    ["Monique, vous jouez encore, parfois ?", "Tous les jours. Pour savoir qui fait la vaisselle."],
    ["Monique, une superstition ?", "Jamais deux fois la même chaise. Ça vous étonne ?"],
  ],
  avant_match: [
    ["Madame, la tension est palpable.", "On sent surtout deux personnes devant leur téléphone. Mais oui."],
    ["Deux styles, deux écoles !", "Trois signes. Il n'y en a jamais eu que trois."],
    ["Un pronostic, Madame ?", "Je ne fais pas de pronostic. Je constate… après."],
    ["Vous le sentez comment, ce match ?", "Long. Très long…"],
    ["La Pierre, c'est la base, Madame !", "C'est pas faux."],
    ["Bonsoir à tous ! Roland Pignon, en direct du court central, aux côtés de la légendaire Monique Latour !", "Bonsoir. Commençons, Roland."],
    ["Monique Latour, la finale de 1997, les trois Ciseaux…", "Roland. Le match."],
    ["Monique, votre pronostic pour ce soir ?", "Je pronostique un vainqueur. Et un perdant."],
    ["Quelle ambiance, Madame ! Le public est chaud bouillant !", "Le public, c'est vous et moi, Roland."],
    ["On m'annonce un match historique !", "On vous l'annonce à chaque match."],
    ["Trois signes, Madame ! Seulement trois ! Et pourtant, quelle richesse !", "Trois. Je les ai comptés."],
    ["Vous avez un signe fétiche, Monique ?", "Oui. Je ne le dirai jamais."],
    ["Les deux joueurs se regardent droit dans les yeux…", "Ils regardent leur téléphone, Roland."],
    ["Échauffement terminé, les mains sont prêtes !", "On s'échauffe les mains, maintenant. On aura tout vu."],
    ["Un conseil pour nos joueurs, Madame ?", "Ne jouez pas Pierre. Ou jouez Pierre. Je ne sais plus."],
  ],
  // Avant le match, selon la situation (contre un bot, en finale, une revanche, tard le soir).
  // Sur une balle de match, de temps en temps (banque du 1er novembre) : Roland s'enflamme, Monique le calme. « Le » : moi.
  // La première égalité du match (de temps en temps à la place d'une réplique) ; il change enfin de signe : le dégagement.
  premiere_egalite: [
    ["Premier coup, première égalité !", "Et pas la dernière, à mon avis."],
    ["Même signe dès le départ !", "Ils ont dû réviser ensemble."],   // (18 novembre, gros lot 2, choisie par le porteur du projet)
  ],
  changement: [
    [{ t: "Il casse enfin la série !", f: "Elle casse enfin la série !" }, "Oui. Dégagement très propre."],
    [{ t: "Il change enfin de signe, Madame !", f: "Elle change enfin de signe, Madame !" }, "L'audace, à petites doses."],   // (18 novembre, gros lot 2, choisie par le porteur du projet)
  ],
  balle_de_match: [
    [{ t: "Une victoire le sépare de l'immortalité !", f: "Une victoire la sépare de l'immortalité !" }, "Enfin… de la victoire du jour. Restons mesurés."],
    ["Balle de match, Madame !", "Je retiens mon souffle. Ça ne se voit pas, mais je le retiens."],   // (18 novembre, gros lot 2, choisie par le porteur du projet)
  ],
  avant_bot: [
    ["Un humain contre une machine, Madame !", "La machine a l'air plus détendue."],
    ["Un humain contre un bot, Madame !", "Le bot ne transpire pas. C'est déjà un avantage."],   // (18 novembre, gros lot 2, choisie par le porteur du projet)
  ],
  // La mémoire du dernier match (28 octobre) : il rejoue la même ouverture ; une revanche (j'avais perdu) ; des habitués ;
  // un dernier match marquant (serré ou long).
  memoire_meme_ouverture: [[{ t: "Il rouvre comme au dernier match ! Quelle audace !", f: "Elle rouvre comme au dernier match ! Quelle audace !" }, "Ou quel manque d'imagination. On saura à la fin du match."]],
  memoire_revanche: [["Une revanche, Madame ! Une vraie !", "Ils ont dû la préparer toute la semaine."]],
  memoire_habitues: [["Ils se connaissent, ils se jaugent, ils se respectent !", "Ils se méfient, surtout."]],
  memoire_marquant: [["La dernière fois, quel match, Madame !", "On en reparle à la fin de celui-ci."]],
  avant_finale: [
    ["Une finale, Madame ! Une FINALE !", "J'avais entendu la première fois."],
    ["Une finale, Madame ! La plus belle des scènes !", "Et la plus cruelle. Il n'y a qu'un gagnant."],   // (18 novembre, gros lot 2, choisie par le porteur du projet)
  ],
  avant_revanche: [
    ["Ils se connaissent, ces deux-là !", "Oui. Et ils ne s'aiment pas beaucoup."],
    ["Une revanche, Madame ! Ça sent la poudre !", "Et la rancune. Un peu."],   // (18 novembre, gros lot 2, choisie par le porteur du projet)
  ],
  avant_nuit: [
    ["Il est tard, Madame, mais le HandSlam ne dort jamais !", "Moi si. Normalement."],
    ["Il est tard, Madame, mais ils jouent encore !", "Le chifoumi n'a pas d'heure."],   // (18 novembre, gros lot 2, choisie par le porteur du projet)
  ],
  // Les figures techniques (inventées) : Roland les nomme, Monique répond, une fois cassante (1er dialogue),
  // une fois sérieuse comme une experte (2e dialogue, une « école » imaginaire). Voir figureDe dans annonces.js.
  figure_triple_loop: [
    ["UN TRIPLE LOOP ! Trois fois le même signe !", "Trois fois la même idée. On appelle ça de l'entêtement."],
    ["Le triple loop, Madame ! Et réceptionné !", "Oui. Un geste typique de l'école lyonnaise."],
  ],
  figure_double_boucle: [
    ["DOUBLE BOUCLE PIQUÉ !", "Un changement d'avis. Rien de plus."],
    ["Un double boucle piqué d'une pureté rare !", "Un pur produit de l'école hongroise. Très propre."],
  ],
  figure_valse: [
    ["LA VALSE À TROIS TEMPS !", "La fin était à deux temps. Il faudra revoir le solfège."],
    ["Trois, puis deux ! La valse, Madame !", "Un classique de l'école viennoise. Évidemment."],
  ],
  figure_tour: [
    ["LE TOUR DU PROPRIÉTAIRE ! Pierre, Feuille, Ciseaux !", "Les trois signes, dans l'ordre. Ça s'appelle compter."],
    ["Le tour du propriétaire, exécuté à la perfection !", "Une marque de fabrique de l'école suisse. Ponctuelle."],
  ],
  figure_retro: [
    ["LE RÉTRO INVERSÉ !", "Ça existe, ça ?"],
    ["Ciseaux, Feuille, Pierre ! Le rétro inversé !", "Très prisé à l'école finlandaise. Ils jouent tout à l'envers, là-bas."],
  ],
  figure_ascenseur: [
    ["L'ASCENSEUR ÉMOTIONNEL !", "Aller, retour. Rez-de-chaussée."],
    ["Un aller-retour d'une audace folle !", "Typique de l'école de Tourcoing. On y revient toujours."],
  ],
  figure_boomerang: [
    ["LE BOOMERANG ! Le signe revient !", "Comme les mauvaises idées. Sauf que celle-là marche."],
    ["Le boomerang, Madame ! Le signe perdant revient gagner !", "Un héritage de l'école australienne. Forcément."],
  ],
  figure_miroir: [
    ["LE MIROIR TOXIQUE !", "Copier son adversaire. À l'école, on appelle ça tricher."],
    ["Le miroir toxique ! Quelle insolence !", "Une spécialité de l'école vénitienne. Les miroirs, c'est leur affaire."],
  ],
  figure_marteau: [
    ["LE MARTEAU-PIQUEUR ! Encore et encore !", "Les voisins vont se plaindre."],
    ["Quatre fois le même signe ! Le marteau-piqueur !", "Un pur produit de l'école soviétique des années 80. Rien ne bouge, tout cogne."],
  ],
  figure_parapluie: [
    ["LE COUP DU PARAPLUIE !", "Après l'orage, forcément."],
    ["Trois égalités, puis le coup du parapluie !", "Très britannique. L'école de Cambridge, sans aucun doute."],
  ],
  // N'importe quand en fin de set, sans explication : personne ne sait ce que c'est.
  buse: [
    ["Une triple buse inversée ! C'est osé à ce moment-là de la partie !", "C'est surtout inconscient."],
    ["Attention… une triple buse inversée ! On n'en voit pas tous les jours !", "Heureusement."],
  ],
  // Avant et après le match, selon l'enjeu (proposition du porteur du projet) : l'entraînement, un petit tournoi
  // (HandSlam Open, tournois entre amis, Midi, Apéro, Nocturne, freeroll) ou un gros tournoi (« majeur » : le Grand Chelem),
  // et le tour (premiers tours, quarts, demi-finales, finale). Voir contexteJeu dans annonces.js.
  avant_entrainement: [
    ["Et c'est parti pour un petit entraînement !", "Exactement. Un entraînement. Vous pouvez respirer, Roland."],
    ["Pas de pression aujourd'hui… enfin, normalement !", "Voilà. Essayez de vous en souvenir."],
    ["Une rencontre qui pourrait déjà révéler de grands talents !", "Ou simplement deux joueurs qui s'entraînent."],
    ["Pas de trophée à la clé, mais une belle occasion de progresser !", "C'est à ça que servent les entraînements."],
    ["Peut-être le début d'une incroyable carrière !", "Ou la fin d'un très mauvais échauffement."],
    ["Une rencontre qui pourrait entrer dans l'Histoire !", "Roland… c'est un entraînement."],
    ["Le public attend beaucoup de cette rencontre !", "Le public attend surtout que ça commence."],
    ["Chaque main compte !", "Pas vraiment. Il n'y a rien à gagner."],
    ["L'heure est venue de montrer ce qu'ils ont dans le ventre !", "Pour l'instant, qu'ils montrent déjà ce qu'ils ont dans la main."],
    ["Que le spectacle commence !", "Doucement. C'est un entraînement."],
  ],
  avant_tournoi_premiers: [
    ["Le tournoi commence !", "Oui. Et il va falloir commencer par gagner ce match."],
    ["Première étape vers la gloire !", "Première étape vers le tour suivant, surtout."],
    ["Première bataille !", "C'est un premier tour, Roland."],
    ["Ils veulent marquer les esprits dès le premier tour !", "Ils pourraient déjà commencer par marquer un point."],
    ["Aujourd'hui peut naître une légende !", "Aujourd'hui peut surtout commencer un tournoi."],
    ["Il faut entrer dans ce tournoi avec panache !", "Avec efficacité, ce serait déjà pas mal."],
    ["Chaque victoire nous rapproche du titre !", "C'est généralement comme ça que fonctionnent les tournois."],
    ["Le public veut du spectacle !", "Les joueurs veulent surtout éviter l'élimination."],
  ],
  avant_tournoi_quarts: [
    ["ET NOUS Y VOILÀ ! Les quarts de finale !", "Voilà surtout les choses sérieuses."],
    ["Une victoire et les demi-finales sont à portée de main !", "Une défaite et ils sont à portée de sortie."],
    ["Le moindre geste peut tout changer !", "C'est généralement le principe du Pierre-Feuille-Ciseaux."],
    ["La tension monte !", "Chez vous surtout."],
    ["Ils ne sont plus qu'à deux victoires du titre !", "Et à une défaite de rentrer chez eux."],
    ["Nous entrons dans une nouvelle dimension !", "Nous entrons surtout en quart de finale."],
    ["Le tournoi prend une toute autre dimension !", "Oui. Maintenant, il faut vraiment savoir jouer."],
    ["Le moment est venu de sortir les grandes armes !", "Trois signes suffiront largement."],
  ],
  avant_tournoi_demis: [
    ["UNE SEULE VICTOIRE LES SÉPARE DE LA FINALE !", "Et une seule défaite les en sépare aussi."],
    ["Ils touchent au but !", "Pas encore. Ils sont en demi-finale."],
    ["Le titre commence à se rapprocher !", "Il faudra encore le gagner."],
    ["La tension est absolument incroyable !", "Vous êtes absolument incroyable, surtout."],
    ["Ce match pourrait entrer dans les mémoires !", "Ou être oublié demain matin."],
    ["Ils jouent pour une place en finale !", "Enfin une information intéressante."],
    ["Le rêve est à portée de main !", "La victoire aussi. Il faut juste choisir la bonne."],
    ["Nous sommes à deux doigts de vivre un moment exceptionnel !", "À condition qu'ils jouent exceptionnellement bien."],
  ],
  avant_tournoi_finale: [
    ["MESDAMES ET MESSIEURS… LA FINALE !", "Oui Roland. Enfin."],
    ["Deux joueurs ! Une victoire ! Un champion !", "Pour une fois, vous avez réussi à compter correctement."],
    ["La gloire est à portée de main !", "Encore faut-il avoir la bonne main."],
    ["Il n'en restera qu'un !", "C'est effectivement le principe d'une finale."],
    ["Le destin se joue maintenant !", "Non. La partie se joue maintenant."],
    ["Ils vont entrer dans la légende !", "Ils vont surtout essayer de gagner."],
  ],
  avant_majeur_quarts: [
    ["MESDAMES ET MESSIEURS, LE MONDE DU HANDSLAM RETIENT SON SOUFFLE !", "Vous pourriez déjà retenir le vôtre."],
    ["NOUS ENTRONS DANS UNE AUTRE DIMENSION !", "C'est toujours la même table, Roland."],
    ["CHAQUE MAIN PEUT CHANGER LE DESTIN DE CE TOURNOI !", "Oui. C'est justement pour ça qu'il faut bien la jouer."],
    ["LE NIVEAU EST EXCEPTIONNEL !", "Il est surtout meilleur que celui des premiers tours."],
    ["NOUS ASSISTONS À UN MOMENT HISTORIQUE !", "Vous dites ça depuis le début du tournoi."],
    ["LA PRESSION EST MONUMENTALE !", "Pour les joueurs, peut-être."],
    ["LE MOINDRE FAUX PAS SERA FATAL !", "Ça, au moins, c'est vrai."],
    ["LES QUARTS DE FINALE D'UN TOURNOI LÉGENDAIRE !", "Pour l'instant, c'est surtout un quart de finale."],
  ],
  avant_majeur_demis: [
    ["C'EST HISTORIQUE !", "Vous l'avez déjà dit."],
    ["LE DESTIN EST EN TRAIN DE S'ÉCRIRE SOUS NOS YEUX !", "Avec une pierre, une feuille et des ciseaux. Restons mesurés."],
    ["UNE SEULE VICTOIRE AVANT LA FINALE !", "Et c'est celle qui compte maintenant."],
    ["L'HISTOIRE ATTEND SON HÉROS !", "L'histoire attend surtout le vainqueur."],
    ["LA PRESSION EST INSOUTENABLE !", "Alors arrêtez de la supporter à leur place."],
    ["NOUS SOMMES À UNE MAIN DU SOMMET !", "Une mauvaise main, et ils en seront à une victoire de moins."],
  ],
  avant_majeur_finale: [
    ["MESDAMES ET MESSIEURS… LE MOMENT QUE L'HUMANITÉ ATTENDAIT !", "Je ne savais pas que l'humanité avait été consultée."],
    ["L'ULTIME COMBAT !", "C'est une finale, Roland. Pas une guerre."],
    ["DEUX CHAMPIONS ! UNE COURONNE ! UNE DESTINÉE !", "Et trois signes possibles. N'oubliez pas l'essentiel."],
    ["LE MONDE DU HANDSLAM EST SUSPENDU À CETTE MAIN !", "Le monde du HandSlam, peut-être. Moi, j'attends surtout de voir le choix."],
    ["CE SOIR, UN JOUEUR DEVIENDRA UNE LÉGENDE !", "Il peut déjà commencer par devenir champion."],
    ["ILS NE JOUENT PLUS POUR LA GLOIRE… ILS JOUENT POUR L'ÉTERNITÉ !", "Ils jouent surtout pour gagner cette finale."],
    ["LA MAIN DU DESTIN VA S'ABATTRE !", "C'est généralement comme ça qu'on appelle une main quand on veut faire peur aux gens."],
    ["NOUS Y SOMMES ! LE SOMMET ABSOLU DU HANDSLAM !", "Oui. Et maintenant, taisez-vous deux secondes."],
    ["QUE LE PLUS GRAND GAGNE !", "Non. Que le meilleur gagne. La taille n'a rien à voir là-dedans."],
    ["L'HISTOIRE VA S'ÉCRIRE !", "Elle s'écrira surtout dans le classement."],
  ],
  apres_entrainement_victoire: [
    ["Et voilà ! Une victoire pour commencer !", "Un entraînement réussi, surtout."],
    ["Quelle démonstration !", "C'était un entraînement, Roland."],
    ["Une victoire qui va donner énormément de confiance !", "Ou pas. Il n'y avait rien à perdre."],
    ["Magnifique prestation !", "Correcte."],
    ["Quel talent !", "Il faudra confirmer quand il y aura quelque chose à gagner."],
    ["Ils ont envoyé un message !", "À leur adversaire d'entraînement, surtout."],
    ["Une victoire qui restera dans les mémoires !", "Pas longtemps."],
    ["Quelle entrée en matière !", "C'était une sortie d'entraînement, surtout."],
  ],
  apres_entrainement_defaite: [
    ["Et quelle défaite !", "Justement. C'est à ça que servent les entraînements."],
    ["Il va falloir travailler après cette contre-performance !", "Voilà enfin quelque chose de sensé."],
    ["Ce n'était qu'un entraînement, Madame !", "Justement. C'est là qu'on apprend à perdre sans témoins."],   // (18 novembre, gros lot 2, choisie par le porteur du projet)
    ["Une défaite à l'entraînement, ça compte ?", "Non. Mais ça se voit."],
    ["Le bot a été plus fort aujourd'hui !", "Le bot ne dort pas, ne mange pas et ne doute jamais. C'est injuste, mais c'est comme ça."],
  ],
  apres_tournoi_premiers_victoire: [
    ["ET C'EST UNE VICTOIRE !", "Premier tour validé."],
    ["Quelle entrée fracassante dans ce tournoi !", { t: "Il a gagné son premier match.", f: "Elle a gagné son premier match." }],
    ["Le message est envoyé à toute la concurrence !", "La concurrence n'a probablement pas tremblé."],
    ["Une victoire parfaitement maîtrisée !", "Suffisamment maîtrisée pour passer au tour suivant."],
    [{ t: "Le voilà lancé vers le titre !", f: "La voilà lancée vers le titre !" }, "Il lui reste quelques matchs avant ça."],
    ["Quelle démonstration !", "Démonstration est un grand mot."],
  ],
  apres_tournoi_premiers_defaite: [
    ["Une défaite dès le premier tour ! Quel coup de tonnerre !", { t: "Pas vraiment. Il a perdu. Ça arrive.", f: "Pas vraiment. Elle a perdu. Ça arrive." }],
    ["C'est déjà terminé !", { t: "Pour lui, oui. Pour le tournoi, non.", f: "Pour elle, oui. Pour le tournoi, non." }],
    ["Quel dommage !", "Il faudra faire mieux au prochain tournoi."],
    ["Une élimination terrible !", "Terrible, non. Décevante, oui."],
    [{ t: "Éliminé dès le premier tour, Madame…", f: "Éliminée dès le premier tour, Madame…" }, { t: "Au moins, il aura sa soirée de libre.", f: "Au moins, elle aura sa soirée de libre." }],   // (18 novembre, gros lot 2, choisie par le porteur du projet)
  ],
  apres_tournoi_quarts_victoire: [
    [{ t: "IL EST EN DEMI-FINALE !", f: "ELLE EST EN DEMI-FINALE !" }, { t: "Oui. Il a gagné son quart.", f: "Oui. Elle a gagné son quart." }],
    ["Quelle bataille incroyable !", "Serrée, surtout."],
    [{ t: "Il n'est plus qu'à une victoire de la finale !", f: "Elle n'est plus qu'à une victoire de la finale !" }, { t: "Et c'est la prochaine qu'il doit gagner.", f: "Et c'est la prochaine qu'elle doit gagner." }],
    ["Quel sang-froid exceptionnel !", { t: "Il a fait ce qu'il fallait.", f: "Elle a fait ce qu'il fallait." }],
    ["Une victoire qui pourrait tout changer !", "Elle change surtout le prochain adversaire."],
    [{ t: "Il vient de franchir un obstacle monumental !", f: "Elle vient de franchir un obstacle monumental !" }, "Un quart de finale, Roland."],
  ],
  apres_tournoi_quarts_defaite: [
    ["Quelle terrible élimination en quarts !", { t: "Il était à une victoire de la demi-finale. Il n'a pas réussi.", f: "Elle était à une victoire de la demi-finale. Elle n'a pas réussi." }],
    ["Le rêve s'arrête ici !", "Pour aujourd'hui, oui."],
    [{ t: "Il était si proche !", f: "Elle était si proche !" }, "Pas assez proche pour gagner."],
    ["Une énorme désillusion !", "Une défaite en quart. Ça fait partie du sport."],
    ["Le parcours s'arrête en quart de finale !", "Un quart, c'est déjà un quart de gloire."],   // (18 novembre, gros lot 2, choisie par le porteur du projet)
  ],
  apres_tournoi_demis_victoire: [
    [{ t: "IL EST EN FINALE !", f: "ELLE EST EN FINALE !" }, "Et maintenant, il va falloir la gagner."],
    ["QUEL EXPLOIT !", "Une très bonne victoire, oui."],
    [{ t: "Il touche le titre du bout des doigts !", f: "Elle touche le titre du bout des doigts !" }, "Attention à ne pas le toucher trop tôt."],
    ["Quelle maîtrise dans ce moment décisif !", "C'est exactement ce qu'on attend d'un joueur à ce niveau."],
    [{ t: "Il vient de renverser le tournoi !", f: "Elle vient de renverser le tournoi !" }, { t: "Il vient surtout de gagner sa demi-finale.", f: "Elle vient surtout de gagner sa demi-finale." }],
    ["LE RÊVE CONTINUE !", "Pour encore un match."],
  ],
  apres_tournoi_demis_defaite: [
    ["Quelle terrible défaite !", { t: "Il était à une victoire de la finale. C'est forcément décevant.", f: "Elle était à une victoire de la finale. C'est forcément décevant." }],
    ["Le rêve s'effondre !", "Il faudra se relever."],
    ["Si près du but !", "Et pourtant si loin."],
    ["Une élimination cruelle !", "Les demi-finales ne pardonnent pas."],
    ["La demi-finale lui échappe !", { t: "Si près de la finale. On s'en souviendra. Lui surtout.", f: "Si près de la finale. On s'en souviendra. Elle surtout." }],   // (18 novembre, gros lot 2, choisie par le porteur du projet)
  ],
  apres_tournoi_finale_victoire: [
    [{ t: "IL EST CHAMPION !", f: "ELLE EST CHAMPIONNE !" }, "Oui. Cette fois, vous pouvez vous emballer."],
    ["QUEL TRIOMPHE !", "Une victoire méritée."],
    [{ t: "IL ENTRE DANS LA LÉGENDE !", f: "ELLE ENTRE DANS LA LÉGENDE !" }, { t: "Il vient surtout de gagner le tournoi.", f: "Elle vient surtout de gagner le tournoi." }],
    ["UNE VICTOIRE POUR L'ÉTERNITÉ !", "Pour le classement, déjà."],
    [{ t: "QUELLE FINALE ! QUEL CHAMPION !", f: "QUELLE FINALE ! QUELLE CHAMPIONNE !" }, { t: "Il a fait ce qu'il fallait au bon moment.", f: "Elle a fait ce qu'il fallait au bon moment." }],
    [{ t: "LE TROPHÉE EST À LUI !", f: "LE TROPHÉE EST À ELLE !" }, "Et personne ne pourra le lui enlever."],
  ],
  apres_tournoi_finale_defaite: [
    ["Quel terrible dénouement !", "Une finale perdue, ça fait toujours mal."],
    [{ t: "Il était si proche de la gloire !", f: "Elle était si proche de la gloire !" }, "Et son adversaire était plus proche encore."],
    ["Le rêve s'écroule au dernier moment !", "C'est précisément pour ça qu'on joue les finales."],
    ["Quelle désillusion !", "Oui. Mais deuxième d'un tournoi, ce n'est pas exactement une catastrophe."],
    ["Finale perdue, Madame…", "On ne perd pas une finale. On la laisse à l'autre. C'est plus élégant."],   // (18 novembre, gros lot 2, choisie par le porteur du projet)
  ],
  apres_majeur_quarts_victoire: [
    [{ t: "IL VIENT DE RÉALISER UN EXPLOIT MAJEUR !", f: "ELLE VIENT DE RÉALISER UN EXPLOIT MAJEUR !" }, "Une victoire en quart. C'est important, oui."],
    ["QUELLE PERFORMANCE EXCEPTIONNELLE !", { t: "Il a été solide.", f: "Elle a été solide." }],
    [{ t: "IL EST DÉSORMAIS À DEUX MATCHS DE L'IMMORTALITÉ !", f: "ELLE EST DÉSORMAIS À DEUX MATCHS DE L'IMMORTALITÉ !" }, "À deux victoires du titre, surtout."],
    ["LE PUBLIC EST EN DÉLIRE !", { t: "Et lui peut commencer à respirer.", f: "Et elle peut commencer à respirer." }],
    ["CETTE VICTOIRE VA RESTER DANS L'HISTOIRE !", "Peut-être. Gagnons déjà le prochain."],
  ],
  apres_majeur_quarts_defaite: [
    ["QUELLE ÉLIMINATION ! LE TOURNOI EST TERMINÉ !", { t: "Oui. Mais il atteint quand même les quarts d'un gros tournoi.", f: "Oui. Mais elle atteint quand même les quarts d'un gros tournoi." }],
    ["LE RÊVE S'ARRÊTE BRUTALEMENT !", { t: "Il s'arrête en quart. Ce n'est pas rien.", f: "Elle s'arrête en quart. Ce n'est pas rien." }],
    ["QUELLE TERRIBLE DÉSILLUSION !", { t: "Il a perdu contre un meilleur joueur aujourd'hui.", f: "Elle a perdu contre un meilleur joueur aujourd'hui." }],
  ],
  apres_majeur_demis_victoire: [
    [{ t: "IL EST EN FINALE D'UN TOURNOI MAJEUR !", f: "ELLE EST EN FINALE D'UN TOURNOI MAJEUR !" }, "Et là, oui, c'est une vraie performance."],
    [{ t: "IL VIENT D'ÉCRIRE UNE PAGE DE L'HISTOIRE DU HANDSLAM !", f: "ELLE VIENT D'ÉCRIRE UNE PAGE DE L'HISTOIRE DU HANDSLAM !" }, "Une belle page. Mais le livre n'est pas terminé."],
    ["QUEL EXPLOIT ABSOLUMENT EXTRAORDINAIRE !", "C'était très solide."],
    [{ t: "IL N'EST PLUS QU'À UNE VICTOIRE DE LA GLOIRE ÉTERNELLE !", f: "ELLE N'EST PLUS QU'À UNE VICTOIRE DE LA GLOIRE ÉTERNELLE !" }, "Une victoire, oui. Éternelle, on verra."],
    [{ t: "IL A SURVÉCU À UNE DEMI-FINALE DANTESQUE !", f: "ELLE A SURVÉCU À UNE DEMI-FINALE DANTESQUE !" }, { t: "Il a gagné. C'est le principal.", f: "Elle a gagné. C'est le principal." }],
  ],
  apres_majeur_demis_defaite: [
    ["QUELLE DÉFAITE ! LE RÊVE EST BRISÉ !", { t: "Il perd en demi-finale d'un gros tournoi. Ça reste une très belle performance.", f: "Elle perd en demi-finale d'un gros tournoi. Ça reste une très belle performance." }],
    [{ t: "IL ÉTAIT À UNE SEULE VICTOIRE DE LA FINALE !", f: "ELLE ÉTAIT À UNE SEULE VICTOIRE DE LA FINALE !" }, "Et son adversaire aussi."],
    ["UNE ÉLIMINATION TERRIBLEMENT CRUELLE !", "Cruelle, oui. Mais pas injuste."],
  ],
  apres_majeur_finale_victoire: [
    [{ t: "IL EST CHAMPION ! CHAMPION DU MONDE DU HANDSLAM !", f: "ELLE EST CHAMPIONNE ! CHAMPIONNE DU MONDE DU HANDSLAM !" }, "Là, Roland… vous pouvez crier."],
    [{ t: "IL VIENT D'ENTRER DANS LA LÉGENDE !", f: "ELLE VIENT D'ENTRER DANS LA LÉGENDE !" }, { t: "Aujourd'hui, oui. Il l'a mérité.", f: "Aujourd'hui, oui. Elle l'a mérité." }],
    [{ t: "QUEL TRIOMPHE ! QUELLE PERFORMANCE ! QUEL CHAMPION !", f: "QUEL TRIOMPHE ! QUELLE PERFORMANCE ! QUELLE CHAMPIONNE !" }, "Une finale parfaitement maîtrisée."],
    ["LA MAIN DU DESTIN A PARLÉ !", "Non. Sa main a simplement été meilleure."],
    [{ t: "IL A ÉCRIT L'HISTOIRE SOUS NOS YEUX !", f: "ELLE A ÉCRIT L'HISTOIRE SOUS NOS YEUX !" }, "Et cette fois, je suis d'accord avec vous."],
    ["UNE VICTOIRE POUR L'ÉTERNITÉ !", "Une victoire qui restera longtemps, oui."],
    ["LE PUBLIC EST EN FUSION ! LE HANDSLAM EST EN FÊTE !", { t: "Et il peut profiter. Ce genre de victoire ne se présente pas tous les jours.", f: "Et elle peut profiter. Ce genre de victoire ne se présente pas tous les jours." }],
    ["QUELLE SOIRÉE HISTORIQUE !", "Oui. Et pour une fois, je vous laisse le dire."],
  ],
  apres_majeur_finale_defaite: [
    ["QUELLE DÉFAITE ! QUELLE DÉSILLUSION !", "Perdre une grande finale fait mal. Mais arriver jusqu'ici reste remarquable."],
    [{ t: "IL ÉTAIT À UNE MAIN DU SACRE !", f: "ELLE ÉTAIT À UNE MAIN DU SACRE !" }, "Et son adversaire avait exactement la même main."],
    ["LE TROPHÉE LUI ÉCHAPPE AU DERNIER MOMENT !", "C'est le principe d'une finale. Un seul repart avec."],
    ["UNE FIN TERRIBLE POUR UN PARCOURS EXCEPTIONNEL !", "Deuxième d'un grand tournoi. Il y a pire comme fin."],
    ["LE MONDE DU HANDSLAM EST EN DEUIL !", { t: "Roland… il a perdu une finale, pas son bras.", f: "Roland… elle a perdu une finale, pas son bras." }],
    [{ t: "IL TOUCHAIT DU DOIGT L'IMMORTALITÉ !", f: "ELLE TOUCHAIT DU DOIGT L'IMMORTALITÉ !" }, { t: "Et maintenant il touchera probablement son réveil demain matin.", f: "Et maintenant elle touchera probablement son réveil demain matin." }],
  ],
  fin_set: [
    ["Madame, un mot sur ce set ?", "Solide. Sans génie. Mais solide."],
    ["Un set parfait ! Comme vous en 1997, Madame !", "N'en parlons pas."],
    [{ t: "Qu'est-ce qu'il doit changer ?", f: "Qu'est-ce qu'elle doit changer ?" }, "Tout. Ou rien. C'est ça, le HandSlam."],
    [{ t: "Il doit tout changer, Madame !", f: "Elle doit tout changer, Madame !" }, "Vaste programme."],
    ["Madame, que retenez-vous de ce set ?", "Qu'il est fini. C'est déjà beaucoup."],   // (18 novembre, gros lot 2, choisie par le porteur du projet)
    ["Un set d'une rare intensité, Madame !", "Rare, je ne sais pas. Intense, sûrement."],
    ["Le perdant peut-il encore revenir ?", "Tant que le match n'est pas fini, tout le monde peut revenir. Même vous."],
    ["Ce set a-t-il changé quelque chose, Madame ?", "Le score. C'est déjà pas mal."],
  ],
  set_decisif: [
    ["Un set pour l'éternité, Madame !", "Un set pour ce soir. Ce sera déjà bien."],
  ],
  titre: [
    ["Madame, c'est historique !", "Pas d'enflammade. Pas d'enflammade."],
    [{ t: "Il est champion, Madame ! Champion !", f: "Elle est championne, Madame ! Championne !" }, "Je sais, Roland. J'étais là."],   // (18 novembre, gros lot 2, choisie par le porteur du projet)
    ["Un titre, Madame ! Un vrai titre !", "Oui. Et maintenant, le plus dur commence : le garder."],
  ],
  // après une défaite
  fin_match: [
    [{ t: "Il n'a pas démérité !", f: "Elle n'a pas démérité !" }, "Si. Un peu quand même."],
    ["Quel combat, Madame !", "Un combat. Perdu. Mais un combat."],
    [{ t: "Il peut sortir la tête haute !", f: "Elle peut sortir la tête haute !" }, { t: "Il peut sortir. C'est déjà ça.", f: "Elle peut sortir. C'est déjà ça." }],
    ["Une défaite qui fait mal, Madame ?", "Toutes les défaites font mal. Certaines font aussi réfléchir."],   // (18 novembre, gros lot 2, choisie par le porteur du projet)
    [{ t: "Il reviendra plus fort, j'en suis sûr !", f: "Elle reviendra plus forte, j'en suis sûr !" }, "Ou pareil. Mais avec de l'expérience."],
    ["Madame, un mot pour le vaincu ?", "Courage. Et du repos."],
    ["Quelle intelligence tactique !", { t: "Il a perdu, Roland.", f: "Elle a perdu, Roland." }],
  ],
  // Un joueur vient de pousser son cri de victoire (voir celebrations.js).
  cri: [
    ["Ah, il y a de la voix !", "On l'avait entendu."],
    [{ t: "Il a craqué son slip !", f: "Elle a craqué son slip !" }, "Attention que ça ne vous arrive pas."],
    [{ t: "Il éructe de joie !", f: "Elle éructe de joie !" }, "La prochaine fois, prévoyez les boules Quies."],
    ["Siuuuu !", "C'est Ronaldo sans les abdos."],
    ["Quel cri, Madame !", "On l'a entendu jusqu'au parking."],   // (18 novembre, gros lot 2, choisie par le porteur du projet)
    [{ t: "Il exulte !", f: "Elle exulte !" }, { t: "Qu'il en profite, ça ne durera pas.", f: "Qu'elle en profite, ça ne durera pas." }],
  ],
  // Vers le 15e coup du match (19 novembre, bibliothèque du porteur du projet)
  titans: [
    ["On assiste à un véritable combat de titans !", "Ils jouent depuis deux minutes, Roland."],
  ],
  // Les dialogues selon le résultat du match (19 novembre, bibliothèque du porteur du projet) : le moins bien classé gagne
  resultat_surprise: [
    ["Le coup de tonnerre !", "Un résultat statistiquement possible."],
  ],
  // le favori gagne
  resultat_favori: [
    ["Le patron a parlé !", "La hiérarchie est respectée."],
  ],
  // une grosse défaite (aucun set gagné, et de loin)
  resultat_grosse_defaite: [
    ["C'est la catastrophe !", "Une faillite technique."],
  ],
  // un match serré (joué jusqu'au set décisif)
  resultat_serre: [
    ["On ne respire plus !", "Le niveau est relativement équilibré."],
  ],
  // 3 victoires de suite ou plus
  resultat_serie_victoires: [
    [{ t: "Il est intouchable !", f: "Elle est intouchable !" }, "Attention à l'excès de confiance."],
  ],
  // 3 défaites de suite ou plus
  resultat_serie_defaites: [
    ["Il faut sauver ce qui peut l'être !", "Il serait peut-être temps de travailler les fondamentaux."],
  ],
  // Le replay du moment fort d'un set, en dialogue (19 novembre, bibliothèque du porteur du projet) : une fois sur trois, à la place des répliques habituelles
  replay_moment: [
    ["Et voici certainement le tournant de ce set !", "Absolument. Ce coup a pesé lourd dans la suite de la manche."],
    ["Regardez-moi ça ! Quel moment !", "Un geste parfaitement exécuté, au moment où il le fallait."],
    ["C'est ici que tout a basculé !", "Oui, ce point a clairement changé la dynamique du set."],
    ["On repasse les images de ce moment décisif !", "Une séquence qui mérite effectivement d'être revue."],
    ["Quel coup de tonnerre dans cette manche !", "Son adversaire ne s'en est visiblement pas remis."],
    [{ t: "Il fallait oser ! Et il l'a fait !", f: "Il fallait oser ! Et elle l'a fait !" }, "Une prise de risque parfaitement récompensée."],
    ["C'est peut-être le plus beau point de ce set !", "En tout cas, l'un des plus importants."],
    ["Revoyons cette action qui a fait vibrer les supporters !", "Il y a beaucoup à apprendre de cette séquence."],
  ],
  // Les temps forts de fin de match (19 novembre, bibliothèque du porteur du projet) : l'introduction
  temps_forts_intro: [
    ["Allez, on se repasse les trois grands moments de cette rencontre !", "Trois séquences qui résument parfaitement les enjeux de ce match."],
    ["Installez-vous confortablement, voici le résumé de cette bataille !", "Et certaines images méritent effectivement toute notre attention."],
    ["Trois moments, trois émotions, une seule rencontre !", "Avec notamment un tournant qui a pesé très lourd dans la balance."],
  ],
  // la 1re action, dans le 1er set
  tf_premier: [
    ["Premier moment fort : ce coup du premier set qui a fait très mal à son adversaire !", { t: "Une action déterminante. Il a immédiatement pris l'ascendant psychologique.", f: "Une action déterminante. Elle a immédiatement pris l'ascendant psychologique." }],
  ],
  // la 2e action
  tf_deuxieme: [
    ["Deuxième séquence : regardez-moi ce geste technique !", "Une exécution remarquable. C'est exactement ce qu'on attend d'un joueur de ce niveau."],
  ],
  // la 3e action, la balle de match
  tf_balle: [
    ["Et enfin, la balle de match !", { t: "Très bien négociée. Il a su garder son sang-froid au moment décisif.", f: "Très bien négociée. Elle a su garder son sang-froid au moment décisif." }],
  ],
  // une action perdue par le joueur
  tf_cher: [
    ["On revient sur cette action qui a peut-être coûté très cher !", "Une erreur d'appréciation qui n'a malheureusement pas été sans conséquence."],
  ],
  // une balle sauvée par le perdant du match
  tf_defense: [
    [{ t: "Quelle défense ! Il a tout donné sur cette séquence !", f: "Quelle défense ! Elle a tout donné sur cette séquence !" }, { t: "Il a fait preuve d'une belle résistance, mais cela n'a pas suffi.", f: "Elle a fait preuve d'une belle résistance, mais cela n'a pas suffi." }],
  ],
  // n'importe quelle action
  tf_tournant: [
    ["Et voici le moment où le match a définitivement changé de visage !", "On voit très bien ici le changement d'attitude des deux joueurs."],
  ],
  // la conclusion, après la dernière action
  temps_forts_fin: [
    ["Trois images qui resteront dans les mémoires !", "Une rencontre qui aura offert quelques belles leçons de chifoumi."],
    ["Voilà, vous avez revécu les grands moments de cette rencontre !", "Et maintenant, place à la prochaine confrontation."],
  ],
  // la conclusion, seulement après un match en trois sets
  temps_forts_fin_trois: [
    ["Quel spectacle ! Quel match ! Quelle intensité !", "Roland, ils ont joué trois manches de pierre-feuille-ciseaux."],
  ],
  // L'accueil des nouveaux joueurs (19 novembre, choisis par le porteur du projet) : avant le tout premier match, les trois à la suite
  // (21 novembre, choix du porteur du projet : le premier adversaire est Boomerang, et non plus Bambi, trop facile)
  accueil_bienvenue: [
    [{ t: "Mesdames et messieurs, un nouveau joueur fait son entrée sur le court central ! Bienvenue au HandSlam !", f: "Mesdames et messieurs, une nouvelle joueuse fait son entrée sur le court central ! Bienvenue au HandSlam !" }, "Bienvenue. Les règles sont simples : Pierre bat Ciseaux, Ciseaux bat Feuille, Feuille bat Pierre."],
    ["Monique, on lui explique comment gagner ?", "Huit secondes pour choisir un signe. Le premier à sept points, avec deux points d'écart, remporte le set."],
    ["Et en face, c'est Boomerang ! Il a l'air gentil… en principe !", "Boomerang a ses petites habitudes. Regardez l'historique en bas de l'écran."],
  ],
  // à la fin du premier match, gagné
  accueil_victoire: [
    ["Victoire pour son premier match ! Une étoile est née, mesdames et messieurs !", "Bien joué. Le prochain adversaire sera moins gentil. Revenez quand même."],
    [{ t: "Quel baptême du feu ! Il a battu Boomerang dès son premier match !", f: "Quel baptême du feu ! Elle a battu Boomerang dès son premier match !" }, "Un bon début. Un deuxième match, et la Partie rapide s'ouvre."],
  ],
  // à la fin du premier match, perdu
  accueil_defaite: [
    ["Boomerang l'emporte… mais quelle découverte, mesdames et messieurs !", "Tout le monde perd contre Boomerang la première fois. Enfin, presque. On recommence ?"],
    ["Ce n'est que partie remise ! La revanche est à un clic !", "Maintenant, vous connaissez ses habitudes. Profitez-en."],
  ],
  // avant le 2e match
  accueil_deuxieme: [
    ["Le revoilà sur le central ! Deuxième match, on prend ses marques !", "Cette fois, regardez bien l'historique. C'est là que tout se joue."],
  ],
  // avant le 3e match
  accueil_troisieme: [
    [{ t: "Troisième match ! Mesdames et messieurs, un habitué est en train de naître !", f: "Troisième match ! Mesdames et messieurs, une habituée est en train de naître !" }, "Encore une victoire ou une défaite, et la boutique vous ouvre ses portes."],
  ],
  // à la fin du 3e match, gagné ou perdu
  accueil_fin_troisieme: [
    ["Trois matchs ! Les jetons, les défis du jour et la boutique sont ouverts !", { t: "Vous voilà joueur à part entière. Bienvenue au club.", f: "Vous voilà joueuse à part entière. Bienvenue au club." }],
  ],
};

// ---------------------------------------------------------------- le speaker
// Les joueurs sont présentés par leur côté et leur surnom (voir surnoms.js).
export const SPEAKER = {
  // A. L'accueil (docs/speaker-brouillon.md, validé)
  bienvenue: [
    "Mesdaaames et messieuuurs… bienvenue pour ce duel !",
    "Mesdames et messieurs, veuillez regagner vos places. Le match va commencer.",
    "Mesdames et messieurs… bonsoir, et bienvenue sur le court central !",
    "Le public est là… les joueurs sont là… il ne manque plus que le premier signe !",
    "Mesdames et messieurs… éteignez vos téléphones. Enfin… pas celui-là.",
    "Bienvenue dans le temple du Pierre-Feuille-Ciseaux !",
    "Mesdames et messieurs, faites du bruit pour le prochain duel !",
    "Silence dans les tribunes… les joueurs entrent sur le court.",
  ],
  // B. La situation du match (juste après l'accueil, quand elle s'applique)
  revanche: ["Ils se sont déjà affrontés… et ils se retrouvent ce soir !", "Le match retour, mesdames et messieurs !", "Une revanche est dans l'air…"],
  david_goliath: ["David… contre Goliath !", "Sur le papier, c'est déséquilibré. Mais on ne joue pas sur le papier !"],
  coude_a_coude: ["Deux joueurs au coude à coude au classement… impossible de faire un pronostic !"],
  compatriotes: ["Un duel entre compatriotes ! Il n'y aura pas de jaloux."],
  nuit: ["Il est tard, mesdames et messieurs… mais le Pierre-Feuille-Ciseaux ne dort jamais !", "Bienvenue aux noctambules !"],
  matin: ["Un duel au lever du soleil ! Les champions se lèvent tôt."],
  dimanche: ["Le match du dimanche, mesdames et messieurs !"],
  partie_rapide: ["Deux joueurs… un appariement… et c'est parti !", "Ils ne se connaissaient pas il y a trente secondes. Ils vont s'affronter maintenant !"],
  officiel: ["Attention : ce match compte pour le classement officiel !", "Des points de niveau sont en jeu ce soir…"],
  un_set: ["Un seul set… aucune seconde chance !"],
  marathon: ["Trois sets gagnants… installez-vous confortablement, ce sera un marathon !"],
  contre_bot: ["Un humain… contre la machine !"],
  // C. Les coins
  coin_jaune: ["Dans le coin jaaaune…", "À ma gauche… dans le coin jaaaune…", "Côté jaune… accueillez…"],
  coin_rouge: ["Et dans le coin rouuuge…", "Et à ma droite… dans le coin rouuuge…", { t: "Face à lui… côté rouge…", f: "Face à elle… côté rouge…" }],
  // (C bis : « Côté jaune, on retrouve… », la présentation des surnoms par Roland, abandonnée le 3 novembre.)
  // D. Ce qu'on dit d'un joueur (avant son surnom)
  debutant: [{ t: "Pour son tout premier match officiel…" }],
  invaincu: [{ t: "Invaincu depuis trois rencontres…", f: "Invaincue depuis trois rencontres…" }],
  serie: ["Sur une série de victoires impressionnante…"],
  imprevisible: [{ t: "On le dit imprévisible. On le dit dangereux…", f: "On la dit imprévisible. On la dit dangereuse…" }],
  figuration: [{ t: "Il ne vient pas pour faire de la figuration…", f: "Elle ne vient pas pour faire de la figuration…" }],
  trophee: [{ t: "Il a déjà soulevé un trophée…", f: "Elle a déjà soulevé un trophée…" }],
  habitue: ["Un habitué des grands rendez-vous…"],
  laver_affront: [{ t: "Il revient pour laver l'affront…", f: "Elle revient pour laver l'affront…" }],
  patron: ["Le patron de la soirée…"],
  faim: [{ t: "Il a faim de victoire…", f: "Elle a faim de victoire…" }],
  // E. La clôture
  cloture: ["Que le meilleur gagne !", "Que le spectacle commence !", "Joueurs… à vos mains !", "Trois signes… deux joueurs… un seul vainqueur !",
    "Mesdames et messieurs… que le duel commence !", "Pierre… Feuille… Ciseaux… c'est parti !"],
  // F. Inchangé
  miroir: ["Mesdames et messieurs… ce soir, c'est un duel de jumeaux.", "Même surnom… même ambition… un seul vainqueur !", "Deux surnoms identiques. Il n'en restera qu'un."],
  huitiemes: ["Place aux huitièmes de finale !"],
  quarts: ["Place aux quarts de finale !"],
  demis: ["Place aux demi-finales !"],
  finale: ["Mesdames et messieurs… voici… la finaaale !"],
  sit_and_go: ["Les portes sont fermées. Le tournoi commence. Un seul sortira vainqueur."],
  champion: ["Mesdames et messieurs… votre champion !"],
};
// Les bots, annoncés par leur nom.
export const NOMS_BOTS = { bambi: "Bambi !", papyrus: "Papyrus !", tictac: "Tic-Tac !", rancune: "Rancune !", bluffeur: "Le Bluffeur !",
  mante: "La Mante !", nemesis: "Némésis !", titan: "Titan !", rocky: "Rocky !", miroir: "Miroir !", cyclo: "Cyclo !", boomerang: "Boomerang !", chaos: "Chaos !", stratege: "Stratège !", professeur: "Le Professeur !" };

// ---------------------------------------------------------------- le journaliste (après une finale gagnée)
export const JOURNALISTE = {
  question: [
    "Félicitations. Que ressentez-vous ?",
    "À quel moment avez-vous senti que le titre était pour vous ?",
    "Un mot pour votre adversaire ?",
    "On vous a vu jouer beaucoup de signes ce soir. C'était prévu ?",
    "Qu'allez-vous faire maintenant ?",
  ],
  // au finaliste battu
  question_defaite: ["Une finale perdue… Que retiendrez-vous de cette soirée ?"],
  conclusion: ["Merci. Et encore bravo.", "C'était… un honneur. À vous les studios."],
};
// Les réponses du joueur (texte seulement, pas de voix).
export const REPONSES_INTERVIEW = [
  "Je n'ai fait que jouer mon jeu.",
  "Le Pierre, c'est une philosophie.",
  "Je dédie cette victoire à ma mère.",
  "Je dédie cette victoire à ma grand-mère.",
  "Je dédie cette victoire à mon chat.",
  "Je dédie cette victoire à mon chien.",
  "Je savais. Depuis le premier signe, je savais.",
  "Respect à mon adversaire. Digne. Pas assez, mais digne.",
  "Je ne commente pas les Ciseaux.",
  "C'est une victoire collective. Même en solo.",
  "Je vous ai compris.",
];
export const REPONSES_DEFAITE = [
  "Non, je ne regrette rien.",
  "Je reviendrai.",
  "Bravo à mon adversaire. Enfin… bravo.",
  "Je n'ai pas envie d'en parler.",
];
