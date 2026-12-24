"""vuelo.py — lo que el vuelo comparte con los dos cuadros: el agua cercana (tules y canoa), la sierra, el recinto y el templo.
  python vuelo.py <obra> lago|recinto       (Python de Blender)      deja <obra>/vuelo-<parte>.npz;  la ciudad se arma con ciudad.py"""
import sys; from base import *
import lago as La, entorno as E, templo as T
def lago(obra):
    m = {k: Malla(k) for k in ("tules", "canoa", "sierra")}; t = m["tules"]
    for c, rx, ry, n, a, f in (((31, -3.75), 2.6, 1.15, 330, 2.25, 0), ((36.5, -1.95), 1.5, .55, 90, 1.75, 0), ((47, 6.7), 2.2, .9, 140, 2.0, 1), ((58, -7.6), 3.0, 1.4, 90, 2.1, 1), ((84, 11.2), 5, 1.8, 110, 2.1, 1)): La.tules(t, c, rx, ry, n, a, f)
    for c, rx, ry, n in (((112, -13), 4, 2, 90), ((168, 16), 6, 2.4, 90), ((236, -19), 7, 3, 90), ((318, 15), 7, 3, 80), ((352, -20), 8, 3, 80)): La.tules(t, c, rx, ry, n, 2.0, 2)      # tulares del lago abierto: le dan medida a la distancia
    for d, l, gi in ((98, 8.5, 40), (182, -10, 115), (246, 13, 70), (300, -9, 20)): p = La.P(d, l); La.canoa(m["canoa"], p, gi, fino=False, s=d % 1); La.tubo(m["canoa"], np.array([p + [1.2, .9, -1.2], p + [1.25, .9, .9]]), .05, "viga", 4, .5)      # canoas fondeadas, vacías
    La.amarra(m["canoa"]); w = np.r_[np.linspace(-62, -11, 60), np.linspace(-10.4, 10.4, 180), np.linspace(11, 62, 60)]; La.sierra(m["sierra"], an=w); return m
def recinto(obra):
    import pie; M = pie.arma(obra); return M
if __name__ == "__main__": M = dict(lago=lago, recinto=recinto)[sys.argv[2]](sys.argv[1]); guarda(f"{sys.argv[1]}/vuelo-{sys.argv[2]}.npz", M)
