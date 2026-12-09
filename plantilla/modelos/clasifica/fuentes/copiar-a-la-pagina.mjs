// copiar-a-la-pagina.mjs — La página «Clasifica y discute» (plantilla/interactivos/clasifica/) sirve sus datos desde su
// carpeta (el servidor no ve plantilla/datos-instrumentos/). Después de cambiar clasifica.json o la portada:
//     node plantilla/modelos/clasifica/fuentes/copiar-a-la-pagina.mjs
// La suite (captura-clasifica.mjs) falla si las copias no son idénticas.
import { copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const P = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), pagina = join(P, "interactivos", "clasifica");
export const COPIAS = [[join(P, "datos-instrumentos", "clasifica.json"), "clasifica.json"],
  [join(P, "modelos", "clasifica", "portada.webp"), "portada.webp"]];
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const [de, a] of COPIAS) { copyFileSync(de, join(pagina, a)); console.log("copiado", a); }
