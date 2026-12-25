// Lo que se oye al vestirse, sin aparato de sonido: cada golpe suena una vez, en su segundo, y la tela solo se oye si las manos se mueven.
import assert from "node:assert/strict";
import "./visor.mjs";      // enseña a node dónde está three
const { crearOye, GOLPES } = await import("../oye.js");
import { EVENTOS } from "../../kit/sonidos/eventos.js";
const punto = (x) => ({ x, distanceTo(o) { return Math.abs(this.x - o.x); }, clone() { return punto(this.x); }, copy(o) { this.x = o.x; return this; } });
for (const id of ["chongo", "trenza", "rizos", "corto"]) for (const estado of ["bata", "lentes", "pelo"]) for (const dt of [1 / 60, 1 / 12]) {
  const oidos = []; let fuente, oye = crearOye({ suena: (q) => oidos.push(q), seguir: (_, f) => { fuente = f; } }), tope = 0; const a = { id, estado, t: 0, al: { donde: { mano_i: punto(0), mano_d: punto(0) } } };
  for (; a.t < 8; a.t += dt) { if (a.t < 6) a.al.donde.mano_d.x += 0.6 * dt; oye(a, dt); tope = Math.max(tope, fuente()); }
  assert.deepEqual(oidos, GOLPES[estado](id).map((g) => ({ percha: "percha.suelta", broche: "broche.cierra", correa: "correa.ajusta" })[g[1]]), `${id} ${estado}`); assert.equal(tope > 0.2, estado !== "lentes"); assert.equal(fuente(), 0, "manos quietas: silencio");
  oye(null, dt); for (const q of oidos) assert.ok(EVENTOS["personaje/" + q], q);
}
console.log("probar-oye: pasa");
