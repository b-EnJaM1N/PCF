// Les commentaires en anglais (lancé par le robot GitHub « Voix », mode anglais ; voir outils/voix-anglaises.json).
// Pas encore dans l'appli : les fichiers vont dans le dossier donné (la branche voix-anglaises, préparée par le robot),
// sous le même nom que la réplique française. Les fichiers déjà présents ne sont pas refaits : on peut relancer sans repayer.
// Une voix peut être accélérée après l'enregistrement (vitesse, avec ffmpeg : la hauteur de la voix ne change pas).
// Usage : ELEVENLABS_API_KEY=… node outils/generer-voix-anglaises.js --lot 1 --dossier sortie/anglais [--ids id1,id2]
import { readFileSync, writeFileSync, existsSync, mkdirSync, renameSync, unlinkSync } from "node:fs";
import { execFileSync } from "node:child_process";

const arg = nom => { const i = process.argv.indexOf(`--${nom}`); return i < 0 ? "" : (process.argv[i + 1] ?? ""); };
const config = JSON.parse(readFileSync(new URL("voix-anglaises.json", import.meta.url), "utf8"));

export function aFaire({ lot, ids, existe }) {
  return Object.entries(config.repliques)
    .filter(([id, r]) => (ids?.length ? ids.includes(id) : String(r.lot) === String(lot)) && !existe(id))
    .map(([id, r]) => ({ id, ...r }));
}

async function principal() {
  const cle = process.env.ELEVENLABS_API_KEY;
  if (!cle) { console.error("Il manque la clé ELEVENLABS_API_KEY (secret GitHub)."); process.exit(1); }
  const dossier = arg("dossier") || "sortie/anglais";
  mkdirSync(dossier, { recursive: true });
  const ids = arg("ids") ? arg("ids").split(",").map(x => x.trim()).filter(Boolean) : null;
  const liste = aFaire({ lot: arg("lot"), ids, existe: id => existsSync(`${dossier}/${id}.mp3`) });
  console.log(`${liste.length} réplique(s) à générer, environ ${liste.reduce((n, r) => n + r.texte.length, 0)} caractères.`);
  let faits = 0;
  for (const r of liste) {
    const v = config.voix[r.role];
    const reponse = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${v.voice_id}?output_format=${config.format}`, {
      method: "POST",
      headers: { "xi-api-key": cle, "content-type": "application/json", accept: "audio/mpeg" },
      body: JSON.stringify({ text: r.texte, model_id: config.modele, language_code: "en", voice_settings: { stability: v.stability } }),
    });
    if (!reponse.ok) {
      const corps = (await reponse.text()).slice(0, 300);
      console.error(`❌ ${r.id} : erreur ${reponse.status} ${corps}`);
      if (reponse.status === 401 || reponse.status === 402 || /quota|credits/i.test(corps)) break;   // clé refusée ou crédits épuisés
      continue;
    }
    // (le fichier n'a son nom définitif qu'une fois accéléré : un fichier présent est toujours terminé)
    const fichier = `${dossier}/${r.id}.mp3`, brut = `${dossier}/${r.id}.brut.mp3`;
    writeFileSync(brut, Buffer.from(await reponse.arrayBuffer()));
    if (v.vitesse && v.vitesse !== 1) {
      execFileSync("ffmpeg", ["-v", "error", "-y", "-i", brut, "-af", `atempo=${v.vitesse}`, "-c:a", "libmp3lame", "-b:a", "64k", fichier]);
      unlinkSync(brut);
    } else renameSync(brut, fichier);
    faits++; console.log(`✅ ${r.id} : ${r.texte}`);
  }
  console.log(`${faits} fichier(s) créé(s) sur ${liste.length}.`);
  if (faits < liste.length) process.exitCode = 1;
}
if (import.meta.url === `file://${process.argv[1]}`) principal();
