// quitar-fondo.mjs <foto> <salida.png> [--girar=grados] [--recorte=w:h:x:y] [--piso=12] [--umbral=38] — fondo negro de estudio → transparente (13 dic).
// A diferencia de `hacer-mosaico --alfa=negro` (que vuelve transparente TODO lo negro), aquí solo se quita el negro
// que toca la orilla de la foto: las partes negras del ejemplar (rayas de una abeja, manchas de una catarina) se quedan.
// La orilla queda suave: la transparencia sube de 0 a 1 entre 12 y 38 de brillo. Después:
//   node hacer-mosaico.mjs salida.png <carpeta> --alfa=si
import { spawnSync } from "node:child_process";
const [origen, salida, ...resto] = process.argv.slice(2);
if (!origen || !salida) { console.error("uso: node quitar-fondo.mjs <foto> <salida.png> [--girar=g] [--recorte=w:h:x:y]"); process.exit(1); }
const op = Object.fromEntries(resto.map((a) => a.replace(/^--/, "").split("=")));
const filtros = [];
if (op.girar) filtros.push(`rotate=${op.girar}*PI/180:ow=rotw(${op.girar}*PI/180):oh=roth(${op.girar}*PI/180):c=black`);
if (op.recorte) filtros.push(`crop=${op.recorte}`);
const med = spawnSync("ffmpeg", ["-v", "error", "-i", origen, ...(filtros.length ? ["-vf", filtros.join(",")] : []), "-frames:v", "1", "-f", "image2pipe", "-c:v", "bmp", "-"], { maxBuffer: 1 << 30 });
if (med.status) { console.error(med.stderr.toString()); process.exit(1); }
const bmp = med.stdout, W = bmp.readInt32LE(18), H = Math.abs(bmp.readInt32LE(22)), abajo = bmp.readInt32LE(22) > 0, ini = bmp.readUInt32LE(10), bpp = bmp.readUInt16LE(28) / 8, fila = Math.ceil(W * bpp / 4) * 4;
const N = W * H, brillo = new Uint8Array(N), rgba = Buffer.alloc(N * 4);
for (let y = 0; y < H; y++) {
  const o = ini + (abajo ? H - 1 - y : y) * fila;
  for (let x = 0; x < W; x++) { const b = bmp[o + x * bpp], g = bmp[o + x * bpp + 1], r = bmp[o + x * bpp + 2], i = y * W + x; rgba[i * 4] = r; rgba[i * 4 + 1] = g; rgba[i * 4 + 2] = b; rgba[i * 4 + 3] = 255; brillo[i] = Math.max(r, g, b); }
}
const U = +(op.umbral || 38), P = +(op.piso || 12), visto = new Uint8Array(N), cola = new Int32Array(N); let a = 0, z = 0;
const mete = (i) => { if (!visto[i] && brillo[i] < U) { visto[i] = 1; cola[z++] = i; } };
for (let x = 0; x < W; x++) { mete(x); mete((H - 1) * W + x); }
for (let y = 0; y < H; y++) { mete(y * W); mete(y * W + W - 1); }
while (a < z) { const i = cola[a++], x = i % W; if (x > 0) mete(i - 1); if (x < W - 1) mete(i + 1); if (i >= W) mete(i - W); if (i < N - W) mete(i + W); }
for (let i = 0; i < N; i++) if (visto[i]) rgba[i * 4 + 3] = Math.max(0, Math.min(255, (brillo[i] - P) * (255 / (U - P))));
const sal = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${W}x${H}`, "-i", "-", "-frames:v", "1", salida], { input: rgba, maxBuffer: 1 << 20 });
if (sal.status) { console.error(sal.stderr.toString()); process.exit(1); }
console.log(`${salida}: ${W}×${H}, fondo quitado en ${Math.round(z / N * 100)} % de la foto`);
