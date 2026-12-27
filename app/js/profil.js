// Fiche joueur : carte d'identité sportive qui se remplit toute seule au fil des matchs.
// Pour l'instant elle est gardée sur le téléphone (voir stockage.js).
import { CRI_DEFAUT, criValide } from "./celebrations.js";
import { flairEtEndurance } from "./flair.js";
import { possede, gesteValide, celebrationValide, cadreValide, routineChoisie } from "./catalogue.js";
import { additionner, compterMatch } from "./lecture-adversaire.js";
import { ouverturesVides, compterOuvertures, ajouterOuvertures, RENCONTRES_OUVERTURES } from "./ouvertures.js";
import { ARRACHES_CLES, SGF_CLES } from "./stats-match.js";
import { enAnglais, t as tr } from "./langue.js";

export const ELO_DEPART = 1200;
export const K_ELO = 32;

// Les trophées (appelés « titres » dans le code), rangés par familles. Les plus durs de chaque famille
// débloquent un élément d'avatar (objet : [type, clé] de avatar.js).
export const FAMILLES = [
  { id: "fairplay", nom: "Fair-play", icone: "🤝" },
  { id: "remontees", nom: "Remontées", icone: "🔥" },
  { id: "series", nom: "Séries", icone: "⚡" },
  { id: "endurance", nom: "Endurance et habitudes", icone: "⏱️" },
  { id: "tournois", nom: "Tournois", icone: "🏆" },
  { id: "cercles", nom: "Cercles", icone: "👥" },
  { id: "duels", nom: "Duels", icone: "⚔️" },
  { id: "carriere", nom: "Carrière", icone: "🏅" },
  { id: "noel", nom: "Noël", icone: "🎄" },   // (24 novembre : l'événement de Noël, noel.js ; visible pendant les fêtes, ou une fois obtenu)
];
export const TITRES = [
  // (24 novembre) le calendrier de l'Avent complet (avent-logique.js)
  { id: "avent_complet", famille: "noel", noel: true, nom: "Calendrier complet", desc: "Ouvrir les 24 cases du calendrier de l'Avent." },
  { id: "esprit_noel", famille: "noel", noel: true, nom: "Esprit de Noël", desc: "Jouer 12 matchs pendant les fêtes (du 1er décembre au 6 janvier)." },
  // (28 novembre) les décors de camp à gagner (decors-camp.js) ; le Champion de Noël : le 1er du Challenge de Noël
  { id: "bonhomme_vaincu", famille: "noel", noel: true, nom: "Bonhomme fondu", desc: "Battre le Bonhomme de neige pendant les fêtes.", debloque: "le décor de camp « Bonhomme de neige »", objet: ["camp", "bonhomme"] },
  { id: "champion_noel", famille: "noel", noel: true, nom: "Champion de Noël", desc: "Finir 1er du Challenge de Noël.", debloque: "la bague du Champion de Noël et le décor de camp « Nuit étoilée » (toute l'année)", objet: ["camp", "nuit"], objet2: ["bague", "perenoel"] },
  { id: "gentleman", famille: "fairplay", nom: "Gentleman", desc: "Serrer la main franchement ou normalement 10 fois.", debloque: "le geste du check à l'adversaire", objet: ["geste", "check"] },
  { id: "main_tendue", famille: "fairplay", nom: "Main tendue", desc: "Serrer chaleureusement la main après 10 défaites." },
  { id: "glacon", famille: "fairplay", nom: "Glaçon", desc: "Serrer la main froidement 10 fois. Monique approuve." },
  { id: "fairplay", famille: "fairplay", nom: "Fair-play", desc: "Serrer chaleureusement la main 50 fois.", debloque: "le gant bicolore", objet: ["gantMotif", "bicolore"] },
  { id: "jusquau_bout", famille: "fairplay", nom: "Jusqu'au bout", desc: "Jouer 25 duels en ligne sans abandonner." },

  { id: "sangfroid", famille: "remontees", nom: "Sang-froid", desc: "Sauver une balle de match.", debloque: "le poignet or", objet: ["poignet", "or"] },
  { id: "remontada", famille: "remontees", nom: "Remontada", desc: "Gagner après avoir perdu le premier set.", debloque: "le motif étoile", objet: ["motif", "etoile"] },
  { id: "phenix", famille: "remontees", nom: "Phénix", desc: "Gagner un match après avoir sauvé une balle de match.", debloque: "le geste du doigt « non, non, non »", objet: ["geste", "non_non"] },
  { id: "lazare", famille: "remontees", nom: "Lazare", desc: "Gagner un set après avoir eu 5 points de retard." },
  { id: "houdini", famille: "remontees", nom: "Houdini", desc: "Sauver 10 balles de match au total.", debloque: "le poignet argent", objet: ["poignet", "argent"] },

  { id: "premier", famille: "series", nom: "Première victoire", desc: "Gagner un match." },
  { id: "rouleau", famille: "series", nom: "Rouleau compresseur", desc: "Gagner 6 points d'affilée.", debloque: "le motif éclair", objet: ["motif", "eclair"] },
  { id: "implacable", famille: "series", nom: "Implacable", desc: "Gagner 10 points d'affilée." },
  { id: "invincible", famille: "series", nom: "Invincible", desc: "Gagner 3 matchs d'affilée.", debloque: "le fond or", objet: ["fond", "or"] },
  { id: "intouchable", famille: "series", nom: "Intouchable", desc: "Gagner 5 matchs d'affilée." },
  { id: "legende", famille: "series", nom: "Légende vivante", desc: "Gagner 10 matchs d'affilée.", debloque: "les coutures dorées", objet: ["gantMotif", "coutures"] },
  { id: "fanny", famille: "series", nom: "Fanny", desc: "Gagner un set 11–0." },

  { id: "habitue", famille: "endurance", nom: "Habitué", desc: "Jouer 10 matchs." },
  { id: "pilier", famille: "endurance", nom: "Pilier", desc: "Jouer 100 matchs.", debloque: "le gant argent", objet: ["gant", "argent"] },
  // La série de jours du match du jour (7 novembre, choix du porteur du projet) : des objets à gagner, pas dans la boutique.
  { id: "serie_3", famille: "endurance", bientot: "serie", nom: "Le rendez-vous", desc: "Jouer le match du jour 3 jours d'affilée.", debloque: "le poignet Braise", objet: ["poignet", "braise"] },
  { id: "serie_7", famille: "endurance", bientot: "serie", nom: "Une semaine sans faute", desc: "Jouer le match du jour 7 jours d'affilée.", debloque: "la célébration « Pluie de flammes »", objet: ["celebration", "flammes"] },
  { id: "serie_30", famille: "endurance", bientot: "serie", nom: "Le feu sacré", desc: "Jouer le match du jour 30 jours d'affilée.", debloque: "le cadre de carte « Feu sacré »", objet: ["cadre", "feu_sacre"] },
  // Les premiers joueurs (9 novembre, choix du porteur du projet) : 50 matchs avant la fin de 2026 ; ensuite, il ne se gagne plus.
  { id: "promo_2026", famille: "endurance", bientot: "club", nom: "Fondé en 2026", desc: "Jouer 50 matchs en 2026, la première année de HandSlam.", debloque: "le poignet « Fondé en 2026 »", objet: ["poignet", "an2026"] },
  { id: "marathon", famille: "endurance", nom: "Marathonien", desc: "Jouer un match de 60 coups ou plus." },
  { id: "oiseau_de_nuit", famille: "endurance", nom: "Oiseau de nuit", desc: "Jouer 10 matchs entre 23 h et 5 h." },
  { id: "leve_tot", famille: "endurance", nom: "Lève-tôt", desc: "Jouer 10 matchs entre 5 h et 9 h." },

  { id: "vainqueur", famille: "tournois", nom: "Vainqueur du HandSlam Open", desc: "Remporter un HandSlam Open." },
  { id: "grand_chelem", famille: "tournois", nom: "Grand Chelem", desc: "Remporter 4 HandSlam Open.", debloque: "le bandeau de champion", objet: ["gantMotif", "bandeau"] },
  { id: "finaliste", famille: "tournois", nom: "Finaliste", desc: "Jouer la finale d'un tournoi en ligne." },
  { id: "roi_sng", famille: "tournois", nom: "Roi du Sit & Go", desc: "Remporter un Sit & Go." },
  { id: "champion_dimanche", famille: "tournois", nom: "Champion du dimanche", desc: "Remporter le Grand Chelem du dimanche soir." },
  { id: "organisateur", famille: "tournois", nom: "Organisateur", desc: "Organiser un tournoi de cercle joué jusqu'au bout." },

  { id: "fondateur", famille: "cercles", nom: "Fondateur", desc: "Créer un cercle." },
  { id: "rassembleur", famille: "cercles", nom: "Rassembleur", desc: "Être responsable d'un cercle de 10 membres.", debloque: "le fond minuit", objet: ["fond", "minuit"] },
  { id: "patron", famille: "cercles", nom: "Patron", desc: "Être 1er du classement d'un cercle d'au moins 5 membres.", debloque: "le brassard de capitaine", objet: ["bracelet", "capitaine"] },
  { id: "champion_cercle", famille: "cercles", nom: "Champion du cercle", desc: "Remporter un championnat de cercle." },
  // (12 novembre, idée du porteur du projet : la coupe aussi a son trophée ; au moins 3 vrais joueurs, les bots ne comptent pas)
  { id: "coupe_cercle", famille: "cercles", bientot: "dossard", nom: "Vainqueur de coupe", desc: "Remporter une coupe de cercle (au moins 3 joueurs, sans compter les bots)." },
  { id: "derby", famille: "cercles", nom: "Derby", desc: "Jouer 10 duels contre les membres d'un de tes cercles." },

  { id: "imprevisible", famille: "duels", nom: "Imprévisible", desc: "Gagner un match en étant prévisible moins de 30 % du temps.", debloque: "le gant or", objet: ["gant", "or"] },
  { id: "tueur_geant", famille: "duels", nom: "Tueur de géant", desc: "Gagner un duel officiel contre un joueur qui a 200 points de niveau de plus que toi.", debloque: "le fond rubis", objet: ["fond", "rubis"] },
  // La carrière contre les bots (carriere-logique.js, titresCarriere) : des récompenses à montrer, jamais de jetons.
  { id: "promu", famille: "carriere", nom: "Promu", desc: "Monter pour la première fois en Circuit Future.", debloque: "le poignet bronze", objet: ["poignet", "bronze"] },
  { id: "national", famille: "carriere", nom: "Joueur Challenger", desc: "Monter en Circuit Challenger.", debloque: "le fond tribunes", objet: ["fond", "tribunes"] },
  { id: "professionnel", famille: "carriere", nom: "Professionnel", desc: "Monter en Circuit Pro.", debloque: "le geste « brandir la coupe »", objet: ["geste", "brandir_coupe"] },
  { id: "elite", famille: "carriere", nom: "Élite", desc: "Monter en Circuit Élite.", debloque: "le cadre Élite", objet: ["cadre", "elite"] },
  { id: "vainqueur_coupe", famille: "carriere", nom: "Vainqueur de la Coupe", desc: "Remporter la Coupe Monique-Latour.", debloque: "le motif de gant lauriers et la bague de champion", objet: ["gantMotif", "lauriers"], objet2: ["bague", "champion"] },
  { id: "leader", famille: "carriere", nom: "Leader", desc: "Finir 1er d'une saison régulière en carrière." },
  { id: "champion_elite", famille: "carriere", nom: "Champion de l'Élite", desc: "Remporter les playoffs du Circuit Élite en carrière.", debloque: "le gant de l'Élite", objet: ["gant", "elite"] },
  { id: "revanche", famille: "duels", nom: "Revanche", desc: "Battre un joueur juste après avoir perdu contre lui." },
];
export const titreParId = id => TITRES.find(t => t.id === id) || null;

// Donne les trophées demandés qui ne sont pas encore obtenus. Renvoie les nouveaux.
// « Fondé en 2026 » : 50 matchs joués, tant qu'on est en 2026.
export const MATCHS_PROMO_2026 = 50;
export const titresAnnee = (P, date = Date.now()) => (P.matchs >= MATCHS_PROMO_2026 && new Date(date).getFullYear() === 2026 ? ["promo_2026"] : []);

// Les matchs joués pendant les fêtes (24 novembre ; noel.js) : { saison, n } (la saison : l'année du mois de décembre).
// Renvoie les titres à accorder (« Esprit de Noël » au 12e).
export const MATCHS_ESPRIT_NOEL = 12;
export function compterMatchNoel(P, date = new Date()) {
  const saison = date.getMonth() === 0 ? date.getFullYear() - 1 : date.getFullYear();
  P.matchsNoel = P.matchsNoel?.saison === saison ? { saison, n: P.matchsNoel.n + 1 } : { saison, n: 1 };
  return P.matchsNoel.n >= MATCHS_ESPRIT_NOEL ? ["esprit_noel"] : [];
}

export function accorderTitres(P, ids, date = Date.now()) {
  const nouveaux = [];
  for (const id of ids) { const t = titreParId(id); if (t && !P.titres[id]) { P.titres[id] = date; nouveaux.push(t); } }
  return nouveaux;
}

// Les trophées des cercles et des tournois en ligne, d'après ce que renvoie le serveur :
//   cercles : mes cercles ({ role, membres, rang }) ; tournois : mes tournois récents ;
//   duelsCercle : mes duels contre les membres du cercle ouvert ; cree : je viens de créer un cercle.
export function titresEnLigne({ cercles = [], tournois = [], duelsCercle = 0, cree = false } = {}) {
  const ids = [];
  if (cree) ids.push("fondateur");
  if (cercles.some(c => c.role === "admin" && c.membres >= 10)) ids.push("rassembleur");
  if (cercles.some(c => c.rang === 1 && c.membres >= 5)) ids.push("patron");
  if (duelsCercle >= 10) ids.push("derby");
  if (tournois.some(t => t.createur && t.cercle && t.phase === "termine")) ids.push("organisateur");
  if (tournois.some(t => t.mode === "championnat" && t.gagne)) ids.push("champion_cercle");
  if (tournois.some(t => t.cercle && t.mode !== "championnat" && t.gagne && (t.inscrits || 0) - (t.bots || 0) >= 3)) ids.push("coupe_cercle");
  return ids;
}

// Titre qui débloque un élément d'avatar (ou undefined si l'élément est libre).
// Le type d'objet d'un réglage de l'avatar : les deux décors de camp (tableau de score, case de jeu) sont des décors « camp ».
export const typeObjet = k => (k === "campScore" || k === "campJeu" ? "camp" : k);
export const verrouDe = (type, cle) => TITRES.find(t => [t.objet, t.objet2].some(o => o && o[0] === type && o[1] === cle));
// Verrouillé : réservé à un trophée pas encore obtenu, ou article de la boutique pas encore acheté.
// Les gants : après le premier match (avant, la main nue).
export const gantAttendPremierMatch = (P, type, cle) => type === "gant" && cle !== "nu" && cle !== "debutant" && !(P.matchs > 0);
// Le Dossard 1 : seulement pour le tenant du titre d'un de ses cercles (P.tenantTitre, donné par le serveur ; étape 71).
// Le Dossard 1 du FIAC Club (gant « fiac », 14 novembre, validé par le porteur du projet) : réservé au tenant du titre du FIAC Club
// (P.tenantFiac, d'après mes_dossards). CERCLE_FIAC : l'identifiant du cercle (sans lui, le gant reste caché).
export const CERCLE_FIAC = "79e84991-e43f-445d-9201-70ffcc88d86f";
export const estFiac = id => !!CERCLE_FIAC && id === CERCLE_FIAC;
export const reserveAuTenant = (P, type, cle) => type === "gant" && ((cle === "dossard" && !P.tenantTitre) || (cle === "fiac" && !P.tenantFiac));
export const estVerrouille = (P, type, cle) => { const t = verrouDe(type, cle); return (!!t && !P.titres[t.id]) || !possede(P, type, cle) || gantAttendPremierMatch(P, type, cle) || reserveAuTenant(P, type, cle); };

export function profilParDefaut() {
  return {
    v: 1, pseudo: "", drapeau: "🇫🇷",
    av: { symbole: "pierre", fond: "court", gant: "debutant", peau: "neutre", ongles: "aucun", bracelet: "aucun", bague: "aucune", poignet: "rouge", campScore: "aucun", campJeu: "aucun", motif: "uni", gantMotif: "uni", gantMotifCouleur: "defaut", braceletCouleur: "defaut" },   // (27 novembre) le gant du débutant (le « A ») jusqu'au premier match ; avant : la main nue
    elo: ELO_DEPART, historiqueElo: [ELO_DEPART],
    matchs: 0, victoires: 0, serieEnCours: 0, meilleureSerieVictoires: 0,
    sets: [0, 0], coups: 0, signes: [0, 0, 0], signesAdv: [0, 0, 0],
    faceAFace: {}, tournoisGagnes: 0,
    memeApresVictoire: 0, apresVictoire: 0, memeApresDefaite: 0, apresDefaite: 0,
    devines: 0, lisibles: 0,
    ballesObtenues: 0, ballesConverties: 0, ballesSubies: 0, ballesSauvees: 0,
    decisifsJoues: 0, decisifsGagnes: 0, remontadas: 0,
    meilleureSeriePoints: 0, meilleureRemontee: 0, plusLongMatch: 0,
    derniers: [], titres: {},
    // Pour les surnoms et les commentaires (voir surnoms.js)
    genre: "m",                               // « il » ou « elle » dans la bouche des commentateurs
    surnom: null,                             // { nom, complement } : le nom et le qualificatif choisis (sinon un surnom de départ)
    rangMax: 1,                               // le plus haut rang de carte atteint (il ouvre des familles de surnoms)
    egalites: 0, autos: 0, fannys: 0, ballesDeMatchSauvees: 0, lecturesReussies: 0,
    heures: { nuit: 0, matin: 0, dimanche: 0 },
    poignee: "normale",                       // ma poignée de main habituelle (si je ne choisis pas à temps)
    poignees: { franche: 0, normale: 0, legere: 0, froide: 0 },
    cri: CRI_DEFAUT,                          // mon cri de victoire (voir celebrations.js)
    mainsTendues: 0,                          // poignées chaleureuses après une défaite
    duelsFinis: 0,                            // duels en ligne joués sans abandonner
    smashsTentes: 0, smashsReussis: 0,        // les smashs (appui long) joués, et ceux qui ont gagné le point
    // La boutique (voir catalogue.js) : les articles achetés et ceux qu'on utilise.
    achats: [], geste: "poing", celebration: "confettis", cadre: "aucun",
    routine: "salut",                         // ma routine d'entrée (routines.js ; 15 novembre)
  };
}

// Complète une fiche lue depuis le stockage avec les champs manquants.
export function normaliserProfil(brut) {
  const d = profilParDefaut();
  if (!brut || typeof brut !== "object") return d;
  const P = { ...d, ...brut, av: { ...d.av, ...(brut.av || {}) }, heures: { ...d.heures, ...(brut.heures || {}) }, poignees: { ...d.poignees, ...(brut.poignees || {}) } };
  // (3 décembre) le décor de camp, en deux : celui du tableau de score et celui de la case de jeu (avant, un seul pour les deux)
  if (brut.av && "camp" in brut.av) { for (const k of ["campScore", "campJeu"]) if (!(k in brut.av)) P.av[k] = brut.av.camp; delete P.av.camp; }
  if (P.genre !== "f") P.genre = "m";
  P.av.genre = P.genre;   // (27 décembre) dans l'avatar aussi : la main nue en photo est une main d'homme ou de femme
  if (!["franche", "normale", "legere", "froide"].includes(P.poignee)) P.poignee = "normale";
  P.cri = criValide(P.cri);
  P.geste = gesteValide(P.geste); P.celebration = celebrationValide(P.celebration); P.cadre = cadreValide(P.cadre); P.routine = routineChoisie(P.routine);
  for (const k of Object.keys(d)) if (Array.isArray(d[k]) && !Array.isArray(P[k])) P[k] = d[k];
  return P;
}

export function nouvelElo(elo, eloAdv, gagne, k = K_ELO) {
  const attendu = 1 / (1 + Math.pow(10, (eloAdv - elo) / 400));
  return Math.round(elo + k * ((gagne ? 1 : 0) - attendu));
}

export const nomAffiche = P => P.pseudo || (enAnglais ? "You" : "Toi");
// Le Sang-froid (26 novembre, après la simulation entre bots) : après deux points perdus d'affilée, le point suivant est-il gagné ?
// Les égalités sont ignorées (choix du porteur du projet) : perdu, égalité, perdu = deux points perdus d'affilée, et c'est le
// point suivant (pas une égalité) qui compte. coups : vus de mon côté (gagnant 0 = moi). → [points gagnés, occasions]. Au hasard : 1 sur 2.
// L'entêtement (27 novembre) : le nombre de séries de coups sur le même signe (Pierre, Pierre, Feuille = 2 séries).
export const seriesDe = signes => (signes || []).filter((s, i, t) => i === 0 || s !== t[i - 1]).length;
export function calmeApres2(coups) {
  let p = 0, n = 0, perdus = 0;
  for (const c of coups || []) {
    if (c.gagnant !== 0 && c.gagnant !== 1) continue;   // (une égalité : ignorée)
    if (perdus >= 2) { n++; if (c.gagnant === 0) p++; }
    perdus = c.gagnant === 1 ? perdus + 1 : 0;
  }
  return [p, n];
}
// Mon jeu, contre les joueurs et contre les bots (19 novembre, demande du porteur du projet) : les mêmes compteurs que le total,
// tenus à part à partir de cette date (avant, rien ne les distinguait).
export const jeuVide = () => ({ matchs: 0, victoires: 0, signes: [0, 0, 0], smashsTentes: 0, smashsReussis: 0, smashsSubis: 0, smashsRepousses: 0, apresVictoire: 0, memeApresVictoire: 0,
  apresDefaite: 0, memeApresDefaite: 0, devines: 0, lisibles: 0,
  // (20 novembre : pour la carte, le sang-froid et le flair)
  ballesObtenues: 0, ballesConverties: 0, ballesSubies: 0, ballesSauvees: 0, decisifsJoues: 0, decisifsGagnes: 0, lecturesReussies: 0, lecturesRatees: 0,
  flairTentees: 0, flairReussies: 0, endChaines: 0, endGagnees: 0, egalites: 0,
  flairOccasions: 0, flairPoints: 0,   // (26 novembre : le nouveau Flair, flair.js)
  calmeOccasions: 0, calmePoints: 0,
  seriesSignes: 0, coupsSeries: 0,   // (27 novembre : l'entêtement, coups ÷ séries de coups sur le même signe ; seriesDe)   // (26 novembre : le Sang-froid, le coup qui suit deux points perdus d'affilée ; calmeApres2)   // (20 novembre : le Flair et l'Endurance, flair.js)
  ...Object.fromEntries(SGF_CLES.map(k => [k, 0])),   // (4 décembre : le Sang-froid, stats-match.js)
  ...Object.fromEntries(ARRACHES_CLES.map(k => [k, 0])),   // (1er décembre : les sets et matchs arrachés et envolés ; stats-match.js)
  ouvertures: ouverturesVides(), ouverturesConnues: ouverturesVides() });   // (25 novembre : le 1er coup de chaque set, gagné, à égalité ou perdu ; ouvertures.js)
// Le pourcentage de smashs réussis (qui ont gagné le point), ou null si aucun smash joué.
export const tauxSmash = P => (P.smashsTentes ? Math.round(100 * P.smashsReussis / P.smashsTentes) : null);
export const titresObtenus = P => TITRES.filter(t => P.titres[t.id]).sort((a, b) => P.titres[b.id] - P.titres[a.id]);
// (en anglais : le titre traduit, pour « 🇫🇷 First Win » sous le nom, où le dictionnaire ne voit pas le titre seul)
export const dernierTitre = P => { const nom = (titresObtenus(P)[0] || { nom: "Espoir du circuit" }).nom; return enAnglais ? tr(nom) : nom; };
export const signeFavori = c => (c.reduce((a, b) => a + b, 0) ? c.indexOf(Math.max(...c)) : null);

// Met la fiche à jour à la fin d'un match. Renvoie les titres obtenus pendant ce match.
// r = { match, stats, devines, lisibles, adversaire: { id, elo, nom }, finaleTournoi, date, compteNiveau }
// compteNiveau = false : duel entre humains, sans effet sur le niveau (étape 4).
// Pour les trophées des duels : abandon (j'ai abandonné ou quitté le duel), officiel, niveauMoi / niveauAdv
// (niveaux officiels avant le match), finaleEnLigne (finale d'un tournoi en ligne), sitAndGo, grandChelem.
export function enregistrerMatch(P, r) {
  const { match, stats } = r, c = match.coups, n = c.length, gagne = match.vainqueur === 0;
  // Revanche : le match précédent, perdu contre le même joueur humain.
  const precedent = P.derniers[0], humain = String(r.adversaire.id).startsWith("h:");
  const revanche = gagne && humain && !!precedent && precedent.adv === r.adversaire.id && !precedent.gagne;
  if (humain && !r.abandon) P.duelsFinis = (P.duelsFinis || 0) + 1;
  P.matchs++; if (gagne) P.victoires++;
  P.serieEnCours = gagne ? P.serieEnCours + 1 : 0;
  P.defaitesEnCours = gagne ? 0 : (P.defaitesEnCours || 0) + 1;   // (19 novembre : pour Roland et Monique, 3 défaites de suite ou plus)
  P.meilleureSerieVictoires = Math.max(P.meilleureSerieVictoires, P.serieEnCours);
  P.sets[0] += match.sets[0]; P.sets[1] += match.sets[1]; P.coups += n;
  c.forEach(x => { P.signes[x.a]++; P.signesAdv[x.b]++; });
  const f = (P.faceAFace[r.adversaire.id] ||= { v: 0, d: 0, signes: [0, 0, 0] });
  const dejaVu = (f.v || 0) + (f.d || 0);   // (3 décembre : les matchs déjà joués contre lui, pour les ouvertures du Flair)
  gagne ? f.v++ : f.d++; c.forEach(x => f.signes[x.b]++);
  f.lect = additionner(f.lect, compterMatch(c));   // ses habitudes, pour son dossier d'avant-match
  const tournoi = !!(r.finaleTournoi && gagne); if (tournoi) P.tournoisGagnes++;
  for (let i = 1; i < n; i++) {
    const p = c[i - 1];
    if (p.gagnant === 0) { P.apresVictoire++; if (c[i].a === p.a) P.memeApresVictoire++; }
    else if (p.gagnant === 1) { P.apresDefaite++; if (c[i].a === p.a) P.memeApresDefaite++; }
  }
  P.devines += r.devines; P.lisibles += r.lisibles;
  // (les mêmes, contre les joueurs ou contre les bots)
  P.parAdv ||= {};
  // (les bots des tournois en ligne, « Rocky 🤖 »…, comptent avec les bots)
  const j = (P.parAdv[humain && !String(r.adversaire.nom || "").includes("🤖") ? "humains" : "bots"] ||= jeuVide());
  j.matchs++; if (gagne) j.victoires = (j.victoires || 0) + 1; c.forEach(x => { j.signes[x.a]++; });
  for (let i = 1; i < n; i++) {
    const p = c[i - 1];
    if (p.gagnant === 0) { j.apresVictoire++; if (c[i].a === p.a) j.memeApresVictoire++; }
    else if (p.gagnant === 1) { j.apresDefaite++; if (c[i].a === p.a) j.memeApresDefaite++; }
  }
  j.devines += r.devines; j.lisibles += r.lisibles;
  j.smashsTentes += stats.smashsTentes || 0; j.smashsReussis += stats.smashsReussis || 0;
  j.smashsSubis = (j.smashsSubis || 0) + (stats.smashsSubis || 0); j.smashsRepousses = (j.smashsRepousses || 0) + (stats.smashsRepousses || 0);   // (3 décembre ; affiché contre les joueurs)
  for (const k of ["ballesObtenues", "ballesConverties", "ballesSubies", "ballesSauvees", "lecturesReussies", "lecturesRatees", ...ARRACHES_CLES, ...SGF_CLES]) j[k] = (j[k] || 0) + (stats[k] || 0);
  const fe = flairEtEndurance(c);
  j.egalites = (j.egalites || 0) + c.filter(x => x.gagnant === null).length;   // (l'Endurance)
  j.ouvertures = ajouterOuvertures(j.ouvertures, compterOuvertures(c, match.debutsSet));   // (25 novembre)
  if (j === P.parAdv.humains && dejaVu >= RENCONTRES_OUVERTURES) j.ouverturesConnues = ajouterOuvertures(j.ouverturesConnues, compterOuvertures(c, match.debutsSet));   // (3 décembre)
  j.flairTentees = (j.flairTentees || 0) + fe.tentees; j.flairReussies = (j.flairReussies || 0) + fe.reussies;
  j.flairOccasions = (j.flairOccasions || 0) + fe.occasions; j.flairPoints = (j.flairPoints || 0) + fe.points;
  const ca = calmeApres2(c); j.calmeOccasions = (j.calmeOccasions || 0) + ca[1]; j.calmePoints = (j.calmePoints || 0) + ca[0];
  j.seriesSignes = (j.seriesSignes || 0) + seriesDe(c.map(x => x.a)); j.coupsSeries = (j.coupsSeries || 0) + n;
  j.endChaines = (j.endChaines || 0) + fe.chaines; j.endGagnees = (j.endGagnees || 0) + fe.gagnees;
  if (match.format.setsGagnants > 1 && match.scoresSets.length === 2 * match.format.setsGagnants - 1) { j.decisifsJoues = (j.decisifsJoues || 0) + 1; if (gagne) j.decisifsGagnes = (j.decisifsGagnes || 0) + 1; }
  P.ballesObtenues += stats.ballesObtenues; P.ballesConverties += stats.ballesConverties;
  P.ballesSubies += stats.ballesSubies; P.ballesSauvees += stats.ballesSauvees;
  P.smashsTentes += stats.smashsTentes || 0; P.smashsReussis += stats.smashsReussis || 0;
  if (match.format.setsGagnants > 1 && match.scoresSets.length === 2 * match.format.setsGagnants - 1) { P.decisifsJoues++; if (gagne) P.decisifsGagnes++; }
  if (stats.premierSetPerdu && gagne) P.remontadas++;
  P.meilleureSeriePoints = Math.max(P.meilleureSeriePoints, stats.meilleureSerie);
  P.meilleureRemontee = Math.max(P.meilleureRemontee, stats.meilleureRemontee);
  P.plusLongMatch = Math.max(P.plusLongMatch, n);
  P.egalites += c.filter(x => x.gagnant === null).length;
  P.autos += c.filter(x => x.auto && x.auto[0]).length;
  P.fannys += match.scoresSets.filter(([a, b]) => Math.max(a, b) === 11 && Math.min(a, b) === 0).length;
  P.ballesDeMatchSauvees += stats.ballesDeMatchSauvees || 0;
  P.lecturesReussies += stats.lecturesReussies || 0;
  const quand = new Date(r.date ?? Date.now()), h = quand.getHours(), jour = quand.getDay();
  P.heures = { ...P.heures };
  if (h >= 23 || h < 5) P.heures.nuit++;
  else if (h >= 5 && h < 9) P.heures.matin++;
  if (jour === 0 || jour === 6) P.heures.dimanche++;
  if (r.compteNiveau !== false) {
    P.elo = nouvelElo(P.elo, r.adversaire.elo, gagne);
    P.historiqueElo.push(P.elo); if (P.historiqueElo.length > 60) P.historiqueElo.shift();
  }
  P.derniers.unshift({ date: r.date ?? Date.now(), adv: r.adversaire.id, nomAdv: r.adversaire.nom, gagne, sets: `${match.sets[0]}–${match.sets[1]}`, detail: match.scoresSets.map(([a, b]) => `${a}–${b}`).join(", ") });
  P.derniers = P.derniers.slice(0, 8);

  const taux = r.lisibles ? r.devines / r.lisibles : 1;
  const po = P.poignees || {}, chaleureuses = (po.franche || 0) + (po.normale || 0);
  const conditions = {
    premier: gagne,
    gentleman: chaleureuses >= 10, main_tendue: P.mainsTendues >= 10, glacon: (po.froide || 0) >= 10, fairplay: chaleureuses >= 50,
    jusquau_bout: P.duelsFinis >= 25,
    sangfroid: stats.ballesDeMatchSauvees > 0, remontada: stats.premierSetPerdu && gagne,
    phenix: gagne && stats.ballesDeMatchSauvees > 0, lazare: stats.meilleureRemontee >= 5, houdini: P.ballesDeMatchSauvees >= 10,
    rouleau: stats.meilleureSerie >= 6, implacable: stats.meilleureSerie >= 10,
    invincible: P.serieEnCours >= 3, intouchable: P.serieEnCours >= 5, legende: P.serieEnCours >= 10,
    fanny: match.scoresSets.some(([a, b]) => a === 11 && b === 0),
    habitue: P.matchs >= 10, pilier: P.matchs >= 100, marathon: n >= 60,
    oiseau_de_nuit: P.heures.nuit >= 10, leve_tot: P.heures.matin >= 10,
    vainqueur: tournoi, grand_chelem: P.tournoisGagnes >= 4,
    finaliste: !!r.finaleEnLigne, roi_sng: !!(r.finaleEnLigne && r.sitAndGo && gagne),
    champion_dimanche: !!(r.finaleEnLigne && r.grandChelem && gagne),
    imprevisible: gagne && r.lisibles >= 10 && taux < 0.3,
    tueur_geant: gagne && !!r.officiel && r.niveauAdv - r.niveauMoi >= 200,
    revanche,
  };
  return accorderTitres(P, TITRES.filter(t => conditions[t.id]).map(t => t.id), r.date ?? Date.now());
}

// Remise à zéro : on garde le pseudo, le pays et l'avatar (sans les éléments à débloquer).
// Le mot à écrire pour confirmer la remise à zéro : « ZÉRO », avec ou sans accent ni majuscules.
export const confirmeRemiseAZero = texte => /^z[eé]ro$/i.test(String(texte ?? "").trim());
export function remettreAZero(P) {
  const N = profilParDefaut();
  N.pseudo = P.pseudo; N.drapeau = P.drapeau;
  // Les achats de la boutique sont gardés (ils sont aussi enregistrés sur le serveur) ; les éléments des trophées repartent.
  N.achats = [...(P.achats || [])];
  for (const k of Object.keys(N.av)) { const t = typeObjet(k); N.av[k] = verrouDe(t, P.av[k]) || !possede(N, t, P.av[k]) ? N.av[k] : P.av[k]; }
  for (const k of ["cri", "geste", "celebration", "cadre", "routine"]) N[k] = P[k] ?? N[k];
  return N;
}
