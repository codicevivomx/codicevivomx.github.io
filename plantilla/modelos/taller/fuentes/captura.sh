#!/usr/bin/env bash
# Vistas previas: capturas de ver.html?captura (1600 × 1000) con Chrome sin ventana, para que sean exactamente
# lo que dibuja three.js (luz horneada + toon del diorama), cámara ortográfica en dirección (1, 0.95, 1).
#     bash plantilla/modelos/taller/fuentes/captura.sh   # garaje.png (todo) + rincon-mesa.png + mesa-detalle.png + banco-tablero.png + herramientas-heroe.png (3 acercamientos)
# Una vista suelta:  captura.sh "&zoom=5&objetivo=diorama" /ruta/acercamiento.png
# Requiere node y Google Chrome. Sirve el repo en http://localhost:8765 mientras dura la captura.
set -e
cd "$(dirname "$0")/../../../.."          # raíz del repo
RAIZ="$(pwd)"
TALLER="$RAIZ/plantilla/modelos/taller"
FOTO="$RAIZ/plantilla/modelos/kit-instrumentos/fuentes/foto-chrome.mjs"   # Chrome solo se abre con abrirChrome: este guion se corre con turno.mjs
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
  node "$FOTO" --headless=new --hide-scrollbars --window-size=1600,1000 --virtual-time-budget=15000 \
    --screenshot="$(cygpath -w "$2" 2>/dev/null || echo "$2")" \
    "http://localhost:8765/plantilla/modelos/taller/ver.html?captura$1"
  echo "$(basename "$2"): $(wc -c < "$2") B"
}

if [ $# -gt 0 ]; then
  capturar "$1" "${2:-$TALLER/captura.png}"
else
  capturar "" "$TALLER/garaje.png"
  capturar "&objetivo=rincon" "$TALLER/rincon-mesa.png"
  capturar "&objetivo=rincon&detalle=1" "$TALLER/mesa-detalle.png"   # mismo encuadre que rincon-mesa.png
  capturar "&objetivo=banco" "$TALLER/banco-tablero.png"
  for z in entrada herramientas pizarron biblioteca proximamente; do   # lote 2.8: cada zona con su paquete
    # Lote 2.10c: por CDP (tiempo real), como las héroe: los paquetes de cerca cargan exterior.glb, que ya trae el
    # atlas WebP del follaje del kit, y con --screenshot (tiempo virtual) se quedaban en «Cargando el taller…».
    node "$TALLER/fuentes/captura-cdp.mjs" "http://localhost:8765/plantilla/modelos/taller/ver.html?captura&objetivo=$z&detalle=1" "$TALLER/$z-detalle.png"
    echo "$z-detalle.png: $(wc -c < "$TALLER/$z-detalle.png") B"
  done
  # Herramientas héroe: un acercamiento por herramienta (CDP) y los 3 lado a lado (1602 × 1000).
  TMP="$(mktemp -d)"
  for h in cronometro computadora altimetro; do
    z=1; [ "$h" = cronometro ] && z=0.6
    node "$TALLER/fuentes/captura-cdp.mjs" "http://localhost:8765/plantilla/modelos/taller/ver.html?captura&objetivo=herramienta:$h&heroe=1&zoom=$z" "$TMP/$h.png"
  done
  ffmpeg -y -loglevel error -i "$TMP/cronometro.png" -i "$TMP/computadora.png" -i "$TMP/altimetro.png"     -filter_complex "[0]crop=534:1000[a];[1]crop=534:1000[b];[2]crop=534:1000[c];[a][b][c]hstack=3" "$TALLER/herramientas-heroe.png"
  echo "herramientas-heroe.png: $(wc -c < "$TALLER/herramientas-heroe.png") B"
fi
