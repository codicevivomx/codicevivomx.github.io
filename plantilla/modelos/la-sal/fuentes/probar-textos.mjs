// probar-textos.mjs — nada dice la respuesta antes, cada texto cabe y el molde entiende lo que ya sabe hacer. Sin Chrome: node probar-textos.mjs
import { readFileSync } from "node:fs";
import { seAdelanta } from "./secreto.js";
const d = JSON.parse(readFileSync(new URL("../../../interactivos/la-sal/la-sal.json", import.meta.url), "utf8")), copia = () => structuredClone(d); let mal = 0;
const ok = (/** @type {any} */ c, /** @type {string} */ q) => { console.log(c ? "  ok " : "  MAL", q); if (!c) mal++; };
const hay = seAdelanta(d); ok(!hay.length, "ningún texto dice la respuesta antes del porqué" + hay.map((x) => "\n       " + x).join(""));
/** @type {[string, (x: any) => void][]} */ const malas = [
  ["en un paso", (x) => { x.guia[4].texto = "La sal sigue ahí."; }], ["en un texto que cambia", (x) => { x.guia[4].textos[0].texto = "La balanza marca lo mismo."; }], ["en la pregunta", (x) => { x.guia[0].texto = "¿Se disuelve?"; }],
  ["en lo que se colecciona, con candado", (x) => { x.coleccion[0].nombre = "La masa no cambia"; }], ["en el menú", (x) => { x.tlamatini.misterio.texto = "Descubre que la sal no se pierde."; }], ["al predecir", (x) => { x.tlamatini.predicciones[0].marca_ayuda = "Quedará igual."; }],
  ["en la presentación de la balanza", (x) => { x.instrumentos[0].texto = "Nota la sal disuelta."; }], ["«no se movió», antes de verla", (x) => { x.guia[5].texto = "La aguja no se movió."; }], ["el número", (x) => { x.guia[4].texto = "Verás 8.0 g."; }] ];
for (const [q, f] of malas) { const x = copia(); f(x); ok(seAdelanta(x).length > 0, `y la prueba lo atrapa ${q}`); }
const T = d.guia.flatMap((/** @type {any} */ p) => [p, ...(p.textos || [])].map((t) => ({ id: p.id, ...t }))).concat(d.tlamatini.predicciones.flatMap((/** @type {any} */ p) => [p.predice, p.compara, ...p.compara.textos].map((t) => ({ id: p.id, ...t }))));
const largos = T.filter((/** @type {any} */ t) => (t.titulo || "").length > 44 || (t.id !== "porque" && (t.texto || "").length > 90)); ok(!largos.length, "títulos de 44 letras o menos y textos de 90 o menos (el porqué, 130)" + largos.map((/** @type {any} */ t) => `\n       ${t.id}: ${(t.titulo || "").length} y ${(t.texto || "").length}`).join("")); ok(d.guia.find((/** @type {any} */ p) => p.escribe).escribe.length <= 135 && d.guia.at(-1).id === d.secreto.hasta, "el porqué, dos frases, y sale después de escribir");
ok(!/cucharada\b|escuela|masa.*\bpesa\b/i.test(JSON.stringify(d.guia)), "dice «cucharadita», nunca «cucharada»"); ok(d.guia.every((/** @type {any} */ p) => p.usa || !p.se_cumple), "cada paso que pide medir dice con qué");
if (process.argv[2]) { const { revisarDatos } = await import(process.argv[2]); const r = revisarDatos({ id: "la-sal", datos: d, tacto: { controles: {} }, niveles: {}, eventos: {}, noAplica: {} }); console.log("lo que el molde dice de estos datos:\n   " + [].concat(r?.fallas || r).map((x) => typeof x === "string" ? x : JSON.stringify(x)).join("\n   ")); }
console.log(mal ? mal + " MAL" : "TODO BIEN"); process.exit(mal ? 1 : 0);
