#!/usr/bin/env bash
# Herramientas héroe (Taller Códice Vivo, lote 2.6): atlas dibujado → herramientas-heroe.glb comprimido.
#     bash plantilla/modelos/taller/fuentes/herramientas-heroe.sh
# 1. Chrome sin ventana captura texturas-heroe.html (color y ?mr) a 1024 px en ~/Documents/codice-blender/taller/
#    (fuera del repo: las texturas van DENTRO del .glb); metal/rugosidad se reduce a 256 px con ffmpeg.
# 2. Blender arma y exporta (herramientas-heroe.py). 3. gltfpack (comprimir.sh).
set -e
cd "$(dirname "$0")/../../../.."          # raíz del repo
FUENTES="$(pwd)/plantilla/modelos/taller/fuentes"
SALIDA="$HOME/Documents/codice-blender/taller"
FOTO="$(pwd)/plantilla/modelos/kit-instrumentos/fuentes/foto-chrome.mjs"   # Chrome solo se abre con abrirChrome: este guion se corre con turno.mjs
BLENDER="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.2/blender.exe}"
mkdir -p "$SALIDA"
URL="file:///$(cygpath -m "$FUENTES/texturas-heroe.html" 2>/dev/null || echo "$FUENTES/texturas-heroe.html")"
for modo in color mr; do
  q=""; [ "$modo" = mr ] && q="?mr"
  node "$FOTO" --headless=new --hide-scrollbars --window-size=1024,1024 --force-device-scale-factor=1 \
    --virtual-time-budget=3000 \
    --screenshot="$(cygpath -w "$SALIDA/heroe-$modo-1024.png" 2>/dev/null || echo "$SALIDA/heroe-$modo-1024.png")" "$URL$q"
done
cp "$SALIDA/heroe-color-1024.png" "$SALIDA/heroe-color.png"
ffmpeg -y -loglevel error -i "$SALIDA/heroe-mr-1024.png" -vf scale=256:256:flags=area "$SALIDA/heroe-mr.png"
"$BLENDER" -b --factory-startup -P "$FUENTES/herramientas-heroe.py" 2>&1 | grep -E "^HEROE|Error|Traceback|line [0-9]"
if [ -z "$SIN_COMPRIMIR" ]; then bash "$FUENTES/comprimir.sh" | grep herramientas-heroe || true; fi
