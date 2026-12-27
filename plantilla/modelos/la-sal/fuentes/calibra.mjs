// calibra.mjs — la calibración de Ollin con lo que cambia «La sal», puesta donde Ollin la lee. Una clave con punto pegada suelta no hace nada (lo halló D, 27 dic);
// con punto solo sirve en "mesa.calibra" del molde, que hace esto mismo.
import { readFileSync } from "node:fs";
export const MESA = JSON.parse(readFileSync(new URL("../../../interactivos/la-sal/la-sal.json", import.meta.url), "utf8")).mesa, CALIBRA = MESA.calibra;
/** @param {string} K carpeta del kit, como file:/// */
export function calibracion(K, cambia = /** @type {Record<string, any>} */ (CALIBRA)) {
  const lee = (/** @type {string} */ f) => JSON.parse(readFileSync(new URL(K + "ollin/datos/" + f), "utf8")), c = { ...lee("calibracion.json"), ...lee("calibracion-materia.json"), ...lee("calibracion-mecanica.json") };
  for (const [ruta, v] of Object.entries(cambia)) { const K2 = ruta.split("."), u = /** @type {string} */ (K2.pop()); let o = c; for (const k of K2) o = o[k] ??= {}; o[u] = v; }
  return c;
}
