// armar-paquetes.mjs — La mesa de «La sal que ya no se ve» en tres niveles (mesa-{nivel}.glb): la balanza y su frasco de sal, el vaso, el agitador y la
// cucharadita. No modela nada: copia los nodos. Después de cambiar cualquiera de esos modelos: node plantilla/modelos/la-sal/fuentes/armar-paquetes.mjs
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { armarPaquete, MENOS } from "../../kit-instrumentos/fuentes/juntar-paquetes.mjs";

const PAGINA = resolve(import.meta.dirname, "..", "..", "..", "interactivos", "la-sal");
export const PIEZAS = [
  { de: (n) => `balanza/balanza-${n}.glb`, nodo: "balanza", aligera: MENOS, sin: ["balanza_espatula", "balanza_frasco_sal", "balanza_vidrio_reloj"] },
  { de: (n) => `balanza/balanza-${n}.glb`, nodo: "balanza_frasco_sal", como: "frasco", aligera: MENOS, sin: ["balanza_frasco_tapa"] },
  { de: (n) => `separacion/separacion-${n}.glb`, nodo: "vaso", aligera: MENOS, sin: ["vaso_arena", "vaso_sal"] },
  { de: (n) => `separacion/separacion-${n}.glb`, nodo: "agitador", aligera: MENOS },
  { de: () => "la-sal/cucharadita.glb", nodo: "cucharadita", aligera: { ligera: [], alta: [], deluxe: [] } }];      // «aligera» vacío: la pasa a la misma unidad que los demás. Sin eso, al juntarla quedaba de tamaño cero
/** ninguna malla quedó aplastada al comprimir @param {string} f */
function aplastadas(f) { const b = readFileSync(f), j = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString("utf8")); return j.nodes.filter((/** @type {any} */ n) => n.mesh !== undefined && j.meshes[n.mesh].primitives.every((/** @type {any} */ p) => { const a = j.accessors[p.attributes.POSITION]; return Math.max(...a.max.map((/** @type {number} */ v, /** @type {number} */ i) => v - a.min[i])) < 40; })).length; }
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!armarPaquete({ carpeta: PAGINA, nombre: "mesa", piezas: PIEZAS })) process.exitCode = 1;
  for (const n of ["ligera", "alta", "deluxe"]) { const k = aplastadas(resolve(PAGINA, `mesa-${n}.glb`)); console.log(`${n}: ${k ? `${k} mallas de tamaño cero: MAL` : "ninguna malla aplastada"}`); if (k) process.exitCode = 1; }
}
