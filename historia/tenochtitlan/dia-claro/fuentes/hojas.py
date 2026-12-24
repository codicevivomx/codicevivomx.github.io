"""hojas.py — ramas de ahuejote (Salix bonplandiana): vara principal, varitas y hojas de lanza de unos 10 cm, en 2 × 2 dibujos: los dos primeros para los árboles de cerca, los otros dos para los de lejos. Textura propia, por código.
  uv run --no-project --with numpy --with pillow python hojas.py      → ../datos/hojas.webp   (R tono, G qué tan delgada, B altura: cada hoja abombada y las de enfrente más arriba, A silueta)"""
import pathlib, numpy as np
from PIL import Image, ImageDraw, ImageFilter
SAL = pathlib.Path(__file__).resolve().parent.parent / "datos/hojas.webp"; T, S = 512, 2; N = T * S; g = np.random.default_rng(34); todo = Image.new("RGBA", (2 * T, 2 * T), (90, 120, 0, 0))
def hoja(d, x, y, an, l, w, tono, delg, alto):
    """Ancho y alto del dibujo no miden lo mismo en metros: en x todo va al doble."""
    c, s = np.cos(an), np.sin(an); t = np.array([0, .25, .55, .8, 1]); e = np.array([0, .8, 1, .6, 0]) * w; X, Y = x + 2 * c * l * t, y - s * l * t; px, py = -s * e * 2, -c * e; [d.polygon([*zip(X + px * a, Y + py * a), *zip((X - px * a)[::-1], (Y - py * a)[::-1])], fill=(min(tono + int(q * .25), 255), delg, min(alto + q, 255), 255)) for a, q in ((1, 0), (.72, 22), (.46, 40), (.2, 52))]
for k in range(4):
    im = Image.new("RGBA", (N, N), (90, 120, 0, 0)); d = ImageDraw.Draw(im); L = []
    if k < 2:                                                                       # ramillete de cerca (1.15 m de largo): se distingue cada hoja, de unos 10 cm, colgada de su varita
        for v in range(12):
            f = v / 12 * .80; x0, y0 = N * (.5 + .05 * np.sin(f * 6 + k * 2)), N * (.99 - f); sg = 1 if v % 2 else -1; an = np.pi / 2 + (sg * g.uniform(.45, .85) if v else 0); l = N * (g.uniform(.22, .32) * (1.15 - .6 * f) if v else .93); m = 13 if v else 26; t = np.linspace(0, 1, m); a = an - sg * .5 * t ** 1.4 * (v > 0); X = x0 + np.cumsum(np.cos(a)) * l / m * 1.8; Y = y0 - np.cumsum(np.sin(a)) * l / m; d.line(list(zip(X, Y)), fill=(30, 20, 30, 255), width=6 if v == 0 else 4)
            L += [(X[i], Y[i], a[i] + s2 * g.uniform(.45, 1.05) - (.35 * np.sign(np.cos(a[i] + s2 * .7))), t[i], v) for i in range(1, m) for s2 in (-1, 1)]
        g.shuffle(L)
        for i, (x, y, an, t, v) in enumerate(L): q = i / len(L); hoja(d, x, y, an, N * g.uniform(.070, .105), N * g.uniform(.0068, .0092), int(np.clip(52 + 120 * q + g.normal(0, 30), 8, 235)), int(g.uniform(120, 245)), int(20 + 165 * q))
    else:                                                                           # ramillete de lejos: mancha tupida que no se deshace al achicarse
        for v in range(15):                                                         # varitas que salen de la vara y suben pegadas a ella
            f = v / 15 * .72; x0, y0 = N * (.5 + .04 * np.sin(f * 7 + k)), N * (.99 - f); sg = 1 if v % 2 else -1; an = np.pi / 2 + sg * g.uniform(.18, .62); l = N * g.uniform(.24, .44) * (1.1 - .5 * f); m = 16; t = np.linspace(0, 1, m); a = an - sg * .38 * t ** 1.5; X = x0 + np.cumsum(np.cos(a)) * l / m * 1.7; Y = y0 - np.cumsum(np.sin(a)) * l / m
            L += [(X[i], Y[i], a[i] + s2 * g.uniform(.25, .95), t[i], v) for i in range(1, m) for s2 in (-1, 1) for _ in range(3)]; d.line(list(zip(X, Y)), fill=(34, 20, 0, 255), width=3)
        g.shuffle(L)
        for i, (x, y, an, t, v) in enumerate(L): q = i / len(L); hoja(d, x + g.normal(0, 9), y + g.normal(0, 9), an, N * g.uniform(.034, .058), N * g.uniform(.0045, .0072), int(np.clip(40 + 150 * q ** 1.2 + g.normal(0, 26), 8, 250)), int(g.uniform(120, 245)), int(20 + 165 * q))          # las de atrás, más oscuras
    todo.paste(im.resize((T, T), Image.LANCZOS).transpose(Image.FLIP_TOP_BOTTOM), (k % 2 * T, k // 2 * T))
a = np.asarray(todo).astype(float); m, w = (Image.fromarray(np.clip(q, 0, 255).astype("u1")).filter(ImageFilter.GaussianBlur(9)) for q in (a[..., :3] * a[..., 3:] / 255, a[..., 3])); f = np.asarray(m).astype(float) / np.maximum(np.asarray(w).astype(float)[..., None], 2) * 255      # el color se corre a lo transparente: sin orilla negra
c = np.where(a[..., 3:] > 200, a[..., :3], np.clip(f, 0, 255)); Image.fromarray(np.concatenate([c, a[..., 3:]], -1).astype("u1"), "RGBA").save(SAL, quality=82, method=6, exact=True); print("cubre", (a[..., 3] > 97).mean().round(3), SAL.stat().st_size // 1024, "KB")
