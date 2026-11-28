// Maquette de la bague du Champion de Noël (28 novembre, validée par le porteur du projet : « on garde ce Père Noël »).
// chatonPereNoel(cx, cy, r) : le médaillon à reprendre dans app/js/bijoux.js quand on construira le Challenge de Noël.
// Lancer : node docs/prototypes/bague-pere-noel.mjs sortie.html
import { writeFileSync } from "fs";
// Le chaton : le visage du Père Noël dans un médaillon, entouré de diamants. (cx, cy) : centre ; r : rayon du médaillon.
export function chatonPereNoel(cx, cy, r) {
  const f = v => v.toFixed(2);
  let s = `<circle cx="${cx}" cy="${cy}" r="${f(r * 1.32)}" fill="url(#orB)" stroke="#7A5A08" stroke-width="${f(r * .06)}"/>`;
  // les diamants autour
  const n = 14;
  for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n, x = cx + Math.cos(a) * r * 1.15, y = cy + Math.sin(a) * r * 1.15;
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * .17)}" fill="url(#diam)" stroke="#9FC3F5" stroke-width="${f(r * .025)}"/><circle cx="${f(x - r * .05)}" cy="${f(y - r * .05)}" r="${f(r * .05)}" fill="#fff"/>`; }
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
const defs = `<defs><linearGradient id="orB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1B8"/><stop offset=".5" stop-color="#E9C046"/><stop offset="1" stop-color="#A9801A"/></linearGradient>
<radialGradient id="diam" cx=".35" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#DDEBFF"/><stop offset="1" stop-color="#9FC3F5"/></radialGradient></defs>`;
// la bague entière, grande : l'anneau en perspective et le chaton
const grande = `<svg viewBox="0 0 200 220" width="360"><rect width="200" height="220" fill="#0F2C52"/>${defs}
<ellipse cx="100" cy="150" rx="62" ry="38" fill="none" stroke="url(#orB)" stroke-width="13"/><ellipse cx="100" cy="150" rx="62" ry="38" fill="none" stroke="#7A5A08" stroke-width="1" opacity=".6"/><path id="gravure" d="M52 172 Q100 198 148 172" fill="none"/><text font-family="Georgia, serif" font-size="11" font-weight="700" letter-spacing="2" fill="#7A5A08"><textPath href="#gravure" startOffset="50%" text-anchor="middle">NOËL 2026</textPath></text>
${chatonPereNoel(100, 92, 40)}
<path d="M40 40 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z M164 58 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z M150 186 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z" fill="#FFF3B0"/></svg>`;
// sur la main, en petit (taille réelle d'un avatar)
const petite = `<svg viewBox="0 0 60 60" width="120"><rect width="60" height="60" fill="#0F2C52"/>${defs}${chatonPereNoel(30, 30, 18)}</svg>`;
writeFileSync(process.argv[2], `<body style="margin:0;background:#173F73;display:flex;gap:20px;align-items:flex-end;padding:20px;font:14px sans-serif;color:#fff">
<div>${grande}<div>La bague de Noël, en grand (trophée, boutique)</div></div><div>${petite}<div>Le chaton en petit</div></div></body>`);
