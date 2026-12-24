"""vista.py — visor de revisión de «Día claro»: dibuja las dos escenas con los MISMOS sombreadores y datos que la página, en la tarjeta local y sin navegador.
  uv run --no-project --with moderngl --with numpy --with pillow python -X utf8 vista.py <obra> <escena> <salida.png> [ancho alto] [clave=valor …]
Orden: cielo limpio → nubes → olas → sombras → espejo → escena → agua → resplandor → final. La revisión que cuenta se hace en Chrome (captura.mjs)."""
import sys, json, math, pathlib, subprocess, time, hashlib, numpy as np, moderngl as gl
from PIL import Image
AQUI = pathlib.Path(__file__).resolve().parent; DIA = AQUI.parent; AGUA = DIA.parent / "agua"; EST = DIA.parent / "estilos-3d/datos"; G = math.pi / 180
TEX = dict(uRuido=DIA / "datos/ruido.webp", uGrietas=DIA / "datos/grietas.webp", uLaja=DIA / "datos/laja.webp", uCal=DIA / "datos/cal.webp", uPoro=DIA / "datos/basalto.webp", uHojas=DIA / "datos/hojas.webp")
def lee(n): return ((AGUA if n in ("agua.glsl", "olas.frag") else DIA / "sombras") / n).read_text("utf8") + "\n"
def dir_sol(az, alto): a, h = (95.6 - az) * G, alto * G; return np.array([math.cos(h) * math.cos(a), math.cos(h) * math.sin(a), math.sin(h)])
def huella(*x): return hashlib.md5("|".join(str(q) for q in x).encode()).hexdigest()[:12]
def u_(v): return v / np.linalg.norm(v)
def octa(N): n = N / np.maximum(np.abs(N).sum(1, keepdims=True), 1e-9); o = n[:, :2].copy(); m = n[:, 2] < 0; o[m] = (1 - np.abs(n[m][:, 1::-1])) * np.where(n[m, :2] >= 0, 1, -1); return np.c_[o, np.zeros((len(o), 2))]
FIEL = {}      # @ss=1 @muestras=7: como lo dibuja la página en Alta con pantalla de celular (sin esto se dibuja al doble y el grano no se nota)
class Vista:
    nueva_sombra = False
    def __init__(s, obra, esc, cambios=(), ancho=True):
        s.c = c = gl.create_standalone_context(require=330); s.j = json.loads((DIA / "escenas.json").read_text("utf8")); s.e = e = s.j[esc]; s.esc = esc; s.obra = obra
        for q in cambios:
            k, v = q.split("=", 1); o = e; *r, u = k.split("."); 
            for x in r: o = o[x]
            o[u] = json.loads(v)
        s.sol = dir_sol(*e.get("sol", s.j["sol"])); s.za = s.j["agua_z"]; f = e.get("ancho" if ancho else "alto", {}); s.ojo = np.array(f.get("ojo", e["ojo"]), float); s.ade = u_(np.array(f.get("mira", e["mira"]), float)); s.qi = u_(np.array([s.ade[0], s.ade[1], 0])); s.de = np.array([s.qi[1], -s.qi[0], 0]); s.az = math.atan2(e["mira"][1], e["mira"][0]); s.ojo0 = np.array(e["ojo"], float)
        s.tri = c.buffer(np.array([-1, -1, 3, -1, -1, 3], "f4")); s.tex = {}
        for k, f in TEX.items():
            im = Image.open(f); im = im.convert("RGBA" if im.mode == "RGBA" else "RGB"); n = len(im.getbands()); t = c.texture(im.size, n, im.tobytes(), alignment=1); t.build_mipmaps(); t.filter = gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR; t.anisotropy = 8; s.tex[k] = t
        s.pr = {}; s.p("base", "pantalla.vert", "base.frag", "PROF 0."); s.cielo(); s.malla()
    def p(s, k, vert, frag, *d, antes=()):
        cab = "#version 330\n" + "".join(f"#define {x}\n" for x in d); f = "".join(map(lee, (*antes, frag)))
        try: s.pr[k] = s.c.program(vertex_shader=cab + lee(vert), fragment_shader=cab + f)
        except gl.Error as x: print(k, str(x)[:1500]); raise
        return s.pr[k]
    def pon(s, pr, **U):
        for k, v in U.items():
            if k not in pr: continue
            if isinstance(v, (gl.Texture, tuple)) and (isinstance(v, gl.Texture) or isinstance(v[0], gl.Texture)):
                t, m = (v, None) if isinstance(v, gl.Texture) else v; i = s.uni; s.uni += 1; t.use(i); pr[k].value = i; (m.use(i) if m else s.c.clear_samplers(i, i + 1))
            elif isinstance(v, np.ndarray) and v.ndim >= 2 and v.shape[-1] == 4 and v.shape[-2] == 4: pr[k].write(np.swapaxes(v, -1, -2).astype("f4").tobytes())
            elif isinstance(v, np.ndarray): (pr[k].write(v.astype("f4").tobytes()) if v.ndim > 1 else setattr(pr[k], "value", tuple(v.tolist())))
            else: pr[k].value = tuple(v) if isinstance(v, list) else v
    def pant(s, k, fb, **U): s.uni = 0; pr = s.pr[k]; s.pon(pr, **U); fb.use(); s.c.disable(gl.DEPTH_TEST | gl.CULL_FACE | gl.BLEND); s.c.vertex_array(pr, [(s.tri, "2f", "q")]).render()
    def cielo(s):
        c, e = s.c, s.e; n = e["nubes"]; s.base = c.texture((256, 128), 4, dtype="f2"); s.base.repeat_y = False; s.base.repeat_x = True; f = c.framebuffer([s.base]); s.pant("base", f, uSol=s.sol, uPolvo=e["polvo"], uRebotes=e["rebotes"])
        b = np.frombuffer(f.read(components=4, dtype="f4"), "f4").reshape(128, 256, 4)[..., :3]; el = ((np.arange(128) + .5) / 128) ** 2 * math.pi / 2; de = np.gradient(el); s.cieloE = (b.mean(1) * (np.sin(el) * np.cos(el) * de)[:, None]).sum(0) * 2; print("cielo ÷ π", s.cieloE.round(3), "cenit", b[-1].mean(0).round(3), "horizonte", b[3].min(0).round(3), b[3].max(0).round(3))
        w = e["ventana"]; s.com = dict(uOjo=s.ojo, uSol=s.sol, uZA=s.za, uBruma=[*e["bruma"], 0], uVentana=[s.az + w[0] * G, w[1] * G, 62 * G, 0], uBase=s.base, uRuido=s.tex["uRuido"], uVentanaB=[-99, 1, 1, 0], uVentanaH=[-99, 1, 1, 1], uOjo0=s.ojo0); s.nub = c.texture((2048, 1024), 4); s.nub.repeat_x = s.nub.repeat_y = False
        s.p("nubes", "pantalla.vert", "nubes.frag", "PROF 0.", antes=("comun.glsl",)); fc = pathlib.Path(s.obra) / f"nubes-{huella(lee('nubes.frag'), lee('base.frag'), lee('comun.glsl')[:3600], n, w, e['bruma'], e['polvo'], e['rebotes'], e.get('humo'), s.sol, s.ojo0, s.az)}.npy"
        if fc.exists(): s.nubes_img = np.load(fc); s.nub.write(s.nubes_img.tobytes())
        else:
            t = time.time(); cl = n["claro"]; gr = c.texture((4096, 2048), 4); f = c.framebuffer([gr]); f.use(); f.clear()
            for i in range(8): c.scissor = None; f.scissor = (0, 256 * i, 4096, 256); s.pant("nubes", f, uCubre=n["cubre"], uCelda=n["celda"], uSemillaN=n["semilla"], uPasos=n["pasos"], uCapa=n["capa"], uClaro=[s.az + cl[0] * G, cl[1] * G, cl[2], 0], uHumo=e.get("humo", [0, 0, 0, 0]), **dict(s.com, uOjo=s.ojo0)); c.finish()
            f.scissor = None; im = Image.frombytes("RGBA", (4096, 2048), f.read(components=4, alignment=1)); q = np.asarray(im).astype("f4").reshape(1024, 2, 2048, 2, 4).mean((1, 3)); s.nubes_img = np.round(q).astype("u1"); s.nub.write(s.nubes_img.tobytes()); gr.release(); f.release(); np.save(fc, s.nubes_img); print("nubes nuevas", round(time.time() - t, 2), "s")
        s.nub.build_mipmaps(); s.nub.filter = gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR; s.com["uNubes"] = s.nub
    def orto(s, z, d):
        if "p" in z: c = np.array(z["p"], float)
        else: c = np.r_[(s.ojo + s.qi * z["d"] + s.de * z["l"])[:2], z["z"]]
        r = np.cross([0, 0, 1.0], d); r = np.array([1.0, 0, 0]) if np.linalg.norm(r) < 1e-3 else u_(r); u = np.cross(d, r); M = np.eye(4); M[0, :3], M[1, :3], M[2, :3] = r / z["r"], u / z["r"], -d / z["f"]; M[:3, 3] = -M[:3, :3] @ c; return M, c
    def malla(s):
        z = np.load(f"{s.obra}/{s.esc}.npz"); s.M = {}; s.vo = {}
        for k in z.files: a, b = k.rsplit("/", 1); s.M.setdefault(a, {})[b] = z[k]
        s.luz(); s.ntri = 0
        for k, q in s.M.items():
            D = q["D"].copy(); D[:, 1:] *= 255; at = dict(**({"peso": q["P"]} if "P" in q else {}), pos=np.c_[q["V"], np.zeros(len(q["V"]))], nor=octa(q["N"].astype(float)), uvm=q["M"], dato=D, luz=q["L"]); s.vo[k] = ({n: s.c.buffer(v.astype("f4").tobytes()) for n, v in at.items()}, s.c.buffer(q["F"].astype("u4").tobytes())); s.ntri += len(q["F"])
    def luz(s):
        """Luz que no viene directo del sol, por vértice: cuánto cielo ve (con mapas de profundidad desde 160 rumbos) y rebote del piso y de los muros."""
        fc = pathlib.Path(s.obra) / f"luz-{s.esc}-{huella(pathlib.Path(f'{s.obra}/{s.esc}.npz').stat().st_mtime, s.cieloE.round(4), s.e['zonas'], s.e.get('rebote'))}.npz"
        if fc.exists(): z = np.load(fc); [q.__setitem__("L", z[k]) for k, q in s.M.items()]; return
        c = s.c; N = 160; k = np.arange(N) + .5; z_ = 1 - k / N; an = k * 2.39996; dirs = np.c_[np.sqrt(1 - z_ ** 2) * np.cos(an), np.sqrt(1 - z_ ** 2) * np.sin(an), z_]; L = 1024; f = s.f_prof = c.framebuffer(depth_attachment=c.depth_texture((L, L))); pr = c.program(vertex_shader="#version 330\nin vec3 p; uniform mat4 m; void main() { gl_Position = m * vec4(p, 1.); }", fragment_shader="#version 330\nvoid main() {}")
        tapa = [k for k in s.M if k not in ("sierra", "fondo", "hojas", "agua", "limite")]; va = {k: c.vertex_array(pr, [(c.buffer(s.M[k]["V"].astype("f4").tobytes()), "3f", "p")], c.buffer(s.M[k]["F"].astype("u4").tobytes()), index_element_size=4) for k in tapa}; zs = s.e["zonas"]; cen = [s.orto(z, dirs[0])[1] for z in zs]; cie = s.cieloE; piso = np.array(s.e.get("rebote", [.40, .35, .28]))
        for k, q in s.M.items():
            V, Nn = q["V"], q["N"]; q["q"] = np.full(len(V), -1)
            for i in reversed(range(len(zs))): q["q"][np.linalg.norm(V[:, :2] - cen[i][:2], axis=1) < zs[i]["r"] * .97] = i
            q["ve"] = np.zeros(len(V)); q["w"] = np.zeros(len(V)); q["ta"] = np.zeros(len(V))
        c.enable(gl.DEPTH_TEST); c.disable(gl.CULL_FACE)
        for i, z in enumerate(zs):
            tx = 2 * z["r"] / L
            for d in dirs:
                m, _ = s.orto(z, d); f.use(); f.clear(depth=1); pr["m"].write(m.T.astype("f4").tobytes()); [v.render() for v in va.values()]; h = np.frombuffer(f.depth_attachment.read(alignment=1), "f4").reshape(L, L)
                for q in s.M.values():
                    I = np.flatnonzero(q["q"] == i)
                    if not len(I): continue
                    nd = q["N"][I] @ d; w = np.maximum(nd, 0); P = q["V"][I] + q["N"][I] * tx * 1.6; u = (P @ m[:3, :3].T + m[:3, 3]) * .5 + .5; x, y = np.clip((u[:, 0] * L).astype(int), 0, L - 1), np.clip((u[:, 1] * L).astype(int), 0, L - 1); ve = h[y, x] > u[:, 2] - tx * .8 / (2 * z["f"]); q["ve"][I] += w * ve; q["w"][I] += w; q["ta"][I] += w * ~ve
        sol = np.array([1, .935, .835]) * 3
        for k, q in s.M.items():
            n = q["N"]; ve = np.where(q["w"] > 0, q["ve"] / np.maximum(q["w"], 1e-6), 1)[:, None]; up = (.5 + .5 * n[:, 2:]); I = cie * up * ve + (1 - up) * piso * (sol * s.sol[2] + cie) * (.35 + .65 * ve) + up * (1 - ve) * np.array([.50, .45, .37]) * (sol * .30 + cie * .6); q["L"] = np.c_[np.sqrt(np.clip(I / 2, 0, 1)), ve]
        c.disable(gl.DEPTH_TEST); np.savez(fc, **{k: q["L"].astype("f4") for k, q in s.M.items()})
    def pinta(s, w, h, ss=2, t=40.0, crudo=False):
        c, e = s.c, s.e; W, H = w * ss, h * ss; f = e["ancho"] if w > h else e["alto"]; g = 1 / math.tan((f["alto_grados"] if w > h else 2 * math.degrees(math.atan(math.tan(f["ancho_grados"] * G / 2) * h / w))) * G / 2); pie = 2 * f.get("horizonte", .5) - 1; n_, z_ = e["cerca"], e["lejos"]
        r, u, fr = s.de, np.cross(s.de, s.ade), s.ade; V = np.eye(4); V[0, :3], V[1, :3], V[2, :3] = r, u, -fr; V[:3, 3] = -V[:3, :3] @ s.ojo
        def proy(g_, pie_): return np.array([[g_ * h / w, 0, -2 * f.get("corre", 0), 0], [0, g_, -pie_, 0], [0, 0, (z_ + n_) / (n_ - z_), 2 * z_ * n_ / (n_ - z_)], [0, 0, -1, 0]])
        P = proy(g, pie); VP = P @ V; ge = g / 1.12; VPE = proy(ge, pie) @ V; com = dict(s.com, uVPi=np.linalg.inv(VP), uVP=VP, uTam=[W, H], uPx=2 / g / H, uT=t)
        # --- sombras
        if "sombra" not in s.pr:
            s.p("sombra", "malla.vert", "sombra.frag"); mat = ("CON_SOMBRA", "SOMBRA_B 10", "SOMBRA_N 16"); s.p("mat", "malla.vert", "material.frag", *mat, antes=("comun.glsl",)); s.p("espejo", "malla.vert", "material.frag", "ESPEJO", "CON_SOMBRA", "SOMBRA_B 4", "SOMBRA_N 6", antes=("comun.glsl",)); s.p("cielo", "pantalla.vert", "cielo.frag", "PROF 1.", antes=("comun.glsl",)); s.p("sombra+t", "malla.vert", "sombra.frag", "TALLA"); s.p("mat+t", "malla.vert", "material.frag", "TALLA", *mat, antes=("comun.glsl",))
            s.p("agua", "agua.vert", "lago.frag", f"AGUA_MUESTRAS {int(FIEL.get('muestras', 9))}", *mat, antes=("comun.glsl", "agua.glsl")) if "agua" in e else 0; s.p("efectos", "efectos.vert", "efectos.frag", antes=("comun.glsl",)) if "fuegos" in e else 0; s.p("brillo", "pantalla.vert", "brillo.frag", "PROF 0."); s.p("final", "pantalla.vert", "final.frag", "PROF 0."); s.p("olas", "pantalla.vert", "olas.frag", "PROF 0.")
        if s.nueva_sombra or not hasattr(s, "som"):
            zs = e["zonas"]; L = 2048; dt = c.depth_texture((L * len(zs), L)); dt.compare_func = ""; fb = c.framebuffer(depth_attachment=dt); fb.use(); fb.clear(depth=1); c.enable(gl.DEPTH_TEST); c.disable(gl.CULL_FACE); ms = [s.orto(z, s.sol)[0] for z in zs]
            for i, m in enumerate(ms): fb.viewport = (L * i, 0, L, L); s.escena("sombra", dict(uVP=m), nada=("sierra", "fondo", "agua"))
            s.som = dict(uSombra=(dt, c.sampler(compare_func="<=", filter=(gl.LINEAR, gl.LINEAR), repeat_x=False, repeat_y=False)), uSombraZ=(dt, c.sampler(filter=(gl.NEAREST, gl.NEAREST), repeat_x=False, repeat_y=False)), uSM=np.stack(ms + [np.eye(4)] * (4 - len(ms))), uSMi=np.array([[2 * z["r"], .02 * z["r"] / 14 / (2 * z["f"]) + 1e-5, z["tapa"], 2 * z["f"]] for z in zs] + [[1, 0, 0, 1]] * (4 - len(zs))), uNS=len(zs), uSR=np.array([[i / len(zs), 0.] for i in range(4)]), uSE=[1 / len(zs), 1.])
        com["uDetalle"] = 1.0; com["uFranja"] = [1.1, 8.3, .73]
        com["uAgua1"] = 0
        esc_ = lambda pr, fb, vp, **x: (fb.use(), c.enable(gl.DEPTH_TEST), s.escena(pr, dict(com, **s.som, **dict(x, uVP=vp))))
        rb = lambda m: c.framebuffer([c.renderbuffer((W, H), 4, samples=m)], c.depth_renderbuffer((W, H), samples=m)); tx = lambda q, a, b: c.texture((q[0], q[1]), 4); fm = rb(4); col, dep = c.texture((W, H), 4), c.depth_texture((W, H)); dep.compare_func = ""; dep.filter = gl.NEAREST, gl.NEAREST; col.repeat_x = col.repeat_y = False; fr_ = c.framebuffer([col], dep)
        fm.use(); fm.clear(0, 0, 0, 0, depth=1); c.front_face = "ccw"; c.enable(gl.CULL_FACE); c.enable_direct(0x809E); esc_("mat", fm, VP); c.disable_direct(0x809E); s.cie(fm, "cielo", com); c.copy_framebuffer(fr_, fm)
        if "fuegos" in e:
            s.uni = 0; pr = s.pr["efectos"]; s.pon(pr, **com); I = np.array([[*f[:3], tp, *b_] for f in e["fuegos"] for tp, b_ in [(1, (0, 0, k * .131 + f[1] * .077, f[3])) for k in range(16)] + [(0, (an * f[3], al * f[3], f[1] * .37 + f[0] * .11 + z, f[3])) for an, al, z in ((1.05, 1.30, 0), (.85, 1.0, .37), (.70, .72, .71))]], "f4"); fm.use(); c.enable(gl.DEPTH_TEST | gl.BLEND); c.disable(gl.CULL_FACE); c.blend_func = gl.ONE, gl.ONE_MINUS_SRC_ALPHA; fm.depth_mask = False
            c.vertex_array(pr, [(c.buffer(np.array([-1, -1, 1, -1, -1, 1, 1, 1], "f4")), "2f", "q"), (c.buffer(I.tobytes()), "4f 4f/i", "a", "b")]).render(gl.TRIANGLE_STRIP, instances=len(I)); c.disable(gl.BLEND); fm.depth_mask = True; c.copy_framebuffer(fr_, fm)
        if "agua" in e:
            q = s.agua(); Es = (W // 2, H // 2); et = c.texture(Es, 4); ez = c.depth_texture(Es); ez.compare_func = ""; ez.filter = gl.NEAREST, gl.NEAREST; ez.repeat_x = ez.repeat_y = False; em = c.framebuffer([c.renderbuffer(Es, 4, samples=4)], c.depth_renderbuffer(Es, samples=4)); em.use(); em.clear(0, 0, 0, 0, depth=1); c.front_face = "cw"; c.enable(gl.CULL_FACE); esc_("espejo", em, VPE, uPx=2 / ge / Es[1]); c.front_face = "ccw"; e2 = c.framebuffer([et], ez); c.copy_framebuffer(e2, em); et.build_mipmaps(); et.filter = gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR; et.anisotropy = float(FIEL.get('ani', 8)); et.repeat_x = et.repeat_y = False
            a = e["agua"]; ot = []
            for i in range(3): x = c.texture((256, 256), 4, dtype="f2"); s.pant("olas", c.framebuffer([x]), uL=q["losas"][i], uOla=np.array(q["fases"][i]).reshape(24, 4)); x.build_mipmaps(); x.filter = gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR; x.anisotropy = 16; ot.append(x)
            ab = [[*(s.ojo + s.qi * d + s.de * l)[:2], r, k] for d, l, r, k in a["abrigo"]]; ab += [[0, 0, 0, 0]] * (8 - len(ab)); s.uni = 0; pr = s.pr["agua"]
            s.pon(pr, **com, **s.som, uEspejo=et, uEspejoZ=ez, uFrente=s.ade, uDebajo=col, uDebajoZ=dep, uVPE=VPE, uAbrigo=np.array(ab, float), uOrilla=[*a["orilla"], *s.qi[:2]], uCieloE=s.cieloE, uLejos=[n_, z_], uOjoA=[s.ojo[0], s.ojo[1], s.za], uOlas0=ot[0], uOlas1=ot[1], uOlas2=ot[2], **q["u"]); fm.use(); c.enable(gl.DEPTH_TEST); c.disable(gl.CULL_FACE); fm.depth_mask = False; c.vertex_array(pr, [(c.buffer(np.array([-1, -1, 1, -1, -1, 1, 1, 1], "f4")), "2f", "q")]).render(gl.TRIANGLE_STRIP); fm.depth_mask = True; c.copy_framebuffer(c.framebuffer([col]), fm); s.et = et
        bs = []; de = col; a_, b_ = W, H; col.filter = gl.LINEAR, gl.LINEAR
        for i in range(5): a_, b_ = max(a_ // 2, 1), max(b_ // 2, 1); x = c.texture((a_, b_), 4); x.repeat_x = x.repeat_y = False; s.pant("brillo", c.framebuffer([x]), uDe=de, uPrimera=float(i == 0)); bs.append(x); de = x
        o = c.framebuffer([c.renderbuffer((W, H), 3)]); s.pant("final", o, uImagen=col, uB1=bs[2], uB2=bs[3], uB3=bs[4], uExp=e["exposicion"], uBrillo=e["brillo"], uTono=e["tono"]); im = Image.frombytes("RGB", (W, H), o.read(components=3, alignment=1)).transpose(Image.FLIP_TOP_BOTTOM); return im.resize((w, h), Image.LANCZOS) if ss > 1 else im
    def cie(s, fb, k, com): s.uni = 0; pr = s.pr[k]; s.pon(pr, **com); fb.use(); c = s.c; c.enable(gl.DEPTH_TEST); c.disable(gl.CULL_FACE); c.depth_func = "<="; c.vertex_array(pr, [(s.tri, "2f", "q")]).render(); c.depth_func = "<"; c.enable(gl.CULL_FACE)
    def escena(s, k, U, nada=()):
        for x in (k, k + "+t"):
            if x in s.pr: s.uni = 0; s.pon(s.pr[x], uP0=[0, 0, 0], uP1=[1, 1, 1], uM0=[0, 0], uM1=[1, 1], **{**{a: b for a, b in s.tex.items() if a not in U}, **U})
        for n, (at, ib) in s.vo.items():
            if n in nada or (k == "espejo" and n in ("fondo",)): continue
            pr = s.pr[k + "+t" if "peso" in at else k]; doble = n in ("tules", "hojas", "canoa"); (s.c.disable if doble or k == "sombra" else s.c.enable)(gl.CULL_FACE); s.c.vertex_array(pr, [(b, f"{2 if a == 'uvm' else 4}f", a) for a, b in at.items() if a in pr], ib, index_element_size=4).render()
    def agua(s):
        a = s.e["agua"]["lugar"]; js = f"""import {{readFileSync}} from 'node:fs'; const m = await import({json.dumps((AGUA / 'agua.js').as_uri())}); const l = n => JSON.parse(readFileSync(new URL(n, {json.dumps(AGUA.as_uri() + '/')}))); const d = l('lugares.json'); const vi = {json.dumps(s.e['agua'].get('viento'))}; if (vi) d.lugares[{json.dumps(a)}].viento.m_s = vi; const q = m.prepara(d, l('constantes.json'), {json.dumps(a)}, {95.6 * G}); console.log(JSON.stringify({{losas: m.LOSAS, fases: q.olas.map(o => [...m.fases(o, 40)]), u: m.uniformes(q)}}))"""
        return json.loads(subprocess.run(["node", "--input-type=module", "-e", js], capture_output=True, text=True, check=True).stdout)
if __name__ == "__main__":
    obra, esc, sal, *r = sys.argv[1:]; FIEL.update(x[1:].split("=") for x in r if x[0] == "@"); r = [x for x in r if x[0] != "@"]; ca = [x for x in r if "=" in x]; n = [int(x) for x in r if "=" not in x] or [1280, 720]; t = time.time(); v = Vista(obra, esc, ca, n[0] > n[1]); im = v.pinta(*n, ss=int(FIEL.get("ss", 2))); im.save(sal); print(sal, im.size, v.ntri, "triángulos", round(time.time() - t, 1), "s")
