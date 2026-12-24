"""ruta.py — el vuelo de «Día claro»: une el cuadro del lago con el del pie en una sola toma. Claves a mano, suavizadas para que la cámara tenga peso.
  python ruta.py        (Python de Blender)      escribe ../ruta.json (10 muestras por segundo) e imprime rapidez y giro
Cada clave: segundo, ojo, punto que mira, campo vertical en horizontal, campo a lo ancho en vertical y altura del horizonte en cada uno. Marco del templo, metros; el agua está en z = −1.3."""
import json, sys; from base import *
from entorno import L
a_ = np.radians(304.0); CAM = L(np.array([np.sin(a_), np.cos(a_)]) * 2050.0); ADE = unit(-CAM); DER = np.array([ADE[1], -ADE[0]])      # el mismo punto de vista del cuadro del lago
YC, BOCA, PUENTE = 700.0, -1322.0, -1128.0                       # canal por donde entra el vuelo: renglón de la traza, boca en la orilla y puente de vigas donde empieza a subir (supuestos)
def canal_y(x): x = np.asarray(x, float); return YC + 4.5 * np.sin((x + 1322) / 62.0) * np.clip((x + 1345) / 60, 0, 1) * np.clip((-980 - x) / 90, 0, 1)      # serpentea un poco cerca de la orilla
def Q(d, l, z): return (*(CAM + ADE * d + DER * l), z)
def K(x, l, z): return (x, float(canal_y(x)) + l, z)
def al(p, dz=0): return (p[0], p[1], p[2] + dz)
FIN = np.array([-60.9, 22.2, 2.0]); FM = unit(np.array([.96, .075, .262]))
CLAVES = [  # segundo, ojo, mira, campo v (horizontal), campo h (vertical), horizonte (horizontal, vertical)
    (0.0, Q(0, 0, .60), Q(500, 0, .60), 9.0, 10.4, .42, .42),
    (2.0, Q(9, 1.0, .52), Q(420, 1, .55), 14, 14, .43, .43),
    (4.0, Q(31, 4.5, .34), Q(125, 1.5, .10), 27, 24, .46, .45),
    (5.2, Q(62, 3.6, .42), Q(260, 0, 1.0), 26, 24, .46, .45),
    (7.0, Q(208, 1, 2.6), (-1290, 703, 2.6), 26, 24, .47, .47),
    (8.8, Q(400, -4, 3.6), (-1250, 700, 1.8), 36, 32, .49, .49),
    (10.2, (-1356, 713, 2.2), K(-1262, 0, 1.1), 50, 43, .5, .5),
    (11.6, K(-1302, 0, 1.05), K(-1235, 0, 1.0), 55, 47, .5, .5),
    (13.4, K(-1243, 0, .85), K(-1172, 0, 1.2), 56, 48, .5, .5),
    (15.2, K(-1182, 0, 1.2), K(-1100, 0, 3.4), 56, 48, .5, .5),
    (16.6, K(-1132, 0, 5.2), K(-1010, -6, 9.0), 55, 48, .5, .5),
    (18.0, K(-1056, -4, 18), (-700, 470, 12), 50, 44, .5, .5),
    (19.6, (-888, 606, 32), (-300, 170, 16), 39, 36, .49, .5),
    (21.2, (-600, 418, 44), (-80, 26, 12), 37, 35, .49, .5),
    (22.7, (-368, 264, 57), (-58, 10, 5), 44, 40, .5, .5),
    (24.0, (-206, 142, 36), (-38, 5, 13), 52, 46, .5, .52),
    (25.2, (-111, 67, 11), (-34, 11, 14.5), 59, 49, .515, .58),
    (26.2, tuple(FIN), tuple(FIN + FM * 40), 64, 50, .525, .63),
    (27.2, tuple(FIN), tuple(FIN + FM * 40), 64, 50, .525, .63)]
CEL_ = ((-60.6, 22.9, 2.3), unit(np.array([.90, -.03, .36])) * 40); CEL = {26.2: CEL_, 27.2: CEL_}      # en celular el último cuadro tiene su propio encuadre
def evalua(claves, n=None, pierna=.50):
    A = np.array([[k[0], *k[1], *k[2], *k[3:]] for k in claves]); t, Y = A[:, 0], A[:, 1:]; fin = t[-1]; n = n or int(round(fin * 10)) + 1; h = np.diff(t)[:, None]; s = np.diff(Y, axis=0) / h; d = np.zeros_like(Y); d[1:-1] = (s[:-1] * h[1:] + s[1:] * h[:-1]) / (h[1:] + h[:-1]); d[0] = s[0] * .25; d[-2:] = 0      # llega y se queda quieta
    f = np.linspace(0, fin, int(fin * 100) + 1); i = np.clip(np.searchsorted(t, f, "right") - 1, 0, len(t) - 2); u = ((f - t[i]) / np.diff(t)[i])[:, None]; H = h[i]
    V = Y[i] * (1 + 2 * u) * (1 - u) ** 2 + d[i] * H * u * (1 - u) ** 2 + Y[i + 1] * u * u * (3 - 2 * u) + d[i + 1] * H * u * u * (u - 1); r = int(pierna * 400); g = np.exp(-.5 * (np.arange(-r, r + 1) / (pierna * 100)) ** 2); g /= g.sum()
    W = np.concatenate([np.repeat(V[:1], r, 0), V, np.repeat(V[-1:], r, 0)]); V = np.stack([np.convolve(W[:, k], g, "valid") for k in range(V.shape[1])], -1); T = np.linspace(0, fin, n); return T, V[np.round(T * 100).astype(int)]
def ruta(alto=False, n=None):
    c = [(*k[:1], CEL[k[0]][0], tuple(np.array(CEL[k[0]][0]) + CEL[k[0]][1]), *k[3:]) if alto and k[0] in CEL else k for k in CLAVES]; T, V = evalua(c, n); u = np.clip(T / 3.4, 0, 1); return T, np.c_[V, (-.125 if alto else 0) * (1 - u * u * (3 - 2 * u))]      # el primer cuadro en celular va corrido a un lado; se endereza mientras avanza
# Zonas de sombra: (segundo, cuatro parejas «metros adelante, radio»; un punto fijo se escribe (x, y, z, radio))
TEM, PIE_ = (-60, 0, 20, 112), ((-57, 27, 1.5, 7), (-48, 18, 4, 26), (-20, 5, 15, 75), (60, 0, 5, 620))
ZONAS = [(0, (40, 14), (930, 262), TEM, (1500, 1250)), (2, (31, 14), (921, 262), TEM, (1500, 1250)), (4, (12, 14), (899, 262), TEM, (1500, 1250)), (5.4, (22, 26), (860, 262), TEM, (1500, 1250)), (7, (30, 36), (700, 262), TEM, (1300, 1250)), (8.8, (45, 46), (470, 240), TEM, (900, 1100)),
    (10.2, (20, 24), (85, 90), (330, 330), (900, 1000)), (11.6, (9, 13), (50, 56), (240, 250), (800, 900)), (15.2, (10, 14), (55, 60), (240, 250), (800, 900)), (16.6, (22, 27), (100, 105), (330, 340), (900, 1000)), (18, (48, 52), (170, 175), (480, 470), (1000, 1100)), (19.6, (90, 90), (270, 260), (620, 560), (900, 1100)),
    (21.2, (120, 115), (330, 270), (580, 520), (700, 1000)), (22.7, (110, 105), (300, 240), (420, 400), (500, 800)), (24, (62, 62), (-20, 5, 15, 105), (200, 260), (300, 700)), (25.2, (26, 32), (-20, 5, 15, 85), (110, 200), (200, 640)), (26.2, *PIE_), (27.2, *PIE_)]
def zonas(T, V):
    """Centro y radio de cada zona en cada muestra: lo cercano lleva más detalle. Entre claves se pasa despacio de una a otra."""
    f = unit((V[:, 3:6] - V[:, :3]) * [1, 1, 0]); o = []
    for i in range(4):
        P = []
        for k in ZONAS: q = k[i + 1]; e = np.array([np.interp(k[0], T, V[:, c]) for c in range(3)]); a = np.array([np.interp(k[0], T, f[:, c]) for c in range(3)]); P.append([*(q[:3] if len(q) == 4 else (*(e + a * q[0])[:2], 1.5)), np.log(q[-1])])
        P = np.array(P); q = np.stack([np.interp(T, [k[0] for k in ZONAS], P[:, c]) for c in range(4)], -1); q[:, 3] = np.exp(q[:, 3]); o.append(q)
    return np.stack(o, 1)
if __name__ == "__main__":
    T, V = ruta(); _, C = ruta(True); (DIA / "ruta.json").write_text(json.dumps(dict(nota="Generado por fuentes/ruta.py. Cada muestra: ojo (3), punto que mira (3), campo vertical en horizontal, campo a lo ancho en vertical, horizonte en horizontal y en vertical, y corrimiento del cuadro a lo ancho. zonas: centro (3) y radio de las cuatro zonas de sombra.", paso=.1, ancho=[[round(float(q), 3) for q in v] for v in V], alto=[[round(float(q), 3) for q in v] for v in C], zonas=[[[round(float(x), 2) for x in q] for q in z] for z in zonas(T, V)]), ensure_ascii=False, separators=(",", ":")) + "\n", "utf8")
    v = np.linalg.norm(np.gradient(V[:, :3], axis=0), axis=1) * 10; m = unit(V[:, 3:6] - V[:, :3]); w = np.r_[0, np.degrees(np.arccos(np.clip((m[1:] * m[:-1]).sum(1), -1, 1))) * 10]; ac = np.gradient(v) * 10; print("dura", T[-1], "s · largo", round(v.sum() / 10), "m · rapidez máx", v.max().round(1), "· giro máx", w.max().round(1), "°/s en", T[w.argmax()].round(1), "s · acel. máx", np.abs(ac).max().round(1))
    for i in range(0, len(T), 10): print(f"{T[i]:5.1f} s  ojo {V[i, 0]:8.1f} {V[i, 1]:7.1f} {V[i, 2]:6.2f}  {v[i]:6.1f} m/s  giro {w[i]:5.1f} °/s  campo {V[i, 6]:4.1f}")
