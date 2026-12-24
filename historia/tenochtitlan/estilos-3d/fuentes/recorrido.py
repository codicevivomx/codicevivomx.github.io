"""recorrido.py — el vuelo de 30 s: claves a mano, suavizadas para que la cámara tenga peso. Escribe ../recorrido.json (10 muestras por segundo).

Cada clave: segundo, posición, punto que mira, campo vertical en 16:9 y en celular (vertical). Marco del templo, metros."""
import json, pathlib, sys, numpy as np
CLAVES = [   # …, y al final el punto que mira en celular (si cambia)
    (0.0, (-254, 12, 23), (-20, -2, 20.5), 30, 50, (-20, 1, 21)), (5.0, (-207, 47, 38), (-18, -1, 20.5), 34, 52, (-18, 2, 21)), (10.0, (-151, 80, 42), (-20, 0, 19), 42, 58, None),
    (14.5, (-104, 81, 25), (-24, 2, 18), 52, 66, None), (18.0, (-79, 62, 9.0), (-28, 5, 17), 58, 74, None), (21.0, (-68.5, 43, 2.4), (-38, 10, 14), 60, 76, None),
    (23.6, (-63.2, 29.5, 1.62), (-48, 16, 6.6), 58, 74, None), (25.8, (-59.4, 20.4, 1.85), (-49.6, 15.7, 2.9), 56, 72, (-49.8, 16.2, 2.9)), (28.0, (-57.2, 16.4, 2.62), (-46.5, 14.4, 3.7), 62, 78, (-47, 16.2, 4.2)), (30.0, (-57.1, 14.5, 2.70), (-38, 12.0, 7.3), 67, 82, (-37, 15.2, 8.3))]
def evalua(n=301):
    K = np.array([[t, *p, *m, a, b, *(q or m)] for t, p, m, a, b, q in CLAVES]); t = K[:, 0]; Y = K[:, 1:]; T = np.linspace(0, 30, n)
    d = np.zeros_like(Y); h = np.diff(t)[:, None]; s = np.diff(Y, axis=0) / h; d[1:-1] = (s[:-1] * h[1:] + s[1:] * h[:-1]) / (h[1:] + h[:-1]); d[0] = s[0] * .35; d[-1] = 0
    f = np.linspace(0, 30, 3001); i = np.clip(np.searchsorted(t, f, "right") - 1, 0, len(t) - 2); u = ((f - t[i]) / np.diff(t)[i])[:, None]; H = h[i]
    V = Y[i] * (1 + 2 * u) * (1 - u) ** 2 + d[i] * H * u * (1 - u) ** 2 + Y[i + 1] * u * u * (3 - 2 * u) + d[i + 1] * H * u * u * (u - 1)
    # inercia: promedio de campana de 0.55 s; en los extremos arranca y llega despacio
    g = np.exp(-.5 * (np.arange(-220, 221) / 55) ** 2); g /= g.sum(); W = np.concatenate([np.repeat(V[:1], 220, 0), V, np.repeat(V[-1:], 220, 0)]); V = np.stack([np.convolve(W[:, k], g, "valid") for k in range(V.shape[1])], -1)
    return T, V[np.round(T * 100).astype(int)]
if __name__ == "__main__":
    T, V = evalua(); o = pathlib.Path(__file__).resolve().parent.parent / "recorrido.json"
    o.write_text(json.dumps(dict(nota="Generado por fuentes/recorrido.py. Marco del templo: x al oriente, y al norte, z arriba. Cada muestra: posición, punto que mira, campo 16:9, campo celular y punto que mira en celular.", paso=.1, muestras=[[round(float(q), 3) for q in v] for v in V]), ensure_ascii=False, separators=(",", ":")) + "\n", "utf8")
    v = np.linalg.norm(np.diff(V[:, :3], axis=0), axis=1) * 10; m = V[:, 3:6] - V[:, :3]; m /= np.linalg.norm(m, axis=1, keepdims=True); w = np.degrees(np.arccos(np.clip((m[1:] * m[:-1]).sum(1), -1, 1))) * 10
    print("rapidez máx", v.max().round(1), "m/s; giro máx", w.max().round(1), "°/s; en", np.argmax(w) / 10, "s; última muestra", V[-1].round(2)); print("rapidez cada 3 s", v[::30].round(1), "giro", w[::30].round(1))
