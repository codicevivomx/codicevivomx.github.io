// probar-manos.mjs — echar y revolver, con Ollin de verdad y sin Chrome: node probar-manos.mjs [carpeta del kit]
import { readFileSync } from "node:fs";
const K = process.argv[2] || new URL("../../../plantilla/interactivos/kit/", import.meta.url).href; const lee = (/** @type {string} */ f) => JSON.parse(readFileSync(new URL(K + "ollin/datos/" + f), "utf8"));
const [{ crearMundo }, { termico }, { materia }, { mecanica }, { crearRevolver, crearEchar }] = await Promise.all([import(K + "ollin/nucleo.js"), import(K + "ollin/termico.js"), import(K + "ollin/materia.js"), import(K + "ollin/mecanica.js"), import("./manos.js")]);
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ q) => { console.log(c ? "  ok " : "  MAL", q); if (!c) mal++; }, f = (/** @type {number} */ x, n = 2) => x.toFixed(n), MS = 1000 / 60;
const DEPOSITO = { material: "madera", masa_g: 5000, area_aire_cm2: 2000, capacidad_mL: 5000, area_superficie_cm2: 1, area_mojada_cm2: 100 };
function mundo() {
  const M = crearMundo({ modulos: [termico, materia, mecanica], calibracion: { ...lee("calibracion.json"), ...lee("calibracion-materia.json"), ...lee("calibracion-mecanica.json"), "termico.k_e_kg_s_m2_Pa": 4e-9 }, semilla: 1 });
  for (const id of ["mesa", "frasco", "cuchara", "aire"]) M.objeto(id, DEPOSITO);
  M.objeto("vaso", { material: "borosilicato", masa_g: 97.4, area_aire_cm2: 200, capacidad_mL: 250, area_superficie_cm2: 34, area_mojada_cm2: 80, radio_interior_mm: 33, alto_mm: 90, derrama_en: "mesa" });
  M.poner("vaso", { agua_g: 50 }); M.poner("frasco", { solido_g: { sal: 50 } }); M.darPasos(4); return M;
}
const cont = (M, id) => M.ver(id), sal = (M, id) => { const c = cont(M, id); return (c.solido_g?.sal || 0) + (c.disuelto_g?.sal || 0); }, solida = (M) => cont(M, "vaso").solido_g?.sal || 0;
if (process.argv.includes("ver")) { const M = mundo(); console.log(Object.keys(M).join(" ")); console.log(JSON.stringify(M.ver("vaso")).slice(0, 900)); console.log(JSON.stringify(cont(M, "vaso")).slice(0, 900)); console.log(JSON.stringify(cont(M, "frasco")).slice(0, 500)); process.exit(0); }

console.log("echar");
const vacia = (M, H, grados) => { let ms = 0; H.llena("frasco"); while ((H.trae > 0 || H.enElAire > 0) && ms < 60000) { H.paso(MS, { grados, sobre: true }); M.cuadro(MS); ms += MS; } return ms / 1000; };
{ const M = mundo(), H = crearEchar({ mundo: M, vaso: "vaso" });
  H.llena("frasco"); M.darPasos(2); ok(Math.abs(sal(M, "frasco") - 46) < 1e-6 && Math.abs(sal(M, "cuchara") - 4) < 1e-6, "la cucharadita saca 4 g del frasco"); ok(H.llena("frasco") === false, "con sal en la pala no se llena otra vez");
  for (let i = 0; i < 120; i++) { H.paso(MS, { grados: 20, sobre: true }); M.cuadro(MS); } ok(H.trae === 4, "a 20° no resbala nada");
  for (let i = 0; i < 120; i++) { H.paso(MS, { grados: 80, sobre: false }); M.cuadro(MS); } ok(H.trae === 4 && sal(M, "vaso") === 0, "fuera de la boca no sale nada, aunque se ladee");
  let sube = true, a = 0, junto = 0; while (H.trae > 0 || H.enElAire > 0) { const r = H.paso(MS, { grados: 45, sobre: true }); M.cuadro(MS); const v = sal(M, "vaso"); if (v < a - 1e-9) sube = false; a = v; if (r.sale > 0 && r.llega > 0) junto++; }
  M.darPasos(4); const suma = ["frasco", "cuchara", "aire", "vaso", "mesa"].reduce((s, id) => s + sal(M, id), 0);
  ok(sube && junto > 0, "en el vaso solo sube, y cae mientras la cuchara sigue vaciándose"); ok(Math.abs(sal(M, "vaso") - 4) < 1e-6 && Math.abs(H.cayeron - 4) < 1e-9, "al vaso llegan los 4 g: " + f(sal(M, "vaso"), 4)); ok(Math.abs(suma - 50) < 1e-6 && sal(M, "mesa") === 0, "no se pierde ni aparece sal: " + f(suma, 6) + " g, nada en la mesa"); }
{ const t = [45, 60, 75].map((g) => { const M = mundo(); return vacia(M, crearEchar({ mundo: M, vaso: "vaso" }), g); }); ok(t[0] > t[1] && t[1] > t[2] && t[2] > 1 && t[0] < 12, "más ladeada, más rápido: " + t.map((x) => f(x, 1) + " s").join(" · ") + " (45, 60 y 75°)"); }
{ const con = (/** @type {number} */ ms) => { const M = mundo(), H = crearEchar({ mundo: M, vaso: "vaso" }); let t = 0; H.llena("frasco"); while (H.trae > 0 || H.enElAire > 0) { H.paso(ms, { grados: 75, sobre: true }); M.cuadro(ms); t += ms; } return t / 1000; }; const a = con(MS), b = con(100); ok(Math.abs(a - b) < 0.25, "a 10 cuadros por segundo tarda lo mismo: " + f(a) + " y " + f(b) + " s"); }

console.log("revolver");
/** el dedo da vueltas a w rad/s sobre un círculo de radio r (en radios del vaso) */
const gira = (R, M, seg, w, cada, r = 0.6, a0 = 0) => { let a = a0, ms = 0; R.toma(Math.cos(a) * r, Math.sin(a) * r); while (ms < seg * 1000) { a += w * MS / 1000; R.mueve(Math.cos(a) * r, Math.sin(a) * r); R.paso(MS); M.cuadro(MS); ms += MS; cada?.(ms); } return a; };
const conSal = (gramos = 8) => { const M = mundo(); M.pasar("frasco", "vaso", { solido_g: { sal: gramos } }); M.darPasos(2); return M; };
{ const M = conSal(); let suma = 0, da = 0; const real = M.revolver; const D = { __proto__: M, revolver: (id, q) => { da = q.giro_rad_s; real(id, q); }, agitar: M.agitar, adelantar: M.adelantar, get factor() { return M.factor; } };
  const R = crearRevolver({ mundo: D, vaso: "vaso", queda: () => solida(M) }), a0 = R.angulo; let p = R.punta, brinco = 0, difer = 0, ant = R.angulo;
  const mira = () => { const q = R.punta; brinco = Math.max(brinco, Math.hypot(q[0] - p[0], q[1] - p[1])); p = q; difer = Math.max(difer, Math.abs(Math.abs(R.angulo - ant) / (MS / 1000) - da)); ant = R.angulo; suma += da * MS / 1000; };
  const dedo = gira(R, M, 3, 8, mira), con = R.angulo - a0; R.suelta(); let quieta = 0; for (let i = 0; i < 90; i++) { R.paso(MS); M.cuadro(MS); mira(); if (R.giro > 0) quieta = (i + 1) * MS; }
  ok(difer < 2e-3, "el dibujo y Ollin reciben el mismo giro en cada cuadro (diferencia máxima " + difer.toExponential(1) + " rad/s)"); ok(Math.abs(suma - (R.angulo - a0)) < 0.02, "el ángulo dibujado es la suma de lo dado a Ollin: " + f(R.angulo - a0) + " y " + f(suma) + " rad");
  ok(Math.abs(con - dedo) < 0.5, "con el dedo puesto, la varilla da sus mismas vueltas: " + f(con, 1) + " de " + f(dedo, 1) + " rad"); ok(R.angulo - a0 - con < 1.6, "al soltar avanza menos de un cuarto de vuelta: " + f(R.angulo - a0 - con, 1) + " rad"); ok(brinco < 12 * MS / 1000 * 0.012 + 4e-4, "la punta no brinca: a lo más " + f(brinco * 1000) + " mm por cuadro"); ok(quieta > 150 && quieta < 1200, "al soltar se detiene sola, no de golpe: " + f(quieta, 0) + " ms"); }
{ const M = conSal(), R = crearRevolver({ mundo: M, vaso: "vaso", queda: () => solida(M) }); let max = 0; gira(R, M, 2, 40, () => { max = Math.max(max, R.giro); }); ok(max <= 12.001, "un dedo muy rápido no pasa del tope: " + f(max, 1) + " rad/s"); ok(R.veces === 15, "mientras revuelve y queda sal, el tiempo corre ×15");
  let paro = 0; for (let i = 0; i < 120; i++) { R.paso(MS); M.cuadro(MS); if (!paro && R.veces === 1) paro = (i + 1) * MS; } ok(paro > 120 && paro < 320, "con el dedo quieto, el tiempo vuelve a ser normal a los " + f(paro, 0) + " ms"); ok(R.giro === 0, "y la varilla ya no gira"); }
{ const M = conSal(), R = crearRevolver({ mundo: M, vaso: "vaso", queda: () => solida(M) }); const w = []; gira(R, M, 1.5, -8, () => w.push(R.giro)); ok(R.angulo < 0.6 - 9 && w.every((x) => x >= 0), "hacia el otro lado también gira, y Ollin recibe un número positivo"); }
{ const M = conSal(), R = crearRevolver({ mundo: M, vaso: "vaso", queda: () => solida(M) }); R.toma(0.02, 0); let max = 0; for (let i = 0; i < 60; i++) { R.mueve(i % 2 ? 0.03 : -0.03, i % 3 ? 0.02 : -0.02); R.paso(MS); max = Math.max(max, R.giro); } ok(max < 6, "temblar el dedo en el centro no la pone a dar vueltas: " + f(max, 1) + " rad/s"); }
{ const M = conSal(); let s = 0; const R = crearRevolver({ mundo: M, vaso: "vaso", queda: () => solida(M) }); let a = 0; const marcas = []; while (solida(M) > 0.001 && s < 60) { a = gira(R, M, 0.5, 9, undefined, 0.6, a); s += 0.5; if (s % 2 === 0) marcas.push(f(solida(M), 2)); } console.log("      gramos que se ven cada 2 s de dedo:", marcas.join(" · ")); R.suelta(); for (let i = 0; i < 60; i++) { R.paso(MS); M.cuadro(MS); }
  const c = cont(M, "vaso"); ok(s < 20, "8 g se dejan de ver en " + f(s, 1) + " s de dedo (a ×15, " + f(s * 15, 0) + " s del mundo)"); ok(Math.abs(sal(M, "vaso") - 8) < 1e-6, "y los 8 g siguen en el vaso: " + f(sal(M, "vaso"), 6)); ok(R.veces === 1, "sin sal que ver, el tiempo ya no corre rápido"); console.log("      quedan sin disolver", f(c.solido_g?.sal || 0, 3), "g"); }
{ const M = conSal(), R = crearRevolver({ mundo: M, vaso: "vaso", queda: () => solida(M) }); R.boton(); let t = 0, max = 0; while (R.revuelve || R.giro > 0) { R.paso(MS); M.cuadro(MS); t += MS; max = Math.max(max, R.giro); if (t > 9000) break; } ok(t > 1600 && t < 3200 && max > 10, "el botón da vueltas y se detiene solo: " + f(t / 1000, 1) + " s, " + f(max, 1) + " rad/s"); }
console.log(mal ? mal + " MAL" : "TODO BIEN"); process.exit(mal ? 1 : 0);
