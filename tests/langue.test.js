// (21 décembre) Le système de langue (app/js/langue.js) et le dictionnaire anglais (app/js/textes-en.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { preparerDictionnaire, traduction, ordinal, choisirLangue, LANGUE_DU_TELEPHONE } from "../app/js/langue.js";
import { EN } from "../app/js/textes-en.js";

test("la traduction d'un texte, exact ou avec des trous", () => {
  const d = preparerDictionnaire({ "🎮 Jouer": "🎮 Play", "📅 Match du jour n° {n}": "📅 Match of the day #{n}", "Contre {bot} · un set de {n}": "Against {bot} · one set of {n}" });
  assert.equal(traduction("🎮 Jouer", d), "🎮 Play");
  assert.equal(traduction("  🎮   Jouer\n", d), "🎮 Play", "les espaces de la page ne comptent pas");
  assert.equal(traduction("📅 Match du jour n° 82", d), "📅 Match of the day #82");
  assert.equal(traduction("Contre Rocky 🤖 · un set de 7", d), "Against Rocky 🤖 · one set of 7");
  assert.equal(traduction("Inconnu", d), null);
  assert.equal(traduction("Contre (moi) · un set de 7", d), "Against (moi) · one set of 7", "les parenthèses du texte ne gênent pas");
});

test("le dictionnaire anglais : chaque entrée est utilisable", () => {
  const d = preparerDictionnaire(EN);
  for (const [fr, en] of Object.entries(EN)) {
    assert.ok(en.trim(), `traduction vide : ${fr}`);
    const trousFr = [...fr.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort(), trousEn = [...en.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort();
    assert.deepEqual(trousEn, trousFr, `mêmes trous des deux côtés : ${fr}`);
    if (!trousFr.length) assert.equal(traduction(fr, d), en, `retrouvé : ${fr}`);
  }
  assert.equal(traduction("Sets de 11 points · 2 sets gagnants", d), "Sets of 11 points · first to 2 sets");
});

test("les rangs en français et en anglais", () => {
  assert.deepEqual([1, 2, 3].map(n => ordinal(n, false)), ["1er", "2e", "3e"]);
  assert.deepEqual([1, 2, 3, 4, 11, 12, 13, 21, 22, 101, 111].map(n => ordinal(n, true)), ["1st", "2nd", "3rd", "4th", "11th", "12th", "13th", "21st", "22nd", "101st", "111th"]);
});

test("l'anglais reste caché : seulement avec ?langue=en", () => {
  assert.equal(LANGUE_DU_TELEPHONE, false, "on n'ouvre l'anglais selon le téléphone que quand tout sera traduit");
  assert.equal(choisirLangue("", "en-US"), "fr");
  assert.equal(choisirLangue("?langue=en", "fr-FR"), "en");
  assert.equal(choisirLangue("?langue=fr", "en-US"), "fr");
});
