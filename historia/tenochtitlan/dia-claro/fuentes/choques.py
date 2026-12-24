"""choques.py — qué tan cerca pasa la cámara de cada cosa del vuelo.  python choques.py <obra>   (Python de Blender). Falla si algo queda a menos de 0.8 m."""
import sys; from base import *
import ruta as R
PARTES = ["vuelo-lago", "vuelo-recinto", "ciudad-orilla", "ciudad-centro", *(f"ciudad-traza{r}" for r in range(4)), *(f"ciudad-oriente{r}" for r in range(2))]
fin = R.CLAVES[-1][0]; n = int(fin * 50) + 1; T = np.linspace(0, fin, n); peor = []
for nom, O in (("horizontal", R.evalua(R.CLAVES, n)[1][:, :3]), ("celular", R.ruta(True, n)[1][:, :3])):
    i = np.argsort(O[:, 0])
    for f in PARTES:
        z = np.load(f"{sys.argv[1]}/{f}.npz")
        for k in sorted({q.split("/")[0] for q in z.files} - {"sierra"}):
            V = z[f"{k}/V"]; F = z[f"{k}/F"].astype(int); P = np.concatenate([V[F].mean(1), V, (V[F[:, 0]] + V[F[:, 1]]) / 2]); x = P[:, 0]; c = (x > O[:, 0].min() - 5) & (x < O[:, 0].max() + 5) & (np.abs(P[:, 1] - np.interp(x, O[i, 0], O[i, 1])) < 9) & (np.abs(P[:, 2] - np.interp(x, O[i, 0], O[i, 2])) < 9); P = P[c]      # el vuelo avanza siempre al oriente: basta mirar lo que está a la altura de cada x
            if not len(P): continue
            q = np.concatenate([np.linalg.norm(P[None] - o[:, None], axis=-1).min(1) for o in np.array_split(O, 40)]); peor.append((q.min(), T[q.argmin()], f"{f}/{k}", nom))
for d, t, q, nom in sorted(peor)[:10]: print(f"{d:5.2f} m a los {t:5.2f} s  {q} ({nom})")
assert min(p[0] for p in peor) > .8, "choque"; print("BIEN: nada a menos de 0.8 m")
