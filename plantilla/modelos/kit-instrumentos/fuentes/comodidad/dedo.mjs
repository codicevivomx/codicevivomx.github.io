// comodidad/dedo.mjs — regla 4: lo que la pieza declara en «dedo» lo tiene que poder leer Maitl con lo que de verdad se mueve (tacto.json). Es la misma lectura
// que hace la pieza al abrir: si aquí falla, allá no abre. Sin Chrome.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { leerDedo } from "../../../../interactivos/kit/maitl-dedo.js";
import { leerTacto } from "../../../../interactivos/kit/tacto.js";

/** @param {{ dir: string, C: any }} o @returns {{ regla: number, dice: string }[]} */
export function revisar({ dir, C }) {
  const f = join(dir, "tacto.json"); if (!C.dedo || !existsSync(f)) return [];
  try { leerDedo(C.dedo, leerTacto(JSON.parse(readFileSync(f, "utf8")))); return []; } catch (e) { return [{ regla: 4, dice: `así no abre: ${/** @type {Error} */ (e).message}` }]; }
}
