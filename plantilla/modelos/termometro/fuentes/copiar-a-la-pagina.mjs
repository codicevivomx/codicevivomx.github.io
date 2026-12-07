// copiar-a-la-pagina.mjs — La página sirve sus datos desde su carpeta (el servidor no ve plantilla/datos-instrumentos/).
// Después de cambiar termometro.json o alguno de los cuatro .glb del montaje (termómetro, soporte, vaso, mechero):
//     node plantilla/modelos/termometro/fuentes/copiar-a-la-pagina.mjs
// La suite (captura-termometro.mjs) falla si las copias no son idénticas.
import { copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const P = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), pagina = join(P, "interactivos", "termometro");
export const COPIAS = [[join(P, "datos-instrumentos", "termometro.json"), "termometro.json"], [join(P, "modelos", "termometro", "portada.webp"), "portada.webp"],
  ...["termometro", "soporte", "vaso", "mechero"].map((n) => [join(P, "modelos", n, `${n}.glb`), `${n}.glb`])];
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const [de, a] of COPIAS) { copyFileSync(de, join(pagina, a)); console.log("copiado", a); }
