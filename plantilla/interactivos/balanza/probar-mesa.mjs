// node plantilla/interactivos/balanza/probar-mesa.mjs   la mesa de Ollin de la balanza, sin navegador
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { crearMesa } from "./mesa.js";
const CRISOL = JSON.parse(readFileSync(new URL("balanza.json", import.meta.url), "utf8")).resultado.muestras.find((m) => m.id === "crisol_caliente");
const MS = 1000 / 60, m = crearMesa(CRISOL), q = (x) => ({ carga: 0, pesas: 0, cero: 0, temblor: 0, golpe: 0, ...x });
const hasta = (x, listo, tope = 15) => { let t = 0, b, choque = 0; do { b = m.fiel(MS, q(t ? { ...x, golpe: 0 } : x)); choque = Math.max(choque, b.choque); t += MS / 1000; } while (!listo(b) && t < tope); return { ...b, choque, t }; };

let r = hasta({}, (b) => b.quieto); assert(r.en_cero && r.ang === 0, "vacía: quieta y en su raya");
r = hasta({ carga: 10.3, golpe: 2.5 }, (b) => b.quieto); assert(r.ang > 1.29 && !r.en_cero && r.choque > 1.2, `10.3 g sin pesas: arriba, en el tope y con golpe (${JSON.stringify(r)})`);
r = hasta({ carga: 10.329, pesas: 10.3 }, (b) => b.quieto); assert(r.en_cero && r.t < 4, `la moneda con 10.3: en cero en menos de 4 s (${r.t.toFixed(1)} s)`);
r = hasta({ carga: 10.329, pesas: 10.2 }, (b) => b.quieto); assert(!r.en_cero && r.ang > 0.05, `0.1 g de menos se nota (${r.ang.toFixed(3)}°)`);
r = hasta({ carga: 10.329, pesas: 12 }, (b) => b.quieto); assert(r.ang < -0.9, "de más: cae");
r = hasta({ carga: 1030, pesas: 610 }, (b) => b.quieto); assert(r.ang > 1.29, "la botella de 1 L no se equilibra");
m.vaciar(); r = m.fiel(MS, q()); assert(r.quieto && r.en_cero, "vaciar: otra vez en reposo");
r = m.fiel(MS, q({ golpe: 4 })); assert(!r.quieto, "un golpe la mueve"); assert(hasta({}, (b) => b.quieto).en_cero, "y regresa sola");
{ let t = MS, quieta = 0; for (; t < 8000; t += MS) quieta += +m.fiel(MS, q({ carga: 32.5, pesas: 32.5, temblor: 0.34 * Math.sin(t / 90) + 0.21 * Math.sin(t / 37) })).quieto; assert.equal(quieta, 0, "con el aire caliente no se detiene"); }

const enfria = (de, a) => { let C = de, t = 0; while (C > a && t < 90) { C = m.enfriar(MS, C); t += MS / 1000; } return t; };
const t1 = enfria(600, 44), t2 = enfria(80, 44);
assert(t1 > 20 && t1 < 35, `de 600 a 44 °C: ${t1.toFixed(1)} s`); assert(t2 < 15, `de 80 a 44 °C: ${t2.toFixed(1)} s`); assert(enfria(30, 23) < 60, "llega cerca del ambiente");
console.log(`balanza, mesa de Ollin: bien (crisol de 600 a 44 °C en ${t1.toFixed(1)} s, de 80 en ${t2.toFixed(1)} s)`);
