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
    const trousFr = [...fr.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort(), trousEn = [...en.matchAll(/\{(\w+)(?:\|[^}]*)?\}/g)].map(m => m[1]).sort();
    assert.deepEqual(trousEn, trousFr, `mêmes trous des deux côtés : ${fr}`);
    if (!trousFr.length) assert.equal(traduction(fr, d), en, `retrouvé : ${fr}`);
  }
  assert.equal(traduction("Sets de 11 points · 2 sets gagnants", d), "Sets of 11 points · first to 2 sets");
});

test("les phrases variables, imbriquées, et les pluriels anglais", () => {
  const d = preparerDictionnaire(EN);
  assert.equal(traduction("Pierre bat Ciseaux", d), "Rock beats Scissors");
  assert.equal(traduction("Tic-Tac ne joue jamais deux fois de suite le même signe (3 fois sur 5)", d), "Tic-Tac never plays the same sign twice in a row (3 times out of 5)");
  assert.equal(traduction("Ton bilan contre les bots : 0 victoire, 1 défaite", d), "Your record against the bots: 0 wins, 1 loss");
  assert.equal(traduction("Ton bilan contre les bots : 2 victoires, 3 défaites", d), "Your record against the bots: 2 wins, 3 losses");
  assert.equal(traduction("3 fois sur 7", d), "3 times out of 7");
  assert.equal(traduction("4 sur 5", d), "4 out of 5", "le modèle le moins précis reste possible");
});

test("les rangs en français et en anglais", () => {
  assert.deepEqual([1, 2, 3].map(n => ordinal(n, false)), ["1er", "2e", "3e"]);
  assert.deepEqual([1, 2, 3, 4, 11, 12, 13, 21, 22, 101, 111].map(n => ordinal(n, true)), ["1st", "2nd", "3rd", "4th", "11th", "12th", "13th", "21st", "22nd", "101st", "111th"]);
});

test("la langue suit celle du téléphone (sortie de l'anglais, 24 décembre) ; ?langue= la choisit", () => {
  assert.equal(LANGUE_DU_TELEPHONE, true);
  assert.equal(choisirLangue("", "en-US"), "en");
  assert.equal(choisirLangue("", "hi-IN"), "en", "toute autre langue que le français : en anglais");
  assert.equal(choisirLangue("", "fr-FR"), "fr");
  assert.equal(choisirLangue("", "fr-CA"), "fr");
  assert.equal(choisirLangue("?langue=en", "fr-FR"), "en");
  assert.equal(choisirLangue("?langue=fr", "en-US"), "fr");
});

test("les bots en anglais : chaque bot a son nom, son style, sa description et sa spécialité", async () => {
  const { BOTS, AUTRES_BOTS, BOTS_NOEL, traduireBots } = await import("../app/js/bots.js");
  const { BOTS_EN } = await import("../app/js/textes-en.js");
  const tous = [...BOTS, ...AUTRES_BOTS, ...BOTS_NOEL];
  for (const b of tous) {
    const en = BOTS_EN[b.nom];
    assert.ok(en, `bot sans anglais : ${b.nom}`);
    for (const k of ["nom", "style", "desc", "specialite"]) assert.ok(en[k]?.trim(), `${b.nom} : ${k} manquant`);
  }
  assert.equal(new Set(Object.values(BOTS_EN).map(x => x.nom)).size, Object.keys(BOTS_EN).length, "deux bots ne portent pas le même nom anglais");
  // (sur des copies : en français, les bots restent tels quels)
  const copies = tous.map(b => ({ ...b }));
  traduireBots([copies]);
  const tictac = copies.find(b => b.id === "tictac"), mante = copies.find(b => b.id === "mante");
  assert.deepEqual([tictac.nom, tictac.nomFr, tictac.style], ["Tick-Tock", "Tic-Tac", "The indecisive one"]);
  assert.equal(mante.styleFr, "La patiente", "le féminin se lit toujours sur le style français");
  assert.equal(BOTS.find(b => b.id === "tictac").nom, "Tic-Tac");
  const d = preparerDictionnaire(EN, BOTS_EN);
  assert.equal(traduction("Rancune", d), "Grudge", "les bots des tournois en ligne (noms venus du serveur)");
  assert.equal(traduction("Balle de match pour Tic-Tac", d), "Match point for Tick-Tock");
});

test("Ma fiche en anglais : nombres, titres repris en minuscule, modèles presque vides", () => {
  const d = preparerDictionnaire(EN);
  assert.equal(traduction("43,8 % → 99 au barème", d), "43.8% → 99 on the scale", "la virgule devient un point");
  assert.equal(traduction("· ramenée à 70 faute de preuves (16 sur les 1 000 qu'il faut)", d), "· brought back to 70 for lack of proof (16 of the 1,000 needed)");
  assert.equal(traduction("🔒 Obtiens le titre « Première victoire » : gagner un match.", d), "🔒 Earn the “First Win” title: win a match.");
  assert.equal(traduction("· trophée « Phénix » : Gagner un match après avoir sauvé une balle de match", d), "· “Phoenix” trophy: Win a match after saving a match point");
  assert.equal(traduction("🔒 Houdini", d), "🔒 Houdini");
  assert.equal(traduction("🔒 Un texte inconnu", d), null, "« 🔒 {titre} » ne cache pas un texte qui manque");
  assert.equal(traduction("Carte Bois · rang 1 sur 10", d), "Wood card · rank 1 of 10");
  assert.equal(traduction("Palier Expert : carte Platine (niveau officiel 1300, ou un tournoi gagné et 30 matchs)", d), "Expert tier: Platinum card (official level 1300, or a tournament won and 30 matches)");
});

test("les surnoms en anglais : chaque nom et chaque qualificatif, l'adjectif avant le nom", async () => {
  const { NOMS, QUALIFICATIFS, SURNOMS_EN, traduireSurnoms, surnomDe } = await import("../app/js/surnoms.js");
  for (const x of [...NOMS, ...QUALIFICATIFS]) assert.ok(SURNOMS_EN[x.id], `surnom sans anglais : ${x.id}`);
  traduireSurnoms();
  try {
    assert.equal(surnomDe({ pseudo: "x", surnom: { nom: "le_cobra", complement: "implacable" } }).texte, "The Relentless Cobra");
    assert.equal(surnomDe({ pseudo: "x", surnom: { nom: "la_quiche", complement: "d_acier" } }).texte, "The Quiche of Steel");
  } finally {
    for (const x of [...NOMS, ...QUALIFICATIFS]) { x.t = x.tFr; delete x.avant; }
  }
});

test("Amis et cercles en anglais : les phrases assemblées", () => {
  const d = preparerDictionnaire(EN);
  assert.equal(traduction("Cercle · 3 membres · invité par Benji", d), "Circle · 3 members · invited by Benji");
  assert.equal(traduction("Défi officiel avec une mise de 50 jetons envoyé à Benji#4821 ! Il apparaîtra en haut de son menu « Jouer ». Quand il l'acceptera, tu seras prévenu : le match démarrera dès que vous serez là tous les deux.", d),
    "Challenge (official, 50-chip stake) sent to Benji#4821! It will appear at the top of their “Play” menu. When they accept it, you'll be notified: the match will start as soon as you're both there.");
  assert.equal(traduction("En ligne · Niveau 1234 · 12 duels officiels", d), "Online · Level 1234 · 12 official duels");
  assert.equal(traduction("✅ Accepté · encore 12 min pour vous retrouver", d), "✅ Accepted · 12 min left to meet up");
});

test("les tournois en anglais : les lignes coupées aux « · »", () => {
  const d = preparerDictionnaire(EN);
  const cas = [
    ["Cercle « Les Potes » · Sets de 11 points · 2 sets gagnants · officiel · tours de 24 hours", "Circle “Les Potes” · Sets of 11 points · Best of 3 · official · rounds of 24 hours"],
    ["Championnat du cercle « Les Potes » · 2 poules · avec playoffs · Sets de 11 points · match en 1 set · amical · élimination directe : Sets de 11 points · 2 sets gagnants · finale : Sets de 11 points · 3 sets gagnants · poules : 1 week · playoffs : 3 days",
      "Circle league “Les Potes” · 2 groups · with playoffs · Sets of 11 points · one-set match · friendly · knockout: Sets of 11 points · Best of 3 · final: Sets of 11 points · Best of 5 · groups: 1 week · playoffs: 3 days"],
    ["Inscriptions ouvertes · 5 joueurs (de 3 à 10) · départ Monday 28 December at 12:00", "Registration open · 5 players (from 3 to 10) · starts Monday 28 December at 12:00"],
    ["Quarts de finale · date limite dans 3h05", "Quarter-finals · deadline in 3h05"],
    ["Saison en cours · fin 21 Dec at 20:00 (dans 2d 4h) · des matchs à jouer", "Season in progress · ends 21 Dec at 20:00 (in 2d 4h) · matches to play"],
    ["· départ dans 3h05 · 12 inscrits", "· starts in 3h05 · 12 registered"],
    ["🎯 « Ramener les croissants » — C'est Benji qui s'y colle !", "🎯 “Ramener les croissants” — Benji has to do it!"],
    ["Toi : 2nd avec +1 000 jetons.", "You: 2nd with +1,000 chips."],
  ];
  for (const [fr, en] of cas) assert.equal(traduction(fr, d), en, fr);
});

test("la carrière solo en anglais : circuits, enjeux et bilans", () => {
  const d = preparerDictionnaire(EN);
  const cas = [
    ["Saison 2 · Circuit Future (2/5)", "Season 2 · Future Tour (2/5)"],
    ["Journée 3 sur 11 : contre Rocky (niveau 850), the aggressive one. Un set de 11 points.", "Matchday 3 of 11: against Rocky (level 850), the aggressive one. One set of 11 points."],
    ["Coupe Monique-Latour · 16e de finale contre Rocky (niveau 850, Pro). 2 sets gagnants.", "Eleanor Pendleton Cup · Round of 32 against Rocky (level 850, Pro). Best of 3."],
    ["Gagne, et tu montes en Circuit Challenger !", "Win, and you move up to the Challenger Tour!"],
    ["Éliminé en demi-finale des playoffs : tu restes en Circuit Pro.", "Knocked out in the playoff semi-final: you stay in the Pro Tour."],
    ["🏅 Saison terminée à la 3rd place de ta poule : qualifié pour les playoffs !", "🏅 Season over in 3rd place in your group: through to the playoffs!"],
    ["❌ Défaite 6–8", "❌ Loss 6–8"],
  ];
  for (const [fr, en] of cas) assert.equal(traduction(fr, d), en, fr);
});

test("le calendrier de l'Avent, le Challenge et les jetons en anglais", () => {
  const d = preparerDictionnaire(EN);
  const cas = [
    ["Case 21 à ouvrir aujourd'hui · 2 à rattraper", "Box 21 to open today · 2 to catch up"],
    ["3 cases ouvertes sur 24 · Rattrapages aujourd'hui : 2 sur 2 · 🏅 Calendrier complet !", "3 boxes opened out of 24 · Catch-ups today: 2 of 2 · 🏅 Calendar complete!"],
    ["Affronter le Bonhomme de neige", "Face the Snowman"],
    ["+75 jetons ! Série : 2 jours d'affilée · demain : +100", "+75 chips! Streak: 2 days in a row · tomorrow: +100"],
    ["gagné +3, perdu +1.", "won +3, lost +1."],
  ];
  for (const [fr, en] of cas) assert.equal(traduction(fr, d), en, fr);
});

test("la Une en anglais : un titre pour chaque situation, et rien de bancal sans pseudo", async () => {
  const { TITRES, TITRES_EN, titresEn, titreEnjeuEn, legendeEn } = await import("../app/js/une-logique.js");
  for (const s of Object.keys(TITRES)) {
    assert.ok(TITRES_EN[s], `situation sans titre anglais : ${s}`);
    for (const t of titresEn(s, "YOU", "BOOMERANG", true)) assert.ok(!t.includes("YOU"), t);
  }
  assert.equal(titreEnjeuEn("Loser buys the coffee", "BENJI", "CHIRO"), "BENJI BUYS THE COFFEE");
  assert.equal(titreEnjeuEn("The bins", "YOU", "CHIRO"), "YOU HAVE TO DO IT: “THE BINS”");
  assert.equal(legendeEn("points gagnés à 10 partout et plus"), "points won at 10-all and beyond");
});

test("les messages d'erreur du serveur ont tous leur anglais", async () => {
  const { readFileSync, readdirSync } = await import("node:fs");
  const d = preparerDictionnaire(EN);
  const dossier = new URL("../supabase/", import.meta.url);
  const manquants = [];
  for (const f of readdirSync(dossier).filter(f => f.endsWith(".sql"))) {
    for (const m of readFileSync(new URL(f, dossier), "utf8").matchAll(/raise exception\s+'((?:[^']|'')*)'/gi)) {
      const fr = m[1].replace(/''/g, "'");
      if (fr === "%") continue;
      const exemple = fr.replace(/%/, "12").replace(/%/, "7");   // (le serveur remplace les % par des nombres)
      if (traduction(exemple, d) === null) manquants.push(fr);
    }
  }
  assert.deepEqual([...new Set(manquants)], []);
  assert.equal(traduction("Pas assez de jetons pour une mise de 50 (tu en as 20)", d), "Not enough chips for a 50 stake (you have 20)");
  assert.equal(traduction("Ce cercle est complet (30 membres)", d), "This circle is full (30 members)");
});

test("les voix anglaises : les voix d'audio-en, les bruits d'audio, le masculin pour un féminin identique", async () => {
  const { LecteurVoix, vitesseDeEn } = await import("../app/js/voix/lecteur.js");
  const listes = {
    "audio-en/index.json": ["commentateur_craquage_01", "commentatrice_x_01"],
    "audio/index.json": ["commentateur_craquage_01", "commentateur_craquage_01_f", "commentateur_perso_chiromancien_feu_01", "stade_chant_01"],
  };
  const avant = globalThis.fetch;
  globalThis.fetch = async url => ({ ok: true, json: async () => listes[url] });
  try {
    const v = new LecteurVoix({ anglais: true });
    await v.charger();
    assert.equal(v.sources.get("commentateur_craquage_01"), "audio-en/commentateur_craquage_01.mp3");
    assert.equal(v.sources.get("commentateur_craquage_01_f"), "audio-en/commentateur_craquage_01.mp3");
    assert.equal(v.sources.get("stade_chant_01"), "audio/stade_chant_01.mp3");
    assert.ok(!v.fichiers.has("commentateur_perso_chiromancien_feu_01"), "sans version anglaise : rien");
  } finally { globalThis.fetch = avant; }
  assert.equal(vitesseDeEn({ role: "commentateur" }), 1.2);
  const { VOLUMES_EN, VOLUMES } = await import("../app/js/voix/lecteur.js");
  assert.ok(VOLUMES_EN.arbitre > VOLUMES.arbitre, "l'arbitre anglais plus fort");
  assert.ok(VOLUMES_EN.commentatrice > VOLUMES.commentatrice, "Eleanor plus forte que Monique (22 décembre)");
  const { readFileSync, readdirSync } = await import("node:fs");
  const textes = JSON.parse(readFileSync(new URL("../app/audio-en/textes.json", import.meta.url), "utf8"));
  const mp3 = readdirSync(new URL("../app/audio-en/", import.meta.url)).filter(f => f.endsWith(".mp3"));
  assert.equal(Object.keys(textes).length, mp3.length);
  for (const t of Object.values(textes)) assert.ok(!/[[\]]/.test(t), t);
});

test("lot 11 : Ma fiche avec des matchs (stats, dossier, vestiaire) et l'accueil", () => {
  const d = preparerDictionnaire(EN);
  const cas = [
    ["✅ Victoire 7–0 · nouveau match demain", "✅ Win 7–0 · new match tomorrow"],
    ["🔥 2 jours", "🔥 2 days"],
    ["· encore 1 pour le poignet Braise", "· 1 more for the Embers wristband"],
    ["🔒 Boutique · 🪙 800", "🔒 Shop · 🪙 800"],
    ["1,5 coup", "1.5 throws"],
    ["218 matchs contre des joueurs.", "218 matches against players."],
    ["Elle joue beaucoup la Pierre (45 %) : la Feuille la bat.", "She plays a lot of Rock (45%): Paper beats it."],
    ["Sur tes 10 derniers matchs, tu joues plus la Pierre : 40 % contre 30 % avant.", "Over your last 10 matches, you play more Rock: 40% against 30% before."],
    ["Ton pseudo est définitif : il ne se change plus. (Ton pays et ta main, si.)", "Your username is final: it can't be changed. (Your country and your hand can.)"],
  ];
  for (const [fr, en] of cas) assert.equal(traduction(fr, d), en, fr);
});

test("lot 12 : compte, notifications et messages du match", () => {
  const d = preparerDictionnaire(EN);
  const cas = [
    ["✅ Connecté : Benja-Main#3528", "✅ Signed in: Benja-Main#3528"],
    ["☁️ Fiche sauvegardée en ligne à 15:40.", "☁️ Profile saved online at 15:40."],
    ["Ce navigateur ne permet pas les notifications. Sur iPhone, ajoute d'abord l'appli à l'écran d'accueil (bouton Partager → « Sur l'écran d'accueil »).", "This browser doesn't allow notifications. On iPhone, first add the app to your home screen (Share button → “Add to Home Screen”)."],
    ["❌ Point pour Boomerang.", "❌ Point to Boomerang."],
  ];
  for (const [fr, en] of cas) assert.equal(traduction(fr, d), en, fr);
});

test("en anglais, les commentaires ne sont plus coupés (voix anglaises branchées le 21 décembre)", async () => {
  const { readFileSync } = await import("node:fs");
  const app = readFileSync(new URL("../app/js/app.js", import.meta.url), "utf8");
  assert.ok(!/enAnglais \? \{ has: \(\) => true \}/.test(app), "les voix sont coupées en anglais");
});

test("La Une en anglais : la phrase du match revient, seulement parmi les répliques en anglais (21 décembre)", async () => {
  const fs = await import("node:fs");
  const une = fs.readFileSync(new URL("../app/js/une-logique.js", import.meta.url), "utf8");
  const app = fs.readFileSync(new URL("../app/js/app.js", import.meta.url), "utf8");
  assert.ok(une.includes("citation: citationDuMatch(citations.filter(l => l.en))"), "la citation anglaise");
  assert.ok(!/citation: null/.test(une), "plus de citation coupée en anglais");
  assert.ok(app.includes("r.texte = t; r.en = true;"), "les répliques traduites sont marquées");
  const { citationDuMatch } = await import("../app/js/une-logique.js");
  const lignes = [{ role: "commentateur", texte: "Balle de match !" }, { role: "commentateur", texte: "Match point!", en: true }];
  assert.equal(citationDuMatch(lignes.filter(l => l.en)).texte, "Match point!");
});

test("« Magnifique ciseau retourné » (bicycle kick) : seulement en français (21 décembre)", async () => {
  const fs = await import("node:fs");
  const script = fs.readFileSync(new URL("../app/js/voix/script.js", import.meta.url), "utf8");
  const rep = fs.readFileSync(new URL("../app/js/voix/repliques.js", import.meta.url), "utf8");
  assert.ok(script.includes("if (e.fr && enAnglais) return null;"));
  assert.ok(/Magnifique ciseau retourné !",[^\n]*fr: true/.test(rep));
  const { CATALOGUE } = await import("../app/js/voix/script.js");
  assert.equal(CATALOGUE.get("commentateur_beau_coup_07")?.texte, "Magnifique ciseau retourné !", "toujours là en français");
  assert.equal(EN["✋ La main"], "✋ Hand");
  assert.equal(EN["🖼️ Le fond"], "🖼️ Background");
});

test("Les répliques propres à l'anglais (22 décembre) : numérotées à part, jamais en français, toutes à enregistrer", async () => {
  const fs = await import("node:fs");
  const rep = fs.readFileSync(new URL("../app/js/voix/repliques.js", import.meta.url), "utf8");
  const script = fs.readFileSync(new URL("../app/js/voix/script.js", import.meta.url), "utf8");
  assert.ok(script.includes("if (e.en && !enAnglais) return null;"));
  const { CATALOGUE, POOLS } = await import("../app/js/voix/script.js");
  // (les tests tournent en français : les répliques anglaises n'y sont pas, et les françaises gardent leurs numéros)
  assert.ok(![...CATALOGUE.keys()].some(id => /_en_\d/.test(id)));
  assert.ok(!POOLS.smash_reussi.some(e => e.en));
  assert.equal(CATALOGUE.get("commentateur_beau_coup_07")?.texte, "Magnifique ciseau retourné !");
  const config = JSON.parse(fs.readFileSync(new URL("../outils/voix-anglaises.json", import.meta.url), "utf8")).repliques;
  for (const id of ["commentateur_smash_reussi_en_01", "commentateur_smash_reussi_en_06", "commentateur_balle_sauvee_en_01_ciseaux_f",
    "commentatrice_obstination_en_02", "commentateur_serie_contre_en_01_f"]) assert.ok(config[id], id);
  assert.match(config.commentateur_smash_reussi_en_06.texte, /Boomshakalaka!/);
  assert.equal((rep.match(/en: true/g) || []).length, 45);
  assert.ok(!/Black Mamba/.test(rep), "retirée à la demande du porteur du projet");
});
