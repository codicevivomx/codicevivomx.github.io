// armar-mosaicos.mjs — comprime con meshopt (gltfpack 1.3.0, como recinto.glb) los mosaicos que dejó mosaicos.py y
// escribe prueba-3d/ciudad/mosaicos.json con el peso de cada archivo.
//     node historia/tenochtitlan/prueba-3d/fuentes/armar-mosaicos.mjs <carpeta de mosaicos.py>
// -cc: compresión meshopt alta · -vp 14: posiciones en 14 bits por cuadro (500 m → 3 cm) · los colores por vértice se
// quedan (COLOR_0, 8 bits) · -kn: guarda los nodos con nombre (los de 125 m de «cerca» y «medio»; ciudad.js decide nodo por nodo).
// Usa el gltfpack de la caché de npx si ya está (mucho más rápido que un npx por archivo), y 6 a la vez.
import { execFileSync, execFile } from "node:child_process";
import { mkdirSync, readFileSync, statSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url)), SAL = join(AQUI, "..", "ciudad");
const CRUDO = process.argv[2];
if (!CRUDO) { console.error("falta la carpeta de mosaicos.py"); process.exit(1); }
mkdirSync(SAL, { recursive: true });
const ind = JSON.parse(readFileSync(join(CRUDO, "mosaicos.json"), "utf8"));
const archivos = [...new Set(["fondo.glb", ...(ind.relieve ? [ind.relieve.archivo] : []), ...ind.mosaicos.flatMap((m) => Object.values(m.niveles).map((n) => n.archivo))])];
const npx = process.platform === "win32" ? "npx.cmd" : "npx";
const ARGS = (f) => ["-i", join(CRUDO, f), "-o", join(SAL, f), "-cc", "-vp", "14", "-kn"];
function buscarCli() {   // node_modules/gltfpack 1.3.0 en la caché de npx
  const cache = join(process.env.LOCALAPPDATA || join(homedir(), ".npm"), process.env.LOCALAPPDATA ? "npm-cache/_npx" : "_npx");
  if (!existsSync(cache)) return null;
  for (const d of readdirSync(cache)) {
    const p = join(cache, d, "node_modules", "gltfpack");
    try { const pk = JSON.parse(readFileSync(join(p, "package.json"), "utf8")); if (pk.version === "1.3.0") return join(p, typeof pk.bin === "string" ? pk.bin : Object.values(pk.bin)[0]); } catch {}
  }
  return null;
}
let CLI = buscarCli();
if (!CLI) { try { execFileSync(npx, ["--yes", "gltfpack@1.3.0", "-h"], { stdio: "pipe", shell: true }); } catch {} CLI = buscarCli(); }
const uno = (f) => CLI ? new Promise((ok, mal) => execFile(process.execPath, [CLI, ...ARGS(f)], (e) => e ? mal(e) : ok()))
  : Promise.resolve(execFileSync(npx, ["--yes", "gltfpack@1.3.0", ...ARGS(f)], { stdio: "pipe", shell: true }));
let crudo = 0, comp = 0, hechos = 0;
const fila = [...archivos];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let f; (f = fila.shift()); ) {
    await uno(f); crudo += statSync(join(CRUDO, f)).size; comp += statSync(join(SAL, f)).size;
    if (++hechos % 50 === 0) console.log(`${hechos}/${archivos.length}`);
  }
}));
const kb = (f) => Math.round(statSync(join(SAL, f)).size / 102.4) / 10;
ind.fondo.kb = kb("fondo.glb"); if (ind.relieve) ind.relieve.kb = kb(ind.relieve.archivo);
for (const m of ind.mosaicos) for (const n of Object.values(m.niveles)) n.kb = kb(n.archivo);
for (const nv of ["cerca", "medio", "lejos"]) {
  const t = ind["total_" + nv]; if (!t) continue;
  const ks = [...new Set(ind.mosaicos.filter((m) => m.niveles[nv]).map((m) => m.niveles[nv].archivo))].map((f) => kb(f));
  t.kb = Math.round(ks.reduce((a, b) => a + b, 0)); t.max_kb = Math.round(Math.max(...ks));
}
ind.nota += " Comprimido con gltfpack 1.3.0 (-cc -vp 14 -kn): kb por archivo.";
ind.peso_mb = { crudo: Math.round(crudo / 1e5) / 10, comprimido: Math.round(comp / 1e5) / 10 };
writeFileSync(join(SAL, "mosaicos.json"), JSON.stringify(ind, null, 1));
console.log(JSON.stringify({ archivos: archivos.length, peso_mb: ind.peso_mb, cerca: ind.total_cerca, medio: ind.total_medio, lejos: ind.total_lejos, fondo: ind.fondo, relieve: ind.relieve }));
