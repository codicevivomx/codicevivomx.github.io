// Las sustancias del pH en la mesa de Ollin (kit/ollin/acidez.js). Sin three ni DOM: aquí se dice qué recipientes hay, qué hace la mano, y se
// lee lo que pasó. El pH, los mL y las burbujas son de Ollin; la página no lleva otra cuenta. quimica.js, el cálculo de antes, se queda solo
// para compararlo en probar-ollin-acidez.mjs.
import { crearMundo } from "../kit/ollin/nucleo.js";
import { acidez } from "../kit/ollin/acidez.js";

/** lo que la tira lee: el entero más cercano (el papel no distingue décimas), entre 1 y 14 */
export const phDeTira = (/** @type {number | null} */ ph) => (ph == null ? null : Math.min(14, Math.max(1, Math.round(ph))));

/** @param {string[]} frascos cada uno con lo suyo; además hay un vaso chico, la tira y lo que se queda pegado en la punta de un gotero */
export function crearMezclas(frascos) {
  const M = crearMundo({ modulos: [acidez], calibracion: {}, semilla: 1 }), IDS = [...frascos, "vaso", "tira", "punta"]; for (const id of IDS) M.mezcla(id, {});
  const ya = () => M.darPasos(1);                       // lo que hace la mano entra en el siguiente paso: se da uno para leerlo enseguida
  /** un recipiente, para leerlo: { volumen, mL, burbujas, ph() } */
  const leer = (/** @type {string} */ id) => ({ id, get volumen() { return M.ver(id).volumen_mL; }, get mL() { return M.ver(id).mL; }, get burbujas() { return M.ver(id).burbujas_mol_s; }, ph: () => M.ver(id).ph });
  return {
    R: /** @type {Record<string, ReturnType<typeof leer>>} */ (Object.fromEntries(IDS.map((id) => [id, leer(id)]))),
    /** vacía el recipiente y, si se dice, le pone mL de una sustancia */
    llenar(/** @type {string} */ id, sustancia = "", mL = 0) { M.tirar(id); if (mL > 0) M.mezcla(id, { [`${sustancia}_mL`]: mL }); ya(); },
    pasar(/** @type {string} */ de, /** @type {string} */ a, /** @type {number} */ mL) { M.pasar(de, a, { mL }); ya(); },
    /** cada cuadro: el CO₂ que sale */
    cuadro: (/** @type {number} */ ms) => M.cuadro(ms), mundo: M,
  };
}
