// texturas-detalle.mjs — Texturas de detalle repetibles (Taller Códice Vivo, lote 2.6): 512 px, procedurales, sin fotos.
//     node plantilla/modelos/taller/fuentes/texturas-detalle.mjs       (requiere ffmpeg con libwebp)
// Salida en plantilla/modelos/taller/: detalle-madera.webp, detalle-concreto.webp, detalle-metal.webp (gris, calidad 80).
// Gris medio = neutro: la página multiplica el color por (2 × textura) mezclado con una fuerza (ver.html), así que
// no oscurece ni aclara en promedio; solo quita el «look de plastilina».
// Repetibles: todo el ruido es periódico (rejillas que dividen 512) y las bandas tienen un número entero de ciclos.
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const N = 512;
const SALIDA = join(dirname(fileURLToPath(import.meta.url)), "..");

// Ruido de valor periódico: rejilla px × py (enteros), interpolación suave, semilla.
function hash(i, j, s) {
  let h = (i * 374761393 + j * 668265263 + s * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function ruido(x, y, px, py, s) {           // x, y en [0, 1)
  const fx = x * px, fy = y * py, i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j;
  const su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
  const a = hash(i % px, j % py, s), b = hash((i + 1) % px, j % py, s);
  const c = hash(i % px, (j + 1) % py, s), d = hash((i + 1) % px, (j + 1) % py, s);
  return a + (b - a) * su + (c - a) * sv + (a - b - c + d) * su * sv;
}
function fbm(x, y, px, py, oct, s) {        // suma de octavas (cada una duplica la rejilla)
  let t = 0, amp = 0.5, norma = 0;
  for (let o = 0; o < oct; o++) { t += amp * ruido(x, y, px << o, py << o, s + o * 17); norma += amp; amp *= 0.5; }
  return t / norma;
}
const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));

const TEXTURAS = {
  // Veta de madera a lo largo de x: anillos (bandas con un número entero de ciclos) torcidos por ruido ancho,
  // fibras finas y poro.
  madera: (x, y) => {
    const torcido = fbm(x, y, 2, 4, 3, 1) - 0.5;
    const anillo = Math.sin(2 * Math.PI * (y * 22 + torcido * 2.2));
    const tardio = Math.pow(Math.max(0, anillo), 6);                      // madera tardía: líneas más oscuras
    const fibra = fbm(x, y, 2, 128, 3, 7) - 0.5;
    const poro = ruido(x, y, 8, 256, 11) > 0.86 ? -0.10 : 0;
    return 128 + 26 * anillo * 0.35 - 34 * tardio + 30 * fibra + 255 * poro * 0.35;
  },
  // Grano de concreto: manchado de varias escalas, poros oscuros y agregado claro.
  concreto: (x, y) => {
    const manchas = fbm(x, y, 4, 4, 5, 3) - 0.5;
    const grano = ruido(x, y, 256, 256, 5) - 0.5;
    const poro = ruido(x, y, 128, 128, 9);
    const agregado = ruido(x, y, 64, 64, 13);
    return 128 + 46 * manchas + 18 * grano - (poro > 0.93 ? 38 : 0) + (agregado > 0.9 ? 14 : 0);
  },
  // Metal cepillado: rayas finas y largas a lo largo de x.
  metal: (x, y) => {
    const raya = fbm(x, y, 1, 256, 2, 21) - 0.5;
    const larga = fbm(x, y, 4, 64, 3, 23) - 0.5;
    return 128 + 40 * raya + 18 * larga;
  },
};

for (const [nombre, f] of Object.entries(TEXTURAS)) {
  const px = Buffer.alloc(N * N);
  let suma = 0;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const v = clamp(f(i / N, j / N)); px[j * N + i] = v; suma += v; }
  // Recentrar a 128 (neutro).
  const corr = 128 - suma / (N * N);
  for (let k = 0; k < px.length; k++) px[k] = clamp(px[k] + corr);
  const ruta = join(SALIDA, `detalle-${nombre}.webp`);
  const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "gray", "-s", `${N}x${N}`, "-i", "-",
    "-c:v", "libwebp", "-quality", "80", "-pix_fmt", "yuv420p", ruta], { input: px });
  if (r.status !== 0) throw new Error(r.stderr.toString());
  console.log(`detalle-${nombre}.webp`);
}
