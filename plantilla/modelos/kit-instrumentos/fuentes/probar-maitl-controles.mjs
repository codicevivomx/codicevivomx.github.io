// Maitl · controles (kit/maitl-controles.js): regresión de fricción, muescas, topes, seguro y rosca, y un «mono» de
// miles de gestos al azar con números raros. En node, sin navegador ni semáforo: es solo la lógica.
// uso: node probar-maitl-controles.mjs [gestos del mono = 60000] [semilla = 20261221]
import { crearControles, limitarVibracion, VIBRA } from "../../../interactivos/kit/maitl-controles.js";
import { leerTacto } from "../../../interactivos/kit/tacto.js";
import { readFileSync } from "node:fs";
let mal = 0;
const ok = (c, t) => { if (!c) { mal++; console.log("  MAL", t); } else console.log("  ok ", t); };
const cerca = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol;
const DECL = [
  { id: "llave", tipo: "giro", min: 0, max: 90, topes: "duros", muescas: { cada: 15 }, friccion: 0.8 },
  { id: "micro", tipo: "giro", min: -10, max: 10, topes: "duros", friccion: 1 },
  { id: "rueda", tipo: "giro", topes: "sin", friccion: 0 },
  { id: "revolver", tipo: "giro", topes: "sin", muescas: { cada: 1 }, friccion: 1 },
  { id: "pinza", tipo: "palanca", min: 0, max: 1, topes: "blandos", friccion: 0 },
  { id: "tornillo", tipo: "giro", min: 0, max: 720, topes: "duros", friccion: 1, rosca: { paso_mm: 1 } },
  { id: "nuez", tipo: "desliza", min: 0, max: 0.2, topes: "duros", friccion: 1, seguro: "tornillo" },
  { id: "pesas", tipo: "desliza", min: 0, max: 100, topes: "duros", muescas: { en: [0, 10, 50, 100] }, friccion: 1 },
];
function mesa() {
  const ev = [];
  const C = crearControles(DECL, { alTope: (id, l) => ev.push(["tope", id, l]), alDejarTope: (id, l) => ev.push(["dejar", id, l]), alMuesca: (id, p) => ev.push(["muesca", id, p]),
    alForzado: (id, l) => ev.push(["forzado", id, l]), alTrabado: (id, s) => ev.push(["trabado", id, s]) });
  return { C, ev };
}
const correr = (C, s = 2, dt = 1 / 60) => { for (let t = 0; t < s - 1e-9; t += dt) C.paso(dt); };
// arrastra el control `total` unidades en `s` segundos a `fps` cuadros
function arrastrar(C, id, total, s = 0.5, fps = 60) { const n = Math.max(1, Math.round(s * fps)); C.tomar(id); for (let i = 0; i < n; i++) { C.empujar(id, total / n); C.paso(1 / fps); } }
const cuenta = (ev, que, id) => ev.filter((e) => e[0] === que && e[1] === id);

console.log("== 1 · fricción");
{ const { C } = mesa();
  arrastrar(C, "micro", 4, 0.2); const v = C.valor("micro"); C.soltar("micro"); correr(C, 1);
  ok(cerca(v, 4) && cerca(C.valor("micro"), 4), `fricción 1: no avanza después de soltarlo (${C.valor("micro")})`);
  const fin = [];
  for (const fps of [30, 60, 120]) { const { C: D } = mesa(); arrastrar(D, "rueda", 30, 0.5, fps); D.soltar("rueda"); const al = D.valor("rueda"); correr(D, 6, 1 / fps); fin.push([al, D.valor("rueda"), D.estado("rueda").rapidez]); }
  ok(fin.every((f) => f[1] > f[0] + 10), `fricción 0: sigue girando al soltarlo (${fin.map((f) => (f[1] - f[0]).toFixed(1)).join(", ")} más)`);
  ok(fin.every((f) => f[2] === 0), "y se frena solo");
  ok(Math.abs(fin[0][1] - fin[2][1]) < 0.02 * (fin[2][1] - fin[2][0]), `da lo mismo a 30 que a 120 cuadros (${fin[0][1].toFixed(2)} y ${fin[2][1].toFixed(2)})`);
  const { C: E } = mesa(); arrastrar(E, "llave", 40, 0.3); E.soltar("llave"); const a = E.valor("llave"); correr(E, 3);
  ok(E.valor("llave") - a < 8, `fricción 0.8: casi no avanza al soltarlo (${(E.valor("llave") - a).toFixed(2)}°)`);
}

console.log("== 2 · muescas");
{ let { C, ev } = mesa();
  arrastrar(C, "revolver", 3, 3);
  ok(JSON.stringify(cuenta(ev, "muesca", "revolver").map((e) => e[2])) === "[1,2,3]", `despacio: un clic por objetivo (${cuenta(ev, "muesca", "revolver").map((e) => e[2])})`);
  ({ C, ev } = mesa()); C.tomar("revolver"); C.empujar("revolver", 3); C.paso(1 / 60);
  ok(JSON.stringify(cuenta(ev, "muesca", "revolver").map((e) => e[2])) === "[1,2,3]", `de un jalón: también uno por objetivo (${cuenta(ev, "muesca", "revolver").map((e) => e[2])})`);
  ({ C, ev } = mesa()); arrastrar(C, "revolver", -2, 0.1);
  ok(JSON.stringify(cuenta(ev, "muesca", "revolver").map((e) => e[2])) === "[-1,-2]", `hacia atrás igual (${cuenta(ev, "muesca", "revolver").map((e) => e[2])})`);
  ({ C, ev } = mesa()); C.tomar("revolver"); C.empujar("revolver", 0.15); const pegado = C.valor("revolver"); C.empujar("revolver", 0.2);
  ok(pegado === 0 && C.valor("revolver") > 0 && C.valor("revolver") < 0.35, `cerca de la muesca el valor se queda pegado y luego cede (${pegado} → ${C.valor("revolver").toFixed(3)})`);
  for (let i = 0; i < 40; i++) C.empujar("revolver", i % 2 ? 0.1 : -0.1);
  ok(cuenta(ev, "muesca", "revolver").length === 0, "temblar junto a una muesca no repite el clic");
  C.empujar("revolver", 0.05); C.soltar("revolver"); correr(C, 1);
  ok(C.valor("revolver") === 0 && cuenta(ev, "muesca", "revolver").length === 0, "soltado antes de la mitad, la muesca lo regresa sin clic");
  C.tomar("revolver"); C.empujar("revolver", 0.62); C.soltar("revolver"); correr(C, 1);
  ok(C.valor("revolver") === 1 && cuenta(ev, "muesca", "revolver").length === 1, `soltado pasada la mitad, cae en la siguiente con un clic (${C.valor("revolver")})`);
  ({ C, ev } = mesa()); arrastrar(C, "pesas", 100, 1);
  ok(JSON.stringify(cuenta(ev, "muesca", "pesas").map((e) => e[2])) === "[10,50,100]", `muescas en lista (${cuenta(ev, "muesca", "pesas").map((e) => e[2])})`);
  ({ C, ev } = mesa()); C.tomar("pesas"); C.empujar("pesas", 22); C.soltar("pesas"); correr(C, 1);
  ok(C.valor("pesas") === 10, `en lista, soltado entre dos cae en la más cercana (${C.valor("pesas")})`);
}

console.log("== 2b · muesca con alcance (pedido de E: el ojo de la probeta, de −12 a 30)");
{
  const ojo = (alcance) => { const ev = [], C = crearControles([{ id: "ojo", tipo: "desliza", min: -12, max: 30, topes: "duros", friccion: 1, muescas: { en: [0], ...(alcance ? { alcance } : {}) } }], { alMuesca: (id, p) => ev.push(p) }); return { C, ev }; }, suelta = (C, v) => { C.poner("ojo", v); C.tomar("ojo"); C.soltar("ojo"); correr(C, 2); return C.valor("ojo"); };
  ok(suelta(ojo().C, 26) === 0, "sin alcance, lo jala desde lejos, como siempre"); const { C, ev } = ojo(3); ok(suelta(C, 26) === 26 && Math.abs(suelta(C, 3.2) - 3.2) < 1e-9 && suelta(C, -8) === -8, "con alcance 3, lejos se queda donde lo dejaron"); ok(suelta(C, 2.5) === 0 && suelta(C, -2.5) === 0, "y a menos de 3 encaja");
  C.poner("ojo", 10); ev.length = 0; C.tomar("ojo"); let antes = C.valor("ojo"), salto = 0; for (let i = 0; i < 200; i++) { C.empujar("ojo", -0.1); C.paso(1 / 60); salto = Math.max(salto, Math.abs(C.valor("ojo") - antes)); antes = C.valor("ojo"); } ok(ev.join() === "0" && salto < 0.25, `al pasar da un solo clic y no brinca (${salto.toFixed(2)})`);
}
console.log("== 3 · topes");
{ let { C, ev } = mesa();
  arrastrar(C, "micro", 14, 0.4);
  ok(C.valor("micro") === 10, `tope duro: el valor se frena (${C.valor("micro")})`);
  ok(cuenta(ev, "tope", "micro").length === 1, `un solo aviso de tope por llegada (${cuenta(ev, "tope", "micro").length})`);
  ok(cuenta(ev, "forzado", "micro").length === 0, "empujar poco contra el tope no es forzar");
  const cede = C.estado("micro").cede; ok(cede > 0 && cede <= 1, `el control cede contra el tope (${cede.toFixed(2)})`);
  for (let i = 0; i < 30; i++) { C.empujar("micro", 0.5); C.paso(1 / 60); }
  ok(cuenta(ev, "tope", "micro").length === 1 && cuenta(ev, "forzado", "micro").length === 1, "seguir empujando: ningún tope más y un solo «forzado»");
  ok(C.estado("micro").cede <= 1, "cede sin pasarse");
  C.soltar("micro"); correr(C, 1); ok(C.estado("micro").cede === 0 && C.valor("micro") === 10, "al soltarlo regresa de ceder y se queda en el tope");
  C.tomar("micro"); C.empujar("micro", -0.05); ok(cuenta(ev, "dejar", "micro").length === 0, "un temblor en el tope no lo deja");
  C.empujar("micro", -1); ok(cuenta(ev, "dejar", "micro").length === 1, "al alejarse deja el tope (un aviso)");
  C.empujar("micro", 3); ok(cuenta(ev, "tope", "micro").length === 2, "y al volver avisa otra vez");
  C.empujar("micro", -40); ok(C.valor("micro") === -10 && ev.at(-1)[0] === "tope" && ev.at(-1)[2] === -1, "el otro tope avisa con su lado");
  ({ C, ev } = mesa()); arrastrar(C, "rueda", 500, 0.2); ok(cuenta(ev, "tope", "rueda").length === 0 && cerca(C.valor("rueda"), 500), "«sin» topes: vuelta continua");
  ({ C, ev } = mesa()); C.tomar("pinza"); C.empujar("pinza", 5); const pasa = C.valor("pinza");
  ok(pasa > 1 && pasa <= 1.06 + 1e-9, `tope blando: pasa un poco (${pasa.toFixed(3)})`);
  C.soltar("pinza"); correr(C, 1); ok(C.valor("pinza") === 1, `y regresa al soltarlo (${C.valor("pinza")})`);
  ({ C, ev } = mesa()); arrastrar(C, "rueda", 30, 0.3); // la inercia también se frena en un tope
  const { C: F, ev: evF } = (() => { const ev2 = []; return { C: crearControles([{ id: "libre", tipo: "giro", min: 0, max: 10, topes: "duros", friccion: 0 }], { alTope: (id, l) => ev2.push(["tope", id, l]) }), ev: ev2 }; })();
  arrastrar(F, "libre", 8, 0.2); F.soltar("libre"); correr(F, 4);
  ok(F.valor("libre") === 10 && evF.length === 1 && F.estado("libre").rapidez === 0, "soltado con vuelo llega al tope, avisa una vez y se detiene");
}

console.log("== 4 · seguro y rosca");
{ const { C, ev } = mesa();
  arrastrar(C, "nuez", 0.05, 0.2); C.soltar("nuez"); ok(cerca(C.valor("nuez"), 0.05), "con el tornillo flojo la nuez se desliza");
  arrastrar(C, "tornillo", 800, 0.5); C.soltar("tornillo");
  ok(C.estado("nuez").trabado, "con el tornillo apretado la nuez queda trabada");
  C.tomar("nuez"); for (let i = 0; i < 10; i++) C.empujar("nuez", 0.01);
  ok(cerca(C.valor("nuez"), 0.05) && cuenta(ev, "trabado", "nuez").length === 1, "trabada no se mueve y avisa una vez por agarre");
  C.soltar("nuez"); arrastrar(C, "tornillo", -360, 0.3); C.soltar("tornillo");
  ok(cerca(C.estado("tornillo").avance_mm, 1), `rosca: una vuelta avanza su paso (${C.estado("tornillo").avance_mm} mm)`);
  arrastrar(C, "nuez", 0.02, 0.1); ok(cerca(C.valor("nuez"), 0.07), "al aflojar el tornillo la nuez vuelve a deslizar");
}

console.log("== 5 · poner (controles alternativos y reinicio)");
{ const { C, ev } = mesa();
  C.poner("llave", 36); ok(C.valor("llave") > 30 && C.valor("llave") < 36 && cuenta(ev, "muesca", "llave").length === 2, `poner mueve el mismo valor y cuenta sus muescas (${C.valor("llave").toFixed(2)})`);
  correr(C, 1); ok(C.valor("llave") === 30, `y en reposo cae en la muesca (${C.valor("llave")})`);
  C.poner("llave", 500); ok(C.valor("llave") === 90 && cuenta(ev, "tope", "llave").length === 1, "poner más allá del tope se queda en el tope y avisa");
  const n = ev.length; C.poner("llave", 0, { motivo: "reinicio" }); ok(C.valor("llave") === 0 && ev.length === n, "el reinicio no avisa nada");
  ok(C.poner("llave", NaN) === false && C.empujar("llave", Infinity) === false && C.tomar("no_existe") === false, "números que no sirven y controles que no existen se ignoran");
}

{ const { C, ev } = mesa();
  arrastrar(C, "micro", 8, 0.2); C.soltar("micro"); const n = ev.length;
  ok(C.limites("micro", -10, 5) && C.valor("micro") === 5 && ev.length === n, "limites(): si el tope nuevo deja fuera al control, lo recorre sin avisos");
  C.tomar("micro"); C.empujar("micro", 1); ok(C.valor("micro") === 5 && cuenta(ev, "tope", "micro").length === 1, "y el tope nuevo avisa al empujarlo");
  C.limites("micro", -10, 10); ok(cuenta(ev, "dejar", "micro").length === 1, "si el tope se aleja, el control lo deja");
  ok(C.limites("micro", 3, 1) === false && C.limites("rueda", 0, 1) === false, "límites al revés o en un control sin topes no se aceptan");
}

console.log("== 5b · vibración");
{ let t = 0; const v = []; const vib = limitarVibracion((ms) => v.push([t, ms]), () => t);
  for (t = 0; t < 2000; t += 5) vib(VIBRA.muesca);                // 400 muescas en 2 s
  const espacios = v.slice(1).map((p, i) => p[0] - v[i][0]);
  ok(VIBRA.tope === 18 && VIBRA.muesca === 6, "el catálogo: tope 18 ms, muesca 6 ms");
  ok(v.length <= 16 && v.length >= 14, `un giro rápido por muchas muescas no zumba: ${v.length} pulsos en 2 s (tope 8 por segundo)`);
  ok(Math.min(...espacios) >= 40, `al menos 40 ms entre pulsos (${Math.min(...espacios)})`);
}

console.log("== 6 · datos");
{ let e = ""; try { crearControles([{ id: "a", tipo: "giro", topes: "duros", friccion: 1 }]); } catch (x) { e = x.message; } ok(/min y max/.test(e), `un control con topes y sin límites detiene la carga (${e})`);
  e = ""; try { crearControles([{ id: "a", tipo: "giro", topes: "sin", friccion: 1, seguro: "b" }]); } catch (x) { e = x.message; } ok(/seguro/.test(e), "un seguro que no existe detiene la carga");
  const T = leerTacto(JSON.parse(readFileSync(new URL("../../../interactivos/microscopio-demo/tacto.json", import.meta.url), "utf8")));
  const C = crearControles(T.controles); ok(C.ids.length === Object.keys(T.controles).length && C.revisar().length === 0, `el tacto.json del microscopio arma sus ${C.ids.length} controles`);
}

console.log("== 7 · el mono");
{ const GESTOS = +(process.argv[2] || 60000), SEMILLA = +(process.argv[3] || 20261221);
  const corrida = (dts) => {
    let s = SEMILLA >>> 0; const azar = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const RAROS = [NaN, Infinity, -Infinity, 1e308, -1e308, 0, -0, 1e-320, undefined, null, "3"];
    const enTope = new Map(), fallas = []; let huella = 0, avisos = 0;
    const C = crearControles(DECL, {
      alTope: (id) => { avisos++; if (enTope.get(id)) fallas.push(`dos «tope» seguidos en ${id}`); enTope.set(id, true); },
      alDejarTope: (id) => { avisos++; if (!enTope.get(id)) fallas.push(`«dejar» sin «tope» en ${id}`); enTope.set(id, false); },
      alMuesca: () => { avisos++; }, alForzado: () => { avisos++; }, alTrabado: () => { avisos++; } });
    for (let g = 0; g < GESTOS && fallas.length < 5; g++) {
      const id = C.ids[Math.floor(azar() * C.ids.length)], k = DECL.find((d) => d.id === id), r = azar(), rango = k.topes === "sin" ? 4 : k.max - k.min;
      const num = azar() < 0.03 ? RAROS[Math.floor(azar() * RAROS.length)] : (azar() - 0.5) * rango * (azar() < 0.1 ? 40 : 0.3);
      if (r < 0.15) C.tomar(id); else if (r < 0.6) C.empujar(id, num); else if (r < 0.72) C.soltar(id); else if (r < 0.74 && k.topes !== "sin") C.limites(id, k.min - azar() * rango * 0.2, k.max + (azar() - 0.7) * rango * 0.3);
      else if (r < 0.78) { const reinicio = azar() < 0.2; if (C.poner(id, num, reinicio ? { motivo: "reinicio" } : {}) && reinicio) enTope.set(id, false); }
      else C.paso(azar() < 0.02 ? RAROS[Math.floor(azar() * RAROS.length)] : dts[Math.floor(azar() * dts.length)]);
      for (const m of C.revisar()) fallas.push(`gesto ${g}: ${m}`);
      const e = C.estado(id); huella = (Math.imul(huella, 31) + Math.round(e.valor * 1e6) + (e.tope + 2) * 7) | 0;
    }
    return { fallas, huella, avisos };
  };
  const t0 = performance.now(), a = corrida([1 / 30, 1 / 60, 1 / 120]), ms = performance.now() - t0, b = corrida([1 / 30, 1 / 60, 1 / 120]);
  ok(a.fallas.length === 0, `${GESTOS} gestos con números raros: nada se sale de sus topes, todo finito, avisos de tope en pareja${a.fallas.length ? " · " + a.fallas.slice(0, 3).join(" · ") : ""}`);
  ok(a.huella === b.huella && a.avisos === b.avisos, `la misma semilla da la misma huella (${a.huella}, ${a.avisos} avisos)`);
  ok(ms / GESTOS < 0.02, `costo por gesto ${(ms / GESTOS * 1000).toFixed(1)} µs (tope 20)`);
}
console.log(mal ? `${mal} MAL` : "TODO BIEN");
process.exit(mal ? 1 : 0);
