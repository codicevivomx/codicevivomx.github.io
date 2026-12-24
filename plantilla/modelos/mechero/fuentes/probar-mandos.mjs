// Los controles del mechero (mechero/mandos.js) con un quemador de mentira: topes, una vibración por llegada, arrastre despacio.
// Node, sin Chrome ni turno. uso: node plantilla/modelos/mechero/fuentes/probar-mandos.mjs
globalThis.location ??= { search: "", href: "http://x/" }; globalThis.document ??= { addEventListener() {}, documentElement: { dataset: {} }, querySelector() {}, getElementById: () => null, hidden: false }; globalThis.localStorage ??= { getItem: () => null, setItem() {} }; globalThis.window ??= globalThis; globalThis.addEventListener ??= () => {};
const { crearMandos } = await import("../../../interactivos/mechero/mandos.js");
const assert = (await import("node:assert")).default;
const Q = { llave: 0, collarin: 0 }; let mm = 170, puestas = 0;
const MQ = { Q, ponerLlave: (v) => { Q.llave = v; puestas++; }, ponerAire: (v) => { Q.collarin = v; } };
const M = crearMandos({ MQ: () => MQ, anguloLlave: (e) => e.a, centroCollarin: () => ({ x: 0, y: 0 }), alambre: { valor: () => mm, poner: (v) => { mm = Math.round(v); }, pxPorMm: () => 2 } });
const gira = (c, a, b, n = 20) => { for (let i = 1; i <= n; i++) c.mover({ a: a + (b - a) * i / n }); };
M.gas.tomar({ a: 0 }); gira(M.gas, 0, 130); assert.equal(Q.llave, 90); assert.equal(M.gas.tope, "max"); M.paso(0.016); assert.ok(M.maitl().estados.llave.cede > 0); M.gas.soltar();
for (let i = 0; i < 100; i++) M.paso(0.016); assert.equal(M.maitl().estados.llave.cede, 0); assert.equal(Q.llave, 90);
assert.equal(M.maitl().avisos.filter((a) => a[0] === "tope").length, 1);
Q.llave = 40; const p0 = puestas; M.gas.tomar({ a: 0 }); assert.equal(puestas, p0, "ponerse al día no mueve la página"); gira(M.gas, 0, 10, 40); assert.ok(Math.abs(Q.llave - 50) < 1e-6); M.gas.soltar();
const en = (g) => ({ clientX: 40 * Math.cos(g * Math.PI / 180), clientY: 40 * Math.sin(g * Math.PI / 180) });
M.aire.tomar(en(90)); for (let g = 90; g >= -5; g -= 5) M.aire.mover(en(g)); assert.equal(Q.collarin, 90); M.aire.soltar();
M.sonda.tomar({ clientY: 100 }); for (let y = 100; y <= 200; y += 0.5) M.sonda.mover({ clientY: y }); assert.equal(mm, 120); for (let y = 200; y >= -300; y -= 5) M.sonda.mover({ clientY: y }); assert.equal(mm, 180); assert.equal(M.sonda.tope, "max"); M.sonda.soltar();
assert.deepEqual(M.maitl().revisar, []); console.log("mandos: bien");
