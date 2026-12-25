// Las plantas de El canal que flotan o salen del agua. Todo por código, en centímetros. Especies que se han registrado en Xochimilco:
//   - lirio acuático (Eichhornia crassipes): invasora; flota con sus peciolos inflados y sus raíces cuelgan como plumas;
//   - ninfa amarilla (Nymphaea mexicana): hojas redondas con una entrada, moradas por abajo, y flor amarilla arriba del agua;
//   - tule (Typha): varas con su espiga café;
//   - cola de zorro (Ceratophyllum demersum): sumergida, con coronas de hojas finas, más juntas en la punta.
// Los ahuejotes (Salix bonplandiana) están en escena.js. Fuentes y lo que falta verificar: docs/el-canal.md, «Vegetación».
import * as THREE from "three";

const V = /* glsl */ `varying vec3 vP, vN, vC; varying vec2 vU; attribute vec3 aC; uniform float uT;
void main() { vU = uv; vC = aC; vec4 p = modelMatrix * instanceMatrix * vec4(position, 1.); vec3 q = instanceMatrix[3].xyz; float a = uT * .7 + q.x * .05 + q.y * .03;
  p.z += sin(a) * .5 * step(-8., p.z); float hh = clamp((-p.z - 2.) / 148., 0., 1.), cuelga = 236. * hh * (1. - hh); p.x += sin(a * .8 + p.z * .035) * cuelga * .06; p.y += cos(a * .6 + p.z * .03) * cuelga * .05; float sube = max(0., p.z - 4.); p.x += sin(a * 1.3) * sube * .03;
  if (cameraPosition.z < 0. && p.z > -1.4 && p.z < 3.) p.z = p.z * .3 - 1.;                      // vistas desde abajo, las hojas que flotan tocan el agua: no asoman a medias
  mat3 g = mat3(instanceMatrix); vP = p.xyz; vN = normalize(mat3(modelMatrix) * g * (normal / vec3(dot(g[0], g[0]), dot(g[1], g[1]), dot(g[2], g[2])))); gl_Position = projectionMatrix * viewMatrix * p; }`;
const F = /* glsl */ `varying vec3 vP, vN, vC; varying vec2 vU;
void main() { vec3 P = deLado(vP), N = normalize(vN), W = normalize(P - cameraPosition); if (dot(N, W) > 0.) N = -N; vec3 col = vC; bool hoja = vU.x < 1.5;
  if (hoja) col *= (.84 + .22 * ruido(vU * 9. + vP.xy * .05)) * (.88 + .20 * smoothstep(.55, 1., abs(sin(vU.y * 38.)))); float tras = pow(max(0., dot(W, uSol)), 3.);
  vec3 luz = alumbra(col, P, N, .35); if (P.z > 0.) luz += col * vec3(1.05, .95, .45) * tras * .9 + vec3(1., .86, .62) * pow(max(0., dot(reflect(W, N), uSol)), 24.) * .35; else luz += col * vec3(1.25, .95, .55) * (hoja ? 1.15 : .55) * exp(P.z * .012);
  col = luz; gl_FragColor = vec4(conAgua(col, P), 1.); }`;

export function crearPlantas({ mat, pon, az, poco, suelo, orilla }) {
  const nueva = () => ({ P: /** @type {number[]} */ ([]), C: /** @type {number[]} */ ([]), T: /** @type {number[]} */ ([]), I: /** @type {number[]} */ ([]) });
  const cierra = (g) => { const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(g.P, 3)); b.setAttribute("aC", new THREE.Float32BufferAttribute(g.C, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(g.T, 2)); b.setIndex(g.I); b.computeVertexNormals(); return b; };
  /** una red de n × m puntos: f(u, v) → [x, y, z, r, g, b] */
  const red = (g, n, m, f, tipo = 0) => { const b = g.P.length / 3; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const q = f(i / n, j / m); g.P.push(q[0], q[1], q[2]); g.C.push(q[3], q[4], q[5]); g.T.push(tipo ? 2 : i / n, j / m); } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const q = b + i * (m + 1) + j, w = q + m + 1; g.I.push(q, w, q + 1, q + 1, w, w + 1); } };
  const lerp3 = (a, b, k) => a.map((x, i) => x + (b[i] - x) * k);
  /** un tallo entre dos puntos con radio r(k) y color c(k) */
  const tallo = (g, A, B, r, c, comba = [0, 0, 0], N = 6, M = 6) => red(g, N, M, (k, h) => { const s = 4 * k * (1 - k), p = [0, 1, 2].map((i) => A[i] + (B[i] - A[i]) * k + comba[i] * s), a = h * Math.PI * 2, R = r(k); return [p[0] + Math.cos(a) * R, p[1] + Math.sin(a) * R, p[2], ...c(k)]; }, 1);

  // ---------------------------------------------------------------- lirio acuático: una roseta
  const lirio = (flor) => {
    const g = nueva(), H = poco ? 5 : 8, verde = [0.20, 0.50, 0.13], claro = [0.52, 0.76, 0.22];
    for (let i = 0; i < H; i++) {
      const a = i * 2.4 + az(-0.2, 0.2), k = i / H, alto = 7 + 11 * (1 - k) + az(-1, 2), abre = 3 + 9 * k, c = Math.cos(a), s = Math.sin(a), punta = [c * abre, s * abre, alto];
      tallo(g, [c * 0.8, s * 0.8, -1], punta, (q) => 0.45 + 1.15 * Math.exp(-Math.pow((q - 0.3) * 4.2, 2)), (q) => lerp3([0.62, 0.80, 0.36], verde, q), [c * 1.2, s * 1.2, 0], 6, 6);   // el peciolo inflado: por eso flota
      const L = az(7.5, 10.5), W = L * 0.52, t = 0.35 + 0.75 * k;                                       // la hoja, casi redonda y un poco ahuecada
      red(g, 5, 6, (u, v) => { const y = (v - 0.5) * 2, an = W * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.93 + 0.05)), 0.62), l = u * L, hue = 1.6 * y * y + 0.6 * Math.sin(u * 3), x = l * Math.cos(1.05 - t), z = l * Math.sin(1.05 - t) + hue; return [punta[0] + c * x - s * y * an, punta[1] + s * x + c * y * an, punta[2] + z, ...lerp3(verde, claro, 0.25 + 0.6 * u + (Math.abs(y) < 0.1 ? 0.25 : 0))]; });
    }
    if (flor) {                                              // la espiga: seis tépalos lilas por flor; el de arriba, con su mancha amarilla
      tallo(g, [0, 0, 0], [1, 0.5, 21], () => 0.5, () => [0.34, 0.56, 0.20]);
      for (let f = 0; f < 7; f++) { const a = f * 2.3, z = 15 + f * 1.55, cx = Math.cos(a) * 2.1 + z / 21, cy = Math.sin(a) * 2.1, n = new THREE.Vector3(Math.cos(a), Math.sin(a), 0.55).normalize(), u0 = new THREE.Vector3(-Math.sin(a), Math.cos(a), 0), w0 = new THREE.Vector3().crossVectors(n, u0);
        for (let p = 0; p < 6; p++) { const b = (p / 6) * 6.283 + Math.PI / 2; red(g, 3, 2, (u, v) => { const l = u * 3.1, an = 1.05 * Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.1)) * (v - 0.5) * 2, x = Math.cos(b) * l - Math.sin(b) * an, y = Math.sin(b) * l + Math.cos(b) * an, h = 1.4 * Math.sin(u * 2.2), col = p === 0 && u > 0.2 && u < 0.8 && v === 0.5 ? [1, 0.84, 0.16] : lerp3([0.50, 0.32, 0.80], [0.84, 0.72, 0.99], u); return [cx + u0.x * x + w0.x * y + n.x * h, cy + u0.y * x + w0.y * y + n.y * h, z + u0.z * x + w0.z * y + n.z * h, ...col]; }, 1); } }
    }
    for (let i = 0; i < (poco ? 6 : 12); i++) { const a = i * 2.1, r = az(0.3, 2.2), l = az(12, 30), c = Math.cos(a), s = Math.sin(a), b = g.P.length / 3;   // raíces: una tira con barbas a los lados
      for (let k = 0; k <= 7; k++) { const q = k / 7, x = c * (r + q * 3), y = s * (r + q * 3), w = 0.9 * Math.sin(Math.PI * (q * 0.85 + 0.12)); for (const l2 of [-1, 1]) { g.P.push(x - s * w * l2, y + c * w * l2, -1 - q * l + (k % 2) * 0.4); g.C.push(0.20 - 0.05 * q, 0.13, 0.20); g.T.push(2, q); } if (k) { const j = b + k * 2; g.I.push(j - 2, j - 1, j, j - 1, j + 1, j); } } }
    return cierra(g);
  };
  // ---------------------------------------------------------------- ninfa: hoja, flor y sus tallos largos hasta el fondo
  const almohada = () => { const g = nueva(); for (const abajo of [0, 1]) red(g, 4, poco ? 26 : 36, (u, v) => { const a = 0.16 + v * (6.283 - 0.32), r = 11 * u, mancha = Math.sin(a * 7 + u * 9) * Math.sin(a * 3 - u * 5) > 0.45 && u > 0.2 && u < 0.92, orla = u > 0.96; return [Math.cos(a) * r, Math.sin(a) * r, 0.5 - abajo * 0.12 + Math.pow(u, 6) * (0.7 + 0.5 * Math.sin(a * 5)), ...(abajo ? lerp3([0.52, 0.20, 0.30], [0.62, 0.30, 0.34], u) : orla ? [0.58, 0.40, 0.22] : lerp3([0.42, 0.66, 0.24], mancha ? [0.34, 0.30, 0.16] : [0.17, 0.50, 0.20], 0.35 + 0.65 * u))]; }); return cierra(g); };
  /** el tallo largo, de 1 cm: cada quien lo estira hasta SU fondo */
  const hastaElFondo = (r, c0, dx, dy) => { const g = nueva(); tallo(g, [0, 0, 0], [dx, dy, -1], (k) => r * (1 - 0.25 * k), (k) => lerp3(c0, [0.30, 0.30, 0.15], k), [dx * 1.4, -dy, 0], poco ? 16 : 26, 5); return cierra(g); };
  const florNinfa = () => { const g = nueva(); tallo(g, [0, 0, 7], [0, 0, 0], () => 0.32, () => [0.40, 0.56, 0.20], [0, 0, 0], 2, 5);
    for (const [n, l, abre, z] of [[8, 6.4, 1.05, 7], [8, 5.7, 0.72, 7.3], [7, 4.6, 0.42, 7.6]]) for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + l, c = Math.cos(a), s = Math.sin(a); red(g, 4, 2, (u, v) => { const an = l * 0.21 * Math.sin(Math.PI * Math.min(1, u * 0.9 + 0.08)) * (v - 0.5) * 2, r = 0.6 + l * u * Math.sin(abre), h = l * u * Math.cos(abre) + 1.1 * u * u; return [c * r - s * an, s * r + c * an, z + h, ...lerp3([0.98, 0.74, 0.10], [1, 0.93, 0.38], u)]; }, 1); }
    for (let i = 0; i < 14; i++) { const a = i * 2.4, r = 0.3 + i * 0.07; tallo(g, [Math.cos(a) * r, Math.sin(a) * r, 7.4], [Math.cos(a) * r * 1.6, Math.sin(a) * r * 1.6, 9.6], () => 0.16, () => [1, 0.62, 0.08], [0, 0, 0], 2, 3); } return cierra(g); };
  // ---------------------------------------------------------------- tule: la vara y su espiga café
  const tule = () => { const g = nueva(); tallo(g, [0, 0, -10], [2, 1, 172], (k) => 0.62 - 0.3 * k, (k) => lerp3([0.30, 0.46, 0.14], [0.60, 0.68, 0.26], k), [3, 0, 0], 8, 5); tallo(g, [1.75, 0.9, 140], [1.95, 1, 160], (k) => 1.35 * Math.pow(Math.sin(Math.PI * Math.min(1, k * 0.94 + 0.03)), 0.22), () => [0.42, 0.22, 0.09], [0, 0, 0], 6, 8); return cierra(g); };

  // ---------------------------------------------------------------- cola de zorro: un tallo con coronas de hojas finas
  const cola = () => { const g = nueva(), W = poco ? 9 : 15, H = poco ? 6 : 8, en = (k) => [Math.sin(k * 2.6) * 4, Math.cos(k * 2.1) * 3 - 3, 46 * k]; for (let i = 0; i < 6; i++) tallo(g, en(i / 6), en((i + 1) / 6), () => 0.22, () => [0.34, 0.42, 0.14], [0, 0, 0], 1, 4);
    for (let i = 0; i < W; i++) { const k = 0.06 + 0.94 * Math.pow(i / (W - 1), 0.72), p = en(k), l = 5.4 - 2.6 * Math.pow(k, 4), col = lerp3([0.14, 0.36, 0.12], [0.50, 0.76, 0.22], k); for (let j = 0; j < H; j++) { const a = (j / H) * 6.283 + i * 0.7, c = Math.cos(a), s = Math.sin(a); red(g, 3, 1, (u, v) => { const an = 0.34 * (1 - u * 0.75) * (v - 0.5) * 2; return [p[0] + c * l * u - s * an, p[1] + s * l * u + c * an, p[2] + l * (0.18 * u + 0.62 * u * u), ...lerp3(col, [0.62, 0.84, 0.34], u * 0.5)]; }, 1); } } return cierra(g); };

  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), m = mat(V, F, {}, { side: THREE.DoubleSide });
  /** @param {any} geo @param {number[][]} L cada una: x, y, z, tamaño, giro, ladeo, alto (si es otro) */
  const siembra = (geo, L) => { if (!L.length) return; const x = pon(geo, m, undefined, L.length === 1 ? 2 : L.length); L.forEach(([a, b, c, s, g, l = 0, alto = s], i) => { e.set(l, l * 0.6, g); M.compose(new THREE.Vector3(a, b, c), q.setFromEuler(e), new THREE.Vector3(s, s, alto)); x.setMatrixAt(i, M); if (L.length === 1) x.setMatrixAt(1, M.multiply(new THREE.Matrix4().makeScale(0, 0, 0))); }); };
  // nunca encima del camino de la cámara: entra al agua entre (−36, −64) y (−13, −4)
  // ni justo enfrente de quien busca: el camino de la vista queda libre
  const libre = (x, y) => Math.hypot(x + 25, y + 34) > 34 && suelo(x, y) < -24 && !(y > -12 && y < 130 && Math.abs(x + 13 - (y + 4) * 0.14) < 20 + Math.max(0, y) * 0.16);
  const cuna = (L, cx, cy, n, dx, dy, s0, s1) => { for (let i = 0, v = 0; i < n && v < n * 12; v++) { const x = cx + az(-dx, dx), y = cy + az(-dy, dy), s = az(s0, s1); if (!libre(x, y) || L.some((p) => Math.hypot(p[0] - x, p[1] - y) < 8.5 * (p[3] + s) * 0.62)) continue; L.push([x, y, 0, s, az(0, 6.283), az(-0.1, 0.1)]); i++; } };
  const A = [], B = [], k = poco ? 0.55 : 1;
  cuna(A, -168, 62, 20 * k, 44, 66, 0.9, 1.35); cuna(A, -206, 190, 18 * k, 34, 60, 0.9, 1.3); cuna(A, 178, 150, 30 * k, 48, 96, 0.9, 1.35); cuna(A, 176, -28, 16 * k, 46, 46, 1, 1.4); cuna(A, 196, 430, 16 * k, 30, 90, 1, 1.3); cuna(A, -196, 560, 14 * k, 26, 90, 1, 1.3);
  A.forEach((p, i) => { if (i % 5 === 1) B.push(p); }); siembra(lirio(false), A.filter((_, i) => i % 5 !== 1)); siembra(lirio(true), B);
  const N = [], f = []; cuna(N, 66, 24, 13 * k, 62, 60, 0.75, 1.35); cuna(N, -96, 6, 7 * k, 34, 46, 0.7, 1.2); cuna(N, 40, 196, 13 * k, 90, 70, 0.8, 1.4); cuna(N, -70, 300, 9 * k, 60, 60, 0.8, 1.3);
  for (const p of N) { p[5] = 0; const fx = p[0] + az(-6, 6), fy = p[1] - 13 * p[3]; if (f.length < 9 && az() < 0.34 && libre(fx, fy)) f.push([fx, fy, 0, az(0.95, 1.35), az(0, 6)]); } siembra(almohada(), N); siembra(florNinfa(), f);
  // cada tallo baja hasta el lodo de donde de verdad nace, y gira si pasaría enfrente de la cara del ajolote
  const pie = (x, y, s, g, dx, dy, k) => { const c = Math.cos(g), n = Math.sin(g), q = 4 * k * (1 - k), a = s * (dx * k + dx * 1.4 * q), b = s * (dy * k - dy * q); return [x + c * a - n * b, y + n * a + c * b]; };
  const baja = (L, dx, dy) => L.map(([x, y, , s, g0]) => { let g = g0; for (let i = 0; i < 12 && [0.55, 0.7, 0.85, 1].some((k) => { const [a, b] = pie(x, y, s, g, dx, dy, k); return Math.hypot(a - 4, b - 189) < 30; }); i++) g = g0 + (i + 1) * 0.52; const [a, b] = pie(x, y, s, g, dx, dy, 1); return [x, y, 0.2, s, g, 0, -suelo(a, b) + 5, Math.hypot(a - 4, b - 189) < 24]; }).filter((p) => !p[7]);
  siembra(hastaElFondo(0.26, [0.62, 0.42, 0.30], 7, 9), baja(N, 7, 9)); siembra(hastaElFondo(0.30, [0.46, 0.60, 0.24], -8, 7), baja(f, -8, 7));
  const t = []; for (const [cx, cy, n, dx, dy] of [[-214, 372, 11, 16, 44], [-228, 178, 8, 12, 40], [220, 256, 11, 14, 44], [222, 620, 8, 16, 50], [-216, 760, 8, 16, 50], [118, orilla + 9, 5, 22, 7], [-150, orilla + 8, 5, 20, 6]]) for (let i = 0; i < n * k; i++) { const x = cx + az(-dx, dx), y = cy + az(-dy, dy); t.push([x, y, suelo(x, y) + 4, az(0.72, 1.12) * (cy < 0 ? 0.62 : 1), az(0, 6.283), az(-0.09, 0.09)]); }
  siembra(tule(), t);
  // en matas sobre el fondo; lejos de quien se esconde y del camino de la vista
  const z = []; for (const [cx, cy, n] of [[-58, 152, 9], [72, 158, 9], [-74, 262, 10], [66, 276, 10], [-44, 96, 5], [52, 92, 6], [-14, 318, 8], [104, 212, 7], [-108, 196, 7]]) for (let i = 0; i < n * k; i++) { const x = cx + az(-20, 20), y = cy + az(-17, 17); if (Math.hypot(x - 15, y - 196) < 34) continue; const s = az(0.62, 1.25); z.push([x, y, suelo(x, y) - 1, s, az(0, 6.283), az(-0.12, 0.12), s * az(0.8, 1.25)]); } siembra(cola(), z);
  return { hojas: [...A, ...N] };
}
