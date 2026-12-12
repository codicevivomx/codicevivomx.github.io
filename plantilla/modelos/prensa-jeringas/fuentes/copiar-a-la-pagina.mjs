// copiar-a-la-pagina.mjs — La página de la prensa hidráulica (plantilla/interactivos/prensa-jeringas/) sirve sus datos desde su
// carpeta (el servidor no ve plantilla/datos-instrumentos/). Después de cambiar prensa-jeringas.json, la portada o alguno de los
// cuatro .glb de la mesa (prensa-jeringas, dinamometro, soporte, vaso):
//     node plantilla/modelos/prensa-jeringas/fuentes/copiar-a-la-pagina.mjs
// La suite (captura-prensa.mjs) falla si las copias no son idénticas.
import { copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const P = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), pagina = join(P, "interactivos", "prensa-jeringas");
export const COPIAS = [[join(P, "datos-instrumentos", "prensa-jeringas.json"), "prensa-jeringas.json"],
  [join(P, "modelos", "prensa-jeringas", "portada.webp"), "portada.webp"],
  ...["prensa-jeringas", "dinamometro", "soporte", "vaso"].map((n) => [join(P, "modelos", n, `${n}.glb`), `${n}.glb`])];
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const [de, a] of COPIAS) { copyFileSync(de, join(pagina, a)); console.log("copiado", a); }
