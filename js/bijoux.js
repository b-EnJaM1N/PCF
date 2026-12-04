// Les bijoux (10 novembre, redessinés et diversifiés à la demande du porteur du projet) : les bracelets et les bagues, avec des
// reflets de métal. Chaque entrée de BRACELETS et de BAGUES (avatar.js) porte sa description ; ici, le dessin.
let k = 0;
export const METAUX = {
  or: ["#FFF1B8", "#E9C046", "#A9801A"], argent: ["#FFFFFF", "#C9CED6", "#7E8794"], bronze: ["#F3C79A", "#C27A3A", "#7A4519"],
  orrose: ["#FFE0D6", "#E8A08A", "#A5604C"], noir: ["#6B707A", "#2B2E34", "#111215"],
};
const degrade = (id, [c1, c2, c3]) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset=".45" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></linearGradient>`;
const ICONES = {
  pierre: c => `<rect x="1" y="2" width="8" height="6.5" rx="2.2" fill="${c}"/>`,
  feuille: c => `<rect x="2" y="5" width="6.5" height="4.5" rx="1.5" fill="${c}"/>${[2, 3.7, 5.4, 7.1].map((x, i) => `<rect x="${x}" y="${[1.2, .5, .9, 1.9][i]}" width="1.4" height="5" rx=".7" fill="${c}"/>`).join("")}`,
  ciseaux: c => `<rect x="2.5" y="5.5" width="5.5" height="4" rx="1.4" fill="${c}"/><path d="M4 6 L2.7 .9 M6.6 6 L7.9 .9" stroke="${c}" stroke-width="1.5" stroke-linecap="round"/>`,
};
const icone = (s, cx, cy, taille, c) => `<g transform="translate(${cx - taille / 2} ${cy - taille / 2}) scale(${taille / 10})">${ICONES[s](c)}</g>`;
const OMBRE = `stroke="rgba(0,0,0,.35)" stroke-width=".8"`;
// Les breloques de Noël (27 novembre, calendrier de l'Avent) : dessinées autour de (0, 0), environ 10 de haut.
const TRAIT = `stroke="rgba(0,0,0,.45)" stroke-width=".45"`;
const BRELOQUES_NOEL = {
  sucre: `<path d="M1.2 5 V-2.2 A2.1 2.1 0 0 0 -3 -2.2" fill="none" stroke="#F5F7FA" stroke-width="2.2" stroke-linecap="round"/><path d="M1.2 5 V-2.2 A2.1 2.1 0 0 0 -3 -2.2" fill="none" stroke="#E3122F" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="1.1 1.1"/>`,
  sapin: `<path d="M0 -5 L3.6 0 H2 L4.4 3.6 H-4.4 L-2 0 H-3.6 Z" fill="#1E7A3E" ${TRAIT}/><rect x="-.8" y="3.6" width="1.6" height="1.6" fill="#6B3E22"/><circle cx="-1.4" cy="1.6" r=".55" fill="#E3122F"/><circle cx="1.3" cy="-.6" r=".55" fill="#F4C542"/><circle cx="0" cy="-5.2" r=".9" fill="#F4C542"/>`,
  bonhomme: `<circle cx="0" cy="2.4" r="2.8" fill="#F8FAFC" ${TRAIT}/><circle cx="0" cy="-2" r="2" fill="#F8FAFC" ${TRAIT}/><circle cx="-.7" cy="-2.3" r=".3" fill="#1D2330"/><circle cx=".7" cy="-2.3" r=".3" fill="#1D2330"/><path d="M0 -1.8 L1.6 -1.4 L0 -1.2 Z" fill="#F28C28"/><rect x="-2.2" y="-.3" width="4.4" height=".8" rx=".3" fill="#E3122F"/><rect x="-1.4" y="-4.9" width="2.8" height="1.3" fill="#1D2330"/><rect x="-2" y="-3.8" width="4" height=".5" fill="#1D2330"/>`,
  etoile: `<path d="M0 -5 L1.5 -1.6 L5 -1.5 L2.3 .8 L3.2 4.6 L0 2.5 L-3.2 4.6 L-2.3 .8 L-5 -1.5 L-1.5 -1.6 Z" fill="#F4C542" ${TRAIT}/><path d="M0 -3 L.7 -1.2 L-.4 -1.1 Z" fill="#FFF6C8"/>`,
  cloche: `<path d="M-3.6 3 C-3 1.8 -3 -.6 -2.6 -2 C-2.1 -3.8 2.1 -3.8 2.6 -2 C3 -.6 3 1.8 3.6 3 Z" fill="#E9C046" ${TRAIT}/><rect x="-4" y="2.8" width="8" height="1.1" rx=".5" fill="#C99A1E"/><circle cx="0" cy="4.5" r=".9" fill="#A9801A"/><path d="M-1.2 -4.2 H1.2" stroke="#2E9E5B" stroke-width="1.1" stroke-linecap="round"/>`,
  cadeau: `<rect x="-3.6" y="-2" width="7.2" height="6.4" rx=".6" fill="#E3122F" ${TRAIT}/><rect x="-.7" y="-2" width="1.4" height="6.4" fill="#E9C046"/><rect x="-3.6" y=".6" width="7.2" height="1.2" fill="#E9C046"/><path d="M0 -2 C-2.6 -4.6 -3.4 -2.4 0 -2 C2.6 -4.6 3.4 -2.4 0 -2" fill="none" stroke="#E9C046" stroke-width=".9"/>`,
  flocon: `<g stroke="#F8FBFF" stroke-width="1" stroke-linecap="round"><path d="M0 -4.6 V4.6 M-4 -2.3 L4 2.3 M-4 2.3 L4 -2.3"/><path d="M-.9 -3.6 L0 -2.7 L.9 -3.6 M-.9 3.6 L0 2.7 L.9 3.6" fill="none"/></g><g stroke="#7FB7E8" stroke-width=".35"><path d="M0 -4.6 V4.6 M-4 -2.3 L4 2.3 M-4 2.3 L4 -2.3"/></g>`,
  boule: `<rect x="-1.1" y="-4.6" width="2.2" height="1.4" rx=".3" fill="#E9C046"/><circle cx="0" cy="0.8" r="3.8" fill="#D7192E" ${TRAIT}/><path d="M-3.7 .2 Q0 1.8 3.7 .2" stroke="#E9C046" stroke-width=".6" fill="none"/><circle cx="-1.3" cy="-.6" r=".9" fill="#fff" opacity=".75"/>`,
};

// Un bracelet b ({ type, metal, couleur, couleurs, signe }) posé en (x, y), de largeur w (6 de haut). c : la couleur choisie
// par le joueur (cuir et perles), ou null.
export function braceletSVG(b, x, y, w, c = null) {
  if (!b) return "";
  const id = "bj" + (++k), h = 6, cy = y + h / 2, M = METAUX[b.metal] || METAUX.or;
  if (b.type === "metal") return `<defs>${degrade(id, M)}</defs><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="url(#${id})" ${OMBRE}/><rect x="${x + 2}" y="${y + 1}" width="${w - 4}" height="1" rx=".5" fill="#fff" opacity=".6"/>`;
  if (b.type === "jonc") return `<defs>${degrade(id, M)}</defs>${[0, 2.3, 4.6].map(d => `<rect x="${x + d * .2}" y="${y + d - .4}" width="${w - d * .4}" height="2.2" rx="1.1" fill="url(#${id})" ${OMBRE}/>`).join("")}`;
  if (b.type === "cuir" || b.type === "clous") {
    const cuir = c || b.couleur || "#6B3E22";
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${cuir}" ${OMBRE}/><rect x="${x}" y="${y}" width="${w}" height="1.6" rx="1" fill="#fff" opacity=".18"/>`
      + (b.type === "cuir" ? `<path d="M${x + 1.5} ${cy} H${x + w - 1.5}" stroke="#fff" stroke-opacity=".55" stroke-width=".6" stroke-dasharray="1.4 1.1"/>`
        : `<defs><radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="${M[1]}"/><stop offset="1" stop-color="${M[2]}"/></radialGradient></defs>`
          + Array.from({ length: Math.floor((w - 3) / 4.2) + 1 }, (_, i) => `<circle cx="${x + 2.6 + i * 4.2}" cy="${cy}" r="1.45" fill="url(#${id})" stroke="rgba(0,0,0,.4)" stroke-width=".35"/>`).join(""));
  }
  if (b.type === "gourmette") {
    const n = Math.floor(w / 3.3), maillon = (i, trait) => `<ellipse cx="${x + 1.9 + i * 3.3}" cy="${cy}" rx="2.4" ry="${i % 2 ? 2.1 : 2.8}" fill="none" ${trait}/>`;
    return `<defs>${degrade(id, M)}</defs>` + Array.from({ length: n }, (_, i) => maillon(i, `stroke="url(#${id})" stroke-width="1.5"`)).join("")
      + Array.from({ length: n }, (_, i) => maillon(i, `stroke="rgba(0,0,0,.35)" stroke-width=".3"`)).join("");
  }
  if (b.type === "perles") {
    const cs = c ? [c] : b.couleurs || ["#EFE9DA"], n = Math.floor(w / 4.2);
    return `<defs>${cs.map((x2, i) => `<radialGradient id="${id}${i}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${x2}"/><stop offset="1" stop-color="${x2}" stop-opacity=".85"/></radialGradient>`).join("")}</defs>`
      + Array.from({ length: n }, (_, i) => `<circle cx="${x + 2.1 + i * 4.2}" cy="${cy}" r="2.3" fill="url(#${id}${i % cs.length})" stroke="rgba(0,0,0,.3)" stroke-width=".5"/>`).join("");
  }
  if (b.type === "tresse") {
    const [a, c2, c3] = b.couleurs;
    return `<defs><pattern id="${id}" width="4.5" height="6" patternUnits="userSpaceOnUse" patternTransform="skewX(-35)"><rect width="1.5" height="6" fill="${a}"/><rect x="1.5" width="1.5" height="6" fill="${c2}"/><rect x="3" width="1.5" height="6" fill="${c3}"/></pattern></defs><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5" fill="url(#${id})" ${OMBRE}/><rect x="${x}" y="${y}" width="${w}" height="1.4" rx=".7" fill="#fff" opacity=".2"/>`;
  }
  if (b.type === "breloque") {
    const mx = x + w / 2;
    return `<defs>${degrade(id, M)}</defs><rect x="${x}" y="${y + 1}" width="${w}" height="2.6" rx="1.3" fill="url(#${id})" ${OMBRE}/><circle cx="${mx}" cy="${y + 7.2}" r="4.1" fill="url(#${id})" ${OMBRE}/><circle cx="${mx}" cy="${y + 7.2}" r="3.1" fill="#1D2330"/>${icone(b.signe, mx, y + 7.2, 4.6, M[1])}`;
  }
  if (b.type === "breloque_noel") {   // (27 novembre) une chaîne fine, un anneau, et la breloque dessinée qui pend
    const mx = x + w / 2, cy2 = y + 9.6;
    return `<defs>${degrade(id, M)}</defs><rect x="${x}" y="${y + 1.2}" width="${w}" height="2" rx="1" fill="url(#${id})" ${OMBRE}/><circle cx="${mx}" cy="${y + 4.4}" r="1.1" fill="none" stroke="url(#${id})" stroke-width=".8"/>`
      + `<g transform="translate(${mx} ${cy2})">${BRELOQUES_NOEL[b.motif] || ""}</g>`;
  }
  if (b.type === "montre") {   // la montre de sport : un bracelet en caoutchouc et un cadran rond
    const mx = x + w / 2, bande = b.couleur || "#23262B";
    return `<rect x="${x}" y="${y + .5}" width="${w}" height="${h - 1}" rx="2.4" fill="${bande}" ${OMBRE}/><circle cx="${mx}" cy="${cy}" r="4.6" fill="#3A3E45" ${OMBRE}/><circle cx="${mx}" cy="${cy}" r="3.6" fill="#F5F7FA"/>`
      + `<path d="M${mx} ${cy} V${cy - 2.6} M${mx} ${cy} H${mx + 1.9}" stroke="#1D2330" stroke-width=".7" stroke-linecap="round"/><circle cx="${mx}" cy="${cy}" r=".5" fill="#E8574A"/>`;
  }
  if (b.type === "capitaine") {   // le brassard de capitaine : une bande jaune avec un « C »
    const mx = x + w / 2;
    return `<rect x="${x - 1}" y="${y - .5}" width="${w + 2}" height="${h + 1}" rx="1.6" fill="#F4C542" ${OMBRE}/><rect x="${x - 1}" y="${y - .5}" width="${w + 2}" height="1.4" fill="#fff" opacity=".35"/>`
      + `<text x="${mx}" y="${cy + 2.1}" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="6.2" fill="#1D2330">C</text>`;
  }
  return "";
}

// Une bague g ({ type, metal, couleur, signe }) : l'anneau en (x, y), de w × h, et son chaton au milieu. chaton : le dessin
// d'un chaton déjà prêt (la chevalière HandSlam, avatar.js), ou null.
export function bagueSVG(g, x, y, w = 11.5, h = 4.2, chaton = null) {
  if (!g) return "";
  const id = "bg" + (++k), M = METAUX[g.metal] || METAUX.or, cx = x + w / 2, cy = y + h / 2;
  let s = `<defs>${degrade(id, M)}</defs><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.8" fill="url(#${id})" stroke="rgba(0,0,0,.35)" stroke-width=".7"/>`;
  if (g.type === "pierre") s += `<defs><radialGradient id="${id}g" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="${g.couleur}"/><stop offset="1" stop-color="${g.couleur}"/></radialGradient></defs><circle cx="${cx}" cy="${cy}" r="3.2" fill="url(#${id})" stroke="rgba(0,0,0,.4)" stroke-width=".5"/><circle cx="${cx}" cy="${cy}" r="2.3" fill="url(#${id}g)"/><circle cx="${cx - .8}" cy="${cy - .8}" r=".6" fill="#fff" opacity=".9"/>`;
  if (g.type === "signe") s += `<circle cx="${cx}" cy="${cy}" r="3.9" fill="url(#${id})" stroke="rgba(0,0,0,.4)" stroke-width=".5"/><circle cx="${cx}" cy="${cy}" r="3.1" fill="#1D2330"/>${icone(g.signe, cx, cy, 4.4, M[1])}`;
  if (g.type === "champion") s += `<rect x="${cx - 4}" y="${cy - 3.6}" width="8" height="7.2" rx="1.6" fill="url(#${id})" stroke="rgba(0,0,0,.4)" stroke-width=".5"/><rect x="${cx - 2.8}" y="${cy - 2.4}" width="5.6" height="4.8" rx="1" fill="#1F4FB8"/><circle cx="${cx}" cy="${cy}" r="1.3" fill="#fff"/>${[-3.2, 3.2].map(d => `<circle cx="${cx + d}" cy="${cy - 3.3}" r=".55" fill="#fff"/>`).join("")}`;
  if (g.type === "perenoel") s += chatonPereNoel(cx, cy, 3.3);
  if (chaton) s += chaton(cx, cy);
  return s;
}

// Le chaton de la bague du Champion de Noël (Challenge de Noël ; maquette validée le 28 novembre, docs/prototypes/bague-pere-noel.mjs) :
// le visage du Père Noël à la barbe fournie dans un médaillon rouge, entouré de diamants. (cx, cy) : centre ; r : rayon du médaillon.
export function chatonPereNoel(cx, cy, r) {
  const f = v => v.toFixed(2), id = "pn" + (++k);
  let s = `<defs>${degrade(id + "o", METAUX.or)}<radialGradient id="${id}d" cx=".35" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#DDEBFF"/><stop offset="1" stop-color="#9FC3F5"/></radialGradient></defs>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${f(r * 1.32)}" fill="url(#${id}o)" stroke="#7A5A08" stroke-width="${f(r * .06)}"/>`;
  // les diamants autour
  const n = 14;
  for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n, x = cx + Math.cos(a) * r * 1.15, y = cy + Math.sin(a) * r * 1.15;
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * .17)}" fill="url(#${id}d)" stroke="#9FC3F5" stroke-width="${f(r * .025)}"/><circle cx="${f(x - r * .05)}" cy="${f(y - r * .05)}" r="${f(r * .05)}" fill="#fff"/>`; }
  // le médaillon : fond rouge
  s += `<circle cx="${cx}" cy="${cy}" r="${f(r * .95)}" fill="#C4142B" stroke="#E9C046" stroke-width="${f(r * .08)}"/>`;
  // le visage (les joues roses)
  s += `<circle cx="${cx}" cy="${f(cy - r * .02)}" r="${f(r * .4)}" fill="#F6C9A6"/>`;
  s += `<circle cx="${f(cx - r * .25)}" cy="${f(cy + r * .08)}" r="${f(r * .1)}" fill="#F2A08A" opacity=".7"/><circle cx="${f(cx + r * .25)}" cy="${f(cy + r * .08)}" r="${f(r * .1)}" fill="#F2A08A" opacity=".7"/>`;
  // la barbe fournie : des boucles blanches serrées, du bas des joues jusque sous le menton
  const boucles = [[-.48, .12, .2], [.48, .12, .2], [-.52, .32, .21], [.52, .32, .21], [-.42, .52, .22], [.42, .52, .22], [-.24, .66, .23], [.24, .66, .23], [0, .72, .25],
    [-.3, .4, .2], [.3, .4, .2], [0, .48, .22], [-.14, .58, .2], [.14, .58, .2]];
  s += boucles.map(([dx, dy, rr]) => `<circle cx="${f(cx + dx * r)}" cy="${f(cy + dy * r)}" r="${f(rr * r)}" fill="#fff"/>`).join("");
  // un léger relief des boucles
  s += [[-.36, .5], [.36, .5], [0, .66], [-.18, .7], [.18, .7]].map(([dx, dy]) => `<path d="M${f(cx + dx * r - r * .08)} ${f(cy + dy * r)} q${f(r * .08)} ${f(r * .07)} ${f(r * .16)} 0" fill="none" stroke="#DCE6F2" stroke-width="${f(r * .035)}" stroke-linecap="round"/>`).join("");
  // la moustache, bien épaisse, en deux pans recourbés
  s += `<path d="M${cx} ${f(cy + r * .2)} C${f(cx - r * .12)} ${f(cy + r * .06)} ${f(cx - r * .42)} ${f(cy + r * .08)} ${f(cx - r * .44)} ${f(cy + r * .28)} C${f(cx - r * .3)} ${f(cy + r * .22)} ${f(cx - r * .16)} ${f(cy + r * .34)} ${cx} ${f(cy + r * .26)} C${f(cx + r * .16)} ${f(cy + r * .34)} ${f(cx + r * .3)} ${f(cy + r * .22)} ${f(cx + r * .44)} ${f(cy + r * .28)} C${f(cx + r * .42)} ${f(cy + r * .08)} ${f(cx + r * .12)} ${f(cy + r * .06)} ${cx} ${f(cy + r * .2)}Z" fill="#fff" stroke="#DCE6F2" stroke-width="${f(r * .025)}"/>`;
  // le nez, les yeux rieurs, les sourcils blancs
  s += `<circle cx="${cx}" cy="${f(cy + r * .1)}" r="${f(r * .1)}" fill="#E58B7A"/>`;
  s += `<path d="M${f(cx - r * .22)} ${f(cy - r * .02)} q${f(r * .06)} ${f(-r * .06)} ${f(r * .12)} 0 M${f(cx + r * .1)} ${f(cy - r * .02)} q${f(r * .06)} ${f(-r * .06)} ${f(r * .12)} 0" fill="none" stroke="#2B1B12" stroke-width="${f(r * .045)}" stroke-linecap="round"/>`;
  s += `<path d="M${f(cx - r * .26)} ${f(cy - r * .13)} q${f(r * .1)} ${f(-r * .07)} ${f(r * .2)} 0 M${f(cx + r * .06)} ${f(cy - r * .13)} q${f(r * .1)} ${f(-r * .07)} ${f(r * .2)} 0" fill="none" stroke="#fff" stroke-width="${f(r * .07)}" stroke-linecap="round"/>`;
  // le bonnet et sa bordure en fourrure
  s += `<path d="M${f(cx - r * .48)} ${f(cy - r * .24)} Q${f(cx - r * .1)} ${f(cy - r * .98)} ${f(cx + r * .58)} ${f(cy - r * .66)} L${f(cx + r * .46)} ${f(cy - r * .24)}Z" fill="#E3122F"/>`;
  s += [-.44, -.27, -.1, .07, .24, .41].map(dx => `<circle cx="${f(cx + dx * r)}" cy="${f(cy - r * .28)}" r="${f(r * .11)}" fill="#fff"/>`).join("");
  s += `<circle cx="${f(cx + r * .62)}" cy="${f(cy - r * .66)}" r="${f(r * .13)}" fill="#fff"/>`;
  return s;
}
