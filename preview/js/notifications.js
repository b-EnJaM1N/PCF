// Les notifications sur le téléphone (« Bob te défie ! »), même quand l'appli est fermée.
// Le téléphone s'abonne auprès de son navigateur, avec la clé publique donnée par la fonction « notifier »
// (supabase/functions/notifier), puis confie son abonnement à Supabase (supabase/etape-11-notifications.sql).
import { clientSupabase, verifier, essayer } from "./compte.js";

// La clé publique (texte « base64 URL ») en octets, comme le demande le navigateur.
export function octetsDepuisBase64Url(texte) {
  const b64 = texte.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (texte.length % 4)) % 4);
  const brut = atob(b64), octets = new Uint8Array(brut.length);
  for (let i = 0; i < brut.length; i++) octets[i] = brut.charCodeAt(i);
  return octets;
}

// (21 décembre, étape 100) Dans l'appli Android (une WebView, sans les notifications du web), c'est l'appli qui les gère,
// avec Firebase : elle donne un jeton, rangé dans Supabase comme un abonnement « fcm:<jeton> » (android/…/MainActivity.java).
// Une ancienne version de l'appli a le pont HandSlamAndroid, mais sans les notifications : « mettre à jour ».
const pontAndroid = () => (typeof window !== "undefined" ? window.HandSlamAndroid : null) || null;
export const dansAppliAndroid = () => !!pontAndroid();
const androidNotifs = () => (typeof pontAndroid()?.etatNotifications === "function" ? pontAndroid() : null);
const adresseAndroid = jeton => `fcm:${jeton}`;
// L'appli répond plus tard (fenêtre d'autorisation d'Android, jeton de Firebase) : elle appelle window.__handslamNotifs(etat, jeton).
const demanderAndroid = pont => new Promise(ok => {
  const fin = setTimeout(() => { window.__handslamNotifs = null; ok({ etat: "inactif", jeton: "" }); }, 60e3);
  window.__handslamNotifs = (etat, jeton) => { clearTimeout(fin); window.__handslamNotifs = null; ok({ etat, jeton: jeton || "" }); };
  pont.activerNotifications();
});
const enregistrerAndroid = jeton =>
  essayer(async () => verifier(await clientSupabase().rpc("enregistrer_abonnement_push", { p_endpoint: adresseAndroid(jeton), p_p256dh: "", p_auth: "" })));

export const notificationsPossibles = () =>
  !!androidNotifs() || (typeof window !== "undefined" && !dansAppliAndroid() && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window);

// « indisponible », « refuse », « actif » ou « inactif » (« a-mettre-a-jour » : ancienne version de l'appli Android)
export async function etatNotifications() {
  const android = androidNotifs();
  if (android) return android.etatNotifications();
  if (dansAppliAndroid()) return "a-mettre-a-jour";
  if (!notificationsPossibles()) return "indisponible";
  if (Notification.permission === "denied") return "refuse";
  const reg = await navigator.serviceWorker.getRegistration();
  const abo = reg ? await reg.pushManager.getSubscription() : null;
  return abo && Notification.permission === "granted" ? "actif" : "inactif";
}

const enregistrer = abo => {
  const j = abo.toJSON();
  return essayer(async () => verifier(await clientSupabase().rpc("enregistrer_abonnement_push", { p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth })));
};

// Demande la permission (il faut un geste de l'utilisateur), s'abonne, et prévient Supabase.
export async function activerNotifications() {
  const android = androidNotifs();
  if (android) {
    const r = await demanderAndroid(android);
    if (r.etat !== "actif") return r.etat;
    if (!r.jeton) throw new Error("Le téléphone n'a pas donné son adresse de notifications (Google Play est-il à jour ?). Réessaie plus tard.");
    await enregistrerAndroid(r.jeton);
    return "actif";
  }
  if (!notificationsPossibles()) return "indisponible";
  const permission = await Notification.requestPermission();
  if (permission !== "granted") return permission === "denied" ? "refuse" : "inactif";
  // La clé publique : d'abord dans la base ; sinon (toute première fois), la fonction « notifier » la crée.
  const cle = await essayer(async () => verifier(await clientSupabase().rpc("cle_publique_push"))).catch(() => null);
  const { data, error } = cle ? { data: { cle }, error: null } : await clientSupabase().functions.invoke("Notifier", { body: { action: "cle" } });
  if (error || !data?.cle) {
    // On donne le détail : il aide à trouver ce qui bloque (fonction absente, erreur dans son code…).
    let detail = error?.message || "réponse sans clé";
    try { const r = error?.context; if (r?.status) detail = `erreur ${r.status}${r.statusText ? ` ${r.statusText}` : ""}`; } catch { /* rien */ }
    throw new Error(`Le service de notifications ne répond pas (${detail}). Réessaie plus tard.`);
  }
  const reg = await navigator.serviceWorker.ready;
  let abo = await reg.pushManager.getSubscription();
  if (!abo) abo = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: octetsDepuisBase64Url(data.cle) });
  await enregistrer(abo);
  return "actif";
}

export async function desactiverNotifications() {
  const android = androidNotifs();
  if (android) {
    const jeton = android.jetonNotifications();
    if (jeton) await essayer(async () => verifier(await clientSupabase().rpc("retirer_abonnement_push", { p_endpoint: adresseAndroid(jeton) }))).catch(() => {});
    android.desactiverNotifications();
    return "inactif";
  }
  const reg = await navigator.serviceWorker.getRegistration();
  const abo = reg ? await reg.pushManager.getSubscription() : null;
  if (!abo) return "inactif";
  await essayer(async () => verifier(await clientSupabase().rpc("retirer_abonnement_push", { p_endpoint: abo.endpoint }))).catch(() => {});
  await abo.unsubscribe();
  return "inactif";
}

// La notification de test : la base appelle la fonction « notifier », qui envoie et note le résultat.
// On attend ce résultat (jusqu'à ~12 s) pour dire ce qui marche, ou ce qui bloque.
export async function testerNotification(attendre = ms => new Promise(ok => setTimeout(ok, ms))) {
  const rpc = (nom, args) => essayer(async () => verifier(await clientSupabase().rpc(nom, args)));
  const id = await rpc("tester_notification");
  for (let k = 0; k < 12; k++) {
    await attendre(1000);
    const e = await rpc("etat_notification", { p_id: id }).catch(() => null);
    if (e?.partie && e.resultat) return { ok: /^[1-9]/.test(e.resultat), resultat: e.resultat };
  }
  return { ok: false, resultat: null };
}
export function texteTest(r) {
  if (!r.resultat) return "❌ La fonction « notifier » n'a pas répondu. Dans Supabase : vérifie qu'elle existe sous ce nom exact, et que « Verify JWT » est désactivé dans ses réglages.";
  if (r.ok) return `✅ Notification envoyée (${r.resultat}). Tu devrais la voir apparaître. Si ce n'est pas le cas, vérifie que les notifications de ton navigateur ne sont pas coupées dans les réglages du téléphone.`;
  return `❌ La fonction a répondu, mais l'envoi a échoué (${r.resultat}). Désactive puis réactive les notifications, et réessaie.`;
}

// À chaque connexion : si ce téléphone est abonné, on le rattache au compte connecté.
export async function rattacherAbonnement() {
  const android = androidNotifs();
  if (android) {
    // (le jeton de Firebase peut changer : l'appli garde le dernier, on le redonne à chaque connexion)
    const jeton = android.etatNotifications() === "actif" ? android.jetonNotifications() : "";
    if (jeton) await enregistrerAndroid(jeton).catch(() => {});
    return;
  }
  if (!notificationsPossibles() || Notification.permission !== "granted") return;
  const reg = await navigator.serviceWorker.getRegistration();
  const abo = reg ? await reg.pushManager.getSubscription() : null;
  if (abo) await enregistrer(abo).catch(() => {});
}
