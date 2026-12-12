// La boutique (Ma fiche › Boutique, ou la pastille 🛍️ des jetons) : de l'apparence, achetée avec des jetons.
// Un achat est définitif (ni remboursement, ni cadeau) ; la vitrine du jour propose 3 articles à −30 %.
import * as social from "./social-serveur.js";
import { ARTICLES, CATEGORIES, RARETES, RETIRES, article, GESTES, CELEBRATIONS, CADRES, estNouveau, sousCategorie } from "./catalogue.js";
import { avatarSVG, GANTS_DESSINES, placeBague } from "./avatar.js";
import { texteJetons } from "./jetons-logique.js";
import { texteCri } from "./celebrations.js";
import { jouerRoutine } from "./routines.js";
import { apercuDecor } from "./decors-camp.js";
import { noelActif } from "./noel.js";

const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// L'aperçu d'un article, dessiné avec l'avatar du joueur.
// Équiper un article. Un gant de couleur retire le motif de gant (16 novembre, choix du porteur du projet : sinon, un motif
// qui recouvre tout le gant, vache par exemple, cachait la nouvelle couleur) ; on remet le motif dans le Vestiaire.
// (7 décembre, remarque du porteur du projet : avec un gant de Noël ou la main nue, la boutique montrait le gant porté au lieu du
// motif annoncé, carbone par exemple, car un motif ne se pose pas sur un gant tout dessiné : on le montre, et on le met, sur un
// gant blanc)
const SUPPORT_MOTIF = "blanc";
const sansSupport = av => av.gant === "nu" || GANTS_DESSINES.has(av.gant);
export function equiper(P, x) {
  if (x.categorie !== "avatar") { P[x.type] = x.cle; return; }
  if (x.type === "camp") { P.av.campScore = P.av.campJeu = x.cle; return; }   // (3 décembre) un décor de camp : en haut et en bas, on change ensuite dans le Vestiaire
  P.av[x.type] = x.cle;
  if (x.type === "gant") P.av.gantMotif = "uni";
  if (x.type === "gantMotif" && sansSupport(P.av)) P.av.gant = SUPPORT_MOTIF;
  if (x.type === "poignet") P.av.poignetSurGant = true;   // (7 décembre : sur un gant de Noël, le poignet acheté par-dessus le sien)
  if (x.type === "gant" && GANTS_DESSINES.has(x.cle)) P.av.poignetSurGant = false;   // (27 novembre : un gant de Noël avec son poignet)
}

// Les bijoux de près (7 décembre, demande du porteur du projet) : le bracelet, le poignet ou la bague en gros plan, sur sa main ;
// en touchant l'image, on voit toute la main habillée (et on revient au gros plan en touchant encore).
const BIJOUX = new Set(["bracelet", "poignet", "bague"]);
export const estBijou = x => x.categorie === "avatar" && BIJOUX.has(x.type);
export function zoneBijou(type, av) {
  if (type === "bague") { const [x, y] = placeBague(av.symbole || "pierre"); return [x, y + 2, 24]; }
  return [50, av.gant === "nu" ? 84 : 79, 38];
}
export const grosPlan = (svg, [x, y, w]) => svg.replace(/viewBox="[^"]*"/, `viewBox="${x - w / 2} ${y - w / 2} ${w} ${w}"`);
export function apercuBijou(x, av) {
  // (le gros plan d'un poignet : sans le bracelet qu'on porte, qui le cacherait)
  const main = apercu(x, av), pres = grosPlan(apercu(x, x.type === "poignet" ? { ...av, bracelet: "aucun" } : av), zoneBijou(x.type, av));
  return `<span class="bijou-pres">${pres}</span><span class="bijou-main" hidden>${main}</span><span class="bijou-loupe" aria-hidden="true">🔍</span>`;
}

// Les sous-catégories de la Main (7 décembre, demande du porteur du projet), dans l'ordre de la main : le gant, son motif, le
// poignet, les bijoux, puis le fond.
// (12 décembre, demande du porteur du projet : les nouveautés d'abord, les gants unis, puis les motifs en trois familles)
export const SOUS_CATEGORIES = [["nouveau", "✨ Nouveau"], ["gant", "Unis"], ["gantMotif", "Motifs"], ["pelage", "Pelages"], ["grandMotif", "Grands motifs"], ["poignet", "Poignets"], ["bracelet", "Bracelets"], ["bague", "Bagues"], ["fond", "Fonds"], ["camp", "Décors de Noël"]];
export const sousCategoriesPresentes = (articles, d = new Date()) => SOUS_CATEGORIES.filter(([t]) => articles.some(x => sousCategorie(x, d) === t));

export function apercu(x, av) {
  // (16 novembre, remarque du porteur du projet : un gant de couleur s'affichait avec le motif qu'on porte, vache par exemple,
  // qui le recouvre : on le montre uni, pour qu'on voie sa couleur)
  if (x.type === "camp") return apercuDecor(x.cle);   // (28 novembre) un décor de camp
  // (un gant à grand motif : vu de dos, où le motif est en grand, comme en match)
  if (x.categorie === "avatar") return avatarSVG({ ...av, ...(x.type === "gant" ? { gantMotif: "uni" } : {}), ...(x.type === "gantMotif" && sansSupport(av) ? { gant: SUPPORT_MOTIF } : {}), ...(x.type === "poignet" ? { poignetSurGant: true } : {}), ...(x.cle.startsWith?.("grand_") ? { symbole: "dos" } : {}), [x.type]: x.cle });
  // (une routine d'entrée : sa première image et son mouvement ; elle s'anime une fois la carte affichée, voir animerRoutines)
  if (x.type === "routine") return `<span class="ap-routine" data-routine="${x.cle}"></span>`;
  if (x.type === "geste") return `<span class="geste-${x.cle}">${avatarSVG({ ...av, symbole: GESTES[x.cle].symbole })}</span>`;
  if (x.type === "cri") return `<span class="ap-cri">${esc(texteCri(x.cle))}</span>`;
  if (x.type === "celebration") { const c = CELEBRATIONS[x.cle]; return `<span class="ap-celeb">${c.formes.map((f, i) => `<i style="color:${c.couleurs[i % c.couleurs.length]}">${f}</i>`).join("")}${c.formes.length < 3 ? `<i style="color:${c.couleurs[1]}">${c.formes[0]}</i>` : ""}</span>`; }
  if (x.type === "cadre") return `<span class="ap-cadre" style="--c:${CADRES[x.cle].couleur}">${avatarSVG(av)}</span>`;
  return "";
}

// ctx : { compte, lireP(), sauverP(), apresChangement(), jetons() }
// ctx.nouveautes(cle) : vrai si les articles « bientôt » de cette nouveauté sont en vente (version de test, ou nouveauté ouverte).
export function installerBoutique(ctx) {
  let uid = null, etat = null, categorie = "avatar", sous = null;   // (sous : la sous-catégorie de la Main ; d'abord la première, « ✨ Nouveau » s'il y en a)
  const dire = (t, erreur = false) => { $("boutiqueMsg").textContent = t; $("boutiqueMsg").classList.toggle("erreur", erreur); };

  // Les achats enregistrés sur le serveur font foi : on les recopie dans la fiche.
  function retenir(e) {
    etat = e; const P = ctx.lireP();
    const achats = [...new Set(e.achats || [])];
    if (JSON.stringify(achats) !== JSON.stringify(P.achats || [])) { P.achats = achats; ctx.sauverP(); ctx.apresChangement(); }
  }
  async function rafraichir() {
    if (!uid) { render(); return; }
    try { retenir(await social.boutique()); dire(""); }
    catch (e) { dire(/boutique|function/i.test(e.message) ? "La boutique ouvre bientôt." : e.message, true); }
    render();
  }

  const utilise = (P, x) => (x.type === "camp" ? P.av.campScore === x.cle && P.av.campJeu === x.cle : x.categorie === "avatar" ? P.av[x.type] === x.cle : P[x.type] === x.cle);
  function carte(x, prixVitrine) {
    const P = ctx.lireP(), a = (P.achats || []).includes(x.id), prix = prixVitrine ?? x.prix;
    const bouton = !uid ? "" : a ? (utilise(P, x) ? `<button class="petit alt" disabled>Utilisé ✓</button>` : `<button class="petit" data-utiliser="${x.id}">Utiliser</button>`)
      : `<button class="petit" data-acheter="${x.id}">🪙 ${prix}</button>`;
    return `<div class="article ${x.rarete}">
      ${estBijou(x) ? `<div class="ap ap-bijou" role="button" tabindex="0" aria-pressed="false" aria-label="Voir sur ta main">${apercuBijou(x, P.av)}</div>` : `<div class="ap">${apercu(x, P.av)}</div>`}
      ${estNouveau(x) ? `<div class="art-nouveau">Nouveau</div>` : ""}<div class="art-nom">${esc(x.nom)}</div>
      <div class="art-rarete">${RARETES[x.rarete].nom}${prixVitrine ? ` · <s>${x.prix}</s> −30 %` : ""}</div>
      ${bouton}</div>`;
  }

  function render() {
    $("boutiqueHors").hidden = !!uid;
    $("boutiqueSolde").textContent = uid && etat ? texteJetons(etat.solde) : "";
    $("boutiqueSoldeFixe").textContent = uid && etat ? `🪙 ${texteJetons(etat.solde).replace(/ jetons?$/, "")}` : ""; $("boutiqueSoldeFixe").hidden = !(uid && etat);
    $("boutiqueVitrine").innerHTML = uid && etat?.vitrine ? etat.vitrine.filter(v => article(v.id) && !RETIRES.has(v.id) && (!article(v.id).bientot || ctx.nouveautes?.(article(v.id).bientot))).map(v => carte(article(v.id), v.prix_remise)).join("") : "";
    $("boutiqueVitrineCarte").hidden = !(uid && etat?.vitrine);
    $("boutiqueOnglets").innerHTML = CATEGORIES.filter(c => !c.bientot || ctx.nouveautes?.(c.bientot)).map(c => `<button data-cat="${c.id}" aria-pressed="${c.id === categorie}">${c.nom}</button>`).join("");
    const visibles = ARTICLES.filter(x => x.categorie === categorie && !RETIRES.has(x.id) && (!x.bientot || ctx.nouveautes?.(x.bientot)) && (!x.noel || noelActif()));
    const sousListe = categorie === "avatar" ? sousCategoriesPresentes(visibles) : [];
    if (sousListe.length && !sousListe.some(([t]) => t === sous)) sous = sousListe[0][0];
    $("boutiqueSous").hidden = !sousListe.length;
    $("boutiqueSous").innerHTML = sousListe.map(([t, nom]) => `<button data-sous="${t}" aria-pressed="${t === sous}">${nom}</button>`).join("");
    $("boutiqueArticles").innerHTML = visibles.filter(x => !sousListe.length || sousCategorie(x) === sous).map(x => carte(x)).join("");
    animerRoutines();
  }
  // Le solde épinglé en haut de l'écran, dès qu'on a fait défiler la boutique (le solde du haut de page n'est plus visible).
  const majSoldeEpingle = () => {
    const ep = !$("viewBoutique").hidden && !$("boutiqueSoldeFixe").hidden && window.scrollY > 70;
    $("boutiqueSoldeFixe").classList.toggle("epingle", ep); $("viewBoutique").classList.toggle("solde-epingle", ep);   // (les onglets sous le solde)
  };
  window.addEventListener("scroll", majSoldeEpingle, { passive: true });
  // Les routines d'entrée de la boutique s'animent dans leur carte, avec la main du joueur (15 novembre).
  let arrets = [];
  function animerRoutines() {
    arrets.forEach(f => f()); arrets = [];
    const av = ctx.lireP().av, reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll("#viewBoutique .ap-routine[data-routine]").forEach(el => {
      arrets.push(jouerRoutine(el, el.dataset.routine, s => avatarSVG({ ...av, symbole: s }), { reduit }));
    });
  }

  $("boutiqueOnglets").addEventListener("click", e => { const b = e.target.closest("[data-cat]"); if (b) { categorie = b.dataset.cat; render(); } });
  $("boutiqueSous").addEventListener("click", e => { const b = e.target.closest("[data-sous]"); if (b) { sous = b.dataset.sous; render(); } });
  // (un bijou : gros plan ou main entière)
  const basculerBijou = el => {
    const main = el.getAttribute("aria-pressed") !== "true";
    el.setAttribute("aria-pressed", String(main));
    el.querySelector(".bijou-pres").hidden = main; el.querySelector(".bijou-main").hidden = !main;
    el.querySelector(".bijou-loupe").textContent = main ? "✋" : "🔍";
  };
  $("viewBoutique").addEventListener("keydown", e => { const b = e.target.closest?.(".ap-bijou"); if (b && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); basculerBijou(b); } });
  $("viewBoutique").addEventListener("click", async e => {
    const bijou = e.target.closest(".ap-bijou");
    if (bijou) { basculerBijou(bijou); return; }
    const achat = e.target.closest("[data-acheter]"), util = e.target.closest("[data-utiliser]");
    if (util) {
      const x = article(util.dataset.utiliser), P = ctx.lireP();
      equiper(P, x);
      ctx.sauverP(); ctx.apresChangement(); dire(`${x.nom} : c'est équipé !`); render(); return;
    }
    if (!achat) return;
    const x = article(achat.dataset.acheter), v = etat?.vitrine?.find(y => y.id === x.id), prix = v ? v.prix_remise : x.prix;
    if (!confirm(`Acheter « ${x.nom} » pour ${prix} jetons ? L'achat est définitif.`)) return;
    achat.disabled = true;
    try {
      retenir(await social.acheter(x.id));
      const P = ctx.lireP();
      equiper(P, x);   // on l'utilise tout de suite
      ctx.sauverP(); ctx.apresChangement(); ctx.jetons?.();
      dire(`Bravo, « ${x.nom} » est à toi, et déjà équipé !`);
    } catch (err) { dire(err.message, true); }
    render();
  });

  ctx.compte.surConnexion(session => { uid = session?.user?.id || null; etat = null; rafraichir(); });
  uid = ctx.compte.session()?.user?.id || null;
  render();
  return { rafraichir };
}
