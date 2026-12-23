// Lit les répliques des voix (arbitre, commentateurs, speaker, journaliste).
// Pour chaque réplique : si le fichier audio/<id>.mp3 existe, on le joue ;
// sinon, si l'option est activée, on utilise la voix de synthèse du téléphone.
// Sans fichier ni synthèse, la réplique reste seulement affichée par écrit.
// La liste des fichiers présents (audio/index.json) est créée automatiquement
// à chaque mise en ligne, il suffit donc de déposer les fichiers dans app/audio/.

// Le volume de chaque voix (0 à 1), mesuré sur les enregistrements ElevenLabs : l'arbitre en retrait,
// Roland (enregistré plus fort) ramené au niveau de Monique.
export const VOLUMES = { arbitre: 0.55, commentateur: 0.5, commentatrice: 0.85, speaker: 0.5, journaliste: 0.8 };   // (le speaker : la voix de Roland, même volume)
// L'arbitre ne dit à voix haute que l'essentiel (décision du porteur du projet) : le début de chaque set, « Jeu, set et match »
// (ou la victoire par forfait, l'abandon), parfois « Silence, s'il vous plaît » (ou une autre façon de demander le calme, aussi après les gros sifflets). Ses autres annonces (balles de set et de match,
// scores) restent seulement affichées par écrit.
const ARBITRE_PARLE = /^arbitre_((premier|deuxieme|troisieme|quatrieme)_set|set_decisif|set_unique|troisieme_et_dernier_set|les_joueurs_sont_prets|abandon|(jeu_set_et_match|forfait)_(jaune|rouge))_01$|^arbitre_silence_0\d$/;
export const ditAVoixHaute = r => r.role !== "arbitre" || ARBITRE_PARLE.test(r.id);

// La vitesse de lecture (1 = normale) : les commentaires doivent tenir entre deux coups. La hauteur de la voix ne change pas.
export const VITESSES = { arbitre: 1, commentateur: 1.4, commentatrice: 1.65, speaker: 1.25, journaliste: 1 };
// Quelques répliques jouées plus vite que leur rôle (18 novembre, demande du porteur du projet : Roland qui hurle « le Chiromancien
// est en feu » parlait trop lentement ; « un vrai magicien » aussi).
export const VITESSES_REPLIQUE = { commentateur_perso_chiromancien_feu_01: 1.8, commentateur_perso_chiromancien_victoire_02: 1.8 };
// (5 décembre, demande du porteur du projet) Les répliques du 5 décembre, plus lentes que les précédentes : au moins 15 % plus vite
// que leur rôle, davantage pour les plus lentes (mesuré sur la parole seule).
const VITESSES_5_DECEMBRE = {
  commentateur_craquage_15: 1.61,
  commentateur_craquage_15_f: 1.61,
  commentateur_serie_contre_28: 1.61,
  commentateur_serie_contre_28_f: 1.61,
  commentateur_serie_contre_29: 1.61,
  commentateur_serie_contre_29_f: 1.61,
  commentateur_serie_contre_30: 1.61,
  commentateur_serie_contre_30_f: 1.61,
  commentateur_duel_esprits_24: 1.61,
  commentateur_clignotant_01: 1.61,
  commentateur_clignotant_01_f: 1.61,
  commentateur_deux_signes_01: 1.96,
  commentateur_deux_signes_02: 1.71,
  commentateur_deux_signes_02_f: 1.61,
  commentateur_divers_18: 1.61,
  commentateur_divers_19: 1.96,
  commentateur_premier_point_perdu_05: 1.61,
  commentateur_premier_point_perdu_05_f: 1.61,
  commentatrice_craquage_13: 1.9,
  commentatrice_serie_contre_05: 1.91,
  commentatrice_serie_contre_05_f: 1.9,
  commentatrice_serie_contre_30: 1.99,
  commentatrice_serie_contre_31: 1.9,
  commentatrice_serie_contre_31_f: 1.9,
  commentatrice_serie_contre_32: 1.9,
  commentatrice_serie_contre_33: 1.9,
  commentatrice_serie_contre_33_f: 1.9,
  commentatrice_serie_contre_34: 1.9,
  commentatrice_serie_contre_34_f: 1.9,
  commentatrice_duel_esprits_17: 1.9,
  commentatrice_duel_esprits_18: 1.9,
  commentatrice_premier_point_perdu_06: 1.9,
  commentatrice_premier_point_perdu_06_f: 1.9,
};
Object.assign(VITESSES_REPLIQUE, VITESSES_5_DECEMBRE);
export const vitesseDe = r => VITESSES_REPLIQUE[r.id] ?? VITESSES[r.role] ?? 1;
// (21 décembre) Les voix anglaises (app/audio-en/, enregistrées le 16 et le 18 décembre) : plus lentes que les françaises
// à 1×, d'environ 20 % (mesuré sur 220 répliques) ; Eleanor et l'arbitre sont déjà accélérés de 22 % dans le fichier.
// (23 décembre, porteur du projet : « elle marmonne ») Eleanor n'est plus accélérée à la lecture (1,15 avant) : elle l'était déjà
// dans le fichier, soit 40 % de plus au total ; choisie à l'écoute (« plus lente et plus claire »).
export const VITESSES_EN = { arbitre: 1, commentateur: 1.2, commentatrice: 1, speaker: 1.1, journaliste: 1 };
export const vitesseDeEn = r => VITESSES_EN[r.role] ?? 1;
// (21 décembre, demande du porteur du projet : « la voix de l'arbitre est trop basse ») L'arbitre anglais, enregistré 2 à 3 dB
// plus bas que le français, monte presque au maximum.
// (22 décembre, porteur du projet : Eleanor étouffée par les chants) ses enregistrements anglais, 3,4 dB plus bas que ceux de
// Monique, ont été remis à son niveau (loudnorm, -17,9 LUFS) ; et un peu plus fort que Monique.
// (22 décembre, porteur du projet : toujours couverte par les chants) sa voix, aussi forte mais plus sourde que celle de Monique
// (2,2 dB de moins entre 1 et 4 kHz), éclaircie dans les fichiers : égaliseur +5 dB à 2,5 kHz, puis loudnorm à -17,9 LUFS.
// (23 décembre, choisi à l'écoute) puis plus claire encore : coupe sous 110 Hz, -4 dB à 300 Hz, +3 dB à 3,5 kHz, légère
// compression (seuil -22 dB, 3:1), loudnorm à -17,9 LUFS. À refaire, après le traitement du 22, sur toute nouvelle réplique d'Eleanor.
// (23 décembre au soir, porteur du projet : « on dirait qu'ils ne sont pas ensemble », version C choisie à l'écoute) Boomer et
// Eleanor dans la même cabine : Eleanor rapprochée du timbre de Boomer (-5 dB à 160 Hz, +4 dB à 1,5 kHz), puis pour les deux la
// même petite salle (aecho=1:0.85:11|19|29:0.16|0.11|0.07) ; Eleanor remise à -17,9 LUFS, Boomer limité à -1,5 dB (1,6 dB plus
// bas en moyenne, d'où son volume 0,6 au lieu de 0,5). À refaire sur toute nouvelle réplique anglaise de Boomer ou d'Eleanor.
export const VOLUMES_EN = { ...VOLUMES, arbitre: 0.95, commentateur: 0.6, commentatrice: 0.95 };
// Les fichiers de voix (les autres, comme les bruits du stade, restent dans app/audio/ en anglais aussi).
export const estUneVoix = id => /^(commentateur|commentatrice|arbitre|speaker|journaliste)_/.test(id);

const synth = typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;

export class LecteurVoix {
  constructor({ dossier = "audio/", anglais = false } = {}) {
    this.dossier = dossier;
    this.anglais = anglais;
    this.sources = new Map();    // id → adresse du fichier (en anglais : app/audio-en/ pour les voix)
    this.fichiers = new Map();   // id → élément <audio>, créé la première fois qu'on en a besoin (null avant)
    this.actif = true;
    this.rolesCoupes = new Set();   // voix coupées dans les Options (ex. les commentateurs), les autres restent
    this.synthese = false;       // voix de synthèse (robotique), désactivée par défaut
    this.voix = null;
    this.jeton = 0;              // pour interrompre une séquence en cours
    this.enCours = null;
    // Prévenu quand une voix se met à parler (true) et quand plus personne ne parle (false) : l'ambiance baisse le public en dessous.
    this.surParole = null;
    this.parleDepuis = false; this.finParole = null;
    if (synth) { this.choisirVoix(); synth.addEventListener?.("voiceschanged", () => this.choisirVoix()); }
  }

  get syntheseDisponible() { return !!synth; }
  // Cette réplique sera-t-elle entendue ?
  peutDire(r) { return this.actif && !this.rolesCoupes.has(r.role) && (!!r.url || this.fichiers.has(r.id) || (this.synthese && !!synth)); }
  get nbVoix() { return synth ? synth.getVoices().length : 0; }

  // Charge la liste des répliques enregistrées. Sans elle, tout passe par la synthèse.
  async charger() {
    if (this.anglais) return this.chargerAnglais();
    try {
      const r = await fetch(this.dossier + "index.json", { cache: "no-cache" });
      if (!r.ok) return 0;
      const ids = await r.json();
      // Rien n'est téléchargé d'avance (des centaines de fichiers) : chaque réplique se charge quand elle est dite.
      for (const id of ids) this.fichiers.set(id, null);
    } catch { /* hors ligne ou pas encore de fichiers */ }
    return this.fichiers.size;
  }

  // En anglais : les voix enregistrées en anglais, et les autres fichiers (stade, public…) de app/audio/. Une réplique sans
  // version anglaise (le Chiromancien, les bots du speaker…) se tait. Une réplique au féminin identique au masculin en anglais
  // n'a pas été enregistrée : on joue le masculin.
  async chargerAnglais() {
    const liste = async dossier => { try { const r = await fetch(dossier + "index.json", { cache: "no-cache" }); return r.ok ? await r.json() : []; } catch { return []; } };
    const [en, fr] = await Promise.all([liste("audio-en/"), liste(this.dossier)]);
    const anglaises = new Set(en);
    for (const id of en) { this.fichiers.set(id, null); this.sources.set(id, `audio-en/${id}.mp3`); }
    for (const id of fr) {
      if (!estUneVoix(id)) { this.fichiers.set(id, null); this.sources.set(id, `${this.dossier}${id}.mp3`); }
      else if (id.endsWith("_f") && !anglaises.has(id) && anglaises.has(id.slice(0, -2))) {
        this.fichiers.set(id, null); this.sources.set(id, `audio-en/${id.slice(0, -2)}.mp3`);
      }
    }
    return this.fichiers.size;
  }

  choisirVoix() {
    if (!synth) return;
    const vs = synth.getVoices().filter(v => /^fr/i.test(v.lang));
    this.voix = vs.find(v => /fr-FR/i.test(v.lang) && /(Thomas|Google|Daniel|Amélie|Audrey|Premium|Enhanced)/i.test(v.name))
      || vs.find(v => /fr-FR/i.test(v.lang)) || vs[0] || null;
  }

  // Une voix parle (true) ou se tait (false). Entre deux répliques qui s'enchaînent, le public ne remonte pas :
  // on attend un court instant avant d'annoncer le silence.
  parole(on) {
    clearTimeout(this.finParole);
    if (on) { if (!this.parleDepuis) { this.parleDepuis = true; this.surParole?.(true); } return; }
    this.finParole = setTimeout(() => { if (this.parleDepuis) { this.parleDepuis = false; this.surParole?.(false); } }, 400);
  }

  // Appelle f quand plus rien n'est dit (la suite de répliques en cours est finie), ou au bout de max millisecondes.
  finiDeParler(f, max = 8000) {
    const t0 = Date.now();
    const voir = () => (!this.occupe || Date.now() - t0 >= max ? f() : setTimeout(voir, 200));
    voir();
  }

  arreter() {
    this.jeton++; this.occupe = false;
    if (this.enCours) { this.enCours.pause(); this.enCours = null; this.parole(false); }
    if (synth) try { synth.cancel(); } catch { /* rien */ }
  }

  // Dit une suite de répliques, l'une après l'autre. `auDebut` est appelé quand le son démarre.
  dire(repliques, auDebut) {
    repliques = repliques.filter(r => ditAVoixHaute(r) && !this.rolesCoupes.has(r.role));
    if (!this.actif || !repliques.length) return;
    this.arreter();
    const jeton = this.jeton;
    let premiere = true;
    this.occupe = true;   // (une suite de répliques est en cours : voir finiDeParler)
    const suivante = i => {
      if (jeton !== this.jeton) return;
      if (i >= repliques.length) { this.occupe = false; return; }
      const r = repliques[i];
      const debut = () => { if (premiere) { premiere = false; auDebut?.(); } };
      const fin = () => suivante(i + 1);
      const audio = r.url ? this.audioUrl(r.url) : this.audio(r.id);   // (url : un surnom, hors de app/audio/)
      if (audio) {
        audio.volume = (this.anglais ? VOLUMES_EN : VOLUMES)[r.role] ?? 0.8;
        audio.preservesPitch = audio.mozPreservesPitch = audio.webkitPreservesPitch = true;
        audio.defaultPlaybackRate = audio.playbackRate = this.anglais ? vitesseDeEn(r) : vitesseDe(r);
      }
      if (audio) this.jouerFichier(audio, debut, fin, () => { if (jeton === this.jeton) this.parler(r, debut, fin); });
      else if (!this.synthese) fin();
      else this.parler(r, debut, fin);
    };
    suivante(0);
  }

  // (23 décembre, remarque du porteur du projet : « Eleanor coupée au début d'un match ») Dire ces répliques après la réplique en
  // cours, sans la couper : la suite prévue (les répliques d'après) est abandonnée. Personne ne parle : tout de suite.
  direEnSuite(repliques, max = 8000) {
    const a = this.enCours;
    if (!this.occupe || !a || a.paused || a.ended) { this.dire(repliques); return; }
    const jeton = ++this.jeton;
    let fait = false;
    const ensuite = () => { if (fait) return; fait = true; clearTimeout(t); a.removeEventListener("ended", ensuite); if (jeton === this.jeton) this.dire(repliques); };
    a.addEventListener("ended", ensuite);
    const t = setTimeout(ensuite, max);
  }

  // L'élément <audio> d'une réplique enregistrée (créé à la première utilisation), ou null.
  audio(id) {
    if (!this.fichiers.has(id)) return null;
    let a = this.fichiers.get(id);
    if (!a) { a = new Audio(); a.preload = "auto"; a.src = this.sources.get(id) ?? `${this.dossier}${id}.mp3`; this.fichiers.set(id, a); }
    return a;
  }

  // Un fichier hors de app/audio/ (les surnoms, dans le stockage de Supabase).
  audioUrl(url) {
    this.externes ??= new Map();
    let a = this.externes.get(url);
    if (!a) { a = new Audio(); a.preload = "auto"; a.src = url; this.externes.set(url, a); }
    return a;
  }

  jouerFichier(audio, debut, fin, secours) {
    this.enCours = audio;
    audio.currentTime = 0;
    // On n'oublie la réplique en cours que si c'est bien celle-ci : une réplique interrompue pendant son chargement
    // échoue après coup, et ne doit pas faire oublier la suivante (qu'on ne pourrait plus couper : deux voix en même temps).
    const oublier = () => { if (this.enCours === audio) this.enCours = null; this.parole(false); };
    audio.onended = () => { oublier(); fin(); };
    audio.play().then(() => { this.parole(true); debut(); }).catch(() => { oublier(); secours(); });
  }

  parler(r, debut, fin) {
    if (!synth || !this.synthese) { fin(); return; }
    try { synth.resume(); } catch { /* rien */ }
    if (!this.voix) this.choisirVoix();
    const u = new SpeechSynthesisUtterance(r.texte.replace(/[–-]/g, " "));
    u.lang = "fr-FR"; if (this.voix) u.voice = this.voix;
    // En attendant les vraies voix, on distingue un peu les personnages.
    const [rate, pitch] = { arbitre: [0.88, 0.8], commentateur: [1.1, 1.05], commentatrice: [0.92, 1.3], speaker: [0.95, 0.9], journaliste: [1, 1.15] }[r.role] || [1, 1];
    u.rate = rate; u.pitch = pitch;
    u.onstart = debut; u.onend = fin; u.onerror = fin;
    synth.speak(u);
  }
}
