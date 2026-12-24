// copiar-a-la-pagina.mjs — La página del mechero sirve sus datos desde su carpeta (el servidor no ve plantilla/datos-instrumentos/).
// Después de cambiar mechero.json, mechero.glb o la portada:
//     node plantilla/modelos/mechero/fuentes/copiar-a-la-pagina.mjs
// La suite (captura-mechero.mjs) falla si las copias no son idénticas.
import { copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const P = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), pagina = join(P, "interactivos", "mechero");
export const COPIAS = [[join(P, "datos-instrumentos", "mechero.json"), "mechero.json"], [join(P, "modelos", "mechero", "mechero.glb"), "mechero.glb"],
  // los tres niveles de Tlahcuilo (niveles.json); mechero.glb ya no lo pide esta página
  ...["ligera", "alta", "deluxe"].map((n) => [join(P, "modelos", "mechero", `mechero-${n}.glb`), `mechero-${n}.glb`]),
  ...["portada.webp", "portada-ancha.webp"].map((n) => [join(P, "modelos", "mechero", n), n]),
  // prácticas 2 y 3 (16 dic): se piden solo al elegir la práctica
  [join(P, "modelos", "capsula", "capsula.glb"), "capsula.glb"], [join(P, "modelos", "pinzas", "pinzas.glb"), "pinzas.glb"],
  [join(P, "modelos", "tubo-ensayo", "tubo-ensayo.glb"), "tubo-ensayo.glb"]].map(([de, a]) => [de, a, join(pagina, a)]);
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const [de, a, hacia] of COPIAS) { copyFileSync(de, hacia); console.log("copiado", a); }
