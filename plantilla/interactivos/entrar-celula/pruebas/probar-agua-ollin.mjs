// El agua de «Entrar a la célula» con Ollin, contra el cálculo de antes (osmosis.js): el viaje debe durar y verse igual. En node, sin turno.
//   node plantilla/interactivos/entrar-celula/pruebas/probar-agua-ollin.mjs
import { crearAgua, RAPIDO, SITIO_MM } from "../agua-ollin.js";
import { crearCelula, pasoCelula, crearPorta, echarGota, pasoPorta, concentracionEn, PARAM } from "../../sub-celula-vegetal/comun/osmosis.js";
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const dt = 1 / 60;
function vieja() {
  const cel = crearCelula(), porta = crearPorta();
  return { get V() { return cel.V; }, gota(/** @type {boolean} */ sal) { porta.papel.puesto = true; porta.papel.mojado = 0; porta.charco = 0; for (let i = 0; i < 4; i++) echarGota(porta, sal ? PARAM.cSal : PARAM.cLlave); },
    paso() { for (let i = 0; i < 4; i++) { const h = (dt * RAPIDO) / 4; pasoPorta(porta, h); pasoCelula(cel, concentracionEn(porta, SITIO_MM), h); } } };
}
const corre = (/** @type {any} */ x, /** @type {(v: number) => boolean} */ si, max = 60) => { const V = []; let t = 0; while (t < max && !si(x.V)) { x.paso(dt); t += dt; V.push(x.V); } return { t, V }; };
const A = vieja(), B = crearAgua(); A.gota(true); B.gota(true);
const a = corre(A, (v) => v < 0.44), b = corre(B, (v) => v < 0.44); let peor = 0; for (let i = 0; i < Math.min(a.V.length, b.V.length); i++) peor = Math.max(peor, Math.abs(a.V[i] - b.V[i]));
ok(b.t < 60 && Math.abs(a.t - b.t) < 0.15, `con una gota de agua con sal se encoge en ${b.t.toFixed(1)} s (antes, ${a.t.toFixed(1)} s)`);
ok(peor < 0.01, `y en todo el camino va igual (diferencia máxima ${peor.toFixed(4)})`);
let salto = 0; for (let i = 1; i < b.V.length; i++) salto = Math.max(salto, Math.abs(b.V[i] - b.V[i - 1])); ok(salto < 0.004, `sin saltitos entre cuadros (el mayor, ${salto.toFixed(4)})`);
console.log(`     al encogerse queda en la orilla: ${B.ver().charco_ul.toFixed(1)} µL`);
A.gota(false); B.gota(false);                                       // lo más pronto que se puede: apenas se encogió
const c = corre(A, (v) => v > 0.995), d = corre(B, (v) => v > 0.995);
ok(d.t < 60 && Math.abs(c.t - d.t) < 1, `una de agua sola la vuelve a llenar en ${d.t.toFixed(1)} s (antes, ${c.t.toFixed(1)} s)`);
for (let i = 0; i < 600; i++) B.paso(dt); ok(B.salado < 0.05, `y el agua con sal se fue de su lado (queda ${(B.salado * 100).toFixed(1)} %)`);
{ const x = crearAgua(), y = crearAgua(); x.gota(true); y.gota(true); for (let i = 0; i < 300; i++) x.paso(dt); for (let i = 0; i < 75; i++) y.paso(4 * dt); ok(Math.abs(x.V - y.V) < 0.002, "a 60 y a 15 cuadros por segundo da lo mismo"); }
{ const x = crearAgua({ V: 0.43, sal: true }); ok(Math.abs(x.V - 0.43) < 1e-9 && x.salado === 1, "se puede empezar encogida (capturas)"); }
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
