// Le système de langue (21 décembre, étape 1 de l'anglais ; décisions du porteur du projet des 13 et 18 décembre).
//
// Tous les textes de l'appli sont écrits en français, dans la page (index.html) et dans le code. Plutôt que de tout réécrire,
// on traduit à l'affichage : chaque texte affiché qui figure dans le dictionnaire anglais (textes-en.js) est remplacé, dans la
// page au chargement puis à chaque changement (un « observateur » de la page). Les textes avec des morceaux variables
// s'écrivent dans le dictionnaire avec des trous : « Contre {nom} » → « Against {nom} ».
// Dans le code, t("…") sert aux textes qui ne passent pas par la page (fenêtres de confirmation, partages, images…).
//
// Pour l'instant l'anglais est caché : il ne s'active qu'avec le lien ?langue=en (retour au français : ?langue=fr), et le
// choix est gardé sur le téléphone. Quand tout sera traduit, il suivra la langue du téléphone (LANGUE_DU_TELEPHONE).
import { EN, BOTS_EN, GABARITS_EN } from "./textes-en.js";
import { lire, ecrire } from "./stockage.js";

export const LANGUE_DU_TELEPHONE = false;

export function choisirLangue(adresse = typeof location !== "undefined" ? location.search : "", telephone = typeof navigator !== "undefined" ? navigator.language : "fr") {
  const demandee = new URLSearchParams(adresse).get("langue");
  if (demandee === "en" || demandee === "fr") { ecrire("langue", demandee); return demandee; }
  const gardee = lire("langue", null);
  if (gardee === "en" || gardee === "fr") return gardee;
  return LANGUE_DU_TELEPHONE && !/^fr\b/i.test(telephone || "") ? "en" : "fr";
}

export const langue = choisirLangue();
export const enAnglais = langue === "en";

// ---------------------------------------------------------------- le dictionnaire
const espaces = s => s.replace(/\s+/g, " ").trim();
const NUMERIQUES = /^[c-z]$/;   // une seule lettre, sauf a et b (deux signes, deux noms…)
export function preparerDictionnaire(dico, bots = {}) {
  const exacts = new Map(), modeles = [];
  for (const [fr, en] of Object.entries(dico)) {
    const cle = espaces(fr);
    if (!/\{\w+\}/.test(cle)) { exacts.set(cle, en); continue; }
    const noms = [];
    // (les trous d'une seule lettre, {n}, {p}, {s}… ne prennent que des nombres et des scores : « {n} joueurs » ne doit pas
    // attraper « Classement des joueurs » ; les autres, {nom}, {bot}, {a}, {b}…, prennent n'importe quel texte)
    const motif = cle.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\{(\w+)\}/g, (_, nom) => {
      noms.push(nom);
      return NUMERIQUES.test(nom) ? "([-+−]?\\d[\\d\\s.,–:/%−-]*?)" : "(.+?)";
    });
    modeles.push({ re: new RegExp(`^${motif}$`, "s"), noms, en, precision: cle.replace(/\{\w+\}/g, "").length });
  }
  // Les noms des bots (ceux des tournois en ligne viennent du serveur, en français).
  for (const [fr, b] of Object.entries(bots)) if (!exacts.has(fr)) exacts.set(fr, b.nom);
  // Les modèles les plus précis d'abord (« {n} fois sur {m} » avant « {n} sur {m} »).
  modeles.sort((x, y) => y.precision - x.precision);
  return { exacts, modeles };
}
const DICO = preparerDictionnaire(EN, BOTS_EN);

// Les trous : {nom} ; avec un pluriel anglais, {n|win|wins} → « 1 win », « 0 wins », « 3 wins ».
const remplir = (modele, valeurs) => modele.replace(/\{(\w+)(?:\|([^|{}]*)\|([^|{}]*))?\}/g, (m, k, un, plusieurs) => {
  if (!(k in valeurs)) return m;
  const v = String(valeurs[k]);
  return un === undefined ? v : `${v} ${Number(v.replace(/[\s,]/g, "")) === 1 ? un : plusieurs}`;
});

// La traduction d'un texte (sans toucher aux espaces autour), ou null s'il n'est pas dans le dictionnaire.
export function traduction(texte, dico = DICO, profondeur = 0) {
  const cle = espaces(texte);
  if (!cle) return null;
  const exact = dico.exacts.get(cle);
  if (exact !== undefined) return exact;
  for (const m of dico.modeles) {
    const r = m.re.exec(cle);
    // (un morceau qui est lui-même dans le dictionnaire est traduit aussi : « Pierre bat Ciseaux » → « Rock beats Scissors »)
    if (r) return remplir(m.en, Object.fromEntries(m.noms.map((n, i) => [n, (profondeur < 2 && traduction(r[i + 1], dico, profondeur + 1)) || r[i + 1]])));
  }
  return null;
}

// Dans le code : t("Bonjour {nom}", { nom }) ; en français, le texte tel quel (avec ses trous remplis).
export function t(fr, valeurs = {}, dico = DICO) {
  if (!enAnglais) return remplir(fr, valeurs);
  const cle = espaces(fr), exact = GABARITS_EN[cle] ?? dico.exacts.get(cle);
  if (exact !== undefined) return remplir(exact, valeurs);
  const tr = traduction(remplir(fr, valeurs), dico);
  if (tr !== null) return tr;
  nonTraduits.add(cle);
  return remplir(fr, valeurs);
}

// Les rangs : « 1er », « 2e » en français ; « 1st », « 2nd », « 3rd », « 11th » en anglais.
export function ordinal(n, anglais = enAnglais) {
  if (!anglais) return n === 1 ? "1er" : `${n}e`;
  const d = n % 100;
  return `${n}${d >= 11 && d <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th"}`;
}

// ---------------------------------------------------------------- la page
const ATTRIBUTS = ["title", "aria-label", "placeholder", "alt"];
const A_IGNORER = new Set(["SCRIPT", "STYLE", "TEXTAREA", "CODE", "PRE"]);
const nonTraduits = new Set();   // pour repérer ce qui manque : window.__nonTraduits() dans la console
const ignore = el => !el || A_IGNORER.has(el.nodeName) || !!el.closest?.("[data-sans-traduction],[contenteditable]");
const aDesLettres = s => /[A-Za-zÀ-ÿ]/.test(s);

const dejaTraduits = new WeakMap();   // (pour ne pas reprendre nos propres traductions pour des textes manquants)
function traduireNoeudTexte(n) {
  const v = n.data;
  if (dejaTraduits.get(n) === v || !aDesLettres(v) || ignore(n.parentElement)) return;
  const tr = traduction(v);
  if (tr === null) { nonTraduits.add(espaces(v)); return; }
  const avant = v.match(/^\s*/)[0], apres = v.match(/\s*$/)[0], nouveau = avant + tr + apres;
  dejaTraduits.set(n, nouveau);
  if (nouveau !== v) n.data = nouveau;
}
function traduireAttributs(el) {
  if (!el?.getAttribute || el.closest?.("[data-sans-traduction]")) return;   // (le texte d'exemple d'une zone de saisie se traduit)
  for (const a of ATTRIBUTS) {
    const v = el.getAttribute?.(a);
    if (!v || !aDesLettres(v)) continue;
    const tr = traduction(v);
    if (tr === null) nonTraduits.add(espaces(v));
    else if (tr !== v) el.setAttribute(a, tr);
  }
}
export function traduireDans(racine) {
  if (!enAnglais || !racine) return;
  if (racine.nodeType === 3) { traduireNoeudTexte(racine); return; }
  if (racine.nodeType !== 1 && racine.nodeType !== 9 && racine.nodeType !== 11) return;
  if (racine.nodeType === 1) { if (ignore(racine)) return; traduireAttributs(racine); }
  const doc = racine.ownerDocument || racine;
  const parcours = doc.createTreeWalker(racine, 5 /* éléments et textes */);
  for (let n = parcours.nextNode(); n; n = parcours.nextNode()) {
    if (n.nodeType === 3) traduireNoeudTexte(n);
    else traduireAttributs(n);
  }
}

function installer() {
  document.documentElement.lang = "en";
  document.title = "HandSlam – Rock Paper Scissors becomes a sport";
  traduireDans(document.body);
  new MutationObserver(changements => {
    for (const c of changements) {
      if (c.type === "characterData") traduireNoeudTexte(c.target);
      else if (c.type === "attributes") traduireAttributs(c.target);
      else for (const n of c.addedNodes) traduireDans(n);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTS });
  // Les fenêtres du navigateur (confirmation, message, question) passent aussi par le dictionnaire.
  for (const f of ["alert", "confirm", "prompt"]) {
    const original = window[f].bind(window);
    window[f] = (message, ...reste) => original(message == null ? message : (traduction(String(message)) ?? String(message)), ...reste);
  }
  window.__nonTraduits = () => [...nonTraduits].sort();
}

if (enAnglais && typeof document !== "undefined") {
  if (document.body) installer();
  else document.addEventListener("DOMContentLoaded", installer, { once: true });
}
