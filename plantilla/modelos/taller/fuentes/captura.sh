#!/usr/bin/env bash
# Vistas previas: capturas de ver.html?captura (1600 × 1000) con Chrome sin ventana, para que sean exactamente
# lo que dibuja three.js (luz horneada + toon del diorama), cámara ortográfica en dirección (1, 0.95, 1).
#     bash plantilla/modelos/taller/fuentes/captura.sh   # garaje.png (todo) + rincon-mesa.png + mesa-detalle.png + banco-tablero.png
# Una vista suelta:  captura.sh "&zoom=5&objetivo=diorama" /ruta/acercamiento.png
# Requiere node y Google Chrome. Sirve el repo en http://localhost:8765 mientras dura la captura.
set -e
cd "$(dirname "$0")/../../../.."          # raíz del repo
RAIZ="$(pwd)"
TALLER="$RAIZ/plantilla/modelos/taller"
CHROME="${CHROME:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
node -e '
const http = require("http"), fs = require("fs"), path = require("path");
const tipos = { ".html": "text/html", ".js": "text/javascript", ".glb": "model/gltf-binary", ".webp": "image/webp", ".png": "image/png" };
http.createServer((q, r) => {
  const f = path.join(process.argv[1], decodeURIComponent(q.url.split("?")[0]));
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; }
    r.writeHead(200, { "Content-Type": tipos[path.extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(8765);' "$RAIZ" &
SERVIDOR=$!
trap 'kill $SERVIDOR 2>/dev/null' EXIT
sleep 1

capturar() {   # $1 consulta extra, $2 archivo de salida
  "$CHROME" --headless=new --hide-scrollbars --window-size=1600,1000 --virtual-time-budget=15000 \
    --user-data-dir="$(mktemp -d)" --screenshot="$(cygpath -w "$2" 2>/dev/null || echo "$2")" \
    "http://localhost:8765/plantilla/modelos/taller/ver.html?captura$1" 2>/dev/null
  echo "$(basename "$2"): $(wc -c < "$2") B"
}

if [ $# -gt 0 ]; then
  capturar "$1" "${2:-$TALLER/captura.png}"
else
  capturar "" "$TALLER/garaje.png"
  capturar "&objetivo=rincon" "$TALLER/rincon-mesa.png"
  capturar "&objetivo=rincon&detalle=1" "$TALLER/mesa-detalle.png"   # mismo encuadre que rincon-mesa.png
  capturar "&objetivo=banco" "$TALLER/banco-tablero.png"
fi
