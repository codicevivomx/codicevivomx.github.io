// revisar-piezas.mjs — «npm run revisar:piezas»: las piezas hechas con el molde (docs/molde.md), sin abrirlas. Falla si a una le falta un
// motor sin razón, si una condición o un botón no se entienden, si no hay nada que mover, si un dato no tiene fuente o si todavía trae
// partes del ejemplo con el que nació. También busca en todos los datos una clave escrita dos veces: JSON.parse se queda con la última y
// calla; así quedaron dos misterios en separación al unir dos ramas (24 dic).
//   node revisar-piezas.mjs [carpeta interactivos] [--con-ejemplo]      con --con-ejemplo, lo que falta por cambiar se lista y no bloquea
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { revisarAprobadas } from "./comodidad/aprobadas.mjs";
import { revisarConectores } from "./conectores.mjs";
import { deEjemplo, revisarDatos } from "../../../interactivos/kit/pieza/datos.js";
import { conPalabras, revisarConDatos, revisarContrato } from "../../../interactivos/kit/pieza/comodidad.js";

const INTER = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const json = (/** @type {string} */ f) => (existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : undefined);

/** dónde dice cada pieza qué debe leerse (contenido/lectura/LEER.md): en el repo, contenido/lectura/ @param {string} raiz carpeta interactivos */
export const carpetaLectura = (raiz) => join(raiz, "..", ...(basename(dirname(resolve(raiz))) === "plantilla" ? [".."] : []), "contenido", "lectura");

/** lo que le falta a la declaración de lectura @param {any} L @param {any} datos @returns {string[]} */
export function revisarLectura(L, datos) {
  if (!L) return ["lectura: falta contenido/lectura/<pieza>.json, qué debe leerse y en qué vista (contenido/lectura/LEER.md)"];
  const mal = /** @type {string[]} */ ([]), vistas = Object.entries(L.vistas || {}), hay = new Set(["misterio", "guia", "anotar", ...Object.keys(datos?.acciones || {})]);
  if (!vistas.length) mal.push("lectura: no declara ninguna vista");
  for (const [v, V] of vistas) {
    for (const s of [V.toca ?? []].flat()) { const a = /^\[data-accion=["']?([\w-]+)/.exec(s)?.[1]; if (a && !hay.has(a)) mal.push(`lectura, vista «${v}»: toca la acción «${a}», que la pieza no tiene`); }
    for (const d of V.debe || []) if (!d.que || !d.nodo || !["texto", "rayas"].includes(d.tipo)) mal.push(`lectura, vista «${v}»: a cada marca le toca «que», «nodo» y «tipo» (texto o rayas)`);
  }
  return mal;
}

/** las claves que un JSON trae dos veces en el mismo objeto @param {string} t */
export function repetidas(t) {
  const r = /** @type {string[]} */ ([]), pila = /** @type {(Set<string> | null)[]} */ ([]);
  for (const m of t.matchAll(/"((?:\\.|[^"\\])*)"(\s*:)?|[{}[\]]/g)) {
    if (m[0] === "{") pila.push(new Set()); else if (m[0] === "[") pila.push(null); else if (m[0] === "}" || m[0] === "]") pila.pop();
    else if (m[2]) { const k = pila.at(-1); if (k?.has(m[1])) r.push(m[1]); k?.add(m[1]); }
  }
  return r;
}

/** las piezas del molde que hay en una carpeta: su .json trae "molde" @param {string} raiz */
export const delMolde = (raiz) => readdirSync(raiz, { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== "kit").map((d) => d.name).filter((id) => { try { return json(join(raiz, id, `${id}.json`))?.molde >= 1; } catch { return false; } });

/** @param {string} raiz @param {string} id @param {Record<string, string>} eventos */
export function revisarPieza(raiz, id, eventos) {
  const dir = join(raiz, id), C = json(join(dir, "comodidad.json")), datos = conPalabras(json(join(dir, `${id}.json`)), C), tacto = json(join(dir, "tacto.json")), L = json(join(carpetaLectura(raiz), `${id}.json`));
  return { mal: [...revisarDatos({ id, datos, tacto, niveles: json(join(dir, "niveles.json")), noAplica: json(join(dir, "motores.json"))?.no_aplica, eventos }), ...revisarLectura(L, datos),
    ...(C ? [...revisarContrato(C).map((x) => `comodidad, regla ${x.regla}: ${x.dice}`), ...revisarConDatos(C, datos, tacto)] : [])], ejemplo: [...deEjemplo(datos), ...(L?.ejemplo ? ["lectura"] : [])] };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), permite = args.includes("--con-ejemplo"), raiz = resolve(args.find((a) => !a.startsWith("--")) || INTER);
  const { EVENTOS } = await import(pathToFileURL(join(raiz, "kit", "sonidos", "eventos.js")).href);
  const ids = delMolde(raiz); let malas = 0;
  for (const id of ids) {
    const { mal, ejemplo } = revisarPieza(raiz, id, EVENTOS), bloquea = mal.length || (ejemplo.length && !permite); if (bloquea) malas++;
    console.log(`${bloquea ? "FALLA" : "ok   "} ${id}`); for (const m of mal) console.log(`        ${m}`);
    if (ejemplo.length) console.log(`        todavía es del ejemplo: ${ejemplo.join(", ")}`);
  }
  if (raiz === INTER) {
    const REPO = resolve(INTER, "..", ".."), A = revisarAprobadas(REPO); malas += A.mal.length;      // regla 10: lo que Gato aprobó, parte por parte
    for (const x of A.mal) console.log(`FALLA ${x.pieza}: ${x.dice}`);
    for (const x of A.avisos) console.log(`aviso ${x.pieza}: ${x.dice}`);
    if (!A.mal.length) console.log(`ok    las ${A.sanas} partes que Gato aprobó siguen en su lugar`);
    for (const f of execFileSync("git", ["ls-files", "*.json"], { cwd: REPO, encoding: "utf8" }).split("\n").filter((x) => x && existsSync(join(REPO, x)))) { const x = repetidas(readFileSync(join(REPO, f), "utf8")); if (x.length) { malas++; console.log(`FALLA ${f}: dos veces «${x.join("», «")}»`); } }
    { const T = revisarConectores(INTER); malas += T.length; for (const x of T) console.log(`FALLA ${x}`); if (!T.length) console.log("ok    ningún conector tapa una función del molde"); }
    if (malas) { console.log("\nHay pendientes"); process.exit(1); }
  }
  console.log(ids.length ? `\n${malas ? `${malas} de ${ids.length} piezas del molde con pendientes` : `TODO BIEN: ${ids.length} piezas del molde`}` : "TODO BIEN: todavía no hay piezas hechas con el molde");
  process.exit(malas ? 1 : 0);
}
