// Ambiance du court : coup de raquette à chaque coup, applaudissements comme au tennis,
// et un murmure de fond qui baisse pendant l'échange et reprend entre les points.
// La raquette et les applaudissements sont fabriqués par le code (sons.js), sauf si un vrai
// enregistrement portant leur nom est déposé dans app/audio/ (ex. public_ovation_01.mp3).
// Le murmure de fond, la tension et le « ooh » n'existent qu'en enregistrement : sans fichier, rien.
import { BPM_COEUR, vibrer as vibrerTelephone } from "./effets.js";
import { applaudissements, coupDeRaquette, echoStade, FOULES, normaliser, creteDe, debutDuSon, dechirure, claqueFeuille, smashBloque, smashRate, grondement, coupDeVent, cling, pschitt, crepitement, etincelle, battementCoeur, jingleReplay } from "./sons.js";
import { balle, pointDecisif } from "./regles.js";
import { enAnglais } from "./langue.js";

const AC = typeof window !== "undefined" ? window.AudioContext || window.webkitAudioContext : null;

// Nom du fichier audio qui peut remplacer chaque son fabriqué.
export const FICHIERS_AMBIANCE = {
  point: "public_point_01",
  clameur: "public_clameur_01",
  set: "public_set_01",
  ovation: "public_ovation_01",
  fond: "public_fond_01",           // en boucle pendant le match (l'ancien fond : seulement si les trois fonds du stade manquent)
  // Le grand stade de foot (19 novembre, choisis par le porteur du projet) : trois fonds en boucle, calme, nerveux, bouillant,
  // qui se fondent l'un dans l'autre selon l'intensité du match (voir poidsStade) ; les chants, la trompette, le « Olé »… par-dessus.
  fondCalme: "public_fond_calme_01", fondNerveux: "public_fond_nerveux_01", fondBouillant: "public_fond_bouillant_01",
  tension: "public_tension_01",     // balles de set et de match
  ooh: "public_ooh_01",             // point disputé
  sifflets: "stade_sifflet_01",     // le public siffle (rare ; l'arbitre le rappelle à l'ordre)
  // Les huées (vrais sons de foule, Pixabay, choisis par le porteur du projet le 3 novembre) : longues (avec les gros sifflets),
  // courtes (un point de pénalité, un moment chaud).
  huees: "public_huees_01",
  hueesCourtes: "public_huees_02",
  // La bronca : sifflets et huées de tout le stade (ElevenLabs Sound Effects, porteur du projet, 4 novembre), avec les gros sifflets,
  // à la place des longues huées (l'une puis l'autre).
  bronca1: "public_bronca_01", bronca2: "public_bronca_02",
  // Le grand stade de foot, suite (19 novembre, les 8 sons de l'essai gardés par le porteur du projet) : en alternance avec les
  // anciens, les applaudissements faibles (un point ordinaire), forts (un point arraché, un smash, la fin d'un set) et le « ooh ».
  applaudFaibles: "public_applaudissements_faibles_01", applaudForts: "public_applaudissements_forts_01", oohSurprise: "public_ooh_02",
};
// Leur volume, pour qu'ils sonnent comme les anciens qu'ils remplacent une fois sur deux (ils sont enregistrés bien plus fort).
export const VOLUME_GRAND_STADE = { applaudFaibles: 0.2, applaudForts: 0.32, oohSurprise: 0.84, explosion: 0.3, entree: 0.32, kop: 0.4, clappements: 0.4, ola: 0.35 };
// Les réactions variées du public après un point (plusieurs versions de chacune, pour ne pas se répéter).
export const FICHIERS_REACTIONS = {
  allez: ["public_allez_01"],   // (28 octobre : le « Allez ! » n° 1 de l'essai, gardé à l'écoute ; les anciens sont dans l'historique)
  ohDecu: ["public_oh_decu_01", "public_oh_decu_02", "public_oh_decu_03"],   // (le 3 : un vrai son de foule, Pixabay)
  bravo: ["public_bravo_01", "public_bravo_02"],
  brouhaha: ["public_brouhaha_01", "public_brouhaha_02"],
  rires: ["public_rires_01", "public_rires_02"],
};
// La force moyenne d'un enregistrement (racine de la moyenne des carrés), et celle visée pour les réactions du public.
export const forceMoyenne = canaux => { let t = 0, n = 0; for (const c of canaux) for (let i = 0; i < c.length; i++) { t += c[i] * c[i]; n++; } return n ? Math.sqrt(t / n) : 0; };
const FORCE_REACTION = 0.12;
// Les trois fonds du stade, ramenés au niveau de l'ancien murmure (ils sont 6 à 7 dB plus forts), le bouillant un peu au-dessus.
// (19 novembre, après le premier essai du porteur du projet, « pas grande différence » : un peu plus fort, 0,024 avant, et plus de
// contraste entre le calme et le bouillant, [0,9, 1, 1,15] avant)
// (19 novembre au soir, le porteur du projet le trouvait encore trop bas : 0,042, environ 3 dB de plus ; 0,03 avant)
const FORCE_FOND = 0.042, RELIEF_STADE = [0.8, 1.05, 1.45];
// La part de chaque fond du stade [calme, nerveux, bouillant] selon l'intensité du moment (0 à 1) : calme en début de set,
// nerveux quand ça se resserre, bouillant aux balles de set et de match ; la somme vaut toujours 1 (les fonds se fondent).
export function poidsStade(i) {
  const n = Math.max(0, Math.min(1, i || 0));
  const calme = Math.max(0, 1 - n / 0.5), bouillant = Math.max(0, Math.min(1, (n - 0.5) / 0.45));
  return [calme, Math.max(0, 1 - calme - bouillant), bouillant];
}
const VOLUME_REACTION = { allez: 0.55, ohDecu: 0.42, bravo: 0.38, brouhaha: 0.3, rires: 0.36, applaudir: 0.22 };
// Le coup de raquette : un son par signe (0 Pierre, 1 Ciseaux, 2 Feuille), et une version forte pour les grands moments
// (balle de set ou de match, point décisif) : [normal, fort].
export const FICHIERS_RAQUETTE_SIGNE = [
  ["raquette_pierre_01", "raquette_pierre_fort_01"],
  ["raquette_ciseaux_01", "raquette_ciseaux_fort_01"],
  ["raquette_feuille_01", "raquette_feuille_fort_01"],
];
export const FICHIERS_RAQUETTE = FICHIERS_RAQUETTE_SIGNE.flat();
// Les sons de stade, entre les points (décision du 23 octobre ; brouillon : docs/sons-stade-brouillon.md). En essai : les quatre
// premiers générés (orgue qui monte, corne, fanfare, sifflets) ; seuls ceux de STADE_JOUES sont joués par l'appli.
export const FICHIERS_STADE = {
  charge: "stade_charge_01", orgueMontee: "stade_orgue_montee_01", orgueDefense: "stade_orgue_defense_01", corne: "stade_corne_01",
  tambour: "stade_tambour_01", orgueEntree: "stade_orgue_entree_01", vuvuzela: "stade_vuvuzela_01", ole: "stade_ole_01",
  fanfare: "stade_fanfare_victoire_01",
  defense: "stade_defense_01",     // « Défense ! » (ElevenLabs, essai du 3 novembre, choisi par le porteur du projet)
  // Les chants de supporters « Hand-Slam » (ElevenLabs Music, créés par le porteur du projet le 3 novembre) : en entier pendant
  // la pause entre les sets et avant les grands matchs ; un extrait court pendant le match (une balle sauvée).
  hymne: "stade_hymne_01",         // l'hymne « Que vivent nos héros » (avant les finales, pendant la cérémonie du champion)
  chant1: "stade_chant_01", chant2: "stade_chant_02", chant3: "stade_chant_03", chant4: "stade_chant_04",
  chant5: "stade_chant_05",
  // Quatre chants de supporters envoyés par le porteur du projet le 5 novembre (avec un tambour), « pour animer les matchs ».
  chant6: "stade_chant_06", chant7: "stade_chant_07", chant8: "stade_chant_08", chant9: "stade_chant_09",
  // Deux virages qui se répondent, a cappella (« Hand-Slam ! », « Allez Hand-Slam ! » ; ElevenLabs Music, porteur du projet, 6 novembre).
  chant10: "stade_chant_10", chant11: "stade_chant_11",
  // Trois chants envoyés par le porteur du projet le 28 novembre (enregistrés les 7, 16 et 23 novembre) : en entier pendant les pauses,
  // en extraits pendant le match, comme les autres.
  chant12: "stade_chant_12", chant13: "stade_chant_13", chant14: "stade_chant_14",   // « Pierre, feuille, ciseaux, hissez haut le drapeau ! » (ElevenLabs Music, porteur du projet, 4 novembre)
  // Le stade au début du match (ElevenLabs Music, 4 novembre, sans instruments) : un chœur sans paroles, une clameur avec claquements.
  debut1: "stade_debut_01", debut2: "stade_debut_02",
  chantCourt1: "stade_chant_court_01", chantCourt2: "stade_chant_court_02",
  chantCourt3: "stade_chant_court_03",   // (les 7 premières secondes de « Pierre, feuille, ciseaux… », 4 novembre)
  // Le grand stade de foot (19 novembre, choisis par le porteur du projet) : la montée du stade à l'entrée des joueurs, le kop
  // et ses tambours (entre deux points), les clappements en rythme (une série), l'explosion (la balle de match), la ola (entre les sets).
  entree: "stade_entree_01", kop: "stade_kop_01", clappements: "stade_clappements_01", explosion: "stade_explosion_01", ola: "stade_ola_01",
  // Les chants de la version anglaise (Suno, porteur du projet, 23 décembre) : « Let's go Scissors », « We want Rock », « MVP »,
  // « Big bad Rock » (coupé avant les rires de la fin), « We'll carry you home » ; « Fists to the Sky », l'hymne anglais
  // (« Long live our heroes… », l'adaptation de « Que vivent nos héros »).
  chantEn1: "stade_chant_en_01", chantEn2: "stade_chant_en_02", chantEn3: "stade_chant_en_03", chantEn4: "stade_chant_en_04", chantEn5: "stade_chant_en_05",
  chantEn6: "stade_chant_en_06",
  // Cinq chants pour la présentation et la pause entre les sets (Suno, porteur du projet, 23 décembre) : « Hand-Slam » (deux
  // versions), « Stand up for the HandSlam », « Rock! Paper! Scissors! Slam! », « HandSlam, here we are ».
  chantEn7: "stade_chant_en_07", chantEn8: "stade_chant_en_08", chantEn9: "stade_chant_en_09", chantEn10: "stade_chant_en_10", chantEn11: "stade_chant_en_11",
};
// (23 décembre, demande du porteur du projet) En anglais : plus de chants avec des paroles en français (« Pierre, feuille,
// ciseaux… », les extraits courts, l'hymne « Que vivent nos héros », « Défense ! »…) ; on garde les sons sans paroles (le chœur et
// la clameur du début, le kop, la ola, le « Olé », la trompette…), « Let's go, Hand-Slam » (chant3, déjà en anglais) et
// « Hand-Slam ! » (chant10, le seul nom du jeu) ; les chants anglais prennent la place des autres.
// « Fists to the Sky » sert d'hymne (avant une finale, à la cérémonie du champion).
const PAROLES_FR = ["hymne", "defense", "chantCourt1", "chantCourt2", "chantCourt3", ...Array.from({ length: 14 }, (_, i) => `chant${i + 1}`).filter(k => k !== "chant3" && k !== "chant10")];
export const SANS_PAROLES_FR = new Set(PAROLES_FR.map(k => FICHIERS_STADE[k]));
const HYMNE = enAnglais ? "chantEn6" : "hymne";
const CHANTS_EN = Array.from({ length: 11 }, (_, i) => `chantEn${i + 1}`);

// Ceux qui sont joués : la trompette (« charge ») et le « Olé », avant une balle de set ou de match (et le « Olé » après une série) ;
// « Défense ! » quand je dois sauver une balle de set ou de match.
// Les gros fichiers (chants entiers, hymne, stade du début de match) ne sont pas chargés au démarrage : chacun est téléchargé
// la première fois qu'on en a besoin, et le suivant de chaque tour est préparé à l'avance (5 novembre : 6,4 Mo au premier match
// avant, environ 2,5 Mo maintenant, pour les nouveaux joueurs en 4G).
export const STADE_A_LA_DEMANDE = new Set([...CHANTS_EN, "hymne", "chant1", "chant2", "chant3", "chant4", "chant5", "chant6", "chant7", "chant8", "chant9", "chant10", "chant11", "chant12", "chant13", "chant14", "debut1", "debut2", "entree", "kop", "ola"]);
// (6 novembre, demande du porteur du projet : tous les chants à égalité ; « Pour les vainqueurs », chant4, n'a plus une pause sur deux)
const TOUR_PAUSE_FR = ["chant10", "chant12", "chant5", "chant6", "chant4", "chant13", "chant1", "chant11", "chant7", "chant14", "chant2", "chant8", "chant3", "chant9"];
const TOUR_EXTRAITS_FR = ["chant10", "chant12", "chant6", "chant5", "chant11", "chant13", "chant7", "debut1", "chant8", "chant14", "chant1", "chant9", "chant4", "debut2", "chant2", "chant3"];
const TOUR_DEBUT_FR = ["debut1", "chant10", "debut2", "chant11"];   // (le stade pendant la présentation d'un match ordinaire)
// (23 décembre, demande du porteur du projet) En anglais, « Let's go Scissors », « We want Rock », « MVP » et « Big bad Rock »
// seulement pendant le match (les extraits) ; « We'll carry you home » partout (présentation, match, pause entre les sets) ;
// « Fists to the Sky » et les chants 7 à 11 à la présentation et entre les sets.
const TOUR_PAUSE = enAnglais ? ["chantEn6", "chantEn8", "chantEn11", "chantEn5", "chantEn9", "chant10", "chantEn10", "chantEn7", "chant3"] : TOUR_PAUSE_FR;
// (23 décembre, choix du porteur du projet) aussi en match : « Rock! Paper! Scissors! Slam! », « HandSlam, here we are » et la version
// courte de « Hand-Slam » (courts, ils accrochent tout de suite).
const TOUR_EXTRAITS = enAnglais ? ["chantEn1", "chantEn10", "chantEn2", "debut1", "chantEn11", "chantEn4", "chant3", "chantEn7", "chantEn3", "debut2", "chantEn5", "chant10"] : TOUR_EXTRAITS_FR;
const TOUR_DEBUT = enAnglais ? ["debut1", "chantEn11", "chantEn10", "debut2", "chantEn9", "chantEn6", "chantEn7", "chantEn5", "chantEn8", "chant10"] : TOUR_DEBUT_FR;
export const STADE_JOUES = [...CHANTS_EN, "charge", "ole", "defense", "hymne", "chant1", "chant2", "chant3", "chant4", "chant5", "chant6", "chant7", "chant8", "chant9", "chant10", "chant11", "chant12", "chant13", "chant14", "debut1", "debut2", "chantCourt1", "chantCourt2", "chantCourt3", "entree", "kop", "clappements", "explosion", "ola"];

// Volume du murmure de fond : entre les points, et pendant l'échange (le public baisse la voix, sans se taire tout à fait :
// les commentaires ne doivent jamais sortir du silence).
// (3 novembre, remarque du porteur du projet : on l'entendait peu ; 0,34 et 0,15 avant.) Il monte avec l'enjeu (voir intensiteMatch) :
// jusqu'à « monte » fois plus fort quand le moment est décisif.
// (3 novembre : entrePoints et echange un peu plus forts après le vrai murmure, 0,45 et 0,2 avant ; « monte » : 0,7 puis plus fort en
// fin de match ; « chant » : le public enfle pendant un chant de supporters.)
export const FOND = { entrePoints: 0.55, echange: 0.25, monte: 1.1, chant: 1.3 };
// La couche « tension » : le brouhaha agité, en boucle, qui monte par-dessus le murmure quand le moment devient chaud
// (à partir de « des » d'intensité, jusqu'au volume « max » ; pendant l'échange, il baisse lui aussi).
export const TENSION = { des: 0.45, max: 0.45, echange: 0.4 };
// Le cœur qui bat (16 novembre) : son volume et celui du public (en part du volume habituel), selon son niveau (1 à 5).
export const VOLUME_COEUR = [0, 0.8, 0.87, 0.94, 1.02, 1.1];   // (29 novembre : plus fort, demande du porteur du projet)
export const COEUR_PUBLIC = [1, 0.7, 0.6, 0.5, 0.4, 0.25];
// (29 novembre) Le cœur discret (effets.js, coeurDiscret) : moins fort, et le public baisse moins.
export const COEUR_DISCRET_VOLUME = 0.6;
export const COEUR_DISCRET_PUBLIC = [1, 0.85, 0.8, 0.75];

// L'intensité du moment, de 0 (début de set, rien en jeu) à 1 (point décisif) : le public s'agite peu à peu en fin de set quand
// le score est serré, encore plus au set décisif, aux balles de set et de match (demande du porteur du projet, 3 novembre).
export function intensiteMatch(m) {
  if (!m || m.termine) return 0;
  const [a, b] = m.points, n = m.format.pointsParSet, sg = m.format.setsGagnants;
  const avance = Math.min(1, Math.max(a, b) / n), ecart = Math.abs(a - b);
  const serre = ecart <= 1 ? 1 : ecart === 2 ? 0.7 : ecart === 3 ? 0.45 : 0.25;
  // (19 novembre, remarque du porteur du projet : au set décisif, à 7-7 puis 7-8, « on ne sentait pas monter la tension » :
  // la montée est plus franche (avant : avance^1,6 × 0,7, et +0,25 au set décisif))
  let i = Math.pow(avance, 1.3) * serre * 0.8;
  const decisif = sg > 1 && m.sets[0] === sg - 1 && m.sets[1] === sg - 1;
  if (decisif) {
    i += 0.3;   // le set décisif
    // le money time du set décisif (à 4 points de la fin ou plus près, un point d'écart au plus) : le stade bouillonne, de plus en plus
    const reste = n - Math.max(a, b);
    if (reste <= 4 && ecart <= 1) i = Math.max(i, 0.75 + 0.05 * Math.min(3, 4 - reste));
  }
  if (!decisif && sg > 1 && Math.max(m.sets[0], m.sets[1]) === sg - 1) i += 0.1;   // un joueur n'est plus qu'à un set de la victoire
  const h = balle(m);
  if (h) i = Math.max(i, h.type === "match" ? 0.95 : 0.8);
  if (pointDecisif(m)) i = 1;
  return Math.min(1, Math.round(i * 100) / 100);
}
// Les petits applaudissements après un point gagné, comme au tennis : volume et vitesse tirés au hasard (jamais deux fois pareils),
// courts (ils s'éteignent au bout d'une seconde environ, et tout de suite si l'échange suivant commence).
export const APPLAUDIR = { vol: [0.16, 0.26], vitesse: [0.93, 1.08], duree: 1.1 };

// Combien de points de suite le gagnant de ce coup vient d'enchaîner (égalités ignorées), et la série qu'il vient de briser.
export function series(coups) {
  const gagnes = coups.filter(c => c.gagnant !== null && c.gagnant !== undefined).map(c => c.gagnant);
  if (!gagnes.length) return { serie: 0, brisee: 0 };
  const g = gagnes.at(-1); let serie = 0, brisee = 0, i = gagnes.length - 1;
  while (i >= 0 && gagnes[i] === g) { serie++; i--; }
  while (i >= 0 && gagnes[i] !== g) { brisee++; i--; }
  return { serie, brisee };
}

// La réaction du public après un point : rien (le murmure suffit), des applaudissements, « Allez ! », « Bravo ! »,
// « Ohhh… » (une série de 4 points ou plus vient d'être brisée) ou un brouhaha. Jamais deux points de suite (sauf le « Ohhh… »).
// Sur une égalité : seulement des rires, à la 4e égalité d'affilée (les deux joueurs s'obstinent sur le même signe), puis à la 7e.
// etat : { dernier } (gardé d'un point à l'autre) ; coups : les coups du match, celui-ci compris.
// intensite : celle du moment (intensiteMatch) : le public réagit moins en début de match, plus quand ça chauffe (× 0,6 à × 1,6).
export function reactionPoint(etat, evt, coups, rng = Math.random, intensite = 0.4) {
  if (!evt) return null;
  if (evt.egalite) { const n = egalitesAvantDernier(coups) + 1; return n === 4 || n === 7 ? "rires" : null; }
  const { serie, brisee } = series(coups), egalites = egalitesAvantDernier(coups);
  const f = 0.6 + intensite;
  let r = null;
  const x = rng();
  if (brisee >= 4 && x < 0.45) r = "ohDecu";                                         // une belle série vient d'être brisée
  else if (!etat.dernier) {
    // (3 novembre, remarque du porteur du projet : trop rares ; avant : 0,35/0,6, 0,4/0,55 et 0,08/0,15/0,19)
    if (egalites >= 1) r = x < 0.35 * f ? "bravo" : x < 0.65 * f ? "applaudir" : null;      // un point arraché après des égalités
    else if (serie >= 3) r = x < 0.4 * f ? "allez" : x < 0.62 * f ? "applaudir" : null;    // une série qui se construit
    else r = x < 0.16 * f ? "applaudir" : x < 0.22 * f ? "brouhaha" : x < 0.27 * f ? "allez" : null;
  }
  etat.dernier = !!r;
  return r;
}

// Les réactions du public après un coup. evt : ce que renvoie jouerCoup ;
// egalitesAvant : le nombre d'égalités d'affilée juste avant ce coup.
//   tension : la prochaine balle est une balle de set ou de match ;
//   ooh : point disputé (balle de set ou de match sauvée, ou point arraché après 2 égalités ou plus).
export function reactionsPublic(evt, egalitesAvant = 0) {
  if (!evt || evt.egalite || evt.finSet || evt.finMatch) return { tension: false, ooh: false };
  const sauvee = !!(evt.balleAvant && evt.balleAvant.joueur !== evt.gagnant);
  return { tension: !!evt.balleApres, ooh: sauvee || egalitesAvant >= 2 };
}
// Égalités d'affilée juste avant le dernier coup du match.
export function egalitesAvantDernier(coups) {
  let n = 0;
  for (let i = coups.length - 2; i >= 0 && coups[i].gagnant === null; i--) n++;
  return n;
}
// Quand Roland, Monique (ou une autre voix) parlent, la salle baisse (le public, les applaudissements, l'écho), comme à la télévision
// sous la voix des commentateurs ; le coup de raquette, lui, reste au même niveau. Descente rapide, remontée en douceur.
// (28 novembre, demande du porteur du projet : les chants plus forts quand il n'y a pas de commentaires) Les chants de supporters
// sont joués 1,4 fois plus fort qu'avant (VOLUME_CHANTS) ; sous la voix, la salle baisse un peu plus (0,36 au lieu de 0,5) : les
// chants y restent au même niveau qu'avant, et les commentaires aussi clairs.
export const VOLUME_CHANTS = 1.4;
export const SOUS_LA_VOIX = { niveau: 0.36, descente: 0.08, remontee: 0.45 };
// Crête sous laquelle un enregistrement est jugé muet (environ −26 dB).
export const SEUIL_MUET = 0.05;
const HAUTEUR = [0.8, 1.4, 1];   // Pierre grave, Ciseaux aigu, Feuille entre les deux

export class Ambiance {
  constructor() {
    this.ctx = null; this.master = null; this.echo = null; this.buf = {}; this.raquettes = []; this.raquettesFichiers = []; this.reactions = {}; this.fichiers = []; this.actif = true;
    this.fondVoulu = false; this.fondSource = null; this.fondGain = null; this.dernierTension = -99;
    this.niveau = 0; this.enEchange = false; this.tensionSource = null; this.tensionGain = null;
  }

  // Liste des enregistrements disponibles (lue dans audio/index.json).
  utiliserFichiers(ids) { this.fichiers = enAnglais ? ids.filter(id => !SANS_PAROLES_FR.has(id)) : ids; if (this.ctx) this.chargerFichiers(); }

  // À appeler après un geste de l'utilisateur (règle des navigateurs mobiles).
  initialiser() {
    if (this.ctx || !AC) { if (this.ctx && this.ctx.state === "suspended") this.ctx.resume(); return; }
    try { this.ctx = new AC(); } catch { this.ctx = null; return; }
    const ctx = this.ctx, fs = ctx.sampleRate;
    this.master = ctx.createGain(); this.master.gain.value = this.actif ? 1 : 0; this.master.connect(ctx.destination);
    // La salle (tout sauf le coup de raquette) : elle baisse sous la voix des commentateurs.
    this.salle = ctx.createGain(); this.salle.gain.value = this.parleMaintenant ? SOUS_LA_VOIX.niveau : 1; this.salle.connect(this.master);
    // l'écho du stade, mélangé au son direct
    this.echo = ctx.createConvolver(); this.echo.buffer = this.tampon(echoStade(fs));
    const retour = ctx.createGain(); retour.gain.value = 0.35; this.echo.connect(retour); retour.connect(this.salle);

    // La fabrication des sons prend un moment : on la fait juste après, sans bloquer l'écran.
    const etapes = [
      () => { this.raquettes = HAUTEUR.map(h => this.tampon([coupDeRaquette(fs, h)])); },
      () => { this.buf.dechirure = this.tampon([dechirure(fs)]); this.buf.claque = this.tampon([claqueFeuille(fs)]); this.buf.smashBloque = this.tampon([smashBloque(fs)]); this.buf.smashRate = this.tampon([smashRate(fs)]); },
      () => { for (const [cle, f] of Object.entries({ seisme: grondement, vent: coupDeVent, etincelles: cling, pschitt, crepitement, etincelle, coeur: battementCoeur, jingle: jingleReplay })) this.buf[cle] = this.tampon([f(fs)]); },
      ...["set", "clameur", "point"].map(type => () => { this.buf[type] = this.tampon(applaudissements(fs, FOULES[type])); }),
      () => this.chargerFichiers(),
    ];
    const suite = () => { const e = etapes.shift(); if (!e) return; try { e(); } catch { /* son indisponible */ } setTimeout(suite, 0); };
    setTimeout(suite, 0);
  }

  tampon(canaux) {
    const b = this.ctx.createBuffer(canaux.length, canaux[0].length, this.ctx.sampleRate);
    canaux.forEach((c, i) => b.getChannelData(i).set(c));
    return b;
  }

  // Remplace les sons fabriqués par les vrais enregistrements disponibles.
  async chargerFichiers() {
    const charger = async id => {
      const r = await fetch(`audio/${id}.mp3`);
      return this.ctx.decodeAudioData(await r.arrayBuffer());
    };
    for (const [type, id] of Object.entries(FICHIERS_AMBIANCE)) {
      if (!this.fichiers.includes(id) || this.charges?.has(id)) continue;
      try { this.buf[type] = await charger(id); (this.charges ||= new Set()).add(id); } catch { /* on garde le son fabriqué (ou rien) */ }
    }
    // Les sons de stade joués par l'appli (3 novembre : la trompette et le « Olé », vrais sons choisis par le porteur du projet).
    for (const type of STADE_JOUES) {
      const id = FICHIERS_STADE[type];
      if (STADE_A_LA_DEMANDE.has(type) || !this.fichiers.includes(id) || this.charges?.has(id)) continue;
      try { this.buf[type] = await charger(id); (this.charges ||= new Set()).add(id); } catch { /* sans ce son */ }
    }
    for (const [type, ids] of Object.entries(FICHIERS_REACTIONS)) {
      for (const id of ids) {
        if (!this.fichiers.includes(id) || this.charges?.has(id)) continue;
        try {
          // Les enregistrements n'ont pas tous le même volume : on les ramène à la même force moyenne (sans exagérer).
          const b = await charger(id), canaux = Array.from({ length: b.numberOfChannels }, (_, c) => b.getChannelData(c));
          (this.reactions[type] ||= []).push({ b, g: Math.min(4, FORCE_REACTION / (forceMoyenne(canaux) || 1)) });
          (this.charges ||= new Set()).add(id);
        } catch { /* sans ce son */ }
      }
    }
    for (const [k, ids] of FICHIERS_RAQUETTE_SIGNE.entries()) {
      for (const [f, id] of ids.entries()) {
        if (!this.fichiers.includes(id)) continue;
        try {
          // Tous les coups au même niveau (les enregistrements n'ont pas le même volume) : la version forte claque vraiment plus fort.
          const b = await charger(id), canaux = Array.from({ length: b.numberOfChannels }, (_, c) => b.getChannelData(c));
          // Un enregistrement presque muet (ça arrive avec ElevenLabs) : on garde le son fabriqué plutôt que d'amplifier du souffle.
          if (creteDe(canaux) < SEUIL_MUET) continue;
          normaliser(canaux, 0.95);
          // (le silence du début enlevé : le coup claque au moment où les signes se dévoilent)
          const d = debutDuSon(canaux, 0.1, Math.floor(b.sampleRate * 0.005));
          (this.raquettesFichiers[k] ||= [])[f] = d ? this.tampon(canaux.map(c => c.subarray(d))) : b;
        } catch { /* son indisponible : le son fabriqué */ }
      }
    }
    if (this.fondVoulu) this.fond(true);   // le murmure arrive pendant le match : on le lance
    this.preparer("debut1"); this.preparer("entree");   // (le stade de la présentation du tout premier match, chargé après l'essentiel)
  }

  activer(on) {
    this.actif = on;
    if (on) this.initialiser();
    if (this.master) this.master.gain.setTargetAtTime(on ? 1 : 0, this.ctx.currentTime, 0.05);
  }

  // Une voix parle (true) ou se tait (false) : la salle baisse, puis remonte.
  parole(on) {
    this.parleMaintenant = on;
    if (!this.salle) return;
    try { this.salle.gain.setTargetAtTime(on ? SOUS_LA_VOIX.niveau : 1, this.ctx.currentTime, on ? SOUS_LA_VOIX.descente : SOUS_LA_VOIX.remontee); } catch { /* rien */ }
  }

  // fondu : le son monte en douceur pendant tant de secondes (il sort de la foule au lieu d'arriver d'un coup).
  // depuis : commencer le son à tant de secondes (un extrait pris au milieu d'un chant).
  jouer(buffer, vol, echo, { delai = 0, vitesse = 1, salle = true, fondu = 0, depuis = 0 } = {}) {
    const ctx = this.ctx; if (!ctx || !buffer) return null;
    try {
      const src = ctx.createBufferSource(); src.buffer = buffer; src.playbackRate.value = vitesse;
      const g = ctx.createGain(); g.gain.value = vol;
      if (fondu > 0) { const t = ctx.currentTime + delai; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + fondu); }
      src.connect(g); g.connect(salle ? this.salle : this.master); if (echo) g.connect(this.echo);
      src.start(ctx.currentTime + delai, depuis);
      return { src, g };
    } catch { return null; /* un son raté ne doit jamais bloquer le match */ }
  }

  // Le coup de raquette, quand on choisit son signe : l'enregistrement de ce signe (sa version forte dans les grands moments ;
  // sans version forte, la normale, plus fort et avec l'écho du stade), sinon le son fabriqué (plus fort dans les grands moments).
  raquette(signe = 2, fort = false) {
    const f = this.raquettesFichiers[signe] || [];
    const b = (fort && f[1]) || f[0];
    if (b) this.jouer(b, fort ? 1 : 0.7, fort && !f[1], { vitesse: 0.98 + Math.random() * 0.04, salle: false });
    else this.jouer(this.raquettes[signe], fort ? 0.9 : 0.7, true, { salle: false });
  }

  // Le smash gagnant (3 novembre, demande du porteur du projet : un son plus fort) : la raquette, version forte, doublée d'un
  // second impact avec l'écho du stade, et la clameur du public juste après.
  // signe : celui du smash gagnant. Les Ciseaux (11 novembre) : en plus, un craquement et la toile qui se déchire.
  smash(signe = 2) {
    const f = this.raquettesFichiers[signe] || [], b = f[1] || f[0] || this.raquettes[signe];
    if (b) { this.jouer(b, 1, true, { salle: false }); this.jouer(b, 0.6, true, { delai: 0.06, vitesse: 0.85, salle: false }); }
    if (signe === 1 && this.buf.dechirure) this.jouer(this.buf.dechirure, 0.9, true, { delai: 0.03, vitesse: 0.97 + Math.random() * 0.06, salle: false });
    // la Feuille (12 novembre, demande du porteur du projet) : une grosse claque par-dessus son coup, plus doux que les autres
    if (signe === 2 && this.buf.claque) this.jouer(this.buf.claque, 0.95, true, { delai: 0.01, vitesse: 0.96 + Math.random() * 0.06, salle: false });
    if (this.buf.clameur) this.jouer(this.buf.clameur, 0.55, true, { delai: 0.25 });
    // (19 novembre : une fois sur deux, les applaudissements forts du grand stade par-dessus)
    if ((this.smashTour = !this.smashTour) && this.buf.applaudForts) this.jouer(this.buf.applaudForts, 0.5 * VOLUME_GRAND_STADE.applaudForts, true, { delai: 0.7 });
  }

  // Le smash qui ne marque pas (11 novembre) : « bloque » (renvoyé : un impact sourd et la balle qui rebondit) ou
  // « rate » (dans le vide : un souffle), juste après le coup de raquette.
  smashManque(issue) {
    const b = issue === "bloque" ? this.buf.smashBloque : this.buf.smashRate;
    if (b) this.jouer(b, issue === "bloque" ? 0.8 : 0.7, true, { delai: 0.05, vitesse: 0.96 + Math.random() * 0.08, salle: false });
  }

  // Le jingle du replay, avant les temps forts (19 novembre).
  jingle() { if (this.ctx && this.buf.jingle) this.jouer(this.buf.jingle, 0.5, true, { salle: false }); }
  // Les effets du match (effets.js, 13 novembre) : le double smash avec le même signe (« seisme », « vent », « etincelles »),
  // la main en feu qui prend (« crepitement ») ou qui s'éteint (« pschitt »), l'étincelle des égalités en chaîne.
  effet(nom) {
    const b = this.buf[nom];
    const vol = { seisme: 0.9, vent: 0.75, etincelles: 0.6, pschitt: 0.45, crepitement: 0.4, etincelle: 0.35 }[nom] ?? 0.5;
    if (b) this.jouer(b, vol, nom === "seisme" || nom === "etincelles", { delai: nom === "pschitt" ? 0.15 : 0.04, vitesse: 0.96 + Math.random() * 0.08, salle: false });
  }

  // Le murmure du public, en boucle pendant le match (seulement avec l'enregistrement).
  fond(on) {
    this.fondVoulu = on;
    const ctx = this.ctx;
    if (!ctx) return;
    try {
      const stade = ["fondCalme", "fondNerveux", "fondBouillant"].map(k => this.buf[k]);
      if (on && !this.fondSource && stade.every(Boolean)) {
        // Le grand stade : les trois fonds tournent ensemble, chacun sur deux couches décalées (gauche et droite), et seul leur
        // volume change avec le moment du match (appliquer) : la foule passe du calme au bouillant sans coupure.
        const g = ctx.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(this.volumeFond(), ctx.currentTime, 0.8);
        g.connect(this.salle);
        this.stadeGains = stade.map((b, k) => {
          const gk = ctx.createGain(); gk.gain.value = poidsStade(this.niveau)[k]; gk.connect(g);
          const niveau = FORCE_FOND * RELIEF_STADE[k] / (forceMoyenne(Array.from({ length: b.numberOfChannels }, (_, c) => b.getChannelData(c))) || 1);
          const sources = [[-0.35, 1, 0, 1], [0.35, 0.96, b.duration / 2, 0.75]].map(([cote, vitesse, depart, vol]) => {
            const src = ctx.createBufferSource(); src.buffer = b; src.loop = true; src.playbackRate.value = vitesse;
            const v = ctx.createGain(); v.gain.value = vol * niveau;
            let sortie = v;
            if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = cote; v.connect(p); sortie = p; }
            src.connect(v); sortie.connect(gk); src.start(ctx.currentTime, depart % b.duration);
            return src;
          });
          return { g: gk, sources };
        });
        this.fondSource = this.stadeGains.flatMap(x => x.sources); this.fondGain = g;
      } else if (on && !this.fondSource && this.buf.fond) {
        // Deux couches du même enregistrement, décalées, l'une un peu à gauche et l'autre un peu à droite (et un peu plus grave) :
        // une foule plus dense et plus vivante, qui ne se répète pas à l'oreille.
        const g = ctx.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(this.volumeFond(), ctx.currentTime, 0.8);
        g.connect(this.salle);
        const duree = this.buf.fond.duration;
        const sources = [[-0.35, 1, 0, 1], [0.35, 0.94, duree / 2, 0.75]].map(([cote, vitesse, depart, vol]) => {
          const src = ctx.createBufferSource(); src.buffer = this.buf.fond; src.loop = true; src.playbackRate.value = vitesse;
          const v = ctx.createGain(); v.gain.value = vol;
          let sortie = v;
          if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = cote; v.connect(p); sortie = p; }
          src.connect(v); sortie.connect(g); src.start(ctx.currentTime, depart % duree);
          return src;
        });
        this.fondSource = sources; this.fondGain = g;
      } else if (!on && this.fondSource) {
        this.arreterChant();
        this.fondGain.gain.setTargetAtTime(0, ctx.currentTime, 0.6);
        for (const src of this.fondSource) src.stop(ctx.currentTime + 3);
        this.fondSource = null; this.fondGain = null; this.stadeGains = null;
        if (this.tensionGain) {
          this.tensionGain.gain.setTargetAtTime(0, ctx.currentTime, 0.6);
          for (const src of this.tensionSource) src.stop(ctx.currentTime + 3);
          this.tensionSource = null; this.tensionGain = null;
        }
        this.niveau = 0;
        this.coeur(0);
      }
      // (la couche « tension » de l'ancien fond : pas avec le grand stade, dont le fond bouillant tient ce rôle)
      if (on && this.fondSource && !this.tensionSource && !this.stadeGains) this.lancerTension();
    } catch { /* sans murmure */ }
  }
  // La couche « tension » (le brouhaha agité), en boucle, muette tant que le moment n'est pas chaud.
  lancerTension() {
    const ctx = this.ctx;
    if (!ctx || !this.buf.tension) return;
    const gt = ctx.createGain(); gt.gain.value = 0; gt.connect(this.salle);
    const dt = this.buf.tension.duration;
    this.tensionSource = [[-0.3, 1, 0], [0.3, 0.96, dt / 2]].map(([cote, vitesse, depart]) => {
      const src = ctx.createBufferSource(); src.buffer = this.buf.tension; src.loop = true; src.playbackRate.value = vitesse;
      let sortie = src;
      if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = cote; src.connect(p); sortie = p; }
      sortie.connect(gt); src.start(ctx.currentTime, depart % dt);
      return src;
    });
    this.tensionGain = gt;
    this.appliquer();
  }
  // Pendant l'échange, le public baisse la voix ; entre les points, il reprend.
  calmer(echange) {
    // L'échange commence : la réaction du point précédent ne déborde pas sur le suivant. Les applaudissements et le brouhaha
    // s'éteignent en douceur ; les cris (« Allez ! », « Bravo ! », « Ohhh… ») vont au bout de leur mot, un peu moins fort.
    if (echange && this.bravos) {
      const { son, parle } = this.bravos;
      try { son.g.gain.setTargetAtTime(parle ? son.g.gain.value * 0.55 : 0, this.ctx.currentTime, parle ? 0.15 : 0.3); } catch { /* rien */ }
      this.bravos = null;
    }
    this.enEchange = echange;
    if (echange) this.arreterChant();   // (le chant de supporters s'éteint quand le jeu reprend)
    this.appliquer(echange ? 0.25 : 0.6);
  }
  // L'intensité du moment (intensiteMatch) : le murmure et la couche « tension » suivent, en douceur.
  intensite(i) { this.niveau = Math.max(0, Math.min(1, i || 0)); this.appliquer(1.2); }
  // Un chant de stade pendant tant de secondes : le public l'accompagne. Le murmure ne baisse pas pour l'échange (sinon, un creux
  // juste avant le chant : on aurait dit une coupure) et il enfle un peu (FOND.chant), pour que le chant sorte de la foule.
  porter(duree) {
    if (!this.ctx) return;
    this.porteJusqu = this.ctx.currentTime + duree;
    this.appliquer(0.5);
    clearTimeout(this.finPorte); this.finPorte = setTimeout(() => this.appliquer(1), duree * 1000);
  }
  portee() { return !!this.ctx && this.ctx.currentTime < (this.porteJusqu || 0); }
  enEchangeCalme() { return this.enEchange && !this.portee(); }
  volumeFond() { return (this.enEchangeCalme() ? FOND.echange : FOND.entrePoints) * (1 + FOND.monte * this.niveau) * (this.portee() ? FOND.chant : 1) * this.sousLeCoeur(); }
  // Pendant que le cœur bat, le public baisse le ton (de plus en plus : au point décisif, presque le silence).
  sousLeCoeur() { return !this.coeurNiveau ? 1 : (this.coeurDiscret ? COEUR_DISCRET_PUBLIC : COEUR_PUBLIC)[this.coeurNiveau] ?? 1; }
  volumeTension() {
    const t = Math.max(0, (this.niveau - TENSION.des) / (1 - TENSION.des));
    return TENSION.max * t * (this.enEchangeCalme() ? TENSION.echange : 1) * this.sousLeCoeur();
  }
  appliquer(lissage = 0.6) {
    if (!this.ctx) return;
    try {
      if (this.fondGain) this.fondGain.gain.setTargetAtTime(this.volumeFond(), this.ctx.currentTime, lissage);
      // (le grand stade : la part de chaque fond suit l'intensité, lentement, pour que la foule monte et retombe sans à-coup)
      if (this.stadeGains) poidsStade(this.niveau).forEach((p, k) => this.stadeGains[k].g.gain.setTargetAtTime(p, this.ctx.currentTime, Math.max(lissage, 1.5)));
      if (this.tensionGain) this.tensionGain.gain.setTargetAtTime(this.volumeTension(), this.ctx.currentTime, lissage);
    } catch { /* rien */ }
  }
  // Le cœur qui bat (effets.js, niveauCoeur) : niveau 0 l'arrête net. vibrer : le téléphone vibre aussi, à chaque battement.
  // discret : le cœur des sets qui ne peuvent pas finir le match (effets.js, coeurDiscret), moins fort.
  coeur(niveau, { vibrer = false, discret = false } = {}) {
    niveau = Math.max(0, Math.min(BPM_COEUR.length - 1, niveau | 0));
    if (niveau === this.coeurNiveau && discret === !!this.coeurDiscret && (!niveau || this.coeurMinuterie)) return;
    clearTimeout(this.coeurMinuterie); this.coeurMinuterie = null;
    this.coeurNiveau = niveau; this.coeurDiscret = discret;
    this.appliquer(niveau ? 0.5 : 0.2);
    if (!niveau) return;
    const battre = () => {
      const n = this.coeurNiveau;
      if (!n) return;
      if (this.buf.coeur) this.jouer(this.buf.coeur, VOLUME_COEUR[n] * (this.coeurDiscret ? COEUR_DISCRET_VOLUME : 1), false, { salle: false });
      if (vibrer) vibrerTelephone([30, 130, 18]);
      this.coeurMinuterie = setTimeout(battre, 60000 / BPM_COEUR[n]);
    };
    battre();
  }
  // Le brouhaha des balles de set et de match (pas deux fois de suite en quelques secondes).
  tension() {
    if (!this.ctx || !this.buf.tension || this.ctx.currentTime - this.dernierTension < 5) return;
    this.dernierTension = this.ctx.currentTime;
    this.jouer(this.buf.tension, 0.45, false);
  }
  // La réaction du public après un point (voir reactionPoint). Sans l'enregistrement voulu : des applaudissements pour
  // « Bravo ! », rien pour les autres. Courte : elle s'éteint d'elle-même, et tout de suite quand l'échange suivant commence.
  reagir(type) {
    const h = (a, b) => a + Math.random() * (b - a), delai = h(0.05, 0.2);
    const versions = this.reactions[type] || [];
    let buffer = null, vitesse = 1, egal = 1;
    if (versions.length) {
      const choix = versions.filter(v => v !== this.derniereReaction), v = (choix.length ? choix : versions)[Math.floor(Math.random() * (choix.length || versions.length))];
      this.derniereReaction = v; buffer = v.b; egal = v.g; vitesse = h(0.97, 1.03);
    } else if (type === "applaudirFort" && this.buf.applaudForts) { buffer = this.buf.applaudForts; egal = VOLUME_GRAND_STADE.applaudForts * 1.6; vitesse = h(0.97, 1.03); }
    else if ((type === "applaudir" || type === "applaudirFort") && (this.applaudTour = !this.applaudTour) && this.buf.applaudFaibles) {
      buffer = this.buf.applaudFaibles; egal = VOLUME_GRAND_STADE.applaudFaibles; vitesse = h(0.97, 1.03);
    } else if (type === "applaudir" || type === "applaudirFort" || type === "bravo") { buffer = this.buf.point; vitesse = h(...APPLAUDIR.vitesse); }
    if (!buffer) return;
    const vol = (type === "applaudir" || type === "applaudirFort" || !versions.length ? h(...APPLAUDIR.vol) : VOLUME_REACTION[type]) * egal;
    const son = this.jouer(buffer, vol, true, { delai, vitesse });
    if (!son) return;
    // Les cris enregistrés vont jusqu'au bout ; les applaudissements (et le brouhaha) s'éteignent au bout d'un moment.
    const parle = versions.length > 0 && type !== "brouhaha" && type !== "applaudir";
    // (les applaudissements du grand stade : un peu plus longs, ils s'éteignent au bout de 2 à 3 secondes)
    const duree = parle || type === "brouhaha" ? buffer.duration / vitesse : buffer === this.buf.applaudForts ? 3 : buffer === this.buf.applaudFaibles ? 2 : APPLAUDIR.duree;
    try { son.g.gain.setTargetAtTime(0, this.ctx.currentTime + delai + duree, 0.25); son.src.stop(this.ctx.currentTime + delai + duree + 1.5); } catch { /* rien */ }
    this.bravos = { son, parle };
  }
  // Le « ooh » sur un point disputé.
  // (19 novembre : une fois sur deux, le « ooh » du grand stade)
  ooh() {
    this.oohTour = !this.oohTour;
    if (this.oohTour && this.buf.oohSurprise) this.jouer(this.buf.oohSurprise, 0.5 * VOLUME_GRAND_STADE.oohSurprise, true, { delai: 0.15 });
    else this.jouer(this.buf.ooh, 0.5, true, { delai: 0.15 });
  }
  // Les sifflets du public (renvoie leur durée en secondes, 0 s'ils ne sont pas prêts).
  // Un chant de supporters en entier (pause entre les sets, avant un grand match) : il baisse sous les commentaires, et s'éteint
  // en douceur dès que l'échange commence (calmer) ou qu'un autre chant démarre. On alterne les deux chants.
  // perso : les chants personnalisés des joueurs du match (chants-perso.js) : s'ils sont prêts, c'est eux qu'on chante.
  // alterner : une fois un chant personnalisé, une fois un chant habituel (la pause entre les sets).
  // Renvoie « perso », « habituel » ou false (rien de prêt).
  // Un son de stade chargé à la demande : téléchargé une seule fois (renvoie une promesse ; rien si le fichier n'existe pas).
  preparer(type) {
    const id = FICHIERS_STADE[type];
    if (!this.ctx || this.buf[type] || !id || !this.fichiers?.includes(id)) return Promise.resolve(this.buf[type] || null);
    return (this.enCours ||= {})[type] ||= fetch(`audio/${id}.mp3`).then(r => r.arrayBuffer()).then(a => this.ctx.decodeAudioData(a))
      .then(b => { this.buf[type] = b; return b; }).catch(() => { delete this.enCours[type]; return null; });
  }
  disponible(type) { return !!this.fichiers?.includes(FICHIERS_STADE[type]); }
  // Le prochain son d'un tour ; au premier, un point de départ au hasard (sinon, à chaque ouverture de l'appli, on entendrait
  // toujours les premiers de la liste ; 6 novembre).
  suivantDans(tour, courant) {
    const t = tour.filter(k => this.disponible(k));
    if (!t.length) return null;
    const i = t.indexOf(courant);
    if (i >= 0) return t[(i + 1) % t.length];
    const departs = (this.departs ||= new Map());
    if (!departs.has(tour)) departs.set(tour, Math.floor(Math.random() * t.length));
    return t[departs.get(tour) % t.length];
  }
  // Prépare le prochain son de chaque tour (pause, extraits, début de match ; l'hymne si on approche d'une finale).
  prechargerChants({ hymne = false } = {}) {
    for (const k of [this.suivantDans(TOUR_PAUSE, this.chantSuivant), this.suivantDans(TOUR_EXTRAITS, this.extraitSuivant),
      this.suivantDans(TOUR_DEBUT, this.debutSuivant), hymne && HYMNE, "entree", "ola"]) if (k) this.preparer(k);
  }
  // Le prochain chant personnalisé de la liste (au hasard la première fois ; en duel, la liste alterne les deux joueurs, 6 novembre).
  persoProchain(perso = []) {
    const l = perso.filter(id => this.fichiers?.includes(id));
    if (!l.length) return null;
    const i = l.indexOf(this.persoSuivant);
    return l[i < 0 ? Math.floor(Math.random() * l.length) : (i + 1) % l.length];
  }
  chanter({ vol = 0.55, delai = 0.6, perso = [], alterner = false } = {}) {
    vol *= VOLUME_CHANTS;
    // (le prochain de la liste ; s'il n'est pas encore téléchargé, on le prépare et on prend le suivant qui est prêt)
    let k = this.persoProchain(perso);
    if (k && !this.persoBuf?.[k]) {
      this.prechargerPerso([k]);
      const l = perso.filter(id => this.persoBuf?.[id]), i = perso.indexOf(k);
      k = l.find(id => perso.indexOf(id) > i) || l[0] || null;
    }
    // (l'alternance ne compte que les pauses : le chant du début de match n'y entre pas ; 6 novembre, demande du porteur du projet)
    // (24 décembre, demande du porteur du projet : plus rares) un chant sur trois, soit 1 pause sur 4 (le chant y passe 3 fois sur 4)
    if (alterner && Math.random() >= 1 / 3) k = null;
    let b;
    if (k) {
      this.persoSuivant = k; b = this.persoBuf[k];
    } else {
      // (les chants entiers tournent, tous à égalité (TOUR_PAUSE) ; un chant pas encore téléchargé : on le prépare pour la prochaine
      // fois, et on se tait cette fois-ci)
      const k = this.suivantDans(TOUR_PAUSE, this.chantSuivant);
      if (!k) return false;
      if (!this.buf[k]) { this.preparer(k); return false; }
      this.chantSuivant = k; b = this.buf[k];
    }
    this.arreterChant();
    const son = b && this.jouer(b, vol, true, { delai, fondu: 1.5 });
    this.prechargerChants();
    if (!son) return false;
    this.chantEnCours = son;
    this.porter(delai + b.duration);
    return k ? "perso" : "habituel";
  }
  // En duel (6 novembre, demande du porteur du projet) : les deux téléphones jouent le même chant au même moment. Le choix vient
  // d'un tirage commun (fait dans app.js à partir du numéro du duel) ; ici, les listes à piocher et la lecture d'un chant précis.
  listePause() { return TOUR_PAUSE.filter(k => this.disponible(k)); }
  // (la montée d'entrée du grand stade, une fois sur deux : autant de fois dans la liste que les autres réunis)
  listeDebut() { const l = TOUR_DEBUT.filter(k => this.disponible(k)); return this.disponible("entree") && l.length ? [...l, ...l.map(() => "entree")] : l; }
  // Prépare un chant précis : un chant du stade (« chant5 », « debut1 »…) ou un chant personnalisé (son nom de fichier).
  preparerChant(id) {
    if (!id) return Promise.resolve(null);
    if (FICHIERS_STADE[id]) return this.preparer(id);
    return this.prechargerPerso([id]).then(() => this.persoBuf?.[id] || null);
  }
  // Joue un chant précis dès qu'il est prêt (si encore() le permet toujours) ; renvoie une promesse (true s'il a été joué).
  chanterChoisi(id, { vol = 0.5, delai = 0.5, fondu = 1.5, encore = () => true } = {}) {
    vol *= VOLUME_CHANTS;
    if (!this.ctx || !id) return Promise.resolve(false);
    return this.preparerChant(id).then(() => {
      const b = this.persoBuf?.[id] || this.buf[id];
      if (!b || !encore()) return false;
      this.arreterChant();
      const son = this.jouer(b, vol, true, { delai, fondu });
      if (!son) return false;
      this.chantEnCours = son;
      this.porter(delai + b.duration);
      return true;
    }).catch(() => false);
  }
  // Le stade pendant la présentation d'un match ordinaire (4 novembre, demande du porteur du projet) : le chœur ou la clameur, l'un
  // après l'autre ; il baisse sous les commentaires et s'éteint quand le jeu commence (comme un chant).
  // (19 novembre : une fois sur deux, la montée du grand stade à l'entrée des joueurs, à la place)
  debutMatch({ vol = 0.4, delai = 0.3 } = {}) {
    vol *= VOLUME_CHANTS;
    this.entreeTour = !this.entreeTour;
    if (this.entreeTour && this.buf.entree) {
      this.arreterChant();
      const b = this.buf.entree, son = this.jouer(b, VOLUME_GRAND_STADE.entree, true, { delai, fondu: 0.6 });
      this.prechargerChants();
      if (!son) return false;
      this.chantEnCours = son; this.porter(delai + b.duration);
      return true;
    }
    const k = this.suivantDans(TOUR_DEBUT, this.debutSuivant);
    if (!k) return false;
    if (!this.buf[k]) { this.preparer(k); return false; }
    this.arreterChant();
    this.debutSuivant = k;
    const b = this.buf[k], son = this.jouer(b, vol, true, { delai, fondu: 1.2 });
    this.prechargerChants();
    if (!son) return false;
    this.chantEnCours = son;
    this.porter(delai + b.duration);
    return true;
  }
  // Pendant le match, de temps en temps entre deux points (4 novembre, demande du porteur du projet : des supporters plus présents) :
  // quelques secondes prises au hasard dans les chants de la pause et du début de match, qui sortent de la foule puis s'éteignent.
  // Ils continuent sous l'échange (comme un vrai public) et baissent sous les commentaires.
  // (19 novembre : une fois sur trois, le kop et ses tambours du grand stade)
  extraitMatch({ vol = 0.38, delai = 0.6, duree = 7 } = {}) {
    vol *= VOLUME_CHANTS;
    // (le kop n'est téléchargé qu'au premier extrait : pas de poids en plus pour un nouveau joueur qui ne va pas loin)
    const kop = (this.extraitsJoues = (this.extraitsJoues || 0) + 1) % 3 === 0 && (this.buf.kop || void this.preparer("kop"));
    const k = kop ? "kop" : this.suivantDans(TOUR_EXTRAITS, this.extraitSuivant);
    if (!k) return false;
    if (!this.buf[k]) { this.preparer(k); return false; }
    if (kop) vol = VOLUME_GRAND_STADE.kop; else this.extraitSuivant = k;
    this.prechargerChants();
    const b = this.buf[k], marge = Math.max(0, b.duration - duree - 2.5);
    const depuis = Math.min(marge, 1 + Math.random() * Math.max(0, marge - 1));
    const son = this.jouer(b, vol, true, { delai, fondu: 1.2, depuis });
    if (!son) return false;
    this.porter(delai + duree);
    try { son.g.gain.setTargetAtTime(0, this.ctx.currentTime + delai + duree - 1, 0.5); son.src.stop(this.ctx.currentTime + delai + duree + 3); } catch { /* rien */ }
    return true;
  }
  // L'hymne du stade (avant une finale, pendant la cérémonie du champion) : comme un chant, il s'éteint quand le jeu reprend
  // ou quand on l'arrête (arreterChant).
  // attendre : s'il n'est pas encore téléchargé, il part dès qu'il est prêt (si encore() le permet toujours) ; renvoie true.
  hymne({ vol = 0.55, delai = 0.5, attendre = false, encore = () => true } = {}) {
    if (!this.buf[HYMNE]) {
      if (!this.disponible(HYMNE)) return false;
      const debut = Date.now();
      this.preparer(HYMNE).then(b => { if (b && attendre && encore()) this.hymne({ vol, delai: Math.max(0, delai - (Date.now() - debut) / 1000) }); });
      return attendre;
    }
    this.arreterChant();
    const b = this.buf[HYMNE], son = b && this.jouer(b, vol, true, { delai, fondu: 1.5 });
    if (!son) return false;
    this.chantEnCours = son;
    this.porter(delai + b.duration);
    return true;
  }
  // Charge à l'avance les chants personnalisés des joueurs du match (seulement eux : on ne télécharge pas ceux des autres).
  async prechargerPerso(ids = []) {
    if (!this.ctx) return;
    this.persoBuf ||= {};
    for (const id of ids) {
      if (this.persoBuf[id] || !this.fichiers.includes(id)) continue;
      try { const r = await fetch(`audio/${id}.mp3`); this.persoBuf[id] = await this.ctx.decodeAudioData(await r.arrayBuffer()); } catch { /* sans ce chant */ }
    }
  }
  // Un cri court personnalisé (déjà chargé par prechargerPerso).
  jouerPerso(id, { vol = 0.7, delai = 0.4 } = {}) {
    const b = this.persoBuf?.[id], son = b && this.jouer(b, vol, true, { delai, salle: false, fondu: 0.8 });
    if (son) this.porter(delai + b.duration);
    return !!son;
  }
  arreterChant(lissage = 0.8) {
    const c = this.chantEnCours; if (!c) return;
    this.chantEnCours = null; this.porteJusqu = 0; clearTimeout(this.finPorte);
    try { c.g.gain.setTargetAtTime(0, this.ctx.currentTime, lissage); c.src.stop(this.ctx.currentTime + lissage * 6); } catch { /* rien */ }
  }
  // Un son de stade (la trompette, le « Olé ») ; coupe : le faire taire en douceur au bout de tant de secondes. Renvoie sa durée
  // (0 s'il n'est pas prêt).
  // salle : false : il ne baisse pas sous la voix des commentateurs (le chant doit s'entendre).
  // (la trompette garde son attaque ; les chants sortent de la foule en un peu plus d'une seconde)
  stade(type, { vol = 0.4, delai = 0.3, coupe = null, salle = true, fondu = type === "charge" ? 0 : 1.2 } = {}) {
    const b = this.buf[type], son = b && this.jouer(b, vol, true, { delai, salle, fondu });
    if (!son) return 0;
    this.porter(delai + (coupe ?? b.duration));
    if (coupe !== null) try { son.g.gain.setTargetAtTime(0, this.ctx.currentTime + delai + coupe, 0.4); son.src.stop(this.ctx.currentTime + delai + coupe + 3); } catch { /* rien */ }
    return b.duration;
  }
  // La bronca (avec les gros sifflets) : l'une puis l'autre ; sans elles, les longues huées. coupe : comme pour les huées.
  bronca({ delai = 0.6, vol = 0.45, coupe = null } = {}) {
    const dispo = ["bronca1", "bronca2"].filter(k => this.buf[k]);
    if (!dispo.length) return this.huees({ court: false, delai, vol: 0.32, coupe });
    this.broncaSuivante = dispo[(dispo.indexOf(this.broncaSuivante) + 1) % dispo.length];
    const son = this.jouer(this.buf[this.broncaSuivante], vol, true, { delai });
    if (!son || coupe === null) return !!son;
    try { son.g.gain.setTargetAtTime(0, this.ctx.currentTime + delai + coupe, 0.5); son.src.stop(this.ctx.currentTime + delai + coupe + 4); } catch { /* rien */ }
    return true;
  }
  // Les huées : courtes (environ 6 secondes) ou longues ; coupe : les faire taire en douceur au bout de tant de secondes
  // (l'arbitre a parlé).
  huees({ court = true, delai = 0.3, vol = 0.35, coupe = null } = {}) {
    const son = this.jouer(court ? this.buf.hueesCourtes : this.buf.huees, vol, true, { delai, vitesse: 0.97 + Math.random() * 0.06 });
    if (!son || coupe === null) return !!son;
    try { son.g.gain.setTargetAtTime(0, this.ctx.currentTime + delai + coupe, 0.5); son.src.stop(this.ctx.currentTime + delai + coupe + 4); } catch { /* rien */ }
    return true;
  }
  // Quelques sifflets courts, sans l'arbitre : le public s'agite à un moment chaud (ils s'éteignent au bout d'environ une seconde).
  siffletsCourts(delai = 0.3) {
    const son = this.buf.sifflets && this.jouer(this.buf.sifflets, 0.3, true, { delai, vitesse: 0.95 + Math.random() * 0.1 });
    if (!son) return;
    try { son.g.gain.setTargetAtTime(0, this.ctx.currentTime + delai + 1.1, 0.25); son.src.stop(this.ctx.currentTime + delai + 3); } catch { /* rien */ }
  }
  sifflets(delai = 0) { return this.buf.sifflets && this.jouer(this.buf.sifflets, 0.45, true, { delai }) ? this.buf.sifflets.duration : 0; }
  // (si un son n'est pas encore prêt, il est simplement ignoré)

  // "point", "clameur", "set" ou "ovation"
  // L'explosion du grand stade (la balle de match gagnée ; 19 novembre) ; renvoie true si elle a été jouée.
  explosion(vol = 1) { return !!(this.buf.explosion && this.jouer(this.buf.explosion, vol * VOLUME_GRAND_STADE.explosion, true, { salle: false })); }
  // La ola du grand stade (la pause entre les sets ; 19 novembre) : elle fait le tour du stade, puis s'éteint ; renvoie sa durée.
  ola({ delai = 0.8 } = {}) {
    if (!this.buf.ola) { this.preparer("ola"); return 0; }
    const son = this.jouer(this.buf.ola, VOLUME_GRAND_STADE.ola, true, { delai, fondu: 0.8 });
    if (!son) return 0;
    this.porter(delai + this.buf.ola.duration);
    return this.buf.ola.duration;
  }
  // Les clappements en rythme du grand stade (une série ; 19 novembre) : ils s'éteignent au bout de 6 secondes.
  clappements() { return this.stade("clappements", { vol: VOLUME_GRAND_STADE.clappements, delai: 0.4, coupe: 6, fondu: 0.6 }) > 0; }
  public(type, vol = 0.5) {
    // (19 novembre : la fin d'un set, une fois sur deux, les applaudissements forts du grand stade)
    if (type === "set" && (this.setTour = !this.setTour) && this.buf.applaudForts) { this.jouer(this.buf.applaudForts, vol * VOLUME_GRAND_STADE.applaudForts, true); return; }
    // Sans enregistrement, l'ovation = la foule du set, relancée, et la clameur par-dessus.
    if (type === "ovation" && !this.buf.ovation) {
      this.jouer(this.buf.set, vol, true);
      this.jouer(this.buf.clameur, vol * 0.8, true, { delai: 0.15 });
      this.jouer(this.buf.set, vol * 0.9, true, { delai: 1.9, vitesse: 0.96 });
      return;
    }
    this.jouer(this.buf[type], vol, true);
  }
}
