"""texturas.py — texturas propias por procedimiento, todas sin costura. Nada bajado ni generado con IA.
  ruido.webp    R manchas, G grano fino, B poros                (los tres estilos)
  grietas.webp  R grietas, G escurrimientos, B llana            (los tres estilos)
  laja.webp     R distancia a la junta, G tono de cada laja, B inclinación   (los tres; tesela de 6 m)
  estuco.webp / basalto.webp   RG normal, B hundidos            (estilo C)
  pincel.webp   RG hacia el centro de la pincelada, B cuál es   (estilo A);  cerda.webp  relieve de la cerda
uso: python texturas.py <carpeta de muestras> [cuál]"""
import sys, pathlib, numpy as np, OpenImageIO as oiio
SAL = pathlib.Path(__file__).resolve().parent.parent / "datos"
def guarda(n, im, cal=90, sin_perdida=False):
    im = np.ascontiguousarray(np.clip(im * 255 + .5, 0, 255).astype("u1")); s = oiio.ImageSpec(im.shape[1], im.shape[0], im.shape[2], "uint8"); s.attribute("Compression", "lossless" if sin_perdida else f"webp:{cal}"); s.attribute("webp:method", 6); o = oiio.ImageOutput.create(str(SAL / n)); o.open(str(SAL / n), s); o.write_image(im); o.close(); print(n, im.shape, (SAL / n).stat().st_size // 1024, "KB")
def norma(x, a=.5, b=99.5): p, q = np.percentile(x, (a, b)); return np.clip((x - p) / (q - p), 0, 1)
def espectro(n, beta, f0, f1, s, ani=(1, 1)):
    """Ruido sin costura con frecuencias entre f0 y f1 (ciclos por tesela)."""
    g = np.random.default_rng(s); fy, fx = np.fft.fftfreq(n)[:, None] * n * ani[1], np.fft.rfftfreq(n)[None] * n * ani[0]; f = np.hypot(fx, fy); A = np.where((f >= f0) & (f <= f1), np.maximum(f, 1e-6) ** -beta, 0); return np.fft.irfft2(A * np.exp(2j * np.pi * g.random(A.shape)), (n, n))
def celdas(n, k, s, jit=1.0):
    """Distancias a los dos puntos más cercanos (en celdas) y número de celda; en toro."""
    g = np.random.default_rng(s); P = (np.stack(np.meshgrid(np.arange(k), np.arange(k)), -1) + .5 + (g.random((k, k, 2)) - .5) * jit); y, x = np.mgrid[0:n, 0:n] * k / n; i, j = x.astype(int), y.astype(int); d1 = np.full((n, n), 9.0); d2 = d1.copy(); q = np.zeros((n, n), int)
    for b in range(-2, 3):
        for a in range(-2, 3):
            u, v = i + a, j + b; p = P[v % k, u % k] + np.stack([np.floor_divide(u, k), np.floor_divide(v, k)], -1) * k; d = np.hypot(p[..., 0] - x, p[..., 1] - y); m = d < d1; d2 = np.where(m, d1, np.minimum(d2, d)); q = np.where(m, (v % k) * k + u % k, q); d1 = np.minimum(d1, d)
    return d1, d2, q
def torcer(im, dx, dy): n = len(im); y, x = np.mgrid[0:n, 0:n]; return im[(y + np.round(dy).astype(int)) % n, (x + np.round(dx).astype(int)) % n]
def normal(h, f): return np.stack([np.clip(.5 - (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * f, 0, 1), np.clip(.5 + (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * f, 0, 1)], -1)
def poros(n, s, k, umb):
    d, _, q = celdas(n, k, s); g = np.random.default_rng(s + 1).random(k * k); r = np.where(g[q] < umb, .12 + .34 * g[q] / umb, 0); return np.clip(1 - d / np.maximum(r, 1e-3), 0, 1) ** .6
def ruido():
    n = 512; guarda("ruido.webp", np.stack([norma(espectro(n, 1.7, 1, 40, 1)), norma(espectro(n, .75, 14, 200, 2)), np.maximum(poros(n, 5, 40, .35), poros(n, 6, 80, .3) * .7)], -1), 92)
def grietas():
    n = 1024; w = espectro(n, 1.6, 3, 90, 11); v = espectro(n, 1.6, 3, 90, 12); w, v = w / w.std() * 9, v / v.std() * 9; r = 0
    for k, s, a in ((5, 21, 1.0), (13, 22, .6)):
        d1, d2, q = celdas(n, k, s); e = torcer(d2 - d1, w, v); pres = norma(espectro(n, 1.6, 1, 8, s + 3)); ancho = .010 * k / 5 * (1 + pres); r = np.maximum(r, a * np.clip(1 - e / ancho, 0, 1) * np.clip((pres - .45) * 5, 0, 1))
    e = norma(espectro(n, 1.0, 2, 260, 31, (1, 14))) ** 2.2 * norma(espectro(n, 1.2, 1, 10, 32, (1, 3)))                    # hilos verticales
    ll = norma(espectro(n, 1.1, 3, 120, 33, (1, 5)) + espectro(n, 1.1, 3, 120, 34, (5, 1)))
    guarda("grietas.webp", np.stack([r, norma(e, 1, 99.8), ll], -1), 90)
def laja():
    """6 × 6 m de lajas irregulares en hiladas: de 30 × 21 a 138 × 35 cm (medidas de las excavadas)."""
    n = 1024; g = np.random.default_rng(1978); D = np.full((n, n), 9.0); I = np.zeros((n, n)); B = np.zeros((n, n)); m = 6 / n; y = 0.0; altos = []
    while sum(altos) < 6 - .2: altos.append(g.uniform(.24, .46))
    altos = np.array(altos) * 6 / sum(altos); w = espectro(n, 1.5, 2, 60, 41); v = espectro(n, 1.5, 2, 60, 42); w, v = w / w.std() * 3.2, v / v.std() * 3.2; Y, X = np.mgrid[0:n, 0:n] * m
    for a in altos:
        l = []
        while sum(l) < 6 - .25: l.append(g.uniform(.30, 1.38) if g.random() < .55 else g.uniform(.3, .75))
        l = np.array(l) * 6 / sum(l); x = g.uniform(0, 6)
        for b in l:
            cx, cy = x + b / 2, y + a / 2; dx = np.abs((X - cx + 3) % 6 - 3); dy0 = (Y - cy + 3) % 6 - 3; t = g.uniform(-.04, .04); dy = np.abs(dy0 + t * ((X - cx + 3) % 6 - 3)); r = g.uniform(.03, .09); qx, qy = dx - b / 2 + r, dy - a / 2 + r; d = np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - r; k = d < D; D = np.where(k, d, D); I = np.where(k, g.random(), I); B = np.where(k, g.random(), B); x += b
        y += a
    guarda("laja.webp", np.stack([np.clip(-torcer(D, w, v) / .08 * .8 + .2, 0, 1), torcer(I, w, v), torcer(B, w, v)], -1), 90)
def estuco():
    n = 1024; ll = espectro(n, 1.5, 2, 60, 51, (1, 2.5)) + espectro(n, 1.5, 2, 60, 52, (2.5, 1)); fino = espectro(n, .9, 40, 400, 53); h = norma(ll) * .75 + norma(fino) * .16; p = poros(n, 54, 46, .22) * .5 + poros(n, 55, 110, .2) * .3; h -= p * .22; d1, d2, _ = celdas(n, 7, 56); w = espectro(n, 1.6, 3, 90, 57); w = w / w.std() * 8; c = np.clip(1 - torcer(d2 - d1, w, np.roll(w, 300, 0)) / .012, 0, 1) * (norma(espectro(n, 1.6, 1, 7, 58)) > .55); h -= c * .10
    guarda("estuco.webp", np.concatenate([normal(h, 9.0), (np.clip(p * .7 + c * .8, 0, 1))[..., None]], -1), 90)
def basalto():
    n = 512; h = norma(espectro(n, 1.3, 3, 120, 61)) * .5 + norma(espectro(n, .7, 30, 240, 62)) * .25; p = np.maximum(poros(n, 63, 30, .5), poros(n, 64, 64, .5) * .8); h -= p * .5; guarda("basalto.webp", np.concatenate([normal(h, 5.0), p[..., None]], -1), 90)
def pincel(mues):
    """Pinceladas acostadas (a lo largo de u) encimadas en varias manos. Cada píxel sabe hacia dónde queda el centro de su pincelada."""
    n = 1024; g = np.random.default_rng(1511); DX, DY, ID, HT = (np.zeros((n, n), "f4") for _ in range(4)); fib = norma(espectro(n, .5, 60, 460, 71, (6, 1))); fib2 = norma(espectro(n, .8, 10, 160, 72, (8, 1))); N = 620; orden = g.random((N, 2))
    k = int(np.sqrt(N)); base = np.stack(np.meshgrid((np.arange(k) + .5) / k, (np.arange(k) + .5) / k), -1).reshape(-1, 2); base = np.concatenate([base[g.permutation(len(base))] + g.uniform(-.5, .5, (len(base), 2)) / k, orden[:N - len(base)]]); base = np.concatenate([base[g.permutation(len(base))] + .37, base])
    for c in base:
        L, w, a, cur = g.uniform(74, 132), g.uniform(13, 23), g.normal(0, .10), g.normal(0, .0011); r = int(L + 26); y, x = np.mgrid[-r:r + 1, -r:r + 1].astype("f4"); m = np.abs(y) < w + L * .3 + 14; u = x * np.cos(a) + y * np.sin(a); v = -x * np.sin(a) + y * np.cos(a) - cur * u * u; ix = (int(c[0] * n) + x.astype(int)) % n; iy = (int(c[1] * n) + y.astype(int)) % n; o = g.integers(0, n, 2); fx, fy = (u * .5 + o[0]).astype(int) % n, (v * 1.0 + o[1]).astype(int) % n; f = fib[fy, fx]; f2 = fib2[fy, fx]
        t = u / L; bor = 1 - (np.abs(v) / (w * (1 - .25 * np.clip(t, 0, 1) ** 2))) ** 2; pun = np.minimum((1 + t) * 7, (1 - t) * 3.2); cub = np.minimum(bor * 1.6, pun) + (f - .5) * .9 + (f2 - .5) * .5 - np.clip(t, 0, 1) * .25; s = m & (cub > .32) & (np.abs(t) < 1)
        DX[iy[s], ix[s]] = -(u * np.cos(a) - v * np.sin(a))[s]; DY[iy[s], ix[s]] = -(u * np.sin(a) + v * np.cos(a))[s]; ID[iy[s], ix[s]] = g.random(); orilla = np.clip(1 - np.abs(np.abs(v) / w - .82) / .16, 0, 1); HT[iy[s], ix[s]] = (.42 + .40 * (f - .5) + .30 * (f2 - .5) + .26 * orilla + .12 * np.clip(t, 0, 1))[s]
    print("desplazamiento máx", np.abs(DX).max(), np.abs(DY).max()); im = np.stack([.5 + DX / 320, .5 + DY / 320, ID], -1); guarda("pincel.webp", im, sin_perdida=True); guarda("cerda.webp", np.repeat(np.clip(HT, 0, 1)[..., None], 3, 2), 90)
    col = np.random.default_rng(3).random((4096, 3)) * .5 + .4; v = col[(ID * 4095).astype(int)] * (.6 + .7 * HT[..., None]); o = oiio.ImageOutput.create(f"{mues}/pincel.png"); o.open(f"{mues}/pincel.png", oiio.ImageSpec(n, n, 3, "uint8")); o.write_image(np.ascontiguousarray((np.clip(v, 0, 1) * 255).astype("u1"))); o.close()
if __name__ == "__main__":
    SAL.mkdir(exist_ok=True)
    for n, f in dict(ruido=ruido, grietas=grietas, laja=laja, estuco=estuco, basalto=basalto, pincel=lambda: pincel(sys.argv[1])).items():
        if len(sys.argv) < 3 or sys.argv[2] == n: f()
