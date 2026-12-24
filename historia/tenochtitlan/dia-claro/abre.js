// abre.js — abre una parte del vuelo (datos/vuelo-N.bin): deshace lo que hizo fuentes/empaca_vuelo.py y entrega vértices e índices listos para la tarjeta.
// Corre en segundo plano (Worker) para que la cámara no brinque mientras llega lo que sigue; si el navegador no puede, dibuja.js llama a «abre» directo.
export const PASO = 32;      // bytes por vértice: pos 3 × f32 · normal 2 × i16 · textura 2 × f32 · dato 4 × u8 · luz 4 × u8
const CIFRA = [64, 512, 1024], LLANO = new Set([12, 15, 37, 45, 46, 47]), SOLC = [3, 2.805, 2.505], REBOTE = [.40, .35, .28], SOMBRA = [.50, .45, .37];
/** Lector de una columna de números guardados en zigzag con sus bytes separados. */
function columnas(b, r) { const [o, n, c, w] = r; return Array.from({ length: c }, (_, k) => { const a = new Int32Array(n), p = o + k * w * n; for (let i = 0; i < n; i++) { let u = b[p + i]; if (w > 1) u |= b[p + n + i] << 8; if (w > 2) u = (u | (b[p + 2 * n + i] << 16) | (b[p + 3 * n + i] << 24)) >>> 0; a[i] = u & 1 ? -((u >>> 1) + 1) : u >>> 1; } return a; }); }
function octa(x, y, z, o) { const s = Math.abs(x) + Math.abs(y) + Math.abs(z) || 1; x /= s; y /= s; if (z < 0) { const a = (1 - Math.abs(y)) * (x >= 0 ? 1 : -1), c = (1 - Math.abs(x)) * (y >= 0 ? 1 : -1); x = a; y = c; } o[0] = Math.round(x * 32767); o[1] = Math.round(y * 32767); }
const GRUPO = 192;
export function grupo(b, g, luz) {
  const n = g.v, nt = g.tri, sal = new ArrayBuffer(n * PASO), f = new Float32Array(sal), h = new Int16Array(sal), q = new Uint8Array(sal), I = new Uint32Array(nt * 3), P = new Int32Array(n * 3), X = new Int32Array(n * 2), D = new Uint8Array(n * 4), L = new Uint8Array(n), S = g.peso ? new Uint8Array(n * 4) : null, U = new Int32Array(g.u);
  const ci = columnas(b, g.i)[0], cp = columnas(b, g.pi)[0], po = columnas(b, g.pos), uv = columnas(b, g.uvm), da = columnas(b, g.dato), lu = columnas(b, g.luz)[0], no = columnas(b, g.nor), cf = columnas(b, g.cifra)[0], ps = S && columnas(b, g.peso), rr = columnas(b, g.r);
  let nv = 0, nu = 0, np = 0, nx = 0, cl = 0; const oc = [0, 0], nue = [0, 0, 0];
  for (let t = 0; t < nt; t++) {
    let m = 0; for (let k = 0; k < 3; k++) { const c = ci[t * 3 + k]; if (c === 0) { nue[m++] = k; I[t * 3 + k] = nv++; } else I[t * 3 + k] = nv - c; } if (!m) continue;
    let par = false, p = 0, r = 0, s = 0; if (m === 1 && t) { p = I[t * 3 + (nue[0] + 1) % 3]; r = I[t * 3 + (nue[0] + 2) % 3]; const a = I[t * 3 - 3], c = I[t * 3 - 2], d = I[t * 3 - 1]; if ((a === p || c === p || d === p) && (a === r || c === r || d === r)) { par = true; s = a !== p && a !== r ? a : c !== p && c !== r ? c : d; } }
    for (let e = 0; e < m; e++) {
      const i = I[t * 3 + nue[e]], j = i ? i - 1 : 0, ad = (A, w, k) => i ? (par ? A[p * w + k] + A[r * w + k] - A[s * w + k] : A[j * w + k]) : 0, c = cp[i];
      if (c === 0) { for (let k = 0; k < 3; k++) P[i * 3 + k] = ad(P, 3, k) + po[k][np]; np++; U[nu++] = i; } else { const v = U[nu - c]; for (let k = 0; k < 3; k++) P[i * 3 + k] = P[v * 3 + k]; }
      for (let k = 0; k < 4; k++) D[i * 4 + k] = ad(D, 4, k) + da[k][i]; L[i] = ad(L, 1, 0) + lu[i]; if (S) for (let k = 0; k < 4; k++) S[i * 4 + k] = ad(S, 4, k) + ps[k][i];
      if (!LLANO.has(D[i * 4])) { for (let k = 0; k < 2; k++) X[i * 2 + k] = ad(X, 2, k) + uv[k][nx]; nx++; }
    }
    const a = I[t * 3] * 3, c = I[t * 3 + 1] * 3, d = I[t * 3 + 2] * 3, x1 = P[c] - P[a], y1 = P[c + 1] - P[a + 1], z1 = P[c + 2] - P[a + 2], x2 = P[d] - P[a], y2 = P[d + 1] - P[a + 1], z2 = P[d + 2] - P[a + 2], gx = y1 * z2 - z1 * y2, gy = z1 * x2 - x1 * z2, gz = x1 * y2 - y1 * x2, gl = Math.hypot(gx, gy, gz) || 1;
    for (let e = 0; e < m; e++) {
      const i = I[t * 3 + nue[e]], o = i * 8; cl += cf[i]; octa(gx / gl, gy / gl, gz / gl, oc); const w = CIFRA[cl], ox = Math.max(-32767, Math.min(32767, oc[0] + no[0][i] * w)), oy = Math.max(-32767, Math.min(32767, oc[1] + no[1][i] * w));
      let vx = ox / 32767, vy = oy / 32767, vz = 1 - Math.abs(vx) - Math.abs(vy); if (vz < 0) { const u = (1 - Math.abs(vy)) * (vx >= 0 ? 1 : -1); vy = (1 - Math.abs(vx)) * (vy >= 0 ? 1 : -1); vx = u; } const l = Math.hypot(vx, vy, vz); vx /= l; vy /= l; vz /= l;
      f[o] = P[i * 3] * .001; f[o + 1] = P[i * 3 + 1] * .001; f[o + 2] = P[i * 3 + 2] * .001; h[o * 2 + 6] = ox; h[o * 2 + 7] = oy;
      if (LLANO.has(D[i * 4])) { if (Math.abs(vz) > .7) { f[o + 4] = f[o]; f[o + 5] = f[o + 1]; } else { const u = Math.hypot(vx, vy); f[o + 4] = (f[o + 1] * vx - f[o] * vy) / u; f[o + 5] = f[o + 2]; } } else { f[o + 4] = X[i * 2] / 1024; f[o + 5] = X[i * 2 + 1] / 1024; }
      const y = o * 4 + 24, ve = L[i] / 255, up = .5 + .5 * vz; for (let k = 0; k < 4; k++) q[y + k] = D[i * 4 + k];
      for (let k = 0; k < 3; k++) { const C = luz.cielo[k], v = C * up * ve + (1 - up) * REBOTE[k] * (SOLC[k] * luz.alto + C) * (.35 + .65 * ve) + up * (1 - ve) * SOMBRA[k] * (SOLC[k] * .30 + C * .6); q[y + 4 + k] = Math.round(Math.sqrt(Math.min(Math.max(v / 2, 0), 1)) * 255); } q[y + 7] = L[i];
    }
  }
  const R = new Uint8Array(nt * 8), ac = new Uint8Array(8); for (let t = 0; t < nt; t++) for (let k = 0; k < 8; k++) R[t * 8 + k] = ac[k] += rr[k][t];
  // grupos de triángulos vecinos: esfera que los encierra y, por clase, en qué segundos aparece alguno. La página descarta grupos enteros
  const nc = Math.ceil(nt / GRUPO), C = new Float32Array(nc * 4), M = new Uint32Array(nc * 4), base = g.base || 0;
  for (let c = 0; c < nc; c++) {
    const a = c * GRUPO, z = Math.min(nt, a + GRUPO), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let k = a * 3; k < z * 3; k++) for (let e = 0; e < 3; e++) { const x = f[I[k] * 8 + e]; if (x < lo[e]) lo[e] = x; if (x > hi[e]) hi[e] = x; }
    for (let e = 0; e < 3; e++) C[c * 4 + e] = (lo[e] + hi[e]) / 2; C[c * 4 + 3] = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2;
    for (let t = a; t < z; t++) for (let k = 0; k < 4; k++) { const p = R[t * 8 + k * 2], u = R[t * 8 + k * 2 + 1]; if (p !== 255) M[c * 4 + k] |= ((u >= 31 ? 0xffffffff : (1 << (u + 1)) - 1) & ~((1 << p) - 1)) >>> 0; }
  }
  if (base) for (let k = 0; k < I.length; k++) I[k] += base;
  return { v: sal, i: I, r: R, s: S, c: C, m: M };
}
/** datos: bytes comprimidos de una parte; g: sus dos grupos (lo común y lo tallado con pigmento) según vuelo.json; luz: { cielo, alto } */
export async function abre(datos, g, luz) { const b = new Uint8Array(await new Response(new Blob([datos]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()); return g.map(x => x && grupo(b, x, luz)); }
if (typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope) self.onmessage = async ({ data: d }) => { try { const g = await abre(d.datos, d.g, d.luz); self.postMessage({ id: d.id, g }, g.filter(Boolean).flatMap(x => [x.v, x.i.buffer, x.r.buffer, x.c.buffer, x.m.buffer, ...(x.s ? [x.s.buffer] : [])])); } catch (e) { self.postMessage({ id: d.id, error: String(e) }); } };
