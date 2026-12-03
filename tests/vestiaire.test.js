import { test } from "node:test";
import assert from "node:assert/strict";
import { GROUPES, porte, avecChoix, partieVisible } from "../app/js/vestiaire-logique.js";
import { MOTIFS_COLORABLES, BRACELETS_COLORABLES } from "../app/js/avatar.js";
import { normaliserProfil, profilParDefaut, remettreAZero, typeObjet } from "../app/js/profil.js";
import { equiper } from "../app/js/ecran-boutique.js";
import { article } from "../app/js/catalogue.js";
import { decorsDe, apercuDecorJeu } from "../app/js/decors-camp.js";

// (3 décembre, demande du porteur du projet) Le Vestiaire en tuiles et en cartes ; le décor de Noël en deux (haut et bas).
const opts = { motifsColorables: MOTIFS_COLORABLES, braceletsColorables: BRACELETS_COLORABLES };

test("les tuiles : la main, les bijoux, le fond, Noël (le tableau de score et la case de jeu)", () => {
  assert.deepEqual(GROUPES.map(g => g.id), ["main", "bijoux", "fond", "noel"]);
  assert.deepEqual(GROUPES[3].parties.map(p => p[0]), ["campScore", "campJeu"]);
  assert.equal(GROUPES.flatMap(g => g.parties).length, 14);
});

test("ce qui se cache : la peau et le vernis avec un gant, le motif et le poignet sur la main nue", () => {
  const gant = { ...profilParDefaut().av, gant: "rouge", gantMotif: "rayures" }, nue = { ...gant, gant: "nu" };
  assert.ok(partieVisible(gant, "gantMotifCouleur", opts) && partieVisible(gant, "poignet", opts) && !partieVisible(gant, "peau", opts));
  assert.ok(!partieVisible(nue, "poignet", opts) && !partieVisible(nue, "gantMotif", opts) && partieVisible(nue, "ongles", opts));
  assert.ok(!partieVisible({ ...gant, gant: "perenoel" }, "gantMotif", opts), "un gant de Noël : tout dessiné");
  assert.ok(!partieVisible({ ...gant, bracelet: "or" }, "braceletCouleur", opts) && partieVisible({ ...gant, bracelet: "cuir" }, "braceletCouleur", opts));
});

test("une carte : la main avec ce choix ; le poignet sur un gant de Noël, assorti ou par-dessus", () => {
  const av = { ...profilParDefaut().av, gant: "rouge" };
  assert.equal(avecChoix(av, "fond", "gazon").fond, "gazon");
  assert.equal(av.fond, "court", "sans toucher à l'avatar");
  const noel = avecChoix(av, "gant", "perenoel");
  assert.equal(noel.poignetSurGant, false);
  assert.ok(porte(noel, "poignet", "assorti") && !porte(noel, "poignet", "rouge"));
  const dessus = avecChoix(noel, "poignet", "bleu");
  assert.ok(porte(dessus, "poignet", "bleu") && !porte(dessus, "poignet", "assorti"));
  assert.ok(porte(av, "poignet", "rouge"), "sur un gant ordinaire : le poignet porté");
});

test("le décor de camp en deux : une fiche ancienne garde son décor en haut et en bas", () => {
  const P = normaliserProfil({ av: { ...profilParDefaut().av, campScore: undefined, campJeu: undefined, camp: "sapins" } });
  const ancien = profilParDefaut(); ancien.av = { symbole: "pierre", camp: "houx" };
  const Q = normaliserProfil(ancien);
  assert.equal(Q.av.campScore, "houx"); assert.equal(Q.av.campJeu, "houx"); assert.ok(!("camp" in Q.av));
  assert.ok(!("camp" in P.av));
  assert.equal(profilParDefaut().av.campScore, "aucun");
  assert.deepEqual(decorsDe({ camp: "neige" }), { score: "neige", jeu: "neige" }, "un adversaire qui n'a pas la nouvelle version");
  assert.deepEqual(decorsDe({ campScore: "houx", campJeu: "nuit" }), { score: "houx", jeu: "nuit" });
  assert.deepEqual(decorsDe(undefined), { score: "aucun", jeu: "aucun" });
  assert.match(apercuDecorJeu("neige", "<svg viewBox=\"0 0 100 100\"></svg>"), /<svg x="55"/);
});

test("un décor acheté se porte en haut et en bas ; la remise à zéro garde un décor acheté, pas un décor de trophée", () => {
  const P = profilParDefaut(), x = article("camp:cadeaux");
  equiper(P, x);
  assert.equal(P.av.campScore, "cadeaux"); assert.equal(P.av.campJeu, "cadeaux");
  assert.equal(typeObjet("campJeu"), "camp"); assert.equal(typeObjet("gant"), "gant");
  P.achats = [x.id]; P.av.campJeu = "bonhomme";
  const N = remettreAZero(P);
  assert.equal(N.av.campScore, "cadeaux"); assert.equal(N.av.campJeu, "aucun");
});
