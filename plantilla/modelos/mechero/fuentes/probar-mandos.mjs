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
// de lado, como un anillo (mechero, 24 dic): arrastrar por el frente hacia la derecha abre el aire hasta la flama azul (23 a 76 grados)
// sin pasarse, y la vuelta de siempre, lejos del eje, sigue abriéndolo todo
const L = crearMandos({ MQ: () => MQ, anguloLlave: (e) => e.a, centroCollarin: () => ({ x: 0, y: 0 }), deLado: true });
const lleva = (x0, x1, y) => { Q.collarin = 0; L.aire.tomar({ clientX: x0, clientY: y }); for (let i = 1; i <= 30; i++) L.aire.mover({ clientX: x0 + (x1 - x0) * i / 30, clientY: y }); L.aire.soltar(); return Q.collarin; };
for (const [a, b, y] of [[0, 70, 0], [0, 90, 6], [-10, 80, 3], [-40, 60, 0], [5, 110, 8], [0, 150, 0]]) { const v = lleva(a, b, y); assert.ok(v > 23 && v < 76, `de ${a} a ${b} px: ${v}`); }
assert.equal(lleva(60, -60, 0), 0);
{ Q.collarin = 14; L.aire.tomar({ clientX: -20, clientY: 0 }); L.aire.mover({ clientX: 20, clientY: 3 }); assert.ok(Math.abs(Q.collarin - 14) <= 15, "junto al eje no brinca"); L.aire.soltar(); }
Q.collarin = 0; const vuelta = (g) => ({ clientX: 60 * Math.cos(g * Math.PI / 180), clientY: 60 * Math.sin(g * Math.PI / 180) });
L.aire.tomar(vuelta(120)); for (let g = 120; g >= 25; g -= 5) L.aire.mover(vuelta(g)); assert.equal(Q.collarin, 90); L.aire.soltar();
assert.deepEqual(M.maitl().revisar, []); console.log("mandos: bien");
