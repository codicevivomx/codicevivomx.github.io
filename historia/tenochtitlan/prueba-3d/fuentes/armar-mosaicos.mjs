// armar-mosaicos.mjs — comprime con meshopt (gltfpack 1.3.0, como recinto.glb) los mosaicos que dejó mosaicos.py y
// escribe prueba-3d/ciudad/mosaicos.json con el peso de cada archivo.
//     node historia/tenochtitlan/prueba-3d/fuentes/armar-mosaicos.mjs <carpeta de mosaicos.py>
// -cc: compresión meshopt alta · -vp 14: posiciones en 14 bits por cuadro (500 m → 3 cm) · los colores por vértice se
// quedan (COLOR_0, 8 bits).
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, statSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url)), SAL = join(AQUI, "..", "ciudad");
const CRUDO = process.argv[2];
if (!CRUDO) { console.error("falta la carpeta de mosaicos.py"); process.exit(1); }
mkdirSync(SAL, { recursive: true });
const ind = JSON.parse(readFileSync(join(CRUDO, "mosaicos.json"), "utf8"));
const archivos = ["fondo.glb", ...ind.mosaicos.flatMap((m) => Object.values(m.niveles).map((n) => n.archivo))];
const npx = process.platform === "win32" ? "npx.cmd" : "npx";
let crudo = 0, comp = 0;
for (const [i, f] of archivos.entries()) {
  execFileSync(npx, ["--yes", "gltfpack@1.3.0", "-i", join(CRUDO, f), "-o", join(SAL, f), "-cc", "-vp", "14"], { stdio: "pipe", shell: true });
  crudo += statSync(join(CRUDO, f)).size; comp += statSync(join(SAL, f)).size;
  if (i % 25 === 0) console.log(`${i + 1}/${archivos.length}`);
}
const kb = (f) => Math.round(statSync(join(SAL, f)).size / 102.4) / 10;
ind.fondo.kb = kb("fondo.glb");
for (const m of ind.mosaicos) for (const n of Object.values(m.niveles)) n.kb = kb(n.archivo);
for (const nv of ["cerca", "medio", "lejos"]) {
  const t = ind["total_" + nv]; if (!t) continue;
  const ks = ind.mosaicos.filter((m) => m.niveles[nv]).map((m) => m.niveles[nv].kb);
  t.kb = Math.round(ks.reduce((a, b) => a + b, 0)); t.max_kb = Math.round(Math.max(...ks));
}
ind.nota += " Comprimido con gltfpack 1.3.0 (-cc -vp 14): kb por archivo.";
ind.peso_mb = { crudo: Math.round(crudo / 1e5) / 10, comprimido: Math.round(comp / 1e5) / 10 };
writeFileSync(join(SAL, "mosaicos.json"), JSON.stringify(ind, null, 1));
console.log(JSON.stringify({ archivos: archivos.length, peso_mb: ind.peso_mb, cerca: ind.total_cerca, medio: ind.total_medio, lejos: ind.total_lejos, fondo: ind.fondo }));
