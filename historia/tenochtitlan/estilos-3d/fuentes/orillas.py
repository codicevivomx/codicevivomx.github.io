"""orillas.py — pinceladas sueltas del estilo A sobre los cantos del edificio: rompen la silueta de navaja. Unas orillas se pierden y otras se encuentran.
  python orillas.py <obra>  -> ../datos/orillas.bin y orillas.json (misma codificación que malla.bin)"""
import sys, json, zlib, numpy as np
import sana
from empaca import octa, codifica, raiz, ESCL, FU, SAL, ATLAS
def cabe(a, b, l, p, d, paso=.22, tope=2.2):
    """Hasta dónde sigue el canto a cada lado del punto: la pincelada no se sale de su pieza (si no, parece una tabla)."""
    n = np.maximum(np.ceil(l / .1).astype(int), 1); j = np.repeat(np.arange(len(l)), n); u = np.concatenate([(np.arange(q) + .5) / q for q in n])[:, None]; m = a[j] * u + b[j] * (1 - u); c = np.floor(m / paso).astype(int); hay = set()
    for x in (-1, 0, 1):
        for y in (-1, 0, 1):
            for z in (-1, 0, 1): hay.update(map(tuple, (c + [x, y, z]).tolist()))
    h = []
    for s in (1, -1):
        r = np.zeros(len(p)); vivo = np.ones(len(p), bool)
        for k in np.arange(paso, tope + .01, paso): vivo &= np.array([tuple(q) in hay for q in np.floor((p + d * s * k) / paso).astype(int).tolist()]); r[vivo] = k
        h.append(r)
    return p + d * ((h[0] - h[1]) / 2)[:, None], np.clip(h[0] + h[1] + .12, .2, 5)
def main(obra, cuantas=dict(templo=2300, plataforma=170, piezas=260, edificios=620)):
    z = np.load(f"{obra}/modelo.npz"); g = np.random.default_rng(7)
    try: L = sana.luz(obra, z); ini = {k: (int(a), int(b)) for k, a, b in L["ini"]}
    except FileNotFoundError: L = None
    R = []
    for k, n in cuantas.items():
        V, F, D, N = (z[f"{k}/{q}"] for q in "VFDN"); F = F.astype(int); E = np.sort(np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1); l = np.linalg.norm(V[E[:, 0]] - V[E[:, 1]], axis=1); ok = (D[E, 1] > .6).all(1) & (l > .3) & (D[E[:, 0], 0] != 1); E = np.unique(E[ok], axis=0); a, b = V[E[:, 0]].astype(float), V[E[:, 1]].astype(float); l = np.linalg.norm(a - b, axis=1)
        w = l * np.where(a[:, 0] > 26, .12, 1.0) * np.where(a[:, 2] > 20, 1.5, 1.0); i = g.choice(len(E), n, p=w / w.sum()); u = g.random(n)[:, None]; v = np.where(u[:, 0] < .5, E[i, 0], E[i, 1]); p = a[i] * u + b[i] * (1 - u); d = (b - a)[i] / l[i, None]; p, lar = cabe(a, b, l, p, d)
        if L is None or (k not in ATLAS and L["ao/V"].max() == 0): l1, l2 = np.tile([1, 1, 1, 0.0], (n, 1)), np.tile([.35, .4, .5], (n, 1))
        elif k in ATLAS:
            t = ATLAS[k]; H = L[f"ao/{t}"].shape[0]; uv = z[f"{k}/uvl"][v]; x, y = np.clip((uv * H).astype(int), 0, H - 1).T; s = lambda c: L[f"{c}/{t}"][y, x].astype(float); l1 = np.c_[s("sol0")[:, 0], s("sol1")[:, 0], s("ao")[:, 0], raiz(s("fuego")[:, 0], FU)]; l2 = raiz(np.maximum(s("todo") - s("directo"), 0), ESCL)
        else: i0, m = ini[k]; s = lambda c: L[f"{c}/V"][i0:i0 + m][v].astype(float); l1 = np.c_[s("sol0")[:, 0], s("sol1")[:, 0], s("ao")[:, 0], raiz(s("fuego")[:, 0], FU)]; l2 = raiz(np.maximum(s("todo") - s("directo"), 0), ESCL)
        R.append(np.c_[p, g.random(n), d, lar / 5, N[v], D[v, 0], l1, l2])
    R = np.concatenate(R); R = R[np.argsort(R[:, 0] * -1)]; p0, p1 = R[:, :3].min(0), np.ptp(R[:, :3], 0); pos, blob, H = 0, [], {}
    b8 = lambda x: np.clip(np.round(x * 255), 0, 255).astype("u1"); i8 = lambda x: np.clip(np.round(x * 127), -127, 127).astype("i1")
    for nom, A, nrm in (("pos", np.round(np.c_[(R[:, :3] - p0) / p1, R[:, 3]] * 65535).astype("u2"), 1), ("dir", i8(R[:, 4:8]), 1), ("nor", np.c_[octa(R[:, 8:11]), R[:, 11].astype("i1"), np.zeros(len(R), "i1")], 1), ("luz1", b8(R[:, 12:16]), 1), ("luz2", np.c_[b8(R[:, 16:19]), np.zeros(len(R), "u1")], 1)):
        d = codifica(A); H[nom] = dict(o=pos, n=int(A.size), c=4, t=A.dtype.str[1:], z=nrm); blob.append(d); pos += len(d)
    c = zlib.compressobj(9, zlib.DEFLATED, -15); d = c.compress(b"".join(blob)) + c.flush(); (SAL / "orillas.bin").write_bytes(d); (SAL / "orillas.json").write_text(json.dumps(dict(nota="Generado por fuentes/orillas.py", n=len(R), p=[p0.round(3).tolist(), p1.round(3).tolist()], a=H), separators=(",", ":")) + "\n", "utf8"); print(len(R), "pinceladas de orilla,", len(d) // 1024, "KB")
if __name__ == "__main__": main(sys.argv[1])
