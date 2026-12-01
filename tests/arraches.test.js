// Les sets et matchs arrachés et envolés (1er décembre, stats-match.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { nouveauMatch, jouerCoup } from "../app/js/regles.js";
import { nouvellesStats, suivreCoup, poidsArrache } from "../app/js/stats-match.js";

// Joue une suite de points : « 0 » je gagne (Pierre contre Ciseaux), « 1 » il gagne.
const jouer = (m, st, suite) => { for (const x of suite) suivreCoup(st, m, x === "0" ? jouerCoup(m, 0, 1) : jouerCoup(m, 1, 0)); };

test("le poids d'un arraché ou d'un envolé selon le nombre de balles", () => {
  assert.deepEqual([1, 2, 3, 5].map(n => poidsArrache("set", n)), [3, 4, 5, 5]);
  assert.deepEqual([1, 2, 3, 4].map(n => poidsArrache("match", n)), [5, 6, 7, 7]);
});

test("un set arraché après deux balles de set sauvées ; la balle de match convertie n'est pas un envolé", () => {
  const m = nouveauMatch({ pointsParSet: 11, setsGagnants: 2 }), st = nouvellesStats();
  jouer(m, st, "0".repeat(8) + "1".repeat(10));   // 8-10 : balle de set pour lui
  jouer(m, st, "0000");                            // deux balles sauvées (9-10, 10-10), puis ma balle de set convertie : 12-10
  assert.equal(st.setsArraches, 1); assert.equal(st.setsArrachesOcc, 1);
  assert.equal(st.setsEnvoles, 0); assert.equal(st.setsEnvolesOcc, 1);
  assert.equal(st.mentalBonus, poidsArrache("set", 2));
  jouer(m, st, "0".repeat(11));                     // 2e set 11-0 : ma balle de match convertie
  assert.ok(m.termine);
  assert.equal(st.setsArrachesOcc, 1);              // (le 2e set, avec une balle de match, compte avec les matchs)
  assert.equal(st.matchsEnvolesOcc, 1); assert.equal(st.matchsEnvoles, 0);
  assert.equal(st.matchsArrachesOcc, 0); assert.equal(st.mentalMalus, 0);
});

test("un match envolé après deux balles de match ratées ; pour lui, une occasion d'arracher le match… qu'il a saisie", () => {
  const m = nouveauMatch({ pointsParSet: 11, setsGagnants: 1 }), st = nouvellesStats();
  jouer(m, st, "0".repeat(8) + "1".repeat(8) + "00" + "1111");   // 10-8, puis 10-12
  assert.ok(m.termine); assert.equal(m.vainqueur, 1);
  assert.equal(st.matchsEnvoles, 1); assert.equal(st.mentalMalus, poidsArrache("match", 2));
  assert.equal(st.matchsArrachesOcc, 1); assert.equal(st.matchsArraches, 0);
  assert.equal(st.setsArrachesOcc + st.setsEnvolesOcc, 0);   // (un même set ne compte qu'une fois : avec les matchs)
});

test("les arrachés et envolés dans les records du face-à-face (envolés : le moins, le mieux)", async () => {
  const { recordsFaceAFace } = await import("../app/js/records-face-a-face.js");
  // un duel en sets de 11 : « 0 » je gagne le point, « 1 » il le gagne
  const duel = sets => {
    const coups = [], scores = [];
    for (const s of sets) { const p = [0, 0]; for (const x of s) { const g = +x; coups.push({ a: g ? 1 : 0, b: g ? 0 : 1, g }); p[g]++; } scores.push(p); }
    const s0 = scores.filter(([a, b]) => a > b).length;
    return { j0: "moi", j1: "lui", vainqueur: s0 > scores.length - s0 ? 0 : 1, fin: "score", scores_sets: scores, coups, points_par_set: 11, sets_gagnants: 2, penalites: [], maj_le: "2026-11-01" };
  };
  // 0-11 ; 11-8 (il menait 8-0) ; 15-14 (je mène toujours d'un point : lui ne voit jamais de balle de match)
  const rec = recordsFaceAFace([duel(["1".repeat(11), "1".repeat(8) + "0".repeat(11), "01".repeat(14) + "0"])], "moi");
  const l = cle => rec.lignes.find(x => x.cle === cle);
  assert.deepEqual(l("sets_arraches").textes, ["0 sur 1", "0 sur 1"]);
  assert.deepEqual(l("matchs_arraches").textes, ["–", "0 sur 1"]);   // (il a eu mes balles de match contre lui, et a perdu)
  assert.deepEqual(l("matchs_envoles").textes, ["0 sur 1", "–"]);    // (j'ai eu des balles de match, et j'ai gagné)
});
