// PCF — fonction « notifier » (Supabase Edge Function) : envoie les notifications sur les téléphones.
//
// À créer dans Supabase (voir supabase/LISEZMOI.md) : « Edge Functions » → « Deploy a new function »
// → « Via Editor » → nom : notifier → coller tout ce fichier → « Deploy », puis désactiver « Verify JWT ».
//
// Deux usages :
//  * { action: "cle" }      → renvoie la clé publique d'envoi (le téléphone en a besoin pour s'abonner) ;
//  * { notification: 123 }  → envoie la notification n° 123 (inscrite par la base, voir etape-11-notifications.sql)
//                             et note le résultat (etape-12-test-notification.sql).
// Les clés d'envoi sont créées ici au premier appel et gardées dans la base (table config_push) :
// aucune clé secrète n'est écrite dans le code. Chaque notification n'est envoyée qu'une fois.

const ADRESSE_APPLI = "https://handslam.fr/";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

// ---------------------------------------------------------------- les messages (testés automatiquement)
export const texteFormat = (points: number, sets: number) =>
  `Sets de ${points} point${points > 1 ? "s" : ""} · ${sets === 1 ? "match en 1 set" : `${sets} sets gagnants`}`;

// L'heure de Paris, à la française : « 12 h 30 », « 18 h ».
export const heureParis = (date: string) => {
  const [h, m] = new Date(date).toLocaleTimeString("fr-FR", { timeZone: "Europe/Paris", hour: "2-digit", minute: "2-digit" }).split(":");
  return `${Number(h)} h${m === "00" ? "" : ` ${m}`}`;
};

// Le jour d'une date à Paris, comparé à maintenant : « aujourd'hui », « demain », ou « jeudi » (étape 86).
const jourIso = (d: Date) => d.toLocaleDateString("fr-CA", { timeZone: "Europe/Paris" });
export function jourParisRelatif(date: string, maintenant = new Date()) {
  const d = new Date(date), demain = new Date(maintenant.getTime() + 864e5);
  if (jourIso(d) === jourIso(maintenant)) return "aujourd'hui";
  if (jourIso(d) === jourIso(demain)) return "demain";
  return d.toLocaleDateString("fr-FR", { timeZone: "Europe/Paris", weekday: "long" });
}
// Le jour et l'heure d'un rendez-vous, à Paris : « jeudi à 21 h », « aujourd'hui à 19 h ».
export const jourHeureParis = (date: string, maintenant = new Date()) => `${jourParisRelatif(date, maintenant)} à ${heureParis(date)}`;
// Un créneau : « aujourd'hui à 19 h » (heure fixe : un quart d'heure) ou « demain entre 20 h et 22 h ».
export function texteCreneauParis(p: { debut: string; fin: string }, maintenant = new Date()) {
  const fixe = new Date(p.fin).getTime() - new Date(p.debut).getTime() === 15 * 60e3;
  return fixe ? jourHeureParis(p.debut, maintenant) : `${jourParisRelatif(p.debut, maintenant)} entre ${heureParis(p.debut)} et ${heureParis(p.fin)}`;
}

// evenement : "defi" | "accepte" | "attend" | "tournoi" | "test" | "freeroll" | "programme" | "invitation"
//   | "ami_demande" | "ami_accepte" | "invitation_cercle" (étape 79) ; duel : la ligne du duel ;
// adv : { pseudo, numero } de l'adversaire (pour « invitation » : celui qui invite) ; tournoi : { nom, depart, mode } (tournoi programmé,
// ou tournoi auquel on est invité).
// cercle : { nom } (invitation dans un cercle).
// Programmer un match de tournoi (étape 84) : "creneaux" | "rdv_fixe" | "rdv_decline" | "rdv_rappel" | "rdv_heure" ; adv : l'autre joueur ;
// quand : l'heure du rendez-vous.
// Le calendrier d'un championnat (étape 87) : "poules_24h" (plus que 24 h ; quand : la date limite) | "calendrier" (l'organisateur,
// adv, a changé la date limite ; quand : la nouvelle).
export function message(evenement: string, duel: any, adv: { pseudo: string; numero: number }, tournoi?: { nom: string; depart?: string; mode?: string; playoffs?: boolean }, cercle?: { nom: string }, quand?: string,
  plages?: { debut: string; fin: string }[], ref?: string) {
  if (evenement === "test") return {
    titre: "🔔 Notification de test", texte: "Si tu lis ceci, les notifications marchent sur ce téléphone !", url: "./", tag: "test",
  };
  // (étape 90, 24 novembre) le 1er décembre : le calendrier de l'Avent est ouvert
  if (evenement === "avent") return {
    titre: "🎄 Le calendrier de l'Avent est ouvert !",
    texte: "Une case par jour jusqu'au 24 : réussis le défi du jour pour gagner les pulls moches, des jetons… et le Gant du Père Noël.",
    url: "./?ouvrir=avent", tag: "avent",
  };
  if (evenement === "freeroll") return {
    titre: "🌙 Le freeroll commence dans 10 minutes",
    texte: "Ouvre HandSlam et garde l'appli ouverte : le tournoi démarre à 20 h avec les inscrits présents.",
    url: "./?ouvrir=freeroll", tag: "freeroll",
  };
  if (evenement === "programme") return {
    titre: `🗓️ ${tournoi?.nom || "Ton tournoi"} commence dans 10 minutes`,
    texte: `Ouvre HandSlam et garde l'appli ouverte : le tournoi démarre à ${tournoi?.depart ? heureParis(tournoi.depart) : "l'heure"} avec les inscrits présents.`,
    url: "./?ouvrir=programmes", tag: "programme",
  };
  // (étape 87, 21 novembre) le calendrier d'un championnat
  if (evenement === "poules_24h") return {
    titre: `⏳ Plus que 24 h pour jouer tes matchs${tournoi?.playoffs ? " de poule" : ""}`,
    texte: `${tournoi?.nom || "Ton championnat"}${quand ? ` : date limite ${jourHeureParis(quand)}` : ""}. Un match pas joué à temps est perdu, sauf pour celui qui a essayé de le jouer.`,
    url: "./?ouvrir=tournois", tag: `echeance-${tournoi?.nom || ""}`,
  };
  if (evenement === "calendrier") return {
    titre: `📅 ${tournoi?.nom || "Ton championnat"} : nouvelle date limite${tournoi?.playoffs ? " des poules" : ""}`,
    texte: `${adv.pseudo}#${adv.numero}, l'organisateur, l'a fixée ${quand ? jourHeureParis(quand) : "à une autre date"}.`,
    url: "./?ouvrir=tournois", tag: `echeance-${tournoi?.nom || ""}`,
  };
  // (étape 88) l'organisateur (adv) a annulé le championnat
  if (evenement === "tournoi_annule") return {
    titre: `🚫 Championnat annulé : ${tournoi?.nom || ""}`.trimEnd(),
    texte: `Décision de l'organisateur, ${adv.pseudo}#${adv.numero}. Les matchs déjà joués restent, mais il n'y aura pas de champion.`,
    url: "./?ouvrir=tournois", tag: `echeance-${tournoi?.nom || ""}`,
  };
  // (étape 88) l'organisateur (adv) a disqualifié le joueur
  if (evenement === "disqualifie") return {
    titre: `❌ Tu es disqualifié de ${tournoi?.nom || "ce championnat"}`,
    texte: `Décision de l'organisateur, ${adv.pseudo}#${adv.numero}. Tes matchs pas encore joués sont perdus par forfait.`,
    url: "./?ouvrir=tournois", tag: `echeance-${tournoi?.nom || ""}`,
  };
  const qui = `${adv.pseudo}#${adv.numero}`;
  // Programmer un match de tournoi (étape 84, 20 novembre).
  const du = tournoi?.nom ? ` (${tournoi.nom})` : "";
  // (étape 85 : un défi programmé, sans tournoi, ouvre « Défis »)
  const ouvrirRdv = tournoi ? "./?ouvrir=tournois" : "./?ouvrir=duels";
  // (étape 86 : la notification dit tout, et celle d'un défi remplace « X te défie » sur le téléphone, même étiquette)
  const tag = ref ? `duel-${ref}` : `rdv-${qui}`, defi = !tournoi, leDefi = defi ? "votre défi" : `votre match${du}`;
  if (evenement === "creneaux") {
    const p = plages || [], un = p.length === 1 ? texteCreneauParis(p[0]) : null;
    return defi
      ? { titre: `📅 ${qui} te propose un défi${un ? ` ${un}` : p.length > 1 ? ` : ${p.length} créneaux` : ""}`, texte: "Touche pour accepter, proposer un autre horaire ou décliner.", url: ouvrirRdv, tag }
      : { titre: `📅 ${qui} te propose un horaire${un ? ` : ${un}` : p.length > 1 ? ` : ${p.length} créneaux` : ""}`, texte: `Pour votre match${du}. Touche pour accepter, proposer un autre horaire ou décliner.`, url: ouvrirRdv, tag };
  }
  if (evenement === "rdv_fixe") return {
    titre: `✅ ${qui} a accepté${quand ? ` : ${jourHeureParis(quand)}` : ""}`, texte: `Rendez-vous pour ${leDefi}. Tu recevras un rappel 10 minutes avant.`, url: ouvrirRdv, tag,
  };
  if (evenement === "rdv_decline") return defi
    ? { titre: `❌ ${qui} a décliné ton défi`, texte: "Tu peux lui en proposer un autre quand tu veux.", url: ouvrirRdv, tag }
    : { titre: `❌ ${qui} ne peut pas à cet horaire`, texte: `Pour votre match${du} : touche pour proposer un autre horaire.`, url: ouvrirRdv, tag };
  if (evenement === "rdv_rappel") return {
    titre: defi ? "⏰ Ton défi dans 10 minutes" : "⏰ Ton match dans 10 minutes", texte: `Contre ${qui}${quand ? `, à ${heureParis(quand)}` : ""}${du}. Prépare-toi !`, url: ouvrirRdv, tag,
  };
  if (evenement === "rdv_heure") return {
    titre: defi ? "🏆 C'est l'heure de ton défi !" : "🏆 C'est l'heure de ton match !", texte: `Contre ${qui}${du} : touche pour rejoindre, le match démarre dès que vous êtes là tous les deux.`, url: ouvrirRdv, tag,
  };
  // Les amis et les cercles (étape 79, 15 novembre) : adv est celui qui demande, accepte ou invite.
  if (evenement === "ami_demande") return {
    titre: `🤝 ${qui} veut être ton ami`, texte: "Touche pour accepter ou refuser.", url: "./?ouvrir=amis", tag: `ami-${qui}`,
  };
  if (evenement === "ami_accepte") return {
    titre: `✅ ${qui} a accepté ta demande d'ami`, texte: "Vous êtes amis : défie-le quand tu veux !", url: "./?ouvrir=amis", tag: `ami-${qui}`,
  };
  if (evenement === "invitation_cercle") return {
    titre: `🏰 ${qui} t'invite dans le cercle ${cercle?.nom || ""}`.trimEnd(), texte: "Touche pour rejoindre le cercle (ou refuser).",
    url: "./?ouvrir=amis", tag: `cercle-${cercle?.nom || ""}`,
  };
  // Invitation à un tournoi de cercle (étape 76, 14 novembre).
  if (evenement === "invitation") return {
    titre: `📨 ${qui} t'invite ${tournoi?.mode === "championnat" ? "au championnat" : "au tournoi"} ${tournoi?.nom || ""}`.trimEnd(),
    texte: "Touche pour t'inscrire (ou dire « Non merci »).",
    url: "./?ouvrir=invitations", tag: `invitation-${tournoi?.nom || ""}`,
  };
  if (evenement === "defi") return {
    titre: `⚔️ ${qui} te défie !`,
    texte: `${texteFormat(duel.points_par_set, duel.sets_gagnants)} · ${duel.classe ? "duel officiel" : "duel amical"}. Touche pour répondre.`,
    url: "./?ouvrir=duels", tag: `duel-${duel.id}`,
  };
  if (evenement === "accepte") return {
    titre: `✅ ${qui} a accepté ton défi !`, texte: "Il t'attend dans la salle d'attente : touche pour le rejoindre.",
    url: "./?ouvrir=duels", tag: `duel-${duel.id}`,
  };
  // Salle d'attente d'un défi accepté (étape 40) : l'autre y est, et m'attend.
  if (evenement === "attend") return {
    titre: `⏳ ${qui} t'attend !`, texte: "Votre défi est prêt : touche pour le rejoindre, le match démarre dès que tu arrives.",
    url: "./?ouvrir=duels", tag: `duel-${duel.id}`,
  };
  return {
    titre: "🏆 Ton match de tournoi est prêt",
    texte: duel.phase === "presentation" ? `Contre ${qui}. Tu as 60 secondes pour arriver !` : `${qui} t'attend pour votre match.`,
    url: "./?ouvrir=tournois", tag: `duel-${duel.id}`,
  };
}

// ---------------------------------------------------------------- le service
const reponse = (corps: unknown, statut = 200) =>
  new Response(JSON.stringify(corps), { status: statut, headers: { ...CORS, "Content-Type": "application/json" } });

async function servir(req: Request) {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const { createClient } = await import("npm:@supabase/supabase-js@2");
  const webpush = (await import("npm:web-push@3.6.7")).default;
  // @ts-ignore : Deno est fourni par Supabase
  const sb = createClient(Deno.env.get("SUPABASE_URL"), Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"));
  const corps = await req.json().catch(() => ({}));

  // Les clés d'envoi : créées une seule fois, puis relues.
  let { data: cles } = await sb.from("config_push").select("publique, privee").eq("id", 1).maybeSingle();
  if (!cles) {
    const k = webpush.generateVAPIDKeys();
    await sb.from("config_push").upsert({ id: 1, publique: k.publicKey, privee: k.privateKey }, { onConflict: "id", ignoreDuplicates: true });
    ({ data: cles } = await sb.from("config_push").select("publique, privee").eq("id", 1).single());
  }
  if (corps.action === "cle") return reponse({ cle: cles.publique });

  const id = Number(corps.notification);
  if (!id) return reponse({ erreur: "notification manquante" }, 400);
  // On « prend » la notification : si elle est déjà partie, on ne la renvoie pas.
  const { data: notif } = await sb.from("notifications").update({ envoye_le: new Date().toISOString() })
    .eq("id", id).is("envoye_le", null).select("duel_id, joueur, evenement, tournoi_id, de, cercle_id, quand, plages, ref_duel").maybeSingle();
  if (!notif) return reponse({ ok: true, deja: true });
  let duel: any = null, adv: any = null;
  if (notif.duel_id) {
    ({ data: duel } = await sb.from("duels").select("*").eq("id", notif.duel_id).single());
    const advId = duel.j0 === notif.joueur ? duel.j1 : duel.j0;
    ({ data: adv } = await sb.from("profils").select("pseudo, numero").eq("id", advId).single());
  }
  if (!notif.duel_id && notif.de) ({ data: adv } = await sb.from("profils").select("pseudo, numero").eq("id", notif.de).maybeSingle());   // qui invite
  let tournoi: any = null;
  if (notif.tournoi_id) ({ data: tournoi } = await sb.from("tournois").select("nom, depart, mode, playoffs").eq("id", notif.tournoi_id).maybeSingle());
  let cercle: any = null;
  if (notif.cercle_id) ({ data: cercle } = await sb.from("cercles").select("nom").eq("id", notif.cercle_id).maybeSingle());
  const m = message(notif.evenement, duel, adv || { pseudo: "Un joueur", numero: 0 }, tournoi || undefined, cercle || undefined, notif.quand || undefined, notif.plages || undefined, notif.ref_duel || undefined);

  webpush.setVapidDetails(ADRESSE_APPLI, cles.publique, cles.privee);
  const { data: abonnements } = await sb.from("abonnements_push").select("endpoint, p256dh, auth").eq("joueur", notif.joueur);
  let envoyees = 0; const erreurs: string[] = [];
  for (const a of abonnements || []) {
    try {
      // urgency « high » : sinon Android met l'envoi en attente quand le téléphone est en veille (5 à 10 min de retard).
      await webpush.sendNotification({ endpoint: a.endpoint, keys: { p256dh: a.p256dh, auth: a.auth } }, JSON.stringify(m), { TTL: 600, urgency: "high" });
      envoyees++;
    } catch (e: any) {
      // Appareil désabonné (application désinstallée, notifications coupées) : on l'oublie.
      if (e?.statusCode === 404 || e?.statusCode === 410) await sb.from("abonnements_push").delete().eq("endpoint", a.endpoint);
      erreurs.push(e?.statusCode ? `refus ${e.statusCode}` : String(e?.message || e).slice(0, 80));
    }
  }
  // Le résultat, lisible par l'appli (notification de test) : « 1 appareil sur 1 », ou l'erreur rencontrée.
  const total = (abonnements || []).length;
  await sb.from("notifications").update({ resultat: `${envoyees} appareil${envoyees > 1 ? "s" : ""} sur ${total}${erreurs.length ? ` (${erreurs.join(", ")})` : ""}` }).eq("id", id);
  return reponse({ ok: true, envoyees });
}

// @ts-ignore : Deno est fourni par Supabase ; ailleurs (tests), on n'importe que les messages.
if (typeof Deno !== "undefined") Deno.serve(servir);
