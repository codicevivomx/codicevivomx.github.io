// copiar-a-la-pagina.mjs — La página de la separación de mezclas sirve sus datos y modelos desde su carpeta (el servidor no ve
// plantilla/datos-instrumentos/ ni plantilla/modelos/). Después de cambiar un .glb, la portada o el archivo de datos:
//     node plantilla/modelos/separacion/fuentes/copiar-a-la-pagina.mjs
// La suite (captura-separacion.mjs) falla si las copias no son idénticas. El archivo de datos se escribe en la página
// (separacion.json) y se copia a plantilla/datos-instrumentos/separacion.json.
import { copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const P = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), pagina = join(P, "interactivos", "separacion");
const m = (id) => [join(P, "modelos", id, `${id}.glb`), `${id}.glb`];
// 23 dic: la página ya no pide estos .glb sueltos, sino los paquetes por nivel (armar-paquetes.mjs)
export const COPIAS = [m("balanza"), m("probeta"), m("mechero"), m("vaso"), m("agitador"), m("embudo"), m("soporte"), m("capsula"), m("tripie"), m("pinzas"),
  [join(P, "datos-instrumentos", "sustancias.json"), "sustancias.json"], [join(P, "modelos", "separacion", "portada.webp"), "portada.webp"]]
  .map(([de, a]) => [de, a, join(pagina, a)]);
export const DATOS = [join(pagina, "separacion.json"), join(P, "datos-instrumentos", "separacion.json")];
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const [de, a, hacia] of COPIAS) { try { copyFileSync(de, hacia); console.log("copiado", a); } catch (e) { console.log("falta", a, e.code); } }
  copyFileSync(...DATOS); console.log("copiado separacion.json → datos-instrumentos");
}
