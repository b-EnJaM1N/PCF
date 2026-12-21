// Les records d'un face-à-face entre deux joueurs (17 novembre, idée et choix du porteur du projet : « je suis bien pour tout
// regarder »). Sous le bilan d'un face-à-face, « 🏅 Nos records » se déplie : chaque record, ma valeur contre la sienne.
// Calculés dans l'appli à partir de nos duels (on rejoue chaque match avec les règles : records-cercle.js, rejouerDuel).
// Les matchs gagnés par abandon ou forfait comptent pour les séries de victoires, pas pour les records de match.
// Ici, seulement le calcul (testé) ; l'affichage est dans ecran-cercles.js. Sur la version de test d'abord (nouveautes.js).
import { rejouerDuel, SMASHS_MIN } from "./records-cercle.js";
import { maPlace } from "./duel-logique.js";
import { plafondSet, nouveauMatch, jouerCoup } from "./regles.js";
import { nouvellesStats, suivreCoup } from "./stats-match.js";
import { ouvert } from "./nouveautes.js";
import { t as tr } from "./langue.js";

export const recordsFaceAFaceVisibles = loc => ouvert("recordsFaceAFace", loc);

// Un duel (ligne de la table « duels ») au format de rejouerDuel.
const pourRejouer = d => ({ ...d, g: (d.coups || []).map(c => (c.g === 0 || c.g === 1 ? c.g : null)),
  smash: (d.coups || []).map(c => c.smash || [false, false]), penalites: d.penalites || [] });

// (1er décembre) Les sets et matchs arrachés et envolés d'un duel, vus du côté j (0 ou 1) : on rejoue le score (stats-match.js).
function arrachesDuel(d, j) {
  const m = nouveauMatch({ pointsParSet: d.points_par_set, setsGagnants: d.sets_gagnants || 2 }), st = nouvellesStats();
  try {
    for (const c of d.coups || []) {
      if (m.termine) break;
      const mien = j === 0 ? c.a : c.b, sien = j === 0 ? c.b : c.a;
      if (mien === null || mien === undefined || sien === null || sien === undefined) continue;
      suivreCoup(st, m, jouerCoup(m, mien, sien));
    }
  } catch { /* un duel qu'on ne sait pas rejouer : ce qu'on a pu compter */ }
  return st;
}

// → { lignes: [{ cle, titre, valeurs: [moi, lui] (nombres ou null), textes: [moi, lui], mieux: 0 | 1 | null }],
//     partages: [{ cle, titre, texte }] } ; null s'il n'y a aucun duel. (Vu de mon côté : 0 c'est moi, 1 c'est lui.)
export function recordsFaceAFace(duels, uid) {
  const tries = [...(duels || [])].filter(d => maPlace(d, uid) !== null && (d.vainqueur === 0 || d.vainqueur === 1))
    .sort((a, b) => Date.parse(a.maj_le) - Date.parse(b.maj_le));
  if (!tries.length) return null;
  const max = [{}, {}];
  const garder = (j, cle, valeur, texte = String(valeur)) => { if (valeur > 0 && (!max[j][cle] || valeur > max[j][cle].v)) max[j][cle] = { v: valeur, t: texte }; };
  const compter = (j, cle, n = 1) => { max[j][cle] = { v: (max[j][cle]?.v || 0) + n }; max[j][cle].t = String(max[j][cle].v); };
  const tentes = [0, 0], reussis = [0, 0];
  const arr = [0, 1].map(() => ({ sa: 0, so: 0, se: 0, seo: 0, ma: 0, mo: 0, me: 0, meo: 0 }));   // (les arrachés et envolés)
  let long = null, serre = null, egal = null, egalSerie = null;
  const series = [0, 0];
  let mains = 0;   // (3 décembre, demande du porteur du projet) le nombre de mains jouées ensemble, tous nos duels terminés
  const an = new Date().getFullYear();
  const date = d => { const x = new Date(d.maj_le); return x.toLocaleDateString("fr-FR", { day: "numeric", month: "short", ...(x.getFullYear() !== an ? { year: "numeric" } : {}) }); };
  for (const d of tries) {
    const moi = maPlace(d, uid), vu = j => (moi === 0 ? j : 1 - j);   // vu(j du duel) → 0 moi, 1 lui
    const g = vu(d.vainqueur);
    series[g]++; series[1 - g] = 0; garder(g, "victoires", series[g]);
    mains += (d.coups || []).length;
    (d.coups || []).forEach(c => { for (const j of [0, 1]) if (c.smash?.[j]) { tentes[vu(j)]++; if (c.g === j) reussis[vu(j)]++; } });
    if (d.fin !== "score") continue;
    for (const jd of [0, 1]) {
      const st = arrachesDuel(d, jd), a = arr[vu(jd)];
      a.sa += st.setsArraches; a.so += st.setsArrachesOcc; a.se += st.setsEnvoles; a.seo += st.setsEnvolesOcc;
      a.ma += st.matchsArraches; a.mo += st.matchsArrachesOcc; a.me += st.matchsEnvoles; a.meo += st.matchsEnvolesOcc;
    }
    const r = rejouerDuel(pourRejouer(d)), sets = (d.scores_sets || []).map(([x, y]) => (moi === 0 ? [x, y] : [y, x]));
    const tot = sets.reduce((s, [x, y]) => [s[0] + x, s[1] + y], [0, 0]);
    const score = sets.map(([x, y]) => (g === 0 ? `${x}–${y}` : `${y}–${x}`)).join(", ");
    for (const j of [0, 1]) {
      const jd = moi === 0 ? j : 1 - j;   // (j vu de moi → j du duel)
      garder(j, "points", tot[j]);
      garder(j, "serie", r.serieJ[jd]);
      garder(j, "serie_nette", r.serieNetteJ[jd]);
      garder(j, "remontee", r.remonteeJ[jd]);
      garder(j, "balles", r.ballesSauvees[jd]);
      garder(j, "smashs", r.smashsReussis[jd]);
    }
    // la victoire la plus sèche : le plus gros écart de points (départage : le moins de points concédés)
    garder(g, "seche", (tot[g] - tot[1 - g]) * 1000 + (999 - tot[1 - g]), score);
    // les sets « bulle » (11-0, 7-0) et les sets gagnés au point décisif (15-14, 10-9)
    const plafond = plafondSet(d.points_par_set);
    for (const [x, y] of sets) {
      const v = x > y ? 0 : 1, [h, b] = v === 0 ? [x, y] : [y, x];
      if (b === 0 && d.points_par_set >= 7) compter(v, "bulle");
      if (plafond !== null && h === plafond && b === plafond - 1) compter(v, "decisifs");
    }
    if (sets.length > 1 && (sets[0][0] > sets[0][1] ? 0 : 1) !== g) compter(g, "renversements");
    if (!long || r.coups > long.n) long = { n: r.coups, d };
    // le plus serré (30 novembre, choix du porteur du projet) : le plus petit écart moyen de points par set (avant : l'écart au
    // total, où un 11-0 et un 0-11 s'annulaient) ; à égalité, le plus de coups joués dans le match, puis le moins d'écart au
    // dernier set (le set décisif s'il y en a eu un), puis le plus de coups joués dans ce dernier set.
    const moyenne = sets.length ? sets.reduce((s, [x, y]) => s + Math.abs(x - y), 0) / sets.length : 99, dernier = sets[sets.length - 1] || [0, 0];
    const cle = [Math.round(moyenne * 1000), -r.coups, Math.abs(dernier[0] - dernier[1]), -r.coupsDernierSet];
    const avant = (x, y) => { for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] < y[i]; return false; };
    if (!serre || avant(cle, serre.cle)) serre = { cle, d, score, g };
    if (r.egalites && (!egal || r.egalites > egal.n)) egal = { n: r.egalites, d };
    if (r.serieEgalites && (!egalSerie || r.serieEgalites > egalSerie.n)) egalSerie = { n: r.serieEgalites, d };
  }
  for (const j of [0, 1]) if (tentes[j] >= SMASHS_MIN) max[j].taux = { v: Math.round(100 * reussis[j] / tentes[j]), t: `${Math.round(100 * reussis[j] / tentes[j])} % (${reussis[j]}/${tentes[j]})` };
  const TITRES = [["points", "Le plus de points dans un match"], ["serie", "La plus longue série de points (égalités comprises)"], ["serie_nette", "La plus longue série de points sans égalité"], ["seche", "La victoire la plus sèche"],
    ["remontee", "La plus grosse remontée dans un set"], ["balles", "Le plus de balles de match sauvées"], ["smashs", "Le plus de smashs réussis dans un match"],
    ["taux", `Smashs gagnants contre l'autre (dès ${SMASHS_MIN} tentés)`], ["victoires", "La plus longue série de victoires"],
    ["bulle", "Sets gagnés sans concéder un point"], ["decisifs", "Sets gagnés au point décisif"], ["renversements", "Matchs gagnés après avoir perdu le 1er set"]];
  // (1er décembre) arrachés : le plus, le mieux ; envolés : le moins, le mieux (inverse). Le texte : « 38 % (3/8) », comme dans Mon mental, le
  // pourcentage à partir de 3 occasions.
  const texteOcc = (n, o) => (o ? (o < 3 ? `${n} sur ${o}` : `${Math.round((100 * n) / o)} % (${n}/${o})`) : "–");
  for (const [cle, n, o] of [["sets_arraches", "sa", "so"], ["matchs_arraches", "ma", "mo"], ["sets_envoles", "se", "seo"], ["matchs_envoles", "me", "meo"]])
    for (const j of [0, 1]) if (arr[j][o]) max[j][cle] = { v: arr[j][n], t: texteOcc(arr[j][n], arr[j][o]) };
  TITRES.push(["sets_arraches", "Sets arrachés (gagnés après une balle de set contre soi)"], ["matchs_arraches", "Matchs arrachés (gagnés après une balle de match contre soi)"],
    ["sets_envoles", "Sets envolés (perdus après une balle de set) : le moins, le mieux"], ["matchs_envoles", "Matchs envolés (perdus après une balle de match) : le moins, le mieux"]);
  const INVERSES = new Set(["sets_envoles", "matchs_envoles"]);
  const lignes = TITRES.map(([cle, titre]) => {
    const valeurs = [max[0][cle]?.v ?? null, max[1][cle]?.v ?? null], textes = [max[0][cle]?.t ?? "–", max[1][cle]?.t ?? "–"];
    const [a, b] = valeurs.map(v => v ?? 0);
    return { cle, titre, valeurs, textes, mieux: a === b ? null : (a > b) !== INVERSES.has(cle) ? 0 : 1 };
  });
  const premier = tries[0], qui = j => (j === 0 ? "toi" : "{adv}");   // ({adv} : son pseudo, mis à l'affichage)
  // (17 novembre, demande du porteur du projet : avec le score, vu du vainqueur)
  function premierTexte() {
    const v = premier.vainqueur, sc = (premier.scores_sets || []).map(([x, y]) => (v === 0 ? `${x}–${y}` : `${y}–${x}`)).join(", ");
    const fin = premier.fin === "abandon" ? ` (${tr("abandon")})` : premier.fin === "forfait" ? ` (${tr("forfait")})` : "";
    return `${sc ? `${sc}${fin} · ` : ""}${tr(`gagné par ${qui(maPlace(premier, uid) === v ? 0 : 1)}`)} · ${date(premier)}`;
  }
  const partages = [
    { cle: "mains", titre: "Mains jouées ensemble", texte: `${mains.toLocaleString("fr-FR")} · ${tr(`en ${tries.length} match${tries.length > 1 ? "s" : ""}`)}` },
    long && { cle: "long", titre: "Le match le plus long", texte: `${tr(`${long.n} coups`)} · ${date(long.d)}` },
    serre && { cle: "serre", titre: "Le match le plus serré", texte: `${serre.score} · ${tr(`gagné par ${qui(serre.g)}`)} · ${date(serre.d)}` },
    egal && { cle: "egalites", titre: "Le plus d'égalités dans un match", texte: `${egal.n} · ${date(egal.d)}` },
    egalSerie && { cle: "egalites_serie", titre: "La plus longue série d'égalités", texte: `${tr(`${egalSerie.n} d'affilée`)} · ${date(egalSerie.d)}` },
    { cle: "premier", titre: "Votre premier match", texte: premierTexte() },
  ].filter(Boolean);
  return { lignes, partages };
}
