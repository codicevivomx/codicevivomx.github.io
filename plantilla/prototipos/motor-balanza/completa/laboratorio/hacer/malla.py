# de junta.bin a lo que lee el horneador:  python3 malla.py carpeta
import sys, json, numpy as np
A = sys.argv[1]; b = open(f'{A}/junta.bin', 'rb').read(); J = json.load(open(f'{A}/junta.json')); nv, a, j, d = map(int, np.frombuffer(b[:16], np.int32)); o = 16
def r(n, t=np.float32):
    global o; x = np.frombuffer(b, t, n, o); o += n*4; return x
P = r(nv*3); N = r(nv*3); C = r(nv*3).reshape(-1, 3).copy(); M = r(nv).copy(); UV = r(nv*2).reshape(-1, 2); I = r(a+j+d, np.int32)
pr = J['prom']; C[M == 8] = pr['8'][:3]; C[(M == 9) | (M == 10)] = pr['9'][:3]; C[M == 11] = [.36, .43, .52]
for (x, y, w, h), k in [((1104, 516, 470, 252), 'Pesar'), ((1104, 780, 220, 76), 'Observar'), ((1104, 864, 300, 70), 'Calor'), ((1104, 942, 220, 76), 'Fuerzas'), ((1332, 780, 240, 70), 'Agua')]: C[(M == 6) & (UV[:, 0]*2048 > x-2) & (UV[:, 0]*2048 < x+w+2) & (UV[:, 1]*1024 > y-2) & (UV[:, 1]*1024 < y+h+2)] = pr[f'Cubierta de la mesa {k}'][:3]
te = np.zeros(nv, bool); te[np.unique(I[a+j:])] = True; Y = P.reshape(-1, 3); M[te & (M < 5) & (Y[:, 1] > 2.6) & (Y[:, 0] < 9.44)] = 3      # el techo, no la pared derecha
I = I.reshape(-1, 3); I = I[M[I[:, 0]] != 12].reshape(-1)      # los tapetes no tapan: así el piso guarda la luz que les toca
lin = lambda h: [((c/255+.055)/1.055)**2.4 if c > 10 else c/255/12.92 for c in (int(h[i:i+2], 16) for i in (1, 3, 5))]; L = []
for q in J['luces']:
    t, c, p = q['tipo'], np.array(lin(q['color']))*q['intensidad'], np.array(q['posicion'], float)
    if t == 'HemisphereLight': continue
    dr = np.array(q['apunta'], float)-p if 'apunta' in q else np.array([0, -1, 0.]); dr /= np.linalg.norm(dr); k = np.cos(np.radians(q.get('angulo', 0)))
    if t == 'DirectionalLight': L.append([0 if not L else 1, *c, *p, *-dr, 0, 0, 1])
    else: L.append([2 if t == 'SpotLight' else 3, *c, *p, *dr, q['alcance'], k, np.cos(np.radians(q.get('angulo', 0)*(1-q.get('orilla', 0))))+1e-4])
CIELO, TE = [float(x) for x in sys.argv[2].split(',')], [float(x) for x in sys.argv[3].split(',')]
ATLAS = {'piso': ([0, 0, 640, 542], [0, 0, 9.45], [2, 0, 8], [0, 1, 0]), 'fondo': ([0, 548, 640, 217], [0, 0, 9.45], [1, 3.2, -3.2], [0, 0, 1]), 'izq': ([646, 0, 217, 542], [1, 3.2, -3.2], [2, 0, 8], [1, 0, 0]), 'der': ([0, 771, 542, 217], [2, 0, 8], [1, 3.2, -3.2], [-1, 0, 0]), 'jardin': ([646, 548, 376, 470], [0, -14, 34], [2, -16, 42.5], [0, 1, 0])}
R = [[*u[2:], *s, *t, *n, 1 if k == 'jardin' else 0] for k, (u, s, t, n) in ATLAS.items()]
f = lambda x: np.asarray(x, np.float32).tobytes(); open(f'{A}/malla.bin', 'wb').write(np.array([nv, len(I), len(L), len(R)], np.int32).tobytes()+f(CIELO)+f(TE)+f(L)+f(P)+f(N)+f(C)+f(M)+I.tobytes()+f(R)); print(nv, len(I)//3, len(L), 'luces')
