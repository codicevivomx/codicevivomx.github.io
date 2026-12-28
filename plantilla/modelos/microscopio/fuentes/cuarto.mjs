// El cuarto borroso que se ve detrás del microscopio: un laboratorio de cajas trazado en Node, sin Blender ni Chrome, y guardado como una sola imagen que rodea al alumno.
//   node cuarto.mjs                → plantilla/interactivos/microscopio-demo/cuarto.webp
//   node cuarto.mjs vista salida.png "x,y,z" "x,y,z" ancho alto [corre x] [corre y]   → una vista con los ojos de Diseño, para comparar
// Metros desde el centro del microscopio; la cubierta de la mesa es y = 0 y el alumno está en +z. Las medidas salen de las imágenes de Diseño y sus cámaras (amoxtli-reunion/ojos-y-manos/diseno);
// los colores, de sus píxeles. El documento de medidas de Diseño vive en el proyecto y no se pudo abrir: si llega, se corrige aquí.
import { execFileSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const SALA = { x0: -4.6, x1: 5.05, y0: -0.8, y1: 2.35, z0: -5, z1: 2.6 }, CENTRO = [0, 0.35, 0.45], BORROSO = 0.34;      // BORROSO: grados
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** @type {{ a: number[], b: number[], c: number[], luz?: boolean }[]} */ const CAJAS = [];
const caja = (x0, x1, y0, y1, z0, z1, c) => CAJAS.push({ a: [x0, y0, z0], b: [x1, y1, z1], c: rgb(c) });
const F = SALA.z0;      // la pared del fondo
// pared del fondo: ventana con jardín, puerta abierta, batas, señales y extintor
caja(-0.35, 1.35, 0.72, 0.8, F, F + 0.14, "#aeb8c2"); caja(-0.3, 1.3, 0.8, 1.95, F, F + 0.03, "#a9cddd"); caja(-0.3, 1.3, 0.8, 1.2, F, F + 0.05, "#7fa08d"); caja(-0.1, 0.3, 0.8, 1.38, F, F + 0.06, "#6f8f78"); caja(0.85, 1.2, 0.8, 1.32, F, F + 0.06, "#8b86b4");
for (const x of [-0.34, 0.46, 1.28]) caja(x, x + 0.06, 0.8, 1.98, F, F + 0.1, "#c3cad2"); caja(-0.34, 1.34, 1.94, 2.0, F, F + 0.1, "#c3cad2");
caja(2.72, 2.84, -0.8, 1.62, F, F + 0.1, "#b2b8c1"); caja(3.86, 3.98, -0.8, 1.62, F, F + 0.1, "#b2b8c1"); caja(2.72, 3.98, 1.54, 1.66, F, F + 0.1, "#b2b8c1"); caja(2.84, 3.52, -0.8, 1.54, F, F + 0.06, "#637582"); caja(3.52, 3.86, -0.8, 1.54, F, F + 0.03, "#b9c9d2"); caja(3.52, 3.86, 0.35, 0.9, F, F + 0.04, "#8a86ad"); caja(3.52, 3.86, -0.8, -0.1, F, F + 0.04, "#89a392");
caja(1.62, 2.46, 0.05, 0.95, F, F + 0.05, "#81848b"); caja(2.0, 2.34, 1.05, 1.75, F, F + 0.03, "#bcc4cd"); caja(2.04, 2.3, 1.48, 1.7, F, F + 0.04, "#7f9fb0");
caja(-3.72, -3.36, -0.02, 0.5, F, F + 0.04, "#a6636a"); caja(-3.12, -2.7, 0.1, 0.52, F, F + 0.03, "#c9d0d3"); caja(-2.97, -2.85, 0.2, 0.42, F, F + 0.05, "#6f9d86"); caja(-2.94, -2.88, 0.16, 0.46, F, F + 0.05, "#6f9d86");
for (const [x, a] of [[-2.38, 0.36], [-1.98, 0.32]]) { caja(x, x + a, -0.12, 0.72, F, F + 0.12, "#c2c8cf"); caja(x + a / 2 - 0.03, x + a / 2 + 0.03, 0.1, 0.72, F, F + 0.13, "#adb5be"); } caja(-2.5, -1.55, 0.72, 0.78, F, F + 0.05, "#7d8893");
caja(-1.42, -1.26, -0.42, 0.06, F, F + 0.16, "#a05a5e"); caja(-1.38, -1.3, 0.06, 0.14, F, F + 0.12, "#4c545c");
// mueble bajo con tarja, a lo largo de la pared del fondo
caja(-0.9, 2.5, -0.02, 0.05, F, F + 0.62, "#6f9aa0"); caja(-0.9, 1.5, -0.7, -0.02, F, F + 0.58, "#929aa3"); for (const x of [-0.3, 0.3, 0.9]) caja(x, x + 0.03, -0.68, -0.05, F, F + 0.6, "#7a828c"); caja(2.4, 2.48, -0.8, -0.02, F, F + 0.6, "#99a1aa");
// la mesa de enfrente, con su orilla coral, repisa de frascos y dos botes abajo
const Z = -1.34, L = -1.02, D = 0.9;
caja(L, D, 0.07, 0.115, Z - 0.72, Z, "#70757f"); caja(L, D, 0.062, 0.113, Z, Z + 0.02, "#7d5f5e"); caja(D, D + 0.02, 0.062, 0.113, Z - 0.72, Z + 0.02, "#7d5f5e");
caja(L + 0.02, L + 0.42, -0.72, 0.05, Z - 0.6, Z - 0.02, "#969ca5"); for (const y of [-0.12, -0.34, -0.56]) caja(L + 0.17, L + 0.29, y, y + 0.022, Z - 0.02, Z, "#7a818b");
for (const x of [D - 0.09, D - 0.27]) for (const z of [Z - 0.08, Z - 0.66]) caja(x, x + 0.05, -0.8, 0.05, z, z + 0.05, "#868d97");
caja(L + 0.42, D - 0.1, -0.34, -0.31, Z - 0.6, Z - 0.1, "#a9b0b8");
caja(-0.44, -0.17, -0.31, 0.0, Z - 0.52, Z - 0.14, "#7488a3"); caja(-0.36, -0.25, -0.17, -0.12, Z - 0.14, Z - 0.13, "#b3bdca"); caja(0.0, 0.27, -0.31, 0.0, Z - 0.52, Z - 0.14, "#6b9486"); caja(0.08, 0.19, -0.17, -0.12, Z - 0.14, Z - 0.13, "#b7cbc4");
for (const x of [-0.72, 0.36]) caja(x, x + 0.035, 0.1, 0.78, Z - 0.6, Z - 0.565, "#9aa5ae"); caja(-0.72, 0.4, 0.26, 0.285, Z - 0.66, Z - 0.44, "#93a3ab"); caja(-0.74, 0.42, 0.6, 0.63, Z - 0.68, Z - 0.42, "#7a9c9d"); caja(0.42, 0.47, 0.18, 1.1, Z - 0.62, Z - 0.58, "#85bac2");
[["#8c5f60"], ["#b4b9c0"], ["#77739a"], ["#6b7ba0"], ["#a99f6f"], ["#93647e"], ["#547a77"]].forEach(([c], i) => { const x = -0.58 + i * 0.125; caja(x, x + 0.062, 0.285, 0.375, Z - 0.58, Z - 0.52, c); caja(x + 0.018, x + 0.044, 0.375, 0.41, Z - 0.57, Z - 0.53, "#7b838c"); caja(x + 0.012, x + 0.05, 0.31, 0.345, Z - 0.52, Z - 0.518, "#b9bec6"); });
caja(-0.52, -0.46, 0.63, 0.74, Z - 0.58, Z - 0.52, "#6d9486"); caja(-0.56, -0.42, 0.72, 0.84, Z - 0.6, Z - 0.5, "#6f9a80"); caja(-0.3, -0.24, 0.63, 0.86, Z - 0.6, Z - 0.46, "#8d97a6"); caja(-0.23, -0.18, 0.63, 0.84, Z - 0.6, Z - 0.46, "#6d7686"); caja(-0.17, -0.12, 0.63, 0.88, Z - 0.6, Z - 0.46, "#a0686b"); caja(-0.11, -0.05, 0.63, 0.83, Z - 0.6, Z - 0.46, "#c1c7ce");
for (const x of [-0.6, 0.22]) { caja(x, x + 0.05, 0.1, 0.17, Z - 0.34, Z - 0.29, "#a5976b"); caja(x + 0.005, x + 0.045, 0.17, 0.2, Z - 0.335, Z - 0.295, "#92605f"); }
caja(0.5, 0.82, 0.1, 0.24, Z - 0.5, Z - 0.22, "#b1b6bc"); caja(0.53, 0.79, 0.13, 0.2, Z - 0.22, Z - 0.215, "#838b94"); caja(-0.28, -0.04, 0.1, 0.112, Z - 0.3, Z - 0.22, "#a89d83");
// la cubierta de atrás, pegada a la nuestra: la franja clara que se ve entre la mesa y el piso
caja(-3.2, 0.78, -0.09, -0.03, -0.78, -0.3, "#c1bcc6");
// lado derecho: regadera de emergencia; lado izquierdo: estante
caja(4.36, 4.42, -0.8, 1.62, -4.2, -4.14, "#93906f"); caja(3.92, 4.42, 1.58, 1.64, -4.2, -4.14, "#93906f"); caja(3.8, 4.04, 1.44, 1.58, -4.29, -4.05, "#54705f"); caja(4.3, 4.44, 0.18, 0.42, -4.14, -4.08, "#a4906a");
caja(SALA.x0, SALA.x0 + 0.4, -0.8, 1.5, -3.6, -1.4, "#8f99a3"); for (const y of [-0.1, 0.4, 0.9]) caja(SALA.x0 + 0.38, SALA.x0 + 0.42, y, y + 0.3, -3.4, -1.6, y > 0.3 ? "#7f8fa6" : "#8a9f9c");

const mezcla = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), limita = (x) => Math.max(0, Math.min(1, x));
const PARED = rgb("#9ba3ac"), ALTA = rgb("#b9bec8"), AZUL = rgb("#7b8d95"), JUNTA = rgb("#71828b"), PISO = rgb("#98a4af"), SOL = rgb("#c9d2d8"), TECHO = rgb("#bcc2cb"), ZOCLO = rgb("#59636c");
/** lo que ve un rayo @param {number[]} o @param {number[]} d */
export function ve(o, d) {
  let t = 1e9, c = null, n = 0;
  for (const q of CAJAS) { let e = -1e9, s = 1e9, m = 0; for (let i = 0; i < 3; i++) { const v = 1 / (d[i] || 1e-9); let a = (q.a[i] - o[i]) * v, b = (q.b[i] - o[i]) * v; if (a > b) [a, b] = [b, a]; if (a > e) { e = a; m = i; } if (b < s) s = b; } if (e < s && e > 1e-4 && e < t) { t = e; c = q; n = m; } }
  let w = 1e9, m = 0; const lim = [[SALA.x0, SALA.x1], [SALA.y0, SALA.y1], [SALA.z0, SALA.z1]]; for (let i = 0; i < 3; i++) { const a = ((d[i] > 0 ? lim[i][1] : lim[i][0]) - o[i]) / (d[i] || 1e-9); if (a > 0 && a < w) { w = a; m = i; } }
  if (c && t < w) { const p = o[1] + d[1] * t, k = n === 1 ? (d[1] < 0 ? 1.07 : 0.72) : n === 0 ? 0.92 : 1; const g = (c.c[0] + c.c[1] + c.c[2]) / 3, s = c.c.map((v) => g + (v - g) * 0.8 + 3); return s.map((v) => v * k * (0.965 + 0.05 * limita(p))); }
  const p = [0, 1, 2].map((i) => o[i] + d[i] * w);
  if (m === 1 && d[1] < 0) {      // el piso: losetas, la luz que entra por la ventana en tiras y lo oscuro bajo la mesa
    let q = PISO; const k = p[0] + p[2] * 0.55 + 6, z = p[2]; const tira = Math.min(limita((((k % 0.62) + 0.62) % 0.62 - 0.12) * 14), limita((0.46 - ((k % 0.62) + 0.62) % 0.62) * 14)), en = limita((z + 4.6) * 2) * limita((-1.9 - z) * 3) * limita((p[0] + 2.6) * 2) * limita((1.7 - p[0]) * 2);
    q = mezcla(q, SOL, tira * en * 0.8); const bajo = limita((p[0] - L + 0.3) * 3) * limita((D + 0.3 - p[0]) * 3) * limita((z - Z + 1) * 3) * limita((Z + 0.25 - z) * 4); return mezcla(q, rgb("#74808b"), bajo * 0.45);
  }
  if (m === 1) return TECHO;
  const lejos = limita((p[1] + 0.8) / 3.1), claro = m === 0 && d[0] > 0 ? 0.97 : 1;
  if (p[1] < -0.7) return ZOCLO; if (p[1] < 0.28) { const a = m === 0 ? p[2] : p[0], f = (v) => Math.abs(((v / 0.2) % 1 + 1) % 1 - 0.5); const tono = 0.97 + 0.06 * (((Math.sin(Math.floor(a / 0.2) * 12.99 + Math.floor(p[1] / 0.2) * 78.2) * 43758.5) % 1 + 1) % 1); return (Math.max(f(a), f(p[1])) > 0.47 ? JUNTA : AZUL).map((v) => v * tono * claro); }
  return mezcla(PARED, ALTA, lejos * lejos).map((v) => v * claro);
}
const guarda = (/** @type {Buffer} */ b, w, h, salida, filtro, mas = []) => execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", `${w}x${h}`, "-i", "-", "-vf", filtro, ...mas, salida], { input: b });
const [que, ...r] = process.argv.slice(2), AQUI = dirname(fileURLToPath(import.meta.url));
if (que === "vista") {
  const o = r[1].split(",").map(Number), a = r[2].split(",").map(Number), w = +r[3], h = +r[4], cx = +(r[5] || 0), cy = +(r[6] || 0), b = Buffer.alloc(w * h * 3), f = h / 2 / Math.tan((23 * Math.PI) / 180);
  let z = a.map((v, i) => v - o[i]); const m = Math.hypot(...z); z = z.map((v) => v / m); const x = [-z[2], 0, z[0]], mx = Math.hypot(...x); x[0] /= mx; x[2] /= mx; const y = [x[1] * z[2] - x[2] * z[1], x[2] * z[0] - x[0] * z[2], x[0] * z[1] - x[1] * z[0]];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = (i + 0.5 - w / 2 - cx * w) / f, v = (h / 2 + cy * h - j - 0.5) / f, d = [0, 1, 2].map((k) => z[k] + x[k] * u + y[k] * v), t = -o[1] / d[1], X = o[0] + d[0] * t, Zm = o[2] + d[2] * t, c = d[1] < 0 && Zm > -0.32 && Math.abs(X) < 2.2 ? rgb("#beb6db") : ve(o, d); for (let k = 0; k < 3; k++) b[3 * (j * w + i) + k] = Math.min(255, c[k]); }
  guarda(b, w, h, r[0], `gblur=sigma=${((BORROSO * h) / 46).toFixed(2)}`);
} else {
  const w = 2048, h = 1024, N = 2, b = Buffer.alloc(w * h * 3);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const s = [0, 0, 0]; for (let q = 0; q < N * N; q++) { const lon = ((i + ((q % N) + 0.5) / N) / w - 0.5) * 2 * Math.PI, lat = (0.5 - (j + (Math.floor(q / N) + 0.5) / N) / h) * Math.PI, c = ve(CENTRO, [Math.sin(lon) * Math.cos(lat), Math.sin(lat), -Math.cos(lon) * Math.cos(lat)]); for (let k = 0; k < 3; k++) s[k] += c[k]; } for (let k = 0; k < 3; k++) b[3 * (j * w + i) + k] = Math.min(255, s[k] / N / N); }
  const salida = resolve(AQUI, "../../../interactivos/microscopio-demo/cuarto.webp"); guarda(b, w, h, salida, `gblur=sigma=${((BORROSO * w) / 360).toFixed(2)}`, ["-c:v", "libwebp", "-quality", "82"]); console.log(salida);
}
