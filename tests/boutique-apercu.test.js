import { test } from "node:test";
import assert from "node:assert/strict";
import { apercu, equiper } from "../app/js/ecran-boutique.js";
import { avatarSVG } from "../app/js/avatar.js";
import { profilParDefaut } from "../app/js/profil.js";

// (16 novembre, remarque du porteur du projet : dans la boutique, les gants de couleur montraient le motif qu'il portait, vache)
test("l'aperçu d'un gant de couleur le montre uni, sans le motif qu'on porte ; un motif garde la couleur de son gant", () => {
  const av = { ...profilParDefaut().av, gant: "noir", gantMotif: "vache" }, n = s => s.replace(/av\d+/g, "av");
  assert.equal(n(apercu({ categorie: "avatar", type: "gant", cle: "rose" }, av)), n(avatarSVG({ ...av, gant: "rose", gantMotif: "uni" })));
  assert.equal(n(apercu({ categorie: "avatar", type: "gantMotif", cle: "damier" }, av)), n(avatarSVG({ ...av, gantMotif: "damier" })));
});

test("équiper un gant de couleur retire le motif de gant ; équiper un motif garde la couleur", () => {
  const P = { ...profilParDefaut(), av: { ...profilParDefaut().av, gant: "noir", gantMotif: "vache" } };
  equiper(P, { categorie: "avatar", type: "gantMotif", cle: "damier" });
  assert.deepEqual([P.av.gant, P.av.gantMotif], ["noir", "damier"]);
  equiper(P, { categorie: "avatar", type: "gant", cle: "rose" });
  assert.deepEqual([P.av.gant, P.av.gantMotif], ["rose", "uni"]);
  equiper(P, { categorie: "cri", type: "cri", cle: "ole" });
  assert.equal(P.cri, "ole");
});

// (7 décembre, remarque du porteur du projet : avec un gant de Noël, l'aperçu du « Gant carbone » montrait le gant de Noël)
test("un motif de gant s'affiche et se met sur un gant blanc quand on porte un gant de Noël ou la main nue", () => {
  const n = s => s.replace(/av\d+/g, "av");
  for (const gant of ["pullsapin", "perenoel", "nu"]) {
    const av = { ...profilParDefaut().av, gant, gantMotif: "uni" };
    assert.equal(n(apercu({ categorie: "avatar", type: "gantMotif", cle: "carbone" }, av)), n(avatarSVG({ ...av, gant: "blanc", gantMotif: "carbone" })));
    const P = { ...profilParDefaut(), av: { ...av } };
    equiper(P, { categorie: "avatar", type: "gantMotif", cle: "camouflage" });
    assert.deepEqual([P.av.gant, P.av.gantMotif], ["blanc", "camouflage"]);
  }
});

// (7 décembre, demande du porteur du projet : les bijoux de près, et sur la main en touchant l'image)
test("un bijou se montre en gros plan (et la main entière à côté) ; un poignet se voit sur un gant de Noël", async () => {
  const { estBijou, apercuBijou, grosPlan, zoneBijou } = await import("../app/js/ecran-boutique.js");
  assert.ok(estBijou({ categorie: "avatar", type: "bracelet", cle: "montre" }));
  assert.ok(estBijou({ categorie: "avatar", type: "bague", cle: "symbole" }));
  assert.ok(!estBijou({ categorie: "avatar", type: "gantMotif", cle: "carbone" }));
  assert.match(grosPlan('<svg viewBox="0 0 100 100">', [50, 79, 38]), /viewBox="31 60 38 38"/);
  const av = { ...profilParDefaut().av, gant: "pullsapin", poignetSurGant: false, bracelet: "montre" };
  const h = apercuBijou({ categorie: "avatar", type: "poignet", cle: "tricolore" }, av);
  assert.match(h, /bijou-pres/); assert.match(h, /bijou-main/);
  const n = s => s.replace(/av\d+/g, "av");
  assert.equal(n(apercu({ categorie: "avatar", type: "poignet", cle: "tricolore" }, av)), n(avatarSVG({ ...av, poignet: "tricolore", poignetSurGant: true })));
  assert.equal(zoneBijou("bague", { symbole: "ciseaux" }).length, 3);
  const P = { ...profilParDefaut(), av: { ...av } };
  equiper(P, { categorie: "avatar", type: "poignet", cle: "tricolore" });
  assert.deepEqual([P.av.poignet, P.av.poignetSurGant], ["tricolore", true]);
});

// (7 décembre, demande du porteur du projet : des sous-catégories dans la Main)
test("la Main de la boutique se range en sous-catégories, dans l'ordre de la main, sans onglet vide", async () => {
  const { SOUS_CATEGORIES, sousCategoriesPresentes } = await import("../app/js/ecran-boutique.js");
  const { ARTICLES } = await import("../app/js/catalogue.js");
  const main = ARTICLES.filter(x => x.categorie === "avatar");
  const { sousCategorie } = await import("../app/js/catalogue.js");
  for (const d of [new Date(2026, 11, 13), new Date(2027, 0, 15)])
    assert.ok(main.every(x => SOUS_CATEGORIES.some(([t]) => t === sousCategorie(x, d))), "chaque article de la Main a sa sous-catégorie");
  assert.deepEqual(sousCategoriesPresentes([{ type: "bague" }, { type: "gant" }]).map(([t]) => t), ["gant", "bague"]);
});

// (12 décembre, demande du porteur du projet) Les gants à grand motif : « Nouveau » pendant 15 jours, puis « Grands motifs ».
test("les nouveautés de la boutique : l'onglet « Nouveau » pendant 15 jours, puis leur sous-catégorie", async () => {
  const { articleDe, estNouveau, sousCategorie } = await import("../app/js/catalogue.js");
  const chat = articleDe("gantMotif", "grand_chat"), vache = articleDe("gantMotif", "vache"), damier = articleDe("gantMotif", "damier");
  assert.equal(estNouveau(chat, new Date(2026, 11, 27, 23)), true);
  assert.equal(sousCategorie(chat, new Date(2026, 11, 13)), "nouveau");
  assert.equal(sousCategorie(chat, new Date(2026, 11, 28)), "grandMotif");
  assert.equal(estNouveau(damier, new Date(2026, 11, 13)), false);
  assert.deepEqual([sousCategorie(vache), sousCategorie(damier)], ["pelage", "gantMotif"]);
});
