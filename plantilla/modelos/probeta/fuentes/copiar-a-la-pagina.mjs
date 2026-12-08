// copiar-a-la-pagina.mjs — La página sirve sus datos desde su carpeta (el servidor no ve plantilla/datos-instrumentos/).
// Después de cambiar probeta.json o alguno de los dos .glb de la mesa (probeta, vaso):
//     node plantilla/modelos/probeta/fuentes/copiar-a-la-pagina.mjs
// La suite (captura-probeta.mjs) falla si las copias no son idénticas.
import { copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const P = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), pagina = join(P, "interactivos", "probeta");
export const COPIAS = [[join(P, "datos-instrumentos", "probeta.json"), "probeta.json"], [join(P, "modelos", "probeta", "portada.webp"), "portada.webp"],
  ...["probeta", "vaso"].map((n) => [join(P, "modelos", n, `${n}.glb`), `${n}.glb`])];
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const [de, a] of COPIAS) { copyFileSync(de, join(pagina, a)); console.log("copiado", a); }
