// Prueba corta en node: el cerillo no prende adentro (ni con más gas) y sí al bajar la llave. Usa el mismo Ollin que la página.
//   node plantilla/interactivos/sub-flama/probar.mjs
import assert from "node:assert/strict";
import { crearMundo } from "../kit/ollin/nucleo.js";
import { termico } from "../kit/ollin/termico.js";
import calibracion from "../kit/ollin/datos/calibracion.json" with { type: "json" };
import { altoCono, calentar, cerilloDentro } from "./zonas.js";
import { crearNitidez } from "./nitidez.js";
const OL = crearMundo({ modulos: [termico], calibracion, semilla: 1 });
OL.flama("mechero", { gas: "lp", llave_grados: 56, collarin_grados: 36, encendida: true });
function deja(gas, s) {
  OL.flama("mechero", { llave_grados: gas * 0.9, collarin_grados: 36, encendida: true }); let calor = 0, ms = 0;
  while (ms < s * 1000 && calor < 1) { ms += 20; OL.cuadro(20); calor = calentar(calor, altoCono(OL.ver("mechero").potencia_W), 0.02); }
  const v = OL.ver("mechero"); assert.equal(v.tipo_de_flama, "azul", `con ${gas} % la flama debe seguir azul`); return { prende: calor >= 1, s: ms / 1000, alto: altoCono(v.potencia_W) };
}
for (const g of [62, 100, 40, 30]) assert.equal(deja(g, 60).prende, false, `con ${g} % no debe prender`);
const b = deja(20, 5); assert.ok(b.prende && b.s < 1, "con 20 % prende en menos de 1 s");
assert.ok(deja(100, 1).alto > deja(62, 1).alto && !cerilloDentro(altoCono(0)));
// la nitidez: equipo bueno que se atora al abrir → vuelve a lo máximo; modesto → 30 cuadros o más y sin vaivén; muy lento → el piso
function corre(costo, atorado = 0, s = 40) { const n = crearNitidez(2); let t = 0, cambios = 0, m = 0; while (t < s * 1000) { m = Math.max(1000 / 60, costo * (n.escala / 2) ** 2) + (t < atorado ? 120 : 0); t += m; if (n.cuadro(m)) cambios++; } return { escala: n.escala, m, cambios }; }
assert.equal(corre(5, 1500).escala, 2, "un tropiezo al abrir no deja la flama borrosa"); assert.equal(corre(5).cambios, 0);
for (const c of [40, 80, 160, 320]) { const r = corre(c); assert.ok(r.m <= 34 && r.cambios <= 30 && r.escala >= 0.42, `costo ${c}: ${JSON.stringify(r)}`); }
assert.equal(corre(3000).escala, 0.42);
{ const n = crearNitidez(2); let peor = 1; for (let t = 0, a = n.escala; t < 9000; t += 90) { if (n.cuadro(90)) peor = Math.min(peor, n.escala / a); a = n.escala; } assert.ok(peor > 0.72 && n.escala === 0.42, "la nitidez baja en escalones chicos, sin salto: " + peor); }
console.log("bien: no prende adentro (30 a 100 % de la llave) y prende al bajar a 20 %");
