// Tarjetas pintadas de «Clasifica y discute» (bio-5): cada organismo, a partir de su foto real (la vista del mosaico),
// con acabado pintado como el Dibujo del microscopio: pinceladas (filtro Kuwahara), trazo de tinta en las orillas,
// grano de papel y orilla de acuarela que se funde con el papel. Las tarjetas son archivos aparte (webp), no base64.
//
//   node plantilla/modelos/clasifica/fuentes/pintar-tarjetas.mjs [id …]
//
// Lee plantilla/datos-instrumentos/clasifica.json (organismos[].foto.mosaico y organismos[].tarjeta.recorte =
// [x, y, lado] en fracciones de la vista) y escribe plantilla/interactivos/clasifica/tarjetas/<id>.webp (360 × 360).
// Necesita ffmpeg en el PATH (solo para leer y escribir la imagen; el pintado es de este archivo).
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "../../../..");
const PAG = join(RAIZ, "plantilla/interactivos/clasifica");
const datos = JSON.parse(readFileSync(join(RAIZ, "plantilla/datos-instrumentos/clasifica.json"), "utf8"));
const SOLO = process.argv.slice(2);
const N = 480, SALE = 360;          // se pinta a 480 px y se guarda a 360 (más fino)
mkdirSync(join(PAG, "tarjetas"), { recursive: true });

function leer(archivo, recorte, encajar) {   // → Float32Array RGB 0‥1 de N × N (lo transparente queda color papel)
  const [w, h] = execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=width,height", "-of", "csv=p=0", archivo]).toString().trim().split(",").map(Number);
  let vf;
  if (encajar) vf = `scale=${N}:${N}:force_original_aspect_ratio=decrease:flags=lanczos,pad=${N}:${N}:(ow-iw)/2:(oh-ih)/2:color=black@0`;
  else {
    const [fx, fy, fl] = recorte || [null, null, 1], lado = Math.round(fl * Math.min(w, h));
    const x = fx === null ? Math.round((w - lado) / 2) : Math.round(fx * w), y = fy === null ? Math.round((h - lado) / 2) : Math.round(fy * h);
    vf = `crop=${lado}:${lado}:${x}:${y},scale=${N}:${N}:flags=lanczos`;
  }
  const raw = execFileSync("ffmpeg", ["-v", "error", "-i", archivo, "-vf", `${vf},format=rgba`, "-f", "rawvideo", "-pix_fmt", "rgba", "-"], { maxBuffer: 1 << 26 });
  const f = new Float32Array(N * N * 3), PAPEL = [0.965, 0.945, 0.905];
  for (let i = 0, j = 0; i < N * N; i++, j += 4) { const al = raw[j + 3] / 255; for (let c = 0; c < 3; c++) f[i * 3 + c] = (raw[j + c] / 255) * al + PAPEL[c] * (1 - al); }
  return f;
}
// ruido de valor suave (papel y orilla de acuarela), repetible
function ruido(semilla) {
  const P = new Float32Array(64 * 64); let s = semilla * 9301 + 49297;
  for (let i = 0; i < P.length; i++) { s = (s * 9301 + 49297) % 233280; P[i] = s / 233280; }
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), tx = x - xi, ty = y - yi, q = (a, b) => P[((b & 63) << 6) | (a & 63)];
    const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
    return (q(xi, yi) * (1 - sx) + q(xi + 1, yi) * sx) * (1 - sy) + (q(xi, yi + 1) * (1 - sx) + q(xi + 1, yi + 1) * sx) * sy;
  };
}
const fbm = (r, x, y) => 0.5 * r(x, y) + 0.25 * r(x * 2.1, y * 2.1) + 0.125 * r(x * 4.3, y * 4.3) + 0.0625 * r(x * 8.7, y * 8.7);

// Kuwahara: cada px toma el color medio del cuadrante (de 4) con menos variación → manchas planas como pinceladas
function kuwahara(src, r) {
  const W = N + 1, S = [0, 1, 2].map(() => new Float64Array(W * W)), Q = new Float64Array(W * W), out = new Float32Array(src.length);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = (y * N + x) * 3, l = 0.3 * src[i] + 0.59 * src[i + 1] + 0.11 * src[i + 2], k = (y + 1) * W + x + 1;
    for (let c = 0; c < 3; c++) S[c][k] = src[i + c] + S[c][k - 1] + S[c][k - W] - S[c][k - W - 1];
    Q[k] = l * l + Q[k - 1] + Q[k - W] - Q[k - W - 1];
  }
  const suma = (T, x0, y0, x1, y1) => T[(y1 + 1) * W + x1 + 1] - T[y0 * W + x1 + 1] - T[(y1 + 1) * W + x0] + T[y0 * W + x0];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let mejor = Infinity, col = [0, 0, 0];
    for (const [ax, ay] of [[-r, -r], [0, -r], [-r, 0], [0, 0]]) {
      const x0 = Math.max(0, x + ax), y0 = Math.max(0, y + ay), x1 = Math.min(N - 1, x + ax + r), y1 = Math.min(N - 1, y + ay + r);
      const n = (x1 - x0 + 1) * (y1 - y0 + 1), m = [0, 1, 2].map((c) => suma(S[c], x0, y0, x1, y1) / n);
      const l = 0.3 * m[0] + 0.59 * m[1] + 0.11 * m[2], v = suma(Q, x0, y0, x1, y1) / n - l * l;
      if (v < mejor) { mejor = v; col = m; }
    }
    const i = (y * N + x) * 3; out[i] = col[0]; out[i + 1] = col[1]; out[i + 2] = col[2];
  }
  return out;
}

function pintar(o, k) {
  const fuente = join(PAG, o.foto.mosaico.replace(/^\.\.\//, "../"), "vista.webp");
  const img = kuwahara(leer(fuente, o.tarjeta?.recorte, o.tarjeta?.encajar), 4);
  const r = ruido(k + 3), PAPEL = [0.965, 0.945, 0.905], TINTA = [0.17, 0.15, 0.14];
  const lum = (i) => 0.3 * img[i] + 0.59 * img[i + 1] + 0.11 * img[i + 2];
  const out = Buffer.alloc(N * N * 3);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = (y * N + x) * 3;
    // tinta: Sobel de la luminancia ya pintada (orillas de las manchas)
    const L = (dx, dy) => lum((Math.min(N - 1, Math.max(0, y + dy)) * N + Math.min(N - 1, Math.max(0, x + dx))) * 3);
    const gx = L(1, -1) + 2 * L(1, 0) + L(1, 1) - L(-1, -1) - 2 * L(-1, 0) - L(-1, 1);
    const gy = L(-1, 1) + 2 * L(0, 1) + L(1, 1) - L(-1, -1) - 2 * L(0, -1) - L(1, -1);
    const tinta = Math.min(1, Math.max(0, (Math.hypot(gx, gy) - 0.18) * 1.6)) * 0.55;
    // color: un poco más vivo y claro (pigmento sobre papel)
    const m = (img[i] + img[i + 1] + img[i + 2]) / 3;
    let c = [0, 1, 2].map((q) => Math.min(1, (m + (img[i + q] - m) * 1.18) * 0.92 + 0.07));
    c = c.map((v, q) => v * (1 - tinta) + TINTA[q] * tinta);
    // grano de papel y orilla de acuarela (el color se va al papel con borde irregular)
    const g = fbm(r, x / 9, y / 9), d = Math.hypot(x / N - 0.5, y / N - 0.5) / 0.5;
    const borde = Math.min(1, Math.max(0, (1.02 - d + (fbm(r, x / 26 + 7, y / 26) - 0.5) * 0.32) * 5.5));
    const mancha = (fbm(r, x / 40 + 3, y / 40 + 5) - 0.5) * 0.08;
    for (let q = 0; q < 3; q++) {
      const v = c[q] * (0.94 + 0.08 * g) + mancha;
      out[i + q] = Math.round(255 * Math.min(1, Math.max(0, v * borde + PAPEL[q] * (0.97 + 0.05 * g) * (1 - borde))));
    }
  }
  const dest = join(PAG, "tarjetas", `${o.id}.webp`);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", `${N}x${N}`, "-i", "-", "-vf", `scale=${SALE}:${SALE}:flags=lanczos`, "-quality", "80", dest], { input: out });
  console.log("tarjeta", o.id);
}
const todos = [...datos.organismos, ...(datos.casos_dificiles || [])];
todos.forEach((o, k) => { if (!SOLO.length || SOLO.includes(o.id)) pintar(o, k); });
