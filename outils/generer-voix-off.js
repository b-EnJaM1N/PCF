// La voix off des vidéos de présentation (lancé par le robot GitHub « Voix », mode voix-off ; voir outils/voix-off.json).
// Les fichiers vont dans sortie/voix-off/ (pas dans l'appli) : le robot les met dans un fichier à télécharger.
// Usage : ELEVENLABS_API_KEY=… node outils/generer-voix-off.js [--ids vo_01_appli,vo_03_amis]
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const config = JSON.parse(readFileSync(new URL("voix-off.json", import.meta.url), "utf8"));
const dossier = new URL("../sortie/voix-off/", import.meta.url);

async function principal() {
  const cle = process.env.ELEVENLABS_API_KEY;
  if (!cle) { console.error("Il manque la clé ELEVENLABS_API_KEY (secret GitHub)."); process.exit(1); }
  const i = process.argv.indexOf("--ids"), ids = i < 0 ? null : (process.argv[i + 1] || "").split(",").map(x => x.trim()).filter(Boolean);
  const liste = Object.entries(config.phrases).filter(([id]) => !ids?.length || ids.includes(id));
  console.log(`${liste.length} phrase(s), environ ${liste.reduce((n, [, t]) => n + t.length, 0)} caractères.`);
  mkdirSync(dossier, { recursive: true });
  let faits = 0;
  for (const [id, texte] of liste) {
    const reponse = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${config.voice_id}?output_format=${config.format}`, {
      method: "POST",
      headers: { "xi-api-key": cle, "content-type": "application/json", accept: "audio/mpeg" },
      body: JSON.stringify({ text: texte, model_id: config.modele, voice_settings: { stability: config.stability, similarity_boost: 0.75 } }),
    });
    if (!reponse.ok) { console.error(`❌ ${id} : erreur ${reponse.status} ${(await reponse.text()).slice(0, 300)}`); if (reponse.status === 401 || reponse.status === 402) break; continue; }
    writeFileSync(new URL(`${id}.mp3`, dossier), Buffer.from(await reponse.arrayBuffer()));
    faits++; console.log(`✅ ${id} : ${texte}`);
  }
  console.log(`${faits} fichier(s) créé(s) sur ${liste.length}.`);
  if (faits < liste.length) process.exitCode = 1;
}
principal();
