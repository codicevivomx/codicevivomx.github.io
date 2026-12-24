# /// script
# dependencies = ["pillow"]
# ///
"""La portada de «Las vacunas»: el patio a media epidemia con 30 % vacunados, visto de cerca. Las posiciones y quién está
enfermo salen del mismo modelo de la página (brote.js, semilla 1); aquí solo se dibujan con los colores de la interfaz 1.0.
    uv run plantilla/modelos/vacunas/fuentes/portada.py   y después   node plantilla/modelos/vacunas/fuentes/copiar-a-la-pagina.mjs"""
import json, subprocess
from pathlib import Path
from PIL import Image, ImageDraw

AQUI = Path(__file__).resolve().parent
BROTE = (AQUI.parents[2] / "interactivos" / "vacunas" / "brote.js").as_uri()
JS = f"""import {{ crearBrote, avanzar, cuenta, MODELO }} from "{BROTE}";
const b = crearBrote({{ vacunados_pct: 30, semilla: 1 }});
for (let k = 0; k < 9000 && !b.termino && cuenta(b).enfermos_ahora < 24; k++) avanzar(b, 1);
console.log(JSON.stringify({{ w: MODELO.ancho, h: MODELO.alto, gente: b.gente.map((p) => ({{ x: p.x, y: p.y, e: p.estado, v: !!p.vacunado, b: !!p.bebe }})) }}));"""
d = json.loads(subprocess.run(["node", "--input-type=module", "-e", JS], capture_output=True, text=True, check=True).stdout)

S, L = 3, 720                                                    # se dibuja al triple y se reduce: orillas limpias
im = Image.new("RGB", (L * S, L * S), "#dfe5ee"); g = ImageDraw.Draw(im, "RGBA")
lado = d["h"] * 0.9; k = L * S / lado                            # un cuadrado del patio, centrado donde hay más enfermos
enf = [p for p in d["gente"] if p["e"] == "e"]
cx = sum(p["x"] for p in enf) / len(enf); cx = min(max(cx, lado / 2), d["w"] - lado / 2); x0, y0 = cx - lado / 2, d["h"] * 0.05
X, Y = (lambda x: (x - x0) * k), (lambda y: (y - y0) * k)
W, H, r0 = d["w"], d["h"], 15 * S
g.rectangle((X(W * .08), Y(H * .12), X(W * .92), Y(H * .88)), outline="#ffffff", width=7 * S)
g.line((X(W / 2), Y(H * .12), X(W / 2), Y(H * .88)), fill="#ffffff", width=7 * S)
R = H * .14 * k; g.ellipse((X(W / 2) - R, Y(H / 2) - R, X(W / 2) + R, Y(H / 2) + R), outline="#ffffff", width=7 * S)
circ = lambda x, y, r, **o: g.ellipse((x - r, y - r, x + r, y + r), **o)
for p in sorted(d["gente"], key=lambda p: p["e"] == "e"):
    x, y = X(p["x"]), Y(p["y"])
    if p["b"]:
        s = r0 * .8; g.rounded_rectangle((x - s, y - s, x + s, y + s), 4 * S, fill="#d6213f" if p["e"] == "e" else "#ffffff", outline="#0d1015", width=5 * S)
    elif p["e"] == "e": circ(x, y, r0 * 2.1, fill=(214, 33, 63, 46)); circ(x, y, r0, fill="#d6213f")
    elif p["e"] == "r": circ(x, y, r0 * .7, fill="#8b95a5")
    elif p["v"]: g.polygon([(x - r0, y - r0 * .8), (x + r0, y - r0 * .8), (x, y + r0 * 1.1)], fill="#0a7650")
    else: circ(x, y, r0, outline="#0d1015", width=5 * S)
im.resize((L, L), Image.LANCZOS).save(AQUI.parent / "portada.webp", quality=88, method=6)
print("listo", len(enf), "enfermos")
