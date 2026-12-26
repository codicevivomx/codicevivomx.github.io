// medir-cosas.mjs — cuánto ocupa lo que se dibuja: el volumen de cada figura de figuras.js, contado en cubitos de 0.4 mm, y su perfil
// (qué mL hay por debajo de cada altura), que es lo que Ollin necesita para subir el agua mientras el objeto entra.
//   node medir-cosas.mjs            revisa que probeta-modelo.json diga lo mismo que el dibujo (falla si no)
//   node medir-cosas.mjs --escribir  lo pone en probeta-modelo.json
// Las figuras están escritas dos veces: aquí y en el dibujo (GLSL). Si cambias una, cambia la otra y vuelve a medir.
import { readFileSync, writeFileSync } from "node:fs";
import { CRISTALES, filas, GRUESA } from "../../../interactivos/probeta-modelo/figuras.js";
const PIRITA = CRISTALES.map((c) => ({ c, R: filas(c) }));
const fr = (x) => x - Math.floor(x), mix = (a, b, t) => a + (b - a) * t, L = Math.hypot, lim = (v, a, b) => Math.min(b, Math.max(a, v));
const hash = (x, y, z) => { x = fr(x * .3183099 + .1) * 17; y = fr(y * .3183099 + .1) * 17; z = fr(z * .3183099 + .1) * 17; return fr(x * y * z * (x + y + z)); };
const ruido = (x, y, z) => { const i = [x, y, z].map(Math.floor), f = [x - i[0], y - i[1], z - i[2]].map((v) => v * v * (3 - 2 * v)), h = (a, b, c) => hash(i[0] + a, i[1] + b, i[2] + c); return mix(mix(mix(h(0, 0, 0), h(1, 0, 0), f[0]), mix(h(0, 1, 0), h(1, 1, 0), f[0]), f[1]), mix(mix(h(0, 0, 1), h(1, 0, 1), f[0]), mix(h(0, 1, 1), h(1, 1, 1), f[0]), f[1]), f[2]); };
const fbm = (x, y, z) => .5 * ruido(x, y, z) + .25 * ruido(x * 2.03 + 3, y * 2.03 + 3, z * 2.03 + 3) + .125 * ruido(x * 4.1 + 7, y * 4.1 + 7, z * 4.1 + 7) + .0625 * ruido(x * 8.2 + 1, y * 8.2 + 1, z * 8.2 + 1);
const nn = L(.62, .30, .72), N = [.62 / nn, .30 / nn, .72 / nn], smin = (a, b, k) => { const h = lim(.5 + .5 * (b - a) / k, 0, 1); return mix(b, a, h) - k * h * (1 - h); };
const caja = (/** @type {number[]} */ p, /** @type {number[]} */ b) => Math.max(...p.map((v, i) => Math.abs(v) - b[i]));
const moneda = (/** @type {number} */ g) => (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ z) => { const u = .891 * x - .454 * z, w = .454 * x + .891 * z, r = L(u, y); return Math.max(r - 1.10, Math.abs(w) - g, -Math.max(Math.abs(r - .66) - .27, g - .035 - Math.abs(w))); };
/** @type {Record<string, (x: number, y: number, z: number) => number>} */
export const FIGURAS = {
  piedra(x, y, z) { const r = [1.11, 2.02, 1.0], k0 = L(x / r[0], y / r[1], z / r[2]), k1 = L(x / r[0] ** 2, y / r[1] ** 2, z / r[2] ** 2); let d = k0 * (k0 - 1) / k1; d -= .34 * (fbm(x * .85 + 4, y * .85 + 4, z * .85 + 4) - .47) + .05 * (fbm(x * 3.1 + 2, y * 3.1 + 2, z * 3.1 + 2) - .47); const cara = x * N[0] + y * N[1] + z * N[2] - .955, h = lim(.5 + .5 * (d - cara) / .45, 0, 1); return mix(cara, d, h) + .45 * h * (1 - h); },
  tornillo(x, y, z) { const qx = Math.abs(x), qz = Math.abs(z), cab = Math.max(Math.max(Math.max(qx * .866025 + qz * .5, qz) - .8, Math.abs(y - 2.3) - .28), L(x, y - 1.65, z) - 1.12), ro = y < 1.1 ? .035 * Math.abs(fr(y / .15 + Math.atan2(z, x) / 6.28318) * 2 - 1) : 0; return Math.min(cab, Math.max(Math.max(L(x, z) - .46 + ro, Math.abs(y + .28) - 2.3), (L(x, z) - y - 2.86) * .7)); },
  pirita(x, y, z) { return Math.min(...PIRITA.map(({ c, R }) => { const v = [x - c[0], y - c[1], z - c[2]]; return Math.max(...[0, 1, 2].map((i) => Math.abs(R[0][i] * v[0] + R[1][i] * v[1] + R[2][i] * v[2]))) - c[3]; })); },
  oro(x, y, z) { return smin(smin(L(x + .095, y + .50, z) - .645, L(x - .26, y - .21, z - .12) - .562, .355), L(x + .237, y - .65, z + .12) - .396, .31); },
  llave(x, y, z) { const r = L(x, z); return Math.min(L(L(x, y - 1.75) - .72, z) - .27, Math.max(r - .399, Math.abs(y + .75) - 1.8), Math.max(r - .52, Math.abs(y - .82) - .1), Math.max(caja([x - .62, y + 2.05, z], [.42, .42, .15]), -caja([x - .76, y + 2.05, z], [.34, .09, .3]))); },
  moneda_oro: moneda(GRUESA[0]), moneda_cobre: moneda(GRUESA[1]),
};
const P = .04, mide = (/** @type {(x: number, y: number, z: number) => number} */ f) => {
  const capas = []; let R = 0;
  for (let y = -3.2 + P / 2; y < 3.2; y += P) { let n = 0; for (let x = -1.6 + P / 2; x < 1.6; x += P) for (let z = -1.6 + P / 2; z < 1.6; z += P) if (f(x, y, z) < 0) { n++; R = Math.max(R, L(x, z)); } capas.push([y, n * P ** 3]); }
  const a = capas.findIndex((c) => c[1] > 0), b = capas.findLastIndex((c) => c[1] > 0), abajo = capas[a][0] - P / 2, arriba = capas[b][0] + P / 2; let v = 0; const perfil = [[0, 0]], salto = Math.ceil((b - a + 1) / 14);
  for (let i = a; i <= b; i++) { v += capas[i][1]; if ((i - a + 1) % salto === 0 || i === b) perfil.push([+((i - a + 1) * P).toFixed(2), +v.toFixed(3)]); }
  return { mL: +v.toFixed(2), radio: +R.toFixed(2), abajo: +abajo.toFixed(2), arriba: +arriba.toFixed(2), perfil };
};
const F = new URL("../../../interactivos/probeta-modelo/probeta-modelo.json", import.meta.url), escribir = process.argv.includes("--escribir");
let D = null; try { D = JSON.parse(readFileSync(F, "utf8")); } catch { /* todavía no hay pieza */ }
let mal = 0;
for (const [id, f] of Object.entries(FIGURAS)) {
  const m = mide(f), c = D?.mesa.cosas.find((/** @type {any} */ x) => x.figura === id); console.log(`${id}: ${m.mL} mL · radio ${m.radio} cm · de ${m.abajo} a ${m.arriba}`);
  if (m.radio > 1.27) { mal++; console.log("  MAL: no cabe en la probeta (1.29 cm)"); }
  if (!c) continue;
  const k = c.volumen_mL / m.mL; if (Math.abs(k - 1) > .02) { mal++; console.log(`  MAL: la pieza dice ${c.volumen_mL} mL y el dibujo ocupa ${m.mL}`); }
  const perfil = m.perfil.map(([h, v]) => [h, +(v * k).toFixed(3)]);                               // el último valor es exactamente lo que dice la ficha
  if (escribir) { c.con.perfil = perfil; c.abajo_cm = m.abajo; c.arriba_cm = m.arriba; } else if (JSON.stringify(c.con.perfil) !== JSON.stringify(perfil)) { mal++; console.log("  MAL: el perfil de la pieza no es el del dibujo (corre con --escribir)"); }
}
if (escribir && !mal) writeFileSync(F, JSON.stringify(D, null, 2).replace(/\[\s+(-?[\d.]+),\s+(-?[\d.]+)\s+\]/g, "[$1, $2]") + "\n");
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
