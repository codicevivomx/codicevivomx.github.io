// Pasa los renders de render.py a la página del look-dev (versión C) y deja el .glb y los encuadres para la versión B.
// Los tres niveles salen de los MISMOS renders, a distinta resolución: deluxe 100 %, alta 67 %, ligera 50 % (WebP).
//   node hacer-niveles.mjs <carpeta de renders (render.py)> <sub-celula.glb>
// Escribe en plantilla/interactivos/sub-celula-vegetal/: c/capas/<nivel>/<capa>.webp, c/escena.json,
// comun/encuadres.json (cámara y nodos, para B) y b/sub-celula.glb. Al final dice los KB de cada nivel.
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const [RENDERS, GLB] = process.argv.slice(2);
if (!RENDERS || !GLB) { console.error("uso: node hacer-niveles.mjs <carpeta de renders> <sub-celula.glb>"); process.exit(2); }
const PIEZA = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos", "sub-celula-vegetal");
const NIVELES = { deluxe: 1, alta: 0.67, ligera: 0.5 };
const escena = JSON.parse(readFileSync(join(RENDERS, "escena.json"), "utf8"));
const capas = Object.keys(escena.capas);
const kb = {};
for (const [nivel, f] of Object.entries(NIVELES)) {
  const dir = join(PIEZA, "c", "capas", nivel); mkdirSync(dir, { recursive: true });
  kb[nivel] = 0;
  for (const c of capas) {
    const sal = join(dir, c + ".webp"), opaca = c.startsWith("base");
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", join(RENDERS, c + ".png"), "-vf", `scale=max(2\\,trunc(iw*${f})):max(2\\,trunc(ih*${f})):flags=lanczos`,
      "-c:v", "libwebp", "-quality", opaca ? "80" : "84", ...(opaca ? ["-pix_fmt", "yuv420p"] : []), sal]);
    kb[nivel] += statSync(sal).size / 1024;
  }
}
const { camara, nodos, ...resto } = escena;
writeFileSync(join(PIEZA, "c", "escena.json"), JSON.stringify({ ...resto, nodos }) + "\n");
mkdirSync(join(PIEZA, "comun"), { recursive: true });
writeFileSync(join(PIEZA, "comun", "encuadres.json"), JSON.stringify({ ...camara, nodos }) + "\n");
mkdirSync(join(PIEZA, "b"), { recursive: true });
copyFileSync(GLB, join(PIEZA, "b", "sub-celula.glb"));
for (const n of Object.keys(NIVELES)) console.log(`C · ${n}: ${kb[n].toFixed(0)} KB en ${capas.length} capas (${readdirSync(join(PIEZA, "c", "capas", n)).length} archivos)`);
console.log(`B · sub-celula.glb: ${(statSync(GLB).size / 1024).toFixed(0)} KB`);
