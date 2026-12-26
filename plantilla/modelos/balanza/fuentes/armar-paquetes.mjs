// armar-paquetes.mjs — La balanza en un archivo por nivel para su página (interactivos/balanza/balanza-{nivel}.glb). No modela nada: copia los
// modelos de aquí junto sin el frasco, la espátula ni el vidrio de reloj, porque las muestras de esta mesa las dibuja la página (muestras.js).
// Después de cambiar balanza-{ligera,alta,deluxe}.glb:   node plantilla/modelos/balanza/fuentes/armar-paquetes.mjs
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { armarPaquetes } from "../../kit-instrumentos/fuentes/juntar-modelos.mjs";
export const PAQUETES = { balanza: { carpeta: resolve(import.meta.dirname, "..", "..", "..", "interactivos", "balanza"), piezas: [
  { de: (/** @type {string} */ n) => `balanza/balanza-${n}.glb`, nodo: "balanza", sin: ["balanza_espatula", "balanza_frasco_sal", "balanza_vidrio_reloj"] }] } };
if (process.argv[1] === fileURLToPath(import.meta.url)) armarPaquetes(PAQUETES);
