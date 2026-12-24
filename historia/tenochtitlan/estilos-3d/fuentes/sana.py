"""sana.py — cura la luz horneada antes de empacarla. Los puntos que quedaron metidos en otra pieza (la base de un muro, la junta de dos cuerpos)
salen negros; aquí toman el valor de sus vecinos sanos. Lo usan empaca.py y orillas.py."""
import numpy as np
CAPAS = ("sol0", "sol1", "ao", "fuego", "directo", "todo")
def imagen(L, g, vueltas=10):
    m = {c: L[f"{c}/{g}"].astype("f4") for c in CAPAS}; ok = ~((m["ao"][..., 0] < .05) & (m["todo"].mean(-1) < .03)); H, A = ok.shape; plano = {c: x.reshape(-1, x.shape[-1]) for c, x in m.items()}
    for _ in range(vueltas):
        b = np.zeros_like(ok); b[1:] |= ok[:-1]; b[:-1] |= ok[1:]; b[:, 1:] |= ok[:, :-1]; b[:, :-1] |= ok[:, 1:]; y, x = np.nonzero(b & ~ok); i = y * A + x; n = np.zeros(len(i), "f4"); s = {c: np.zeros((len(i), v.shape[1]), "f4") for c, v in plano.items()}
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                yy, xx = np.clip(y + dy, 0, H - 1), np.clip(x + dx, 0, A - 1); w = ok[yy, xx].astype("f4"); j = yy * A + xx; n += w
                for c, v in plano.items(): s[c] += v[j] * w[:, None]
        for c, v in plano.items(): v[i] = s[c] / np.maximum(n, 1)[:, None]
        ok[y, x] = True
    return m
def vertices(L, z, vueltas=6):
    m = {c: L[f"{c}/V"].astype("f4").copy() for c in CAPAS}
    for k, a, n in L["ini"]:
        a, n = int(a), int(n); F = z[f"{k}/F"].astype(int); ok = ~((m["ao"][a:a + n, 0] < (.012 if "cabeza" in k else .06)) & (m["todo"][a:a + n].mean(-1) < (.012 if "cabeza" in k else .05))); E = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); E = np.concatenate([E, E[:, ::-1]])
        for _ in range(vueltas):
            e = E[~ok[E[:, 0]] & ok[E[:, 1]]]
            if not len(e): break
            c0 = np.bincount(e[:, 0], minlength=n); nu = c0 > 0
            for v in m.values():
                q = v[a:a + n]
                for i in range(q.shape[1]): q[nu, i] = np.bincount(e[:, 0], q[e[:, 1], i], minlength=n)[nu] / c0[nu]
            ok |= nu
    return m
def luz(obra, z):
    """Devuelve la luz curada con las mismas claves de luz.npz."""
    L = np.load(f"{obra}/luz.npz"); L = {k: L[k] for k in L.files}
    for g in "TS":
        for c, v in imagen(L, g).items(): L[f"{c}/{g}"] = v
    for c, v in vertices(L, z).items(): L[f"{c}/V"] = v
    return L
