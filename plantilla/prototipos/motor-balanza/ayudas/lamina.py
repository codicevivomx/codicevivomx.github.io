# python3 ayudas/lamina.py carpeta-de-fotos   · las láminas de antes y después (l433.html, l360.html, l1920.html) con lo que dejó escenas.mjs. Luego se fotografían con cualquier Chrome a 1960 px de ancho
import sys, pathlib
D = str(pathlib.Path(sys.argv[1]).resolve()); FUENTE = str(pathlib.Path(__file__).resolve().parents[3] / "pagina/fuentes/inter-latin.woff2")
B = """<!doctype html><meta charset="utf8"><style>
@font-face{font-family:Inter;src:url(FUENTE);font-weight:100 900}
*{box-sizing:border-box}body{margin:0;background:#e9eff7;font:500 25px/1.35 Inter,sans-serif;color:#0f1520;padding:52px 56px;width:1960px}
h1{font-size:54px;font-weight:780;letter-spacing:-.025em;margin:0 0 34px}
.f{display:grid;grid-template-columns:1fr 1fr;gap:44px 48px}.p{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-content:start}.c h2{font-size:34px;font-weight:720;margin:0 0 14px;line-height:1.2;}
figure{margin:0}figcaption{font-size:26px;font-weight:650;margin:0 0 7px;color:#44546e}.a figcaption,.a.fc{color:#0c6b45}img{width:100%;display:block;border-radius:16px;box-shadow:0 0 0 1.5px #24405f33}.a img{box-shadow:0 0 0 4px #25b67a}
.g{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:28px}</style>
<h1>TITULO</h1>CUERPO
""".replace("FUENTE", FUENTE)
par=lambda f,w:f'<div class="p"><figure><figcaption>Antes</figcaption><img src="{D}/antes-{f}-{w}.png"></figure><figure class="a"><figcaption>Ahora</figcaption><img src="{D}/ahora-{f}-{w}.png"></figure></div>'
T=[("llega","Llegas al paso"),("otra","Arrastras la pesa de 500 g"),("leer","Tocas la de 100 g para leerla"),("espera","Levantas el dedo a medio camino")]
for w in (433,360):
    open(f'{D}/l{w}.html','w',encoding='utf8').write(B.replace('TITULO',f'Pesar en celular, a {w}').replace('CUERPO','<div class="f">'+''.join(f'<div class="c"><h2>{t}</h2>{par(f,w)}</div>' for f,t in T)+'</div>'))
open(f'{D}/l1920.html','w',encoding='utf8').write(B.replace('TITULO','Pesar en proyector, a 1920').replace('CUERPO',''.join(f'<h2 style="font-size:30px;margin:26px 0 12px">{t}</h2>{par(f,1920)}' for f,t in (T[0],T[2]))))
