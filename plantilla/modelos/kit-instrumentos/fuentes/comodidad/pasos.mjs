// comodidad/pasos.mjs — regla 1: los pasos de comodidad.json y los de la práctica son los mismos. Uno que está en un lado y no en el otro es falla. Sin Chrome.
// Una pieza del molde trae los suyos en «guia» (<id>.json). Las otras, en la lista PASOS del archivo que dice vista.cuadros_de; lo que su «paso()» contesta con un
// nombre escrito ahí mismo (el microscopio dice «dentro» al verse por dentro) también cuenta, y lo que un paso dice en «es», qué texto suyo toca ahora. Un texto dice a qué paso pertenece con «de».
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { revisarPasos } from "../../../../interactivos/kit/contrato.js";
import { leerCodigo, recorre } from "../conectores.mjs";

/** los nombres que una expresión puede contestar: los de sus ramas, aunque una lleve a otra; no los que solo compara. Si llama a una función de ahí mismo, los de ella
 * @param {any} e @param {Map<string, any>} F @param {string[]} [de] funciones por las que ya pasó @returns {string[]} */
function contesta(e, F, de = []) {
  if (!e) return []; const y = (/** @type {any} */ x) => contesta(x, F, de);
  if (e.type === "Literal") return typeof e.value === "string" ? [e.value] : [];
  if (e.type === "ConditionalExpression") return [...y(e.consequent), ...y(e.alternate)];
  if (e.type === "LogicalExpression") return [...y(e.left), ...y(e.right)];
  if (e.type === "ArrowFunctionExpression" && e.body.type !== "BlockStatement") return y(e.body);
  if (e.type !== "CallExpression" || e.callee.type !== "Identifier" || de.includes(e.callee.name)) return [];
  const f = F.get(e.callee.name); if (!f) return []; const da = /** @type {string[]} */ ([]);      // lo que se le pasa cuenta solo si lo devuelve tal cual
  recorre(f.body, [], (n) => { if (n.type !== "ConditionalExpression") return; for (const x of [n.consequent, n.alternate]) if (x.type === "Identifier") da.push(x.name); }); if (f.body.type === "Identifier") da.push(f.body.name);
  return [...contesta(f, F, [...de, e.callee.name]), ...f.params.flatMap((/** @type {any} */ p, /** @type {number} */ i) => (da.includes(p.name) ? y(e.arguments[i]) : []))];
}

/** @param {string} codigo @returns {{ pasos: string[], textos: string[] } | null} pasos: los de la lista PASOS y los que contesta «paso()» · textos: lo que dicen en «es». null: no trae una lista PASOS */
export function leePasos(codigo) {
  /** @type {any[] | null} */ let L = null; const F = new Map(), dice = /** @type {any[]} */ ([]), de = (/** @type {any} */ o, /** @type {string} */ k) => o?.properties?.find((/** @type {any} */ p) => p.key?.name === k)?.value;
  recorre(leerCodigo(codigo), [], (n) => {
    if (n.type === "VariableDeclarator" && n.id.name === "PASOS" && n.init?.type === "ArrayExpression") L = n.init.elements;
    if (n.type === "VariableDeclarator" && n.init?.type === "ArrowFunctionExpression") F.set(n.id.name, n.init);
    if (n.type === "Property" && n.key?.name === "paso" && n.value?.type === "ArrowFunctionExpression") dice.push(n.value);
  });
  if (!L) return null; const E = /** @type {any[]} */ (L);
  return { pasos: [...new Set([...E.map((e) => de(e, "id")?.value).filter(Boolean), ...dice.flatMap((x) => contesta(x, F))])], textos: [...new Set(E.flatMap((e) => contesta(de(e, "es"), F)))] };
}
/** @param {string} codigo @returns {string[] | null} */
export const pasosEn = (codigo) => leePasos(codigo)?.pasos ?? null;
/** los de la práctica, como los nombra el contrato: un texto cuenta como el paso al que pertenece («de»); uno que el contrato no tiene se queda con su nombre, y falla @param {string} codigo @param {any} C @returns {string[] | null} */
export function pasosContra(codigo, C) { const q = leePasos(codigo), D = new Map(C.pasos.map((/** @type {any} */ p) => [p.id, p.de || p.id])); return q && [...new Set([...q.pasos, ...q.textos.map((x) => D.get(x) ?? x)])]; }

/** @param {{ id: string, dir: string, C: any }} o @returns {{ regla: number, dice: string, sinDato?: boolean }[]} */
export function revisar({ id, dir, C }) {
  if (!C.pasos?.length) return [];
  const f = join(dir, `${id}.json`), D = existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : null; if (D?.molde) return revisarPasos(C, (D.guia || []).map((/** @type {any} */ g) => g.id));
  const g = C.vista?.cuadros_de && join(dir, C.vista.cuadros_de), L = g && existsSync(g) ? pasosContra(readFileSync(g, "utf8"), C) : null;
  return L ? revisarPasos(C, L) : [{ regla: 1, dice: "no encuentro los pasos de la práctica: no se pueden comparar con comodidad.json", sinDato: true }];
}
