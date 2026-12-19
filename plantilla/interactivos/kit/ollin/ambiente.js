// Kit · Ollin · ambiente: de la altitud a la presión, y de la presión al punto de ebullición del agua. Sin DOM ni three.
// No usa Math.exp/log/pow: las funciones propias de mates.js (mismo resultado en todo aparato).
//
// Presión según la altitud: modelo de atmósfera de la NASA (Glenn Research Center, «Earth Atmosphere Model», tropósfera,
// h < 11 000 m): T = 15.04 − 0.00649 h (°C) · p = 101.29 × [(T + 273.1) / 288.08]^5.256 (kPa), con h en metros.
//   https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html (abierta y leída el 16 dic)
// Es la atmósfera «de libro»: el clima del día la mueve cerca de ±1 kPa (±0.3 °C en la ebullición). Una presión medida
// (barómetro) manda sobre la altitud: se da con `presion_kPa`.
//
// Ebullición del agua: Antoine al revés con el tramo de 344 a 373 K del NIST (Bridgeman y Aldrich, 1964), el mismo de la
// tabla del térmico (datos/termico.json): log10 P(bar) = A − B / (T(K) + C).
import { lnPropia, potenciaPropia } from "./mates.js";

const LN10 = 2.302585092994046, T_REF = 273.15;
const ANTOINE_AGUA = [5.08354, 1663.125, -45.622];
export const ALTITUD_MIN_M = -100, ALTITUD_MAX_M = 5000;      // con más altura la presión baja de 50 kPa: el térmico no la simula

/** Presión (Pa) de la atmósfera estándar a `h` metros sobre el nivel del mar. @param {number} h */
export function presionDeAltitud_Pa(h) {
  if (typeof h !== "number" || !(h - h === 0)) throw new Error(`Ollin: la altitud debe ser un número en metros (llegó ${h})`);
  if (h < ALTITUD_MIN_M || h > ALTITUD_MAX_M) throw new Error(`Ollin: altitud fuera de lo que se simula (${ALTITUD_MIN_M} a ${ALTITUD_MAX_M} m; llegó ${h})`);
  const T = 15.04 - 0.00649 * h;
  return 101290 * potenciaPropia((T + 273.1) / 288.08, 5.256);
}
/** Punto de ebullición del agua sola (°C) a la presión `P` en Pa. @param {number} P */
export function ebullicionAgua_C(P) {
  return ANTOINE_AGUA[1] / (ANTOINE_AGUA[0] - lnPropia(P * 1e-5) / LN10) - ANTOINE_AGUA[2] - T_REF;
}
/** Lo que el laboratorio necesita saber del lugar: { altitud_m, presion_kPa, ebullicion_C }. @param {number} altitud_m */
export function ambienteDeAltitud(altitud_m) {
  const P = presionDeAltitud_Pa(altitud_m);
  return { altitud_m, presion_kPa: P * 1e-3, ebullicion_C: ebullicionAgua_C(P) };
}
