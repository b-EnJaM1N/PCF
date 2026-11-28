// Le replay (6 novembre, idée du porteur du projet) : pendant la pause entre les sets, « le moment du set » ; à la fin du match,
// « les temps forts » (3 actions marquantes, rejouées au ralenti avec le score du moment et le bandeau REPLAY).
// Sur la version de test, et partout une fois ouvert (nouveautes.js).
import { ouvert } from "./nouveautes.js";
import { habitudes, piste, s_applique } from "./lecture-adversaire.js";

export const replayVisible = loc => ouvert("replay", loc);

// Ce qui rend une action marquante, du plus fort au moins fort.
// (21 novembre, choix du porteur du projet : la bascule et la relance, calculées avec le score, juste après les balles sauvées ;
// la bascule du set décisif est « la bascule du match » ; « point » : un point sans rien de marquant, gardé pour le calcul)
// (28 novembre, demande du porteur du projet) La bascule seulement en fin de set (à partir de 5-5) ; plus tôt, c'est l'entame
// ou l'échappée ; et le break : le point qui donne 2 points d'avance pour de bon. Tout à la fin (à partir de 9-9), c'est le
// point clé : il donne une balle de set (une balle de match dans le set décisif).
export const PRIORITES = { match: 10, point_cle_match: 9.5, bascule_match: 9.5, sauvee_match: 9, sauvee_set: 8, point_cle: 7.9, bascule: 7.8, relance: 7.7, smash: 7, break: 6.8, echappee: 6.5,
  set: 6, entame: 5.5, piege: 5, serie: 5, egalites: 4, point: 0 };
export const TITRES = {
  match: "Balle de match !", sauvee_match: "Balle de match sauvée !", sauvee_set: "Balle de set sauvée !",
  smash: "💥 Le smash !", piege: "🪤 Le piège !", set: "Balle de set !", serie: "Cinq points d'affilée !", egalites: "Enfin, après les égalités !",
  bascule: "La bascule !", relance: "La relance !", bascule_match: "Le point qui a fait basculer le match !", point: "Revoyons ce point !",
  entame: "La belle entame !", echappee: "L'échappée !", break: "Le break !", point_cle: "Le point clé !", point_cle_match: "Le point clé du match !",
};

// L'action marquante d'un coup, ou null. evt : ce que renvoie jouerCoup ; coups : les coups du match (celui-ci compris) ;
// smash : [moi, l'adversaire] ; score : le score du set après ce point ; serie : la série de points en cours après ce coup (series(coups).serie).
// tous : un point sans rien de marquant donne quand même un moment, de type « point » (pour trouver la bascule et la relance du set).
export function momentDuCoup(evt, coups, { smash = [false, false], smashGagne = false, serie = 0, set = 0, score = null, tous = false } = {}) {
  if (evt.gagnant === null || evt.gagnant === undefined) return null;
  let egalites = 0;
  for (let i = coups.length - 2; i >= 0 && coups[i].gagnant === null; i--) egalites++;
  const b = evt.balleAvant;
  const type = evt.finMatch ? "match"
    : b && evt.gagnant !== b.joueur ? (b.type === "match" ? "sauvee_match" : "sauvee_set")
    : smashGagne ? "smash"
    : evt.finSet ? "set"
    : piegeDuPoint(coups) ? "piege"
    : serie === 5 ? "serie"
    : egalites >= 3 ? "egalites" : tous ? "point" : null;
  if (!type) return null;
  return { type, priorite: PRIORITES[type], a: evt.a, b: evt.b, gagnant: evt.gagnant, smash: [!!smash[0], !!smash[1]],
    score: evt.finSet ? [...evt.scoreSet] : score ? [...score] : null, egalites, set, coup: coups.length - 1, palette: paletteDuPoint(coups, { smashGagne }) };
}

// Les n actions les plus marquantes (à priorité égale, la plus tardive), remises dans l'ordre du match.
export function tempsForts(moments, n = 3) {
  return [...moments].sort((x, y) => y.priorite - x.priorite || y.coup - x.coup).slice(0, n).sort((x, y) => x.coup - y.coup);
}
// Les temps forts de fin de match (21 novembre, règle du porteur du projet) : surtout des actions du vainqueur du match ;
// au plus une du perdant (avec un commentaire « il n'a pas démérité »), sauf si le vainqueur n'en a pas assez.
export function tempsFortsMatch(moments, vainqueur, n = 3) {
  if (vainqueur !== 0 && vainqueur !== 1) return tempsForts(moments, n);
  const tries = [...moments].sort((x, y) => y.priorite - x.priorite || y.coup - x.coup), garde = [];
  let duPerdant = 0;
  for (const m of tries) {
    if (garde.length >= n) break;
    if (m.gagnant === vainqueur) garde.push(m);
    else if (duPerdant < 1) { garde.push(m); duPerdant++; }
  }
  // (le vainqueur n'a pas assez d'actions marquantes : on complète avec celles du perdant)
  for (const m of tries) { if (garde.length >= n) break; if (!garde.includes(m)) garde.push(m); }
  return garde.sort((x, y) => x.coup - y.coup);
}
// ---------------------------------------------------------------- le score du point (21 novembre, choix du porteur du projet)
// Selon le score juste avant le point (vu de celui qui marque) et le gagnant du set, ce qu'on peut en dire :
//   serre      : fin de set serrée (sets de 11 : 6-6 ou au-delà, 1 point d'écart au plus ; sets de 7 : 4-4), et il a gagné le set ;
//   avance     : il menait largement (sets de 11 : 4 points ; de 7 : 3), et il a gagné le set ;
//   relance    : le point qui l'a relancé (il était mené de 2 points ou plus, au plus fort de son retard), et il a gagné le set ;
//   mene_perd  : il était mené de 2 points ou plus, et il a perdu le set ;
//   bascule    : le point après lequel le gagnant du set a mené jusqu'au bout (juste avant, il y avait égalité), en fin de set
//                (28 novembre : à partir de 5-5 dans les sets de 11, de 3-3 dans les sets de 7) ;
//   point_cle  : le même point, tout à la fin (11 points : à partir de 9-9 ; 7 points : 5-5) : il lui a donné une balle de set ;
//   entame     : le même point, au début du set (11 points : jusqu'à 2-2 ; 7 points : jusqu'à 1-1) : il est passé devant et il y est resté ;
//   echappee   : le même point, entre les deux (11 points : 3-3 ou 4-4 ; 7 points : 2-2) ;
//   break      : le point qui lui a donné 2 points d'avance, sans que l'écart redescende ensuite sous 2 (28 novembre) ;
//   debut      : le début du set (sets de 11 : 2 points ou moins chacun ; de 7 : 1 ou moins).
// Dans les sets de 3 et de 1 point, chaque point compte : « serre ».
const SEUILS = { 11: { serre: 6, avance: 4, debut: 2, bascule: 5 }, 7: { serre: 4, avance: 3, debut: 1, bascule: 3 } };
// points : les points du set dans l'ordre ({ gagnant, score : le score après le point }) ; n : points par set ; w : le gagnant du set.
// → { bascule : le point après lequel il a mené jusqu'au bout, prise : ce qu'on en dit (« point_cle », « bascule », « entame »
//     ou « echappee »),
//     brk : le break, relance (les numéros des points, ou null), situations : une par point (ou null) }
export function situationsDuSet(points, n, w) {
  const avant = points.map(p => p.score.map((v, j) => (j === p.gagnant ? v - 1 : v)));
  // La bascule : après le dernier point où w ne menait pas, il a mené jusqu'au bout.
  let dernier = -1;
  points.forEach((p, i) => { if (p.score[w] <= p.score[1 - w]) dernier = i; });
  // (pas le point qui finit le set : celui-là, on le revoit déjà comme balle de set)
  const bascule = dernier >= 0 && dernier + 1 < points.length - 1 ? dernier + 1 : null;
  // La relance : le premier point marqué par w au plus fort de son retard (2 points ou plus).
  let relance = null, pire = 1;
  points.forEach((p, i) => { const retard = avant[i][1 - w] - avant[i][w]; if (p.gagnant === w && retard > pire) { pire = retard; relance = i; } });
  if (relance === bascule) relance = null;
  const t = SEUILS[n];
  // (28 novembre) Selon l'égalité juste avant : le point clé tout à la fin (il donne une balle de set : à partir de n-2 partout),
  // la bascule en fin de set, l'entame au début, l'échappée entre les deux.
  const egalite = bascule === null ? null : avant[bascule][w];
  const prise = bascule === null ? null : egalite >= n - 2 ? "point_cle" : !t || egalite >= t.bascule ? "bascule" : egalite <= t.debut ? "entame" : "echappee";
  // Le break : après le dernier point où il avait moins de 2 points d'avance, l'écart est resté de 2 ou plus jusqu'au bout.
  let brk = null;
  if (t) {
    let k = -1;
    points.forEach((p, i) => { if (p.score[w] - p.score[1 - w] < 2) k = i; });
    if (k + 1 < points.length - 1) brk = k + 1;
  }
  const situations = points.map((p, i) => {
    const s = p.gagnant, moi = avant[i][s], lui = avant[i][1 - s], gagne = s === w;
    if (i === bascule) return prise;
    if (i === brk) return "break";
    if (i === relance) return "relance";
    if (!t) return gagne ? "serre" : null;
    if (Math.min(moi, lui) >= t.serre && Math.abs(moi - lui) <= 1) return gagne ? "serre" : null;
    if (lui - moi >= 2) return gagne ? null : "mene_perd";
    if (moi - lui >= t.avance) return gagne ? "avance" : null;
    if (Math.max(moi, lui) <= t.debut) return "debut";
    return null;
  });
  return { bascule, prise, brk, relance, situations };
}

// À la fin d'un set : chaque moment du set reçoit sa situation (« situation »), et la bascule et la relance deviennent des moments
// (ou prennent la place d'un moment moins fort). tous : les moments de tous les points du set (type « point » compris), dans
// l'ordre ; moments : ceux gardés pour le replay (complétés ici) ; decisif : le set décisif (sa bascule est celle du match).
// vainqueur : à la fin du match, son vainqueur (sinon null).
// (21 novembre, règle du porteur du projet) Une balle de set sauvée n'est gardée que si celui qui l'a sauvée a gagné le set ; une
// balle de match sauvée, que s'il a gagné le match (sinon, elle n'a servi à rien : 10-6, deux balles sauvées, et le set perdu).
export function marquerSet(moments, tous, n, w, decisif = false, vainqueur = null) {
  const set = tous[0]?.set;
  for (let k = moments.length - 1; k >= 0; k--) {
    const m = moments[k], inutile = (m.type === "sauvee_set" || m.type === "sauvee_match") && m.set === set && m.gagnant !== w;
    if (inutile || (m.type === "sauvee_match" && vainqueur !== null && m.gagnant !== vainqueur)) moments.splice(k, 1);
  }
  const { bascule, prise, brk, relance, situations } = situationsDuSet(tous, n, w);
  tous.forEach((p, i) => {
    // (28 novembre) la bascule du set décisif est celle du match, seulement si c'est une vraie bascule (à partir de 5-5) ;
    // son point clé est celui du match (il donne une balle de match)
    const nouveau = i === bascule ? (decisif && prise === "bascule" ? "bascule_match" : decisif && prise === "point_cle" ? "point_cle_match" : prise) : i === brk ? "break" : i === relance ? "relance" : null;
    let m = moments.find(x => x.set === p.set && x.coup === p.coup);
    if (!m && nouveau) { m = { ...p }; moments.push(m); }
    if (!m) return;
    m.situation = situations[i];
    if (nouveau && PRIORITES[nouveau] > m.priorite) { m.type = nouveau; m.priorite = PRIORITES[nouveau]; }
  });
  return moments;
}

// L'action marquante d'un set (la plus forte), ou null.
// (19 novembre, remarque du porteur du projet : on revoyait un point du perdant du set, qui n'avait rien changé) gagnant : celui qui
// a gagné le set ; on rejoue d'abord une de ses actions, celle du perdant seulement s'il n'en a aucune.
// (21 novembre, demande du porteur du projet) smashPerdant : on peut aussi montrer un smash réussi du perdant du set.
export const momentDuSet = (moments, set, gagnant = null, { smashPerdant = false } = {}) => {
  const du = moments.filter(m => m.set === set), siens = gagnant === null ? du : du.filter(m => m.gagnant === gagnant);
  const smash = smashPerdant && gagnant !== null ? tempsForts(du.filter(m => m.gagnant !== gagnant && m.smash?.[m.gagnant]), 1)[0] : null;
  return smash || tempsForts(siens.length ? siens : du, 1)[0] || null;
};

// ---------------------------------------------------------------- la palette (11 novembre, idée du porteur du projet)
// Sous le replay, les 5 coups qui ont précédé le point, l'habitude qui comptait, et le verdict de Monique :
//   pertinent : le gagnant a joué le signe que conseillait la lecture de l'adversaire (« Lire l'adversaire ») ;
//   propre    : le gagnant avait une habitude et l'a cassée au bon moment ;
//   mauvais   : le perdant a suivi son habitude, et l'a payé ;
//   pas_la    : le perdant a pris la mauvaise décision (rien d'autre ne l'explique : « Le jeu n'était pas là »).
export const TAILLE_PALETTE = 5;
export const VERDICTS = {
  pertinent: "Tactiquement pertinent", propre: "Techniquement très propre", mauvais: "Mauvais choix", pas_la: "Erreur tactique",   // (21 novembre, demande du porteur du projet : « Le jeu n'était pas là » avant)
  piege: "Le piège parfait", smash: "Un smash qui fait mal", smash_subi: "Un smash qui laisse des traces",
};
// (18 novembre, idées et répliques choisies par le porteur du projet)
//   piege      : le gagnant avait joué au moins 3 fois de suite le même signe, puis il en change, et marque ;
//   smash      : le point marqué d'un smash (Monique parle du smasheur) ;
//   smash_subi : le même, quand le smasheur a ensuite gagné le set (Monique parle de celui qui l'a subi ; choisi au replay).
export const PIEGE_MIN = 3;
// L'habitude, écrite pour la palette ({n} : le nom du joueur).
const HABITUDES = {
  favori: "{n} joue souvent le même signe",
  rejoue_victoire: "Après un point gagné, {n} rejoue le même signe",
  change_defaite: "Après un point perdu, {n} change de signe",
  jamais_deux: "{n} ne joue jamais deux fois de suite le même signe",
  boucle: "{n} tourne en boucle : Pierre, Feuille, Ciseaux…",
  copie: "{n} rejoue souvent le dernier signe d'en face",
  contre: "{n} joue souvent ce qui battait le dernier signe d'en face",
};
// (le joueur sans pseudo s'appelle « Toi » : on lui parle à la 2e personne)
const HABITUDES_TOI = {
  favori: "Tu joues souvent le même signe", rejoue_victoire: "Après un point gagné, tu rejoues le même signe",
  change_defaite: "Après un point perdu, tu changes de signe", jamais_deux: "Tu ne joues jamais deux fois de suite le même signe",
  boucle: "Tu tournes en boucle : Pierre, Feuille, Ciseaux…", copie: "Tu rejoues souvent le dernier signe d'en face",
  contre: "Tu joues souvent ce qui battait le dernier signe d'en face",
};
export const texteHabitude = (h, nom) => (h
  ? `${nom === "Toi" ? HABITUDES_TOI[h.cle] : HABITUDES[h.cle].replace("{n}", nom)}${h.compte ? ` (${h.compte})` : ""}` : "");

// Les coups vus du côté du joueur x (0 : moi, 1 : l'adversaire) : b = son signe, gagnant = 1 quand il gagne (lecture-adversaire.js).
const vue = (coups, x) => (x === 1 ? coups : coups.map(c => ({ a: c.b, b: c.a, gagnant: c.gagnant === null ? null : 1 - c.gagnant })));
// Son réflexe qui s'appliquait à ce coup-là, et ce qu'il prévoyait (un signe, ou deux possibles).
function reflexe(coupsVus) {
  if (coupsVus.length < 4) return null;
  const h = habitudes(coupsVus).find(x => s_applique(x, coupsVus.at(-1)));
  return h ? { cle: h.cle, compte: (h.texte.match(/\((\d+ fois sur \d+)\)/) || [])[1] || "", prevu: h.prevision(coupsVus) } : null;
}
const suit = (prevu, s) => (Array.isArray(prevu) ? prevu.includes(s) : prevu === s);

// (21 novembre, remarque du porteur du projet : « il a rejoué le même signe », alors que l'historique dit le contraire) Une réplique
// qui parle des signes joués n'est dite que si l'historique la confirme. cond : "meme", "change", "trois" ou "alterne" (voir
// repliques.js) ; avant : les coups d'avant ({ a, b }) ; point : le coup rejoué ({ a, b }) ; joueur : celui dont parle la réplique.
export function signesOK(cond, avant, point, joueur) {
  if (!cond) return true;
  const s = c => (joueur === 0 ? c.a : c.b), l = (avant || []).map(s), x = s(point);
  if (cond === "meme") return l.length >= 1 && l.at(-1) === x;
  if (cond === "change") return l.length >= 1 && l.at(-1) !== x;
  if (cond === "trois") return l.length >= 2 && l.at(-1) === x && l.at(-2) === x;
  if (cond === "alterne") { const [p, q, r, t] = l.slice(-4); return l.length >= 4 && p !== q && r === p && t === q; }
  return false;
}

// Le piège du dernier coup : son gagnant avait joué n fois de suite le même signe (au moins PIEGE_MIN, égalités comprises),
// et il en change pour marquer. → { joueur, n, repete, signe } ou null.
export function piegeDuPoint(coups) {
  const dernier = coups.at(-1);
  if (!dernier || (dernier.gagnant !== 0 && dernier.gagnant !== 1)) return null;
  const w = dernier.gagnant, s = c => (w === 0 ? c.a : c.b), avant = coups.slice(0, -1), repete = avant.length ? s(avant.at(-1)) : null;
  let n = 0;
  for (let i = avant.length - 1; i >= 0 && s(avant[i]) === repete; i--) n++;
  return n >= PIEGE_MIN && s(dernier) !== repete ? { joueur: w, n, repete, signe: s(dernier) } : null;
}

// La palette du dernier coup de la liste (le point rejoué), ou null pour une égalité.
// { verdict, joueur : de qui parle Monique (0 ou 1), habitude : { cle, compte, joueur } ou null, coups : les 5 d'avant }.
export function paletteDuPoint(coups, { smashGagne = false } = {}) {
  const dernier = coups.at(-1);
  if (!dernier || dernier.gagnant === null || dernier.gagnant === undefined) return null;
  const avant = coups.slice(0, -1), w = dernier.gagnant, l = 1 - w;
  const signe = x => (x === 0 ? dernier.a : dernier.b);
  const res = (verdict, joueur, h, de) => ({ verdict, joueur, habitude: h ? { cle: h.cle, compte: h.compte, joueur: de } : null,
    coups: avant.slice(-TAILLE_PALETTE).map(c => ({ a: c.a, b: c.b, gagnant: c.gagnant })) });
  if (smashGagne) return { ...res("smash", w, null, null), smasheur: w };
  const lu = piste(vue(avant, l)), hl = reflexe(vue(avant, l)), hw = reflexe(vue(avant, w));
  if (lu && signe(w) === lu.signe && hl) return res("pertinent", w, hl, l);
  // (le piège passe après la lecture de l'adversaire, et avant le simple changement d'habitude, dont il est le cas le plus beau)
  const pg = piegeDuPoint(coups);
  if (pg) return { ...res("piege", w, null, null), piege: pg };
  if (hw && !suit(hw.prevu, signe(w))) return res("propre", w, hw, w);
  if (hl && suit(hl.prevu, signe(l))) return res("mauvais", l, hl, l);
  // (18 novembre, précision du porteur du projet) « Le jeu n'était pas là » : le perdant a pris la mauvaise décision.
  return res("pas_la", l, null, null);
}
