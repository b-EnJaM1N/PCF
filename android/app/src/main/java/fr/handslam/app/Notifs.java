package fr.handslam.app;

import android.Manifest;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;

import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.content.ContextCompat;

import com.google.firebase.FirebaseApp;

/**
 * (21 décembre) Les notifications de HandSlam dans l'appli Android, par Firebase Cloud Messaging.
 * Le site garde la main (app/js/notifications.js) : il demande à l'appli de les activer (pont HandSlamAndroid dans
 * MainActivity), reçoit le jeton Firebase et le range dans Supabase (« fcm:<jeton> », étape 100). La fonction « Notifier »
 * envoie ensuite le titre, le texte, l'adresse à ouvrir et l'étiquette ; Messagerie.java les reçoit et les affiche ici.
 */
final class Notifs {
    static final String ACCUEIL = BuildConfig.DEBUG ? "https://handslam.fr/preview/" : "https://handslam.fr/";   // (la version d'essai : la version de test du site)
    private static final String CANAL = "handslam";
    private static final String REGLAGES = "notifications";

    private Notifs() {}

    /** Firebase est-il configuré (google-services.json présent à la construction) ? */
    static boolean firebasePret(Context c) {
        return !FirebaseApp.getApps(c).isEmpty();
    }

    static SharedPreferences reglages(Context c) {
        return c.getSharedPreferences(REGLAGES, Context.MODE_PRIVATE);
    }

    static String jeton(Context c) { return reglages(c).getString("jeton", ""); }
    static void retenirJeton(Context c, String jeton) { reglages(c).edit().putString("jeton", jeton == null ? "" : jeton).apply(); }
    static boolean actives(Context c) { return reglages(c).getBoolean("actif", false); }
    static void activer(Context c, boolean oui) { reglages(c).edit().putBoolean("actif", oui).apply(); }
    static boolean dejaDemande(Context c) { return reglages(c).getBoolean("demandee", false); }
    static void noterDemande(Context c) { reglages(c).edit().putBoolean("demandee", true).apply(); }

    static boolean permises(Context c) {
        if (Build.VERSION.SDK_INT >= 33
            && ContextCompat.checkSelfPermission(c, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return false;
        return NotificationManagerCompat.from(c).areNotificationsEnabled();
    }

    static void creerCanal(Context c) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        NotificationChannel canal = new NotificationChannel(CANAL, "Défis et tournois", NotificationManager.IMPORTANCE_HIGH);
        canal.setDescription("Quand on te défie, qu'on t'attend ou que ton match de tournoi est prêt.");
        canal.enableVibration(true);
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        if (nm != null) nm.createNotificationChannel(canal);
    }

    /** L'adresse à ouvrir quand on touche la notification (« ./?ouvrir=duels » → https://handslam.fr/?ouvrir=duels). */
    static String adresse(String url) {
        if (url == null || url.isEmpty()) return ACCUEIL;
        if (url.startsWith("./")) return ACCUEIL + url.substring(2);
        if (url.startsWith(ACCUEIL)) return url;
        return ACCUEIL;
    }

    static void afficher(Context c, String titre, String texte, String url, String etiquette) {
        if (!permises(c)) return;
        creerCanal(c);
        String tag = etiquette == null || etiquette.isEmpty() ? "handslam" : etiquette;
        Intent ouvrir = new Intent(Intent.ACTION_VIEW, Uri.parse(adresse(url)), c, MainActivity.class)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent toucher = PendingIntent.getActivity(c, tag.hashCode(), ouvrir,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        NotificationCompat.Builder n = new NotificationCompat.Builder(c, CANAL)
            .setSmallIcon(R.mipmap.ic_launcher_monochrome)
            .setColor(Color.parseColor("#F2C14E"))
            .setContentTitle(titre)
            .setContentText(texte)
            .setStyle(new NotificationCompat.BigTextStyle().bigText(texte))
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setCategory(NotificationCompat.CATEGORY_MESSAGE)
            .setAutoCancel(true)
            .setContentIntent(toucher);
        try {
            // Même étiquette : la nouvelle remplace l'ancienne (« X te défie » puis « X a accepté »), comme sur le web.
            NotificationManagerCompat.from(c).notify(tag, 0, n.build());
        } catch (SecurityException e) { /* permission retirée entre-temps */ }
    }
}
