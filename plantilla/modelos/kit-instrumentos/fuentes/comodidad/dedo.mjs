// comodidad/dedo.mjs — regla 4: lo que la pieza declara en «dedo» lo tiene que poder leer Maitl con lo que de verdad se mueve (tacto.json). Es la misma lectura
// que hace la pieza al abrir: si aquí falla, allá no abre. Sin Chrome.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { leerDedo } from "../../../../interactivos/kit/maitl-dedo.js";
import { leerTacto } from "../../../../interactivos/kit/tacto.js";

/** @param {{ dir: string, C: any }} o @returns {{ regla: number, dice: string, sinDato?: boolean }[]} */
export function revisar({ dir, C }) {
  const f = join(dir, "tacto.json"); if (!C.dedo || !existsSync(f)) return [];
  const r = /** @type {{ regla: number, dice: string, sinDato?: boolean }[]} */ ([]);
  try {
    // lo que se lleva y la fábrica todavía no pone en tacto.json falta por hacer: se dice una vez, y no tapa las demás faltas de «dedo»
    const T = leerTacto(JSON.parse(readFileSync(f, "utf8"))), faltan = Object.entries(C.controles || {}).filter(([id, c]) => c.tipo === "se_lleva" && !T.objetos[id]).map(([id]) => id);
    for (const id of faltan) r.push({ regla: 3, dice: `«${id}» se lleva y no está en tacto.json: todavía no se puede tomar (docs/molde.md, «mano»)`, sinDato: true });
    leerDedo(C.dedo, { controles: T.controles, objetos: { ...T.objetos, ...Object.fromEntries(faltan.map((id) => [id, {}])) } });
  } catch (e) { r.push({ regla: 4, dice: `Maitl no lo puede leer: ${/** @type {Error} */ (e).message}` }); }
  return r;
}
