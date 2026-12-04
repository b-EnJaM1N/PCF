import { test } from "node:test";
import assert from "node:assert/strict";
import { notesDe, rangDe, texteRang, carteDe, RANGS, diversification, noteBareme, BAREMES, avecPreuves, generale, comparer } from "../app/js/carte-logique.js";
import { profilParDefaut, jeuVide } from "../app/js/profil.js";

const note = (P, code) => notesDe(P).find(n => n.code === code).valeur;

test("un nouveau joueur : carte en bois, des tirets, niveau d'entraînement", () => {
  const P = profilParDefaut(), c = carteDe(P);
  assert.equal(c.rarete, "bois");
  assert.equal(c.niveau, 1200); assert.equal(c.typeNiveau, "NIVEAU");
  assert.equal(c.signe, null);
  assert.deepEqual(c.notes.map(n => n.code), ["IMP", "PUN", "POL", "MEN", "FLA", "RÉS", "SGF", "VIC"]);
  assert.ok(c.notes.every(n => n.valeur === "–"), "pas de match contre des joueurs : des tirets");
});

test("les stats de la carte : seulement contre les joueurs, en pourcentages", () => {
  const P = profilParDefaut();
  Object.assign(P, { matchs: 100, victoires: 90 });   // (le total, avec les bots, ne compte pas)
  P.parAdv = { humains: { matchs: 10, victoires: 6, signes: [40, 30, 30], apresVictoire: 50, apresDefaite: 40, devines: 0, lisibles: 0,
    ballesObtenues: 10, ballesConverties: 5, ballesSubies: 8, ballesSauvees: 3, decisifsJoues: 2, decisifsGagnes: 2, flairOccasions: 100, flairPoints: 40, endChaines: 6, endGagnees: 5 },
    bots: jeuVide() };   // (aucun match contre les bots : la carte ne compte que les joueurs)
  assert.equal(note(P, "POL"), "70");              // 40 / 30 / 30
  assert.equal(note(P, "MEN"), "70");              // (5 + 3 + 2) / (10 + 8 + 2) = 50 % : la moyenne (le Mental)
  assert.equal(note(P, "FLA"), "77");              // 40 points sur 100 occasions = 40 % (99), 100 occasions sur 400 : 70 + 29 × 0,25 (3 décembre)
  assert.equal(note(P, "RÉS"), "–", "les égalités pas encore comptées : pas de note");
  assert.equal(note(P, "PUN"), "–", "le Punch aussi a besoin des égalités");
  P.parAdv.humains.egalites = 54;                  // marqués : 56 ; perdus : 40 + 10 - 6 = 44
  assert.equal(note(P, "PUN"), "73");              // 56 sur 154 coups = 36,4 % (87), 154 coups sur 1 000 : 70 + 17 × 0,154 (3 décembre)
  assert.equal(note(P, "RÉS"), "73");              // 54 sur 98 = 55,1 % (90), 98 sur 600 : 70 + 20 × 0,163 (3 décembre)
  assert.equal(avecPreuves(90, 20, 100), 74); assert.equal(avecPreuves(90, 50, 100), 80); assert.equal(avecPreuves(90, 300, 100), 90);
  assert.equal(note(P, "IMP"), "–", "pas encore assez de coups lus");
  assert.equal(diversification([100, 100, 100]), 100);
  assert.equal(diversification([1001, 1000, 999]), 100, "33,3 % partout, au dixième près");
  assert.equal(diversification([101, 100, 99]), 98, "33,7 / 33,3 / 33,0 : pas encore 100");
  assert.equal(diversification([60, 20, 20]), 0);
  // le barème façon FIFA : 50 = le hasard, 99 au repère, 1 autant en dessous
  // les trois paliers : 70 = la moyenne (le hasard), 90 = excellent, 99 = hors norme
  assert.equal(noteBareme(100 / 3, BAREMES.PUN), 70); assert.equal(noteBareme(36, BAREMES.PUN), 90); assert.equal(noteBareme(38.5, BAREMES.PUN), 99); assert.equal(noteBareme(34, BAREMES.PUN), 75);   // (3 décembre : resserré)
  assert.equal(noteBareme(60, BAREMES.PUN), 99); assert.equal(noteBareme(15, BAREMES.PUN), 50); assert.equal(noteBareme(20, BAREMES.RES), 50);   // (24 novembre : le plus bas, 50)
  assert.equal(noteBareme(0, BAREMES.PUN), 50, "jamais moins de 50");
  // l'imprévisibilité (la part de coups devinés) : 1 sur 3 = 90 (choix du porteur du projet), 99 seulement à 20 %
  assert.deepEqual([20, 100 / 3, 45, 50, 60, 70, 90].map(p => noteBareme(p, BAREMES.IMP)), [99, 90, 70, 67, 60, 50, 50]);
});

test("les 10 rangs : on monte en jouant, puis avec le niveau officiel", () => {
  assert.equal(RANGS.length, 10);
  const P = profilParDefaut(), rang = (n = null) => rangDe(P, n).rang.id;
  assert.equal(rang(), "bois");
  P.matchs = 5; assert.equal(rang(), "bronze");
  P.matchs = 15; assert.equal(rang(), "argent");
  P.matchs = 30; assert.equal(rang(), "argent", "l'or demande aussi 3 titres");
  P.tournoisGagnes = 1; assert.equal(rang(), "platine", "un tournoi gagné et 30 matchs");
  P.tournoisGagnes = 50; assert.equal(rang(), "platine", "les tournois contre les bots ne mènent pas plus haut");
  assert.equal(rang(1450), "diamant"); assert.equal(rang(1500), "rubis"); assert.equal(rang(1600), "maitre");
  assert.equal(rang(1750), "grand_maitre"); assert.equal(rang(1900), "legende");
  assert.equal(texteRang(rangDe(profilParDefaut())), "Carte Bois · rang 1 sur 10\nProchain : Bronze, 5 matchs");
  assert.equal(texteRang({ rang: RANGS[3], numero: 4, suivant: RANGS[4] }), "Carte Or · rang 4 sur 10\nProchain : Platine, niveau 1300 ou 1 tournoi + 30 matchs");
  assert.match(texteRang(rangDe(P, 2000)), /Légende · rang 10 sur 10\nTu es au sommet/);
});

test("le niveau officiel remplace le niveau d'entraînement quand il est connu", () => {
  const c = carteDe(profilParDefaut(), { niveauOfficiel: 1264 });
  assert.equal(c.niveau, 1264); assert.equal(c.typeNiveau, "NIVEAU OFFICIEL");
});

test("la note générale : coefficients (Punch ×3 ; Imprévisibilité, Flair, Victoires ×2 ; les autres ×1), une note « – » compte 70", () => {
  const n = v => [["IMP", v[0]], ["PUN", v[1]], ["POL", v[2]], ["MEN", v[3]], ["FLA", v[4]], ["RÉS", v[5]]].map(([code, valeur]) => ({ code, nom: code, valeur: String(valeur) }));
  // (2×70 + 3×88 + 95 + 80 + 2×75 + 72) ÷ 10 = 80,1
  assert.equal(generale(n([70, 88, 95, 80, 75, 72])), 80);
  assert.equal(generale(n([90, 90, 90, 90, "–", "–"])), 84, "(2×90 + 3×90 + 90 + 90 + 2×70 + 70) ÷ 10 = 84");
  assert.equal(generale(n(["–", "–", "–", "–", "–", "–"])), null, "aucun match contre un joueur");
  assert.equal(carteDe(profilParDefaut()).generale, null);
  // la comparaison, vue de A : une note « – » ne compte pour personne
  const r = comparer(n([80, 88, 95, 70, "–", 72]), n([75, 90, 95, 60, 80, 70]));
  assert.deepEqual(r.lignes.map(l => l.mieux), [0, 1, null, 0, null, 0]);
  assert.deepEqual([r.gagnees, r.perdues, r.egalites], [3, 1, 1]);
  assert.deepEqual(r.generales, [generale(n([80, 88, 95, 70, "–", 72])), generale(n([75, 90, 95, 60, 80, 70]))]);
});

test("sans assez de matchs contre des joueurs, la carte compte aussi les bots, de moins en moins (21 novembre)", async () => {
  const { jeuPourCarte, partBots, HUMAINS_POUR_CARTE } = await import("../app/js/carte-logique.js");
  const P = profilParDefaut(), bots = { ...jeuVide(), matchs: 40, signes: [60, 20, 20], egalites: 30 };
  P.parAdv = { humains: jeuVide(), bots };
  assert.equal(partBots(P), 1);
  assert.deepEqual(jeuPourCarte(P).signes, [60, 20, 20], "aucun match contre un joueur : les bots seuls");
  assert.equal(note(P, "POL"), "63", "la Polyvalence d'après les bots : 60 / 20 / 20 (note 50, le plus bas), sur 100 coups (un tiers des preuves) : 70 - 20 / 3");
  P.parAdv.humains = { ...jeuVide(), matchs: HUMAINS_POUR_CARTE / 2, signes: [10, 10, 10], egalites: 4 };
  assert.equal(partBots(P), 0.5);
  assert.deepEqual(jeuPourCarte(P).signes, [40, 20, 20], "à mi-chemin : les bots comptent pour moitié");
  assert.equal(jeuPourCarte(P).egalites, 19);
  P.parAdv.humains.matchs = HUMAINS_POUR_CARTE;
  assert.deepEqual(jeuPourCarte(P).signes, [10, 10, 10], "assez de matchs contre des joueurs : les bots ne comptent plus");
});

test("les Victoires et le Sang-froid (26 novembre) : 0 % = 50, la moyenne = 70, excellent = 90", async () => {
  const { noteBareme, BAREMES } = await import("../app/js/carte-logique.js");
  const { calmeApres2 } = await import("../app/js/profil.js");
  assert.equal(noteBareme(0, BAREMES.VIC), 50); assert.equal(noteBareme(50, BAREMES.VIC), 70); assert.equal(noteBareme(60, BAREMES.VIC), 90); assert.equal(noteBareme(70, BAREMES.VIC), 99);
  assert.equal(noteBareme(50, BAREMES.SGF), 70); assert.equal(noteBareme(56, BAREMES.SGF), 90); assert.equal(noteBareme(44, BAREMES.SGF), 50);   // (3 décembre : resserré)
  assert.equal(noteBareme(55, BAREMES.RES), 90); assert.equal(noteBareme(51, BAREMES.RES), 74); assert.equal(noteBareme(56, BAREMES.MEN), 90); assert.equal(noteBareme(36, BAREMES.FLA), 90);
  // les égalités ignorées : perdu, perdu, gagné (1 sur 1) ; perdu, égalité, perdu, égalité, gagné (2 sur 2) ; perdu, perdu, perdu (2 sur 3)
  const g = x => ({ gagnant: x });
  assert.deepEqual(calmeApres2([g(1), g(1), g(0), g(1), g(null), g(1), g(null), g(0), g(1), g(1), g(1)]), [2, 3]);
  const P = profilParDefaut();
  P.parAdv = { humains: { ...jeuVide(), matchs: 100, victoires: 60, calmeOccasions: 400, calmePoints: 224, egalites: 0 }, bots: jeuVide() };
  const n = Object.fromEntries(carteDe(P).notes.map(x => [x.code, x.valeur]));
  assert.equal(n.VIC, "90", "60 % de victoires sur 100 matchs");
  assert.equal(n.SGF, "90", "56 % après deux points perdus, sur 400 occasions (3 décembre)");
  assert.equal(n.ENT, undefined, "l'Entame n'est plus sur la carte");
});

test("l'entêtement de Mon jeu : le nombre de séries sur le même signe (27 novembre)", async () => {
  const { seriesDe } = await import("../app/js/profil.js");
  assert.equal(seriesDe([0, 0, 2, 2, 2, 1]), 3);
  assert.equal(seriesDe([]), 0);
});

test("le bonus de smash du Flair (3 décembre) : 1 point tous les 2 % au-dessus d'un tiers, au plus ±5, selon le nombre de smashs", async () => {
  const { bonusSmash, SMASHS_FLAIR } = await import("../app/js/carte-logique.js");
  assert.equal(SMASHS_FLAIR, 150);
  assert.equal(bonusSmash(0, 0), 0);
  assert.equal(bonusSmash(50, 150), 0);       // 33,3 % : le hasard
  assert.equal(bonusSmash(105, 300), 1);      // 35 %
  assert.equal(bonusSmash(111, 300), 2);      // 37 %
  assert.equal(bonusSmash(129, 300), 5);      // 43 %
  assert.equal(bonusSmash(150, 300), 5, "au plus +5");
  assert.equal(bonusSmash(69, 300), -5);      // 23 %
  assert.equal(bonusSmash(93, 300), -1);      // 31 %
  assert.equal(bonusSmash(60, 75), 3, "80 % sur 75 smashs : +5 réduit de moitié, arrondi");
  const P = profilParDefaut();
  P.parAdv = { humains: { ...jeuVide(), matchs: 60, victoires: 30, flairOccasions: 400, flairPoints: 144, smashsTentes: 150, smashsReussis: 63 }, bots: jeuVide() };
  const n = Object.fromEntries(carteDe(P).notes.map(x => [x.code, x.valeur]));
  assert.equal(n.FLA, "94", "36 % de Flair (90) + 42 % de smashs gagnants (+4)");
  P.parAdv.humains.flairOccasions = 10;
  assert.equal(Object.fromEntries(carteDe(P).notes.map(x => [x.code, x.valeur])).FLA, "–", "pas de Flair : pas de bonus non plus");
});

// (3 décembre, choix du porteur du projet) les smashs adverses repoussés en duel : un petit bonus d'Imprévisibilité
test("Imprévisibilité : le bonus des smashs repoussés (±3 au plus, complet à 100 smashs encaissés)", async () => {
  const { bonusRepousses } = await import("../app/js/carte-logique.js");
  assert.equal(bonusRepousses(0, 0), 0);
  assert.equal(bonusRepousses(200, 300), 0, "2 sur 3 : le hasard");
  assert.equal(bonusRepousses(75, 100), 3, "75 % : au plus +3");
  assert.equal(bonusRepousses(55, 100), -3, "55 % : au plus −3");
  assert.equal(bonusRepousses(70, 100), 2, "70 % : +1,7 arrondi");
  assert.equal(bonusRepousses(30, 40), 1, "75 % sur 40 smashs : +3 réduit à 40 %");
});

// (3 décembre, choix du porteur du projet) les ouvertures contre les joueurs déjà affrontés : un petit bonus de Flair
test("Flair : le bonus des ouvertures contre les habitués (±3 au plus, complet à 150 ouvertures)", async () => {
  const { bonusOuvertures } = await import("../app/js/carte-logique.js");
  assert.equal(bonusOuvertures(undefined), 0);
  assert.equal(bonusOuvertures([50, 50, 50]), 0, "1 sur 3 : le hasard");
  assert.equal(bonusOuvertures([60, 45, 45]), 3, "40 % : +3");
  assert.equal(bonusOuvertures([30, 60, 60]), -3, "20 % : au plus −3");
  assert.equal(bonusOuvertures([12, 10, 8]), 1, "40 % sur 30 ouvertures : +3 réduit à 20 %");
});

// (3 décembre, demande du porteur du projet) la table des notes : l'inverse des barèmes, note par note
test("table des notes : de 99 à 50, le % qu'il faut ; il redonne la note avec le barème", async () => {
  const { tableDesNotes, COLONNES_TABLE, BAREMES, noteBareme } = await import("../app/js/carte-logique.js");
  const t = tableDesNotes();
  assert.equal(t.length, 50); assert.equal(t[0].note, 99); assert.equal(t.at(-1).note, 50);
  const l90 = t.find(l => l.note === 90);
  assert.equal(l90.pc.PUN, 36); assert.equal(Math.round(l90.pc.IMP * 10) / 10, 33.3); assert.equal(l90.pc.VIC, 60);
  for (const l of t) for (const [c] of COLONNES_TABLE) if (l.pc[c] !== null) assert.equal(noteBareme(l.pc[c], BAREMES[c]), l.note, `${c} ${l.note}`);
});

// (3 décembre, demande du porteur du projet) le détail de chaque note (barème, preuves, bonus) et la table des bonus
test("le détail d'une note retombe sur la note ; la table des bonus donne le bon nombre de points", async () => {
  const { tableDesBonus, bonusSmash, bonusRepousses } = await import("../app/js/carte-logique.js");
  const P = profilParDefaut();
  P.parAdv = { humains: { ...jeuVide(), matchs: 40, victoires: 25, signes: [400, 350, 300], apresVictoire: 500, apresDefaite: 450, egalites: 350,
    devines: 300, lisibles: 1000, flairOccasions: 600, flairPoints: 215, smashsTentes: 150, smashsReussis: 60, ouverturesConnues: [40, 30, 30],
    smashsSubis: 50, smashsRepousses: 37, calmeOccasions: 100, calmePoints: 55 }, bots: jeuVide() };
  for (const n of notesDe(P)) {
    if (!n.detail) continue;
    const fin = n.detail.includes(" = ") ? n.detail.split(" = ").at(-1) : (n.detail.match(/ramenée à (\d+)/) || n.detail.match(/→ (\d+)/))[1];
    assert.equal(fin, n.valeur, `${n.code} : ${n.detail}`);
  }
  const fla = notesDe(P).find(n => n.code === "FLA").detail;
  assert.match(fla, /smashs \+\d · ouvertures \+\d = /);
  // la table : le milieu de chaque fourchette donne bien ce nombre de points (bonus complet)
  for (const l of tableDesBonus()) {
    const [de, a] = l.pc.smash, x = de === null ? a - 0.5 : a === null ? de + 0.5 : (de + a) / 2;
    assert.equal(bonusSmash(x * 3, 300), l.points, `smash ${l.points}`);
    if (l.pc.rep) { const [d2, a2] = l.pc.rep, y = d2 === null ? a2 - 0.5 : a2 === null ? d2 + 0.5 : (d2 + a2) / 2; assert.equal(bonusRepousses(y * 2, 200), l.points, `rep ${l.points}`); }
    else assert.ok(Math.abs(l.points) > 3);
  }
});

test("Sang-froid (4 décembre) : le point après un smash subi, le bonus, les points décisifs", async () => {
  const { bonusApresSmash, notesDe } = await import("../app/js/carte-logique.js");
  const { suivreSmashs, nouvellesStats, suivreCoup, POIDS_DECISIF } = await import("../app/js/stats-match.js");
  const { nouveauMatch, jouerCoup } = await import("../app/js/regles.js");
  assert.equal(bonusApresSmash(0, 0), 0);
  assert.equal(bonusApresSmash(50, 100), 0, "1 sur 2 : le hasard");
  assert.equal(bonusApresSmash(60, 100), 3, "60 % : au plus +3");
  assert.equal(bonusApresSmash(40, 100), -3);
  assert.equal(bonusApresSmash(27, 50), 1, "54 % sur 50 : +2 réduit de moitié");
  // smash gagnant de l'adversaire, égalité (ignorée), point gagné ; puis smash repoussé (pas d'occasion après)
  const st = nouvellesStats();
  suivreSmashs(st, [false, true], 1); suivreSmashs(st, null, null); suivreSmashs(st, null, 0);
  suivreSmashs(st, [false, true], 0); suivreSmashs(st, null, 1);
  assert.deepEqual([st.smashsSubis, st.smashsRepousses, st.apresSmashOcc, st.apresSmashPoints], [2, 1, 1, 1]);
  const G = [0, 1], P = [1, 0];   // Pierre contre Ciseaux, Ciseaux contre Pierre
  // sets de 3 : 2-2 n'est pas un point décisif (choix du porteur du projet)
  const m3 = nouveauMatch({ pointsParSet: 3, setsGagnants: 1 }), s3 = nouvellesStats();
  for (const p of [G, P, G, P, G]) suivreCoup(s3, m3, jouerCoup(m3, ...p));
  assert.equal(s3.pointsDecisifsSet + s3.pointsDecisifsMatch, 0);
  // sets de 7, 1 set gagnant : jusqu'à 9-9, puis 10-9 : point décisif de match, moitié du poids
  const m7 = nouveauMatch({ pointsParSet: 7, setsGagnants: 1 }), s7 = nouvellesStats();
  for (let i = 0; i < 9; i++) { suivreCoup(s7, m7, jouerCoup(m7, ...G)); suivreCoup(s7, m7, jouerCoup(m7, ...P)); }
  suivreCoup(s7, m7, jouerCoup(m7, ...G));
  assert.equal(m7.termine, true);
  assert.deepEqual([s7.pointsDecisifsMatch, s7.pointsDecisifsMatchGagnes, s7.pointsDecisifsPoids, s7.pointsDecisifsPoidsGagnes], [1, 1, 2, 2]);
  // sets de 11, 2 sets gagnants : 1er set à 15-14 perdu (poids 2)
  const m11 = nouveauMatch({ pointsParSet: 11, setsGagnants: 2 }), s11 = nouvellesStats();
  for (let i = 0; i < 14; i++) { suivreCoup(s11, m11, jouerCoup(m11, ...G)); suivreCoup(s11, m11, jouerCoup(m11, ...P)); }
  suivreCoup(s11, m11, jouerCoup(m11, ...P));
  assert.deepEqual([s11.pointsDecisifsSet, s11.pointsDecisifsSetGagnes, s11.pointsDecisifsPoids], [1, 0, POIDS_DECISIF.set]);
  assert.deepEqual(POIDS_DECISIF, { set: 2, match: 4 });
  // dans la note : 40 occasions + 6 (poids), et le bonus
  const P2 = { parAdv: { humains: { matchs: 30, victoires: 15, signes: [10, 10, 10], calmeOccasions: 40, calmePoints: 20, pointsDecisifsPoids: 6, pointsDecisifsPoidsGagnes: 6, apresSmashOcc: 100, apresSmashPoints: 60 } } };
  const sgf = notesDe(P2).find(n => n.code === "SGF");
  assert.match(sgf.detail, /^56,5 %.*après un smash \+3/);
});

test("Des pourcentages qui font toujours 100 (4 décembre)", async () => {
  const { centPourCent } = await import("../app/js/lecture-adversaire.js");
  assert.deepEqual(centPourCent([354, 354, 312]), [35, 35, 30]);
  for (const v of [[354, 354, 312], [1, 1, 1], [2, 1, 0], [7, 13, 29]]) assert.equal(centPourCent(v).reduce((a, b) => a + b, 0), 100);
  assert.deepEqual(centPourCent([1, 1, 1]), [34, 33, 33]);
  assert.deepEqual(centPourCent([0, 0, 0]), [null, null, null]);
});

test("Où je me situe dans la table des bonus (4 décembre)", async () => {
  const { mesBonus } = await import("../app/js/carte-logique.js");
  const P = { parAdv: { humains: { matchs: 30, victoires: 15, signes: [10, 10, 10], smashsTentes: 100, smashsReussis: 40, ouverturesConnues: [10, 10, 10], smashsSubis: 10, smashsRepousses: 5, apresSmashOcc: 0 } } };
  assert.deepEqual(mesBonus(P), { smash: 3, ouv: 0, rep: -3, sgf: null });
  assert.deepEqual(mesBonus({}), {});
});
