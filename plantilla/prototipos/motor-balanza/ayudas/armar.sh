#!/bin/bash
# bash ayudas/armar.sh [salida]   · arma la página «Estación Pesar», lista para subir. Por omisión, /tmp/pesar
# Deja dos carpetas: salida (empacada: la que se sube y la que juegan estacion.mjs, practicas.mjs y laboratorio.mjs) y salida-suelta (sin empacar: la de dedo.mjs, revisa.mjs y comodidad-d.mjs)
set -e; cd "$(dirname "$0")/.."; S=${1:-/tmp/pesar}
PESAR=1 CPS=1 CARA=1 UNO=1 node pruebas/armar-pieza.mjs "$S-suelta" balanza | tail -1
rm -rf "$S"; cp -a "$S-suelta" "$S"; node pruebas/empacar.mjs "$S" > /dev/null
sed -i 's#<title>[^<]*</title>#<title>Estación Pesar (prueba)</title>#; s#<meta name="description"[^>]*>#<meta name="description" content="Prueba de la estación Pesar: el laboratorio, la mesa, el móvil y la balanza. Trae el botón Medir.">#' "$S/index.html"
mkdir -p "$S/codigo"; cp LEEME.md "$S/codigo/"; echo "lista en $S"
