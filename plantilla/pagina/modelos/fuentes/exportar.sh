#!/bin/sh
# exportar.sh — modela a los alumnos y los comprime para la web. Desde la raíz del repo: sh plantilla/pagina/modelos/fuentes/exportar.sh
# -vpf guarda las posiciones exactas: la cara se dibuja con ellas. -si: cuántos triángulos se quedan.
set -e
cd "$(dirname "$0")"
node alumno.mjs alumnos-grande.glb
npx --yes gltfpack@1.3.0 -i alumnos-grande.glb -o ../alumnos.glb -si "${1:-0.1}" -cc -kn -km -ke -kv -vpf
rm alumnos-grande.glb
