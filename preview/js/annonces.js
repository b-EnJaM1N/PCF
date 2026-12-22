// Décide ce que disent les voix : l'arbitre après chaque coup, le commentateur et la commentatrice
// (rarement, à bon escient), le speaker avant le match, le journaliste après une finale.
//
// Les commentateurs ont une « réserve de parole » : elle se remplit doucement au fil des coups
// (plus vite quand le match est chaud) et chaque commentaire la vide. Ils se taisent donc la
// plupart du temps, et leurs dialogues sont réservés aux temps morts (fin de set, fin de match).
// Ils parlent toujours du joueur côté jaune (celui qui tient le téléphone) : « il » ou « elle ».
import { COTE, ecartRequis, pointDecisif, issueSmash, plafondSet, setDecisif, egaliteFinDeSet } from "./regles.js";
import { lectureReussie, lectureRatee, indiceImprevisibilite } from "./analyse.js";
import { nouveauFeu, noterFeu, feuDe } from "./effets.js";
import {
  replique, repliqueScore, repliquePartout, ORDINAUX, slug,
  POOLS, ligneMoment, DIALOGUES_IDS, ligneDialogue, ligneSpeaker, nbSpeaker, ligneJournaliste, CATALOGUE,
} from "./voix/script.js";
import { JOURNALISTE, REPONSES_INTERVIEW, REPONSES_DEFAITE } from "./voix/repliques.js";

const RESERVE_MAX = 2;
// Pendant l'échange, seules les répliques assez courtes pour tenir entre deux coups sont dites (voir app.js, même valeur).
export const REPLIQUE_COURTE = 62;   // (55 jusqu'au 1er novembre ; 62 : environ 3,4 secondes, pour la banque du porteur du projet)

// L'identifiant de base d'une réplique, sans sa variante (« _f », signe) : commentateur_craquage_02_f → commentateur_craquage_02.
export const baseDe = id => /^(.*?_\d\d)(?:_|$)/.exec(id)?.[1] ?? id;

// anciens : les répliques entendues aux derniers matchs (gardées sur le téléphone), évitées tant qu'il en reste d'autres.
export function nouvelEtatAnnonces({ humain = false, genre = "m", finale = false, enjeu = null, anciens = [], outsider = null } = {}) {
  return {
    humain, genre, finale, enjeu,
    outsider,                     // (18 novembre) le joueur bien moins classé (0 moi, 1 l'adversaire ; 200 points d'écart), ou null
    anciens: new Set(anciens.map(baseDe)),
    reserve: 1,                   // un premier commentaire est possible
    dernierCom: -99,              // numéro du coup du dernier commentaire
    dits: new Set(),              // répliques déjà dites dans ce match (id de base)
    dialoguesDits: new Set(),
    cine: false,                  // un seul clin d'œil de cinéma par match
    figures: 0,                   // figures techniques annoncées dans ce match (2 au plus)
    dejaSet: new Set(),           // les moments limités à une fois par set (obstination, duel d'esprits)
    buse: false,                  // la triple buse inversée : une fois par match au plus
    serie: { joueur: null, n: 0 },
    serieMaxSet: [0, 0],
    egalitesDeSuite: 0,
    ecartMin: 0,                  // plus gros retard du joueur dans le set (négatif)
    obstine: false,               // on a relevé son obstination : on attend qu'il change
    beauSet: 0,                   // « beaux coups » commentés dans ce set (3 au plus)
    dernierMoment: null,          // le dernier moment commenté (un « beau coup » jamais deux fois de suite)
    troisPierres: false,          // « Pierre qui roule… » : une fois par match
    noel: false,                  // (24 novembre) pendant les fêtes : l'ambiance de Noël (noel.js)
    perso: null,                  // (18 novembre) le joueur du match qui a ses répliques : { nom, joueur } (persoCommente, chants-perso.js)
    accueil: 0,                   // (19 novembre) les 3 premiers matchs d'un nouveau joueur : 1, 2 ou 3 (0 ensuite)
    accueilDit: new Set(),        // ce que Roland et Monique lui ont déjà expliqué pendant ce match
    tirage: null,                 // en duel : cle → nombre entre 0 et 1, le même sur les deux téléphones (répliques personnalisées)
  };
}

// ---------------------------------------------------------------- choisir une réplique
const CONDITIONS = {
  premier_point: c => c.premierPoint, depart_rate: c => c.departRate, kolodrov: c => c.kolodrov,
  onze_zero: c => c.onzeZero, serie6: c => c.serie6, serie4: c => c.serie4, pile4: c => c.pile4, trois_zero: c => c.troisZero, cinq_egalites: c => c.cinqEgalites,
  apres_egalites: c => c.apresEgalites, varie: c => c.varie, mene: c => c.mene,   // (5 novembre)
  flocons: (c, e) => e.flocons,
  adv_flamme: c => c.advFlamme, deuxieme_balle: c => c.deuxiemeBalle,   // (5 décembre : la main adverse en flammes ; la 2e balle de set ratée du set)   // (5 décembre : les flocons à l'écran : contre un bot de Noël, les 24 et 25 décembre)
  serre: c => c.serre, outsider_moi: (c, e) => e.outsider === 0, egalite: c => c.egalite,   // (19 novembre : un match perdu de peu ; perdu en étant le moins bien classé)
  balle_match: c => c.balleMatch, balle_contre: c => c.balleContre, balle_pour: c => !c.balleContre, quatorze: c => c.quatorze, quinze: c => c.quinze, gagne: c => c.gagne, perdu: c => c.gagne === false, trois_zero_debut: c => c.troisZeroDebut, soir: c => !!c.soir, jour: c => c.soir === false, en_finale: (c, e) => enFinale(e), quatorze_finale: (c, e) => c.quatorze && enFinale(e), sans_set_perdu: c => c.sansSetPerdu, troisieme_set: c => c.troisiemeSet, ciseau_retourne: c => c.ciseauRetourne, un_partout: c => c.unPartout, finale: c => c.finale,
  // L'enjeu du match (voir niveauEnjeu) : les grandes phrases sont réservées aux grands matchs.
  enjeu: (c, e) => !!e.enjeu, tableau: (c, e) => e.enjeu === "tableau", finale_tournoi: (c, e) => e.enjeu === "finale",
};

// La part des matchs où l'on dit un dialogue d'avant ou d'après match propre à l'enjeu : 8 fois sur 10 au plus,
// moins s'il n'y en a que quelques-uns (sinon les mêmes reviennent sans cesse).
const partDialogue = moment => Math.min(0.8, DIALOGUES_IDS[moment].length / 12);

// Le contexte des commentaires d'avant et d'après match (les dialogues « avant_… » et « apres_… ») :
// "entrainement" (contre un bot, hors tournoi), "tournoi_premiers|quarts|demis|finale" (petit tournoi),
// "majeur_quarts|demis|finale" (gros tournoi : le Grand Chelem ; ses premiers tours prennent ceux d'un petit tournoi), sinon null.
// (Les Sit & Go et les duels gardent les commentaires habituels.)
export function contexteJeu({ entrainement = false, tournoi = null, tour = null } = {}) {
  if (entrainement) return "entrainement";
  if (!tournoi) return null;
  const phase = ["finale", "demis", "quarts"].includes(tour) ? tour : "premiers";
  return tournoi === "gros" && phase !== "premiers" ? `majeur_${phase}` : `tournoi_${phase}`;
}

// Une finale (de tournoi, de la carrière, de la coupe) : les grandes phrases du point décisif.
const enFinale = e => !!e.finale || e.enjeu === "finale";
// L'enjeu d'un match : "finale" (finale de tournoi), "tableau" (quart, demi-finale, ou tout match d'un Grand Chelem), sinon null.
export function niveauEnjeu({ tour = null, grandChelem = false } = {}) {
  if (tour === "finale") return "finale";
  return tour === "quarts" || tour === "demis" || grandChelem ? "tableau" : null;
}

// Le feu des mains au dernier coup (effets.js) : ma main vient de prendre feu (niveau 3, 8 points de suite), ou une flamme
// (niveau 2 ou plus, chez l'un ou l'autre) vient de s'éteindre.
export function feuDuCoup(coups) {
  const e = nouveauFeu();
  let chg = [];
  for (const x of coups) chg = noterFeu(e, x.gagnant);
  // (flamme : la petite flamme apparaît, 6 points de suite, pour le joueur aux répliques personnalisées ; 18 novembre)
  const prend = (j, niv) => chg.some(k => k.joueur === j && k.a >= niv && k.de < niv);
  return { allume: prend(0, 3), flamme: [prend(0, 2), prend(1, 2)], eteint: chg.some(k => k.de >= 2 && k.a === 0), niveau: [feuDe(e, 0), feuDe(e, 1)] };
}

// Le signe abîmé (18 novembre) : le perdant du dernier coup a joué un signe abîmé plus tôt dans le set par un smash gagnant
// (le signe qu'il avait joué ce coup-là). → { joueur, signe } ou null.
export function signeAbime(match) {
  const c = match.coups, n = c.length, dernier = c[n - 1];
  if (!dernier || (dernier.gagnant !== 0 && dernier.gagnant !== 1)) return null;
  const perdant = 1 - dernier.gagnant, sien = x => (perdant === 0 ? x.a : x.b);
  for (let i = match.debutsSet?.at(-1) ?? 0; i < n - 1; i++) {
    const x = c[i];
    if ((x.gagnant === 0 || x.gagnant === 1) && 1 - x.gagnant === perdant && x.smash?.[x.gagnant] && sien(x) === sien(dernier)) return { joueur: perdant, signe: sien(dernier) };
  }
  return null;
}

// Choisit une réplique d'un moment : jamais deux fois la même dans un match, les répliques
// « spéciales » (condition remplie) d'abord, les clins d'œil plus rarement (cinéma : une fois par match).
function choisir(etat, moment, ctx = {}, rng = Math.random) {
  const pool = POOLS[moment];
  if (!pool) return null;
  // Les jeux de mots sur un signe (« seul ») ne se disent que si le joueur vient de jouer ce signe.
  let valides = pool.filter(e => !etat.dits.has(e.base) && (!e.si || CONDITIONS[e.si]?.(ctx, etat)) && (e.seul === undefined || e.seul === ctx.signe) && (!e.quand || e.quand === ctx.quand) && (e.clin !== "cine" || !etat.cine)
    // (une série : les répliques écrites pour sa longueur, 8 voulant dire « 8 ou plus » ; un set gagné de 5 points : seulement « net »)
    && (e.long === undefined || e.long === ctx.longueur || (e.long === 8 && ctx.longueur >= 8)) && (!ctx.net5 || e.net)
    && (!ctx.smashAdv || !e.deMoi) && (!e.adv || ctx.smashAdv)   // (« adv » : seulement quand le smash venait de l'adversaire, 22 décembre)   // (le smash de l'adversaire : pas les phrases qui parlent du smasheur comme de moi)
    && (!e.huit || ctx.huitPartout)   // (« Huit partout » : seulement à 8-8, pas à 5-5 dans un set de 7 ; 24 novembre)
    && (!e.point || (e.point === "gagne") === !!ctx.pointGagne));   // (5 décembre : une réplique pour un point gagné, ou perdu)   // (« Huit partout » : seulement à 8-8, pas à 5-5 dans un set de 7 ; 24 novembre)
  // Seulement ce qu'on peut entendre : une réplique enregistrée (etat.audible) et, pendant l'échange (ctx.court), assez courte
  // pour être dite (voir REPLIQUE_COURTE dans app.js) ; sinon, une autre réplique plutôt qu'un silence.
  const ligne = e => ligneMoment(e, { genre: etat.genre, signe: ctx.signe ?? 0, signeAdv: ctx.signeAdv ?? 0 });
  valides = valides.filter(e => { const l = ligne(e); return l && (!etat.audible || etat.audible(l.id)) && (!ctx.court || l.texte.length <= REPLIQUE_COURTE); });
  if (!valides.length) return null;
  // Ce qui n'a pas été entendu aux derniers matchs d'abord (sinon, on reprend tout).
  const frais = valides.filter(e => !etat.anciens?.has(e.base));
  if (frais.length) valides = frais;
  // (un moment qui n'a qu'une ou deux répliques, déjà entendues aux derniers matchs : on se tait plutôt que de les redire)
  else if (pool.length <= 2 && etat.anciens?.size) return null;
  // Les répliques « spéciales » passent en priorité : une condition remplie (7 fois sur 10),
  // un jeu de mots sur le signe joué (4 fois sur 10, pour qu'il reste une surprise).
  const conditions = valides.filter(e => e.si || e.long !== undefined), jeux = valides.filter(e => !e.si && e.long === undefined && e.seul !== undefined);
  const speciales = [...conditions, ...jeux];
  let item;
  if (conditions.length && rng() < 0.7) item = conditions[Math.floor(rng() * conditions.length)];
  else if (jeux.length && rng() < 0.4) item = jeux[Math.floor(rng() * jeux.length)];
  else {
    // Tirage pondéré : chaque réplique a sa chance, les clins d'œil de cinéma un peu moins (ils marquent plus).
    // (Avant, on tirait d'abord un groupe : les rares clins d'œil d'un moment revenaient alors bien plus souvent que les autres.)
    const ordinaires = valides.filter(e => !e.si && e.long === undefined && e.seul === undefined);
    const g = ordinaires.length ? ordinaires : speciales;
    if (!g.length) return null;
    const poids = e => (typeof e.rare === "number" ? e.rare : e.rare ? 0.25 : e.clin === "cine" ? 0.6 : 1);   // (« rare » : une réplique qui marque trop pour revenir souvent)
    let r = rng() * g.reduce((t, e) => t + poids(e), 0);
    item = g.find(e => (r -= poids(e)) < 0) ?? g[g.length - 1];
  }
  etat.dits.add(item.base);
  if (item.clin === "cine") etat.cine = true;
  return ligneMoment(item, { genre: etat.genre, signe: ctx.signe ?? 0, signeAdv: ctx.signeAdv ?? 0 });
}

// Une réplique personnalisée : si elles ont toutes été dites dans ce match, on en redit une plutôt que de se taire (en duel,
// l'autre téléphone, qui a pu en garder une, la dirait : les deux joueurs doivent entendre la même chose au même moment).
function choisirPerso(etat, pool, ctx, rng) {
  return choisir(etat, pool, ctx, rng) || choisir({ ...etat, dits: new Set() }, pool, ctx, rng);
}

// Les « écoles » que Monique cite régulièrement (lyonnaise, hongroise, soviétique) ; les autres restent rares.
const ECOLES_REGULIERES = ["figure_triple_loop", "figure_double_boucle", "figure_marteau"];

// Un dialogue pas encore joué dans ce match (liste de deux répliques), ou null.
function dialogue(etat, moment, rng) {
  // (etat.audible : seulement les dialogues déjà enregistrés, pour ne jamais remplacer une voix par un silence)
  let dispo = DIALOGUES_IDS[moment].map((_, k) => k).filter(k => !etat.dialoguesDits.has(`${moment}_${k}`) && (!etat.audible || DIALOGUES_IDS[moment][k].every(id => etat.audible(id) && (etat.genre !== "f" || !CATALOGUE.has(`${id}_f`) || etat.audible(`${id}_f`)))));
  if (!dispo.length) return null;
  const frais = dispo.filter(k => !etat.anciens?.has(baseDe(DIALOGUES_IDS[moment][k][0])));
  // (une école rare ne passe pas devant parce que la version cassante a déjà été entendue)
  if (frais.length && !(moment.startsWith("figure_") && !ECOLES_REGULIERES.includes(moment))) dispo = frais;
  // Tirage pondéré : pour les figures, Monique cassante (1er dialogue) d'abord ; Monique sérieuse (2e, une « école »)
  // de temps en temps pour les écoles lyonnaise, hongroise et soviétique, très rarement pour les autres.
  const poids = k => (!moment.startsWith("figure_") || k === 0 ? 1 : ECOLES_REGULIERES.includes(moment) ? 0.5 : 0.08);
  let r = rng() * dispo.reduce((t, k) => t + poids(k), 0);
  const k = dispo.find(x => (r -= poids(x)) < 0) ?? dispo[dispo.length - 1];
  etat.dialoguesDits.add(`${moment}_${k}`);
  return ligneDialogue(moment, k, etat.genre);
}

// ---------------------------------------------------------------- après chaque coup
// match : l'état après le coup ; evt : ce que renvoie jouerCoup.
// recents : les 10 derniers « le modèle avait-il deviné ton coup ? » ; auto : mon coup joué d'office.
// Renvoie { lignes, commentaire, dialogue, public, ambiance } :
//   lignes : tout ce qui est dit, dans l'ordre (arbitre, puis commentaire ou dialogue)
//   commentaire : la réplique pendant le jeu ; dialogue : les répliques du temps mort (fin de set, de match)
// smash : qui a smashé ce coup ([moi, l'adversaire]).
export function annoncerCoup(match, evt, etat, { recents = [], auto = false, smash = [false, false] } = {}, rng = Math.random) {
  const lignes = [], n = match.coups.length, len = match.format.pointsParSet, court = ecartRequis(len) === 1;   // sets de 3 et 1 point
  const c = match.coups, dernier = c[n - 1];
  let pub = null, commentaire = null, dialogueFin = [];
  // (court : pendant l'échange, seulement des répliques courtes ; pas en fin de set ni de match, où l'on a le temps)
  const ctx = { signe: dernier.a, signeAdv: dernier.b, court: !evt.finSet && !evt.finMatch,
    // (le « ciseau retourné » : je gagne avec les Ciseaux juste après que l'adversaire a joué les Ciseaux)
    ciseauRetourne: n >= 2 && dernier.a === 1 && evt.gagnant === 0 && c[n - 2].b === 1 };

  // Le match chauffe : balle de set ou de match, fin de set serrée.
  const chaud = !!(evt.balleAvant || evt.balleApres) || (!court && Math.max(...match.points) >= len - 3);
  etat.reserve = Math.min(RESERVE_MAX, etat.reserve + (chaud ? 0.27 : 0.2));   // (16 novembre : un peu moins que 1/3 et 1/4 ; 19 novembre : 0,27 et 0,2, pour garder le même rythme avec la bibliothèque)
  const peutCommenter = (ecart, seuil = 1) => n >= 3 && etat.reserve >= seuil && n - etat.dernierCom >= ecart;
  let moment = null;

  const egalitesAvant = etat.egalitesDeSuite;
  // L'ouverture de Kolodrov (13 novembre, demandes du porteur du projet) : après le 3e coup du match, quand il a ouvert Pierre,
  // Feuille, Ciseaux, qu'il ne mène pas et que ce 3e coup ne lui a pas donné le point, égalité comprise (« … mais ça ne lui sourit pas »).
  const kolodrov = n === 3 && !match.scoresSets.length && c[0].a === 0 && c[1].a === 2 && c[2].a === 1
    && match.points[0] <= match.points[1] && evt.gagnant !== 0;
  if (evt.egalite) {
    etat.egalitesDeSuite++;
    if (kolodrov) { moment = "premier_point_perdu"; ctx.kolodrov = true; }
    // Le tout premier coup du match est une égalité (de temps en temps).
    else if (n === 1 && rng() < 0.6) {
      // (une fois sur deux, le dialogue « Premier coup, première égalité ! » / « Et pas la dernière »)
      const d = rng() < 0.5 && dialogue(etat, "premiere_egalite", rng);
      if (d) { dialogueFin = d; etat.dernierCom = n; } else moment = "premiere_egalite";
    }
    // Les premiers coups du match sont tous des égalités : un round d'observation (5 novembre).
    else if ((n === 2 || n === 3) && c.slice(0, n).every(x => x.gagnant === null) && n - etat.dernierCom >= 2 && !etat.ouvertureDite && rng() < 0.6) {
      moment = "ouverture_egalites"; etat.ouvertureDite = true;
    }
    // (une fois par set au plus : sinon c'est le commentaire qu'on entend le plus)
    else if ((etat.egalitesDeSuite >= 3 && etat.egalitesDeSuite <= 5) && !etat.dejaSet.has("duel_esprits") && peutCommenter(3) && rng() < 0.75) {   // (toujours jusqu'au 5 novembre : 3 fois sur 4, pour laisser la place aux nouvelles situations)
      moment = "duel_esprits"; ctx.cinqEgalites = etat.egalitesDeSuite === 5; etat.dejaSet.add("duel_esprits");
    }
  } else {
    etat.egalitesDeSuite = 0;
    const g = evt.gagnant, cote = COTE[g], serieAvant = { ...etat.serie };
    etat.serie = etat.serie.joueur === g ? { joueur: g, n: etat.serie.n + 1 } : { joueur: g, n: 1 };
    etat.serieMaxSet[g] = Math.max(etat.serieMaxSet[g], etat.serie.n);

    if (evt.finMatch) {
      const [a, b] = [match.sets[g], match.sets[1 - g]];
      const mot = k => slug(["zéro", "un", "deux", "trois"][k]);
      lignes.push(replique(`arbitre_jeu_set_et_match_${cote}_01`));
      if (match.format.setsGagnants > 1) lignes.push(replique(`arbitre_sets_${mot(a)}_a_${mot(b)}_01`));
      else lignes.push(repliqueScore(Math.max(...evt.scoreSet), Math.min(...evt.scoreSet)));   // match en un set : le score du set
      dialogueFin = finDeMatch(match, evt, etat, ctx, rng);
      pub = g === 0 ? "ovation" : "set";
    } else if (evt.finSet) {
      const [pa, pb] = evt.scoreSet, haut = Math.max(pa, pb), bas = Math.min(pa, pb);
      lignes.push(replique(`arbitre_${slug(ORDINAUX[match.scoresSets.length - 1])}_set_${cote}_01`));
      lignes.push(repliqueScore(haut, bas));
      dialogueFin = finDeSet(match, evt, etat, { ...ctx, haut, bas, court }, rng);
      pub = "set";
    } else {
      const [a, b] = match.points, h = evt.balleApres;
      if (h) lignes.push(replique(`arbitre_balle_de_${h.type}_${COTE[h.joueur]}_01`));
      else if (pointDecisif(match)) lignes.push(replique("arbitre_point_decisif_01"));
      else if (!court && a === b && a >= len - 1) lignes.push(repliquePartout(a));

      etat.ecartMin = Math.min(etat.ecartMin, a - b);
      // (8 décembre, demande du porteur du projet) le joueur aux répliques personnalisées menait de 3 points ou plus dans le set et se
      // fait dépasser : « Oh ! Le Chiromancien a craqué son slip ! » (une fois par set ; voir persoPool plus bas)
      if (etat.perso) {
        const ep = etat.perso.joueur === 0 ? a - b : b - a;
        etat.persoAvanceMax = Math.max(etat.persoAvanceMax || 0, ep);
        etat.persoCraqueIci = etat.persoAvanceMax >= 3 && ep < 0 && !etat.dejaSet.has("perso_craque");
      }
      // (5 novembre) les situations ajoutées : 8-8 (5-5 en sets de 7), mes égalisations dans le set, mes points décisifs
      const seuilMT = len === 11 ? 8 : len === 7 ? 5 : null, decisifs = c.filter(x => x.gagnant !== null);
      if (g === 0 && a === b && a >= 1) etat.egalisations = (etat.egalisations || 0) + 1;
      const quatreMeme = n >= 4 && c.slice(n - 4).every(x => x.a === c[n - 1].a);
      const ggpp = decisifs.length >= 4 && decisifs.slice(-4).map(x => x.gagnant).join() === "0,0,1,1";
      const cadrage = g === 0 && decisifs.length >= 2 && decisifs[decisifs.length - 2].gagnant === 0 && decisifs[decisifs.length - 2].a === 2 && dernier.a === 0;
      const feu = feuDuCoup(c);
      // (5 décembre) les balles de set ratées dans le set (pour « une deuxième occasion vendangée »)
      if (evt.balleAvant?.joueur === 0 && evt.balleAvant.type === "set" && g === 1) etat.ballesSetRatees = (etat.ballesSetRatees || 0) + 1;
      etat.persoFeuIci = persoFeu(etat, feu);   // (la main du joueur aux répliques personnalisées s'enflamme : voir plus bas)
      let ab = null;
      const longTente = n >= 60 && !etat.longDit;
      if (longTente) etat.longDit = true;
      // (18 novembre) le signe fétiche : le gagnant vient de marquer son 5e point du set avec ce signe
      const debutSet = match.debutsSet?.at(-1) ?? 0, sienG = x => (g === 0 ? x.a : x.b);
      const fetiche = c.slice(debutSet).filter(x => x.gagnant === g && sienG(x) === sienG(dernier)).length === 5 ? { joueur: g, signe: sienG(dernier) } : null;
      // David contre Goliath : 3 points d'avance dans le set, pour le moins bien classé ou pour le favori (une fois par match)
      const o = etat.outsider, avanceOut = o === 0 ? a - b : o === 1 ? b - a : 0;
      const david = o === null || etat.davidDit ? null : avanceOut >= 3 ? "david_mene" : avanceOut <= -3 ? "favori_mene" : null;
      const obstination = n >= 3 && c[n - 1].a === c[n - 2].a && c[n - 2].a === c[n - 3].a && (n < 4 || c[n - 4].a !== c[n - 1].a);
      // (à 14 partout dans le set décisif, on vient toujours de sauver une balle de match : le point décisif passe d'abord,
      // toujours en finale, une fois sur deux sinon ; 16 novembre)
      const decisifFinal = !h && pointDecisif(match) && setDecisif(match) && (enFinale(etat) || rng() < 0.5);
      // (11 partout ou plus, la première fois du set : on vient aussi de sauver ou de perdre une balle de set ; une fois sur deux,
      // le temps additionnel passe d'abord ; 17 novembre)
      const prolongations = !decisifFinal && egaliteFinDeSet(match) && a >= len && !etat.dejaSet.has("prolongations") && rng() < 0.5;
      if (decisifFinal) {
        moment = "point_decisif"; ctx.quatorze = a === 14;
      } else if (prolongations) {
        moment = "prolongations"; etat.dejaSet.add("prolongations");
      } else if (evt.balleAvant && evt.balleAvant.joueur !== g && peutCommenter(3, 0.5)) {
        moment = evt.balleAvant.joueur === 0 ? "craquage" : "balle_sauvee"; ctx.quand = evt.balleAvant.type; ctx.deuxiemeBalle = etat.ballesSetRatees === 2;
        if (moment === "balle_sauvee" && evt.balleAvant.type === "match" && rng() < 0.5) moment = "main_legendaire";
      } else if (g === 0 && etat.ecartMin <= -4 && (a - b) - etat.ecartMin >= 3 && a - b >= -1 && peutCommenter(3, 0.5)) {
        // La remontée (4 novembre : on ne l'entendait presque jamais, il fallait revenir à égalité après 4 points de retard) :
        // mené d'au moins 4 points, je reviens à un point ou moins (ex. de 1-5 à 4-5) ; une fois par remontée.
        moment = "remontee"; etat.ecartMin = a - b;
      } else if (kolodrov) {   // (l'ouverture de Kolodrov : voir plus haut)
        moment = "premier_point_perdu"; ctx.kolodrov = true;
      } else if (g === 1 && !c.slice(0, n - 1).some(x => x.gagnant !== null) && rng() < 0.35) {   // (le tout premier point du match)
        moment = "premier_point_perdu"; ctx.premierPoint = true;
      } else if (g === 1 && !match.scoresSets.length && a === 0 && b === 3 && rng() < 0.6) {   // 0-3 d'entrée : là, c'est un mauvais départ
        moment = "premier_point_perdu"; ctx.departRate = true;
      } else if (longTente && rng() < 0.5 && peutCommenter(2, 0.5)) {   // le match qui n'en finit pas (18 novembre ; une chance, au 1er point après le 60e coup)
        moment = "match_long";
      } else if (fetiche && !etat.dejaSet.has("fetiche") && peutCommenter(3) && rng() < 0.35) {   // 5 points avec le même signe
        moment = "signe_fetiche"; etat.dejaSet.add("fetiche"); ctx.signe = fetiche.signe; ctx.smashAdv = fetiche.joueur === 1;
      } else if (david && peutCommenter(3, 0.5) && rng() < (david === "david_mene" ? 0.7 : 0.4)) {   // David contre Goliath
        moment = david; etat.davidDit = true;
      } else if (!etat.abimeDit && (ab = signeAbime(match)) && peutCommenter(2, 0.5) && rng() < 0.6) {   // le signe abîmé par un smash, rejoué et perdu
        // (une seule fois par match : 19 novembre, remarque du porteur du projet, elle revenait chaque fois que le signe ressortait)
        moment = "signe_abime"; ctx.signe = ab.signe; ctx.smashAdv = ab.joueur === 1; etat.abimeDit = true;
      } else if (feu.allume && peutCommenter(2, 0.5) && rng() < 0.8) {   // ma main prend feu (8 points de suite ; effets.js)
        moment = "main_en_feu";
      } else if (feu.eteint && peutCommenter(4) && rng() < 0.35) {        // une flamme qui s'éteint (un point perdu)
        moment = "feu_eteint";
      } else if (egalitesAvant >= 2 && peutCommenter(2) && rng() < 0.42) {   // un point enfin gagné après des égalités
        moment = g === 0 ? "apres_egalites_gagne" : "apres_egalites_perdu";
      } else if (g === 0 && !etat.troisPierres && troisMemeSigne(c) !== null && rng() < 0.7) {
        moment = ["trois_pierres", "trois_ciseaux", "trois_feuilles"][troisMemeSigne(c)]; etat.troisPierres = true;   // (une fois par match)
      } else if (etat.serie.n >= 3 && peutCommenter(3) && rng() < (etat.serie.n === 3 ? 0.4 : 0.75)) {   // une réplique par longueur de série
        moment = g === 0 ? "serie_pour" : "serie_contre"; ctx.advFlamme = feu.niveau[1] >= 2; ctx.longueur = etat.serie.n; ctx.serie6 = etat.serie.n === 6; ctx.pile4 = etat.serie.n === 4;
      } else if (auto && peutCommenter(4) && rng() < 0.6) {
        moment = "temps_ecoule"; ctx.balleMatch = evt.balleAvant?.type === "match";
      } else if (etat.obstine && c[n - 1].a !== c[n - 2].a && peutCommenter(2) && rng() < 0.2) {   // (une seule réplique : pas trop souvent)
        moment = "changement"; etat.obstine = false;
        // (une fois sur trois, le dialogue du dégagement : « Il casse enfin la série ! » / « Oui. Dégagement très propre. »)
        if (rng() < 0.35) { const d = dialogue(etat, "changement", rng); if (d) { dialogueFin = d; moment = null; etat.dernierCom = n; } }
      } else if (obstination && !etat.dejaSet.has("obstination") && peutCommenter(3) && rng() < 0.6) {   // (une fois par set au plus)
        moment = "obstination"; etat.obstine = true; ctx.pointGagne = g === 0; etat.dejaSet.add("obstination");
      } else if (g === 1 && recents.length >= 8 && recents.filter(Boolean).length >= 6 && peutCommenter(6) && rng() < 0.7) {
        moment = "lecture_subie";
      } else if (lectureReussie(c) && peutCommenter(5) && rng() < 0.3) {   // (peu de répliques : qu'elles ne reviennent pas trop)
        moment = "lecture_reussie"; ctx.serie4 = etat.serie.joueur === 0 && etat.serie.n >= 4;
      } else if (h && h.type === "match" && peutCommenter(3, 0.5) && rng() < 0.5) {
        moment = "tension"; ctx.balleContre = h.joueur === 1;
      } else if (!h && pointDecisif(match) && peutCommenter(3, 0.5) && rng() < 0.5) {
        moment = "point_decisif"; ctx.quatorze = a === 14;
      } else if (g === 0 && !match.scoresSets.length && b === 0 && a >= 1 && a <= 3 && decisifs.length === a && !etat.cueilliDit && n - etat.dernierCom >= 2 && rng() < (a === 3 ? 0.5 : 0.25)) {
        moment = "cueilli_a_froid"; etat.cueilliDit = true; ctx.troisZeroDebut = a === 3;   // (1, 2 ou 3 points gagnés d'entrée de match)
      } else if (g === 0 && a - b >= 6 && !etat.dejaSet.has("lecon") && peutCommenter(3) && rng() < 0.6) {
        moment = "lecon"; etat.dejaSet.add("lecon");   // (6 points d'avance ou plus dans le set : 17 novembre)
      } else if (seuilMT && a === b && a === seuilMT && !etat.dejaSet.has("money_time") && peutCommenter(2, 0.5) && rng() < 0.7) {
        moment = "money_time"; etat.dejaSet.add("money_time"); ctx.huitPartout = a === 8;
      } else if (seuilMT && g === 1 && a === seuilMT && b === seuilMT + 1 && peutCommenter(2, 0.5) && rng() < 0.6) {
        moment = "rate_money_time";
      } else if (g === 0 && serieAvant.joueur === 1 && serieAvant.n >= 3 && peutCommenter(3) && rng() < 0.3) {
        moment = "contre_cours";   // (un point gagné alors que l'adversaire en avait gagné 3 ou plus d'affilée)
      } else if (g === 1 && ggpp && peutCommenter(3) && rng() < 0.1) {
        moment = "tout_a_refaire";
      } else if (g === 1 && lectureRatee(c) && peutCommenter(5) && rng() < 0.15) {
        moment = "faille_ratee";
      } else if (g === 0 && a - b === 2 && !etat.dejaSet.has("le_break") && peutCommenter(3) && rng() < 0.1) {
        moment = "le_break"; etat.dejaSet.add("le_break");
      } else if (g === 0 && a === b && (etat.egalisations || 0) >= 3 && !etat.dejaSet.has("chasse_patate") && peutCommenter(3) && rng() < 0.6) {
        moment = "chasse_patate"; etat.dejaSet.add("chasse_patate");
      } else if (quatreMeme && !etat.dejaSet.has("quatre_meme") && peutCommenter(3) && rng() < 0.3) {
        moment = "quatre_meme"; etat.dejaSet.add("quatre_meme");
      } else if (cadrage && !etat.cadrageDit && peutCommenter(3) && rng() < 0.35) {
        moment = "cadrage"; etat.cadrageDit = true;
      } else if (g === 0 && dernier.a === 0 && n >= 3 && c[n - 2].gagnant === 1 && c[n - 3].gagnant === 1 && c[n - 2].a === c[n - 3].a && c[n - 2].a !== 0
        && !etat.clignotantDit && peutCommenter(3) && rng() < 0.5) {
        moment = "clignotant"; etat.clignotantDit = true;   // (5 décembre : deux points perdus avec le même signe, puis gagné à Pierre ; une fois par match)
      } else if (g === 0 && n >= 2 && c[n - 2].gagnant === 0 && c[n - 2].a !== dernier.a && !etat.dejaSet.has("deux_signes") && peutCommenter(4) && rng() < 0.08) {
        moment = "deux_signes"; etat.dejaSet.add("deux_signes");   // (5 décembre : deux points gagnés de suite avec deux signes différents ; une fois par set au plus)
      } else if (g === 0 && serieAvant.joueur === 1 && serieAvant.n === 1 && peutCommenter(4) && rng() < 0.03) {
        moment = "riposte";   // (un point repris juste après en avoir perdu un)
      } else if (g === 0 && etat.beauSet < 3 && etat.dernierMoment !== "beau_coup" && peutCommenter(3) && rng() < (ctx.ciseauRetourne ? 0.5 : 0.04)) {
        moment = "beau_coup"; etat.beauSet++;   // un beau coup, selon le signe gagnant (quand rien d'autre n'est à dire ; 0,04 au lieu de 0,15 depuis le 5 novembre, pour laisser la place aux nouvelles situations)
      } else if (peutCommenter(6) && rng() < 0.03) {
        // (5 novembre) quand rien d'autre n'est à dire, rarement : une réplique générale
        moment = "divers"; ctx.pointGagne = g === 0; ctx.varie = n >= 3 && new Set(c.slice(n - 3).map(x => x.a)).size === 3; ctx.mene = a < b;
      }
      // (19 novembre, bibliothèque du porteur du projet) Quand rien d'autre n'est dit : vers le 15e coup, « On assiste à un
      // véritable combat de titans ! » / « Ils jouent depuis deux minutes, Roland. » (4 fois sur 10, une fois par match) ; sur un
      // point gagné, Roland s'emballe et Monique le ramène au signe joué (« Roland, il a simplement fait une feuille. ») : rarement.
      // (19 novembre : on l'entendait un match sur deux ; maintenant une chance sur 7 environ, une fois par match ; un seul dialogue)
      if (!moment && !dialogueFin.length && !h && n >= 14 && n <= 18 && !etat.titansDit && peutCommenter(3) && (etat.titansDit = true) && rng() < 0.15) {
        const d = dialogue(etat, "titans", rng);   // (une seule chance par match, au premier moment possible)
        if (d) { dialogueFin = d; etat.dernierCom = n; etat.reserve = Math.max(0, etat.reserve - 1); }
      } else if (!moment && !dialogueFin.length && !h && g === 0 && !etat.decaleDit && peutCommenter(4) && rng() < 0.05) {
        const k = Math.floor(rng() * POOLS.decale_r.length), o = { genre: etat.genre, signe: dernier.a };
        const d = [ligneMoment(POOLS.decale_r[k], o), ligneMoment(POOLS.decale_m[k], o)];
        if (d.every(l => l && (!etat.audible || etat.audible(l.id)))) { dialogueFin = d; etat.decaleDit = true; etat.dernierCom = n; etat.reserve = Math.max(0, etat.reserve - 1); }
      }
      // Sur une balle de match pour moi, parfois le dialogue « l'immortalité » plutôt qu'une réplique.
      if (moment === "tension" && !ctx.balleContre && rng() < 0.3) {
        const d = dialogue(etat, "balle_de_match", rng);
        if (d) { dialogueFin = d; moment = null; etat.dernierCom = n; etat.reserve = Math.max(0, etat.reserve - 1); }
      }
    }
    // Le public applaudit une série de 4 points d'affilée (puis 8, 12…), mais se tait avant une balle de match.
    if (!evt.finSet && etat.serie.n % 4 === 0 && !(evt.balleApres && evt.balleApres.type === "match")) pub = "serie";
    if (evt.finSet) { etat.ecartMin = 0; etat.persoAvanceMax = 0; etat.serieMaxSet = [0, 0]; etat.dejaSet.clear(); etat.beauSet = 0; etat.egalisations = 0; etat.ballesSetRatees = 0; }
  }
  // Sur une égalité, il peut aussi avoir changé de signe : on n'attend plus.
  if (evt.egalite && etat.obstine && n >= 2 && c[n - 1].a !== c[n - 2].a) etat.obstine = false;

  // Les figures techniques (inventées, façon patinage) : un enchaînement de mes signes qui gagne le point.
  // Parfois seulement (1 fois sur 4), au plus 2 par match, jamais sur une fin de set.
  if (!moment && !evt.egalite && !evt.finSet && evt.gagnant === 0 && etat.figures < 2 && peutCommenter(3)) {
    // (une figure dont les deux dialogues ont été entendus aux derniers matchs attend son tour)
    // (pour les écoles rares, seule la version cassante compte : sinon l'école reviendrait dès que la cassante a été entendue)
    const f = figureDe(c), ds = f && DIALOGUES_IDS[`figure_${f}`];
    const neuve = ds && (ECOLES_REGULIERES.includes(`figure_${f}`) ? ds : ds.slice(0, 1)).some(d => !etat.anciens?.has(baseDe(d[0])));
    const d = neuve && rng() < 0.12 && dialogue(etat, `figure_${f}`, rng);   // (19 novembre : 0,4 → 0,12, elles revenaient un match sur deux)
    if (d) { dialogueFin = d; etat.figures++; etat.dernierCom = n; etat.reserve = Math.max(0, etat.reserve - 1); }
  }
  // Le smash passe avant tout le reste (8 fois sur 10) : réussi (l'adversaire est sonné), sonné (le smash réussi de l'adversaire),
  // raté, bloqué (égalité), ou double. Pas sur la balle de match gagnée : le commentaire de fin de match a la place.
  const issue = issueSmash(smash, evt.gagnant);
  ctx.apresEgalites = egalitesAvant >= 2;   // (le smash gagné juste après 2 égalités : « Il secoue le cocotier ! », 5 novembre)
  if (issue && !evt.finMatch && rng() < 0.8) {
    const smasheur = smash[0] ? 0 : 1;
    moment = smash[0] && smash[1] ? "smash_double" : issue === "gagne" ? (evt.gagnant === 0 ? "smash_reussi" : "smash_sonne")
      : issue === "bloque" ? "smash_bloque" : "smash_rate";
    ctx.smashAdv = smasheur === 1 && !(smash[0] && smash[1]);
    ctx.egalite = !!evt.egalite;   // (le double smash à égalité : « Les deux mains ont la même inspiration… » ; 19 novembre)
    if (!evt.finSet) dialogueFin = [];
  }
  // Les répliques personnalisées d'un joueur du match (18 novembre, « Le Chiromancien ») : quand sa main s'enflamme (8 fois sur 10),
  // quand il enchaîne 3 points ou plus, ou qu'il en perd 3 ou plus de suite (3 fois sur 10, une fois par set au plus), à la place
  // du commentaire (jamais sur une balle de set ou de match, un point décisif ni un smash). Pendant l'échange, seulement les courtes.
  // En duel, la décision ne dépend que du jeu et d'un tirage commun (etat.tirage) : les deux joueurs l'entendent (18 novembre au
  // soir : le Chiromancien entendait ses répliques, son adversaire non ; chaque téléphone tirait de son côté).
  const pe = etat.perso, tire = cle => (etat.tirage ? etat.tirage(cle) : rng());
  const calme = pe && !evt.egalite && !evt.finSet && !evt.finMatch && !issue && !evt.balleAvant && !evt.balleApres && !pointDecisif(match);
  // (24 novembre) le smash réussi d'un bot de Noël : son pouvoir, 85 fois sur 100, à la place du commentaire du smash
  const persoSmash = pe?.bot && issue === "gagne" && evt.gagnant === pe.joueur && !evt.finMatch && POOLS[`perso_${pe.nom}_smash`]
    && tire(`perso_smash:${n}`) < 0.85 ? `perso_${pe.nom}_smash` : null;
  const craque = etat.persoCraqueIci && !evt.finSet && !evt.finMatch && !issue && POOLS[`perso_${pe.nom}_craque`] ? `perso_${pe.nom}_craque` : null;
  if (craque) etat.dejaSet.add("perso_craque");
  etat.persoCraqueIci = false;
  const persoPool = persoSmash || craque || (!calme ? null : etat.persoFeuIci && tire(`perso_feu:${n}`) < 0.8 ? `perso_${pe.nom}_feu`
    : etat.serie.n >= 3 && !etat.dejaSet.has("perso") && tire(`perso:${n}`) < 0.3 ? `perso_${pe.nom}_${etat.serie.joueur === pe.joueur ? "lecture" : "perd"}` : null);
  if (persoPool && !persoPool.endsWith("_feu") && !persoSmash && !craque) etat.dejaSet.add("perso");
  const perso = persoPool && choisirPerso(etat, persoPool, ctx, rng);
  if (perso) { moment = persoPool; dialogueFin = []; }
  // L'accueil du nouveau joueur (19 novembre), pendant son premier match : son premier point gagné, perdu, sa première égalité,
  // vers le 5e coup « lire l'adversaire », vers le 8e le smash ; avant tout le reste (pas en fin de set). Les phrases longues
  // passent aussi pendant l'échange (l'appli les laisse dire, voir annoncer dans app.js).
  // L'ambiance des fêtes (noel.js ; 24 novembre) : une fois par match au plus, sur un point tranquille, de temps en temps.
  if (etat.noel && !etat.noelDit && !perso && n >= 6 && !evt.egalite && !evt.finSet && !evt.finMatch && !issue && !evt.balleAvant
    && !evt.balleApres && !pointDecisif(match) && rng() < 0.12) { moment = "noel_ambiance"; etat.noelDit = true; dialogueFin = []; }
  let accueilL = null;
  if (etat.accueil === 1 && !evt.finSet && !evt.finMatch) {
    const fait = k => etat.accueilDit.has(k);
    const k = evt.egalite ? (!fait("egalite") ? "egalite" : null) : evt.gagnant === 0 && !fait("point_gagne") ? "point_gagne"
      : evt.gagnant === 1 && !fait("point_perdu") ? "point_perdu" : n >= 5 && !fait("lecture") ? "lecture" : n >= 8 && !fait("smash") ? "smash" : null;
    if (k) { etat.accueilDit.add(k); accueilL = choisir(etat, `accueil_${k}`, { ...ctx, court: false }, rng); }
    if (accueilL) { moment = `accueil_${k}`; dialogueFin = []; }
  }
  if (moment) {
    commentaire = accueilL || perso || choisir(etat, moment, ctx, rng);
    if (commentaire) { lignes.push(commentaire); etat.dernierCom = n; etat.reserve = Math.max(0, etat.reserve - 1); }
  }
  etat.dernierMoment = commentaire ? moment : null;
  lignes.push(...dialogueFin);

  const ambiance = match.termine ? "fin" : evt.balleApres && evt.balleApres.type === "match" ? "silence" : "murmure";
  return { lignes, commentaire, dialogue: dialogueFin, public: pub, ambiance };
}

// La main du joueur qui a ses répliques personnalisées s'enflamme (6 points de suite : la petite flamme apparaît ; 18 novembre,
// demande du porteur du projet), et il lui reste une réplique « feu » à dire.
const persoFeu = (etat, feu) => {
  const pe = etat.perso, pool = pe && POOLS[`perso_${pe.nom}_feu`];
  return !!pool && feu.flamme[pe.joueur] && pool.some(e => !etat.dits.has(e.base));
};

// Un point de pénalité (evt : ce que renvoie penaliser) : l'arbitre l'annonce, puis le score comme après un coup ;
// parfois (6 fois sur 10), si c'est moi le fautif, un commentaire sur le temps. Renvoie la même chose qu'annoncerCoup.
export function annoncerPenalite(match, evt, etat, rng = Math.random) {
  const g = evt.gagnant, cote = COTE[g], len = match.format.pointsParSet, court = ecartRequis(len) === 1;
  const lignes = [replique(`arbitre_penalite_${COTE[evt.penalite]}_01`)];
  let pub = null, commentaire = null;
  etat.egalitesDeSuite = 0;
  etat.serie = etat.serie.joueur === g ? { joueur: g, n: etat.serie.n + 1 } : { joueur: g, n: 1 };
  if (evt.finMatch) {
    const [a, b] = [match.sets[g], match.sets[1 - g]];
    const mot = k => slug(["zéro", "un", "deux", "trois"][k]);
    lignes.push(replique(`arbitre_jeu_set_et_match_${cote}_01`));
    if (match.format.setsGagnants > 1) lignes.push(replique(`arbitre_sets_${mot(a)}_a_${mot(b)}_01`));
    else lignes.push(repliqueScore(Math.max(...evt.scoreSet), Math.min(...evt.scoreSet)));
    pub = g === 0 ? "ovation" : "set";
  } else if (evt.finSet) {
    const [pa, pb] = evt.scoreSet;
    lignes.push(replique(`arbitre_${slug(ORDINAUX[match.scoresSets.length - 1])}_set_${cote}_01`), repliqueScore(Math.max(pa, pb), Math.min(pa, pb)));
    pub = "set";
  } else {
    const [a, b] = match.points, h = evt.balleApres;
    if (h) lignes.push(replique(`arbitre_balle_de_${h.type}_${COTE[h.joueur]}_01`));
    else if (pointDecisif(match)) lignes.push(replique("arbitre_point_decisif_01"));
    else if (!court && a === b && a >= len - 1) lignes.push(repliquePartout(a));
  }
  if (evt.finSet) { etat.ecartMin = 0; etat.persoAvanceMax = 0; etat.serieMaxSet = [0, 0]; etat.dejaSet.clear(); }
  if (evt.penalite === 0 && !evt.finMatch && rng() < 0.6) {
    commentaire = choisir(etat, "temps_ecoule", { balleMatch: evt.balleAvant?.type === "match" }, rng);
    if (commentaire) { lignes.push(commentaire); etat.dernierCom = match.coups.length; }
  }
  const ambiance = match.termine ? "fin" : evt.balleApres && evt.balleApres.type === "match" ? "silence" : "murmure";
  return { lignes, commentaire, dialogue: [], public: pub, ambiance };
}
// L'avertissement pour dépassement de temps (fautif : 0 moi, 1 l'adversaire).
export const annonceAvertissement = fautif => replique(`arbitre_avertissement_${COTE[fautif]}_01`);

// Mes trois derniers points gagnés d'affilée l'ont tous été avec la Pierre (les égalités ne comptent pas).
export function troisPierres(c) { return troisMemeSigne(c) === 0; }
// Mes trois derniers points gagnés d'affilée l'ont été avec le même signe : lequel (0, 1, 2), sinon null.
export function troisMemeSigne(c) {
  const points = c.filter(x => x.gagnant !== null).slice(-3);
  return points.length === 3 && points.every(x => x.gagnant === 0 && x.a === points[0].a) ? points[0].a : null;
}

// La figure technique (inventée) que dessinent mes derniers signes, si le dernier gagne le point ; sinon null.
// c : les coups du match (a : mon signe, b : le sien, gagnant : 0 moi, 1 lui, null égalité). Pierre 0, Ciseaux 1, Feuille 2.
export function figureDe(c) {
  const n = c.length, s = c.map(x => x.a), der = k => s.slice(n - k);
  if (!n || c[n - 1].gagnant !== 0) return null;
  const pareils = k => n >= k && der(k).every(x => x === s[n - 1]);
  if (n >= 4 && c.slice(n - 4, n - 1).every(x => x.gagnant === null)) return "parapluie";        // gagné juste après 3 égalités
  if (pareils(4)) return "marteau";                                                                 // 4 fois le même signe (ou plus)
  if (n >= 5) {                                                                                      // 3 fois un signe, puis 2 fois un autre
    const [x1, x2, x3, y1, y2] = der(5);
    if (x1 === x2 && x2 === x3 && y1 === y2 && y1 !== x1) return "valse";
  }
  if (pareils(3)) return "triple_loop";                                                             // 3 fois le même signe
  if (n >= 3 && der(3).join() === "0,2,1") return "tour";                                          // Pierre, Feuille, Ciseaux
  if (n >= 3 && der(3).join() === "1,2,0") return "retro";                                         // Ciseaux, Feuille, Pierre
  if (n >= 3 && s[n - 3] === s[n - 2] && s[n - 1] !== s[n - 2]) return "double_boucle";           // 2 fois un signe, puis un autre
  if (n >= 3 && s[n - 3] === s[n - 1] && s[n - 2] !== s[n - 1]) return "ascenseur";                // un aller-retour
  if (n >= 2 && c[n - 2].gagnant === 1 && s[n - 2] === s[n - 1]) return "boomerang";              // le signe qui vient de perdre, rejoué
  if (n >= 2 && s[n - 1] === c[n - 2].b) return "miroir";                                            // le signe que l'adversaire vient de jouer
  return null;
}

// Temps mort de fin de set : une réplique ou un dialogue, et un mot si le set suivant est décisif.
function finDeSet(match, evt, etat, ctx, rng) {
  // Le joueur qui a ses répliques personnalisées gagne le set (18 novembre) : 3 fois sur 10, une de ses répliques (les longues
  // aussi), avant tout le reste (sauf un set gagné au point décisif) : en duel, le même tirage sur les deux téléphones.
  const pe = etat.perso, plaf = plafondSet(match.format.pointsParSet), pd = plaf !== null && ctx.haut === plaf && ctx.bas === plaf - 1;
  if (!pd && pe && evt.gagnant === pe.joueur && (etat.tirage ? etat.tirage(`perso_set:${match.scoresSets.length}`) : rng()) < 0.3) {
    const x = choisirPerso(etat, `perso_${pe.nom}_lecture`, { ...ctx, court: false }, rng);
    if (x) return [x];
  }
  // La triple buse inversée : n'importe quand en fin de set, rarement, sans explication.
  if (!etat.buse && rng() < 0.12) {
    const d = dialogue(etat, "buse", rng);
    if (d) { etat.buse = true; return d; }
  }
  const out = [], { haut, bas, court } = ctx, len = match.format.pointsParSet;
  // Un set gagné au point décisif (15-14, 10-9) : sa réplique à lui.
  const plafond = plafondSet(len), auPointDecisif = plafond !== null && haut === plafond && bas === plafond - 1;
  const decisifEnSuite = match.sets[0] === match.format.setsGagnants - 1 && match.sets[1] === match.format.setsGagnants - 1;
  const ajoute = x => { if (x) Array.isArray(x) ? out.push(...x) : out.push(x); };
  const surLeFil = auPointDecisif && choisir(etat, "set_point_decisif", { ...ctx, quinze: haut === 15, gagne: evt.gagnant === 0 }, rng);
  // La fin du premier set, selon l'écart (17 novembre, répliques du porteur du projet) : 3-4, 5-6, 7 et plus ; une fois sur deux.
  // (le signe dit : celui du point qui donne le set, quel que soit le vainqueur)
  const ecartSet = haut - bas, premierSet = match.scoresSets.length === 1 && match.format.setsGagnants > 1 && !court && !auPointDecisif;
  const poolPremier = ecartSet >= 7 ? "premier_set_ecrase" : ecartSet >= 5 ? "premier_set_large" : ecartSet >= 3 ? "premier_set_net" : null;
  const finPremier = premierSet && poolPremier && rng() < 0.5
    && choisir(etat, poolPremier, { ...ctx, gagne: evt.gagnant === 0, signe: evt.gagnant === 0 ? ctx.signe : ctx.signeAdv }, rng);
  // Un set partout, à la fin du 2e set d'un match en 2 sets gagnants (18 novembre, répliques d'un testeur) : 7 fois sur 10.
  const partout = !surLeFil && !finPremier && !court && match.format.setsGagnants === 2 && match.sets[0] === 1 && match.sets[1] === 1 && rng() < 0.7
    && choisir(etat, "un_set_partout", { ...ctx, gagne: evt.gagnant === 0 }, rng);
  if (surLeFil) ajoute(surLeFil);
  else if (finPremier) ajoute(finPremier);
  else if (partout) ajoute(partout);
  else if (!court) {
    // (à 5 points d'écart, seulement les répliques « net » : « Pas de chichifoumi », le coup du berger)
    if (haut - bas >= 5) ajoute(choisir(etat, "set_ecrasant", { ...ctx, onzeZero: haut === 11 && bas === 0, net5: haut - bas === 5, gagne: evt.gagnant === 0 }, rng));
    else if (bas >= len - 1) ajoute(choisir(etat, "set_couteau", ctx, rng));
    else if (rng() < 0.5) ajoute(dialogue(etat, "fin_set", rng) || choisir(etat, "resume_set", { ...ctx, gagne: evt.gagnant === 0 }, rng));
    else ajoute(choisir(etat, "resume_set", { ...ctx, gagne: evt.gagnant === 0, unPartout: match.sets[0] === 1 && match.sets[1] === 1 }, rng));
  }
  if (decisifEnSuite && match.format.setsGagnants > 1) {
    // (un seul dialogue : seulement s'il n'a pas été entendu aux derniers matchs, sinon une réplique)
    const dialogueNeuf = !DIALOGUES_IDS.set_decisif.every(d => etat.anciens?.has(baseDe(d[0])));
    // (19 novembre, demande du porteur du projet : chacun son tour en fin de set, le résumé du set, puis le replay, puis l'annonce
    // du set décisif : ces répliques sont marquées « apresReplay », l'appli les garde pour après le replay)
    const x = (dialogueNeuf && rng() < 0.4 && dialogue(etat, "set_decisif", rng)) || choisir(etat, "set_decisif", { ...ctx, troisiemeSet: match.format.setsGagnants === 2 }, rng);
    if (x) ajoute((Array.isArray(x) ? x : [x]).map(l => ({ ...l, apresReplay: true })));
  }
  return out;
}

// Temps mort de fin de match : UN seul commentaire (une réplique ou un dialogue), pour ne pas enchaîner
// les phrases pendant qu'on regarde l'écran de fin (décision du porteur du projet).
function finDeMatch(match, evt, etat, ctx, rng) {
  const un = x => (x ? (Array.isArray(x) ? x : [x]) : []);
  // L'accueil du nouveau joueur (19 novembre) : à la fin de son premier match, et de son troisième.
  if (etat.accueil === 1) { const d = dialogue(etat, evt.gagnant === 0 ? "accueil_victoire" : "accueil_defaite", rng); if (d) return d; }
  if (etat.accueil === 3) { const d = dialogue(etat, "accueil_fin_troisieme", rng); if (d) return d; }
  // Selon l'enjeu (entraînement, tour d'un tournoi) : un dialogue adapté (toujours en finale). Les petites listes passent
  // moins souvent (2 dialogues après une défaite à l'entraînement : on les entendait à chaque fois), pour laisser venir
  // les répliques de victoire et de défaite habituelles.
  // Le match gagné ou perdu au point décisif (15-14, 10-9) : ses répliques passent avant tout. Une finale gagnée ainsi :
  // Roland enchaîne deux répliques (16 novembre, choix du porteur du projet).
  const len = match.format.pointsParSet, plafond = plafondSet(len), [h1, b1] = [Math.max(...evt.scoreSet), Math.min(...evt.scoreSet)];
  if (plafond !== null && h1 === plafond && b1 === plafond - 1) {
    const c2 = { ...ctx, quinze: h1 === 15 }, gagne = evt.gagnant === 0, finale = enFinale(etat);
    if (finale && gagne) {
      const r = [choisir(etat, "sacre_point_decisif", c2, rng), choisir(etat, "sacre_point_decisif", c2, rng)].filter(Boolean);
      if (r.length) return r;
    } else {
      const x = choisir(etat, finale ? "finale_perdue_point_decisif" : gagne ? "match_point_decisif" : "match_perdu_point_decisif", c2, rng);
      if (x) return [x];
    }
  }
  // Le joueur qui a ses répliques personnalisées (18 novembre) : sa victoire ou sa défaite, 4 fois sur 10.
  const pe = etat.perso;
  if (pe && (etat.tirage ? etat.tirage("perso_fin") : rng()) < (pe.bot ? 0.8 : 0.4)) {   // (un bot de Noël : 8 fois sur 10)
    const x = choisirPerso(etat, `perso_${pe.nom}_${evt.gagnant === pe.joueur ? "victoire" : "defaite"}`, ctx, rng);
    if (x) return [x];
  }
  // (18 novembre) David a battu Goliath : le moins bien classé gagne le match (7 fois sur 10)
  if (etat.outsider !== null && etat.outsider !== undefined && evt.gagnant === etat.outsider && rng() < 0.7) {
    const x = choisir(etat, "david_gagne", ctx, rng);
    if (x) return [x];
  }
  // (19 novembre, bibliothèque du porteur du projet) Un dialogue selon le résultat, 35 fois sur 100 : la surprise (le moins bien
  // classé gagne), une série de 3 victoires ou de 3 défaites, une grosse défaite (aucun set, chacun perdu de 5 points ou plus),
  // un match serré (joué jusqu'au set décisif), le favori qui gagne.
  const sg = match.format.setsGagnants, o = etat.outsider, classe = o === 0 || o === 1, serie = etat.serieAvant;
  const resultat = classe && evt.gagnant === o ? "resultat_surprise"
    : evt.gagnant === 0 && serie && serie.victoires + 1 >= 3 ? "resultat_serie_victoires"
    : evt.gagnant === 1 && serie && serie.defaites + 1 >= 3 ? "resultat_serie_defaites"
    : evt.gagnant === 1 && match.sets[0] === 0 && match.scoresSets.every(([a, b]) => b - a >= 5) ? "resultat_grosse_defaite"
    : sg > 1 && match.sets[0] + match.sets[1] === 2 * sg - 1 ? "resultat_serre"
    : classe ? "resultat_favori" : null;
  // (19 novembre : un seul dialogue par résultat ; le match serré et le favori, fréquents, plus rarement : 1 fois sur 10)
  if (resultat && rng() < (resultat === "resultat_serre" || resultat === "resultat_favori" ? 0.1 : 0.35)) { const d = dialogue(etat, resultat, rng); if (d) return d; }
  // Un match en trois sets (19 novembre, commentaires d'un testeur), 4 fois sur 10 : « Au bout du suspense… »
  if (sg === 2 && match.scoresSets.length === 3 && rng() < 0.4) { const x = choisir(etat, "fin_trois_sets", { ...ctx, gagne: evt.gagnant === 0 }, rng); if (x) return [x]; }
  const jeu = etat.jeu && `apres_${etat.jeu}_${evt.gagnant === 0 ? "victoire" : "defaite"}`;
  if (jeu && DIALOGUES_IDS[jeu] && (/finale/.test(jeu) || rng() < partDialogue(jeu))) {
    const d = dialogue(etat, jeu, rng);
    if (d) return d;
  }
  if (evt.gagnant === 0) {
    const premierPerdu = match.scoresSets.length > 1 && match.scoresSets[0][0] < match.scoresSets[0][1];
    const troisZero = match.sets[0] === 3 && match.sets[1] === 0;
    if (etat.finale) {
      const titre = rng() < 0.5 ? un(dialogue(etat, "titre", rng)) : [];
      return titre.length ? titre : un(choisir(etat, "victoire", { ...ctx, finale: true }, rng));
    }
    if (premierPerdu) return un(choisir(etat, "renversement", ctx, rng));
    // (18 novembre) deux sets à zéro, dans un match en 2 sets gagnants : l'analyse de Monique (répliques d'un testeur), 6 fois sur 10
    if (match.format.setsGagnants === 2 && match.sets[1] === 0 && rng() < 0.6) { const x = choisir(etat, "victoire_deux_zero", ctx, rng); if (x) return [x]; }
    // (19 novembre : la victoire ordinaire un peu plus souvent, 0,5 → 0,35, pour entendre ses 40 répliques)
    if (troisZero || rng() < 0.35) return un(choisir(etat, "balle_match_convertie", { ...ctx, troisZero, sansSetPerdu: match.sets[1] === 0 && match.format.setsGagnants > 1 }, rng));
    return un(choisir(etat, "victoire", ctx, rng));
  }
  // (un seul dialogue de fin de match : pas s'il a été entendu aux derniers matchs)
  if (rng() < 0.3 && !DIALOGUES_IDS.fin_match.every(d => etat.anciens?.has(baseDe(d[0])))) return un(dialogue(etat, "fin_match", rng));
  // (« Il était si près du bonheur » : un match perdu de peu, le dernier set à 2 points ou moins, ou au set décisif)
  const der = match.scoresSets.at(-1) || [0, 0], dePeu = Math.abs(der[0] - der[1]) <= 2 || (sg > 1 && match.sets[0] === sg - 1);
  return un(choisir(etat, "defaite", { ...ctx, serre: dePeu }, rng));
}

// « Silence, s'il vous plaît » avant une balle de match : souvent, mais sans le rabâcher.
// Au plus 3 fois par match et 2 fois par set ; après 2 fois d'affilée, il se tait pendant 2 ou 3 balles de match.
// etat : { total, parSet: {}, suite, pause } (gardé pendant le match) ; set : le numéro du set en cours.
export function silenceAvantBalle(etat, set, rng = Math.random) {
  if (etat.pause > 0) { etat.pause--; etat.suite = 0; return false; }
  const ok = etat.total < 3 && (etat.parSet[set] || 0) < 2 && rng() < 0.5;
  if (!ok) { etat.suite = 0; return false; }
  etat.total++; etat.parSet[set] = (etat.parSet[set] || 0) + 1; etat.suite++;
  if (etat.suite >= 2) { etat.suite = 0; etat.pause = rng() < 0.5 ? 2 : 3; }
  return true;
}

// L'arbitre demande le calme : une des 4 façons enregistrées (dispo : le fichier existe), jamais deux fois de suite la même ;
// « Silence, s'il vous plaît » reste la plus fréquente (4 novembre, demande du porteur du projet) : environ une fois sur trois.
export const SILENCES_ARBITRE = ["arbitre_silence_01", "arbitre_silence_02", "arbitre_silence_05", "arbitre_silence_06"];
export function choisirSilence(dispo, dernier = null, rng = Math.random) {
  let ids = SILENCES_ARBITRE.filter(dispo);
  if (ids.length > 1) ids = ids.filter(id => id !== dernier);
  const classique = "arbitre_silence_01", autres = ids.filter(id => id !== classique);
  const id = !ids.length ? classique : ids.includes(classique) && (!autres.length || rng() < 0.45) ? classique : autres[Math.floor(rng() * autres.length)];
  return id;
}

// Annonce du début d'un set : « Premier set. », « Set décisif. »…
export function annonceDebutSet(match) {
  if (match.format.setsGagnants === 1) return replique("arbitre_set_unique_01");
  const decisif = match.sets[0] === match.format.setsGagnants - 1 && match.sets[1] === match.format.setsGagnants - 1;
  if (decisif) return match.format.setsGagnants === 2 ? replique("arbitre_troisieme_et_dernier_set_01") : replique("arbitre_set_decisif_01");
  return replique(`arbitre_${slug(ORDINAUX[match.scoresSets.length])}_set_01`);
}

// ---------------------------------------------------------------- avant le match : le speaker
// Ce que le speaker peut dire d'un joueur, du plus marquant au plus banal.
// rel : { advId (pour la revanche), niveauMoi, niveauAdv }
export function etiquettesDe(P, { advId = null, niveauMoi = null, niveauAdv = null } = {}) {
  if (!P || !P.matchs) return ["debutant"];
  const out = [], contreLui = advId ? (P.derniers || []).find(d => d.adv === advId) : null;
  if (contreLui && !contreLui.gagne) out.push("laver_affront");
  if (niveauMoi !== null && niveauAdv !== null && niveauMoi - niveauAdv >= 150) out.push("patron");
  if (P.serieEnCours >= 5) out.push("serie");
  else if (P.serieEnCours >= 3) out.push("invaincu");
  if (P.tournoisGagnes >= 1) out.push("trophee");
  if (P.derniers?.[0] && !P.derniers[0].gagne && !out.includes("laver_affront")) out.push("faim");
  if (P.lisibles >= 30 && indiceImprevisibilite(P.devines / P.lisibles) >= 80) out.push("imprevisible");
  if (P.matchs >= 100) out.push("habitue");
  return out;
}
// Une seule étiquette : souvent la plus marquante, parfois une autre, et parfois rien (sauf pour un début).
export function etiquetteDe(P, rel = {}, rng = Math.random) {
  const l = etiquettesDe(P, rel);
  if (l[0] === "debutant") return "debutant";
  if (!l.length) return rng() < 0.3 ? "figuration" : null;
  if (rng() < 0.2) return null;
  return rng() < 0.6 ? l[0] : l[Math.floor(rng() * l.length)];
}

// Les situations du match que le speaker peut relever.
export function situationsDuMatch({ humain = false, dejaJoues = false, niveauMoi = null, niveauAdv = null, memePays = false,
  date = new Date(), rapide = false, officiel = false, setsGagnants = 2 } = {}) {
  const s = [], h = date.getHours();
  if (humain && dejaJoues) s.push("revanche");
  if (niveauMoi !== null && niveauAdv !== null) {
    if (niveauAdv - niveauMoi >= 150) s.push("david_goliath");
    else if (humain && Math.abs(niveauAdv - niveauMoi) <= 15) s.push("coude_a_coude");
  }
  if (humain && memePays) s.push("compatriotes");
  if (h >= 23 || h < 5) s.push("nuit");
  else if (h >= 5 && h < 9) s.push("matin");
  if (date.getDay() === 0) s.push("dimanche");
  if (rapide) s.push("partie_rapide");
  if (officiel) s.push("officiel");
  if (setsGagnants === 1) s.push("un_set");
  if (setsGagnants >= 3) s.push("marathon");
  if (!humain) s.push("contre_bot");
  return s;
}
// Les plus rares d'abord : une revanche ou un David contre Goliath se remarquent plus qu'un match du dimanche.
const RARES = ["revanche", "david_goliath", "compatriotes", "coude_a_coude", "nuit", "matin", "partie_rapide"];

const TOURS = ["huitiemes", "quarts", "demis", "finale"];

// moi, adv : { surnom (voir surnomDe), genre, etiquette, bot (id d'un bot) }.
// tour : "huitiemes", "quarts", "demis", "finale" (ou null) ; sng : premier tour d'un Sit & Go.
// situations : situationsDuMatch() ; recents : les phrases dites aux derniers matchs (on évite de les répéter).
// Renvoie { speaker, commentaires } : les deux listes de répliques, dans l'ordre. (Les surnoms dits par Roland : abandonnés le
// 3 novembre, décision du porteur du projet ; les surnoms restent écrits.)
export function annoncesAvantMatch({ moi = {}, adv = {}, tour = null, sng = false, humain = false, genre = "m",
  situations = [], recents = [], jeu = null, audible = null, memoire = null, heure = null, perso = null, tirage = null, accueil = 0 } = {}, rng = Math.random) {
  const deja = new Set(recents);
  // Une version de la phrase, en évitant celles déjà entendues récemment.
  const dire = (cle, g = "m") => {
    const n = nbSpeaker(cle), ks = [...Array(n).keys()];
    const neuves = ks.filter(k => !deja.has(ligneSpeaker(cle, k, g).id));
    const k = (neuves.length ? neuves : ks)[Math.floor(rng() * (neuves.length || n))];
    return ligneSpeaker(cle, k, g);
  };
  const sp = [];
  if (sng) sp.push(ligneSpeaker("sit_and_go", 0));
  else if (TOURS.includes(tour)) sp.push(ligneSpeaker(tour, 0));
  else sp.push(dire("bienvenue"));
  if (situations.length) {
    const rares = situations.filter(x => RARES.includes(x));
    const liste = rares.length && rng() < 0.7 ? rares : situations;
    sp.push(dire(liste[Math.floor(rng() * liste.length)]));
  }
  sp.push(dire("coin_jaune"));
  if (moi.etiquette) sp.push(ligneSpeaker(moi.etiquette, 0, moi.genre));
  sp.push(dire("coin_rouge", moi.genre));
  if (adv.bot && CATALOGUE.has(`speaker_bot_${adv.bot}_01`)) sp.push(CATALOGUE.get(`speaker_bot_${adv.bot}_01`));
  else {
    if (adv.etiquette) sp.push(ligneSpeaker(adv.etiquette, 0, adv.genre));
  }
  if (humain && moi.surnom && adv.surnom && moi.surnom.texte === adv.surnom.texte) sp.push(dire("miroir"));
  sp.push(dire("cloture"));

  // Les commentateurs lancent le match (en évitant, eux aussi, ce qu'ils ont dit récemment).
  const etat = nouvelEtatAnnonces({ humain, genre });
  etat.audible = audible;
  // L'avant-match dure 10 à 15 secondes (19 novembre, demande du porteur du projet : avant, de 2 à 7 secondes selon le tirage) :
  // l'ouverture de Roland (« Mesdames et messieurs, c'est le choc du soir… »), le cœur (les dialogues habituels, ou Monique qui
  // pose le décor) et, s'il manque du temps, le lancement (« Les mains sont prêtes… C'est parti ! »). La durée est estimée
  // d'après le texte (24 caractères par seconde pour Roland, 21 pour Monique, à la vitesse du jeu ; une demi-seconde entre deux).
  const anciensAvant = new Set(recents.map(baseDe));
  const duree = l => l.texte.length / (l.role === "commentatrice" ? 21 : 24) + 0.5, total = ls => ls.reduce((t, l) => t + duree(l), 0);
  const tirer = pool => choisir({ ...etat, anciens: anciensAvant, dits: new Set() }, pool, {}, rng);
  const finAvant = coms => {
    let c = (coms || []).filter(Boolean);
    const place = l => l && total(c) + duree(l) <= 15;
    const intro = c.some(l => /_presentation_direct_|_perso_\w+_presentation_|perso_\w+_avant/.test(l.id));
    if (!intro && total(c) < 10) { const o = tirer("avant_ouverture"); if (place(o)) c = [o, ...c]; }
    if (total(c) < 9.5) { const m = tirer("avant_coeur"); if (place(m)) c = [...c, m]; }
    if (total(c) < 11) { const x = tirer("avant_lancement"); if (place(x)) c = [...c, x]; }
    return { speaker: sp.filter(Boolean), commentaires: c };
  };
  // (seulement les 6 derniers dialogues : sinon, au bout de quelques matchs, ils seraient tous écartés et plus rien ne serait dit)
  const dialoguesRecents = recents.filter(id => /^commentateur_dialogue_avant_match_/.test(id)).slice(0, 6);
  dialoguesRecents.forEach(id => { const m = /_avant_match_(\d\d)/.exec(id); if (m) etat.dialoguesDits.add(`avant_match_${+m[1] - 1}`); });
  // L'accueil du nouveau joueur (accueil : 1, 2 ou 3 ; 19 novembre) : avant son premier match, les trois dialogues de bienvenue
  // (les règles, Boomerang) ; avant le 2e et le 3e, un dialogue, puis l'ouverture et le lancement habituels.
  if (accueil === 1) {
    const l = DIALOGUES_IDS.accueil_bienvenue.flatMap((_, k) => ligneDialogue("accueil_bienvenue", k, genre)).filter(x => x && (!audible || audible(x.id)));
    if (l.length) return { speaker: sp.filter(Boolean), commentaires: l };
  }
  if (accueil === 2 || accueil === 3) { const d = dialogue(etat, accueil === 2 ? "accueil_deuxieme" : "accueil_troisieme", rng); if (d) return finAvant(d); }
  // Le joueur qui a ses répliques personnalisées (perso : { nom, joueur } ; 18 novembre) : 4 fois sur 10, sa présentation (une
  // réplique) ou, une fois sur trois, un dialogue sur lui ; en évitant ce qui a été entendu aux derniers matchs.
  if (perso && (tirage ? tirage("perso_avant") : rng()) < (perso.bot ? 0.9 : 0.4)) {   // (un bot de Noël : 9 fois sur 10)   // (tirage : en duel, le même sur les deux téléphones)
    const e2 = { ...etat, anciens: new Set(recents.map(baseDe)), dialoguesDits: new Set(etat.dialoguesDits) };
    const d = DIALOGUES_IDS[`perso_${perso.nom}_avant`] && rng() < 0.35 && dialogue(e2, `perso_${perso.nom}_avant`, rng);
    const l = !d && choisir(e2, `perso_${perso.nom}_presentation`, {}, rng);
    if (d || l) return finAvant(d || [l]);
  }
  // Un dialogue selon la situation (une fois sur deux), s'il n'a pas été entendu aux derniers matchs.
  // Selon l'enjeu (entraînement, tour d'un tournoi) : un dialogue adapté, 8 fois sur 10 (toujours en finale).
  if (jeu && DIALOGUES_IDS[`avant_${jeu}`] && (/finale/.test(jeu) || rng() < partDialogue(`avant_${jeu}`))) {
    const recentsJeu = recents.filter(id => id.startsWith(`commentateur_dialogue_avant_${jeu}_`)).slice(0, 4);
    recentsJeu.forEach(id => { const m = /_(\d\d)(_f)?$/.exec(id); if (m) etat.dialoguesDits.add(`avant_${jeu}_${+m[1] - 1}`); });
    const d = dialogue(etat, `avant_${jeu}`, rng);
    if (d) return finAvant(d);
  }
  // (18 novembre) le tout premier match d'un des deux joueurs, en duel : un dialogue de bienvenue, 7 fois sur 10.
  if (humain && (moi.etiquette === "debutant" || adv.etiquette === "debutant") && rng() < 0.7) {
    const d = dialogue(etat, "avant_debutant", rng);
    if (d) return finAvant(d);
  }
  // Le souvenir du dernier match contre le même adversaire (commentaireMemoire), 6 fois sur 10.
  if (memoire?.length && rng() < 0.6) return finAvant(memoire);
  const contexte = tour === "finale" ? "avant_finale" : situations.includes("revanche") ? "avant_revanche"
    : situations.includes("nuit") ? "avant_nuit" : situations.includes("contre_bot") ? "avant_bot" : null;
  const contexteRecent = contexte && recents.slice(0, 20).includes(`commentateur_dialogue_${contexte}_01`);
  let com = null;
  if (contexte && !contexteRecent && rng() < 0.5) return finAvant(dialogue(etat, contexte, rng) || []);
  else if (humain && rng() < 0.5) com = choisir(etat, "humain", {}, rng);
  // Parfois, une seule phrase au lieu d'un dialogue : entre amis, une revanche, un grand match, ou n'importe quel match.
  if (!com && rng() < 0.35) {
    const seul = humain && !situations.includes("partie_rapide") && rng() < 0.6 ? "avant_seul_amis"
      : situations.includes("revanche") && rng() < 0.6 ? "avant_seul_revanche" : (tour || jeu) && rng() < 0.5 ? "avant_seul_grand" : "avant_seul";
    com = choisir(etat, seul, {}, rng) || choisir(etat, "avant_seul", {}, rng);
  }
  // Roland interroge Monique (18 novembre, idée du porteur du projet), une fois sur quatre : « Bienvenue… en direct du court
  // central », puis la question et la réponse (seulement les 6 derniers entendus sont évités).
  if (!com && rng() < 0.25) {
    recents.filter(id => /^commentateur_dialogue_avant_monique_/.test(id)).slice(0, 6)
      .forEach(id => { const m = /_avant_monique_(\d\d)/.exec(id); if (m) etat.dialoguesDits.add(`avant_monique_${+m[1] - 1}`); });
    let d = dialogue(etat, "avant_monique", rng);
    // (le signe porte-bonheur : Feuille, Pierre ou Ciseaux, une fois sur trois chacun ; seulement une réponse enregistrée)
    if (d?.length === 2 && /_avant_monique_03$/.test(baseDe(d[0].id))) {
      const autres = POOLS.monique_porte_bonheur.map(e => ligneMoment(e, { genre })).filter(l => l && (!audible || audible(l.id)));
      const k = Math.floor(rng() * 3);
      if (k < 2 && autres[k]) d = [d[0], autres[k]];
    }
    if (d) {
      // (la formule d'ouverture : une au hasard, en évitant celles entendues récemment)
      const h = heure ?? new Date().getHours();
      const intro = choisir({ ...etat, anciens: new Set(recents.map(baseDe)) }, "presentation_direct", { soir: h >= 18 || h < 5 }, rng);
      return finAvant(intro ? [intro, ...d] : d);
    }
  }
  return finAvant(com ? [com] : rng() < 0.85 ? dialogue(etat, "avant_match", rng) || [] : []);
}

// La mémoire du dernier match (voir memoireDuDernier, historique-mains.js) : les répliques à dire avant le match (une seule,
// ou un dialogue Roland → Monique), ou null. Les souvenirs (balle sauvée, défaite sèche, revanche, bilan…) passent avant
// l'ouverture. genreMoi, genreAdv : pour « il » ou « elle » ; audible : seulement des répliques enregistrées.
export function commentaireMemoire(mem, { genreMoi = "m", genreAdv = "m", audible = null } = {}, rng = Math.random) {
  if (!mem) return null;
  const v = mem.v || 0, d = mem.d || 0, total = v + d;
  const entendu = lignes => lignes.length > 0 && lignes.every(l => l && (!audible || audible(l.id)));
  // Une réplique d'un moment (tirée au hasard parmi celles qu'on entend), ou un dialogue.
  const moment = (cle, genre, signeAdv = mem.ouverture ?? 0) => () => {
    const ok = (POOLS[cle] || []).map(item => [ligneMoment(item, { genre, signeAdv })]).filter(entendu);
    return ok.length ? ok[Math.floor(rng() * ok.length)] : null;
  };
  const dia = (cle, genre = "m") => () => {
    const ok = (DIALOGUES_IDS[cle] || []).map((_, k) => ligneDialogue(cle, k, genre)).filter(entendu);
    return ok.length ? ok[Math.floor(rng() * ok.length)] : null;
  };
  // « il » gagnant ou perdant du dernier match, dont l'autre est dit « lui » au masculin (« contre lui »).
  const gagnant = mem.gagne ? genreMoi : genreAdv, perdant = mem.gagne ? genreAdv : genreMoi;
  const cands = [];
  if (mem.balleSauvee) cands.push(moment("memoire_balle_sauvee", genreMoi));
  if (mem.defaiteSeche) cands.push(moment("memoire_defaite_seche", genreMoi));
  if (mem.gagne === false) cands.push(dia("memoire_revanche"));
  if (mem.serre) cands.push(moment("memoire_serre", genreMoi));
  if (mem.long) cands.push(moment("memoire_long", genreMoi));
  if (mem.serre || mem.long) cands.push(dia("memoire_marquant"));
  if (mem.belle) cands.push(moment("memoire_belle", genreMoi));
  if (mem.habitude) cands.push(moment("memoire_habitude", mem.habitude === "moi" ? genreMoi : genreAdv));
  // La série en cours : le nombre de victoires d'affilée (« il » : celui qui enchaîne), ou de défaites (« il » : celui qui les subit).
  if (mem.serie?.n >= 3) {
    const k = mem.serie.n >= 6 ? "plus" : mem.serie.n, moiGagne = mem.serie.gagnant === "moi";
    cands.push(moment(`memoire_serie_${k}`, moiGagne ? genreMoi : genreAdv));
    cands.push(moment(`memoire_defaites_${k}`, moiGagne ? genreAdv : genreMoi));
  }
  if (total >= 5) cands.push(moment("memoire_habitues", genreMoi));
  if (total >= 3) cands.push(dia("memoire_habitues"));
  if (total >= 3 && v !== d) cands.push(moment("memoire_mene", v > d ? genreMoi : genreAdv));
  if (v === 0 && d >= 2) cands.push(moment("memoire_jamais_battu", genreMoi));
  if ((mem.jours || 0) >= 7) cands.push(moment("memoire_retrouvailles", genreMoi));
  if (typeof mem.gagne === "boolean") {
    if (gagnant === "f" || perdant === "m") cands.push(moment("memoire_dernier_gagne", gagnant));
    if (perdant === "f" || gagnant === "m") cands.push(moment("memoire_dernier_perdu", perdant));
  }
  if (mem.renverse) cands.push(moment("memoire_renverse", gagnant));
  if (mem.favori && mem.favori.part >= 0.45) cands.push(moment("memoire_favori", genreAdv, mem.favori.signe));
  const ouverture = mem.ouverture !== null && mem.ouverture !== undefined ? moment("memoire_ouverture", genreAdv) : null;
  // On tire parmi les souvenirs (7 fois sur 10 s'il y a aussi l'ouverture) ; si rien n'est enregistré, on essaie l'ouverture.
  const ordre = cands.length && (!ouverture || rng() < 0.7) ? [cands, ouverture ? [ouverture] : []] : [ouverture ? [ouverture] : [], cands];
  for (const liste of ordre) {
    const reste = [...liste];
    while (reste.length) {
      const lignes = reste.splice(Math.floor(rng() * reste.length), 1)[0]();
      if (lignes) return lignes;
    }
  }
  return null;
}
// Après le premier coup : il rejoue la même ouverture qu'au dernier match (une réplique ou le dialogue), ou il en change
// (une fois sur deux). Les répliques à dire, ou null.
export function commentaireMemeOuverture(mem, signeAdv, { genreAdv = "m", audible = null } = {}, rng = Math.random) {
  if (!mem || mem.ouverture === null || mem.ouverture === undefined) return null;
  const entendu = lignes => lignes.every(l => l && (!audible || audible(l.id)));
  const ok = mem.ouverture === signeAdv
    ? [...POOLS.memoire_meme_ouverture.map(item => [ligneMoment(item, { genre: genreAdv })]),
      ...DIALOGUES_IDS.memoire_meme_ouverture.map((_, k) => ligneDialogue("memoire_meme_ouverture", k, genreAdv))].filter(entendu)
    : rng() < 0.5 ? POOLS.memoire_change_ouverture.map(item => [ligneMoment(item, { genre: genreAdv })]).filter(entendu) : [];
  return ok.length ? ok[Math.floor(rng() * ok.length)] : null;
}

// ---------------------------------------------------------------- après une finale : l'interview
// gagne : le joueur a remporté la finale. Renvoie la question (réplique du journaliste),
// trois réponses au choix (texte seulement) et le mot de la fin.
export function interview(gagne, rng = Math.random) {
  const cle = gagne ? "question" : "question_defaite";
  const question = ligneJournaliste(cle, Math.floor(rng() * JOURNALISTE[cle].length));
  const reste = [...(gagne ? REPONSES_INTERVIEW : REPONSES_DEFAITE)];
  const reponses = [];
  while (reponses.length < 3 && reste.length) reponses.push(reste.splice(Math.floor(rng() * reste.length), 1)[0]);
  const conclusion = ligneJournaliste("conclusion", Math.floor(rng() * JOURNALISTE.conclusion.length));
  return { champion: gagne ? ligneSpeaker("champion", 0) : null, question, reponses, conclusion };
}

// ---------------------------------------------------------------- le commentaire des statistiques du match
// (19 novembre, demande du porteur du projet) Sur le panneau des statistiques : Roland lance, Monique (parfois Roland) commente
// le chiffre le plus marquant de CE match, comparé aux habitudes du joueur du téléphone quand on les connaît.
// info : { st (statsDuMatch), mes (les stats du match de l'appli : balles, lectures, remontée, premier set perdu), carriere
// ({ signes : [P, C, F] sur tous ses matchs avant celui-ci, devines, lisibles }), gagne, outsider (0 moi, 1 lui, null),
// scoresSets, pointsParSet, reserveUtilisee (ms), tempsMoyen (ms ou null) }. Renvoie la liste des situations remplies, de la plus
// marquante à la moins marquante : [{ pool, signe? }].
export function situationsStats(info) {
  const { st, mes = {}, carriere = {}, gagne = false, outsider = null, scoresSets = [], pointsParSet = 11, reserveUtilisee = 0, tempsMoyen = null } = info;
  const n0 = st.signes[0][0] + st.signes[0][1] + st.signes[0][2], n1 = st.signes[1][0] + st.signes[1][1] + st.signes[1][2];
  const fr = st.signes[0].map(x => (n0 ? x / n0 : 0)), fr1 = st.signes[1].map(x => (n1 ? x / n1 : 0));
  const top = fr.indexOf(Math.max(...fr)), top1 = fr1.indexOf(Math.max(...fr1));
  const totC = (carriere.signes || [0, 0, 0]).reduce((a, b) => a + b, 0), frC = (carriere.signes || [0, 0, 0]).map(x => (totC ? x / totC : 0));
  const connu = totC >= 60, favC = frC.indexOf(Math.max(...frC));
  const impC = carriere.lisibles >= 30 ? indiceImprevisibilite(carriere.devines / carriere.lisibles) : null, imp = st.imprevisibilite[0];
  const taux = ([a, b], min = 4) => (b >= min ? a / b : null);
  const decisifs = st.reussite[0][1], [p0, p1] = st.points;
  const out = [], si = (ok, pool, signe) => { if (ok) out.push({ pool, ...(signe !== undefined ? { signe } : {}) }); };
  // 1. Ce qui sort de ses habitudes
  si(connu && frC[favC] >= 0.42 && n0 >= 10 && fr[favC] <= 0.15, "stats_favori_oublie", favC);
  si(connu && n0 >= 10 && fr[top] >= 0.5 && frC[top] < 0.28, "stats_signe_inhabituel", top);
  si(impC !== null && impC >= 70 && imp !== null && imp <= 40, "stats_plus_lisible");
  si(impC !== null && imp !== null && imp - impC >= 25, "stats_plus_imprevisible");
  si(connu && frC[favC] >= 0.42 && n0 >= 12 && fr.every(x => x >= 0.26 && x <= 0.41), "stats_equilibre_inhabituel");
  si(connu && n0 >= 10 && fr[top] >= 0.5 && frC[top] >= 0.38 && top === favC, "stats_signe_habitude", top);
  // 2. Les grands faits du match
  si(outsider === 0 && gagne, "stats_exploit");
  si(gagne && mes.premierSetPerdu && scoresSets.length > 1, "stats_renverse");
  si(gagne && st.premiersPoints.length === 3 && st.premiersPoints.every(g => g === 1), "stats_reaction");
  // 3. Sa façon de jouer dans ce match
  si(st.coups >= 12 && taux(st.changeSigne[0], 10) >= 0.8, "stats_insaisissable");
  si(st.repetition[0].n >= 4, "stats_entete", st.repetition[0].signe);
  si(taux(st.changeApresEgalite[0]) >= 0.85, "stats_change_egalite");
  si(taux(st.changeApresPerte[0]) >= 0.85, "stats_change_perte");
  si(taux(st.changeApresPerte[0]) !== null && taux(st.changeApresPerte[0]) <= 0.2, "stats_garde_perte");
  si(st.apresEgalite[0] >= 3 && st.apresEgalite[0] >= 2 * st.apresEgalite[1], "stats_apres_egalite");
  si((mes.lecturesReussies || 0) >= 3, "stats_lecture");
  // (le signe préféré de son adversaire : l'a-t-il puni ?)
  const contre = st.coupsContre?.[top1];
  si(n1 >= 10 && fr1[top1] >= 0.45 && contre && contre[1] >= 5 && contre[0] / contre[1] >= 0.6, "stats_adv_contre", top1);
  si(n1 >= 10 && fr1[top1] >= 0.45 && contre && contre[1] >= 5 && contre[0] / contre[1] <= 0.3, "stats_adv_ignore", top1);
  si(n0 >= 10 && n1 >= 10 && top === top1 && fr[top] >= 0.4 && fr1[top1] >= 0.4, "stats_meme_favori");
  si(imp !== null && st.imprevisibilite[1] !== null && Math.abs(imp - st.imprevisibilite[1]) >= 45, "stats_styles");
  // 4. Les moments clés
  si((mes.ballesObtenues || 0) >= 2 && mes.ballesConverties === mes.ballesObtenues, "stats_balles_converties");
  si((mes.ballesObtenues || 0) >= 3 && (mes.ballesConverties || 0) <= mes.ballesObtenues / 3, "stats_balles_gachees");
  si(st.smashs[0][0] >= 2, "stats_smashs");
  si(st.smashs[0][1] >= 2 && st.smashs[0][0] === 0, "stats_smashs_rates");
  si(st.coups >= 15 && st.smashs[0][1] === 0, "stats_sans_smash");
  si(st.serie[0] >= 6, "stats_serie");
  si((mes.meilleureRemontee || 0) >= 4, "stats_remontee");
  const serres = scoresSets.filter(([a, b]) => Math.min(a, b) >= pointsParSet - 2);
  si(serres.length >= 1 && serres.every(([a, b]) => a > b), "stats_fins_serrees");
  si(st.premiersPoints.length === 3 && st.premiersPoints.every(g => g === 0), "stats_depart");
  si(decisifs >= 8 && taux(st.reussite[0], 8) >= 0.75, "stats_reussite");
  si(taux(st.memeApresGain[0]) >= 0.75, "stats_insiste");
  si(reserveUtilisee >= 12000, "stats_reflechi");
  si(tempsMoyen !== null && tempsMoyen <= 2500 && st.coups >= 12, "stats_vite");
  si(outsider === 1 && (!gagne || scoresSets.length >= 3), "stats_favori_souffre");
  si(st.coups >= 15 && st.egalites / st.coups >= 0.35, "stats_egalites");
  si(!connu && n0 >= 10 && fr[top] >= 0.5, "stats_signe_inconnu", top);
  si(!connu && n0 >= 12 && fr.every(x => x >= 0.26 && x <= 0.41), "stats_equilibre");
  si(decisifs >= 10 && Math.abs(p0 - p1) <= 2, "stats_serre");
  si(decisifs >= 10 && Math.max(p0, p1) >= 2 * Math.max(1, Math.min(p0, p1)), "stats_domination");
  out.push({ pool: "stats_rien" });
  return out;
}
// Le dialogue des statistiques : [Roland qui lance, l'analyse], ou null (une fois sur deux, ou rien d'enregistré). On tire parmi
// les trois situations les plus marquantes (la première plus souvent), en évitant les répliques entendues aux derniers matchs.
export function commentaireStats(info, { genre = "m", audible = null, anciens = [], rng = Math.random } = {}) {
  // (3 fois sur 4 : 19 novembre, demande du porteur du projet, trois matchs de suite sans ; une fois sur deux avant)
  if (rng() >= 0.75) return null;
  const ok = l => l && (!audible || audible(l.id)), vus = new Set(anciens.map(baseDe));
  const tirer = (pool, signe = 0) => {
    const l = (POOLS[pool] || []).map(e => ligneMoment(e, { genre, signe })).filter(ok);
    const neufs = l.filter(x => !vus.has(baseDe(x.id))), g = neufs.length ? neufs : l;
    return g.length ? g[Math.floor(rng() * g.length)] : null;
  };
  const sits = situationsStats(info).map(s => ({ ...s, l: tirer(s.pool, s.signe ?? 0) })).filter(s => s.l).slice(0, 3);
  const lance = tirer("stats_lance");
  if (!sits.length || !lance) return null;
  const r = rng(), choix = sits[r < 0.6 || sits.length === 1 ? 0 : r < 0.85 || sits.length === 2 ? 1 : 2];
  return [lance, choix.l];
}
