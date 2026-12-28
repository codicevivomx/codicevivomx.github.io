// comodidad/pasos.mjs — regla 1: los pasos de comodidad.json y los de la práctica son los mismos. Uno que está en un lado y no en el otro es falla. Sin Chrome.
// Una pieza del molde trae los suyos en «guia» (<id>.json). Las otras, en la lista PASOS del archivo que dice vista.cuadros_de; lo que su «paso()» contesta con un
// nombre escrito ahí mismo (el microscopio dice «dentro» al verse por dentro) también cuenta. Un texto dice a qué paso pertenece con «de».
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { revisarPasos } from "../../../../interactivos/kit/contrato.js";
import { leerCodigo, recorre } from "../conectores.mjs";

/** @param {string} codigo @returns {string[] | null} null: no trae una lista PASOS */
export function pasosEn(codigo) {
  /** @type {string[] | null} */ let r = null; const mas = /** @type {string[]} */ ([]);
  recorre(leerCodigo(codigo), [], (n) => {
    if (n.type === "VariableDeclarator" && n.id.name === "PASOS" && n.init?.type === "ArrayExpression") r = n.init.elements.map((/** @type {any} */ e) => e?.properties?.find((/** @type {any} */ p) => p.key?.name === "id")?.value?.value).filter(Boolean);
    if (n.type === "Property" && n.key?.name === "paso" && n.value?.type === "ArrowFunctionExpression" && n.value.body.type === "ConditionalExpression") for (const x of [n.value.body.consequent, n.value.body.alternate]) if (typeof x.value === "string") mas.push(x.value);
  });
  return r && [.../** @type {string[]} */ (r), ...mas];
}

/** @param {{ id: string, dir: string, C: any }} o @returns {{ regla: number, dice: string, sinDato?: boolean }[]} */
export function revisar({ id, dir, C }) {
  if (!C.pasos?.length) return [];
  const f = join(dir, `${id}.json`), D = existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : null; if (D?.molde) return revisarPasos(C, (D.guia || []).map((/** @type {any} */ g) => g.id));
  const g = C.vista?.cuadros_de && join(dir, C.vista.cuadros_de), L = g && existsSync(g) ? pasosEn(readFileSync(g, "utf8")) : null;
  return L ? revisarPasos(C, L) : [{ regla: 1, dice: "no encuentro los pasos de la práctica: no se pueden comparar con comodidad.json", sinDato: true }];
}
