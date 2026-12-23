// Les surnoms, annoncés par Roland : un nom de combattant + un qualificatif, que le joueur compose lui-même.
// Ex. « Le Cobra du PMU », « La Tornade de Velours », « Le Poing des Titans ». Liste du porteur du projet (docs/surnoms-v3-tri.md).
// Les qualificatifs ne s'accordent pas (« Le Cobra Implacable », « La Tornade Implacable »). Les surnoms sont seulement écrits
// (les surnoms dits par Roland ont été abandonnés le 3 novembre).
// On débloque les familles en montant les rangs de la carte de joueur (carte-logique.js).
import { signeFavori, TITRES } from "./profil.js";
import { RANGS } from "./carte-logique.js";
import { enAnglais } from "./langue.js";

// Les paliers : le rang de la carte (numéro, de 1 à 10) qui les ouvre.
export const PALIERS = {
  novice: { nom: "Novice", rang: 1 },
  amateur: { nom: "Amateur", rang: 2 },
  moyen: { nom: "Moyen", rang: 3 },
  confirme: { nom: "Confirmé", rang: 4 },
  expert: { nom: "Expert", rang: 5 },
  legende: { nom: "Légende", rang: 6 },
};

// Les familles : leur titre et leur palier (null : débloquée autrement).
export const FAMILLES = {
  animal: { titre: "Animaux", palier: "novice" },
  cuisine: { titre: "Cuisine", palier: "novice" },
  force: { titre: "Forces", palier: "novice" },
  combattant: { titre: "Combattants", palier: "novice" },
  handslam: { titre: "Spécial HandSlam", palier: null },
  exploit: { titre: "🏅 Exploits", palier: null },
  titre: { titre: "Titres", palier: "expert" },
  humour: { titre: "☕ La vie de tous les jours", palier: "novice" },
  lieu: { titre: "🌍 Lieux", palier: "amateur" },
  matiere: { titre: "🪨 Matières", palier: "moyen" },
  element: { titre: "🔥 Éléments", palier: "confirme" },
  caractere: { titre: "😈 Caractère", palier: "expert" },
  ombre: { titre: "🌑 Ombre", palier: "expert" },
  prestige: { titre: "👑 Prestige", palier: "legende" },
};

const aidePalier = cle => {
  const r = RANGS[PALIERS[cle].rang - 1];
  return `Palier ${PALIERS[cle].nom} : carte ${r.nom} (${r.condition})`;
};
const famille = (cle, liste) => liste.map(([id, t]) => {
  const p = FAMILLES[cle].palier;
  return { id, t, famille: cle, palier: p, ok: (P, rang) => rang >= PALIERS[p].rang, aide: aidePalier(p) };
});
const favori = (P, s) => P.matchs >= 10 && signeFavori(P.signes) === s;
// Les surnoms d'exploit (choix du porteur du projet, 10 octobre) : gagnés avec un trophée précis.
const exploit = (id, t, trophee) => {
  const tr = TITRES.find(x => x.id === trophee);
  return { id, t, famille: "exploit", palier: null, trophee, ok: P => !!P.titres?.[trophee], aide: `trophée « ${tr.nom} » : ${tr.desc.replace(/\.$/, "")}` };
};

export const NOMS = [
  // Les noms drôles (choix du porteur du projet, 10 octobre), rangés dans leur catégorie : le contraste fait rire (« La Quiche Implacable »).
  ...famille("animal", [["la_loutre", "La Loutre"], ["la_limace", "La Limace"], ["la_buse", "La Buse"], ["le_cacatoes", "Le Cacatoès"], ["le_dindon", "Le Dindon"], ["le_pigeon", "Le Pigeon"], ["la_morue", "La Morue"], ["la_girafe", "La Girafe"],
    ["le_cobra", "Le Cobra"], ["le_scorpion", "Le Scorpion"], ["le_requin", "Le Requin"], ["le_faucon", "Le Faucon"], ["le_tigre", "Le Tigre"], ["la_panthere", "La Panthère"], ["le_bison", "Le Bison"], ["le_pitbull", "Le Pitbull"],
    ["l_hippocampe", "L'Hippocampe"]]),   // (15 novembre, demande du porteur du projet)
  ...famille("cuisine", [["le_croque_monsieur", "Le Croque-Monsieur"], ["la_saucisse", "La Saucisse"], ["la_quiche", "La Quiche"], ["le_cepe", "Le Cèpe"], ["la_truffe", "La Truffe"]]),
  ...famille("force", [["le_poing", "Le Poing"], ["la_main", "La Main"], ["le_marteau", "Le Marteau"], ["le_bulldozer", "Le Bulldozer"], ["le_tank", "Le Tank"], ["la_foudre", "La Foudre"], ["la_tornade", "La Tornade"], ["l_ouragan", "L'Ouragan"]]),
  ...famille("combattant", [["le_gladiateur", "Le Gladiateur"], ["le_cogneur", "Le Cogneur"], ["le_barbare", "Le Barbare"], ["le_viking", "Le Viking"], ["le_samourai", "Le Samouraï"], ["le_ninja", "Le Ninja"]]),
  { id: "le_menhir", t: "Le Menhir", famille: "handslam", palier: null, ok: P => favori(P, 0), aide: "Pierre en signe favori (10 matchs)" },
  { id: "le_secateur", t: "Le Sécateur", famille: "handslam", palier: null, ok: P => favori(P, 1), aide: "Ciseaux en signe favori (10 matchs)" },
  { id: "l_origami", t: "L'Origami", famille: "handslam", palier: null, ok: P => favori(P, 2), aide: "Feuille en signe favori (10 matchs)" },
  exploit("le_phenix", "Le Phénix", "phenix"),
  exploit("le_marathonien", "Le Marathonien", "pilier"),
  exploit("le_gentleman", "Le Gentleman", "gentleman"),
  exploit("l_invaincu", "L'Invaincu", "legende"),
  exploit("le_patron", "Le Patron", "leader"),
  ...famille("titre", [["le_boss", "Le Boss"], ["le_taulier", "Le Taulier"], ["le_maitre", "Le Maître"], ["le_champion", "Le Champion"], ["le_crack", "Le Crack"], ["la_machine", "La Machine"]]),
];

export const QUALIFICATIFS = [
  ...famille("humour", [["du_dimanche", "du Dimanche"], ["de_l_apero", "de l'Apéro"], ["du_comptoir", "du Comptoir"], ["du_pmu", "du PMU"], ["de_la_cantine", "de la Cantine"], ["du_bureau", "du Bureau"], ["du_parking", "du Parking"], ["du_supermarche", "du Supermarché"], ["du_camping", "du Camping"], ["de_la_sieste", "de la Sieste"], ["du_canape", "du Canapé"], ["du_barbecue", "du Barbecue"], ["du_rond_point", "du Rond-Point"], ["de_la_plage", "de la Plage"]]),
  ...famille("lieu", [["du_quartier", "du Quartier"], ["de_la_rue", "de la Rue"], ["de_la_street", "de la Street"], ["du_bitume", "du Bitume"], ["de_la_cite", "de la Cité"], ["du_ring", "du Ring"], ["de_l_arene", "de l'Arène"], ["de_la_jungle", "de la Jungle"], ["du_desert", "du Désert"], ["des_iles", "des Îles"], ["du_village", "du Village"]]),
  ...famille("matiere", [["d_acier", "d'Acier"], ["de_titane", "de Titane"], ["de_beton", "de Béton"], ["de_marbre", "de Marbre"], ["de_plomb", "de Plomb"], ["de_cristal", "de Cristal"], ["de_velours", "de Velours"], ["de_soie", "de Soie"], ["d_or", "d'Or"], ["en_dentelle", "en Dentelle"], ["a_paillettes", "à Paillettes"]]),
  ...famille("element", [["de_feu", "de Feu"], ["de_glace", "de Glace"], ["de_lave", "de Lave"], ["de_braise", "de Braise"], ["de_givre", "de Givre"], ["de_tempete", "de Tempête"], ["de_brume", "de Brume"], ["de_lune", "de Lune"]]),
  ...famille("caractere", [["redoutable", "Redoutable"], ["implacable", "Implacable"], ["impitoyable", "Impitoyable"], ["invincible", "Invincible"], ["inarretable", "Inarrêtable"], ["intraitable", "Intraitable"], ["terrible", "Terrible"], ["sauvage", "Sauvage"]]),
  ...famille("ombre", [["de_la_nuit", "de la Nuit"], ["de_l_ombre", "de l'Ombre"], ["du_chaos", "du Chaos"]]),
  exploit("du_dimanche_soir", "du Dimanche Soir", "champion_dimanche"),
  exploit("du_cercle", "du Cercle", "champion_cercle"),
  exploit("du_circuit", "du Circuit", "leader"),
  ...famille("prestige", [["des_titans", "des Titans"], ["des_legendes", "des Légendes"], ["des_immortels", "des Immortels"], ["des_champions", "des Champions"], ["de_l_eternite", "de l'Éternité"], ["de_la_gloire", "de la Gloire"], ["du_destin", "du Destin"], ["de_l_empire", "de l'Empire"]]),
];

// Les parties de surnom qu'un trophée débloque : ["Le Phénix"]…
export const surnomsDuTrophee = id => [...NOMS, ...QUALIFICATIFS].filter(x => x.trophee === id).map(x => x.t);
// Tout ce qu'un trophée débloque, en une phrase : « le motif étoile et le surnom « Le Phénix » » (ou "").
export const texteDeblocage = t => [t.debloque, ...surnomsDuTrophee(t.id).map(x => `le surnom « ${x} »`)].filter(Boolean).join(" et ");

// Le rang de carte retenu pour les surnoms : le plus haut jamais atteint (on ne perd pas un surnom débloqué).
export const rangRetenu = P => Math.max(1, P.rangMax || 1);
export const debloques = (liste, P, rang = rangRetenu(P)) => liste.filter(x => x.ok(P, rang));
export const aDebloquer = (liste, P, rang = rangRetenu(P)) => liste.filter(x => !x.ok(P, rang));

// Ce qu'annonce l'ouverture d'un palier (écran de fin de match).
const ANNONCES = {
  amateur: "🌍 Nouveaux qualificatifs pour ton surnom : les lieux (du Bitume, de la Street…) !",
  moyen: "🪨 Nouveaux qualificatifs pour ton surnom : les matières (d'Acier, de Velours…) !",
  confirme: "🔥 Nouveaux qualificatifs pour ton surnom : les éléments (de Feu, de Glace…) !",
  expert: "😈 Nouveaux surnoms : les titres (Le Boss, Le Champion…), le caractère et l'ombre (Implacable, de l'Ombre…) !",
  legende: "👑 Nouveaux qualificatifs pour ton surnom : le prestige (des Titans, de l'Éternité…) !",
};
// Le joueur atteint le rang de carte « numero » : on le retient, et on renvoie les annonces des paliers qui s'ouvrent.
export function monterRang(P, numero) {
  const avant = rangRetenu(P);
  if (numero <= avant) return [];
  P.rangMax = numero;
  return Object.entries(PALIERS).filter(([, p]) => avant < p.rang && numero >= p.rang).map(([cle]) => ANNONCES[cle]).filter(Boolean);
}

// Les noms du surnom de départ : les drôles (animaux pas féroces et cuisine).
export const NOMS_DEPART = new Set(["la_loutre", "la_limace", "la_buse", "le_cacatoes", "le_dindon", "le_pigeon", "la_girafe",
  "le_croque_monsieur", "la_saucisse", "la_quiche", "le_cepe", "la_truffe"]);

// Un surnom tiré au hasard parmi ceux débloqués ; « depart » : un nom drôle et un qualificatif de la vie de tous les jours (le surnom d'un nouveau joueur).
export function surnomAuHasard(P, { depart = false, hasard = Math.random } = {}) {
  const noms = depart ? NOMS.filter(x => NOMS_DEPART.has(x.id)) : debloques(NOMS, P);
  const quals = depart ? QUALIFICATIFS.filter(x => x.famille === "humour") : debloques(QUALIFICATIFS, P);
  const pioche = l => l[Math.floor(hasard() * l.length) % l.length];
  return { nom: pioche(noms).id, complement: pioche(quals).id };
}

// Sans surnom choisi (ou avec un surnom de l'ancienne liste) : un surnom de départ, toujours le même pour un pseudo donné,
// pour que l'adversaire voie le même que le joueur.
function surnomParDefaut(P) {
  let h = 0;
  for (const c of String(P.pseudo || "")) h = (h * 31 + c.codePointAt(0)) >>> 0;
  let k = 0;
  return surnomAuHasard(P, { depart: true, hasard: () => ((k++ ? Math.floor(h / 97) : h) % 1000) / 1000 });
}

// Le surnom choisi existe-t-il (en entier) dans la liste ? Sinon, l'appli en tire un nouveau au départ.
export const surnomValide = P => !!(NOMS.some(x => x.id === P.surnom?.nom) && QUALIFICATIFS.some(x => x.id === P.surnom?.complement));

// Le surnom porté : celui choisi (le choix se fait parmi les surnoms débloqués), sinon le surnom de départ, en entier
// (un ancien surnom dont une moitié existe encore ne garde pas cette moitié).
export function surnomDe(P) {
  const s = surnomValide(P) ? P.surnom : surnomParDefaut(P);
  const nom = NOMS.find(x => x.id === s.nom), complement = QUALIFICATIFS.find(x => x.id === s.complement);
  return { nom, complement, texte: composer(nom, complement) };
}
// En anglais, l'adjectif se place avant le nom (« The Relentless Cobra ») ; les autres, après (« The Cobra of Steel »).
function composer(nom, complement) {
  if (complement.avant) return nom.t.replace(/^The /, `The ${complement.t} `);
  return `${nom.t} ${complement.t}`;
}

// (21 décembre) Les surnoms en anglais (étape 1 de l'anglais) : appliqués à la liste au chargement, comme les bots.
export const SURNOMS_EN = {
  la_loutre: "The Otter", la_limace: "The Slug", la_buse: "The Buzzard", le_cacatoes: "The Cockatoo", le_dindon: "The Turkey", le_pigeon: "The Pigeon",
  la_morue: "The Cod", la_girafe: "The Giraffe", le_cobra: "The Cobra", le_scorpion: "The Scorpion", le_requin: "The Shark", le_faucon: "The Falcon",
  le_tigre: "The Tiger", la_panthere: "The Panther", le_bison: "The Bison", le_pitbull: "The Pitbull", l_hippocampe: "The Seahorse",
  le_croque_monsieur: "The Toastie", la_saucisse: "The Sausage", la_quiche: "The Quiche", le_cepe: "The Porcini", la_truffe: "The Truffle",
  le_poing: "The Fist", la_main: "The Hand", le_marteau: "The Hammer", le_bulldozer: "The Bulldozer", le_tank: "The Tank", la_foudre: "The Thunderbolt",
  la_tornade: "The Tornado", l_ouragan: "The Hurricane", le_gladiateur: "The Gladiator", le_cogneur: "The Slugger", le_barbare: "The Barbarian",
  le_viking: "The Viking", le_samourai: "The Samurai", le_ninja: "The Ninja", le_menhir: "The Monolith", le_secateur: "The Shears", l_origami: "The Origami",
  le_phenix: "The Phoenix", le_marathonien: "The Marathoner", le_gentleman: "The Gentleman", l_invaincu: "The Unbeaten", le_patron: "The Chief",
  le_boss: "The Boss", le_taulier: "The Top Dog", le_maitre: "The Master", le_champion: "The Champion", le_crack: "The Ace", la_machine: "The Machine",
  du_dimanche: "of the Sunday League", de_l_apero: "of Happy Hour", du_comptoir: "of the Bar Stool", du_pmu: "of the Betting Shop", de_la_cantine: "of the Canteen",
  du_bureau: "of the Office", du_parking: "of the Car Park", du_supermarche: "of the Supermarket", du_camping: "of the Campsite", de_la_sieste: "of the Nap",
  du_canape: "of the Couch", du_barbecue: "of the Barbecue", du_rond_point: "of the Roundabout", de_la_plage: "of the Beach",
  du_quartier: "of the Hood", de_la_rue: "of the Street", de_la_street: "of the Block", du_bitume: "of the Asphalt", de_la_cite: "of the Estate", du_ring: "of the Ring",
  de_l_arene: "of the Arena", de_la_jungle: "of the Jungle", du_desert: "of the Desert", des_iles: "of the Islands", du_village: "of the Village",
  d_acier: "of Steel", de_titane: "of Titanium", de_beton: "of Concrete", de_marbre: "of Marble", de_plomb: "of Lead", de_cristal: "of Crystal",
  de_velours: "of Velvet", de_soie: "of Silk", d_or: "of Gold", en_dentelle: "in Lace", a_paillettes: "in Sequins",
  de_feu: "of Fire", de_glace: "of Ice", de_lave: "of Lava", de_braise: "of Embers", de_givre: "of Frost", de_tempete: "of the Storm", de_brume: "of the Mist", de_lune: "of the Moon",
  redoutable: "Fearsome", implacable: "Relentless", impitoyable: "Ruthless", invincible: "Invincible", inarretable: "Unstoppable", intraitable: "Unyielding",
  terrible: "Terrible", sauvage: "Savage",
  de_la_nuit: "of the Night", de_l_ombre: "of the Shadows", du_chaos: "of Chaos", du_dimanche_soir: "of Sunday Night", du_cercle: "of the Circle", du_circuit: "of the Tour",
  des_titans: "of the Titans", des_legendes: "of Legends", des_immortels: "of the Immortals", des_champions: "of Champions", de_l_eternite: "of Eternity",
  de_la_gloire: "of Glory", du_destin: "of Destiny", de_l_empire: "of the Empire",
};
export function traduireSurnoms(dico = SURNOMS_EN) {
  for (const x of [...NOMS, ...QUALIFICATIFS]) {
    if (!dico[x.id]) continue;
    x.tFr = x.t; x.t = dico[x.id];
    if (x.famille === "caractere") x.avant = true;
  }
}
if (enAnglais) traduireSurnoms();

