#!/usr/bin/env bash
# rincon-mesa.png: captura de ver.html?captura (1600 × 1000) con Chrome sin ventana, para que la vista
# previa sea exactamente lo que dibuja three.js (luz horneada + toon del diorama), misma cámara (1, 0.95, 1).
#     bash plantilla/modelos/taller/fuentes/captura.sh
# Para revisar de cerca:  captura.sh "&zoom=5&objetivo=diorama" /ruta/acercamiento.png
# Requiere node y Google Chrome. Sirve el repo en http://localhost:8765 mientras dura la captura.
set -e
CONSULTA="${1:-}"
cd "$(dirname "$0")/../../../.."          # raíz del repo
RAIZ="$(pwd)"
SALIDA="${2:-$RAIZ/plantilla/modelos/taller/rincon-mesa.png}"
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
"$CHROME" --headless=new --hide-scrollbars --window-size=1600,1000 --virtual-time-budget=15000 \
  --user-data-dir="$(mktemp -d)" --screenshot="$(cygpath -w "$SALIDA" 2>/dev/null || echo "$SALIDA")" \
  "http://localhost:8765/plantilla/modelos/taller/ver.html?captura$CONSULTA" 2>/dev/null
echo "$(basename "$SALIDA"): $(wc -c < "$SALIDA") B"
