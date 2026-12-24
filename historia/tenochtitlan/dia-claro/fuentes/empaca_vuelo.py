"""empaca_vuelo.py — deja el vuelo listo para la página: ../datos/vuelo-0…N.bin (geometría por partes, en el orden en que la cámara la necesita), ../datos/vuelo.json y los tres pedazos de cielo.
  uv run --no-project --with moderngl --with numpy --with pillow python -X utf8 empaca_vuelo.py <obra>          (antes: visto.py)
Solo van los triángulos que se ven alguna vez (volar.elige). Cada uno va en la parte del primer segundo en que hace falta y lleva de qué segundo a qué segundo se dibuja de frente, al voltear, en el espejo y como sombra.
Las posiciones se redondean a una fracción de píxel desde lo más cerca que pasa la cámara: lo lejano pesa menos.
Cada dato se guarda como la diferencia con lo que se adivina: una esquina ya usada se señala, la cuarta de un rectángulo sale de las otras tres y la normal sale de la cara.
De la luz indirecta solo va cuánto cielo ve cada vértice: el color sale de eso y de la normal. La textura de los muros sale de la posición. Lo deshace ../abre.js."""
import sys, json, zlib, numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from volar import Vuelo, rangos, DIA, LLANO
import visto as Ve
SAL = DIA / "datos"; CORTES = [0, 3, 9, 13, 16, 18, 20, 23, 99]; GRUPO = 192      # segundos donde empieza cada parte; triángulos por grupo (la página descarta grupos enteros al voltear y al hacer sombras)
def octa(N): n = N / np.maximum(np.abs(N).sum(1, keepdims=True), 1e-9); o = n[:, :2].copy(); m = n[:, 2] < 0; o[m] = (1 - np.abs(n[m][:, 1::-1])) * np.where(n[m, :2] >= 0, 1, -1); return np.round(o * 32767)
def aprieta(P):
    """Comprime cada columna de bytes con el ajuste que mejor le queda (tamaño de bloque y forma de buscar repeticiones) y las junta en un solo flujo «deflate» normal. No pierde nada; la página lo abre igual."""
    def una(x):
        def z(m, s): c = zlib.compressobj(9, zlib.DEFLATED, -15, m, s); return c.compress(x) + c.flush(zlib.Z_FULL_FLUSH)
        return min((z(m, s) for m, s in ((9, 0), (5, 0), (9, 1), (5, 1))), key=len)
    with ThreadPoolExecutor(3) as h: return b"".join(h.map(una, P)) + b"\x03\x00"
def planos(d, b):
    """Diferencias en zigzag, con sus bytes separados por columna."""
    d = np.asarray(d).astype("i8"); d = d.reshape(len(d), -1); m = 1 << (8 * b); d = d % m; d = np.where(d >= m // 2, (m - d) * 2 - 1, d * 2).astype(f"u{b}"); return np.ascontiguousarray(d).view("u1").reshape(len(d), d.shape[1], b).transpose(1, 2, 0).tobytes()
def primero(x):
    """Renumera por orden de aparición. Devuelve lista de originales, y cada valor contado hacia atrás desde el más nuevo: 0 es «uno nuevo»."""
    u, a, inv = np.unique(x, return_index=True, return_inverse=True); o = np.argsort(a); viejo = u[o]; nu = np.empty(len(u), "i8"); nu[o] = np.arange(len(u)); i = nu[inv.ravel()]; antes = np.r_[0, np.maximum.accumulate(i)[:-1] + 1]; return viejo, i, antes - i
def paso(V, mat, px=.57):
    """Redondeo de cada vértice en milímetros (potencias de 2): una fracción de píxel en pantalla de 1440 renglones desde lo más cerca que pasa la cámara."""
    m = np.full(len(V), 1e9)
    for R, h in ((Ve.Ruta(False), 1440), (Ve.Ruta(True), 2532)):
        for t in np.arange(0, R.dura + 1e-6, .3): ojo, _, g, asp, *_ = R.camara(t); m = np.minimum(m, np.linalg.norm(V - ojo, axis=1) * 2 / g / h)
    ho = np.isin(mat, (12, 30, 31, 34, 41)); return np.exp2(np.floor(np.log2(np.clip(m * px * np.where(ho, 1.83, 1), np.where(ho, .008, .002), 2) / .001))).astype("i8")      # plantas: con menos cifras
def morton(C):
    q = np.clip((C - C.min(0)) / 32, 0, 2 ** 20).astype("u8"); o = np.zeros(len(C), "u8")
    for b in range(20):
        for k in range(3): o |= ((q[:, k] >> np.uint64(b)) & np.uint64(1)) << np.uint64(3 * b + k)
    return o
def grupo(f, V, U, N, D, L, P, R, mm, mete):
    """Una tanda de triángulos. f: índices sobre los arreglos completos."""
    viejo, i, cod = primero(f.ravel()); n = len(viejo); t3 = i.reshape(-1, 3); nuevo = (cod == 0).reshape(-1, 3); cual = np.flatnonzero(cod == 0); tri, esq = cual // 3, cual % 3; solo = (nuevo.sum(1) == 1)[tri] & (tri > 0); ant = np.maximum(tri - 1, 0)
    p, q = t3[tri, (esq + 1) % 3], t3[tri, (esq + 2) % 3]; A = t3[ant]; en = lambda x: (A == x[:, None]); par = solo & en(p).any(1) & en(q).any(1); b = np.where(par, A[np.arange(n), np.argmax(~(en(p) | en(q)), 1)], 0); previo = np.maximum(np.arange(n) - 1, 0)
    def adivina(X): r = np.where(par[:, None], X[p] + X[q] - X[b], X[previo]); r[0] = 0; return r
    if par.any(): j = tri[par]; k = np.minimum(R[j], R[j - 1]); w = np.maximum(np.where(R[j] == 255, 0, R[j]), np.where(R[j - 1] == 255, 0, R[j - 1])); w = np.where(k == 255, 255, w); R = R.copy(); R[j, 0::2] = k[:, 0::2]; R[j - 1, 0::2] = k[:, 0::2]; R[j, 1::2] = w[:, 1::2]; R[j - 1, 1::2] = w[:, 1::2]      # las dos mitades de un rectángulo se dibujan en los mismos segundos
    lejos = mm[viejo][:, None] > 12; Vi = V[viejo]; _, pi, pc = primero((Vi[:, 0] + 2 ** 27) * 2 ** 34 + (Vi[:, 1] + 2 ** 27) * 2 ** 0 + (Vi[:, 2] % 2 ** 28) * 1000003 * 2 ** 7); np_ = pc == 0; assert (Vi == Vi[np.flatnonzero(np_)][pi]).all()
    mu = np.where(D[viejo, 0].round() == 34, 2, np.maximum(mm[viejo] * 2, 8))[:, None]; Ui = (np.round(U[viejo] * 1024 / mu) * mu).astype("i8"); q8 = np.where(lejos, 8, 2); r8 = lambda x: np.clip(np.round(x * 255 / q8) * q8, 0, 255).astype("i8"); Di = np.c_[D[viejo, 0].round().astype("i8"), r8(D[viejo, 1:])]; q8 = np.where(lejos, 8, 4); Li = r8(L[viejo][:, 3:])
    T = Vi[t3[tri]].astype(float); g = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]); g /= np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-9); nr = N[viejo] / np.maximum(np.linalg.norm(N[viejo], axis=1, keepdims=True), 1e-9); hoja = (Di[:, 0] == 34)[:, None]; no = np.where(lejos, 1024, np.where(hoja, 512, 64)); llano = np.isin(Di[:, 0], LLANO); con = ~llano; igual = (g * nr).sum(1) > np.where(lejos[:, 0], .985, .9997); dn = np.where(igual[:, None], 0, np.round((octa(nr) - octa(g)) / no)).astype("i8")
    o = dict(v=n, tri=len(t3), u=int(np_.sum()), i=mete(cod, 4), pi=mete(pc, 4), pos=mete((Vi - adivina(Vi))[np_], 4), uvm=mete((Ui - adivina(np.where(llano[:, None], 0, Ui)))[con], 4), dato=mete(Di - adivina(Di), 1), luz=mete(Li - adivina(Li), 1), nor=mete(dn, 2), r=mete(np.diff(R.astype("i8"), axis=0, prepend=np.zeros((1, 8), "i8")), 1))
    cl = np.where(lejos[:, 0], 2, np.where(hoja[:, 0], 1, 0)); o["cifra"] = mete(np.diff(cl, prepend=0)[:, None], 1)      # con cuántas cifras va la normal: 64, 512 o 1024
    o["suma"] = [round(float(Vi.sum() / 1000), 2), round(float((Ui * con[:, None]).sum() / 1024), 2), int(Di.sum()), int(Li.sum()), [round(float(x), 1) for x in nr.sum(0)]]      # para que prueba-abre.mjs revise que nada se perdió
    if P is not None: w = np.round(P[viejo] * 255).astype("i8"); o["peso"] = mete(w - adivina(w), 1)
    return o
def main(obra, px=.57):
    v = Vuelo(obra); q = [x for _, x in v.M.items()]; nv = np.cumsum([0] + [len(x["V"]) for x in q]); F = np.concatenate([x["F"].astype("i8") + a for x, a in zip(q, nv)]); V, N, U, D, L = (np.concatenate([x[c] for x in q]).astype(float) for c in ("V", "N", "M", "D", "L")); P = np.concatenate([x.get("P", np.zeros((len(x["V"]), 4))) for x in q]); ta = np.concatenate([np.full(len(x["F"]), "P" in x) for x in q])
    R = rangos(v.lista); fuera = R == 255; R[[2, 4, 6]] &= 254; R[[3, 5, 7]] |= 1; R[fuera] = 255      # al voltear, espejo y sombra van de dos en dos segundos
    us = (R[0::2] != 255).any(0); parte = np.searchsorted(CORTES, R[0::2].min(0), "right") - 1; mo = morton(V[F.min(1)]); J, tot = [], 0; mm = np.ones(len(V), "i8"); w = np.unique(F[us]); mm[w] = paso(V[w], D[w, 0].round(), float(px)); Vi = np.round(V * 1000 / mm[:, None]).astype("i8") * mm[:, None]
    for p in range(len(CORTES) - 1):
        blob, pos = [], 0
        def mete(A, b): nonlocal pos; A = np.asarray(A); d = planos(A, b); blob.extend(d[k:k + len(A)] for k in range(0, len(d), max(len(A), 1))); r = [pos, len(A), len(d) // max(len(A), 1) // b, b]; pos += len(d); return r      # dónde empieza, cuántos renglones, cuántas columnas, bytes por número
        gs = []
        for g in (0, 1): i = np.flatnonzero(us & (parte == p) & (ta == g)); i = i[np.lexsort((F[i].min(1), mo[i]))]; gs.append(grupo(F[i], Vi, U, N, D, L, P if g else None, R[:, i].T, mm, mete) if len(i) else None)
        d = aprieta(blob); assert zlib.decompress(d, -15) == b"".join(blob); (SAL / f"vuelo-{p}.bin").write_bytes(d); tot += len(d); J.append(dict(desde=CORTES[p], bytes=len(d), g=gs)); print(f"parte {p}: s {CORTES[p]:2d} · {sum(x['tri'] for x in gs if x):7d} triángulos · {sum(x['v'] for x in gs if x):7d} vértices · {len(d) // 1024:5d} KB")
    (SAL / "vuelo.json").write_text(json.dumps(dict(nota="Generado por fuentes/empaca_vuelo.py", tramo=Ve.TRAMO, tramos=int(v.lista.shape[1]), grupo=GRUPO, triangulos=int(us.sum()), bytes=tot, cieloE=v.cieloE.round(4).tolist(), sol=v.sol.round(6).tolist(), az=round(v.az, 5), partes=J), separators=(",", ":")) + "\n", "utf8")
    k = 0
    for n, x in (("a", "uNubes"), ("b", "uNubesB"), ("h", "uHumoT")):
        im = v.cielos[x]; c = np.where(im[..., 3:] > 0, im[..., :3], 0)
        for s, y in ((n, c), (n + "-o", im[..., 3])): f = SAL / f"cielo-{s}.webp"; Image.fromarray(y).save(f, quality=80, method=6); k += f.stat().st_size
    print("total", tot // 1024, "KB de geometría ·", k // 1024, "KB de cielo ·", int(us.sum()), "triángulos")
if __name__ == "__main__": main(*sys.argv[1:])
