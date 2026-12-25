// Ollin · módulo de ósmosis (kit/ollin/osmosis.js), escrita por B, contra cuentas hechas aparte. En node, sin navegador ni turno.
// Solución exacta de dV/dt = k (n/V − c): con c > 0, t = [V₀ − V + (n/c) ln((n − c V₀)/(n − c V))] / (k c); el equilibrio es V = n/c.
//   node probar-ollin-osmosis.mjs
import { crearMundo } from "../../../interactivos/kit/ollin/nucleo.js";
import { osmosis } from "../../../interactivos/kit/ollin/osmosis.js";
import { crearCelula, pasoCelula, PARAM } from "../../../interactivos/sub-celula-vegetal/comun/osmosis.js";
let mal = 0; const ok = (c, t) => { if (!c) { mal++; console.log("  MAL", t); } else console.log("  ok ", t); };
const lanza = (fn, re) => { try { fn(); } catch (e) { return re.test(e.message); } return false; };
const mundo = () => crearMundo({ modulos: [osmosis], calibracion: {}, semilla: 1, depurar: true });
const tDe = (V, k, n, c) => (1 - V + (n / c) * Math.log((n - c) / (n - c * V))) / (k * c);

console.log("1. Contra la solución exacta (k = 0.09, n = 0.5, c = 1.2, V₀ = 1)");
{
  const M = mundo(); M.membrana("cel", { tipo: "cebolla", c_fuera: 1.2 }); M.darPasos(1);
  for (const s of [2, 5, 10, 20]) { while (M.t_s < s - 1e-9) M.darPasos(1); const V = M.ver("cel").volumen, t = tDe(V, 0.09, 0.5, 1.2); ok(Math.abs(t - M.t_s) < 0.01, `a ${s} s, V = ${V.toFixed(5)}; la fórmula pone ese volumen a ${t.toFixed(4)} s`); }
  M.darPasos(20 * 200); ok(Math.abs(M.ver("cel").volumen - 0.5 / 1.2) < 1e-4, `se detiene en n/c = ${(0.5 / 1.2).toFixed(4)}: ${M.ver("cel").volumen.toFixed(4)}`);
}
console.log("2. Lo que hace una célula de cebolla");
{
  const M = mundo(), ev = []; M.membrana("cel", { tipo: "cebolla", c_fuera: 0.05 }); for (const n of ["se_despega", "se_llena"]) M.cuando(n, "cel", () => ev.push(n));
  M.darPasos(200); ok(M.ver("cel").volumen === 1 && !M.ver("cel").despegada, "en agua de la llave sigue llena: la pared la detiene en 1");
  M.membrana("cel", { c_fuera: 1.2 }); M.darPasos(1); ok(M.ver("cel").sale, "con sal afuera, el agua sale"); M.darPasos(400); ok(M.ver("cel").despegada, `se despegó (V = ${M.ver("cel").volumen.toFixed(2)})`);
  const min = M.ver("cel").volumen_min; M.membrana("cel", { c_fuera: 0.05 }); M.darPasos(400); const v = M.ver("cel"); ok(v.recuperada && v.volumen === 1, "con agua de la llave se vuelve a llenar"); ok(Math.abs(v.volumen_min - min) < 0.01, "recuerda lo más encogida que estuvo");
  ok(ev.join() === "se_despega,se_llena", `avisa una vez cada cosa: ${ev.join(", ")}`);
}
console.log("3. Da lo mismo que comun/osmosis.js, el cálculo que ya usaba la pieza");
{
  const M = mundo(), C = crearCelula(); M.membrana("cel", { tipo: "cebolla", c_fuera: 1.2 }); M.darPasos(1); pasoCelula(C, 1.2, 0.05); let peor = 0;
  for (let i = 0; i < 600; i++) { const c = i < 300 ? 1.2 : PARAM.cLlave; M.membrana("cel", { c_fuera: c }); M.darPasos(1); for (let j = 0; j < 10; j++) pasoCelula(C, c, 0.005); peor = Math.max(peor, Math.abs(C.V - M.ver("cel").volumen)); }
  ok(peor < 0.004, `en 30 s, la diferencia más grande de volumen es ${peor.toFixed(5)}`);
}
console.log("4. La vacuola del paramecio");
{
  const late = (c, s) => { const M = mundo(); M.vacuola("vac", { tipo: "paramecio", c_fuera: c }); M.darPasos(s * 20); return M.ver("vac"); };
  const charco = late(0.2, 60), destilada = late(0, 60), sal = late(0.38, 120), igual = late(0.5, 60);
  ok(Math.abs(charco.periodo_s - 8.35) < 0.11, `en agua de charco, ${charco.periodo_s.toFixed(2)} s entre latidos (8 s de llenado + 0.35 de sístole)`);
  ok(destilada.periodo_s < charco.periodo_s && sal.periodo_s > charco.periodo_s, `en destilada late más seguido (${destilada.periodo_s.toFixed(1)} s) y con sal más espaciado (${sal.periodo_s.toFixed(1)} s)`);
  ok(igual.latidos === 0, "con los mismos solutos afuera no entra agua y no late");
}
console.log("5. Errores con nombre y determinismo");
{
  ok(lanza(() => { const M = mundo(); M.membrana("a", { tipo: "cebolla" }); M.darPasos(1); }, /a\.c_fuera/), "sin c_fuera dice qué falta");
  ok(lanza(() => { const M = mundo(); M.membrana("a", { tipo: "nopal", c_fuera: 1 }); M.darPasos(1); }, /nopal/), "un tipo que no está en la tabla");
  ok(lanza(() => { const M = mundo(); M.membrana("a", { tipo: "cebolla", c_fuera: 1 }); M.darPasos(1); M.membrana("a", { solutos: 2 }); M.darPasos(1); }, /solutos/), "los solutos no cambian a media práctica");
  ok(lanza(() => { const M = mundo(); M.membrana("a", { tipo: "cebolla", c_fuera: NaN }); M.darPasos(1); }, /c_fuera/), "un número que no es número");
  const corre = () => { const M = mundo(); M.membrana("a", { tipo: "cebolla", c_fuera: 1.2 }); M.vacuola("b", { tipo: "paramecio", c_fuera: 0.2, lleno: 0.4 }); M.darPasos(500); return M.huella(); };
  ok(corre() === corre(), "dos corridas iguales dan la misma huella");
}
console.log(mal ? `FALLAN ${mal}` : "TODO BIEN"); process.exit(mal ? 1 : 0);
