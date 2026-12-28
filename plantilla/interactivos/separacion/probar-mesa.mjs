// La práctica completa sobre la mesa de Ollin, sin dibujo: node plantilla/interactivos/separacion/probar-mesa.mjs [--largo]
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { indiceSustancias } from "../kit/mezcla.js";
import { crearMesa } from "./mesa.js";
const DATOS = JSON.parse(readFileSync(new URL("separacion.json", import.meta.url), "utf8")).ollin, CAPSULA_G = DATOS.recipientes.capsula.datos.masa_g;
const S = indiceSustancias(JSON.parse(readFileSync(new URL("sustancias.json", import.meta.url), "utf8")));
const m = crearMesa(S, DATOS), { OL, c } = m, DT = 1 / 30, QUIETA = { tripie: false, flama: false, veces: 1 };
const cuadros = (hasta, q = QUIETA, tope = 200) => { let t = 0; while (!hasta() && t < tope) { m.paso(DT, q); OL.cuadro(DT * 1000); t += DT; } return t; };
const total = (que) => ["A", "P", "B", "C", "F"].reduce((s, k) => s + (que === "sal" ? m.sal(k) : c[k].solidos[que] || 0), 0);
const casi = (a, b, tol, que) => assert.ok(Math.abs(a - b) <= tol, `${que}: ${a} (se esperaba ${b} ± ${tol})`);
const dato = (...x) => process.argv.includes("--largo") && console.log(...x);

function mezclar(agitar) {
  m.vaciar(); m.echar({ sal: 10 }); m.echar({ arena: 10 }); c.A.agregar("agua", 50); m.revolver(agitar);
  const t = cuadros(() => (c.A.cristales.sal || 0) < 0.05, { ...QUIETA, veces: agitar ? 15 : 1 }, 400); m.revolver(false); return t;
}
// disolver: agitando acaba antes; la sal no desaparece, cambia de lugar en la cuenta
const solo = mezclar(false), agitando = mezclar(true);
dato("disolver · sin agitar", solo.toFixed(0), "s · agitando (15 veces más rápido)", agitando.toFixed(1), "s · arena flotando", c.A.suspendido.toFixed(2));
assert.ok(agitando < 9 && solo > 100); casi(total("sal"), 10, 1e-6, "sal"); assert.ok(c.A.suspendido > 0.5);
assert.ok(cuadros(() => c.A.suspendido < 0.02) < 20, "la arena se asienta");
// verter poco a poco y parar antes de la última gota: la arena resbala al papel, no se queda en el vaso
{ const f = OL.guardar();
  while (c.A.volumen > 0.9) { const v = c.A.volumen; if (v > 11) casi(c.P.solidos.arena || 0, 0, 0.3, "arena al empezar a verter"); c.P.agregar(c.A.sacar(0.3)); m.resbala(v, 0.3); c.B.agregar(c.P.sacar(0.3, { solidos: "ninguno" })); m.paso(DT, QUIETA); OL.darPasos(1); }
  dato("verter hasta", c.A.volumen.toFixed(2), "mL · arena en el papel", c.P.solidos.arena, "· en el vaso", c.A.solidos.arena);
  assert.ok(c.P.solidos.arena > 9.5 && c.A.solidos.arena < 0.3, "la arena se quedó en el vaso"); casi(total("arena"), 10, 1e-6, "arena");
  m.paso(DT, QUIETA); OL.cargar(f); for (const k in c) void c[k].volumen; OL.darPasos(1); }
// filtrar: el papel detiene la arena y deja pasar la sal disuelta
while (c.A.volumen > 0.3) { c.P.agregar(c.A.sacar(2)); c.B.agregar(c.P.sacar(1.9, { solidos: "ninguno" })); cuadros(() => true); m.paso(DT, QUIETA); OL.darPasos(1); }
dato("filtrado", c.B.volumen.toFixed(1), "mL · sal", m.sal("B").toFixed(2), "g · arena en el papel", (c.P.solidos.arena || 0).toFixed(2), "· en el filtrado", c.B.solidos.arena || 0);
assert.ok(!(c.B.solidos.arena > 0) && c.P.solidos.arena > 9 && m.sal("B") > 8.5); casi(total("sal"), 10, 1e-6, "sal"); casi(total("arena"), 10, 1e-6, "arena");

// evaporar: hierve por debajo de 100 °C (Ciudad de México), se apaga con g mL, la tela la termina de secar, se enfría y se pesa
const foto = OL.guardar(), enVaso = m.sal("B");
function evaporar(llave, apaga) {
  m.paso(DT, QUIETA); OL.cargar(foto); for (const k in c) void c[k].volumen; OL.darPasos(1); c.C.agregar(c.B); OL.darPasos(1);
  const F = { tripie: true, flama: true, veces: 30 }, r = {};
  OL.flama("mechero", { llave_grados: 90, collarin_grados: 45, encendida: true, boca_m: [0, 0, 0] });
  r.hierve = cuadros(() => c.C.hierve(), F); r.C = c.C.temperatura; r.quince = cuadros(() => c.C.volumen < 15, F);
  OL.flama("mechero", { llave_grados: llave }); r.apaga = cuadros(() => c.C.volumen <= apaga, { ...F, veces: 8 }); r.tC = OL.ver("capsula").temperatura_C;
  OL.flama("mechero", { encendida: false, llave_grados: 0 }); r.seca = cuadros(() => c.C.volumen < 0.05, { ...F, flama: false }, 40); r.queda = c.C.volumen; r.masa = m.masaCapsula() - CAPSULA_G; r.costra = c.C.costra();
  r.fria = cuadros(() => c.C.temperatura < 25.5, { ...QUIETA, veces: 30 }, 60);
  return r;
}
for (const llave of [45, 90]) for (const apaga of [5, 2, 1]) { const r = evaporar(llave, apaga); dato(`llave ${llave}, apaga con ${apaga} mL`, Object.entries(r).map(([k, v]) => `${k} ${v.toFixed(1)}`).join(" · ")); }
const r = evaporar(45, 2);
assert.ok(r.C > 92 && r.C < 100, `hierve a ${r.C}`); assert.ok(r.queda < 0.05 && r.fria < 40, `quedó húmeda: ${r.queda} mL`); assert.ok(evaporar(45, 5).queda > 0.5, "apagar antes de tiempo la deja húmeda"); casi(r.masa, enVaso, 0.06, "sal en la balanza"); casi(r.costra, enVaso, 0.06, "sal seca");
// el fiel: con lo mismo en los dos lados se detiene en la raya; con 0.1 g de más, no
{ let v; const pesa = (a, b) => cuadros(() => (v = m.pesar(a, b)).quieto, QUIETA, 12); const t = [pesa(60.4, 60.4)]; assert.ok(v.en_cero); pesa(60.5, 60.4); assert.ok(!v.en_cero && v.angulo_grados > 0.05); pesa(60.4, 0); assert.ok(v.angulo_grados > 1.2); t.push(pesa(60.4, 60.4)); dato("el fiel se detiene en", t.map((x) => x.toFixed(1)).join(" y "), "s"); assert.ok(t[1] > 0.5 && t[1] < 6); }
// empezar otra vez: nada de la corrida anterior sigue vivo
m.vaciar(); assert.equal(total("sal") + total("arena") + c.A.volumen + c.C.volumen, 0); casi(c.C.temperatura, OL.ver("mesa").temperatura_C, 0.1, "cápsula fría");
console.log("mesa de la separación: bien");
