// Muestras con detalle: moneda, vidrio de reloj, botella y piedra. Las monedas son genéricas a propósito: relieve inventado, sin escudo, sin número ni letras
// (copiar una moneda, aunque sea en parte, pide permiso: artículo 17 de la Ley Monetaria). Medidas en metros.
import * as THREE from "three";
import * as U from "./utiles.js";

/** moneda de dos metales con canto estriado, orilla levantada y un sol escalonado inventado */
export function moneda(n, [x, z], diam, dentro, fuera, d = 1, giro = 20) {
  // estrías, orilla y relieve van más hondos que en una de verdad: a este tamaño en la pantalla, los reales no se ven y parece un disco liso
  const R = diam / 2, r = R * 0.64, h = 0.0023, dientes = d > 0.8 ? 84 : 72, seg = d > 0.4 ? dientes * 4 : 48, p = d > 0.4 ? 2 : 1, m = (o = {}) => ({ pos: [x, 0.0001, z], giro: [0, giro, 0], ...o }), hondo = 0.00055, borde = 0.0013;
  const g = U.torno(U.redondea([[r, 0.0001], [R - 0.0011, 0.0001], [R - 0.0009, 0], [R, 0], [R, h], [R - borde + 0.0003, h], [R - borde - 0.0003, h - hondo], [r + 0.0009, h - hondo], [r + 0.0005, h - 0.00015], [r, h - 0.00015]], [0, 0, 0, 0.0002, 0.00025, 0.00015, 0.00015, 0.0001, 0.0001, 0], p, true), seg, { grados: 24 });
  if (d > 0.4) { const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const a = P.getX(i), b = P.getZ(i), q = Math.hypot(a, b), y = P.getY(i); if (q > R - 0.0003 && y > h * 0.10 && y < h * 0.90) { const s = Math.round(Math.atan2(b, a) / (Math.PI * 2) * seg), k = 1 - ([0, 1, 1, 0][((s % 4) + 4) % 4]) * 0.00042 / q; P.setXYZ(i, a * k, y, b * k); } } }
  const G = d > 0.4 ? U.conOrillas(new THREE.BufferGeometry().setAttribute("position", g.attributes.position).setIndex(g.index), 24) : g;
  n.pon(G, fuera, m()); n.pon(U.torno(U.redondea([[0, 0.0001], [r - 0.0001, 0.0001], [r - 0.0001, h - 0.00015], [r - 0.0008, h - 0.00015], [r - 0.0011, h - hondo], [0, h - hondo]], [0, 0, 0.0001, 0.0001, 0.0001, 0], 1), Math.round(seg / 3), { grados: 24 }), dentro, m({ id: 2004 }));
  if (d < 0.3) return;
  /* el relieve, inventado: un sol de ocho escalones con su centro, y alrededor, granos y peldaños */
  const sol = [], fr = r - 0.0011; for (let i = 0; i < 8; i++) for (const [t, q] of [[-0.40, 0.50], [-0.21, 0.50], [-0.21, 0.68], [-0.10, 0.68], [-0.10, 0.92], [0.10, 0.92], [0.10, 0.68], [0.21, 0.68], [0.21, 0.50], [0.40, 0.50]]) { const a = (i + t) / 8 * Math.PI * 2; sol.push([fr * q * Math.cos(a), fr * q * Math.sin(a)]); }
  const alza = (geo, y, mat, id) => n.pon(geo, mat, { m: U.M4([x, y, z], [0, giro, 0]).multiply(U.M4([0, 0, 0], [-90, 0, 0])), id, tinta: 0.85 }), sube = hondo + 0.00005;
  alza(U.placa(sol, sube, { bisel: 0.00016, pasos: 1, agujeros: [U.circulo(fr * 0.36, 28)] }), h - hondo + sube / 2, dentro, 2001); alza(U.placa(U.circulo(fr * 0.21, 22), sube, { bisel: 0.00016, pasos: 1 }), h - hondo + sube / 2, dentro, 2002);
  const an = (r + 0.0005 + R - borde) / 2, u = (R - borde - r - 0.0009) / 0.0024; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, e = (q) => q.map(([a, b]) => [a * u, b * u]), c = i % 2 ? U.placa(U.circulo(0.0006 * u, 12), sube * 0.8, { bisel: 0.00012, pasos: 1 }) : U.placa(e([[-0.0013, -0.0009], [0.0013, -0.0009], [0.0013, 0], [0.0006, 0], [0.0006, 0.0009], [-0.0006, 0.0009], [-0.0006, 0], [-0.0013, 0]]), sube * 0.8, { bisel: 0.00012, pasos: 1 }); n.pon(c, fuera, { m: U.M4([x, h - hondo + sube * 0.4, z], [0, giro, 0]).multiply(U.M4([0, 0, 0], [-90, 0, 0])).multiply(U.M4([an * Math.cos(a), an * Math.sin(a), 0], [0, 0, a * 180 / Math.PI - 90])), id: 2003, tinta: 0.8 }); }
}
/** vidrio de reloj de 75 mm: casquete delgado con orilla pulida */
export function vidrioDeReloj(n, [x, z], d = 1, alza = 0) {
  const R = 0.0375, f = 0.008, rc = (R * R + f * f) / (2 * f), y = (r) => rc - Math.sqrt(rc * rc - r * r), g = 0.0011, k = d > 0.5 ? 14 : 8, a = [], b = []; for (let i = 0; i <= k; i++) { const r = R * i / k; a.push([r, y(r)]); b.unshift([r * 0.985, y(r) + g]); }
  n.pon(U.torno([...a, ...b], d > 0.8 ? 72 : d > 0.4 ? 48 : 28, { grados: 40 }), "vidrio", { pos: [x, alza, z], capa: 2, tinta: 0.8 });
}
/** botella de un litro, genérica: pared con grueso, cintura con anillos, rosca, tapa estriada y agua adentro */
export function botella(n, [x, z], d = 1) {
  const s = d > 0.8 ? 72 : d > 0.4 ? 48 : 24, p = d > 0.4 ? 3 : 1, pos = [x, 0, z];
  const fuera = [[0, 0.004], [0.018, 0.0015], [0.030, 0], [0.0385, 0.003], [0.0402, 0.012], [0.0402, 0.058], [0.0382, 0.0615], [0.0402, 0.065], [0.0402, 0.0665], [0.0382, 0.070], [0.0402, 0.0735], [0.0402, 0.075], [0.0382, 0.0785], [0.0402, 0.082], [0.0402, 0.150], [0.0385, 0.170], [0.0315, 0.194], [0.0205, 0.213], [0.0142, 0.222], [0.0128, 0.228], [0.0128, 0.2315], [0.0165, 0.2325], [0.0165, 0.2345], [0.0128, 0.2355], [0.0128, 0.2505]];
  const e = 0.0007, dentro = fuera.map(([r, y], i) => [Math.max(r - e, 0), i < 3 ? y + e : y]).reverse(), agua = fuera.slice(0, 16).map(([r, y], i) => [Math.max(r - e * 1.4, 0), i < 3 ? y + e * 1.4 : y]);
  n.pon(U.torno(U.redondea([...agua, [0.0365 - e, 0.178], [0, 0.178]], 0.002, p), s, { grados: 50 }), "agua", { pos, capa: 1, tinta: 0.5, radio: 0.04 });
  n.pon(U.torno(U.redondea([...fuera, ...dentro], 0.0022, p), s, { grados: 50 }), "pet", { pos, capa: 2, tinta: 0.7 });
  if (d > 0.4) n.pon(U.tubo(Array.from({ length: 41 }, (_, i) => [x + 0.0131 * Math.cos(i / 40 * Math.PI * 5), 0.2375 + i / 40 * 0.0065, z + 0.0131 * Math.sin(i / 40 * Math.PI * 5)]), 0.0006, d > 0.8 ? 110 : 60, 6), "marfil", { tinta: 0.5 });
  // tapa con estrías
  n.pon(U.torno(U.redondea([[0.0132, 0.2365], [0.0152, 0.2365], [0.0152, 0.2528], [0.0138, 0.2548], [0, 0.2548], [0, 0.2525], [0.0132, 0.2525]], [0, 0.0003, 0.0012, 0.0012, 0, 0, 0], p, true), s, { grados: 30 }), "tapa", { pos });
  if (d > 0.3) { const N = d > 0.8 ? 44 : 30; for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; n.pon(U.caja(0.0009, 0.0125, 0.0010, 0.0003, d > 0.8 ? 1 : 0), "tapa", { m: U.M4([x, 0.2448, z], [0, -a * 180 / Math.PI, 0]).multiply(U.M4([0.0154, 0, 0])), id: 2101, tinta: 0.45 }); } }
  // etiqueta lisa, sin marca
  n.pon(U.torno(U.redondea([[0.0403, 0.094], [0.0407, 0.094], [0.0407, 0.140], [0.0403, 0.140]], 0.0001, 1, true), s, { grados: 30 }), "marfil", { pos }); for (const [a, b, m] of [[0.0965, 0.1035, "tapa"], [0.1305, 0.1375, "turquesa"]]) n.pon(U.torno([[0.0405, a], [0.0410, a], [0.0410, b], [0.0405, b]], s, { grados: 30 }), m, { pos });
}
/** canto rodado, con facetas suaves */
/** 86.4 g de roca de río (unos 2.65 g/cm³) son 33 cm³: E la lleva a ese tamaño. Antes daba para 66 g */
export function piedra(n, [x, z], d = 1) {
  const E = 1.09;
  const g = new THREE.IcosahedronGeometry(0.02, d > 0.8 ? 7 : d > 0.4 ? 4 : 2), P = g.attributes.position; let bajo = 1;
  for (let i = 0; i < P.count; i++) { const a = P.getX(i), b = P.getY(i), c = P.getZ(i), k = 1 + 0.10 * Math.sin(a * 210 + b * 130) + 0.07 * Math.cos(c * 190 + a * 60) + 0.025 * Math.sin(b * 520 + c * 410) + 0.012 * Math.cos(a * 900 - c * 700); P.setXYZ(i, a * 1.25 * k * E, b * 0.66 * k * E, c * 0.95 * k * E); bajo = Math.min(bajo, b * 0.66 * k * E); }
  n.pon(U.conOrillas(g, 62), "piedra", { pos: [x, -bajo, z] });
}

/** crisol de porcelana: pared con grueso, labio, pico y pie esmerilado. El fondo encendido va aparte: se apaga abajo de 525 °C */
export function crisol(n, d = 1) {
  const p = d > 0.4 ? 3 : 1, s = d > 0.8 ? 72 : d > 0.4 ? 48 : 24, g = U.torno(U.redondea([[0, 0.0012], [0.0086, 0.0012], [0.0092, 0], [0.0112, 0], [0.0124, 0.0014], [0.0178, 0.0205], [0.0192, 0.0298], [0.0201, 0.0306], [0.0196, 0.0315], [0.0181, 0.0308], [0.0162, 0.0206], [0.0106, 0.0040], [0, 0.0034]], [0, 0.0004, 0.0004, 0.0008, 0.002, 0.004, 0.0006, 0.0003, 0.0004, 0.0006, 0.004, 0.002, 0], p, true), s, { grados: 40 });
  if (d > 0.3) { const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), r = Math.hypot(x, z), a = Math.atan2(z, x), k = Math.exp(-((a - 0.5) ** 2) / 0.05) * Math.max(0, (y - 0.02) / 0.0115) ** 2; P.setXYZ(i, x * (1 + 0.13 * k), y - 0.0011 * k, z * (1 + 0.13 * k)); void r; } }
  n.pon(d > 0.3 ? U.conOrillas(new THREE.BufferGeometry().setAttribute("position", g.attributes.position).setIndex(g.index), 40) : g, "porcelana", { id: 2201 });
  if (d > 0.3) n.pon(U.torno([[0.01865, 0.0252], [0.0189, 0.0252], [0.01905, 0.0262], [0.0188, 0.0262]], s, { grados: 30 }), "tapa", { id: 2202, tinta: 0.3 });
}
/** lo que se ve al rojo: el fondo y la parte baja de la pared, por dentro */
export function brasaDelCrisol(n, d = 1) { n.pon(U.torno(U.redondea([[0, 0.0037], [0.0104, 0.0043], [0.0128, 0.0116], [0.0125, 0.0117], [0.0101, 0.0049], [0, 0.0043]], [0, 0.001, 0, 0, 0.001, 0], 2, true), d > 0.4 ? 48 : 24, { grados: 60 }), "brasa", { id: 2205, tinta: 0.2, foco: { color: "FF7A33", radio: 0.028, fuerza: 5, y: 0.012 } }); }
/** paño de franela doblado, con sus ondas */
export function pano(n, d = 1) {
  const hoja = (w, l, y, h, k) => { const N = d > 0.4 ? 22 : 8, g = U.caja(w, h, l, h * 0.45, 2); void N; const x = new THREE.BoxGeometry(w, h, l, d > 0.4 ? 28 : 8, 1, d > 0.4 ? 20 : 6), P = x.attributes.position; g.dispose(); for (let i = 0; i < P.count; i++) { const a = P.getX(i), c = P.getZ(i), o = 1 - 0.04 * Math.sin(c * 160 + k * 3); P.setXYZ(i, a * o, P.getY(i) + y + 0.0007 * Math.sin(a * 190 + c * 70 + k * 2) + 0.0005 * Math.sin(c * 230 - a * 60 + k), c * (1 - 0.03 * Math.cos(a * 140 + k))); } x.deleteAttribute("uv"); return U.conOrillas(x, 50); };
  n.pon(hoja(0.074, 0.054, 0.0012, 0.0022, 0), "franela", { id: 2301 }); n.pon(hoja(0.071, 0.050, 0.0036, 0.0021, 1.7), "franela", { id: 2302 }); n.pon(hoja(0.036, 0.0505, 0.0057, 0.0019, 3.1), "franela", { id: 2303, pos: [-0.016, 0, 0] });
}
/** el tapete donde se guarda: fieltro de orilla redonda con costura */
export function tapete(n, d = 1) {
  const R = (w, l, r) => U.redondea([[-w, -l], [w, -l], [w, l], [-w, l]], r, d > 0.4 ? 8 : 3, true), m = (y) => ({ m: U.M4([0, y, 0], [-90, 0, 0]) });
  n.pon(U.placa(R(0.25, 0.1, 0.014), 0.002, { bisel: 0.0007, pasos: 2 }), "fieltro", { ...m(0.0004), id: 2401 });
  if (d > 0.3) for (let i = 0; i < 4; i++) { const largo = i < 2 ? 0.462 : 0.166, N = Math.round(largo / 0.0105); for (let k = 0; k < N; k++) { const t = -largo / 2 + (k + 0.5) * largo / N, h = i % 2 ? 1 : -1; n.pon(U.caja(0.006, 0.0005, 0.0011, 0.0002, 0), "hilo", { pos: i < 2 ? [t, 0.0016, h * 0.0925] : [h * 0.2425, 0.0016, t], giro: [0, i < 2 ? 0 : 90, 0], id: 2402, tinta: 0.25 }); } }
}
