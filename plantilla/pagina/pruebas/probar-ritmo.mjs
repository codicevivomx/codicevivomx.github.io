// probar-ritmo.mjs — las promesas del movimiento, sin navegador: node plantilla/pagina/pruebas/probar-ritmo.mjs
import assert from "node:assert/strict";
import { pose, caracter, golpe, brinco, solista, encaje, TURNO } from "../ritmo.js";
import { ELENCO, REPOSO, RAFAGA } from "../elenco.js";
const pico = (m) => { let x = 0; for (let t = 0; t < 2; t += 0.004) x = Math.max(x, pose(t, m).escala); return x; };
for (const m of [0, 0.3, 0.7, 1]) {
  const fin = pose(2.5, m);
  assert(Math.abs(fin.escala - 1) < 0.004 && fin.bola === 0 && Math.abs(fin.lejos) < 0.004 && Math.abs(fin.inflado) < 0.004, `masa ${m}: acaba exacta en su lugar`);
  assert(pico(m) > 1.03, `masa ${m}: se pasa de tamaño`);
  for (let t = 0; t < 3; t += 0.01) for (const v of Object.values(pose(t, m))) assert(typeof v === "boolean" || Number.isFinite(v));
}
assert(pico(0) > pico(1) + 0.05, "lo ligero se pasa más que lo pesado");
assert(caracter(0).anticipa < caracter(1).anticipa, "lo pesado anticipa más");
assert(golpe(0.05, 1) > golpe(0.05, 0.1) * 3, "lo pesado golpea más");
assert(Math.abs(brinco(1.59).estira) < 1e-3 && brinco(3).y === 0 && Math.abs(encaje(3) - 1) < 1e-3);
// reposo: seis horas de turnos; nadie repite dos veces seguidas casi nunca y el orden no tiene un ciclo corto
const orden = Array.from({ length: Math.floor(6 * 3600 / TURNO) }, (_, k) => solista(k * TURNO + 0.01, ELENCO.length).quien);
assert(orden.filter((q, i) => q === orden[i - 1]).length / orden.length < 0.1, "casi nunca repite el mismo");
for (let c = 1; c < 400; c++) assert(orden.slice(0, 400).some((q, i) => q !== orden[i + c]), `ciclo de ${c} turnos`);
// guion: un protagonista a la vez, y todo acaba antes de la ráfaga
ELENCO.forEach((a, i) => {
  const fin = a.entra + Math.max(...a.piezas.map((p) => p.t));
  assert(fin <= (ELENCO[i + 1]?.entra ?? RAFAGA), `${a.id} acaba antes de que entre el siguiente`);
  for (const b of a.manta?.cuerpos || []) assert(a.piezas.some((p) => p.n === b.pieza), `${a.id}: la manta sigue a una pieza que existe`);
});
assert(RAFAGA < REPOSO);
console.log("probar-ritmo: bien");
