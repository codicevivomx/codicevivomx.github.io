// El agua del tubo con Ollin (mechero/quemador.js + mechero/tubo.js): hervor según el lugar, evaporación, enfriado, brinco, tiempo real y
// «Adelantar el tiempo». Node, sin Chrome ni turno. uso: node plantilla/modelos/mechero/fuentes/probar-tubo.mjs
import assert from "node:assert";
import { registerHooks } from "node:module";
const TRES = new URL("../../../interactivos/microscopio-demo/vendor/three.module.min.js", import.meta.url).href;
registerHooks({ resolve: (q, c, sig) => (q === "three" ? { url: TRES, shortCircuit: true } : sig(q, c)) });
const THREE = await import("three");
const nada = () => {}, lienzo2d = { createRadialGradient: () => ({ addColorStop: nada }), fillRect: nada };
globalThis.location ??= { search: "", href: "http://x/" };
globalThis.document ??= { addEventListener: nada, documentElement: { dataset: {} }, querySelector() {}, getElementById: () => null, hidden: false, createElement: () => ({ style: {}, getContext: () => lienzo2d }) };
globalThis.requestAnimationFrame ??= nada; globalThis.window ??= { addEventListener: nada, matchMedia: () => ({ matches: false, addEventListener: nada }) };
const { crearQuemador } = await import("../../../interactivos/mechero/quemador.js");
const { crearTubo, AGUA_ML } = await import("../../../interactivos/mechero/tubo.js");
const { poner } = await import("../../../interactivos/kit/ajustes.js");

const escena = new THREE.Scene(), partes = {};
for (const n of ["llave_palanca", "collarin", "canon", "esprea", "flama_azul", "flama_cono", "flama_amarilla", "caja_cerillos", "cerillo"]) {
  const m = partes[`mechero_${n}`] = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial()); m.name = `mechero_${n}`; escena.add(m); }
partes.mechero_flama_azul.position.y = 0.142; partes.mechero_caja_cerillos.position.x = 0.15;
let T;
const M = crearQuemador({ partes, escena, camara: new THREE.PerspectiveCamera(), lienzo: null, contenedor: null, mesa: (OL) => (T = crearTubo(OL)) }), OL = M.mundo;
await T.listo;
const DT = 1 / 60, FLAMA = [0, 0.182, 0], t = () => OL.t_s;
const vez = (fn, tope, p, mueve) => { const t0 = t(); while (!fn() && t() - t0 < tope) { T.llevar(p, mueve); M.paso(DT); } return t() - t0; };
const agua = () => T.ver().temperatura_liquido_C, prender = (llave) => M.reiniciar({ llave, collarin: 60, encendido: true });
const lugar = async (id) => { poner("ciudad", id); await new Promise((ok) => setTimeout(ok, 50)); M.paso(0.1); };
const tabla = [];

for (const [id, bajo, alto] of [["ciudad-de-mexico", 92, 93], ["veracruz-edo-veracruz-puerto", 99, 100.1]]) {
  await lugar(id); prender(49);                                                  // 49°: medio mechero (la llave no deja pasar gas en sus primeros 8°)
  const teb = T.ver().ebullicion_C; assert.ok(teb > bajo && teb < alto, `${id}: hierve a ${teb}`);
  // 1 · calentar moviéndolo: tiempo real, entre 10 y 60 s, y el agua nunca pasa de su punto de ebullición
  let max = 0; const hierve = vez(() => { max = Math.max(max, agua()); return T.ver().hierve; }, 120, FLAMA, true);
  assert.ok(hierve > 10 && hierve < 60, `${id}: hierve en ${hierve} s`); assert.ok(T.ver().liquido_mL > AGUA_ML - 0.6, "antes de hervir casi no se pierde agua");
  // 2 · evaporar: la temperatura se queda ahí y el agua baja hasta secarse
  const ml = T.ver().liquido_mL; vez(() => { max = Math.max(max, agua()); return false; }, 20, FLAMA, true);
  assert.ok(T.ver().hierve && T.ver().liquido_mL < ml - 0.5 && max <= teb + 0.1, JSON.stringify({ max, teb, ml: T.ver().liquido_mL }));
  // 3 · enfriar fuera de la flama: deja de hervir y baja sola; el vidrio sigue caliente un rato (quema aunque ya no hierva)
  vez(() => !T.ver().hierve, 30, null); assert.ok(!T.ver().hierve && T.ver().temperatura_C > 49, "recién salido, el vidrio quema");
  const enfria = vez(() => T.ver().temperatura_C < 44, 3600, null); assert.ok(enfria > 60 && enfria < 1800, `enfría en ${enfria} s`);
  const seca = (prender(90), vez(() => T.ver().seco, 600, FLAMA, true)); assert.ok(T.ver().seco && T.ver().liquido_mL < 0.01);
  tabla.push({ lugar: id, hierve_C: +teb.toFixed(1), medio_s: +hierve.toFixed(1), seca_al_tope_s: +seca.toFixed(0), enfria_a_44_s: +enfria.toFixed(0) });
}
assert.match(T.explica(), /^Aquí hierve a unos 100 °C: .*Veracruz.* nivel del mar\.$/); console.log(T.explica());
await lugar(null); assert.match(T.explica(), /^En la Ciudad de México hierve a unos 93 °C porque la ciudad está alta \(unos 2240 m\)/); console.log(T.explica());
poner("altitud", 3000); await lugar(null); assert.ok(OL.ver("ambiente").ebullicion_agua_C < 91 && /unos 3000 m/.test(T.explica())); console.log(T.explica());
M.reiniciar(); assert.ok(T.ver().ebullicion_C < 91, "reiniciar no regresa al lugar de antes"); poner("altitud", null); await lugar(null);
for (const g of [40, 49, 70, 90]) { prender(g); tabla.push({ llave: g, hierve_s: +vez(() => T.ver().hierve, 200, FLAMA, true).toFixed(1) }); }

// 4 · quieto en la flama: riesgo antes de hervir; el brinco se lleva agua y su calor, y la mesa sigue cuadrando
prender(70); vez(() => T.ver().riesgo_ebullicion_violenta, 60, FLAMA, false); assert.ok(T.ver().riesgo_ebullicion_violenta && !T.ver().hierve);
const g0 = T.ver().liquido_g; assert.ok(T.brincar()); M.paso(0.1); assert.ok(Math.abs(g0 - T.ver().liquido_g - 2.5) < 0.05, `perdió ${g0 - T.ver().liquido_g} g`);
while (T.brincar()) M.paso(0.1); assert.ok(T.ver().liquido_g > 1.8, "siempre queda algo abajo");
vez(() => false, 1, FLAMA, true); assert.ok(!T.ver().riesgo_ebullicion_violenta, "moviéndolo ya no hay riesgo"); assert.equal(OL.fallas, 0); assert.ok(OL.auditar().every((a) => a.relativo < 1e-9), "los libros de masa y energía cuadran");

// 5 · adelantar sin error: enfriar el tubo del mechero y el de ensayo; mismo resultado que esperando, en pocos segundos reales
const reales = (fn, tope) => { let s = 0; while (!fn() && s < tope) { M.paso(DT); s += DT; } return s; };
M.reiniciar({ llave: 90, collarin: 60, encendido: true }); reales(() => M.Q.tubo_caliente, 30); M.ponerLlave(0); M.paso(DT);
assert.ok(M.faltaEnfriar() > 110); const e0 = t(); M.adelantar(900); const s = reales(() => !M.faltaEnfriar(), 60); M.parar(); M.paso(DT);
assert.ok(!M.Q.tubo_caliente && s < 6 && t() - e0 > 110 && t() - e0 < 130, JSON.stringify({ s, mesa: t() - e0 })); assert.equal(OL.factor, 1);
tabla.push({ mechero_frio_s: 120, adelantando_s: +s.toFixed(1) });
// 6 · adelantar con peligro: el cerillo sigue consumiéndose, el gas se sigue juntando y el agua quieta avisa; ahí se detiene
M.reiniciar(); M.encenderCerillo({ enMano: true }); M.adelantar(900); assert.ok(reales(() => M.Q.cerillo_consumido, 5) < 1); M.paso(DT); assert.ok(!M.adelantando(), "el cerillo que se consume detiene el adelanto");
M.reiniciar(); M.adelantar(900); reales(() => false, 0.1); assert.ok(M.adelantando()); M.ponerLlave(90); M.paso(DT); M.paso(DT); assert.ok(M.Q.huele_a_gas && !M.adelantando(), "gas sin flama: se detiene");
prender(49); T.llevar(FLAMA, false); M.paso(DT); M.adelantar(900); reales(() => !M.adelantando(), 20); assert.ok(T.ver().riesgo_ebullicion_violenta && !T.ver().hierve, "quieto en la flama: se detiene antes de que brinque");
prender(49); T.llevar(FLAMA, true); M.paso(DT); M.adelantar(900); reales(() => !M.adelantando(), 20); assert.ok(T.ver().hierve, "al hervir se detiene");
console.table(tabla); console.log("probar-tubo: bien");
