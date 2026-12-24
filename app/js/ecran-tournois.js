// Tournois en ligne (menu Jouer › Tournois, ou page d'un cercle) : liste, création, inscriptions,
// tableau à élimination directe ou championnat du cercle (chacun contre tous, classement), et « Jouer mon match ».
import * as social from "./social-serveur.js";
import { avatarSVG } from "./avatar.js";
import { blasonSVG } from "./social-logique.js";
import { texteFormat, POINTS_PAR_SET } from "./regles.js";
import { formatCourt } from "./duel-logique.js";
import { nomTour, monTour, DUREES, texteDuree, texteReste, texteFin, monMatch, attente, tableau, resume, lienTournoi, codeTournoiDepuisAdresse,
  mesMatchsRestants, MAX_CHAMPIONNAT, JOURS_MIN, JOURS_MAX, matchsParJoueur, texteDureeChampionnat, dernierDuClassement, texteDepart,
  textePlayoffs, phaseChampionnat, tableauFinal, quiSyColle, LETTRES_POULES, ETATS_INVITE, invitable, texteInvitation } from "./tournoi-logique.js";
import { ouvert as nouveauteOuverte } from "./nouveautes.js";
import { calculerRecords, htmlRecords } from "./records-cercle.js";
import { SUGGESTIONS, erreurEnjeu, nettoyerEnjeu, annonceEnjeu } from "./enjeux.js";
import { texteDepart as texteDepartProgramme } from "./programmes-logique.js";
import { monResultat, texteJetons } from "./jetons-logique.js";
import { lire, ecrire } from "./stockage.js";
import { estFiac } from "./profil.js";
import { MODES, changerMode, finDe, ouvrirPanneau } from "./creneaux-ui.js";
import { jour as jourRdv, textePlage, texteRdv, joursPossibles, HEURES, texteHeure, plage, plagesRapides, heuresDansPlage, etatRdv, forfaitPossible } from "./creneaux.js";
import { enAnglais, t as tr } from "./langue.js";

const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const nomComplet = p => `${esc(p.pseudo)}<small>#${p.numero}</small>`;

// ctx : { uid(), montrer(vue), retour(), lancerDuel(duel, profilAdversaire), profils(ids), apresChangement() }
export function installerTournois(ctx) {
  let ouvert = null, detail = null, decalage = 0, minuterie = 0, cercleForm = null;
  const dire = (t, erreur = false, id = "tourMsg") => {
    $(id).textContent = t; $(id).classList.toggle("erreur", erreur);
    if (t) $(id).scrollIntoView({ block: "nearest", behavior: "smooth" });
  };
  const base = () => location.origin + location.pathname;

  // ------------------------------------------------ une liste de tournois (mes tournois, tournois d'un cercle)
  // Mes résultats dans les tournois terminés (place et gain), gardés sur le téléphone : un tournoi fini ne change plus.
  const resultats = () => lire("resultatsTournois") || {};
  function retenirResultat(id, res) {
    const r = resultats(); r[id] = { place: res.place, rang: res.rang, gain: res.gain };
    const ids = Object.keys(r); if (ids.length > 60) delete r[ids[0]];   // (les plus anciens s'en vont)
    ecrire("resultatsTournois", r);
  }
  const texteResultat = r => (r ? `${r.rang === 1 ? "🏆 Vainqueur" : `🏁 ${r.place}`}${r.gain > 0 ? ` · 🪙 +${texteJetons(r.gain)}` : ""}` : "");
  const aCalculer = t => t.phase === "termine" && t.inscrit && t.mode !== "championnat";

  function liste(el, tournois) {
    const r = resultats();
    el.innerHTML = tournois.map(t => `<div class="joueur cliquable${t.a_jouer ? " a-jouer" : ""}" data-tournoi="${t.id}" role="button" tabindex="0">
      <span class="mini">${t.cercle ? blasonSVG(t.cercle.blason) : '<span class="trophee">🏆</span>'}</span>
      <div style="min-width:0"><div class="jn">${esc(t.nom)}</div><div class="jd">${esc(resume(t))}${t.cercle ? ` · ${esc(t.cercle.nom)}` : ""}</div>
        ${aCalculer(t) ? `<div class="jd t-gain" data-resultat="${t.id}">${texteResultat(r[t.id])}</div>` : ""}</div>
      <div class="actions"><button class="petit ${t.a_jouer ? "" : "alt"}" data-a="voir">${t.a_jouer ? "Jouer" : "Voir"}</button></div></div>`).join("");
    completerResultats(el, tournois.filter(t => aCalculer(t) && !r[t.id]).slice(0, 6));
  }
  // Les résultats pas encore connus : on ouvre ces tournois en arrière-plan (6 au plus à la fois), et on complète la liste.
  let enCalcul = false;
  async function completerResultats(el, aFaire) {
    if (enCalcul || !aFaire.length) return;
    enCalcul = true;
    try {
      for (const t of aFaire) {
        let d; try { d = await social.voirTournoi(t.id); } catch { continue; }
        const res = monResultat(d, ctx.uid()); if (!res) continue;
        retenirResultat(t.id, res);
        const ligne = el.querySelector(`[data-resultat="${t.id}"]`); if (ligne) ligne.textContent = texteResultat(res);
      }
    } finally { enCalcul = false; }
  }
  const ouvrirDepuisListe = e => { const l = e.target.closest("[data-tournoi]"); if (l && (e.type === "click" || e.key === "Enter")) ouvrir(l.dataset.tournoi); };
  ["socTournois", "cTournois"].forEach(z => { $(z).addEventListener("click", ouvrirDepuisListe); $(z).addEventListener("keydown", ouvrirDepuisListe); });

  // ------------------------------------------------ créer un tournoi
  const form = { len: 11, win: 2, duree: 60, type: "libre", ar: 0, jours: 7, joursPo: 2, hebdo: 0,
    poules: 1, po: 0, garder: 1, koLen: null, koWin: null, finLen: null, finWin: null };   // (poules et playoffs : étape 66)
  const avecPoules = () => champ() && nouveauteOuverte("poules");
  const avecPlayoffs = () => avecPoules() && (form.poules > 1 || !!form.po);
  const SETS = [[1, "1 set"], [2, "2 sets gagnants"], [3, "3 sets gagnants"]];
  const segLen = (v) => POINTS_PAR_SET.map(x => `<button data-v="${x}" aria-pressed="${x === v}">${x}</button>`).join("");
  const segWin = (v) => SETS.map(([x, l]) => `<button data-v="${x}" aria-pressed="${x === v}">${l}</button>`).join("");
  const champ = () => !!cercleForm && form.type === "championnat";
  // (21 décembre, anglais) l'aide sous le formulaire, écrite directement en anglais (une longue phrase assemblée)
  function aideEnAnglais(ch, pl, hebdo) {
    const d = m => tr(texteDureeChampionnat(m));
    const format = `${tr(texteFormat({ pointsParSet: form.len, setsGagnants: form.win }))}. `
      + (formatCourt(form.len, form.win) ? "Short format: the matches will be friendly (no effect on the official level). " : "The matches will count for the official level. ");
    if (!ch) return format + `Each round lasts ${tr(texteDuree(form.duree))}: both players play their match whenever they like during that time.` + (form.duree <= 15 ? " Ideal when everyone is around." : "");
    return format + `Everyone plays everyone${form.ar ? " twice (home and away)" : ""}, whenever they like ${hebdo
        ? "from Monday 12:00 to Sunday 22:00. Each week, a new edition starts again with the same players (anyone can drop out until Monday noon): "
        : `over ${pl ? `the ${d(form.jours * 1440)} of the group stage` : d(form.jours * 1440)}: `}`
      + (pl && form.poules > 1 ? `in ${form.poules} groups (everyone plays everyone in their group), made up by level. From ${3 * form.poules} to ${MAX_CHAMPIONNAT * form.poules} players. `
        : `with 6 players, ${matchsParJoueur(6, form.ar)} matches each. From 3 to ${MAX_CHAMPIONNAT} players. `) + "Win: 2 points. "
      + "A match not played by the end goes to whoever tried to play it, and is lost for both if nobody tried."
      + (pl ? ` Playoffs ${hebdo ? "(the last third of the time)" : `right after, over ${d(form.joursPo * 1440)} split between the rounds (at least 12 h each); total length: ${d((form.jours + form.joursPo) * 1440)}`}: ${form.poules > 1 ? tr(textePlayoffs(form.poules * 4, form.poules))
          + (form.poules === 2 ? " (the top 4 go to quarter-finals from 5 players per group)" : "")
          : "a final with 3 players, semi-finals with 4 or 5, Top 14 style from 6"}. An unplayed playoff match: whoever tried to play goes through, otherwise the better-ranked player of the season. `
          + (hebdo ? "With quarter-finals or play-off rounds: every 2 weeks. " : "") + "The champion: the winner of the final."
          + ($("tnEnjeuOn").checked ? " With a dare: the bottom players play the last-place play-off, and the loser has to do it." : "") : "");
  }
  function renderForm() {
    const ch = champ();
    $("tnTypeBox").hidden = !cercleForm; $("tnFormuleBox").hidden = !ch; $("tnEnjeuZone").hidden = !ch;
    $("tnType").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === form.type));
    $("tnFormule").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.v === form.ar));
    $("tnRepet").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.v === form.hebdo));
    const hebdo = ch && !!form.hebdo;   // chaque semaine : la durée est fixe (du lundi 12 h au dimanche 22 h)
    $("tnDureeLbl").hidden = hebdo; $("tnDuree").hidden = hebdo;
    // (21 novembre, étape 87) l'organisateur choisit les durées, en jours entiers : les poules (ou tout le championnat) et les playoffs
    $("tnPoDureeLbl").hidden = $("tnPoDuree").hidden = hebdo || !(ch && avecPlayoffs());
    $("tnLen").innerHTML = segLen(form.len);
    $("tnWin").innerHTML = segWin(form.win);
    // Poules et playoffs (étape 66) : sur la version de test d'abord (nouveautes.js : « poules »).
    const pl = avecPlayoffs();
    $("tnPoulesZone").hidden = !avecPoules();
    if (avecPoules() && form.poules > 1) form.ar = 0;   // avec des poules : aller simple
    $("tnFormule").hidden = $("tnFormuleLbl").hidden = avecPoules() && form.poules > 1;
    $("tnPoules").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.v === form.poules));
    $("tnPlayoffsBox").hidden = form.poules > 1;   // avec des poules, les playoffs sont obligatoires
    $("tnPlayoffs").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.v === form.po));
    $("tnGarderBox").hidden = !(avecPoules() && form.poules > 1 && form.hebdo);
    $("tnGarder").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.v === form.garder));
    $("tnKoBox").hidden = !pl;
    $("tnLenLbl").textContent = pl ? (form.poules > 1 ? "Poules : points par set" : "Saison : points par set") : "Points par set";
    $("tnWinLbl").textContent = pl ? (form.poules > 1 ? "Poules : format des matchs" : "Saison : format des matchs") : "Format des matchs";
    if (pl) {   // (pré-remplis avec la phase d'avant)
      const kl = form.koLen ?? form.len, kw = form.koWin ?? form.win;
      $("tnKoLen").innerHTML = segLen(kl); $("tnKoWin").innerHTML = segWin(kw);
      $("tnFinLen").innerHTML = segLen(form.finLen ?? kl); $("tnFinWin").innerHTML = segWin(form.finWin ?? kw);
    }
    $("tnDureeLbl").textContent = ch ? (pl ? "Phase de poules" : "Durée du championnat") : "Durée de chaque tour";
    const pas = (n, cle) => `<button data-pas="-1" data-cle="${cle}" aria-label="Un jour de moins"${n <= JOURS_MIN ? " disabled" : ""}>−</button>`
      + `<button aria-pressed="true" tabindex="-1">${n} jour${n > 1 ? "s" : ""}</button><button data-pas="1" data-cle="${cle}" aria-label="Un jour de plus"${n >= JOURS_MAX ? " disabled" : ""}>+</button>`;
    $("tnDuree").innerHTML = ch ? pas(form.jours, "jours") : DUREES.map(([v, l]) => `<button data-v="${v}" aria-pressed="${v === form.duree}">${l}</button>`).join("");
    $("tnPoDuree").innerHTML = pas(form.joursPo, "joursPo");
    $("inTNom").placeholder = ch ? "Ex. Le championnat de la semaine" : "Ex. L'Open de la Famille";
    $("tnCreer").textContent = ch ? "Créer le championnat" : "Créer le tournoi";
    $("tnNomLbl").textContent = ch ? "Nom du championnat" : "Nom du tournoi";
    const format = `${texteFormat({ pointsParSet: form.len, setsGagnants: form.win })}. `
      + (formatCourt(form.len, form.win) ? "Format court : les matchs seront amicaux (sans effet sur le niveau officiel). " : "Les matchs compteront pour le niveau officiel. ");
    $("tnHint").textContent = enAnglais ? aideEnAnglais(ch, pl, hebdo) : ch
      ? format + `Chacun joue contre tous${form.ar ? " deux fois (aller-retour)" : ""}, quand il veut ${hebdo
          ? "du lundi 12 h au dimanche 22 h. Chaque semaine, une nouvelle édition repart avec les mêmes joueurs (chacun peut se désinscrire jusqu'au lundi midi) : "
          : `pendant ${pl ? `les ${texteDureeChampionnat(form.jours * 1440)} de la phase de poules` : texteDureeChampionnat(form.jours * 1440)} : `}`
        + (pl && form.poules > 1 ? `En ${form.poules} poules (chacun contre tous dans sa poule), composées par niveau. De ${3 * form.poules} à ${MAX_CHAMPIONNAT * form.poules} joueurs. `
          : `à 6 joueurs, ${matchsParJoueur(6, form.ar)} matchs chacun. De 3 à ${MAX_CHAMPIONNAT} joueurs. `) + "Victoire : 2 points. "
        + "Un match pas joué à la fin est gagné par celui qui a essayé de le jouer, perdu pour les deux si personne n'a essayé."
        + (pl ? ` Playoffs ${hebdo ? "(le dernier tiers du temps)" : `juste après, pendant ${texteDureeChampionnat(form.joursPo * 1440)} partagés entre les tours (12 h au moins chacun) ; durée totale : ${texteDureeChampionnat((form.jours + form.joursPo) * 1440)}`} : ${form.poules > 1 ? textePlayoffs(form.poules * 4, form.poules)
            + (form.poules === 2 ? " (les 4 premiers en quarts dès 5 joueurs par poule)" : "")
            : "finale à 3 joueurs, demi-finales à 4 ou 5, façon Top 14 dès 6"}. Un match de playoffs pas joué : celui qui a essayé passe, sinon le mieux classé de la saison. `
            + (hebdo ? "Avec des quarts ou des barrages : toutes les 2 semaines. " : "") + "Le champion : le vainqueur de la finale."
            + ($("tnEnjeuOn").checked ? " Avec l'enjeu : les derniers jouent les playouts, le perdant s'y colle." : "") : "")
      : format + `Chaque tour dure ${texteDuree(form.duree)} : les deux joueurs jouent leur match quand ils veulent pendant ce temps.`
        + (form.duree <= 15 ? " Idéal quand tout le monde est là." : "");
  }
  [["tnLen", "len"], ["tnWin", "win"], ["tnFormule", "ar"], ["tnRepet", "hebdo"], ["tnPoules", "poules"], ["tnPlayoffs", "po"], ["tnGarder", "garder"],
    ["tnKoLen", "koLen"], ["tnKoWin", "koWin"], ["tnFinLen", "finLen"], ["tnFinWin", "finWin"]].forEach(([id, cle]) => $(id).addEventListener("click", e => {
    const b = e.target.closest("button"); if (b) { form[cle] = +b.dataset.v; renderForm(); }
  }));
  const changerJours = e => {
    const b = e.target.closest("button[data-pas]"); if (!b) return false;
    form[b.dataset.cle] = Math.min(JOURS_MAX, Math.max(JOURS_MIN, form[b.dataset.cle] + +b.dataset.pas)); renderForm(); return true;
  };
  $("tnDuree").addEventListener("click", e => { if (changerJours(e)) return; const b = e.target.closest("button[data-v]"); if (b) { form.duree = +b.dataset.v; renderForm(); } });
  $("tnPoDuree").addEventListener("click", changerJours);
  $("tnType").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { form.type = b.dataset.v; renderForm(); } });
  // L'enjeu du championnat (facultatif) : mêmes idées et mêmes règles que le défi entre amis.
  $("tnEnjeuOn").addEventListener("change", e => { $("tnEnjeuBox").hidden = !e.target.checked; if (e.target.checked) $("tnEnjeu").focus(); renderForm(); });
  $("tnEnjeuIdees").innerHTML = SUGGESTIONS.map((x, i) => `<button type="button" data-i="${i}">${esc(x)}</button>`).join("");
  $("tnEnjeuIdees").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { $("tnEnjeu").value = SUGGESTIONS[+b.dataset.i]; $("tnEnjeu").focus(); } });
  const enjeuChoisi = () => {
    if (!$("tnEnjeuOn").checked) return null;
    const err = erreurEnjeu($("tnEnjeu").value);
    if (err) throw new Error(err);
    return nettoyerEnjeu($("tnEnjeu").value);
  };
  function nouveau(cercle = null) {
    cercleForm = cercle;
    $("tnTitre").textContent = cercle ? `Tournoi du cercle « ${cercle.nom} »` : "Tournoi privé (par lien)";
    $("tnPrecision").textContent = cercle ? "Seuls les membres du cercle pourront s'inscrire." : "Tu inviteras les joueurs en leur envoyant le lien du tournoi.";
    $("inTNom").value = ""; dire("", false, "tnMsg");
    Object.assign(form, { type: "libre", hebdo: 0, poules: 1, po: 0, garder: 1, koLen: null, koWin: null, finLen: null, finWin: null });
    $("tnEnjeuOn").checked = false; $("tnEnjeuBox").hidden = true; $("tnEnjeu").value = "";
    renderForm();
    ctx.montrer("socTournoiNouveau");
  }
  $("tnRetour").addEventListener("click", () => ctx.retour());
  $("tnCreer").addEventListener("click", async () => {
    const nom = $("inTNom").value.trim();
    if (nom.length < 2) return dire("Donne un nom au tournoi (au moins 2 caractères).", true, "tnMsg");
    $("tnCreer").disabled = true;
    try {
      const ch = champ();
      const options = avecPoules() ? { poules: form.poules, playoffs: avecPlayoffs(), garder_poules: !!form.garder,
        ...(avecPlayoffs() ? { ko_points: form.koLen ?? form.len, ko_sets: form.koWin ?? form.win,
          fin_points: form.finLen ?? form.koLen ?? form.len, fin_sets: form.finWin ?? form.koWin ?? form.win,
          ...(form.hebdo ? {} : { jours_playoffs: form.joursPo }) } : {}) } : null;
      const t = ch ? await social.creerChampionnat(nom, cercleForm.id, form.len, form.win, form.hebdo ? 7 : form.jours, !!form.ar, enjeuChoisi(), !!form.hebdo, options)
        : await social.creerTournoi(nom, cercleForm?.id ?? null, form.len, form.win, form.duree);
      ctx.apresChangement();
      await ouvrir(t.id, ch ? `Championnat créé ! Les membres du cercle peuvent maintenant s'inscrire.${form.hebdo ? " Il partira tout seul lundi à 12 h s'il y a au moins 3 joueurs (ou plus tôt si tu le lances)." : ""}`
        : cercleForm ? "Tournoi créé ! Les membres du cercle peuvent maintenant s'inscrire." : "Tournoi créé ! Envoie le lien aux joueurs pour qu'ils s'inscrivent.");
    } catch (e) { dire(e.message, true, "tnMsg"); }
    $("tnCreer").disabled = false;
  });

  // ------------------------------------------------ la page d'un tournoi
  async function ouvrir(id, message = "") {
    ouvert = id; detail = null;
    $("tNom").textContent = "…"; $("tInfo").textContent = ""; $("tEtat").textContent = "";
    ["tMonMatch", "tInscriptions", "tTableauCarte", "tClassementCarte", "tEnjeuCarte", "tSerieCarte", "tRecordsCarte", "tCalendrier", "tAnnulerEnCours"].forEach(x => { $(x).hidden = true; });
    $("tCalMsg").textContent = "";
    $("tRecordsCarte").open = false; $("tRecordsListe").innerHTML = ""; $("tRecordsMsg").textContent = ""; recordsDe = null;
    dire(message);
    ctx.montrer("socTournoi"); window.scrollTo(0, 0);
    clearInterval(minuterie);
    await charger();
    // Sit & Go en direct : mise à jour plus fréquente.
    if (ouvert === id) { clearInterval(minuterie); minuterie = setInterval(() => { if (!$("socTournoi").hidden && !document.hidden && !saisieRdv()) charger(); }, detail?.mode === "direct" ? 4000 : 10000); }
  }
  function fermer() { ouvert = null; detail = null; clearInterval(minuterie); }
  // Les records du tournoi (13 novembre, demande du porteur du projet ; records-cercle.js) : pendant et après le tournoi,
  // chargés quand on ouvre le bloc (et de nouveau à chaque ouverture, le tournoi avançant).
  let recordsDe = null;
  async function chargerRecords() {
    const id = ouvert; if (!id || !detail) return;
    recordsDe = id; $("tRecordsMsg").textContent = "Calcul des records…";
    try {
      const r = calculerRecords(await social.recordsTournoi(id));
      if (ouvert !== id || recordsDe !== id) return;
      const joueurs = new Map((detail.joueurs || []).map(j => [j.id, j]));
      $("tRecordsListe").innerHTML = r.duels ? htmlRecords(r, j => (joueurs.has(j) ? esc(joueurs.get(j).pseudo) : null), { blocCercle: "Records des joueurs" }) : "";
      $("tRecordsMsg").textContent = r.duels ? `D'après ${r.duels} match${r.duels > 1 ? "s" : ""} joué${r.duels > 1 ? "s" : ""}.` : "Pas encore de match joué dans ce tournoi.";
    } catch (e) { if (ouvert === id) $("tRecordsMsg").textContent = e.message; }
  }
  $("tRecordsCarte").addEventListener("toggle", () => { if ($("tRecordsCarte").open) chargerRecords(); });
  $("tRetour").addEventListener("click", () => { fermer(); ctx.retour(); });
  $("tAnnulerEnCours").addEventListener("click", async () => {
    if (!detail) return;
    const id = ouvert;
    if (!confirm(`Annuler « ${detail.nom} » ? Les matchs déjà joués restent, mais il n'y aura pas de champion${detail.enjeu ? " et personne ne s'y collera" : ""}. Les joueurs seront prévenus. C'est définitif.`)) return;
    $("tAnnulerEnCours").disabled = true;
    try { await social.annulerTournoi(id); ctx.apresChangement(); if (ouvert === id) { await charger(); dire("Championnat annulé : les joueurs sont prévenus."); } }
    catch (err) { dire(err.message, true); }
    $("tAnnulerEnCours").disabled = false;
  });
  // (étape 88) Disqualifier un joueur (l'organisateur, depuis le classement)
  $("tClassement").addEventListener("click", async e => {
    const b = e.target.closest("button[data-disq]"); if (!b || !detail) return;
    const id = ouvert, nom = b.dataset.nom;
    if (!confirm(`Disqualifier ${nom} ? Ses matchs pas encore joués seront gagnés par forfait par ses adversaires, et il ne jouera pas les playoffs.${detail.enjeu ? " Avec l'enjeu, c'est lui qui s'y colle." : ""} Il sera prévenu.`)) return;
    b.disabled = true;
    try { await social.disqualifierJoueur(id, b.dataset.disq); if (ouvert === id) { await charger(); dire(`${nom} est disqualifié.`); } }
    catch (err) { dire(err.message, true); b.disabled = false; }
  });
  $("tCalendrier").addEventListener("click", async e => {
    const b = e.target.closest("button[data-j]"); if (!b || !detail) return;
    const j = +b.dataset.j, id = ouvert;
    if (!confirm(`${j > 0 ? "Reculer" : "Avancer"} la date limite de ${Math.abs(j)} jour${Math.abs(j) > 1 ? "s" : ""} ? Les joueurs seront prévenus.`)) return;
    b.disabled = true; $("tCalMsg").textContent = "";
    try { await social.decalerCalendrier(id, j); if (ouvert === id) { await charger(); $("tCalMsg").textContent = "C'est fait : les joueurs sont prévenus."; } }
    catch (err) { $("tCalMsg").textContent = err.message; }
    b.disabled = false;
  });

  async function charger() {
    const id = ouvert; if (!id) return;
    let t;
    try { t = await social.voirTournoi(id); } catch (e) { if (ouvert === id) dire(e.message, true); return; }
    if (ouvert !== id) return;
    // Mon invitation à ce tournoi de cercle (étape 76), si je ne suis pas encore inscrit.
    if (invitationsActives() && t.cercle && !t.inscrit && t.phase === "inscriptions") {
      const liste = await social.mesInvitations().catch(() => []);
      if (ouvert !== id) return;
      t.invitation = (liste || []).find(i => i.tournoi === id) || null;
    }
    decalage = Date.parse(t.maintenant) - Date.now();
    detail = t;
    render();
  }

  function render() {
    const t = detail, uid = ctx.uid(), maintenant = Date.now() + decalage;
    $("tIcone").innerHTML = t.cercle ? blasonSVG(t.cercle.blason) : '<span class="trophee grand">🏆</span>';
    // Le trophée à gagner (14 novembre) : le gant du tenant du titre du cercle (en or brodé pour le FIAC Club, le Dossard 1 jaune
    // ailleurs), tant que le tournoi n'est pas fini.
    const fiac = estFiac(t.cercle?.id);
    $("tPrix").hidden = !t.cercle || !nouveauteOuverte("dossard") || !["inscriptions", "en_cours"].includes(t.phase);
    if (!$("tPrix").hidden) {
      $("tPrixGant").innerHTML = avatarSVG({ gant: fiac ? "fiac" : "dossard", poignet: "rouge", symbole: "pierre", fond: fiac ? "minuit" : "court" });
      $("tPrixNom").textContent = fiac ? "Le gant en or du FIAC Club" : "Le Dossard 1 du cercle";
      $("tPrixTexte").textContent = fiac
        ? "Le vainqueur le porte : gant en or, dossard 1 et « Fiac Club » brodé en or. Il est à lui jusqu'au prochain tournoi du cercle… à défendre !"
        : `Le vainqueur devient tenant du titre du cercle « ${t.cercle.nom} » et porte le gant au dossard 1 jusqu'au prochain tournoi du cercle.`;
    }
    $("tNom").textContent = t.nom;
    const direct = t.mode === "direct";   // Sit & Go : matchs lancés automatiquement, sans date limite
    const ch = t.mode === "championnat";   // chacun contre tous, avec un classement
    const format = `${texteFormat({ pointsParSet: t.points_par_set, setsGagnants: t.sets_gagnants })}${formatCourt(t.points_par_set, t.sets_gagnants) ? " · amical" : " · officiel"}`;
    const fmt = (p, s) => texteFormat({ pointsParSet: p, setsGagnants: s });
    const ko = t.playoffs && (t.ko_points || t.fin_points)
      ? ` · élimination directe : ${fmt(t.ko_points || t.points_par_set, t.ko_sets || t.sets_gagnants)} · finale : ${fmt(t.fin_points || t.ko_points || t.points_par_set, t.fin_sets || t.ko_sets || t.sets_gagnants)}` : "";
    if (ch) $("tInfo").textContent = `Championnat du cercle « ${t.cercle?.nom ?? ""} » · ${t.nb_poules > 1 ? `${t.nb_poules} poules` : t.aller_retour ? "aller-retour" : "aller simple"}${t.playoffs ? " · avec playoffs" : ""} · ${format}${ko} · ${t.serie ? `semaine n°\u00a0${t.edition}` : t.jours_playoffs ? `poules : ${texteDureeChampionnat(t.duree_minutes)} · playoffs : ${texteDureeChampionnat(t.jours_playoffs * 1440)}` : texteDureeChampionnat(t.duree_minutes)}`;
    else $("tInfo").textContent = `${t.programme ? "Tournoi programmé · " : t.freeroll ? "Freeroll · " : direct ? "Sit & Go public · " : t.cercle ? `Cercle « ${t.cercle.nom} » · ` : "Tournoi privé · "}${texteFormat({ pointsParSet: t.points_par_set, setsGagnants: t.sets_gagnants })}`
      + `${formatCourt(t.points_par_set, t.sets_gagnants) ? " · amical" : " · officiel"}${direct ? "" : ` · tours de ${texteDuree(t.duree_minutes)}`}${t.finale_sets ? ` · finale en ${t.finale_sets} sets gagnants` : ""}`;
    const reste = texteReste(t.echeance, maintenant);
    const maxCh = MAX_CHAMPIONNAT * (t.nb_poules || 1), phaseCh = t.playoffs ? phaseChampionnat(t) : "Championnat";
    const premierSaison = t.playoffs && t.premier_saison && t.premier_saison.id !== t.vainqueur?.id ? ` · 🥇 1er de la saison : ${t.premier_saison.pseudo}` : "";
    $("tEtat").textContent = ch ? (t.phase === "inscriptions" ? `Inscriptions ouvertes · ${t.joueurs.length} joueur${t.joueurs.length > 1 ? "s" : ""} (de ${3 * (t.nb_poules || 1)} à ${maxCh})${t.depart ? ` · départ ${texteDepart(t.depart)}` : ""}`
        // (21 novembre, étape 87) la date limite dit à quoi elle sert : la fin des poules (puis celle des playoffs), ou celle du championnat
        : t.phase === "en_cours" ? (!reste ? `${phaseCh} en cours · date limite passée, résultats en cours`
          : t.playoffs && t.tour === 1 ? `Phase de poules en cours · fin ${texteRdv(t.echeance)} (dans ${reste})${t.fin_prevue ? ` · playoffs ensuite, jusqu'à ${texteRdv(t.fin_prevue)}` : ""}`
          : t.playoffs ? `${phaseCh} en cours · date limite ${texteRdv(t.echeance)} (dans ${reste})${t.fin_prevue ? ` · fin du championnat ${texteRdv(t.fin_prevue)}` : ""}`
          : `${phaseCh} en cours · fin ${texteRdv(t.echeance)} (dans ${reste})`)
        : t.phase === "termine" ? (t.vainqueur ? `🏆 Champion du cercle : ${t.vainqueur.pseudo}#${t.vainqueur.numero}${premierSaison}` : "Championnat terminé, sans vainqueur (aucun match joué)") : "Championnat annulé")
      : t.phase === "inscriptions" ? `Inscriptions ouvertes · ${t.joueurs.length} joueur${t.joueurs.length > 1 ? "s" : ""}${
          !direct ? " (de 3 à 32)" : t.depart ? ` · départ ${texteDepartProgramme(t.depart, maintenant)}` : t.freeroll ? " · départ à 20 h" : t.taille ? ` sur ${t.taille}` : ""}`
      : t.phase === "en_cours" ? (direct ? `${nomTour(t.tour, t.nb_tours)} · en direct` : `${nomTour(t.tour, t.nb_tours)} · ${reste ? `date limite dans ${reste}` : "date limite passée, résultats en cours"}`)
      : t.phase === "termine" ? (t.vainqueur ? `🏆 Vainqueur : ${t.vainqueur.pseudo}#${t.vainqueur.numero}` : "Tournoi terminé") : "Tournoi annulé";

    // (21 novembre, étape 88) L'organisateur peut annuler un championnat en cours.
    $("tAnnulerEnCours").hidden = !(ch && t.phase === "en_cours" && t.organise);
    // (21 novembre, étape 87) L'organisateur avance ou recule la date limite des poules (ou de la saison, sans playoffs).
    const cal = ch && t.createur && t.phase === "en_cours" && t.tour === 1 && !t.serie;
    $("tCalendrier").hidden = !cal;
    if (cal) {
      $("tCalTitre").textContent = t.playoffs ? "📅 Date limite des poules" : "📅 Date limite du championnat";
      $("tCalTexte").textContent = `Aujourd'hui : ${texteRdv(t.echeance)}. Tu peux l'avancer ou la reculer (12 heures au moins après maintenant)${t.playoffs ? " ; les playoffs se décalent avec" : ""}. Les joueurs sont prévenus.`;
    }
    // Tournoi terminé : ma place et mes gains (calculés comme le serveur les verse).
    const res = monResultat(t, uid); if (res) retenirResultat(t.id, res);
    const entree = t.mise > 0 && !t.freeroll ? ` (entrée : ${texteJetons(t.mise)})` : "";
    $("tResultat").hidden = !res;
    if (res) $("tResultat").innerHTML = (res.rang === 1 ? "🏆 <b>Tu as gagné le tournoi !</b>" : `🏁 Tu finis <b>${res.place}</b>`)
      + (res.gain > 0 ? ` · 🪙 <b>+${texteJetons(res.gain)}</b> gagnés${entree}`
        : res.gain === 0 ? ` · pas de gain : ${res.payees === 1 ? "seul le vainqueur est payé" : `${res.payees} premiers payés`}${entree}` : "");

    // L'enjeu : annoncé pendant le championnat, le dernier désigné à la fin.
    $("tEnjeuCarte").hidden = !t.enjeu;
    if (t.enjeu) {
      const dernier = quiSyColle(t);
      $("tEnjeu").textContent = dernier ? annonceEnjeu(t.enjeu, dernier.id !== uid, dernier.pseudo)
        : `🎯 Enjeu : « ${t.enjeu} » — ${t.playoffs ? "le perdant des playouts (le match des derniers)" : "le dernier"} s'y colle\u00a0!`;
      $("tEnjeuEffacer").hidden = !t.efface_enjeu || t.phase === "termine";
    }

    // La série (championnat de chaque semaine) : la règle, le palmarès, et l'arrêt.
    $("tSerieCarte").hidden = !(ch && t.serie);
    if (ch && t.serie) {
      $("tSerieTexte").textContent = t.hebdo
        ? `Semaine n°\u00a0${t.edition}. Chaque édition se joue du lundi 12 h au dimanche 22 h. À la fin, la suivante est créée avec les mêmes joueurs : chacun peut se désinscrire, et les autres membres s'inscrire, jusqu'au lundi 12 h. Elle part toute seule s'il y a au moins 3 joueurs.`
        : `Semaine n°\u00a0${t.edition}. La répétition est arrêtée : c'est la dernière édition.`;
      $("tPalmares").innerHTML = (t.palmares || []).length ? `<p class="hint" style="margin:8px 0 4px"><b>Palmarès</b></p>` + t.palmares.map(e => `<div class="joueur cliquable" data-tournoi="${e.id}" role="button" tabindex="0">
        <span class="mini"><span class="trophee">🏆</span></span>
        <div style="min-width:0"><div class="jn">Semaine n°\u00a0${e.edition} : ${e.vainqueur ? esc(e.vainqueur.pseudo) : "personne"}</div>
          <div class="jd">${e.dernier ? `${t.enjeu ? "🎯 " : ""}Dernier : ${esc(e.dernier.pseudo)}` : ""}</div></div><span></span></div>`).join("") : "";
      $("tSerieArreter").hidden = !t.arrete_serie;
    }

    // Mon match à jouer
    const mm = monMatch(t, uid), att = mm ? null : attente(t, uid);
    $("tMonMatch").hidden = !mm && !att;
    if (att) {
      // En direct : j'ai gagné, j'attends le vainqueur du match voisin (avec son score en direct).
      const v = att.voisin, d = v?.duel;
      const joueurs = v && v.j0 && v.j1 ? `<b>${nomComplet(v.j0)}</b> contre <b>${nomComplet(v.j1)}</b>` : null;
      const score = d && ["jeu", "entre_sets"].includes(d.phase)
        ? `${(d.sets || [0, 0]).join("–")} ${enAnglais ? "in sets" : "en sets"}${d.phase === "jeu" ? ` · ${(d.points || [0, 0]).join("–")} ${enAnglais ? "in the set" : "dans le set"}` : ""}` : null;
      $("tMonMatchTitre").textContent = `⏳ Bravo ! En attente de ${monTour(att.tour, t.nb_tours)}`;
      $("tMonMatchCorps").innerHTML = joueurs
        ? `<p class="hint">Ton prochain adversaire sortira du match ${joueurs}.</p>
           <p class="sndnote">${enAnglais ? `${score ? `Live: ${score}.` : d ? "The match is starting." : "The match is about to start."} Estimated wait: about ${att.minutes} min.`
             : `${score ? `En direct : ${score}.` : d ? "Le match commence." : "Le match va se lancer."} Attente estimée : environ ${att.minutes} min.`}</p>
           <p class="hint">Reste dans l'appli : ton match se lance tout seul dès que le vainqueur est connu (60 secondes pour le rejoindre).</p>`
        : `<p class="hint">Ton prochain adversaire sortira d'un match qui n'a pas encore commencé : le tableau avance. Reste dans l'appli, ton match se lancera tout seul.</p>`;
    }
    if (mm) {
      const adv = mm.adversaire, duel = mm.match.duel;
      const enCours = duel && ["presentation", "jeu", "entre_sets"].includes(duel.phase);
      const attendMoi = duel && duel.phase === "attente" && duel.j0 !== uid;
      const jattends = duel && duel.phase === "attente" && duel.j0 === uid;
      const restants = mesMatchsRestants(t, uid).length;
      $("tMonMatchTitre").textContent = ch ? ((t.tour || 1) > 1 ? `À toi de jouer : ${mm.match.etape || "playoffs"}`
        : `À toi de jouer${restants > 1 ? ` · ${restants} matchs restants` : " · ton dernier match"}`) : `À toi de jouer : ${monTour(t.tour, t.nb_tours)}`;
      if (direct) {
        // Sit & Go : le serveur lance le match ; on le rejoint (60 secondes pour arriver).
        $("tMonMatchCorps").innerHTML = `<div class="joueur"><span class="mini">${avatarSVG(adv.avatar || {})}</span>
          <div style="min-width:0"><div class="jn">${esc(adv.drapeau || "")} ${nomComplet(adv)}</div><div class="jd">Niveau ${adv.classement}${adv.tete ? ` · tête de série n°\u00a0${adv.tete}` : ""}</div></div><span></span></div>
          <p class="hint">${duel ? "Ton match est lancé : tu as 60 secondes pour le rejoindre, sinon c'est perdu par forfait." : "Ton match va se lancer tout seul. Reste dans l'appli."}</p>
          ${duel ? `<button class="btn" id="tJouer">Rejoindre le match</button>` : ""}`;
        $("tJouer")?.addEventListener("click", () => jouerMonMatch(mm));
      } else {
      $("tMonMatchCorps").innerHTML = `<div class="joueur"><span class="mini">${avatarSVG(adv.avatar || {})}</span>
        <div style="min-width:0"><div class="jn">${esc(adv.drapeau || "")} ${nomComplet(adv)}</div><div class="jd">Niveau ${adv.classement}${adv.tete ? ` · tête de série n°\u00a0${adv.tete}` : ""}</div></div><span></span></div>
        <p class="hint">${enCours ? "Votre match est en cours." : attendMoi ? `${esc(adv.pseudo)} t'attend pour jouer !`
          : jattends ? `Invitation envoyée : le match démarre dès que ${esc(adv.pseudo)} touche « Jouer mon match ». Garde l'appli ouverte.`
          : `Retrouvez-vous pour jouer avant la date limite${reste ? ` (dans ${reste})` : ""}. Si un seul de vous deux essaie de jouer, la victoire lui revient par forfait.`}</p>
        <button class="btn" id="tJouer" ${jattends ? "disabled" : ""}>${enCours ? "Reprendre le match" : attendMoi ? "Jouer maintenant" : jattends ? `En attente de ${esc(adv.pseudo)}…` : "Jouer mon match"}</button>`;
      $("tJouer").addEventListener("click", () => jouerMonMatch(mm));
      // Programmer le match (étape 84 ; version d'essai d'abord) : les créneaux, le rendez-vous.
      if (nouveauteOuverte("creneaux") && !enCours) { $("tMonMatchCorps").insertAdjacentHTML("beforeend", `<div class="rdv" id="tRdv"></div>`); afficherRdv(mm, uid, t); }
      // Championnat : mes autres matchs, jouables dans n'importe quel ordre.
      const autres = ch ? mesMatchsRestants(t, uid).filter(m => m.id !== mm.match.id) : [];
      if (autres.length) {
        $("tMonMatchCorps").insertAdjacentHTML("beforeend", `<p class="hint" style="margin-top:12px">Mes autres matchs, dans l'ordre que tu veux :</p>`
          + autres.map(m => {
            // (17 novembre, remarque du porteur du projet : après « Jouer », rien ne montrait l'invitation envoyée ; chaque ligne dit
            // maintenant où en est le match : il t'attend, invitation envoyée, match en cours)
            const a = m.j0?.id === uid ? m.j1 : m.j0, ph = m.duel?.phase;
            const attend = ph === "attente" && m.duel.j0 !== uid, envoye = ph === "attente" && m.duel.j0 === uid;
            const enJeu = ["presentation", "jeu", "entre_sets"].includes(ph);
            const etat = attend ? `<b>${esc(a.pseudo)} t'attend !</b>` : envoye ? `✉️ Invitation envoyée : le match démarre dès qu'il touche « Jouer »` : enJeu ? "Votre match est en cours" : `Niveau ${a.classement}`;
            const bouton = envoye ? `<button class="petit alt" disabled>En attente…</button>` : `<button class="petit ${attend || enJeu ? "" : "alt"}" data-m="${m.id}">${enJeu ? "Reprendre" : "Jouer"}</button>`;
            return `<div class="joueur"><span class="mini">${avatarSVG(a.avatar || {})}</span>
              <div style="min-width:0"><div class="jn">${nomComplet(a)}</div><div class="jd">${etat}</div></div>
              <div class="actions">${bouton}</div></div>`; }).join(""));
        $("tMonMatchCorps").querySelectorAll("button[data-m]").forEach(b => b.addEventListener("click", () => {
          const m = autres.find(x => x.id === b.dataset.m), moi = m.j0?.id === uid ? 0 : 1;
          b.disabled = true; b.textContent = "…"; jouerMonMatch({ match: m, moi, adversaire: moi === 0 ? m.j1 : m.j0 });
        }));
      }
      }
    }
    $("tRegleAbsence").textContent = direct
      ? "Chaque match se lance dès que les deux joueurs sont libres. Un joueur absent au bout de 60 secondes perd par forfait ; si aucun des deux ne vient, le mieux classé passe."
      : "Un match non joué à la date limite revient à la personne qui a essayé de le jouer ; si personne ne s'est manifesté, au mieux classé.";
    if (ch) $("tRegleAbsence").textContent = tr("Un match pas joué à la fin du championnat est gagné par celui qui a essayé de le jouer ; si personne n'a essayé, il est perdu pour les deux.")
      + (t.playoffs ? " " + tr("Playoffs : {a}. Un match de playoffs pas joué à sa date limite : celui qui a essayé passe, sinon le mieux classé de la saison.", { a: textePlayoffs(t.inscrits || t.joueurs.length, t.nb_poules || 1) })
        + (t.enjeu ? " " + tr("Les derniers jouent les playouts : le perdant s'y colle (match pas joué : le meilleur bilan est sauvé).") : "") : "");
    else $("tRegleAbsence").textContent = tr($("tRegleAbsence").textContent) + " " + tr("Le tableau est tiré au sort, comme au tennis : les meilleurs niveaux sont têtes de série (la moitié du tableau, 32 au plus) et ne peuvent pas se croiser trop tôt ; tous les autres joueurs sont placés au hasard.");

    // Inscriptions
    const insc = t.phase === "inscriptions";
    $("tInscriptions").hidden = !insc;
    if (insc) {
      const organise = t.organise && !direct;   // Sit & Go, freeroll, tournois programmés : ils partent tout seuls
      $("tInscrits").innerHTML = t.joueurs.map(j => `<div class="joueur"><span class="mini">${avatarSVG(j.avatar || {})}</span>
        <div style="min-width:0"><div class="jn">${esc(j.drapeau || "")} ${nomComplet(j)}${j.id === uid ? " <small>(toi)</small>" : ""}</div><div class="jd">Niveau ${j.classement}</div></div><span></span></div>`).join("");
      $("tActions").innerHTML = [
        t.invitation ? `<p class="tournoi-invite">📨 ${esc(texteInvitation(t.invitation))}</p>` : "",
        !t.inscrit ? `<button class="btn" data-a="inscrire">${t.enjeu ? "M'inscrire et accepter l'enjeu" : "M'inscrire"}</button>` : "",
        t.invitation ? `<button class="btn alt" data-a="refuser">Non merci</button>` : "",
        // (étape 76 : l'organisateur d'un tournoi de cercle invite des membres, qui choisissent de s'inscrire ou non)
        t.createur && t.cercle && !direct && invitationsActives() ? `<button class="btn" data-a="inviter">📨 Inviter des membres du cercle</button>` : "",
        ch && t.joueurs.length >= 3 ? `<p class="hint">À ${t.joueurs.length} joueurs : ${matchsParJoueur(t.joueurs.length, t.aller_retour)} matchs chacun.</p>` : "",
        `<button class="btn alt" data-a="partager">Inviter avec le lien (WhatsApp, SMS…)</button>`,
        organise ? `<button class="btn" data-a="lancer" ${t.joueurs.length < 3 ? "disabled" : ""}>Lancer le ${ch ? "championnat" : "tournoi"} (${t.joueurs.length} joueurs)</button>` : "",
        organise && t.joueurs.length < 3 ? `<p class="hint">Il faut au moins 3 joueurs pour lancer le ${ch ? "championnat" : "tournoi"}.</p>` : "",
        t.inscrit && !t.createur ? `<button class="linkbtn" data-a="desinscrire">Me désinscrire</button>` : "",
        organise ? `<button class="linkbtn" data-a="annuler">Annuler le ${ch ? "championnat" : "tournoi"}</button>` : "",
      ].filter(Boolean).join("");
    }

    // Classement (championnat)
    $("tClassementCarte").hidden = !ch || !t.classement;
    if (ch && t.classement) {
      const fini = t.phase === "termine", dernier = quiSyColle(t);
      const entete = titre => `${titre ? `<tr><th colspan="6" class="cl-poule">${titre}</th></tr>` : ""}<tr><th></th><th></th><th title="Points">Pts</th><th title="Victoires">V</th><th title="Défaites">D</th><th title="Sets gagnés">Sets</th></tr>`;
      // (21 novembre, étape 88) les forfaits de chacun ; un disqualifié barré ; l'organisateur peut disqualifier (❌)
      const peutDisq = t.createur && t.phase === "en_cours";
      const lignes = cl => cl.map(l => `<tr class="${l.joueur.id === uid ? "moi" : ""}${l.disqualifie ? " cl-disq" : ""}"><td>${l.rang}</td>
          <td><span class="cl-nom">${l.disqualifie ? "<s>" : ""}${esc(l.joueur.pseudo)}${l.disqualifie ? "</s> <small>disqualifié</small>" : ""}${l.joueur.id === uid ? " (toi)" : ""}${fini && l.joueur.id === t.vainqueur?.id && (t.playoffs || l.v > 0) ? " 🏆" : ""}${fini && t.enjeu && l.joueur.id === dernier?.id ? " 🎯" : ""}</span>${l.forfaits ? `<small class="cl-forfaits">${l.forfaits} forfait${l.forfaits > 1 ? "s" : ""}</small>` : ""}${peutDisq && !l.disqualifie && l.joueur.id !== uid ? `<button class="petit alt cl-disq-b" data-disq="${esc(l.joueur.id)}" data-nom="${esc(l.joueur.pseudo)}" aria-label="Disqualifier ${esc(l.joueur.pseudo)}">❌</button>` : ""}</td>
          <td><b>${l.points}</b></td><td>${l.v}</td><td>${l.d}</td><td>${l.sets}</td></tr>`).join("");
      $("tClassement").innerHTML = t.poules?.length ? t.poules.map((cl, k) => entete(`Poule ${LETTRES_POULES[k]}`) + lignes(cl)).join("")
        : entete("") + lignes(t.classement);
    }

    // Tableau (ou la liste des matchs d'un championnat)
    const tours = tableau(t);
    $("tTableauCarte").hidden = !tours.length;
    $("tRecordsCarte").hidden = !nouveauteOuverte("records") || t.mode === "direct" || !["en_cours", "termine"].includes(t.phase);
    $("tTableauTitre").textContent = ch ? "Les matchs" : "Tableau";
    if (ch) {
      // Le tableau final (playoffs et playouts), puis les matchs de la saison.
      const { playoffs, playouts } = tableauFinal(t);
      const section = (titre, rondes) => rondes.length ? `<p class="hint" style="margin:10px 0 4px"><b>${titre}</b></p>`
        + rondes.map(r => `<div class="rnd">${esc(r.etape)}</div>` + r.matchs.map(m => ligneMatch(m, uid)).join("")).join("") : "";
      $("tTableauTitre").textContent = playoffs.length ? "Le tableau final" : "Les matchs";
      $("tTableau").innerHTML = section("🏆 Playoffs", playoffs) + section("😬 Playouts", playouts)
        + (playoffs.length ? `<p class="hint" style="margin:10px 0 4px"><b>La saison</b></p>` : "")
        + (tours[0] || []).map(m => ligneMatch(m, uid)).join("");
      return;
    }
    $("tTableau").innerHTML = tours.map((ms, i) => `<div class="rnd">${nomTour(i + 1, t.nb_tours)}</div>` + ms.map(m => ligneMatch(m, uid)).join("")).join("")
      + (t.phase === "en_cours" ? tours.length < t.nb_tours ? `<p class="hint">La suite du tableau apparaît à la fin de chaque tour.</p>` : "" : "");
  }

  function ligneMatch(m, uid) {
    const cote = (j, gagne) => j
      ? `<div class="bp ${m.fin ? (gagne ? "win" : "lose") : ""}"><span class="mini">${avatarSVG(j.avatar || {})}</span><span class="bn">${esc(j.pseudo)}${j.id === uid ? " (toi)" : ""}</span></div>`
      : `<div class="bp lose"><span class="bn">${m.fin === "exempt" ? "—" : "?"}</span></div>`;
    let score = "vs", plusieurs = false;
    if (m.fin === "score" && m.duel) {
      // (17 novembre, demande du porteur du projet : le score des sets, « 11–7 », plutôt que « 1–0 » en sets ;
      // en plusieurs sets, un set par ligne)
      const sens = m.duel.j0 === m.j0?.id, ss = (m.duel.scores_sets || []).map(([x, y]) => (sens ? `${x}–${y}` : `${y}–${x}`));
      if (ss.length) { score = ss.join("\n"); plusieurs = ss.length > 1; }
      else { const s = m.duel.sets || [0, 0], dans = sens ? s : [s[1], s[0]]; score = `${dans[0]}–${dans[1]}`; }
    } else if (m.fin) score = texteFin(m.fin);
    else if (m.duel && ["presentation", "jeu", "entre_sets"].includes(m.duel.phase)) score = "en cours";
    const g0 = m.vainqueur && m.vainqueur === m.j0?.id, g1 = m.vainqueur && m.vainqueur === m.j1?.id;
    const mien = [m.j0?.id, m.j1?.id].includes(uid) ? " mine" : "";
    return `<div class="bm${mien}">${cote(m.j0, g0)}<div class="bs${plusieurs ? " bs-sets" : ""}">${esc(score).replace(/\n/g, "<br>")}</div>${cote(m.j1, g1).replace('class="bp', 'class="bp r')}</div>`;
  }

  $("tActions").addEventListener("click", async e => {
    const b = e.target.closest("button"); if (!b || !detail) return;
    const a = b.dataset.a, id = detail.id;
    if (a === "partager") return partager();
    if (a === "inviter") return ouvrirInvitations();
    const quoi = detail.mode === "championnat" ? "championnat" : "tournoi";
    if (a === "annuler" && !confirm(`Annuler le ${quoi} « ${detail.nom} » ?`)) return;
    if (a === "lancer" && !confirm(`Lancer le ${quoi} avec ${detail.joueurs.length} joueurs ? Les inscriptions seront closes.`)) return;
    b.disabled = true;
    try {
      if (a === "inscrire") { await social.inscrireTournoi(id); dire("Inscription enregistrée !"); }
      if (a === "desinscrire") { await social.desinscrireTournoi(id); dire("Inscription annulée."); }
      if (a === "refuser") { await social.refuserInvitation(id); dire("Invitation refusée : l'organisateur le verra. Tu peux toujours t'inscrire plus tard."); }
      if (a === "lancer") { await social.lancerTournoi(id); dire(quoi === "championnat" ? "C'est parti ! Tous les matchs peuvent se jouer, dans l'ordre que vous voulez." : "C'est parti ! Le premier tour commence."); }
      if (a === "annuler") { await social.annulerTournoi(id); dire(quoi === "championnat" ? "Championnat annulé." : "Tournoi annulé."); }
      ctx.apresChangement();
    } catch (err) { dire(err.message, true); }
    charger();
  });

  $("tPalmares").addEventListener("click", e => { const l = e.target.closest("[data-tournoi]"); if (l) ouvrir(l.dataset.tournoi); });
  $("tSerieArreter").addEventListener("click", async () => {
    if (!detail || !confirm("Arrêter la répétition ? Cette semaine se joue jusqu'au bout, mais il n'y aura pas de semaine suivante.")) return;
    try { await social.arreterSerie(detail.id); dire("Répétition arrêtée : cette édition est la dernière."); } catch (err) { dire(err.message, true); }
    charger();
  });
  $("tEnjeuEffacer").addEventListener("click", async () => {
    if (!detail || !confirm("Effacer l'enjeu de ce championnat ?")) return;
    try { await social.effacerEnjeuTournoi(detail.id); dire("Enjeu effacé."); } catch (err) { dire(err.message, true); }
    charger();
  });

  // ------------------------------------------------ inviter des membres du cercle (étape 76, 14 novembre ; choix B du porteur du projet)
  // L'organisateur coche les membres à inviter ; chacun reçoit une notification et choisit de s'inscrire ou non.
  const invitationsActives = () => nouveauteOuverte("invitations");
  let invitables = [];
  const direInvit = (texte, erreur = false) => { $("invitMsg").textContent = texte; $("invitMsg").classList.toggle("erreur", erreur); };
  function renderInvitables() {
    $("invitListe").innerHTML = invitables.length ? invitables.map(m => `<label class="${invitable(m) ? "" : "grise"}">
        <input type="checkbox" value="${esc(m.id)}" ${invitable(m) ? "" : "disabled"}>
        <span class="mini">${avatarSVG(m.avatar || {})}</span><span class="jn">${nomComplet(m)}</span>
        <span class="invit-etat">${m.etat ? ETATS_INVITE[m.etat] || "" : ""}</span></label>`).join("")
      : `<p class="hint">Personne d'autre dans le cercle pour l'instant.</p>`;
    $("invitTous").hidden = !invitables.some(invitable);
    $("invitEnvoyer").disabled = !invitables.some(invitable);
  }
  async function ouvrirInvitations() {
    if (!detail) return;
    invitables = []; direInvit("Chargement…"); $("invitListe").innerHTML = ""; $("invitTitre").textContent = `📨 Inviter au ${detail.mode === "championnat" ? "championnat" : "tournoi"}`;
    $("invitFenetre").hidden = false;
    try { invitables = await social.invitablesTournoi(detail.id); direInvit(""); } catch (e) { direInvit(e.message, true); }
    renderInvitables();
  }
  const fermerInvitations = () => { $("invitFenetre").hidden = true; };
  $("invitFermer").addEventListener("click", fermerInvitations);
  $("invitFenetre").addEventListener("click", e => { if (e.target.id === "invitFenetre") fermerInvitations(); });
  $("invitTous").addEventListener("click", () => {
    const cases = [...$("invitListe").querySelectorAll("input:not(:disabled)")], tout = cases.every(c => c.checked);
    cases.forEach(c => { c.checked = !tout; });
  });
  $("invitEnvoyer").addEventListener("click", async () => {
    const choisis = [...$("invitListe").querySelectorAll("input:checked")].map(c => c.value);
    if (!choisis.length) { direInvit("Coche au moins un membre.", true); return; }
    $("invitEnvoyer").disabled = true;
    try {
      const n = await social.inviterTournoi(detail.id, choisis);
      direInvit(n ? `${n} invitation${n > 1 ? "s" : ""} envoyée${n > 1 ? "s" : ""} !` : "Ces membres étaient déjà invités.");
      invitables = await social.invitablesTournoi(detail.id).catch(() => invitables);
      renderInvitables();
    } catch (e) { direInvit(e.message, true); $("invitEnvoyer").disabled = false; }
  });

  async function partager() {
    const url = lienTournoi(base(), detail.code);
    const texte = `Inscris-toi au ${detail.mode === "championnat" ? "championnat" : "tournoi"} « ${detail.nom} » sur HandSlam, le Pierre-Feuille-Ciseaux en sets de 11 :`;
    try { if (navigator.share) { await navigator.share({ title: tr("Tournoi {a}", { a: detail.nom }), text: tr(texte), url }); return; } }
    catch (e) { if (e && e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(url); dire("Lien copié ! Colle-le dans WhatsApp ou un SMS."); } catch { dire(""); }
    $("tourMsg").insertAdjacentHTML("beforeend", `<span class="lien-partage">${esc(url)}</span>`);
  }

  async function jouerMonMatch(mm) {
    if ($("tJouer")) $("tJouer").disabled = true;
    // (un rendez-vous fixé : « j'y suis », pour le forfait si l'autre ne vient pas)
    if (nouveauteOuverte("creneaux")) await social.presentRdv(mm.match.id).catch(() => {});
    try {
      const duel = await social.jouerMatchTournoi(mm.match.id);
      if (duel.phase === "attente") { dire(`Invitation envoyée à ${mm.adversaire.pseudo} : le match démarre dès son arrivée.`); return charger(); }
      const [p] = await ctx.profils([mm.adversaire.id]);
      ctx.lancerDuel(duel, p);
    } catch (err) { dire(err.message, true); charger(); }
  }

  // ------------------------------------------------ programmer le match (20 novembre, idée et choix du porteur du projet ; étape SQL 84)
  // Un joueur propose des plages ; l'autre choisit une heure précise dans une plage (le rendez-vous est fixé), propose d'autres
  // plages, ou décline. 15 minutes après l'heure, celui qui était là peut réclamer la victoire par forfait.
  // (20 novembre, remarque du porteur du projet : « quand je manipule les créneaux, ça quitte le menu » : la page se mettait à jour
  // toutes les 10 secondes et effaçait la saisie ; elle attend maintenant que le formulaire soit envoyé ou fermé)
  let rdvTouche = 0;
  const saisieRdv = () => {
    const f = $("tRdvForm"), z = $("tRdv");
    return !!(f && !f.hidden) || !!(z && z.contains(document.activeElement)) || Date.now() - rdvTouche < 60e3;
  };
  async function afficherRdv(mm, uid, t) {
    const zone = $("tRdv"), id = mm.match.id, adv = esc(mm.adversaire.pseudo);
    if (!zone) return;
    zone.innerHTML = `<p class="hint">📅 Chargement du rendez-vous…</p>`;
    const jouer = $("tJouer");
    let info;
    try { info = await social.creneauxDe(id); } catch (e) { zone.innerHTML = `<p class="hint">📅 ${esc(e.message)}</p>`; return; }
    if ($("tRdv") !== zone) return;
    const c = info.creneaux, etat = etatRdv(c, uid), echeance = info.echeance || t.echeance;
    // (20 novembre : rien avant l'heure ; « Jouer mon match » apparaît 5 minutes avant le rendez-vous)
    if (jouer && etat === "fixe" && Date.now() < Date.parse(c.rdv) - 5 * 60e3) jouer.hidden = true;
    const liste = pl => `<ul class="rdv-plages">${pl.map(p => `<li>${esc(textePlage(p))}</li>`).join("")}</ul>`;
    const action = (a, texte, cls = "petit alt") => `<button class="${cls}" data-rdv="${a}">${texte}</button>`;
    let html = "";
    if (etat === "aucun") html = `<p><b>📅 Programmer le match</b></p><p class="hint">Propose des créneaux à ${adv} : il choisira l'heure.</p>${action("proposer", "📅 Proposer des créneaux", "btn alt")}`;
    else if (etat === "j_ai_propose") html = `<p><b>📅 Tes créneaux</b> · en attente de la réponse de ${adv}</p>${liste(c.plages)}${action("proposer", "Changer mes créneaux")}`;
    else if (etat === "decline_par_lui") html = `<p><b>📅 ${adv} ne peut pas sur tes créneaux.</b></p>${action("proposer", "📅 Proposer d'autres créneaux", "btn alt")}`;
    else if (etat === "j_ai_decline") html = `<p><b>📅 Tu as décliné ses créneaux.</b></p>${action("proposer", "📅 Proposer mes créneaux", "btn alt")}`;
    else if (etat === "a_choisir") {
      // (20 novembre : comme pour un défi, chaque proposition avec son bouton « ✅ Rendez-vous … » (24 décembre), puis « Proposer un
      // autre horaire » et « Décliner »)
      zone.innerHTML = `<p><b>📅 ${adv} te propose un horaire :</b></p><div class="rdv-reponse" id="tRdvReponse"></div><div id="tRdvForm" hidden></div>`;
      ouvrirPanneau($("tRdvReponse"), { c, uid, adv: mm.adversaire.pseudo, sansFermer: true, texteDecliner: "Décliner cet horaire",
        actions: { proposer: pl => social.proposerCreneaux(id, pl), choisir: h => social.choisirCreneau(id, h), decliner: () => social.declinerCreneaux(id) },
        fini: m => { dire(m); charger(); } });
      return;
    } else if (etat === "fixe") {
      const rdv = new Date(c.rdv), passe = Date.now() > rdv.getTime() + 15 * 60e3;
      html = `<p><b>📅 Rendez-vous ${esc(texteRdv(c.rdv))}</b></p>`
        + `<p class="hint">${Date.now() < rdv.getTime() - 5 * 60e3 ? "Un rappel arrive 10 minutes avant. « Jouer mon match » apparaît 5 minutes avant l'heure."
          : passe ? (forfaitPossible(c) ? `${adv} n'est pas venu au rendez-vous : tu peux réclamer la victoire.` : "L'heure du rendez-vous est passée.")
          : "C'est le moment : touche « Jouer mon match »."}</p>`
        + `<div class="rdv-actions">${forfaitPossible(c) ? action("forfait", "🏳️ Réclamer la victoire par forfait", "petit") : ""}${action("proposer", "Changer l'heure")}</div>`;
    }
    zone.innerHTML = html + `<div id="tRdvForm" hidden></div><p class="hint rdv-msg" id="tRdvMsg"></p>`;
    rdvTouche = 0;
    zone.addEventListener("input", () => { rdvTouche = Date.now(); });   // (un choix d'heure en cours : pas de mise à jour pendant une minute)
    const msg = (texte, erreur = false) => { const m = $("tRdvMsg"); if (m) { m.textContent = texte; m.classList.toggle("erreur", erreur); } };
    const agir = async (f, ok) => { try { await f(); dire(ok); charger(); } catch (e) { msg(e.message, true); } };
    zone.querySelectorAll("button[data-rdv]").forEach(b => b.addEventListener("click", () => {
      const a = b.dataset.rdv;
      if (a === "proposer") return formulaireCreneaux(id, echeance, adv);
      if (a === "decliner") return agir(() => social.declinerCreneaux(id), "Créneaux déclinés : il est prévenu.");
      if (a === "forfait" && confirm(`Réclamer la victoire par forfait contre ${mm.adversaire.pseudo} ?`)) return agir(() => social.forfaitRdv(id), "Victoire par forfait enregistrée.");
    }));
  }
  // Le formulaire des plages (jusqu'à 5) : les plages rapides, ou un jour et des heures au choix.
  function formulaireCreneaux(id, echeance, adv) {
    const f = $("tRdvForm"); if (!f) return;
    if (f.dataset.pret) { f.hidden = false; return; }   // (déjà ouvert : pas deux fois les mêmes boutons)
    f.dataset.pret = "1";
    const jours = joursPossibles(echeance), rapides = plagesRapides(echeance);
    const opts = (liste, val) => liste.map(o => `<option value="${o.valeur}"${o.valeur === val ? " selected" : ""}>${o.texte}</option>`).join("");
    const heures = HEURES.map(h => ({ valeur: h, texte: texteHeure(h) }));
    const ligne = () => `<div class="rdv-ligne" data-mode="plage">${MODES}<select class="rj">${opts(jours)}</select><select class="rd">${opts(heures, "20:00")}</select><span class="rfin">à</span><select class="ra">${opts(heures, "22:00")}</select><button class="petit alt rx" aria-label="Retirer cette plage">✕</button></div>`;
    f.hidden = false;
    f.innerHTML = `<p class="hint">Tes créneaux pour ${adv} (5 au plus, avant la date limite) : une plage, où il choisira l'heure, ou une heure fixe.</p>`
      + (rapides.length ? `<div class="rdv-rapides">${rapides.map((r, i) => `<button class="petit alt" data-rapide="${i}">+ ${r.texte}</button>`).join("")}</div>` : "")
      + `<div id="tRdvLignes">${ligne()}</div><button class="petit alt" id="tRdvPlus">+ Une autre plage</button>
         <button class="btn" id="tRdvEnvoyer">📅 Envoyer mes créneaux</button><button class="btn alt" id="tRdvFermer">Annuler</button>`;
    const lignes = () => [...f.querySelectorAll(".rdv-ligne")];
    const ajouter = (j, de, a) => {
      if (lignes().length >= 5) return;
      $("tRdvLignes").insertAdjacentHTML("beforeend", ligne());
      const l = lignes().at(-1); if (j) { l.querySelector(".rj").value = j; l.querySelector(".rd").value = de; l.querySelector(".ra").value = a; }
    };
    f.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.classList.contains("rx")) { b.closest(".rdv-ligne").remove(); return; }
      if (b.dataset.mode) { changerMode(b); return; }
      if (b.id === "tRdvPlus") return ajouter();
      if (b.id === "tRdvFermer") { f.hidden = true; rdvTouche = 0; return; }
      if (b.dataset.rapide !== undefined) {
        const p = rapides[+b.dataset.rapide].p, d = new Date(p.debut), x = new Date(p.fin), hh = z => `${String(z.getHours()).padStart(2, "0")}:${String(z.getMinutes()).padStart(2, "0")}`;
        const j = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        const vide = lignes().find(l => !l.dataset.rempli);
        if (vide) { changerMode(vide.querySelector('[data-mode="plage"]')); vide.querySelector(".rj").value = j; vide.querySelector(".rd").value = hh(d); vide.querySelector(".ra").value = hh(x); vide.dataset.rempli = "1"; }
        else ajouter(j, hh(d), hh(x));
        return;
      }
      if (b.id === "tRdvEnvoyer") {
        const plages = lignes().map(l => plage(l.querySelector(".rj").value, l.querySelector(".rd").value, finDe(l)));
        if (!plages.length) { $("tRdvMsg").textContent = "Ajoute au moins une plage."; return; }
        b.disabled = true;
        social.proposerCreneaux(id, plages).then(() => { dire("Créneaux envoyés : il est prévenu."); charger(); })
          .catch(err => { $("tRdvMsg").textContent = err.message; $("tRdvMsg").classList.add("erreur"); b.disabled = false; });
      }
    });
    f.addEventListener("change", e => { const l = e.target.closest(".rdv-ligne"); if (l) l.dataset.rempli = "1"; });
  }

  // ------------------------------------------------ arrivée par un lien « ?tournoi=CODE »
  const codeLien = codeTournoiDepuisAdresse(location.search);
  if (codeLien) ecrire("tournoiLien", codeLien);
  async function rejoindreLienEnAttente() {
    const code = lire("tournoiLien", null);
    if (!code || !ctx.uid()) return;
    ecrire("tournoiLien", null);
    if (codeTournoiDepuisAdresse(location.search)) history.replaceState(null, "", location.pathname + location.hash);
    try {
      const t = await social.rejoindreTournoi(code);
      ctx.apresChangement();
      await ouvrir(t.id, `Inscription au tournoi « ${t.nom} » enregistrée !`);
    } catch (err) { dire(err.message, true, "socMsg"); }
  }

  return { liste, nouveau, ouvrir, fermer, rafraichir: () => { if (ouvert) charger(); }, rejoindreLienEnAttente, lienEnAttente: () => !!codeLien };
}
