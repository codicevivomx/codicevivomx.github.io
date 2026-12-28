// @ts-nocheck
// Los huesos de la mano de los personajes: dónde nace cada dedo, cuánto mide y cómo se dobla. Las mismas cuentas con que se hizo la malla (mano-personaje.mjs, rama prototipos/c-manos).
const { sin, cos, hypot, PI } = Math, G = PI / 180;
const mas = (a, b, t = 1) => a.map((v, i) => v + b[i] * t), por = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const largo = (a) => hypot(...a), unidad = (a) => { const l = largo(a) || 1; return a.map((v) => v / l); };
const girar = (v, eje, a) => { const e = unidad(eje), c = cos(a), s = sin(a), k = cruz(e, v), d = por(e, v) * (1 - c); return v.map((x, i) => x * c + k[i] * s + e[i] * d); };
const HUESO = {
  indice: { base: [0.0345, 0.082, 0], largos: [0.030, 0.0205, 0.0125], r: 0.0109, abre: -12 },
  medio: { base: [0.0115, 0.0875, 0], largos: [0.033, 0.0225, 0.013], r: 0.0113, abre: -3 },
  anular: { base: [-0.0115, 0.084, 0], largos: [0.031, 0.021, 0.0125], r: 0.0108, abre: 6 },
  menique: { base: [-0.0335, 0.0745, 0], largos: [0.0235, 0.016, 0.0105], r: 0.0096, abre: 16 },
};
const PULGAR = { base: [0.030, 0.019, -0.006], largos: [0.038, 0.0265, 0.0145], r: 0.0132 }, PALMA = [0, 0, -1];
export const DEDOS = [...Object.keys(HUESO), "pulgar"];
export const radioDe = (n) => (n === "pulgar" ? PULGAR.r : HUESO[n].r);

function cadena(base, d0, n, largos, flex) {
  const k = unidad(cruz(d0, n)), pts = [base], dirs = []; let d = d0;
  largos.forEach((l, i) => { d = girar(d, k, flex[i] * G); dirs.push(d); pts.push(mas(pts[i], d, l)); });
  return { pts, dirs, k };
}
const dedo = (n, flex, abre) => cadena(HUESO[n].base, girar([0, 1, 0], [0, 0, 1], HUESO[n].abre * abre * G), PALMA, HUESO[n].largos, flex);
function pulgar([abd, f1, f2, f3, rueda = 0]) {          // abd lo cruza hacia la palma; rueda lo voltea para que la yema mire a la del índice
  const d0 = girar(unidad([0.80, 0.55, -0.20]), [0, 1, 0.3], abd * G), h = [-0.2, 0.25, -1];
  return cadena(PULGAR.base, d0, girar(unidad(mas(h, d0, -por(d0, h))), d0, rueda * G), PULGAR.largos, [f1, f2, f3]);
}
const dorso = (C, i) => cruz(C.dirs[i], unidad(mas(C.k, C.dirs[i], -por(C.k, C.dirs[i]))));
/** La yema: el punto de la piel con que se toca, y hacia dónde mira. */
export const yema = (C, n) => { const b = dorso(C, 2); return { p: mas(mas(C.pts[3], C.dirs[2], -0.001), b, -radioDe(n) * 0.93), n: b.map((v) => -v) }; };
export const armar = (P) => (P === null ? REPOSO : { ...Object.fromEntries(Object.keys(HUESO).map((n) => [n, dedo(n, P[n], P.abre ?? 0.35)])), pulgar: pulgar(P.pulgar || [20, 10, 12, 8]) });
const REPOSO = armar({ indice: [12, 20, 12], medio: [13, 22, 12], anular: [14, 22, 12], menique: [14, 20, 12], pulgar: [16, 8, 12, 8, 0], abre: 1 });
const marco = (C, i) => { const d = C.dirs[i], a = unidad(mas(C.k, d, -por(C.k, d))); return [d, a, cruz(d, a)]; };
function giro(C, R, i) {
  const A = marco(C, i), B = marco(R, i), m = [0, 1, 2].map((f) => [0, 1, 2].map((c) => A[0][f] * B[0][c] + A[1][f] * B[1][c] + A[2][f] * B[2][c])), t = m[0][0] + m[1][1] + m[2][2]; let q;
  if (t > 0) { const s = Math.sqrt(t + 1) * 2; q = [(m[2][1] - m[1][2]) / s, (m[0][2] - m[2][0]) / s, (m[1][0] - m[0][1]) / s, s / 4]; }
  else { const i0 = m[0][0] > m[1][1] && m[0][0] > m[2][2] ? 0 : m[1][1] > m[2][2] ? 1 : 2, j = (i0 + 1) % 3, k = (i0 + 2) % 3, s = Math.sqrt(1 + m[i0][i0] - m[j][j] - m[k][k]) * 2; q = [0, 0, 0, (m[k][j] - m[j][k]) / s]; q[i0] = s / 4; q[j] = (m[j][i0] + m[i0][j]) / s; q[k] = (m[k][i0] + m[i0][k]) / s; }
  return q.map((v) => +v.toFixed(5));
}
/** Los giros de cada hueso para llegar del reposo a una postura armada, en el sistema de la mano. */
export const giros = (M) => Object.fromEntries(DEDOS.flatMap((n) => [0, 1, 2].map((i) => [n + (i + 1), giro(M[n], REPOSO[n], i)])));
