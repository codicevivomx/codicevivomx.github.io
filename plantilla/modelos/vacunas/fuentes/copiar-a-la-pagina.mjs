// copiar-a-la-pagina.mjs — La página «Las vacunas» (plantilla/interactivos/vacunas/) sirve sus datos desde su carpeta
// (el servidor no ve plantilla/datos-instrumentos/). Después de cambiar vacunas.json o la portada:
//     node plantilla/modelos/vacunas/fuentes/copiar-a-la-pagina.mjs
// La suite (captura-vacunas.mjs) falla si las copias no son idénticas.
import { copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const P = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), pagina = join(P, "interactivos", "vacunas");
export const COPIAS = [[join(P, "datos-instrumentos", "vacunas.json"), "vacunas.json"],
  [join(P, "modelos", "vacunas", "portada.webp"), "portada.webp"]];
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const [de, a] of COPIAS) { copyFileSync(de, join(pagina, a)); console.log("copiado", a); }
