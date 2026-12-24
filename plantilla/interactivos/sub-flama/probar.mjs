// Prueba corta en node: el cerillo no prende adentro (ni con más gas) y sí al bajar la llave. Usa el mismo Ollin que la página.
//   node plantilla/interactivos/sub-flama/probar.mjs
import assert from "node:assert/strict";
import { crearMundo } from "../kit/ollin/nucleo.js";
import { termico } from "../kit/ollin/termico.js";
import calibracion from "../kit/ollin/datos/calibracion.json" with { type: "json" };
import { altoCono, calentar, cerilloDentro } from "./zonas.js";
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
console.log("bien: no prende adentro (30 a 100 % de la llave) y prende al bajar a 20 %");
