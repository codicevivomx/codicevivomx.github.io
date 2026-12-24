// El microscopio dentro de una unidad (pedido de B, 23 dic): ?incognita=1, ?muestra=<id>, ?guia=enfocar y los avisos
// «muestra-enfocada» y «guia-terminada» en document. Falla si en incógnita algún texto a la vista (o un aria-label) dice
// el nombre o la tinción de una laminilla, si la etiqueta a lápiz de la laminilla se ve en 3D, o si los avisos no salen.
//   node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-enlace-unidad" "node plantilla/modelos/microscopio/fuentes/probar-enlace-unidad.mjs"
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { mkdirSync } from "node:fs";

const AQUI = dirname(fileURLToPath(import.meta.url)), RAIZ = join(AQUI, "..", "..", "..", "interactivos");
const SALIDA = process.argv[2] || join(tmpdir(), "carril-A", "enlace-unidad"); mkdirSync(SALIDA, { recursive: true });
// CALIDAD=alta|deluxe GPU=1: el mismo recorrido en ese nivel (con la tarjeta de la PC, como lo elegiría un aparato que lo aguanta)
const CAL = process.env.CALIDAD || "", Q = CAL ? `&calidad=${CAL}` : "";
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8057, gpu: process.env.GPU === "1" });
let mal = 0;
const ok = (c, t) => { console.log(`  ${c ? "ok " : "MAL"} ${t}`); if (!c) mal++; };
const j = async (e) => JSON.parse(await A.evalua(e));
const hasta = async (e, ms = 8000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await A.evalua(e).catch(() => false)) return true; await A.w(60); } return false; };
const LISTO = CAL ? `!!window.__tlahcuilo && __tlahcuilo.nivel === "${CAL}" && !!window.__demo` : "!!window.__tlahcuilo && !!__tlahcuilo.nivel && !!window.__demo";
// los textos que delatan la muestra (nombre, nombre corto y tinción de las laminillas) que aparecen a la vista o en un aria-label
const DELATA = `(() => {
  const M = __demo.muestras(), palabras = new Set();
  for (const m of Object.values(M)) for (const t of [m.nombre, m.corto, m.tincion]) if (t && t.length > 3) palabras.add(t.toLowerCase());
  const ve = (e) => !!e.getClientRects().length && getComputedStyle(e).visibility !== "hidden";
  const textos = [document.body.innerText, document.title];
  for (const e of document.querySelectorAll("[aria-label],[alt],[title]")) if (ve(e)) textos.push(e.getAttribute("aria-label") || "", e.getAttribute("alt") || "", e.getAttribute("title") || "");
  const todo = textos.join("\\n").toLowerCase();
  return JSON.stringify([...palabras].filter((p) => todo.includes(p)));
})()`;
const ETIQUETA = `(() => { const D = __tlahcuilo.vestidos[__tlahcuilo.nivel].datos, v = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  return JSON.stringify({ lapiz: D.muestras.filter((o) => /_etiqueta$/.test(o.material.name) && v(o)).length, muestra: D.muestras.filter((o) => !/_etiqueta$/.test(o.material.name) && v(o)).length }); })()`;
const OIR = `(() => { window.__oido = []; for (const n of ["muestra-enfocada", "guia-terminada"]) document.addEventListener(n, (e) => __oido.push({ n, d: e.detail })); return true; })()`;
try {
  // ------------------------------------------------------------ 1 · vista normal, incógnita, muestra fija y guía corta
  console.log("== 1 · ?incognita=1&muestra=mejilla&guia=enfocar (vista normal)");
  await A.abrir(`microscopio-demo/index.html?captura=1&incognita=1&muestra=mejilla&guia=enfocar${Q}`, { ancho: 390, alto: 844, listo: LISTO });
  await A.w(1200);
  if (CAL) ok(await A.evalua("__tlahcuilo.nivel") === CAL, `corre en ${CAL} (${await A.evalua("__tlahcuilo.nivel")})`);
  ok(await j(`JSON.stringify(__demo.E.muestra)`) === "mejilla", "arranca con la laminilla pedida (mejilla)");
  let d = await j(DELATA);
  ok(!d.length, "ningún texto a la vista dice qué muestra es" + (d.length ? ": " + d.join(" | ") : ""));
  const e1 = await j(ETIQUETA);
  ok(e1.lapiz === 0 && e1.muestra > 0, `la laminilla en 3D se ve sin lo escrito a lápiz (${e1.lapiz} mallas de etiqueta, ${e1.muestra} de muestra)`);
  ok(await j(`!document.getElementById("pasos").hidden`), "la guía corta se abre sola");
  const pasos = await j(`JSON.stringify([...document.querySelectorAll("#pasos-lista li")].map((li) => li.textContent.trim()))`);
  ok(pasos.length === 6, `la guía corta tiene 6 pasos (${pasos.length}): ${pasos.join(" · ")}`);
  ok(/6 pasos/.test(await A.evalua(`document.getElementById("pasos-barra").getAttribute("aria-label")`)), "la barra dice «6 pasos»");
  await A.evalua(`document.getElementById("b-laminilla").click(); true`); await A.w(300);
  ok(await j(`document.getElementById("cajon").hidden`), "el cajón de laminillas no se abre");
  ok(await j(`["o-senalar", "b-prueba", "o-verfoto"].every((id) => !document.getElementById(id).getClientRects().length)`), "sin Señalar, Ponte a prueba ni Foto real");
  await A.evalua(OIR);
  await A.evalua(`__demo.irPaso(6); true`);
  ok(await hasta(`__oido.some((x) => x.n === "guia-terminada" && x.d && x.d.guia === "enfocar")`), "al terminar la guía corta sale «guia-terminada» { guia: \"enfocar\" }");
  await A.foto(`incognita-normal${CAL ? "-" + CAL : ""}.png`);

  // ------------------------------------------------------------ 2 · por el ocular: el aviso de enfoque
  console.log("== 2 · ?captura=ocular&k=1&incognita=1&muestra=mejilla (por el ocular, 10×)");
  await A.abrir(`microscopio-demo/index.html?captura=ocular&k=1&incognita=1&muestra=mejilla${Q}`, { ancho: 390, alto: 844, listo: LISTO });
  await A.evalua(OIR); await A.w(1500);
  await A.evalua(`__demo.E.platina = -0.0006; __demo.cambio(); true`); await A.w(900);
  const n0 = await j(`__oido.length`);
  await A.evalua(`__demo.E.platina = 0; __demo.E.micro = 0; __demo.cambio(); true`);
  ok(await hasta(`__oido.slice(${n0}).some((x) => x.n === "muestra-enfocada" && x.d && x.d.muestra === "mejilla" && x.d.aumento === 10)`), "al quedar nítida sale «muestra-enfocada» { muestra: \"mejilla\", aumento: 10 }");
  const n1 = await j(`__oido.length`);
  await A.evalua(`__demo.E.platina = -0.0006; __demo.cambio(); true`);
  ok(await hasta(`__oido.slice(${n1}).some((x) => x.n === "muestra-enfocada" && x.d === null)`), "al desenfocar sale «muestra-enfocada» con null");
  await A.evalua(`__demo.E.platina = 0; __demo.cambio(); true`); await A.w(1200);
  d = await j(DELATA);
  ok(!d.length, "enfocada y por el ocular, ningún texto dice qué muestra es" + (d.length ? ": " + d.join(" | ") : ""));
  ok(/Enfocado/.test(await A.evalua(`document.body.innerText`)), "la pista dice «¡Enfocado!» sin el nombre");
  await A.foto(`incognita-ocular${CAL ? "-" + CAL : ""}.png`);

  // ------------------------------------------------------------ 3 · sin incógnita todo sigue igual (y la revisión sí detecta)
  console.log("== 3 · sin incógnita");
  await A.abrir(`microscopio-demo/index.html?captura=ocular&k=1&muestra=mejilla${Q}`, { ancho: 390, alto: 844, listo: LISTO });
  await A.w(1500);
  d = await j(DELATA);
  ok(d.length > 0, `sin incógnita la página sí nombra la muestra (${d.slice(0, 3).join(" | ")}): la revisión de arriba sirve`);
  const e3 = await j(ETIQUETA);
  ok(e3.lapiz === 1, `y se ve una sola etiqueta a lápiz, la de esa laminilla (${e3.lapiz})`);
  await A.abrir(`microscopio-demo/index.html?captura=1${Q}`, { ancho: 390, alto: 844, listo: LISTO });
  await A.w(800);
  ok(await j(`document.getElementById("pasos").hidden`), "sin ?guia= la guía no se abre sola");
  await A.evalua(`document.getElementById("b-guia").click(); true`); await A.w(400);
  ok(await j(`document.querySelectorAll("#pasos-lista li").length`) === 12, "y Guíame sigue con sus 12 pasos");
  const errores = await j(`JSON.stringify(window.__errores || [])`);
  ok(!errores.length, "sin errores en la página" + (errores.length ? ": " + errores.slice(0, 3).join(" | ") : ""));
} finally {
  for (const l of A.consola.filter((x) => !/favicon/.test(x)).slice(0, 8)) console.log("consola:", l);
  A.cerrar();
}
console.log(mal ? `\nFALLARON ${mal}` : "\nTODO BIEN");
process.exit(mal ? 1 : 0);
