// Ollin · módulo de acidez (kit/ollin/acidez.js) contra quimica.js, el cálculo que ya usaba la práctica del pH. En node, sin navegador ni turno.
//   node probar-ollin-acidez.mjs
// Tolerancia: 0.03 de pH. No da idéntico a propósito: quimica.js usa los pKa 6.35 y 10.33 y el módulo las Ka de la tabla con fuente
// (4.3 × 10⁻⁷ y 4.7 × 10⁻¹¹, que son 6.37 y 10.33). La tira lee enteros: 0.03 no cambia ningún campo.
import { readFileSync } from "node:fs";
import { crearMundo } from "../../../interactivos/kit/ollin/nucleo.js";
import { acidez } from "../../../interactivos/kit/ollin/acidez.js";
import { crearQuimica, phDeTira } from "../../../interactivos/ph/quimica.js";
import datos from "../../../interactivos/kit/ollin/datos/acidez.json" with { type: "json" };
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { if (!c) { mal++; console.log("  MAL", t); } else console.log("  ok ", t); };
const lanza = (/** @type {() => void} */ fn, /** @type {RegExp} */ re) => { try { fn(); } catch (e) { return re.test(/** @type {any} */ (e).message); } return false; };
const mundo = (id = ["a"]) => { const M = crearMundo({ modulos: [acidez], calibracion: {}, semilla: 1, depurar: true }); for (const x of id) M.mezcla(x, {}); return M; };
const lista = JSON.parse(readFileSync(new URL("../../../datos-instrumentos/sustancias.json", import.meta.url), "utf8")).sustancias, S = Object.fromEntries(lista.map((/** @type {any} */ x) => [x.id, x])), Q = crearQuimica(S), TOL = 0.03;
const IDS = Object.keys(datos.sustancias), GOTA = 0.05, f3 = (/** @type {number} */ x) => x.toFixed(3);

console.log("1. La tabla dice lo mismo que sustancias.json");
for (const id of IDS) { const x = /** @type {any} */ (datos.sustancias)[id]; ok(x.ph.valor === S[id].ph && x.concentracion_mol_L.valor === Math.abs(S[id].acido_neto_mol_L ?? 0), `${id}: pH ${x.ph.valor}, ${x.concentracion_mol_L.valor} mol/L`); }

console.log("2. Cada sustancia sola, y los casos límite");
for (const id of IDS) { const M = mundo(); M.mezcla("a", { [`${id}_mL`]: 20 }); M.darPasos(1); const p = M.ver("a").ph, q = Q.mezcla({ [id]: 20 }).ph(); ok(Math.abs(p - q) < TOL && phDeTira(p) === phDeTira(q), `${id}: ${f3(p)} (quimica.js, ${f3(q)})`); }
{ const M = mundo(); M.darPasos(1); ok(M.ver("a").ph === null && M.ver("a").volumen_mL === 0, "vacío: sin pH"); M.mezcla("a", { agua_mL: 1 }); M.darPasos(1); ok(Math.abs(M.ver("a").ph - 7) < 1e-6, `agua sola: ${M.ver("a").ph.toFixed(6)}`); M.tirar("a"); M.darPasos(1); ok(M.ver("a").ph === null, "vaciado: otra vez sin pH"); }

console.log("3. La práctica: 10 gotas de vinagre y bicarbonato de a una, hasta pasar de 7");
{
  const M = mundo(["vaso"]), m = Q.mezcla({ vinagre: 10 * GOTA }); M.mezcla("vaso", { vinagre_mL: 10 * GOTA }); M.darPasos(1);
  let peor = 0, distintos = 0, n7 = 0, q7 = 0, burb = false;
  for (let g = 1; g <= 60; g++) {
    M.mezcla("vaso", { bicarbonato_mL: GOTA }); m.agregar("bicarbonato", GOTA);
    for (let k = 0; k < 20; k++) { M.darPasos(1); m.paso(0.05); const d = Math.abs(M.ver("vaso").ph - m.ph()); if (d > peor) peor = d; burb ||= M.ver("vaso").burbujas_mol_s > 0; }
    const a = phDeTira(M.ver("vaso").ph), b = phDeTira(m.ph()); if (a !== b) distintos++; if (a === 7 && !n7) n7 = g; if (b === 7 && !q7) q7 = g;
  }
  ok(peor < TOL, `en 60 gotas, la diferencia más grande es ${f3(peor)} de pH`); ok(distintos <= 1 && Math.abs(n7 - q7) <= 1, `la tira marca 7 a las ${n7} gotas (quimica.js, ${q7}); leen distinto en ${distintos} de 60`); ok(burb, "burbujea");
}
console.log("4. Mezclas al azar de las cinco, con el CO₂ saliendo");
{
  let r = 12345, peor = 0; const azar = () => (r = (r * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 200; k++) { const M = mundo(), c = /** @type {Record<string, number>} */ ({}), q = /** @type {Record<string, number>} */ ({}); for (const id of IDS) if (azar() < 0.6) { const v = azar() * 5; c[`${id}_mL`] = v; q[id] = v; } if (!Object.keys(c).length) continue; M.mezcla("a", c); const m = Q.mezcla(q); for (let j = 0; j < 30; j++) { M.darPasos(1); m.paso(0.05); } peor = Math.max(peor, Math.abs(M.ver("a").ph - m.ph())); }
  ok(peor < TOL, `en 200 mezclas, la diferencia más grande es ${f3(peor)} de pH`);
}
console.log("5. Lo que se conserva: volumen, sodio y carbono, al pasar gotas, vaciar y burbujear");
{
  const M = mundo(["frasco", "vaso", "tira"]); M.mezcla("frasco", { bicarbonato_mL: 20 }); M.mezcla("vaso", { vinagre_mL: 0.5 }); M.darPasos(1);
  const C = datos.sustancias.bicarbonato.concentracion_mol_L.valor * 1e-3, Cj = datos.sustancias.agua_jabonosa.concentracion_mol_L.valor * 1e-3, todos = ["frasco", "vaso", "tira"];
  const suma = (/** @type {(v: any) => number} */ f) => todos.reduce((a, id) => a + f(M.ver(id)), 0), na = (/** @type {any} */ v) => C * v.mL.bicarbonato + Cj * v.mL.agua_jabonosa; const v0 = suma((v) => v.volumen_mL), n0 = suma(na), c0 = suma((v) => v.carbono_mol); let gas = 0;
  for (let g = 0; g < 30; g++) { M.pasar("frasco", "vaso", { mL: GOTA }); for (let k = 0; k < 10; k++) { M.darPasos(1); gas += suma((v) => v.burbujas_mol_s) * 0.05; } if (g === 20) M.pasar("vaso", "tira", { mL: GOTA }); }
  const cerca = (/** @type {number} */ a, /** @type {number} */ b) => Math.abs(a - b) <= 1e-12 * Math.max(1, Math.abs(b)); ok(cerca(suma((v) => v.volumen_mL), v0), `volumen: ${v0} mL`); ok(cerca(suma(na), n0), "sodio"); ok(gas > 0 && cerca(suma((v) => v.carbono_mol) + gas, c0), `carbono, con los ${(gas * 1e6).toFixed(1)} µmol que salieron como CO₂`);
  M.tirar("vaso", { mL: 0.2 }); M.tirar("tira"); M.pasar("vaso", "tira", { mL: 99 }); M.darPasos(5); ok(M.ver("vaso").volumen_mL === 0 && M.ver("vaso").carbono_mol === 0 && M.ver("tira").volumen_mL > 1, "pedir más de lo que hay pasa lo que hay, y no queda nada negativo");
  ok(M.auditar().every((/** @type {any} */ l) => Math.abs(l.error) <= 1e-12 * Math.max(1e-9, l.escala)), "los libros de Ollin cuadran"); ok(M.fallas === 0 && M.descartes === 0, "ningún paso se descartó");
}
console.log("6. Burbujea una vez, guarda y repite, y los errores dicen qué pasó");
{
  const corre = () => { const M = mundo(["vaso"]), ev = /** @type {string[]} */ ([]); for (const n of ["burbujea", "deja_de_burbujear"]) M.cuando(n, "vaso", () => ev.push(n)); M.mezcla("vaso", { vinagre_mL: 1, bicarbonato_mL: 4 }); M.darPasos(400); return { M, ev }; }, A = corre(), B = corre();
  ok(A.ev.join() === "burbujea,deja_de_burbujear", `avisa una vez cada cosa: ${A.ev.join(", ")}`); ok(A.M.huella() === B.M.huella(), "dos veces lo mismo da la misma huella");
  const g = A.M.guardar(); A.M.mezcla("vaso", { limon_mL: 1 }); A.M.darPasos(50); const h = A.M.huella(); A.M.cargar(g); A.M.mezcla("vaso", { limon_mL: 1 }); A.M.darPasos(50); ok(A.M.huella() === h, "guardar, cargar y repetir da el mismo estado");
  ok(lanza(() => A.M.mezcla("vaso", { sal_mL: 1 }), /no entiende «sal_mL»/) && lanza(() => A.M.mezcla("vaso", { agua_mL: -1 }), /0 en adelante/) && lanza(() => A.M.pasar("vaso", "vaso", { mL: 1 }), /distintos/), "sustancia que no está, mL negativos y pasar a sí mismo: dicen por qué");
}
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
