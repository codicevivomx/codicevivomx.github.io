// Pasa lo horneado a webp y lo pone donde lo lee la página: node plantilla/pagina/horno/guardar.mjs <salida de laboratorio.py>
import { execFileSync } from "node:child_process"; import { existsSync, statSync } from "node:fs"; import { join } from "node:path"; import { fileURLToPath } from "node:url";
const de = process.argv[2], a = fileURLToPath(new URL("../horneado/", import.meta.url)); let total = 0;
for (const [n, q] of [["frente", 86], ["luz", 88], ["sol", 84], ["cielo", 86], ["arboles", 82], ["patio", 80]]) {
  const png = join(de, n + ".png"), webp = join(a, n + ".webp"); if (existsSync(png)) execFileSync("ffmpeg", ["-v", "error", "-y", "-i", png, ...(n === "arboles" || n === "patio" ? ["-pix_fmt", "yuva420p"] : ["-pix_fmt", "yuv420p"]), "-c:v", "libwebp", "-quality", q, "-compression_level", "6", webp]);
  const kb = statSync(webp).size / 1024; total += kb; console.log(n.padEnd(8), kb.toFixed(0) + " KB");
}
console.log("total   ", total.toFixed(0) + " KB (tope 600)"); process.exit(total > 600 ? 1 : 0);
