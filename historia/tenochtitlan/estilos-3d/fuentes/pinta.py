"""pinta.py — pinta el cielo y la sierra del estilo A a pinceladas, por manos: primero brocha ancha, al final pincel fino donde hay detalle.
  uv run --no-project --with moderngl --with numpy --with pillow python pinta.py <obra>"""
import sys, math, pathlib, numpy as np, moderngl
from PIL import Image, ImageFilter
import cielo
A = pathlib.Path(__file__).resolve().parent; W, H = 4096, 1638
def meta(obra, w=W, h=H, **u):
    x = cielo.corre("cielo.frag", w, h, **(dict(uBajo=.50, uMedio=.60, uEsc=7600., uFilo=14., uCirro=.8, uLargo=1.35) | u)); x = 1 - np.exp(-x * 1.25); l = x.mean(-1, keepdims=True); x = np.clip(l + (x - l) * 1.35, 0, 1) ** (1 / 2.05)
    el = 80 * (1 - (np.arange(h) + .5) / h)[:, None, None]; az = 95.6 - 80 + (np.arange(w) + .5) / w * 200; im = x
    k = np.exp(-el / 8); im = im * (1 - k * .45) + np.array([1.0, .77, .60]) * k * .45; k = np.exp(-((el - 15) / 8) ** 2) * .20; im = im * (1 - k) + np.array([.90, .70, .78]) * k; k = np.clip((el - 24) / 45, 0, 1) * .42; im = im * (1 - k) + np.array([.17, .40, .68]) * k
    s = np.load(f"{obra}/panorama.npy").astype("f4") / 255; e = el[:, 0, 0]; r = (3.45 - e) / 3.8 * 239; c = np.clip((az - 30) / 170 * 4095, 0, 4095).astype(int); q = np.clip(r, 0, 239).astype(int); S = s[q][:, c]; S[r < 0] = 0; S[:, (az < 30) | (az > 200)] = 0
    lu, di, al, ta = (S[..., i:i + 1] for i in range(4)); col = np.array([.26, .30, .50]) * (1 - lu) + np.array([.94, .58, .42]) * lu; col = np.where(al > .78, np.array([.60, .62, .82]) * (1 - lu) + np.array([1.0, .84, .70]) * lu, col); f = np.clip(1 - np.exp(-di * 80 / 62), 0, 1); col = col * (1 - f) + np.array([.78, .64, .72]) * f
    ta = np.clip(ta * 1.4 - .2, 0, 1) * np.clip((az - 31) / 9, 0, 1)[None, :, None] * np.clip((199 - az) / 9, 0, 1)[None, :, None]; return np.clip(im * (1 - ta) + col * ta, 0, 1).astype("f4"), ta[..., 0]
def borroso(a, r): return np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype("u1")).filter(ImageFilter.GaussianBlur(r))).astype("f4") / 255
VS = """#version 330
in vec2 q; in vec4 a; in vec3 b; in vec3 c; out vec2 v; flat out vec4 g; out vec3 col; uniform vec2 uT;
void main() { float L = a.w, w = b.x; vec2 p = q * vec2(L * .5, w * .5 + abs(b.y) * L * .5 + 1.); v = p; g = vec4(L, w, b.y, b.z); col = c; float s = sin(a.z), k = cos(a.z); vec2 r = vec2(p.x * k - p.y * s, p.x * s + p.y * k) + a.xy; gl_Position = vec4(r / uT * 2. - 1., 0., 1.); }"""
FS = """#version 330
in vec2 v; flat in vec4 g; in vec3 col; out vec4 o; uniform sampler2D uC; uniform float uFuerza;
void main() { float t = v.x / g.x * 2., y = (v.y - g.z * g.x * .5 * t * t) / (g.y * .5); if (abs(y) > 1.) discard; float f = texture(uC, vec2(v.x / 700. + g.w, v.y / 170. + g.w * 7.)).r, f2 = texture(uC, vec2(v.x / 1900. + g.w * 3., v.y / 70. + g.w)).r;
  float a = min((1. - y * y) * 2.4, min((1. + t) * 5., (1. - t) * mix(1.2, 3.2, g.w))) + (f - .5) * 1.7; a = clamp((a - .25) * 2.4, 0., 1.); vec3 c = col * (1. + (f2 - .5) * .20) + (f - .5) * .035 + y * .012; o = vec4(c, a * uFuerza); }"""
MANOS = ((300, 62, 74, .012, .020), (190, 38, 44, .014, .022), (104, 20, 24, .014, .022), (50, 9.5, 12.5, .012, .020), (24, 4.6, 6.2, .010, .018))
def pinta(m, g, cerda=A.parent / "datos/cerda.webp", manos=MANOS, detalle=None):
    H, W = m.shape[:2]; c = moderngl.create_standalone_context(require=330); p = c.program(vertex_shader=VS, fragment_shader=FS); im = Image.open(cerda).convert("RGB"); t = c.texture(im.size, 3, im.tobytes(), alignment=1); t.build_mipmaps(); t.use(0); p["uC"].value = 0; p["uT"].value = (W, H)
    tx = c.texture((W, H), 3, (borroso(m, 40) ** 1.05).astype("f4").tobytes(), dtype="f4"); fb = c.framebuffer([tx]); fb.use(); c.enable(moderngl.BLEND); c.blend_func = moderngl.SRC_ALPHA, moderngl.ONE_MINUS_SRC_ALPHA; qb = c.buffer(np.array([-1, -1, 1, -1, -1, 1, 1, 1], "f4"))
    lu = m @ np.array([.3, .59, .11], "f4"); L8 = borroso(np.repeat(lu[..., None], 3, 2), 5)[..., 0]; gy, gx = np.gradient(L8); el = 80 * (1 - (np.arange(H) + .5) / H)
    def sua(a, r, k):
        q = np.asarray(Image.fromarray(a.astype("f4")).resize((W // 8, H // 8), Image.BOX))
        for _ in range(2):
            for ej in (0, 1): z = np.cumsum(np.concatenate([np.repeat(np.take(q, [0], ej), r + 1, ej), q, np.repeat(np.take(q, [-1], ej), r, ej)], ej).astype("f8"), ej); n = q.shape[ej]; q = ((np.take(z, range(2 * r + 1, n + 2 * r + 1), ej) - np.take(z, range(0, n), ej)) / (2 * r + 1)).astype("f4")
        return np.asarray(Image.fromarray(q).resize((W, H), Image.BILINEAR))
    Jx, Jy, Jm = sua(gx * gx, 3, 1), sua(gy * gy, 3, 1), sua(gx * gy, 3, 1); ang = .5 * np.arctan2(2 * Jm, Jx - Jy) + np.pi / 2; coh = np.clip(np.sqrt((Jx - Jy) ** 2 + 4 * Jm ** 2) / (Jx + Jy + 6e-7), 0, 1); fuerza = np.sqrt(Jx + Jy); n = 0
    for mano, (L, w, paso, rc, rl) in enumerate(manos):
        b = borroso(m, w * .30); dd = np.abs(b - borroso(m, w * 1.6)).mean(-1); ys, xs = np.mgrid[paso / 2:H:paso, paso / 2:W:paso]; pts = np.stack([xs.ravel(), ys.ravel()], -1) + g.uniform(-.5, .5, (xs.size, 2)) * paso; g.shuffle(pts); ix, iy = np.clip(pts[:, 0], 0, W - 1).astype(int), np.clip(pts[:, 1], 0, H - 1).astype(int); e = el[iy]; k = len(pts)
        ok = np.ones(k, bool)
        if mano >= 2: ok = (dd[iy, ix] > (.012, .014, .016)[min(mano - 2, 2)]) | (e < (6, 4.6, 4.2)[min(mano - 2, 2)]) | (g.random(k) < (.30, .05, 0)[min(mano - 2, 2)])
        if detalle is not None: ok &= detalle(mano, e)
        pts, ix, iy, e = pts[ok], ix[ok], iy[ok], e[ok]; k = len(pts); chi = np.where(e < 4.4, (.22, .28, .42, .75, 1)[mano], np.where(e < 9, .7, 1.0)); an = ang[iy, ix]; an = (an + np.pi / 2) % np.pi - np.pi / 2; pe = np.clip(coh[iy, ix] * np.clip(fuerza[iy, ix] / .0022, 0, 1) * 1.3, 0, 1); an = an * pe + (1 - pe) * (.10 * np.sin(pts[:, 0] / 260) - .05) + g.normal(0, .11, k); an = np.where(e < 4.4, np.clip(an, -.7, .7), an)
        ll, ww = L * chi * g.uniform(.65, 1.25, k), np.maximum(3.0, w * np.sqrt(chi) * g.uniform(.75, 1.2, k)); co = b[iy, ix] * (1 + g.normal(0, rc, (k, 3)) + g.normal(0, rl, (k, 1))); D = np.c_[pts, an, ll, ww, g.normal(0, .035, k), g.random(k), co].astype("f4"); p["uFuerza"].value = .96
        va = c.vertex_array(p, [(qb, "2f", "q"), (c.buffer(D.tobytes()), "4f 3f 3f/i", "a", "b", "c")]); va.render(moderngl.TRIANGLE_STRIP, instances=k); c.finish(); n += k
    o = np.frombuffer(tx.read(), "f4").reshape(H, W, 3); return np.clip(o, 0, 1), n
def guarda(o, sal, q=84): Image.fromarray((o * 255 + .5).astype("u1")).save(sal, quality=q, method=6); return pathlib.Path(sal).stat().st_size // 1024
if __name__ == "__main__":
    m, ta = meta(sys.argv[1]); o, n = pinta(m, np.random.default_rng(1840)); print("cielo-a", guarda(o, A.parent / "datos/cielo-a.webp"), "KB,", n, "pinceladas")
    Image.fromarray((m * 255).astype("u1")).resize((2048, 819)).save(f"{sys.argv[1]}/cielo-am.png"); Image.fromarray((o * 255).astype("u1")).crop((900, 600, 2500, 1638)).save(f"{sys.argv[1]}/cielo-a.png")
