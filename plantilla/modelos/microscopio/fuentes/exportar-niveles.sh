#!/usr/bin/env bash
# Microscopio en sus tres niveles (Tlahcuilo, docs/tlahcuilo.md §3), del MISMO esqueleto: armar-deluxe.py con NIVEL=
# ligera, alta y deluxe → microscopio-{ligera,alta,deluxe}.glb (mismos nodos, pivotes y extras; cambia la malla) +
# un .blend de trabajo por nivel; revisar-niveles.mjs comprueba nodos y presupuestos.
#     bash plantilla/modelos/microscopio/fuentes/exportar-niveles.sh
# La hoja de niveles (los cuadros de la hoja deluxe con los tres lado a lado) la arma hoja-niveles.sh.
set -e
cd "$(dirname "$0")"
BLENDER="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.2/blender.exe}"
LAB="${LAB:-$HOME/Documents/codice-blender/laboratorio/pruebas/microscopio}"
mkdir -p "$LAB"
w() { cygpath -w "$1" 2>/dev/null || echo "$1"; }
for NIVEL in ligera alta deluxe; do
  GLB="$(cd .. && pwd)/microscopio-$NIVEL.glb"
  NIVEL=$NIVEL "$BLENDER" -b -P "$(w armar-deluxe.py)" -- "$(w ../microscopio-detalle.glb)" "$(w "$GLB")" \
    "$(w "$LAB/microscopio-$NIVEL.blend")" | grep -E "^DLX (triangulos|revisar)" | sed "s/^/$NIVEL · /"
  # 14 bits en posiciones y 8 en normales (lo de siempre de gltfpack) en los tres. Con 12 y 6 en ligera y alta el cono de
  # los objetivos salía con astillas, «160/0.17» se leía «150/0.17», el vernier disparejo y las bandas del cromo chuecas
  npx --yes gltfpack@1.3.0 -i "$GLB" -o "$GLB" -cc -kn -km -ke
  # ligera y alta, a su tope de peso sin mover la forma
  [ "$NIVEL" = deluxe ] || node ../../kit-instrumentos/fuentes/compactar-glb.mjs "$(w "$GLB")"
done
node ../../kit-instrumentos/fuentes/revisar-niveles.mjs
