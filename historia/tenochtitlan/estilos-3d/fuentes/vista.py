"""vista.py — visor de revisión sin navegador: dibuja la escena con los MISMOS sombreadores y datos de la página en una tarjeta gráfica local.
  uv run --no-project --with moderngl --with numpy --with pillow python vista.py <estilo> <salida.png> <seg[:ancho:alto]> …   (o seg=x,y,z,tx,ty,tz,fov)
Sirve para corregir materiales en segundos; la revisión que cuenta se hace en Chrome con captura-estilos.mjs."""
import sys, json, zlib, math, pathlib, numpy as np, moderngl
from PIL import Image
A = pathlib.Path(__file__).resolve().parent.parent; D = A / "datos"
def decod(b, r):
    t = np.dtype("<" + r["t"]); n = r["n"] // r["c"]; x = np.frombuffer(b, "u1", r["n"] * t.itemsize, r["o"]).reshape(r["c"], t.itemsize, n).transpose(2, 0, 1); u = np.ascontiguousarray(x).copy().view({1: "u1", 2: "<u2", 4: "<u4"}[t.itemsize]).reshape(n, r["c"]).astype("i8"); d = np.where(u & 1, -(u + 1) // 2, u // 2); m = 1 << (8 * t.itemsize)
    return (np.cumsum(d, 0) % m).astype({1: "u1", 2: "<u2", 4: "<u4"}[t.itemsize]).view(t)
class Vista:
    def __init__(s, est):
        s.c = c = moderngl.create_standalone_context(require=330); s.est = est; j = json.loads((D / "malla.json").read_text("utf8")); b = zlib.decompress((D / "malla.bin").read_bytes(), -15); s.cfg = json.loads((A / "estilos.json").read_text("utf8")); e = s.cfg["estilos"][est]; s.e = e
        lee = lambda n: (A / "sombras" / n).read_text("utf8"); fr = lee("comun.frag") + lee(f"estilo-{est}.frag"); cab = lambda *d: "#version 330\n" + "".join(f"#define {x}\n" for x in d)
        s.p = {}
        for k, d in (("atlas", ("ATLAS",)), ("v", ()), ("talla", ("TALLA",)), ("copa", ("COPA",)), ("agua", ("AGUA",))): s.p[k] = c.program(vertex_shader=cab(*d) + lee("malla.vert"), fragment_shader=cab(*d) + fr)
        s.p["cielo"] = c.program(vertex_shader=cab("CIELO") + lee("cielo.vert"), fragment_shader=cab("CIELO") + fr); s.p["ef"] = c.program(vertex_shader=cab() + lee("efectos.vert"), fragment_shader=cab("ESTILO_" + est.upper()) + lee("efectos.frag")); s.tex = {}; s.vo = []
        for m in j["mallas"]:
            pr = s.p[m["tipo"]]; att = []; ib = c.buffer(decod(b, m["i"]).astype("u4").tobytes())
            for n, r in m["a"].items():
                if n not in pr: continue
                q = decod(b, r).astype("f4"); q = q / {"u1": 255, "u2": 65535, "i1": 127}[r["t"]] if r["z"] else q
                att.append((c.buffer(q.tobytes()), f"{r['c']}f4", n))
            s.vo.append((m, pr, c.vertex_array(pr, att, ib, index_element_size=4)))
        ef = np.array(json.loads((D / "efectos.json").read_text("utf8"))["piezas"], "f4"); s.nef = len(ef); s.ef = c.vertex_array(s.p["ef"], [(c.buffer(np.array([-1, -1, 1, -1, -1, 1, 1, 1], "f4")), "2f", "q"), (c.buffer(ef.tobytes()), "4f 4f/i", "a", "b")])
        s.or_ = None
        if e.get("orillas"):
            oj = json.loads((D / "orillas.json").read_text("utf8")); ob = zlib.decompress((D / "orillas.bin").read_bytes(), -15); pr = s.p["orilla"] = c.program(vertex_shader=cab() + lee("orillas.vert"), fragment_shader=cab("CIELO", "ORILLA") + fr); at = [(c.buffer(np.array([-1, -1, 1, -1, -1, 1, 1, 1], "f4")), "2f", "q")]
            for n, r in oj["a"].items(): q = decod(ob, r).astype("f4"); at.append((c.buffer((q / {"u1": 255, "u2": 65535, "i1": 127}[r["t"]]).astype("f4").tobytes()), "4f/i", n))
            pr["uP0"].value, pr["uP1"].value = oj["p"]; s.or_ = c.vertex_array(pr, [x for x in at if x[2] in pr]); s.nor = oj["n"]
        s.cie = c.vertex_array(s.p["cielo"], [(c.buffer(np.array([-1, -1, 3, -1, -1, 3], "f4")), "2f", "pos2")]); s.rec = json.loads((A / "recorrido.json").read_text("utf8"))["muestras"]
        s.comunes = dict(uRuido=s.t("ruido.webp"), uGrietas=s.t("grietas.webp"), uLaja=s.t("laja.webp"), uCielo=s.t(e.get("cielo", f"cielo-{est}.webp"), False), uSierra=s.t("sierra.webp", False), uSierraA=s.t("sierra-a.webp", False), **{k: s.t(v) for k, v in e.get("texturas", {}).items()})
        s.luz = {g: [s.t(f"luz-{g}-{i}.webp", False) for i in (1, 2, 3)] for g in "TS"}
    def t(s, n, rep=True):
        if n not in s.tex:
            im = Image.open(D / n).convert("RGB"); t = s.c.texture(im.size, 3, im.tobytes(), alignment=1); t.build_mipmaps(); t.filter = (moderngl.LINEAR_MIPMAP_LINEAR, moderngl.LINEAR); t.anisotropy = 4; t.repeat_x = t.repeat_y = rep; s.tex[n] = t
        return s.tex[n]
    def cam(s, seg, asp):
        i = min(len(s.rec) - 1.001, seg * 10); a, b = s.rec[int(i)], s.rec[int(i) + 1]; m = [x + (y - x) * (i % 1) for x, y in zip(a, b)]; k = min(1, max(0, (asp - .4615) / (1.7778 - .4615))); return m[:3], [b + (a - b) * k for a, b in zip(m[3:6], m[8:11])], m[7] + (m[6] - m[7]) * k
    def pinta(s, seg, w, h, cam=None, ss=2):
        ojo, mira, fov = cam or s.cam(seg, w / h); W, Hh = w * ss, h * ss; ojo = np.array(ojo, float); f = np.array(mira, float) - ojo; f /= np.linalg.norm(f); r = np.cross(f, [0, 0, 1]); r /= np.linalg.norm(r); u = np.cross(r, f); V = np.eye(4); V[0, :3], V[1, :3], V[2, :3] = r, u, -f; V[:3, 3] = -V[:3, :3] @ ojo
        pie = getattr(s, "pie", 0); g = (1 - pie) / math.tan(math.radians(fov) / 2); n, z = .1, 60000.; Pm = np.array([[g * h / w, 0, 0, 0], [0, g, -pie, 0], [0, 0, (z + n) / (n - z), 2 * z * n / (n - z)], [0, 0, -1, 0]]); VP = Pm @ V; c = s.c
        fb = c.framebuffer([c.renderbuffer((W, Hh), 3, samples=4)], c.depth_renderbuffer((W, Hh), samples=4)); fb.use(); fb.clear(0, 0, 0, depth=1); c.enable(moderngl.DEPTH_TEST | moderngl.CULL_FACE); av = seg / 30; a = math.radians(95.6 - (244.64 + 1.34 * av)); al = math.radians(11.91 - 2.83 * av)
        U = dict(uVP=tuple(VP.T.ravel()), uOjo=tuple(ojo), uSol=(math.cos(al) * math.cos(a), math.cos(al) * math.sin(a), math.sin(al)), uT=seg + 40, uAv=av, uFuego=s.cfg["fuego"][0] + (s.cfg["fuego"][1] - s.cfg["fuego"][0]) * av, uExp=float(np.interp(seg, *zip(*s.e["exposicion"]))), uPx=2 / g / Hh, uVPi=tuple(np.linalg.inv(VP).T.ravel()), uPal=[tuple(x) for x in s.e["paleta"]], **{k: tuple(v) if isinstance(v, list) else v for k, v in s.e.get("valores", {}).items()})
        if "uTrazo" in U: U["uTrazo"] *= math.sqrt(W * Hh) / 1920
        for pr in s.p.values():
            for k, v in U.items():
                if k in pr: pr[k].value = v
            for i, (k, t) in enumerate(s.comunes.items()):
                if k in pr: t.use(i); pr[k].value = i
        for m, pr, va in s.vo:
            vis = m.get("vis") or s.cfg["ver"].get(m["nombre"].split("~")[0])
            fu = s.cfg["funde"] if m["tipo"] == "talla" else 0
            if vis and not vis[0] - fu <= seg < vis[1] + fu: continue
            if "uDis" in pr: pr["uDis"].value = 0 if not vis else (seg - vis[0] + fu) / fu / 2 if abs(seg - vis[0]) < fu else -(vis[1] + fu - seg) / fu / 2 if abs(seg - vis[1]) < fu else 0
            pr["uP0"].value, pr["uP1"].value = m["p"]; 
            if "uM0" in pr: pr["uM0"].value, pr["uM1"].value = m["m"]
            if m["luz"] != "v":
                for i, k in enumerate(("uL1", "uL2", "uL3")):
                    if k in pr: s.luz[m["luz"]][i].use(12 + i); pr[k].value = 12 + i
            (c.disable if m["tipo"] == "copa" else c.enable)(moderngl.CULL_FACE); va.render()
        c.depth_func = "<="; s.cie.render(); c.depth_func = "<"; c.disable(moderngl.CULL_FACE); c.enable(moderngl.BLEND); c.blend_func = moderngl.ONE, moderngl.ONE_MINUS_SRC_ALPHA; fb.depth_mask = False; s.or_ and s.or_.render(moderngl.TRIANGLE_STRIP, instances=s.nor); s.ef.render(moderngl.TRIANGLE_STRIP, instances=s.nef); fb.depth_mask = True; c.disable(moderngl.BLEND); o = c.framebuffer([c.renderbuffer((W, Hh), 3)]); c.copy_framebuffer(o, fb); im = Image.frombytes("RGB", (W, Hh), o.read(components=3, alignment=1)).transpose(Image.FLIP_TOP_BOTTOM); fb.release(); o.release(); return im.resize((w, h), Image.LANCZOS) if ss != 1 else im
if __name__ == "__main__":
    est, sal, *vs = sys.argv[1:]; v = Vista(est)
    for q in vs:
        cam = None
        if "=" in q: n, x = q.split("="); x = list(map(float, x.split(","))); cam = (x[:3], x[3:6], x[6]); seg, w, h = (n.split(":") + ["1280", "720"])[:3]
        else: seg, w, h = (q.split(":") + ["1280", "720"])[:3] if q.count(":") else (q, 1280, 720)
        f = pathlib.Path(sal); f = f.with_name(f"{f.stem}-{est}-{seg}{'c' if cam else ''}-{w}.png"); v.pinta(float(seg), int(w), int(h), cam).save(f); print(f.name)
