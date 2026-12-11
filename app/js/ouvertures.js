// Les ouvertures (25 novembre, exception validée par le porteur du projet) : le premier coup de chaque set, gagné, à égalité ou
// perdu. Dans « Mon jeu » (et « Son jeu » sur la fiche d'un joueur) et dans le face-à-face entre deux joueurs.
// Les compteurs : [gagnées, égalités, perdues]. Aucune connexion réseau ici : ces fonctions sont testées automatiquement.
import { nouveauMatch, jouerCoup, penaliser } from "./regles.js";

export const ouverturesVides = () => [0, 0, 0];
// (3 décembre, choix du porteur du projet) Les ouvertures contre un joueur déjà affronté au moins 3 fois avant ce match : les
// gagner, c'est lire ses habitudes d'un match à l'autre (le Flair de la carte, carte-logique.js). Contre un nouveau : du hasard.
export const RENCONTRES_OUVERTURES = 3;

// coups : [{ gagnant: 0 (moi), 1 (l'autre) ou null }] ; debutsSet : l'index du premier coup de chaque set (regles.js).
// Un set commencé par une pénalité a pour ouverture son premier coup joué.
export function compterOuvertures(coups, debutsSet = [0]) {
  const o = ouverturesVides();
  for (const i of new Set(debutsSet)) {
    const c = coups?.[i];
    if (!c) continue;
    o[c.gagnant === 0 ? 0 : c.gagnant === 1 ? 2 : 1]++;
  }
  return o;
}

export const ajouterOuvertures = (a, b) => [0, 1, 2].map(k => (a?.[k] || 0) + (b?.[k] || 0));

// Un duel du serveur (coups { a, b, g } vus du joueur 0, penalites, points_par_set, sets_gagnants) : on rejoue le score pour
// savoir où commence chaque set. → l'index du premier coup de chaque set.
export function debutsSetDuel(d) {
  return rejouerDuel(d)?.debutsSet || [0];
}
// (11 décembre) Le score du duel rejoué (vu du joueur 0) : le début et le score de chaque set ; null sans format.
function rejouerDuel(d) {
  const coups = d?.coups || [];
  if (!d?.points_par_set) return null;
  const m = nouveauMatch({ pointsParSet: d.points_par_set, setsGagnants: d.sets_gagnants || 2 });
  const pens = Array.isArray(d.penalites) ? d.penalites : [];
  let k = 0;
  try {
    for (let i = 0; i <= coups.length && !m.termine; i++) {
      while (k < pens.length && (pens[k].apres ?? 0) <= i && !m.termine) penaliser(m, pens[k++].fautif);
      if (i === coups.length || m.termine) break;
      const c = coups[i], g = c.g === 0 || c.g === 1 ? c.g : null;
      // (un signe manquant : on garde seulement qui a gagné le point)
      const [a, b] = c.a !== null && c.a !== undefined && c.b !== null && c.b !== undefined ? [c.a, c.b] : g === 0 ? [0, 1] : g === 1 ? [1, 0] : [0, 0];
      jouerCoup(m, a, b);
    }
  } catch { /* un duel qu'on ne sait pas rejouer : les débuts trouvés jusque-là */ }
  return m;
}

// Les ouvertures d'un duel, vues du joueur moi (0 ou 1).
export function ouverturesDuel(d, moi) {
  const coups = (d?.coups || []).map(c => ({ gagnant: c.g === 0 || c.g === 1 ? (c.g === moi ? 0 : 1) : null }));
  return compterOuvertures(coups, debutsSetDuel(d));
}

// (11 décembre, demande du porteur du projet) Les sets gagnés après une ouverture gagnée : [sets gagnés, sets terminés dont j'ai
// gagné le 1er coup]. Gagner l'ouverture, c'est déjà un point d'avance : au hasard, environ 60 % (61 % en sets de 7, 59 % en 11).
// scoresSets : le score de chaque set terminé, vu de moi. Un set fini sans coup joué (des pénalités) n'a pas d'ouverture.
export function setsApresOuverture(coups, debutsSet = [0], scoresSets = []) {
  const r = [0, 0];
  (debutsSet || []).forEach((i, k) => {
    const s = scoresSets?.[k];
    if (!s || debutsSet[k + 1] === i || coups?.[i]?.gagnant !== 0) return;
    r[1]++; if (s[0] > s[1]) r[0]++;
  });
  return r;
}
export const ajouterPaires = (a, b) => [0, 1].map(k => (a?.[k] || 0) + (b?.[k] || 0));

// Les mêmes, pour un duel du serveur, vus du joueur moi (0 ou 1).
export function setsApresOuvertureDuel(d, moi) {
  const m = rejouerDuel(d);
  if (!m) return [0, 0];
  const coups = (d?.coups || []).map(c => ({ gagnant: c.g === 0 || c.g === 1 ? (c.g === moi ? 0 : 1) : null }));
  return setsApresOuverture(coups, m.debutsSet, m.scoresSets.map(([a, b]) => (moi === 0 ? [a, b] : [b, a])));
}
