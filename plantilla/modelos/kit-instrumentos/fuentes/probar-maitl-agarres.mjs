// Maitl, etapa 4 (docs/maitl-tacto.md §9): agarres con su postura, tomar con herramienta y la mano que rodea el aire caliente.
// En node, sin navegador ni semáforo. Corre sobre los datos del ejemplo (interactivos/maitl/mesas/agarres.json).
// uso: node probar-maitl-agarres.mjs [gestos del mono = 30000] [semilla = 20261224]
import { readFileSync } from "node:fs";
import { crearAgarre } from "../../../interactivos/kit/maitl-nucleo.js";
import { leerTacto, paraAgarre, POSTURAS } from "../../../interactivos/kit/tacto.js";
const GESTOS = +(process.argv[2] || 30000), SEMILLA = +(process.argv[3] || 20261224);
let mal = 0;
const ok = (c, t) => { if (!c) { mal++; console.log("  MAL", t); } else console.log("  ok ", t); };
const cerca = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol;
const leer = (r) => JSON.parse(readFileSync(new URL(`../../../interactivos/${r}`, import.meta.url), "utf8"));
const DATOS = leer("maitl/mesas/agarres.json"), COL = { id: "aire", x: 0, y: 0.115, z: -0.04, radio: 0.035, alto: 0.2 };

function mesa({ caliente = true, prendida = true, cambio = (x) => x, extra = {} } = {}) {
  const T = leerTacto(cambio(structuredClone(DATOS))), A = paraAgarre(T), ev = [], E = { caliente, prendida };
  const N = crearAgarre({ objetos: A.objetos, inventario: A.inventario, obstaculos: () => A.obstaculos, mesa: { y: 0, valida: true, ...A.mesa }, limites: { x: [-0.3, 0.3], z: [-0.22, 0.24], yMax: 0.34 }, plano: () => 0.18,
    condiciones: { fria: () => !E.caliente || "caliente" }, desvios: () => (E.prendida ? [COL] : []),
    alTomar: (o, d) => ev.push(["tomar", o.id, d?.con ?? "mano"]), alPoner: (o, s) => ev.push(["poner", o.id, s?.id ?? "mesa"]), alCaer: (o, d) => ev.push(["caer", o.id, d.sup?.id ?? "mesa"]), alSoltar: (o) => ev.push(["soltar", o.id]),
    alNegar: (o, m) => ev.push(["negar", o.id, m]), alRodear: (o, c) => ev.push(["rodear", o.id, c.id]), alTocarMal: (o, z) => ev.push(["mal", o.id, z]), alApretar: (h, o) => ev.push(["apretar", h.id, o?.id ?? null]), ...extra });
  N.paso(1 / 60); return { N, ev, T, E };
}
const correr = (N, s = 2, dt = 1 / 60, ver = null) => { for (let t = 0; t < s; t += dt) { N.paso(dt); ver?.(); } };
const bien = (N, t) => { const r = N.revisar(); ok(r.length === 0, `${t}${r.length ? ` · ${r.join("; ")}` : ""}`); };
// cuánto se mete la mano en la columna (m; 0 o menos: está fuera)
const metida = (N) => { const p = N.puntoMano(); return !p || p.y <= COL.y + 1e-5 || p.y >= COL.y + COL.alto - 1e-5 ? -1 : COL.radio - Math.hypot(p.x - COL.x, p.z - COL.z); };
const con = (N, h, id) => { N.tomar(h); correr(N, 1); N.tomar(id); correr(N, 2.5); };

console.log("== 1 · los datos se revisan al cargar");
{
  const da = (f) => { try { const d = structuredClone(DATOS); f(d); leerTacto(d); return ""; } catch (e) { return e.message; } };
  ok(/postura debe ser/.test(da((d) => { d.objetos.capsula.agarres[0].postura = "garra"; })), "una postura que no existe no carga");
  ok(/no es una herramienta/.test(da((d) => { d.objetos.capsula.agarres[1].con = "tubo"; })), "tomar con algo que no es herramienta no carga");
  ok(/punta debe ser/.test(da((d) => { delete d.objetos.pinzas.herramienta.punta; })), "una herramienta sin punta no carga");
  let e = ""; try { mesa({ extra: { condiciones: {} } }); } catch (x) { e = x.message; } ok(/no dio condiciones.fria/.test(e), "si la página no contesta «fria», lo dice al abrir");
  const manos = leer("kit/datos/manos.json"), faltan = Object.entries(manos.modelos).flatMap(([k, m]) => POSTURAS.filter((p) => !m.posturas[p]).map((p) => `${k}: ${p}`)); ok(!faltan.length, `cada modelo de mano dibuja todas las posturas${faltan.length ? `: faltan ${faltan}` : ""}`);
}
console.log("== 2 · por dónde se toma y con qué");
{
  const { N, ev, E } = mesa();
  bien(N, "la mesa abre bien puesta");
  ok(!N.tomar("capsula") && ev.at(-1).join() === "negar,capsula,caliente", "caliente, con la mano no se toma y dice por qué");
  E.caliente = false; ok(N.tomar("capsula") && N.puntoMano().agarre === "borde" && N.puntoMano().postura === "pellizco", "ya fría, se toma del borde con pellizco");
  N.cancelar();
  ok(N.tomar("tubo", { punto: [-0.17, 0.015, 0] }) && ev.some((e) => e[0] === "mal" && e[2] === "fondo"), "tocar el fondo del tubo avisa, y se toma por la boca");
  ok(N.puntoMano().agarre === "boca", "la mano va a la boca del tubo");
}
console.log("== 3 · con herramienta");
{
  const { N, ev } = mesa({ prendida: false });
  N.tomar("pinzas"); correr(N, 1); ok(N.puntoMano().postura === "aros" && N.mano.con === null, "las pinzas se toman de los aros");
  ok(!N.tomar("tubo") && ev.at(-1).join() === "negar,tubo,no_con_esto", "con las pinzas de crisol no se toma el tubo");
  const a = N.objeto("pinzas"); N.tomar("capsula"); ok(N.mano.va?.id === "capsula" && N.mano.id === "pinzas", "tocar la cápsula manda las pinzas por ella");
  correr(N, 2.5);
  ok(N.mano.id === "capsula" && N.mano.con === "pinzas" && a.estado === "herramienta" && ev.at(-1).join() === "tomar,capsula,pinzas", "la prenden: la mano lleva las pinzas y las pinzas la cápsula");
  ok(cerca(a.cierre, 1) && N.puntoMano().objeto === "capsula" && N.puntoMano().postura === "aros", "las pinzas quedan apretadas y la mano sigue en los aros");
  const o = N.objeto("capsula"); correr(N, 1); ok(cerca(a.x - 0.1, o.x + 0.034, 1e-6) && cerca(a.y + 0.006, o.y + 0.024, 1e-6), "la punta queda justo en el borde");
  bien(N, "nada quedó encimado");
  N.llevar(-0.015, 0.11); correr(N, 1.5); N.altura(0); correr(N, 1.5);
  ok(ev.at(-1).join() === "poner,capsula,azulejo" && N.mano?.id === "pinzas" && !N.mano.con, "al dejarla en el azulejo, las pinzas siguen en la mano");
  correr(N, 1); ok(a.cierre === 0, "y se abren"); bien(N, "nada quedó encimado");
  N.tomar("capsula"); correr(N, 2.5); ok(N.mano.con === "pinzas", "se vuelve a tomar del azulejo");
  N.soltar(); correr(N, 1.5); ok(ev.some((e) => e[0] === "caer" && e[1] === "capsula") && N.mano?.id === "pinzas", "soltar en el aire suelta la cápsula, no las pinzas");
  N.soltar(); correr(N, 1.5); ok(!N.mano && ev.at(-1).slice(0, 2).join() === "caer,pinzas", "y el segundo soltar, las pinzas"); bien(N, "todo quedó en la mesa");
}
console.log("== 4 · apretar y abrir a mano");
{
  const { N, ev } = mesa({ prendida: false }); N.tomar("pinzas"); correr(N, 1);
  ok(!N.apretar() && ev.at(-1).join() === "apretar,pinzas,", "apretar en el aire no toma nada");
  const o = N.objeto("capsula"); N.llevar(o.x + 0.034 + 0.1 + 0.006, o.z + 0.004); correr(N, 1.2); N.altura(0.022); correr(N, 1.2);
  const h = N.objeto("pinzas"), x0 = h.x; ok(N.apretar() && N.mano.con === "pinzas", "con la punta a 7 mm del borde, la prende");
  let salto = 0, xa = h.x; correr(N, 0.6, 1 / 60, () => { salto = Math.max(salto, Math.abs(h.x - xa)); xa = h.x; }); ok(salto < 0.012 && Math.abs(h.x - x0) < 0.02, `las pinzas se acomodan sin brinco (${(salto * 1000).toFixed(1)} mm por cuadro)`);
  ok(N.abrir() && N.mano.id === "pinzas", "abrir la suelta"); correr(N, 1); bien(N, "nada quedó encimado");
}
console.log("== 5 · un tubo acostado, con la pinza");
{
  const { N } = mesa({ prendida: false }); N.tomar("tubo"); N.altura(0.2); correr(N, 1); N.llevar(-0.05, 0.03); correr(N, 1.2); N.soltar(); correr(N, 1.5);
  const t = N.objeto("tubo"); ok(t.tumbo.k === 1, "el tubo quedó acostado");
  con(N, "pinza_tubo", "tubo"); ok(N.mano?.con === "pinza_tubo" && t.tumbo.k === 0, "la pinza lo toma de la mesa y lo endereza"); bien(N, "nada quedó encimado");
  N.altura(0.22); correr(N, 1); N.llevar(-0.17, 0); correr(N, 1.5); N.altura(0); correr(N, 2); ok(t.sobre === "gradilla" && t.tumbo.k === 0, `y lo regresa a su hoyo, de pie (sobre ${t.sobre})`); bien(N, "nada quedó encimado");
}
console.log("== 6 · la mano rodea el aire caliente");
{
  for (const [nombre, z0, z1] of [["por en medio", -0.04, -0.04], ["por un lado", -0.03, -0.05], ["por el otro", -0.05, -0.03]]) {
    const { N, ev } = mesa({ caliente: false }); N.tomar("capsula"); N.altura(0.2); correr(N, 1); N.llevar(-0.15, z0 - 0.034); correr(N, 1.5);
    const o = N.objeto("capsula"); let peor = -1, larga = 0, xa = o.x, za = o.z, quieta = 0; N.llevar(0.15, z1 - 0.034);
    correr(N, 1.5, 1 / 60, () => { peor = Math.max(peor, metida(N)); const l = Math.hypot(o.x - xa, o.z - za); larga += l; if (l < 1e-5 && Math.abs(o.x - 0.15) > 0.01) quieta++; xa = o.x; za = o.z; });
    ok(peor <= 1e-6 && cerca(o.x, 0.15, 1e-3) && quieta < 3, `${nombre}: pasa al otro lado por la orilla, sin entrar (${(peor * 1000).toFixed(2)} mm) ni detenerse; anduvo ${(larga * 100).toFixed(1)} cm`);
    ok(ev.filter((e) => e[0] === "rodear").length === 1, "avisa una sola vez");
  }
  const { N, ev, E } = mesa({ caliente: false }); N.tomar("capsula"); N.altura(0.2); correr(N, 1); N.llevar(0, -0.074); let peor = -1; correr(N, 2, 1 / 60, () => { peor = Math.max(peor, metida(N)); });
  ok(peor <= 1e-6 && ev.some((e) => e[0] === "rodear"), "si el dedo se queda encima de la flama, la mano espera en la orilla");
  N.altura(0.34); correr(N, 1); N.llevar(0, -0.074); correr(N, 1); N.altura(0.15); peor = -1; correr(N, 2, 1 / 60, () => { peor = Math.max(peor, metida(N)); }); ok(peor <= 1e-6 && cerca(N.objeto("capsula").y, 0.15, 1e-3), "bajar desde arriba tampoco la mete: se aparta y baja");
  E.prendida = false; correr(N, 0.1); N.llevar(0, -0.074); correr(N, 1); E.prendida = true; correr(N, 1); ok(metida(N) <= 1e-6, "si se prende con la mano ahí, sale por lo más corto");
  const P = mesa(); con(P.N, "pinzas", "capsula"); P.N.altura(0.2); correr(P.N, 1); P.N.llevar(0, -0.04); peor = -1; correr(P.N, 2, 1 / 60, () => { peor = Math.max(peor, metida(P.N)); });
  const c = P.N.objeto("capsula"); ok(cerca(c.x, 0, 1e-3) && cerca(c.z, -0.04, 1e-3) && peor <= 0 && !P.ev.some((e) => e[0] === "rodear"), "con pinzas, la cápsula sí llega a la flama y la mano queda fuera"); bien(P.N, "nada quedó encimado");
}
console.log(`== 7 · mono: ${GESTOS} gestos al azar (semilla ${SEMILLA})`);
{
  const corre = () => {
    let s = SEMILLA >>> 0; const azar = () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const uno = (l) => l[Math.floor(azar() * l.length)], entre = (a, b) => a + azar() * (b - a);
    const { N, E, ev } = mesa(), IDS = DATOS.inventario.map((r) => r.id), fallas = []; let h = 0, tomadas = 0, puestas = 0, rodeos = 0, k = 0, g = "", fuera = true;
    const paso = (dt) => { N.paso(dt); const m = E.prendida ? metida(N) : -1; if (m > 1e-6 && fuera && fallas.length < 5) fallas.push(`gesto ${k} (${g}): la mano entró ${(m * 1000).toFixed(1)} mm al aire caliente`); fuera = m <= 1e-6; };
    for (; k < GESTOS && fallas.length < 5; k++) {
      g = uno(["tomar", "tomar", "herramienta", "herramienta", "por", "por", "por", "llevar", "llevar", "flama", "altura", "poner", "poner", "soltar", "pasos", "apretar", "abrir", "azulejo", "orilla", "cancelar", "reiniciar", "calor"]);
      try {
        if (g === "tomar") N.tomar(uno(IDS)); else if (g === "herramienta") { if (!N.mano) N.tomar(uno(["pinzas", "pinza_tubo"])); }
        else if (g === "por") { if (N.mano && !N.mano.con) N.tomar(N.mano.id === "pinzas" ? "capsula" : "tubo"); for (let i = 0; i < entre(5, 70); i++) paso(1 / 30); }
        else if (g === "llevar") N.llevar(entre(-0.3, 0.3), entre(-0.25, 0.25)); else if (g === "flama") { N.llevar(entre(-0.06, 0.06), entre(-0.1, 0.02)); for (let i = 0; i < 15; i++) paso(1 / 30); }
        else if (g === "altura") N.altura(entre(-0.05, 0.36)); else if (g === "poner") { N.altura(0); for (let i = 0; i < 40; i++) paso(1 / 30); }
        else if (g === "soltar") { N.soltar(); for (let i = 0; i < 10; i++) paso(1 / 30); } else if (g === "pasos") for (let i = 0; i < 20; i++) paso(entre(0.004, 0.05));
        else if (g === "apretar") N.apretar(); else if (g === "abrir") N.abrir();
        else if (g === "azulejo" && N.mano) { N.altura(0.2); N.llevar(-0.015, 0.11); for (let i = 0; i < 30; i++) paso(1 / 30); }
        else if (g === "orilla" && N.mano && azar() < 0.4) { N.altura(0.15); N.llevar(uno([-0.29, 0.29]), entre(-0.2, 0.2)); for (let i = 0; i < 25; i++) paso(1 / 30); N.soltar(); }
        else if (g === "cancelar" && azar() < 0.2) N.cancelar(); else if (g === "calor") { if (azar() < 0.5) E.caliente = !E.caliente; else { E.prendida = !E.prendida; fuera = false; } }
        else if (g === "reiniciar" && azar() < 0.05) { N.cancelar(); for (const r of DATOS.inventario) N.colocar(r.id, { x: r.casa[0], y: r.casa[1], z: r.casa[2], sobre: r.id === "tubo" ? "gradilla" : "mesa" }, { motivo: "reinicio" }); }
      } catch (e) { fallas.push(`gesto ${k} (${g}) tronó: ${e.stack.split("\n").slice(0, 3).join(" ")}`); }
      const r = N.revisar(); if (r.length) fallas.push(`gesto ${k} (${g}): ${r.slice(0, 3).join("; ")}`);
      for (const e of ev.splice(0)) { if (e[0] === "tomar" && e[2] !== "mano") tomadas++; if (e[0] === "poner") puestas++; if (e[0] === "rodear") rodeos++; }
      for (const o of N.objetos()) h = (Math.imul(h, 31) + Math.round(o.x * 1e6) + Math.round(o.y * 1e6) * 7 + Math.round(o.z * 1e6) * 13) | 0;
    }
    return { fallas, h, tomadas, puestas, rodeos };
  };
  const a = corre(), b = corre(); for (const f of a.fallas) console.log("    ·", f);
  console.log(`    con herramienta ${a.tomadas} · puestas ${a.puestas} · rodeos ${a.rodeos}`);
  ok(!a.fallas.length, "nada encimado, perdido ni aparecido, y la mano nunca entra al aire caliente");
  ok(a.tomadas > 50 && a.rodeos > 50, "el mono sí tomó con herramienta y sí pasó por la flama"); ok(a.h === b.h, "misma semilla, mismas posiciones (determinista)");
}
console.log("== 8 · costo");
{
  const { N } = mesa({ cambio: (d) => { d.fijos.push(...Array.from({ length: 30 }, (_, i) => ({ id: `f${i}`, en: [-0.22 + 0.028 * (i % 15), 0, i < 15 ? -0.14 : 0.16], forma: { tipo: "caja", ancho: 0.01, alto: 0.02, fondo: 0.008 } }))); return d; } }); con(N, "pinzas", "capsula"); N.altura(0.2);
  const tandas = []; for (let t = 0; t < 9; t++) { const t0 = performance.now(); for (let k = 0; k < 800; k++) { if (k % 40 === 0) N.llevar(0.15 * Math.sin(k + t), 0.1 * Math.cos(k * 1.7)); N.paso(1 / 60); } tandas.push((performance.now() - t0) / 800); }
  const ms = tandas.sort((x, y) => x - y)[4]; ok(ms < 0.1, `llevando con pinzas, un paso cuesta ${ms.toFixed(4)} ms (mediana de 9 tandas; tope 0.1)`);
}
console.log(mal ? `FALLARON ${mal}` : "TODO BIEN");
process.exit(mal ? 1 : 0);
