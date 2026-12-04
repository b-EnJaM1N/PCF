import { lectureReussie, lectureRatee, Suivi, indiceImprevisibilite } from "./analyse.js";
// Statistiques « mental » et records d'un match, du point de vue du joueur (côté 0).

// Les sets et matchs arrachés et envolés (1er décembre, idée et choix du porteur du projet) :
// arraché : un set (un match) gagné après avoir eu au moins une balle de set (de match) contre soi ;
// envolé : un set (un match) perdu après avoir eu au moins une balle de set (de match).
// Un même set ne compte qu'une fois : s'il y a eu une balle de match, il compte avec les matchs (à la fin du match).
// Les « …Occ » comptent les occasions (les sets où l'on a eu une balle contre soi, ou pour soi), pour les pourcentages.
// Pour la note Mental (carte-logique.js) : chaque arraché ou envolé pèse selon le nombre de balles sauvées ou ratées
// (POIDS : 1, 2, 3 balles ou plus) ; mentalBonus additionne les arrachés, mentalMalus les envolés.
export const ARRACHES_CLES = ["setsArraches", "setsArrachesOcc", "setsEnvoles", "setsEnvolesOcc",
  "matchsArraches", "matchsArrachesOcc", "matchsEnvoles", "matchsEnvolesOcc", "mentalBonus", "mentalMalus"];
export const POIDS = { set: [3, 4, 5], match: [5, 6, 7] };
export const poidsArrache = (type, balles) => POIDS[type][Math.min(3, Math.max(1, balles)) - 1];
// (4 décembre, choix du porteur du projet) Le Sang-froid : le point qui suit un smash gagnant de l'adversaire (un bonus, carte-logique.js)
// et les points décisifs (14 partout en sets de 11, 9 partout en sets de 7 : le point qui donne le set ; pas en sets de 3 ou d'1 point,
// trop fréquents, choix du porteur du projet) : ils comptent dans le pourcentage du Sang-froid, POIDS_DECISIF fois (plus pour le match),
// moitié moins à 9 partout. Les « …Poids » : la somme des poids, pour la note ; les autres : le nombre de points, pour Mon jeu.
export const SGF_CLES = ["apresSmashOcc", "apresSmashPoints", "pointsDecisifsSet", "pointsDecisifsSetGagnes", "pointsDecisifsMatch", "pointsDecisifsMatchGagnes",
  "pointsDecisifsPoids", "pointsDecisifsPoidsGagnes"];
export const POIDS_DECISIF = { set: 2, match: 4 };
export const poidsDecisif = (pointsParSet, match) => POIDS_DECISIF[match ? "match" : "set"] * (pointsParSet === 7 ? 0.5 : 1);
// Le point décisif d'un set fini (scoreSet) : à égalité au plafond (14-14 en sets de 11, 9-9 en sets de 7), seulement dans ces formats.
export const finiAuPointDecisif = (pointsParSet, scoreSet) => (pointsParSet === 11 || pointsParSet === 7)
  && Math.abs(scoreSet[0] - scoreSet[1]) === 1 && Math.min(...scoreSet) === ({ 11: 14, 7: 9 })[pointsParSet];
// Les smashs de l'adversaire (smash : [moi, l'adversaire] ; gagnant : 0, 1 ou null) : repoussés (égalité ou point pour moi),
// et le point qui suit un smash gagnant (les égalités ne comptent pas).
export function suivreSmashs(st, smash, gagnant) {
  if (smash?.[1]) { st.smashsSubis = (st.smashsSubis || 0) + 1; if (gagnant !== 1) st.smashsRepousses = (st.smashsRepousses || 0) + 1; }
  if (gagnant !== 0 && gagnant !== 1) return st;
  if (st.apresSmash) { st.apresSmashOcc = (st.apresSmashOcc || 0) + 1; if (gagnant === 0) st.apresSmashPoints = (st.apresSmashPoints || 0) + 1; }
  st.apresSmash = !!smash?.[1] && gagnant === 1;
  return st;
}
const setVide = () => ({ subies: 0, sauvees: 0, obtenues: 0, ratees: 0, balleDeMatch: [false, false] });

export function nouvellesStats() {
  return {
    ballesObtenues: 0, ballesConverties: 0,   // balles de set et de match
    ballesSubies: 0, ballesSauvees: 0, ballesDeMatchSauvees: 0,
    serie: { joueur: null, n: 0 }, meilleureSerie: 0,
    retardMaxSet: 0, meilleureRemontee: 0,
    premierSetPerdu: false,
    lecturesReussies: 0,                      // réflexes de l'adversaire lus et contrés
    lecturesRatees: 0,                        // (20 novembre, pour le flair de la carte) la même lecture tentée, mais il a changé
    smashsTentes: 0, smashsReussis: 0,        // mes smashs, et ceux qui ont gagné le point
    smashsSubis: 0, smashsRepousses: 0,       // (3 décembre) les smashs de l'adversaire, et ceux qui ne lui ont pas donné le point
    ...Object.fromEntries(ARRACHES_CLES.map(k => [k, 0])),
    ...Object.fromEntries(SGF_CLES.map(k => [k, 0])), apresSmash: false,
    set: setVide(), matchSubies: 0, matchSauvees: 0, matchObtenues: 0, matchRatees: 0,   // (le set en cours, et les balles de match)
  };
}

export function suivreCoup(st, match, evt) {
  if (evt.egalite) return st;
  if (lectureReussie(match.coups)) st.lecturesReussies++;
  if (lectureRatee(match.coups)) st.lecturesRatees++;
  const g = evt.gagnant, ba = evt.balleAvant;
  st.serie = st.serie.joueur === g ? { joueur: g, n: st.serie.n + 1 } : { joueur: g, n: 1 };
  if (ba) {
    if (ba.joueur === 0) { st.ballesObtenues++; if (g === 0) st.ballesConverties++; }
    else { st.ballesSubies++; if (g === 0) { st.ballesSauvees++; if (ba.type === "match") st.ballesDeMatchSauvees++; } }
    // (les arrachés et envolés) les balles du set en cours, et celles de match
    const se = (st.set ||= setVide());
    if (ba.type === "match") se.balleDeMatch[ba.joueur] = true;
    if (ba.joueur === 0) { se.obtenues++; if (g !== 0) se.ratees++; if (ba.type === "match") { st.matchObtenues = (st.matchObtenues || 0) + 1; if (g !== 0) st.matchRatees = (st.matchRatees || 0) + 1; } }
    else { se.subies++; if (g === 0) se.sauvees++; if (ba.type === "match") { st.matchSubies = (st.matchSubies || 0) + 1; if (g === 0) st.matchSauvees = (st.matchSauvees || 0) + 1; } }
  }
  if (evt.finSet) finDuSetArraches(st, g);
  // (4 décembre) le point décisif : 15-14 en sets de 11, 10-9 en sets de 7
  if (evt.finSet && finiAuPointDecisif(match.format.pointsParSet, evt.scoreSet)) {
    const k = evt.finMatch ? "pointsDecisifsMatch" : "pointsDecisifsSet", w = poidsDecisif(match.format.pointsParSet, evt.finMatch);
    st[k] = (st[k] || 0) + 1; if (g === 0) st[k + "Gagnes"] = (st[k + "Gagnes"] || 0) + 1;
    st.pointsDecisifsPoids = (st.pointsDecisifsPoids || 0) + w; if (g === 0) st.pointsDecisifsPoidsGagnes = (st.pointsDecisifsPoidsGagnes || 0) + w;
  }
  if (evt.finMatch) finDuMatchArraches(st, match.vainqueur);
  if (g === 0) st.meilleureSerie = Math.max(st.meilleureSerie, st.serie.n);
  const pts = evt.finSet ? evt.scoreSet : match.points;
  st.retardMaxSet = Math.min(st.retardMaxSet, pts[0] - pts[1]);
  if (evt.finSet) {
    if (g === 0) st.meilleureRemontee = Math.max(st.meilleureRemontee, -st.retardMaxSet);
    st.retardMaxSet = 0;
    if (match.scoresSets.length === 1 && g === 1) st.premierSetPerdu = true;
  }
  return st;
}

// Fin d'un set : arraché (gagné après une balle de set contre soi) ou envolé (perdu après une balle de set pour soi), sauf si
// ce côté a vu une balle de match dans ce set (il compte alors avec les matchs).
function finDuSetArraches(st, g) {
  const se = st.set || setVide();
  for (const k of ARRACHES_CLES) st[k] ||= 0;
  if (se.subies && !se.balleDeMatch[1]) {
    st.setsArrachesOcc++;
    if (g === 0) { st.setsArraches++; st.mentalBonus += poidsArrache("set", se.sauvees); }
  }
  if (se.obtenues && !se.balleDeMatch[0]) {
    st.setsEnvolesOcc++;
    if (g === 1) { st.setsEnvoles++; st.mentalMalus += poidsArrache("set", se.ratees); }
  }
  st.set = setVide();
}
// Fin du match : arraché (gagné après une balle de match contre soi) ou envolé (perdu après une balle de match pour soi).
function finDuMatchArraches(st, vainqueur) {
  for (const k of ARRACHES_CLES) st[k] ||= 0;
  if (st.matchSubies) { st.matchsArrachesOcc++; if (vainqueur === 0) { st.matchsArraches++; st.mentalBonus += poidsArrache("match", st.matchSauvees); } }
  if (st.matchObtenues) { st.matchsEnvolesOcc++; if (vainqueur === 1) { st.matchsEnvoles++; st.mentalMalus += poidsArrache("match", st.matchRatees); } }
}

// Le panneau des statistiques de fin de match (19 novembre, idée du porteur du projet : comme au tennis à la télé), pour les deux
// joueurs [moi, l'adversaire], d'après les coups du match (a : mon signe, b : le sien ; gagnant : 0, 1 ou null ; smash : [moi, lui]).
// Renvoie { points, signes ([Pierre, Ciseaux, Feuille] pour chacun), coups, egalites, changeApresEgalite et memeApresGain
// ([fait, occasions] pour chacun), smashs ([réussis, tentés]), serie (la plus longue suite de points gagnés), reussite ([points
// gagnés, coups décisifs] : sans les égalités), apresEgalite (points gagnés juste après une égalité), imprevisibilite (0 à 100,
// comme sur la fiche : la part de ses coups qu'un lecteur n'a pas devinés ; null s'il y a trop peu de coups) }.
export function statsDuMatch(coups = []) {
  const r = { points: [0, 0], signes: [[0, 0, 0], [0, 0, 0]], coups: coups.length, egalites: 0,
    changeApresEgalite: [[0, 0], [0, 0]], memeApresGain: [[0, 0], [0, 0]], smashs: [[0, 0], [0, 0]], serie: [0, 0],
    reussite: [[0, 0], [0, 0]], apresEgalite: [0, 0], imprevisibilite: [null, null],
    // (19 novembre, pour le commentaire des statistiques) changement de signe d'un coup à l'autre [fait, occasions], le même signe
    // le plus longtemps d'affilée { n, signe }, changement après un point perdu [fait, occasions], les gagnants des premiers points
    changeSigne: [[0, 0], [0, 0]], repetition: [{ n: 0, signe: null }, { n: 0, signe: null }], changeApresPerte: [[0, 0], [0, 0]], premiersPoints: [],
    coupsContre: [[0, 0], [0, 0], [0, 0]] };   // (pour chaque signe de l'adversaire : [mes points gagnés, ses coups avec ce signe])
  const rep = [{ n: 0, signe: null }, { n: 0, signe: null }];
  let suite = { j: null, n: 0 };
  const suivis = [new Suivi(), new Suivi()];
  coups.forEach((c, i) => {
    const s = [c.a, c.b], prec = coups[i - 1];
    [0, 1].forEach(j => {
      if (s[j] >= 0 && s[j] <= 2) r.signes[j][s[j]]++;
      if (c.smash?.[j]) { r.smashs[j][1]++; if (c.gagnant === j) r.smashs[j][0]++; }
      rep[j] = rep[j].signe === s[j] ? { n: rep[j].n + 1, signe: s[j] } : { n: 1, signe: s[j] };
      if (rep[j].n > r.repetition[j].n) r.repetition[j] = { ...rep[j] };
      if (prec) {
        const p = [prec.a, prec.b];
        r.changeSigne[j][1]++; if (s[j] !== p[j]) r.changeSigne[j][0]++;
        if (prec.gagnant === 1 - j) { r.changeApresPerte[j][1]++; if (s[j] !== p[j]) r.changeApresPerte[j][0]++; }
        if (prec.gagnant === null || prec.gagnant === undefined) { r.changeApresEgalite[j][1]++; if (s[j] !== p[j]) r.changeApresEgalite[j][0]++; }
        else if (prec.gagnant === j) { r.memeApresGain[j][1]++; if (s[j] === p[j]) r.memeApresGain[j][0]++; }
      }
    });
    if (c.b >= 0 && c.b <= 2) { r.coupsContre[c.b][1]++; if (c.gagnant === 0) r.coupsContre[c.b][0]++; }
    [0, 1].forEach(j => { suivis[j].figer(); suivis[j].enregistrer(s[j], c.gagnant === null || c.gagnant === undefined ? "e" : c.gagnant === j ? "g" : "p"); });
    if (c.gagnant === 0 || c.gagnant === 1) {
      r.points[c.gagnant]++;
      r.reussite[0][1]++; r.reussite[1][1]++; r.reussite[c.gagnant][0]++;
      if (r.premiersPoints.length < 3) r.premiersPoints.push(c.gagnant);
      if (prec && (prec.gagnant === null || prec.gagnant === undefined)) r.apresEgalite[c.gagnant]++;
      suite = suite.j === c.gagnant ? { j: c.gagnant, n: suite.n + 1 } : { j: c.gagnant, n: 1 };
      r.serie[c.gagnant] = Math.max(r.serie[c.gagnant], suite.n);
    } else r.egalites++;
  });
  r.imprevisibilite = suivis.map(x => (x.lisibles >= 6 ? indiceImprevisibilite(x.devines / x.lisibles) : null));
  return r;
}
