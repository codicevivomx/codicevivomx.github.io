"""vistazo.py — vista rápida de la geometría en gris, con sombra del sol, sin Blender (numpy). Solo para revisar forma y encuadre."""
import numpy as np, OpenImageIO as oiio
from malla import unit
def _pinta(S, F, W, H, atr=None):
    """Triángulos en pantalla (x, y, prof) → profundidad e índice por píxel. Parte los grandes hasta que caben en 8 px."""
    Z = np.full(W * H, np.inf); I = np.full(W * H, -1); B = np.zeros((W * H, 2)); T = S[F]; ids = np.arange(len(F)); bar = np.broadcast_to(np.eye(3), (len(F), 3, 3)).copy()
    for _ in range(12):
        mn, mx = T[..., :2].min(1), T[..., :2].max(1); ok = (mx[:, 0] >= 0) & (mn[:, 0] < W) & (mx[:, 1] >= 0) & (mn[:, 1] < H); T, ids, bar, mn, mx = T[ok], ids[ok], bar[ok], mn[ok], mx[ok]
        g = (mx - mn).max(1) > 7; chico = ~g
        if chico.any():
            t, d, br = T[chico], ids[chico], bar[chico]; o = np.floor(mn[chico]).astype(int)
            for lote in np.array_split(np.arange(len(t)), max(1, len(t) // 60000)):
                a = t[lote]; oo = o[lote]; gx, gy = np.meshgrid(np.arange(9), np.arange(9)); px = oo[:, 0, None] + gx.ravel(); py = oo[:, 1, None] + gy.ravel(); X, Y = px + .5, py + .5
                x0, y0, x1, y1, x2, y2 = a[:, 0, 0, None], a[:, 0, 1, None], a[:, 1, 0, None], a[:, 1, 1, None], a[:, 2, 0, None], a[:, 2, 1, None]; det = (y1 - y2) * (x0 - x2) + (x2 - x1) * (y0 - y2); det = np.where(np.abs(det) < 1e-9, 1e-9, det)
                l0 = ((y1 - y2) * (X - x2) + (x2 - x1) * (Y - y2)) / det; l1 = ((y2 - y0) * (X - x2) + (x0 - x2) * (Y - y2)) / det; l2 = 1 - l0 - l1
                m = (l0 >= -1e-4) & (l1 >= -1e-4) & (l2 >= -1e-4) & (px >= 0) & (px < W) & (py >= 0) & (py < H); r, c = np.nonzero(m)
                z = (l0 * a[:, 0, 2, None] + l1 * a[:, 1, 2, None] + l2 * a[:, 2, 2, None])[m]; k = (py * W + px)[m]; ls = np.stack([l0[m], l1[m], l2[m]], -1); bb = np.einsum("ij,ijk->ik", ls, br[lote][r])
                q = np.argsort(-z, kind="stable"); k, z, r, bb = k[q], z[q], r[q], bb[q]; mej = z < Z[k]; k, z, r, bb = k[mej], z[mej], r[mej], bb[mej]; Z[k] = z; I[k] = d[lote][r]; B[k] = bb[:, :2]
        if not g.any(): break
        t, d, br = T[g], ids[g], bar[g]; m01, m12, m20 = (t[:, 0] + t[:, 1]) / 2, (t[:, 1] + t[:, 2]) / 2, (t[:, 2] + t[:, 0]) / 2; b01, b12, b20 = (br[:, 0] + br[:, 1]) / 2, (br[:, 1] + br[:, 2]) / 2, (br[:, 2] + br[:, 0]) / 2
        T = np.concatenate([np.stack(q, 1) for q in ((t[:, 0], m01, m20), (m01, t[:, 1], m12), (m20, m12, t[:, 2]), (m01, m12, m20))]); bar = np.concatenate([np.stack(q, 1) for q in ((br[:, 0], b01, b20), (b01, br[:, 1], b12), (b20, b12, br[:, 2]), (b01, b12, b20))]); ids = np.tile(d, 4)
    return Z, I, B
def recorta(V, F, eye, fw, cerca=.15):
    p = (V - eye) @ fw; ok = (p[F] > cerca).all(1); parcial = (p[F] > cerca).any(1) & ~ok; return F[ok], F[parcial]
def ver(V, N, F, ojo, mira, fov, W, H, sol, archivo=None, color=None, sombra=1400, centro=(-40, 0, 12), radio=95, dist=500, cielo=(.62, .70, .82)):
    """fov vertical en grados. sol = dirección hacia el sol."""
    ojo, mira = np.array(ojo, float), np.array(mira, float); fw = unit(mira - ojo); r = unit(np.cross(fw, [0, 0, 1.0])); up = np.cross(r, fw); f = H / 2 / np.tan(np.radians(fov) / 2)
    q = V - ojo; d = q @ fw; F1, Fp = recorta(V, F, ojo, fw)
    if len(Fp):                                        # triángulos cortados por la cámara: se subdividen hasta librarla
        vv, nn, base = [V], [N], len(V)
        for _ in range(5):
            t = Fp; A = np.concatenate(vv); NA = np.concatenate(nn); a, b, c = A[t[:, 0]], A[t[:, 1]], A[t[:, 2]]; na, nb, nc = NA[t[:, 0]], NA[t[:, 1]], NA[t[:, 2]]; n = len(t); i = len(A); vv.append(np.concatenate([(a + b) / 2, (b + c) / 2, (c + a) / 2])); nn.append(np.concatenate([(na + nb) / 2, (nb + nc) / 2, (nc + na) / 2])); m0, m1, m2 = i + np.arange(n), i + n + np.arange(n), i + 2 * n + np.arange(n)
            t2 = np.concatenate([np.stack(k, 1) for k in ((t[:, 0], m0, m2), (m0, t[:, 1], m1), (m2, m1, t[:, 2]), (m0, m1, m2))]); A = np.concatenate(vv); ok, Fp = recorta(A, t2, ojo, fw); F1 = np.concatenate([F1, ok])
            if not len(Fp): break
        V, N = np.concatenate(vv), np.concatenate(nn); q = V - ojo; d = q @ fw
        if color is not None: color = np.concatenate([color, np.zeros((len(V) - len(color), 3)) + .5])
    dd = np.maximum(d, .05); S = np.stack([W / 2 + f * (q @ r) / dd, H / 2 - f * (q @ up) / dd, -1 / dd], -1); Z, I, B = _pinta(S, F1, W, H); m = I >= 0; t = F1[I[m]]
    zz = -1 / Z[m]; w0, w1 = B[m, 0], B[m, 1]; w = np.stack([w0, w1, 1 - w0 - w1], -1) / np.maximum(d[t], .05); w /= w.sum(1, keepdims=True); P = np.einsum("ij,ijk->ik", w, V[t]); NN = unit(np.einsum("ij,ijk->ik", w, N[t]))
    sol = unit(np.array(sol, float)); sr = unit(np.cross(sol, [0, 0, 1.0])); su = np.cross(sr, sol); L = np.array(centro, float); e = sombra / 2 / radio
    pr = lambda X: np.stack([sombra / 2 + (X - L) @ sr * e, sombra / 2 - (X - L) @ su * e, -(X - L) @ sol], -1)
    ZS, _, _ = _pinta(pr(V), F, sombra, sombra); ZS = ZS.reshape(sombra, sombra); s = pr(P + NN * .06); vis = 0
    for ox, oy in ((0, 0), (.7, .3), (-.3, .7), (-.7, -.3), (.3, -.7)):
        i, j = np.clip((s[:, 0] + ox).astype(int), 0, sombra - 1), np.clip((s[:, 1] + oy).astype(int), 0, sombra - 1); vis = vis + (s[:, 2] - .10 < ZS[j, i]) / 5
    fuera = (np.abs(s[:, 0] - sombra / 2) > sombra / 2 - 2) | (np.abs(s[:, 1] - sombra / 2) > sombra / 2 - 2); vis = np.where(fuera, 1, vis); ndl = np.maximum(NN @ sol, 0) * vis
    base = np.full((m.sum(), 3), .55) if color is None else np.einsum("ij,ijk->ik", w, color[t]); luz = ndl[:, None] * np.array([1.9, 1.45, .95]) + (.5 + .5 * NN[:, 2:3]) * np.array([.24, .32, .50]) + (.5 - .5 * NN[:, 2:3]) * np.array([.16, .13, .10]) + .04
    c = base * luz; a = np.clip(1 - np.exp(-zz / 2600), 0, 1)[:, None]; c = c * (1 - a) + np.array([.75, .70, .68]) * a; im = np.empty((W * H, 3)); im[:] = cielo; im[m] = c; im = np.clip(im / (1 + im * .35), 0, 1) ** (1 / 2.2); im = (im.reshape(H, W, 3) * 255).astype(np.uint8)
    if archivo: guarda(archivo, im)
    return im
def guarda(archivo, im, calidad=88):
    o = oiio.ImageOutput.create(str(archivo)); s = oiio.ImageSpec(im.shape[1], im.shape[0], im.shape[2], "uint8")
    if str(archivo).endswith((".jpg", ".webp")): s.attribute("Compression", ("jpeg:" if str(archivo).endswith("jpg") else "webp:") + str(calidad))
    o.open(str(archivo), s); o.write_image(np.ascontiguousarray(im)); o.close()
