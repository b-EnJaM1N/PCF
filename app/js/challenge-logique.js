// Le Challenge de Noël (28 novembre, idée et barème du porteur du projet ; construit le 4 décembre). Les points sont comptés par
// le serveur (supabase/etape-96-challenge-noel.sql) ; ici, les dates, le barème affiché et le détail de mes points.
import { ordinal, enAnglais } from "./langue.js";

// Du 20 décembre au 6 janvier (le 15 jusqu'au 14 décembre : décalé tant que l'appli n'est pas sur le Play Store) (dates de Paris). jour : « AAAA-MM-JJ ». En dehors, les dates du dernier challenge.
export function datesChallenge(jour) {
  const [a, m] = jour.split("-").map(Number), annee = m === 12 ? a : a - 1;
  return { debut: `${annee}-12-20`, fin: `${annee + 1}-01-06` };
}
export function etatChallenge(jour) {
  const { debut, fin } = datesChallenge(jour);
  return jour < debut ? "avant" : jour <= fin ? "en_cours" : "fini";
}
export const challengeOuvert = jour => etatChallenge(jour) === "en_cours";

// Le barème (les mêmes nombres que le serveur : un test le vérifie).
export const POINTS = { victoire: 10, meilleur: 5, defaite: -5, duelsParJour: 3, ecartMeilleur: 100, caseAvent: 4, jourJoue: 2, mdjGagne: 3, mdjPerdu: 1, journeeComplete: 5 };
export const BAREME = [
  ["⚔️ Duels en ligne", `contre d'autres joueurs (pas les bots) : victoire +${POINTS.victoire} (+${POINTS.meilleur} contre un niveau officiel supérieur d'au moins ${POINTS.ecartMeilleur} points), défaite ${POINTS.defaite}. Les ${POINTS.duelsParJour} premiers duels du jour comptent, un seul contre le même adversaire. Tes points de duels ne descendent jamais sous 0.`],
  ["🎄 Assiduité", `case du jour de l'Avent, ouverte le jour même +${POINTS.caseAvent} (pas les rattrapages), jour joué +${POINTS.jourJoue}.`],
  ["📅 Match du jour", `gagné +${POINTS.mdjGagne}, perdu +${POINTS.mdjPerdu}.`],
  ["⭐ Journée complète", `le match du jour, une case et un duel le même jour : +${POINTS.journeeComplete}.`],
  ["⚖️ Égalité", "à égalité de points en tête le 6 janvier, un duel entre les deux désigne le Champion de Noël."],
];

// Le détail de mes points (la ligne « moi » du serveur), une ligne par famille qui rapporte.
export function detailPoints(moi) {
  if (!moi) return [];
  const s = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;
  const l = [];
  if (enAnglais) return detailPointsEn(moi, s);
  if (moi.duels) l.push(`⚔️ Duels : ${moi.pts_duels} pts (${s(moi.duels, "duel")}, ${s(moi.victoires, "victoire")})`);
  if (moi.cases) l.push(`🎄 Cases de l'Avent : ${moi.cases * POINTS.caseAvent} pts (${s(moi.cases, "case")})`);
  if (moi.jours) l.push(`🗓️ Jours joués : ${moi.jours * POINTS.jourJoue} pts (${s(moi.jours, "jour")})`);
  const mdj = (moi.mdj_gagnes || 0) + (moi.mdj_perdus || 0);
  if (mdj) l.push(`📅 Match du jour : ${moi.mdj_gagnes * POINTS.mdjGagne + moi.mdj_perdus * POINTS.mdjPerdu} pts (${s(mdj, "match")}, ${s(moi.mdj_gagnes, "gagné")})`.replace("1 matchs", "1 match"));
  if (moi.completes) l.push(`⭐ Journées complètes : ${moi.completes * POINTS.journeeComplete} pts (${s(moi.completes, "journée")})`);
  return l;
}
// (lot 8 de l'anglais) le même détail, en anglais
function detailPointsEn(moi, s) {
  const l = [], mdj = (moi.mdj_gagnes || 0) + (moi.mdj_perdus || 0);
  if (moi.duels) l.push(`⚔️ Duels: ${moi.pts_duels} pts (${s(moi.duels, "duel")}, ${s(moi.victoires, "win")})`);
  if (moi.cases) l.push(`🎄 Advent boxes: ${moi.cases * POINTS.caseAvent} pts (${s(moi.cases, "box").replace("boxs", "boxes")})`);
  if (moi.jours) l.push(`🗓️ Days played: ${moi.jours * POINTS.jourJoue} pts (${s(moi.jours, "day")})`);
  if (mdj) l.push(`📅 Match of the day: ${moi.mdj_gagnes * POINTS.mdjGagne + moi.mdj_perdus * POINTS.mdjPerdu} pts (${s(mdj, "match").replace("matchs", "matches")}, ${moi.mdj_gagnes} won)`);
  if (moi.completes) l.push(`⭐ Full days: ${moi.completes * POINTS.journeeComplete} pts (${s(moi.completes, "day")})`);
  return l;
}
// Le total de ces familles (pour vérifier qu'il colle aux points du serveur).
export const totalDetail = m => m.pts_duels + m.cases * POINTS.caseAvent + m.jours * POINTS.jourJoue + m.mdj_gagnes * POINTS.mdjGagne
  + m.mdj_perdus * POINTS.mdjPerdu + m.completes * POINTS.journeeComplete;

// Le rang en toutes lettres : « 1er », « 2e »…
export const rangTexte = r => ordinal(r);   // « 1er », « 2e » (en anglais : « 1st », « 2nd », langue.js)

// Un classement d'exemple, pour la version de test avant le 20 décembre (des noms de bots, rien de vrai).
export const EXEMPLE = {
  etat: "en_cours", joueurs: 5, exemple: true,
  top: [["Titan", 86, 6], ["La Mante", 71, 5], ["Toi", 59, 4], ["Stratège", 59, 3], ["Tic-Tac", 31, 2]]
    .map(([pseudo, points, victoires], i) => ({ rang: [1, 2, 3, 3, 5][i], joueur: { pseudo, numero: 0, moi: pseudo === "Toi" }, points, victoires })),
  moi: { rang: 3, points: 59, victoires: 4, pts_duels: 30, duels: 6, cases: 3, jours: 5, mdj_gagnes: 2, mdj_perdus: 1, completes: 0 },
};
