// Le Vestiaire (3 décembre, demande du porteur du projet) : une tuile par partie de la main ; la toucher ouvre des cartes, comme à
// la boutique, avec la main dessinée portant chaque choix. Ici, sans l'écran : ce que chaque carte montre et ce que le choix change.
import { GANTS_DESSINES } from "./avatar.js";

// Les parties, rangées en groupes (l'ordre des tuiles). Les deux décors de Noël : en haut (le tableau de score), en bas (la case de jeu).
export const GROUPES = [
  { id: "main", titre: "✋ La main", parties: [["symbole", "Symbole"], ["gant", "Gant"], ["gantMotif", "Motif du gant"], ["gantMotifCouleur", "Couleur du motif"], ["poignet", "Poignet"], ["peau", "Peau"], ["ongles", "Vernis"]] },
  { id: "bijoux", titre: "💍 Les bijoux", parties: [["bracelet", "Bracelet"], ["braceletCouleur", "Couleur du bracelet"], ["bague", "Bague"]] },
  { id: "fond", titre: "🖼️ Le fond", parties: [["fond", "Couleur du fond"], ["motif", "Motif du fond"]] },
  { id: "noel", titre: "🎄 Noël", parties: [["campScore", "Décor du tableau de score"], ["campJeu", "Décor de ta case de jeu"]] },
];

// Le poignet sur un gant tout dessiné (Noël) : « assorti » (celui du gant) ou un autre par-dessus (av.poignetSurGant).
export function porte(av, type, k) {
  if (type === "poignet" && GANTS_DESSINES.has(av.gant)) return k === "assorti" ? !av.poignetSurGant : !!av.poignetSurGant && av.poignet === k;
  return av[type] === k;
}

// Le choix appliqué à l'avatar (sans le modifier) : ce que montre la carte, et ce qu'on porte en la touchant.
export function avecChoix(av, type, k) {
  if (type === "poignet") return k === "assorti" ? { ...av, poignetSurGant: false } : { ...av, poignet: k, poignetSurGant: true };
  if (type === "gant" && GANTS_DESSINES.has(k)) return { ...av, gant: k, poignetSurGant: false };   // (un gant de Noël : avec son poignet)
  return { ...av, [type]: k };
}

// Ce qui se cache selon la main : la peau et le vernis avec un gant ; le motif et le poignet sur la main nue ; le motif sur un gant
// tout dessiné ; la couleur du motif ou du bracelet quand ils n'en ont pas.
export function partieVisible(av, type, { motifsColorables, braceletsColorables }) {
  const nue = av.gant === "nu", dessine = GANTS_DESSINES.has(av.gant);
  if (type === "peau" || type === "ongles") return nue;
  if (type === "poignet") return !nue;
  if (type === "gantMotif") return !nue && !dessine;
  if (type === "gantMotifCouleur") return !nue && !dessine && motifsColorables.has(av.gantMotif);
  if (type === "braceletCouleur") return braceletsColorables.has(av.bracelet);
  return true;
}
