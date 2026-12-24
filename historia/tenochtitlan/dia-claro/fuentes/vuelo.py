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
def parte(q, si):
    """Separa los triángulos marcados en una malla aparte."""
    o = []
    for w in (si, ~si): F = q["F"].astype(int)[w]; us, i = np.unique(F, return_inverse=True); p = {c: q[c][us] for c in ("V", "N", "M", "D", "P") if c in q}; p["F"] = i.reshape(-1, 3); o.append(p)
    return o
def recinto(obra):
    """El templo con todo su detalle. De lejos la escalinata es una rampa con los peldaños dibujados (visto.py dice de qué segundo a qué segundo se usa cada una): peldaños de menos de un píxel se ven como agujeros."""
    import pie; M = pie.arma(obra); M["cabezas"] = pie.pigmento(M["cabezas"]); q = M["templo"]; M["escalera"], M["templo"] = parte(q, q["D"][q["F"].astype(int)[:, 0], 0].round() == MAT["escalon"]); r = Malla("escalera_lejos"); n = T.NP_; t = np.linspace(0, n, 13)
    for sy in (-1, 1):
        y0, y1 = (T.YI + T.AL, T.YE - T.AL) if sy > 0 else (-T.YE + T.AL, -T.YI - T.AL); u = np.linspace(-y1, -y0, 5); P = np.stack([np.stack([np.full(5, T.XF + .04 + k * T.HUELLA), -u, np.full(5, T.ZP + k * T.PERALTE - .02)], -1) for k in t]); r.rejilla(P, "escalon", um=u, vm=t * (T.HUELLA + T.PERALTE), grado=.8, semilla=.5)
    M["escalera_lejos"] = r.cerrar(); return M
if __name__ == "__main__": M = dict(lago=lago, recinto=recinto)[sys.argv[2]](sys.argv[1]); guarda(f"{sys.argv[1]}/vuelo-{sys.argv[2]}.npz", M)
