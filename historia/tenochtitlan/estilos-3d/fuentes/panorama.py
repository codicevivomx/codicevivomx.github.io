"""panorama.py — la sierra como la vería el ojo desde el templo, calculada del relieve real (INEGI) con la curvatura de la Tierra.
Sale una imagen de datos (no un dibujo): R = luz del sol, G = distancia, B = altura, A = cuánto tapa. Cada estilo la pinta a su modo."""
import sys, json, pathlib, numpy as np
from entorno import lee_png16
from malla import fbm2
AQUI = pathlib.Path(__file__).resolve().parent
AZ0, AZ1, EL0, EL1 = 30.0, 200.0, -0.35, 3.45               # grados; azimut desde el norte
def panorama(W=4096, Hh=240, ojo=32.0, sub=3):
    r = json.loads((AQUI / "../../relieve/relieve.json").read_text("utf8")); H = lee_png16(AQUI / "../../relieve/relieve.png")[..., 0].astype(float) - r["nivel_lago_msnm"]; h, w = H.shape; H = np.where(H < 15, -40, H)
    # detalle fino que la rejilla de 250 m no trae: cañadas pequeñas, según la pendiente
    gy, gx = np.gradient(H, r["paso_m"]); pend = np.hypot(gx, gy)
    def alto(x, y):
        a, b = np.clip((x - r["x0"]) / r["paso_m"], 0, w - 1.001), np.clip((r["y1"] - y) / r["paso_m"], 0, h - 1.001); i, j = a.astype(int), b.astype(int); f, g = a - i, b - j; f, g = f * f * (3 - 2 * f), g * g * (3 - 2 * g); q = lambda M: (M[j, i] * (1 - f) + M[j, i + 1] * f) * (1 - g) + (M[j + 1, i] * (1 - f) + M[j + 1, i + 1] * f) * g
        s = q(pend); return q(H) + np.clip(s * 420, 0, 90) * (fbm2(x / 900, y / 900, 3, 4) - .5) * 1.6, None
    az = np.radians(np.linspace(AZ0, AZ1, W)); sx, sy = np.sin(az), np.cos(az); el = np.linspace(EL1, EL0, Hh * sub); tapa = np.full((Hh * sub, W), 0.0); D = np.zeros_like(tapa); mx = np.full(W, -9.0); dist = np.concatenate([np.arange(9000, 24000, 110), np.arange(24000, 78000, 160)])
    fil = np.full(W, Hh * sub)                                   # hasta qué renglón ya está tapado (de abajo hacia arriba)
    for d in dist:
        z, _ = alto(sx * d, sy * d); e = np.degrees(np.arctan2(z - ojo - d * d / (2 * 6371000) * .87, d)); e = np.where((np.abs(sx * d + (-50000 + 0)) > 1e9), -9, e); up = e > mx
        if up.any():
            n = np.clip(((EL1 - e) / (EL1 - EL0) * (Hh * sub - 1)).astype(int), 0, Hh * sub)
            for c in np.nonzero(up)[0]:
                if n[c] < fil[c]: tapa[n[c]:fil[c], c] = 1; D[n[c]:fil[c], c] = d; fil[c] = n[c]
            mx = np.maximum(mx, e)
    X, Y = sx * D, sy * D; k = 130.0; z0, _ = alto(X, Y); zx, _ = alto(X + k, Y); zy, _ = alto(X, Y + k); N = np.stack([-(zx - z0) / k, -(zy - z0) / k, np.ones_like(z0)], -1); N /= np.linalg.norm(N, axis=-1, keepdims=True)
    a, b = np.radians(245.5), np.radians(10.0); sol = np.array([np.sin(a) * np.cos(b), np.cos(a) * np.cos(b), np.sin(b)]); L = np.clip(N @ sol, 0, 1)
    q = lambda M: (M * tapa).reshape(Hh, sub, W).mean(1); t = tapa.reshape(Hh, sub, W).mean(1); m = np.maximum(t, 1e-3)
    o = np.stack([q(np.clip(L * 1.5, 0, 1)) / m, q(D / 80000) / m, q(np.clip(z0 / 3300, 0, 1)) / m, t], -1)
    return (np.clip(o, 0, 1) * 255 + .5).astype(np.uint8)
if __name__ == "__main__":
    from vistazo import guarda
    im = panorama(); np.save(f"{sys.argv[1]}/panorama.npy", im); v = im.astype(float) / 255; s = v[..., 3:] * (np.array([.30, .36, .52]) * (1 - v[..., :1]) + np.array([.95, .62, .45]) * v[..., :1]); s = s * (1 - v[..., 1:2] * .5) + np.array([.78, .66, .66]) * v[..., 1:2] * .5; f = np.array([.86, .72, .66]); s = s * v[..., 3:] + f * (1 - v[..., 3:]); guarda(f"{sys.argv[1]}/panorama.png", np.concatenate([(s[:, i:i + 1366] * 255).astype(np.uint8) for i in (0, 1365, 2730)], 0)); print(im.shape, (v[..., 3] > .5).mean())
