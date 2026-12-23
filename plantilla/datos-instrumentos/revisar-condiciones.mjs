// Revisa que el kit entienda las condiciones de los archivos de datos (carril C).
//   node plantilla/datos-instrumentos/revisar-condiciones.mjs [carpeta del kit] [id …]
// Por cada <id>.json:
//   · pasos (guia, cuidado.antes, cuidado.despues): `se_cumple` debe compilar con kit/condicion.js  → si no, FALLA
//   · cada palabra de esas condiciones debe ser: id de `variables` o `derivadas`, un valor declarado en `valores`
//     de una variable de estado, `respuesta` (pasos con `pide_respuesta`), una de las `opciones` del paso, o una
//     palabra de la gramática  → si no, FALLA
//   · errores (`cuando`), retos (`condiciones`: texto, o { texto, se_cumple }) y derivadas (`formula`) en texto libre: solo se cuentan (los pone la página)
// Sale con código 1 si algo falla.
import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const kit = args[0] && fs.existsSync(path.join(args[0], "condicion.js")) ? args.shift() : path.join(aqui, "../interactivos/kit");
const { compilar } = await import(pathToFileURL(path.join(kit, "condicion.js")).href);
const { leerDatos } = await import(pathToFileURL(path.join(kit, "datos.js")).href);

const GRAMATICA = new Set(["y", "o", "no", "entre", "durante", "s", "abs", "min", "max", "piso", "limitar", "verdadero", "falso", "true", "false"]);
const palabras = (t) => (t.replace(/\d+(?:\.\d+)?\s*(?:°C|mL|mm|cm|mg|kg|g|L)(?![\wáéíóúñ])/g, " ").match(/[A-Za-z_áéíóúñÁÉÍÓÚÑ][\wáéíóúñÁÉÍÓÚÑ]*/g) || []);

const ids = args.length ? args : fs.readdirSync(aqui).filter((f) => f.endsWith(".json") && f !== "sustancias.json").map((f) => f.slice(0, -5)).sort();
let fallas = 0, tPasos = 0, tErr = 0, tErrLibres = 0, tRet = 0, tRetLibres = 0, tDer = 0, tDerLibres = 0;
for (const id of ids) {
  const d = JSON.parse(fs.readFileSync(path.join(aqui, `${id}.json`), "utf8"));
  if (!d.guia) { console.log(`ok    ${id}: solo datos, sin pasos`); continue; }
  const L = leerDatos(d);
  const conocidas = new Set(["respuesta", ...GRAMATICA]);
  for (const v of d.variables || []) {
    conocidas.add(v.id);
    if (Array.isArray(v.valores)) v.valores.forEach((x) => typeof x === "string" && conocidas.add(x));
  }
  for (const v of d.derivadas || []) {
    conocidas.add(v.id);
    if (Array.isArray(v.valores)) v.valores.forEach((x) => typeof x === "string" && conocidas.add(x));
  }
  const pasos = [...(d.guia || []), ...(d.cuidado?.antes || []), ...(d.cuidado?.despues || [])];
  const malas = [];
  for (const p of pasos) {
    const t = p.se_cumple;
    if (!compilar(t)) { malas.push(`no compila: «${t}»`); continue; }
    const ops = new Set((p.opciones || []).filter((x) => typeof x === "string"));   // valores posibles de la respuesta
    const raras = palabras(t).filter((w) => !conocidas.has(w) && !ops.has(w));
    if (raras.length) malas.push(`sin declarar (${[...new Set(raras)].join(", ")}): «${t}»`);
    if (/respuesta/.test(t) && !p.pide_respuesta) malas.push(`usa respuesta sin pide_respuesta: «${t}»`);
  }
  const repetidos = [...(d.variables || []), ...(d.derivadas || [])].map((v) => v.id).filter((x, i, a) => a.indexOf(x) !== i);
  if (repetidos.length) malas.push(`ids repetidos: ${repetidos.join(", ")}`);
  if (L.faltan.length) malas.push(`faltan claves: ${L.faltan.join(", ")}`);
  const err = d.errores || [], errL = err.filter((e) => !compilar(e.cuando));
  const ret = (d.prueba?.retos || []).flatMap((r) => [].concat(r.condiciones || [])), retL = ret.filter((c) => !compilar(c?.se_cumple ?? c));
  const der = d.derivadas || [], derL = der.filter((x) => !compilar(x.formula));
  tPasos += pasos.length; tErr += err.length; tErrLibres += errL.length; tRet += ret.length; tRetLibres += retL.length; tDer += der.length; tDerLibres += derL.length;
  fallas += malas.length;
  console.log(`${malas.length ? "FALLA" : "ok   "} ${id}: ${pasos.length} pasos · en texto libre: errores ${errL.length}/${err.length}, retos ${retL.length}/${ret.length}, derivadas ${derL.length}/${der.length}`);
  malas.forEach((m) => console.log(`        ${m}`));
}
console.log(`\n${tPasos} pasos, ${fallas} fallas · texto libre que pone la página: errores ${tErrLibres}/${tErr}, retos ${tRetLibres}/${tRet}, derivadas ${tDerLibres}/${tDer}`);
process.exit(fallas ? 1 : 0);
