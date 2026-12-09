// copiar-a-la-pagina.mjs — La página del pH (plantilla/interactivos/ph/) sirve sus datos desde su carpeta (el servidor no
// ve plantilla/datos-instrumentos/). Después de cambiar ph.json, sustancias.json, tiras-ph.json o alguno de los dos .glb
// de la mesa (tiras-ph, gotero):
//     node plantilla/modelos/tiras-ph/fuentes/copiar-a-la-pagina.mjs
// La suite (captura-ph.mjs) falla si las copias no son idénticas.
import { copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const P = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), pagina = join(P, "interactivos", "ph");
export const COPIAS = [...["ph", "sustancias", "tiras-ph"].map((n) => [join(P, "datos-instrumentos", `${n}.json`), `${n}.json`]),
  [join(P, "modelos", "tiras-ph", "portada.webp"), "portada.webp"],
  ...["tiras-ph", "gotero"].map((n) => [join(P, "modelos", n, `${n}.glb`), `${n}.glb`])];
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const [de, a] of COPIAS) { copyFileSync(de, join(pagina, a)); console.log("copiado", a); }
