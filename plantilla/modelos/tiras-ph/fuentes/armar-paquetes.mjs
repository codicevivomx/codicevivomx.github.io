// armar-paquetes.mjs — La mesa del pH en un archivo por nivel (mesa-{nivel}.glb): la carta con su tira y los cinco frascos gotero, ya modelados.
// Los dos modelos son los mismos en alta y en deluxe (ahí cambia cómo se pinta); en ligera llevan menos triángulos. Después de cambiar un modelo:
//     node plantilla/modelos/tiras-ph/fuentes/armar-paquetes.mjs
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { armarPaquetes } from "../../kit-instrumentos/fuentes/juntar-modelos.mjs";
const MENOS = { ligera: ["-si", "0.6", "-se", "0.002", "-slb"] };                 // sin mover las orillas (-slb)
export const PAQUETES = { mesa: { carpeta: resolve(import.meta.dirname, "..", "..", "..", "interactivos", "ph"), piezas: [
  { de: () => "tiras-ph/tiras-ph.glb", nodo: "tiras_ph" },
  ...["vinagre", "limon", "agua", "agua_jabonosa", "bicarbonato"].map((id) => ({ de: () => "gotero/gotero.glb", nodo: "gotero", como: "frasco_" + id, aligera: MENOS }))] } };
if (process.argv[1] === fileURLToPath(import.meta.url)) armarPaquetes(PAQUETES);
