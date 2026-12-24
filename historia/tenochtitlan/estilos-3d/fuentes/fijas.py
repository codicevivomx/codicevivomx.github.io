"""fijas.py — las seis vistas de cada estilo para aparatos sin 3D, acostadas (h) y de pie (v), con los mismos sombreadores de la página.
  uv run --no-project --with moderngl --with numpy --with pillow python -X utf8 fijas.py <a|b|c>"""
import sys, pathlib, vista
SAL = pathlib.Path(__file__).resolve().parent.parent / "img"; SAL.mkdir(exist_ok=True); e = sys.argv[1]; v = vista.Vista(e); tot = 0
for s in (0, 6, 12, 18, 24, 30):
    for n, w, h, pie in (("h", 1600, 900, .13), ("v", 780, 1688, .12)):
        v.pie = pie; f = SAL / f"fija-{e}-{s}-{n}.webp"; v.pinta(s, w, h).save(f, quality=74, method=5); tot += f.stat().st_size
print(e, tot // 1024, "KB en 12 vistas")
