// Gas sin flama (mechero/quemador.js con Ollin y mechero/valores.js): cualquier apertura es un error; la apertura solo cambia
// cuánto se junta y qué tan grande es la llamarada. Node, sin Chrome ni turno. uso: node plantilla/modelos/mechero/fuentes/probar-gas.mjs
import assert from "node:assert";
import { registerHooks } from "node:module";
// «three» es el del repo, como en el importmap de la página
const TRES = new URL("../../../interactivos/microscopio-demo/vendor/three.module.min.js", import.meta.url).href;
registerHooks({ resolve: (q, c, sig) => (q === "three" ? { url: TRES, shortCircuit: true } : sig(q, c)) });
const THREE = await import("three");
const nada = () => {}, lienzo2d = { createRadialGradient: () => ({ addColorStop: nada }), fillRect: nada };
globalThis.location ??= { search: "", href: "http://x/" };
globalThis.document ??= { addEventListener: nada, documentElement: { dataset: {} }, querySelector() {}, getElementById: () => null, hidden: false, createElement: () => ({ style: {}, getContext: () => lienzo2d }) };
globalThis.requestAnimationFrame ??= nada; globalThis.window ??= { addEventListener: nada, matchMedia: () => ({ matches: false, addEventListener: nada }) };
const { crearQuemador } = await import("../../../interactivos/mechero/quemador.js");
const { conGas, GAS, INICIAL } = await import("../../../interactivos/mechero/valores.js");

const escena = new THREE.Scene(), partes = {};
for (const n of ["llave_palanca", "collarin", "canon", "esprea", "flama_azul", "flama_cono", "flama_amarilla", "caja_cerillos", "cerillo"]) {
  const m = partes[`mechero_${n}`] = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial()); m.name = `mechero_${n}`; escena.add(m); }
partes.mechero_flama_azul.position.y = 0.142; partes.mechero_caja_cerillos.position.x = 0.15;
const avisos = []; let tiempo = 0;
const M = crearQuemador({ partes, escena, camara: new THREE.PerspectiveCamera(), lienzo: null, contenedor: null, aviso: (t) => avisos.push(t) }), Q = M.Q;
const DT = 1 / 60, corre = (s) => { for (let i = 0; i < Math.round(s / DT); i++) { M.paso(DT); tiempo += DT; M.dibujar(tiempo * 1000); } };
const nube = () => escena.children.filter((o) => o.isSprite && o.visible && o.userData.f !== undefined).length;
const bola = () => escena.children.find((o) => o.isSprite && o.userData.f === undefined && o.material.blending === THREE.AdditiveBlending);
const ventila = () => { let t = 0; M.ponerLlave(0); while (Q.huele_a_gas && t < 60) { corre(DT); t += DT; } return t; };

// 1 · lo correcto: cerillo en la boca y luego el gas, con cualquier apertura
for (const g of [20, 40, 90]) {
  M.reiniciar(); avisos.length = 0; assert.ok(M.encenderCerillo({ enMano: true })); M.acercarCerillo(); corre(2); M.ponerLlave(g); corre(0.5);
  assert.ok(Q.encendido && !Q.huele_a_gas && !Q.llamarada, `${g}°: bien hecho, prende sin aviso`); assert.equal(avisos.length, 0);
}
// 2 · el gas antes: 20°, 40° y tope × pronto, tarde y muy tarde. Siempre es error; la llamarada depende de cuánto se juntó
const tabla = [];
for (const g of [20, 40, 90]) for (const [cuando, s] of [["pronto", 0.5], ["tarde", 3], ["muy tarde", 12]]) {
  M.reiniciar(); avisos.length = 0; M.encenderCerillo({ enMano: true }); M.ponerLlave(g); corre(DT);
  assert.ok(Q.huele_a_gas && avisos[0] === GAS.huele, `${g}° ${cuando}: avisa en cuanto sale`);
  corre(s); assert.ok(nube() > 0, `${g}° ${cuando}: se ve`);
  M.acercarCerillo(); corre(DT); const golpe = Q.llamarada; corre(0.1); const tam = golpe ? bola().scale.x : 0;
  assert.ok(Q.encendido && Q.huele_a_gas, `${g}° ${cuando}: aunque prenda, el error sigue hasta cerrar y ventilar`);
  assert.ok(/ierra la llave/.test(avisos.at(-1)), avisos.at(-1));
  corre(1.5); const t = ventila(); assert.ok(!Q.huele_a_gas && !Q.encendido);
  tabla.push({ g, cuando, golpe, tam: +tam.toFixed(3), t: +t.toFixed(1) });
}
const f = (g, c) => tabla.find((x) => x.g === g && x.cuando === c);
assert.ok(!f(90, "pronto").golpe && f(90, "tarde").golpe && f(90, "muy tarde").golpe && f(90, "muy tarde").tam > f(90, "tarde").tam, JSON.stringify(tabla));
assert.ok(!f(20, "muy tarde").golpe && f(40, "muy tarde").tam < f(90, "muy tarde").tam, JSON.stringify(tabla));
// 3 · cerrar no borra el gas: hay que esperar a que se disperse, y mientras no hay otro cerillo
const espera = {};
for (const g of [20, 40, 90]) {
  M.reiniciar(); M.ponerLlave(g); corre(12); assert.equal(M.encenderCerillo({ enMano: true }), false, "con la llave abierta no hay cerillo");
  M.ponerLlave(0); corre(1); assert.ok(Q.huele_a_gas && nube() > 0); avisos.length = 0; assert.equal(M.encenderCerillo({ enMano: true }), false); assert.equal(avisos[0], GAS.ventila);
  espera[g] = 1 + ventila(); assert.equal(avisos.at(-1), GAS.listo);
  assert.ok(M.encenderCerillo({ enMano: true }), "ventilado: otro cerillo"); M.acercarCerillo(); M.ponerLlave(90); corre(0.5); assert.ok(Q.encendido && !Q.huele_a_gas && !Q.llamarada, "y ahora sí");
}
assert.ok(espera[20] > 2 && espera[20] < espera[40] && espera[40] < espera[90] && espera[90] < 20, JSON.stringify(espera));
// 4 · cerrar y acercar el cerillo de inmediato: el gas que quedó también prende (una sola vez) y se lleva el cerillo
M.reiniciar(); M.encenderCerillo({ enMano: true }); M.ponerLlave(90); corre(6); M.ponerLlave(0); corre(DT); M.acercarCerillo(); corre(DT);
assert.ok(Q.llamarada && !Q.encendido && Q.cerillo === "guardado" && Q.huele_a_gas);
// 5 · la que sopla se apaga y deja gas: también es gas sin flama
M.reiniciar({ llave: 90, collarin: 0, encendido: true }); corre(0.3); M.ponerAire(90); corre(3); assert.ok(!Q.encendido && Q.huele_a_gas && Q.flama_sopla); assert.ok(/ventile/.test(avisos.at(-1)));
// 6 · reiniciar deja la mesa sin gas
M.reiniciar(); assert.ok(!Q.huele_a_gas); corre(DT); assert.equal(nube(), 0); assert.ok(M.encenderCerillo({ enMano: true }));
// 7 · Guíame: con gas suelto no avanza ningún paso; sin flama a media práctica pide otro cerillo
const P = conGas([{ id: "gas", texto: "abre", control: "gas", hecho: (s) => s.encendido }, { id: "azul", texto: "aire", control: "aire", hecho: (s) => s.tipo_de_flama === "azul" },
  { id: "p", texto: "¿?", control: "x", pide: {}, hecho: () => false }, { id: "apagar", texto: "cierra", control: "gas", hecho: (s) => s.llave === 0 }]);
const e = (x) => ({ ...INICIAL, ...x }), ve = (k, s) => [P[k].hecho(s), P[k].texto(s), P[k].control(s)];
assert.deepEqual(ve(0, e({ encendido: true, llave: 20, huele_a_gas: true })), [false, GAS.huele, "gas"]);
assert.deepEqual(ve(3, e({ llave: 0, huele_a_gas: true })), [false, GAS.ventila, null]);
assert.deepEqual(ve(0, e({})), [false, "abre", "cerillo"]); assert.deepEqual(ve(0, e({ cerillo: "encendido_en_la_boca" })), [false, "abre", "gas"]);
assert.equal(ve(1, e({}))[2], "cerillo"); assert.match(ve(1, e({}))[1], /se apagó/); assert.deepEqual(ve(1, e({ encendido: true, llave: 90 })), [false, "aire", "aire"]);
assert.equal(ve(2, e({}))[1], "¿?"); assert.deepEqual(ve(3, e({})), [true, "cierra", "gas"]);
// 8 · ningún texto dice que poca apertura es segura ni enseña los tiempos de calibración
for (const t of [...avisos, ...Object.values(GAS)]) assert.ok(!/\d\s?s\b|segundo|poco gas|segur[ao] abrir/.test(t), t);
console.table(tabla); console.log("espera para ventilar (calibración):", espera, "\ngas sin flama: bien");
