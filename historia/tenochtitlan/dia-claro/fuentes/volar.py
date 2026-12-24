"""volar.py — visor de revisión del vuelo: un instante de la ruta con los MISMOS sombreadores, datos y recorte que la página, en la tarjeta local y sin navegador.
  uv run --no-project --with moderngl --with numpy --with pillow python -X utf8 volar.py <obra> <carpeta> <segundos,…> [ancho alto] [@ss=2] [@gira=grados] [@alza=grados] [@todo=1]
Aquí viven también la luz indirecta por vértice de todo el vuelo (LOSAS) y la elección de triángulos por segundo (elige), que usa empaca_vuelo.py."""
import sys, json, math, pathlib, time, numpy as np, moderngl as gl
from PIL import Image
import vista as Vi, visto as Ve, arcilla as A
from vista import Vista, G, u_, octa, huella, DIA, FIEL
HOJA = ("hojas", "tules", "tules_orilla")
def elige(O, nombres, n):
    """De los píxeles contados a qué se dibuja en cada tramo: de frente, al voltear, en el espejo y como sombra. De frente, muros desde 2 píxeles y hojas también en el primer cuadro y dentro de la ciudad (4 en lo demás y en los tules); lo demás pide más, y todavía más mientras se vuela rápido sobre la ciudad (menos las hojas de frente: sin ellas los árboles se ven pelones). Cerros, suelo, copas lejanas y las caras del templo y de la plaza, siempre: están partidas en triángulos chicos y cada uno que falta es un agujero. La rampa de la escalinata lejana se queda debajo de los peldaños: si a media bajada falta uno, detrás hay piedra y no cielo, y tampoco se cuela el sol por ahí. Cada triángulo va de su primer tramo a su último sin huecos: así no parpadea."""
    nom = np.repeat([k.split("/")[1] for k in nombres], n); h, g = np.isin(nom, HOJA), np.isin(nom, ("sierra", "fondo", "suelo")); T = np.arange(O.shape[1]); rap = lambda q: np.where((T >= 16) & (T < 23), q, 1)[:, None]; u = lambda a, b, q=1: np.where(g, 1, np.where(h, b * rap(q if q > 3 else 1), a * rap(q))).astype("u2")
    liso = np.isin(nom, ("templo", "plataforma", "plaza", "limite", "escalera", "escalera_lejos", "copas_lejos")); m = np.stack([O[0] >= np.where(liso, 1, u(2, np.where(((T < 3) | (T >= 9) & (T < 22))[:, None] & (nom == "hojas"), 2, 4), 2.5)), O[1] >= np.where(nom == "suelo", 3, u(14, 24, 4)), O[2] >= np.where(nom == "suelo", 4, u(5, 9)), (O[3] >= u(5, 10, 4)) | (O[4] >= u(8, 14, 4))]); f = nom == "escalera_lejos"; m[:2, 23:, f] = m[0, 22, f]; m[3, 14:, f] = True; return np.maximum.accumulate(m, 1) & np.maximum.accumulate(m[:, ::-1], 1)[:, ::-1]
def rangos(m): """Primer y último tramo de cada clase, uno tras otro; 255 donde no se dibuja."""; n = m.shape[1]; a, b = m.argmax(1), n - 1 - m[:, ::-1].argmax(1); s = m.any(1); return np.stack([np.where(s, a, 255), np.where(s, b, 255)], 1).reshape(-1, m.shape[2]).astype("u1")
LLANO = (12, 15, 37, 45, 46, 47)      # materiales de muros, azoteas, patios y copas lejanas: su textura sale de la posición (a lo largo del muro y hacia arriba; en lo plano, x e y) y no se guarda
def llana(V, N): n = N[:, :2] / np.maximum(np.linalg.norm(N[:, :2], axis=1, keepdims=True), 1e-9); p = np.abs(N[:, 2]) > .7; return np.where(p[:, None], V[:, :2], np.c_[V[:, 1] * n[:, 0] - V[:, 0] * n[:, 1], V[:, 2]])
# losas donde se calcula la luz indirecta: centro (x, y), radio; cada vértice usa la más chica que lo contenga
LOSAS = [((-57, 24), 16), ((-45, 0), 48), *(((x, 700), 52) for x in (-1330, -1260, -1190, -1120, -1050)), ((-1790, 966), 30), ((-20, 0), 130), ((-150, 60), 260), ((-1320, 760), 170), ((-1150, 640), 200), ((-900, 620), 230), ((-650, 480), 250), ((-400, 300), 250), ((-300, -100), 380), ((100, 250), 420), ((-1000, 300), 420), ((-700, 0), 480), ((0, 0), 900), ((-900, 500), 900), ((-400, 0), 2600)]
def luz_indirecta(v, c, cieloE, rebote=(.40, .35, .28), N=128, L=1024):
    """Cuánto cielo ve cada vértice, con mapas de profundidad desde N rumbos por losa, y el rebote del piso y de los muros."""
    k = np.arange(N) + .5; z_ = 1 - k / N; an = k * 2.39996; dirs = np.c_[np.sqrt(1 - z_ ** 2) * np.cos(an), np.sqrt(1 - z_ ** 2) * np.sin(an), z_]; dt = c.depth_texture((L, L)); dt.compare_func = ""; dt.filter = gl.NEAREST, gl.NEAREST; f = c.framebuffer(depth_attachment=dt)
    pr = c.program(vertex_shader="#version 330\nin vec3 p; uniform mat4 m; void main() { gl_Position = m * vec4(p, 1.); }", fragment_shader="#version 330\nvoid main() {}"); tapa = [(c.buffer(q["V"].astype("f4").tobytes()), c.buffer(q["F"].astype("u4").tobytes())) for n, q in v if n.split("/")[1] not in ("sierra", "fondo", "hojas", "copas", "agua", "suelo")]; va = [c.vertex_array(pr, [(a, "3f", "p")], b, index_element_size=4) for a, b in tapa]
    V = np.concatenate([q["V"] for _, q in v]).astype("f4"); Nn = np.concatenate([q["N"] for _, q in v]).astype("f4"); lo = np.full(len(V), -1)
    for i in np.argsort([-r for _, r in LOSAS]): (x, y), r = LOSAS[i]; lo[(np.abs(V[:, :2] - (x, y)) < r * .92).all(1)] = i
    # la cuenta por vértice se hace en la tarjeta: cada vértice mira el mapa y suma
    pv = c.program(vertex_shader="#version 330\nin vec3 p, n; in vec2 s; uniform mat4 m; uniform vec3 d; uniform sampler2D h; uniform float tx, sg; out vec2 o; void main() { float w = max(dot(n, d), 0.); vec3 q = (m * vec4(p + n * tx * 1.6, 1.)).xyz * .5 + .5; o = s + vec2(w * step(q.z - sg, texture(h, q.xy).r), w); }", varyings=["o"]); Lz = np.zeros((len(V), 2), "f4")
    for i, ((x, y), r) in enumerate(LOSAS):
        I = np.flatnonzero(lo == i)
        if not len(I): continue
        a = c.buffer(V[I].tobytes()); b = c.buffer(Nn[I].tobytes()); s0, s1 = c.buffer(np.zeros((len(I), 2), "f4").tobytes()), c.buffer(reserve=len(I) * 8); vs = [c.vertex_array(pv, [(a, "3f", "p"), (b, "3f", "n"), (s, "2f", "s")]) for s in (s0, s1)]; tx = 2 * r / L; fo = r * 1.5 + 90
        for j, d in enumerate(dirs):
            rr = np.cross([0, 0, 1.], d); rr = u_(rr) if np.linalg.norm(rr) > 1e-3 else np.array([1., 0, 0]); u = np.cross(d, rr); M = np.eye(4); M[0, :3], M[1, :3], M[2, :3] = rr / r, u / r, -d / fo; M[:3, 3] = -M[:3, :3] @ np.array([x, y, 3.]); m = M.T.astype("f4").tobytes(); f.use(); f.clear(depth=1); c.enable(gl.DEPTH_TEST); c.disable(gl.CULL_FACE); pr["m"].write(m); [q.render() for q in va]
            dt.use(0); pv["h"] = 0; pv["m"].write(m); pv["d"] = tuple(d); pv["tx"] = tx; pv["sg"] = tx * .8 / (2 * fo); vs[j % 2].transform((s1, s0)[j % 2], gl.POINTS)
        c.finish(); Lz[I] = np.frombuffer((s0, s1)[N % 2].read(), "f4").reshape(-1, 2)
    cie, sol = np.asarray(cieloE), np.array([1, .935, .835]) * 3; ve = np.where(Lz[:, 1] > 0, Lz[:, 0] / np.maximum(Lz[:, 1], 1e-6), 1)[:, None]; up = (.5 + .5 * Nn[:, 2:]); I = cie * up * ve + (1 - up) * np.array(rebote) * (sol * A.S[2] + cie) * (.35 + .65 * ve) + up * (1 - ve) * np.array([.50, .45, .37]) * (sol * .30 + cie * .6); return np.c_[np.sqrt(np.clip(I / 2, 0, 1)), ve].astype("f4")
class Vuelo(Vista):
    nueva_sombra = True
    def __init__(s, obra, ancho=True, todo=False): s.R = Ve.Ruta(not ancho); s.todo = todo; super().__init__(obra, "vuelo", ancho=ancho); s.e["zonas"] = []; s.ab0 = [[*(s.ojo0 + s.qi * d + s.de * l)[:2], r, k] for d, l, r, k in s.e["agua"]["abrigo"]]; s.e["agua"]["abrigo"] = []; s.qi0 = s.qi
    def mapa(s, w, h, ven, ss=2, **U):
        """Un pedazo de cielo con sus nubes, calculado al doble y reducido."""
        c = s.c; gr = c.texture((w * ss, h * ss), 4); f = c.framebuffer([gr]); f.use(); f.clear(); K = 16
        for i in range(K): f.scissor = (0, h * ss // K * i, w * ss, h * ss // K + 1); s.pant("nubes", f, **{**dict(uCapa=s.e["nubes"]["capa"], uHumo=[0, 0, 0, 0], uCelda=1, uCubre=0, uSemillaN=0, uClaro=[0, 1, 0, 0]), **s.com, "uOjo": s.ojo0, "uVentana": ven, **U}); c.finish()
        f.scissor = None; q = np.asarray(Image.frombytes("RGBA", (w * ss, h * ss), f.read(components=4, alignment=1))).astype("f4").reshape(h, ss, w, ss, 4).mean((1, 3)); gr.release(); return np.round(q).astype("u1")
    def cielo(s):
        c, e = s.c, s.e; n = e["nubes"]; s.base = c.texture((256, 128), 4, dtype="f2"); s.base.repeat_y = False; s.base.repeat_x = True; f = c.framebuffer([s.base]); s.pant("base", f, uSol=s.sol, uPolvo=e["polvo"], uRebotes=e["rebotes"]); b = np.frombuffer(f.read(components=4, dtype="f4"), "f4").reshape(128, 256, 4)[..., :3]; el = ((np.arange(128) + .5) / 128) ** 2 * math.pi / 2; s.cieloE = (b.mean(1) * (np.sin(el) * np.cos(el) * np.gradient(el))[:, None]).sum(0) * 2; s.cieloE = s.cieloE * .52 + (s.cieloE @ (.2126, .7152, .0722)) * .48      # el cielo simplificado ilumina 4 veces más en azul que en rojo; uno despejado de verdad, unas 2: sin esto la sombra sobre lo blanco sale azul de pintura
        a, b_, h = e["ventana"], e["ventana_b"], e["ventana_h"]; A_, B_, H_ = [a[0] * G, a[1] * G, a[2] * G, 0], [b_[0] * G, b_[1] * G, b_[2] * G, 0], [h[0] * G, h[1] * G, h[2] * G, h[3] * G]; s.com = dict(uOjo=s.ojo, uSol=s.sol, uZA=s.za, uBruma=[*e["bruma"], 0], uVentana=A_, uVentanaB=B_, uVentanaH=H_, uOjo0=s.ojo0, uBase=s.base, uRuido=s.tex["uRuido"])
        s.p("nubes", "pantalla.vert", "nubes.frag", "PROF 0.", antes=("comun.glsl",)); hu = huella(Vi.lee("nubes.frag"), Vi.lee("base.frag"), Vi.lee("comun.glsl")[1200:3600], n, a, b_, h, e["bruma"], e["polvo"], e["rebotes"], e["humo"], s.sol); fc = pathlib.Path(s.obra) / f"cielo-{hu}.npz"
        if not fc.exists():
            t = time.time(); cl = n["claro"]; U = dict(uCubre=n["cubre"], uCelda=n["celda"], uSemillaN=n["semilla"], uPasos=n["pasos"], uDespeja=n["despeja"], uCapa=n["capa"], uClaro=[s.az + cl[0] * G, cl[1] * G, cl[2], 0]); np.savez(fc, uNubes=s.mapa(4096, 1024, A_, **U), uNubesB=s.mapa(2048, 512, B_, **U), uHumoT=s.mapa(768, 320, H_, uHumo=e["humo"], uPasos=0)); print("cielo nuevo", round(time.time() - t, 1), "s")
        s.cielos = dict(np.load(fc))
        for k, q in s.cielos.items(): t = c.texture((q.shape[1], q.shape[0]), 4, q.tobytes()); t.repeat_x = t.repeat_y = False; t.build_mipmaps(); t.filter = gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR; s.com[k] = t
    def malla(s):
        M = Ve.carga(s.obra); z = np.load(f"{s.obra}/visto.npz"); s.lista = elige(z["O"], z["nombres"], z["n"]); assert [k for k, _ in M] == z["nombres"].tolist() and s.lista.shape[2] == sum(len(q["F"]) for _, q in M), "corre visto.py otra vez"
        fc = pathlib.Path(s.obra) / f"luz-vuelo-{huella(*(pathlib.Path(f'{s.obra}/{p}.npz').stat().st_mtime for p in A.PARTES), LOSAS, s.cieloE.round(4))}.npy"
        if not fc.exists(): t = time.time(); np.save(fc, luz_indirecta(M, s.c, s.cieloE)); print("luz nueva", round(time.time() - t, 1), "s")
        Lz = np.load(fc); s.vo = {}; b = nv = 0; s.M = {}
        for k, q in M:
            D = q["D"].copy(); D[:, 1:] *= 255; ll = np.isin(D[:, 0].round(), LLANO); q["M"] = np.where(ll[:, None], llana(q["V"], q["N"].astype(float)), q["M"]); m = len(q["V"]); q["L"] = Lz[nv:nv + m]; at = dict(**({"peso": q["P"]} if "P" in q else {}), pos=np.c_[q["V"], np.zeros(m)], nor=octa(q["N"].astype(float)), uvm=q["M"], dato=D, luz=q["L"]); s.vo[k] = ({n: s.c.buffer(x.astype("f4").tobytes()) for n, x in at.items()}, q["F"].astype("u4"), b, b + len(q["F"])); b += len(q["F"]); nv += m; s.M[k] = q
    def en(s, t, gira=0, alza=0):
        s.t = t; ojo, mira, g, asp, pie, corre = s.R.camara(t); mira = Ve.voltea(ojo, mira, gira, alza) if gira or alza else mira; s.ojo = np.asarray(ojo, float); s.ade = u_(mira - ojo); s.qi = u_(np.array([s.ade[0], s.ade[1], 0])); s.de = np.array([s.qi[1], -s.qi[0], 0]); s.com["uOjo"] = s.ojo; an = s.R.w > s.R.h
        f = dict(horizonte=(pie + 1) / 2, corre=corre); al = 2 * math.degrees(math.atan(1 / g)); f.update({"alto_grados": al} if an else {"ancho_grados": 2 * math.degrees(math.atan(asp / g))}); s.e["ancho" if an else "alto"] = f
        for k, q in ((k, q) for k, q in s.e["claves"].items() if k != "canal"): x, y = np.array(q).T; s.e[k] = float(np.exp(np.interp(t, x, np.log(y))))
        Z = s.R.zonas(t); rot = lambda p: s.ojo + (lambda d: np.array([d[0] * math.cos(gira * G) - d[1] * math.sin(gira * G), d[0] * math.sin(gira * G) + d[1] * math.cos(gira * G), d[2]]))(np.asarray(p) - s.ojo); s.e["zonas"] = [dict(p=rot(z[:3]) * [1, 1, 0] + [0, 0, z[2]], r=z[3], f=z[3] * 1.6 + 70, tapa=float(np.clip(z[3] * .1, 1.5, 12))) for z in Z]
        k = min(int(t / Ve.TRAMO), s.lista.shape[1] - 1); f_, v_, e_, l_ = s.lista[:, k]; s.usa = dict(mat=f_ | v_ if gira or alza else f_, espejo=e_ | f_ | v_ if gira or alza else e_, sombra=l_) if not s.todo else {x: np.ones(len(f_), bool) for x in ("mat", "espejo", "sombra")}; s.cu = {x: int(q.sum()) for x, q in s.usa.items()}; s.ib = {}
    def escena(s, k, U, nada=()):
        for x in (k, k + "+t"):
            if x in s.pr: s.uni = 0; s.pon(s.pr[x], uP0=[0, 0, 0], uP1=[1, 1, 1], uM0=[0, 0], uM1=[1, 1], **{**{a: b for a, b in s.tex.items() if a not in U}, **U})
        s.c.disable(gl.CULL_FACE)
        for n, (at, F, a, b) in s.vo.items():
            if k == "sombra" and n.split("/")[1] in Ve.SIN_SOMBRA: continue
            if (n, k) not in s.ib: q = F[s.usa[k][a:b]]; s.ib[n, k] = s.c.buffer(q.tobytes()) if len(q) else None
            i = s.ib[n, k]; pr = s.pr[k + "+t" if "peso" in at and k + "+t" in s.pr else k]
            if i: s.c.vertex_array(pr, [(q, f"{2 if x == 'uvm' else 4}f", x) for x, q in at.items() if x in pr], i, index_element_size=4).render()
if __name__ == "__main__":
    obra, sal, seg, *r = sys.argv[1:]; op = dict(x[1:].split("=", 1) for x in r if x[0] == "@"); FIEL.update(op); n = [int(x) for x in r if x[0] != "@"] or [1280, 720]; t0 = time.time(); v = Vuelo(obra, n[0] > n[1], "todo" in op); print("listo en", round(time.time() - t0, 1), "s"); pathlib.Path(sal).mkdir(parents=True, exist_ok=True)
    for t in seg.split(","): v.en(float(t), float(op.get("gira", 0)), float(op.get("alza", 0))); f = f"{sal}/v{float(t):04.1f}{'g' + op['gira'] if 'gira' in op else ''}-{n[0]}.png"; v.pinta(*n, ss=int(op.get("ss", 2)), t=40 + float(t)).save(f); print(f.split("/")[-1], v.cu, round(time.time() - t0, 1), "s")
