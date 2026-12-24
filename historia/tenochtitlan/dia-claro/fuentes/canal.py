"""canal.py — escena de PRUEBA del módulo de agua en un canal angosto entre chinampas. No es un cuadro de entrega: sirve para revisar que el agua también funciona de cerca y con orillas a los lados.
  python canal.py <obra>       (Python de Blender)      deja <obra>/canal.npz;  se mira con  vista.py <obra> canal <salida.png>
Canal de 4 m de ancho (el de la maqueta); chinampas, plantas y árboles: formas supuestas."""
import sys; from base import *
import lago as C_
from entorno import ZI
C_.CAM = np.array([-900.0, 900.0]); C_.ADE = unit(np.array([1.0, .28])); C_.DER = np.array([C_.ADE[1], -C_.ADE[0]]); g = C_.g; P = C_.P; W = 2.0
def arma():
    m = {k: Malla(k) for k in ("tules", "canoa", "casas", "arboles", "hojas", "ribera", "fondo", "milpa")}; s = np.r_[np.linspace(-6, 40, 47), np.linspace(44, 150, 28)]
    for sg in (-1, 1):
        on = .10 * np.sin(s * .7 + sg) + .06 * np.sin(s * 1.9); F = lambda dx, z: np.stack([P(a, sg * (W + dx + o), z) for a, o in zip(s, on)]); capas = [F(-.55, -.75), F(-.12, -.05), F(-.02, .10), F(.05, .42), F(.35, .52), F(9, .55)]; Q = np.stack(capas); Q = Q[:, ::-1] if sg > 0 else Q
        gr = np.array([0, .45, .55, .9, 1, 1])[:, None] * np.ones(len(s)); M = m["ribera"]; M.rejilla(Q[:4], "lodo", grado=gr[:4], semilla=.3); M.rejilla(Q[3:], "tierra", grado=gr[3:], gasto=[[1], [.4], [0]] * np.ones(len(s)))
        for a in np.arange(-2, 60, .42): b = P(a, sg * (W - .10 + g.normal(0, .025) + np.interp(a, s, on)), -.75); tubo(M, np.array([b, b + [g.normal(0, .02), g.normal(0, .02), .75 + g.uniform(.22, .46)]]), g.uniform(.030, .048), "viga", 4, g.random())
        for a in np.arange(1.5, 130, 5.2): p = P(a + g.uniform(-.8, .8), sg * (W + .75)); C_.ahuejote(m["arboles"], m["hojas"], p[0], p[1], g.uniform(6, 10.5), g.random(), 900 if a < 14 else 300 if a < 40 else 90, z=ZI - .30)
        for a in np.arange(2, 34, .75):                                                        # milpa: cañas con hojas arqueadas
            for d in (2.4, 3.3, 4.2, 5.1):
                b = P(a + g.uniform(-.1, .1), sg * (W + d), .5); h = g.uniform(1.5, 2.1); sm = g.random(); tubo(m["milpa"], np.array([b, b + [.02, 0, h]]), [.016, .008], "tule", 3, sm)
                for j in range(7): w = j * 2.4 + sm * 6; f = np.linspace(0, 1, 5); L = g.uniform(.5, .8); z0 = h * (.18 + .11 * j); c = b + np.c_[np.cos(w) * L * f, np.sin(w) * L * f, z0 + .34 * f - .62 * f ** 2.4]; an = np.array([-np.sin(w), np.cos(w), 0]) * .036; r = np.clip((1 - f ** 2) * 1.2, .05, 1)[:, None]; m["milpa"].rejilla(np.stack([c - an * r, c + an * r], 1), "tule", um=[-1, 1], vm=f, grado=np.repeat((.45 + .5 * f)[:, None], 2, 1), semilla=sm)
    C_.tules(m["tules"], (7.2, -1.75), .7, .22, 60, 1.5); C_.tules(m["tules"], (11.5, 1.8), .9, .2, 60, 1.4); C_.canoa(m["canoa"], P(8.6, .95), np.degrees(np.arctan2(C_.ADE[1], C_.ADE[0])) + 4, s=.4)
    for a, l in ((62, 7), (78, -8), (96, 8)): p = P(a, l); C_.casa(m["casas"], p[0], p[1], 5, 7, 3, .4, 0, z=ZI)
    p = P(152, 0); C_.casa(m["casas"], p[0], p[1], 6, 16, 3.4, .6, 0, z=ZI)
    a = np.r_[np.linspace(-6, 60, 34), 90, 150]; X = np.stack([[P(q, l, -1.0 - .15 * np.cos(l)) for q in a] for l in np.linspace(W + .4, -W - .4, 6)]); m["fondo"].rejilla(X, "lodo", grado=.2); return m
if __name__ == "__main__": guarda(f"{sys.argv[1]}/canal.npz", arma())
