// Los detalles finos de cada material (punto del suéter, mezclilla, hebras del cabello, poros…) en una sola textura por capas, hecha al cargar.
// Se dibujan una vez aquí y no en cada punto de la pantalla: abre rápido, y de lejos se promedian solos, sin cuadrícula ni destellos.
// rg: hacia dónde se inclina el relieve · b: tono · a: otra cosa de ese material. Todas las capas se repiten sin costura.
import * as THREE from "three";

const N = 256, { sin, abs, floor, max, min, PI } = Math, T = new Float32Array(4096); { let s = 7; for (let i = 0; i < 4096; i++) { s = (s * 16807) % 2147483647; T[i] = s / 2147483647; } }
const az = (x, y, k) => T[(x * 73 + y * 1579 + k * 283) & 4095];
/** Ruido suave con px × py manchas por mosaico. */
function ruido(u, v, px, py, k) { const x = u * px, y = v * py, i = floor(x), j = floor(y), f = (x - i) ** 2 * (3 - 2 * (x - i)), g = (y - j) ** 2 * (3 - 2 * (y - j)), i0 = i % px, j0 = j % py, i1 = (i + 1) % px, j1 = (j + 1) % py; return (az(i0, j0, k) * (1 - f) + az(i1, j0, k) * f) * (1 - g) + (az(i0, j1, k) * (1 - f) + az(i1, j1, k) * f) * g; }
const fr = (x) => x - floor(x), nubes = (u, v, n, k) => 0.5 * ruido(u, v, n, n, k) + 0.3 * ruido(u, v, 2 * n, 2 * n, k + 1) + 0.2 * ruido(u, v, 4 * n, 4 * n, k + 2);
export const CAPA = { piel: 0, punto: 1, canal: 2, mezclilla: 3, bata: 4, lona: 5, cabello: 6, nubes: 7 };
// mide: ancho y alto del mosaico en alturas de alumno · f(u, v) → [relieve en alturas de alumno, tono, otra]
const CAPAS = [
  { mide: [0.06, 0.06], f: (u, v) => [0.00020 * (0.6 * ruido(u, v, 44, 44, 1) + 0.4 * ruido(u, v, 96, 96, 2)), nubes(u, v, 5, 3), 0] },
  { mide: [0.0368, 0.040], f: (u, v) => { const x = u * 4, fx = abs(fr(x) - 0.5), y = v * 5 + fx * 1.15, fy = fr(y), q = az(floor(x), floor(y) % 5, 9), h = max(0, 1 - ((fx - 0.25) / 0.27) ** 2) * (0.25 + 0.75 * max(0, sin(PI * fy)) ** 0.7) * (0.88 + 0.24 * q) + 0.16 * (ruido(u, v, 80, 26, 12) - 0.5); return [0.0024 * h, max(0, h), 0]; } },
  { mide: [0.0392, 0.040], f: (u, v) => { const x = abs(sin(PI * u * 4)) ** 0.8, h = x * (0.86 + 0.14 * sin(2 * PI * (v * 5 + abs(fr(u * 4) - 0.5) * 1.1))) + 0.12 * (ruido(u, v, 80, 26, 14) - 0.5); return [0.0028 * h, max(0, h), 0]; } },
  { mide: [0.040, 0.040], f: (u, v) => { const d = 0.5 + 0.5 * sin(2 * PI * 8 * (u + v) + 1.2 * (ruido(u, v, 12, 12, 16) - 0.5)); return [0.00045 * d, d, 0.6 * ruido(u, v, 120, 9, 17) + 0.4 * ruido(u, v, 60, 5, 18)]; } },
  { mide: [0.050, 0.050], f: (u, v) => { const h = 0.5 * ruido(u, v, 90, 9, 20) + 0.5 * ruido(u, v, 11, 80, 21); return [0.00016 * h, h, 0]; } },
  { mide: [0.034, 0.034], f: (u, v) => { const h = 0.5 * ruido(u, v, 34, 6, 24) + 0.5 * ruido(u, v, 7, 32, 25); return [0.00060 * h, h, 0]; } },
  // hebras: 48 a lo ancho, cada una con su tono, que ondean apenas y se juntan de a varias
  { mide: [0.060, 0.120], f: (u, v) => { const x = (u + 0.020 * (ruido(0, v, 1, 3, 30) - 0.5) + 0.010 * (ruido(0, v, 1, 7, 31) - 0.5) + 1) * 48, i = floor(x) % 48, r = 1 - (2 * fr(x) - 1) ** 2, g = ruido(fr(x / 48), v, 9, 2, 33), t = 0.42 * az(i, 0, 34) + 0.33 * g + 0.25 * ruido(fr(x / 48), v, 48, 5, 35); return [0.00030 * r + 0.0011 * g, t * (0.72 + 0.28 * r), r]; } },
  { mide: [1, 1], f: (u, v) => { const h = nubes(u, v, 4, 40); return [h, h, nubes(u, v, 6, 50)]; } },
];
let hecha = null;
/** { mapa, capas }: la textura y, por capa, [ancho, alto, pendiente más fuerte]. Se hace una sola vez. */
export function crearDetalles() {
  if (hecha) return hecha; const D = new Uint8Array(N * N * 4 * CAPAS.length), capas = [];
  CAPAS.forEach(({ mide, f }, k) => {
    const H = new Float32Array(N * N), b = k * N * N * 4, X = new Float32Array(N * N), Y = new Float32Array(N * N); let tope = 0;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const [h, t, o] = f(i / N, j / N), q = b + 4 * (j * N + i); H[j * N + i] = h; D[q + 2] = 255 * min(1, max(0, t)); D[q + 3] = 255 * min(1, max(0, o)); }
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const q = j * N + i; X[q] = (H[j * N + (i + 1) % N] - H[j * N + (i + N - 1) % N]) * N / 2 / mide[0]; Y[q] = (H[((j + 1) % N) * N + i] - H[((j + N - 1) % N) * N + i]) * N / 2 / mide[1]; tope = max(tope, abs(X[q]), abs(Y[q])); }
    for (let q = 0; q < N * N; q++) { D[b + 4 * q] = 127.5 + 127.5 * X[q] / tope; D[b + 4 * q + 1] = 127.5 + 127.5 * Y[q] / tope; } capas.push(new THREE.Vector3(...mide, tope));
  });
  const mapa = new THREE.DataArrayTexture(D, N, N, CAPAS.length); mapa.wrapS = mapa.wrapT = THREE.RepeatWrapping; mapa.magFilter = THREE.LinearFilter; mapa.minFilter = THREE.LinearMipmapLinearFilter; mapa.generateMipmaps = true; mapa.anisotropy = 8; mapa.needsUpdate = true;
  return hecha = { mapa: { value: mapa }, capas: { value: capas } };
}
