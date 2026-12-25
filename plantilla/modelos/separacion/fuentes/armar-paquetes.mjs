// armar-paquetes.mjs — Junta los modelos de cada instrumento en los dos paquetes por nivel que baja la página de separación:
//     mesa-{nivel}.glb    lo del arranque: balanza, probeta, dos vasos, embudo, soporte y agitador
//     fuego-{nivel}.glb   la segunda etapa: mechero, cápsula, tripié y pinzas
// No modela nada: copia los nodos de los .glb de plantilla/modelos/ y los vuelve a comprimir. El vaso entra dos veces
// (vasoA_…, vasoB_…) con la misma malla. Después de cambiar cualquiera de esos modelos:
//     node plantilla/modelos/separacion/fuentes/armar-paquetes.mjs
// Escribe también el esqueleto de los dos niveles.json y la huella de las fuentes (la suite avisa si los paquetes quedaron viejos).
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { armarPaquetes, huella as huellaDe, NIVELES } from "../../kit-instrumentos/fuentes/juntar-modelos.mjs";

const MODELOS = resolve(import.meta.dirname, "..", ".."), PAGINA = resolve(MODELOS, "..", "interactivos", "separacion");
export { NIVELES };
// en ligera cada pieza lleva menos triángulos que en su propia página: aquí son once y se ven más chicas (hasta 60 % menos, sin
// moverse más de dos milésimas del tamaño del modelo). Las orillas no se mueven (-slb): si no, las cifras y letras se deforman. El
// agua se copia del modelo original: de su forma sale el volumen.
const MENOS = { ligera: ["-si", "0.4", "-se", "0.002", "-slb"] };
const sep = (id, como = id) => ({ de: (n) => `separacion/separacion-${n}.glb`, nodo: id, como, aligera: MENOS });
export const PAQUETES = {
  mesa: { carpeta: PAGINA, piezas: [
    // la balanza trae frasco, espátula y vidrio de reloj; aquí los frascos son los de la página
    { de: (n) => `balanza/balanza-${n}.glb`, nodo: "balanza", aligera: MENOS, sin: ["balanza_espatula", "balanza_frasco_sal", "balanza_vidrio_reloj"] },
    { de: () => "probeta/probeta.glb", nodo: "probeta", aligera: MENOS },
    sep("vaso", "vasoA"), sep("vaso", "vasoB"), sep("embudo"), sep("soporte"), sep("agitador")] },
  fuego: { carpeta: join(PAGINA, "fuego"), prefijo: "f_", piezas: [
    { de: (n) => `mechero/mechero-${n}.glb`, nodo: "mechero", aligera: { ligera: MENOS.ligera.with(3, "0.004") } }, sep("capsula"), sep("tripie"), sep("pinzas")] },
};
/** La huella de los modelos de donde sale un paquete. */
export const huella = (/** @type {keyof typeof PAQUETES} */ paq, /** @type {string} */ nivel) => huellaDe(PAQUETES[paq], nivel);

if (process.argv[1] === fileURLToPath(import.meta.url)) armarPaquetes(PAQUETES);
