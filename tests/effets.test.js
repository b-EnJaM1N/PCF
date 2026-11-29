import { test } from "node:test";
import assert from "node:assert/strict";
import { nouveauFeu, noterFeu, feuDe, niveauFeu, egalitesDeSuite, effetDouble, feuSVG, trembleDe, EGALITES_ETINCELLE, niveauCoeur, coeurDiscret, BPM_COEUR, COEUR_MAX, COEUR_DISCRET_MAX } from "../app/js/effets.js";

test("la main en feu : 4, 6 puis 8 points de suite", () => {
  assert.deepEqual([0, 3, 4, 5, 6, 7, 8, 12].map(niveauFeu), [0, 0, 1, 1, 2, 2, 3, 3]);
  const e = nouveauFeu();
  noterFeu(e, 0); noterFeu(e, null); noterFeu(e, 0); noterFeu(e, 0);
  assert.deepEqual(noterFeu(e, 0), [{ joueur: 0, de: 0, a: 1 }], "4e point (une égalité au milieu ne casse pas la série) : la main fume");
  noterFeu(e, 0);
  assert.deepEqual(noterFeu(e, 0), [{ joueur: 0, de: 1, a: 2 }], "6e point : la flamme");
  noterFeu(e, 0);
  assert.deepEqual(noterFeu(e, 0), [{ joueur: 0, de: 2, a: 3 }], "8e point : en feu");
  assert.equal(feuDe(e, 0), 3); assert.equal(feuDe(e, 1), 0);
});

test("une égalité baisse le feu d'un niveau ; un point perdu l'éteint", () => {
  const e = nouveauFeu();
  for (let i = 0; i < 6; i++) noterFeu(e, 1);
  assert.deepEqual(noterFeu(e, null), [{ joueur: 1, de: 2, a: 1 }], "de la flamme à la fumée");
  noterFeu(e, 1);
  assert.deepEqual(noterFeu(e, 1), [{ joueur: 1, de: 1, a: 2 }], "2 points suffisent pour retrouver la flamme");
  assert.deepEqual(noterFeu(e, null), [{ joueur: 1, de: 2, a: 1 }]);
  assert.deepEqual(noterFeu(e, null), [{ joueur: 1, de: 1, a: 0 }], "de la fumée à rien");
  assert.deepEqual(noterFeu(e, null), [], "sans feu, une égalité ne change rien");
  for (let i = 0; i < 5; i++) noterFeu(e, 0);
  assert.equal(feuDe(e, 0), 1);
  assert.deepEqual(noterFeu(e, 1), [{ joueur: 0, de: 1, a: 0 }], "point perdu : éteint");
  assert.equal(feuDe(null, 0), 0);
});

test("les égalités d'affilée, et le double smash avec le même signe", () => {
  const c = g => ({ gagnant: g });
  assert.equal(egalitesDeSuite([c(0), c(null), c(null)]), 2);
  assert.equal(egalitesDeSuite([c(null), c(1)]), 0);
  assert.equal(egalitesDeSuite([]), 0);
  assert.equal(effetDouble([true, true], 0, 0), "seisme");
  assert.equal(effetDouble([true, true], 2, 2), "vent");
  assert.equal(effetDouble([true, true], 1, 1), "etincelles");
  assert.equal(effetDouble([true, false], 1, 1), null, "un seul smash : rien");
  assert.equal(effetDouble([true, true], 1, 2), null, "signes différents : rien");
});

test("le dessin du feu : rien sans feu, fumée, flamme, en feu, bouffée", () => {
  assert.equal(feuSVG(0), "");
  assert.match(feuSVG(1), /fumee/); assert.doesNotMatch(feuSVG(1), /<animate/);
  assert.match(feuSVG(2), /<animate/); assert.equal((feuSVG(3).match(/<animate/g) || []).length, 4, "en feu : 4 couches de flammes");
  assert.doesNotMatch(feuSVG(2, { anime: false }), /<animate/, "moins d'animations : les flammes immobiles");
  assert.match(feuSVG(2, { id: "h1" }), /url\(#h1-flou\)/, "un filtre par main");
  assert.ok(feuSVG(3).length > feuSVG(2).length, "en feu : plus grand que la flamme");
  assert.match(feuSVG("fin"), /bouffee/);
  assert.doesNotMatch(feuSVG(3), /NaN|undefined/);
});

test("les égalités en chaîne : le tremblement commence à la 2e égalité, l'étincelle à la 4e", () => {
  assert.deepEqual([0, 1, 2, 3, 4, 6].map(trembleDe), [0, 0, 1, 2, 3, 3]);
  assert.equal(EGALITES_ETINCELLE, 4);
});

test("le cœur bat dans un set qui peut finir le match, à partir de 10 partout, de plus en plus vite ; sommet à 14 partout", async () => {
  const { nouveauMatch } = await import("../app/js/regles.js");
  const m = (points, sets = [1, 1], format = {}) => ({ ...nouveauMatch(format), points, sets });
  assert.equal(niveauCoeur(m([10, 10])), 0);                  // pas encore de balle de match
  assert.equal(niveauCoeur(m([11, 10])), 1);
  assert.equal(niveauCoeur(m([10, 11])), 1);                  // pour l'un comme pour l'autre
  assert.equal(niveauCoeur(m([11, 11])), 1);                  // entre deux balles de match, il continue
  assert.equal(niveauCoeur(m([12, 11])), 2);
  assert.equal(niveauCoeur(m([12, 12])), 2);
  assert.equal(niveauCoeur(m([13, 12])), 3);
  assert.equal(niveauCoeur(m([14, 13])), 4);
  assert.equal(niveauCoeur(m([14, 14])), COEUR_MAX);          // le point décisif : le sommet
  assert.equal(niveauCoeur(m([10, 9])), 0);                   // balle de match, mais avant 10 partout
  assert.equal(niveauCoeur(m([11, 10], [1, 0])), 1);          // (29 novembre) 2e set, l'un mène 1 set à 0 : balle de match, ça bat
  assert.equal(niveauCoeur(m([10, 11], [1, 0])), 1);          // … et aussi quand c'est l'autre qui a la balle (de set) : il continue
  assert.equal(niveauCoeur(m([11, 10], [0, 0])), 0);          // 1er set : pas de balle de match, pas ce cœur-là
  assert.equal(niveauCoeur(m([11, 10], [0, 0], { setsGagnants: 1 })), 1);   // match en un set : c'est le set décisif
  assert.equal(niveauCoeur(m([7, 6], [1, 1], { pointsParSet: 7 })), 1);     // sets de 7 : à partir de 6 partout
  assert.equal(niveauCoeur(m([9, 9], [1, 1], { pointsParSet: 7 })), COEUR_MAX);
  assert.equal(niveauCoeur(m([2, 2], [1, 1], { pointsParSet: 3 })), 0);    // sets de 3 : pas de cœur
  assert.equal(niveauCoeur({ ...m([11, 10]), termine: true }), 0);
  assert.equal(niveauCoeur(null), 0);
  for (let n = 1; n < BPM_COEUR.length; n++) assert.ok(BPM_COEUR[n] > BPM_COEUR[n - 1]);   // de plus en plus vite
});

test("le cœur discret des sets qui ne peuvent pas finir le match : à partir de 11 partout, sans dépasser le niveau 3", async () => {
  const { nouveauMatch } = await import("../app/js/regles.js");
  const m = (points, sets = [0, 0], format = {}) => ({ ...nouveauMatch(format), points, sets });
  assert.equal(coeurDiscret(m([10, 10])), 0);
  assert.equal(coeurDiscret(m([11, 10])), 0);                 // balle de set, mais avant 11 partout
  assert.equal(coeurDiscret(m([11, 11])), 1);
  assert.equal(coeurDiscret(m([12, 11])), 1);
  assert.equal(coeurDiscret(m([12, 12])), 2);
  assert.equal(coeurDiscret(m([13, 13])), 3);
  assert.equal(coeurDiscret(m([14, 14])), COEUR_DISCRET_MAX);  // jamais plus
  assert.equal(coeurDiscret(m([7, 7], [0, 0], { pointsParSet: 7 })), 1);   // sets de 7 : à partir de 7 partout
  assert.equal(coeurDiscret(m([11, 11], [1, 0])), 0);         // ce set peut finir le match : c'est le vrai cœur
  assert.equal(coeurDiscret(m([2, 2], [0, 0], { pointsParSet: 3 })), 0);
  assert.equal(coeurDiscret(null), 0);
});
