// armar-paquetes.mjs — Los tres niveles de la mesa de la prensa (mesa-{nivel}.glb): la prensa de jeringas, el dinamómetro, el soporte y los dos
// vasos (el de agua azul y el de Arquímedes, que comparten su malla). El soporte y el vaso ya tienen modelo por nivel; la prensa y el dinamómetro
// tienen uno solo y cambia cómo se pintan. Después de cambiar cualquiera de esos modelos:
//     node plantilla/modelos/prensa-jeringas/fuentes/armar-paquetes.mjs
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { armarPaquete, MENOS } from "../../kit-instrumentos/fuentes/juntar-paquetes.mjs";

const PAGINA = resolve(import.meta.dirname, "..", "..", "..", "interactivos", "prensa-jeringas");
const vaso = (como) => ({ de: (n) => `separacion/separacion-${n}.glb`, nodo: "vaso", como, aligera: MENOS, sin: ["vaso_arena", "vaso_sal"] });
export const PIEZAS = [
  // la manguera la dibuja la página: es flexible y sigue al dedo
  { de: () => "prensa-jeringas/prensa-jeringas.glb", nodo: "prensa_jeringas", sin: ["prensa_jeringas_manguera"] },
  { de: () => "dinamometro/dinamometro.glb", nodo: "dinamometro" },
  { de: (n) => `separacion/separacion-${n}.glb`, nodo: "soporte", aligera: MENOS, sin: ["soporte_anillo", "soporte_tela"] },
  vaso("vaso_llenado"), vaso("vaso_arquimedes")];
if (process.argv[1] === fileURLToPath(import.meta.url) && !armarPaquete({ carpeta: PAGINA, nombre: "mesa", piezas: PIEZAS })) process.exitCode = 1;
