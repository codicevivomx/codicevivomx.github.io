"""efectos.py — lugar de cada llama, bocanada, mota y banco de neblina -> ../datos/efectos.json  (python efectos.py)"""
import json, pathlib, numpy as np
import templo as T
g = np.random.default_rng(1519); F = []; B = T.lista_braseros()
def pon(*v): F.append([round(float(x), 3) for x in v])
for i, x in enumerate([-3, 3]): pass
for k in range(16):                                       # neblina baja, del más lejano al más cercano
    r = 1500 - 82 * k; an = np.radians(g.uniform(-62, 44)); pon(-190 + r * np.cos(an), 40 + r * np.sin(an), -1.2, 3, r * g.uniform(.55, .9), g.uniform(9, 20) * (.6 + r / 1500), g.random(), 1)
for i, (x, y, z, _, e) in enumerate(B):
    n = 11 if i < 6 else 6
    for k in range(n): pon(x, y, z + 1.75 * e, 1, 1, 1, (k + .5 * g.random()) / n + i * .137, e * (1.15 if i < 4 else .85))
for i, (x, y, z, _, e) in enumerate(B): pon(x, y, z + 1.14 * e, 0, 1.75 * e, 2.05 * e, g.random(), e)
for i, (x, y, z, _, e) in enumerate(B[:6]):
    for k in range(9): pon(x, y, z + 1.7 * e, 4, .02, .02, g.random(), e)
for k in range(150): pon(*g.random(3), 2, g.uniform(.004, .011), 0, g.random(), 1)
p = pathlib.Path(__file__).resolve().parent.parent / "datos/efectos.json"; p.write_text(json.dumps(dict(nota="Generado por fuentes/efectos.py: x, y, z, tipo, ancho, alto, semilla, escala", piezas=F), separators=(",", ":")) + "\n", "utf8"); print(len(F), "piezas,", p.stat().st_size // 1024, "KB")
