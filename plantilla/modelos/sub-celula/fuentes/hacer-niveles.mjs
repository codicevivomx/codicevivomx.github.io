// Pasa los renders de render.py a la página de la célula vegetal (c/).
// Los tres niveles salen de los MISMOS renders, a distinta resolución: deluxe 100 %, alta 67 %, ligera 50 % (WebP).
//   node hacer-niveles.mjs <carpeta de renders (render.py)>
// Escribe en plantilla/interactivos/sub-celula-vegetal/c/: capas/<nivel>/<capa>.webp y escena.json. Al final dice los
// KB de cada nivel.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const [RENDERS] = process.argv.slice(2);
if (!RENDERS) { console.error("uso: node hacer-niveles.mjs <carpeta de renders>"); process.exit(2); }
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
const { camara, ...resto } = escena;
writeFileSync(join(PIEZA, "c", "escena.json"), JSON.stringify(resto) + "\n");
for (const n of Object.keys(NIVELES)) console.log(`C · ${n}: ${kb[n].toFixed(0)} KB en ${capas.length} capas (${readdirSync(join(PIEZA, "c", "capas", n)).length} archivos)`);
