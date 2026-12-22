// Le Challenge de Noël (28 novembre, barème du porteur du projet ; construit le 4 décembre) : les dates, le barème (le même que le
// serveur), le détail de mes points, la bague du Champion de Noël.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { datesChallenge, etatChallenge, challengeOuvert, POINTS, BAREME, detailPoints, totalDetail, rangTexte, EXEMPLE } from "../app/js/challenge-logique.js";
import { TITRES } from "../app/js/profil.js";
import { BAGUES } from "../app/js/avatar.js";
import { bagueSVG, chatonPereNoel } from "../app/js/bijoux.js";

test("du 20 décembre au 6 janvier, à cheval sur deux années", () => {
  assert.deepEqual(datesChallenge("2026-12-04"), { debut: "2026-12-20", fin: "2027-01-06" });
  assert.deepEqual(datesChallenge("2027-01-03"), { debut: "2026-12-20", fin: "2027-01-06" });
  assert.equal(etatChallenge("2026-12-14"), "avant");
  assert.equal(etatChallenge("2026-12-19"), "avant");
  assert.equal(etatChallenge("2026-12-20"), "en_cours");
  assert.equal(etatChallenge("2027-01-06"), "en_cours");
  assert.equal(etatChallenge("2027-01-07"), "fini");
  assert.equal(etatChallenge("2027-06-01"), "fini", "le classement final reste visible jusqu'au prochain");
  assert.ok(challengeOuvert("2026-12-31") && !challengeOuvert("2026-12-01"));
});

test("le barème de l'appli est celui du serveur (étape 96)", () => {
  const sql = readFileSync(new URL("../supabase/etape-96-challenge-noel.sql", import.meta.url), "utf8");
  assert.ok(sql.includes(`then ${POINTS.victoire} + case when bonus then ${POINTS.meilleur} else 0 end else ${POINTS.defaite} end`));
  assert.ok(sql.includes(`k <= ${POINTS.duelsParJour}`));
  assert.ok(sql.includes(`${POINTS.caseAvent} * coalesce(cc.n, 0) + ${POINTS.jourJoue} * coalesce(jj.n, 0) + ${POINTS.mdjGagne} * coalesce(mm.g, 0) + coalesce(mm.p, 0)`));
  assert.equal(POINTS.mdjPerdu, 1);
  assert.ok(sql.includes(`${POINTS.journeeComplete} * coalesce(co.n, 0)`));
  const sql98 = readFileSync(new URL("../supabase/etape-98-challenge-20-decembre.sql", import.meta.url), "utf8");
  assert.ok(sql98.includes("interval '17 days'") && sql98.includes("12, 20)"), "du 20 décembre au 6 janvier (étape 98)");
  assert.equal(BAREME.length, 5);
  // (22 décembre, étape 102) le bonus : au moins 100 points de niveau officiel de plus que moi avant le match
  const sql102 = readFileSync(new URL("../supabase/etape-102-challenge-bonus-ecart.sql", import.meta.url), "utf8");
  assert.ok(sql102.includes(`du.classement_avant[2] >= du.classement_avant[1] + ${POINTS.ecartMeilleur}`));
  assert.ok(sql102.includes(`du.classement_avant[1] >= du.classement_avant[2] + ${POINTS.ecartMeilleur}`));
  assert.ok(sql102.includes(`then ${POINTS.victoire} + case when bonus then ${POINTS.meilleur} else 0 end else ${POINTS.defaite} end`));
  assert.ok(sql102.includes("a.via = 'jour'"), "la case du jour seulement (étape 99) reste");
  assert.match(BAREME[0][1], /supérieur d'au moins 100 points/);
});

test("le détail de mes points : une ligne par famille, et leur total fait mes points", () => {
  const m = EXEMPLE.moi;
  assert.equal(totalDetail(m), m.points);
  assert.deepEqual(detailPoints(m), [
    "⚔️ Duels : 30 pts (6 duels, 4 victoires)",
    "🎄 Cases de l'Avent : 12 pts (3 cases)",
    "🗓️ Jours joués : 10 pts (5 jours)",
    "📅 Match du jour : 7 pts (3 matchs, 2 gagnés)",
  ]);
  assert.deepEqual(detailPoints({ pts_duels: 0, duels: 0, victoires: 0, cases: 1, jours: 1, mdj_gagnes: 1, mdj_perdus: 0, completes: 1 }),
    ["🎄 Cases de l'Avent : 4 pts (1 case)", "🗓️ Jours joués : 2 pts (1 jour)", "📅 Match du jour : 3 pts (1 match, 1 gagné)", "⭐ Journées complètes : 5 pts (1 journée)"]);
  assert.deepEqual(detailPoints(null), []);
  assert.equal(rangTexte(1), "1er"); assert.equal(rangTexte(3), "3e");
});

test("le Champion de Noël gagne la bague (toute l'année) et le décor Nuit étoilée", () => {
  const t = TITRES.find(x => x.id === "champion_noel");
  assert.deepEqual(t.objet, ["camp", "nuit"]);
  assert.deepEqual(t.objet2, ["bague", "perenoel"]);
  assert.ok(BAGUES.perenoel);
  const s = bagueSVG(BAGUES.perenoel[3], 0, 0);
  assert.ok(s.includes("#C4142B"), "le médaillon rouge");
  const a = chatonPereNoel(10, 10, 5), b = chatonPereNoel(10, 10, 5);
  assert.notEqual(a.match(/id="([^"]+)"/)[1], b.match(/id="([^"]+)"/)[1], "des dégradés à noms uniques (plusieurs bagues sur la page)");
});
