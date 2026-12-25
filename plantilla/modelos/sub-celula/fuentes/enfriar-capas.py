# /// script
# dependencies = ["pillow", "numpy"]
# ///
"""Interfaz 1.0: quita el crema y el café de los renders de la mesa (célula y paramecio) sin volver a renderizar.

Los tonos cálidos y poco saturados (mesa, cuerpo del microscopio, sombras y trazo café) pasan a un gris frío con la MISMA luz;
lo que tiene color propio (interruptor rojo, franjas de los objetivos, vidrio, agua, hule del gotero) no se toca. Va una sola vez sobre
lo que sale de render.py; correrlo otra vez no cambia nada, porque ya no queda nada cálido.

    uv run plantilla/modelos/sub-celula/fuentes/enfriar-capas.py <carpeta de capas> [...]
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image


def enfria(rgb):
    x = rgb.astype(np.float32) / 255
    mx, mn = x.max(-1), x.min(-1)
    c = mx - mn
    r, g, b = x[..., 0], x[..., 1], x[..., 2]
    tono = np.where(c < 1e-4, 0, np.where(mx == r, ((g - b) / np.maximum(c, 1e-4)) % 6, np.where(mx == g, (b - r) / np.maximum(c, 1e-4) + 2, (r - g) / np.maximum(c, 1e-4) + 4))) * 60
    sat = c / np.maximum(mx, 1e-4)
    # cálido: de naranja a amarillo. Peso suave en las orillas del intervalo, para no dejar escalones
    calido = np.clip((tono - 8) / 8, 0, 1) * np.clip((62 - tono) / 8, 0, 1)
    # el rojo del interruptor y el hule (muy saturados y no oscuros) se quedan; el trazo café es oscuro y sí cambia
    vivo = np.clip((sat - 0.5) / 0.12, 0, 1) * np.clip((mx - 0.42) / 0.12, 0, 1)
    peso = (calido * (1 - vivo))[..., None]
    luz = 0.2126 * r + 0.7152 * g + 0.0722 * b
    # gris apenas azul, como --hoja-2 (#edf0f5) en lo claro y como --tinta (#0d1015) en lo oscuro
    frio = np.stack([luz * 0.985 - 0.004, luz, np.clip(luz * 1.012 + 0.014, 0, 1)], -1)
    return (np.clip(x * (1 - peso) + frio * peso, 0, 1) * 255 + 0.5).astype(np.uint8)


for carpeta in sys.argv[1:]:
    for f in sorted(Path(carpeta).rglob("*.webp")):
        im = Image.open(f)
        alfa = im.mode in ("RGBA", "LA") or "A" in im.getbands()
        a = np.asarray(im.convert("RGBA" if alfa else "RGB"))
        n = a.copy()
        n[..., :3] = enfria(a[..., :3])
        if np.abs(n.astype(int) - a.astype(int)).max() < 3:
            continue
        antes = f.stat().st_size
        Image.fromarray(n).save(f, "WEBP", quality=86, alpha_quality=90, method=6)
        print(f"{f.parent.name}/{f.name}: {antes // 1024} -> {f.stat().st_size // 1024} KB")
