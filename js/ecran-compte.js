// Carte « Mon compte » de la fiche joueur : connexion par lien (ou code) reçu par e-mail,
// choix du pseudo, sauvegarde automatique de la fiche en ligne, déconnexion, suppression.
import * as compte from "./compte.js";
import { choisirFiche, pseudoValide, pseudoComplet } from "./synchro.js";
import { lire, ecrire } from "./stockage.js";
import { t as tr } from "./langue.js";

const $ = id => document.getElementById(id);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const heure = d => d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

// ctx : { lireP(), remplacerP(fiche), sauverLocal(), rafraichir(), ouvrirFiche() }
export function installerCompte(ctx) {
  let session = null, email = lire("compteEmail", ""), minuterie = 0, occupe = false, choisi = false, comparee = false, ajout = false;   // (ajout : l'e-mail ajouté à un compte invité)   // (comparee : fiche du téléphone comparée avec celle en ligne)
  // Qui veut savoir quand on est connecté (avec une fiche en ligne) ou déconnecté : l'écran des duels.
  const auditeurs = [];
  const prevenir = () => auditeurs.forEach(f => { try { f(session); } catch { /* rien */ } });

  // (27 décembre) « invite » : un compte invité (sans e-mail) ; on lui propose d'ajouter son e-mail, avec le même formulaire.
  const texteHors = $("compteHorsTexte").innerHTML;
  const montrer = etat => {
    for (const [id, e] of [["compteHors", "hors"], ["compteCode", "code"], ["comptePseudo", "pseudo"], ["compteOn", "on"]]) $(id).hidden = etat !== e && !(id === "compteHors" && etat === "invite");
    if (etat === "invite") $("compteHorsTexte").textContent = tr("Tu joues sans compte, sous le pseudo {nom}. Ajoute ton e-mail pour garder ta fiche et la retrouver sur n'importe quel téléphone. Pas de mot de passe : tu reçois un code par e-mail.", { nom: pseudoComplet(ctx.lireP()) });
    else if (etat === "hors") $("compteHorsTexte").innerHTML = texteHors;
    $("supprimerCompte").hidden = etat !== "on";
    $("infoConnexion").hidden = etat === "on";
    // Dans « Ma fiche », le bloc reste ouvert tant qu'on n'est pas connecté (créer son compte), replié ensuite.
    $("cCompte").open = etat !== "on";
    $("compteResume").textContent = etat === "on" ? "" : etat === "invite" ? tr("Sans e-mail : ajoute-le pour garder ta fiche") : tr("Pas encore de compte : sauvegarde ta fiche, c'est gratuit");
  };
  const dire = (t, erreur = false) => { $("compteMsg").textContent = t; $("compteMsg").classList.toggle("erreur", erreur); };
  const attendre = async (bouton, f) => {
    if (occupe) return; occupe = true; bouton.disabled = true; dire("");
    try { await f(); } catch (e) { dire(e.message, true); } finally { occupe = false; bouton.disabled = false; }
  };

  function afficherConnecte() {
    const P = ctx.lireP();
    $("compteNom").textContent = `✅ Connecté : ${pseudoComplet(P)}`;
    $("compteEmailAff").textContent = session?.user?.email || "";
    if (compte.estInvite(session)) { montrer("invite"); return; }
    montrer("on");
    $("compteResume").textContent = `✅ ${pseudoComplet(P)}`;
  }

  // Envoie la fiche du téléphone en ligne.
  // (21 décembre, fiche du porteur du projet retombée à 4 matchs) On n'envoie la fiche qu'après avoir comparé avec celle en
  // ligne (apresConnexion) : si la lecture avait échoué au démarrage (réseau), on la refait d'abord, au lieu d'écraser la fiche
  // en ligne par celle du téléphone (peut-être presque vide).
  async function envoyer() {
    if (!session) return;
    if (!comparee) {
      try { await apresConnexion(session); }
      catch (e) { ecrire("synchroEnAttente", true); $("compteEtat").textContent = `⏳ ${e.message} Ta fiche sera sauvegardée dès que possible.`; }
      return;
    }
    const P = ctx.lireP();
    if (!pseudoValide(P.pseudo)) { $("compteEtat").textContent = "⚠️ Pseudo invalide (2 à 16 caractères, sans « # ») : ta fiche n'est pas sauvegardée en ligne."; return; }
    try {
      const ligne = await compte.enregistrerFiche(P, session.user.id);
      const Q = ctx.lireP(); Q.pseudo = ligne.pseudo; Q.numero = ligne.numero; Q.pseudoLibre = !!ligne.pseudo_libre; ctx.sauverLocal(); ctx.rafraichir();
      ecrire("synchroEnAttente", false);
      $("compteEtat").textContent = `☁️ Fiche sauvegardée en ligne à ${heure(new Date())}.`;
      afficherConnecte();
    } catch (e) {
      ecrire("synchroEnAttente", true);
      $("compteEtat").textContent = `⏳ ${e.message} Ta fiche sera sauvegardée dès que possible.`;
    }
  }
  const planifier = () => { if (!session) return; clearTimeout(minuterie); minuterie = setTimeout(envoyer, 1500); };

  // Juste après la connexion : on choisit la fiche à garder, puis on synchronise.
  async function apresConnexion(s) {
    session = s; comparee = false;
    // (12 décembre, remarque du porteur du projet : un nouveau compte créé sur le même téléphone reprenait les stats de l'ancien)
    // Le téléphone retient à quel compte appartient sa fiche (« ficheDe ») : si l'on se connecte avec un autre compte, on repart
    // d'une fiche neuve (celle de ce compte en ligne est chargée juste après, s'il en a une). Une fiche jouée sans compte, elle,
    // part toujours sur le premier compte créé.
    const proprio = lire("ficheDe", null), autre = !!proprio && proprio !== s.user.id;
    const ligne = await compte.lireFiche(s.user.id);
    if (autre && !ligne) ctx.remplacerP(ctx.ficheNeuve());   // (sans pseudo : rien n'est envoyé avant le choix du pseudo)
    ecrire("ficheDe", s.user.id);
    // Pas encore de fiche en ligne : on choisit (ou on confirme) son pseudo, définitif ensuite (étape 70).
    if (!ligne && !choisi) { $("inPseudoCompte").value = ctx.lireP().pseudo || ""; montrer("pseudo"); $("inPseudoCompte").focus(); return; }
    choisi = false;
    const choix = choisirFiche(autre ? ctx.ficheNeuve() : ctx.lireP(), ligne);
    ctx.remplacerP(choix.fiche);
    comparee = true;
    afficherConnecte();
    // (27 décembre) une fiche toute neuve est d'abord créée en ligne : le serveur refuse un duel à qui n'a pas encore de fiche
    if (!ligne && choix.envoyer) { await envoyer(); prevenir(); return; }
    prevenir();   // les écrans en ligne (partie rapide, duels…) n'attendent pas l'envoi de la fiche
    if (choix.envoyer) await envoyer();
    else $("compteEtat").textContent = "☁️ Fiche en ligne retrouvée et chargée sur ce téléphone.";
  }

  $("btnCode").addEventListener("click", () => attendre($("btnCode"), async () => {
    const e = $("inEmail").value.trim().toLowerCase();
    if (!EMAIL.test(e)) throw new Error("Cette adresse e-mail ne semble pas valide.");
    ajout = false;
    if (compte.estInvite(session)) {   // (un compte invité : on lui ajoute l'e-mail, il garde sa fiche)
      try { await compte.ajouterEmail(e); ajout = true; }
      catch (err) {
        if (err.message !== "DEJA_UN_COMPTE") throw err;
        if (!confirm(tr("Cette adresse a déjà un compte HandSlam. Te connecter à ce compte ? Sa fiche remplacera celle de ton compte sans e-mail."))) return;
      }
    }
    if (!ajout) await compte.envoyerCode(e);
    email = e; ecrire("compteEmail", e);
    $("codeInfo").innerHTML = `E-mail envoyé à <b>${e.replace(/[<>&"]/g, "")}</b> (regarde aussi les indésirables ; il peut mettre une minute à arriver). <b>Tape ici le code qu'il contient</b> : c'est le plus sûr, surtout si HandSlam est installé sur ton écran d'accueil. Tu peux aussi toucher le lien de l'e-mail.`;
    $("inCode").value = ""; montrer("code"); $("inCode").focus();
  }));
  $("btnValider").addEventListener("click", () => attendre($("btnValider"), async () => {
    const code = $("inCode").value.replace(/\D/g, "");
    if (code.length < 6) throw new Error("Le code contient 6 chiffres (parfois 8).");
    if (ajout) {
      session = await compte.validerCodeAjout(email, code); ajout = false;
      afficherConnecte(); prevenir(); dire(tr("E-mail ajouté : ta fiche est gardée."));
      return;
    }
    await apresConnexion(await compte.validerCode(email, code));
  }));
  $("inCode").addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 8); });
  $("btnRenvoyer").addEventListener("click", () => attendre($("btnRenvoyer"), async () => {
    await (ajout ? compte.ajouterEmail(email) : compte.envoyerCode(email)); dire("Nouvel e-mail envoyé.");
  }));
  $("btnAutreEmail").addEventListener("click", () => { dire(""); ajout = false; montrer(compte.estInvite(session) ? "invite" : "hors"); $("inEmail").focus(); });
  $("btnCreer").addEventListener("click", () => attendre($("btnCreer"), async () => {
    const p = $("inPseudoCompte").value.trim();
    if (!pseudoValide(p)) throw new Error("Choisis un pseudo de 2 à 16 caractères, sans « # ».");
    if (!confirm(`Ton pseudo sera « ${p} », pour toujours : il ne pourra plus être changé. On continue ?`)) return;
    const P = ctx.lireP(); P.pseudo = p; ctx.sauverLocal(); $("inPseudo").value = p;
    choisi = true;
    await apresConnexion(session);
  }));
  $("btnDeco").addEventListener("click", () => attendre($("btnDeco"), async () => {
    if (!confirm("Te déconnecter ? Ta fiche reste sur ce téléphone et en ligne.")) return;
    await compte.deconnecter().catch(() => {});
    session = null; delete ctx.lireP().numero; ctx.sauverLocal(); ctx.remplacerP(ctx.lireP());
    montrer("hors"); dire("Déconnecté."); prevenir();
  }));
  $("supprimerCompte").addEventListener("click", () => attendre($("supprimerCompte"), async () => {
    if (!confirm("Supprimer définitivement ton compte et ta fiche en ligne ?\n\nTa fiche restera seulement sur ce téléphone.")) return;
    await compte.supprimerCompte();
    ecrire("ficheDe", null);   // (la fiche reste sur le téléphone, sans compte : elle partira sur le prochain compte créé)
    session = null; delete ctx.lireP().numero; ctx.sauverLocal(); ctx.remplacerP(ctx.lireP());
    montrer("hors"); dire("Ton compte a été supprimé."); prevenir();
  }));
  window.addEventListener("online", () => { if (lire("synchroEnAttente", false)) envoyer(); });

  // Au démarrage : reprendre la session si le joueur était connecté.
  $("inEmail").value = email;
  montrer("hors");
  const retour = compte.retourDeLien();
  if (retour) ctx.ouvrirFiche();
  if (retour && !retour.ok) dire(retour.message, true);
  compte.sessionActuelle().then(async s => {
    if (typeof history !== "undefined" && location.hash) history.replaceState(null, "", location.pathname + location.search);
    if (!s) { if (retour?.ok) dire("La connexion n'a pas abouti. Redemande un e-mail de connexion.", true); prevenir(); return; }
    if (retour?.ok) dire("Connexion réussie !");
    try { await apresConnexion(s); } catch (e) { session = s; afficherConnecte(); $("compteEtat").textContent = `⏳ ${e.message}`; prevenir(); }
  }).catch(() => prevenir());   // (sans réseau : les écrans en ligne proposent de se connecter)
  compte.surChangement(s => { if (!s && session) { session = null; montrer("hors"); prevenir(); } });

  // (27 décembre) Relever un défi tout de suite : un compte invité, avec ce pseudo (définitif, comme pour un compte avec e-mail).
  async function jouerSansCompte(p) {
    p = String(p || "").trim();
    if (!pseudoValide(p)) throw new Error(tr("Choisis un pseudo de 2 à 16 caractères, sans « # »."));
    const s = await compte.jouerSansCompte();
    const P = ctx.lireP(); P.pseudo = p; ctx.sauverLocal(); $("inPseudo").value = p;
    choisi = true;
    await apresConnexion(s);
  }

  return { jouerSansCompte, invite: () => compte.estInvite(session), planifier, connecte: () => !!session, session: () => session, surConnexion: f => auditeurs.push(f) };
}
