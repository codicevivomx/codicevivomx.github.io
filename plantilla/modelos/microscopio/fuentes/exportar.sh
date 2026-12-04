#!/usr/bin/env bash
# Microscopio (demo del piloto escolar): .blend aprobado del laboratorio → microscopio.glb comprimido + copia y
# portada en la página de la demo.
#     bash plantilla/modelos/microscopio/fuentes/exportar.sh
# -cc meshopt · -kn nombres de nodos (micro_*, pivotes) · -km materiales · -ke extras (cv_tipo, cv_hex, cv_gris)
set -e
cd "$(dirname "$0")"
BLENDER="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.2/blender.exe}"
BLEND="${BLEND:-$HOME/Documents/codice-blender/laboratorio/pruebas/microscopio/microscopio-npr.blend}"
"$BLENDER" -b "$BLEND" -P exportar-microscopio.py
cd ..
npx --yes gltfpack@1.3.0 -i microscopio.glb -o microscopio.glb -cc -kn -km -ke
echo "microscopio.glb: $(wc -c < microscopio.glb) B"
cp microscopio.glb ../../interactivos/microscopio-demo/microscopio.glb
