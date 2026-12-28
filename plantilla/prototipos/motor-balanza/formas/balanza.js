// La balanza granataria con detalle. Mismas medidas, mismos nodos y mismos pivotes que balanza-deluxe.glb (medidos parte por parte): lo que cambia es la forma
// —orillas redondas, cepillado, tornillos, moleteado, cuchillas, plato con orilla rolada— y de qué está hecho cada quien. Los números y las rayas grabadas SON los del modelo.
import * as THREE from "three";
import * as U from "./utiles.js";
import { moneda, vidrioDeReloj, botella, piedra } from "./muestras.js";

export const NODOS = { balanza_base: [null, [0, 0, 0]], balanza_brazo: [null, [-0.065, 0.098, 0]], balanza_fiel: ["balanza_brazo", [0.2715, 0.01, 0.0275]], balanza_jinete_10g: ["balanza_brazo", [0.035, 0.008578, 0.017606]], balanza_jinete_100g: ["balanza_brazo", [0.035, 0.028578, -0.018394]], balanza_jinete_500g: ["balanza_brazo", [0.035, 0.018578, -0.000394]], balanza_tornillo_cero: ["balanza_brazo", [-0.118, 0.01, 0]], balanza_soporte_platillo: [null, [-0.14, 0.118, 0]], balanza_platillo: ["balanza_soporte_platillo", [0, 0.0398, 0]] };
/** en el mundo, dónde está cada nodo en reposo */
export const enMundo = (n) => { const p = [0, 0, 0]; for (let q = n; q; q = NODOS[q][0]) NODOS[q][1].forEach((v, i) => { p[i] += v; }); return p; };
const LARGO = 0.18;      // de 0 al máximo, igual en los tres brazos
export const corre = { balanza_jinete_10g: (g) => g / 10 * LARGO, balanza_jinete_100g: (g) => g / 100 * LARGO, balanza_jinete_500g: (g) => g / 500 * LARGO };

/** Los grabados del modelo real (números, rayas, flechas, letrero), en coordenadas del mundo. Los saca pruebas/sacar-grabados.mjs de balanza-deluxe.glb: así la
 * página no baja el modelo ni el lector de .glb */
/** Los números de los tres brazos medían 2.2 mm y en un celular no se leían: crecen hacia abajo, donde la regla está vacía, y sus rayas engordan. Ninguna raya
    cambia de lugar ni de largo. Las reglas están inclinadas 20°: «arriba» es a lo largo de ellas */
function legible(a, ix) {
  const n = a.length / 3, mas = [], pa = Array.from({ length: n }, (_, i) => i), de = (i) => { while (pa[i] !== i) i = pa[i] = pa[pa[i]]; return i; }, U0 = [0, Math.cos(Math.PI / 9), -Math.sin(Math.PI / 9)], alto = (i) => a[i * 3 + 1] * U0[1] + a[i * 3 + 2] * U0[2];
  for (let i = 0; i < ix.length; i += 3) { pa[de(ix[i])] = de(ix[i + 1]); pa[de(ix[i + 1])] = de(ix[i + 2]); }
  const P = new Map(); for (let i = 0; i < n; i++) { const r = de(i), v = alto(i), q = P.get(r) ?? P.set(r, { L: [], x0: 9, x1: -9, v0: 9, v1: -9 }).get(r); q.L.push(i); q.x0 = Math.min(q.x0, a[i * 3]); q.x1 = Math.max(q.x1, a[i * 3]); q.v0 = Math.min(q.v0, v); q.v1 = Math.max(q.v1, v); }
  for (const [y, z, crece] of [[.100, .020, 1.5], [.110, .002, 1.28], [.120, -.016, 1.45]]) {
    const c = y * U0[1] + z * U0[2], mias = [...P.values()].filter((q) => Math.abs((q.v0 + q.v1) / 2 - c) < .0065), raya = (q) => (q.v0 + q.v1) / 2 > c - .0025;
    for (const q of mias.filter(raya)) { const m = (q.x0 + q.x1) / 2, w = q.x1 - q.x0, k = Math.max(1, (w < .00025 ? .00030 : w < .0003 ? .00038 : .00048) / w); for (const i of q.L) a[i * 3] = m + (a[i * 3] - m) * k; }
    const D = mias.filter((q) => !raya(q)).sort((p, q) => p.x0 - q.x0), G = []; for (const q of D) { const g = G.at(-1); if (g && q.x0 - g.x1 < .0009) { g.p.push(q); g.x1 = Math.max(g.x1, q.x1); g.v1 = Math.max(g.v1, q.v1); } else G.push({ p: [q], x0: q.x0, x1: q.x1, v1: q.v1 }); }
    for (const g of G) { const m = (g.x0 + g.x1) / 2, letra = g === G.at(-1), cr = letra ? 1.12 : crece, sube = letra ? .0006 : .0003; for (const q of g.p) for (const i of q.L) { a[i * 3] = m + (a[i * 3] - m) * cr; const d = (alto(i) - g.v1) * (cr - 1) + sube;      /* la última es la «g», y su cola no cabía */
      a[i * 3 + 1] += U0[1] * d; a[i * 3 + 2] += U0[2] * d; } }
    // el «1» era una raya sola y se confundía con las de la escala: lleva su punta
    for (const g of G) for (const q of g.p) if (q.L.length === 4) { let x0 = 9, v1 = -9, m = 0; for (const i of q.L) { x0 = Math.min(x0, a[i * 3]); v1 = Math.max(v1, alto(i)); m = i; } const v = alto(m), en = (x, w) => { mas.push(x, a[m * 3 + 1] + U0[1] * (w - v), a[m * 3 + 2] + U0[2] * (w - v)); return n + mas.length / 3 - 1; }; const A = en(x0 + .0001, v1), B = en(x0 + .0001, v1 - .00062), C = en(x0 - .00072, v1 - .00100), D = en(x0 - .00072, v1 - .00052); ix.push(A, D, C, A, C, B); }
  }
  const b = new Float32Array(a.length + mas.length); b.set(a); b.set(mas, a.length); return b;
}
export function abreGrabados(L) {
  const de = (t, C) => { const b = atob(t), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new C(u.buffer); };
  return L.map((g) => { const q = de(g.p, Int16Array), e = g.e; let a = new Float32Array(q.length); for (let i = 0; i < q.length; i++) a[i] = g.c[i % 3] + q[i] / 32767 * e; const ix = Array.from(de(g.i, Uint16Array)); if (g.nodo === "balanza_brazo") a = legible(a, ix); const x = new THREE.BufferGeometry(); x.setAttribute("position", new THREE.BufferAttribute(a, 3)); x.setIndex(ix); return { nodo: g.nodo, tarjeta: g.tarjeta, que: g.que, geo: U.conOrillas(x, 5) }; });
}

export const conBalanza = (grabados, { muestras = "pesar" } = {}) => function balanza(d = 1) {
  const M = new U.Modelo("balanza"), s = (n, min = 10) => Math.max(min, Math.round(n * (0.42 + 0.58 * d))), p = d > 0.8 ? 3 : d > 0.45 ? 2 : 1, mm = (a) => a.map((v) => v / 1000), N = {};
  for (const [n, [pa, pos]] of Object.entries(NODOS)) N[n] = M.nodo(n, pa, pos);
  /** pone una forma dada en el mundo (mm ya en metros) dentro de su nodo */
  const en = (n, geo, mat, o = {}) => { const w = enMundo(n), m = U.M4([-w[0], -w[1], -w[2]]).multiply(o.m ?? U.M4(o.pos ? mm(o.pos) : [0, 0, 0], o.giro, o.esc)); const { pos, giro, esc, ...r } = o; void pos; void giro; void esc; N[n].pon(geo, mat, { ...r, m }); };
  const T = (perf, r, n, o = {}) => U.torno(U.redondea(perf.map(mm), Array.isArray(r) ? mm(r) : r / 1000, p, !(perf[0][0] === 0)), s(n), o), C = (a, b, r) => U.caja((b[0] - a[0]) / 1000, (b[1] - a[1]) / 1000, (b[2] - a[2]) / 1000, r / 1000, p), medio = (a, b) => a.map((v, i) => (v + b[i]) / 2), bloque = (n, a, b, r, mat, o = {}) => en(n, C(a, b, r), mat, { pos: medio(a, b), ...o });
  const tor = (n, r, pos, giro, mat = "acero", o = {}) => { const t = U.tornillo(r / 1000, d); en(n, t.cabeza, mat, { pos, giro, id: 1500, ...o }); if (d > 0.3) en(n, t.ranura, "bastidor", { pos, giro, id: 1501, tinta: 0.4 }); };
  const B = "balanza_base", A = "balanza_brazo", S = "balanza_soporte_platillo";

  // ---- base: pie redondo, marco de una sola pieza y patas de hule
  en(B, T([[0, 1.6], [45.2, 1.6], [47.8, 4], [48, 20.5], [46.8, 21.6], [46.8, 22.6], [47.4, 23.6], [45.2, 28.2], [40, 31.4], [35, 32], [0, 32]], [0, 1.6, 2, 0.5, 0.3, 0.3, 0.6, 3, 3, 3, 0], 96, { grados: 26 }), "cuerpo", { pos: [-140, 0, 0], id: 1001 });
  en(B, T([[42, 0], [46, 0], [46, 2.4], [42, 2.4]], 0.8, 72), "hule", { pos: [-140, 0, 0] });
  { const R = (x0, z0, x1, z1) => mm([x0, z0]).concat(mm([x1, z1])), rect = (q, r) => U.redondea([[q[0], q[1]], [q[2], q[1]], [q[2], q[3]], [q[0], q[3]]], r, p + 1, true), marco = U.placa(rect(R(-140, -35, 225.5, 35), 0.005), 0.0188, { bisel: 0.0032, pasos: p, agujeros: [rect(R(-50, -24, 195.5, 24), 0.004).reverse(), rect(R(-90, -24, -80, 24), 0.001).reverse()], grados: 44 });
    en(B, marco, "cuerpo", { m: U.M4([0, 0.0106, 0], [90, 0, 0]), id: 1001 }); }
  for (const z of [-27, 27]) en(B, T([[0, 0], [6.4, 0], [7, 1], [6.2, 2.4], [0, 2.4]], 0.5, 24), "hule", { pos: [211, 0, z], id: 1010 });
  for (const z of [29.5, -29.5]) for (const x of [170, 60, -40]) tor(B, 2.3, [x, 19.9, z], [-90, x * 3, 0]);
  if (d > 0.3) for (const z of [24.6, -24.6]) bloque(B, [-49, 19.2, z - 0.5], [194, 20.4, z + 0.5], 0.3, "cuerpo_gris", { id: 1012, tinta: 0.5 });
  // ---- collarín del pie
  en(B, T([[0, 30.5], [10.8, 30.5], [10.8, 33.6], [8.6, 34.8], [8.6, 43.4], [7.4, 46], [3.7, 46], [3.7, 40], [0, 40]], [0, 0.4, 0.8, 0.8, 0.9, 0.9, 0.4, 0, 0], 48), "acero", { pos: [-140, 0, 0] });
  tor(B, 1.9, [-140, 39.2, 8.5], [0, 0, 20]);
  // ---- poste del centro, con sus dos apoyos en V
  bloque(B, [-75, 18.5, -12.5], [-55, 84.5, 12.5], 2.6, "cuerpo", { id: 1020 }); bloque(B, [-78.5, 18.2, -16], [-51.5, 23, 16], 1.6, "cuerpo", { id: 1021 });
  for (const z of [9.25, -9.25]) en(B, U.placa(U.redondea([[-71, 82], [-59, 82], [-59, 100.6], [-62.2, 101.8], [-65, 97.6], [-67.8, 101.8], [-71, 100.6]].map(mm), 0.0008, p, true), 0.0062, { bisel: 0.0006, pasos: 1 }), "acero", { pos: [0, 0, z], id: 1025 });
  tor(B, 2.4, [-65, 40, 12.4], [0, 0, 35]); tor(B, 2.4, [-65, 74, 12.4], [0, 0, -20]);
  // ---- poste del fiel: horquilla de una pieza
  en(B, U.placa(U.redondea([[197, -24], [224, -24], [224, 24], [197, 24], [197, 8], [214, 8], [214, -8], [197, -8]].map(mm), [0.0028, 0.0028, 0.0028, 0.0028, 0.0012, 0.0006, 0.0006, 0.0012], p + 1, true), 0.1225, { bisel: 0.002, pasos: p, grados: 44 }), "cuerpo", { m: U.M4([0, 0.0798, 0], [90, 0, 0]), id: 1030 });
  bloque(B, [193.8, 18.2, -27.2], [226.6, 22.6, 27.2], 1.6, "cuerpo", { id: 1021 });
  for (const k of [1, -1]) { en(B, T([[0, 0], [8.5, 0], [8.5, 3], [7.4, 3.6], [0, 3.6]], 0.5, 40), "bastidor", { pos: [204.5, 108, k * 8.3], giro: [-90 * k, 0, 0], id: 1035 }); en(B, T([[5, 3.4], [6.6, 3.4], [6.6, 3.9], [5, 3.9]], 0.15, 40), "cobre", { pos: [204.5, 108, k * 8.3], giro: [-90 * k, 0, 0], id: 1036 }); }
  for (const y of [99.55, 116.55]) { en(B, T([[0, 0], [1, 0], [1, 6], [1.7, 6.1], [1.7, 7], [1.2, 7.6], [0, 7.7]], 0.25, 18), "acero", { pos: [200.5, y, 23.4], giro: [90, 0, 0], id: 1038 }); }
  // tarjeta del fiel
  bloque(B, [208.2, 91.6, 23.6], [222.8, 124.4, 24.75], 0.45, "papel", { id: 1040, tinta: 0.8 });

  // ---- brazos: tres reglas inclinadas 20°, con muescas donde deben ir
  const viga = (y, z, cada, hondo = 2.2) => { const q = [[-46, -7], [165.5, -7], [165.5, 7]]; if (cada) for (let x = 150; x >= -30.01; x -= cada) q.push([x + 1.25, 7], [x + 0.25, 7 - hondo], [x - 0.25, 7 - hondo], [x - 1.25, 7]); q.push([-46, 7]); en(A, U.placa(q.map(mm), 0.003, { bisel: 0.00035, pasos: 1, grados: 30 }), "brazo", { m: U.M4(mm([0, y, z]), [-20, 0, 0]), id: 1101 + y }); };
  viga(120, -16, 18); viga(110, 2, 36); viga(100, 20, 0);
  bloque(A, [-48.2, 92.6, -21.4], [-44, 127.4, 25.2], 1.4, "bastidor", { id: 1110 }); bloque(A, [163.5, 92.6, -21.4], [167.7, 127.4, 29.2], 1.4, "bastidor", { id: 1110 });
  for (const [y, z] of [[120, -16], [110, 2], [100, 20]]) for (const [x, g] of [[-48.2, -90], [167.7, 90]]) tor(A, 1.7, [x, y, z], [0, g, y]);
  bloque(A, [-168, 102, -4], [-46.5, 114, 4], 1.6, "bastidor", { id: 1112 }); bloque(A, [165.5, 97.2, -1], [211, 118.8, 1], 0.6, "aluminio", { id: 1113 });
  for (const [x, y, w, z] of [[-65, 98, 3.4, 11.6], [-140, 113.4, 3.2, 6.9]]) en(A, U.placa(y < 100 ? mm([x - w, y + 5]).concat().length ? [mm([x - w, y + 5.4]), mm([x, y]), mm([x + w, y + 5.4])] : [] : [mm([x - w, y - 0.4]), mm([x + w, y - 0.4]), mm([x, y + 4.8])], z * 2 / 1000, { bisel: 0.0002, pasos: 1, grados: 20 }), "acero", { id: 1115 });
  // varilla roscada del cero y su tope
  en(A, U.torno([[0, -0.1985], [0.0014, -0.1985], [0.0014, -0.1668], [0, -0.1668]], s(16), { eje: "x" }), "acero", { pos: [0, 108, 0], id: 1120 }); if (d > 0.3) en(A, U.resorte(0.00135, -0.1968, -0.1675, d > 0.8 ? 26 : 16, 0.00034, 14, 5), "acero", { pos: [0, 108, 0], id: 1120, tinta: 0.4 });
  en(A, T([[0, -201.4], [2.4, -201.4], [3.6, -200.4], [3.6, -198], [2.6, -197], [0, -197]], 0.5, 24, { eje: "x" }), "acero", { pos: [0, 108, 0] });
  // ---- fiel: varilla y punta roja
  bloque("balanza_fiel", [167.4, 106.7, 26.6], [199, 109.3, 28.4], 0.6, "bastidor", {}); en("balanza_fiel", U.placa([[198.6, 109.2], [198.6, 106.8], [207, 107.85], [207, 108.15]].map(mm).reverse(), 0.0018, { bisel: 0.0003, pasos: 1 }), "rojo_pesa", { pos: [0, 0, 27.5] });
  // ---- perilla del cero: moleteada de verdad
  { const Z = "balanza_tornillo_cero", n = d > 0.8 ? 48 : d > 0.4 ? 34 : 18, q = []; for (let i = 0; i < n; i++) for (const [t, r] of [[0.1, 7.55], [0.4, 8.1], [0.6, 8.1], [0.9, 7.55]]) { const a = (i + t) / n * Math.PI * 2; q.push([r / 1000 * Math.cos(a), r / 1000 * Math.sin(a)]); }
    en(Z, U.placa(q, 0.0062, { bisel: 0.0006, pasos: 1, grados: 30, agujeros: [U.circulo(0.0016, 14)] }), "acero", { m: U.M4(mm([-183, 108, 0]), [0, 90, 0]) }); en(Z, T([[1.5, -186.9], [5.2, -186.9], [5.2, -179.1], [1.5, -179.1]], 0.4, 32, { eje: "x" }), "laton", { pos: [0, 108, 0] }); }
  // ---- soporte del platillo: estribo con ventana, cuchilla y vástago
  for (const z of [9, -9]) en(S, U.placa(U.redondea([[-150, 92], [-130, 92], [-130, 150], [-150, 150]].map(mm), 0.0018, p, true), 0.003, { bisel: 0.0005, pasos: 1, agujeros: [U.redondea([[-146.4, 122.5], [-133.6, 122.5], [-133.6, 143], [-146.4, 143]].map(mm), 0.002, p, true).reverse(), U.redondea([[-146.4, 98.5], [-133.6, 98.5], [-133.6, 116], [-146.4, 116]].map(mm), 0.002, p, true).reverse()] }), "acero", { pos: [0, 0, z], id: 1201 });
  bloque(S, [-150, 91.4, -10.6], [-130, 96, 10.6], 1, "acero", { id: 1202 }); bloque(S, [-144, 118.2, -9.4], [-136, 122.4, 9.4], 0.6, "acero", { id: 1203 }); en(S, T([[0, 40], [2.8, 40], [2.8, 92.5], [0, 92.5]], 0.3, 24), "acero", { pos: [-140, 0, 0], id: 1204 });
  en(S, T([[0, 145.6], [11, 145.6], [13.4, 147], [24, 151.2], [28.4, 153], [29, 155], [0, 155]], [0, 0.8, 1.5, 2, 1, 0.6, 0], 64), "acero", { pos: [-140, 0, 0], id: 1205 }); for (const z of [10.5, -10.5]) tor(S, 1.8, [-140, 120.3, z], [0, z > 0 ? 0 : 180, 15]);
  // ---- platillo: acero con orilla rolada y dos escalones de torno
  en("balanza_platillo", T([[0, 155.2], [57, 155.2], [70.5, 157], [75.2, 160], [76.2, 161.4], [75.4, 162.3], [74.2, 161.8], [70, 158.6], [59.4, 156.9], [58.6, 156.4], [57.6, 156.4], [56.8, 156.7], [28, 156.7], [27.2, 156.3], [26.2, 156.3], [25.4, 156.7], [0, 156.7]], [0, 3, 3, 1, 0.8, 0.6, 1, 3, 0.3, 0.2, 0.2, 0.3, 0.2, 0.2, 0.2, 0.2, 0], 128, { grados: 26 }), "inox", { pos: [-140, 0, 0] });

  // ---- pesas corredizas: abrazan su regla por delante y por atrás
  const pesa = (n, [y, z], x0, ancho, baja, mat, borde) => {
    const f = [[4.1, 1.7], [4.1, 10.6], [-4.6, 10.6], [-4.6, -baja], [-1.9, -baja], [-1.9, 7.5], [1.9, 7.5], [1.9, 1.7]], m = U.M4(mm([x0, y, z]), [-20, 0, 0]).multiply(U.M4([0, 0, 0], [0, 90, 0]));      // el perfil va en (frente, arriba) y se extiende a lo largo de x
    en(n, U.placa(U.redondea(f.map(([a, b]) => [-a, b]).map(mm).reverse(), [0.0004, 0.0013, 0.0013, 0.0008, 0.0008, 0.0004, 0.0004, 0.0004].reverse(), p, true), ancho / 1000, { bisel: 0.0007, pasos: p, grados: 40 }), mat, { m });
    if (borde) for (const k of [1, -1]) en(n, T([[0, 0], [2.1, 0], [2.1, 1.2], [1.5, 1.8], [0, 1.8]], 0.35, 20), borde, { m: U.M4(mm([x0, y, z]), [-20, 0, 0]).multiply(U.M4(mm([k * (ancho / 2 - 0.2), 6.4, 0]), [0, 0, -90 * k])), id: 1310 });
  };
  pesa("balanza_jinete_10g", [100, 20], -30, 10, 4, "rojo_pesa", null); pesa("balanza_jinete_100g", [120, -16], -30, 14, 7.5, "acero", "laton"); pesa("balanza_jinete_500g", [110, 2], -30, 21, 11, "acero", "laton");

  // ---- grabados del modelo real
  for (const g of grabados) {
    if (g.tarjeta && g.que === "blanco") continue; const roja = g.nodo === "balanza_jinete_10g";
    en(g.nodo, g.geo, g.que === "blanco" ? (roja ? "rojo_claro" : "papel") : g.que === "gris" ? "bastidor" : "tinta", { id: 1400, tinta: 0, m: U.M4(g.que === "blanco" ? [0, 0.00002, 0.00005] : [0, 0.00005, 0.00014]) });
  }
  if (muestras === "sola") return M;      // completa/: las muestras las pone la práctica
  // ---- sobre la mesa
  const m = M.nodo("mesa"), X = muestras;
  const m10 = M.nodo("moneda_10", null, X.moneda_10 ?? [-0.018, 0, 0.148]); moneda(m10, [0, 0], 0.028, "plata_moneda", "oro_moneda", d);
const m5 = M.nodo("moneda_5", null, X.moneda_5 ?? [0.026, 0, 0.166]), pi = M.nodo("piedra", null, X.piedra ? [X.piedra[0], 0, X.piedra[1]] : [0.108, 0, 0.142]);
  if (X !== "nada") { moneda(m5, [0, 0], 0.021, "oro_moneda", "plata_moneda", d, 50); vidrioDeReloj(m, [-0.108, 0.128], d); botella(m, X.botella ?? [-0.196, -0.165], d); piedra(pi, [0, 0], d); }
  M.luces = []; M.vidrios = [[...(X.botella ?? [-0.196, -0.165]), 0.0402, 0.18], [-0.108, 0.128, 0.0375, 0.006]]; M.corte = { normal: [0, 0, 1], de: 0.2, a: 0.0 }; M.pie = [0, 0, 0.01, 1]; M.vista = { mira: [0.012, 0.075, 0.03], desde: [0.2, 0.36, 1], alto: 0.99, ancho: 0.49, angulo: 34 };
  return M;
};
