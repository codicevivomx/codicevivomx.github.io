// armar-paquetes.mjs — La mesa del termómetro en un archivo por nivel (mesa-{nivel}.glb): termómetro, soporte, vaso y mechero, ya modelados.
// El soporte y el vaso son los de la separación, que ya tienen sus tres niveles; el termómetro es el mismo en los tres. Después de cambiar un modelo:
//     node plantilla/modelos/termometro/fuentes/armar-paquetes.mjs
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { armarPaquetes } from "../../kit-instrumentos/fuentes/juntar-modelos.mjs";
// en ligera, menos triángulos sin mover las orillas (-slb): si no, las letras y las rayas se deforman. El termómetro no se toca: su escala se lee de cerca
const MENOS = { ligera: ["-si", "0.6", "-se", "0.002", "-slb"] }, sep = (/** @type {string} */ id) => ({ de: (/** @type {string} */ n) => `separacion/separacion-${n}.glb`, nodo: id, aligera: MENOS });
export const PAQUETES = { mesa: { carpeta: resolve(import.meta.dirname, "..", "..", "..", "interactivos", "termometro"), piezas: [
  { de: () => "termometro/termometro.glb", nodo: "termometro" }, sep("soporte"), sep("vaso"), { de: (/** @type {string} */ n) => `mechero/mechero-${n}.glb`, nodo: "mechero", aligera: MENOS }] } };
if (process.argv[1] === fileURLToPath(import.meta.url)) armarPaquetes(PAQUETES);
