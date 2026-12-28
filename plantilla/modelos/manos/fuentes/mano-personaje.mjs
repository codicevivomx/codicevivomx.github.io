// mano-personaje.mjs — la mano de los alumnos del salón: caricatura de cinco dedos, con su puño, su manga de ropa y su manga de bata.
//     node plantilla/modelos/manos/fuentes/mano-personaje.mjs   → manos/personaje.glb y manos/personaje-ligera.glb (equipos lentos) · --revisar solo hace las cuentas · --manga solo cambia la manga de la bata
// Mismos huesos y mismas posturas que mano2 (los nombres y qué hace cada dedo), con otras proporciones: por eso los ángulos y el
// pulgar se vuelven a resolver aquí, y los puntos de agarre (cv_<pose>) salen de ESTA mano. Se suma «hilo».
// Sistema de la mano (glTF): muñeca en el origen, dedos +Y, palma −Z, pulgar +X, en metros. Formato: docs/manos.md.
// Formas: volumen.mjs, el mismo de los alumnos. TEXCOORD_0 = (luz que le llega, cercanía a la yema); lo usa manos/personaje.js.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { elipsoide, esfera, tramo, caja, une, comun, quita, engorda, arruga, coloca, malla, limitar } from "../../../pagina/modelos/fuentes/volumen.mjs";
import { ponerMalla } from "../../kit-instrumentos/fuentes/cambiar-malla.mjs";

const { sin, cos, atan2, hypot, exp, abs, PI, max, min } = Math, G = PI / 180;
const mas = (a, b, t = 1) => a.map((v, i) => v + b[i] * t), por = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const largo = (a) => hypot(...a), unidad = (a) => { const l = largo(a) || 1; return a.map((v) => v / l); }, medio = (...p) => p[0].map((_, i) => p.reduce((s, q) => s + q[i], 0) / p.length);
const girar = (v, eje, a) => { const e = unidad(eje), c = cos(a), s = sin(a), k = cruz(e, v), d = por(e, v) * (1 - c); return v.map((x, i) => x * c + k[i] * s + e[i] * d); };
const suave = (a, b, x) => { const t = limitar((x - a) / (b - a)); return t * t * (3 - 2 * t); };

// ---------------------------------------------------------------- esqueleto: dónde nace cada dedo, cuánto mide y qué tan gordo es
const DEDOS = {
  indice: { base: [0.0345, 0.082, 0], largos: [0.030, 0.0205, 0.0125], r: 0.0109, abre: -12 },
  medio: { base: [0.0115, 0.0875, 0], largos: [0.033, 0.0225, 0.013], r: 0.0113, abre: -3 },
  anular: { base: [-0.0115, 0.084, 0], largos: [0.031, 0.021, 0.0125], r: 0.0108, abre: 6 },
  menique: { base: [-0.0335, 0.0745, 0], largos: [0.0235, 0.016, 0.0105], r: 0.0096, abre: 16 },
};
const PULGAR = { base: [0.030, 0.019, -0.006], largos: [0.038, 0.0265, 0.0145], r: 0.0132 }, PALMA = [0, 0, -1], NOMBRES = [...Object.keys(DEDOS), "pulgar"];
const radioDe = (n) => (n === "pulgar" ? PULGAR.r : DEDOS[n].r);

function cadena(base, d0, n, largos, flex) {
  const k = unidad(cruz(d0, n)), pts = [base], dirs = []; let d = d0;
  largos.forEach((l, i) => { d = girar(d, k, flex[i] * G); dirs.push(d); pts.push(mas(pts[i], d, l)); });
  return { pts, dirs, k };
}
const dedo = (n, flex, abre) => cadena(DEDOS[n].base, girar([0, 1, 0], [0, 0, 1], DEDOS[n].abre * abre * G), PALMA, DEDOS[n].largos, flex);
function pulgar([abd, f1, f2, f3, rueda = 0]) {          // abd lo cruza hacia la palma; rueda lo voltea para que la yema mire a la del índice
  const d0 = girar(unidad([0.80, 0.55, -0.20]), [0, 1, 0.3], abd * G), h = [-0.2, 0.25, -1];
  return cadena(PULGAR.base, d0, girar(unidad(mas(h, d0, -por(d0, h))), d0, rueda * G), PULGAR.largos, [f1, f2, f3]);
}
const dorso = (C, i) => cruz(C.dirs[i], unidad(mas(C.k, C.dirs[i], -por(C.k, C.dirs[i]))));
/** La yema: el punto de la piel con que se toca, y hacia dónde mira. */
const yema = (C, n) => { const b = dorso(C, 2); return { p: mas(mas(C.pts[3], C.dirs[2], -0.001), b, -radioDe(n) * 0.93), n: b.map((v) => -v) }; };
const armar = (P) => ({ ...Object.fromEntries(Object.keys(DEDOS).map((n) => [n, dedo(n, P[n], P.abre ?? 0.35)])), pulgar: pulgar(P.pulgar || [20, 10, 12, 8]) });

/** Busca el pulgar que deja su yema en «meta.p» mirando hacia «meta.n» (bajando por coordenadas, desde varios comienzos). */
function resolver(meta) {
  const lim = [[-50, 115], [-12, 60], [-8, 65], [-12, 62], [-75, 75]];
  const falta = (x) => { const y = yema(pulgar(x), "pulgar"); return largo(mas(y.p, meta.p, -1)) + (1 + por(y.n, mas([0, 0, 0], meta.n, -1))) * 0.006 + abs(x[4]) * 6e-6 + max(0, -x[2]) * 4e-5; };
  let mejor = null, e = 9;
  for (const ini of [[40, 20, 20, 15, 0], [70, 10, 30, 20, 20], [20, 25, 10, 10, -20], [90, 20, 30, 30, 30], [60, 30, 40, 30, -30]]) {
    let x = ini, ex = falta(x), paso = 12;
    while (paso > 0.15) { let hubo = false; for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const y = [...x]; y[i] = limitar(y[i] + s * paso, ...lim[i]); const ey = falta(y); if (ey < ex) { x = y; ex = ey; hubo = true; } } if (!hubo) paso /= 2; }
    if (ex < e) { mejor = x; e = ex; }
  }
  return { x: mejor, mm: largo(mas(yema(pulgar(mejor), "pulgar").p, meta.p, -1)) * 1000 };
}

// ---------------------------------------------------------------- posturas. El reposo de la malla es aparte: dedos abiertos, para que no se peguen
const REPOSO = armar({ indice: [12, 20, 12], medio: [13, 22, 12], anular: [14, 22, 12], menique: [14, 20, 12], pulgar: [16, 8, 12, 8, 0], abre: 1 });
const POSES = {
  base: { indice: [14, 20, 12], medio: [18, 24, 14], anular: [22, 28, 16], menique: [24, 28, 16], pulgar: [22, 10, 14, 10, 0], abre: 0.55 },
  recorrer: { indice: [16, 14, 8], medio: [18, 16, 8], anular: [66, 78, 38], menique: [70, 78, 38], abre: 0.2 },
  pellizcar: { indice: [50, 50, 22], medio: [44, 48, 24], anular: [42, 46, 24], menique: [36, 42, 22], abre: 0.45 },
  girar: { indice: [40, 46, 26], medio: [44, 48, 26], anular: [48, 50, 28], menique: [50, 50, 30], abre: 0.35 },
  apretar: { indice: [46, 54, 34], medio: [50, 56, 34], anular: [52, 58, 36], menique: [54, 58, 38], abre: 0.15 },
  aros: { indice: [22, 18, 10], medio: [50, 56, 26], anular: [56, 60, 30], menique: [62, 64, 34], abre: 0.3 },
  mango: { indice: [62, 78, 44], medio: [65, 80, 46], anular: [68, 82, 48], menique: [70, 82, 50], abre: 0.1 },
  cerillo: { indice: [47, 46, 22], medio: [51, 48, 24], anular: [66, 76, 40], menique: [68, 78, 42], abre: 0.15 },
  // el hilo cuelga entre las yemas del pulgar y del índice; los demás dedos se abren hacia el meñique, sin apretar
  hilo: { indice: [50, 46, 18], medio: [38, 40, 20], anular: [28, 32, 18], menique: [15, 24, 15], abre: 0.6 },
};
const agarres = {}, ejes = {}, errores = {};
const cierra = (n, meta) => { const r = resolver(meta); POSES[n].pulgar = r.x; errores[n] = r.mm; return armar(POSES[n]); };
const frente = (y, hueco, corre = [0, 0, 0]) => ({ p: mas(mas(y.p, y.n, hueco), corre), n: y.n });      // enfrente de una yema, dejando «hueco»
const entre = (...y) => ({ p: medio(...y.map((v) => v.p)), n: unidad(medio(...y.map((v) => v.n))) });
for (const [n, dedos, hueco] of [["pellizcar", ["indice"], 0.0004], ["girar", ["indice", "medio"], 0.024], ["apretar", ["indice", "medio"], 0.02], ["cerillo", ["indice", "medio"], 0.0022], ["hilo", ["indice"], 0.0002]]) {
  const A = armar(POSES[n]), y = entre(...dedos.map((d) => yema(A[d], d))), B = cierra(n, frente(y, hueco)), q = yema(B.pulgar, "pulgar");
  agarres[n] = medio(y.p, q.p); ejes[n] = unidad(mas(y.p, q.p, -1));
  if (n === "hilo") { const d = unidad(mas(A.indice.dirs[2], B.pulgar.dirs[2])); ejes.hilo = unidad(mas(d, y.n, -por(d, y.n))); }      // hacia dónde cuelga: a lo largo de las yemas
}
delete ejes.pellizcar; delete ejes.girar; delete ejes.apretar;      // esas se orientan con la muñeca, no con un eje
{ // señalar: el pulgar descansa sobre la palma, junto a los dedos doblados
  cierra("recorrer", { p: [0.004, 0.060, -0.030], n: [0, 0, -1] });
  const A = armar(POSES.recorrer); agarres.recorrer = medio(yema(A.indice, "indice").p, yema(A.medio, "medio").p); }
{ const A = armar(POSES.aros), y = yema(A.medio, "medio"), B = cierra("aros", { p: mas(y.p, [0.044, -0.008, 0]), n: [1, 0, 0] }), q = yema(B.pulgar, "pulgar"); agarres.aros = mas(medio(y.p, q.p), [0, 0, 0.008]); ejes.aros = unidad(mas(q.p, y.p, -1)); }
{ // el puño: el pulgar cierra por fuera de la falange de en medio del índice
  const A = armar(POSES.mango), b = dorso(A.indice, 1), B = cierra("mango", { p: mas(mas(A.indice.pts[1], A.indice.dirs[1], 0.012), b, radioDe("indice")), n: b });
  agarres.mango = mas(medio(...B.medio.pts), PALMA, 0.002); ejes.mango = unidad(mas(medio(B.indice.pts[1], B.indice.pts[2]), medio(B.menique.pts[1], B.menique.pts[2]), -1));
}
agarres.base = medio(yema(armar(POSES.base).indice, "indice").p, yema(armar(POSES.base).pulgar, "pulgar").p);

/** Giro que lleva cada hueso del reposo a la postura, en el sistema de la mano (cuaternión x, y, z, w). */
const marco = (C, i) => { const d = C.dirs[i], a = unidad(mas(C.k, d, -por(C.k, d))); return [d, a, cruz(d, a)]; };
function giro(C, R, i) {
  const A = marco(C, i), B = marco(R, i), m = [0, 1, 2].map((f) => [0, 1, 2].map((c) => A[0][f] * B[0][c] + A[1][f] * B[1][c] + A[2][f] * B[2][c])), t = m[0][0] + m[1][1] + m[2][2]; let q;
  if (t > 0) { const s = Math.sqrt(t + 1) * 2; q = [(m[2][1] - m[1][2]) / s, (m[0][2] - m[2][0]) / s, (m[1][0] - m[0][1]) / s, s / 4]; }
  else { const i0 = m[0][0] > m[1][1] && m[0][0] > m[2][2] ? 0 : m[1][1] > m[2][2] ? 1 : 2, j = (i0 + 1) % 3, k = (i0 + 2) % 3, s = Math.sqrt(1 + m[i0][i0] - m[j][j] - m[k][k]) * 2; q = [0, 0, 0, (m[k][j] - m[j][k]) / s]; q[i0] = s / 4; q[j] = (m[j][i0] + m[i0][j]) / s; q[k] = (m[k][i0] + m[i0][k]) / s; }
  return q.map((v) => +v.toFixed(5));
}
const poses = Object.fromEntries(Object.entries(POSES).map(([n, P]) => { const C = armar(P); return [n, Object.fromEntries(NOMBRES.flatMap((d) => [0, 1, 2].map((i) => [d + (i + 1), giro(C[d], REPOSO[d], i)])))]; }));

// ---------------------------------------------------------------- la piel
const MUN = 1.22, plano = (f) => (x, y, z) => f(x, y, z * MUN) * 0.9;      // la muñeca y las mangas son más anchas que gruesas
const palma = une(0.016,
  caja([0.0005, 0.047, 0.0005], [0.0445, 0.0415, 0.0168], 0.0162),
  tramo([0.031, 0.077, 0.0005], [-0.031, 0.070, 0], 0.0142, 0.0125),                  // el renglón de los nudillos
  elipsoide([0.0255, 0.031, -0.0095], [0.0195, 0.030, 0.0165]), elipsoide([-0.027, 0.032, -0.007], [0.0155, 0.033, 0.0145]),
  plano(tramo([0, -0.115, 0], [0, 0.012, 0], 0.0255, 0.0285)));
const forma = (n) => { const { pts: p, dirs: d } = REPOSO[n], r = radioDe(n), g = n === "pulgar";
  return une(0.005, tramo(mas(p[0], d[0], g ? -0.004 : -0.012), p[1], r * (g ? 1.12 : 1.03), r), tramo(p[1], p[2], r * 1.01, r * 0.96), tramo(p[2], p[3], r * 0.97, r * 1.0)); };
const cadaDedo = Object.fromEntries(NOMBRES.map((n) => [n, forma(n)])), cuatro = une(0.0012, ...Object.keys(DEDOS).map((n) => cadaDedo[n]));
const nudillos = une(0, ...Object.keys(DEDOS).map((n) => esfera(mas(DEDOS[n].base, [0, -0.001, 0.0052]), DEDOS[n].r * 0.98)));
// hoyuelos de la caricatura: se hunde tantito entre nudillo y nudillo, y un pliegue del lado de la palma en cada articulación
const pliegue = (x, y, z) => { let h = 0; for (const n of NOMBRES) { const C = REPOSO[n], r = radioDe(n); for (const j of [1, 2]) { const v = [x - C.pts[j][0], y - C.pts[j][1], z - C.pts[j][2]], t = por(v, unidad(mas(C.dirs[j - 1], C.dirs[j]))), b = dorso(C, j), lado = -por(v, b); if (abs(t) < 0.006 && largo(v) < r * 1.7) h -= 0.0009 * exp(-((t / 0.0013) ** 2)) * suave(r * 0.1, r * 0.7, lado); } } return h; };
const piel = arruga(une(0.013, une(0.007, palma, nudillos), cuatro, cadaDedo.pulgar), pliegue);
// la uña: una lámina redondeada sobre el dorso de la última falange
const una = (n) => { const C = REPOSO[n], r = radioDe(n), d = C.dirs[2], b = dorso(C, 2), a = cruz(b, d), c = mas(mas(C.pts[3], d, r * 0.18), b, r * 0.86);
  return comun(0.0008, engorda(cadaDedo[n], 0.0005), coloca((x, y, z) => caja([0, 0, 0], [r * 0.60, r * 0.72, r * 0.62], r * 0.42)(x, y, z), a, d, b, c)); };

// ---------------------------------------------------------------- el puño del suéter, su manga y la manga de la bata
const vuelta = (x, z) => atan2(x, z * MUN);
const puno = plano(comun(0.004, tramo([0, -0.02, 0], [0, -0.12, 0], 0.0305, 0.0325), (x, y) => y + 0.036));      // las rayas del resorte las pinta personaje.js
const infla = (x, y, z) => 0.0030 * sin(y * 125 + 1.6 * sin(vuelta(x, z) * 2 + 1)) * exp(-(((y + 0.105) / 0.04) ** 2)) + 0.0022 * sin(y * 70 + vuelta(x, z) * 2) * suave(-0.13, -0.19, y);
const mangaRopa = arruga(plano(une(0.012, elipsoide([0, -0.100, 0], [0.0415, 0.028, 0.0415]), tramo([0, -0.120, 0], [0, -0.36, 0], 0.0375, 0.0430))), infla);
const BOCA = -0.060, tubo = (r0, r1) => (x, y, z) => { const t = limitar((BOCA - y) / 0.29), m = hypot(x, z * MUN) - (r0 + (r1 - r0) * t); return max(m, y - BOCA) * 0.9; };
const doblez = (x, y, z) => (      // el dobladillo y su costura los pinta personaje.js
  0.0026 * sin(y * 74 + 2.4 * sin(vuelta(x, z) + 0.7)) + 0.0016 * sin(y * 128 - vuelta(x, z) * 2 + 2)) * suave(BOCA - 0.018, BOCA - 0.055, y);      // tela tiesa: pocos pliegues y anchos
const mangaBata = quita(0.0016, arruga(engorda(tubo(0.0420, 0.0480), -0.0014), doblez), (x, y, z) => { const m = hypot(x, z * MUN) - 0.0365; return max(m, BOCA - 0.026 - y) * 0.9; });
const boton = coloca((x, y, z) => une(0.0008, quita(0.0008, elipsoide([0, 0, 0], [0.0052, 0.0052, 0.0019]), elipsoide([0, 0, 0.0024], [0.0036, 0.0036, 0.0016])), esfera([0, 0, 0.0002], 0.0006))(x, y, z), [0, 1, 0], [0.9239, 0, -0.3827].map((v) => -v), [-0.3827, 0, 0.9239].map((v) => v), [-0.0150, BOCA - 0.0092, 0.0317]);

// La manga de la bata se teje a mano, por aros parejos (27 dic). Con «malla» salía de cubitos de 3.2 mm y al aligerarla la orilla quedaba rota y con picos sueltos: las dos rayas oscuras.
/** @param {number} vueltas puntos por aro @param {number} fino 1 en alta; más grande, menos aros */
function tejerManga(vueltas, fino) {
  const p = [], n = [], t = [], j = [], w = [], i = [], fuera = 0.0404, dentro = 0.0365, labio = (fuera - dentro) / 2, aros = [], sombra = une(0, mangaBata, puno);
  // de adentro hacia afuera: el fondo de la boca, la pared de adentro, el labio redondo y la tela hasta el codo
  aros.push([0.020, BOCA - 0.026], [dentro - 0.002, BOCA - 0.026], [dentro, BOCA - 0.023], [dentro, BOCA - 0.012]);
  const L = fino > 1 ? 4 : 7; for (let k = 0; k <= L; k++) { const a = PI - k / L * PI; aros.push([dentro + labio + labio * cos(a), BOCA - 0.0016 - labio + labio * sin(a)]); }
  for (let y = BOCA - 0.008; y > -0.35; y -= (y > -0.10 ? 0.004 : 0.0075) * fino) aros.push([null, y]); aros.push([null, -0.3507]);
  for (const [r0, y] of aros) for (let k = 0; k < vueltas; k++) { const a = k / vueltas * 2 * PI, x = sin(a), z = cos(a) / MUN; let r = r0 ?? 0.0404 + 0.0060 * limitar((BOCA - y) / 0.29); if (r0 === null) r += doblez(x * r, y, z * r) / 0.9; p.push(x * r, y, z * r); }
  for (let q = 0; q + 1 < aros.length; q++) for (let k = 0; k < vueltas; k++) { const a = q * vueltas + k, b = q * vueltas + (k + 1) % vueltas, c = a + vueltas, d = b + vueltas; i.push(a, c, b, b, c, d); }
  const N = new Float64Array(p.length); for (let q = 0; q < i.length; q += 3) { const [a, b, c] = [0, 1, 2].map((e) => p.slice(i[q + e] * 3, i[q + e] * 3 + 3)), m = cruz(mas(b, a, -1), mas(c, a, -1)); for (let e = 0; e < 3; e++) for (let o = 0; o < 3; o++) N[i[q + e] * 3 + o] += m[o]; }
  for (let v = 0; v < p.length; v += 3) { const m = unidad([N[v], N[v + 1], N[v + 2]]); n.push(...m); let ao = 0; for (const [h, q] of [[0.004, 0.3], [0.010, 0.4], [0.020, 0.3]]) ao += q * limitar(1 - sombra(p[v] + m[0] * h, p[v + 1] + m[1] * h, p[v + 2] + m[2] * h) / h); t.push(1 - limitar(ao), 0); j.push(INDICE.antebrazo, 0, 0, 0); w.push(255, 0, 0, 0); }
  return { p, n, i, t, j, w, huesos: HUESOS.map(([h]) => h) };
}

// ---------------------------------------------------------------- pesos: qué tanto sigue cada punto a cada hueso (la receta de mano2)
const HUESOS = [["palma", null, [0, 0, 0]], ["antebrazo", "palma", [0, -0.022, 0]], ...NOMBRES.flatMap((n) => [0, 1, 2].map((i) => [n + (i + 1), i ? n + i : "palma", REPOSO[n].pts[i]]))];
const INDICE = Object.fromEntries(HUESOS.map(([n], i) => [n, i]));
function pesos(x, y, z) {
  const c = [x, y, z], dist = {}, suyo = {};
  for (const n of NOMBRES) {
    const { pts } = REPOSO[n], r0 = radioDe(n), L = [0]; for (let i = 0; i < 3; i++) L.push(L[i] + largo(mas(pts[i + 1], pts[i], -1)));
    let m = 1e9, s = 0; for (let i = 0; i < 3; i++) { const g = mas(pts[i + 1], pts[i], -1), l = largo(g); let t = por(mas(c, pts[i], -1), g) / (l * l); t = max(i ? 0 : -9, min(1, t)); const d = largo(mas(c, mas(pts[i], g, t), -1)); if (d < m) { m = d; s = L[i] + t * l; } }
    const w0 = n === "pulgar" ? 0.022 : 0.0085, w = 0.0062, h0 = suave(-w0, w0, s), h1 = suave(L[1] - w, L[1] + w, s), h2 = suave(L[2] - w, L[2] + w, s), rf = 1 - suave((n === "pulgar" ? 1.6 : 1.2) * r0, (n === "pulgar" ? 2.4 : 1.8) * r0, m);
    dist[n] = m / r0; suyo[n] = [[n + 1, (h0 - h1) * rf], [n + 2, (h1 - h2) * rf], [n + 3, h2 * rf]];
  }
  const cerca = min(...Object.values(dist)), T = {}; let suma = 0;
  for (const n of NOMBRES) { const f = exp(-(((dist[n] - cerca) / 0.16) ** 2)); if (f < 0.05) continue; suma += f; for (const [h, v] of suyo[n]) T[h] = (T[h] || 0) + v * f; }
  let resto = 1; for (const h in T) { T[h] /= suma; resto -= T[h]; }
  const a = suave(-0.006, -0.040, y); T.palma = resto * (1 - a); T.antebrazo = resto * a;
  const w = Object.entries(T).filter(([, v]) => v > 1e-3).sort((p, q) => q[1] - p[1]).slice(0, 4), s = w.reduce((p, q) => p + q[1], 0); return w.map(([h, v]) => [INDICE[h], v / s]);
}
const delBrazo = () => [[INDICE.antebrazo, 1]];
const cercaYema = (x, y, z) => max(...NOMBRES.map((n) => { const { pts, dirs } = REPOSO[n], r = radioDe(n), t = por(mas([x, y, z], pts[2], -1), dirs[2]), d = largo(mas([x, y, z], pts[3], -1)); return d < r * 2.4 ? suave(-r * 0.35, r * 0.75, t) : 0; }));

// ---------------------------------------------------------------- malla de cada pieza: [nombre, forma, caja, lado del cuadro, color de fábrica, pesos, contra qué se mide su sombra]
const alrededor = (n, m = 0.004) => { const p = REPOSO[n].pts[3], r = radioDe(n) + m; return [p.map((v) => v - r * 1.5), p.map((v) => v + r * 1.5)]; };
const conPuno = une(0, piel, puno), PIEZAS = [
  ["mano", piel, [[-0.075, -0.075, -0.075], [0.115, 0.172, 0.035]], 0.0017, "C98A5E", pesos, une(0, piel, puno)],
  ...NOMBRES.map((n) => ["unas", una(n), alrededor(n), 0.0011, "EFC2A4", pesos, piel]),
  ["puno", puno, [[-0.045, -0.112, -0.042], [0.045, -0.024, 0.042]], 0.0024, "D99518", delBrazo, conPuno],
  ["manga_ropa", mangaRopa, [[-0.066, -0.372, -0.058], [0.066, -0.062, 0.058]], 0.0040, "F2B632", delBrazo, une(0, mangaRopa, puno)],
  ["manga_bata", mangaBata, [[-0.072, -0.352, -0.062], [0.072, BOCA + 0.008, 0.062]], 0.0032, "F4F7FB", delBrazo, une(0, mangaBata, puno)],
  ["boton", boton, [[-0.030, BOCA - 0.021, 0.022], [0.000, BOCA + 0.003, 0.041]], 0.0010, "C9D4E2", delBrazo, une(0, mangaBata, boton)],
];
function construir() {
  const M = {};
  for (const [nombre, f, k, paso, color, w, todo] of PIEZAS) {
    const m = malla(f, k, paso), A = (M[nombre] ||= { p: [], n: [], t: [], j: [], w: [], i: [], color }), b = A.p.length / 3;
    for (const v of m.i) A.i.push(b + v);
    for (let v = 0; v < m.p.length; v += 3) {
      const [x, y, z] = m.p.slice(v, v + 3), [a, c, d] = m.n.slice(v, v + 3); A.p.push(x, y, z); A.n.push(a, c, d);
      let ao = 0; for (const [h, q] of [[0.004, 0.3], [0.010, 0.4], [0.020, 0.3]]) ao += q * limitar(1 - todo(x + a * h, y + c * h, z + d * h) / h);
      A.t.push(1 - limitar(ao), nombre === "unas" ? 1 : nombre === "mano" ? cercaYema(x, y, z) : 0);
      const s = w(x, y, z); while (s.length < 4) s.push([0, 0]); const u = s.map(([, e]) => Math.round(e * 255)); u[0] += 255 - u.reduce((e, g) => e + g, 0); A.j.push(...s.map(([i]) => i)); A.w.push(...u);
    }
  }
  return M;
}
function escribir(ruta, M) {
  const trozos = [], vistas = [], acc = []; let n = 0;
  const mete = (arr, comp, tipo, objetivo, norma, lim) => {
    const b = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength), k = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 }[tipo]; vistas.push({ buffer: 0, byteOffset: n, byteLength: b.length, ...(objetivo ? { target: objetivo } : {}) });
    const a = { bufferView: vistas.length - 1, componentType: comp, count: arr.length / k, type: tipo, ...(norma ? { normalized: true } : {}) };
    if (lim) { a.min = [9, 9, 9]; a.max = [-9, -9, -9]; for (let i = 0; i < arr.length; i++) { a.min[i % 3] = min(a.min[i % 3], arr[i]); a.max[i % 3] = max(a.max[i % 3], arr[i]); } }
    acc.push(a); trozos.push(b); n += b.length; const r = (4 - n % 4) % 4; if (r) { trozos.push(Buffer.alloc(r)); n += r; } return acc.length - 1; };
  const de = Object.fromEntries(HUESOS.map(([h, , p]) => [h, p])), nodos = HUESOS.map(([h, padre, p]) => ({ name: h, translation: padre ? p.map((v, i) => v - de[padre][i]) : p }));
  HUESOS.forEach(([, padre], i) => { if (padre) (nodos[INDICE[padre]].children ||= []).push(i); });
  const ibm = mete(new Float32Array(HUESOS.flatMap(([, , p]) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -p[0], -p[1], -p[2], 1])), 5126, "MAT4"), L = Object.entries(M), lin = (c) => { const v = parseInt(c, 16) / 255; return +(v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).toFixed(4); };
  const meshes = L.map(([nombre, A], i) => ({ name: nombre, primitives: [{ material: i, indices: mete(new Uint32Array(A.i), 5125, "SCALAR", 34963), attributes: { POSITION: mete(new Float32Array(A.p), 5126, "VEC3", 34962, false, true), NORMAL: mete(new Float32Array(A.n), 5126, "VEC3", 34962), TEXCOORD_0: mete(new Float32Array(A.t), 5126, "VEC2", 34962), JOINTS_0: mete(new Uint8Array(A.j), 5121, "VEC4", 34962), WEIGHTS_0: mete(new Uint8Array(A.w), 5121, "VEC4", 34962, true) } }] }));
  const red = (v) => v.map((x) => +x.toFixed(5)), extras = { poses, ...Object.fromEntries(Object.entries(agarres).map(([k, v]) => [`cv_${k}`, red(v)])), ...Object.fromEntries(Object.entries(ejes).map(([k, v]) => [`cv_${k}_eje`, red(v)])) };
  const b = nodos.length; meshes.forEach((m, i) => nodos.push({ name: m.name, mesh: i, skin: 0, ...(m.name === "mano" ? { extras } : {}) }));
  const json = { asset: { version: "2.0", generator: "mano-personaje.mjs" }, scene: 0, scenes: [{ nodes: [0, ...meshes.map((_, i) => b + i)] }], nodes: nodos, meshes, skins: [{ joints: HUESOS.map((_, i) => i), inverseBindMatrices: ibm, skeleton: 0 }],
    materials: L.map(([nombre, A]) => ({ name: nombre, pbrMetallicRoughness: { baseColorFactor: [lin(A.color.slice(0, 2)), lin(A.color.slice(2, 4)), lin(A.color.slice(4)), 1], metallicFactor: 0, roughnessFactor: 0.8 } })), accessors: acc, bufferViews: vistas, buffers: [{ byteLength: n }] };
  let j = Buffer.from(JSON.stringify(json)); j = Buffer.concat([j, Buffer.alloc((4 - j.length % 4) % 4, 32)]); const bin = Buffer.concat(trozos), cab = (x, y) => { const c = Buffer.alloc(8); c.writeUInt32LE(x, 0); c.writeUInt32LE(y, 4); return c; }, ini = Buffer.alloc(12);
  ini.writeUInt32LE(0x46546c67, 0); ini.writeUInt32LE(2, 4); ini.writeUInt32LE(28 + j.length + bin.length, 8); writeFileSync(ruta, Buffer.concat([ini, cab(j.length, 0x4e4f534a), j, cab(bin.length, 0x004e4942), bin]));
}

// ---------------------------------------------------------------- revisión: las yemas llegan, y nada se enchueca
let mal = 0; for (const [n, mm] of Object.entries(errores)) { const bien = mm < ({ aros: 6, mango: 4, recorrer: 8 }[n] || 2); if (!bien) mal++; console.log(bien ? "ok " : "MAL", `pulgar en «${n}»: a ${mm.toFixed(2)} mm de su lugar`); }
{ const d = por(ejes.hilo, PALMA); if (d < 0.6) mal++; console.log(d >= 0.6 ? "ok " : "MAL", `el hilo cuelga hacia la palma (${d.toFixed(2)})`); }
for (const [n, t] of Object.entries(poses)) for (const [h, q] of Object.entries(t)) if (abs(hypot(...q) - 1) > 1e-3) { mal++; console.log("MAL", n, h, "giro sin medida 1"); }
if (process.argv.includes("--revisar")) process.exit(mal ? 1 : 0);
const NIVELES = [["personaje", 0.32, 56, 1], ["personaje-ligera", 0.09, 28, 2]], mangas = async () => { for (const [n, , v, f] of NIVELES) console.log(await ponerMalla(new URL(`../../../interactivos/manos/${n}.glb`, import.meta.url), "manga_bata", tejerManga(v, f))); };
if (process.argv.includes("--manga")) { await mangas(); process.exit(mal ? 1 : 0); }
const M = construir(); for (const [n, A] of Object.entries(M)) console.log(n, A.p.length / 3, "vértices", A.i.length / 3, "triángulos");
const grande = join(mkdtempSync(join(tmpdir(), "mano-")), "personaje.glb"); escribir(grande, M);
// -vpf y -vtf: la pintura lee la posición y la luz tal cual. -kn -ke: los nombres de los huesos y las posturas
for (const [nombre, si] of NIVELES) {
  const salida = fileURLToPath(new URL(`../../../interactivos/manos/${nombre}.glb`, import.meta.url));
  execFileSync(`npx --yes gltfpack@1.3.0 -i "${grande}" -o "${salida}" -si ${si} -cc -kn -km -ke -kv -vpf -vtf`, { shell: true, stdio: "inherit" });
  console.log("listo", salida, (statSync(salida).size / 1024).toFixed(0), "KB");
}
await mangas(); process.exitCode = mal ? 1 : 0;
