// node probar-encontrada.mjs — «célula encontrada» del microscopio con las muestras de verdad (sin Chrome ni semáforo).
import assert from "node:assert/strict";

globalThis.document = new EventTarget(); globalThis.window = globalThis; globalThis.location = { search: "" };
const lienzo = () => ({ width: 0, height: 0, getContext: () => new Proxy({}, { get: () => () => ({ addColorStop() {} }), set: () => true }) });
document.createElement = lienzo;
const D = "../../../interactivos/microscopio-demo/";
const { cargarDibujo, muestra } = await import(D + "celulas.js");
const { celulaEncontrada, avisarEncontrada } = await import(D + "encontrada.js");
await cargarDibujo("charco");
const datos = {};
for (const id of ["cebolla", "morada", "charco", "yogur", "sangre"]) datos[id] = (await import(`${D}laminillas/${id}.js`)).default;
const FOV = { 4: 4500, 10: 1800, 40: 450, 100: 180 };
const o = (id, aum, dx, dy, mas) => ({ m: muestra(id), datos: datos[id], aum, fov: FOV[aum], dx, dy, focoT: 0, dof: 1, estilo: "dibujo", capas: aum >= 10, b: 1, manchado: false, ...mas });

const par = muestra("charco").celulas.find((c) => c.tipo === "paramecio" && c.plano === 0), P = [-par.wx, -par.wy];
const ceb = muestra("cebolla").celulas.filter((c) => c.pts).sort((a, b) => Math.hypot(a.wx, a.wy) - Math.hypot(b.wx, b.wy))
  .find((c) => celulaEncontrada(o("cebolla", 40, -c.wx, -c.wy))), C = ceb && [-ceb.wx, -ceb.wy];

// sí, y con la posición de esa célula
for (const aum of [10, 40]) assert.deepEqual(celulaEncontrada(o("charco", aum, ...P)), { muestra: "charco", celula: "paramecio", x: P[0], y: P[1], aumento: aum });
assert.deepEqual(celulaEncontrada(o("cebolla", 40, ...C)), { muestra: "cebolla", celula: "cebolla", x: C[0], y: C[1], aumento: 40 });
assert.ok(muestra("morada").celulas.some((c) => c.pts && celulaEncontrada(o("morada", 40, -c.wx, -c.wy))?.muestra === "morada"), "cebolla morada");
assert.match(celulaEncontrada(o("yogur", 40, 0, 0)).celula, /^(bacilo|coco)$/);
assert.ok(muestra("cebolla").celulas.some((c) => c.pts && celulaEncontrada(o("cebolla", 40, -c.wx, -c.wy, { estilo: "realista" }))), "cebolla realista");
// no: objetivo, foco, plano, centro, luz, aceite, foto real, laminilla sin sub-simulador, datos sin cargar
for (const [que, q] of Object.entries({
  "cebolla a 10×": o("cebolla", 10, ...C), "yogur a 10×": o("yogur", 10, 0, 0), "charco a 4×": o("charco", 4, ...P),
  desenfocada: o("charco", 40, ...P, { focoT: 8 }), "otro plano": o("charco", 40, ...P, { focoT: -2 }), "a la orilla": o("charco", 40, P[0] + 100, P[1]),
  oscuro: o("charco", 40, ...P, { b: 0.1 }), "aceite en 40×": o("charco", 40, ...P, { manchado: true }), "foto real": o("cebolla", 40, ...C, { estilo: "foto" }),
  sangre: o("sangre", 40, 0, 0), "sin datos": o("charco", 40, ...P, { datos: undefined }),
})) assert.equal(celulaEncontrada(q), null, que);

// el aviso: solo si se queda quieta, una vez, y null al perderla
const visto = [], espera = (ms) => new Promise((r) => setTimeout(r, ms));
document.addEventListener("celula-encontrada", (e) => visto.push(e.detail));
avisarEncontrada(o("charco", 40, ...P)); await espera(300);
avisarEncontrada(o("charco", 40, P[0] + 5, P[1])); await espera(400);
assert.equal(visto.length, 0, "se seguía moviendo");
avisarEncontrada(o("charco", 40, P[0] + 5, P[1])); await espera(400);
assert.equal(visto.length, 1); assert.equal(visto[0].celula, "paramecio");
avisarEncontrada(null); avisarEncontrada(null);
assert.deepEqual(visto.slice(1), [null]);
console.log("TODO BIEN: célula encontrada");
