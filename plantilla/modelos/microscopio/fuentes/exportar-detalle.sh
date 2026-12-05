#!/usr/bin/env bash
# Microscopio CON DETALLE (5 dic): .blend del laboratorio (prueba_npr_microscopio_detalle.py) → microscopio-detalle.glb
# junto al aprobado (microscopio.glb no se toca). La página elige cuál cargar con la constante MODELO de demo.js.
#     bash plantilla/modelos/microscopio/fuentes/exportar-detalle.sh
set -e
cd "$(dirname "$0")"
BLENDER="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.2/blender.exe}"
BLEND="${BLEND:-$HOME/Documents/codice-blender/laboratorio/pruebas/microscopio/microscopio-detalle.blend}"
GLB="$(cd .. && pwd)/microscopio-detalle.glb"
MICRO_GLB="$GLB" MICRO_SIN_PORTADA=1 "$BLENDER" -b "$BLEND" -P exportar-microscopio.py
cd ..
npx --yes gltfpack@1.3.0 -i microscopio-detalle.glb -o microscopio-detalle.glb -cc -kn -km -ke
echo "microscopio-detalle.glb: $(wc -c < microscopio-detalle.glb) B"
cp microscopio-detalle.glb ../../interactivos/microscopio-demo/microscopio-detalle.glb
