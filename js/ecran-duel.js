// Onglet « Duel » : chercher un joueur, le défier, inviter par lien,
// voir les défis reçus et envoyés, reprendre un duel en cours.
import * as serveur from "./duel-serveur.js";
import { lienDefi, codeDepuisAdresse, adversaireDe, FORMAT, formatCourt, enRendezVous, texteRdvRestant, texteDefie } from "./duel-logique.js";
import { avatarSVG } from "./avatar.js";
import { lire, ecrire } from "./stockage.js";
import { demanderAmi, mesAmis } from "./social-serveur.js";
import { pointPresence, textePresence, parPresence } from "./social-logique.js";
import { etatNotifications, activerNotifications } from "./notifications.js";
import { MISES, gainDuel } from "./jetons-logique.js";
import { IDEES, erreurEnjeu, nettoyerEnjeu } from "./enjeux.js";
import { ouvert as nouveauteOuverte } from "./nouveautes.js";
import { etatCourt, ouvrirPanneau } from "./creneaux-ui.js";
import { textePlage, texteRdv } from "./creneaux.js";
import { t as tr } from "./langue.js";

const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const nomComplet = p => `${esc(p.pseudo)}<small>#${p.numero}</small>`;

// ctx : { compte (installerCompte), lancerDuel(duel, profilAdversaire), duelEnCours(), ouvrirOnglet(nom), signaler(cle, valeur) }
export function installerDuels(ctx) {
  let uid = null, arrets = [], minuterie = 0, recherche = 0;
  // La salle d'attente d'un défi accepté : { duel, adv (profil), minuterie } ; quittes : les rendez-vous qu'on a quittés exprès.
  let salle = null;
  const quittes = new Set();
  // Les joueurs que j'ai défiés et qui n'ont pas encore joué (pour afficher « Défié ✓ » dans les cercles et les amis).
  let defiesA = new Map();   // les joueurs que j'ai défiés (défi en attente) → le numéro du duel
  let creneauxDe = new Map();   // (21 novembre) le numéro du duel → ses créneaux (défi programmé)
  // Mes amis, sous la barre de recherche (rechargés au plus une fois par minute).
  let amis = [], amisLus = 0;
  // Les défis reçus déjà montrés dans la fenêtre (une seule fois chacun, même après avoir fermé l'appli).
  const defisVus = new Set(lire("defisVus", []));
  let fenetre = null;   // { duel, adv, mode : "defi" (reçu) ou "rdv" (accepté, on m'attend) } : affiché dans la fenêtre
  // Les rendez-vous déjà proposés dans la fenêtre : id → heure (on repropose au bout de 10 minutes si l'autre attend encore).
  const rdvProposes = new Map();
  const format = { len: lire("duelLen", 11), win: lire("duelWin", 2), classe: lire("duelClasse", true), mise: MISES.includes(lire("duelMise", 0)) ? lire("duelMise", 0) : 0 };
  const dire = (t, erreur = false) => { $("duelMsg").textContent = t; $("duelMsg").classList.toggle("erreur", erreur); };
  const base = () => location.origin + location.pathname;

  // ------------------------------------------------ format du défi
  const renderFormat = () => {
    document.querySelectorAll("#duelLen button").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.v === format.len)));
    document.querySelectorAll("#duelWin button").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.v === format.win)));
    // Les 3 formats rapides ; un autre réglage : « Personnaliser » le résume (et reste ouvert).
    let rapide = false;
    document.querySelectorAll("#duelPresets button").forEach(b => { const ok = +b.dataset.len === format.len && +b.dataset.win === format.win; rapide ||= ok; b.setAttribute("aria-pressed", String(ok)); });
    $("duelPersoResume").textContent = rapide ? "Personnaliser" : `Personnalisé : ${format.win === 1 ? "1 set" : `${format.win} sets gagnants`} de ${format.len} point${format.len > 1 ? "s" : ""}`;
    // Les formats courts (1 set, sets de 3 ou 1 point) sont toujours amicaux.
    const court = formatCourt(format.len, format.win);
    $("duelClasse").disabled = court; $("duelClasse").checked = format.classe && !court;
    $("duelClasseTexte").textContent = court ? `${format.win === 1 ? "Match en 1 set" : `Sets de ${format.len} point${format.len > 1 ? "s" : ""}`} : toujours amical, ton niveau officiel ne bouge pas.`
      : "Match officiel : compte pour ton niveau officiel (décoche pour un match amical)";
  };
  const renderMise = () => {
    document.querySelectorAll("#duelMise button").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.v === format.mise)));
    $("duelMiseTexte").textContent = format.mise
      ? `Chacun paie ${format.mise} jetons quand le match commence ; le gagnant en remporte ${gainDuel(format.mise)}. Refusé ou annulé : personne ne paie.`
      : "Sans mise : on joue pour le plaisir (et pour le niveau officiel, si le match est officiel).";
    $("duelMiseResume").textContent = `🪙 Mise : ${format.mise ? `${format.mise} jetons` : "sans mise"}`;
  };
  document.querySelectorAll("#duelMise button").forEach(b => b.addEventListener("click", () => { format.mise = +b.dataset.v; ecrire("duelMise", format.mise); renderMise(); }));
  renderMise();
  document.querySelectorAll("#duelLen button").forEach(b => b.addEventListener("click", () => { format.len = +b.dataset.v; ecrire("duelLen", format.len); renderFormat(); }));
  document.querySelectorAll("#duelWin button").forEach(b => b.addEventListener("click", () => { format.win = +b.dataset.v; ecrire("duelWin", format.win); renderFormat(); }));
  document.querySelectorAll("#duelPresets button").forEach(b => b.addEventListener("click", () => {
    format.len = +b.dataset.len; format.win = +b.dataset.win; ecrire("duelLen", format.len); ecrire("duelWin", format.win); renderFormat();
  }));
  renderFormat();
  $("duelClasse").addEventListener("change", e => { format.classe = e.target.checked; ecrire("duelClasse", format.classe); });


  // ------------------------------------------------ l'enjeu (facultatif, entre amis)
  // Le gros bouton ouvre la page « Choisis l'enjeu » (des idées en grandes cartes, ou son propre texte) ;
  // une fois choisi, l'enjeu s'affiche dans la fenêtre, avec « Changer » et ✕.
  let enjeu = null;
  const renderEnjeu = () => {
    $("duelEnjeuBtn").hidden = !!enjeu; $("duelEnjeuChoisi").hidden = !enjeu;
    $("duelEnjeuTexte").textContent = enjeu || "";
  };
  const ouvrirEnjeu = () => { $("duelEnjeu").value = enjeu || ""; $("enjeuMsg").textContent = ""; $("enjeuMsg").classList.remove("erreur"); $("enjeuFenetre").hidden = false; };
  const fermerEnjeu = () => { $("enjeuFenetre").hidden = true; };
  const choisirEnjeu = texte => {
    const e = erreurEnjeu(texte);
    if (e) { $("enjeuMsg").textContent = e; $("enjeuMsg").classList.add("erreur"); return; }
    enjeu = nettoyerEnjeu(texte); renderEnjeu(); fermerEnjeu();
  };
  $("enjeuCartes").innerHTML = IDEES.map(([e, t], i) => `<button type="button" data-i="${i}"><span aria-hidden="true">${e}</span>${esc(t)}</button>`).join("");
  $("enjeuCartes").addEventListener("click", e => { const b = e.target.closest("button"); if (b) choisirEnjeu(IDEES[+b.dataset.i][1]); });
  $("enjeuValider").addEventListener("click", () => choisirEnjeu($("duelEnjeu").value));
  $("enjeuRetour").addEventListener("click", fermerEnjeu);
  $("enjeuFenetre").addEventListener("click", e => { if (e.target.id === "enjeuFenetre") fermerEnjeu(); });
  $("duelEnjeuBtn").addEventListener("click", ouvrirEnjeu);
  $("duelEnjeuModif").addEventListener("click", ouvrirEnjeu);
  const viderEnjeu = () => { enjeu = null; renderEnjeu(); };
  $("duelEnjeuRetirer").addEventListener("click", viderEnjeu);
  const enjeuChoisi = () => enjeu;

  // ------------------------------------------------ connecté ou pas
  function surSession(session) {
    uid = session?.user?.id || null;
    $("duelHors").hidden = !!uid; $("duelOn").hidden = !uid;
    arrets.forEach(f => f()); arrets = []; clearInterval(minuterie);
    if (!uid) { quitterSalle(); ctx.signaler("duels", { recus: 0, enCours: 0, rdv: 0, rdvNouveaux: 0 }); return; }
    // Défis reçus et envoyés : en direct, avec une vérification régulière en secours.
    arrets.push(serveur.ecouter("recus", `j1=eq.${uid}`, rafraichir), serveur.ecouter("envoyes", `j0=eq.${uid}`, rafraichir));
    // (pas pendant que je programme un défi : la mise à jour effacerait la saisie)
    minuterie = setInterval(() => { if (!document.querySelector("#viewDuel .rdv:not([hidden])")) rafraichir(); }, 8000);
    rafraichir();
    serveur.profils([uid]).then(([p]) => { if (p) $("duelVisible").checked = p.visible_recherche; }).catch(() => {});
    rejoindreLienEnAttente();
  }
  ctx.compte.surConnexion(surSession);
  $("duelVersCompte").addEventListener("click", () => ctx.ouvrirOnglet("profile"));

  // ------------------------------------------------ listes
  async function rafraichir() {
    if (!uid) return;
    let duels;
    try { duels = await serveur.mesDuels(); } catch { return; }
    const ids = [...new Set(duels.map(d => adversaireDe(d, uid)).filter(Boolean))];
    const joueurs = new Map((await serveur.profils(ids).catch(() => [])).map(p => [p.id, p]));
    const enCours = duels.filter(d => ["presentation", "jeu", "entre_sets"].includes(d.phase));
    const recus = duels.filter(d => d.phase === "attente" && d.j1 === uid && !d.accepte_le);
    const envoyes = duels.filter(d => d.phase === "attente" && d.j0 === uid && !d.accepte_le);
    const rdvs = duels.filter(d => enRendezVous(d));
    // Programmer un défi (étape 85 ; version d'essai d'abord) : l'état des créneaux de mes défis.
    const prog = nouveauteOuverte("creneaux");
    const creneaux = new Map(prog ? ((await serveur.mesCreneauxDuels().catch(() => [])) || []).map(c => [c.duel_id, c]) : []);
    const programmable = d => prog && !d.tournoi_match && !d.rapide && !!d.j1;
    // (20 novembre, parcours validé par le porteur du projet) Un horaire à accepter ; un défi programmé, avant son heure.
    const aRepondre = d => { const c = creneaux.get(d.id); return !!c && c.statut === "propose" && c.propose_par !== uid; };
    const avantLHeure = d => { const c = creneaux.get(d.id); return !!c && (c.statut === "propose" || (c.statut === "fixe" && Date.now() < Date.parse(c.rdv) - 5 * 60e3)); };
    // (23 décembre, demande du porteur du projet) Un défi programmé, accepté par les deux, a sa rubrique « 📅 Duels programmés » ;
    // on peut entrer dans sa salle d'attente à tout moment (étape SQL 103) : le match démarre si les deux y sont, même avant
    // l'heure ; être tous les deux dans l'appli, sans être dans la salle, ne le démarre pas.
    const programme = d => creneaux.get(d.id)?.statut === "fixe";
    const cleProposition = d => `${d.id}:${JSON.stringify(creneaux.get(d.id)?.plages || [])}`;
    defiesA = new Map(duels.filter(d => d.phase === "attente" && d.j0 === uid && d.j1).map(d => [d.j1, d.id]));
    creneauxDe = creneaux;
    chargerAmis();
    ctx.apresDefis?.();

    // Un défi vient d'être accepté (ou je reviens dans l'appli) : on y va.
    const actif = enCours[0];
    if (actif && !ctx.duelEnCours() && joueurs.get(adversaireDe(actif, uid))) { quitterSalle(); ctx.lancerDuel(actif, joueurs.get(adversaireDe(actif, uid))); }
    // Un horaire proposé pas encore montré (défi programmé reçu, ou nouvel horaire), sinon un défi reçu pas encore montré :
    // une fenêtre s'ouvre (pas pendant un match ni dans une salle d'attente).
    const proposition = [...recus, ...rdvs].find(d => aRepondre(d) && !defisVus.has(cleProposition(d)) && joueurs.get(adversaireDe(d, uid)));
    const nouveau = proposition || recus.find(d => !d.tournoi_match && !defisVus.has(d.id) && joueurs.get(d.j0));
    if (nouveau && !fenetre && !salle && !actif && !ctx.duelEnCours() && !document.body.classList.contains("en-match")) {
      if (proposition) { defisVus.add(cleProposition(proposition)); ecrire("defisVus", [...defisVus].slice(-50)); }
      montrerDefi(nouveau, joueurs.get(adversaireDe(nouveau, uid)), recus.length - 1, creneaux.get(nouveau.id));
    }
    // (les créneaux arrivent juste après le défi : la fenêtre déjà ouverte les montre)
    else if (fenetre && !fenetre.mode && !fenetre.programme && creneaux.get(fenetre.duel.id)?.statut === "propose") montrerDefi(fenetre.duel, fenetre.adv, recus.length - 1, creneaux.get(fenetre.duel.id));
    if (fenetre && ![...recus, ...rdvs].some(d => d.id === fenetre.duel.id)) fermerFenetre();   // annulé ou commencé entre-temps
    const libre = !actif && !salle && !fenetre && !document.hidden && !ctx.duelEnCours() && !document.body.classList.contains("en-match");
    // Mon défi vient d'être accepté, l'appli ouverte : j'entre tout de suite dans la salle d'attente (le match démarre si l'autre y est).
    const frais = rdvs.find(d => d.j0 === uid && !quittes.has(d.id) && Date.now() - Date.parse(d.accepte_le) < 2 * 60000 && Date.parse(d.accepte_le) <= Date.now() && !creneaux.has(d.id) && joueurs.get(d.j1));
    // Un défi programmé dont c'est l'heure (5 minutes avant) : une fenêtre « C'est l'heure ! », une seule fois.
    const lHeure = rdvs.find(d => creneaux.get(d.id)?.statut === "fixe" && !avantLHeure(d) && !defisVus.has(`${d.id}:heure`) && joueurs.get(adversaireDe(d, uid)));
    if (libre && lHeure) { defisVus.add(`${lHeure.id}:heure`); ecrire("defisVus", [...defisVus].slice(-50)); proposerRdv(lHeure, joueurs.get(adversaireDe(lHeure, uid)), { heure: true }); }
    else if (libre && frais) { ctx.ouvrirOnglet("duel"); entrerSalle(frais, joueurs.get(frais.j1)); }
    // Sinon (j'ouvre l'appli plus tard, ou l'autre m'attend) : une fenêtre me le propose.
    else if (libre) {
      const attendu = rdvs.find(d => { const adv = joueurs.get(adversaireDe(d, uid)), vu = rdvProposes.get(d.id) || 0;
        if (avantLHeure(d) && !lAutreAttend(d)) return false;   // (un défi programmé : rien avant l'heure, sauf si l'autre est déjà dans la salle)
        return adv && Date.now() - vu > 10 * 60000 && (d.j0 === uid ? !defisVus.has(`${d.id}:ok`) || lAutreAttend(d) : lAutreAttend(d)); });
      if (attendu) proposerRdv(attendu, joueurs.get(adversaireDe(attendu, uid)));
    }

    const ligne = (d, p, boutons, info = "") => {
      const c = creneaux.get(d.id), rdv = programmable(d) ? etatCourt(c, uid, p?.pseudo || "") : "";
      const bouton = programmable(d) && !aRepondre(d) ? `<button class="petit alt" data-a="programmer" title="Proposer un autre horaire" aria-label="Proposer un autre horaire">📅</button>` : "";
      return `<div class="joueur" data-id="${d.id}">
      <span class="mini">${p ? avatarSVG(p.avatar || {}) : "🔗"}</span>
      <div style="min-width:0"><div class="jn">${p ? nomComplet(p) : "Défi par lien"}</div><div class="jd">${d.tournoi_match ? `${tr("🏆 Match de tournoi")} · ` : ""}${FORMAT(d)}</div>${d.enjeu ? `<div class="jd enjeu">🎯 Enjeu : « ${esc(d.enjeu)} »</div>` : ""}${info && !(c?.statut === "fixe") ? `<div class="jd">${info}</div>` : ""}${rdv ? `<div class="jd">${rdv}</div>` : ""}</div>
      <div class="actions">${boutons}${bouton}</div></div>${programmable(d) ? `<div class="rdv" data-rdv="${d.id}" hidden></div>` : ""}`;
    };
    $("duelEnCoursCard").hidden = !enCours.length;
    $("duelEnCours").innerHTML = enCours.map(d => ligne(d, joueurs.get(adversaireDe(d, uid)), `<button class="petit" data-a="reprendre">Reprendre</button>`)).join("");
    const progs = rdvs.filter(programme).sort((a, b) => Date.parse(creneaux.get(a.id).rdv) - Date.parse(creneaux.get(b.id).rdv)), aJouer = rdvs.filter(d => !programme(d));
    $("duelProgCard").hidden = !progs.length;
    $("duelProg").innerHTML = progs.map(d => ligne(d, joueurs.get(adversaireDe(d, uid)),
      `<button class="petit" data-a="rejoindre">${salle?.duel.id === d.id ? "En attente…" : "⏳ Salle d'attente"}</button><button class="petit alt" data-a="annuler">Annuler</button>`)).join("");
    $("duelRdvCard").hidden = !aJouer.length;
    $("duelRdv").innerHTML = aJouer.map(d => ligne(d, joueurs.get(adversaireDe(d, uid)),
      `${aRepondre(d) ? `<button class="petit" data-a="repondre">Répondre</button>` : avantLHeure(d) ? "" : `<button class="petit" data-a="rejoindre">${salle?.duel.id === d.id ? "En attente…" : "Rejoindre"}</button>`}<button class="petit alt" data-a="annuler">Annuler</button>`,
      `✅ Accepté · encore ${texteRdvRestant(d)} pour vous retrouver`)).join("");
    $("duelRecusCard").hidden = !recus.length;
    $("duelRecus").innerHTML = recus.map(d => ligne(d, joueurs.get(d.j0), aRepondre(d) ? `<button class="petit" data-a="repondre">Répondre</button>`
      : `<button class="petit" data-a="accepter">${d.enjeu ? "Accepter le défi et l'enjeu" : "Accepter"}</button>${d.tournoi_match ? "" : `<button class="petit alt" data-a="refuser">Refuser</button>`}`)).join("");
    $("duelEnvoyesCard").hidden = !envoyes.length;
    $("duelMesDefisCard").hidden = !(enCours.length || rdvs.length || recus.length || envoyes.length);
    $("duelEnvoyes").innerHTML = envoyes.map(d => ligne(d, d.j1 ? joueurs.get(d.j1) : null,
      `${d.par_lien ? `<button class="petit alt" data-a="partager" data-code="${d.code}">Lien</button>` : ""}${d.tournoi_match ? "" : `<button class="petit alt" data-a="annuler">Annuler</button>`}`)).join("");
    // La pastille de l'onglet : seulement ce qui est nouveau (mon défi accepté, pas encore vu ; l'autre m'attend en ce moment),
    // pas un défi que je viens d'accepter moi-même.
    const nouveaux = rdvs.filter(d => salle?.duel.id !== d.id && ((d.j0 === uid && !defisVus.has(`${d.id}:ok`)) || lAutreAttend(d)));
    ctx.signaler("duels", { recus: recus.length, enCours: enCours.length, rdv: rdvs.length, rdvNouveaux: nouveaux.length });

    const actions = { refuser: id => serveur.repondre(id, false), annuler: id => serveur.annuler(id) };
    document.querySelectorAll("#viewDuel .joueur button").forEach(b => b.addEventListener("click", async () => {
      const id = b.closest(".joueur").dataset.id, a = b.dataset.a;
      if (a === "partager") return partager(b.dataset.code);
      if (a === "reprendre") { const d = enCours.find(x => x.id === id); return ctx.lancerDuel(d, joueurs.get(adversaireDe(d, uid))); }
      if (a === "rejoindre") { const d = rdvs.find(x => x.id === id); quittes.delete(id); return entrerSalle(d, joueurs.get(adversaireDe(d, uid))); }
      if (a === "repondre") { const d = [...recus, ...rdvs].find(x => x.id === id); if (d) montrerDefi(d, joueurs.get(adversaireDe(d, uid)), 0, creneaux.get(id)); return; }
      if (a === "programmer") {
        const d = [...recus, ...envoyes, ...rdvs].find(x => x.id === id), zone = document.querySelector(`#viewDuel .rdv[data-rdv="${id}"]`);
        if (!d || !zone) return;
        if (!zone.hidden) { zone.hidden = true; zone.innerHTML = ""; return; }
        return ouvrirPanneau(zone, { c: creneaux.get(id) || null, uid, adv: joueurs.get(adversaireDe(d, uid))?.pseudo || "ton adversaire",
          actions: { proposer: pl => serveur.proposerCreneauxDuel(id, pl), choisir: h => serveur.choisirCreneauDuel(id, h), decliner: () => serveur.declinerCreneauxDuel(id) },
          fini: m => { zone.hidden = true; zone.innerHTML = ""; dire(m); rafraichir(); } });
      }
      b.disabled = true;
      if (a === "accepter") {
        // Accepter, c'est entrer dans la salle d'attente (un match de tournoi, lui, commence tout de suite).
        const d0 = recus.find(x => x.id === id), adv = joueurs.get(d0.j0);
        try { const d = await serveur.repondre(id, true); dire(""); if (d.phase === "attente") entrerSalle(d, adv); else ctx.lancerDuel(d, adv); }
        catch (e) { dire(e.message, true); }
        return rafraichir();
      }
      if (a === "annuler" && id === salle?.duel.id) quitterSalle();
      try { await actions[a](id); dire(""); } catch (e) { dire(e.message, true); }
      rafraichir();
    }));
  }

  // ------------------------------------------------ la fenêtre « X te défie ! »
  // c : ses créneaux, si le défi est programmé (20 novembre, remarque du porteur du projet : « pour celui qui reçoit, c'est comme
  // un défi normal » : la fenêtre montre maintenant les créneaux proposés, à choisir tout de suite).
  function montrerDefi(duel, adv, autres, c = null) {
    const programme = !!c && c.statut === "propose" && c.propose_par !== uid, deja = !!duel.accepte_le;
    fenetre = { duel, adv, programme };
    defisVus.add(duel.id); ecrire("defisVus", [...defisVus].slice(-50));
    $("defiRecuTitre").textContent = `⚔️ ${adv.pseudo} te défie !`;
    $("defiRecuCorps").innerHTML = `<div class="joueur"><span class="mini">${avatarSVG(adv.avatar || {})}</span>
      <div style="min-width:0"><div class="jn">${esc(adv.drapeau || "")} ${nomComplet(adv)}</div><div class="jd">${FORMAT(duel)}</div>${duel.enjeu ? `<div class="jd enjeu">🎯 Enjeu : « ${esc(duel.enjeu)} »</div>` : ""}</div><span></span></div>
      ${autres > 0 ? `<p class="hint">Et ${autres} autre${autres > 1 ? "s" : ""} défi${autres > 1 ? "s" : ""} t'attend${autres > 1 ? "ent" : ""} dans Jouer › Défier un ami.</p>` : ""}
      ${programme ? `<div class="rdv rdv-reponse" id="defiRecuCreneaux"></div>`
        : `<p class="hint">En acceptant, tu entres dans la salle d'attente : le match démarre dès que vous êtes là tous les deux.</p>`}`;
    $("defiRecuAccepter").hidden = $("defiRecuRefuser").hidden = programme;
    if (programme) {
      $("defiRecuTitre").textContent = deja ? `📅 ${adv.pseudo} propose un autre horaire` : `📅 ${adv.pseudo} te propose un défi`;
      ouvrirPanneau($("defiRecuCreneaux"), { c, uid, adv: adv.pseudo, sansFermer: true,
        texteDecliner: deja ? "Décliner (annule le défi)" : "Décliner le défi", confirmerDecliner: `Décliner le défi de ${adv.pseudo} ?`,
        actions: { proposer: pl => serveur.proposerCreneauxDuel(duel.id, pl), choisir: h => serveur.choisirCreneauDuel(duel.id, h), decliner: () => serveur.declinerCreneauxDuel(duel.id) },
        fini: m => { fermerFenetre(); ctx.ouvrirOnglet("duel"); dire(m); rafraichir(); } });
    }
    $("defiRecuAccepter").textContent = duel.enjeu ? "Accepter le défi et l'enjeu" : "Accepter";
    $("defiRecuAccepter").disabled = $("defiRecuRefuser").disabled = false;
    $("defiRecuFenetre").hidden = false;
  }
  // L'autre est-il dans la salle d'attente en ce moment ?
  const lAutreAttend = d => { const t = d.j0 === uid ? d.rdv1 : d.rdv0; return !!t && Date.now() - Date.parse(t) < 30000; };
  // « X a accepté ton défi » ou « X t'attend » : rejoindre la salle d'attente.
  // heure : un défi programmé dont c'est l'heure (20 novembre).
  function proposerRdv(duel, adv, { heure = false } = {}) {
    fenetre = { duel, adv, mode: "rdv" };
    rdvProposes.set(duel.id, Date.now());
    if (duel.j0 === uid) { defisVus.add(`${duel.id}:ok`); ecrire("defisVus", [...defisVus].slice(-50)); }
    const attend = lAutreAttend(duel), elle = (adv.genre || adv.fiche?.genre) === "f";
    $("defiRecuTitre").textContent = attend ? `⏳ ${adv.pseudo} t'attend !` : heure ? "🏆 C'est l'heure de votre défi !" : `✅ ${adv.pseudo} a accepté ton défi !`;
    $("defiRecuCorps").innerHTML = `<div class="joueur"><span class="mini">${avatarSVG(adv.avatar || {})}</span>
      <div style="min-width:0"><div class="jn">${esc(adv.drapeau || "")} ${nomComplet(adv)}</div><div class="jd">${FORMAT(duel)}</div>${duel.enjeu ? `<div class="jd enjeu">🎯 Enjeu : « ${esc(duel.enjeu)} »</div>` : ""}</div><span></span></div>
      <p class="hint">${attend ? `${esc(adv.pseudo)} est dans la salle d'attente : rejoins-${elle ? "la" : "le"}, le match démarre aussitôt.`
        : `Rejoins la salle d'attente : ${esc(adv.pseudo)} sera prévenu${elle ? "e" : ""} que tu l'attends, et le match démarrera dès son arrivée.`}</p>`;
    $("defiRecuAccepter").textContent = "Rejoindre la salle d'attente";
    $("defiRecuRefuser").textContent = "Annuler le défi";
    $("defiRecuAccepter").disabled = $("defiRecuRefuser").disabled = false;
    $("defiRecuFenetre").hidden = false;
  }
  function fermerFenetre() { fenetre = null; $("defiRecuFenetre").hidden = true; $("defiRecuRefuser").textContent = "Refuser"; $("defiRecuAccepter").classList.remove("alt"); $("defiRecuAccepter").hidden = $("defiRecuRefuser").hidden = false; }
  $("defiRecuPlusTard").addEventListener("click", () => { if (fenetre?.mode === "rdv") quittes.add(fenetre.duel.id); fermerFenetre(); });
  $("defiRecuFenetre").addEventListener("click", e => { if (e.target.id === "defiRecuFenetre") fermerFenetre(); });
  $("defiRecuRefuser").addEventListener("click", async () => {
    const f = fenetre; if (!f) return;
    $("defiRecuRefuser").disabled = true;
    if (f.mode === "rdv" && !confirm(`Annuler le défi avec ${f.adv.pseudo} ?`)) { $("defiRecuRefuser").disabled = false; return; }
    try { await (f.mode === "rdv" ? serveur.annuler(f.duel.id) : serveur.repondre(f.duel.id, false)); } catch (e) { dire(e.message, true); }
    fermerFenetre(); rafraichir();
  });
  $("defiRecuAccepter").addEventListener("click", async () => {
    const f = fenetre; if (!f) return;
    $("defiRecuAccepter").disabled = true;
    if (f.mode === "rdv") { fermerFenetre(); quittes.delete(f.duel.id); ctx.ouvrirOnglet("duel"); entrerSalle(f.duel, f.adv); return; }
    try {
      const d = await serveur.repondre(f.duel.id, true);
      fermerFenetre();
      if (d.phase === "attente") { ctx.ouvrirOnglet("duel"); entrerSalle(d, f.adv); } else ctx.lancerDuel(d, f.adv);
    } catch (e) { fermerFenetre(); ctx.ouvrirOnglet("duel"); dire(e.message, true); }
    rafraichir();
  });

  // ------------------------------------------------ la salle d'attente (défi accepté, on attend l'autre)
  function entrerSalle(duel, adv) {
    if (!duel || !adv) return;
    if (salle?.duel.id === duel.id) return;
    quitterSalle();
    if (duel.j0 === uid) { defisVus.add(`${duel.id}:ok`); ecrire("defisVus", [...defisVus].slice(-50)); }   // vu : plus de pastille
    salle = { duel, adv, minuterie: setInterval(battre, 3000) };
    $("duelSalle").innerHTML = `<div class="joueur"><span class="mini">${avatarSVG(adv.avatar || {})}</span>
      <div style="min-width:0"><div class="jn">En attente de ${nomComplet(adv)}…</div><div class="jd">${FORMAT(duel)}</div>${duel.enjeu ? `<div class="jd enjeu">🎯 Enjeu : « ${esc(duel.enjeu)} »</div>` : ""}</div><span></span></div>`;
    $("duelSalleCard").hidden = false;
    battre();
    // Pas de notifications sur ce téléphone : on propose de les activer (pour être prévenu quand l'autre arrive).
    $("duelSalleNotif").hidden = true;
    etatNotifications().then(e => {
      if (salle?.duel.id !== duel.id || (e !== "inactif" && e !== "refuse")) return;
      $("duelSalleNotif").hidden = false;
      $("duelSalleNotifBtn").hidden = e !== "inactif";
      $("duelSalleNotifTexte").textContent = e === "inactif"
        ? `Active les notifications : si tu quittes la salle, tu seras prévenu quand ${adv.pseudo} arrive.`
        : "Les notifications sont bloquées pour HandSlam dans les réglages du téléphone : débloque-les pour être prévenu quand ton adversaire arrive.";
    }).catch(() => {});
  }
  $("duelSalleNotifBtn").addEventListener("click", async () => {
    $("duelSalleNotifBtn").disabled = true;
    try { const e = await activerNotifications(); if (e === "actif") { $("duelSalleNotif").hidden = true; dire("🔔 Notifications activées : tu seras prévenu quand on t'attend."); } }
    catch (err) { dire(err.message, true); }
    $("duelSalleNotifBtn").disabled = false;
  });
  function quitterSalle() {
    if (!salle) return;
    clearInterval(salle.minuterie);
    salle = null;
    $("duelSalleCard").hidden = true;
  }
  // Toutes les 3 secondes : « je suis là » ; le match démarre quand l'autre y est aussi.
  async function battre() {
    const s = salle; if (!s || document.hidden) return;
    let d;
    try { d = await serveur.rendezVous(s.duel.id); } catch (e) { if (salle === s) { quitterSalle(); dire(e.message, true); } return; }
    if (salle !== s) return;
    if (["presentation", "jeu", "entre_sets"].includes(d.phase)) { quitterSalle(); if (!ctx.duelEnCours()) ctx.lancerDuel(d, s.adv); return; }
    if (d.phase !== "attente") { quitterSalle(); dire(d.phase === "annule" ? `Le défi avec ${s.adv.pseudo} a été annulé.` : ""); rafraichir(); }
  }
  $("duelSalleQuitter").addEventListener("click", () => {
    if (salle) { quittes.add(salle.duel.id); dire(`Tu as quitté la salle d'attente. Le défi reste dans « Défis acceptés » : touche « Rejoindre » quand tu veux.`); }
    quitterSalle(); rafraichir();
  });

  // ------------------------------------------------ mes amis, sous la barre de recherche
  async function chargerAmis() {
    if (Date.now() - amisLus > 60000) {
      try { amis = parPresence((await mesAmis()).filter(a => a.statut === "amis")); amisLus = Date.now(); } catch { /* on garde l'ancienne liste */ }
    }
    renderAmis();
  }
  function renderAmis() {
    const cherche = $("inRecherche").value.trim().length > 0;
    $("duelAmisZone").hidden = !uid || !amis.length || cherche;
    $("duelAmis").innerHTML = amis.map(a => `<div class="joueur cliquable" data-id="${a.id}" role="button" tabindex="0">
      <span class="mini">${avatarSVG(a.avatar || {})}</span>
      <div style="min-width:0"><div class="jn">${esc(a.drapeau || "")} ${nomComplet(a)}${pointPresence(a)}</div><div class="jd">${textePresence(a)}Niveau ${a.classement}</div></div>
      <div class="actions">${defiesA.has(a.id) ? `<button class="petit alt" disabled>${texteDefie(a)}</button><button class="petit alt" data-a="annuler-defi">Annuler</button>` : `<button class="petit" data-a="defier">Défier</button>${nouveauteOuverte("creneaux") ? `<button class="petit alt" data-a="defier-programmer" title="Programmer un défi" aria-label="Programmer un défi">📅</button>` : ""}`}</div></div>`).join("");
  }
  $("duelAmis").addEventListener("click", async e => {
    const x = e.target.closest("button[data-a=annuler-defi]");
    if (x) {
      const a = amis.find(y => y.id === x.closest(".joueur").dataset.id);
      if (!a || !confirm(`Annuler ton défi à ${a.pseudo} ?`)) return;
      x.disabled = true;
      try { await annulerDefi(a.id); dire(`Défi à ${a.pseudo} annulé.`); } catch (err) { dire(err.message, true); x.disabled = false; }
      return;
    }
    const b = e.target.closest("button[data-a=defier], button[data-a=defier-programmer]");
    // Toucher un ami (ailleurs que sur le bouton) : notre face-à-face, avec l'historique de nos duels.
    if (!b) { const l = e.target.closest(".joueur"); if (l && !e.target.closest("button")) ctx.ouvrirAmi?.(l.dataset.id); return; }
    const a = amis.find(x => x.id === b.closest(".joueur").dataset.id); if (!a) return;
    b.disabled = true;
    if (await defier(a, { programmer: b.dataset.a === "defier-programmer" })) renderAmis(); else b.disabled = false;
  });

  // ------------------------------------------------ recherche
  $("inRecherche").addEventListener("input", () => {
    clearTimeout(recherche);
    const t = $("inRecherche").value.trim();
    renderAmis();   // la liste d'amis s'efface pendant une recherche
    if (t.replace(/#.*/, "").length < 2) { $("duelResultats").innerHTML = ""; return; }
    recherche = setTimeout(async () => {
      try {
        const res = await serveur.chercher(t);
        if ($("inRecherche").value.trim() !== t) return;
        // (27 décembre, demande du porteur du projet) toucher la ligne (ailleurs que sur un bouton) : la page de l'ami, sinon sa fiche
        $("duelResultats").innerHTML = res.length ? res.map(p => `<div class="joueur cliquable" data-id="${p.id}">
            <span class="mini">${avatarSVG(p.avatar || {})}</span>
            <div style="min-width:0"><div class="jn">${esc(p.drapeau)} ${nomComplet(p)}</div><div class="jd">Niveau ${p.niveau}</div></div>
            <div class="actions"><button class="petit alt" data-a="ami" aria-label="Ajouter en ami">Ami +</button><button class="petit" data-a="defier">Défier</button></div></div>`).join("")
          : `<p class="hint">Aucun joueur trouvé. Invite-le plutôt par un lien.</p>`;
        $("duelResultats").querySelectorAll(".joueur").forEach(l => l.addEventListener("click", e => {
          if (e.target.closest("button")) return;
          const p = res.find(x => x.id === l.dataset.id); if (p) ctx.ouvrirJoueur?.(p);
        }));
        $("duelResultats").querySelectorAll("button").forEach(b => b.addEventListener("click", async () => {
          const ligne = b.closest(".joueur"), p = res.find(x => x.id === ligne.dataset.id);
          b.disabled = true;
          if (b.dataset.a === "ami") {
            try { const r = await demanderAmi(p.id); b.textContent = r === "amis" ? "Amis ✓" : "Demandé ✓"; dire(r === "amis" ? `${p.pseudo} et toi êtes maintenant amis.` : `Demande d'ami envoyée à ${p.pseudo}#${p.numero}.`); }
            catch (e) { dire(e.message, true); b.disabled = false; }
            return;
          }
          if (!(await defier(p))) { b.disabled = false; return; }   // fenêtre fermée sans envoyer
          $("inRecherche").value = ""; $("duelResultats").innerHTML = ""; renderAmis();
        }));
      } catch (e) { dire(e.message, true); }
    }, 350);
  });

  // ------------------------------------------------ la fenêtre « Défier X » (la même partout : recherche, amis, cercles, face-à-face, lien)
  // Renvoie une promesse : le texte de confirmation une fois le défi envoyé, ou null si on ferme sans envoyer.
  let enCoursDefi = null;   // { p (null : défi par lien), resoudre }
  // programmer : « 📅 Programmer un défi » (20 novembre, demande du porteur du projet) : dans la fenêtre, le format et l'enjeu,
  // puis les créneaux, puis un seul envoi (le défi et ses créneaux).
  function defier(p, { programmer = false } = {}) {
    return new Promise(resoudre => {
      enCoursDefi?.resoudre(null);
      enCoursDefi = { p, resoudre, programmer: programmer && !!p && nouveauteOuverte("creneaux") };
      $("defiFenetreTitre").textContent = p ? `⚔️ Défier ${p.pseudo}` : "🔗 Défier par un lien";
      $("defiFenetreAdv").innerHTML = p
        ? `<div class="joueur"><span class="mini">${avatarSVG(p.avatar || {})}</span><div style="min-width:0"><div class="jn">${esc(p.drapeau || "")} ${nomComplet(p)}</div><div class="jd">Niveau ${p.classement ?? p.niveau ?? ""}</div></div><span></span></div>`
        : `<p class="hint">Choisis le format, puis envoie le lien (WhatsApp, SMS…) : le premier qui l'ouvre devient ton adversaire.</p>`;
      $("duelEnjeuZone").hidden = !p;
      $("defiEnvoyer").textContent = p ? "Envoyer le défi" : "Créer le lien et le partager";
      $("defiEnvoyer").disabled = false;
      // (20 novembre, demande du porteur du projet : sous « Envoyer le défi », « 📅 Programmer un défi » ouvre le choix des créneaux
      // dans la fenêtre ; on envoie ensuite le tout)
      $("defiProgrammer").hidden = !p || !nouveauteOuverte("creneaux");
      $("defiProgrammer").disabled = false;
      $("defiEnvoyer").hidden = false; $("defiCreneaux").hidden = true; $("defiCreneaux").innerHTML = "";
      $("defiFenetreMsg").textContent = ""; $("defiFenetreMsg").classList.remove("erreur");
      $("defiFenetre").hidden = false;
      if (enCoursDefi.programmer) programmerDansFenetre();
    });
  }
  // Le choix des créneaux dans la fenêtre « Défier » : un seul envoi crée le défi, puis lui envoie les créneaux.
  function programmerDansFenetre() {
    const e = enCoursDefi; if (!e?.p) return;
    $("defiEnvoyer").hidden = true; $("defiProgrammer").hidden = true;
    ouvrirPanneau($("defiCreneaux"), { c: null, uid, adv: e.p.pseudo, texteEnvoyer: "📅 Envoyer le défi programmé", texteFermer: "Sans créneaux",
      actions: { proposer: async plages => {
        // (si les créneaux ont échoué après l'envoi du défi, on ne renvoie pas un second défi)
        if (!e.duelId) { e.texte = await envoyerDefi(e.p); e.duelId = defiesA.get(e.p.id); }
        await serveur.proposerCreneauxDuel(e.duelId, plages);
      } },
      fini: () => { const t = `${e.texte || ""} Tes créneaux lui sont envoyés : il choisira l'heure.`.trim(); fermerDefi(t); dire(t); rafraichir(); },
      fermer: () => { $("defiEnvoyer").hidden = false; $("defiProgrammer").hidden = false; } });
  }
  const fermerDefi = (resultat = null) => { const e = enCoursDefi; enCoursDefi = null; $("defiFenetre").hidden = true; e?.resoudre(resultat); };
  $("defiAnnuler").addEventListener("click", () => fermerDefi());
  $("defiFenetre").addEventListener("click", e => { if (e.target.id === "defiFenetre") fermerDefi(); });
  $("defiProgrammer").addEventListener("click", () => programmerDansFenetre());
  $("defiEnvoyer").addEventListener("click", async () => {
    const e = enCoursDefi; if (!e) return;
    $("defiEnvoyer").disabled = true;
    try {
      if (e.p) { const texte = await envoyerDefi(e.p); fermerDefi(texte); }
      else {
        const d = await serveur.creer(null, format.len, format.win, format.classe, format.mise);
        fermerDefi("lien"); await partager(d.code); rafraichir();
      }
    } catch (err) {
      $("defiFenetreMsg").textContent = err.message; $("defiFenetreMsg").classList.add("erreur");
      $("defiEnvoyer").disabled = false; $("defiProgrammer").disabled = false;
    }
  });

  async function envoyerDefi(p) {
    const enjeu = enjeuChoisi();
    const d = await serveur.creer(p.id, format.len, format.win, format.classe, format.mise, enjeu);
    defiesA.set(p.id, d?.id ?? null);
    if (enjeu) viderEnjeu();
    const texte = `Défi ${format.classe && !formatCourt(format.len, format.win) ? "officiel" : "amical"}${format.mise ? ` avec une mise de ${format.mise} jetons` : ""}${enjeu ? ` et l'enjeu « ${enjeu} »` : ""} envoyé à ${p.pseudo}#${p.numero} ! Il apparaîtra en haut de son menu « Jouer ». Quand ${p.genre === "f" ? "elle" : "il"} l'acceptera, tu seras prévenu : le match démarrera dès que vous serez là tous les deux.`;
    dire(texte); rafraichir();
    return texte;
  }

  // ------------------------------------------------ défi par lien
  async function partager(code) {
    const url = lienDefi(base(), code);
    const texte = "Je te défie sur HandSlam, le Pierre-Feuille-Ciseaux en sets de 11 ! Clique pour relever le défi :";
    try {
      if (navigator.share) { await navigator.share({ title: "Défi HandSlam", text: texte, url }); return; }
    } catch (e) { if (e && e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(url); dire("Lien copié ! Colle-le dans WhatsApp ou un SMS."); }
    catch { dire(""); }
    $("duelMsg").insertAdjacentHTML("beforeend", `<span class="lien-partage">${esc(url)}</span>`);
  }
  $("duelLien").addEventListener("click", () => defier(null));

  // Arrivée par un lien « ?duel=CODE » : on garde le code jusqu'à ce que le joueur soit connecté.
  const codeLien = codeDepuisAdresse(location.search);
  if (codeLien) {
    ecrire("duelLien", codeLien);   // (l'adresse garde « ?duel=… » : le lien de connexion par e-mail le conserve)
    ctx.ouvrirOnglet("duel");
    // (27 décembre, demande du porteur du projet : « il faut tout simplifier ») il choisit un pseudo et joue tout de suite, sans
    // e-mail ; « J'ai déjà un compte » reste possible.
    // (31 décembre, demande du porteur du projet) d'abord « As-tu déjà un compte ? », pour ne pas s'en créer un second par erreur
    $("duelHorsTexte").innerHTML = "<b>Tu as été défié !</b>";
    $("duelQuestion").hidden = false;
    $("duelVersCompte").hidden = true;
    $("inPseudoInvite").value = ctx.lireP?.().pseudo || "";
  }
  $("duelNouveau").addEventListener("click", () => {
    $("duelQuestion").hidden = true; $("duelInvite").hidden = false;
    $("duelHorsTexte").innerHTML = "<b>Tu as été défié !</b> Choisis ton pseudo et relève le défi tout de suite.";
    $("inPseudoInvite").focus();
  });
  $("duelDejaCompte").addEventListener("click", () => ctx.ouvrirOnglet("profile"));
  $("duelSansCompte").addEventListener("click", async () => {
    const b = $("duelSansCompte"); if (b.disabled) return;
    b.disabled = true; $("duelInviteMsg").textContent = "";
    try { await ctx.compte.jouerSansCompte($("inPseudoInvite").value); }
    catch (e) { $("duelInviteMsg").textContent = e.message; }
    finally { b.disabled = false; }
  });
  async function rejoindreLienEnAttente() {
    const code = lire("duelLien", null);
    if (!code || !uid) return;
    ecrire("duelLien", null);
    if (codeDepuisAdresse(location.search)) history.replaceState(null, "", location.pathname + location.hash);
    try {
      const d = await serveur.rejoindre(code);
      if (d.phase === "attente" && !d.accepte_le) { dire("C'est ton propre lien : envoie-le à un ami !"); ctx.ouvrirOnglet("duel"); return; }
      const [p] = await serveur.profils([adversaireDe(d, uid)]);
      if (d.phase === "attente") { ctx.ouvrirOnglet("duel"); entrerSalle(d, p); rafraichir(); return; }
      ctx.lancerDuel(d, p);
    } catch (e) { ctx.ouvrirOnglet("duel"); dire(e.message, true); }
  }

  // ------------------------------------------------ visibilité dans la recherche
  $("duelVisible").addEventListener("change", async e => {
    try { await serveur.changerVisibilite(uid, e.target.checked); dire(e.target.checked ? "Tu apparais dans la recherche." : "Tu n'apparais plus dans la recherche."); }
    catch (err) { e.target.checked = !e.target.checked; dire(err.message, true); }
  });

  surSession(ctx.compte.session());
  // Annuler mon défi en attente à un joueur (« Annuler », à côté de « Défié ✓ » dans Mes amis).
  async function annulerDefi(id) {
    if (!defiesA.get(id)) await rafraichir();
    const duel = defiesA.get(id); if (!duel) return;
    await serveur.annuler(duel); defiesA.delete(id); rafraichir();
  }
  // (21 novembre, demande du porteur du projet) Le défi programmé que j'ai envoyé à ce joueur : « 📅 Défi programmé envoyé · demain à
  // 22 h 15 » (ou l'heure fixée), ou "" si ce n'est pas un défi programmé.
  function texteDefiProgramme(id) {
    const c = creneauxDe.get(defiesA.get(id)); if (!c) return "";
    if (c.statut === "fixe" && c.rdv) return `📅 Défi programmé · ${texteRdv(c.rdv)}`;
    if (c.statut === "propose" && c.propose_par === uid) return `📅 Défi programmé envoyé · ${c.plages.length === 1 ? textePlage(c.plages[0]) : `${c.plages.length} créneaux`}`;
    if (c.statut === "propose") return "📅 Défi programmé : il te propose un horaire";
    return "";
  }
  return { rafraichir, defier, annulerDefi, uid: () => uid, dejaDefie: id => defiesA.has(id), texteDefiProgramme };
}
