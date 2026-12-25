// Convierte el boceto del tlacuache en un clip que se repite sin brinco: quita la flama pintada (traía recortes cuadrados), pone una de fluido y
// deja que su luz mueva tantito la piedra. No usa navegador.   node anima-tlacuache.mjs <captura.png> <salida sin extensión> [segundos] [--cuadro n,n,n]
// Cuando llegue el dibujo definitivo basta con cambiar tlacuache.webp y tlacuache.mp4; este guion solo sirve para el boceto.
import { spawn, spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const [, , entrada, salida, seg = "6"] = process.argv, solo = process.argv.includes("--cuadro") ? process.argv[process.argv.indexOf("--cuadro") + 1].split(",").map(Number) : null;
// ---- de la captura: solo el dibujo, sin la barra del celular ni los letreros
const RECORTE = { x: 0, y: 900, w: 1208, h: 1658 }, W = 896, H = 2 * Math.round(RECORTE.h * W / RECORTE.w / 2), K = W / RECORTE.w, FPS = 24;
const lee = spawnSync("ffmpeg", ["-v", "error", "-i", entrada, "-vf", `crop=${RECORTE.w}:${RECORTE.h}:${RECORTE.x}:${RECORTE.y},scale=${W}:${H}:flags=lanczos`, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], { maxBuffer: 1 << 28 });
if (lee.status) throw new Error(String(lee.stderr));
const lin = Float32Array.from({ length: 256 }, (_, i) => (i / 255) ** 2.2), N = W * H, base = new Float32Array(N * 3); for (let i = 0; i < N * 3; i++) base[i] = lin[lee.stdout[i]];
const px = (X) => (X - RECORTE.x) * K, py = (Y) => (Y - RECORTE.y) * K, tope = (v, a, b) => Math.min(b, Math.max(a, v)), pasa = (a, b, x) => { const t = tope((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// ---- 1. borrar la flama pintada, su halo y las chispas quietas. El cielo se vuelve a pintar con el que está lejos de la luz; las chispas, con el de junto
const TAZON = { x: px(771), y: py(1345), r: 144 * K }, borde = (x) => TAZON.y - 2 * K + 38 * K * Math.min(1.1, Math.abs(x - TAZON.x) / TAZON.r) ** 7;            // la orilla de arriba del tazón, curva
const hueco = new Uint8Array(N), piedra = new Uint8Array(N);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const i = y * W + x, dentro = Math.abs(x - TAZON.x) < TAZON.r;
  if (dentro && y >= borde(x)) piedra[i] = 1;
}
{ // de lado a lado, renglón por renglón, con orilla suave: no queda ni parche ni raya
  const muestra = (X, y) => { const s = [0, 0, 0]; let n = 0; for (let b = -9; b <= 9; b++) for (let a = Math.round(px(X)); a < px(X + 46); a++) { const j = (tope(y + b, 0, H - 1) * W + a) * 3; for (let c = 0; c < 3; c++) s[c] += base[j + c]; n++; } return s.map((q) => q / n); };
  for (let y = 0; y < TAZON.y + 100 * K; y++) { const a = muestra(400, y), b = muestra(1120, y); for (let x = 0; x < W; x++) {
    const i = y * W + x; if (piedra[i]) continue; const lejos = Math.abs(x - TAZON.x) / K, w = pasa(335, 190, lejos) * (lejos < 144 ? 1 : pasa(1440, 1330, y / K + RECORTE.y)); if (!w) continue;
    const t = pasa(px(430), px(1130), x); for (let c = 0; c < 3; c++) base[i * 3 + c] = base[i * 3 + c] * (1 - w) + (a[c] * (1 - t) + b[c] * t) * w;
  } }
}
// chispas: puntos tibios más claros que su vecindad, en el cielo
for (let y = 6; y < py(1690); y++) for (let x = Math.round(px(470)); x < W - 6; x++) {
  const i = y * W + x; if (hueco[i] || piedra[i] || (y > py(1335) && x > px(560) && x < px(952)) || (x > px(850) && x < px(1010) && y > py(1500)) || (x > px(850) && y > py(1640))) continue;
  let m = 0, n = 0; for (const [a, b] of [[-26, 0], [26, 0], [0, -26], [0, 26], [-18, -18], [18, 18], [-18, 18], [18, -18]]) { const X = tope(x + a, 0, W - 1), Y = tope(y + b, 0, H - 1); m += base[(Y * W + X) * 3]; n++; }
  if (base[i * 3] > m / n * 1.35 + 0.006) for (let b = -4; b <= 4; b++) for (let a = -4; a <= 4; a++) { const j = (y + b) * W + x + a; if (j > 0 && j < N && !piedra[j]) hueco[j] = 1; }
}
const lista = []; for (let i = 0; i < N; i++) if (hueco[i]) lista.push(i);
{ // arranque: el color del renglón a los lados, para que Laplace termine pronto
  for (const i of lista) { const y = (i / W) | 0; let a = i % W, b = a; while (a > 0 && hueco[y * W + a]) a--; while (b < W - 1 && hueco[y * W + b]) b++; const t = b > a ? (i % W - a) / (b - a) : 0; for (let c = 0; c < 3; c++) base[i * 3 + c] = base[(y * W + a) * 3 + c] * (1 - t) + base[(y * W + b) * 3 + c] * t; }
  for (let v = 0; v < 500; v++) for (let par = 0; par < 2; par++) for (const i of lista) {
    if (((i % W) + ((i / W) | 0)) % 2 !== par) continue;
    let n = 0, r = 0, g = 0, b = 0; for (const j of [i - 1, i + 1, i - W, i + W]) if (j >= 0 && j < N && !piedra[j]) { n++; r += base[j * 3]; g += base[j * 3 + 1]; b += base[j * 3 + 2]; }
    if (!n) continue; const k = 1.85; base[i * 3] += k * (r / n - base[i * 3]); base[i * 3 + 1] += k * (g / n - base[i * 3 + 1]); base[i * 3 + 2] += k * (b / n - base[i * 3 + 2]);
  }
  let s = 7; const azar = () => (s = (s * 16807) % 2147483647) / 2147483647 - 0.5;               // el grano del dibujo, para que no se note el parche
  for (const i of lista) { const g = 1 + azar() * 0.05; for (let c = 0; c < 3; c++) base[i * 3 + c] *= g; }
}

// ---- 2. la flama: un fluido que sube porque está caliente. Se calcula al tamaño en que se ve, así que no hay cuadros que pegar
const gw = 232, gh = 420, G = gw * gh, x0 = Math.round(TAZON.x - gw / 2), y0 = Math.round(TAZON.y + 10 * K - gh), cel = (x, y) => y * gw + x;
let u = new Float32Array(G), v = new Float32Array(G), T = new Float32Array(G), F = new Float32Array(G), u2 = new Float32Array(G), v2 = new Float32Array(G), T2 = new Float32Array(G), F2 = new Float32Array(G), P = new Float32Array(G), D = new Float32Array(G), R = new Float32Array(G);
const toma = (q, x, y) => { x = tope(x, 0, gw - 1.001); y = tope(y, 0, gh - 1.001); const i = x | 0, j = y | 0, a = x - i, b = y - j, k = j * gw + i; return (q[k] * (1 - a) + q[k + 1] * a) * (1 - b) + (q[k + gw] * (1 - a) + q[k + gw + 1] * a) * b; };
const LARGO = +seg, CICLO = LARGO, ruido = (x, t) => { let r = 0; for (const [f, w, a] of [[0.055, 1.1, 0.5], [0.11, 2.3, 0.33], [0.23, 4.1, 0.2]]) r += a * Math.sin(x * f * 6.28 / 2 + w * t * 2.2 + 3 * Math.sin(t * w * 0.7 + x * f)); return r; };
function paso(t, dt) {
  // combustible en el tazón: varias bocas que suben y bajan, nunca una pared pareja
  const c = gw / 2, r = 104 * K;
  for (let y = gh - 12; y < gh - 1; y++) for (let x = Math.ceil(c - r); x < c + r; x++) { const d = (x - c) / r, k = (1 - d * d) ** 0.7 * tope(0.42 + 1.25 * ruido(x, t), 0, 1.35), i = cel(x, y); F[i] = Math.max(F[i], k); v[i] = v[i] * 0.6 - 60 * k * 0.4; u[i] -= d * 130 * dt; }
  for (let i = 0; i < G; i++) { const quema = Math.min(F[i], 3.2 * dt * (0.2 + F[i])), sube = 1 - ((i / gw) | 0) / gh, d = (i % gw - gw / 2) / (gw * 0.36); F[i] -= quema; T[i] = Math.min(1.25, T[i] + quema * 2.3); T[i] = Math.max(0, T[i] - dt * (0.4 + 2.2 * T[i] ** 3 + 0.9 * sube * sube + 1.3 * d * d * (0.35 + 1.6 * sube))); v[i] -= dt * 470 * T[i]; u[i] += dt * sube * 150 * Math.sin(2.1 * t + 5 * sube + 1.7 * Math.sin(0.9 * t)); u[i] *= 1 - 0.35 * dt; v[i] *= 1 - 0.55 * dt; }
  // remolinos chicos: sin esto la flama sale de plástico
  for (let y = 1; y < gh - 1; y++) for (let x = 1; x < gw - 1; x++) { const i = cel(x, y); R[i] = (v[i + 1] - v[i - 1] - u[i + gw] + u[i - gw]) * 0.5; }
  for (let y = 2; y < gh - 2; y++) for (let x = 2; x < gw - 2; x++) { const i = cel(x, y), a = Math.abs(R[i + 1]) - Math.abs(R[i - 1]), b = Math.abs(R[i + gw]) - Math.abs(R[i - gw]), l = Math.hypot(a, b) + 1e-4, k = 19 * dt * R[i]; u[i] += k * b / l; v[i] -= k * a / l; }
  // que el aire no se comprima
  for (let y = 1; y < gh - 1; y++) for (let x = 1; x < gw - 1; x++) { const i = cel(x, y); D[i] = (u[i + 1] - u[i - 1] + v[i + gw] - v[i - gw]) * 0.5 - 1.2 * T[i] * (F[i] > 0.05 ? 1 : 0); }
  for (let n = 0; n < 34; n++) for (let par = 0; par < 2; par++) for (let y = 1; y < gh - 1; y++) for (let x = 1 + ((y + par) & 1); x < gw - 1; x += 2) { const i = cel(x, y); P[i] += 1.7 * ((P[i - 1] + P[i + 1] + P[i - gw] + P[i + gw] - D[i]) / 4 - P[i]); }
  for (let y = 1; y < gh - 1; y++) for (let x = 1; x < gw - 1; x++) { const i = cel(x, y); u[i] -= (P[i + 1] - P[i - 1]) * 0.5; v[i] -= (P[i + gw] - P[i - gw]) * 0.5; }
  for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { const i = cel(x, y), a = x - u[i] * dt, b = y - v[i] * dt; u2[i] = toma(u, a, b); v2[i] = toma(v, a, b); T2[i] = toma(T, a, b); F2[i] = toma(F, a, b); }
  [u, u2] = [u2, u]; [v, v2] = [v2, v]; [T, T2] = [T2, T]; [F, F2] = [F2, F];
}
/** de temperatura a luz: rojo que se apaga en la punta, naranja y corazón amarillo claro */
const luzDe = (t) => { const a = pasa(0.05, 0.5, t), b = pasa(0.24, 0.82, t), c = pasa(0.62, 1.2, t); return [0.95 * a + 0.75 * b, 0.1 * a + 0.4 * b + 0.62 * c, 0.008 * a + 0.03 * b + 0.3 * c]; };

// ---- 3. chispas que nacen en la flama y se apagan solas; todas caben enteras en la vuelta
let semilla = 11; const al = () => (semilla = (semilla * 48271) % 2147483647) / 2147483647;
const chispas = Array.from({ length: 18 }, () => ({ nace: al() * CICLO, vive: 1.6 + al() * 2.6, x: TAZON.x + (al() - 0.5) * 120 * K, y: TAZON.y - (60 + al() * 190) * K, sube: (70 + al() * 120) * K, va: (al() - 0.35) * 90 * K, f: 1 + al() * 2, r: 0.45 + al() ** 3 * 1.4, l: 0.35 + al() * 0.75 }));

const total = Math.round(LARGO * FPS), cruza = FPS, sub = 3, cuadros = [];
for (let k = 0; k < FPS * 3; k++) for (let s = 0; s < sub; s++) paso(k / FPS, 1 / FPS / sub * 1.0);
for (let k = 0; k < total + cruza; k++) { for (let s = 0; s < sub; s++) paso(3 + (k + s / sub) / FPS, 1 / FPS / sub); cuadros.push(Float32Array.from(T)); }
const brillo = cuadros.map((q) => q.reduce((a, b) => a + b * b, 0)), medio = brillo.reduce((a, b) => a + b, 0) / brillo.length;

const tibio = new Float32Array(N); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, d = Math.hypot(x - TAZON.x, y - TAZON.y) / (620 * K), a = tope((base[i * 3] - base[i * 3 + 2]) * 6, 0, 1); tibio[i] = a * Math.exp(-d * d * 2.2); }
const halo = new Float32Array(N); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (piedra[i]) continue; const d = Math.hypot((x - TAZON.x) / 1.0, (y - (TAZON.y - 120 * K)) / 1.25) / (230 * K); halo[i] = (Math.exp(-d * 5) * 0.34 + Math.exp(-d * 2) * 0.035) * (y > TAZON.y ? Math.exp(-(y - TAZON.y) / (60 * K)) : 1); }

const buf = Buffer.alloc(N * 3), gam = (v) => 255 * tope(v, 0, 1) ** (1 / 2.2);
function pinta(k) {
  const mez = k >= total - cruza ? (k - (total - cruza)) / cruza : 0;                // el último segundo se funde con el que va antes del primero
  const A = cuadros[k + cruza], B = mez ? cuadros[k + cruza - total] : null, br = ((brillo[k + cruza] * (1 - mez) + (B ? brillo[k + cruza - total] * mez : 0)) / medio - 1);
  const luz = 1 + tope(br, -0.35, 0.35) * 0.45, oro = 1 + tope(br, -0.35, 0.35) * 0.9;
  let s = 1 + k; for (let i = 0; i < N; i++) { const m = 1 + (luz - 1) * tibio[i], h = halo[i] * oro; buf[i * 3] = gam(base[i * 3] * m + h); buf[i * 3 + 1] = gam(base[i * 3 + 1] * m + h * 0.27); buf[i * 3 + 2] = gam(base[i * 3 + 2] * m * (1 - Math.min(0.35, h * 1.6))); }
  const suma = (x, y, c, f) => { if (x < 0 || y < 0 || x >= W || y >= H) return; const i = (y * W + x) * 3; for (let q = 0; q < 3; q++) buf[i + q] = gam((buf[i + q] / 255) ** 2.2 * (1 - 0.0 * f) + c[q] * f); };
  for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
    const X = x0 + x, Y = y0 + y; if (X < 0 || Y < 0 || X >= W || Y >= H || Y >= borde(X)) continue; const i = cel(x, y), orilla = pasa(0, 26, x) * pasa(0, 26, gw - 1 - x) * pasa(0, 40, y);
    const a = luzDe(A[i]), b = B ? luzDe(B[i]) : a, f = orilla * pasa(-1, 3, borde(X) - Y); if (a[0] + b[0] < 0.004) continue; suma(X, Y, [a[0] * (1 - mez) + b[0] * mez, a[1] * (1 - mez) + b[1] * mez, a[2] * (1 - mez) + b[2] * mez], f);
  }
  for (const c of chispas) { const e = ((k / FPS - c.nace) % CICLO + CICLO) % CICLO / c.vive; if (e > 1) continue; const X = c.x + c.va * e + Math.sin(e * 7 * c.f) * 7 * K, Y = c.y - c.sube * e * (1.4 - 0.4 * e) * 1.5, f = c.l * Math.sin(Math.PI * Math.min(1, e * 1.02)) ** 0.7; for (let b = -7; b <= 7; b++) for (let a = -7; a <= 7; a++) { const x = Math.round(X) + a, y = Math.round(Y) + b, d = Math.hypot(x - X, y - Y); if (Y > borde(X) - 4) continue; suma(x, y, [1.5, 0.62, 0.12], f * (Math.exp(-((d / c.r) ** 2)) + 0.07 * Math.exp(-d / 2.6))); } }
  return buf;
}
const crudo = ["-f", "rawvideo", "-pix_fmt", "rgb24", "-s", `${W}x${H}`, "-r", String(FPS), "-i", "-"];
if (solo) { const r = spawnSync("ffmpeg", ["-v", "error", "-y", ...crudo, "-vf", `crop=300:470:422:0,tile=${solo.length}x1`, "-frames:v", "1", salida + ".png"], { input: Buffer.concat(solo.map((k) => Buffer.from(pinta(k)))) }); if (r.status) throw new Error(String(r.stderr)); process.exit(0); }      // para revisar la flama de cerca
{ const r = spawnSync("ffmpeg", ["-v", "error", "-y", ...crudo, "-frames:v", "1", "-c:v", "libwebp", "-quality", "84", salida + ".webp"], { input: Buffer.from(pinta(0)) }); if (r.status) throw new Error(String(r.stderr)); }
const f = spawn("ffmpeg", ["-v", "error", "-y", ...crudo, "-c:v", "libx264", "-preset", "slow", "-crf", "23", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-g", String(FPS * 2), salida + ".mp4"], { stdio: ["pipe", "inherit", "inherit"] });
for (let k = 0; k < total; k++) if (!f.stdin.write(Buffer.from(pinta(k)))) await new Promise((r) => f.stdin.once("drain", r));
f.stdin.end(); await new Promise((r, x) => f.on("close", (c) => (c ? x(new Error("ffmpeg " + c)) : r()))); console.log(`${W}x${H}, ${total} cuadros`);
