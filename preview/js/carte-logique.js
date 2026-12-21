// La carte de joueur : les notes sur 99 et la rareté, calculées d'après la fiche.
// Ici, seulement les calculs (testés automatiquement). Le dessin est dans carte.js.
import { titresObtenus, signeFavori, jeuVide } from "./profil.js";
import { jeuMoins } from "./stats-passees.js";
import { POIDS_DECISIF } from "./stats-match.js";
import { t as tr } from "./langue.js";

// (20 novembre, choix du porteur du projet) Six stats en vrais pourcentages, seulement contre de vrais joueurs (« Mon jeu » contre
// les joueurs, P.parAdv.humains) : avant, six notes sur 99 (victoires, finition, mental, sets décisifs, imprévisibilité, expérience).
// Tant qu'un joueur n'a aucun match en ligne, « – ».
// (20 novembre, deuxième version, choix du porteur du projet : toutes les stats sans décimale ni signe « % » ;
// le sang-froid s'écrit SGF ; le flair devient le pourcentage de lectures réussies.)
const pc = (a, b) => (b ? `${Math.round((100 * a) / b)}` : "–");
// (20 novembre, barème validé par le porteur du projet) Les notes de 1 à 99, en trois paliers : 70 = la moyenne (le hasard), 90 = excellent,
// 99 = hors norme (très difficile à atteindre). Entre deux repères, une règle de trois ; en dessous du hasard, jusqu'à 50
// (24 novembre, choix du porteur du projet : le plus bas à 50 et non plus à 1 ; les valeurs sous 70 resserrées en proportion).
// Chaque barème : [[pourcentage, note], …], dans l'ordre. Les repères se changent ici (à caler sur les vrais chiffres des joueurs).
export const BAREMES = {
  // (20 novembre au soir, choix du porteur du projet : 70 = la moyenne, le niveau du hasard ; 90 = excellent ; 99 = hors norme)
  // le Punch : la part de TOUS les coups (égalités comprises) qui marquent le point ; au hasard, 1 sur 3
  // (3 décembre, demande du porteur du projet : entre vrais joueurs, les écarts au hasard sont de 1 à 3 points ; le barème est
  // resserré autour de 70, dans les deux sens, et il faut deux fois plus de preuves, voir PREUVES ; Punch, Mental, Sang-froid,
  // Flair et Résistance)
  // (3 décembre au soir, choix du porteur du projet : encore resserré pour le Punch et le Flair, 36 % = 90, 38,5 % = 99)
  PUN: [[30.67, 50], [100 / 3, 70], [36, 90], [38.5, 99]],
  // le Mental (ex-Sang-froid jusqu'au 26 novembre) : les moments décisifs remportés ; la moitié = 70
  MEN: [[44, 50], [50, 70], [56, 90], [62, 99]],
  // (26 novembre) le Sang-froid : après deux points perdus d'affilée, le point suivant gagné (les égalités ignorées) ; au hasard, la moitié
  SGF: [[44, 50], [50, 70], [56, 90], [62, 99]],
  // (26 novembre) le Flair : les points marqués quand l'adversaire a une habitude installée ; au hasard, 1 sur 3 (meilleurs bots : 45 %)
  FLA: [[30.67, 50], [100 / 3, 70], [36, 90], [38.5, 99]],
  // la Résistance : quand on ne marque pas, la part d'égalités (plutôt que de points perdus) ; au hasard, la moitié
  RES: [[45, 50], [50, 70], [55, 90], [60, 99]],
  // l'imprévisibilité : la part de tes coups que l'analyse devine (moins, c'est mieux) ; 1 sur 3 (le hasard) = 90, choix du porteur du projet
  IMP: [[20, 99], [100 / 3, 90], [45, 70], [50, 67], [60, 60], [70, 50]],
  // la diversification (son score de 0 à 100, voir diversification) : 40 / 30 / 30 = 70 ; 35 / 33 / 32 = 90 ; un tiers chacun = 99
  DIV: [[0, 50], [75, 70], [93.75, 90], [99, 98], [100, 99]],
  // (26 novembre, demande du porteur du projet : 0 % = 50, la moyenne = 70, excellent = 90, au-delà = exceptionnel)
  // l'Entame : les ouvertures (le 1er coup de chaque set) gagnées ; au hasard, 1 sur 3, comme le Punch
  ENT: [[0, 50], [100 / 3, 70], [40, 90], [45, 99]],
  // les Victoires : les matchs gagnés ; la moyenne, la moitié
  VIC: [[0, 50], [50, 70], [60, 90], [70, 99]],
};
// Assez de preuves pour une note (sinon « – ») : 30 lectures tentées pour le Flair, 50 coups non gagnés pour la Résistance.
export const MINIMUM = { FLA: 50, RES: 50, SGF: 30 };   // (26 novembre : 50 occasions pour le Flair, au lieu de 30 lectures)
export const NOTE_MIN = 50;   // (24 novembre) la note la plus basse
export function noteBareme(p, bareme) {
  if (p === null || p === undefined || Number.isNaN(p)) return null;
  const b = bareme;
  let n;
  if (p <= b[0][0]) n = b[0][1];
  else if (p >= b.at(-1)[0]) n = b.at(-1)[1];
  else for (let k = 1; k < b.length; k++) if (p <= b[k][0]) { const [x0, y0] = b[k - 1], [x1, y1] = b[k]; n = y0 + ((p - x0) * (y1 - y0)) / (x1 - x0); break; }
  return Math.max(NOTE_MIN, Math.min(99, Math.round(n)));
}
// Le poids des preuves (20 novembre, validé par le porteur du projet) : la note part de 70 et ne rejoint sa vraie valeur qu'avec
// assez de situations (sinon, un joueur chanceux sur peu de matchs aurait 90) : on garde n ÷ PREUVES de l'écart à 70.
// (3 décembre, avec le barème resserré : deux fois plus de preuves pour le Punch, le Mental, le Sang-froid, le Flair et la Résistance)
export const PREUVES = { IMP: 300, PUN: 1000, POL: 300, MEN: 200, SGF: 400, FLA: 400, RES: 600, ENT: 100, VIC: 50 };
// (3 décembre, idée du porteur du projet) Le bonus de smash du Flair : on smashe quand on croit avoir lu l'adversaire ; au hasard,
// un smash gagne 1 fois sur 3. 1 point de Flair tous les 2 points de réussite au-dessus (ou en dessous) d'un tiers, au plus ±5,
// et seulement en proportion des smashs joués (pleinement à partir de SMASHS_FLAIR : sur peu de smashs, c'est surtout de la chance).
export const SMASHS_FLAIR = 150;
export function bonusSmash(reussis, tentes) {
  if (!tentes) return 0;
  const brut = Math.max(-5, Math.min(5, ((100 * reussis) / tentes - 100 / 3) / 2));
  return Math.round(brut * Math.min(1, tentes / SMASHS_FLAIR));
}
// (3 décembre, choix du porteur du projet) L'Imprévisibilité : un petit bonus (ou malus) selon les smashs adverses repoussés en
// duel (égalité ou point pour soi ; au hasard : 2 sur 3), au plus ±3, pleinement à partir de SMASHS_IMP smashs encaissés.
export const SMASHS_IMP = 100;
export function bonusRepousses(repousses, subis) {
  if (!subis) return 0;
  const brut = Math.max(-3, Math.min(3, ((100 * repousses) / subis - 200 / 3) / 2));
  return Math.round(brut * Math.min(1, subis / SMASHS_IMP));
}
// (3 décembre, choix du porteur du projet) Le Flair : un petit bonus (ou malus) selon les ouvertures de set gagnées contre un joueur
// déjà affronté au moins 3 fois (ouvertures.js ; au hasard : 1 sur 3), au plus ±3, pleinement à partir de OUVERTURES_FLAIR ouvertures.
export const OUVERTURES_FLAIR = 150;
export function bonusOuvertures(o) {
  const n = (o?.[0] || 0) + (o?.[1] || 0) + (o?.[2] || 0);
  if (!n) return 0;
  const brut = Math.max(-3, Math.min(3, ((100 * o[0]) / n - 100 / 3) / 2));
  return Math.round(brut * Math.min(1, n / OUVERTURES_FLAIR));
}
// (4 décembre, choix du porteur du projet) Le Sang-froid : un petit bonus (ou malus) selon le point qui suit un smash gagnant de
// l'adversaire (gagné ? les égalités ne comptent pas ; au hasard : 1 sur 2), au plus ±3, pleinement à partir de APRES_SMASH_SGF points.
export const APRES_SMASH_SGF = 100;
export function bonusApresSmash(gagnes, joues) {
  if (!joues) return 0;
  const brut = Math.max(-3, Math.min(3, ((100 * gagnes) / joues - 50) / 2));
  return Math.round(brut * Math.min(1, joues / APRES_SMASH_SGF));
}
export const avecPreuves = (note, n, besoin) => (note === null ? null : Math.round(70 + (note - 70) * Math.min(1, n / besoin)));
const notePc = (a, b, bareme, besoin) => (b ? `${avecPreuves(noteBareme((100 * a) / b, bareme), b, besoin)}` : "–");
// (3 décembre, demande du porteur du projet) La table des notes, comme une table hongroise : pour chaque note de 50 à 99, le % qu'il
// faut (l'inverse du barème ; entre deux repères, au prorata). → [{ note, pc: { code: % ou null } }]. L'Imprévisibilité : moins, c'est mieux.
export const COLONNES_TABLE = [["IMP", "Imprévi\u00ADsibilité"], ["PUN", "Punch"], ["FLA", "Flair"], ["MEN", "Mental"], ["SGF", "Sang-froid"], ["RES", "Résistance"], ["VIC", "Victoires"]];   // (le trait d'union discret : Imprévi-sibilité passe à la ligne)
export function pourcentagePour(bareme, note) {
  for (let k = 1; k < bareme.length; k++) {
    const [x0, y0] = bareme[k - 1], [x1, y1] = bareme[k];
    if (y0 !== y1 && (note - y0) * (note - y1) <= 0) return x0 + ((note - y0) * (x1 - x0)) / (y1 - y0);
  }
  return null;
}
// (3 décembre, demande du porteur du projet) La table des bonus : pour chaque nombre de points (de +5 à −5), la fourchette de %
// qui le donne (bonus complet ; le bonus est arrondi, d'où les fourchettes de 2 %). → [{ points, pc: { cle: [de, à] ou null } }],
// de : null = « moins de », à : null = « et plus ».
export const BONUS_TABLE = [["smash", "Smashs gagnants (Flair)", 100 / 3, 5, SMASHS_FLAIR, "smashs"], ["ouv", "Ouvertures contre les habitués (Flair)", 100 / 3, 3, OUVERTURES_FLAIR, "ouvertures"],
  ["rep", "Smashs repoussés (Imprévisibilité)", 200 / 3, 3, SMASHS_IMP, "smashs encaissés"], ["sgf", "Le point après un smash subi (Sang-froid)", 50, 3, APRES_SMASH_SGF, "points après un smash"]];
export const tableDesBonus = () => [5, 4, 3, 2, 1, 0, -1, -2, -3, -4, -5].map(points => ({ points, pc: Object.fromEntries(BONUS_TABLE.map(([cle, , centre, max]) =>
  [cle, Math.abs(points) > max ? null : [points === -max ? null : centre + 2 * points - 1, points === max ? null : centre + 2 * points + 1]])) }));
// (4 décembre, demande du porteur du projet) Où je me situe dans la table des bonus : pour chaque colonne, la ligne de mon pourcentage
// (le bonus complet ; null si rien de joué). → { cle: points }.
export function mesBonus(P) {
  if (!P?.parAdv) return {};
  const h = jeuPourCarte(P);
  if (!h?.matchs) return {};
  const o = h.ouverturesConnues || [], nOuv = (o[0] || 0) + (o[1] || 0) + (o[2] || 0);
  const pc = { smash: [h.smashsReussis, h.smashsTentes], ouv: [o[0] || 0, nOuv], rep: [h.smashsRepousses, h.smashsSubis], sgf: [h.apresSmashPoints, h.apresSmashOcc] };
  return Object.fromEntries(BONUS_TABLE.map(([cle, , centre, max]) => {
    const [a, n] = pc[cle] || [0, 0];
    return [cle, n ? Math.round(Math.max(-max, Math.min(max, ((100 * (a || 0)) / n - centre) / 2))) : null];
  }));
}
export const tableDesNotes = () => Array.from({ length: 50 }, (_, i) => 99 - i).map(note => ({ note, pc: Object.fromEntries(COLONNES_TABLE.map(([c]) => [c, pourcentagePour(BAREMES[c], note)])) }));
// Les repères, en clair (« Le détail du calcul », sous la carte).
const reperes = (b, unite = " %") => b.filter(([, n]) => [50, 90, 99].includes(n)).map(([x, n]) => `${Math.round(x)}${unite} = ${n}`).join(" · ");

// La diversification : l'équilibre entre les trois signes, sur un barème serré. 100 seulement quand les trois signes sont à 33,3 %
// chacun (au dixième près) ; sinon, au plus 99 (40 / 30 / 30 : 75 ; 50 / 25 / 25 : 37 ; 60 / 20 / 20 ou pire : 0).
export function diversification(signes) {
  const t = (signes || []).reduce((a, b) => a + b, 0);
  if (!t) return null;
  const parts = signes.map(s => Math.round((1000 * s) / t) / 10);
  if (parts.every(p => p >= 33.3 && p <= 33.4)) return 100;
  const ecart = signes.reduce((e, s) => e + Math.abs(s / t - 1 / 3), 0);
  return Math.min(99, Math.max(0, Math.floor(100 - 187.5 * ecart)));
}
// (21 novembre, demande du porteur du projet) Sans match contre de vrais joueurs, la carte prend les matchs contre les bots ; leur
// poids baisse à chaque match contre un joueur, et disparaît après HUMAINS_POUR_CARTE matchs contre des joueurs.
export const HUMAINS_POUR_CARTE = 20;
// La part des matchs contre les bots dans la carte (de 1 à 0).
export const partBots = P => Math.max(0, 1 - (P.parAdv?.humains?.matchs || 0) / HUMAINS_POUR_CARTE);
// Les compteurs de la carte : ceux contre les joueurs, plus ceux contre les bots, pondérés par partBots.
export function jeuPourCarte(P) {
  const h = P.parAdv?.humains || null, k = partBots(P);
  if (k <= 0) return h;
  const b = P.parAdv?.bots || jeuMoins(P, h || jeuVide());
  if (!h?.matchs) return b;
  const r = {};
  for (const c of new Set([...Object.keys(h), ...Object.keys(b)])) {
    const x = h[c], y = b[c];
    r[c] = Array.isArray(x) || Array.isArray(y) ? (x || [0, 0, 0]).map((v, i) => v + k * ((y || [])[i] || 0))
      : typeof x === "number" || typeof y === "number" ? (x || 0) + k * (y || 0) : x ?? y;
  }
  // (les égalités : comptées seulement si elles le sont des deux côtés, sinon le Punch et la Résistance seraient faussés)
  if (h.egalites === undefined || (b.matchs && b.egalites === undefined)) delete r.egalites;
  return r;
}
export function notesDe(P) {
  const h = jeuPourCarte(P);
  const ok = !!h?.matchs, rien = "–";
  const div = ok ? diversification(h.signes) : null;
  const imp = ok && h.lisibles >= 30 ? (100 * h.devines) / h.lisibles : null;   // (la part de coups devinés, en %)
  // (le Punch : les coups qui marquent le point ÷ tous les coups, égalités comprises ; il faut les égalités comptées)
  const gagnes = ok ? (h.apresVictoire || 0) + (h.victoires || 0) : 0, perdusTous = ok ? (h.apresDefaite || 0) + h.matchs - (h.victoires || 0) : 0;
  const points = ok && h.egalites !== undefined ? [gagnes, gagnes + perdusTous + h.egalites] : [0, 0];
  // (1er décembre, choix du porteur du projet) le Mental compte aussi l'issue : les sets et matchs arrachés (bonus, une réussite
  // de poids 3 à 7) et envolés (malus, un échec de même poids) ; stats-match.js, POIDS
  const bonus = ok ? h.mentalBonus || 0 : 0, malus = ok ? h.mentalMalus || 0 : 0;
  const sgf = ok ? [(h.ballesConverties || 0) + (h.ballesSauvees || 0) + (h.decisifsGagnes || 0) + bonus, (h.ballesObtenues || 0) + (h.ballesSubies || 0) + (h.decisifsJoues || 0) + bonus + malus] : [0, 0];
  const lectures = ok && (h.flairOccasions || 0) >= MINIMUM.FLA ? [h.flairPoints || 0, h.flairOccasions] : [0, 0];   // (26 novembre)
  // (la Résistance, ex-Endurance : ne pas perdre le point quand on ne le gagne pas, égalités ÷ (égalités + points perdus))
  const perdus = ok ? (h.apresDefaite || 0) + h.matchs - (h.victoires || 0) : 0, nonGagnes = (h?.egalites || 0) + perdus;
  const resistance = ok && h.egalites !== undefined && nonGagnes >= MINIMUM.RES ? [h.egalites, nonGagnes] : [0, 0];
  // (26 novembre) les Victoires (matchs gagnés ÷ matchs)
  const vic = ok ? [h.victoires || 0, h.matchs] : [0, 0];
  // (26 novembre) le Sang-froid : après deux points perdus d'affilée
  // (4 décembre) plus les points décisifs, de poids 2 (set) ou 4 (match) ; stats-match.js, POIDS_DECISIF
  const occCalme = ok ? (h.calmeOccasions || 0) + (h.pointsDecisifsPoids || 0) : 0;
  const calme = ok && occCalme >= MINIMUM.SGF ? [(h.calmePoints || 0) + (h.pointsDecisifsPoidsGagnes || 0), occCalme] : [0, 0];
  const bSgf = ok ? bonusApresSmash(h.apresSmashPoints || 0, h.apresSmashOcc || 0) : 0, sgfBase = notePc(...calme, BAREMES.SGF, PREUVES.SGF);
  // (3 décembre) le Flair, avec le bonus de smash (seulement quand le Flair a sa note)
  const flairBase = notePc(...lectures, BAREMES.FLA, PREUVES.FLA);
  const flair = flairBase === rien ? rien : `${Math.max(NOTE_MIN, Math.min(99, Number(flairBase) + bonusSmash(h.smashsReussis || 0, h.smashsTentes || 0) + bonusOuvertures(h.ouverturesConnues)))}`;
  // (3 décembre, demande du porteur du projet) le détail de ma note : le %, la note du barème, l'effet des preuves, les bonus
  const fmt = x => (Math.round(x * 10) / 10).toLocaleString("fr-FR");
  const detail = (pc, n, bareme, besoin, bonus = [], unite = " %") => {
    if (pc === null || pc === undefined || !n) return null;
    const base = noteBareme(pc, bareme), prouvee = avecPreuves(base, n, besoin), plus = bonus.filter(([, b]) => b);
    // (21 décembre : chaque morceau passe par le dictionnaire anglais)
    let t = unite === " %" ? tr("{x} % → {y} au barème", { x: fmt(pc), y: base }) : tr("{x} sur 100 (l'équilibre de tes signes) → {y} au barème", { x: fmt(pc), y: base });
    if (prouvee !== base) t += " " + tr("· ramenée à {z} faute de preuves ({d} sur les {e} qu'il faut)", { z: prouvee, d: Math.round(n).toLocaleString("fr-FR"), e: besoin.toLocaleString("fr-FR") });
    if (plus.length) t += plus.map(([nom, b]) => ` · ${tr(nom)} ${b > 0 ? "+" : "−"}${Math.abs(b)}`).join("") + ` = ${Math.max(NOTE_MIN, Math.min(99, prouvee + plus.reduce((s, [, b]) => s + b, 0)))}`;
    return t;
  };
  const dPc = ([a, b], bareme, besoin, bonus) => (b ? detail((100 * a) / b, b, bareme, besoin, bonus) : null);
  const bonusFlair = ok ? [["smashs", bonusSmash(h.smashsReussis || 0, h.smashsTentes || 0)], ["ouvertures", bonusOuvertures(h.ouverturesConnues)]] : [];
  // (20 novembre : une phrase courte par note ; le calcul, à déplier à part ; textes validés par le porteur du projet)
  // (4 décembre, demande du porteur du projet) le calcul en lignes : l'explication, puis un repère par ligne, puis les bonus
  return [
    { detail: imp === null ? null : detail(imp, h.lisibles, BAREMES.IMP, PREUVES.IMP, [["smashs repoussés", bonusRepousses(h.smashsRepousses || 0, h.smashsSubis || 0)]]), code: "IMP", nom: "Imprévisibilité", valeur: imp === null ? rien : `${Math.max(NOTE_MIN, Math.min(99, avecPreuves(noteBareme(imp, BAREMES.IMP), h.lisibles, PREUVES.IMP) + bonusRepousses(h.smashsRepousses || 0, h.smashsSubis || 0)))}`, aide: "ton jeu est-il difficile à deviner ?",
      calcul: ["l'appli essaie de deviner ton prochain coup à partir de tes habitudes. Moins elle y arrive, mieux c'est.", "Deviné 7 coups sur 10 ou plus : 50", "1 sur 2 : 67", "Un peu moins d'1 sur 2 : 70", "1 sur 3 (comme le hasard) : 90", "1 sur 5 : 99", "Plus un petit bonus (jusqu'à +3) si tu repousses les smashs des joueurs plus souvent que le hasard (2 sur 3), ou un malus (jusqu'à −3) sinon, complet à partir de 100 smashs encaissés."] },
    { detail: dPc(points, BAREMES.PUN, PREUVES.PUN), code: "PUN", nom: "Punch", valeur: notePc(...points, BAREMES.PUN, PREUVES.PUN), aide: "combien de tes coups marquent le point",
      calcul: ["sur tous tes coups, égalités comprises, combien marquent le point.", "31 sur 100 ou moins : 50", "1 sur 3 (le hasard) : 70", "36 sur 100 : 90", "38,5 sur 100 : 99", "La note ne s'éloigne de 70 qu'avec beaucoup de coups joués."] },
    { detail: div === null ? null : detail(div, h.signes.reduce((x, y) => x + y, 0), BAREMES.DIV, PREUVES.POL, [], " sur 100 (l'équilibre de tes signes)"), code: "POL", nom: "Polyvalence", valeur: div === null ? rien : `${avecPreuves(noteBareme(div, BAREMES.DIV), h.signes.reduce((x, y) => x + y, 0), PREUVES.POL)}`, aide: "l'équilibre entre tes trois signes",
      calcul: ["tes trois signes sont-ils joués autant les uns que les autres ?", "Un signe joué 60 % du temps ou plus : 50", "40 % / 30 % / 30 % : 70", "35 / 33 / 32 : 90", "Exactement un tiers chacun : 99"] },
    { detail: dPc(sgf, BAREMES.MEN, PREUVES.MEN), code: "MEN", nom: "Mental", valeur: notePc(...sgf, BAREMES.MEN, PREUVES.MEN), aide: "les moments décisifs que tu remportes",
      calcul: ["dans les moments décisifs (tes balles de set et de match, celles de ton adversaire, les sets décisifs), combien tu en remportes. Un set arraché (gagné après une balle de set contre toi) compte comme 3 à 5 réussites, selon le nombre de balles sauvées, un match arraché comme 5 à 7 ; un set ou un match envolé (perdu après une balle de set ou de match pour toi), comme autant d'échecs.", "44 sur 100 ou moins : 50", "La moitié : 70", "56 sur 100 : 90", "62 sur 100 : 99"] },
    { detail: dPc(lectures, BAREMES.FLA, PREUVES.FLA, bonusFlair), code: "FLA", nom: "Flair", valeur: flair, aide: "les points que tu marques quand ton adversaire a une habitude",
      calcul: ["quand ton adversaire a une habitude bien installée dans le match (par exemple, il rejoue le signe qui vient de gagner), combien de ces coups-là te donnent le point.", "31 sur 100 ou moins : 50", "1 sur 3 (le hasard) : 70", "36 sur 100 : 90", "38,5 sur 100 : 99", `À partir de ${MINIMUM.FLA} occasions.`, `Bonus des smashs (on smashe quand on croit avoir lu l'adversaire) : 1 point de plus tous les 2 % de smashs gagnants au-dessus d'un tiers (1 point de moins en dessous), au plus ±5, pleinement à partir de ${SMASHS_FLAIR} smashs.`, `Bonus des ouvertures (le 1er coup de chaque set, contre un joueur déjà affronté au moins 3 fois : tu connais ses habitudes) : 1 point de plus tous les 2 % d'ouvertures gagnées au-dessus d'un tiers (1 point de moins en dessous), au plus ±3, pleinement à partir de ${OUVERTURES_FLAIR} ouvertures.`] },
    { detail: dPc(resistance, BAREMES.RES, PREUVES.RES), code: "RÉS", nom: "Résistance", valeur: notePc(...resistance, BAREMES.RES, PREUVES.RES), aide: "éviter de perdre le point quand tu ne le marques pas",
      calcul: ["quand tu ne marques pas le point, combien de fois tu évites de le perdre (une égalité plutôt qu'un point perdu).", "45 sur 100 ou moins : 50", "La moitié (le hasard) : 70", "55 sur 100 : 90", "6 sur 10 : 99", `À partir de ${MINIMUM.RES} coups.`] },
    { detail: dPc(calme, BAREMES.SGF, PREUVES.SGF, [["après un smash", bSgf]]), code: "SGF", nom: "Sang-froid", valeur: sgfBase === rien ? rien : `${Math.max(NOTE_MIN, Math.min(99, Number(sgfBase) + bSgf))}`, aide: "garder ton calme dans les moments durs",
      calcul: ["après deux points perdus d'affilée (les égalités ne comptent pas), combien de fois tu gagnes le point suivant (beaucoup paniquent et deviennent prévisibles).", `Les points décisifs comptent aussi (à 14 partout en sets de 11, à 9 partout en sets de 7 : le point qui donne le set) : chacun pour ${POIDS_DECISIF.set}, pour ${POIDS_DECISIF.match} s'il donne le match ; à 9 partout, moitié moins.`, "44 sur 100 ou moins : 50", "La moitié (le hasard) : 70", "56 sur 100 : 90", "62 sur 100 : 99", `À partir de ${MINIMUM.SGF} occasions.`, `Plus un petit bonus (jusqu'à +3) si tu gagnes le point qui suit un smash gagnant de ton adversaire plus souvent que le hasard (1 sur 2), ou un malus (jusqu'à −3) sinon, complet à partir de ${APRES_SMASH_SGF} points après un smash.`] },
    { detail: dPc(vic, BAREMES.VIC, PREUVES.VIC), code: "VIC", nom: "Victoires", valeur: notePc(...vic, BAREMES.VIC, PREUVES.VIC), aide: "les matchs que tu gagnes",
      calcul: ["sur tous tes matchs, combien tu en gagnes.", "Aucun : 50", "La moitié : 70", "6 sur 10 : 90", "7 sur 10 : 99"] },
  ];
}

// La note générale (21 novembre, choix du porteur du projet) : la moyenne des six notes, avec des coefficients (total 9) ;
// une note pas encore calculée (« – ») compte 70, le hasard. Aucune note du tout (pas de match contre un joueur) : null.
// (26 novembre, d'après la simulation entre bots, validé par le porteur du projet) Punch ×3 ; Flair, Victoires, Imprévisibilité ×2.
// (26 novembre au soir) l'Entame quitte la carte (elle reste dans Mon jeu et le dossier) ; le Mental et le nouveau Sang-froid ×1.
export const COEFS = { IMP: 2, PUN: 3, POL: 1, MEN: 1, FLA: 2, "RÉS": 1, SGF: 1, VIC: 2 };
export function generale(notes) {
  const nb = n => (Number.isFinite(Number(n.valeur)) && n.valeur !== "" ? Number(n.valeur) : null);
  if (!notes.some(n => nb(n) !== null)) return null;
  let s = 0, t = 0;
  for (const n of notes) { const k = COEFS[n.code] ?? 1; s += k * (nb(n) ?? 70); t += k; }
  return Math.round(s / t);
}
export const texteCoefs = () => "Punch ×3 · Imprévisibilité, Flair et Victoires ×2 · Polyvalence, Mental, Résistance et Sang-froid ×1";

// Comparer deux cartes (21 novembre, demande du porteur du projet) : notes de A et de B (notesDe). → { lignes : [{ code, nom, a, b,
// mieux : 0 (A), 1 (B) ou null }], generales : [a, b], gagnees, perdues, egalites } (vu de A ; une note « – » ne compte pour personne).
export function comparer(notesA, notesB) {
  const nb = v => (Number.isFinite(Number(v)) && v !== "" ? Number(v) : null);
  const r = { lignes: [], generales: [generale(notesA), generale(notesB)], gagnees: 0, perdues: 0, egalites: 0 };
  notesA.forEach((n, i) => {
    const m = notesB.find(x => x.code === n.code) || notesB[i], a = nb(n.valeur), b = nb(m?.valeur);
    let mieux = null;
    if (a !== null && b !== null) { if (a > b) { mieux = 0; r.gagnees++; } else if (b > a) { mieux = 1; r.perdues++; } else r.egalites++; }
    r.lignes.push({ code: n.code, nom: n.nom, a: n.valeur, b: m?.valeur ?? "–", mieux });
  });
  return r;
}

// Les 10 rangs de la carte, du plus courant au plus rare. On monte les premiers en jouant,
// les suivants demandent du niveau officiel (les tournois gagnés contre les bots ne mènent pas plus haut que Platine).
export const RANGS = [
  { id: "bois", nom: "Bois", condition: "nouveau joueur", ok: () => true },
  { id: "bronze", nom: "Bronze", condition: "5 matchs", ok: P => P.matchs >= 5 },
  { id: "argent", nom: "Argent", condition: "15 matchs", ok: P => P.matchs >= 15 },
  { id: "or", nom: "Or", condition: "30 matchs et 3 titres", ok: (P, n, t) => P.matchs >= 30 && t >= 3 },
  { id: "platine", nom: "Platine", condition: "niveau officiel 1300, ou un tournoi gagné et 30 matchs", ok: (P, n) => n >= 1300 || (P.tournoisGagnes >= 1 && P.matchs >= 30) },
  { id: "diamant", nom: "Diamant", condition: "niveau officiel 1400", ok: (P, n) => n >= 1400 },
  { id: "rubis", nom: "Rubis", condition: "niveau officiel 1500", ok: (P, n) => n >= 1500 },
  { id: "maitre", nom: "Maître", condition: "niveau officiel 1600", ok: (P, n) => n >= 1600 },
  { id: "grand_maitre", nom: "Grand Maître", condition: "niveau officiel 1750", ok: (P, n) => n >= 1750 },
  { id: "legende", nom: "Légende", condition: "niveau officiel 1900", ok: (P, n) => n >= 1900 },
];

// Le rang de la carte (le plus haut atteint) et le suivant.
// niveauOfficiel : le niveau des duels entre humains (null si inconnu).
export function rangDe(P, niveauOfficiel = null) {
  const n = niveauOfficiel ?? 0, t = titresObtenus(P).length;
  let i = 0;
  RANGS.forEach((r, k) => { if (r.ok(P, n, t)) i = k; });
  return { rang: RANGS[i], numero: i + 1, suivant: RANGS[i + 1] || null };
}
// (4 décembre, demande du porteur du projet) en deux lignes (#carteRarete : white-space: pre-line), « officiel » en moins.
export function texteRang({ rang, numero, suivant }) {
  return tr("Carte {rang} · rang {n} sur {m}", { rang: rang.nom, n: numero, m: RANGS.length }) + "\n"
    + (suivant ? tr("Prochain : {rang}, {condition}", { rang: suivant.nom, condition: suivant.condition.replace("niveau officiel", "niveau").replace(", ou un tournoi gagné et 30 matchs", " ou 1 tournoi + 30 matchs") }) : tr("Tu es au sommet. Reste-y."));
}

// Tout ce que la carte affiche. niveauOfficiel : le niveau des duels entre humains, s'il est connu.
export function carteDe(P, { niveauOfficiel = null, provisoire = false, surnom = "", titre = "" } = {}) {
  const fav = P.matchs ? signeFavori(P.signes) : null, notes = notesDe(P);
  return {
    rarete: rangDe(P, niveauOfficiel).rang.id, rang: rangDe(P, niveauOfficiel),
    niveau: niveauOfficiel ?? P.elo,
    typeNiveau: niveauOfficiel === null || niveauOfficiel === undefined ? "NIVEAU" : provisoire ? "NIVEAU PROVISOIRE" : "NIVEAU OFFICIEL",
    signe: fav,                        // 0 Pierre, 1 Ciseaux, 2 Feuille, ou null
    notes, generale: generale(notes),
    surnom, titre,
    titres: titresObtenus(P).length, matchs: P.matchs,
  };
}
