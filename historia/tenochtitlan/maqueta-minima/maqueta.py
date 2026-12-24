"""maqueta.py — Templo Mayor en 3,000 triángulos o menos, para la página de Amoxtli.
  python maqueta.py          (Python de Blender o cualquiera con numpy)      deja templo.glb y dice cuántos triángulos trae cada pieza
Medidas: ../estilos-3d/fuentes/templo.py. Lo que pide la página: docs/pagina/maqueta.md de la rama diseno/pagina.
Marco del archivo: metros, y arriba, frente (poniente) hacia +z; el norte queda a la izquierda. Origen: centro del basamento, a nivel del suelo."""
import json, pathlib, struct, sys, numpy as np
AQUI = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(AQUI.parent / "estilos-3d/fuentes"))
import templo as T
def lin(h, k=1.0): c = np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255; return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4) * k
# los mismos tonos que la maqueta provisional de la página; con fuente solo los de las capillas
ESTUCO, PIEDRA, CLARA, BLANCO, ROJO, AZUL, HUECO, MADERA = (lin(c) for c in ("#ccd4df", "#8d97a6", "#b9c2ce", "#f6f9fc", "#c8342f", "#2f6fd0", "#1b222c", "#5b4636"))
PIE = np.array([.56, .62, .74])                                  # sombra al pie de cada cuerpo

class Pieza:
    def __init__(s): s.P, s.C = [], []
    def quad(s, a, b, c, d, col, col2=None):
        """a, b abajo; c, d arriba; en sentido contrario al reloj visto desde afuera. col2: color de arriba."""
        q = np.array([a, b, c, d], float); k = [col, col] + [col if col2 is None else col2] * 2
        for t in ((0, 1, 2), (0, 2, 3)):
            p = q[list(t)]
            if np.linalg.norm(np.cross(p[1] - p[0], p[2] - p[0])) > 1e-6: s.P.append(p); s.C.append(np.array([k[i] for i in t]))
    def perfil(s, x, z, hx, hz, filas, caras="fdti"):
        """Cuerpo de planta rectangular. filas: [(cuánto se mete, altura, color)]; el color es el del tramo que termina ahí. caras: frente, derecha, trasera, izquierda."""
        for (m0, y0, _), (m1, y1, col) in zip(filas, filas[1:]):
            c0, c1 = col if isinstance(col, tuple) else (col, col); a, b = (hx - m0, hz - m0), (hx - m1, hz - m1)
            e = lambda h, i, y: (x + (h[0] if i in (1, 2) else -h[0]), y, z + (h[1] if i in (0, 1) else -h[1]))
            for i, n in enumerate("fdti"):
                if n in caras: s.quad(e(a, i, y0), e(a, (i + 1) % 4, y0), e(b, (i + 1) % 4, y1), e(b, i, y1), c0, c1)
    def tapa(s, x, z, hx, hz, y, col): s.quad((x - hx, y, z + hz), (x + hx, y, z + hz), (x + hx, y, z - hz), (x - hx, y, z - hz), col)
    def caja(s, x, y, z, w, h, f, col, caras="fdti", mete=0): s.perfil(x, z, w / 2, f / 2, [(0, y, None), (mete, y + h, col)], caras); s.tapa(x, z, w / 2 - mete, f / 2 - mete, y + h, col)

def plataforma():
    p = Pieza(); z0, z1 = -(T.BX + T.PAS), -T.XPL; hz, c, hx = (z1 - z0) / 2, (z0 + z1) / 2, T.BY + T.PAS; p.perfil(0, c, hx, hz, [(0, 0, None), (0, T.ZP, (CLARA * PIE, CLARA))]); p.tapa(0, c, hx, hz, T.ZP, CLARA)
    for g in range(T.GRADAS - 1): n = T.GRADAS - 1 - g; p.caja(0, 0, z1 + (n - .5) * T.GHU, T.GLARGO, T.ZP * (g + 1) / T.GRADAS, T.GHU, PIEDRA, "fdi")
    return p
def cuerpo(k):
    p = Pieza(); f = 1 - T.R * k; y = T.ZP + k * T.HB; r = lambda q: q / np.tan(T.TALUD); q = 2.6
    p.perfil(0, 0, T.BY * f, T.BX * f, [(0, y, None), (r(q), y + q, (ESTUCO * PIE, ESTUCO)), (r(T.HB - .9), y + T.HB - .9, ESTUCO), (r(T.HB), y + T.HB, BLANCO)]); m = r(T.HB); p.tapa(0, 0, T.BY * f - m, T.BX * f - m, y + T.HB, CLARA); return p
def escalinata():
    p = Pieza(); n = 36; j = T.NP_ // n; dy, dz, zp = T.PERALTE * j, T.HUELLA * j, -T.XF                       # cada peldaño vale por tres de los 108
    x1 = T.XF + (T.ZD - T.HD - T.ZP - T.PERALTE - T.OFF) / T.PEND; lin_ = [(T.XF - .42, T.z_alf(T.XF - .42)), (x1, T.ZD - T.HD), (x1 + .34, T.ZD), (T.XT + .5, T.ZD)]
    for s in (-1, 1):
        a, b = sorted((s * (T.YI + T.AL), s * (T.YE - T.AL)))
        for i in range(n):
            y, z = T.ZP + dy * i, zp - dz * i - T.HUELLA * (j - 1); z2 = z - dz if i < n - 1 else -T.XT
            p.quad((a, y, z), (b, y, z), (b, y + dy, z), (a, y + dy, z), PIEDRA); p.quad((a, y + dy, z), (b, y + dy, z), (b, y + dy, z2), (a, y + dy, z2), CLARA)
        for c in (T.YI + T.AL / 2, T.YE - T.AL / 2):
            x0, x1_ = s * c - T.AL / 2, s * c + T.AL / 2; z, y = -lin_[0][0], lin_[0][1]; p.quad((x0, T.ZP, z), (x1_, T.ZP, z), (x1_, y, z), (x0, y, z), ESTUCO)
            for (u0, v0), (u1, v1) in zip(lin_, lin_[1:]):
                p.quad((x0, v0, -u0), (x1_, v0, -u0), (x1_, v1, -u1), (x0, v1, -u1), BLANCO)
                p.quad((x1_, T.ZP, -u0), (x1_, T.ZP, -u1), (x1_, v1, -u1), (x1_, v0, -u0), ESTUCO); p.quad((x0, T.ZP, -u1), (x0, T.ZP, -u0), (x0, v0, -u0), (x0, v1, -u1), ESTUCO)
            u = -lin_[-1][0]; p.quad((x1_, T.ZC, u), (x0, T.ZC, u), (x0, T.ZD, u), (x1_, T.ZD, u), ESTUCO); serpiente(p, s * c, -lin_[0][0])
    for x, y, z, _, e in T.lista_braseros()[:4]: brasero(p, -y, T.ZD, -x, e)
    return p
def lofto(p, S, col, tapas=True):
    """S: secciones (z, [(x, y)…]) de atrás hacia el frente, con sus puntos en sentido contrario al reloj visto de frente."""
    for (z0, A), (z1, B) in zip(S, S[1:]):
        n = len(A)
        for i in range(n): j = (i + 1) % n; p.quad((*A[i], z0), (*A[j], z0), (*B[j], z1), (*B[i], z1), col)
    if tapas:
        z, B = S[-1]
        for i in range(1, len(B) - 1): p.quad((*B[0], z), (*B[i], z), (*B[i + 1], z), (*B[i + 1], z), col)
def serpiente(p, x, z):
    """Cabeza al pie de cada alfarda: dos quijadas abiertas, ojos. Tamaño como en «Día claro»; forma simplificada."""
    y = T.ZP; oct_ = lambda w, a, b, k=.32: [(x - w, y + a), (x + w, y + a), (x + w, y + b - (b - a) * k), (x + w * .55, y + b), (x - w * .55, y + b), (x - w, y + b - (b - a) * k)]
    lofto(p, [(z - .1, oct_(.95, .0, 1.75)), (z + .75, oct_(1.0, .0, 1.85))], PIEDRA, False); lofto(p, [(z + .75, oct_(1.0, .85, 1.85)), (z + 1.7, oct_(.86, .92, 1.55)), (z + 2.35, oct_(.62, 1.0, 1.42))], PIEDRA); lofto(p, [(z + .75, oct_(1.0, .0, .85)), (z + 2.05, oct_(.62, .05, .42))], PIEDRA)
    p.quad((x - .95, y, z + .76), (x + .95, y, z + .76), (x + .95, y + .95, z + .76), (x - .95, y + .95, z + .76), HUECO)
    A = oct_(.95, .0, 1.75)[::-1]; [p.quad((*A[0], z - .1), (*A[i], z - .1), (*A[i + 1], z - .1), (*A[i + 1], z - .1), PIEDRA) for i in range(1, 5)]      # la nuca
    for s in (-1, 1): p.caja(x + s * .72, y + 1.35, z + .85, .42, .42, .46, CLARA)
def brasero(p, x, y, z, e, n=6):
    a = np.arange(n + 1) * 2 * np.pi / n; pf = [(.50, 0), (.28, .60), (.55, 1.12), (.55, 1.33), (0, 1.16)]
    for (r0, h0), (r1, h1) in zip(pf, pf[1:]):
        for i in range(n): q = lambda r, h, t: (x + e * r * np.sin(t), y + e * h, z + e * r * np.cos(t)); p.quad(q(r0, h0, a[i]), q(r0, h0, a[i + 1]), q(r1, h1, a[i + 1]), q(r1, h1, a[i]), PIEDRA if r1 else HUECO)
def capilla(s):
    """s = -1: norte, franjas azules; s = 1: sur, roja."""
    p = Pieza(); h = T.WC / 2; x, z = s * (T.YI + T.YE) / 2, -(T.XT + T.FC + h); bat, pa, ph = .16, 2.0, 4.0; y0 = T.ZC; ym, yc = y0 + T.MURO, y0 + T.MURO + T.CORN; yt = yc + T.TECHO
    cortes = np.unique(np.round(np.r_[-1, 1, *([(-h + 2 * i + .3) / h, (-h + 2 * i + 1.7) / h] for i in range(7))], 6)) if s < 0 else np.array([-1., 1.])
    def pared(m0, ya, m1, yb, puerta):
        for i in range(4):
            c = np.unique(np.round(np.r_[cortes, -pa / h, pa / h], 6)) if puerta and i == 0 else cortes
            for u, v in zip(c, c[1:]):
                m = (u + v) / 2 * h; col = ROJO if s > 0 else AZUL if .3 < (m + h) % 2 < 1.7 else BLANCO; f = ph / T.MURO if puerta and i == 0 and abs(m) < pa else 0; w0, w1 = m0 + (m1 - m0) * f, m1
                def e(t, w, y): a = t * (h - w) if not (puerta and i == 0 and abs(abs(t) * h - pa) < 1e-3) else t * h; o = h - w; return (x + (a, o, -a, -o)[i], y, z + (o, -a, -o, a)[i])
                p.quad(e(u, w0, ya + (yb - ya) * f), e(v, w0, ya + (yb - ya) * f), e(v, w1, yb), e(u, w1, yb), col)
    pared(0, y0, bat, ym, True); p.perfil(x, z, h, h, [(bat, ym, None), (-.25, ym, ESTUCO), (-.25, yc, ESTUCO), (.45, yc, ESTUCO)]); pared(.45, yc, 1.5, yt, False)
    p.perfil(x, z, h, h, [(1.5, yt, None), (1.3, yt, ESTUCO), (1.3, yt + .24, ESTUCO)]); p.tapa(x, z, h - 1.3, h - 1.3, yt + .24, CLARA)
    zf, zd = z + h, z + h - 2.2                                                                                  # la puerta: hueco oscuro de 2.2 m, con jambas y dintel de madera
    p.quad((x - pa, y0, zd), (x + pa, y0, zd), (x + pa, y0 + ph, zd), (x - pa, y0 + ph, zd), HUECO); p.quad((x - pa, y0, zf), (x - pa, y0, zd), (x - pa, y0 + ph, zd), (x - pa, y0 + ph, zf), HUECO); p.quad((x + pa, y0, zd), (x + pa, y0, zf), (x + pa, y0 + ph, zf), (x + pa, y0 + ph, zd), HUECO)
    p.quad((x - pa, y0 + ph, zd), (x + pa, y0 + ph, zd), (x + pa, y0 + ph, zf), (x - pa, y0 + ph, zf), HUECO)
    for j in (-1, 1): p.caja(x + j * (pa - .20), y0, zf - .12, .56, ph - .42, .40, MADERA)
    p.perfil(x, zf - .1, pa + .3, .26, [(0, y0 + ph - .42, None), (0, y0 + ph + .06, MADERA)]); p.tapa(x, zf - .1, pa + .3, .26, y0 + ph + .06, MADERA); p.quad((x - pa, y0 + ph - .42, zf - .36), (x + pa, y0 + ph - .42, zf - .36), (x + pa, y0 + ph - .42, zf + .16), (x - pa, y0 + ph - .42, zf + .16), MADERA)
    ya = yt + .24; r = h - 1.3 - .30; ha = T.ALTO - ya
    for i, q in enumerate(np.linspace(-r, r, 7)):
        for dx, dz, lado in ((q, r, 1), (q, -r, 1)) + (((r, q, 0), (-r, q, 0)) if 0 < i < 6 else ()):
            w, f = (1.05, .46) if lado else (.46, 1.05); p.caja(x + dx, ya, z + dz, w, ha * .56, f, ESTUCO); w, f = (.56, .40) if lado else (.40, .56); p.caja(x + dx, ya + ha * .56, z + dz, w, ha * .44, f, ESTUCO)
    return p
def glb(ruta, piezas):
    b, vistas, acc, mallas, nodos = b"", [], [], [], []
    def mete(a, tipo, tgt, **k):
        nonlocal b; d = a.tobytes(); vistas.append(dict(buffer=0, byteOffset=len(b), byteLength=len(d), target=tgt, **({"byteStride": 8} if tipo == "VEC4" else {}))); b += d + b"\0" * (-len(d) % 4); acc.append(dict(bufferView=len(vistas) - 1, count=len(a), type=tipo, **k)); return len(acc) - 1
    for n, p in piezas:
        P = np.concatenate(p.P).astype("f4"); C = np.concatenate(p.C); V = np.c_[P.round(4), C.round(5)]; u, inv = np.unique(V, axis=0, return_inverse=True); inv = inv.reshape(-1).astype("u2"); q = u[:, :3].astype("f4"); c = np.c_[np.round(u[:, 3:] * 65535), np.full(len(u), 65535)].astype("u2")
        mallas.append(dict(name=n, primitives=[dict(attributes=dict(POSITION=mete(q, "VEC3", 34962, componentType=5126, min=q.min(0).tolist(), max=q.max(0).tolist()), COLOR_0=mete(c, "VEC4", 34962, componentType=5123, normalized=True)), indices=mete(inv, "SCALAR", 34963, componentType=5123), material=0)])); nodos.append(dict(name=n, mesh=len(mallas) - 1))
    j = json.dumps(dict(asset=dict(version="2.0", generator="Amoxtli: maqueta.py"), scene=0, scenes=[dict(nodes=list(range(len(nodos))))], nodes=nodos, meshes=mallas, materials=[dict(name="pintura", pbrMetallicRoughness=dict(baseColorFactor=[1, 1, 1, 1], metallicFactor=0, roughnessFactor=1))], accessors=acc, bufferViews=vistas, buffers=[dict(byteLength=len(b))]), separators=(",", ":")).encode(); j += b" " * (-len(j) % 4)
    ruta.write_bytes(struct.pack("<4sII", b"glTF", 2, 28 + len(j) + len(b)) + struct.pack("<I4s", len(j), b"JSON") + j + struct.pack("<I4s", len(b), b"BIN\0") + b)
if __name__ == "__main__":
    L = [("plataforma", plataforma())] + [(f"cuerpo_{k + 1}", cuerpo(k)) for k in range(4)] + [("escalinata", escalinata()), ("capilla_norte", capilla(-1)), ("capilla_sur", capilla(1))]; t = sum(len(p.P) for _, p in L)
    for n, p in L: q = np.concatenate(p.P); print(f"{n:14}{len(p.P):5}  y {q[:, 1].min():6.2f} a {q[:, 1].max():6.2f}")
    assert t <= 3000, t; glb(AQUI / "templo.glb", L); print("total", t, "·", (AQUI / "templo.glb").stat().st_size, "bytes · puerta del sur: x", (T.YI + T.YE) / 2, "y", round(T.ZC, 3), "z", round(-(T.XT + T.FC), 3))
