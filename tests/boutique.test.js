import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ARTICLES, RARETES, articleDe, possede, prixRemise, GESTES, CELEBRATIONS, CADRES, ROUTINES } from "../app/js/catalogue.js";
import { FONDS, GANTS, POIGNETS, MOTIFS_GANT, BAGUES, BRACELETS, avatarSVG } from "../app/js/avatar.js";
import { CRIS } from "../app/js/celebrations.js";
import { DECORS_CAMP } from "../app/js/decors-camp.js";
import { profilParDefaut, normaliserProfil, estVerrouille, remettreAZero } from "../app/js/profil.js";

test("les prix de l'appli et du serveur correspondent", () => {
  // le catalogue le plus récent du serveur (étape 97, qui remplace ceux des étapes 17, 47, 61, 62, 64, 72, 77, 78 et 93)
  const sql = readFileSync(new URL("../supabase/etape-97-grands-motifs.sql", import.meta.url), "utf8");
  const serveur = new Map([...sql.matchAll(/\('([a-zA-Z]+:[a-z_]+)', (\d+)\)/g)].map(m => [m[1], +m[2]]));
  assert.equal(serveur.size, ARTICLES.length);
  for (const x of ARTICLES) assert.equal(serveur.get(x.id), x.prix, x.id);
  assert.deepEqual(Object.values(RARETES).map(r => r.prix), [300, 800, 2000, 5000]);
});

test("chaque article existe vraiment dans l'appli", () => {
  const tables = { gant: GANTS, gantMotif: MOTIFS_GANT, fond: FONDS, poignet: POIGNETS, bague: BAGUES, bracelet: BRACELETS, geste: GESTES, celebration: CELEBRATIONS, cadre: CADRES, routine: ROUTINES, camp: DECORS_CAMP };
  for (const x of ARTICLES) {
    if (x.type === "cri") assert.ok(CRIS.find(c => c.id === x.cle && c.boutique), x.id);
    else assert.ok(tables[x.type][x.cle], x.id);
  }
  for (const x of ARTICLES.filter(y => y.categorie === "avatar")) assert.match(avatarSVG({ ...profilParDefaut().av, [x.type]: x.cle }), /<svg/, x.id);
  for (const g of Object.values(GESTES)) assert.match(avatarSVG({ ...profilParDefaut().av, symbole: g.symbole }), /<svg/);
  assert.ok(CRIS.find(c => c.t === "C'est qui le patron ?!"));
});

test("un article de la boutique est verrouillé tant qu'il n'est pas acheté", () => {
  const P = profilParDefaut();
  assert.ok(estVerrouille(P, "gant", "rose"));
  assert.ok(estVerrouille(P, "gant", "rouge") && !estVerrouille(P, "gant", "nu") && !estVerrouille(P, "gant", "debutant"), "avant le premier match : le gant du débutant ou la main nue");
  P.matchs = 1;
  assert.ok(!estVerrouille(P, "gant", "rouge"), "les couleurs de base restent libres (après le premier match)");
  assert.ok(!possede(P, "cri", "qui_le_patron") && possede(P, "cri", "vamos"));
  P.achats = ["gant:rose", "geste:uppercut"];
  assert.ok(!estVerrouille(P, "gant", "rose") && possede(P, "geste", "uppercut"));
  assert.equal(articleDe("fond", "galaxie").prix, 5000);
  assert.equal(prixRemise(800), 560);
  assert.equal(prixRemise(2000), 1400);
});

test("la fiche garde les achats et les choix, même après une remise à zéro", () => {
  const P = normaliserProfil({ achats: ["gant:rose", "celebration:or"], geste: "inconnu", celebration: "or", cadre: "or" });
  assert.equal(P.geste, "poing"); assert.equal(P.celebration, "or"); assert.equal(P.cadre, "or");
  P.av.gant = "rose";
  const N = remettreAZero(P);
  assert.deepEqual(N.achats, ["gant:rose", "celebration:or"]);
  assert.equal(N.av.gant, "rose", "un article acheté reste équipé");
  assert.equal(N.celebration, "or");
});

test("nouveaux gestes : trois à la boutique, deux gagnés avec un trophée", () => {
  const P = profilParDefaut();
  for (const g of ["coeur", "salut_militaire", "micro"]) { assert.ok(articleDe("geste", g), g); assert.ok(estVerrouille(P, "geste", g), g); }
  for (const g of ["check", "non_non"]) { assert.equal(articleDe("geste", g), null, g); assert.ok(estVerrouille(P, "geste", g), `${g} : verrouillé sans le trophée`); }
  P.titres = { gentleman: 1, phenix: 1 };
  assert.ok(!estVerrouille(P, "geste", "check") && !estVerrouille(P, "geste", "non_non"));
  assert.ok(!estVerrouille(P, "geste", "poing"), "le poing serré reste libre");
});

test("main nue : toutes les peaux et les petits accessoires simples sont gratuits (les bijoux de la boutique et des trophées à part), et se dessinent", async () => {
  const { PEAUX, ONGLES, BRACELETS, BAGUES } = await import("../app/js/avatar.js");
  const P = profilParDefaut();
  assert.equal(P.av.gant, "debutant", "un nouveau joueur commence avec le gant du débutant (27 novembre)");
  P.av.gant = "nu";
  for (const [type, table] of [["peau", PEAUX], ["ongles", ONGLES], ["bracelet", BRACELETS], ["bague", BAGUES]])
    for (const k of Object.keys(table).filter(k => !articleDe(type, k) && !["capitaine", "champion", "perenoel"].includes(k))) { assert.ok(!estVerrouille(P, type, k), `${type} ${k} : gratuit`); assert.equal(articleDe(type, k), null, `${type} ${k} : pas à la boutique`); }
  for (const symbole of ["pierre", "feuille", "ciseaux", "index", "pouce", "dos", "ciseaux-dos", "feuille-dos"]) {
    const svg = avatarSVG({ ...P.av, symbole, peau: "brune", ongles: "rouge", bracelet: "perles", bague: "rubis" });
    // (27 décembre : les trois signes, de face ou de dos, sont des photos teintées à la couleur de peau ; les autres gestes, dessinés)
    if (["index", "pouce"].includes(symbole)) assert.match(svg, /#7A4A2A/, `${symbole} : la peau`);
    else assert.match(svg, /href="mains\/homme-(pierre|feuille|ciseaux)\.webp"[^>]*filter=/, `${symbole} : la photo, teintée`);
    assert.match(svg, /#C2183A/, `${symbole} : la bague`);
  }
  assert.match(avatarSVG({ ...P.av, symbole: "ciseaux-dos", genre: "f" }), /mains\/femme-ciseaux\.webp/, "une main de femme pour une joueuse");
  // (27 décembre) les lames tordues : la photo reste, avec un pansement sur un doigt levé ; la fissure devient une plaie légère
  const tordu = avatarSVG({ ...P.av, symbole: "ciseaux-dos", degats: { tordu: 2 } });
  assert.match(tordu, /mains\/homme-ciseaux\.webp/, "les lames tordues : toujours la photo");
  assert.equal((tordu.match(/fill="#F1CF9E"/g) || []).length, 2, "un pansement sur chacun des deux doigts au 2e smash");
  assert.match(avatarSVG({ ...P.av, symbole: "dos", degats: { tordu: 1 } }), /mains\/homme-pierre\.webp/, "le poing reste en photo");
  const fissure = avatarSVG({ ...P.av, symbole: "dos", degats: { fissure: 1 } });
  assert.match(fissure, /feTurbulence/, "une plaie légère sur la photo");
  assert.doesNotMatch(fissure, /rgba\(30,15,10,\.45\)/, "pas de creux de fissure sur la photo");
  assert.equal(normaliserProfil({ genre: "f", av: { gant: "nu" } }).av.genre, "f", "le genre du joueur suit dans son avatar");
  assert.match(avatarSVG({ ...P.av, symbole: "feuille", ongles: "rouge" }), /#D7263D/, "le vernis sur la main nue");
  assert.doesNotMatch(avatarSVG({ ...P.av, gant: "blanc", symbole: "feuille", ongles: "rouge" }), /#D7263D/, "pas de vernis sur un gant");
});
