import { braceletSVG, bagueSVG } from "./bijoux.js";
import { BRODERIES, broderieSVG } from "./gants-brodes.js";
// Avatar : une main stylisée (pas de photo), personnalisable.
// Le symbole est au choix : poing fermé (Pierre), main ouverte (Feuille) ou V de la victoire (Ciseaux) ;
// les gestes de victoire (boutique) ajoutent le doigt levé (« index ») et le pouce levé (« pouce »).
// Chaque couleur : [nom, couleur de base, aperçu CSS facultatif (dégradé, pour le choix dans « Ma fiche »)].
// Les éléments de la boutique (catalogue.js) se débloquent en les achetant avec des jetons.
export const FONDS = { court: ["Court", "#1F5FA8"], gazon: ["Gazon", "#2E8B57"], terre: ["Terre battue", "#C8643B"], violet: ["Violet", "#6A4C93"], ardoise: ["Ardoise", "#3B4556"], or: ["Or", "#C9971C"], minuit: ["Minuit", "#1B2140"], rubis: ["Rubis", "#9B1B30"], tribunes: ["Tribunes", "#22304D", "radial-gradient(circle at 30% 30%,#E8574A 12%,transparent 14%),radial-gradient(circle at 70% 40%,#F4C542 12%,transparent 14%),radial-gradient(circle at 45% 70%,#F5F7FA 12%,transparent 14%),#22304D"],
  roland: ["Terre de Roland", "#C8643B"], londres: ["Gazon de Londres", "#3E9B4F", "repeating-linear-gradient(90deg,#3E9B4F 0 6px,#358A44 6px 12px)"],
  neon: ["Néon", "#1A0B33", "radial-gradient(circle,#1A0B33 55%,#FF3EA5 60%,#22D3EE 70%)"], coucher: ["Coucher de soleil", "#F2784B", "linear-gradient(#FFB347,#F2784B,#8E3B8E)"],
  stade: ["Stade de nuit", "#0B1B33", "radial-gradient(circle at 50% 0,#FFF6C8,#0B1B33 60%)"], galaxie: ["Galaxie", "#120A2A", "radial-gradient(circle at 30% 30%,#5B2A86,#120A2A 70%)"],
  // (24 novembre, calendrier de l'Avent : avent.js) la nuit de Noël, le ciel étoilé et la neige au sol
  nuitnoel: ["Nuit de Noël", "#14204A", "radial-gradient(circle at 30% 25%,#fff 3%,transparent 5%),radial-gradient(circle at 70% 35%,#fff 2%,transparent 4%),linear-gradient(#14204A 70%,#F5F7FA 70%)"],
  // (27 novembre, calendrier de l'Avent : demande du porteur du projet) quatre fonds de Noël
  sapin: ["Sapin illuminé", "#0F1B3A", "radial-gradient(circle at 40% 45%,#F4C542 4%,transparent 6%),radial-gradient(circle at 60% 62%,#E3122F 4%,transparent 6%),linear-gradient(transparent 20%,#1E7A3E 20% 85%,transparent 85%),#0F1B3A"],
  chuteneige: ["Chute de neige", "#9CC4E8", "radial-gradient(circle at 25% 30%,#fff 4%,transparent 6%),radial-gradient(circle at 70% 55%,#fff 3%,transparent 5%),linear-gradient(#5E92C8,#CFE4F6)"],
  guirlandes: ["Guirlandes", "#1A1530", "radial-gradient(circle at 20% 30%,#F4C542 6%,transparent 8%),radial-gradient(circle at 50% 40%,#E3122F 6%,transparent 8%),radial-gradient(circle at 80% 30%,#4DA3FF 6%,transparent 8%),#1A1530"],
  papiercadeau: ["Papier cadeau", "#C4142B", "repeating-linear-gradient(45deg,#C4142B 0 8px,#E9C046 8px 11px)"] };
// La main nue (« nu ») prend la couleur de peau choisie ; c'est la main des nouveaux joueurs, jusqu'à leur premier gant.
// « Sans » (main nue, sans vernis, sans bracelet, sans bague) : un rond barré d'une croix (25 octobre, demande du porteur du projet :
// les rayures et le rond multicolore ne disaient pas assez qu'on enlève l'accessoire).
const SANS = "linear-gradient(45deg,transparent 43%,#E8574A 43% 57%,transparent 57%),linear-gradient(-45deg,transparent 43%,#E8574A 43% 57%,transparent 57%),rgba(255,255,255,.14)";
export const GANTS = { nu: ["Main nue (sans gant)", null, SANS], blanc: ["Blanc", "#F5F7FA"],
  // (27 novembre, idée du porteur du projet) le gant du débutant : blanc, avec le « A » des jeunes conducteurs ; jusqu'au 1er match
  debutant: ["Débutant (le A)", "#F5F7FA"], jaune: ["Jaune", "#F4C542"], rouge: ["Rouge", "#E8574A"], bleu: ["Bleu", "#4DA3FF"], vert: ["Vert", "#6BD49A"], or: ["Or", "#FFD34D"], argent: ["Argent", "#C9CED6"],
  rose: ["Rose", "#F28DB2"], violet: ["Violet", "#9B6BD6"], noir: ["Noir mat", "#33363D"], turquoise: ["Turquoise", "#2EC4B6"],
  elite: ["Gant de l'Élite (champion de la carrière)", "#1D1A2E", "linear-gradient(135deg,#1D1A2E 0 45%,#E9C046 45% 55%,#1D1A2E 55%)"],
  // Le Dossard 1 (12 novembre, idée du porteur du projet) : le gant jaune du tenant du titre d'un cercle, comme le maillot jaune ;
  // il passe au vainqueur du tournoi suivant du cercle (voir etape-71-dossard.sql).
  dossard: ["Dossard 1 (tenant du titre de ton cercle)", "#F4C542", "radial-gradient(circle at 50% 50%,#fff 0 28%,transparent 30%),#F4C542"],
  // Le Dossard 1 du FIAC Club (14 novembre, demande du porteur du projet) : le même, en or, avec « Fiac Club » brodé en or sur un
  // poignet sombre ; réservé au tenant du titre du FIAC Club (voir CERCLE_FIAC dans profil.js).
  fiac: ["Dossard 1 du FIAC Club (tenant du titre)", "#FFD34D", "radial-gradient(circle at 50% 50%,#fff 0 28%,transparent 30%),linear-gradient(135deg,#FFE88A,#E0A81E)"],
  // Le gant du Père Noël (24 novembre, événement de Noël : noel.js) : rouge velours, bord en fourrure blanche (le gant du bot).
  perenoel: ["Gant du Père Noël", "#E3122F", "linear-gradient(#E3122F 68%,#FAFAF7 68%)"],
  // Le gant du Lutin (24 novembre, demande du porteur du projet : un lutin farceur, rouge, vert, blanc) : vert sapin, poignet
  // vert rayé de rouge (un filet blanc), poignet rouge en pointes avec une rayure blanche, et un grelot doré.
  // Le gant de Comète, le renne (24 novembre, demande du porteur du projet) : pelage brun, une comète dorée sur la main, et le
  // collier rouge à grelots des rennes du traîneau.
  renne: ["Gant de Comète, le renne", "#9A6738", "linear-gradient(#9A6738 68%,#C8102E 68%)"],
  // Le gant du Bonhomme de neige (24 novembre, demande du porteur du projet) : blanc neige, son visage (charbon et carotte), et l'écharpe
  // tricotée rouge à franges en guise de poignet.
  neige: ["Gant du Bonhomme de neige", "#F7FAFD", "linear-gradient(#F7FAFD 68%,#D7263D 68%)"],
  // Le gant « Pull moche » (24 novembre, événement de Noël, texte validé par le porteur du projet) : tricoté, rennes et flocons,
  // couleurs criardes ; poignet en côtes.
  pullmoche: ["Pull moche", "#D7192E", "repeating-linear-gradient(#D7192E 0 6px,#F5F7FA 6px 8px,#1E8C3A 8px 14px,#F4C542 14px 16px)"],
  lutin: ["Gant du Lutin", "#1E9E48", "repeating-linear-gradient(-55deg,#1E9E48 0 6px,#E3122F 6px 9px,#FAFAF7 9px 10px)"] };
// Les pulls moches à motif (24 novembre, demande du porteur du projet) : chacun ses couleurs (f le fond, b les bandes, fl les flocons,
// z1 et z2 les zigzags), et un grand motif tricoté à même le dos de la main (voir MOTIFS_PULL).
const PULLS = {
  pullsapin: { nom: "Pull moche Sapin", f: "#1B3A6B", b: "#1E8C3A", fl: "#fff", z1: "#F4C542", z2: "#fff" },
  pullneige: { nom: "Pull moche Bonhomme de neige", f: "#3E8EDB", b: "#1B2F5E", fl: "#fff", z1: "#fff", z2: "#E3122F" },
  pullrenne: { nom: "Pull moche Renne", f: "#1E7A3A", b: "#C8102E", fl: "#fff", z1: "#FFF4DC", z2: "#F4C542" },
  pullpere: { nom: "Pull moche Père Noël", f: "#2C5CC5", b: "#D7192E", fl: "#fff", z1: "#fff", z2: "#F4C542" },
  pullcadeau: { nom: "Pull moche Cadeau", f: "#6A3D9A", b: "#E85A9B", fl: "#fff", z1: "#F4C542", z2: "#fff" },
  pullsucre: { nom: "Pull moche Sucre d'orge", f: "#22A99C", b: "#D7192E", fl: "#fff", z1: "#fff", z2: "#F4C542" },
  pullpingouin: { nom: "Pull moche Pingouin", f: "#D7192E", b: "#1B2F5E", fl: "#fff", z1: "#fff", z2: "#3CC768" },
  pullchaussette: { nom: "Pull moche Chaussette", f: "#1B2140", b: "#2E9E5B", fl: "#F4C542", z1: "#E3122F", z2: "#fff" },
  pullboule: { nom: "Pull moche Boule de Noël", f: "#0F5A3A", b: "#B8860B", fl: "#FFE27A", z1: "#E3122F", z2: "#FFE27A" },
  pullpain: { nom: "Pull moche Pain d'épices", f: "#9B1B30", b: "#F5E6C8", fl: "#9B1B30", z1: "#3CC768", z2: "#F5E6C8" },
  pullhandslam: { nom: "Pull moche HandSlam", f: "#14533A", b: "#E9C046", fl: "#14533A", z1: "#D7192E", z2: "#fff" },
};
for (const [k, p] of Object.entries(PULLS)) GANTS[k] = [p.nom, p.f, `radial-gradient(circle,#fff 18%,transparent 20%),repeating-linear-gradient(${p.b} 0 5px,${p.z1} 5px 7px,${p.f} 7px 13px)`];
export const GANTS_PULLS = Object.keys(PULLS);
// Les gants tout dessinés (Noël : 24 novembre) : le motif de gant choisi ne s'y applique pas (les pois cachaient le tricot du pull,
// remarque du porteur du projet), et l'éditeur ne le propose pas.
export const GANTS_DESSINES = new Set(["perenoel", "lutin", "renne", "neige", "pullmoche", ...GANTS_PULLS]);
// (27 novembre, demande du porteur du projet) Ces gants ont leur poignet à eux (fourrure, écharpe, côtes…), « Assorti au gant » :
// c'est le choix par défaut. Le joueur peut mettre un autre poignet par-dessus (av.poignetSurGant) ; l'aperçu du choix « Assorti ».
export const POIGNET_ASSORTI = ["Assorti au gant", "#1E8C3A", "linear-gradient(135deg,#1E8C3A 50%,#D7192E 50%)"];
export const poignetIntegre = a => GANTS_DESSINES.has(a.gant) && !a.poignetSurGant;
// (29 novembre, demande du porteur du projet) Avec un poignet intégré (fourrure, écharpe, côtes…), le pseudo brodé reste : il est
// brodé sur ce poignet-là, au lieu de le remplacer par le poignet brodé. Le fil : rouge sur la fourrure blanche du Père Noël, blanc sur l'écharpe rouge du bonhomme de neige, or ailleurs ;
// un peu plus petit (ces poignets sont plus étroits que le poignet brodé).
const FIL_SUR_POIGNET = { perenoel: ["rouge", 0], neige: ["blanc", 2.6] };   // [fil, décalage vers le bas]
// Les gants à dossard (le dossard épinglé, les coutures d'or) ; le poignet du gant du FIAC Club.
const A_DOSSARD = new Set(["dossard", "fiac"]);
export const POIGNET_FIAC = "#1B2140";
export const POIGNETS = { rouge: ["Rouge", "#D63A2F"], bronze: ["Bronze", "#C27A3A"], blanc: ["Blanc", "#F5F7FA"], bleu: ["Bleu", "#2C6FD1"], jaune: ["Jaune", "#F4C542"], noir: ["Noir", "#23262B"], or: ["Or", "#E0B12A"], argent: ["Argent", "#AEB6C2"],
  tricolore: ["Tricolore", "#F5F7FA", "linear-gradient(90deg,#2C5CC5 33%,#F5F7FA 33% 66%,#E1342B 66%)"],
  arcenciel: ["Arc-en-ciel", "#F4C542", "linear-gradient(90deg,#E8574A,#F4C542,#6BD49A,#4DA3FF,#9B6BD6)"],
  leopard: ["Léopard", "#E2A74B", "radial-gradient(circle at 30% 40%,#3A2A1A 18%,transparent 20%),radial-gradient(circle at 70% 65%,#3A2A1A 18%,transparent 20%),#E2A74B"],
  // (15 novembre, demande du porteur du projet : avec les gants vache et girafe)
  vache: ["Vache", "#FAFAF7", "radial-gradient(ellipse 34% 28% at 30% 38%,#1E1E22 98%,transparent 100%),radial-gradient(ellipse 26% 22% at 74% 72%,#1E1E22 98%,transparent 100%),#FAFAF7"],
  dalmatien: ["Dalmatien", "#FAFAF7", "radial-gradient(circle at 25% 30%,#1E1E22 9%,transparent 11%),radial-gradient(circle at 65% 25%,#1E1E22 7%,transparent 9%),radial-gradient(circle at 45% 70%,#1E1E22 8%,transparent 10%),radial-gradient(circle at 80% 75%,#1E1E22 6%,transparent 8%),#FAFAF7"],
  girafe: ["Girafe", "#F3DFAF", "radial-gradient(circle at 25% 30%,#A55A22 17%,transparent 19%),radial-gradient(circle at 70% 35%,#B8692A 15%,transparent 17%),radial-gradient(circle at 48% 78%,#A55A22 16%,transparent 18%),#F3DFAF"],
  // Les objets du club (9 novembre, choix du porteur du projet) : le poignet Club (boutique), le poignet « Fondé en 2026 » (trophée).
  club: ["Club", "#14533A", "linear-gradient(#14533A 28%,#E9C046 28% 38%,#14533A 38% 62%,#E9C046 62% 72%,#14533A 72%)"],
  an2026: ["Fondé en 2026", "#E0B12A", "radial-gradient(circle,#5A3E06 22%,#E0B12A 26%)"],
  braise: ["Braise", "#E8572A", "linear-gradient(90deg,#7A1F12,#E8572A,#F4A93B,#E8572A,#7A1F12)"],
  // (24 novembre, calendrier de l'Avent : avent.js)
  sucreorge: ["Sucre d'orge", "#F5F7FA", "repeating-linear-gradient(-45deg,#E3122F 0 5px,#F5F7FA 5px 10px)"],
  fourrure: ["Fourrure", "#FAFAF7", "radial-gradient(circle at 30% 40%,#fff 25%,transparent 27%),radial-gradient(circle at 70% 60%,#fff 25%,transparent 27%),#E6EAF0"],
  // (27 novembre, calendrier de l'Avent) quatre poignets de Noël
  houx: ["Houx", "#1E7A3E", "radial-gradient(circle at 30% 40%,#E3122F 14%,transparent 16%),radial-gradient(circle at 70% 65%,#E3122F 14%,transparent 16%),#1E7A3E"],
  jacquard: ["Jacquard", "#C4142B", "radial-gradient(circle,#fff 12%,transparent 14%) 0 0/12px 12px,#C4142B"],
  guirlande: ["Guirlande", "#1D2330", "radial-gradient(circle at 20% 50%,#F4C542 14%,transparent 16%),radial-gradient(circle at 50% 50%,#E3122F 14%,transparent 16%),radial-gradient(circle at 80% 50%,#4DA3FF 14%,transparent 16%),#1D2330"],
  rennes: ["Rennes", "#8A5A2E", "repeating-linear-gradient(90deg,#8A5A2E 0 6px,#E8D3A8 6px 9px)"] };   // (série de jours : trophée « Le rendez-vous »)
// Les couleurs de peau de la main nue : toutes gratuites, toujours.
export const PEAUX = { neutre: ["Neutre (comme les emojis)", "#FFCC4D"], claire: ["Claire", "#F7D9C4"], rosee: ["Rosée", "#EDB894"], doree: ["Dorée", "#D49A6A"],
  mate: ["Mate", "#A86B42"], brune: ["Brune", "#7A4A2A"], ebene: ["Ébène", "#4A2C1A"] };
// Les petits accessoires (gratuits) : le vernis (sur la main nue), le bracelet et la bague.
const AUCUN = SANS;
export const ONGLES = { aucun: ["Sans vernis", null, AUCUN], rouge: ["Vernis rouge", "#D7263D"], rose: ["Vernis rose", "#F28DB2"], noir: ["Vernis noir", "#1E1E24"],
  bleu: ["Vernis bleu", "#2C6FD1"], or: ["Vernis or", "#E0B12A"] };
// Les bracelets et les bagues (10 novembre : redessinés et diversifiés, bijoux.js) : [nom, couleur, aperçu du bouton, dessin].
const metal = (c1, c2) => `linear-gradient(${c1},${c2})`;
export const BRACELETS = { aucun: ["Sans bracelet", null, AUCUN],
  or: ["Bracelet or", "#E9C046", metal("#FFF1B8", "#A9801A"), { type: "metal", metal: "or" }], argent: ["Bracelet argent", "#C9CED6", metal("#FFFFFF", "#7E8794"), { type: "metal", metal: "argent" }],
  orrose: ["Bracelet or rose", "#E8A08A", metal("#FFE0D6", "#A5604C"), { type: "metal", metal: "orrose" }], noir: ["Bracelet noir", "#2B2E34", metal("#6B707A", "#111215"), { type: "metal", metal: "noir" }],
  cuir: ["Bracelet en cuir", "#6B3E22", null, { type: "cuir", couleur: "#6B3E22" }], cuir_noir: ["Cuir noir", "#23262B", null, { type: "cuir", couleur: "#23262B" }],
  perles: ["Perles de nacre", "#EFE9DA", "radial-gradient(circle at 35% 30%,#fff 15%,#EFE9DA 45%)", { type: "perles", couleurs: ["#EFE9DA"] }],
  perles_arcenciel: ["Perles arc-en-ciel", "#F4C542", "linear-gradient(90deg,#E8574A,#F4C542,#6BD49A,#4DA3FF,#9B6BD6)", { type: "perles", couleurs: ["#E8574A", "#F4C542", "#6BD49A", "#4DA3FF", "#9B6BD6"] }],
  perles_tricolore: ["Perles bleu-blanc-rouge", "#F5F7FA", "linear-gradient(90deg,#2C5CC5 33%,#F5F7FA 33% 66%,#E1342B 66%)", { type: "perles", couleurs: ["#2C5CC5", "#F5F7FA", "#E1342B"] }],
  montre: ["Montre de sport", "#23262B", "radial-gradient(circle,#F5F7FA 30%,#3A3E45 34% 45%,#23262B 48%)", { type: "montre", couleur: "#23262B" }],
  montre_blanche: ["Montre blanche", "#F5F7FA", "radial-gradient(circle,#F5F7FA 30%,#3A3E45 34% 45%,#F5F7FA 48%)", { type: "montre", couleur: "#E9ECF1" }],
  montre_rouge: ["Montre rouge", "#D63A2F", "radial-gradient(circle,#F5F7FA 30%,#3A3E45 34% 45%,#D63A2F 48%)", { type: "montre", couleur: "#D63A2F" }],
  // à la boutique (catalogue.js)
  jonc: ["Jonc or", "#E9C046", "repeating-linear-gradient(#FFF1B8 0 3px,#A9801A 3px 6px)", { type: "jonc", metal: "or" }],
  gourmette_or: ["Gourmette or", "#E9C046", "radial-gradient(circle,transparent 30%,#E9C046 34% 55%,transparent 58%) 0 0/10px 10px,#A9801A", { type: "gourmette", metal: "or" }],
  gourmette_argent: ["Gourmette argent", "#C9CED6", "radial-gradient(circle,transparent 30%,#E6E9EE 34% 55%,transparent 58%) 0 0/10px 10px,#7E8794", { type: "gourmette", metal: "argent" }],
  clous_noir: ["Cuir clouté", "#23262B", "radial-gradient(circle,#E6E9EE 22%,transparent 26%) 0 0/9px 9px,#23262B", { type: "clous", couleur: "#23262B", metal: "argent" }],
  clous_rouge: ["Cuir rouge clouté or", "#9B1B30", "radial-gradient(circle,#E9C046 22%,transparent 26%) 0 0/9px 9px,#9B1B30", { type: "clous", couleur: "#9B1B30", metal: "or" }],
  tresse: ["Brésilien tressé", "#E8574A", "repeating-linear-gradient(-55deg,#E8574A 0 4px,#F4C542 4px 8px,#2E9E5B 8px 12px)", { type: "tresse", couleurs: ["#E8574A", "#F4C542", "#2E9E5B"] }],
  tresse_club: ["Tressé HandSlam", "#14533A", "repeating-linear-gradient(-55deg,#14533A 0 4px,#E9C046 4px 8px,#F5EFE0 8px 12px)", { type: "tresse", couleurs: ["#14533A", "#E9C046", "#F5EFE0"] }],
  breloque_pierre: ["Breloque Pierre", "#E9C046", "radial-gradient(circle,#1D2330 30%,#E9C046 34%)", { type: "breloque", metal: "or", signe: "pierre" }],
  breloque_feuille: ["Breloque Feuille", "#C9CED6", "radial-gradient(circle,#1D2330 30%,#C9CED6 34%)", { type: "breloque", metal: "argent", signe: "feuille" }],
  breloque_ciseaux: ["Breloque Ciseaux", "#E9C046", "radial-gradient(circle,#1D2330 30%,#E9C046 34%)", { type: "breloque", metal: "or", signe: "ciseaux" }],
  // (27 novembre, calendrier de l'Avent) les breloques de Noël : une petite breloque dessinée qui pend à une chaîne fine (bijoux.js)
  breloque_sucre: ["Breloque Sucre d'orge", "#E3122F", "repeating-linear-gradient(-45deg,#E3122F 0 4px,#F5F7FA 4px 8px)", { type: "breloque_noel", metal: "argent", motif: "sucre" }],
  breloque_sapin: ["Breloque Sapin", "#1E7A3E", "radial-gradient(circle,#F4C542 14%,#1E7A3E 18%)", { type: "breloque_noel", metal: "or", motif: "sapin" }],
  breloque_bonhomme: ["Breloque Bonhomme de neige", "#F5F7FA", "radial-gradient(circle,#1D2330 8%,#F5F7FA 12%)", { type: "breloque_noel", metal: "argent", motif: "bonhomme" }],
  breloque_etoile: ["Breloque Étoile", "#F4C542", "radial-gradient(circle,#FFF1B8 20%,#F4C542 40%,#A9801A 70%)", { type: "breloque_noel", metal: "or", motif: "etoile" }],
  breloque_cloche: ["Breloque Cloche", "#E9C046", "radial-gradient(circle at 50% 80%,#A9801A 12%,#E9C046 16%)", { type: "breloque_noel", metal: "or", motif: "cloche" }],
  breloque_cadeau: ["Breloque Cadeau", "#E3122F", "linear-gradient(90deg,transparent 42%,#E9C046 42% 58%,transparent 58%),linear-gradient(transparent 42%,#E9C046 42% 58%,transparent 58%),#E3122F", { type: "breloque_noel", metal: "or", motif: "cadeau" }],
  breloque_flocon: ["Breloque Flocon", "#BFE3FF", "radial-gradient(circle,#fff 18%,#BFE3FF 22% 40%,#2C6FD1 44%)", { type: "breloque_noel", metal: "argent", motif: "flocon" }],
  breloque_boule: ["Breloque Boule de Noël", "#D7192E", "radial-gradient(circle at 35% 35%,#fff 8%,#D7192E 14%)", { type: "breloque_noel", metal: "or", motif: "boule" }],
  // gagné avec un trophée (profil.js)
  capitaine: ["Brassard de capitaine", "#F4C542", null, { type: "capitaine" }] };
// Les bracelets dont on choisit la couleur (cuir, perles).
export const BRACELETS_COLORABLES = new Set(["cuir", "cuir_noir", "perles", "clous_noir", "clous_rouge"]);
export const BAGUES = { aucune: ["Sans bague", null, AUCUN],
  or: ["Anneau or", "#E9C046", metal("#FFF1B8", "#A9801A"), { type: "anneau", metal: "or" }], argent: ["Anneau argent", "#C9CED6", metal("#FFFFFF", "#7E8794"), { type: "anneau", metal: "argent" }],
  noir: ["Anneau noir", "#2B2E34", metal("#6B707A", "#111215"), { type: "anneau", metal: "noir" }],
  rubis: ["Bague au rubis", "#E9C046", "radial-gradient(circle,#C2183A 35%,#E9C046 40%)", { type: "pierre", metal: "or", couleur: "#C2183A" }],
  // à la boutique (catalogue.js)
  saphir: ["Bague au saphir", "#C9CED6", "radial-gradient(circle,#1F4FB8 35%,#C9CED6 40%)", { type: "pierre", metal: "argent", couleur: "#1F4FB8" }],
  emeraude: ["Bague à l'émeraude", "#E9C046", "radial-gradient(circle,#108A54 35%,#E9C046 40%)", { type: "pierre", metal: "or", couleur: "#108A54" }],
  diamant: ["Bague au diamant", "#C9CED6", "radial-gradient(circle,#F2F8FF 25%,#9FC3F5 35%,#C9CED6 42%)", { type: "pierre", metal: "argent", couleur: "#DDEBFF" }],
  signe_pierre: ["Chevalière Pierre", "#E9C046", "radial-gradient(circle,#E9C046 20%,#1D2330 24% 40%,#E9C046 44%)", { type: "signe", metal: "or", signe: "pierre" }],
  signe_feuille: ["Chevalière Feuille", "#C9CED6", "radial-gradient(circle,#C9CED6 20%,#1D2330 24% 40%,#C9CED6 44%)", { type: "signe", metal: "argent", signe: "feuille" }],
  signe_ciseaux: ["Chevalière Ciseaux", "#E9C046", "radial-gradient(circle,#E9C046 20%,#1D2330 24% 40%,#E9C046 44%)", { type: "signe", metal: "or", signe: "ciseaux" }],
  symbole: ["Chevalière HandSlam", "#E9C046", "radial-gradient(circle,#F5EFE0 22%,#0F3D2B 26% 40%,#E9C046 44%)", { type: "anneau", metal: "or" }],
  // gagnée avec un trophée (profil.js)
  champion: ["Bague de champion", "#E9C046", "radial-gradient(circle,#fff 12%,#1F4FB8 16% 34%,#E9C046 38%)", { type: "champion", metal: "or" }],
  // (Challenge de Noël) gagnée avec le trophée « Champion de Noël », gardée toute l'année
  perenoel: ["Bague du Champion de Noël", "#E9C046", "radial-gradient(circle,#F6C9A6 14%,#C4142B 18% 34%,#DDEBFF 38% 44%,#E9C046 48%)", { type: "perenoel", metal: "or" }] };
// La couleur de la main (gant ou peau), pour les dessins qui en ont besoin (confettis…).
export const couleurMain = a => a.gant === "nu" ? (PEAUX[a.peau] || PEAUX.neutre)[1] : (GANTS[a.gant] || GANTS.blanc)[1];
export const SYMBOLES = { pierre: "✊ Pierre", feuille: "✋ Feuille", ciseaux: "✌️ Ciseaux" };
export const MOTIFS = { uni: "Uni", rayures: "Rayures", etoile: "Étoile", eclair: "Éclair" };
// Le motif du gant (la seconde couleur est celle du poignet).
// La couleur du motif du gant (10 novembre, demande du porteur du projet) : « Par défaut », la couleur habituelle (celle du poignet
// pour les rayures, les pois, le bicolore et le damier ; l'or des signes, le rose des cœurs, le jaune des étoiles), ou une couleur au choix.
export const MOTIF_COULEURS = { defaut: ["Par défaut (comme le poignet)", null, "repeating-linear-gradient(45deg,#C9CED6 0 5px,#5B6270 5px 10px)"],
  blanc: ["Blanc", "#F5F7FA"], noir: ["Noir", "#23262B"], rouge: ["Rouge", "#D63A2F"], bleu: ["Bleu", "#2C6FD1"], ciel: ["Bleu ciel", "#4DA3FF"],
  vert: ["Vert", "#2E9E5B"], jaune: ["Jaune", "#F4C542"], or: ["Or", "#E9C046"], orange: ["Orange", "#F28C28"], rose: ["Rose", "#F28DB2"], violet: ["Violet", "#9B6BD6"] };
// Les motifs qui ont une couleur à choisir.
export const MOTIFS_COLORABLES = new Set(["rayures", "pois", "bicolore", "damier", "coeurs", "etoiles", "signe_pierre", "signe_feuille", "signe_ciseaux", "grand_coeur", "grand_etoile", "grand_pierre", "grand_feuille", "grand_ciseaux", "grand_chat", "grand_chien", "grand_lunettes", "grand_couronne", "grand_flamme", "grand_eclair"]);
export const MOTIFS_GANT = { uni: "Uni", rayures: "Rayé", pois: "À pois", bicolore: "Bicolore", coutures: "Coutures dorées", bandeau: "Bandeau de champion",
  damier: "Damier", flammes: "Flammes", tigre: "Tigré", zebre: "Zébré", vache: "Vache", girafe: "Girafe", leopard: "Léopard", dalmatien: "Dalmatien", coeurs: "Cœurs", etoiles: "Étoiles", camouflage: "Camouflage", carbone: "Carbone", lauriers: "Lauriers", signe_pierre: "Pierre", signe_feuille: "Feuille", signe_ciseaux: "Ciseaux", club: "Club HandSlam",
  grand_coeur: "Grand cœur", grand_etoile: "Grande étoile", grand_pierre: "Grande pierre", grand_feuille: "Grande feuille", grand_ciseaux: "Grands ciseaux",
  grand_chat: "Tête de chat", grand_chien: "Tête de chien", grand_lunettes: "Smiley à lunettes", grand_couronne: "Couronne", grand_flamme: "Flamme", grand_eclair: "Éclair" };
export const PAYS = [["🇫🇷", "France"], ["🇧🇪", "Belgique"], ["🇨🇭", "Suisse"], ["🇨🇦", "Canada"], ["🇱🇺", "Luxembourg"], ["🇲🇦", "Maroc"], ["🇩🇿", "Algérie"], ["🇹🇳", "Tunisie"], ["🇸🇳", "Sénégal"], ["🇨🇮", "Côte d'Ivoire"], ["🇪🇸", "Espagne"], ["🇮🇹", "Italie"], ["🇩🇪", "Allemagne"], ["🇬🇧", "Royaume-Uni"], ["🇺🇸", "États-Unis"], ["🇧🇷", "Brésil"], ["🇯🇵", "Japon"], ["🌍", "Autre"]];

// Le symbole de l'appli (icons/icon.svg : la main en V dans le médaillon), centré en (cx, cy), de rayon r.
export function symboleHandSlam(cx, cy, r, { anneau = true } = {}) {
  const k = r / 182, tx = cx - 256 * k, ty = cy - 256 * k;
  return `<g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${k.toFixed(4)})"><circle cx="256" cy="256" r="182" fill="#0F3D2B"/>${anneau ? `<circle cx="256" cy="256" r="178" fill="none" stroke="#C9A24A" stroke-width="5"/>` : ""}<circle cx="256" cy="256" r="150" fill="#F5EFE0" stroke="#C9A24A" stroke-width="12"/><g transform="translate(166 125) scale(1.75)"><g stroke="#0F3D2B" stroke-width="3.6" stroke-linejoin="round" fill="#FFFFFF"><rect x="27" y="4" width="16" height="64" rx="8" transform="rotate(-11 35 64)"/><rect x="45" y="0" width="16" height="66" rx="8" transform="rotate(7 53 64)"/><rect x="22" y="50" width="62" height="54" rx="17"/><rect x="59" y="47" width="13" height="24" rx="6.5"/><rect x="71" y="52" width="12" height="20" rx="6"/><rect x="12" y="66" width="44" height="15" rx="7.5" transform="rotate(-18 34 74)"/><path d="M28 100h50v26H28z"/><path d="M28 106h50v5H28z" fill="#0F3D2B" stroke="none"/><path d="M28 115h50v5H28z" fill="#C9A24A" stroke="none"/></g></g></g>`;
}
// Le chaton d'une bague (la chevalière HandSlam : le symbole de l'appli), centré en (cx, cy).
function chaton(type, cx, cy) {
  if (type === "symbole") return `<circle cx="${cx}" cy="${cy}" r="4.3" fill="#E9C046" stroke="#8A6A12" stroke-width=".6"/>` + symboleHandSlam(cx, cy, 3.6, { anneau: false });
  return "";
}

// Les petits signes dorés des gants « Pierre », « Feuille », « Ciseaux », dessinés dans une case de 10 × 10. Le signe du gant ne dépend
// pas du signe que montre la main (un gant « Ciseaux » peut montrer la feuille).
const OR_SIGNE = "#E9C046";
const ICONES_SIGNE = {
  pierre: (fond, c) => `<rect x="1" y="2" width="8" height="6.5" rx="2.2" fill="${c}"/><path d="M3.3 3 V5.2 M5 3 V5.2 M6.7 3 V5.2" stroke="${fond}" stroke-width=".7"/>`,
  feuille: (fond, c) => `<rect x="2" y="5" width="6.5" height="4.5" rx="1.5" fill="${c}"/>${[2, 3.7, 5.4, 7.1].map((x, i) => `<rect x="${x}" y="${[1.2, .5, .9, 1.9][i]}" width="1.4" height="5" rx=".7" fill="${c}"/>`).join("")}`,
  ciseaux: (fond, c) => `<rect x="2.5" y="5.5" width="5.5" height="4" rx="1.4" fill="${c}"/><path d="M4 6 L2.7 .9 M6.6 6 L7.9 .9" stroke="${c}" stroke-width="1.5" stroke-linecap="round"/>`,
};
const icone = (signe, fond, x, y, k = 1, c = OR_SIGNE) => `<g transform="translate(${x} ${y}) scale(${k})">${ICONES_SIGNE[signe](fond, c)}</g>`;
// Un seul signe, en quinconce sur tout le gant.
// (12 décembre, demande du porteur du projet) Un seul motif, en grand, au milieu du dos de la main : cœur, étoile ou un signe.
// Posé comme le médaillon du gant Club (PLACE_MEDAILLON) : sur le dos de la main ou la paume, sans déborder sur les doigts
// ni sur le pouce (remarque du porteur du projet, le même jour).
const COEUR_GRAND = "M0 9 L-9.5 -0.5 A5.2 5.2 0 0 1 0 -7.5 A5.2 5.2 0 0 1 9.5 -0.5 Z";
const ETOILE_GRAND = "M0 -10 L2.9 -3.6 L9.8 -3.1 L4.6 1.5 L6.2 8.4 L0 4.8 L-6.2 8.4 L-4.6 1.5 L-9.8 -3.1 L-2.9 -3.6 Z";
// (12 décembre, demande du porteur du projet : la pierre, la feuille et les ciseaux dessinés comme les emojis ✊ ✋ ✌️)
// Dessinés dans un carré de -10 à 10 ; les traits de la couleur du gant séparent les doigts.
const MAIN_GRANDE = {
  // ✊ : le poing de face, les quatre doigts repliés (leurs phalanges en haut), le pouce posé en travers.
  pierre: [-7.6, -3.8, 0, 3.8].map((x, i) => `<rect x="${x}" y="${i === 0 || i === 3 ? -7 : -8}" width="3.8" height="8" rx="1.9"/>`).join("")
    + `<rect x="-7.6" y="-4.2" width="15.2" height="13.2" rx="3.8"/><path d="M-3.8 -4 v2.2 M0 -4 v2.6 M3.8 -4 v2.2" stroke-linecap="round"/>`
    + `<rect x="-9.4" y="1" width="12.6" height="4.6" rx="2.3"/>`,
  // ✋ : la main ouverte, les quatre doigts serrés (sans le pouce : demande du porteur du projet).
  feuille: [[-6, -7.6, 10], [-2.9, -10, 12], [.2, -9.4, 11.5], [3.3, -7, 9.5]].map(([x, y, h]) => `<rect x="${x}" y="${y}" width="3.1" height="${h}" rx="1.55"/>`).join("")
    + `<rect x="-6.6" y="-1" width="13.2" height="10" rx="3.8"/>`,
  // ✌️ : l'index et le majeur en V, l'annulaire et l'auriculaire repliés, le pouce posé dessus.
  ciseaux: `<rect x="-1.7" y="-12" width="3.4" height="12.5" rx="1.7" transform="translate(-3.4 1) rotate(-13)"/><rect x="-1.7" y="-12" width="3.4" height="12.5" rx="1.7" transform="translate(.6 1) rotate(10)"/>`
    + `<rect x="1.4" y="-3.6" width="3.2" height="6" rx="1.6"/><rect x="4.4" y="-2.6" width="3" height="5" rx="1.5"/>`
    + `<rect x="-7" y="-.5" width="14.2" height="9.5" rx="3.8"/><rect x="-8.8" y="1.6" width="11.6" height="4.4" rx="2.2"/>`,
};
// Blanc par défaut ; la couleur se choisit ensuite, comme pour les autres motifs (demande du porteur du projet).
const BLANC_GRAND = "#F5F7FA", NOIR_GRAND = "#23262B";
// (sur un gant clair, blanc par exemple, le motif blanc ne se verrait pas : il est noir par défaut)
const gantClair = c => { const m = /^#([0-9a-f]{6})$/i.exec(c || ""); if (!m) return false; const v = parseInt(m[1], 16); return .299 * (v >> 16) + .587 * (v >> 8 & 255) + .114 * (v & 255) > 200; };
// (12 décembre, demande du porteur du projet) D'autres grands motifs, inspirés des emojis : la tête de chat, la tête de chien,
// le smiley à lunettes de soleil, la couronne, la flamme et l'éclair. Les détails (yeux, nez, lunettes…) sont de la couleur du gant.
const FIGURES_GRANDES = {
  chat: g => `<path d="M-8.6 -.5 L-7.4 -10 L-2.2 -5 Z M8.6 -.5 L7.4 -10 L2.2 -5 Z"/><ellipse cx="0" cy="1.8" rx="9.2" ry="7.6"/>`
    + `<g fill="${g}"><ellipse cx="-3.4" cy=".6" rx="1.3" ry="1.9"/><ellipse cx="3.4" cy=".6" rx="1.3" ry="1.9"/><path d="M-1.2 3.6 H1.2 L0 5 Z"/></g>`
    + `<path d="M0 5 v1.2 M0 6.2 q-1.6 1.4 -3 .4 M0 6.2 q1.6 1.4 3 .4 M-3.6 4.6 L-8 3.8 M-3.6 5.8 L-8 6.6 M3.6 4.6 L8 3.8 M3.6 5.8 L8 6.6" fill="none" stroke="${g}" stroke-width=".7" stroke-linecap="round"/>`,
  chien: g => `<ellipse cx="0" cy="1.5" rx="7.4" ry="8.3"/><g stroke="${g}" stroke-width=".8"><ellipse cx="-7.4" cy="-.5" rx="2.8" ry="6.2" transform="rotate(18 -7.4 -.5)"/><ellipse cx="7.4" cy="-.5" rx="2.8" ry="6.2" transform="rotate(-18 7.4 -.5)"/></g>`
    + `<g fill="${g}"><circle cx="-2.8" cy="-.4" r="1.3"/><circle cx="2.8" cy="-.4" r="1.3"/><ellipse cx="0" cy="4" rx="2.1" ry="1.5"/></g>`
    + `<path d="M0 5.4 v1.5 M-2.4 6.8 q2.4 1.6 4.8 0" fill="none" stroke="${g}" stroke-width=".8" stroke-linecap="round"/>`,
  lunettes: g => `<circle cx="0" cy="0" r="9.6"/><path d="M-8.2 -3.4 H-.9 V-1.6 Q-1.3 2.6 -4.6 2.6 Q-8.2 2.6 -8.2 -1.2 Z M8.2 -3.4 H.9 V-1.6 Q1.3 2.6 4.6 2.6 Q8.2 2.6 8.2 -1.2 Z M-1 -3.4 H1 V-2.2 H-1 Z" fill="${g}"/>`
    + `<path d="M-4.6 4.6 Q0 8.4 4.6 4.6" fill="none" stroke="${g}" stroke-width="1.3" stroke-linecap="round"/>`,
  couronne: g => `<path d="M-9.4 7 L-9.4 -4.6 L-4.6 .2 L0 -7.6 L4.6 .2 L9.4 -4.6 L9.4 7 Z"/><circle cx="-9.4" cy="-5.8" r="1.5"/><circle cx="0" cy="-8.8" r="1.5"/><circle cx="9.4" cy="-5.8" r="1.5"/>`
    + `<path d="M-9.4 3 H9.4" stroke="${g}" stroke-width=".8"/><g fill="${g}"><circle cx="0" cy="5" r="1.2"/><circle cx="-5" cy="5" r=".9"/><circle cx="5" cy="5" r=".9"/></g>`,
  flamme: g => `<path d="M0 -10 C3 -5 9 -2 8.2 4 C7.6 8 4 10 0 10 C-4 10 -7.6 8 -8.2 4 C-8.6 0 -5.4 -2 -4.2 -6.2 C-2.6 -3.4 -1.2 -2.4 0 -1.4 C1.6 -4.4 .2 -7.2 0 -10 Z"/>`
    + `<path d="M0 1.6 C2.2 3.8 3.6 5.8 2.6 7.9 C1.9 9.2 -1.9 9.2 -2.6 7.9 C-3.6 5.8 -1.6 3.8 0 1.6 Z" fill="${g}"/>`,
  eclair: () => `<path d="M3.4 -10 L-6.6 1.4 H-.6 L-3.4 10 L6.6 -2.2 H.6 L4.6 -10 Z" stroke-linejoin="round"/>`,
};
const motifGrand = (forme, gant, x, y, r, c) => forme === "coeur" ? `<path transform="translate(${x} ${y - r * .05}) scale(${(r / 9.5).toFixed(3)})" d="${COEUR_GRAND}" fill="${c || BLANC_GRAND}"/>`
  : forme === "etoile" ? `<path transform="translate(${x} ${y + r * .05}) scale(${(r / 10).toFixed(3)})" d="${ETOILE_GRAND}" fill="${c || BLANC_GRAND}"/>`
  : FIGURES_GRANDES[forme] ? `<g transform="translate(${x} ${y}) scale(${(r / 10).toFixed(3)})" fill="${c || BLANC_GRAND}">${FIGURES_GRANDES[forme](gant)}</g>`
  : `<g transform="translate(${x} ${y}) scale(${(r / 9.5).toFixed(3)})" fill="${c || BLANC_GRAND}" stroke="${gant}" stroke-width=".8" stroke-linejoin="round">${MAIN_GRANDE[forme]}</g>`;
const motifUnSigne = (id, signe, gant, c = OR_SIGNE) => `<pattern id="${id}g" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="${gant}"/>${icone(signe, gant, .5, .5, 1, c)}${icone(signe, gant, 11.5, 11.5, 1, c)}</pattern>`;

let n = 0;
function dessinerMain(a, fill, ink, nue) {
  const tordu = a.degats?.tordu || 0;
  const photo = nue && photoDe(a);
  if (photo) return mainPhoto(photo, a);
  if (nue) return mainNue(SIGNE_DE_BASE(a.symbole), (PEAUX[a.peau] || PEAUX.neutre)[1], (ONGLES[a.ongles] || [])[1] || null, (BAGUES[a.bague] || [])[3] || null, a.bague, tordu);
  return main(a.symbole, fill, ink, tordu);
}

// ---------------------------------------------------------------- les marques du smash (degats.js ; 12 novembre)
// Par-dessus la main : le gant déchiré (ou un pansement sur la main nue) et la fissure du poing. (Les lames tordues, elles,
// changent le dessin des doigts : voir main et mainNue.) Un trait clair sous chaque trait sombre, pour les gants foncés.
const trait = (d, w = 1.3) => `<path d="${d}" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="${w + 1.4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="rgba(30,15,10,.75)" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ACCROC = [
  "M41 57 L44.5 53 L47.5 56.5 L51 51.5 L54 55.5 L58.5 53 L57.5 58 L60 61 L55.5 60.5 L51.5 64 L48 60 L43.5 62.5 Z",
  "M53 45 L56 42.5 L58.5 45.5 L62 43 L63.5 47 L61 49.5 L57.5 48.5 L54.5 50 Z",
];
// Les marques des bots de Noël (24 novembre ; degats.js), jusqu'à la fin du set : dessinées autour du dos de la main (50, 60), puis
// déplacées au centre du dos de la main du signe montré.
const MARQUES_NOEL = {
  perenoel: `<path d="M46.5 44 H53.5 V77 H46.5 Z M30 56.5 H70 V63.5 H30 Z" fill="#D7263D" stroke="#9E0C24" stroke-width=".8"/>`
    + `<path d="M50 60 C42 47 32 50 34 57 C36 63 45 62 50 60 Z M50 60 C58 47 68 50 66 57 C64 63 55 62 50 60 Z" fill="#E8384F" stroke="#9E0C24" stroke-width="1.2"/>`
    + `<circle cx="50" cy="60" r="3.6" fill="#B80D27"/><path d="M48.5 62.5 L44 72 M51.5 62.5 L56 72" stroke="#D7263D" stroke-width="3" stroke-linecap="round"/>`,
  lutin: [[40, 52, 7, "#E3122F"], [60, 58, 6.5, "#1E9E48"], [48, 68, 6, "#1E9E48"], [62, 70, 4.5, "#E3122F"], [44, 40, 4.5, "#E3122F"], [58, 44, 4, "#1E9E48"]]
    .map(([x, y, r, c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".88"/><circle cx="${x + r}" cy="${y - r * .6}" r="${r * .3}" fill="${c}" opacity=".88"/><circle cx="${x - r * .9}" cy="${y + r * .7}" r="${r * .25}" fill="${c}" opacity=".88"/>`).join(""),
  renne: `<g fill="#3B2412" opacity=".82"><path d="M47 49 C40 49 37 58 39 66 C40.5 71 46 72 48 69 C49.5 64 49.5 54 47 49 Z"/><path d="M53 49 C60 49 63 58 61 66 C59.5 71 54 72 52 69 C50.5 64 50.5 54 53 49 Z"/></g>`,
  // (le givre : les glaçons pendent vers le bas de l'écran, c'est-à-dire vers la droite du dessin, la main du joueur étant tournée)
  neige: `<rect x="29" y="40" width="42" height="38" rx="11" fill="#BFE6FF" opacity=".55"/>`
    + [44, 52, 60, 68].map((y, i) => `<path d="M70 ${y - 3} L${70 + (i % 2 ? 6 : 9)} ${y} L70 ${y + 3} Z" fill="#E8F7FF" stroke="#8CC8EE" stroke-width=".8"/>`).join("")
    + [[38, 50], [60, 52], [48, 64], [62, 72], [38, 72]].map(([x, y]) => `<text x="${x}" y="${y}" font-size="8" text-anchor="middle" fill="#fff">❄</text>`).join(""),
};
function marqueNoel(symbole, bot) {
  const d = MARQUES_NOEL[bot]; if (!d) return "";
  const [x, y] = PLACE_MEDAILLON[symbole] || PLACE_MEDAILLON.dos;
  return `<g transform="translate(${x - 50} ${y - 60})">${d}</g>`;
}
export function marquesSVG(symbole, degats, nue, gant = "#E8574A", ink = "rgba(30,15,10,.8)", photo = null) {
  if (!degats) return "";
  let s = degats.noel && !nue ? marqueNoel(symbole, degats.noel) : "";
  const d = Math.min(2, degats.dechire || 0);
  if (d && nue) {   // la main nue : un pansement (deux en croix au 2e smash)
    s += [-18, 22].slice(0, d).map(rot => `<g transform="rotate(${rot} 50 60)"><rect x="38" y="56" width="24" height="8" rx="3.5" fill="#F1CF9E" stroke="rgba(90,55,20,.45)" stroke-width=".9"/>
      <rect x="45.5" y="57.2" width="9" height="5.6" rx="1.4" fill="#FBEBD2"/>${[40.5, 42.5, 57.5, 59.5].map(x => `<circle cx="${x}" cy="60" r=".55" fill="rgba(90,55,20,.4)"/>`).join("")}</g>`).join("");
  } else if (d) {   // le gant déchiré : un accroc (la peau dessous), ses fils qui dépassent
    s += ACCROC.slice(0, d).map(p => `<path d="${p}" fill="#E7B48C" stroke="rgba(30,15,10,.7)" stroke-width="1.1" stroke-linejoin="round"/>`).join("");
    s += trait("M43.5 62.5 l-1.5 3 M51.5 64 l.5 3.2 M58.5 53 l2 -2.5", .9) + (d > 1 ? trait("M62 43 l2.2 -2 M54.5 50 l-1.8 2", .9) : "");
    // Au 2e smash du set (13 novembre au soir, demande du porteur du projet : « faire pendre un tissu ») : un lambeau du gant
    // arraché pend sous l'accroc, avec ses fils effilochés.
    if (d > 1) s += `<path d="M42.5 61.5 L57 60 C60 66 59.5 74 57 80 C55.8 83.5 54 86.5 52.5 89 L50.5 85.5 L48.5 89 L46.5 85 C45 80 44.5 75 45 70 C43 67 42 64 42.5 61.5 Z"
      fill="${gant}" stroke="${ink}" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M46 63.5 C48.5 67 51 67 54.5 63" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M48.5 70 C49.5 75 50.5 79 50 84" fill="none" stroke="${ink}" stroke-width=".8" stroke-linecap="round" opacity=".45"/>`
      + trait("M52.5 89 l.6 3.4 M50.5 85.5 l-.3 3 M48.5 89 l-1 3 M46.5 85 l-1.6 2.4 M57 80 l2.4 1.8", .8);
  }
  const f = Math.min(2, degats.fissure || 0);
  if (f && photo) s += plaie(photo.dos, f);   // (la main en photo : une plaie légère au lieu de la fissure, 27 décembre)
  else if (f) {   // la fissure sur le dos de la main, depuis un petit creux : sur tous les signes (12 novembre, remarque du porteur du projet)
    // (13 novembre, demande du porteur du projet : plus grande ; encore plus au 2e smash du set)
    s += `<ellipse cx="55" cy="56" rx="${4 + f * 1.6}" ry="${3 + f * 1.1}" fill="rgba(30,15,10,.45)" stroke="rgba(255,255,255,.35)" stroke-width=".9"/>`;
    s += trait("M55 56 L50 52 L46 53.5 L41.5 48 L37 47 M55 56 L60 61 L61 66 L66 69.5 L68 74 M55 56 L58.5 49.5 L63.5 48 L67 43.5 M55 56 L52 62 L47.5 64 L44 70", 1.6);
    if (f > 1) s += trait("M41.5 48 L39.5 42.5 L35.5 39 M61 66 L57.5 73 L58.5 79 M63.5 48 L69 50.5 L72 48 M50 52 L49.5 45 L45.5 40.5 M47.5 64 L41 63 L36 66.5 M66 69.5 L71 66", 1.4);
  }
  return s;
}

// La plaie légère (Feuille contre Pierre, sur la main nue en photo ; 27 décembre, demande du porteur du projet : plutôt qu'une
// fissure) : une éraflure rouge sur le dos de la main, quelques griffures et croûtes ; plus grande, avec un bleu, au 2e smash.
let nPlaie = 0;
function plaie([x, y], f) {
  const id = "pl" + (++nPlaie), k = f > 1 ? 1.4 : 1, g = v => (v * k).toFixed(2), n = v => v.toFixed(2);
  // (des bords irréguliers : la tache passe par un bruit qui la déforme, comme une vraie écorchure)
  const defs = `<defs><filter id="${id}f" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="${3 + f}"/>`
    + `<feDisplacementMap in="SourceGraphic" scale="${g(2.6)}" xChannelSelector="R" yChannelSelector="G"/></filter>`
    + `<radialGradient id="${id}"><stop offset="0" stop-color="#9E1622" stop-opacity=".85"/><stop offset=".5" stop-color="#C03A42" stop-opacity=".55"/><stop offset="1" stop-color="#D86A66" stop-opacity="0"/></radialGradient>`
    + `<radialGradient id="${id}b"><stop offset="0" stop-color="#6E3C8C" stop-opacity=".35"/><stop offset="1" stop-color="#6E3C8C" stop-opacity="0"/></radialGradient></defs>`;
  const griffures = [[-5, -1.6, 5], [-3, -.2, 6.5], [-.4, -1, 6], [2.4, .5, 5], [-1.6, 1.4, 4], [3.6, -1, 3.4]].map(([dx, dy, l]) =>
    `<path d="M${n(x + dx * k - l * k / 2)} ${n(y + dy * k)} l${g(l)} ${g(-.4)}" stroke="#7E101A" stroke-width="${g(.5)}" stroke-linecap="round" opacity=".7"/>`).join("");
  const croutes = [[-2, -.4], [1.4, .3], [3.6, -.7], [-4, .9], [0, 1.1]].map(([dx, dy]) => `<ellipse cx="${n(x + dx * k)}" cy="${n(y + dy * k)}" rx="${g(.6)}" ry="${g(.4)}" fill="#5E0C14" opacity=".7"/>`).join("");
  return defs + (f > 1 ? `<ellipse cx="${x}" cy="${y + 1}" rx="${g(10)}" ry="${g(7)}" fill="url(#${id}b)"/>` : "")
    + `<g transform="rotate(-24 ${x} ${y})"><g filter="url(#${id}f)"><ellipse cx="${x}" cy="${y}" rx="${g(8.5)}" ry="${g(3.8)}" fill="url(#${id})"/>${griffures}</g>${croutes}</g>`;
}

// ---------------------------------------------------------------- la vraie main (main nue), style « cartoon fin »
// Des doigts fins de longueurs différentes, des ongles, les plis des articulations, un vrai poignet ;
// le contour est la couleur de la peau, en plus foncé.
const rvb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const melange = (a, b, t) => "#" + rvb(a).map((v, i) => Math.round(v + (rvb(b)[i] - v) * t).toString(16).padStart(2, "0")).join("");
function mainNue(symbole, peau, vernis, bague, cleBague, tordu = 0) {
  const tr = melange(peau, "#2a1608", .45), ongle = vernis || melange(melange(peau, "#ffffff", .55), "#F3B7B0", .35), T = 1.4;
  const anneau = (x, y, w) => bague ? bagueSVG(bague, x - .6, y, w + 1.2, 4, cleBague === "symbole" ? (cx, cy) => chaton("symbole", cx, cy) : null) : "";
  // un doigt tendu, de sa base (bx, by) vers le haut, longueur L, tourné de rot degrés ; avecBague : la bague à sa base
  const doigt = (bx, by, L, rot, { avecBague = false, sansOngle = false } = {}) => `<g transform="rotate(${rot} ${bx} ${by})">
    <path d="M${bx - 4.5} ${by} L${bx - 4.5} ${by - L + 4.5} A4.5 4.5 0 0 1 ${bx + 4.5} ${by - L + 4.5} L${bx + 4.5} ${by} Z" fill="${peau}" stroke="${tr}" stroke-width="${T}" stroke-linejoin="round"/>
    ${sansOngle ? "" : `<rect x="${bx - 2.9}" y="${by - L + 1.6}" width="5.8" height="${Math.min(7, L * .2)}" rx="2.7" fill="${ongle}"/>`}
    <path d="M${bx - 2.9} ${by - L * .42} q2.9 1.6 5.8 0" fill="none" stroke="${tr}" stroke-width=".8" stroke-linecap="round" opacity=".55"/>
    ${avecBague ? anneau(bx - 4.5, by - 12 - Math.max(0, by - 50) * 3, 9) : ""}</g>`;   // (un peu plus haut si la base du doigt est cachée par la paume)
  // la paume (ou le dos de la main) et le poignet, jusqu'en bas
  const paume = (y0, pli = true) => `<path d="M28 ${y0 + 6} Q28 ${y0} 34 ${y0} L66 ${y0} Q72 ${y0} 72 ${y0 + 6} L71 72 Q69 81 61 83 L61 100 L39 100 L39 83 Q31 81 29 72 Z" fill="${peau}" stroke="${tr}" stroke-width="${T}" stroke-linejoin="round"/>
    ${pli ? `<path d="M40 76 q10 4 20 0" fill="none" stroke="${tr}" stroke-width=".85" stroke-linecap="round" opacity=".45"/>` : ""}`;
  // un doigt replié vu de face (ou une jointure vue de dos)
  const replie = (x, y, w, h, { avecBague = false, pli = true } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2.2}" fill="${peau}" stroke="${tr}" stroke-width="${T}"/>
    ${pli ? `<path d="M${x + 2} ${y + h * .55} q${w / 2 - 2} 1.5 ${w - 4} 0" fill="none" stroke="${tr}" stroke-width=".8" opacity=".5" stroke-linecap="round"/>` : ""}
    ${avecBague ? anneau(x, y + h - 9.5, w) : ""}`;
  const tendons = `<g stroke="${tr}" stroke-width=".8" stroke-linecap="round" opacity=".3" fill="none">${[0, 1, 2].map(i => `<path d="M${40 + i * 10} 50 l-${1 + i} 15"/>`).join("")}</g>`;
  if (symbole === "feuille") return doigt(33, 70, 27, -52) + paume(46) + doigt(33.5, 52, 30, -6) + doigt(44, 50, 36, -2, { avecBague: true }) + doigt(54.5, 50, 34, 2) + doigt(64.5, 53, 26, 7);
  if (symbole === "feuille-dos") return doigt(33, 52, 30, -14) + doigt(43.5, 50, 35, -5, { avecBague: true }) + doigt(54, 50, 34, 5) + doigt(64, 53, 27, 14) + paume(46, false) + tendons;
  // les ciseaux : toujours vus de dos (choix du porteur du projet), l'annulaire et l'auriculaire repliés restent cachés derrière la main
  // (les lames tordues : la base du doigt dans l'axe, le bout plié de travers ; degats.js)
  // (au 2e smash du set, 13 novembre au soir : un bleu au pli du doigt, et un pansement enroulé autour)
  const bout = (bx, by, L) => doigt(bx, by - L * .62 + 3, L * .42 + 3, 0) + (tordu > 1
    ? `<ellipse cx="${bx}" cy="${by - L * .55}" rx="5.5" ry="4.5" fill="rgba(110,60,150,.45)"/><rect x="${bx - 5.6}" y="${by - L * .66}" width="11.2" height="5.4" rx="1.6" fill="#F1CF9E" stroke="rgba(90,55,20,.5)" stroke-width=".8"/>`
    : "");
  const plie = (bx, by, L, rot, pli, opts = {}) => `<g transform="rotate(${rot} ${bx} ${by})">${doigt(bx, by, L * .68, 0, { ...opts, sansOngle: true })}<g transform="rotate(${pli} ${bx} ${by - L * .62})">${bout(bx, by, L)}</g></g>`;
  if ((symbole === "ciseaux" || symbole === "ciseaux-dos") && tordu) return doigt(30, 70, 18, -25, { sansOngle: true }) + plie(37, 52, 38, -14, PLI.sens * (18 + 14 * tordu), { avecBague: true }) + plie(50, 50, 40, 9, -PLI.sens * (16 + 14 * tordu)) + paume(46, false) + tendons;
  if (symbole === "ciseaux" || symbole === "ciseaux-dos") return doigt(30, 70, 18, -25, { sansOngle: true }) + doigt(37, 52, 38, -14, { avecBague: true }) + doigt(50, 50, 40, 9) + paume(46, false) + tendons;
  if (symbole === "index") return doigt(41, 50, 40, -4, { avecBague: true }) + paume(46) + replie(46.5, 42, 9.5, 18) + replie(55.5, 43, 9, 17) + replie(64.5, 46, 8, 15) + doigt(33, 66, 26, 74);
  if (symbole === "dos") return doigt(29, 68, 20, -20, { sansOngle: true }) + paume(42, false) + [29, 39.5, 50, 60.5].map((x, i) => replie(x, [36, 34, 35, 37][i], 10.5, 14, { pli: false, avecBague: i === 2 })).join("") + tendons;
  const poing = paume(42) + [29, 39.5, 50, 60.5].map((x, i) => replie(x, [38, 35, 36, 39][i], 10.5, 22, { avecBague: i === 2 })).join("");
  if (symbole === "pouce") return `<path d="M40 72 L40 100 L61 100 L61 72 Z" fill="${peau}" stroke="${tr}" stroke-width="${T}"/>` + pouceLeve(peau, tr, tr, T, ongle) + `<g transform="rotate(-5 41 35)">${anneau(35.6, 31.6, 11.5)}</g>`;
  return poing + doigt(31, 61, 28, 80);   // pierre : le pouce replié devant les doigts
}
// ---------------------------------------------------------------- la main nue en photo (27 décembre, essai demandé par le porteur
// du projet : des mains plus réalistes, d'après ses propres photos retravaillées). Les trois signes, vus de dos, en homme et en
// femme (selon le genre du joueur, « il » ou « elle »). Une seule photo par signe, ramenée à une couleur de peau commune (PEAU_PHOTO),
// puis teintée à la couleur de peau choisie. Les autres gestes (pouce, index, routines, lames tordues) restent dessinés.
// Les mesures, en unités de l'avatar (100 × 100) : la photo (x, y, l, h) ; le poignet au niveau du bracelet (gauche, largeur) ;
// la bague (centre x, haut y, largeur, rotation) ; les ongles (centre x, centre y, demi-largeur, demi-hauteur, rotation).
const PEAU_PHOTO = [222, 170, 135];
// (la peau d'une photo garde ses ombres et ses reflets : des teintes un peu plus soutenues que les aplats du dessin)
const PEAUX_PHOTO = { neutre: "#F0C04A", claire: "#EBC3A6", rosee: "#E0AA88", doree: "#C98F62", mate: "#A06842", brune: "#74462B", ebene: "#47291B" };
const MAINS_PHOTO = {
  "homme-pierre": { dos: [49, 50], img: [23.03, 21.52, 49.36, 79.6], poignet: [35.7, 28.7], bague: [49, 24.5, 9.5, 0], ongles: [] },
  "homme-feuille": { dos: [47, 60], img: [17.36, 7, 55.46, 95.81], poignet: [36.6, 26.5], bague: [47.4, 36, 7.8, 0],
    ongles: [[35.1, 15.4, 2.6, 3.2, -3], [47.3, 10.6, 2.7, 3.3, 0], [58.7, 14.8, 2.6, 3.1, 4], [69.8, 26.4, 2.3, 2.7, 10], [22, 45, 2.6, 3.1, -58]] },
  "homme-ciseaux": { dos: [49, 62], doigts: [[37.6, 27, 8.6, -9], [61.2, 26.5, 8.6, 14]], img: [27.83, 7, 43.8, 95.97], poignet: [36.4, 27.2], bague: [38.2, 34.5, 8, -10],
    ongles: [[35.4, 11.6, 2.8, 3.3, -6], [64.4, 11.2, 2.8, 3.3, 14]] },
  "femme-pierre": { dos: [49, 58], img: [23.92, 31.66, 48.62, 68.78], poignet: [36.8, 26.6], bague: [50, 34.5, 9, 0], ongles: [[31.1, 40.9, 1.5, 3.35, -18]] },
  "femme-feuille": { dos: [48, 63], img: [16.96, 11.59, 59.1, 91.13], poignet: [34.3, 30.2], bague: [48.6, 40, 7, 0],
    ongles: [[35.1, 19.2, 2.3, 3.65, -4], [49.6, 15.1, 2.4, 3.75, 0], [62.1, 19.2, 2.3, 3.65, 4], [73.4, 30.8, 2, 3.25, 14], [20.4, 49.9, 2.2, 3.45, -58]] },
  "femme-ciseaux": { dos: [49, 68], doigts: [[41, 35, 7, -11], [61.8, 35, 7, 15]], img: [31.27, 17.41, 37.12, 84.02], poignet: [35, 29.6], bague: [40.4, 41, 7, -11],
    ongles: [[38.5, 20.7, 2.3, 3.65, -9], [65.2, 20.7, 2.3, 3.65, 14]] },
};
const SIGNE_PHOTO = { pierre: "pierre", dos: "pierre", feuille: "feuille", "feuille-dos": "feuille", ciseaux: "ciseaux", "ciseaux-dos": "ciseaux" };
export const MAINS_EN_PHOTO = true;
function photoDe(a) {
  const signe = SIGNE_PHOTO[a.symbole || "pierre"];
  if (!MAINS_EN_PHOTO || !signe) return null;
  const cle = `${a.genre === "f" ? "femme" : "homme"}-${signe}`;
  return { cle, ...MAINS_PHOTO[cle] };
}
export const fichierMain = cle => `mains/${cle}.webp`;
let nPhoto = 0;
function mainPhoto(ph, a) {
  const id = "mp" + (++nPhoto), [x, y, l, h] = ph.img, peau = rvb(PEAUX_PHOTO[a.peau] || PEAUX_PHOTO.neutre);
  const m = peau.map((v, i) => (v / PEAU_PHOTO[i]).toFixed(3));
  const vernis = (ONGLES[a.ongles] || [])[1];
  let s = `<defs><filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${m[0]} 0 0 0 0 0 ${m[1]} 0 0 0 0 0 ${m[2]} 0 0 0 0 0 1 0"/></filter></defs>`
    + `<image href="${fichierMain(ph.cle)}" x="${x}" y="${y}" width="${l}" height="${h}" preserveAspectRatio="none" filter="url(#${id})"/>`;
  if (vernis) s += ph.ongles.map(([cx, cy, rx, ry, r]) => `<g transform="rotate(${r} ${cx} ${cy})"><ellipse cx="${cx}" cy="${cy + ry * .12}" rx="${rx}" ry="${ry}" fill="${vernis}" stroke="rgba(0,0,0,.25)" stroke-width=".3"/>`
    + `<ellipse cx="${cx - rx * .35}" cy="${cy - ry * .25}" rx="${rx * .22}" ry="${ry * .45}" fill="#fff" opacity=".55"/></g>`).join("");
  // (27 décembre, accord du porteur du projet) Les lames tordues (Ciseaux contre Pierre) : sur la photo, les doigts ne se plient
  // pas ; un pansement autour d'un doigt levé, sur un bleu (les deux doigts au 2e smash). Le poing et la main ouverte restent intacts.
  const tordu = Math.min(2, a.degats?.tordu || 0);
  if (tordu && ph.doigts) s += ph.doigts.slice(0, tordu).map(([cx, cy, w, r]) => `<g transform="rotate(${r} ${cx} ${cy})">`
    + `<defs><radialGradient id="${ph.cle}bl"><stop offset="0" stop-color="#6E3C8C" stop-opacity=".45"/><stop offset="1" stop-color="#6E3C8C" stop-opacity="0"/></radialGradient></defs><ellipse cx="${cx}" cy="${cy}" rx="${w * .7}" ry="${w * .95}" fill="url(#${ph.cle}bl)"/>`
    + `<rect x="${cx - w / 2 - .4}" y="${cy - 2.6}" width="${w + .8}" height="5.2" rx="1.4" fill="#F1CF9E" stroke="rgba(90,55,20,.5)" stroke-width=".6"/>`
    + `<rect x="${cx - w / 2 + 1.2}" y="${cy - 1.5}" width="${w - 2.4}" height="3" rx=".8" fill="#FBEBD2"/>`
    + [-.32, .32].map(k => `<circle cx="${cx + k * w}" cy="${cy}" r=".38" fill="rgba(90,55,20,.4)"/>`).join("") + `</g>`).join("");
  const bg = (BAGUES[a.bague] || [])[3];
  if (bg) { const [bx, by, bw, r] = ph.bague;
    s += `<g transform="rotate(${r} ${bx} ${by + 2})">${bagueSVG(bg, bx - bw / 2, by, bw, 4, a.bague === "symbole" ? (cx, cy) => chaton("symbole", cx, cy) : null)}</g>`; }
  return s;
}
// Pour les images à partager (un SVG lu comme une image ne charge pas les fichiers) : les photos des mains, mises dans le SVG.
const photosChargees = new Map();
export async function avecPhotosDesMains(svg) {
  const cles = [...new Set([...String(svg || "").matchAll(/href="mains\/([a-z-]+)\.webp"/g)].map(x => x[1]))];
  for (const cle of cles) {
    if (!photosChargees.has(cle)) photosChargees.set(cle, fetch(fichierMain(cle)).then(r => r.blob()).then(b => new Promise(ok => {
      const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = () => ok(null); f.readAsDataURL(b); })).catch(() => null));
    const url = await photosChargees.get(cle);
    if (url) svg = svg.split(`href="${fichierMain(cle)}"`).join(`href="${url}"`);
  }
  return svg;
}
// La bague sur un gant : sur le doigt du milieu, à sa base (là où il sort de la paume), selon la forme de la main ;
// pour les ciseaux, sur l'index (9 novembre, demande du porteur du projet : sur le majeur, elle chevauchait les doigts repliés).
// (Sur la main nue, elle est dessinée avec la main : voir mainNue.)
const PLACE_MEDAILLON = { pierre: [50, 69, 6.6], ciseaux: [50, 69, 6.6], feuille: [50, 62, 10], "feuille-dos": [50, 61, 10], "ciseaux-dos": [52, 60, 10], dos: [50, 60, 10], index: [52, 69.5, 6.2], pouce: [39.5, 64, 6.4] };
// (10 novembre, demande du porteur du projet : la bague remontée sur le doigt, elle était à la jointure avec la paume)
// (15 novembre, remarque du porteur du projet : pour les Ciseaux, la bague était sur l'index, et sautait de l'annulaire à l'index
// dans l'enchaînement Pierre, Feuille, Ciseaux ; elle est maintenant sur l'annulaire replié, comme pour les autres signes ;
// de même pour l'index levé, « Viens par ici » et le geste « doigt levé ».)
// (15 novembre après-midi, remarque du porteur du projet : l'annulaire replié des Ciseaux cachait le bas du majeur ; il est
// plus court et décalé à droite, avec l'auriculaire, et la bague le suit.)
const PLACE_BAGUE = { feuille: [50.5, 34], index: [50.5, 39.5], pouce: [35.6, 33.5, "-5 41 35"], dos: [50, 30.5], "ciseaux-dos": [50, 36.5], "feuille-dos": [50.5, 33, "7 55 54"], ciseaux: [53, 37], pierre: [50, 35.5] };
// Les mains des routines d'entrée (14 novembre, remarque du porteur du projet : la bague sautait d'un doigt à l'autre) : la bague
// reste sur le même doigt que dans le signe d'origine, et suit ce doigt quand il s'abaisse ou se replie ; le médaillon et le
// dossard restent à la place du signe d'origine.
// Le « A » des jeunes conducteurs (gant du débutant) : un rond blanc cerclé de rouge, un grand A rouge.
const macaronA = (x, y, r) => { const R = Math.max(r, 7.2), f = v => v.toFixed(2);
  return `<circle cx="${x}" cy="${y}" r="${R}" fill="#fff" stroke="rgba(0,0,0,.25)" stroke-width=".7"/>`
    + `<path d="M${f(x - R * .42)} ${f(y + R * .5)} L${x} ${f(y - R * .52)} L${f(x + R * .42)} ${f(y + R * .5)} M${f(x - R * .24)} ${f(y + R * .1)} H${f(x + R * .24)}" fill="none" stroke="#D7192E" stroke-width="${f(R * .22)}" stroke-linejoin="miter" stroke-linecap="butt"/>`; };
const SIGNE_DE_BASE = s => (/^feuille-[pc][0-3]$/.test(s) ? "feuille" : s === "ciseaux-ferme" ? "ciseaux" : s === "index-plie" ? "index" : s);
export function placeBague(symbole) {
  const piano = /^feuille-p([0-3])$/.exec(symbole), craque = /^feuille-c([0-3])$/.exec(symbole);
  const [x, y] = PLACE_BAGUE.feuille;
  if (piano) return [x, +piano[1] === 2 ? y + 13 : y];          // (la bague est sur le 3e doigt de la feuille)
  if (craque) return [x, +craque[1] >= 2 ? 37.5 : y];           // (doigt replié : sur la jointure, juste au-dessus de la paume)
  if (symbole === "ciseaux-ferme") return PLACE_BAGUE.ciseaux;
  if (symbole === "index-plie") return PLACE_BAGUE.index;
  return PLACE_BAGUE[symbole] || PLACE_BAGUE.pierre;
}
// (2 décembre, demande du porteur du projet : le bracelet, au bas de la main, cachait les motifs des gants de Noël, comme le
// cadeau du pull) Il est maintenant sur le poignet du gant ; sur le poignet brodé, en haut, au-dessus du pseudo.
function accessoires(a, nue = false, brodeLarge = false) {
  let s = "";
  const yb = nue ? 84 : brodeLarge ? 70.5 : 76;   // le bracelet : au poignet (sur la main nue, juste au-dessus du bandeau)
  const br = (BRACELETS[a.bracelet] || [])[3], photo = nue && photoDe(a);   // (la main en photo : à la largeur de son poignet)
  if (br) s += braceletSVG(br, photo ? photo.poignet[0] - 1.5 : nue ? 37.5 : 35.5, yb, photo ? photo.poignet[1] + 3 : nue ? 25 : 29, BRACELETS_COLORABLES.has(a.bracelet) ? (MOTIF_COULEURS[a.braceletCouleur] || [])[1] || null : null);
  const bg = (BAGUES[a.bague] || [])[3];
  if (bg && !nue) {
    const [x, y, rot] = placeBague(a.symbole);
    s += `<g${rot ? ` transform="rotate(${rot})"` : ""}>${bagueSVG(bg, x - .5, y, 11.5, 4.2, a.bague === "symbole" ? (cx, cy) => chaton("symbole", cx, cy) : null)}</g>`;
  }
  return s;
}
// Le dossard du tenant du titre : centré en (x, y), de taille r (comme le médaillon du gant « Club »).
// Le prestige du Dossard 1 (aperçus du 12 novembre) : coutures d'or, liseré d'or autour du dossard, reflet brillant.
export const PRESTIGE = { coutures: true, lisere: true, reflet: false };
export function dossardSVG(x, y, r) {
  const k = r / 10, w = 19, h = 16;
  const epingle = (ex, ey) => `<circle cx="${ex}" cy="${ey}" r="1.15" fill="#B9C0CB" stroke="#6C7480" stroke-width=".5"/>`;
  return `<g transform="translate(${x} ${y}) scale(${k})">
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="1.6" fill="#FFFFFF" stroke="${PRESTIGE.lisere ? "#C9971C" : "rgba(0,0,0,.35)"}" stroke-width="${PRESTIGE.lisere ? 1.6 : .9}"/>
    <rect x="${-w / 2 + 1.4}" y="${-h / 2 + 1.4}" width="${w - 2.8}" height="2" fill="#E8574A" opacity=".85"/>
    <path d="M-1.4 -4.6 L1.9 -4.6 L1.9 4.6 L-1.4 4.6 Z M-1.4 -4.6 L-4.3 -2.1 L-3.4 -0.8 L-1.4 -2.4 Z M-3.6 4.6 L4.1 4.6 L4.1 6 L-3.6 6 Z" transform="translate(0 -0.4)" fill="#16181D"/>
    ${epingle(-w / 2 + 1.8, -h / 2 + 1.6)}${epingle(w / 2 - 1.8, -h / 2 + 1.6)}${epingle(-w / 2 + 1.8, h / 2 - 1.6)}${epingle(w / 2 - 1.8, h / 2 - 1.6)}
  </g>`;
}

// Les coutures en pointillés (14 novembre, remarque du porteur du projet : elles n'étaient pas bien alignées sur les doigts ;
// avant, une copie réduite de toute la main, décalée sur les doigts éloignés du centre, et visible à travers la paume) :
// chaque pièce du gant (doigt, paume, pouce) reçoit sa propre couture, à la même distance de son bord, juste après elle : la pièce
// suivante la recouvre comme le reste (les bases des doigts cachées par la paume restent cachées).
const RETRAIT_COUTURE = 2.2;
export function cousu(svg, couleur) {
  const d = RETRAIT_COUTURE;
  return svg.replace(/<rect x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)" rx="([\d.]+)" fill="(?!none")[^"]*" stroke="[^"]*" stroke-width="[\d.]+"( transform="[^"]*")?\/>/g,
    (piece, x, y, w, h, rx, tr = "") => {
      const W = +w - 2 * d, H = +h - 2 * d;
      if (W < 2 || H < 2) return piece;
      return piece + `<rect x="${+x + d}" y="${+y + d}" width="${W}" height="${H}" rx="${Math.max(0.5, Math.min(+rx - d, W / 2, H / 2))}" fill="none" stroke="${couleur}" stroke-width="1.1" stroke-dasharray="2.2 2"${tr}/>`;
    });
}

// sansFond : seulement le gant et le poignet (le poing qui se secoue pendant un coup).
// sansMain : seulement le fond (sous la routine d'entrée, qui dessine la main par-dessus ; 15 novembre).
// Le bord fourré du gant du Père Noël : une bande blanche toute en bosses (des ronds qui se chevauchent, un peu d'ombre dessous),
// et un pompon qui pend sur le côté (24 novembre, demande du porteur du projet : plus touffu, avec un pompon).
const BOSSES = [[33.5, 74.5, 4.6], [39.5, 72.2, 5.2], [46.5, 71.4, 5.4], [53.5, 71.6, 5.3], [60.5, 72.4, 5], [66.5, 74.6, 4.5],
  [32.5, 81, 5], [39, 81.5, 5.6], [46, 82, 5.6], [53.5, 81.8, 5.6], [60.5, 81.4, 5.4], [67, 80.5, 4.8],
  [35.5, 87.2, 4.6], [42.5, 88.4, 4.9], [50, 88.8, 5], [57.5, 88.4, 4.8], [64.5, 87, 4.4]];
const POMPON = [[74.5, 82, 4], [71.5, 84.5, 3.6], [77.5, 85, 3.4], [74.5, 87.5, 3.2], [74.5, 84.5, 4.2]];
const touffe = (pts, r0) => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 1}" fill="#C3CAD4"/>`).join("")
  + pts.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 3 ? "#FFFFFF" : "#EEF1F5"}"/>`).join("")
  + pts.map(([x, y, r]) => `<circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r0}" fill="#fff"/>`).join("");
const FOURRURE = `<g><path d="M68 76 Q73 76.5 74.5 80" fill="none" stroke="#E9ECF1" stroke-width="1.6" stroke-linecap="round"/>${touffe(BOSSES, 1.6)}${touffe(POMPON, 1.3)}</g>`;

// Le poignet du Lutin (24 novembre, retouché à la demande du porteur du projet) : rouge, la couleur opposée au gant, avec une
// rayure blanche ; évasé, le bas en pointes de lutin, et un grelot doré au bout de la dernière pointe.
const LUTIN = `<path d="M36 71 H64 L68 84 L66 90.5 L61.5 85.5 L57 92 L52.5 86 L48 92.5 L43.5 86 L39 92 L34.5 85.5 L32 90 L32 83 Z" fill="#E3122F" stroke="#8E0B20" stroke-width="1.3" stroke-linejoin="round"/>`
  + `<path d="M34.6 78.5 H65.4" stroke="#FAFAF7" stroke-width="3"/>`
  + `<circle cx="68.8" cy="91.4" r="3.2" fill="#F4C542" stroke="#A87A10" stroke-width=".9"/>`
  + `<circle cx="67.9" cy="90.4" r=".9" fill="#fff" opacity=".8"/><path d="M67.6 92.8 H70" stroke="#7A5A08" stroke-width=".8" stroke-linecap="round"/>`;

// Le collier de Comète : une sangle de cuir rouge, une boucle dorée et trois grelots.
const grelot = (x, y) => `<circle cx="${x}" cy="${y}" r="3.1" fill="#F4C542" stroke="#A87A10" stroke-width=".9"/><circle cx="${x - .9}" cy="${y - 1}" r=".85" fill="#fff" opacity=".8"/><path d="M${x - 1.2} ${y + 1.3} H${x + 1.2}" stroke="#7A5A08" stroke-width=".8" stroke-linecap="round"/>`;
const RENNE = `<rect x="36" y="72" width="28" height="16" rx="3" fill="#C8102E" stroke="#7A0A1C" stroke-width="1.5"/>`
  + `<path d="M36.5 75 H63.5 M36.5 85 H63.5" stroke="#F1C9A0" stroke-width=".8" stroke-dasharray="1.6 1.4" opacity=".8"/>`
  + `<rect x="36.5" y="78" width="27" height="4" fill="#9E0C24"/>` + grelot(41, 86.5) + grelot(50, 87.5) + grelot(59, 86.5);
// Le tricot du Pull moche : des bandes (zigzags blancs et jaunes), une rangée de flocons sur du vert, une rangée de rennes sur du
// rouge, et les mailles (des petits V) par-dessus. Le dessin fait toute la hauteur de la main ; il se répète en largeur.
const zigzag = (y, c) => `<path d="M0 ${y + 4} L2 ${y} L4 ${y + 4} L6 ${y} L8 ${y + 4} L10 ${y} L12 ${y + 4} L14 ${y} L16 ${y + 4} Z" fill="${c}"/>`;
const flocon = (x, y, c = "#fff") => `<path d="M${x} ${y - 3} V${y + 3} M${x - 3} ${y} H${x + 3} M${x - 2} ${y - 2} L${x + 2} ${y + 2} M${x + 2} ${y - 2} L${x - 2} ${y + 2}" stroke="${c}" stroke-width=".9" stroke-linecap="round"/>`;
const renne = (x, y) => `<g fill="#fff"><rect x="${x}" y="${y + 2}" width="7" height="3"/><rect x="${x + 6}" y="${y}" width="2.4" height="2.6"/><rect x="${x + 6.6}" y="${y - 2}" width="1" height="2"/>`
  + `<rect x="${x + 8}" y="${y - 1.6}" width="1" height="1.4"/><rect x="${x + .4}" y="${y + 5}" width="1" height="3"/><rect x="${x + 5.4}" y="${y + 5}" width="1" height="3"/></g>`;
const PULL_MOCHE = (id, rennes = true) => `<pattern id="${id}g" width="16" height="100" patternUnits="userSpaceOnUse"><rect width="16" height="100" fill="#D7192E"/>`
  + `<rect y="0" width="16" height="13" fill="#1E8C3A"/>${flocon(8, 6.5)}${zigzag(13, "#F4C542")}`
  + `<rect y="21" width="16" height="13" fill="#1E8C3A"/>${flocon(4, 27.5)}${flocon(12, 27.5)}${zigzag(34, "#fff")}`
  + `${rennes ? renne(4, 42) : flocon(4, 45) + flocon(12, 45)}${zigzag(53, "#F4C542")}<rect y="57" width="16" height="12" fill="#1E8C3A"/>${flocon(8, 63)}${zigzag(69, "#fff")}${rennes ? renne(4, 77) : flocon(8, 80)}`
  + `${MAILLES}</pattern>`;
// Les mailles du tricot (des petits V), toutes les 4 unités ; le même dessin par-dessus les motifs, pour qu'ils soient tricotés aussi.
const MAILLES = [...Array(100)].map((_, i) => `<path d="M${(i % 4) * 4 + .6} ${Math.floor(i / 4) * 4 + 1} l1.4 1.6 l1.4 -1.6" fill="none" stroke="rgba(0,0,0,.16)" stroke-width=".5"/>`).join("");
// Le tricot d'un pull moche à motif : des bandes en haut (sur les doigts) et en bas, et au milieu, un grand espace du fond où le
// motif est tricoté, avec quelques flocons épars.
const PULL_MOTIF = (id, p) => `<pattern id="${id}g" width="16" height="100" patternUnits="userSpaceOnUse"><rect width="16" height="100" fill="${p.f}"/>`
  + `<rect y="0" width="16" height="13" fill="${p.b}"/>${flocon(8, 6.5, p.fl)}${zigzag(13, p.z1)}`
  + `<rect y="21" width="16" height="12" fill="${p.b}"/>${flocon(4, 27, p.fl)}${flocon(12, 27, p.fl)}${zigzag(33, p.z2)}`
  + `<circle cx="3" cy="44" r=".7" fill="${p.z2}"/><circle cx="11" cy="50" r=".7" fill="${p.z2}"/>`
  + `${zigzag(80, p.z1)}<rect y="84" width="16" height="16" fill="${p.b}"/>${MAILLES}</pattern>`
  + `<pattern id="${id}m" width="16" height="100" patternUnits="userSpaceOnUse">${MAILLES}</pattern>`;
// Les grands motifs des pulls moches, tricotés à même le fond (dessinés autour de 0, 0, sur environ 24 × 24), avec les mailles
// par-dessus.
const MOTIFS_PULL = {
  pullsapin: `<rect x="-1.8" y="7" width="3.6" height="3.6" fill="#7A4A22"/><path d="M0 -8.6 L5.4 -2 H2.8 L7.6 3.6 H4 L9 8 H-9 L-4 3.6 H-7.6 L-2.8 -2 H-5.4 Z" fill="#2EAF55" stroke="#fff" stroke-width=".8" stroke-linejoin="round"/>`
    + `<path d="M0 -12.4 L1.1 -10 L3.6 -9.8 L1.7 -8.2 L2.3 -5.8 L0 -7.1 L-2.3 -5.8 L-1.7 -8.2 L-3.6 -9.8 L-1.1 -10 Z" fill="#F4C542"/>`
    + [[-2.2, 0, "#E3122F"], [3.2, 1.8, "#F4C542"], [-4.4, 5.4, "#F4C542"], [1.6, 5.8, "#E3122F"], [5.6, 6, "#fff"], [1, -3.4, "#fff"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="${c}"/>`).join(""),
  pullneige: `<circle cx="0" cy="5" r="6.2" fill="#fff"/><circle cx="0" cy="-4" r="4.4" fill="#fff"/><rect x="-5" y="-8.6" width="10" height="1.5" rx=".6" fill="#23262B"/><rect x="-3.2" y="-13.4" width="6.4" height="5" rx=".6" fill="#23262B"/>`
    + `<rect x="-3.2" y="-9.2" width="6.4" height="1.1" fill="#E3122F"/><circle cx="-1.5" cy="-4.6" r=".75" fill="#23262B"/><circle cx="1.5" cy="-4.6" r=".75" fill="#23262B"/><path d="M0 -3.6 L4 -2.8 L0 -2.3 Z" fill="#F28C28"/>`
    + `<path d="M-4.4 .2 Q0 2.4 4.4 .2 L5 1.7 Q0 3.9 -5 1.7 Z" fill="#E3122F"/><path d="M2.8 1.7 l1.8 4.4 l1.7 -.6 l-1.1 -3.9 Z" fill="#E3122F"/>`
    + [3.6, 6.6].map(y => `<circle cx="0" cy="${y}" r=".8" fill="#23262B"/>`).join(""),
  pullrenne: `<path d="M-4.8 -6 C-7.4 -8.4 -8 -11.4 -6.2 -12.6 M-6.8 -9.8 L-9.4 -10 M4.8 -6 C7.4 -8.4 8 -11.4 6.2 -12.6 M6.8 -9.8 L9.4 -10" fill="none" stroke="#F5E6C8" stroke-width="1.7" stroke-linecap="round"/>`
    + `<ellipse cx="-6" cy="-4.8" rx="2.6" ry="1.4" fill="#9A6738" transform="rotate(-25 -6 -4.8)"/><ellipse cx="6" cy="-4.8" rx="2.6" ry="1.4" fill="#9A6738" transform="rotate(25 6 -4.8)"/>`
    + `<path d="M-4.6 -5.6 C-4.8 -1 -3.6 6.4 0 8 C3.6 6.4 4.8 -1 4.6 -5.6 C2.2 -7.8 -2.2 -7.8 -4.6 -5.6 Z" fill="#A8744A"/>`
    + `<circle cx="-1.9" cy="-2.5" r=".95" fill="#23262B"/><circle cx="1.9" cy="-2.5" r=".95" fill="#23262B"/><circle cx="0" cy="5.8" r="2.6" fill="#E3122F"/><circle cx="-.8" cy="5" r=".7" fill="#fff" opacity=".8"/>`,
  pullpere: `<path d="M-7 -3 C-9 4 -5 11 0 11.6 C5 11 9 4 7 -3 Z" fill="#fff"/><circle cx="0" cy="-2" r="5" fill="#F4C7A1"/>`
    + `<path d="M-6.4 -4.4 C-5 -11 4 -13 8.6 -8 L6 -6.6 C4 -8.6 -1 -8.8 -2 -5 Z" fill="#E3122F"/><circle cx="9" cy="-8" r="1.8" fill="#fff"/><rect x="-7" y="-5.6" width="13.6" height="2.8" rx="1.4" fill="#fff"/>`
    + `<circle cx="-1.8" cy="-1.6" r=".75" fill="#23262B"/><circle cx="1.8" cy="-1.6" r=".75" fill="#23262B"/><circle cx="-3" cy=".4" r="1" fill="#F28DB2" opacity=".8"/><circle cx="3" cy=".4" r="1" fill="#F28DB2" opacity=".8"/>`
    + `<path d="M-3.6 2.6 C-2 1.2 -.6 1.6 0 2.4 C.6 1.6 2 1.2 3.6 2.6 C2 3.4 .8 3 0 2.8 C-.8 3 -2 3.4 -3.6 2.6 Z" fill="#fff" stroke="#DADDE2" stroke-width=".3"/><circle cx="0" cy=".9" r="1" fill="#E89A7A"/>`,
  pullcadeau: `<rect x="-8" y="-3" width="16" height="12" rx="1" fill="#E3122F"/><rect x="-9" y="-6.4" width="18" height="4.2" rx="1" fill="#C8102E"/>`
    + `<rect x="-1.6" y="-6.4" width="3.2" height="15.4" fill="#F4C542"/><path d="M0 -6.4 C-3 -12 -9 -11 -7 -7.4 C-5.6 -5.6 -2 -6 0 -6.4 Z M0 -6.4 C3 -12 9 -11 7 -7.4 C5.6 -5.6 2 -6 0 -6.4 Z" fill="#F4C542" stroke="#B8860B" stroke-width=".5"/>`,
  pullsucre: `<path d="M3.4 10 V-5 C3.4 -11 -5.4 -11 -5.4 -5 V-3" fill="none" stroke="#fff" stroke-width="4.4" stroke-linecap="round"/>`
    + `<path d="M3.4 10 V-5 C3.4 -11 -5.4 -11 -5.4 -5 V-3" fill="none" stroke="#E3122F" stroke-width="4.4" stroke-dasharray="2 2.2"/>`,
  pullpingouin: `<ellipse cx="0" cy="2" rx="7" ry="9.4" fill="#1E2024"/><ellipse cx="0" cy="3.6" rx="4.6" ry="7" fill="#fff"/><circle cx="-1.8" cy="-4" r=".9" fill="#fff"/><circle cx="1.8" cy="-4" r=".9" fill="#fff"/>`
    + `<circle cx="-1.8" cy="-4" r=".45" fill="#1E2024"/><circle cx="1.8" cy="-4" r=".45" fill="#1E2024"/><path d="M-1.4 -2.4 L1.4 -2.4 L0 -.6 Z" fill="#F28C28"/>`
    + `<path d="M-6 -.6 Q0 2 6 -.6 L6.4 1.2 Q0 3.8 -6.4 1.2 Z" fill="#F4C542"/><path d="M3.4 1.6 l1.6 4.4 l1.7 -.5 l-1 -4.2 Z" fill="#F4C542"/>`
    + `<ellipse cx="-3" cy="11.2" rx="2.2" ry="1" fill="#F28C28"/><ellipse cx="3" cy="11.2" rx="2.2" ry="1" fill="#F28C28"/>`,
  pullchaussette: `<path d="M-3.6 -9 H4.4 V3 C4.4 6 6 7 8.6 7.6 C11 8.2 11 11.8 8 11.8 H-1 C-4 11.8 -3.6 8 -3.6 5 Z" fill="#E3122F"/>`
    + `<rect x="-4.6" y="-11.4" width="10" height="4.6" rx="1.4" fill="#fff"/><path d="M5.6 11.8 C7.6 11.8 9 11 8.6 7.6 C10.6 8 11.4 9.4 10.6 10.8 C10 11.6 9 11.8 8 11.8 Z" fill="#2E9E5B"/>`
    + `<path d="M-3.6 7.6 C-3.6 10 -2.6 11.8 -1 11.8 H1 C-.6 11 -1 9 -1 7.6 Z" fill="#2E9E5B"/>${[-7, 0].map(y => `<circle cx="0" cy="${y}" r=".7" fill="#F4C542"/>`).join("")}`,
  pullboule: `<rect x="-2.4" y="-10.6" width="4.8" height="3" rx=".6" fill="#F4C542"/><path d="M0 -12.6 a1.6 1.6 0 1 1 .01 0" fill="none" stroke="#F4C542" stroke-width=".9"/><circle cx="0" cy="1" r="8.4" fill="#E3122F"/>`
    + `<path d="M-8.2 -.4 L-5.4 -2.6 L-2.6 -.4 L0 -2.6 L2.6 -.4 L5.4 -2.6 L8.2 -.4 L8.3 2.2 L5.4 0 L2.6 2.2 L0 0 L-2.6 2.2 L-5.4 0 L-8.3 2.2 Z" fill="#F4C542"/>`
    + `<ellipse cx="-3.4" cy="-3.6" rx="2.2" ry="1.2" fill="#fff" opacity=".7" transform="rotate(-30 -3.4 -3.6)"/>${[-4, 0, 4].map(x => `<circle cx="${x}" cy="5.4" r=".8" fill="#fff"/>`).join("")}`,
  pullpain: `<path d="M0 -11 C3 -11 4 -8 3.2 -6 L7.6 -4.4 C9.4 -3.6 8.6 -1 6.8 -1.4 L3.4 -2 L4.2 4 L7 9.4 C7.8 11 5.6 12.2 4.6 10.8 L0 5 L-4.6 10.8 C-5.6 12.2 -7.8 11 -7 9.4 L-4.2 4 L-3.4 -2 L-6.8 -1.4 C-8.6 -1 -9.4 -3.6 -7.6 -4.4 L-3.2 -6 C-4 -8 -3 -11 0 -11 Z" fill="#B8733A"/>`
    + `<circle cx="-1.2" cy="-8.4" r=".6" fill="#fff"/><circle cx="1.2" cy="-8.4" r=".6" fill="#fff"/><path d="M-1.4 -7 Q0 -6 1.4 -7" fill="none" stroke="#fff" stroke-width=".5"/>`
    + `${[-2.6, .2, 3].map(y => `<circle cx="0" cy="${y}" r=".8" fill="#E3122F"/>`).join("")}<path d="M-7.2 -3.8 l1 .8 l1 -.8 M5.2 -3.8 l1 .8 l1 -.8 M-6.4 9.2 l1 -.6 l.6 1 M4.8 8.6 l.6 1 l1 -.6" fill="none" stroke="#fff" stroke-width=".5"/>`,
  pullhandslam: symboleHandSlam(0, 1.6, 9.6),   // (23 décembre : le bonnet retiré, à la demande du porteur du projet ; le logo seul)
};
const motifPull = (id, gant, x, y, r) => { const k = (Math.max(r, 8.4) / 10).toFixed(3);
  return `<g transform="translate(${x} ${y}) scale(${k})">${MOTIFS_PULL[gant]}</g><circle cx="${x}" cy="${y}" r="${(13 * k).toFixed(1)}" fill="url(#${id}m)"/>`; };
// Le poignet en côtes du Pull moche : vert, rayé de fines côtes, un liseré blanc et rouge.
const cotes = (c = "#1E8C3A", liseres = ["#fff", "#D7192E"]) => `<rect x="36" y="72" width="28" height="16" rx="3" fill="${c}" stroke="rgba(0,0,0,.35)" stroke-width="1.4"/>`
  + [...Array(9)].map((_, i) => `<rect x="${38 + i * 3}" y="73" width="1.2" height="14" fill="rgba(0,0,0,.18)"/>`).join("")
  + `<rect x="36.6" y="74.5" width="26.8" height="1.6" fill="${liseres[0]}"/><rect x="36.6" y="76.3" width="26.8" height="1.4" fill="${liseres[1]}"/>`;
const COTES = cotes();
// L'écharpe du Bonhomme de neige : rouge tricotée, deux rayures blanches, un pan qui pend avec ses franges.
const maille = (y) => [...Array(8)].map((_, i) => `<path d="M${37.5 + i * 3.3} ${y} l1.2 1.4 l1.2 -1.4" fill="none" stroke="#A3132A" stroke-width=".6"/>`).join("");
const NEIGE = `<path d="M60 78 L68.5 79.5 L67.5 88.5 L61 87.8 Z" fill="#D7263D" stroke="#8E0B20" stroke-width="1.2" stroke-linejoin="round"/>`
  + `<path d="M60.8 82 L68 83.2 M60.9 85 L67.8 85.9" stroke="#FAFAF7" stroke-width="1.4"/>`
  + `<path d="M61.8 88.2 v2.6 M63.5 88.4 v2.6 M65.2 88.5 v2.6 M66.8 88.6 v2.6" stroke="#D7263D" stroke-width="1.1" stroke-linecap="round"/>`
  + `<rect x="36" y="72" width="28" height="15" rx="4" fill="#D7263D" stroke="#8E0B20" stroke-width="1.4"/>`
  + `<rect x="36.7" y="76" width="26.6" height="2" fill="#FAFAF7"/><rect x="36.7" y="81" width="26.6" height="2" fill="#FAFAF7"/>` + maille(73.6) + maille(84);
// Le visage du Bonhomme de neige sur la main (24 novembre, essai demandé par le porteur du projet) : deux yeux et un sourire de
// charbon, le nez en carotte (le chapeau essayé aussi, retiré à sa demande).
const visageNeige = (x, y, r) => { const k = r / 10; return `<g transform="translate(${x} ${y}) scale(${k.toFixed(3)})">`
  + [[-3.6, -4.5], [3.6, -4.5]].map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="1.7" fill="#26282C"/>`).join("")
  + `<path d="M-1 -1.6 L12 1 L-1 2.2 Z" fill="#F28C28" stroke="#B85F0E" stroke-width=".7" stroke-linejoin="round"/><path d="M2.5 -.8 l.6 1.4 M6 .1 l.5 1" stroke="#B85F0E" stroke-width=".6"/>`
  + [[-5, 4.6], [-2.6, 6.2], [0.2, 6.8], [3, 6.2]].map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r=".95" fill="#26282C"/>`).join("") + `</g>`; };
// Les bois de Comète, derrière la main : deux ramures qui sortent du haut de la main, de chaque côté (24 novembre, demande du
// porteur du projet).
const RAMURE = `<path d="M0 0 C-3 -8 -6 -14 -12 -20 M-4 -9 C-9 -10 -13 -9 -16 -6 M-7 -14 C-7 -19 -5 -23 -2 -26 M-10 -18 C-15 -19 -19 -18 -21 -15"`
  + ` fill="none" stroke-linecap="round" stroke-linejoin="round"`;
const BOIS = [`translate(31 53) scale(.8)`, `translate(69 53) scale(-.8 .8)`].map(t => `<g transform="${t}">${RAMURE} stroke="#5A3A1E" stroke-width="5.4"/>${RAMURE} stroke="#E8D3A8" stroke-width="3.4"/></g>`).join("");
// La comète dorée sur la main de Comète : une étoile et sa traînée.
const comete = (x, y, r) => { const k = r / 10; return `<g transform="translate(${x} ${y}) scale(${k.toFixed(3)})"><path d="M-2 2 L-15 13 M-1 4 L-12 16 M1 3 L-7 17" stroke="#FFE27A" stroke-width="2.2" stroke-linecap="round" opacity=".85"/>`
  + `<path d="M0 -7 L2 -2 L7.5 -2 L3.2 1.2 L4.8 6.5 L0 3.4 L-4.8 6.5 L-3.2 1.2 L-7.5 -2 L-2 -2 Z" fill="#F4C542" stroke="#A87A10" stroke-width="1"/></g>`; };

export function avatarSVG(a) {
  const fond = (FONDS[a.fond] || FONDS.court)[1], nue = a.gant === "nu", gant = couleurMain(a), poignet = (POIGNETS[a.poignet] || POIGNETS.rouge)[1];
  const cle = a.poignet in POIGNETS ? a.poignet : "rouge";
  const id = "av" + (++n), ink = "rgba(0,0,0,.22)", gm = nue || GANTS_DESSINES.has(a.gant) ? "uni" : a.gantMotif;   // (un gant tout dessiné : pas de motif par-dessus)
  const mc = (MOTIF_COULEURS[a.gantMotifCouleur] || [])[1] || null;   // la couleur du motif choisie (sinon : la couleur habituelle)
  const brode = !nue && BRODERIES[a.gant === "fiac" ? "@fiac" : a.brode];   // (le pseudo brodé sur le poignet : gants-brodes.js ; pas sur la main nue)   // (pas de motif de gant sur la peau)
  // Gant rayé, à pois ou bicolore : on le remplit avec un motif SVG.
  const remplissage = {
    rayures: `<pattern id="${id}g" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="8" height="8" fill="${gant}"/><rect width="3" height="8" fill="${mc || poignet}"/></pattern>`,
    pois: `<pattern id="${id}g" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="${gant}"/><circle cx="4.5" cy="4.5" r="1.9" fill="${mc || poignet}"/></pattern>`,
    bicolore: `<linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="0"><stop offset=".5" stop-color="${gant}"/><stop offset=".5" stop-color="${mc || poignet}"/></linearGradient>`,
    damier: `<pattern id="${id}g" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="${gant}"/><rect width="5" height="5" fill="${mc || poignet}"/><rect x="5" y="5" width="5" height="5" fill="${mc || poignet}"/></pattern>`,
    flammes: `<linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="0" y1="80" x2="0" y2="10"><stop offset="0" stop-color="#E8574A"/><stop offset=".45" stop-color="#F28C28"/><stop offset=".75" stop-color="#F4C542"/><stop offset="1" stop-color="${gant}"/></linearGradient>`,
    tigre: `<pattern id="${id}g" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><rect width="12" height="12" fill="#F28C28"/><path d="M0 2 Q6 5 12 2 M0 8 Q6 11 12 8" stroke="#2B1D10" stroke-width="2" fill="none"/></pattern>`,
    zebre: `<pattern id="${id}g" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(25)"><rect width="12" height="12" fill="#F5F7FA"/><path d="M0 3 Q6 6 12 3 M0 9 Q6 12 12 9" stroke="#1E2024" stroke-width="2.6" fill="none"/></pattern>`,
    // (12 novembre, demande du porteur du projet : vache, girafe et léopard)
    vache: `<pattern id="${id}g" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#FAFAF7"/><path d="M3 4 C9 -1 19 2 20 8 C21 14 15 19 9 17 C5 16 6 12 2 11 C-1 9 0 6 3 4 Z" fill="#1E1E22"/><path d="M27 22 C33 18 43 21 44 28 C45 35 38 41 31 38 C27 36 29 32 25 30 C22 28 23 24 27 22 Z" fill="#1E1E22"/><path d="M4 29 C8 26 14 28 14 33 C14 37 9 40 5 38 C2 37 1 32 4 29 Z" fill="#1E1E22"/><path d="M30 2 C34 0 38 2 37 6 C36 9 32 10 30 8 C28 6 28 4 30 2 Z" fill="#1E1E22"/></pattern>`,
    // (15 novembre, demande du porteur du projet : le dalmatien, des ronds noirs de toutes tailles)
    dalmatien: `<pattern id="${id}g" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="#FAFAF7"/><circle cx="5" cy="5" r="2.6" fill="#1E1E22"/><circle cx="17" cy="8" r="1.8" fill="#1E1E22"/><circle cx="11" cy="17" r="2.3" fill="#1E1E22"/><circle cx="22" cy="20" r="1.4" fill="#1E1E22"/><circle cx="2" cy="16" r="1.2" fill="#1E1E22"/><circle cx="20" cy="1" r="1" fill="#1E1E22"/><circle cx="7" cy="24" r="1.1" fill="#1E1E22"/></pattern>`,
    girafe: `<pattern id="${id}g" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#F3DFAF"/><path d="M1.5 2 L10 1 L13 6 L11.5 12 L3 13 L0.5 8 Z" fill="#B8692A"/><path d="M15.5 1.5 L25 2.5 L28.5 8 L25 14 L17 13 L14.5 7 Z" fill="#A55A22"/><path d="M2 16 L9.5 15.5 L14 20 L12 28 L4 28.5 L1 22 Z" fill="#A55A22"/><path d="M16.5 16.5 L24 16 L28.5 21.5 L26.5 28.5 L18 28 L15 22.5 Z" fill="#B8692A"/></pattern>`,
    leopard: `<pattern id="${id}g" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#E2A74B"/><path d="M2.2 4.2 a2.6 2.3 0 1 1 4.6 1.4" fill="none" stroke="#2E2014" stroke-width="1.5" stroke-linecap="round"/><circle cx="4.6" cy="4.6" r="1.1" fill="#B86F22"/><path d="M10 11.5 a2.6 2.3 0 1 0 4.4 -1.8" fill="none" stroke="#2E2014" stroke-width="1.5" stroke-linecap="round"/><circle cx="12.2" cy="11" r="1.1" fill="#B86F22"/><circle cx="12.5" cy="3" r="1" fill="#2E2014"/><circle cx="3.5" cy="12.5" r=".9" fill="#2E2014"/></pattern>`,
    coeurs: `<pattern id="${id}g" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="${gant}"/><path d="M6 9 L2.6 5.6 A1.8 1.8 0 0 1 6 3.4 A1.8 1.8 0 0 1 9.4 5.6 Z" fill="${mc || "#E8395E"}"/></pattern>`,
    etoiles: `<pattern id="${id}g" width="13" height="13" patternUnits="userSpaceOnUse"><rect width="13" height="13" fill="${gant}"/><path d="M6.5 2 L7.7 5.3 L11 5.4 L8.4 7.4 L9.3 10.6 L6.5 8.7 L3.7 10.6 L4.6 7.4 L2 5.4 L5.3 5.3 Z" fill="${mc || "#FFD34D"}"/></pattern>`,
    camouflage: `<pattern id="${id}g" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#6B7B4A"/><circle cx="6" cy="6" r="5" fill="#4A5632"/><circle cx="16" cy="14" r="6" fill="#8E9A63"/><circle cx="4" cy="18" r="3.5" fill="#3B2F22"/></pattern>`,
    lauriers: `<pattern id="${id}g" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><rect width="12" height="12" fill="${gant}"/><path d="M6 1 V11" stroke="#B08A1E" stroke-width=".8"/><ellipse cx="4.3" cy="4" rx="1.3" ry="2.6" fill="#E9C046" transform="rotate(-35 4.3 4)"/><ellipse cx="7.7" cy="4" rx="1.3" ry="2.6" fill="#E9C046" transform="rotate(35 7.7 4)"/><ellipse cx="4.3" cy="8.5" rx="1.3" ry="2.6" fill="#E9C046" transform="rotate(-35 4.3 8.5)"/><ellipse cx="7.7" cy="8.5" rx="1.3" ry="2.6" fill="#E9C046" transform="rotate(35 7.7 8.5)"/></pattern>`,
    carbone: `<pattern id="${id}g" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#26292E"/><rect width="3" height="3" fill="#3A3E45"/><rect x="3" y="3" width="3" height="3" fill="#3A3E45"/></pattern>`,
    signe_pierre: motifUnSigne(id, "pierre", gant, mc || OR_SIGNE), signe_feuille: motifUnSigne(id, "feuille", gant, mc || OR_SIGNE), signe_ciseaux: motifUnSigne(id, "ciseaux", gant, mc || OR_SIGNE),
    club: `<pattern id="${id}g" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#14533A"/></pattern>`,
  }[gm] || (a.gant === "elite" ? `<linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3A3358"/><stop offset="1" stop-color="#14121F"/></linearGradient>`
    // (le gant du FIAC Club : de l'or métallique, clair en haut, avec un reflet, plus sombre en bas)
    : a.gant === "pullmoche" ? PULL_MOCHE(id) : PULLS[a.gant] ? PULL_MOTIF(id, PULLS[a.gant])
    : a.gant === "neige" ? `<radialGradient id="${id}g" gradientUnits="userSpaceOnUse" cx="42" cy="30" r="55"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#F1F6FB"/><stop offset="1" stop-color="#C9DAEA"/></radialGradient>`
    : a.gant === "renne" ? `<pattern id="${id}g" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-15)"><rect width="9" height="9" fill="#9A6738"/><path d="M1.5 2 l.8 1.8 M6 5.5 l.8 1.8" stroke="#86572E" stroke-width=".7" stroke-linecap="round"/><path d="M5.5 1 l.7 1.5" stroke="#B07E50" stroke-width=".6" stroke-linecap="round"/></pattern>`
    : a.gant === "lutin" ? `<pattern id="${id}g" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="12" height="12" fill="#1E9E48"/><rect x="0" width="4" height="12" fill="#E3122F"/><rect x="4" width="1.3" height="12" fill="#FAFAF7"/></pattern>`
    : a.gant === "perenoel" ? `<linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="30" y1="10" x2="70" y2="80"><stop offset="0" stop-color="#FF3B4E"/><stop offset=".5" stop-color="#E3122F"/><stop offset="1" stop-color="#B00C25"/></linearGradient>`
    : a.gant === "fiac" ? `<linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="25" y1="10" x2="70" y2="80"><stop offset="0" stop-color="#FFF3B0"/><stop offset=".3" stop-color="#F2C744"/><stop offset=".55" stop-color="#FFE27A"/><stop offset=".8" stop-color="#D9A21E"/><stop offset="1" stop-color="#A8770F"/></linearGradient>` : "");
  // Poignets et fonds spéciaux (boutique).
  const poignetDef = {
    tricolore: `<linearGradient id="${id}p" x1="0" x2="1"><stop offset=".33" stop-color="#2C5CC5"/><stop offset=".33" stop-color="#F5F7FA"/><stop offset=".66" stop-color="#F5F7FA"/><stop offset=".66" stop-color="#E1342B"/></linearGradient>`,
    arcenciel: `<linearGradient id="${id}p" x1="0" x2="1"><stop offset="0" stop-color="#E8574A"/><stop offset=".25" stop-color="#F4C542"/><stop offset=".5" stop-color="#6BD49A"/><stop offset=".75" stop-color="#4DA3FF"/><stop offset="1" stop-color="#9B6BD6"/></linearGradient>`,
    club: `<pattern id="${id}p" width="100" height="100" patternUnits="userSpaceOnUse"><rect width="100" height="100" fill="#14533A"/><rect y="75" width="100" height="2.2" fill="#E9C046"/><rect y="82.8" width="100" height="2.2" fill="#E9C046"/></pattern>`,
    an2026: `<pattern id="${id}p" width="100" height="100" patternUnits="userSpaceOnUse"><rect width="100" height="100" fill="#E0B12A"/>${[41.5, 50, 58.5].map(x => `<path transform="translate(${x} 80) scale(.85)" d="M0 -5 L1.5 -1.5 L5 -1.5 L2.2 0.8 L3.2 4.5 L0 2.3 L-3.2 4.5 L-2.2 0.8 L-5 -1.5 L-1.5 -1.5 Z" fill="#5A3E06"/>`).join("")}</pattern>`,
    leopard: `<pattern id="${id}p" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#E2A74B"/><circle cx="2.5" cy="2.5" r="1.6" fill="#3A2A1A"/><circle cx="6" cy="6" r="1.4" fill="#3A2A1A"/></pattern>`,
    // (15 novembre, remarque du porteur du projet : les points, c'est le dalmatien ; la vache a de grandes taches, comme son gant)
    dalmatien: `<pattern id="${id}p" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#FAFAF7"/><circle cx="3" cy="3" r="1.6" fill="#1E1E22"/><circle cx="10" cy="5" r="1.1" fill="#1E1E22"/><circle cx="6" cy="10.5" r="1.4" fill="#1E1E22"/><circle cx="12.5" cy="12" r=".8" fill="#1E1E22"/><circle cx="1" cy="8" r=".7" fill="#1E1E22"/></pattern>`,
    vache: `<pattern id="${id}p" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="translate(33 70) scale(.6)"><rect width="44" height="44" fill="#FAFAF7"/><path d="M3 4 C9 -1 19 2 20 8 C21 14 15 19 9 17 C5 16 6 12 2 11 C-1 9 0 6 3 4 Z" fill="#1E1E22"/><path d="M27 22 C33 18 43 21 44 28 C45 35 38 41 31 38 C27 36 29 32 25 30 C22 28 23 24 27 22 Z" fill="#1E1E22"/><path d="M4 29 C8 26 14 28 14 33 C14 37 9 40 5 38 C2 37 1 32 4 29 Z" fill="#1E1E22"/><path d="M30 2 C34 0 38 2 37 6 C36 9 32 10 30 8 C28 6 28 4 30 2 Z" fill="#1E1E22"/></pattern>`,
    girafe: `<pattern id="${id}p" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="scale(1.6)"><rect width="12" height="12" fill="#F3DFAF"/><path d="M.8 1 L4.6 .6 L5.8 3 L5 5.4 L1.2 5.6 L.4 3.4 Z" fill="#B8692A"/><path d="M6.8 .8 L11 1.2 L11.6 3.6 L10.4 5.6 L7.2 5.2 L6.4 3 Z" fill="#A55A22"/><path d="M.8 6.8 L4.6 6.6 L5.8 9 L5 11.4 L1.2 11.4 L.4 9.4 Z" fill="#A55A22"/><path d="M6.8 6.8 L11 7 L11.6 9.4 L10.6 11.4 L7.2 11.2 L6.4 9 Z" fill="#B8692A"/></pattern>`,
    sucreorge: `<pattern id="${id}p" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-40)"><rect width="6" height="6" fill="#F5F7FA"/><rect width="3" height="6" fill="#E3122F"/></pattern>`,
    fourrure: `<pattern id="${id}p" width="7" height="6" patternUnits="userSpaceOnUse"><rect width="7" height="6" fill="#E6EAF0"/><circle cx="2" cy="2" r="2.4" fill="#fff"/><circle cx="5.5" cy="4.5" r="2.4" fill="#FAFBFD"/><circle cx="6" cy="1" r="1.2" fill="#fff"/></pattern>`,
    // (27 novembre, calendrier de l'Avent)
    houx: `<pattern id="${id}p" width="10" height="8" patternUnits="userSpaceOnUse"><rect width="10" height="8" fill="#1E7A3E"/><path d="M1 4 Q2.5 1.5 4 4 Q2.5 6.5 1 4 Z M5.5 4 Q7 1.5 8.5 4 Q7 6.5 5.5 4 Z" fill="#2E9E5B"/><circle cx="4.8" cy="2.6" r=".95" fill="#E3122F"/><circle cx="4.8" cy="5.2" r=".95" fill="#E3122F"/></pattern>`,
    jacquard: `<pattern id="${id}p" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#C4142B"/><path d="M4 1.6 V6.4 M1.9 2.8 L6.1 5.2 M1.9 5.2 L6.1 2.8" stroke="#FAFAF7" stroke-width=".7" stroke-linecap="round"/></pattern>`,
    guirlande: `<pattern id="${id}p" width="12" height="8" patternUnits="userSpaceOnUse"><rect width="12" height="8" fill="#1D2330"/><path d="M0 3 Q3 5 6 3 T12 3" stroke="#2E9E5B" stroke-width=".6" fill="none"/><circle cx="2" cy="4.6" r="1.2" fill="#F4C542"/><circle cx="6" cy="3.2" r="1.2" fill="#E3122F"/><circle cx="10" cy="4.6" r="1.2" fill="#4DA3FF"/></pattern>`,
    rennes: `<pattern id="${id}p" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#8A5A2E"/><rect x="6" width="3" height="9" fill="#E8D3A8"/></pattern>`,
    braise: `<linearGradient id="${id}p" x1="0" x2="1"><stop offset="0" stop-color="#7A1F12"/><stop offset=".3" stop-color="#E8572A"/><stop offset=".5" stop-color="#F4A93B"/><stop offset=".7" stop-color="#E8572A"/><stop offset="1" stop-color="#7A1F12"/></linearGradient>`,
  }[cle] || "";
  const fillPoignet = a.gant === "fiac" ? POIGNET_FIAC : poignetDef ? `url(#${id}p)` : poignet;
  const fondDef = {
    coucher: `<linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB347"/><stop offset=".55" stop-color="#F2784B"/><stop offset="1" stop-color="#8E3B8E"/></linearGradient>`,
    stade: `<radialGradient id="${id}f" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#FFF6C8"/><stop offset=".35" stop-color="#2A4A7A"/><stop offset="1" stop-color="#0B1B33"/></radialGradient>`,
    nuitnoel: `<linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1433"/><stop offset=".7" stop-color="#1E3270"/></linearGradient>`,
    // (27 novembre, calendrier de l'Avent)
    sapin: `<linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1433"/><stop offset="1" stop-color="#1B2A5A"/></linearGradient>`,
    chuteneige: `<linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5E92C8"/><stop offset="1" stop-color="#CFE4F6"/></linearGradient>`,
    guirlandes: `<radialGradient id="${id}f" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#2A2250"/><stop offset="1" stop-color="#120E24"/></radialGradient>`,
    papiercadeau: `<pattern id="${id}f" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#C4142B"/><rect x="10" width="4" height="14" fill="#E9C046"/><circle cx="5" cy="7" r="1" fill="#F5D46A"/></pattern>`,
    galaxie: `<radialGradient id="${id}f" cx=".3" cy=".3" r=".9"><stop offset="0" stop-color="#5B2A86"/><stop offset=".6" stop-color="#1E1240"/><stop offset="1" stop-color="#0A0618"/></radialGradient>`,
  }[a.fond] || "";
  const fillFond = fondDef ? `url(#${id}f)` : fond;
  // Le poing (la pierre, le signe par défaut) recentré dans son rond (15 novembre, demande du porteur du projet : il était un peu
  // bas et à gauche) ; pas sans le rond (le poing d'un coup) ni sur la main nue (découpée au rond).
  const centrer = !a.sansFond && !nue && (!a.symbole || a.symbole === "pierre");
  let decorFond = "";
  if (a.fond === "galaxie") decorFond = [[22, 30], [70, 20], [80, 55], [30, 70], [55, 82], [15, 52], [62, 40]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 0.9 : 1.5}" fill="#fff" opacity=".85"/>`).join("");
  // (la nuit de Noël : des étoiles, la lune, et la neige au sol)
  if (a.fond === "nuitnoel") decorFond = `<g clip-path="url(#${id})">${[[22, 22], [40, 12], [74, 20], [84, 42], [14, 44], [58, 30], [30, 34]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? .9 : 1.5}" fill="#fff" opacity=".9"/>`).join("")}`
    + `<circle cx="78" cy="16" r="6" fill="#FFF6C8"/><circle cx="81" cy="14" r="5.4" fill="#0F1A40"/><path d="M0 80 C20 72 34 78 50 74 C66 70 80 78 100 72 V100 H0 Z" fill="#F5F7FA"/>`
    + `${[[12, 58], [30, 66], [64, 60], [88, 66], [46, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#fff" opacity=".85"/>`).join("")}</g>`;
  // (27 novembre, calendrier de l'Avent) le sapin illuminé : un grand sapin derrière la main, ses boules et l'étoile ; la chute de
  // neige : des flocons ; les guirlandes : deux fils de petites lumières en haut et en bas.
  if (a.fond === "sapin") decorFond = `<g clip-path="url(#${id})"><path d="M50 8 L80 52 H66 L88 86 H12 L34 52 H20 Z" fill="#1E7A3E"/><path d="M50 8 L80 52 H66 L88 86 H12 L34 52 H20 Z" fill="none" stroke="#14532A" stroke-width="1.2"/><rect x="45" y="86" width="10" height="10" fill="#6B3E22"/>`
    + `${[[38, 44, "#E3122F"], [62, 40, "#F4C542"], [28, 74, "#4DA3FF"], [72, 72, "#E3122F"], [50, 62, "#F4C542"], [40, 80, "#F06AA8"], [60, 82, "#4DA3FF"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${c}"/>`).join("")}`
    + `<path transform="translate(50 9) scale(1.1)" d="M0 -5 L1.5 -1.5 L5 -1.5 L2.2 .8 L3.2 4.5 L0 2.3 L-3.2 4.5 L-2.2 .8 L-5 -1.5 L-1.5 -1.5 Z" fill="#F4C542"/></g>`;
  if (a.fond === "chuteneige") decorFond = `<g clip-path="url(#${id})" fill="#fff">${[[14, 16, 1.6], [30, 8, 1.1], [46, 20, 1.4], [66, 10, 1.7], [84, 22, 1.2], [20, 38, 1.2], [80, 40, 1.6], [12, 60, 1.5], [88, 62, 1.1], [24, 84, 1.3], [74, 86, 1.6], [50, 92, 1.1], [40, 6, .9], [58, 30, 1]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" opacity=".9"/>`).join("")}<path d="M0 92 C25 86 45 90 60 87 C78 84 90 89 100 86 V100 H0 Z"/></g>`;
  if (a.fond === "guirlandes") decorFond = `<g clip-path="url(#${id})"><path d="M0 20 Q25 34 50 22 T100 22 M0 84 Q25 70 50 82 T100 80" stroke="#2E7A44" stroke-width="1.2" fill="none"/>`
    + `${[[8, 23], [20, 29], [33, 29], [46, 23], [58, 19], [72, 22], [86, 26], [10, 81], [24, 75], [38, 78], [52, 82], [66, 80], [80, 77], [92, 79]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${["#F4C542", "#E3122F", "#4DA3FF", "#6BD49A", "#F06AA8"][i % 5]}"/><circle cx="${x}" cy="${y}" r="4.4" fill="${["#F4C542", "#E3122F", "#4DA3FF", "#6BD49A", "#F06AA8"][i % 5]}" opacity=".22"/>`).join("")}</g>`;
  if (a.fond === "neon") decorFond = `<circle cx="50" cy="50" r="42" fill="none" stroke="#FF3EA5" stroke-width="2.5" opacity=".9"/><circle cx="50" cy="50" r="38" fill="none" stroke="#22D3EE" stroke-width="1.5" opacity=".8"/>`;
  if (a.fond === "roland") decorFond = `<g clip-path="url(#${id})" stroke="#fff" stroke-width="2" opacity=".6" fill="none"><path d="M18 0 V100 M82 0 V100 M0 50 H100"/></g>`;
  if (a.fond === "londres") decorFond = `<g clip-path="url(#${id})" opacity=".18">${[...Array(7)].map((_, i) => `<rect x="${i * 16}" y="0" width="8" height="100" fill="#fff"/>`).join("")}</g>`;
  // Les tribunes : le public tout autour (des têtes de toutes les couleurs), la main au milieu.
  if (a.fond === "tribunes") decorFond = `<g clip-path="url(#${id})">${[...Array(42)].map((_, i) => { const r = i < 24 ? 44 : 36, a = (i < 24 ? i / 24 : (i - 24) / 18) * Math.PI * 2 + (i < 24 ? 0 : 0.17); return `<circle cx="${(50 + r * Math.cos(a)).toFixed(1)}" cy="${(50 + r * Math.sin(a)).toFixed(1)}" r="3.4" fill="${["#E8574A", "#F4C542", "#F5F7FA", "#4DA3FF", "#6BD49A", "#F28DB2"][i % 6]}" opacity=".75"/>`; }).join("")}</g>`;
  if (a.fond === "stade") decorFond = `<g clip-path="url(#${id})" fill="#FFF6C8" opacity=".25"><path d="M10 0 L40 100 L30 100 Z"/><path d="M90 0 L60 100 L70 100 Z"/></g>`;
  const fillGant = remplissage ? `url(#${id}g)` : gant;
  let deco = "";
  // Les coutures (motif « coutures », gant de l'Élite : noir, coutures d'or ; Dossard 1) : voir cousu, plus bas.
  const couture = nue ? null : gm === "coutures" ? "#E7C04A" : a.gant === "elite" ? "#E9C046" : A_DOSSARD.has(a.gant) && PRESTIGE.coutures ? "#B8860B" : null;
  // Le Dossard 1 : un dossard blanc épinglé (quatre épingles) avec un gros « 1 » noir, sur le dos de la main (ou la paume).
  if (A_DOSSARD.has(a.gant)) deco = (PRESTIGE.reflet ? `<g opacity=".38" style="mix-blend-mode:screen">${main(a.symbole, `url(#${id}r)`, "none")}</g>` : "")
    + dossardSVG(...(PLACE_MEDAILLON[SIGNE_DE_BASE(a.symbole)] || PLACE_MEDAILLON.pierre));
  // Le gant « Club » : le symbole de l'appli cousu au milieu de la paume (ou du dos de la main), à l'écart des doigts et du pouce.
  if (PULLS[a.gant]) { const [x, y, r] = PLACE_MEDAILLON[SIGNE_DE_BASE(a.symbole)] || PLACE_MEDAILLON.pierre; deco = motifPull(id, a.gant, x, y - r * .15, r); }
  // (le « A » seulement au dos de la main, comme en match, et centré : demande du porteur du projet)
  if (a.gant === "debutant" && /dos$/.test(SIGNE_DE_BASE(a.symbole))) { const [, y, r] = PLACE_MEDAILLON[SIGNE_DE_BASE(a.symbole)]; deco = macaronA(50, y, r); }
  if (a.gant === "neige") { const [x, y, r] = PLACE_MEDAILLON[SIGNE_DE_BASE(a.symbole)] || PLACE_MEDAILLON.pierre; deco = visageNeige(x, y - r * .1, r); }
  if (a.gant === "renne") { const [x, y, r] = PLACE_MEDAILLON[SIGNE_DE_BASE(a.symbole)] || PLACE_MEDAILLON.pierre; deco = comete(x + 1, y - 1, r); }
  if (gm === "club") { const [x, y, r] = PLACE_MEDAILLON[SIGNE_DE_BASE(a.symbole)] || PLACE_MEDAILLON.pierre; deco = symboleHandSlam(x, y, r); }
  // (les ciseaux vus de dos : le grand motif au milieu de la main, pas décalé à droite comme le médaillon ; remarque du porteur du projet)
  if (/^grand_/.test(gm || "")) { const [x, y, r] = PLACE_MEDAILLON[SIGNE_DE_BASE(a.symbole)] || PLACE_MEDAILLON.pierre; deco = motifGrand(gm.slice(6), gant, SIGNE_DE_BASE(a.symbole) === "ciseaux-dos" ? 50 : x, y, r, mc || (gantClair(gant) ? NOIR_GRAND : null)); }
  if (gm === "bandeau") deco = `<rect x="28" y="64" width="44" height="7" rx="2" fill="#E0B12A" stroke="${ink}" stroke-width="1.5"/><rect x="28" y="67" width="44" height="1.4" fill="rgba(255,255,255,.7)"/>`;
  let motif = "";
  if (a.motif === "rayures") motif = `<g clip-path="url(#${id})" opacity=".16">${[...Array(9)].map((_, i) => `<rect x="${i * 16 - 40}" y="-10" width="7" height="140" fill="#fff" transform="rotate(30 50 50)"/>`).join("")}</g>`;
  if (a.motif === "etoile") motif = `<path d="M50 6 L61 38 L95 38 L67 58 L78 92 L50 71 L22 92 L33 58 L5 38 L39 38 Z" fill="#fff" opacity=".14"/>`;
  if (a.motif === "eclair") motif = `<path d="M60 2 L28 54 L48 54 L36 98 L76 40 L54 40 L68 2 Z" fill="#fff" opacity=".16"/>`;
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"${a.fantome ? ' opacity=".55"' : ""}>
    <defs><clipPath id="${id}"><circle cx="50" cy="50" r="48"/></clipPath>${remplissage}${poignetDef}${fondDef}${A_DOSSARD.has(a.gant) ? `<linearGradient id="${id}r" gradientUnits="userSpaceOnUse" x1="25" y1="15" x2="70" y2="75"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".35" stop-color="#fff" stop-opacity=".15"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/></linearGradient>` : ""}</defs>
    ${a.sansFond ? "" : `<circle cx="50" cy="50" r="48" fill="${fillFond}"/>${decorFond}${motif}
    <circle cx="50" cy="50" r="46.5" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="3"/>`}
    ${a.sansMain ? "" : `${centrer ? '<g transform="translate(2 -8)">' : ""}
    ${nue ? "" : brode && !poignetIntegre(a) ? `<rect x="31" y="70" width="38" height="20" rx="3" fill="${fillPoignet}" stroke="${ink}" stroke-width="1.5"/>
    <rect x="32" y="71.6" width="36" height="1.6" rx=".8" fill="rgba(255,255,255,.45)"/>` : !poignetIntegre(a) ? `<rect x="37" y="72" width="26" height="16" rx="3" fill="${fillPoignet}" stroke="${ink}" stroke-width="1.5"/>
    ${cle === "club" || cle === "an2026" ? "" : `<rect x="37" y="78" width="26" height="3" fill="rgba(255,255,255,.55)"/>`}` : a.gant === "perenoel" ? FOURRURE : a.gant === "lutin" ? LUTIN : a.gant === "renne" ? RENNE : a.gant === "neige" ? NEIGE : a.gant === "pullmoche" ? COTES : PULLS[a.gant] ? cotes(PULLS[a.gant].b, [PULLS[a.gant].z1, PULLS[a.gant].f]) : `<rect x="37" y="72" width="26" height="16" rx="3" fill="${fillPoignet}" stroke="${ink}" stroke-width="1.5"/>
    ${cle === "club" || cle === "an2026" ? "" : `<rect x="37" y="78" width="26" height="3" fill="rgba(255,255,255,.55)"/>`}`}
    ${a.gant === "renne" ? BOIS : ""}${nue ? `<g${a.sansFond ? "" : ` clip-path="url(#${id})"`}>` : ""}${couture ? cousu(dessinerMain(a, fillGant, ink, nue), couture) : dessinerMain(a, fillGant, ink, nue)}${deco}${accessoires(a, nue, !!brode && !poignetIntegre(a))}${marquesSVG(a.symbole, a.degats, nue, fillGant, ink, nue && photoDe(a))}${nue ? "</g>" : ""}${!brode ? "" : poignetIntegre(a) ? `<g transform="translate(50 ${81.5 + ((FIL_SUR_POIGNET[a.gant] || [])[1] || 0)}) scale(.72) translate(-50 -81.5)">${broderieSVG(brode, id, (FIL_SUR_POIGNET[a.gant] || ["or"])[0])}</g>` : broderieSVG(brode, id)}${centrer ? "</g>" : ""}`}
  </svg>`;
}

const doigt = (x, y, h, gant, ink, rot = "") => `<rect x="${x}" y="${y}" width="10.5" height="${h}" rx="5.2" fill="${gant}" stroke="${ink}" stroke-width="1.5"${rot ? ` transform="rotate(${rot})"` : ""}/>`;
const paume = (y, gant, ink) => `<rect x="29" y="${y}" width="42" height="${76 - y}" rx="11" fill="${gant}" stroke="${ink}" stroke-width="1.5"/>`;
// Vu de dos : l'ongle au bout d'un doigt, et les tendons sur le dos de la main.
const ongle = (x, y, ink, rot = "") => `<rect x="${x + 2.6}" y="${y}" width="5.3" height="5.5" rx="2.4" fill="none" stroke="${ink}" stroke-width="1.1" opacity=".5"${rot ? ` transform="rotate(${rot})"` : ""}/>`;
const dosDeMain = ink => [0, 1, 2].map(i => `<path d="M${39.5 + i * 10.5} 50 l-${1 + i} 15" fill="none" stroke="${ink}" stroke-width="1.1" stroke-linecap="round" opacity=".28"/>`).join("");
const pouce = (gant, ink) => `<rect x="25" y="50" width="28" height="12" rx="6" fill="${gant}" stroke="${ink}" stroke-width="1.5"/>`;

// Le sens du pli des lames tordues : -1, les bouts partent vers l'extérieur (version B, choisie par le porteur du projet
// le 12 novembre) ; 1, ils se croisent.
export const PLI = { sens: -1 };
// Un doigt du V plié de travers (les lames tordues) : la base dans l'axe, le bout tourné de « pli » degrés à mi-hauteur.
// (le pli aux deux tiers de la hauteur, et le bout un peu rallongé : le doigt garde sa longueur ; 12 novembre)
// Au 2e smash du set (niveau 2 ; 13 novembre au soir, demande du porteur du projet : « amplifier l'usure ») : en plus d'être
// plus pliée, la lame est ébréchée (deux entailles), fendue, et son bout se recourbe un peu.
// enfle : au 2e smash, le bout de ce doigt est enflé (18 novembre, demande du porteur du projet : « pas assez impressionnant »).
function lameTordue(x, y, h, gant, ink, rot, pli, niveau = 1, enfle = false) {
  const mi = y + h * .38, y0 = y - 3;
  const marque = yy => `<path d="M${x + 1.5} ${yy} l7.5 -1.5" stroke="${ink}" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>`;
  const seg = (ya, yb) => `<rect x="${x}" y="${ya}" width="10.5" height="${yb - ya}" rx="5.2" fill="${gant}" stroke="${ink}" stroke-width="1.5"/>`;
  let haut = `<rect x="${x}" y="${y0}" width="10.5" height="${mi - y0 + 4}" rx="5.2" fill="${gant}" stroke="${ink}" stroke-width="1.5"/>` + ongle(x, y0 + 1.5, ink);   // (le 1er smash : inchangé)
  if (niveau > 1) {
    const k = y0 + (mi - y0) * .45;
    const entaille = (ex, ey, sens) => `<path d="M${ex} ${ey - 2} l${sens * 3.6} 2 l${-sens * 3.6} 2 Z" fill="rgba(25,12,8,.85)"/>`;
    // (enfle : au 2e smash, le bout de l'index est enflé, bleui, et il élance ; 18 novembre, demande du porteur du projet :
    // bien plus gros, violacé et rouge au milieu, luisant, avec des élancements qui battent)
    const cx = x + 5.25, cy = (y0 + k) / 2, rx = 11, ry = (k - y0) / 2 + 8;
    const bout = enfle
      ? `<g transform="translate(${cx} ${cy})"><g><animateTransform attributeName="transform" type="scale" values="1;1.08;1" keyTimes="0;.35;1" dur=".9s" repeatCount="indefinite"/>`
        + `<g transform="translate(${-cx} ${-cy})">`
        + `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${gant}" stroke="${ink}" stroke-width="1.6"/>`
        + `<ellipse cx="${cx}" cy="${cy + 1}" rx="${rx - 1.8}" ry="${ry - 1.8}" fill="rgba(125,35,135,.55)"/>`
        + `<ellipse cx="${cx + .5}" cy="${cy + 2}" rx="${rx * .5}" ry="${ry * .45}" fill="rgba(200,30,60,.55)"/>`
        + `<ellipse cx="${cx - rx * .42}" cy="${cy - ry * .45}" rx="2.6" ry="1.6" fill="#fff" opacity=".75" transform="rotate(-30 ${cx - rx * .42} ${cy - ry * .45})"/>`
        + `</g></g></g>`
        + `<path d="M${cx - rx - 3} ${cy - 4} q-2.4 4 0 8 M${cx - rx - 7} ${cy - 6.5} q-3.4 6.5 0 13 M${cx + rx + 3} ${cy - 4} q2.4 4 0 8 M${cx + rx + 7} ${cy - 6.5} q3.4 6.5 0 13 M${cx - 4} ${cy - ry - 3} l-1.5 -3.5 M${cx + 4} ${cy - ry - 3} l1.5 -3.5 M${cx} ${cy - ry - 3.5} l0 -4" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".85">`
        + `<animate attributeName="opacity" values=".9;.25;.9" dur=".9s" repeatCount="indefinite"/></path>`
      : seg(y0 - 1, k + 4) + ongle(x, y0 + .5, ink);
    haut = seg(k, mi + 4) + `<g transform="rotate(${-pli * .4} ${x + 5.25} ${k + 2})">${bout}</g>`
      + entaille(x + .2, k + 7, 1) + entaille(x + 10.3, mi - 1, -1)
      + `<path d="M${x + 4} ${k + 4} l2 3.2 l-1.6 2.8 l1.8 3" fill="none" stroke="${ink}" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`;
  }
  return `<g transform="rotate(${rot})">${seg(mi, y + h)}
    <g transform="rotate(${pli} ${x + 5.25} ${mi + 2})">${haut}</g>
    ${marque(mi + 3)}</g>`;
}

// Le pouce levé vu de côté, comme l'emoji 👍 : le poing (dos de la main à gauche), les quatre doigts repliés empilés à droite,
// rentrés dans le poing, et le pouce dressé au-dessus, un peu penché. trait : le contour ; pli : les plis (plus discrets).
// L'ongle : à peine visible, sur le bord extérieur du pouce (à l'opposé des doigts ; 12 novembre, remarque du porteur du projet).
function pouceLeve(fill, trait, pli, epaisseur = 1.5, ongleFill = "none") {
  const w = `stroke="${trait}" stroke-width="${epaisseur}" stroke-linejoin="round"`;
  // (redessiné le 12 novembre d'après l'emoji 👍 : le dos de la main arrondi, les doigts repliés de plus en plus courts,
  // le pouce trapu et galbé)
  const doigts = [[46.5, 41.5, 27, 10], [46, 51, 26.5, 9.6], [46, 60.2, 24.5, 9.2], [46.5, 69, 20, 8.2]];
  return `<path d="M31 52 C30 44 34 41 41 41 L58 41 C64 41 66 46 66 52 L66 68 C66 75 61 79 53 79 L42 79 C34 79 30 74 30 66 Z" fill="${fill}" ${w}/>
    ${doigts.slice().reverse().map(([x, y, l, h]) => `<path d="M${x} ${y} L${x + l - h / 2} ${y} A${h / 2} ${h / 2} 0 0 1 ${x + l - h / 2} ${y + h} L${x} ${y + h}" fill="${fill}" ${w}/>`).join("")}
    ${doigts.slice(1).map(([x, y, l]) => `<path d="M${x + l - 7} ${y + .8} q2.5 -1.2 5.5 0" fill="none" stroke="${pli}" stroke-width="1" stroke-linecap="round" opacity=".35"/>`).join("")}
    <path d="M32 50 C29.5 40 31 29 35 20 C37.5 14 46 13.5 47.5 19.5 C49 26 49.5 35 51.5 42 C52.5 46 50 49.5 44 49.5 C38 49.5 33 51 32 50 Z" fill="${fill}" ${w}/>
    <path d="M36.4 20.6 Q34.3 25.6 34.8 31 Q36.4 31.5 37.6 30.7 Q37.1 25.5 38.7 20.9 Q37.5 20.1 36.4 20.6 Z" fill="${ongleFill}" stroke="${pli}" stroke-width=".9" stroke-linejoin="round" opacity=".6"/>
    <path d="M34.5 36.5 q6.5 2.2 13.8 -.4" fill="none" stroke="${pli}" stroke-width="1.1" stroke-linecap="round" opacity=".45"/>
    <path d="M35 64 q5.5 2.4 10 0" fill="none" stroke="${pli}" stroke-width="1.1" stroke-linecap="round" opacity=".3"/>`;
}

function main(symbole, gant, ink, tordu = 0) {
  // Les routines d'entrée (routines.js, 14 novembre, idée d'un testeur) : la feuille dont un doigt s'abaisse (le pianiste),
  // les ciseaux fermés (les lames qui claquent), l'index replié (« viens par ici »).
  // (les doigts repliés un par un, pour craquer les doigts : feuille-c0 replie l'index, feuille-c3 les quatre)
  const craque = /^feuille-c([0-3])$/.exec(symbole);
  if (craque) {
    const k = +craque[1];
    return `${[[29.5, 20, 34], [40, 12, 40], [50.5, 14, 38], [61, 22, 32]].map(([x, y, h], i) => doigt(x, i <= k ? y + 22 : y, i <= k ? h - 22 : h, gant, ink)).join("")}
    ${paume(44, gant, ink)}
    <path d="M40 60 q10 4 20 0" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"/>`;
  }
  const piano = /^feuille-p([0-3])$/.exec(symbole);
  if (piano) {
    const k = +piano[1];
    return `${[[29.5, 20, 34], [40, 12, 40], [50.5, 14, 38], [61, 22, 32]].map(([x, y, h], i) => doigt(x, i === k ? y + 13 : y, i === k ? h - 13 : h, gant, ink)).join("")}
    ${paume(44, gant, ink)}
    <path d="M40 60 q10 4 20 0" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"/>`;
  }
  if (symbole === "ciseaux-ferme") return `
    ${doigt(33, 10, 40, gant, ink, "-3 38 50")}${doigt(43.5, 10, 40, gant, ink, "3 48 50")}
    ${paume(40, gant, ink)}
    ${doigt(53, 34, 12, gant, ink)}${doigt(61, 36, 11, gant, ink)}
    ${pouce(gant, ink)}
    <path d="M56 58 q6 3 12 0" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"/>`;
  if (symbole === "index-plie") return `
    ${doigt(40, 36, 18, gant, ink)}${doigt(50.5, 37, 17, gant, ink)}${doigt(61, 40, 15, gant, ink)}
    ${paume(44, gant, ink)}
    ${doigt(29.5, 24, 31, gant, ink)}
    <rect x="29.5" y="15" width="10.5" height="15" rx="5.2" fill="${gant}" stroke="${ink}" stroke-width="1.5" transform="rotate(38 35 27)"/>
    <path d="M31.5 33 h7.5" fill="none" stroke="${ink}" stroke-width="1.2" stroke-linecap="round" opacity=".55"/>
    <rect x="24" y="52" width="36" height="12" rx="6" fill="${gant}" stroke="${ink}" stroke-width="1.5"/>
    <path d="M58 68 q5 2.5 10 0" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"/>`;
  if (symbole === "feuille") return `
    ${doigt(29.5, 20, 34, gant, ink)}${doigt(40, 12, 40, gant, ink)}${doigt(50.5, 14, 38, gant, ink)}${doigt(61, 22, 32, gant, ink)}
    ${paume(44, gant, ink)}
    <path d="M40 60 q10 4 20 0" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"/>`;
  // Doigt levé (l'index, « numéro 1 ») et pouce levé : les gestes de victoire de la boutique.
  // L'index est à gauche, côté pouce (comme pour la pierre) ; le pouce replié passe devant.
  if (symbole === "index") return `
    ${doigt(40, 36, 18, gant, ink)}${doigt(50.5, 37, 17, gant, ink)}${doigt(61, 40, 15, gant, ink)}
    ${paume(44, gant, ink)}
    ${doigt(29.5, 7, 48, gant, ink)}
    <path d="M33 11.5 q2.2 -2 4.4 0" fill="none" stroke="${ink}" stroke-width="1.2" stroke-linecap="round" opacity=".55"/>
    <path d="M31.5 30 h7.5" fill="none" stroke="${ink}" stroke-width="1.2" stroke-linecap="round" opacity=".55"/>
    <rect x="24" y="52" width="36" height="12" rx="6" fill="${gant}" stroke="${ink}" stroke-width="1.5"/>
    <path d="M58 68 q5 2.5 10 0" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"/>`;
  // Le pouce levé (👍), vu de côté (redessiné le 12 novembre, demande du porteur du projet) : voir pouceLeve.
  if (symbole === "pouce") return pouceLeve(gant, ink, ink);
  // Le poing vu de dos (la pierre pendant un match) : les jointures en haut, le dos de la main, le pouce sur le côté.
  if (symbole === "dos") return `
    <rect x="22" y="42" width="13" height="22" rx="6.5" fill="${gant}" stroke="${ink}" stroke-width="1.5"/>
    ${[0, 1, 2, 3].map(i => `<rect x="${29 + i * 10.5}" y="${30 + (i === 0 || i === 3 ? 3 : 0)}" width="10.5" height="16" rx="5.2" fill="${gant}" stroke="${ink}" stroke-width="1.5"/>`).join("")}
    <rect x="29" y="39" width="42" height="37" rx="11" fill="${gant}" stroke="${ink}" stroke-width="1.5"/>
    ${[0, 1, 2, 3].map(i => `<path d="M${31.5 + i * 10.5} 41 q2.75 -2.6 5.5 0" fill="none" stroke="${ink}" stroke-width="1.3" stroke-linecap="round" opacity=".6"/>`).join("")}
    ${[0, 1, 2].map(i => `<path d="M${39.5 + i * 10.5} 48 l-${1 + i} 16" fill="none" stroke="${ink}" stroke-width="1.1" stroke-linecap="round" opacity=".28"/>`).join("")}`;
  // Les ciseaux vus de dos : le V, l'annulaire et l'auriculaire repliés (leurs jointures), le pouce rangé sur le côté.
  if (symbole === "ciseaux-dos") return `
    <rect x="22" y="44" width="13" height="20" rx="6.5" fill="${gant}" stroke="${ink}" stroke-width="1.5"/>
    ${tordu ? lameTordue(31, 19, 31, gant, ink, "-12 36 50", PLI.sens * (18 + 14 * tordu), tordu, tordu > 1) + lameTordue(44, 18, 32, gant, ink, "10 49 50", -PLI.sens * (16 + 14 * tordu), tordu)
    : doigt(31, 19, 31, gant, ink, "-12 36 50") + doigt(44, 18, 32, gant, ink, "10 49 50")}
    ${doigt(50, 33, 14, gant, ink)}${doigt(60.5, 35, 12, gant, ink)}
    <rect x="29" y="40" width="42" height="36" rx="11" fill="${gant}" stroke="${ink}" stroke-width="1.5"/>
    ${[0, 1].map(i => `<path d="M${52.5 + i * 10.5} 42 q2.75 -2.6 5.5 0" fill="none" stroke="${ink}" stroke-width="1.3" stroke-linecap="round" opacity=".6"/>`).join("")}
    ${tordu ? "" : ongle(31, 20.5, ink, "-12 36 50") + ongle(44, 19.5, ink, "10 49 50")}
    ${dosDeMain(ink)}`;
  // La feuille vue de dos : la main grande ouverte, quatre doigts écartés en éventail (avec leurs ongles, sans pouce), pour qu'on
  // ne la confonde pas avec le poing. (Proportions d'une vraie main : le majeur le plus long, l'auriculaire le plus court.)
  if (symbole === "feuille-dos") return `
    ${doigt(30, 22, 32, gant, ink, "-20 35 54")}${doigt(40.5, 17, 37, gant, ink, "-7 45 54")}${doigt(50.5, 18, 36, gant, ink, "7 55 54")}${doigt(60, 25, 29, gant, ink, "20 65 54")}
    ${paume(44, gant, ink)}
    ${ongle(30, 23.5, ink, "-20 35 54")}${ongle(40.5, 18.5, ink, "-7 45 54")}${ongle(50.5, 19.5, ink, "7 55 54")}${ongle(60, 26.5, ink, "20 65 54")}
    ${dosDeMain(ink)}`;
  if (symbole === "ciseaux") return `
    ${doigt(31, 10, 40, gant, ink, "-14 36 50")}${doigt(44, 10, 40, gant, ink, "12 49 50")}
    ${paume(40, gant, ink)}
    ${doigt(53, 34, 12, gant, ink)}${doigt(61, 36, 11, gant, ink)}
    ${pouce(gant, ink)}
    <path d="M56 58 q6 3 12 0" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"/>`;
  return `
    ${paume(40, gant, ink)}
    ${[0, 1, 2, 3].map(i => doigt(29 + i * 10.5, 28 + (i === 0 || i === 3 ? 3 : 0), 18, gant, ink)).join("")}
    ${pouce(gant, ink)}
    <path d="M56 58 q6 3 12 0" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"/>`;
}
