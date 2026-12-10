#!/usr/bin/env bash
# Estereoscópico (demo del kit): modelar.py → estereoscopio.glb comprimido + copia en la página.
#     bash plantilla/modelos/estereoscopio/fuentes/exportar.sh
# -cc meshopt · -vp 12 posiciones a 12 bits (≈ 0.07 mm en 27 cm) · -kn nombres de nodos (estereo_*, pivotes) · -km materiales · -ke extras (cv_tipo, cv_hex, cv_gris)
set -e
cd "$(dirname "$0")"
BLENDER="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.2/blender.exe}"
"$BLENDER" -b --factory-startup -P modelar.py
cd ..
npx --yes gltfpack@1.3.0 -i estereoscopio.glb -o estereoscopio.glb -cc -kn -km -ke -vp 12
echo "estereoscopio.glb: $(wc -c < estereoscopio.glb) B"
mkdir -p ../../interactivos/estereoscopio
cp estereoscopio.glb ../../interactivos/estereoscopio/estereoscopio.glb
# portada pintada (estándar §14): el mismo modelo con los materiales del kit de Blender, en 3/4 y con fondo transparente
ESTEREO_PORTADA="$(cd ../../interactivos/estereoscopio && pwd)/portada.webp" "$BLENDER" -b --factory-startup -P fuentes/modelar.py
node ../kit/limpiar-portada.mjs ../../interactivos/estereoscopio/portada.webp   # sin rayas en lo transparente (visores sin transparencia)
echo "portada.webp: $(wc -c < ../../interactivos/estereoscopio/portada.webp) B"
