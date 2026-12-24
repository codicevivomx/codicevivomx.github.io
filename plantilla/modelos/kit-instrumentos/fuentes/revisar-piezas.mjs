// revisar-piezas.mjs — «npm run revisar:piezas»: las piezas hechas con el molde (docs/molde.md), sin abrirlas. Falla si a una le falta un
// motor sin razón, si una condición o un botón no se entienden, si no hay nada que mover, si un dato no tiene fuente o si todavía trae
// partes del ejemplo con el que nació.
//   node revisar-piezas.mjs [carpeta interactivos] [--con-ejemplo]      con --con-ejemplo, lo que falta por cambiar se lista y no bloquea
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { deEjemplo, revisarDatos } from "../../../interactivos/kit/pieza/datos.js";

const INTER = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const json = (/** @type {string} */ f) => (existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : undefined);

/** las piezas del molde que hay en una carpeta: su .json trae "molde" @param {string} raiz */
export const delMolde = (raiz) => readdirSync(raiz, { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== "kit").map((d) => d.name).filter((id) => { try { return json(join(raiz, id, `${id}.json`))?.molde >= 1; } catch { return false; } });

/** @param {string} raiz @param {string} id @param {Record<string, string>} eventos */
export function revisarPieza(raiz, id, eventos) {
  const dir = join(raiz, id), datos = json(join(dir, `${id}.json`));
  return { mal: revisarDatos({ id, datos, tacto: json(join(dir, "tacto.json")), niveles: json(join(dir, "niveles.json")), noAplica: json(join(dir, "motores.json"))?.no_aplica, eventos }), ejemplo: deEjemplo(datos) };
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
  console.log(ids.length ? `\n${malas ? `${malas} de ${ids.length} piezas del molde con pendientes` : `TODO BIEN: ${ids.length} piezas del molde`}` : "TODO BIEN: todavía no hay piezas hechas con el molde");
  process.exit(malas ? 1 : 0);
}
