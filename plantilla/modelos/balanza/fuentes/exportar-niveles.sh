#!/usr/bin/env bash
# Balanza (o mechero) en sus tres niveles (docs/tlahcuilo.md §3), del MISMO esqueleto: balanza.py con NIVEL=ligera, alta y deluxe →
# balanza-{ligera,alta,deluxe}.glb (mismos nodos balanza_*, pivotes y extras; cambian la malla y la mesa) + un .blend de
# trabajo por nivel; revisar-niveles.mjs comprueba nodos y presupuestos. balanza.glb (el de la página) no se toca.
#     bash plantilla/modelos/balanza/fuentes/exportar-niveles.sh [mechero|separacion|estereoscopio]     (sin nada: la balanza)
# NIVELES="ligera alta" exporta solo esos (el estereoscopio todavía no tiene deluxe).
# Posiciones en 14 bits en los tres niveles (como el microscopio): con 12 el paso sería ≈0.12 mm y
# las rayas de 0.22 mm del brazo de 10 g saldrían de ancho disparejo. La balanza cabe de sobra en 170 KB.
# Normales: 10 bits en mechero y separación (con 8, los bordes de las bandas de níquel salían escalonados); balanza y estereoscopio, en 8 (como el microscopio).
set -e
INSTR="${1:-balanza}"
VN=10; case "$INSTR" in balanza|estereoscopio) VN=8;; esac
cd "$(dirname "$0")/../../$INSTR/fuentes"
BLENDER="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.2/blender.exe}"
LAB="${LAB:-$HOME/Documents/codice-blender/laboratorio/pruebas/$INSTR}"
mkdir -p "$LAB"
TMP="$(mktemp -d)"                                     # el crudo va aparte: si Blender truena, no hay archivo y el script se detiene
w() { cygpath -w "$1" 2>/dev/null || echo "$1"; }
for NIVEL in ${NIVELES:-ligera alta deluxe}; do
  GLB="$(cd .. && pwd)/$INSTR-$NIVEL.glb"
  NIVEL=$NIVEL "$BLENDER" -b --factory-startup -P "$(w $INSTR.py)" -- "$(w "$TMP/$NIVEL.glb")" "$(w "$LAB/$INSTR-$NIVEL.blend")" 2>&1 \
    | grep -E "Error|Traceback|CHOQUES|CUENTA_HEROE" | sed "s/^/$NIVEL · /" || true
  npx --yes gltfpack@1.3.0 -i "$TMP/$NIVEL.glb" -o "$GLB" -cc -kn -km -ke -vn $VN
done
rm -rf "$TMP"
node ../../kit-instrumentos/fuentes/revisar-niveles.mjs plantilla/modelos/$INSTR $INSTR
