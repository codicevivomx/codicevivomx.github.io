#!/usr/bin/env bash
# Hoja de niveles del microscopio (docs/tlahcuilo.md §7): los cuadros de la hoja deluxe con ligera, alta y deluxe
# lado a lado, a tamaño completo (720 px cada uno), para que el coordinador los compare fila por fila. Usa los .blend
# que deja exportar-niveles.sh. Al final, los cuadros con texto o escala (GLB_CUADROS) otra vez, dibujados desde los .glb
# comprimidos (no desde el .blend): ahí se ve si la cuantización junta capas a micras o hunde letras y rayas. Sale en
# dos hojas (hasta 18 filas cada una: más pasaría el límite de 16 383 px del webp).
#     bash plantilla/modelos/microscopio/fuentes/hoja-niveles.sh [cuadros: frente,lado,…]
#     INSTR=balanza bash plantilla/modelos/microscopio/fuentes/hoja-niveles.sh   (la misma hoja para la balanza o el mechero)
#     INSTR=estereoscopio NIVELES="ligera alta" bash …/hoja-niveles.sh                  (solo esos niveles)
set -e
cd "$(dirname "$0")"
BLENDER="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.2/blender.exe}"
INSTR="${INSTR:-microscopio}"
LAB="${LAB:-$HOME/Documents/codice-blender/laboratorio/pruebas/$INSTR}"
DOCS="$(cd ../../../.. && pwd)/docs/fidelidad"
TMP="$(mktemp -d)"
read -ra NIVELES <<< "${NIVELES:-ligera alta deluxe}"
ULTIMO=${NIVELES[-1]}
w() { cygpath -w "$1" 2>/dev/null || echo "$1"; }
SOLO="${1:-}"
declare -A GLB=([microscopio]=frente,4x,10x,40x,100x,ocular,etiqueta,vernier_x,vernier_y,laminilla
  [balanza]=lectura,b500,b100,b10a,b10b,b10c,j500,j100,j10,fiel,base,frasco
  [mechero]=frente,azul,amarilla,abierto,cerrado,boca,base,entrada,manguera,cerillos
  [separacion]=filtrar_cerca,papel,gota,escala,arena,sal,asiento,base,tela,pinzas
  [estereoscopio]=frente,oculares,dioptrias,prisionero,aumento,objetivos,perilla,cremallera,platina,interruptores)
GLB_CUADROS=${GLB[$INSTR]}
declare -A TITULO=([ligera]=Ligera [alta]=Alta [deluxe]=Deluxe)
for N in "${NIVELES[@]}"; do
  mkdir -p "$TMP/$N"
  HOJA_NIVEL="${TITULO[$N]}" HOJA_GUARDAR=1 "$BLENDER" -b "$(w "$LAB/$INSTR-$N.blend")" -P "$(w hoja-deluxe.py)" -- \
    "$(w "$TMP/$N/hoja.png")" 720 $SOLO | grep "^HOJA" | sed "s/^/$N · /"
done
# desde el .glb: gltfpack -noq lo descomprime sin volver a cuantizar (la malla queda como la cuantizó el nivel)
for N in "${NIVELES[@]}"; do
  mkdir -p "$TMP/glb-$N"
  npx --yes gltfpack@1.3.0 -i "../../$INSTR/$INSTR-$N.glb" -o "$TMP/glb-$N/crudo.glb" -noq -kn -km -ke > /dev/null
  "$BLENDER" -b -P "$(w importar-glb.py)" -- "$(w "$TMP/glb-$N/crudo.glb")" "$(w "$TMP/glb-$N/escena.blend")" > /dev/null
  HOJA_NIVEL="${TITULO[$N]} · .glb" HOJA_GUARDAR=1 "$BLENDER" -b "$(w "$TMP/glb-$N/escena.blend")" -P "$(w hoja-deluxe.py)" \
    -- "$(w "$TMP/glb-$N/hoja.png")" 720 $GLB_CUADROS | grep "^HOJA" | sed "s/^/$N .glb · /"
done
# el orden de los cuadros: el de la hoja deluxe, que es en el que se dibujaron (los «de cerca» se guardan con el
# nombre del nodo, no con el de CUADROS)
CUADROS=$(ls -tr "$TMP/$ULTIMO" | sed -n "s/^_hoja-\(.*\)\.png$/\1/p")
P=0xEFE3C8
filas=()
fila() {   # fila <salida> <cuadro> <prefijo de carpeta>: los niveles lado a lado
  local args=() f="" juntas="" k=0 ult=$((${#NIVELES[@]} - 1)) N
  for N in "${NIVELES[@]}"; do
    args+=(-i "$TMP/$3$N/_hoja-$2.png")
    f+="[$k]pad=$((744 + (k == ult && k ? 24 : 0))):888:$((k ? 0 : 24)):24:$P[p$k];"; juntas+="[p$k]"; k=$((k + 1))
  done
  ffmpeg -loglevel error -y "${args[@]}" -filter_complex "$f${juntas}hstack=$k" "$1"
  filas+=("$1")
}
for c in $CUADROS; do fila "$TMP/fila-$c.png" "$c" ""; done
for c in $(ls -tr "$TMP/glb-$ULTIMO" | sed -n "s/^_hoja-\(.*\)\.png$/\1/p"); do fila "$TMP/fila-glb-$c.png" "$c" glb-; done
n=${#filas[@]}; mitad=$(( (n + 1) / 2 ))
hoja() {   # hoja <salida> <filas…>
  local out=$1; shift
  local args=() k=0
  for f in "$@"; do args+=(-i "$f"); k=$((k + 1)); done
  if [ $k -eq 1 ]; then ffmpeg -loglevel error -y "${args[@]}" -vf "pad=iw:ih+24:0:0:$P" -quality 88 "$out"
  else ffmpeg -loglevel error -y "${args[@]}" -filter_complex "vstack=$k,pad=iw:ih+24:0:0:$P" -quality 88 "$out"; fi
  echo "HOJA $out"
}
hoja "$DOCS/$INSTR-niveles-hoja-1.webp" "${filas[@]:0:$mitad}"
[ $n -gt $mitad ] && hoja "$DOCS/$INSTR-niveles-hoja-2.webp" "${filas[@]:$mitad}"
rm -rf "$TMP"
