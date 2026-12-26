// hacer-objetos.mjs — las tomas por objeto de Caquiztli (kit/sonidos/objetos/), cortadas de grabaciones CC0 que ya están en la sala
// de sonidos. Cada toma va en su archivo y empieza en su golpe. Escribe también objetos/creditos.json. Necesita ffmpeg.
//   node plantilla/modelos/kit-instrumentos/fuentes/hacer-objetos.mjs
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const INTER = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), SALA = join(INTER, "sala-sonidos"), DEST = join(INTER, "kit", "sonidos", "objetos"), SR = 44100;
// grupo: [grabación de la sala, desde (ms, el golpe), cuánto (ms)]
const CORTES = /** @type {Record<string, Array<[string, number, number]>>} */ ({
  "piedra-agua": [["ph-tira-mojada-c", 16, 230], ["probeta-solido-e", 396, 330], ["ph-tira-mojada-d", 72, 150], ["ph-tira-mojada-b", 224, 120]],
  "piedra-vidrio": [["probeta-solido-d", 544, 170], ["probeta-solido-d", 1600, 170], ["probeta-solido-d", 412, 110], ["probeta-solido-d", 1516, 80]],
  "dedo-vidrio": [["termometro-bulbo-c", 12, 90], ["termometro-bulbo-c", 254, 90], ["termometro-bulbo-c", 528, 110]],
  "canica-vidrio": [["probeta-solido-b", 10, 210], ["probeta-solido-b", 278, 210], ["probeta-solido-b", 534, 200]],
  "liga-vidrio": [["mechero-manguera-d", 714, 90], ["mechero-manguera-c", 862, 60], ["mechero-manguera-d", 502, 60]],
  "gota-agua": [["probeta-gota-c", 12, 200], ["ph-gota-b", 6, 150], ["probeta-gota-e", 12, 190], ["probeta-gota-b", 0, 130], ["separacion-gota-e", 14, 90]],
  "chorro-agua": [["ph-lavar-b", 20, 2440]],
  "boton": [["vacunas-boton-b", 0, 60]],
});
const pcm = (/** @type {string} */ f) => { const r = spawnSync("ffmpeg", ["-v", "error", "-i", f, "-ac", "1", "-ar", String(SR), "-f", "f32le", "-"], { maxBuffer: 1 << 28 }); if (r.status !== 0) throw new Error(String(r.stderr)); return new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + (r.stdout.length & ~3))); };
// continuo: el chorro, además sin la nota que traía su vaso (690 Hz): la nota la pone el aire de la probeta
function escribe(/** @type {string} */ nombre, /** @type {Float32Array} */ d, continuo = false) {
  let pico = 0; for (const x of d) pico = Math.max(pico, Math.abs(x)); const g = 0.7 / (pico || 1), sale = Math.min(d.length, Math.round(SR * (continuo ? 0.01 : 0.03)));
  const o = new Float32Array(d.length + Math.round(SR * 0.05)); for (let i = 0; i < d.length; i++) o[i] = d[i] * g * Math.min(1, i / (SR * 0.001)) * Math.min(1, (d.length - i) / sale);
  const r = spawnSync("ffmpeg", ["-y", "-v", "error", "-f", "f32le", "-ar", String(SR), "-ac", "1", "-i", "-", "-af", continuo ? "highpass=f=70,equalizer=f=690:t=o:w=0.8:g=-9" : "highpass=f=70", "-c:a", "libmp3lame", "-b:a", "112k", "-map_metadata", "-1", join(DEST, nombre + ".mp3")], { input: Buffer.from(o.buffer) }); if (r.status !== 0) throw new Error(String(r.stderr));
}
mkdirSync(DEST, { recursive: true });
/** @type {Record<string, any>} */ const de = {};
for (const o of Object.values(JSON.parse(readFileSync(join(SALA, "candidatos.json"), "utf8")).objetos)) for (const c of /** @type {any} */ (o).candidatos) de[c.archivo.split("/").pop()] ||= c;
/** @type {any} */ const creditos = { nota: "Tomas por objeto (hacer-objetos.mjs). Todas CC0 1.0. Las de freesound salen de la sala de sonidos; «cambios» dice qué trozo del archivo de la sala se usa.", licencia: "CC0 1.0", url_licencia: "https://creativecommons.org/publicdomain/zero/1.0/", sonidos: {} };
for (const [grupo, l] of Object.entries(CORTES)) l.forEach(([f, ms, dura], i) => {
  const c = de[f]; if (!c?.fuente?.startsWith("https://freesound.org/people/")) throw new Error("sin crédito: " + f);
  const n = `${grupo}-${i + 1}`, a = Math.max(0, Math.round((ms - 2) * SR / 1000));
  escribe(n, pcm(join(SALA, "candidatos", f + ".mp3")).slice(a, a + Math.round(dura * SR / 1000)), grupo === "chorro-agua");
  creditos.sonidos[n] = { titulo: c.titulo, autor: c.autor, fuente: c.fuente, licencia: "CC0 1.0", cambios: `${f}.mp3, de ${ms} a ${ms + dura} ms` };
});
// La liga calculada: no tenemos grabada ninguna. Un golpe corto contra el vidrio y la banda que vibra y se apaga; mismos números, mismo sonido.
[[176, 0.085, 1], [193, 0.07, 2], [161, 0.1, 3]].forEach(([f0, apaga, semilla], i) => {
  let s = semilla * 7919; const azar = () => ((s = (Math.imul(s, 1103515245) + 12345) >>> 0) / 2 ** 31) - 1, N = Math.round(SR * 0.32), d = new Float32Array(N); let r = 0, fase = 0;
  for (let j = 0; j < N; j++) {
    const t = j / SR, f = f0 * (1 + 0.22 * Math.exp(-t / 0.018)); fase += 2 * Math.PI * f / SR; r += 0.35 * (azar() - r);
    let v = 0; for (let k = 1; k <= 7; k++) v += Math.sin(fase * k * (1 + 0.0009 * k * k)) * Math.abs(Math.sin(k * Math.PI * 0.23)) / k * Math.exp(-t * (1 + 0.45 * k) / apaga);
    d[j] = 0.75 * v * Math.min(1, t / 0.0008) + 0.9 * r * Math.exp(-t / 0.0035) + 0.18 * Math.sin(2 * Math.PI * 2350 * t) * Math.exp(-t / 0.02);
  }
  const n = `liga-calculada-${i + 1}`; escribe(n, d); creditos.sonidos[n] = { titulo: "Liga calculada", autor: "Amoxtli", fuente: "plantilla/modelos/kit-instrumentos/fuentes/hacer-objetos.mjs", licencia: "CC0 1.0", cambios: "Hecho con números, no es una grabación" };
});
writeFileSync(join(DEST, "creditos.json"), JSON.stringify(creditos, null, 1) + "\n");
console.log(Object.keys(creditos.sonidos).length + " tomas en kit/sonidos/objetos/");
