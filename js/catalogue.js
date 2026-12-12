// La boutique : uniquement de l'apparence, achetée avec des jetons (jamais avec de l'argent réel, jamais d'avantage en match).
// Ici, le catalogue (les prix sont aussi sur le serveur : supabase/etape-17-boutique.sql, un test vérifie qu'ils correspondent).
// type : le réglage concerné (gant, gantMotif, fond, poignet de l'avatar ; cri ; celebration ; geste ; cadre de la carte).

import { ROUTINES } from "./routines.js";

export const RARETES = {
  courant: { nom: "Courant", prix: 300 },
  rare: { nom: "Rare", prix: 800 },
  epique: { nom: "Épique", prix: 2000 },
  legendaire: { nom: "Légendaire", prix: 5000 },
};
export const CATEGORIES = [
  { id: "avatar", nom: "🧤 Main" },
  { id: "routine", nom: "🥊 Entrées", bientot: "routines" },   // (15 novembre : les routines d'entrée, routines.js)
  { id: "cri", nom: "📣 Cris" },
  { id: "geste", nom: "✌️ Victoires" },
  { id: "celebration", nom: "🎉 Célébrations" },
  { id: "cadre", nom: "🪪 Cadres" },
];
// (15 novembre, choix du porteur du projet : les onglets dans l'ordre d'un match, l'entrée d'abord ; « Routines » devient
// « Entrées » et « Gestes » devient « Victoires ».)

const a = (type, cle, nom, rarete, categorie = "avatar", bientot = false) => ({ id: `${type}:${cle}`, type, cle, nom, rarete, categorie, prix: RARETES[rarete].prix, ...(bientot ? { bientot } : {}) });
// bientot : le nom de la nouveauté (nouveautes.js) ; en vente sur la version de test, et partout une fois ouverte.
const club = (type, cle, nom, rarete) => a(type, cle, nom, rarete, "avatar", "club");
export const ARTICLES = [
  a("gant", "rose", "Gant rose", "courant"), a("gant", "violet", "Gant violet", "courant"), a("gant", "noir", "Gant noir mat", "courant"), a("gant", "turquoise", "Gant turquoise", "courant"),
  a("gantMotif", "damier", "Gant à damier", "rare"), a("gantMotif", "flammes", "Gant en flammes", "rare"), a("gantMotif", "tigre", "Gant tigré", "rare"),
  a("gantMotif", "zebre", "Gant zébré", "rare"), a("gantMotif", "coeurs", "Gant à cœurs", "rare"), a("gantMotif", "etoiles", "Gant étoilé", "rare"),
  a("gantMotif", "camouflage", "Gant camouflage", "rare"), a("gantMotif", "carbone", "Gant carbone", "rare"),
  // (12 novembre, demande du porteur du projet)
  a("gantMotif", "vache", "Gant vache", "rare"), a("gantMotif", "girafe", "Gant girafe", "rare"), a("gantMotif", "leopard", "Gant léopard", "rare"),
  // (12 décembre, demande du porteur du projet) un seul motif, en grand, au milieu de la main
  a("gantMotif", "grand_coeur", "Gant grand cœur", "rare"), a("gantMotif", "grand_etoile", "Gant grande étoile", "rare"),
  a("gantMotif", "grand_pierre", "Gant grande pierre", "rare"), a("gantMotif", "grand_feuille", "Gant grande feuille", "rare"), a("gantMotif", "grand_ciseaux", "Gant grands ciseaux", "rare"),
  a("gantMotif", "grand_chat", "Gant tête de chat", "rare"), a("gantMotif", "grand_chien", "Gant tête de chien", "rare"), a("gantMotif", "grand_lunettes", "Gant smiley à lunettes", "rare"),
  a("gantMotif", "grand_couronne", "Gant couronne", "rare"), a("gantMotif", "grand_flamme", "Gant flamme", "rare"), a("gantMotif", "grand_eclair", "Gant éclair", "rare"),
  a("fond", "roland", "Fond terre de Roland", "rare"), a("fond", "londres", "Fond gazon de Londres", "rare"),
  a("fond", "neon", "Fond néon", "epique"), a("fond", "coucher", "Fond coucher de soleil", "epique"), a("fond", "stade", "Fond stade de nuit", "epique"),
  a("fond", "galaxie", "Fond galaxie", "legendaire"),
  a("poignet", "tricolore", "Poignet tricolore", "courant"), a("poignet", "arcenciel", "Poignet arc-en-ciel", "rare"), a("poignet", "leopard", "Poignet léopard", "rare"),
  a("poignet", "vache", "Poignet vache", "rare"), a("poignet", "girafe", "Poignet girafe", "rare"),   // (15 novembre, demande du porteur du projet)
  a("poignet", "dalmatien", "Poignet dalmatien", "rare"), a("gantMotif", "dalmatien", "Gant dalmatien", "rare"),
  a("cri", "jeu_set_et_main", "« Jeu, set et main ! »", "rare", "cri"), a("cri", "trop_facile", "« Trop facile. »", "rare", "cri"),
  a("cri", "ole", "« Olé ! »", "rare", "cri"), a("cri", "boum", "« Boum ! »", "rare", "cri"), a("cri", "le_metier", "« C'est le métier qui rentre ! »", "rare", "cri"),
  a("cri", "sayonara", "« Sayonara ! »", "rare", "cri"), a("cri", "ca_fait_mal", "« Et ça fait mal ! »", "rare", "cri"),
  a("cri", "le_patron", "« Le patron, c'est moi. »", "rare", "cri"), a("cri", "qui_le_patron", "« C'est qui le patron ?! »", "rare", "cri"),
  a("geste", "poing_tremble", "Le poing qui tremble", "rare", "geste"), a("geste", "poing_leve", "Le poing levé", "rare", "geste"),
  a("geste", "salut", "Le salut de la main", "rare", "geste"), a("geste", "v_victoire", "Le V de la victoire", "epique", "geste"),
  a("geste", "pouce_leve", "Le pouce levé", "epique", "geste"), a("geste", "doigt_leve", "Le doigt levé (numéro 1)", "epique", "geste"),
  a("geste", "uppercut", "L'uppercut", "legendaire", "geste"),
  a("geste", "coeur", "Le poing sur le cœur", "rare", "geste"), a("geste", "salut_militaire", "Le salut militaire", "epique", "geste"),
  a("geste", "micro", "Le micro qui tombe", "legendaire", "geste"),
  a("celebration", "etoiles", "Pluie d'étoiles", "epique", "celebration"), a("celebration", "coeurs", "Pluie de cœurs", "epique", "celebration"),
  a("celebration", "eclairs", "Éclairs", "epique", "celebration"), a("celebration", "feu", "Feu d'artifice", "epique", "celebration"),
  a("celebration", "or", "Pluie d'or", "legendaire", "celebration"),
  a("cadre", "bronze", "Cadre bronze", "courant", "cadre"), a("cadre", "argent", "Cadre argent", "rare", "cadre"),
  a("cadre", "neon", "Cadre néon", "epique", "cadre"), a("cadre", "or", "Cadre or", "legendaire", "cadre"),
  // Les objets du club (9 novembre, choix du porteur du projet) : les signes (pierre, feuille, ciseaux) et le symbole de l'appli.
  club("gantMotif", "signe_pierre", "Gant « Pierre »", "rare"), club("gantMotif", "signe_feuille", "Gant « Feuille »", "rare"), club("gantMotif", "signe_ciseaux", "Gant « Ciseaux »", "rare"), club("gantMotif", "club", "Gant Club HandSlam", "epique"),
  club("bague", "symbole", "Chevalière HandSlam", "rare"), club("poignet", "club", "Poignet Club", "courant"),
  // Les bijoux (10 novembre, redessinés et diversifiés à la demande du porteur du projet) ; les simples restent gratuits.
  a("bracelet", "jonc", "Jonc or", "rare"), a("bracelet", "gourmette_or", "Gourmette or", "rare"), a("bracelet", "gourmette_argent", "Gourmette argent", "rare"),
  a("bracelet", "clous_noir", "Bracelet clouté", "rare"), a("bracelet", "clous_rouge", "Cuir rouge clouté or", "rare"),
  a("bracelet", "tresse", "Bracelet brésilien", "courant"), a("bracelet", "tresse_club", "Bracelet tressé HandSlam", "rare"),
  a("bracelet", "breloque_pierre", "Breloque Pierre", "rare"), a("bracelet", "breloque_feuille", "Breloque Feuille", "rare"), a("bracelet", "breloque_ciseaux", "Breloque Ciseaux", "rare"),
  a("bague", "saphir", "Bague au saphir", "rare"), a("bague", "emeraude", "Bague à l'émeraude", "rare"), a("bague", "diamant", "Bague au diamant", "epique"),
  a("bague", "signe_pierre", "Chevalière Pierre", "rare"), a("bague", "signe_feuille", "Chevalière Feuille", "rare"), a("bague", "signe_ciseaux", "Chevalière Ciseaux", "rare"),
  // (28 novembre, choix du porteur du projet) Deux décors de camp de Noël (decors-camp.js), en vente pendant les fêtes
  { ...a("camp", "guirlande_or", "Décor « Guirlande dorée »", "courant"), noel: true },
  { ...a("camp", "cadeaux", "Décor « Pile de cadeaux »", "rare"), prix: 500, noel: true },
  // Les routines d'entrée (15 novembre, idée d'un testeur et du porteur du projet ; routines.js) : le salut à la foule est gratuit.
  ...[["shadow", "rare"], ["pianiste", "rare"], ["claque", "rare"], ["trois", "rare"], ["craquer", "rare"], ["vague", "rare"], ["montre", "rare"],
    ["viens", "epique"], ["chut", "epique"]].map(([k, r]) => a("routine", k, ROUTINES[k].nom, r, "routine", "routines")),
];
// (12 décembre, demande du porteur du projet) Les nouveautés de la boutique : la mention « Nouveau » et l'onglet « ✨ Nouveau »
// pendant 15 jours (jusqu'au jour indiqué, inclus), puis l'article rejoint sa sous-catégorie habituelle.
const NOUVEAUX = [[/^gantMotif:grand_/, "2026-12-27"]];
ARTICLES.forEach(x => { const n = NOUVEAUX.find(([re]) => re.test(x.id)); if (n) x.nouveau = n[1]; });
const jourLocal = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const estNouveau = (x, d = new Date()) => !!x?.nouveau && jourLocal(d) <= x.nouveau;
// La sous-catégorie d'un article de la Main (les onglets sous « 🧤 Main ») : les nouveautés à part, les motifs en trois familles.
const PELAGES = new Set(["tigre", "zebre", "vache", "girafe", "leopard", "dalmatien"]);
export const sousCategorie = (x, d = new Date()) => estNouveau(x, d) ? "nouveau"
  : x.type !== "gantMotif" ? x.type : x.cle.startsWith("grand_") ? "grandMotif" : PELAGES.has(x.cle) ? "pelage" : "gantMotif";
// Les cadeaux du calendrier de l'Avent (24 novembre ; avent.js) : pas en vente, gagnés en ouvrant les cases (le serveur les
// enregistre comme des achats à 0 jeton : supabase/etape-89-calendrier-avent.sql).
const cadeau = (type, cle, nom) => ({ id: `${type}:${cle}`, type, cle, nom, avent: true });
// (28 novembre, choix du porteur du projet) le Pull moche et le Pull sapin deviennent libres pendant les fêtes (LIBRES_NOEL) ;
// à leur place dans le calendrier, deux décors de camp.
export const CADEAUX_AVENT = [
  cadeau("camp", "guirlande_rouge", "Décor « Guirlande rouge et blanche »"), cadeau("camp", "sapins", "Décor « Forêt de sapins »"),
  ...["pullneige", "pullrenne", "pullpere", "pullcadeau", "pullsucre", "pullpingouin", "pullchaussette", "pullboule", "pullpain", "pullhandslam"]
    .map(k => cadeau("gant", k, null)),
  cadeau("celebration", "neige", "Célébration « Boule de neige »"), cadeau("poignee", "givree", "Poignée de main givrée"),
  cadeau("cadre", "guirlande", "Cadre « Guirlande »"), cadeau("fond", "nuitnoel", "Fond « Nuit de Noël »"),
  cadeau("poignet", "sucreorge", "Poignet « Sucre d'orge »"), cadeau("poignet", "fourrure", "Poignet « Fourrure »"),
  cadeau("gant", "perenoel", "Gant du Père Noël"),
  // (27 novembre, demande du porteur du projet) les breloques, les fonds et les poignets de Noël
  ...["sucre", "sapin", "bonhomme", "etoile", "cloche", "cadeau", "flocon", "boule"].map(k => cadeau("bracelet", `breloque_${k}`, null)),
  cadeau("fond", "sapin", "Fond « Sapin illuminé »"), cadeau("fond", "chuteneige", "Fond « Chute de neige »"),
  cadeau("fond", "guirlandes", "Fond « Guirlandes »"), cadeau("fond", "papiercadeau", "Fond « Papier cadeau »"),
  cadeau("poignet", "houx", "Poignet « Houx »"), cadeau("poignet", "jacquard", "Poignet « Jacquard »"),
  cadeau("poignet", "guirlande", "Poignet « Guirlande »"), cadeau("poignet", "rennes", "Poignet « Rennes »"),
];
// Libres, mais seulement pendant les fêtes (hors saison : seulement pour ceux qui les portent).
export const LIBRES_NOEL = new Set(["gant:pullmoche", "gant:pullsapin"]);
// Les articles retirés de la vente (ils restent à ceux qui les ont achetés) : le pouce levé (12 novembre, décision du porteur
// du projet : le dessin n'était pas assez beau). Plus dans la boutique ni dans la vitrine du jour (étape SQL 73).
export const RETIRES = new Set(["geste:pouce_leve"]);
const PAR_ID = new Map([...ARTICLES, ...CADEAUX_AVENT].map(x => [x.id, x]));
export const article = id => PAR_ID.get(id) || null;
export const articleDe = (type, cle) => PAR_ID.get(`${type}:${cle}`) || null;
// Un élément gratuit (pas dans la boutique) ou acheté.
// (les cadeaux du calendrier de l'Avent : aussi ceux gagnés en essai, sur la version de test avant décembre : P.aventEssai)
export const possede = (P, type, cle) => { const x = articleDe(type, cle); return !x || (P.achats || []).includes(x.id) || (!!x.avent && (P.aventEssai || []).includes(x.id)); };

// La vitrine du jour : 3 articles à −30 %, les mêmes pour tous (même tirage que le serveur, voir prixDuJour).
export const REMISE = 0.3;
export const prixRemise = prix => Math.round(prix * (1 - REMISE) / 10) * 10;

// Les gestes de victoire : la forme de la main et son animation (classe CSS « geste-… »).
export const GESTES = {
  poing: { nom: "Le poing serré", symbole: "pierre" },
  poing_tremble: { nom: "Le poing qui tremble", symbole: "pierre" },
  poing_leve: { nom: "Le poing levé", symbole: "pierre" },
  salut: { nom: "Le salut de la main", symbole: "feuille" },
  v_victoire: { nom: "Le V de la victoire", symbole: "ciseaux" },
  pouce_leve: { nom: "Le pouce levé", symbole: "pouce" },
  doigt_leve: { nom: "Le doigt levé", symbole: "index" },
  uppercut: { nom: "L'uppercut", symbole: "pierre" },
  coeur: { nom: "Le poing sur le cœur", symbole: "pierre" },
  salut_militaire: { nom: "Le salut militaire", symbole: "feuille" },
  micro: { nom: "Le micro qui tombe", symbole: "feuille" },
  // Gagnés avec un trophée (profil.js), pas à la boutique.
  check: { nom: "Le check à l'adversaire", symbole: "pierre" },
  non_non: { nom: "Le doigt « non, non, non »", symbole: "index" },
  brandir_coupe: { nom: "Brandir la coupe", symbole: "pierre" },   // (carrière : trophée « Professionnel »)
};
export const gesteValide = g => (GESTES[g] ? g : "poing");

// Les célébrations de fin de match : la forme et les couleurs des confettis.
export const CELEBRATIONS = {
  confettis: { nom: "Confettis aux couleurs du gant" },
  etoiles: { nom: "Pluie d'étoiles", formes: ["★"], couleurs: ["#FFD34D", "#FFFFFF", "#FFE89A"] },
  coeurs: { nom: "Pluie de cœurs", formes: ["♥"], couleurs: ["#E8395E", "#F28DB2", "#FFFFFF"] },
  eclairs: { nom: "Éclairs", formes: ["⚡"], couleurs: ["#FFD34D", "#4DA3FF"] },
  feu: { nom: "Feu d'artifice", formes: ["✦", "✸", "•"], couleurs: ["#FF3EA5", "#22D3EE", "#FFD34D", "#6BD49A"] },
  or: { nom: "Pluie d'or", formes: ["●", "◆"], couleurs: ["#FFD34D", "#E0B12A", "#FFF1B8"] },
  flammes: { nom: "Pluie de flammes", formes: ["🔥"], couleurs: ["#FF7A1A", "#FFD34D", "#E8572A"] },   // (série de jours : trophée « Une semaine sans faute »)
  neige: { nom: "Boule de neige", formes: ["❄", "●", "❅"], couleurs: ["#FFFFFF", "#DDEFFF", "#BFE6FF"] },   // (calendrier de l'Avent : avent.js)
};
export const celebrationValide = c => (CELEBRATIONS[c] ? c : "confettis");

// Les cadres de la carte de joueur : la couleur du liseré.
export const CADRES = { aucun: { nom: "Selon le rang" }, bronze: { nom: "Bronze", couleur: "#C27A3A" }, argent: { nom: "Argent", couleur: "#D3D9E2" }, neon: { nom: "Néon", couleur: "#FF3EA5" }, or: { nom: "Or", couleur: "#FFD34D" },
  elite: { nom: "Élite (or et noir)", couleur: "#E9C046", interieur: "#14121F" },   // (carrière : trophée « Élite »)
  feu_sacre: { nom: "Feu sacré", couleur: "#F4A93B", interieur: "#C2361C", flammes: true },   // (série de jours : trophée « Le feu sacré »)
  guirlande: { nom: "Guirlande", couleur: "#1E8C3A", interieur: "#0F5A24", guirlande: true } };   // (calendrier de l'Avent : avent.js)   // (série de jours : trophée « Le feu sacré »)
export const cadreValide = c => (CADRES[c] ? c : "aucun");
export { ROUTINES };
export const routineChoisie = r => (ROUTINES[r] ? r : "salut");
