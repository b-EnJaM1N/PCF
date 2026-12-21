// Le nom de l'application, à un seul endroit : le jour où le nom est choisi, on le change ici.
import { enAnglais } from "./langue.js";

export const MARQUE = {
  nom: "HandSlam",
  journal: enAnglais ? "The HandSlam Herald" : "L'Écho du HandSlam",   // le journal de « La Une »
  commentateur: enAnglais ? "Boomer Jackson" : "Roland Pignon",     // il vit chaque point comme une finale
  commentatrice: enAnglais ? "Eleanor Pendleton" : "Monique Latour", // glaciale, championne de 1997
};
