"""cielo.py — hace el cielo de cada estilo una sola vez.  uv run --no-project --with moderngl --with numpy --with pillow python cielo.py c [vista.png]"""
import sys, math, pathlib, numpy as np, moderngl
from PIL import Image
A = pathlib.Path(__file__).resolve().parent; W, H = 2560, 1024
BASE = dict(uBajo=.545, uMedio=.575, uEsc=6200., uFilo=9., uCirro=1., uLargo=1., uFino=0.)      # la tarde del estilo C
def corre(nombre, w=W, h=H, **u):
    c = moderngl.create_standalone_context(require=330); p = c.program(vertex_shader="#version 330\nin vec2 p; out vec2 uv; void main(){ uv = vec2(p.x*.5+.5, .5-p.y*.5); gl_Position = vec4(p,0.,1.); }", fragment_shader=(A / nombre).read_text("utf8"))
    a, b = math.radians(95.6 - 245.3), math.radians(10.5); u["uSol"] = (math.cos(b) * math.cos(a), math.cos(b) * math.sin(a), math.sin(b))
    for k, v in (BASE | u).items():
        if k in p: p[k].value = v
    va = c.vertex_array(p, [(c.buffer(np.array([-1, -1, 3, -1, -1, 3], "f4")), "2f", "p")]); f = c.framebuffer([c.texture((w, 32), 4, dtype="f4")]); o = []
    fb = c.framebuffer([c.texture((w, h), 4, dtype="f4")]); fb.use(); c.enable(moderngl.NOTHING)
    for y in range(0, h, 32): fb.scissor = (0, y, w, 32); va.render(); c.finish()      # por franjas, para no acaparar la tarjeta
    fb.scissor = None; return np.frombuffer(fb.read(components=3, dtype="f4"), "f4").reshape(h, w, 3)[::-1]
def codifica(x): return (np.sqrt(np.clip(x / 2.2, 0, 1)) * 255 + .5).astype("u1")
def vista(x, e=1.0): x = 1 - np.exp(-x * e * 1.5); return (np.clip(x, 0, 1) ** (1 / 2.2) * 255).astype("u1")
def anima(w=2560, h=1024):
    """Cielo del estilo B: cúmulos grandes de forma clara; el color se decide por zonas (luz, medio, sombra), no por física."""
    x = corre("cielo.frag", w * 2, h * 2, uBajo=.515, uMedio=.70, uEsc=7600., uFilo=20., uCirro=0., uLargo=1.35)[:, :, :]; x = x.reshape(h, 2, w, 2, 3).mean((1, 3)); y = corre("cielo.frag", w, h, uBajo=9., uMedio=9., uEsc=8600., uFilo=26., uCirro=0., uLargo=1.); el = 80 * (1 - (np.arange(h) + .5) / h)[:, None, None]
    s = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1)); d = np.abs(x - y).mean(-1, keepdims=True); nube = s(.05, .16, d) * s(2.6, 5.0, el); l = x @ np.array([.4, .45, .15]); l = l[..., None]
    par = [(0, [1.0, .85, .60]), (4, [1.0, .78, .57]), (10, [.96, .74, .66]), (17, [.76, .74, .78]), (27, [.45, .66, .82]), (42, [.20, .50, .76]), (80, [.06, .28, .58])]; fon = np.stack([np.interp(el[:, 0, 0], [p[0] for p in par], [p[1][i] for p in par]) for i in range(3)], -1)[:, None] * np.ones((1, w, 1)); lej = np.exp(-el / 9.)
    som, med, luz = np.array([.58, .52, .74]), np.array([.93, .71, .70]), np.array([1.0, .93, .78]); c = som + (med - som) * s(.30, .72, l); c = c + (luz - c) * s(.60, 1.10, l); c = c * (1 - lej * .55) + np.array([1.0, .80, .62]) * lej * .55; return np.clip(fon * (1 - nube) + c * nube, 0, 1)
if __name__ == "__main__":
    if sys.argv[1] == "c":
        x = corre("cielo.frag", 4096, 1638, uBajo=.530, uMedio=.60, uEsc=7000., uFilo=16., uFino=1.); Image.fromarray(codifica(x)).save(A.parent / "datos/cielo-c.webp", quality=90, method=6); print("cielo-c", (A.parent / "datos/cielo-c.webp").stat().st_size // 1024, "KB; horizonte", x[-20, ::400].round(2).tolist(), "cenit", x[4, 1024].round(2))
        if len(sys.argv) > 2: Image.fromarray(vista(x)).save(sys.argv[2])
    if sys.argv[1] == "b":
        x = anima(); im = Image.fromarray((x * 255 + .5).astype("u1")); im.save(A.parent / "datos/cielo-b.webp", quality=90, method=6); print("cielo-b", (A.parent / "datos/cielo-b.webp").stat().st_size // 1024, "KB")
        if len(sys.argv) > 2: im.save(sys.argv[2])
