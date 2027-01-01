// Maitl · de quién es el dedo, sin Chrome: node plantilla/modelos/kit-instrumentos/fuentes/probar-maitl-dedo.mjs
import { readFileSync } from "node:fs";
import { ARRASTRE_MAX_PX, crearDedo, crearEspera, crearUnDedo, leerDedo } from "../../../interactivos/kit/maitl-dedo.js";
import { leerTacto } from "../../../interactivos/kit/tacto.js";
import { registerHooks } from "node:module";
registerHooks({ resolve: (q, c, sigue) => (q === "three" ? { url: new URL("../../../interactivos/microscopio-demo/vendor/three.module.min.js", import.meta.url).href, shortCircuit: true } : sigue(q, c)) });
const { ordenarToques } = await import("../../../interactivos/kit/toques.js");
let mal = 0; const ok = (b, t, d = "") => { if (!b) mal++; console.log(`${b ? "  ok " : "  MAL"} ${t}${d !== "" ? ` · ${JSON.stringify(d)}` : ""}`); };
const json = (n) => JSON.parse(readFileSync(new URL(`../../../interactivos/microscopio-demo/${n}.json`, import.meta.url), "utf8")), T = leerTacto(json("tacto")), datos = () => json("comodidad"), falla = (cambia) => { const d = datos(); cambia(d); try { leerDedo(d.dedo, T, d.pasos); return ""; } catch (e) { return e.message; } };
const D = crearDedo(leerDedo(datos().dedo, T, datos().pasos)), q = (o) => D.quien(o);
ok(q({ toque: { id: "intensidad", directo: true }, vacio: "micro", paso: "platina" }).control === "intensidad", "la perilla de la luz gana a la mitad de la pantalla");
ok(q({ toque: { id: "diafragma", directo: false, distPx: 12 }, vacio: "macro", paso: "enfocar" }).control === "diafragma", "cerca del centro de un control chico también cuenta");
ok(q({ toque: { id: "revolver", directo: false, distPx: 60 }, vacio: "macro", paso: "platina" }).control === "macro", "la zona invisible de otro control no le quita lo vacío a la mitad");
ok(q({ toque: null, vacio: "micro", paso: "enfocar" }).control === "micro", "en lo vacío, su mitad");
ok(q({ toque: { id: "revolver", directo: false, distPx: 60 }, paso: "objetivo" }).control === "revolver", "sin mitades, la zona amplia sigue sirviendo");
{ const d = { ...datos().dedo, todavia_no: [{ control: "laminilla", pasos: ["platina"], dice: "Primero abre la pinza." }] }, r = crearDedo(leerDedo(d, T, datos().pasos)).quien({ toque: { id: "laminilla", directo: true }, vacio: "macro", paso: "platina" });      // el microscopio ya no hace esperar a nada (explorar siempre, 31 dic): aquí va con un dato propio
  ok(!r.control && r.dice.length > 0, "lo que espera no se mueve y dice por qué", r); }
ok(q({ toque: { id: "laminilla", directo: true } }).control === "laminilla", "por mi cuenta, nada espera");
for (const c of T.controles ? Object.keys(T.controles) : []) for (const p of ["luz", "laminilla", "objetivo", "platina", "enfocar", "dentro"]) { const r = q({ toque: { id: c, directo: true }, vacio: "macro", paso: p }); if (r.control !== c && !r.dice) ok(false, `${c} en «${p}» se queda quieto sin decir por qué`, r); }
{ const d = datos().dedo; ok(D.enLaMano("laminilla", false, 360) === d.en_la_mano_corto.laminilla && D.enLaMano("laminilla", false, 433) === d.en_la_mano.laminilla && D.enLaMano("laminilla", true, 360) === D.enLaMano("laminilla", true, 433) && D.enLaMano("gotero", false, 360) === d.en_la_mano.gotero, "a 360 el aviso de la mano es el corto"); }
ok(/falta «dice»/.test(falla((d) => { d.dedo.todavia_no.push({ control: "macro" }); })), "detener un control sin decir por qué es una falla");
ok(/en_la_mano\.gotero/.test(falla((d) => { delete d.dedo.en_la_mano.gotero; })), "algo que se lleva y no avisa es una falla");
ok(/no es un control/.test(falla((d) => { d.dedo.imagen.mueve = ["nada"]; })), "la imagen solo mueve controles que existen");
// quién gana cuando hay varias bajo el dedo (Gato, 28 dic): manda lo tocado; la del paso solo desempata
{ const gana = (/** @type {any[]} */ c, /** @type {any} */ paso = null) => ordenarToques(c, paso)?.id, T1 = (/** @type {string} */ id, tamPx = 30, dist = 1) => ({ id, directo: true, tamPx, dist, distPx: 5 }), Z = (/** @type {string} */ id, /** @type {number} */ distPx) => ({ id, directo: false, distPx });
  ok(gana([T1("otra"), Z("paso", 4)], "paso") === "otra", "la zona del paso no le quita el dedo a la pieza tocada de lleno");
  ok(gana([T1("palanca", 10), T1("manguera", 60)], "manguera") === "manguera" && gana([T1("palanca", 10), T1("manguera", 60)]) === "palanca", "si el dedo cae sobre las dos, es empate: la del paso, y sin paso la más chica");
  ok(gana([T1("otra", 30, 0.5), T1("paso", 32, 0.6)], "paso") === "paso" && gana([T1("otra", 30, 0.5), T1("paso", 32, 0.6)]) === "otra", "de casi el mismo tamaño: la del paso, y sin paso la más cercana");
  ok(gana([Z("otra", 4), Z("paso", 18)], "paso") === "otra" && gana([Z("otra", 12), Z("paso", 16)], "paso") === "paso", "entre zonas, el centro más cercano; la del paso solo si van casi igual");
  ok(gana([Z("a", 4), Z("b", 9), Z("c", 14)], ["b", "c"]) === "b" && gana([], "paso") === undefined, "con varias del paso, solo cuentan las que empatan"); }
ok(D.parece("micro_platina", "platina")?.control === "macro" && !D.parece("micro_platina", "luz") && !D.parece("micro_base", "platina"), "tocar la platina dice con qué se sube, solo en su paso");
ok(Math.abs(250 / D.rapidez("macro", 250) - 130) < 1e-9 && 300 / D.rapidez("micro", 300) <= ARRASTRE_MAX_PX && D.rapidez("carroX", 100) === 1, "el recorrido del paso cabe en un movimiento del pulgar");
ok(/arrastre_px\.macro/.test(falla((d) => { d.dedo.arrastre_px.macro = 400; })), "pedir 400 px de arrastre es una falla");
ok(/parece/.test(falla((d) => { delete d.dedo.parece[0].dice; })), "lo que parece un control y no contesta nada es una falla");
{ let dos = 0; const U = crearUnDedo({ alDos: () => dos++ }); ok(U.baja(1) && !U.baja(2) && dos === 1 && !U.es(1), "con dos dedos en la imagen, ninguno la corre"); U.sube(1); ok(!U.baja(3), "ni al levantar uno y volver a ponerlo"); U.sube(2); U.sube(3); ok(U.baja(4) && dos === 1, "al levantar los dos, uno vuelve a mover"); }
const R = crearEspera(), avisos = []; let t = 0; const corre = (s, id, dedo) => { for (const f = t + s; t < f - 1e-9; t += 0.05) if (R.paso(t, id, dedo)) avisos.push(+t.toFixed(2)); };
corre(3, "laminilla", true); ok(!avisos.length, "con el dedo puesto no avisa"); corre(1.4, "laminilla", false); ok(!avisos.length, "antes de segundo y medio, tampoco");
corre(10, "laminilla", false); ok(avisos.length === 1 && avisos[0] >= 4.5 && avisos[0] <= 4.6, "al segundo y medio avisa una vez y no insiste", avisos); corre(0.2, "laminilla", true); ok(!R.dicho, "al volver el dedo se quita"); corre(1.7, "laminilla", false); ok(avisos.length === 2, "y si se vuelve a quedar, avisa otra vez", avisos); corre(5, null, false); ok(avisos.length === 2 && !R.dicho, "sin nada en la mano, nada");
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
