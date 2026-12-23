"""malla.py — herramientas de malla de «estilos 3D» (numpy, sin Blender).

Marco: el del templo (x al oriente del edificio, y al norte, z arriba; 0 = piso de la plaza). Metros.
Cada trozo es una rejilla de puntos (filas = subir, columnas = a la derecha visto desde afuera). Lleva:
  pos, normal, uvm (metros sobre la superficie), dato (material, desgaste, grado, semilla) y, si va al atlas de luz, su carta.
"""
import numpy as np

MAT = dict(estuco=0, escalon=1, rojo=2, franjas=3, basalto=4, azul=5, ocre=6, laja=7, madera=8, paja=9, casa=10, tierra=11,
           verde=12, moldura=13, piedra=14, oscuro=15, brasero=16, calizo=17,
           agua=25, copa=26)

# ---------- ruido suave, repetible ----------
def _h(i, s):
    x = np.sin(i * 127.1 + s * 311.7) * 43758.5453
    return x - np.floor(x)
def ruido1(x, s=0):
    x = np.asarray(x, float); i = np.floor(x); f = x - i; f = f * f * (3 - 2 * f)
    return _h(i, s) * (1 - f) + _h(i + 1, s) * f
def ruido2(x, y, s=0):
    x, y = np.broadcast_arrays(np.asarray(x, float), np.asarray(y, float)); i, j = np.floor(x), np.floor(y); f, g = x - i, y - j
    f, g = f * f * (3 - 2 * f), g * g * (3 - 2 * g); H = lambda a, b: _h(a + b * 57.0, s)
    return (H(i, j) * (1 - f) + H(i + 1, j) * f) * (1 - g) + (H(i, j + 1) * (1 - f) + H(i + 1, j + 1) * f) * g
def fbm2(x, y, s=0, n=3): return sum(ruido2(x * 2 ** k, y * 2 ** k, s + 17 * k) / 2 ** k for k in range(n)) / sum(1 / 2 ** k for k in range(n))
def unit(a): return a / np.maximum(np.linalg.norm(a, axis=-1, keepdims=True), 1e-9)

class Malla:
    """Junta trozos. luz='atlas' (cada trozo es una carta con su densidad en puntos por metro) o 'vertice'."""
    def __init__(s, nombre, luz="vertice"):
        s.nombre, s.luz = nombre, luz
        s.V, s.N, s.M, s.D, s.F, s.C, s.K, s.cartas, s.n = [], [], [], [], [], [], [], [], 0
    def rejilla(s, P, mat, N=None, um=None, vm=None, dens=None, gasto=None, grado=None, semilla=0.5, voltear=False, suave=True):
        P = np.asarray(P, float); m, n = P.shape[:2]
        if voltear:
            P = P[:, ::-1]; um = None if um is None else np.asarray(um)[..., ::-1]
            if N is not None: N = N[:, ::-1]
            if gasto is not None and np.ndim(gasto) == 2: gasto = gasto[:, ::-1]
            if grado is not None and np.ndim(grado) == 2: grado = grado[:, ::-1]
        i = np.arange(m * n).reshape(m, n); a, b, c, d = i[:-1, :-1], i[:-1, 1:], i[1:, 1:], i[1:, :-1]
        F = np.concatenate([np.stack([a, b, c], -1).reshape(-1, 3), np.stack([a, c, d], -1).reshape(-1, 3)])
        p = P.reshape(-1, 3); fn = np.cross(p[F[:, 1]] - p[F[:, 0]], p[F[:, 2]] - p[F[:, 0]]); ar = np.linalg.norm(fn, axis=1)
        F, fn = F[ar > 1e-9], fn[ar > 1e-9]
        if N is None:
            N = np.zeros_like(p)
            for k in range(3): np.add.at(N, F[:, k], fn)
            N = unit(N)
        else: N = unit(np.asarray(N, float)).reshape(-1, 3)
        if um is None: um = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P[m // 2], axis=0), axis=1))])
        if vm is None: vm = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P[:, n // 2], axis=0), axis=1))])
        um, vm = np.asarray(um, float), np.asarray(vm, float)
        U = np.broadcast_to(um, (m, n)) if um.ndim < 2 else um; W = np.broadcast_to(vm[:, None], (m, n)) if vm.ndim < 2 else vm
        uvm = np.stack([U, W], -1).reshape(-1, 2)
        L = lambda q, z: np.broadcast_to(np.asarray(z if q is None else q, float), (m, n)).reshape(-1)
        D = np.stack([np.full(m * n, float(MAT[mat] if isinstance(mat, str) else mat)), np.clip(L(gasto, 0), 0, 1), np.clip(L(grado, 0.5), 0, 1), np.clip(L(semilla, .5), 0, 1)], -1)
        s.V.append(p); s.N.append(N); s.M.append(uvm); s.D.append(D); s.F.append(F + s.n); s.n += len(p)
        if s.luz == "atlas":
            ku, kv = dens if np.ndim(dens) else (dens, dens)
            s.cartas.append(dict(u0=uvm[:, 0].min(), v0=uvm[:, 1].min(), w=np.ptp(uvm[:, 0]), h=np.ptp(uvm[:, 1]), ku=ku, kv=kv))
            s.C.append(np.full(len(p), len(s.cartas) - 1))
    def suelta(s, V, F, mat, N=None, uvm=None, gasto=0, grado=.5, semilla=.5):
        """Malla cualquiera (esculturas): sin carta."""
        V = np.asarray(V, float); F = np.asarray(F, int)
        if N is None:
            fn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); N = np.zeros_like(V)
            for k in range(3): np.add.at(N, F[:, k], fn)
            N = unit(N)
        if uvm is None:   # plano que más mira la normal, con «arriba» hacia z
            h = unit(np.stack([-N[:, 1], N[:, 0], np.zeros(len(N))], -1) + 1e-6); uvm = np.stack([(V * h).sum(1), np.where(np.abs(N[:, 2]) > .75, V[:, 1], V[:, 2])], -1)
        L = lambda q: np.broadcast_to(np.asarray(q, float), len(V))
        m = np.asarray([MAT[x] for x in mat]) if isinstance(mat, (list, tuple)) else (MAT[mat] if isinstance(mat, str) else mat)
        s.V.append(V); s.N.append(N); s.M.append(uvm); s.F.append(F + s.n); s.n += len(V)
        s.D.append(np.stack([L(m), np.clip(L(gasto), 0, 1), np.clip(L(grado), 0, 1), np.clip(L(semilla), 0, 1)], -1))
    # ---------- piezas chicas ----------
    def caja(s, c, l, mat, giro=0.0, bisel=0.0, techo=True, semilla=.5, caras="osnew", inclina=(0, 0), grado=None, sub=(1, 1)):
        """Caja con bisel arriba. c = centro de la base; l = (x, y, z). caras: o poniente, e oriente, n, s. inclina: cuánto se mete arriba."""
        cx, cy, cz = c; lx, ly, lz = l; a = np.radians(giro); ca, sa = np.cos(a), np.sin(a)
        R = lambda x, y, z: np.stack([cx + x * ca - y * sa, cy + x * sa + y * ca, cz + z], -1)
        hx, hy = lx / 2, ly / 2; b = min(bisel, lz * .45, hx * .45, hy * .45); ix, iy = inclina
        niv = [(0, 0, 0), (ix * (1 - b / lz), iy * (1 - b / lz), lz - b)] + ([(ix + b, iy + b, lz)] if b else [])
        if not b: niv[1] = (ix, iy, lz)
        nu, nv = sub
        zs = [niv[0]] + [tuple(np.array(niv[0]) * (1 - t) + np.array(niv[1]) * t) for t in np.linspace(0, 1, nv + 1)[1:-1]] + niv[1:]
        for k, (eje, sg) in {"o": (0, -1), "e": (0, 1), "s": (1, -1), "n": (1, 1)}.items():
            if k not in caras: continue
            filas, us = [], []
            for dx, dy, z in zs:
                t = np.linspace(-1, 1, nu + 1)
                if eje == 0: u = t * (hy - dy); y = -u if sg < 0 else u; filas.append(R(np.full(nu + 1, sg * (hx - dx)), y, np.full(nu + 1, z)))
                else: u = t * (hx - dx); x = u if sg < 0 else -u; filas.append(R(x, np.full(nu + 1, sg * (hy - dy)), np.full(nu + 1, z)))
                us.append(u + cx * .37 + cy * .61)
            zz = np.array([q[2] for q in zs]); g = np.repeat((zz / lz)[:, None], nu + 1, 1) if grado is None else grado
            s.rejilla(np.stack(filas), mat, um=np.stack(us), vm=zz + cz, gasto=np.repeat((np.arange(len(zs)) >= nv).astype(float)[:, None], nu + 1, 1) if b else 0, grado=g, semilla=semilla)
        if techo:
            dx, dy, z = zs[-1]; tx = np.linspace(-1, 1, nu + 1) * (hx - dx); ty = np.linspace(-1, 1, nu + 1) * (hy - dy); X, Y = np.meshgrid(tx, ty)
            s.rejilla(R(X, Y, np.full(X.shape, z)), mat, um=tx + cx, vm=ty + cy, grado=1.0, semilla=semilla)
    def revolucion(s, c, perfil, mat, lados=20, gasto=0, semilla=.5, arco=(0, 2 * np.pi), sub=1):
        """perfil: [(radio, z)], de abajo a arriba."""
        t = np.linspace(arco[0], arco[1], lados + 1); r = np.array([p[0] for p in perfil], float); z = np.array([p[1] for p in perfil], float)
        P = np.stack([c[0] + r[:, None] * np.cos(t), c[1] + r[:, None] * np.sin(t), np.broadcast_to(c[2] + z[:, None], (len(r), len(t)))], -1)
        zz = (z - z.min()) / max(np.ptp(z), 1e-6)
        dr, dz = np.gradient(r), np.gradient(z)
        N = np.stack([dz[:, None] * np.cos(t), dz[:, None] * np.sin(t), np.broadcast_to(-dr[:, None], (len(r), len(t)))], -1)
        s.rejilla(P, mat, N=N, um=t * r.max(), grado=np.repeat(zz[:, None], len(t), 1), gasto=gasto, semilla=semilla)
    # ---------- salida ----------
    def cerrar(s):
        V, N, M, D, F = (np.concatenate(x) for x in (s.V, s.N, s.M, s.D, s.F))
        o = dict(nombre=s.nombre, luz=s.luz, V=V, N=unit(N), M=M, D=D, F=F)
        if s.luz == "atlas": o["C"], o["cartas"] = np.concatenate(s.C), s.cartas
        return o

def empacar(mallas, lado=2048, margen=3):
    """Acomoda las cartas de luz de varias mallas en un atlas cuadrado (por repisas). Pone uvl, carta y k en cada malla."""
    L = [(m, i, int(np.ceil(c["w"] * c["ku"])) + 1 + 2 * margen, int(np.ceil(c["h"] * c["kv"])) + 1 + 2 * margen) for m in mallas for i, c in enumerate(m["cartas"])]
    L.sort(key=lambda q: (-q[3], -q[2])); x = y = alto = 0; usado = 0; repisas = []
    for m, i, w, h in L:
        assert w <= lado and h <= lado, (m["nombre"], i, w, h)
        for r in repisas:                                     # la primera repisa donde quepa
            if h <= r[1] and r[2] + w <= lado: px, py = r[2], r[0]; r[2] += w; break
        else:
            y0 = repisas[-1][0] + repisas[-1][1] if repisas else 0
            if y0 + h > lado: raise RuntimeError(f"no cabe en {lado}: {m['nombre']} carta {i} ({w}×{h}), y={y0}; usado {usado / lado**2:.0%}")
            repisas.append([y0, h, w]); px, py = 0, y0
        usado += w * h; m["cartas"][i]["px"] = (px + margen + .5, py + margen + .5, px + w - margen - .5, py + h - margen - .5)
    for m in mallas:
        c = m["cartas"]; I = m["C"]; g = lambda k: np.array([q[k] for q in c])[I]; px = np.array([q["px"] for q in c])[I]
        m["uvl"] = np.stack([px[:, 0] + (m["M"][:, 0] - g("u0")) * g("ku"), px[:, 1] + (m["M"][:, 1] - g("v0")) * g("kv")], -1) / lado
        m["carta"] = px / lado; m["k"] = np.stack([g("ku"), g("kv")], -1); m["lado"] = lado
    return usado / lado ** 2, repisas[-1][0] + repisas[-1][1]
