// « La Une » : l'histoire du match racontée comme la une d'un journal sportif.
// Ici, seulement les mots (titre, chapô, chiffre, citation) : testé automatiquement.
// Le dessin de l'image est dans une.js.

import { MARQUE } from "./marque.js";
import { enAnglais } from "./langue.js";
import { nouveauMatch, jouerCoup } from "./regles.js";
import { nouvellesStats, suivreCoup, statsDuMatch } from "./stats-match.js";
const MAJ = t => t.toLocaleUpperCase("fr-FR");
const setsTexte = (a, b) => `${a} set${a > 1 ? "s" : ""} à ${b}`;
// « à » ou « de » devant un nom qui commence par « Le » ou « Les » : « face au Chiromancien », « la remontada du Chiromancien ».
export const devant = (prep, nom) => {
  const x = String(nom).match(/^(le|les)\s+(.+)$/i), haut = prep === prep.toUpperCase();
  if (!x) return `${prep} ${nom}`;
  const mot = { à: { le: "au", les: "aux" }, de: { le: "du", les: "des" } }[prep.toLowerCase()][x[1].toLowerCase()];
  return `${haut ? MAJ(mot) : mot} ${x[2]}`;
};

// m : le match terminé ; stats : stats-match.js ; moi / adv : { nom, surnom (texte), genre }
// contexte : { etape (« Finale du PCF Open », « Duel officiel »…), finale, citations (répliques dites pendant le match),
//   enjeu (le gage d'un défi entre amis : le perdant s'y colle), outsider (je suis bien moins bien classé que l'adversaire) }
export function histoireDuMatch(m, stats, moi, adv, { etape = "Match amical", finale = false, citations = [], enjeu = null, outsider = false } = {}, rng = Math.random) {
  const gagne = m.vainqueur === 0, f = moi.genre === "f";
  const [A, B] = [MAJ(moi.nom), MAJ(adv.nom)];
  const sets = m.scoresSets, unSet = m.format.setsGagnants === 1;
  const ecarts = sets.map(([a, b]) => a - b);
  const decisif = !unSet && m.sets[0] + m.sets[1] === 2 * m.format.setsGagnants - 1;
  const fanny = sets.some(([a, b]) => a >= 7 && b === 0) ? "moi" : sets.some(([a, b]) => b >= 7 && a === 0) ? "adv" : null;
  const au = (liste) => liste[Math.floor(rng() * liste.length)];

  // (5 décembre, liste validée par le porteur du projet, avec des titres d'Antho) 3 à 8 titres par situation, dont certains sans
  // pseudo (« POUR L'ÉTERNITÉ », « ABSOLUMENT GÉANTS ») ; voir TITRES plus bas.
  const len = m.format.pointsParSet, dernierSet = sets[sets.length - 1] || [0, 0];
  const prolongations = (decisif || unSet) && Math.max(...dernierSet) > len;   // (le dernier set gagné au-delà de 11 : 12-10, 14-12…)
  const premierSetGagne = !unSet && sets[0] && sets[0][0] > sets[0][1];
  let situation;
  if (gagne) {
    situation = finale ? "titre" : stats.ballesDeMatchSauvees > 0 ? "sauvees" : stats.premierSetPerdu && !unSet ? "remontada"
      : fanny === "moi" ? "fanny" : prolongations ? "combat" : outsider ? "exploit" : ecarts.every(e => e >= 5) ? "large"
      : decisif ? "decisif" : ecarts.every(e => e <= 2) ? "serree" : "victoire";
  } else {
    situation = finale ? "finale_perdue" : (stats.matchObtenues || 0) > 0 ? "douche" : fanny === "adv" ? "fanny_subie"
      : premierSetGagne && (!decisif || rng() < 0.5) ? "eteint" : decisif ? "presque" : ecarts.every(e => e <= -5) ? "lecon" : "defaite";
  }
  const X = A, Y = B, e = mot => (f ? `${mot}E` : mot);
  let titre = enAnglais ? au(titresEn(situation, X, Y, gagne)) : au(TITRES[situation]({ X, Y, e, de: n => devant("DE", n), a: n => devant("À", n) }));

  // Un défi avec enjeu (10 novembre, demande du porteur du projet) : le gros titre, c'est l'enjeu (« BENJA-MAIN SORT LES POUBELLES »).
  const te = enjeu ? (enAnglais ? titreEnjeuEn : titreEnjeu)(enjeu, gagne ? B : A, gagne ? A : B) : null;
  if (te) titre = te;

  const detail = sets.map(([a, b]) => `${a}–${b}`).join(", ");
  const verbe = gagne ? "s'impose" : "s'incline";
  // (sans les surnoms depuis le 10 novembre, demande du porteur du projet : la phrase devenait trop lourde)
  const chapo = unSet
    ? `${moi.nom} ${verbe} ${detail} face ${devant("à", adv.nom)}.`
    : `${moi.nom} ${verbe} ${setsTexte(m.sets[0], m.sets[1])} face ${devant("à", adv.nom)} (${detail}).`;
  // L'enjeu du défi (25 octobre) : le journal dit qui s'y colle.
  const gage = enjeu ? ` L'enjeu était « ${enjeu.replace(/[.!?\s]+$/, "")} » : c'est ${gagne ? adv.nom : moi.nom} qui s'y colle !` : "";

  if (enAnglais) {
    // (lot 9 de l'anglais) le chapô et les légendes en anglais ; (21 décembre, demande du porteur du projet) la phrase du match
    // revient, parmi les répliques qui ont leur texte anglais (« en », app.js)
    const s = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;
    const toi = moi.nom === "You", verbe = gagne ? (toi ? "beat" : "beats") : (toi ? "lose to" : "loses to");   // (sans pseudo : « You »)
    const chapoEn = unSet ? `${moi.nom} ${verbe} ${adv.nom} ${detail}.`
      : `${moi.nom} ${verbe} ${adv.nom} ${s(m.sets[0], "set")} to ${m.sets[1]} (${detail}).`;
    const gageEn = enjeu ? ` The dare was “${enjeu.replace(/[.!?\s]+$/, "")}”: ${gagne ? `${adv.nom} has` : toi ? "you have" : `${moi.nom} has`} to do it!` : "";
    const ch = chiffreDuMatch(m, stats), cl = cleDuMatch(m);
    return { etape, titre, chapo: chapoEn + gageEn, chiffre: { ...ch, legende: legendeEn(ch.legende) }, cle: cl && { ...cl, legende: legendeEn(cl.legende) },
      citation: citationDuMatch(citations.filter(l => l.en)), gagne, situation };
  }
  return { etape, titre, chapo: chapo + gage, chiffre: chiffreDuMatch(m, stats), cle: cleDuMatch(m), citation: citationDuMatch(citations), gagne, situation };
}

// (lot 9 de l'anglais) les légendes du chiffre et de la clé du match
const LEGENDES_EN = {
  "balles de match sauvées": "match points saved", "balle de match sauvée": "match point saved", "points d'affilée": "points in a row",
  "balles de set sauvées": "set points saved", "réflexes adverses lus et punis": "opponent's reflexes read and punished",
  "égalités : les esprits se sont croisés": "ties: great minds think alike", "coups joués": "throws played", "coup joué": "throw played",
  "smashs gagnants": "winning smashes", "balles de set et de match sauvées": "set and match points saved",
  "points gagnés juste après une égalité": "points won right after a tie", "points d'affilée au plus fort du match": "points in a row at the peak of the match",
};
export const legendeEn = l => LEGENDES_EN[l] ?? l.replace(/^points gagnés à (\d+) partout et plus$/, "points won at $1-all and beyond");

// Les titres en anglais (lot 9 de l'anglais, 21 décembre), dans l'esprit des titres français validés. X : moi, Y : l'adversaire.
export const TITRES_EN = {
  titre: ({ X }) => [`${X} CROWNED!`, "FOREVER", "ON TOP OF THE HANDSLAM WORLD", "A LEGEND IS BORN", `${X} MAKES HISTORY`],
  sauvees: ({ X, Y }) => [`${X} BACK FROM THE DEAD`, "MIRACLE ON CENTRE COURT", `${X} PULLS OFF THE GREAT ESCAPE`, `${Y} HAD IT IN THE BAG`],
  remontada: ({ X, Y }) => [`THE GREAT COMEBACK OF ${X}`, `${X} TURNS THE TABLES ON ${Y}`, `${X} NEVER GIVES UP`, `${X} RISES AGAIN`],
  combat: ({ X }) => [`${X} WINS THE THRILLER`, "ABSOLUTE GIANTS", "TITANIC", "OUT OF THIS WORLD", "MONUMENTAL", "HIGH-ALTITUDE DUEL", "BREATHTAKING", "DOWN TO A SINGLE SIGN"],
  decisif: ({ X, Y }) => [`${X} KEEPS A COOL HEAD`, `${X} STRONGEST AT THE FINISH`, `ONE SET TOO MANY FOR ${Y}`],
  fanny: ({ Y }) => [`${Y} GETS BAGELLED`, `A BIG FAT ZERO FOR ${Y}`, "WHITEWASH ON CENTRE COURT"],
  large: ({ X, Y }) => [`${X} CRUSHES ${Y}`, "HANDS IN POCKETS", "CLEAN AND CLINICAL", "WON AT A CANTER", "MIGHT IS RIGHT", "IN A DIFFERENT CLASS", "NO MERCY", "MASTERCLASS"],
  serree: ({ X }) => ["NERVES OF STEEL", `${X} SQUEAKS THROUGH`, "A HARD-FOUGHT WIN", `${X} SNATCHES IT`],
  exploit: ({ X }) => [`${X} TOPPLES A GIANT`, `GIANT-KILLING BY ${X}`, "DAVID BEATS GOLIATH"],
  victoire: ({ X, Y }) => [`${X} DOWNS ${Y}`, `${X} TAMES ${Y}`, `${X} BEATS ${Y}`, `${X} GETS THE JOB DONE`, `${X} LIVES UP TO THE BILLING`],
  finale_perdue: ({ X }) => [`${X} FALLS IN THE FINAL`, "SO CLOSE TO GLORY", `GLORY SLIPS AWAY FROM ${X}`],
  douche: ({ X }) => ["COLD SHOWER", `${X} LETS IT SLIP`, "IT WAS RIGHT THERE"],
  fanny_subie: ({ X }) => [`${X} GETS BAGELLED`],
  presque: ({ X }) => [`${X} SO NEARLY DID IT`, "SO CLOSE, YET SO FAR", "CRUEL", "SO NEAR"],
  eteint: ({ X }) => [`${X} FADES AWAY`, "THE MATCH TURNED"],
  lecon: ({ X }) => [`DARK NIGHT FOR ${X}`, "A STEP TOO FAR", "OUTCLASSED", `${X} LEARNS A LESSON`],
  defaite: ({ X, Y }) => [`${Y} BRINGS DOWN ${X}`, `${X} BEATEN BY ${Y}`, `${X} STUMBLES AGAINST ${Y}`],
};
// Les titres possibles ; sans pseudo (« YOU »), seulement ceux qui ne le nomment pas (« YOU BEATEN BY… » ne va pas).
export function titresEn(situation, X, Y, gagne) {
  const l = TITRES_EN[situation]({ X, Y });
  if (X !== "YOU") return l;
  const sans = l.filter(t => !t.includes(X));
  return sans.length ? sans : [gagne ? "WHAT A WIN!" : `${Y} TAKES IT`];
}
// Le titre d'un enjeu en anglais : « Who takes out the bins? » → BENJI TAKES OUT THE BINS ; « Loser buys coffee » → BENJI BUYS COFFEE ;
// « Winner picks the film » → CHIRO PICKS THE FILM ; sinon BENJI HAS TO DO IT: “THE BINS”.
export function titreEnjeuEn(enjeu, PERDANT, GAGNANT) {
  const t = String(enjeu || "").replace(/\s+/g, " ").trim().replace(/[\s.!?…]+$/, "");
  if (!t) return null;
  const x = re => { const y = t.match(re); return y ? MAJ(y[1].trim()) : null; };
  let r;
  if ((r = x(/^(?:who|whoever loses)\s+(.+)$/i)) || (r = x(/^(?:the\s+)?loser\s+(.+)$/i))) return `${PERDANT} ${r}`;
  if ((r = x(/^(?:the\s+)?winner\s+(.+)$/i))) return `${GAGNANT} ${r}`;
  return `${PERDANT} ${PERDANT === "YOU" ? "HAVE" : "HAS"} TO DO IT: “${MAJ(t)}”`;
}

// Les titres par situation (5 décembre, liste validée par le porteur du projet ; ★ les siens et ceux d'Antho). X : moi (le gagnant
// d'une victoire, le perdant d'une défaite), Y : l'adversaire ; e(mot) : le mot au féminin pour une joueuse.
export const TITRES = {
  // victoires
  titre: ({ X, e }) => [`${X} ${e("SACRÉ")} !`, "POUR L'ÉTERNITÉ", "SUR LE TOIT DU HANDSLAM", "LA LÉGENDE EST EN MARCHE", `${X} ENTRE DANS L'HISTOIRE`],
  sauvees: ({ X, Y, e }) => [`${X} REVIENT D'ENTRE LES MORTS`, "MIRACLE SUR LE CENTRAL", `${X}, ${e("LE MIRACULÉ").replace("LE MIRACULÉE", "LA MIRACULÉE")}`, `${Y} AVAIT LA VICTOIRE EN MAIN`],
  remontada: ({ X, Y, de }) => [`LA REMONTADA ${de(X)}`, `${X} RENVERSE ${Y}`, `${X} NE LÂCHE RIEN`, `LE GRAND RETOUR ${de(X)}`],
  combat: ({ X }) => [`${X} AU BOUT DU SUSPENSE`, "ABSOLUMENT GÉANTS", "TITANESQUE", "CHIFOUSPHÉRIQUE", "MONUMENTAL", "DUEL EN HAUTE ALTITUDE", "IRRESPIRABLE", "ÇA S'EST JOUÉ À UN SIGNE"],
  decisif: ({ X, Y }) => [`${X} AU MENTAL`, `${X} FAIT LA DIFFÉRENCE AU FINISH`, `LE SET DE TROP POUR ${Y}`],
  fanny: ({ Y }) => [`${Y} EMBRASSE FANNY`, `UN ZÉRO POINTÉ POUR ${Y}`, "FANNY S'INVITE SUR LE CENTRAL"],
  large: ({ X, Y }) => [`${X} ÉCRASE ${Y}`, "LES MAINS DANS LES POCHES", "NET ET SANS BAVURE", "HAUT LA MAIN", "LA LOI DU PLUS FORT", "UNE CLASSE D'ÉCART", "SANS PITIÉ", "LA DÉMONSTRATION"],
  serree: ({ X }) => ["SANS TREMBLER", `${X} S'EN SORT DE PEU`, "VICTOIRE AU FORCEPS", `${X} ARRACHE LA VICTOIRE`],
  exploit: ({ X, de }) => [`${X} FAIT TOMBER UN CADOR`, `L'EXPLOIT ${de(X)}`, "DAVID A BATTU GOLIATH"],
  victoire: ({ X, Y, a }) => [`${X} FAIT TOMBER ${Y}`, `${X} DOMPTE ${Y}`, `${X} S'IMPOSE FACE ${a(Y)}`, `${X} FAIT LE JOB`, `${X} TIENT SON RANG`],
  // défaites
  finale_perdue: ({ X, e, a }) => [`${X} ${e("TOMBÉ")} EN FINALE`, "SI PRÈS DU SACRE", `LE SACRE SE REFUSE ${a(X)}`],
  douche: ({ X }) => ["LA DOUCHE FROIDE", `${X} LAISSE FILER LA VICTOIRE`, "ELLE ÉTAIT AU BOUT DES DOIGTS"],
  fanny_subie: ({ X }) => [`${X} EMBRASSE FANNY`],
  presque: ({ X }) => [`${X} Y ÉTAIT PRESQUE`, "SI PRÈS, SI LOIN", "CRUEL", "PAS PASSÉ LOIN"],
  eteint: ({ X, e }) => [`${X} S'EST ${e("ÉTEINT")}`, "LE MATCH A TOURNÉ"],
  lecon: ({ X }) => [`SOIRÉE NOIRE POUR ${X}`, "PÂLE MENOTTE", "LA MARCHE ÉTAIT TROP HAUTE", `${X} PREND LA LEÇON`],
  defaite: ({ X, Y, e }) => [`${Y} FAIT PLIER ${X}`, `${X} ${e("BATTU")} PAR ${Y}`, `${X} BUTE SUR ${Y}`],
};

// La clé du match (5 décembre, demande du porteur du projet) : la statistique où le gagnant a fait la plus nette différence, avec
// les chiffres des deux joueurs [moi, l'adversaire] ; null si aucune ne se détache (on garde alors « le chiffre »).
export function cleDuMatch(m) {
  if (!m?.coups?.length || (m.vainqueur !== 0 && m.vainqueur !== 1)) return null;
  const len = m.format.pointsParSet, sd = statsDuMatch(m.coups);
  // les stats de chacun, en rejouant le match de son côté (balles sauvées, réflexes lus, points à 10 partout et plus)
  const cote = j => {
    const mm = nouveauMatch(m.format), st = nouvellesStats();
    let fins = 0;
    for (const c of m.coups) {
      if (mm.termine) break;
      const fin = len >= 7 && mm.points[0] >= len - 1 && mm.points[1] >= len - 1;
      const [a, b] = j === 0 ? [c.a, c.b] : [c.b, c.a];
      const evt = jouerCoup(mm, a, b);
      suivreCoup(st, mm, evt);
      if (fin && evt.gagnant === 0) fins++;
    }
    return { st, fins };
  };
  const [moi, adv] = [cote(0), cote(1)];
  const cands = [
    { v: [sd.smashs[0][0], sd.smashs[1][0]], legende: "smashs gagnants", min: 2 },
    { v: [moi.st.lecturesReussies, adv.st.lecturesReussies], legende: "réflexes adverses lus et punis", min: 3 },
    { v: [moi.st.ballesSauvees, adv.st.ballesSauvees], legende: "balles de set et de match sauvées", min: 2 },
    { v: [moi.fins, adv.fins], legende: `points gagnés à ${len - 1} partout et plus`, min: 2 },
    { v: sd.apresEgalite, legende: "points gagnés juste après une égalité", min: 3 },
    { v: sd.serie, legende: "points d'affilée au plus fort du match", min: 4, ecart: 3 },
  ];
  const g = m.vainqueur;
  let mieux = null;
  for (const c of cands) {
    const w = c.v[g], l = c.v[1 - g];
    if (w < c.min || w - l < (c.ecart || 2) || w < 2 * l) continue;
    const force = (w - l) / (w + l);
    if (!mieux || force > mieux.force) mieux = { ...c, force };
  }
  return mieux ? { valeurs: mieux.v, legende: mieux.legende } : null;
}

// Le titre d'un enjeu : PERDANT et GAGNANT (en majuscules) ; null si l'enjeu ne se laisse pas tourner en titre.
//   « Qui sort les poubelles ? »      → BENJA-MAIN SORT LES POUBELLES
//   « Le perdant paie le café »        → BENJA-MAIN PAIE LE CAFÉ (« la perdante », « celui qui perd »… aussi)
//   « Le gagnant choisit le film »     → LE CHIROMANCIEN CHOISIT LE FILM
//   « Sortir les poubelles »           → BENJA-MAIN DOIT SORTIR LES POUBELLES
//   autre chose (« Les poubelles »)    → BENJA-MAIN S'Y COLLE : « LES POUBELLES »
export function titreEnjeu(enjeu, PERDANT, GAGNANT) {
  const t = String(enjeu || "").replace(/\s+/g, " ").trim().replace(/[\s.!?…]+$/, "");
  if (!t) return null;
  const reste = (re) => { const x = t.match(re); return x ? x[1].trim() : null; };
  const suite = s => MAJ(s);
  let r;
  if ((r = reste(/^(?:qui|lequel|laquelle|lequel de nous)\s+(.+)$/i))) return `${PERDANT} ${suite(r)}`;
  if ((r = reste(/^(?:le|la)\s+(?:perdant|perdante|vaincu|vaincue|loser)\s+(.+)$/i)) || (r = reste(/^(?:celui|celle)\s+qui\s+perd\s+(.+)$/i))) return `${PERDANT} ${suite(r)}`;
  if ((r = reste(/^(?:le|la)\s+(?:gagnant|gagnante|vainqueur|vainqueure)\s+(.+)$/i)) || (r = reste(/^(?:celui|celle)\s+qui\s+gagne\s+(.+)$/i))) return `${GAGNANT} ${suite(r)}`;
  // un verbe à l'infinitif en tête (« sortir les poubelles », « se lever tôt », « faire la vaisselle »)
  if (/^(?:se\s+|s'|m'|me\s+)?[a-zàâçéèêëîïôûùüÿœ-]+(?:er|ir|re|oir)\b/i.test(t) && !/^(?:le|la|les|un|une|des|du|mon|ma|mes|ton|ta|tes|notre|votre)\b/i.test(t)) return `${PERDANT} DOIT ${suite(t)}`;
  return `${PERDANT} S'Y COLLE : « ${suite(t)} »`;
}

// Le chiffre à retenir : le plus remarquable du match.
export function chiffreDuMatch(m, stats) {
  const egalites = m.coups.filter(c => c.gagnant === null).length;
  if (stats.ballesDeMatchSauvees > 0) return { valeur: stats.ballesDeMatchSauvees, legende: stats.ballesDeMatchSauvees > 1 ? "balles de match sauvées" : "balle de match sauvée" };
  if (stats.meilleureSerie >= 5) return { valeur: stats.meilleureSerie, legende: "points d'affilée" };
  if (stats.ballesSauvees >= 2) return { valeur: stats.ballesSauvees, legende: "balles de set sauvées" };
  if (stats.lecturesReussies >= 3) return { valeur: stats.lecturesReussies, legende: "réflexes adverses lus et punis" };
  if (egalites >= 8) return { valeur: egalites, legende: "égalités : les esprits se sont croisés" };
  return { valeur: m.coups.length, legende: m.coups.length > 1 ? "coups joués" : "coup joué" };
}

// La phrase du match : celle de la commentatrice dite au moment le plus fort (poids : 4 une balle sauvée, 3 une balle jouée ou une
// fin de set, 2 une série, 1 le reste ; 5 décembre, demande du porteur du projet), la plus récente à égalité ; sinon le commentateur.
export function citationDuMatch(citations) {
  for (const role of ["commentatrice", "commentateur"]) {
    let r = null;
    for (const l of citations) if (l.role === role && l.texte.length <= 90 && (!r || (l.poids || 1) >= (r.poids || 1))) r = l;
    if (r) return { texte: r.texte, auteur: MARQUE[role], ...(r.id ? { id: r.id } : {}) };   // (id : pour la Une publiée dans le fil du cercle)
  }
  return null;
}

// Sous le score (5 décembre, demande du porteur du projet) : « (38 points · 7 min 12) » ; duree en millisecondes, ou null.
export function texteDureeUne(m, duree) {
  const points = (m.scoresSets || []).reduce((t, [a, b]) => t + a + b, 0);
  const s = Math.round((duree || 0) / 1000);
  if (enAnglais) {
    const tEn = !duree || s < 1 ? null : s < 60 ? `${s}s` : s < 3600 ? `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, "0")}s` : `${Math.floor(s / 3600)}h ${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}m`;
    return `(${points} point${points > 1 ? "s" : ""}${tEn ? ` · ${tEn}` : ""})`;
  }
  const temps = !duree || s < 1 ? null : s < 60 ? `${s} s` : s < 3600 ? `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, "0")}`
    : `${Math.floor(s / 3600)} h ${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}`;
  return `(${points} point${points > 1 ? "s" : ""}${temps ? ` · ${temps}` : ""})`;
}
