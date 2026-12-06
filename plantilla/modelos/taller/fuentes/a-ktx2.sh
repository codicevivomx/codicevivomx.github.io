#!/usr/bin/env bash
# Lote 2.9 · Convierte las texturas del Taller a KTX2 (Basis Universal) con toktx (KTX-Software 4.4).
#
#   bash plantilla/modelos/taller/fuentes/a-ktx2.sh [carpeta-png]
#
# · Luces (*-luz):              UASTC + zstd 18 + mipmaps, sRGB. No ETC1S: hace escalones en los degradados.
# · detalle-madera|concreto|metal: ETC1S + mipmaps, lineal (la página las usa con NoColorSpace). (--wmode wrap falla en toktx 4.4.2.)
# · entorno:                    ETC1S + mipmaps, sRGB.
# · paleta.png no se toca. Los .webp se quedan como respaldo.
# Orientación: la de omisión (arriba a la izquierda, KTXorientation "rd"); la página carga con flipY = false.
#
# toktx no lee .webp: la entrada son PNG sin pérdida. El horneado guarda directo en .webp, así que si no se da
# [carpeta-png] se decodifican los .webp a PNG (Pillow, vía uv) en una carpeta temporal: no se comprime dos veces
# con pérdida, solo se pasa de WebP a Basis.
set -euo pipefail
cd "$(dirname "$0")/.."            # plantilla/modelos/taller

TOKTX="$(command -v toktx || echo "/c/Program Files/KTX-Software/bin/toktx.exe")"
KTX="$(command -v ktx || echo "/c/Program Files/KTX-Software/bin/ktx.exe")"

PNG="${1:-}"
if [ -z "$PNG" ]; then
  PNG="$(mktemp -d)"
  trap 'rm -rf "$PNG"' EXIT
  uv run --no-project --with pillow python -I - . "$PNG" <<'EOF'
import sys, glob, os
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
for f in sorted(glob.glob(os.path.join(src, "*.webp"))):
    Image.open(f).save(os.path.join(dst, os.path.basename(f)[:-5] + ".png"))
EOF
fi

for p in "$PNG"/*.png; do
  n="$(basename "$p" .png)"
  case "$n" in
    *-luz)
      opts=(--encode uastc --uastc_quality 2 --zcmp 18 --assign_oetf srgb) ;;
    detalle-madera|detalle-concreto|detalle-metal)
      opts=(--encode etc1s --clevel 4 --qlevel 255 --assign_oetf linear) ;;
    entorno)
      opts=(--encode etc1s --clevel 4 --qlevel 255 --assign_oetf srgb) ;;
    *) continue ;;
  esac
  "$TOKTX" --t2 --genmipmap "${opts[@]}" "$n.ktx2" "$p"
  orient="$("$KTX" info "$n.ktx2" | grep -o 'KTXorientation: *[a-z]*' || true)"
  printf '%-32s %8d B  %s\n' "$n.ktx2" "$(stat -c %s "$n.ktx2")" "$orient"
done
