import { test } from "node:test";
import assert from "node:assert/strict";
import { histoireDuMatch, chiffreDuMatch, citationDuMatch, cleDuMatch, TITRES } from "../app/js/une-logique.js";
import { nouveauMatch, jouerCoup, PIERRE, CISEAUX } from "../app/js/regles.js";
import { nouvellesStats, suivreCoup } from "../app/js/stats-match.js";

// Joue une suite de points : "a" pour moi, "b" pour l'adversaire, "e" égalité.
function jouer(suite, format = { pointsParSet: 7, setsGagnants: 2 }) {
  const m = nouveauMatch(format), st = nouvellesStats();
  for (const c of suite) {
    const e = c === "a" ? jouerCoup(m, PIERRE, CISEAUX) : c === "b" ? jouerCoup(m, CISEAUX, PIERRE) : jouerCoup(m, PIERRE, PIERRE);
    suivreCoup(st, m, e);
  }
  return { m, st };
}
const moi = { nom: "Zoé", surnom: "Le Roc du Grand Nord", genre: "f" }, adv = { nom: "Rocky" };

test("une victoire écrasante : Fanny", () => {
  const { m, st } = jouer("aaaaaaa" + "aaaaaaa");
  const h = histoireDuMatch(m, st, moi, adv, {}, () => 0);
  assert.equal(h.titre, "ROCKY EMBRASSE FANNY");
  assert.equal(h.chapo, "Zoé s'impose 2 sets à 0 face à Rocky (7–0, 7–0).", "sans les surnoms");
  assert.deepEqual(h.chiffre, { valeur: 14, legende: "points d'affilée" });
});

test("une remontada, une finale gagnée ou perdue", () => {
  const r = jouer("bbbbbbb" + "aaaaaaa" + "ababababababaa");
  assert.equal(histoireDuMatch(r.m, r.st, moi, adv, {}, () => 0).titre, "LA REMONTADA DE ZOÉ");
  assert.equal(histoireDuMatch(r.m, r.st, moi, adv, { finale: true }, () => 0).titre, "ZOÉ SACRÉE !");
  const p = jouer("bbbbbba" + "bbbbbba");
  assert.equal(histoireDuMatch(p.m, p.st, { ...moi, genre: "m" }, adv, { finale: true }, () => 0).titre, "ZOÉ TOMBÉ EN FINALE");
  assert.equal(histoireDuMatch(p.m, p.st, moi, adv, {}, () => 0).titre, "SOIRÉE NOIRE POUR ZOÉ");
});

test("revenir d'une balle de match", () => {
  const r = jouer("bbbbbbb" + "bbbbbb" + "aaaaaaaa" + "aaaaaaa");
  assert.equal(histoireDuMatch(r.m, r.st, moi, adv, {}, () => 0).titre, "ZOÉ REVIENT D'ENTRE LES MORTS");
  assert.deepEqual(chiffreDuMatch(r.m, r.st), { valeur: 6, legende: "balles de match sauvées" });
});

test("match en un set : le score du set dans le chapô", () => {
  const { m, st } = jouer("aabba", { pointsParSet: 3, setsGagnants: 1 });
  assert.equal(histoireDuMatch(m, st, moi, adv).chapo, "Zoé s'impose 3–2 face à Rocky.");
});

test("la phrase du match : la commentatrice d'abord", () => {
  const c = [{ role: "commentatrice", texte: "Propre. Net. Sans bavure." }, { role: "commentateur", texte: "Masterclass !" }];
  assert.deepEqual(citationDuMatch(c), { texte: "Propre. Net. Sans bavure.", auteur: "Monique Latour" });
  assert.equal(citationDuMatch([c[1]]).auteur, "Roland Pignon");
  assert.equal(citationDuMatch([]), null);
});

test("un défi avec enjeu : La Une dit qui s'y colle", () => {
  const { m, st } = jouer("aaaaaaa" + "aaaaaaa");
  const h = histoireDuMatch(m, st, moi, adv, { enjeu: "Le perdant paie les pizzas" });
  assert.match(h.chapo, /L'enjeu était « Le perdant paie les pizzas » : c'est Rocky qui s'y colle !$/);
  const q = histoireDuMatch(m, st, moi, adv, { enjeu: "Qui fait la vaisselle ce soir ?" });
  assert.match(q.chapo, /« Qui fait la vaisselle ce soir » : c'est Rocky/);
  // le gros titre, c'est l'enjeu (10 novembre)
  assert.equal(h.titre, "ROCKY PAIE LES PIZZAS");
  assert.equal(q.titre, "ROCKY FAIT LA VAISSELLE CE SOIR");
  assert.equal(histoireDuMatch(m, st, moi, adv, { enjeu: "Le gagnant choisit le film" }).titre, "ZOÉ CHOISIT LE FILM");
  assert.equal(histoireDuMatch(m, st, moi, adv).titre.includes("PIZZAS"), false, "sans enjeu : les titres habituels");
});

test("le titre d'un enjeu, quelle que soit sa forme", async () => {
  const { titreEnjeu } = await import("../app/js/une-logique.js");
  const t = e => titreEnjeu(e, "BENJA-MAIN", "LE CHIROMANCIEN");
  assert.equal(t("Qui sort les poubelles ?"), "BENJA-MAIN SORT LES POUBELLES");
  assert.equal(t("Sortir les poubelles"), "BENJA-MAIN DOIT SORTIR LES POUBELLES");
  assert.equal(t("sortir les poubelles !"), "BENJA-MAIN DOIT SORTIR LES POUBELLES");
  assert.equal(t("Le perdant dort sur le canapé"), "BENJA-MAIN DORT SUR LE CANAPÉ");
  assert.equal(t("La perdante paie le café"), "BENJA-MAIN PAIE LE CAFÉ");
  assert.equal(t("Celui qui perd fait les courses"), "BENJA-MAIN FAIT LES COURSES");
  assert.equal(t("Le gagnant choisit le film"), "LE CHIROMANCIEN CHOISIT LE FILM");
  assert.equal(t("Se lever en premier demain"), "BENJA-MAIN DOIT SE LEVER EN PREMIER DEMAIN");
  assert.equal(t("Les poubelles"), "BENJA-MAIN S'Y COLLE : « LES POUBELLES »");
  assert.equal(t(""), null);
});

test("La Une : « face au Chiromancien », « la remontada du Chiromancien »", async () => {
  const { devant } = await import("../app/js/une-logique.js");
  assert.equal(devant("à", "Le Chiromancien"), "au Chiromancien");
  assert.equal(devant("à", "Les Bleus"), "aux Bleus");
  assert.equal(devant("DE", "LE CHIROMANCIEN"), "DU CHIROMANCIEN");
  assert.equal(devant("À", "LE CHIROMANCIEN"), "AU CHIROMANCIEN");
  assert.equal(devant("à", "Rocky"), "à Rocky");
  assert.equal(devant("à", "La Mante"), "à La Mante");
  assert.equal(devant("de", "Lena"), "de Lena");
});

// (5 décembre) le lot de la Une : les titres par situation, la clé du match, la phrase la plus marquante
test("La Une : la bonne situation, et des titres sans pseudo", () => {
  const titres = (suite, opts = {}, format) => { const r = jouer(suite, format); return new Set(Array.from({ length: 40 }, (_, i) => histoireDuMatch(r.m, r.st, moi, adv, opts, () => (i % 10) / 10).titre)); };
  const fin7 = "abababababab";   // 6-6, puis…
  const combat = titres("abaaaaaa" + "babbbbbb" + fin7 + "aa");   // 7-1, 1-7, puis le set décisif gagné 8-6 (aux prolongations)
  assert.ok([...combat].some(t => ["ABSOLUMENT GÉANTS", "TITANESQUE", "CHIFOUSPHÉRIQUE", "IRRESPIRABLE"].includes(t)), [...combat].join(" / "));
  const large = titres("abaaaaaa" + "abaaaaaa");   // 7-1, 7-1
  assert.ok(large.has("LES MAINS DANS LES POCHES") && large.has("ZOÉ ÉCRASE ROCKY"));
  const lecon = titres("babbbbbb" + "babbbbbb");
  assert.ok(lecon.has("PÂLE MENOTTE") && lecon.has("SOIRÉE NOIRE POUR ZOÉ"));
  assert.ok(titres("abaaaaaa" + "abaaaaaa", { outsider: true }).has("DAVID A BATTU GOLIATH"));
  const f = { X: "ZOÉ", Y: "ROCKY", e: m => `${m}E`, de: n => `DE ${n}`, a: n => `À ${n}` };
  assert.ok(TITRES.sauvees(f).includes("ZOÉ, LA MIRACULÉE") && TITRES.eteint(f).includes("ZOÉ S'EST ÉTEINTE") && TITRES.defaite(f).includes("ZOÉ BATTUE PAR ROCKY"));
  for (const [k, fn] of Object.entries(TITRES)) assert.ok(fn(f).length >= 1, k);
});

test("La Une : la clé du match, la stat qui a fait la différence", () => {
  const r = jouer("aaaaaaa" + "aaaaaaa");
  assert.deepEqual(cleDuMatch(r.m), { valeurs: [12, 0], legende: "réflexes adverses lus et punis" }, "toujours Pierre contre Ciseaux : lu et puni");
  const serre = jouer("abababababab" + "aa" + "babababababa" + "aa");
  assert.deepEqual(cleDuMatch(serre.m), { valeurs: [4, 0], legende: "points gagnés à 6 partout et plus" }, "le match s'est gagné dans les fins de set");
  assert.equal(cleDuMatch(jouer("ab").m), null, "match pas fini : rien");
});

test("La Une : la phrase de Monique dite au moment le plus fort", () => {
  const c = [{ role: "commentatrice", texte: "Sauvée, et avec le sourire.", poids: 4 }, { role: "commentatrice", texte: "Bon match.", poids: 1 }];
  assert.equal(citationDuMatch(c).texte, "Sauvée, et avec le sourire.");
  assert.equal(citationDuMatch([{ role: "commentatrice", texte: "A" }, { role: "commentatrice", texte: "B" }]).texte, "B", "à égalité : la plus récente");
});
