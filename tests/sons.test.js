import { test } from "node:test";
import assert from "node:assert/strict";
import { applaudissements, coupDeRaquette, echoStade, FOULES, debutDuSon, dechirure, claqueFeuille, smashBloque, smashRate, grondement, coupDeVent, cling, pschitt, crepitement, etincelle, battementCoeur } from "../app/js/sons.js";
import { FICHIERS_AMBIANCE, FICHIERS_RAQUETTE, FICHIERS_REACTIONS, reactionsPublic, egalitesAvantDernier, series, reactionPoint } from "../app/js/ambiance.js";
import { rngFixe } from "./outils.js";

const valide = c => { for (const v of c) if (!Number.isFinite(v) || Math.abs(v) > 1) return false; return true; };

test("les applaudissements ont la bonne durée, deux canaux et aucun échantillon invalide", () => {
  for (const [type, f] of Object.entries(FOULES)) {
    const [L, R] = applaudissements(22050, f, rngFixe(1));
    assert.equal(L.length, Math.floor(f.duree * 22050), type);
    assert.ok(valide(L) && valide(R), type);
    assert.ok(L.some(v => Math.abs(v) > 0.5), `${type} n'est pas silencieux`);
  }
});

test("les applaudissements s'éteignent à la fin", () => {
  const [L] = applaudissements(22050, FOULES.set, rngFixe(2));
  const fin = L.subarray(L.length - 2205);
  assert.ok(Math.max(...fin.map(Math.abs)) < 0.2);
});

test("le coup de raquette est court et commence sans clic", () => {
  const s = coupDeRaquette(44100, 1, rngFixe(3));
  assert.ok(s.length < 44100 * 0.2);
  assert.ok(valide(s));
  assert.ok(Math.abs(s[0]) < 1e-9);
});

test("les sons du smash : la déchirure des Ciseaux, le smash bloqué, le smash raté", () => {
  for (const [nom, f, max] of [["déchirure", dechirure, 0.5], ["claque", claqueFeuille, 0.45], ["bloqué", smashBloque, 0.55], ["raté", smashRate, 0.45]]) {
    const s = f(22050, rngFixe(5));
    assert.ok(s.length <= 22050 * max, nom);
    assert.ok(valide(s), nom);
    assert.ok(s.some(v => Math.abs(v) > 0.5), `${nom} n'est pas silencieux`);
    assert.ok(Math.abs(s[0]) < 0.05, `${nom} commence sans clic`);
  }
});

test("le silence au début d'un enregistrement est enlevé", () => {
  const c = new Float32Array(1000); c[600] = 0.8; c[700] = -0.5;
  assert.equal(debutDuSon([c]), 600);
  assert.equal(debutDuSon([c], 0.1, 50), 550);
  assert.equal(debutDuSon([new Float32Array(10)]), 0);
});

test("l'écho du stade et les noms de fichiers des sons", () => {
  const [a, b] = echoStade(22050, 1.6, rngFixe(4));
  assert.ok(valide(a) && valide(b));
  for (const id of [...Object.values(FICHIERS_AMBIANCE), ...FICHIERS_RAQUETTE]) assert.match(id, /^[a-z_]+_\d{2}$/);
});

test("le public : tension sur les balles de set et de match, « ooh » sur les points disputés", () => {
  const balle = (type, joueur) => ({ type, joueur });
  assert.deepEqual(reactionsPublic({ gagnant: 0, balleApres: balle("set", 0) }), { tension: true, ooh: false });
  // balle de match sauvée
  assert.deepEqual(reactionsPublic({ gagnant: 1, balleAvant: balle("match", 0) }), { tension: false, ooh: true });
  // balle convertie : c'est la fin du set, les applaudissements prennent le relais
  assert.deepEqual(reactionsPublic({ gagnant: 0, balleAvant: balle("set", 0), finSet: true }), { tension: false, ooh: false });
  // point arraché après deux égalités
  assert.equal(reactionsPublic({ gagnant: 0 }, 2).ooh, true);
  assert.equal(reactionsPublic({ gagnant: 0 }, 1).ooh, false);
  assert.deepEqual(reactionsPublic({ egalite: true, gagnant: null }, 3), { tension: false, ooh: false });
  const c = g => ({ gagnant: g });
  assert.equal(egalitesAvantDernier([c(0), c(null), c(null), c(1)]), 2);
  assert.equal(egalitesAvantDernier([c(null), c(0)]), 1);
  assert.equal(egalitesAvantDernier([c(0)]), 0);
});

test("les réactions du public après un point : variées, jamais deux de suite, « Ohhh… » quand une belle série est brisée", () => {
  const c = (...g) => g.map(x => ({ gagnant: x }));
  assert.deepEqual(series(c(0, 0, null, 0)), { serie: 3, brisee: 0 }, "les égalités ne coupent pas une série");
  assert.deepEqual(series(c(1, 1, 1, 0)), { serie: 1, brisee: 3 });
  const tot = () => 0, tard = () => 0.99;
  assert.equal(reactionPoint({}, { egalite: true }, c(0, null), tot), null, "pas de réaction sur une simple égalité");
  assert.equal(reactionPoint({}, { egalite: true }, c(0, null, null, null), tot), null, "ni sur 3 égalités d'affilée");
  assert.equal(reactionPoint({}, { egalite: true }, c(0, null, null, null, null), tot), "rires", "le public rit à la 4e égalité d'affilée");
  assert.equal(reactionPoint({}, { egalite: true }, c(null, null, null, null, null), tot), null, "pas à la 5e");
  assert.equal(reactionPoint({}, { egalite: true }, c(null, null, null, null, null, null, null), tot), "rires", "il rit encore à la 7e");
  assert.equal(reactionPoint({}, { gagnant: 0 }, c(1, 1, 1, 1, 0), tot), "ohDecu", "une série de 4 brisée");
  assert.equal(reactionPoint({ dernier: true }, { gagnant: 0 }, c(1, 1, 1, 1, 0), tot), "ohDecu", "même juste après une autre réaction");
  assert.equal(reactionPoint({}, { gagnant: 0 }, c(1, null, 0), tot), "bravo", "un point arraché après une égalité");
  assert.equal(reactionPoint({}, { gagnant: 0 }, c(0, 0, 0), tot), "allez", "une série qui se construit");
  assert.equal(reactionPoint({ dernier: true }, { gagnant: 0 }, c(0, 0, 0), tot), null, "jamais deux points de suite");
  assert.equal(reactionPoint({}, { gagnant: 0 }, c(1, 0), tard), null, "le plus souvent, le murmure suffit");
  const vus = new Set(); let n = 0, e = {};
  const coups = [];
  for (let i = 0; i < 4000; i++) { coups.push({ gagnant: Math.random() < 0.15 ? null : Math.random() < 0.5 ? 0 : 1 }); const r = reactionPoint(e, coups.at(-1).gagnant === null ? { egalite: true } : { gagnant: coups.at(-1).gagnant }, coups); if (r) { vus.add(r); n++; } }
  vus.delete("rires");   // (4 égalités d'affilée : rare avec ce tirage)
  assert.deepEqual([...vus].sort(), ["allez", "applaudir", "bravo", "brouhaha", "ohDecu"]);
  assert.ok(n > 400 && n < 1300, `une réaction de temps en temps, pas à chaque point (${n} sur 4000 coups)`);
  for (const id of Object.values(FICHIERS_REACTIONS).flat()) assert.match(id, /^[a-z_]+_\d{2}$/);
});

test("le public s'agite avec l'enjeu : calme en début de set, plus fort en fin de set serré, au set décisif, aux balles", async () => {
  const { intensiteMatch, reactionPoint: rp } = await import("../app/js/ambiance.js");
  const { nouveauMatch, jouerCoup, PIERRE, CISEAUX } = await import("../app/js/regles.js");
  const m = nouveauMatch({ pointsParSet: 11, setsGagnants: 2 });
  assert.equal(intensiteMatch(m), 0, "début de match : calme");
  const gagne = j => jouerCoup(m, j === 0 ? PIERRE : CISEAUX, j === 0 ? CISEAUX : PIERRE);
  for (let i = 0; i < 3; i++) { gagne(0); gagne(1); }
  const milieu = intensiteMatch(m);
  for (let i = 0; i < 4; i++) { gagne(0); gagne(1); }   // 7-7
  const fin = intensiteMatch(m);
  assert.ok(milieu < 0.2 && fin > milieu, `3-3 : ${milieu} ; 7-7 : ${fin}`);
  for (let i = 0; i < 3; i++) gagne(0);                  // 10-7 : balle de set
  assert.ok(intensiteMatch(m) >= 0.8, "balle de set");
  gagne(0);                                               // set gagné : on repart au calme
  assert.ok(intensiteMatch(m) <= 0.1, "nouveau set : calme (un peu plus nerveux : un joueur n'est plus qu'à un set de la victoire)");
  for (let i = 0; i < 11; i++) gagne(1);                  // 1 set partout : set décisif
  assert.ok(intensiteMatch(m) >= 0.2, "set décisif : le public est déjà plus nerveux");
  // (19 novembre) le money time du set décisif : à 7-7, le stade bouillonne déjà, et encore plus à 9-9
  for (let i = 0; i < 7; i++) { gagne(0); gagne(1); }
  const septSept = intensiteMatch(m);
  assert.ok(septSept >= 0.75, `set décisif, 7-7 : ${septSept}`);
  gagne(0); gagne(1); gagne(0); gagne(1);
  assert.ok(intensiteMatch(m) > septSept, "set décisif, 9-9 : plus encore");
  // les réactions : plus nombreuses quand ça chauffe
  const compter = intensite => { let n = 0; for (let k = 0; k < 2000; k++) if (rp({}, { gagnant: 0 }, [{ gagnant: 1 }, { gagnant: 0 }], () => k / 2000, intensite)) n++; return n; };
  assert.ok(compter(1) > compter(0), "plus de réactions aux moments chauds");
});

test("les chants personnalisés : seulement pour les joueurs du match, quelle que soit la casse du pseudo", async () => {
  const { chantsPerso, CHANTS_PERSO } = await import("../app/js/chants-perso.js");
  const { existsSync } = await import("node:fs");
  assert.equal(chantsPerso({ pseudo: "Le Chiromancien", numero: 6047 }).length, 6);
  assert.equal(chantsPerso({ pseudo: "le chiromancien ", numero: "6047" }).length, 6);
  assert.equal(chantsPerso({ pseudo: "Le Chiromancien", numero: 1234 }).length, 0, "un autre joueur du même pseudo : rien");
  assert.equal(chantsPerso({ pseudo: "Ben", numero: 1 }, null).length, 0);
  assert.deepEqual(chantsPerso({ pseudo: "Kikou", numero: 1743 }), ["chant_perso_kikou_01", "chant_perso_kikou_02", "chant_perso_kikou_03"], "les chants de Kikou#1743");
  assert.deepEqual(chantsPerso({ pseudo: "Emi", numero: 6263 }), ["chant_perso_emi_01", "chant_perso_emi_02"], "les chants d'Emi#6263");
  assert.deepEqual(chantsPerso({ pseudo: "Shishyo", numero: 2931 }), ["chant_perso_shishyo_01"], "le chant de Shishyo#2931");
  assert.deepEqual(chantsPerso({ pseudo: "Pierre la feuill", numero: 1473 }), ["chant_perso_pierrelafeuille_01"], "le chant de Pierre la feuill#1473");
  assert.deepEqual(chantsPerso({ pseudo: "Coco Punch", numero: 7889 }), ["chant_perso_cocopunch_01"], "le chant de Coco Punch#7889");
  assert.deepEqual(chantsPerso({ pseudo: "Le Chirurgien", numero: 4910 }), ["chant_perso_chirurgien_01"], "le chant du Chirurgien#4910");
  const duel = chantsPerso({ pseudo: "Benja-Main", numero: 3528 }, { pseudo: "Le Chiromancien", numero: 6047 });
  assert.equal(duel.length, 12, "les deux joueurs du match");
  assert.deepEqual(duel.map(id => id.includes("benjamain")), [true, false, true, false, true, false, true, false, true, false, true, false], "un chant de l'un, un chant de l'autre, jusqu'au bout");
  assert.equal(duel.filter(id => id.includes("benjamain")).length, 6, "autant de chances chacun, même avec 2 chants contre 6");
  const { COURTS_PERSO } = await import("../app/js/chants-perso.js");
  for (const id of [...Object.values(CHANTS_PERSO).flat(), ...Object.values(COURTS_PERSO).flat()]) assert.ok(existsSync(new URL(`../app/audio/${id}.mp3`, import.meta.url)), id);
});

test("en duel, les deux téléphones font le même tirage de chants", async () => {
  const { chantsPersoCommuns, hashTexte } = await import("../app/js/chants-perso.js");
  const benja = { pseudo: "Benja-Main", numero: 3528 }, chiro = { pseudo: "Le Chiromancien", numero: 6047 };
  assert.deepEqual(chantsPersoCommuns(benja, chiro), chantsPersoCommuns(chiro, benja), "même liste, dans le même ordre, des deux côtés");
  assert.equal(chantsPersoCommuns(benja, chiro).length, 12);
  assert.equal(hashTexte("duel-42:pause1"), hashTexte("duel-42:pause1"));
  assert.notEqual(hashTexte("duel-42:pause1"), hashTexte("duel-42:pause2"));
});


test("les sons des effets du match : séisme, vent, cling, pschhh, crépitement, étincelle, cœur", () => {
  for (const [nom, f, max] of [["grondement", grondement, 2], ["vent", coupDeVent, 0.9], ["cling", cling, 0.7], ["pschitt", pschitt, 0.55], ["crépitement", crepitement, 0.6], ["étincelle", etincelle, 0.18], ["cœur", battementCoeur, 0.5]]) {
    const s = f(22050, rngFixe(7));
    assert.ok(s.length <= 22050 * max + 1, nom);
    assert.ok(valide(s), nom);
    assert.ok(s.some(v => Math.abs(v) > 0.3), `${nom} n'est pas silencieux`);
    assert.ok(Math.abs(s[0]) < 0.05 && Math.abs(s.at(-1)) < 0.05, `${nom} commence et finit sans clic`);
  }
});

test("le grand stade : les trois fonds se fondent selon l'intensité (calme, nerveux, bouillant), toujours en tout 1", async () => {
  const { poidsStade } = await import("../app/js/ambiance.js");
  assert.deepEqual(poidsStade(0), [1, 0, 0]);
  assert.deepEqual(poidsStade(0.5), [0, 1, 0]);
  assert.deepEqual(poidsStade(1), [0, 0, 1]);
  for (let i = 0; i <= 1; i += 0.05) { const p = poidsStade(i); assert.ok(Math.abs(p[0] + p[1] + p[2] - 1) < 1e-9 && p.every(x => x >= 0), String(i)); }
  const m = poidsStade(0.8); assert.ok(m[1] > 0 && m[2] > 0, "entre nerveux et bouillant : un mélange");
});
