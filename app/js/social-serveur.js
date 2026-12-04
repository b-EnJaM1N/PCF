// Échanges avec le serveur pour le classement, les amis et les cercles
// (fonctions de supabase/etape-4-classement.sql).
import { clientSupabase as client, verifier, essayer } from "./compte.js";

const rpc = (nom, args = {}) => essayer(async () => verifier(await client().rpc(nom, args)));

// Niveau officiel d'un ou plusieurs joueurs : Map id → { points, joues, gagnes, meilleur }.
export const classements = ids => essayer(async () => new Map(ids.length
  ? verifier(await client().from("classements").select("joueur,points,joues,gagnes,meilleur,division").in("joueur", ids)).map(c => [c.joueur, c])
  : []));

export const mesAmis = () => rpc("mes_amis");
// « Donner ton avis » (supabase/etape-63-avis.sql), avec ou sans compte.
export const donnerAvis = ({ note = null, texte = "", pseudo = "", origine = null, version = null }) =>
  rpc("donner_avis", { p_note: note, p_texte: texte, p_pseudo: pseudo, p_origine: origine, p_version: version });
// Le compteur de visites (supabase/etape-43-visites.sql), anonyme : une fois par jour, avec ou sans compte.
export const compterVisite = (origine, nouveau, revenu) => rpc("compter_visite", { p_origine: origine, p_nouveau: !!nouveau, p_revenu: !!revenu });
export const compterTroisMatchs = origine => rpc("compter_trois_matchs", { p_origine: origine });
export const compterMatch = origine => rpc("compter_match", { p_origine: origine });   // (étape 50 : un match terminé)
export const compterParcours = (origine, arrivee, etape) => rpc("compter_parcours", { p_origine: origine, p_arrivee: arrivee, p_etape: etape });   // (étape 58)
// Qui est en ligne (supabase/etape-39-en-ligne.sql) : « je suis là » toutes les minutes, et l'option pour le cacher.
export const jeSuisLa = enMatch => rpc("je_suis_la", { p_en_match: !!enMatch });
export const reglerPresence = visible => rpc("regler_presence", { p_visible: !!visible });
export const maPresenceVisible = () => rpc("ma_presence_visible");
export const demanderAmi = id => rpc("demander_ami", { p_joueur: id });            // → "envoyee" ou "amis"
export const repondreAmi = (id, accepte) => rpc("repondre_ami", { p_joueur: id, p_accepte: accepte });
export const retirerAmi = id => rpc("retirer_ami", { p_joueur: id });

// Le dossier d'un joueur (supabase/etape-32-dossier.sql) : les coups de ses 50 derniers matchs en ligne, vus de son côté.
export const dossierJoueur = id => rpc("dossier_joueur", { p_joueur: id });
// La fiche complète d'un joueur (supabase/etape-68-fiche-joueur.sql) et l'option « Cacher mes adversaires ».
export const ficheJoueur = id => rpc("fiche_joueur", { p_joueur: id });
export const reglerHistorique = cache => rpc("regler_historique", { p_cache: !!cache });
export const monHistoriqueCache = () => rpc("mon_historique_cache");

export const mesCercles = () => rpc("mes_cercles");                                  // → { cercles, invitations }
export const voirCercle = id => rpc("voir_cercle", { p_id: id });
// Le fil d'actualité du cercle (supabase/etape-65-fil-du-cercle.sql).
export const filCercle = id => rpc("fil_cercle", { p_id: id });
// Le Dossard 1 (supabase/etape-71-dossard.sql) : mes titres en cours, et le tenant du titre d'un cercle avec ses passages.
export const mesDossards = () => rpc("mes_dossards");
export const dossardDuCercle = id => rpc("dossard_du_cercle", { p_id: id });
// Les records du cercle (supabase/etape-74-records-cercle.sql) : tous les duels entre membres, ou seulement les tournois.
export const recordsCercle = (id, tournois = false) => rpc("records_cercle", { p_id: id, p_tournois: !!tournois });
export const recordsTournoi = id => rpc("records_tournoi", { p_tournoi: id });
export const publierUne = (duel, graine, citation) => rpc("publier_une", { p_duel: duel, p_graine: graine, p_citation: citation || null });
export const reagirFil = (cercle, duel, emoji) => rpc("reagir_fil", { p_cercle: cercle, p_duel: duel, p_emoji: emoji });
export const creerCercle = (nom, blason) => rpc("creer_cercle", { p_nom: nom, p_blason: blason });
export const modifierCercle = (id, nom, blason) => rpc("modifier_cercle", { p_id: id, p_nom: nom, p_blason: blason });
export const inviterCercle = (id, joueur) => rpc("inviter_cercle", { p_id: id, p_joueur: joueur });
export const repondreCercle = (id, accepte) => rpc("repondre_cercle", { p_id: id, p_accepte: accepte });
export const rejoindreCercle = code => rpc("rejoindre_cercle", { p_code: code });   // → { id, nom }
export const quitterCercle = id => rpc("quitter_cercle", { p_id: id });
export const exclureCercle = (id, joueur) => rpc("exclure_cercle", { p_id: id, p_joueur: joueur });
export const nommerResponsable = (id, joueur) => rpc("nommer_responsable", { p_id: id, p_joueur: joueur });
export const nouveauLienCercle = id => rpc("nouveau_lien_cercle", { p_id: id });
export const supprimerCercle = id => rpc("supprimer_cercle", { p_id: id });

// Tournois (supabase/etape-5-tournois.sql).
export const mesTournois = () => rpc("mes_tournois");
export const tournoisCercle = id => rpc("tournois_cercle", { p_cercle: id });
export const voirTournoi = id => rpc("voir_tournoi", { p_id: id });
export const creerTournoi = (nom, cercle, points, sets, duree) =>
  rpc("creer_tournoi", { p_nom: nom, p_cercle: cercle, p_points: points, p_sets: sets, p_duree: duree });   // → { id, code }
export const inscrireTournoi = id => rpc("inscrire_tournoi", { p_id: id });
export const rejoindreTournoi = code => rpc("rejoindre_tournoi", { p_code: code });                         // → { id, nom }
export const desinscrireTournoi = id => rpc("desinscrire_tournoi", { p_id: id });
// Les invitations à un tournoi de cercle (étape 76) : l'organisateur invite des membres ; l'invité s'inscrit ou dit « Non merci ».
export const invitablesTournoi = id => rpc("invitables_tournoi", { p_id: id });                          // → [{ id, pseudo, numero, avatar, etat }]
export const inviterTournoi = (id, joueurs) => rpc("inviter_tournoi", { p_id: id, p_joueurs: joueurs });  // → nombre de nouvelles invitations
export const mesInvitations = () => rpc("mes_invitations");                                              // → [{ tournoi, nom, mode, cercle, cercle_nom, de, enjeu }]
export const refuserInvitation = id => rpc("refuser_invitation", { p_id: id });
export const lancerTournoi = id => rpc("lancer_tournoi", { p_id: id });
export const annulerTournoi = id => rpc("annuler_tournoi", { p_id: id });
export const jouerMatchTournoi = id => rpc("jouer_match_tournoi", { p_match: id });                        // → le duel
// Caler un match de tournoi (étape 84) : → { echeance, mode, creneaux: { propose_par, plages, statut, rdv, moi_la, adv_la } | null }
export const creneauxDe = id => rpc("creneaux_de", { p_match: id });
export const proposerCreneaux = (id, plages) => rpc("proposer_creneaux", { p_match: id, p_plages: plages });
export const choisirCreneau = (id, heure) => rpc("choisir_creneau", { p_match: id, p_heure: heure });
export const declinerCreneaux = id => rpc("decliner_creneaux", { p_match: id });
export const presentRdv = id => rpc("present_rdv", { p_match: id });
export const forfaitRdv = id => rpc("forfait_rdv", { p_match: id });
// Championnat du cercle (supabase/etape-35-championnat.sql) : p_jours = 3, 7 ou 14 ; enjeu facultatif.
// hebdo (étape 36) : une édition chaque semaine, du lundi 12 h au dimanche 22 h.
// options (étape 66, seulement si on en donne) : { poules, playoffs, ko_points, ko_sets, fin_points, fin_sets, garder_poules }.
export const creerChampionnat = (nom, cercle, points, sets, jours, allerRetour, enjeu = null, hebdo = false, options = null) =>
  rpc("creer_championnat", { p_nom: nom, p_cercle: cercle, p_points: points, p_sets: sets, p_jours: jours, p_aller_retour: allerRetour, p_enjeu: enjeu, p_hebdo: hebdo,
    ...(options ? { p_options: options } : {}) });   // → { id, code }
// (étape 87) L'organisateur avance ou recule la date limite des poules (p_jours : de -30 à 30). → le tournoi (comme voirTournoi)
export const decalerCalendrier = (id, jours) => rpc("decaler_calendrier", { p_id: id, p_jours: jours });
// (étape 88) L'organisateur disqualifie un joueur de son championnat. → le tournoi (comme voirTournoi)
export const disqualifierJoueur = (id, joueur) => rpc("disqualifier_joueur", { p_id: id, p_joueur: joueur });
export const arreterSerie = id => rpc("arreter_serie", { p_id: id });
export const effacerEnjeuTournoi = id => rpc("effacer_enjeu_tournoi", { p_id: id });

// Sit & Go publics (supabase/etape-6-sit-and-go.sql).
export const sallesSng = () => rpc("salles_sit_and_go");                         // → { salles: [{ taille, inscrits }], mien }
export const rejoindreSng = (taille, mise = 0) => rpc("rejoindre_sit_and_go", { p_taille: taille, p_mise: mise });
export const presenceSng = () => rpc("presence_sit_and_go");                    // → mon Sit & Go, ou null
export const quitterSng = () => rpc("quitter_sit_and_go");

// Partie rapide (supabase/etape-7-partie-rapide.sql)
export const chercherPartie = (format, mise = 0) => rpc("chercher_partie", { p_format: format, p_mise: mise });   // → { duel } ou { attente, depuis, en_attente, maintenant }
export const quitterPartie = () => rpc("quitter_partie");
export const fileRapide = () => rpc("file_partie_rapide");                            // → { officiel, eclair } : joueurs en attente

// Signaler un joueur (supabase/etape-10-moderation.sql) : motif « pseudo », « avatar » ou « comportement ».
export const signalerJoueur = (id, motif, detail) => rpc("signaler_joueur", { p_joueur: id, p_motif: motif, p_detail: detail || null });   // → "envoye" ou "deja"

// Freeroll de 20 h, défis du jour, classement du mois (supabase/etape-15-freeroll.sql).
export const freeroll = () => rpc("freeroll_du_jour");
export const inscrireFreeroll = () => rpc("inscrire_freeroll");
export const desinscrireFreeroll = () => rpc("desinscrire_freeroll");
export const defisDuJour = () => rpc("defis_du_jour");
export const validerDefi = id => rpc("valider_defi", { p_defi: id });
export const classementMois = () => rpc("classement_mois");
// Le classement d'une division (0 Bronze … 4 Diamant), avec ma place (supabase/etape-31-divisions.sql).
export const classementDivision = d => rpc("classement_division", { p_division: d });

// Les tournois programmés (supabase/etape-18-tournois-programmes.sql) : { maintenant, tournois, tenant }.
export const programmes = () => rpc("tournois_programmes");
export const inscrireProgramme = cle => rpc("inscrire_programme", { p_cle: cle });
export const desinscrireProgramme = cle => rpc("desinscrire_programme", { p_cle: cle });

// La boutique (supabase/etape-17-boutique.sql) : { achats, vitrine, solde } ; acheter → la même chose, avec l'article acheté.
export const boutique = () => rpc("boutique");
export const acheter = id => rpc("acheter", { p_article: id });
// Le calendrier de l'Avent (supabase/etape-89-calendrier-avent.sql) : { jour, cases, rattrapages_du_jour, achats, solde } ;
// ouvrir une case → la même chose, avec la case ouverte et son cadeau.
export const monAvent = () => rpc("mon_avent");
export const ouvrirCaseAvent = (num, via) => rpc("ouvrir_case_avent", { p_num: num, p_via: via });
// Le Challenge de Noël (supabase/etape-96-challenge-noel.sql) : le classement, et le résultat de mon match du jour.
export const classementChallenge = () => rpc("classement_challenge");
export const noterMdjChallenge = gagne => rpc("noter_mdj_challenge", { p_gagne: gagne });
