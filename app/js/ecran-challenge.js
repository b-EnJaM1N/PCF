// La page du Challenge de Noël (28 novembre, choix du porteur du projet : le classement en direct ; 4 décembre : sa page à elle,
// ouverte par son bouton dans la guirlande de l'écran Jouer ; challenge-logique.js, supabase/etape-96-challenge-noel.sql).
import * as social from "./social-serveur.js";
import { enAnglais, t as tr } from "./langue.js";
import { avatarSVG } from "./avatar.js";
import { chatonPereNoel, METAUX } from "./bijoux.js";
import { versionDeTest } from "./nouveautes.js";
import { jourParis } from "./match-du-jour.js";
import { TOUS_LES_BOTS } from "./bots.js";
import { BAREME, EXEMPLE, detailPoints, rangTexte, etatChallenge, datesChallenge } from "./challenge-logique.js";

const $ = id => document.getElementById(id);
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const nom = j => `${esc(j.pseudo)}${j.numero ? `<small>#${j.numero}</small>` : ""}`;

// La bague du Champion de Noël, en grand (l'anneau vu de face et son médaillon), l'année gravée sous l'anneau (comme sur la
// maquette validée, docs/prototypes/bague-pere-noel.mjs ; rappel du porteur du projet, 5 décembre).
export const bagueGrande = (annee = "2026") => `<svg viewBox="0 0 100 110" aria-hidden="true"><defs><linearGradient id="chOr" x1="0" y1="0" x2="1" y2="1">${METAUX.or.map((c, i) => `<stop offset="${i / 2}" stop-color="${c}"/>`).join("")}</linearGradient>`
  + `<path id="chGravure" d="M34.5 91.45 A31 19 0 0 0 65.5 91.45" fill="none"/></defs>`
  + `<ellipse cx="50" cy="75" rx="31" ry="19" fill="none" stroke="url(#chOr)" stroke-width="9"/>`
  + `<text font-family="Georgia, serif" font-size="6.6" font-weight="700" letter-spacing="1.2" fill="#6B4E06" dominant-baseline="central"><textPath href="#chGravure" startOffset="50%" text-anchor="middle">${annee}</textPath></text>`
  + `${chatonPereNoel(50, 46, 20)}</svg>`;

// ctx : { compte, titres(ids), monAvatar(), apresChargement() }
export function installerChallenge(ctx) {
  let uid = ctx.compte.session()?.user?.id || null, donnees = null, charge = false;
  // (en janvier, une fois le challenge fini : le classement est relu à l'ouverture de l'appli, pour que le 1er reçoive son trophée
  // même s'il ne repasse pas par le calendrier, caché après le 6 janvier)
  const remise = () => etatChallenge(jourParis()) === "fini" && jourParis().slice(5, 7) === "01";
  ctx.compte.surConnexion(s => { uid = s?.user?.id || null; if (!$("viewChallenge").hidden || (uid && remise())) charger(); });
  if (uid && remise()) charger();

  async function charger() {
    if (!uid) { donnees = null; charge = true; render(); return; }
    try { donnees = await social.classementChallenge(); } catch { donnees = null; }
    charge = true; render(); ctx.apresChargement?.();
    // (à la fin : le 1er reçoit son trophée, qui débloque la bague et le décor de camp)
    // (à égalité en tête, seulement une fois départagés en duel : supabase/etape-96-challenge-noel.sql)
    if (donnees?.etat === "fini" && uid && donnees.champion?.id === uid) ctx.titres?.(["champion_noel"]);
  }

  // (l'exemple : les avatars des bots, le mien pour « Toi »)
  const avatarExemple = j => j.moi ? ctx.monAvatar?.() : TOUS_LES_BOTS.find(b => (b.nomFr ?? b.nom) === j.pseudo)?.av;
  // (27 décembre, demande du porteur du projet) un pseudo du classement se touche : la page d'un ami, sinon sa fiche de joueur
  // (pas le mien, ni ceux du classement d'exemple)
  const cliquable = j => !!j?.id && !j.moi && j.id !== uid && !!ctx.ouvrirJoueur;
  const ouvrir = e => {
    const b = e.target.closest(".nom-adv[data-id]"); if (!b) return;
    const x = donnees?.top?.find(l => l.joueur?.id === b.dataset.id); if (x) ctx.ouvrirJoueur(x.joueur);
  };
  $("challengeNoel")?.addEventListener("click", ouvrir);
  // (30 décembre, demande du porteur du projet) les 5 premiers seulement, et le classement entier à dérouler ; ma ligne reste en
  // vue si je suis plus loin. (On garde le dépliage ouvert quand le classement se rafraîchit.) Le serveur envoie les 20 premiers.
  const EN_VUE = 5;
  let toutOuvert = false;
  $("challengeNoel")?.addEventListener("toggle", e => { if (e.target.classList?.contains("challenge-tout")) toutOuvert = e.target.open; }, true);
  function render() {
    const el = $("challengeNoel"); if (!el) return;
    const etat = donnees?.etat || etatChallenge(jourParis());
    const exemple = versionDeTest() && etat !== "en_cours" && etat !== "fini";
    const d = exemple ? EXEMPLE : donnees;
    let corps = "";
    if (etat === "avant" && !exemple) corps = `<p class="challenge-etat">Il commence le <b>20 décembre</b> : prépare-toi !</p>`;
    else if (!uid && !exemple) corps = `<p class="hint">${charge ? "Crée ton compte (gratuit, sans mot de passe) pour participer au Challenge." : "Chargement du classement…"}</p>`;
    else if (!d) corps = `<p class="hint">${charge ? "Le classement n'est pas joignable pour l'instant. Réessaie dans un moment." : "Chargement du classement…"}</p>`;
    else {
      const m = d.moi;
      const fini = d.etat === "fini";
      const tete = fini ? (d.champion ? `<p class="challenge-etat">🎅 Champion de Noël : <b>${nom(d.champion)}</b> !</p>`
        : d.a_departager ? `<p class="challenge-etat">⚔️ Égalité en tête entre ${d.a_departager.map(j => `<b>${nom(j)}</b>`).join(" et ")} : un duel entre eux désignera le Champion de Noël !</p>` : "")
        : `<p class="challenge-etat">${m ? `Tu es <b>${rangTexte(m.rang)}</b> sur ${d.joueurs} avec <b>${m.points} points</b>.` : "Pas encore de points : joue un duel, ouvre ta case ou fais le match du jour !"}</p>`;
      const detail = m ? `<ul class="challenge-detail">${detailPoints(m).map(l => `<li>${esc(l)}</li>`).join("")}</ul>` : "";
      const ligne = x => `<li class="${x.joueur.moi || x.joueur.id === uid ? "moi" : ""}${x.rang <= 3 ? ` podium${x.rang}` : ""}"><span class="r">${x.rang <= 3 ? ["🥇", "🥈", "🥉"][x.rang - 1] : rangTexte(x.rang)}</span>`
        + `<span class="a">${(x.joueur.avatar || (exemple && avatarExemple(x.joueur))) ? avatarSVG(x.joueur.avatar || avatarExemple(x.joueur)) : ""}</span><span class="n">${cliquable(x.joueur) ? `<button class="linkbtn nom-adv" data-id="${esc(x.joueur.id)}">${nom(x.joueur)}</button>` : nom(x.joueur)}</span><span class="p">${x.points} pts</span></li>`;
      const tete5 = d.top.slice(0, EN_VUE), reste = d.top.slice(EN_VUE);
      const estMoi = x => x.joueur.moi || x.joueur.id === uid;
      const moiPlusLoin = m && m.rang > EN_VUE ? (d.top.find(estMoi) || { rang: m.rang, points: m.points, joueur: { moi: true, pseudo: tr("Toi"), avatar: ctx.monAvatar?.() } }) : null;
      const lignes = tete5.length ? `<ol class="challenge-top">${tete5.map(ligne).join("")}</ol>`
        + (reste.length ? `<details class="challenge-tout"${toutOuvert ? " open" : ""}><summary>${(d.joueurs || 0) > d.top.length ? tr("Voir les {n} premiers", { n: d.top.length }) : tr("Voir tout le classement ({n} joueurs)", { n: d.top.length })}</summary><ol class="challenge-top">${reste.map(ligne).join("")}</ol></details>` : "")
        + (moiPlusLoin ? `<ol class="challenge-top challenge-moi">${ligne(moiPlusLoin)}</ol>` : "") : "";
      corps = (exemple ? `<p class="hint">🧪 Version de test : un classement d'exemple, rien de vrai.</p>` : "") + tete + detail
        + (lignes || `<p class="hint">Personne n'a encore de points.</p>`);
    }
    el.innerHTML = `<h2 class="challenge-titre">🏆 Challenge de Noël</h2><p class="hint">Du 20 décembre au 6 janvier.</p>`
      // (5 décembre, demande du porteur du projet : moins d'explications ; la bague en grand, une accroche, le reste à déplier)
      + `<div class="challenge-prix"><span class="challenge-bague">${bagueGrande(datesChallenge(jourParis()).debut.slice(0, 4))}</span><p class="challenge-accroche">Une seule bague. Un seul Champion de Noël. Ce sera toi ?</p></div>`
      + `<details class="challenge-recompenses"><summary>🎁 Les autres récompenses</summary><p class="hint">Pour le 1er, à garder toute l'année :</p><ul><li>Le décor de camp <b>Nuit étoilée</b></li><li>Le trophée <b>Champion de Noël</b></li><li>Le <b>poignet brodé à ton pseudo</b></li><li>Un <b>chant de supporters à ton nom</b></li></ul>${enAnglais ? "" : `<p class="hint">Et pour tout le podium : son article dans les Cahiers.</p>`}</details>`
      + corps
      + `<details class="challenge-bareme"><summary>Comment gagner des points ?</summary><ul>${BAREME.map(([t, x]) => `<li><b>${t}</b>${enAnglais ? ":" : " :"} ${esc(tr(x))}</li>`).join("")}</ul></details>`;
  }
  // (4 décembre, demande du porteur du projet) la ligne du Challenge, dans la guirlande du calendrier (écran Jouer)
  let ligneChargee = false;
  function texteLigne() {
    const etat = donnees?.etat || etatChallenge(jourParis()), t = tr("🏆 Challenge de Noël");
    if (etat === "avant") return `${t}\n${tr("Dès le 20 décembre")}`;
    if (etat === "fini") return donnees?.champion ? `${t}\n${tr("🎅 {nom} champion !", { nom: donnees.champion.pseudo })}` : t;
    if (uid && !donnees && !ligneChargee) { ligneChargee = true; charger(); }
    const m = donnees?.moi;
    return m ? `${t}\n${tr("Tu es {a} ({n} pts)", { a: rangTexte(m.rang), n: m.points })}` : `${t}\n${tr("Jusqu'au 6 janvier")}`;
  }
  return { rafraichir: charger, render, texteLigne };
}
