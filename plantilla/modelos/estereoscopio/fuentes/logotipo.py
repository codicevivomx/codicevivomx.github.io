"""El logotipo «Amoxtli» de la base, sin Blender: saca el contorno de las letras de la fuente de la página (Instrument Sans, OFL).
   uv run --with fonttools --with brotli python plantilla/modelos/estereoscopio/fuentes/logotipo.py
Escribe plantilla/interactivos/estereoscopio/logotipo.json: contornos en mm, centrados en 0,0."""
import json, os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.recordingPen import DecomposingRecordingPen

ANCHO = 40.0                                   # mm: entre los interruptores quedan 56
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "interactivos")
f = TTFont(os.path.join(R, "microscopio-demo", "fuentes", "instrument-sans.woff2"))
if "fvar" in f:
    f = instantiateVariableFont(f, {a.axisTag: (min(a.maxValue, 650) if a.axisTag == "wght" else a.defaultValue) for a in f["fvar"].axes})
gs, cmap = f.getGlyphSet(), f.getBestCmap()
x, letras = 0, []
for ch in "Amoxtli":
    n = cmap[ord(ch)]; pen = DecomposingRecordingPen(gs); gs[n].draw(pen); contornos, c = [], []
    for op, p in pen.value:
        if op == "moveTo": c = [p[0]]
        elif op == "lineTo": c.append(p[0])
        elif op == "qCurveTo":
            q = list(p)
            for i in range(len(q) - 1):
                a, b = c[-1], q[i]; e = q[-1] if i == len(q) - 2 else ((q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2)
                c += [((1 - t) ** 2 * a[0] + 2 * t * (1 - t) * b[0] + t * t * e[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * b[1] + t * t * e[1]) for t in (1 / 3, 2 / 3, 1)]
        elif op == "curveTo":
            a, b, d, e = c[-1], *p
            c += [tuple((1 - t) ** 3 * a[k] + 3 * t * (1 - t) ** 2 * b[k] + 3 * t * t * (1 - t) * d[k] + t ** 3 * e[k] for k in (0, 1)) for t in (.25, .5, .75, 1)]
        elif op in ("closePath", "endPath"):
            if c[0] == c[-1]: c.pop()
            contornos.append([(px + x, py) for px, py in c])
    letras.append(contornos); x += gs[n].width
P = [p for l in letras for c in l for p in c]
x0, x1, y0, y1 = min(p[0] for p in P), max(p[0] for p in P), min(p[1] for p in P), max(p[1] for p in P)
k = ANCHO / (x1 - x0)
sal = [[[v for px, py in c for v in (round((px - (x0 + x1) / 2) * k, 2), round((py - (y0 + y1) / 2) * k, 2))] for c in l] for l in letras]
json.dump({"nota": "Lo escribe plantilla/modelos/estereoscopio/fuentes/logotipo.py. Contornos de «Amoxtli» en mm (Instrument Sans, OFL).", "letras": sal},
          open(os.path.join(R, "estereoscopio", "logotipo.json"), "w", encoding="utf8", newline="\n"), ensure_ascii=False, separators=(",", ":"))
print(f"{ANCHO} × {(y1 - y0) * k:.1f} mm, {sum(len(c) for l in sal for c in l) // 2} puntos")
