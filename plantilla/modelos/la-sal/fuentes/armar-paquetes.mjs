// armar-paquetes.mjs — La mesa de «La sal que ya no se ve» en tres niveles (mesa-{nivel}.glb): la balanza y su frasco de sal, el vaso, el agitador y la
// cucharadita. No modela nada: copia los nodos. Después de cambiar cualquiera de esos modelos: node plantilla/modelos/la-sal/fuentes/armar-paquetes.mjs
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { armarPaquete, MENOS } from "../../kit-instrumentos/fuentes/juntar-paquetes.mjs";

const PAGINA = resolve(import.meta.dirname, "..", "..", "..", "interactivos", "la-sal");
export const PIEZAS = [
  { de: (n) => `balanza/balanza-${n}.glb`, nodo: "balanza", aligera: MENOS, sin: ["balanza_espatula", "balanza_frasco_sal", "balanza_vidrio_reloj"] },
  { de: (n) => `balanza/balanza-${n}.glb`, nodo: "balanza_frasco_sal", como: "frasco", aligera: MENOS, sin: ["balanza_frasco_tapa"] },
  { de: (n) => `separacion/separacion-${n}.glb`, nodo: "vaso", aligera: MENOS, sin: ["vaso_arena", "vaso_sal"] },
  { de: (n) => `separacion/separacion-${n}.glb`, nodo: "agitador", aligera: MENOS },
  { de: () => "la-sal/cucharadita.glb", nodo: "cucharadita" }];
if (process.argv[1] === fileURLToPath(import.meta.url) && !armarPaquete({ carpeta: PAGINA, nombre: "mesa", piezas: PIEZAS })) process.exitCode = 1;
