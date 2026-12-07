// copiar-a-la-pagina.mjs — La página sirve sus datos desde su carpeta (el servidor no ve plantilla/datos-instrumentos/).
// Después de cambiar balanza.json o balanza.glb:   node plantilla/modelos/balanza/fuentes/copiar-a-la-pagina.mjs
// La suite (captura-balanza.mjs) falla si las copias no son idénticas.
import { copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const P = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), pagina = join(P, "interactivos", "balanza");
for (const [de, a] of [[join(P, "datos-instrumentos", "balanza.json"), "balanza.json"], [join(P, "modelos", "balanza", "balanza.glb"), "balanza.glb"]]) { copyFileSync(de, join(pagina, a)); console.log("copiado", a); }
