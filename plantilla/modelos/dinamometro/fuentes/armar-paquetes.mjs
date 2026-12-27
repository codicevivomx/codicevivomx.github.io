// armar-paquetes.mjs — Los tres niveles de la mesa de «Peso y masa» (mesa-{nivel}.glb): el dinamómetro, sus tres cilindros, la balanza y el
// soporte. La balanza y el soporte ya tienen modelo por nivel; el dinamómetro tiene uno solo (dinamometro.glb) y solo cambia cómo se pinta.
// Después de cambiar cualquiera de esos modelos:   node plantilla/modelos/dinamometro/fuentes/armar-paquetes.mjs
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { armarPaquete, MENOS } from "../../kit-instrumentos/fuentes/juntar-paquetes.mjs";

const PAGINA = resolve(import.meta.dirname, "..", "..", "..", "interactivos", "dinamometro");
const cilindro = (metal) => ({ de: () => "dinamometro/dinamometro.glb", nodo: "dinamometro_cilindro", como: `cilindro_${metal}` });
export const PIEZAS = [
  { de: () => "dinamometro/dinamometro.glb", nodo: "dinamometro", sin: ["dinamometro_cilindro"] },
  ...["aluminio", "hierro", "laton"].map(cilindro),
  { de: (n) => `balanza/balanza-${n}.glb`, nodo: "balanza", aligera: MENOS, sin: ["balanza_espatula", "balanza_frasco_sal", "balanza_vidrio_reloj"] },
  { de: (n) => `separacion/separacion-${n}.glb`, nodo: "soporte", aligera: MENOS, sin: ["soporte_anillo", "soporte_tela"] }];
if (process.argv[1] === fileURLToPath(import.meta.url) && !armarPaquete({ carpeta: PAGINA, nombre: "mesa", piezas: PIEZAS })) process.exitCode = 1;
