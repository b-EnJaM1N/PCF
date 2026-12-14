#!/bin/bash
# Vérifie, après une mise en ligne, que le site sert bien les fichiers publiés (panne du 14 décembre : GitHub Pages a servi
# une quarantaine de fichiers vides sur handslam.fr, dont js/app.js et sw.js, alors que la branche gh-pages était intacte).
#
#   outils/verifier-site.sh <dossier publié> <adresse du site> <commit>
#   ex. : outils/verifier-site.sh site/preview https://handslam.fr/preview a1b2c3d
#
# 1. Attend que la nouvelle version soit en ligne (js/version.js contient le numéro du commit), 15 minutes au plus.
# 2. Compare la taille de chaque fichier texte publié (js, css, html, json, manifeste, svg) avec ce que sert le site.
#    En cas d'écart : nouvel essai une minute plus tard (le temps que le cache se mette à jour), 3 fois.
# Code de sortie : 0 si tout est bon, 1 si la version n'arrive pas, 2 si des fichiers restent faux.
set -u
DOSSIER=$1; BASE=${2%/}; COMMIT=${3:0:7}   # les 7 premiers caractères : ceux de js/version.js

echo "Attente de la version $COMMIT sur $BASE…"
ok=""
for i in $(seq 1 60); do
  if curl -sf --max-time 20 "$BASE/js/version.js?v=$RANDOM$i" | grep -q "$COMMIT"; then ok=1; break; fi
  sleep 15
done
if [ -z "$ok" ]; then echo "::error::La version $COMMIT n'est pas arrivée sur $BASE en 15 minutes."; exit 1; fi
echo "Version en ligne. Vérification des fichiers…"

verifier() {
  local faux=0 rel attendu recu
  while IFS= read -r rel; do
    attendu=$(stat -c %s "$DOSSIER/$rel")
    recu=$(curl -s -o /dev/null -w '%{size_download}' --max-time 30 "$BASE/$rel")
    if [ "$recu" != "$attendu" ]; then echo "  $rel : $recu octets reçus au lieu de $attendu"; faux=$((faux + 1)); fi
  done < <(cd "$DOSSIER" && find . -type f \( -name '*.js' -o -name '*.css' -o -name '*.html' -o -name '*.json' \
             -o -name '*.webmanifest' -o -name '*.svg' \) ! -path './preview/*' ! -path './aventure/*' | sed 's|^\./||' | sort)
  return $faux
}

for essai in 1 2 3; do
  if verifier; then echo "Tous les fichiers sont bien servis."; exit 0; fi
  echo "Écarts trouvés (essai $essai sur 3)."
  [ $essai -lt 3 ] && sleep 60
done
echo "::error::Des fichiers restent faux sur $BASE."
exit 2
