// copiar-a-la-pagina.mjs — La página de peso y masa (plantilla/interactivos/dinamometro/) sirve sus datos desde su carpeta
// (el servidor no ve plantilla/datos-instrumentos/). Después de cambiar peso-y-masa.json, la portada o alguno de los tres
// .glb de la mesa (dinamometro, balanza, soporte):
//     node plantilla/modelos/dinamometro/fuentes/copiar-a-la-pagina.mjs
// La suite (captura-dinamometro.mjs) falla si las copias no son idénticas.
import { copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const P = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), pagina = join(P, "interactivos", "dinamometro");
export const COPIAS = [[join(P, "datos-instrumentos", "peso-y-masa.json"), "peso-y-masa.json"],
  [join(P, "modelos", "dinamometro", "portada.webp"), "portada.webp"],
  ...["dinamometro", "balanza", "soporte"].map((n) => [join(P, "modelos", n, `${n}.glb`), `${n}.glb`])];
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const [de, a] of COPIAS) { copyFileSync(de, join(pagina, a)); console.log("copiado", a); }
