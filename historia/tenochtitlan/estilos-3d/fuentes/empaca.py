"""empaca.py — deja la escena lista para la página: ../datos/malla.bin + malla.json (geometría cuantizada con su luz por vértice) y las imágenes de luz.

  python empaca.py <obra>            usa modelo.npz y luz.npz (si aún no hay luz.npz, pone luz pareja para probar)
Cada arreglo va por diferencias y con sus bytes separados, y todo el archivo en deflate: la página lo abre con DecompressionStream, sin librerías."""
import sys, json, zlib, pathlib, numpy as np
import sana
from vistazo import guarda
AQUI = pathlib.Path(__file__).resolve().parent; SAL = AQUI.parent / "datos"; ESCL = 1.6      # valor de cielo+rebote que se guarda como 1
SECTORES = {"ciudad": 24, "chinampas": 40, "arboles": 40}      # grados de cada gajo
ATLAS = {"templo": "T", "plataforma": "S", "plaza": "S"}
def octa(N): n = N / np.abs(N).sum(1, keepdims=True); o = n[:, :2].copy(); m = n[:, 2] < 0; o[m] = (1 - np.abs(n[m][:, 1::-1])) * np.where(n[m, :2] >= 0, 1, -1); return np.round(o * 127).astype("i1")
def orden(F, n):
    """Vértices en el orden en que se usan: comprime mejor y ayuda a la memoria de la tarjeta."""
    F = F[np.argsort(F.min(1), kind="stable")]; u, i = np.unique(F, return_index=True); viejo = F.ravel()[np.sort(i)]; nuevo = np.full(n, -1); nuevo[viejo] = np.arange(len(viejo)); return nuevo[F], viejo
def codifica(A):
    A = np.asarray(A); A = A.reshape(len(A), -1); b = A.dtype.itemsize; t = {1: "u1", 2: "u2", 4: "u4"}[b]; q = np.ascontiguousarray(A).view(t).astype("i8"); d = np.diff(q, axis=0, prepend=np.zeros((1, q.shape[1]), "i8")); m = 1 << (8 * b); d %= m; d = np.where(d >= m // 2, (m - d) * 2 - 1, d * 2)   # zigzag
    d = d.astype(t); return np.ascontiguousarray(d).view("u1").reshape(len(A), A.shape[1], b).transpose(1, 2, 0).tobytes()
def main(obra):
    z = np.load(f"{obra}/modelo.npz"); M = {}
    for k in z.files: a, b = k.rsplit("/", 1); M.setdefault(a, {})[b] = z[k]
    try: L = sana.luz(obra, z); ini = {k: (int(a), int(b)) for k, a, b in L["ini"]}
    except FileNotFoundError: L = None
    J, blob = [], []; pos = 0
    def mete(A, comp, norm):
        nonlocal pos; A = np.asarray(A); d = codifica(A); blob.append(d); r = dict(o=pos, n=int(A.size), c=comp, t=A.dtype.str[1:], z=norm); pos += len(d); return r
    b8 = lambda x: np.clip(np.round(x * 255), 0, 255).astype("u1")
    cam = np.array(json.loads((AQUI.parent / "recorrido.json").read_text("utf8"))["muestras"])[::4, :3]
    def visto(q):
        """Quita las caras que la cámara nunca mira de frente en todo el recorrido (la geometría maestra queda completa en modelo.npz)."""
        F = q["F"].astype(int); T = q["V"][F].astype(float); n = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]); n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9); c = T.mean(1); ok = np.zeros(len(F), bool)
        for p in cam: d = p - c; ok |= (d * n).sum(1) > -.03 * np.linalg.norm(d, axis=1)
        return F[ok]
    partes = []
    for k, q in M.items():
        F = q["F"].astype(int) if k == "arboles" else visto(q)
        if k == "edificios": w = q["V"][F].mean(1)[:, 0] < -64; partes += [(k, q, F[~w]), (k + "-poniente", q, F[w])]
        elif k in SECTORES:      # lo que rodea al templo va en gajos: la página no dibuja los que quedan fuera del cuadro
            c = q["V"][F].mean(1); s = ((np.degrees(np.arctan2(c[:, 1], c[:, 0] + 60)) + 180) // SECTORES[k]).astype(int); partes += [(f"{k}~{i}", q, F[s == i]) for i in np.unique(s)]
        else: partes.append((k, q, F))
    for nom, q, F in partes:
        k = nom.replace("-poniente", "").split("~")[0]; F, v = orden(F, len(q["V"])); V, N, U, D = q["V"][v].astype(float), q["N"][v].astype(float), q["M"][v].astype(float), q["D"][v]
        e = dict(nombre=nom, tri=len(F), luz=ATLAS.get(k, "v")); p0, p1 = V.min(0), np.maximum(np.ptp(V, 0), 1e-3); m0, m1 = U.min(0), np.maximum(np.ptp(U, 0), 1e-3); e["p"] = [p0.round(4).tolist(), p1.round(4).tolist()]; e["m"] = [m0.round(4).tolist(), m1.round(4).tolist()]; u16 = lambda x: np.clip(np.round(x * 65535), 0, 65535).astype("u2")
        a = dict(pos=mete(np.c_[u16((V - p0) / p1), np.zeros(len(V), "u2")], 4, 1), nor=mete(np.c_[octa(N), np.zeros((len(V), 2), "i1")], 4, 1), uvm=mete(u16((U - m0) / m1), 2, 1), dato=mete(np.c_[D[:, 0].astype("u1"), b8(D[:, 1:])], 4, 0))
        if k in ATLAS: a["uvl"] = mete(u16(q["uvl"][v]), 2, 1); a["carta"] = mete(u16(q["carta"][v]), 4, 1); a["dens"] = mete(np.c_[b8(q["k"][v] / 25.5), np.zeros((len(V), 2), "u1")], 4, 1)
        else:
            if L is None or L["ao/V"].max() == 0: l1 = np.tile([1, 1, 1, 0.0], (len(V), 1)); l2 = np.tile([.35, .4, .5], (len(V), 1))
            else: i0, n = ini[k]; g = lambda c: L[f"{c}/V"][i0:i0 + n][v].astype(float); l1 = np.c_[g("sol0")[:, 0], g("sol1")[:, 0], g("ao")[:, 0], raiz(g("fuego")[:, 0], FU)]; l2 = raiz(np.maximum(g("todo") - g("directo"), 0), ESCL)
            a["luz1"] = mete(b8(l1), 4, 1); a["luz2"] = mete(np.c_[b8(l2), np.zeros(len(V), "u1")], 4, 1)
        if k.startswith("cabezas"): c = D[:, 0].round().astype(int); a["peso"] = mete(b8(np.stack([c == 18, c == 19, c == 20, c == 21], -1).astype(float)), 4, 1); a["dato"] = mete(np.c_[np.where((c >= 18) & (c <= 22), 4, c).astype("u1"), b8((c == 22).astype(float)), b8(D[:, 2:])], 4, 0)
        e["a"] = a; e["tipo"] = "atlas" if k in ATLAS else "talla" if k.startswith("cabezas") else "copa" if k == "arboles" else "agua" if k == "agua" else "v"; e["i"] = mete(F.ravel().astype("u2" if len(V) < 65536 else "u4")[:, None], 1, 0); J.append(e)
    SAL.mkdir(exist_ok=True); c = zlib.compressobj(9, zlib.DEFLATED, -15); d = c.compress(b"".join(blob)) + c.flush(); (SAL / "malla.bin").write_bytes(d)
    (SAL / "malla.json").write_text(json.dumps(dict(nota="Generado por fuentes/empaca.py", bytes=len(d), crudo=pos, escala_cielo=ESCL, mallas=J), separators=(",", ":")) + "\n", "utf8"); print("triángulos", {e["nombre"]: e["tri"] for e in J}, sum(e["tri"] for e in J)); print("malla.bin", len(d) // 1024, "KB, crudo", pos // 1024, "KB")
    for g in "TS":
        if L is None: a = np.full((64, 64, 3), 255, "u1"); b = np.tile(b8(np.array([.35, .4, .5])), (64, 64, 1)); f = np.zeros((64, 64, 1), "u1")
        else:
            q = lambda c: L[f"{c}/{g}"]; a = b8(np.stack([q("sol0")[..., 0], q("sol1")[..., 0], q("ao")[..., 0]], -1)); b = b8(raiz(suave(np.maximum(q("todo") - q("directo"), 0)), ESCL)); x = raiz(suave(q("fuego"))[..., :1], FU); f = b8((x[::2, ::2] + x[1::2, ::2] + x[::2, 1::2] + x[1::2, 1::2]) / 4)
        for n, im, cal in ((f"luz-{g}-1", a, 88), (f"luz-{g}-2", b, 86), (f"luz-{g}-3", np.repeat(f, 3, 2), 80)): guarda(SAL / f"{n}.webp", im, cal); print(n, (SAL / f"{n}.webp").stat().st_size // 1024, "KB")
    try: im = np.load(f"{obra}/panorama.npy"); guarda(SAL / "sierra.webp", im[..., :3], 90); guarda(SAL / "sierra-a.webp", np.repeat(im[..., 3:], 3, 2), 90); print("sierra", (SAL / "sierra.webp").stat().st_size // 1024, (SAL / "sierra-a.webp").stat().st_size // 1024, "KB")
    except FileNotFoundError: pass
FU = 40.0
def raiz(x, e): return np.sqrt(np.clip(x / e, 0, 1))
def suave(x):
    """Quita el grano del horneado sin tocar los cantos: promedio de vecinos parecidos."""
    x = x.astype("f4"); s = x.copy(); w = np.ones(x.shape[:2] + (1,), "f4"); c = x.mean(-1, keepdims=True)
    for dy in range(-2, 3):
        for dx in range(-2, 3):
            if dx or dy: y = np.roll(x, (dy, dx), (0, 1)); p = np.exp(-((y.mean(-1, keepdims=True) - c) / (.06 * c + .004)) ** 2 - (dx * dx + dy * dy) / 5.0); s += y * p; w += p
    return s / w
if __name__ == "__main__": main(sys.argv[1])
