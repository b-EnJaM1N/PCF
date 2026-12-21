package fr.handslam.app;

import androidx.annotation.NonNull;

import com.google.firebase.messaging.FirebaseMessagingService;
import com.google.firebase.messaging.RemoteMessage;

import java.util.Map;

/**
 * (21 décembre) Reçoit les notifications envoyées par la fonction « Notifier » (supabase/functions/notifier) à travers
 * Firebase, même appli fermée, et les affiche (Notifs.afficher).
 */
public class Messagerie extends FirebaseMessagingService {

    @Override
    public void onNewToken(@NonNull String jeton) {
        // Le jeton a changé : on le garde ; le site le redonnera à Supabase à la prochaine ouverture (rattacherAbonnement).
        Notifs.retenirJeton(this, jeton);
    }

    @Override
    public void onMessageReceived(@NonNull RemoteMessage message) {
        if (!Notifs.actives(this)) return;   // désactivées dans HandSlam
        Map<String, String> d = message.getData();
        String titre = d.get("titre");
        if (titre == null || titre.isEmpty()) return;
        Notifs.afficher(this, titre, d.get("texte"), d.get("url"), d.get("tag"));
    }
}
