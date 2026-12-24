"""tallas.py — la receta de las tallas ligeras de las serpientes (e-<talla>-<triángulos>.npz), que leen pie.py y estilos-3d/fuentes/modelo.py.

  GLTFPACK=<ruta a gltfpack 1.3.0 o a su cli.js>  python tallas.py <obra> [norte|sur|centro|ondulante] [--compara <carpeta>]

Con el Python de Blender (trae numpy y openvdb). Arma geometría: va con turno y dentro de pesado.py, una talla a la vez.
No pisa nada: si el archivo ya existe en <obra>, lo salta. --compara dice si lo que sale es igual a las tallas guardadas en otra carpeta.
gltfpack es de meshoptimizer (MIT). Las cabezas finas y ondulante.npz no salen de aquí: son de estilos-3d/fuentes/esculturas.py <obra>."""
import sys, time, pathlib, numpy as np
import base                                                      # deja a la mano los programas de estilos-3d, que aquí solo se leen
from esculturas import talla, ondulante
from simplifica import simplifica
RECETA = {                                                       # talla: (cómo se esculpe, cuántos triángulos se le piden a cada versión)
    "norte": (lambda: talla("n", .0095, .2), (24000, 7000, 2500)),
    "sur": (lambda: talla("s", .0095, .2), (12000, 5000, 2500)),
    "centro": (lambda: talla("s", .012, .2, True), (7000, 2500)),
    "ondulante": (lambda: ondulante(.026, .15), (6000, 2500))}
def igual(a, b):
    a, b = np.load(a), np.load(b)
    return all(a[k].shape == b[k].shape and np.allclose(a[k], b[k], atol=1e-6) for k in "VNFc")
def main(a):
    otra = None
    if "--compara" in a: i = a.index("--compara"); otra = pathlib.Path(a[i + 1]); a = a[:i] + a[i + 2:]
    obra = pathlib.Path(a[0]); mal = 0
    for q in a[1:] or RECETA:
        fn, metas = RECETA[q]; sal = {m: obra / f"e-{q}-{m}.npz" for m in metas}; faltan = [m for m in metas if not sal[m].exists()]; t = time.time()
        for m in metas:
            if m not in faltan: print(f"e-{q}-{m}: ya existe, no lo toco")
        if faltan:
            V, N, F, c = fn(); print(q, len(F), "triángulos esculpidos", f"{time.time() - t:.0f} s", flush=True)
            for m in faltan: W, M, G, k = simplifica(V, N, F, c, m); np.savez(sal[m], V=W, N=M, F=G, c=k); print(f"e-{q}-{m}: {len(G)} triángulos", f"{time.time() - t:.0f} s", flush=True)
        for m in metas if otra else ():
            ok = igual(sal[m], otra / sal[m].name); mal |= not ok; print(f"e-{q}-{m}:", "igual a la guardada" if ok else "DISTINTA de la guardada")
    return int(mal)
if __name__ == "__main__":
    if len(sys.argv) < 2: sys.exit(__doc__)
    sys.exit(main(sys.argv[1:]))
