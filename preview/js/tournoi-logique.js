// Tournois en ligne : ce que le téléphone déduit de l'état envoyé par le serveur.
// Aucune connexion réseau ici : ces fonctions sont testées automatiquement.
import { enAnglais } from "./langue.js";

// Nom d'un tour d'après le nombre de tours restants : « Finale », « Demi-finales »…
const TOURS = [["Finale", "la finale", "ta finale"], ["Demi-finales", "une demi-finale", "ta demi-finale"],
  ["Quarts de finale", "un quart de finale", "ton quart de finale"], ["Huitièmes de finale", "un huitième de finale", "ton huitième de finale"],
  ["Seizièmes de finale", "un seizième de finale", "ton seizième de finale"]];
export const nomTour = (tour, nbTours) => (TOURS[nbTours - tour] || [`Tour ${tour}`])[0];
export const monTour = (tour, nbTours) => (TOURS[nbTours - tour] || [, , `ton match du tour ${tour}`])[2];

export const DUREES = [[15, "15 min"], [60, "1 h"], [1440, "24 h"], [4320, "3 jours"]];
const DUREES_EN = { 15: "15 min", 60: "1 hour", 1440: "24 hours", 4320: "3 days" };
export const texteDuree = minutes => (enAnglais ? DUREES_EN[minutes] : null) || (DUREES.find(([m]) => m === minutes) || [, `${minutes} min`])[1];

// Temps restant avant la date limite : « 12 min », « 3 h 05 », « 2 j 4 h », ou null si c'est passé.
export function texteReste(echeance, maintenant = Date.now()) {
  if (!echeance) return null;
  const s = Math.floor((new Date(echeance).getTime() - maintenant) / 1000);
  if (s <= 0) return null;
  if (s < 60) return `${s} s`;
  const min = Math.floor(s / 60), h = Math.floor(min / 60), j = Math.floor(h / 24);
  if (h < 1) return `${min} min`;
  if (j < 1) return enAnglais ? `${h}h${String(min % 60).padStart(2, "0")}` : `${h} h ${String(min % 60).padStart(2, "0")}`;
  return enAnglais ? `${j}d ${h % 24}h` : `${j} j ${h % 24} h`;
}

// Comment un match a été décidé.
export const texteFin = fin => ({ score: "", forfait: "forfait", abandon: "abandon", exempt: "exempt", tete_de_serie: "non joué : tête de série", double_forfait: "non joué" }[fin] ?? "");

// Mon match à jouer (ou null), avec mon côté et mon adversaire. En direct, les tours ne sont pas synchronisés :
// mon match peut être d'un tour plus ancien que le tour le plus avancé du tableau.
// En championnat, tous mes matchs sont jouables : d'abord celui en cours, puis celui où l'on m'attend.
export function monMatch(t, uid) {
  if (!t || t.phase !== "en_cours") return null;
  const urgence = x => !x.duel ? 2 : ["presentation", "jeu", "entre_sets"].includes(x.duel.phase) ? 0 : x.duel.phase === "attente" && x.duel.j0 !== uid ? 1 : 2;
  const m = mesMatchsRestants(t, uid).sort((a, b) => a.tour - b.tour || urgence(a) - urgence(b) || a.position - b.position)[0];
  if (!m) return null;
  const moi = m.j0?.id === uid ? 0 : 1;
  return { match: m, moi, adversaire: moi === 0 ? m.j1 : m.j0, essai: moi === 0 ? m.essai0 : m.essai1, essaiAdv: moi === 0 ? m.essai1 : m.essai0 };
}

// Mes matchs pas encore décidés.
// (championnat avec playoffs : seulement le tour en cours ; les matchs des tours suivants sont déjà dans le tableau)
export const mesMatchsRestants = (t, uid) => (t?.matchs || []).filter(x => !x.fin && [x.j0?.id, x.j1?.id].includes(uid)
  && (t.mode !== "championnat" || !t.tour || (x.tour || 1) === t.tour));

// Les matchs rangés par tour : [[tour 1…], [tour 2…], …]
export function tableau(t) {
  const tours = [];
  for (const m of t.matchs || []) (tours[m.tour - 1] ||= []).push(m);
  return tours.map(ms => ms.sort((a, b) => a.position - b.position));
}

// Une ligne de résumé pour les listes.
export function resume(t, maintenant = Date.now()) {
  if (t.phase === "inscriptions" && t.mode === "championnat" && t.depart) return `Semaine n° ${t.edition} · inscriptions ouvertes · ${t.inscrits} joueur${t.inscrits > 1 ? "s" : ""} · départ ${texteDepart(t.depart)}`;
  if (t.phase === "inscriptions") return `Inscriptions ouvertes · ${t.inscrits} joueur${t.inscrits > 1 ? "s" : ""}`;
  if (t.phase === "annule") return "Annulé";
  if (t.phase === "termine") return t.vainqueur ? `🏆 ${t.vainqueur.pseudo}#${t.vainqueur.numero}` : "Terminé";
  const reste = texteReste(t.echeance, maintenant);
  if (t.mode === "championnat") return `${t.hebdo || t.serie ? `Semaine n° ${t.edition} · ` : ""}Championnat en cours${reste ? ` · reste ${reste}` : ""}${t.a_jouer ? " · des matchs à jouer" : ""}`;
  return `${nomTour(t.tour, t.nb_tours)}${reste ? ` · reste ${reste}` : ""}${t.a_jouer ? " · à toi de jouer !" : t.elimine ? " · parcours terminé" : ""}`;
}

// ---------------------------------------------------------------- le championnat du cercle
export const DUREES_CHAMPIONNAT = [[3, "3 jours"], [7, "1 semaine"], [14, "2 semaines"]];
export const MAX_CHAMPIONNAT = 10;   // comme _max_championnat() dans supabase/etape-35-championnat.sql
// Nombre de matchs de chaque joueur, et au total.
export const matchsParJoueur = (n, allerRetour) => (n - 1) * (allerRetour ? 2 : 1);
export const matchsTotal = (n, allerRetour) => n * (n - 1) / 2 * (allerRetour ? 2 : 1);
export const texteDureeChampionnat = minutes => { const n = Math.round(minutes / 1440); if (enAnglais) return n === 7 ? "1 week" : n === 14 ? "2 weeks" : `${n} day${n > 1 ? "s" : ""}`; return n === 7 ? "1 semaine" : n === 14 ? "2 semaines" : `${n} jour${n > 1 ? "s" : ""}`; };
// (étape 87, 21 novembre) Les durées que l'organisateur choisit, en jours entiers.
export const JOURS_MIN = 1, JOURS_MAX = 30;
// Le champion du cercle : le vainqueur du dernier championnat terminé (liste dans l'ordre du serveur, ou n'importe quel ordre).
export function championDuCercle(tournois) {
  const finis = (tournois || []).filter(t => t.mode === "championnat" && t.phase === "termine" && t.vainqueur);
  finis.sort((a, b) => Date.parse(b.fini_le || 0) - Date.parse(a.fini_le || 0));
  return finis[0]?.vainqueur || null;
}
// Le départ d'une édition de la semaine, à l'heure de Paris : « lundi 12 octobre à 12 h ».
export const texteDepart = depart => `${new Date(depart).toLocaleDateString(enAnglais ? "en-GB" : "fr-FR", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Paris" })} ${enAnglais ? "at 12:00" : "à 12 h"}`;
// Le dernier du classement (celui qui s'y colle), ou null.
export const dernierDuClassement = classement => (classement?.length ? classement[classement.length - 1].joueur : null);

// ---------------------------------------------------------------- poules, playoffs et playouts (supabase/etape-66, 11 novembre)
export const LETTRES_POULES = ["A", "B", "C", "D"];
export const MIN_PAR_POULE = 3;
// Le nombre de poules qu'on aura vraiment avec n joueurs (au moins 3 par poule), comme _composer_poules.
export const poulesReelles = (n, poules) => Math.max(1, Math.min(poules, Math.floor(n / MIN_PAR_POULE)));
// Le nombre de tours d'élimination directe, comme _tours_ko.
export function toursKo(poules, n) {
  if (poules === 1) return n <= 3 ? 1 : n <= 5 ? 2 : 3;
  if (poules === 2) return Math.floor(n / 2) >= 5 ? 3 : 2;
  return 3;
}
// Qui se qualifie, en mots.
export function textePlayoffs(n, poules) {
  const p = poulesReelles(n, poules);
  if (p === 1) return n <= 3 ? "finale entre les 2 premiers" : n <= 5 ? "demi-finales (1er contre 4e, 2e contre 3e), puis la finale"
    : "façon Top 14 : le 1er et le 2e directement en demi-finales, barrages 3e contre 6e et 4e contre 5e";
  if (p === 2) return Math.floor(n / 2) >= 5 ? "les 4 premiers de chaque poule en quarts de finale croisés"
    : "les 2 premiers de chaque poule en demi-finales croisées";
  if (p === 3) return "les 2 premiers de chaque poule et les 2 meilleurs 3es en quarts de finale";
  return "les 2 premiers de chaque poule en quarts de finale croisés";
}
// Où en est le championnat : « Saison », ou l'étape du tour en cours (« Demi-finales »…).
export function phaseChampionnat(t) {
  if (!t || (t.tour || 1) <= 1) return "Saison";
  const m = (t.matchs || []).find(x => x.tour === t.tour && x.phase === "playoff");
  const e = m?.etape || "Playoffs";
  return e === "Finale" ? "Finale" : e.replace(/^Quart de finale$/, "Quarts de finale").replace(/^Demi-finale$/, "Demi-finales").replace(/^Barrage$/, "Barrages");
}
// Le tableau final : les matchs des playoffs et des playouts rangés par tour, avec leur étape.
// → { playoffs: [{ etape, matchs }], playouts: [{ etape, matchs }] }
export function tableauFinal(t) {
  const ranger = phase => {
    const tours = new Map();
    for (const m of (t?.matchs || []).filter(x => x.phase === phase)) (tours.get(m.tour) || tours.set(m.tour, []).get(m.tour)).push(m);
    return [...tours.entries()].sort((a, b) => a[0] - b[0])
      .map(([, ms]) => ({ etape: ms[0].etape || "", matchs: ms.sort((a, b) => a.position - b.position) }));
  };
  return { playoffs: ranger("playoff"), playouts: ranger("playout") };
}
// Celui qui s'y colle : décidé par le serveur (playouts), sinon le dernier du classement.
export const quiSyColle = t => t?.dernier || (t?.phase === "termine" ? dernierDuClassement(t.classement) : null);

// Liens d'invitation : https://…/PCF/?tournoi=CODE
export const lienTournoi = (base, code) => `${base}?tournoi=${encodeURIComponent(code)}`;
export const codeTournoiDepuisAdresse = recherche => {
  const c = new URLSearchParams(recherche || "").get("tournoi");
  return c && /^[a-z0-9]{6,20}$/i.test(c) ? c : null;
};

// Sit & Go : durée approximative (matchs en sets de 11, 2 sets gagnants, environ 5 min chacun).
export const TAILLES_SNG = [2, 8, 16, 32, 64];   // 2 : le heads-up (un seul match)
export const dureeSng = taille => (enAnglais ? ({ 2: "5 to 10 min", 8: "15 to 20 min", 16: "20 to 25 min", 32: "25 to 35 min", 64: "30 to 40 min" }[taille] || "") : null) ?? ({ 2: "5 à 10 min", 8: "15 à 20 min", 16: "20 à 25 min", 32: "25 à 35 min", 64: "30 à 40 min" }[taille] || "");

// En direct : j'ai gagné mon match et j'attends mon prochain adversaire. Renvoie null sinon, ou
// { tour (le tour de mon prochain match), voisin (le match d'où sortira mon adversaire, s'il existe), minutes (estimation) }.
export function attente(t, uid) {
  if (!t || t.phase !== "en_cours" || t.mode !== "direct" || monMatch(t, uid)) return null;
  const miens = (t.matchs || []).filter(m => [m.j0?.id, m.j1?.id].includes(uid)).sort((a, b) => b.tour - a.tour);
  const der = miens[0];
  if (!der || der.vainqueur !== uid || der.tour >= t.nb_tours) return null;
  if ((t.matchs || []).some(m => m.tour === der.tour + 1 && m.position === Math.ceil(der.position / 2))) return null;
  const pos = der.position % 2 ? der.position + 1 : der.position - 1;
  const voisin = (t.matchs || []).find(m => m.tour === der.tour && m.position === pos) || null;
  return { tour: der.tour + 1, voisin, minutes: voisin ? minutesRestantes(voisin, t) : null };
}

// Estimation grossière du temps qu'il reste à un match (en minutes, au moins 1) : environ 2 min 30 par set de 11 points.
export function minutesRestantes(m, t) {
  const parSet = 2.5 * (t.points_par_set || 11) / 11, sg = t.sets_gagnants || 2;
  const d = m.duel;
  if (!d || d.phase === "attente" || d.phase === "presentation") return Math.max(1, Math.round((sg + 0.5) * parSet + 0.5));
  const sets = d.sets || [0, 0], pts = d.points || [0, 0];
  const restants = sg - Math.max(...sets), fait = Math.min(0.9, Math.max(...pts) / (t.points_par_set || 11));
  return Math.max(1, Math.round((restants - fait) * parSet));
}

// ---------------------------------------------------------------- les invitations à un tournoi de cercle (étape 76, 14 novembre)
// Où en est un membre que l'organisateur peut inviter (invitables_tournoi) : inscrit, invité (sans réponse), « Non merci », ou rien.
export const ETATS_INVITE = { inscrit: "✅ Inscrit", invite: "📨 Invité", refuse: "🙅 « Non merci »" };
// Un membre déjà inscrit, ou invité sans avoir encore répondu, n'est pas à cocher ; un « Non merci » peut être réinvité.
export const invitable = m => !m.etat || m.etat === "refuse";
// Le texte d'une invitation reçue (mes_invitations) : « Benja-Main t'invite au tournoi « Coupe du vendredi » ».
export function texteInvitation(i) {
  const quoi = i.mode === "championnat" ? "au championnat" : "au tournoi";
  return `${i.de?.pseudo || "L'organisateur"} t'invite ${quoi} « ${i.nom} »`;
}
// Les invitations reçues pour les tournois d'un cercle.
export const invitationsDuCercle = (liste, cercle) => (liste || []).filter(i => i.cercle === cercle);
