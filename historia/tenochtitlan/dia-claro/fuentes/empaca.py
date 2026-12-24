"""empaca.py — deja cada cuadro listo para la página: ../datos/<escena>.bin + .json (geometría cuantizada con su luz por vértice) y sus nubes.
  uv run --no-project --with moderngl --with numpy --with pillow python -X utf8 empaca.py <obra> [lago pie …]
Cada arreglo va por diferencias, con sus bytes separados, y todo en deflate: la página lo abre con DecompressionStream, sin librerías."""
import sys, json, zlib, pathlib, numpy as np
from PIL import Image
from vista import Vista, DIA
SAL = DIA / "datos"
def octa(N): n = N / np.maximum(np.abs(N).sum(1, keepdims=True), 1e-9); o = n[:, :2].copy(); m = n[:, 2] < 0; o[m] = (1 - np.abs(n[m][:, 1::-1])) * np.where(n[m, :2] >= 0, 1, -1); return np.round(o * 32767).astype("i2")
def orden(F, n):
    """Vértices en el orden en que se usan: comprime mejor y ayuda a la memoria de la tarjeta."""
    F = F[np.argsort(F.min(1), kind="stable")]; u, i = np.unique(F, return_index=True); viejo = F.ravel()[np.sort(i)]; nuevo = np.full(n, -1); nuevo[viejo] = np.arange(len(viejo)); return nuevo[F], viejo
def codifica(A):
    A = np.asarray(A); A = A.reshape(len(A), -1); b = A.dtype.itemsize; t = {1: "u1", 2: "u2", 4: "u4"}[b]; q = np.ascontiguousarray(A).view(t).astype("i8"); d = np.diff(q, axis=0, prepend=np.zeros((1, q.shape[1]), "i8")); m = 1 << (8 * b); d %= m; d = np.where(d >= m // 2, (m - d) * 2 - 1, d * 2)
    d = d.astype(t); return np.ascontiguousarray(d).view("u1").reshape(len(A), A.shape[1], b).transpose(1, 2, 0).tobytes()
def main(obra, esc):
    v = Vista(obra, esc); J, blob, pos = [], [], 0; b8 = lambda x: np.clip(np.round(x * 255), 0, 255).astype("u1"); u16 = lambda x: np.clip(np.round(x * 65535), 0, 65535).astype("u2")
    def mete(A, comp, norm):
        nonlocal pos; A = np.asarray(A); d = codifica(A); blob.append(d); r = dict(o=pos, n=int(A.size), c=comp, t=A.dtype.str[1:], z=norm); pos += len(d); return r
    for k, q in v.M.items():
        F, i = orden(q["F"].astype(int), len(q["V"])); V, N, U, D, L = (q[c][i].astype(float) for c in ("V", "N", "M", "D", "L")); p0, p1 = V.min(0), np.maximum(np.ptp(V, 0), 1e-3); m0, m1 = U.min(0), np.maximum(np.ptp(U, 0), 1e-3)
        a = dict(pos=mete(np.c_[u16((V - p0) / p1), np.zeros(len(V), "u2")], 4, 1), nor=mete(octa(N), 2, 1), uvm=mete(u16((U - m0) / m1), 2, 1), dato=mete(np.c_[D[:, 0].round().astype("u1"), b8(D[:, 1:])], 4, 0), luz=mete(b8(L), 4, 1))
        if "P" in q: a["peso"] = mete(b8(q["P"][i]), 4, 1)
        J.append(dict(nombre=k, tri=len(F), p=[p0.round(4).tolist(), p1.round(4).tolist()], m=[m0.round(4).tolist(), m1.round(4).tolist()], a=a, i=mete(F.ravel().astype("u2" if len(V) < 65536 else "u4")[:, None], 1, 0)))
    SAL.mkdir(exist_ok=True); c = zlib.compressobj(9, zlib.DEFLATED, -15); d = c.compress(b"".join(blob)) + c.flush(); (SAL / f"{esc}.bin").write_bytes(d)
    (SAL / f"{esc}.json").write_text(json.dumps(dict(nota="Generado por fuentes/empaca.py", bytes=len(d), cieloE=v.cieloE.round(4).tolist(), sol=v.sol.round(6).tolist(), az=round(v.az, 5), mallas=J), separators=(",", ":")) + "\n", "utf8")
    im = v.nubes_img; Image.fromarray(im[..., :3]).save(SAL / f"nubes-{esc}.webp", quality=88, method=6); Image.fromarray(im[..., 3]).save(SAL / f"nubes-{esc}-a.webp", quality=88, method=6)
    print(esc, sum(e["tri"] for e in J), "triángulos ·", len(J), "mallas ·", len(d) // 1024, "KB de geometría ·", [(SAL / f"nubes-{esc}{x}.webp").stat().st_size // 1024 for x in ("", "-a")], "KB de nubes")
if __name__ == "__main__": [main(sys.argv[1], e) for e in (sys.argv[2:] or ["lago", "pie"])]
