// NO USAR (26 dic): la única sal es la de kit/sal.js, de C, que se lleva este código. Aquí queda solo como origen.
// «La sal que ya no se ve» · dónde está cada grano dibujado y de qué tamaño. Sin three ni página: se prueba con probar-granos.mjs.
// Los gramos los manda Ollin; aquí solo se reparten entre los granos. MODELO: cada grano dibujado vale por más de cien de verdad y se ve más grande.
// Al disolverse, todos adelgazan lo mismo por segundo (el agua les quita sal por la superficie): los chicos se acaban primero y nadie desaparece de golpe.
const limita = (/** @type {number} */ v, /** @type {number} */ a, /** @type {number} */ b) => Math.min(b, Math.max(a, v)), suave = (/** @type {number} */ x) => { const t = limita(x, 0, 1); return t * t * (3 - 2 * t); }, hacia = (/** @type {number} */ v, /** @type {number} */ a, /** @type {number} */ ms, /** @type {number} */ tau) => v + (a - v) * (1 - Math.exp(-ms / tau));

/** @param {{ n?: number, radio: number, agua: number, gramos?: number, grano?: number, semilla?: number }} o   en metros: radio de adentro del vaso, altura del agua, lado del grano mediano dibujado; gramos: lo más que se echa */
export function crearGranos({ n = 1200, radio, agua, gramos = 8, grano = 0.0009, semilla = 7 }) {
  let s = semilla >>> 0; const azar = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const APRETADO = 1.2e6, LADERA = Math.tan(24 * Math.PI / 180), ORILLA = radio - grano, TOPE_Y = agua - grano;      // g/m³ de la sal suelta; ladera bajo el agua
  const G = Array.from({ length: n }, () => { const h = azar(); return { d: 0.35 + 0.95 * azar(), a: azar() * 6.283, r: Math.sqrt(azar()), h: 1 - h * h * 0.8, lr: 0.2 + 0.75 * Math.sqrt(azar()), ly: 0.08 + 0.86 * azar(), sube: 0.55 + 0.45 * azar(), pesa: 180 + 260 * azar(), x: 0 }; });
  const datos = new Float32Array(n * 4), PASOS = 96, D = 1.3;      // x, y, z, lado
  /** cuánto queda si todos adelgazaron q: tabla de los primeros m granos, rehecha solo cuando se echa más */ let tabla = new Float64Array(PASOS + 1), de = -1, giro = 0, monton = { radio: 0, alto: 0 };
  const rehacer = (/** @type {number} */ m) => { de = m; for (let k = 0; k <= PASOS; k++) { const q = D * k / PASOS; let v = 0; for (let i = 0; i < m; i++) { const e = G[i].d - q; if (e > 0) v += e * e * e; } tabla[k] = v; } };
  const adelgazo = (/** @type {number} */ f) => {      // tabla baja de tabla[0] a 0
    if (f >= 1 || !tabla[0]) return 0; if (f <= 0) return D; const v = f * tabla[0]; let a = 0, b = PASOS; while (b - a > 1) { const m = (a + b) >> 1; if (tabla[m] > v) a = m; else b = m; }
    const p = Math.cbrt(tabla[a]), q = Math.cbrt(tabla[b]); return D * (a + (p > q ? (p - Math.cbrt(v)) / (p - q) : 0)) / PASOS;
  };
  return {
    datos, get monton() { return monton; }, /** rad/s del agua: sigue a la varilla y se frena sola */ get agua() { return giro; },
    /** @param {number} ms @param {{ echados: number, quedan: number, giro: number }} e   gramos que ya cayeron, gramos sin disolver, rad/s de la varilla con su signo */
    paso(ms, e) {
      const m = Math.round(n * limita(e.echados / gramos, 0, 1)); if (m !== de) rehacer(m);
      const f = e.echados > 0 ? limita(e.quedan / e.echados, 0, 1) : 0, q = adelgazo(f), sigue = Math.abs(e.giro) > Math.abs(giro); giro = hacia(giro, e.giro * 0.7, ms, sigue ? 350 : 900); if (!e.giro && Math.abs(giro) < 0.01) giro = 0;
      const vol = e.quedan / APRETADO, r = Math.min(ORILLA, Math.cbrt(3 * vol / (Math.PI * LADERA))), alto = Math.min(TOPE_Y, r * LADERA); monton = { radio: r, alto };
      const alza = suave((Math.abs(giro) - 0.8) / 4.5); let ven = 0;
      for (let i = 0; i < n; i++) {
        const g = G[i], j = i * 4, lado = i < m ? Math.max(0, g.d - q) * grano : 0; if (lado > 0) ven++;
        g.x = hacia(g.x, alza * g.sube, ms, alza * g.sube > g.x ? g.pesa * 1.4 : g.pesa * 2); const k = suave(g.x);
        g.a += giro * (0.25 + 0.75 * k) * (1.1 - 0.35 * g.lr) * suave(g.x * 6) * ms / 1000;      // solo giran los que el agua ya levantó
        const rr = Math.min(ORILLA, g.r * r + (g.lr * ORILLA - g.r * r) * k), y = grano / 2 + (1 - g.r) * alto * g.h * (1 - k) + g.ly * TOPE_Y * k;
        datos[j] = Math.cos(g.a) * rr; datos[j + 1] = Math.min(TOPE_Y, y); datos[j + 2] = Math.sin(g.a) * rr; datos[j + 3] = lado;
      }
      return ven;
    },
  };
}

/** Los granos que van cayendo de la cucharadita: uno por cada `vale` gramos, sin amontonarse. @param {{ g: number, k: number }[]} vuelo   de crearEchar().vuelo @param {{ x: number, y: number, z: number }} boca @param {number} piso @param {Float32Array} datos @param {{ vale: number, grano?: number, ancho?: number }} o @returns {number} cuántos */
export function granosQueCaen(vuelo, boca, piso, datos, { vale, grano = 0.0009, ancho = 0.004 }) {
  let c = 0, junta = 0; const tope = datos.length / 4;
  for (const v of vuelo) { junta += v.g / vale; while (junta >= 1 && c < tope) { junta--; const a = c * 2.4, r = ancho * Math.sqrt(((c * 7) % 11) / 11), j = c++ * 4; datos[j] = boca.x + Math.cos(a) * r * (0.6 + 0.6 * v.k); datos[j + 1] = boca.y - (boca.y - piso) * v.k * v.k; datos[j + 2] = boca.z + Math.sin(a) * r * (0.6 + 0.6 * v.k); datos[j + 3] = grano * (0.7 + 0.5 * ((c * 5 % 7) / 7)); } }
  return c;
}
