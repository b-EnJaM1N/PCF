// Les décors de camp (28 novembre, idée et choix du porteur du projet ; événement de Noël, noel.js) : chaque joueur décore son
// camp, c'est-à-dire sa moitié du tableau de score et sa case de jeu, là où son signe se dévoile. En duel, chacun voit le décor de
// l'autre sur son côté. Actifs pendant les fêtes (du 1er décembre au 6 janvier), sauf la Nuit étoilée (le prix du Champion de
// Noël) : toute l'année.
// Comment on les obtient : la Chute de neige et le Houx sont libres ; la Guirlande rouge et blanche (case 1) et la Forêt de sapins
// (case 3) sont dans le calendrier de l'Avent ; la Guirlande dorée et la Pile de cadeaux à la boutique ; le Bonhomme de neige en
// battant le Bonhomme de neige ; la Nuit étoilée pour le Champion de Noël (catalogue.js, profil.js).
import { noelActif } from "./noel.js";

const W = 200, H = 170;
// Des flocons (ou des étoiles) toujours aux mêmes places : un tirage fixe par décor.
function points(n, graine, couleur) {
  let g = graine, s = "";
  const r = () => { g = (g * 16807) % 2147483647; return g / 2147483647; };
  for (let i = 0; i < n; i++) s += `<circle cx="${(4 + r() * 192).toFixed(0)}" cy="${(4 + r() * 118).toFixed(0)}" r="${(1 + r() * 1.6).toFixed(1)}" fill="${couleur}" opacity="${(0.5 + r() * 0.45).toFixed(2)}"/>`;
  return s;
}
const SOL = `<path d="M-20 152 Q30 140 70 148 T140 146 T220 142 V190 H-20Z" fill="#fff" opacity=".95"/><path d="M-20 158 Q40 150 90 157 T220 152" fill="none" stroke="#DCE6F2" stroke-width="2"/>`;
const sapin = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="40" width="8" height="10" fill="#6B3E22"/>`
  + `<path d="M0 0 L22 24 H12 L26 42 H-26 L-12 24 H-22Z" fill="#1E8C3A"/><circle cx="-8" cy="30" r="3" fill="#E3122F"/><circle cx="9" cy="34" r="3" fill="#F4C542"/>`
  + `<circle cx="2" cy="18" r="2.5" fill="#4DA3FF"/><path d="M0 -8 l2.4 5 5.4.6-4 3.7 1 5.3L0 4l-4.8 2.6 1-5.3-4-3.7 5.4-.6z" fill="#F4C542"/></g>`;
// Une guirlande lumineuse qui pend, en haut ou en bas (les ampoules au-dessus du pseudo restent fines).
function guirlande(y, couleurs) {
  let s = `<path d="M-10 ${y} Q50 ${y + 14} 100 ${y} T210 ${y}" fill="none" stroke="#2B3A2F" stroke-width="1.5"/>`;
  for (let i = 0; i < 9; i++) {
    const x = 10 + i * 22, yy = y + (i % 2 ? 7 : 3) + 4, c = couleurs[i % couleurs.length];
    s += `<circle cx="${x}" cy="${yy}" r="8" fill="${c}" opacity=".22"/><circle cx="${x}" cy="${yy}" r="3.6" fill="${c}"/>`;
  }
  return s;
}
const cadeau = (x, y, w, h, c, r) => { const m = w / 2;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}"/><rect x="${x + m - 3}" y="${y}" width="6" height="${h}" fill="${r}"/>`
    + `<path d="M${x + m} ${y} c-10 -12 -16 -2 0 0 c10 -12 16 -2 0 0" fill="${r}"/>`; };
const bonhomme = (x, y) => `<g transform="translate(${x} ${y})"><circle cx="0" cy="30" r="17" fill="#fff"/><circle cx="0" cy="4" r="12" fill="#fff"/>`
  + `<circle cx="-4" cy="1" r="1.6" fill="#222"/><circle cx="4" cy="1" r="1.6" fill="#222"/><path d="M0 4 l9 2 -9 2z" fill="#F08A24"/>`
  + `<rect x="-12" y="12" width="24" height="5" rx="2" fill="#E3122F"/><rect x="-9" y="-16" width="18" height="11" fill="#222"/><rect x="-13" y="-6" width="26" height="3" fill="#222"/>`
  + `<circle cx="0" cy="26" r="1.8" fill="#222"/><circle cx="0" cy="34" r="1.8" fill="#222"/></g>`;
const brinHoux = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0 q10 -8 20 0 q-4 4 -2 8 q-8 -2 -18 -8z" fill="#1E7A3E"/>`
  + `<path d="M0 0 q-10 -8 -20 0 q4 4 2 8 q8 -2 18 -8z" fill="#22994A"/><circle cx="0" cy="2" r="4" fill="#E3122F"/><circle cx="5" cy="5" r="3.4" fill="#C4142B"/></g>`;

// clé → [nom, dessin (dans un cadre de 200 × 170), aperçu du choix (une couleur ou un dégradé)]
export const DECORS_CAMP = {
  aucun: ["Sans décor", "", "#0F2C52"],
  neige: ["Chute de neige", points(26, 11, "#fff") + SOL, "linear-gradient(#0F2C52 60%,#fff 60%)"],
  houx: ["Houx", [[14, 12, 20], [186, 12, -20], [14, 158, 160], [186, 158, -160]].map(([x, y, a]) => brinHoux(x, y, a)).join(""),
    "radial-gradient(circle at 30% 40%,#E3122F 14%,transparent 16%),radial-gradient(circle at 70% 60%,#22994A 30%,transparent 32%),#0F2C52"],
  guirlande_rouge: ["Guirlande rouge et blanche", guirlande(2, ["#E3122F", "#fff"]) + guirlande(150, ["#E3122F", "#fff"]),
    "radial-gradient(circle at 25% 50%,#E3122F 16%,transparent 18%),radial-gradient(circle at 75% 50%,#fff 16%,transparent 18%),#0F2C52"],
  sapins: ["Forêt de sapins", sapin(22, 108, 1) + sapin(176, 112, 0.9) + sapin(152, 128, 0.6) + sapin(44, 130, 0.55) + SOL,
    "linear-gradient(160deg,#0F2C52 40%,#1E8C3A 40% 70%,#fff 70%)"],
  guirlande_or: ["Guirlande dorée", guirlande(2, ["#F4C542", "#FFE08A"]) + guirlande(150, ["#F4C542", "#FFE08A"]),
    "radial-gradient(circle at 25% 50%,#F4C542 16%,transparent 18%),radial-gradient(circle at 75% 50%,#FFE08A 16%,transparent 18%),#0F2C52"],
  cadeaux: ["Pile de cadeaux", cadeau(6, 132, 30, 30, "#7B3FB8", "#FFE27A") + cadeau(30, 140, 26, 24, "#1E8C3A", "#E3122F")
    + cadeau(158, 128, 36, 36, "#E3122F", "#F4C542") + cadeau(138, 144, 22, 20, "#1B3A8C", "#fff") + points(8, 5, "#FFE27A"),
    "linear-gradient(90deg,#7B3FB8 33%,#1E8C3A 33% 66%,#E3122F 66%)"],
  bonhomme: ["Bonhomme de neige", points(14, 7, "#fff") + bonhomme(170, 112) + SOL, "radial-gradient(circle at 50% 55%,#fff 30%,transparent 32%),#0F2C52"],
  nuit: ["Nuit étoilée", `<defs><linearGradient id="nuitCamp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1FA9A0" stop-opacity=".45"/>`
    + `<stop offset=".5" stop-color="#7B3FB8" stop-opacity=".35"/><stop offset="1" stop-color="#0F2C52" stop-opacity="0"/></linearGradient></defs>`
    + `<rect x="-20" y="-20" width="240" height="210" fill="url(#nuitCamp)"/>` + points(30, 3, "#FFF3B0")
    + `<path d="M164 18 a12 12 0 1 0 10 18 a9 9 0 1 1 -10 -18z" fill="#FFF3B0"/>`, "linear-gradient(135deg,#1FA9A0,#7B3FB8,#0F2C52)"],
};
// Les décors visibles toute l'année (les autres : seulement pendant les fêtes).
export const TOUTE_L_ANNEE = new Set(["nuit"]);
// Les bots de Noël ont leur décor.
export const DECORS_BOTS = { neige: "bonhomme", renne: "sapins", lutin: "cadeaux", perenoel: "guirlande_rouge" };

// Le décor qui s'affiche (ou null) : la clé choisie, si elle existe et si c'est la saison (ou toute l'année).
export function decorVisible(cle, actif = noelActif()) {
  if (!cle || cle === "aucun" || !DECORS_CAMP[cle]) return null;
  return TOUTE_L_ANNEE.has(cle) || actif ? cle : null;
}
// Le dessin du décor (une image qui couvre toute la zone, posée au fond), ou "".
export function decorCampSVG(cle) {
  const d = DECORS_CAMP[cle];
  if (!d || !d[1]) return "";
  return `<svg class="camp-deco" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${d[1]}</svg>`;
}
// Un petit aperçu (pour la boutique et le calendrier) : le décor sur un bout de tableau de score.
export const apercuDecor = cle => `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="${W}" height="${H}" rx="14" fill="#0F2C52"/>`
  + `${(DECORS_CAMP[cle] || DECORS_CAMP.aucun)[1]}<text x="100" y="105" text-anchor="middle" font-size="64" font-weight="800" fill="#F4C542" font-family="Barlow Condensed, sans-serif">7</text></svg>`;
// (3 décembre, demande du porteur du projet) Deux décors au choix : celui de ta moitié du tableau de score (av.campScore) et celui de
// ta case de jeu (av.campJeu). Avant, un seul (av.camp), qui servait aux deux : on le lit encore (une fiche ancienne, un adversaire
// qui n'a pas encore la nouvelle version).
export const decorsDe = av => ({ score: av?.campScore ?? av?.camp ?? "aucun", jeu: av?.campJeu ?? av?.camp ?? "aucun" });
// L'aperçu d'un décor de case de jeu (le Vestiaire) : le décor, avec la main dedans.
export const apercuDecorJeu = (cle, main) => `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="${W}" height="${H}" rx="14" fill="#0F2C52"/>`
  + `${(DECORS_CAMP[cle] || DECORS_CAMP.aucun)[1]}${String(main).replace("<svg", `<svg x="55" y="28" width="90" height="90"`)}</svg>`;
