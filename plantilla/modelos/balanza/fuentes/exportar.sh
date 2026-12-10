#!/usr/bin/env bash
# Instrumentos del carril C: script de Blender → <id>.glb comprimido (mismo gltfpack y banderas que el microscopio)
# + renders de revisión en capturas/ + portada.webp.
#     bash plantilla/modelos/balanza/fuentes/exportar.sh [balanza|probeta|mechero]     (sin argumento: balanza)
# -cc meshopt · -kn nombres de nodos (<id>_*, pivotes) · -km materiales · -ke extras (cv_tipo, cv_hex, cv_gris)
set -e
ID="${1:-balanza}"
MODELOS="$(cd "$(dirname "$0")/../.." && pwd)"
BLENDER="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.2/blender.exe}"
"$BLENDER" -b --factory-startup -P "$MODELOS/$ID/fuentes/$ID.py" 2>&1 | grep -E "Error|Traceback|File \"|CHOQUES|CONTACTOS|CUENTA|PARTES|CAJA|LISTO|NIVELES|CAPACIDAD|DATO|GASTADO" || true
cd "$MODELOS/$ID"
npx --yes gltfpack@1.3.0 -i "$ID.glb" -o "$ID.glb" -cc -kn -km -ke
echo "$ID.glb: $(wc -c < "$ID.glb") B"
