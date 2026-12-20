#!/usr/bin/env bash
# Microscopio DELUXE (Tlahcuilo): del modelo con detalle de la pieza → microscopio-deluxe.glb (mismos nodos, pivotes y
# materiales) + el .blend de trabajo + la hoja de render para que Gato apruebe el estilo.
#     bash plantilla/modelos/microscopio/fuentes/exportar-deluxe.sh
# La página todavía no lo carga: entra con kit/tlahcuilo.js (docs/tlahcuilo.md §4).
set -e
cd "$(dirname "$0")"
BLENDER="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.2/blender.exe}"
BLEND="${BLEND:-$HOME/Documents/codice-blender/laboratorio/pruebas/microscopio/microscopio-deluxe.blend}"
HOJA="${HOJA:-$(cd ../../../.. && pwd)/docs/fidelidad/microscopio-deluxe-hoja.webp}"
mkdir -p "$(dirname "$BLEND")"
GLB="$(cd .. && pwd)/microscopio-deluxe.glb"
w() { cygpath -w "$1" 2>/dev/null || echo "$1"; }
"$BLENDER" -b -P "$(w armar-deluxe.py)" -- "$(w ../microscopio-detalle.glb)" "$(w "$GLB")" "$(w "$BLEND")" | grep "^DLX"
npx --yes gltfpack@1.3.0 -i "$GLB" -o "$GLB" -cc -kn -km -ke
echo "microscopio-deluxe.glb: $(wc -c < "$GLB") B"
"$BLENDER" -b "$(w "$BLEND")" -P "$(w hoja-deluxe.py)" -- "$(w "$HOJA")" 720 | grep "^HOJA"
