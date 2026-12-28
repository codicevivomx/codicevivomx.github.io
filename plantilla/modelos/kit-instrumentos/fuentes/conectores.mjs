// conectores.mjs — ningún conector tapa una función del molde. El 28 dic la interfaz expuso «paso» como dato y el molde llama paso(ms) en cada cuadro: la pieza
// se caía al tocar «Empezar». Se lee el código de kit/pieza/*.js y de cada propio.js, sin abrir Chrome; lo llama «npm run revisar:piezas». El molde también lo mira al abrir (kit/pieza.js, tapados).
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";

/** el lector de código que ya trae eslint. Se pide hasta que hace falta: en GitHub, el trabajo que reparte las suites lee este archivo sin instalar nada @type {any} */
let espree = null;

/** los nombres que el molde llama: se leen de su código, para no tener dos listas @param {string} pieza kit/pieza.js */
export const funcionesDe = (pieza) => { const m = /export const FUNCIONES = (\[[^\]]+\])/.exec(readFileSync(pieza, "utf8")); if (!m) throw new Error(`no encontré FUNCIONES en ${pieza}`); return /** @type {string[]} */ (JSON.parse(m[1])); };

/** el código como árbol @param {string} codigo */
export const leerCodigo = (codigo) => (espree ??= createRequire(createRequire(import.meta.url).resolve("eslint"))("espree")).parse(codigo, { ecmaVersion: "latest", sourceType: "module" });
/** pasa por cada parte del árbol, con las que la contienen @param {any} n @param {any[]} de @param {(n: any, de: any[]) => void} f */
export function recorre(n, de, f) {
  if (!n || typeof n !== "object") return; if (Array.isArray(n)) { for (const x of n) recorre(x, de, f); return; }
  if (typeof n.type !== "string") return; f(n, de); for (const [k, v] of Object.entries(n)) if (k !== "loc" && k !== "range") recorre(v, [...de, n], f);
}

/** @param {string} codigo @param {string[]} funciones @returns {string[]} */
export function tapadosEn(codigo, funciones) {
  const mal = /** @type {string[]} */ ([]), hechas = new Set(), esFuncion = (/** @type {any} */ e) => /^(ArrowFunction|Function)Expression$/.test(e?.type);
  const S = leerCodigo(codigo);
  recorre(S, [], (n) => { if (n.type === "FunctionDeclaration" && n.id) hechas.add(n.id.name); if (n.type === "VariableDeclarator" && n.id.type === "Identifier" && esFuncion(n.init)) hechas.add(n.id.name); });
  /** lo que un valor puede ser: función, nada, o una de las dos según el caso @type {(e: any) => boolean} */
  const sirve = (e) => esFuncion(e) || (e.type === "Identifier" && (hechas.has(e.name) || e.name === "undefined")) || (e.type === "Literal" && e.value === null) || (e.type === "ConditionalExpression" && sirve(e.consequent) && sirve(e.alternate));
  const clave = (/** @type {any} */ p) => p.key?.name ?? p.key?.value;
  recorre(S, [], (n, de) => {
    if (n.type !== "ObjectExpression" || !["ReturnStatement", "ArrowFunctionExpression"].includes(de.at(-1)?.type)) return;
    const nombre = n.properties.find((/** @type {any} */ p) => clave(p) === "nombre" && p.value?.type === "Literal")?.value.value; if (!nombre) return;
    for (const p of n.properties) if (funciones.includes(clave(p)) && (p.kind === "get" || !sirve(p.value))) mal.push(`el conector «${nombre}» usa «${clave(p)}» para un dato, y el molde lo llama como función`);
  });
  return mal;
}

/** todos los conectores del repo @param {string} raiz plantilla/interactivos @returns {string[]} */
export function revisarConectores(raiz) {
  const F = funcionesDe(join(raiz, "kit", "pieza.js")), L = readdirSync(join(raiz, "kit", "pieza")).filter((f) => f.endsWith(".js")).map((f) => join("kit", "pieza", f));
  for (const d of readdirSync(raiz)) if (existsSync(join(raiz, d, "propio.js"))) L.push(join(d, "propio.js"));
  return L.flatMap((f) => tapadosEn(readFileSync(join(raiz, f), "utf8"), F).map((x) => `${f.replaceAll("\\", "/")}: ${x}`));
}
