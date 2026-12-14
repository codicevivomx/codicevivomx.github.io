// hacer-sonido.mjs — prepara un sonido del kit a partir de una grabación (13 dic, sala de sonidos).
//   node hacer-sonido.mjs <grabación> <destino.mp3> --tomas=0.10-0.32,0.80-1.02,1.60-1.83   (golpes: hasta 4 tomas)
//   node hacer-sonido.mjs <grabación> <destino.mp3> --continuo=1.0-3.5                       (girar, deslizar: un trozo parejo)
//   node hacer-sonido.mjs <grabación> <destino.mp3>                                          (entero, sin silencios en las puntas)
// Golpes: cada toma se recorta, se iguala (pico a −3 dB) y se cierra con una salida de 8 ms; las tomas van una tras
// otra separadas por 160 ms de silencio. kit/sonido.js parte el archivo en sus tomas por esos silencios y toca una
// distinta cada vez. Continuo: el trozo tal cual (igualado); kit/sonido.js lo vuelve bucle sin costura al bajarlo.
// Siempre: un canal, 44.1 kHz, MP3 de 72 kbps (tasa constante). Necesita ffmpeg en el PATH.
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [origen, destino, ...resto] = process.argv.slice(2);
if (!origen || !destino) { console.error("uso: node hacer-sonido.mjs <grabación> <destino.mp3> [--tomas=a-b,c-d | --continuo=a-b]"); process.exit(1); }
const op = Object.fromEntries(resto.map((a) => a.replace(/^--/, "").split("=")));
const ff = (args) => execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: ["ignore", "pipe", "pipe"] });
function parse(t) { const m = /max_volume: (-?[\d.]+) dB/.exec(String(t)); return m ? +m[1] : null; }
const tmp = mkdtempSync(join(tmpdir(), "sonido-"));
const rango = (s) => s.split("-").map(Number);
function trozo(a, b, salida, cierre = 0.008) {
  const d = b - a;
  ff(["-ss", String(a), "-t", String(d), "-i", origen, "-ac", "1", "-ar", "44100", "-af", `afade=t=in:d=0.002,afade=t=out:st=${Math.max(0, d - cierre).toFixed(3)}:d=${cierre}`, salida]);
  let p = null;
  try { p = medirPicoErr(salida); } catch { /* sin medida: se deja */ }
  return p;
}
function medirPicoErr(f) {                              // ffmpeg manda volumedetect a stderr aunque termine bien
  const r = execFileSync(process.execPath, ["-e", `const {spawnSync}=require("child_process");const r=spawnSync("ffmpeg",["-hide_banner","-i",process.argv[1],"-af","volumedetect","-f","null","-"],{encoding:"utf8"});process.stdout.write(r.stderr)`, f], { encoding: "utf8" });
  return parse(r);
}
const partes = [];
const lista = op.tomas ? op.tomas.split(",").map(rango).slice(0, 4) : op.continuo ? [rango(op.continuo)] : null;
if (lista) {
  lista.forEach(([a, b], i) => {
    const crudo = join(tmp, `c${i}.wav`), listo = join(tmp, `t${i}.wav`);
    const p = trozo(a, b, crudo, op.continuo ? 0.03 : 0.008);
    const gan = p === null ? 0 : Math.min(24, -3 - p);
    ff(["-i", crudo, "-af", `volume=${gan.toFixed(1)}dB${op.continuo ? "" : ",apad=pad_dur=0.16"}`, listo]);
    partes.push(listo);
  });
} else {
  const listo = join(tmp, "t0.wav");
  ff(["-i", origen, "-ac", "1", "-ar", "44100", "-af", "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse", listo]);
  partes.push(listo);
}
const entradas = partes.flatMap((p) => ["-i", p]);
const filtro = partes.length > 1 ? ["-filter_complex", `${partes.map((_, i) => `[${i}:a]`).join("")}concat=n=${partes.length}:v=0:a=1[a]`, "-map", "[a]"] : [];
ff([...entradas, ...filtro, "-ac", "1", "-ar", "44100", "-c:a", "libmp3lame", "-b:a", "72k", "-map_metadata", "-1", destino]);
rmSync(tmp, { recursive: true, force: true });
console.log(`${destino}: ${partes.length} ${op.continuo ? "trozo continuo" : partes.length > 1 ? "tomas" : "toma"}, ${(statSync(destino).size / 1024).toFixed(1)} KB`);
