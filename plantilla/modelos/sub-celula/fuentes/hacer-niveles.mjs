// Pasa los renders de render.py a la página de un sub-simulador (por omisión, la célula vegetal: sub-celula-vegetal/c).
// Los tres niveles salen de los MISMOS renders, a distinta resolución: deluxe 100 %, alta 67 %, ligera 50 % (WebP).
//   node hacer-niveles.mjs <carpeta de renders (render.py)> [carpeta de la página dentro de plantilla/interactivos, p. ej. sub-paramecio]
// Escribe ahí capas/<nivel>/<capa>.webp y escena.json (y borra las capas que ya no existen). Al final dice los
// KB de cada nivel.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const [RENDERS, DESTINO = "sub-celula-vegetal/c"] = process.argv.slice(2);
if (!RENDERS) { console.error("uso: node hacer-niveles.mjs <carpeta de renders>"); process.exit(2); }
const PIEZA = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos", ...DESTINO.split("/"));
const NIVELES = { deluxe: 1, alta: 0.67, ligera: 0.5 };
const escena = JSON.parse(readFileSync(join(RENDERS, "escena.json"), "utf8"));
const capas = Object.keys(escena.capas);
// la laminilla que se mueve (paramecio): el color sale del recuadro rendido con ella y el alfa de su máscara
if (capas.includes("laminilla")) {
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", join(RENDERS, "laminilla-con.png"), "-i", join(RENDERS, "laminilla-mascara.png"), "-i", join(RENDERS, "laminilla-tapa.png"), "-filter_complex",
    "[0]format=rgb24[c];[1]format=rgba,alphaextract[m];[2]format=rgba,alphaextract[t];[m][t]blend=all_expr='A*(255-B)/255'[a];[c][a]alphamerge", join(RENDERS, "laminilla.png")]);
}
const kb = {};
for (const [nivel, f] of Object.entries(NIVELES)) {
  const dir = join(PIEZA, "capas", nivel); mkdirSync(dir, { recursive: true });
  for (const viejo of readdirSync(dir)) if (!capas.includes(viejo.replace(/\.webp$/, ""))) unlinkSync(join(dir, viejo));   // capas que ya no salen del render
  kb[nivel] = 0;
  for (const c of capas) {
    const sal = join(dir, c + ".webp"), opaca = c.startsWith("base");
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", join(RENDERS, c + ".png"), "-vf", `scale=max(2\\,trunc(iw*${f})):max(2\\,trunc(ih*${f})):flags=lanczos`,
      "-c:v", "libwebp", "-quality", opaca ? "80" : "84", ...(opaca ? ["-pix_fmt", "yuv420p"] : []), sal]);
    kb[nivel] += statSync(sal).size / 1024;
  }
}
const { camara, ...resto } = escena;
writeFileSync(join(PIEZA, "escena.json"), JSON.stringify(resto) + "\n");
for (const n of Object.keys(NIVELES)) console.log(`${DESTINO} · ${n}: ${kb[n].toFixed(0)} KB en ${capas.length} capas (${readdirSync(join(PIEZA, "capas", n)).length} archivos)`);
