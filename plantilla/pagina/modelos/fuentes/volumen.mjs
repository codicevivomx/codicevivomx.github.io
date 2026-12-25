// volumen.mjs — formas suaves por distancia (como plastilina): se unen, se restan y se vuelven malla. Solo cuentas.
// Una forma es una función f(x, y, z) → distancia a la superficie en metros (negativa adentro).
const { sqrt, min, max, hypot, abs } = Math;
export const limitar = (x, a = 0, b = 1) => min(b, max(a, x));
const mezcla = (a, b, t) => a + (b - a) * t;

// f.curvas y f.bolas: por dónde va cada mechón y dónde está cada rizo. Sobreviven al unir y al arrugar, para saber hacia dónde corre el cabello
export const esfera = ([a, b, c], r) => Object.assign((x, y, z) => hypot(x - a, y - b, z - c) - r, { bolas: [[a, b, c, r]] });
const lleva = (nueva, ...de) => { for (const k of ["curvas", "bolas"]) { const l = de.flatMap((f) => f[k] || []); if (l.length) nueva[k] = l; } return nueva; };
export const elipsoide = ([a, b, c], [p, q, s]) => (x, y, z) => {
  x -= a; y -= b; z -= c; const k0 = hypot(x / p, y / q, z / s), k1 = hypot(x / (p * p), y / (q * q), z / (s * s));
  return k1 < 1e-9 ? -min(p, q, s) : k0 * (k0 - 1) / k1;
};
/** Tramo de a → b con las puntas redondas, de radio ra → rb. */
export const tramo = (a, b, ra, rb = ra) => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l2 = d[0] ** 2 + d[1] ** 2 + d[2] ** 2;
  return (x, y, z) => { x -= a[0]; y -= a[1]; z -= a[2]; const t = limitar((x * d[0] + y * d[1] + z * d[2]) / l2); return hypot(x - d[0] * t, y - d[1] * t, z - d[2] * t) - mezcla(ra, rb, t); };
};
/** Un mechón o un tubo: sigue los puntos (curva suave) y cambia de radio. aplana: menos de 1 lo aplasta a lo largo de «n». */
export const mechon = (puntos, radios, k = 0.004, pasos = 5) => {
  const P = [], R = [], n = puntos.length, en = (i) => puntos[max(0, min(n - 1, i))];
  for (let i = 0; i < n - 1; i++) for (let s = 0; s < pasos; s++) {
    const t = s / pasos, [a, b, c, d] = [en(i - 1), en(i), en(i + 1), en(i + 2)];
    P.push([0, 1, 2].map((e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t ** 3))); R.push(mezcla(radios[i], radios[i + 1], t));
  }
  P.push(puntos.at(-1)); R.push(radios.at(-1));
  return Object.assign(une(k, ...P.slice(1).map((p, i) => tramo(P[i], p, R[i], R[i + 1]))), { curvas: [{ P, R }] });
};
/** Caja de medio lado h y orilla redonda r; giro en radianes alrededor de X, Y, Z. */
export const caja = ([a, b, c], h, r, giro = [0, 0, 0]) => { const q = girado(giro), H = h.map((v) => v - r); return (x, y, z) => { const p = q(x - a, y - b, z - c), dx = abs(p[0]) - H[0], dy = abs(p[1]) - H[1], dz = abs(p[2]) - H[2]; return hypot(max(dx, 0), max(dy, 0), max(dz, 0)) + min(max(dx, dy, dz), 0) - r; }; };
/** Anillo acostado (eje Y), ovalado: R = [radio en x, radio en z]. */
export const anillo = ([a, b, c], [rx, rz], r, giro = [0, 0, 0], alto = 1) => { const q = girado(giro); return (x, y, z) => { const p = q(x - a, y - b, z - c), l = hypot(p[0] / rx, p[2] / rz) || 1e-6, m = hypot(p[0], p[2]); return hypot(m - m / l, p[1] / alto) * (alto < 1 ? alto : 1) - r; }; };
function girado([gx, gy, gz]) {                              // de mundo a pieza: el giro al revés
  const [cx, sx, cy, sy, cz, sz] = [gx, gy, gz].flatMap((g) => [Math.cos(-g), Math.sin(-g)]);
  return (x, y, z) => { let t = x * cz - y * sz; y = x * sz + y * cz; x = t; t = x * cy + z * sy; z = z * cy - x * sy; x = t; t = y * cx - z * sx; return [x, t, y * sx + z * cx]; };
}
const minSuave = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * 0.25; };
export const une = (k, ...f) => lleva((x, y, z) => { let d = f[0](x, y, z); for (let i = 1; i < f.length; i++) d = k ? minSuave(d, f[i](x, y, z), k) : min(d, f[i](x, y, z)); return d; }, ...f);
export const quita = (k, f, ...g) => lleva((x, y, z) => { let d = f(x, y, z); for (const h of g) d = -minSuave(-d, h(x, y, z), k); return d; }, f);
export const comun = (k, f, g) => (x, y, z) => -minSuave(-f(x, y, z), -g(x, y, z), k);
export const espejo = (f) => (x, y, z) => f(-x, y, z);
export const engorda = (f, r) => (x, y, z) => f(x, y, z) - r;
export const arruga = (f, g) => lleva((x, y, z) => f(x, y, z) - g(x, y, z), f);      // g: relieve en metros
/** Mueve una forma hecha en su propio espacio. M: columnas X, Y, Z (unitarias) y origen O. */
export const coloca = (f, X, Y, Z, O) => (x, y, z) => { x -= O[0]; y -= O[1]; z -= O[2]; return f(x * X[0] + y * X[1] + z * X[2], x * Y[0] + y * Y[1] + z * Y[2], x * Z[0] + y * Z[1] + z * Z[2]); };

export function normal(f, x, y, z, e = 4e-4) {
  const a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e), l = sqrt(a * a + b * b + c * c) || 1; return [a / l, b / l, c / l];
}
/** Malla de una forma dentro de la caja [min, max], con cuadros de lado «paso». Los vértices caen sobre la superficie y la
 *  normal es la de la forma, no la de los triángulos: por eso la sombra sale limpia con pocos. → { p, n, i } */
export function malla(f, [lo, hi], paso) {
  const N = [0, 1, 2].map((e) => Math.ceil((hi[e] - lo[e]) / paso) + 1), [nx, ny, nz] = N, V = new Float32Array(nx * ny * nz), id = (i, j, k) => (k * ny + j) * nx + i;
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) V[id(i, j, k)] = f(lo[0] + i * paso, lo[1] + j * paso, lo[2] + k * paso);
  const cual = new Int32Array(nx * ny * nz).fill(-1), p = [], n = [], ix = [];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let sx = 0, sy = 0, sz = 0, m = 0, mask = 0;
    for (let c = 0; c < 8; c++) if (V[id(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2))] < 0) mask |= 1 << c;
    if (mask === 0 || mask === 255) continue;
    for (let c = 0; c < 8; c++) for (const e of [1, 2, 4]) if (!(c & e)) {
      const d = c | e; if ((mask >> c & 1) === (mask >> d & 1)) continue;
      const a = V[id(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2))], b = V[id(i + (d & 1), j + (d >> 1 & 1), k + (d >> 2))], t = a / (a - b);
      sx += (c & 1) + (e === 1 ? t : 0); sy += (c >> 1 & 1) + (e === 2 ? t : 0); sz += (c >> 2) + (e === 4 ? t : 0); m++;
    }
    let x = lo[0] + (i + sx / m) * paso, y = lo[1] + (j + sy / m) * paso, z = lo[2] + (k + sz / m) * paso;
    for (let it = 0; it < 4; it++) { const d = f(x, y, z), g = normal(f, x, y, z); const s = limitar(d, -paso * 0.5, paso * 0.5); x -= g[0] * s; y -= g[1] * s; z -= g[2] * s; }
    cual[id(i, j, k)] = p.length / 3; p.push(x, y, z); n.push(...normal(f, x, y, z));
  }
  const cara = (a, b, c, d, al) => { if (min(a, b, c, d) < 0) return; if (al) ix.push(a, b, c, a, c, d); else ix.push(a, c, b, a, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = V[id(i, j, k)] < 0;
    if (s !== V[id(i + 1, j, k)] < 0) cara(cual[id(i, j - 1, k - 1)], cual[id(i, j, k - 1)], cual[id(i, j, k)], cual[id(i, j - 1, k)], s);
    if (s !== V[id(i, j + 1, k)] < 0) cara(cual[id(i - 1, j, k - 1)], cual[id(i - 1, j, k)], cual[id(i, j, k)], cual[id(i, j, k - 1)], s);
    if (s !== V[id(i, j, k + 1)] < 0) cara(cual[id(i - 1, j - 1, k)], cual[id(i, j - 1, k)], cual[id(i, j, k)], cual[id(i - 1, j, k)], s);
  }
  return { p, n, i: ix };
}
