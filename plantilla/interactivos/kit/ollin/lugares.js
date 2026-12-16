// Kit · Ollin · lugares: la tabla de altitudes (ciudades y alcaldías) que viaja con la página, sin internet.
// Sin DOM. La tabla y sus fuentes (INEGI y NASA) están en datos/lugares.json. La página que no pregunta «¿Dónde estás?»
// no carga este archivo: el motor solo necesita la altitud o la presión (ambiente.js).
import datos from "./datos/lugares.json" with { type: "json" };
import { ambienteDeAltitud } from "./ambiente.js";

/** @typedef {{ id: string, nombre: string, tipo: string, estado: string, altitud_m: number, aproximada?: boolean, verificar?: string, altitud_min_m?: number, altitud_max_m?: number }} Lugar */
/** @type {Lugar[]} */
export const LUGARES = datos.lugares;
export const LUGAR_POR_OMISION = datos.por_omision;
export const FUENTES_LUGARES = datos.fuentes;

/** @param {string} id @returns {Lugar} */
export function lugar(id) {
  const l = LUGARES.find((x) => x.id === id);
  if (!l) throw new Error(`Ollin: no hay ningún lugar «${id}» en la tabla`);
  return l;
}
/** Los que se ofrecen para elegir: los que tienen fuente, y el de por omisión (aunque su altitud sea aproximada). */
export function lugaresParaElegir() { return LUGARES.filter((l) => !l.verificar || l.id === LUGAR_POR_OMISION); }
/**
 * Lo que el laboratorio necesita de un lugar de la tabla.
 * @param {string} [id]
 * @returns {{ id: string, nombre: string, estado: string, altitud_m: number, aproximada: boolean, presion_kPa: number, ebullicion_C: number }}
 */
export function ambienteDeLugar(id = LUGAR_POR_OMISION) {
  const l = lugar(id), a = ambienteDeAltitud(l.altitud_m);
  return { id: l.id, nombre: l.nombre, estado: l.estado, altitud_m: l.altitud_m, aproximada: !!l.aproximada, presion_kPa: a.presion_kPa, ebullicion_C: a.ebullicion_C };
}
