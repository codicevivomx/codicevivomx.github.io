// Kit · la mano se hace transparente sola (24 dic, encargo de Gato: «ser el personaje»). Aquí se decide CUÁNDO; cómo se ve lo pinta el
// material de la mano con U.uClara (0: sólida · 1: transparente). Solo números, sin 3D ni DOM (corre igual en node). La usa kit/manos.js.
//
// En una pieza es una línea por paso, y sin ella la mano nunca cambia:
//   MANO.hayQueVer([{ x, y, z, radio }], camara)                         // algo: el nivel del agua, la pieza que se mira
//   MANO.hayQueVer([{ de: [x, y, z], a: [x, y, z], radio, lee: true }], camara)      // una escala que se está leyendo
//   MANO.hayQueVer(() => [...], camara)  si se mueve · MANO.hayQueVer(null)  la apaga
//
// Regla: por cada cosa se trazan rayos de los ojos a ella. Si la mano corta los suficientes, se hace transparente; al quitarse, vuelve.
//  · No parpadea: hace falta tapar más para encenderla que para mantenerla, espera `minimo_s` sin estorbar para apagarla y el cambio es una curva suave.
//  · Al leer una escala (`lee`) basta con que tape un poco.
//  · En peligro vale 0 enseguida: la mano se ve roja, no transparente.
const limitar = (v, a, b) => Math.min(b, Math.max(a, v)), fin = (v) => typeof v === "number" && Number.isFinite(v);
export const REGLA = { enciende: 0.22, apaga: 0.08, lee: 0.05, minimo_s: 0.2, entra_s: 0.22, sale_s: 0.4 };       // fracción tapada · segundos

/** distancia entre los segmentos a–b y c–d, y en qué parte de a–b (0–1) ocurre. @param {number[]} a @param {number[]} b @param {number[]} c @param {number[]} d */
export function entreSegmentos(a, b, c, d) {
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - c[0], vy = d[1] - c[1], vz = d[2] - c[2], wx = a[0] - c[0], wy = a[1] - c[1], wz = a[2] - c[2];
  const A = ux * ux + uy * uy + uz * uz, B = ux * vx + uy * vy + uz * vz, C = vx * vx + vy * vy + vz * vz, D = ux * wx + uy * wy + uz * wz, E = vx * wx + vy * wy + vz * wz, den = A * C - B * B;
  let s = den > 1e-12 ? limitar((B * E - C * D) / den, 0, 1) : 0; const t = C > 1e-12 ? limitar((B * s + E) / C, 0, 1) : 0; if (A > 1e-12) s = limitar((B * t - D) / A, 0, 1);
  return { d: Math.hypot(wx + ux * s - vx * t, wy + uy * s - vy * t, wz + uz * s - vz * t), s };
}
// los puntos de una cosa que hay que ver: su centro y cuatro alrededor, de frente a los ojos; de una escala, nueve a lo largo
function muestras(ojo, q) {
  if (Array.isArray(q.de) && Array.isArray(q.a)) return Array.from({ length: 9 }, (_, i) => q.de.map((v, k) => v + (q.a[k] - v) * i / 8));
  const c = [q.x, q.y, q.z], r = (q.radio || 0.01) * 0.75, n = [c[0] - ojo[0], c[1] - ojo[1], c[2] - ojo[2]], l = Math.hypot(...n) || 1; for (let i = 0; i < 3; i++) n[i] /= l;
  const g = Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], u = [n[1] * g[2] - n[2] * g[1], n[2] * g[0] - n[0] * g[2], n[0] * g[1] - n[1] * g[0]], m = Math.hypot(...u) || 1; for (let i = 0; i < 3; i++) u[i] /= m;
  const v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
  return [c, ...[[1, 0], [-1, 0], [0, 1], [0, -1]].map(([i, j]) => c.map((x, k) => x + r * (i * u[k] + j * v[k])))];
}
/** Qué fracción (0–1) de `q` queda detrás de la mano. `partes`: [{ a, b, r }] los dedos y la palma como cápsulas, en el mundo.
 * @param {number[]} ojo @param {any} q @param {{ a: number[], b: number[], r: number }[]} partes */
export function tapado(ojo, q, partes) {
  const P = muestras(ojo, q); if (!P.every((p) => p.every(fin))) return 0; let n = 0;
  for (const p of P) { const l = Math.hypot(p[0] - ojo[0], p[1] - ojo[1], p[2] - ojo[2]) || 1, tope = 1 - 0.004 / l; if (partes.some((h) => { const c = entreSegmentos(ojo, p, h.a, h.b); return c.d < h.r && c.s < tope; })) n++; }
  return n / P.length;
}
/** Lleva la cuenta y suaviza. paso(dt, tapa, { lee, peligro }) → 0…1 @param {Partial<typeof REGLA>} [r] */
export function crearClaridad(r = {}) {
  const R = { ...REGLA, ...r }; let k = 0, v = 0, f = 0, si = false, libre = 0, cambios = 0;
  return {
    get valor() { return v; }, get clara() { return si; }, get cambios() { return cambios; }, reiniciar() { k = v = f = libre = 0; si = false; },
    paso(dt, tapa, { lee = false, peligro = false } = {}) {
      if (!(dt > 0)) return v; dt = Math.min(dt, 0.1); f += ((tapa || 0) - f) * (1 - Math.exp(-dt / 0.05));                       // un cuadro suelto no cuenta
      if (peligro) { si = false; f = 0; k = Math.max(0, k - dt / 0.08); v = Math.min(v, k * k * (3 - 2 * k)); return v; }
      const antes = si, sube = lee ? R.lee : R.enciende, baja = lee ? 0.02 : R.apaga;
      libre = f < baja ? libre + dt : 0; if (!si && f >= sube) si = true; else if (si && libre >= R.minimo_s) si = false;
      if (si !== antes) cambios++;
      k = limitar(k + (si ? dt / R.entra_s : -dt / R.sale_s), 0, 1); v = k * k * (3 - 2 * k); return v;
    } };
}
