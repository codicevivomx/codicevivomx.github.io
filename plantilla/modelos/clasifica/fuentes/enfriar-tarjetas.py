# /// script
# dependencies = ["pillow", "numpy"]
# ///
"""Pasa las tarjetas pintadas de papel crema a papel blanco (interfaz 1.0) y rehace la portada con seis de ellas.
    uv run plantilla/modelos/clasifica/fuentes/enfriar-tarjetas.py
Solo cambia el papel: lo claro y casi sin color. Lo pintado (la foto de cada ser vivo) queda como está. Se puede correr
otra vez: el papel blanco ya no se mueve. Después: node plantilla/modelos/clasifica/fuentes/copiar-a-la-pagina.mjs"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

AQUI = Path(__file__).resolve().parent
TARJETAS = AQUI.parents[2] / "interactivos" / "clasifica" / "tarjetas"


def a_blanco(im):
    p = np.asarray(im.convert("RGB")).astype(np.float32) / 255
    orilla = np.concatenate([p[:10].reshape(-1, 3), p[-10:].reshape(-1, 3), p[:, :10].reshape(-1, 3), p[:, -10:].reshape(-1, 3)])
    papel = np.median(orilla, axis=0)                       # el color del papel de esta tarjeta
    mx, mn = p.max(-1), p.min(-1)
    sat = (mx - mn) / np.maximum(mx, 1e-3)
    claro = np.clip((mx - .62) / (.86 - .62), 0, 1) * np.clip((.24 - sat) / (.24 - .12), 0, 1)
    tinta = p / np.maximum(papel, .5)                       # como si el papel fuera blanco
    gris = tinta.mean(-1, keepdims=True)
    nuevo = np.clip(tinta * .35 + gris * .65, 0, 1)         # la mancha del papel queda gris, no amarilla
    nuevo = np.where(nuevo > .93, .93 + (nuevo - .93) * 3, nuevo).clip(0, 1)
    k = claro[..., None]
    return Image.fromarray(((p * (1 - k) + nuevo * k) * 255 + .5).astype(np.uint8))


for f in sorted(TARJETAS.glob("*.webp")):
    a_blanco(Image.open(f)).save(f, quality=86, method=6)

# portada: seis tarjetas sobre transparente (el fondo lo pone la página)
L, lado = 720, 330
hoja = Image.new("RGBA", (L, 760), (0, 0, 0, 0))
for k, (n, giro) in enumerate([("hormiga", -3), ("nopal", 3), ("spirogyra", 2), ("moho", -3)]):
    t = Image.open(TARJETAS / f"{n}.webp").convert("RGBA").resize((lado - 24, lado - 24), Image.LANCZOS)
    c = Image.new("RGBA", (lado, lado), (0, 0, 0, 0))
    ImageDraw.Draw(c).rounded_rectangle((0, 0, lado - 1, lado - 1), 34, fill=(255, 255, 255, 255))
    c.alpha_composite(t, (12, 12))
    c = c.rotate(giro, Image.BICUBIC, expand=True)
    x, y = 14 + (k % 2) * 352, 22 + (k // 2) * 366
    hoja.alpha_composite(c, (x, y))
hoja.save(AQUI.parent / "portada.webp", quality=84, method=6)
print("listo")
