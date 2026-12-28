// revisar-comodidad.mjs — «npm run revisar:comodidad»: las diez reglas de comodidad (docs/comodidad.md) en una pieza o en todas, a 360, 433 y 1920.
// Primero los datos (comodidad.json, sin Chrome) y lo aprobado por Gato; luego la abre y la usa como quien no sabe. Falla si una regla sale mal o si la
// pieza no declara lo suyo: «sin dato» no es aprobado. Que salga todo bien tampoco quiere decir que Gato la aprobó. Abre Chrome: va con turno.
//
//   CARRIL=<tuyo> node turno.mjs "revisar-comodidad" "node revisar-comodidad.mjs microscopio-demo"
//   [piezas…]            por omisión, todas
//   --anchos 360,433     por omisión 360,433,1920          --datos    solo datos y aprobadas, sin Chrome
//   --declaradas         solo las que ya traen comodidad.json (así corre en GitHub: las viejas solo se miden)
//   --partes carga,uso,ayuda,errores   para partir una pieza larga en turnos cortos       --salida <carpeta>   fotos y resultados
//   --junta <carpeta>    no mide: junta los resultados ya guardados ahí y escribe la tabla (docs/comodidad-piezas.md con --escribir)
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { noAplica, REGLAS, revisarContrato } from "../../../interactivos/kit/pieza/comodidad.js";
import { revisarAprobadas } from "./comodidad/aprobadas.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url)), PLANTILLA = resolve(AQUI, "..", "..", ".."), INTER = join(PLANTILLA, "interactivos"), REPO = resolve(PLANTILLA, "..");
const json = (/** @type {string} */ f) => (existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : null);
const PROPIOS = ["aprobadas.mjs", "pantalla.mjs"];      // lo demás de comodidad/*.mjs es la revisión de datos de cada motor: export function revisar({ id, dir, C })

/** todo lo que se sabe de una pieza sin abrirla @param {string} id @param {{ inter?: string, repo?: string }} [o] */
export async function datosDe(id, { inter = INTER, repo = REPO } = {}) {
  const dir = join(inter, id), C = json(join(dir, "comodidad.json")), r = revisarContrato(C).map((x) => ({ ...x, estado: "sin" }));      // lo que falta declarar no es «mal»: es que no se sabe
  if (C) for (const f of readdirSync(join(AQUI, "comodidad")).filter((x) => x.endsWith(".mjs") && !PROPIOS.includes(x))) { const m = await import(pathToFileURL(join(AQUI, "comodidad", f)).href); if (m.revisar) for (const x of await m.revisar({ id, dir, C })) r.push({ regla: x.regla, dice: x.dice, estado: x.sinDato ? "sin" : x.ver ? "ver" : "mal" }); }
  // «no aplica» solo vale con su razón escrita, y en las dos partes: ni hay qué encontrar ni la imagen se explora. Si se mide algo más, manda lo medido
  if (noAplica(C?.encontrar) && noAplica(C?.dedo?.imagen)) r.push({ regla: 9, estado: "na", dice: C.encontrar.no_aplica });
  // la misma falla dicha dos veces cuenta una, y manda la peor
  const G = new Map(); for (const x of r) { const k = `${x.regla}|${x.dice}`; if (!G.has(k) || x.estado === "mal") G.set(k, x); } r.splice(0, r.length, ...G.values());
  const A = revisarAprobadas(repo), suyas = A.mal.filter((x) => x.pieza === id || x.pieza === "kit"), avisos = A.avisos.filter((x) => x.pieza === id);
  for (const x of suyas) r.push({ regla: 10, estado: "mal", dice: x.dice }); for (const x of avisos) r.push({ regla: 10, estado: "ver", dice: x.dice });
  const J = json(join(repo, "docs", "aprobadas-por-gato.json")) || {}, tiene = J.piezas?.[id] || Object.values(J.partes || {}).some((/** @type {any} */ p) => p.pieza === id);
  if (!suyas.length) r.push({ regla: 10, estado: "bien", dice: tiene ? "lo que Gato aprobó de esta pieza sigue ahí" : "no hay nada suyo anotado como aprobado que pueda perderse" });
  return { C, r };
}
const PEOR = ["na", "bien", "sin", "ver", "mal"], SIGNO = /** @type {Record<string, string>} */ ({ na: "no aplica", bien: "bien", sin: "sin dato", ver: "por ver", mal: "**MAL**" });
/** el estado de una regla: manda lo peor. Medida bien pero sin declarar, sigue «sin dato» @param {any[]} r @param {number} regla */
export const estadoDe = (r, regla) => { const L = r.filter((x) => x.regla === regla); return L.length ? PEOR[Math.max(...L.map((x) => PEOR.indexOf(x.estado)))] : "sin"; };

/** @param {{ id: string, r: any[] }[]} T */
export function tabla(T) {
  const N = Object.keys(REGLAS).map(Number), n = (/** @type {string} */ e) => T.reduce((s, t) => s + N.filter((k) => estadoDe(t.r, k) === e).length, 0);
  const L = ["# Comodidad: piezas contra reglas", "", "Generado por `npm run revisar:comodidad -- --junta <carpeta> --escribir`. No se edita a mano. Las reglas y cómo se declara cada dato: `docs/comodidad.md`.", "",
    "**MAL**: se midió y falla. **por ver**: se midió y una persona tiene que decidir. **sin dato**: la pieza no lo declara o no se pudo medir; no quiere decir que esté bien. **no aplica**: la pieza dice por qué esa regla no le toca. **bien**: pasó lo que se mide, no que Gato la aprobó.", "",
    `${T.length} piezas · ${n("mal")} casillas mal · ${n("ver")} por ver · ${n("sin")} sin dato · ${n("bien")} bien`, "",
    `| Pieza | ${N.map((k) => k).join(" | ")} |`, `|---|${N.map(() => "---").join("|")}|`, ...T.map((t) => `| \`${t.id}\` | ${N.map((k) => SIGNO[estadoDe(t.r, k)]).join(" | ")} |`), "",
    ...N.map((k) => `${k}. ${REGLAS[k]}`), "", "## Qué se midió", ""];
  for (const t of T) { const v = t.r.filter((x) => x.ancho || x.regla === 10 && x.estado !== "bien"); L.push(`### ${t.id}`, "", ...(v.length ? [] : ["No se abrió.", ""])); const G = new Map(); for (const x of v) if (x.estado !== "sin") { const k = `${x.regla}|${x.estado}|${x.dice}`; (G.get(k) || G.set(k, { ...x, a: [] }).get(k)).a.push(x.ancho); }
    for (const x of [...G.values()].sort((a, b) => a.regla - b.regla)) L.push(`- Regla ${x.regla}, ${SIGNO[x.estado]}${x.a.filter(Boolean).length ? ` (${x.a.join(", ")})` : ""}: ${x.dice}`); L.push(""); }
  return L.join("\n");
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), toma = (/** @type {string} */ k) => { const i = args.indexOf(k); return i < 0 ? null : args.splice(i, 2)[1]; }, bandera = (/** @type {string} */ k) => { const i = args.indexOf(k); if (i >= 0) args.splice(i, 1); return i >= 0; };
  const anchos = (toma("--anchos") || "360,433,1920").split(",").map(Number), partes = (toma("--partes") || "carga,uso,ayuda,errores").split(","), junta = toma("--junta"), salida = resolve(toma("--salida") || junta || join(tmpdir(), "comodidad")), soloDatos = bandera("--datos"), declaradas = bandera("--declaradas"), escribe = bandera("--escribir");
  const todas = JSON.parse(spawnSync(process.execPath, [join(AQUI, "revisar-motores.mjs"), "--json"], { encoding: "utf8" }).stdout).map((/** @type {any} */ p) => p.id), ids = args.length ? args : declaradas ? todas.filter((/** @type {string} */ id) => existsSync(join(INTER, id, "comodidad.json"))) : todas;
  for (const id of ids) if (!existsSync(join(INTER, id, "index.html"))) { console.error(`no existe la pieza «${id}»`); process.exit(2); }
  const T = /** @type {any[]} */ ([]); for (const id of ids) T.push({ id, ...(await datosDe(id)) });
  if (junta) for (const f of readdirSync(salida).filter((x) => x.endsWith(".json"))) { const x = json(join(salida, f)), t = T.find((q) => q.id === x.id); if (t) t.r.push(...x.r); }
  else if (!soloDatos) {
    mkdirSync(salida, { recursive: true }); const { arrancar } = await import("./probador.mjs"), { medir } = await import("./comodidad/pantalla.mjs");
    for (const t of T) for (const ancho of anchos) {      // un Chrome por tamaño: nada guardado de la vuelta anterior
      const A = await arrancar({ raiz: PLANTILLA, salida, puerto: 8590, gpu: !process.env.SIN_GPU }), t0 = Date.now();
      try { const controles = (json(join(INTER, t.id, "tacto.json"))?.controles || []).map((/** @type {any} */ c) => c.id), r = (await medir({ A, id: t.id, ancho, C: t.C, controles, partes, salida })).map((x) => ({ ...x, ancho })); t.r.push(...r); writeFileSync(join(salida, `${t.id}-${ancho}-${partes.join("+")}.json`), JSON.stringify({ id: t.id, ancho, r }, null, 1)); console.log(`· ${t.id} a ${ancho}: ${Math.round((Date.now() - t0) / 1000)} s`); }
      finally { A.cerrar(); }
    }
  }
  const N = Object.keys(REGLAS).map(Number); let malas = 0;
  if (junta && escribe) { writeFileSync(join(REPO, "docs", "comodidad-piezas.md"), tabla(T)); console.log("docs/comodidad-piezas.md"); }
  for (const t of T) {
    const e = N.map((k) => [k, estadoDe(t.r, k)]), falla = e.filter(([k, x]) => x === "mal" || x === "sin" && (!soloDatos || t.r.some((/** @type {any} */ q) => q.regla === k && q.estado === "sin")));      // sin abrirla, lo que solo se ve en pantalla no cuenta como falla
    if (falla.length) malas++; console.log(`\n${falla.length ? "FALLA" : "ok   "} ${t.id}`);
    for (const [k, x] of e) { const L = t.r.filter((/** @type {any} */ q) => q.regla === k), G = new Map(); for (const q of L) { const c = `${q.estado}|${q.dice}`; (G.get(c) || G.set(c, { ...q, a: [] }).get(c)).a.push(q.ancho); } console.log(`  ${String(k).padStart(2)} ${REGLAS[/** @type {number} */ (k)]}: ${String(SIGNO[x]).replaceAll("*", "")}`); if (T.length < 4 || x === "mal") for (const q of [...G.values()].filter((y) => T.length < 4 || y.estado === "mal").sort((a, b) => PEOR.indexOf(b.estado) - PEOR.indexOf(a.estado)).slice(0, 8)) console.log(`       ${String(SIGNO[q.estado]).replaceAll("*", "")}${q.a.filter(Boolean).length ? ` a ${q.a.join(", ")}` : ""}: ${q.dice}`); }
  }
  console.log(`\n${malas ? `FALLAN ${malas} de ${T.length}` : `TODO BIEN: ${T.length}`}. Pasar no es estar aprobada: eso lo dice Gato.`); process.exit(malas ? 1 : 0);
}
