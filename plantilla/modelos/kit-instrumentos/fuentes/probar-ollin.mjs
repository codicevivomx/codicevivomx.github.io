// Ollin (kit/ollin): núcleo + módulo térmico contra las cuentas a mano de docs/motor.md §5, conservación, determinismo,
// cuarentena y un módulo de juguete (regla N5). En node, sin navegador ni semáforo.
// uso: node probar-ollin.mjs
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { crearMundo, DT_MS, INTERFAZ } from "../../../interactivos/kit/ollin/nucleo.js";
import { termico, BURBUJEO_G_S } from "../../../interactivos/kit/ollin/termico.js";
import { expPropia, lnPropia, potenciaPropia } from "../../../interactivos/kit/ollin/mates.js";
import { presionDeAltitud_Pa, ebullicionAgua_C } from "../../../interactivos/kit/ollin/ambiente.js";
import { FUENTES_LUGARES, LUGARES, LUGAR_POR_OMISION, ambienteDeLugar, lugaresParaElegir } from "../../../interactivos/kit/ollin/lugares.js";
import CAL from "../../../interactivos/kit/ollin/datos/calibracion.json" with { type: "json" };
import { PASOS_CON_ACCION, PASOS_PRACTICA, guionDePrueba, huellaDePractica, mesaDePrueba } from "../../../interactivos/ollin/practica.js";

const OLLIN = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos", "kit", "ollin");
let mal = 0;
const ok = (c, t) => { if (!c) { mal++; console.log("  MAL", t); } else console.log("  ok ", t); };
const cerca = (a, b, tol) => Math.abs(a - b) <= tol;
const f = (x, d = 2) => (typeof x === "number" ? x.toFixed(d) : String(x));
const lanza = (fn, re) => { try { fn(); } catch (e) { return re.test(e.message); } return false; };

// calibración para las cuentas a mano: sin pérdidas al aire, sin evaporar en frío, a 1 atm y con aire a 20 °C
function calib(q = {}) {
  const c = structuredClone(CAL);
  c.ambiente = { presion_kPa: 101.325, temperatura_C: 20, humedad: 0.4, corriente: 0, ...(q.ambiente || {}) };
  Object.assign(c.termico, { h_aire_W_m2K: 0, emisividad: 0, k_e_kg_s_m2_Pa: 0 }, q.termico || {});
  if (q.peligro) Object.assign(c.peligro, q.peligro);
  return c;
}
const mundo = (c = calib(), op = {}) => crearMundo({ modulos: [termico], calibracion: c, depurar: true, ...op });
const hasta = (M, cond, maxS = 3000) => { while (!cond() && M.t_s < maxS) M.darPasos(1); return M.t_s; };
const peor = (M) => Math.max(...M.auditar().map((a) => a.relativo));
const suma = (M, id, libro, motivos, desde) => M.balance(id, { desde }).filter((r) => r.libro === libro && motivos.includes(r.motivo)).reduce((s, r) => s + (r.a === id ? r.cantidad : -r.cantidad), 0);
const DT = DT_MS / 1000;

console.log("0. Funciones propias (exp, ln, potencia)");
{
  ok(cerca(expPropia(1), Math.E, 5e-16) && expPropia(0) === 1, `exp(1) = ${expPropia(1)}`);
  ok(lnPropia(1) === 0 && cerca(lnPropia(Math.E), 1, 2e-16), "ln(1) = 0 y ln(e) = 1");
  let p = 0; for (let x = -20; x <= 20; x += 0.37) p = Math.max(p, Math.abs(lnPropia(expPropia(x)) - x));
  ok(p < 1e-14, `ln(exp(x)) = x de −20 a 20 (peor ${p.toExponential(1)})`);
  ok(potenciaPropia(2, 10) === 1024 && cerca(potenciaPropia(0.9, 5.256), 0.9 ** 5.256, 1e-15), "potencia(2, 10) = 1024 y potencia(0.9, 5.256)");
  const usa = ["nucleo.js", "termico.js", "ambiente.js"].filter((a) => /Math\.(exp|log|log10|log2|pow|sin|cos|tan|expm1|log1p|cbrt|hypot)\(|\*\*/.test(readFileSync(join(OLLIN, a), "utf8").replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "")));
  ok(usa.length === 0, `el motor no usa Math.exp/log/pow ni ** (${usa.join(", ") || "ninguno"})`);
  const fisica = /temperatura|flama|agua|calor|ebull|termic|vapor/i.test(readFileSync(join(OLLIN, "nucleo.js"), "utf8").replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/"[^"\n]*"|`[^`]*`/g, ""));
  ok(!fisica, "regla N1: el código del núcleo no nombra ninguna física");
}

console.log("5.1 y 5.2 · 10 g de agua de 20 a 100 °C con 250 W, y hervir hasta secar");
{
  const M = mundo();
  M.objeto("tubo", { material: "vidrio", masa_g: 20, area_aire_cm2: 30, capacidad_mL: 25, area_mojada_cm2: 0 });
  M.poner("tubo", { agua_g: 10, temperatura_C: 20 }).fuente("tubo", { potencia_W: 250, al_contenido: true });
  const v = M.ver("tubo"), ev = [];
  M.cuando("hierve", "tubo", (e) => ev.push(e)); M.cuando("se_seca", "tubo", (e) => ev.push(e)); M.cuando("deja_de_hervir", "tubo", (e) => ev.push(e));
  ok(cerca(v.temperatura_liquido_C, 20, 1e-9) && cerca(v.liquido_g, 10, 1e-12), "empieza con 10 g a 20.0 °C");
  ok(cerca(v.ebullicion_C, 100, 0.01), `a 1 atm el agua hierve a ${f(v.ebullicion_C, 3)} °C (100.0)`);
  const t1 = hasta(M, () => { M.ver("tubo"); return v.evapora_g_s > 0; });
  const esperado = 0.010 * 4186 * (v.ebullicion_C - 20) / 250;
  ok(cerca(t1, 13.4, 0.05 + 0.0134) && cerca(t1, esperado, 0.05 + 0.0134), `rompe a hervir a los ${f(t1)} s (a mano: 13.4 s)`);
  M.darPasos(4); M.ver("tubo");
  ok(ev.length === 1 && ev[0].evento === "hierve" && cerca(ev[0].paso * DT, t1 + 0.15, 0.051), `evento «hierve» una sola vez, 0.2 s después (paso ${ev[0]?.paso})`);
  M.darPasos(Math.round((t1 + 45.1 - M.t_s) / DT)); M.ver("tubo");
  ok(cerca(v.liquido_g, 5, 0.012) && cerca(v.temperatura_liquido_C, v.ebullicion_C, 1e-9), `a los 45.1 s de hervor quedan ${f(v.liquido_g, 3)} g (5.00) y sigue en ${f(v.temperatura_liquido_C)} °C`);
  const t2 = hasta(M, () => { M.ver("tubo"); return v.seco; });
  ok(cerca(t2 - t1, 90.2, 0.1 + 0.09), `se seca tras ${f(t2 - t1)} s de hervor (a mano: 90.2 s); total ${f(t2)} s (103.6)`);
  ok(cerca(suma(M, "ambiente", "masa:agua", ["vapor", "residuo al secarse"]), 0.010, 1e-15), "los 10 g de agua están en el ambiente");
  ok(cerca(suma(M, "tubo:contenido", "energia", ["vapor"]) * -1, 0.010 * (4186 * 100 + 2256000), 30), `el vapor se llevó ${f(-suma(M, "tubo:contenido", "energia", ["vapor"]), 0)} J (calentar 3349 + evaporar 22 560 + lo que traía a 20 °C)`);
  M.darPasos(30);
  ok(ev.map((e) => e.evento).join() === "hierve,se_seca,deja_de_hervir", `eventos, uno por ocurrencia: ${ev.map((e) => e.evento).join(", ")}`);
  ok(peor(M) < 1e-9 && M.fallas === 0, `libros cuadran (${peor(M).toExponential(1)}) y sin fallas`);

  const M2 = mundo(calib({ termico: { h_pelicula_W_m2K: 1e5 } }));
  M2.objeto("tubo", { material: "vidrio", masa_g: 20, area_aire_cm2: 30, capacidad_mL: 25, area_mojada_cm2: 20 });
  M2.poner("tubo", { agua_g: 10, temperatura_C: 20 }).fuente("tubo", { potencia_W: 250, al_contenido: true });
  const v2 = M2.ver("tubo"), t3 = hasta(M2, () => { M2.ver("tubo"); return v2.evapora_g_s > 0; });
  ok(cerca(t3, 18.8, 0.15), `con el tubo de vidrio de 20 g: ${f(t3)} s (a mano: 18.8 s)`);
}

console.log("5.3 · sal que queda al evaporar una solución (50 g de agua + 10 g de sal)");
{
  const M = mundo();
  M.objeto("capsula", { material: "vidrio", masa_g: 85, area_aire_cm2: 60, capacidad_mL: 100, area_mojada_cm2: 0 });
  M.poner("capsula", { agua_g: 50, disuelto_g: { sal: 10 }, temperatura_C: 20 }).fuente("capsula", { potencia_W: 250, al_contenido: true });
  const v = M.ver("capsula"); let cris = -1; M.cuando("cristaliza", "capsula", () => { cris = M.ver("capsula").agua_g; });
  hasta(M, () => { M.ver("capsula"); return v.evapora_g_s > 0; });
  ok(cerca(v.temperatura_liquido_C, 103.3, 0.2), `con la sal disuelta rompe a hervir a ${f(v.temperatura_liquido_C)} °C (a mano: 103.3)`);
  hasta(M, () => cris >= 0);
  ok(cerca(cris, 27.8, 0.1), `el primer cristal sale con ${f(cris)} g de agua (a mano: 27.8)`);
  hasta(M, () => { M.ver("capsula"); return v.agua_g <= 15.0; });
  ok(cerca(v.cristales_g, 4.60, 0.01) && cerca(v.disuelto_g.sal, 5.40, 0.01), `con 15.0 g de agua: ${f(v.cristales_g, 3)} g de cristales (4.60) y ${f(v.disuelto_g.sal, 3)} g disueltos (5.40)`);
  let tmax = 0; hasta(M, () => { M.ver("capsula"); if (!v.seco && v.temperatura_liquido_C > tmax) tmax = v.temperatura_liquido_C; return v.seco; });
  M.fuente("capsula", { potencia_W: 0, al_contenido: true }); M.darPasos(2); M.ver("capsula");
  ok(tmax > 105, `saturada pasa de 105 °C antes de secarse (llegó a ${f(tmax)} °C)`);
  ok(cerca(v.solido_g.sal, 10, 1e-9) && v.disuelto_g.sal === 0 && v.liquido_g === 0, `seca: ${v.solido_g.sal.toFixed(9)} g de sal (10.00, ni un miligramo más ni menos)`);
  ok(cerca(suma(M, "ambiente", "masa:agua", ["vapor", "residuo al secarse"]), 0.050, 1e-13), "los 50.0 g de agua están en el ambiente");
  ok(peor(M) < 1e-9 && M.fallas === 0, `libros cuadran (${peor(M).toExponential(1)})`);
}

console.log("5.4 · etanol (10 g de 20 °C a secar)");
{
  const M = mundo();
  M.objeto("vaso", { material: "vidrio", masa_g: 50, area_aire_cm2: 60, capacidad_mL: 100, area_mojada_cm2: 0 });
  M.poner("vaso", { etanol_g: 10, temperatura_C: 20 }).fuente("vaso", { potencia_W: 250, al_contenido: true });
  const v = M.ver("vaso");
  ok(cerca(v.ebullicion_C, 78.3, 0.05), `el etanol hierve a ${f(v.ebullicion_C)} °C (78.3)`);
  const t1 = hasta(M, () => { M.ver("vaso"); return v.evapora_g_s > 0; }), t2 = hasta(M, () => { M.ver("vaso"); return v.seco; });
  ok(cerca(t1, 5.7, 0.06) && cerca(t2 - t1, 34.2, 0.1), `calentar ${f(t1)} s (5.7) y evaporar ${f(t2 - t1)} s (34.2)`);
  ok(cerca(90.2 / (t2 - t1), 2.64, 0.02), "se va 2.6 veces más rápido que la misma masa de agua");
}

console.log("5.5 · enfriamiento de Newton (τ = 240 s) y convergencia del método");
{
  const hacer = (dtMs) => {
    const M = mundo(calib(), { dtMs });
    // cobre de 100 g: C = 38.7 J/K; con h = 8 W/(m²·K), τ = 240 s pide 201.5625 cm²
    M.objeto("pesa", { material: "cobre", masa_g: 100, area_aire_cm2: 38.7 / 240 / 8 * 1e4, h_aire_W_m2K: 8, temperatura_C: 100 });
    return M;
  };
  const M = hacer(50), v = M.ver("pesa");
  M.darPasos(4800); M.ver("pesa");
  const exacto = 20 + 80 * Math.exp(-1);
  ok(cerca(v.temperatura_C, 49.4, 0.05) && cerca(v.temperatura_C, exacto, 0.005), `a los 240 s: ${f(v.temperatura_C, 4)} °C (a mano: 49.4; exacto ${f(exacto, 4)})`);
  const t = hasta(M, () => { M.ver("pesa"); return v.temperatura_C <= 40; });
  ok(cerca(t, 332.7, 0.15), `llega a 40 °C a los ${f(t)} s (a mano: 332.7)`);
  const err = [50, 25, 12.5].map((dt) => { const W = hacer(dt); W.darPasos(Math.round(240000 / dt)); return W.ver("pesa").temperatura_C - exacto; });
  ok(cerca(err[0] / err[1], 2, 0.1) && cerca(err[1] / err[2], 2, 0.1), `el error baja a la mitad con el paso a la mitad: ${err.map((e) => e.toFixed(5)).join(" · ")} °C`);
}

console.log("5.6 · ebullición según la presión");
{
  const eb = (amb) => { const M = mundo(calib({ ambiente: amb })); M.objeto("x", { material: "vidrio", masa_g: 1, area_aire_cm2: 1 }); return M.ver("ambiente"); };
  ok(cerca(eb({ presion_kPa: 101.325 }).ebullicion_agua_C, 100.0, 0.01), "a 1.01325 bar: 100.0 °C");
  ok(cerca(eb({ presion_kPa: 78 }).ebullicion_agua_C, 92.83, 0.02), `a 0.78 bar: ${f(eb({ presion_kPa: 78 }).ebullicion_agua_C)} °C (a mano: 92.8)`);
  const a = eb({ presion_kPa: undefined, altitud_m: 2240 });
  ok(cerca(a.ebullicion_agua_C, 92.57, 0.02) && cerca(a.presion_kPa, 77.24, 0.02), `a 2240 m: ${f(a.presion_kPa, 1)} kPa y ${f(a.ebullicion_agua_C, 1)} °C`);
  ok(cerca(presionDeAltitud_Pa(0), 101325, 100) && cerca(ebullicionAgua_C(101325), 100, 0.01), "nivel del mar: 101.3 kPa (la fórmula da 101.4) y 100.0 °C");
  ok(lanza(() => eb({ presion_kPa: undefined }), /falta la presión/), "sin presión ni altitud el mundo no se arma");
  ok(lanza(() => eb({ humedad: undefined }), /falta la humedad/), "sin humedad el mundo no se arma");
  ok(lanza(() => eb({ presion_kPa: 30 }), /fuera de lo que se simula/), "una presión fuera de rango no se arma");
  const M = mundo(); M.objeto("v", { material: "vidrio", masa_g: 50, area_aire_cm2: 60, capacidad_mL: 100, area_mojada_cm2: 0 }); M.poner("v", { agua_g: 20 });
  M.darPasos(1); M.ambiente({ altitud_m: 2240 }); M.darPasos(1);
  ok(cerca(M.ver("v").ebullicion_C, 92.57, 0.02) && cerca(M.estado().ambiente_ebullicion, 92.57, 0.02), "cambiar de lugar a media práctica cambia la ebullición del vaso (sin caso programado)");
}

console.log("Ambiente: el lugar por omisión y la tabla de lugares (sin internet)");
{
  const t = ambienteDeLugar();
  // a mano, con la fórmula de la NASA y Antoine del NIST: 2240 m → 77.24 kPa → 92.57 °C
  ok(LUGAR_POR_OMISION === "ciudad-de-mexico" && t.altitud_m === 2240 && cerca(t.ebullicion_C, 92.57, 0.02) && cerca(t.presion_kPa, 77.24, 0.02), `por omisión: ${t.nombre}, ${t.altitud_m} m → ${f(t.presion_kPa, 1)} kPa → ${f(t.ebullicion_C, 1)} °C`);
  ok(CAL.ambiente.lugar === LUGAR_POR_OMISION && CAL.ambiente.altitud_m === t.altitud_m, "la calibración por omisión del motor usa ese mismo lugar");
  const M = mundo(CAL); M.objeto("v", { material: "vidrio", masa_g: 50, area_aire_cm2: 60, capacidad_mL: 100, area_mojada_cm2: 0 }); M.poner("v", { agua_g: 20 }); M.fuente("v", { potencia_W: 250, al_contenido: true });
  hasta(M, () => M.ver("v").hierve);
  ok(cerca(M.ver("v").temperatura_liquido_C, 92.57, 0.02), `con la calibración por omisión el agua hierve a ${f(M.ver("v").temperatura_liquido_C)} °C`);
  // 18 dic · burbujeo (0–1, para el sonido): sale del vapor; más watts → hierve más fuerte; sin fuente vuelve a 0
  M.darPasos(40);
  const b1 = M.ver("v").burbujeo, g1 = M.ver("v").evapora_g_s;
  M.fuente("v", { potencia_W: 500, al_contenido: true }); M.darPasos(40);
  const b2 = M.ver("v").burbujeo;
  ok(b1 > 0 && b1 < 1 && cerca(b1, Math.min(1, g1 / BURBUJEO_G_S), 1e-9) && b2 > b1 * 1.5, `burbujeo: con 250 W ${f(b1, 2)}, con 500 W ${f(b2, 2)} (1 = ${BURBUJEO_G_S} g/s de vapor)`);
  M.fuente("v", { potencia_W: 0, al_contenido: true }); hasta(M, () => !M.ver("v").hierve);
  ok(M.ver("v").burbujeo === 0, "burbujeo: al dejar de hervir vuelve a 0");
  const ids = new Set(LUGARES.map((l) => l.id)), tipos = (x) => LUGARES.filter((l) => l.tipo === x).length;
  ok(ids.size === LUGARES.length && tipos("alcaldia") === 16 && tipos("capital") === 31 && tipos("ciudad") === 30 && tipos("entidad") === 1, `${LUGARES.length} lugares sin repetir: la Ciudad de México, 16 alcaldías, 31 capitales y 30 ciudades más`);
  ok(LUGARES.every((l) => ["entidad", "alcaldia", "capital", "ciudad"].includes(l.tipo)), "solo lugares públicos y generales: ninguna escuela ni colonia (el repositorio es público)");
  ok(LUGARES.every((l) => Number.isInteger(l.altitud_m) && l.altitud_m >= 0 && l.altitud_m <= 2800 && l.nombre && l.estado), "todas las altitudes son enteros de 0 a 2800 m (la más alta: Cuajimalpa, 2780 m)");
  ok(LUGARES.filter((l) => l.tipo === "alcaldia").every((l) => l.altitud_m >= l.altitud_min_m && l.altitud_m <= l.altitud_max_m), "la altitud de cada alcaldía cae dentro del intervalo que da INEGI para la demarcación");
  ok(lugaresParaElegir().length === 77 && lugaresParaElegir().every((l) => !l.verificar), "los lugares con «verificar» no se ofrecen (Puerto Vallarta)");
  ok(/INEGI/.test(FUENTES_LUGARES.altitud.nombre) && /Gobierno de la Ciudad de México/.test(FUENTES_LUGARES.altitud_ciudad.nombre) && /NASA/.test(FUENTES_LUGARES.presion.nombre) && /^https:/.test(FUENTES_LUGARES.presion.url), "la tabla trae sus fuentes (INEGI y el Gobierno de la Ciudad de México para la altitud, NASA para la presión)");
  const conocidos = { "veracruz-edo-veracruz-puerto": 100.0, "mexico-toluca-de-lerdo": 91.1, "jalisco-guadalajara": 94.9, "cdmx-cuauhtemoc": 92.6 };
  ok(Object.entries(conocidos).every(([id, c]) => cerca(ambienteDeLugar(id).ebullicion_C, c, 0.06)), `ebullición: ${Object.keys(conocidos).map((id) => `${ambienteDeLugar(id).nombre} ${f(ambienteDeLugar(id).ebullicion_C, 1)}`).join(" · ")} °C`);
  ok(lanza(() => presionDeAltitud_Pa(9000), /fuera de lo que se simula/) && lanza(() => presionDeAltitud_Pa(NaN), /debe ser un número/) && lanza(() => ambienteDeLugar("atlantida"), /no hay ningún lugar/), "altitudes imposibles y lugares que no existen se rechazan");
}

console.log("5.7 · mezclar, las tres cuentas de §2.2, radiación y evaporar en frío");
{
  const M = mundo();
  for (const id of ["a", "b"]) M.objeto(id, { material: "vidrio", masa_g: 100, area_aire_cm2: 100, capacidad_mL: 250, area_mojada_cm2: 0 });
  M.poner("a", { agua_g: 100, temperatura_C: 80 }).poner("b", { agua_g: 100, temperatura_C: 20 });
  M.darPasos(1); M.verter("a", "b", { masa_g: 30 }); M.darPasos(1);
  ok(cerca(M.ver("b").temperatura_liquido_C, (100 * 20 + 30 * 80) / 130, 1e-9) && cerca(M.ver("a").liquido_g, 70, 1e-9), `verter 30 g: ${f(M.ver("b").temperatura_liquido_C, 3)} °C (a mano: 33.846)`);
  const N = mundo();
  for (const id of ["a", "b"]) N.objeto(id, { material: "vidrio", masa_g: 100, area_aire_cm2: 100, capacidad_mL: 250, area_mojada_cm2: 0 });
  N.poner("a", { agua_g: 100, temperatura_C: 80 }).poner("b", { agua_g: 100, temperatura_C: 20 }).verter("a", "b", { masa_g: 100 });
  N.darPasos(1);
  ok(cerca(N.ver("b").temperatura_liquido_C, 50, 1e-9) && N.ver("a").seco, `100 g a 80 °C + 100 g a 20 °C = ${N.ver("b").temperatura_liquido_C.toFixed(6)} °C (50.0)`);

  // 24 dic, pedido 13 de C: lo que se derrama sale de la mesa con su calor y queda asentado; lo que se queda no cambia de temperatura
  const D = mundo();
  D.objeto("tubo", { material: "vidrio", masa_g: 14, area_aire_cm2: 75, capacidad_mL: 24, area_mojada_cm2: 0 });
  D.poner("tubo", { agua_g: 8, disuelto_g: { sal: 0.8 }, temperatura_C: 90 }); D.darPasos(1); const d0 = { ...D.ver("tubo") };
  D.derramar("tubo", { masa_g: 2.2 }); D.darPasos(1); const d1 = { ...D.ver("tubo") };
  ok(cerca(d0.liquido_g - d1.liquido_g, 2, 1e-3) && cerca(d1.temperatura_liquido_C, d0.temperatura_liquido_C, 0.05) && peor(D) < 1e-9, `derramar 2.2 g: salen ${f(d0.liquido_g - d1.liquido_g, 3)} g de agua y 0.2 de sal, lo que queda sigue a ${f(d1.temperatura_liquido_C, 1)} °C y los libros cierran`);
  D.derramar("tubo", { masa_g: 500 }); D.darPasos(2);
  ok(D.ver("tubo").seco && peor(D) < 1e-9 && lanza(() => D.derramar("tubo", { masa_g: -1 }), /masa_g/), "derramar más de lo que hay lo vacía (no inventa agua); una masa negativa se rechaza");

  // (1) vaso de vidrio (16.8 J/K, 100 °C) y su agua (41.86 J/K, 20 °C), G = 6 W/K, a los 10 s
  const A = mundo();
  A.objeto("vaso", { material: "vidrio", masa_g: 20, area_aire_cm2: 50, capacidad_mL: 50, area_mojada_cm2: 120, temperatura_C: 100 });
  A.poner("vaso", { agua_g: 10, temperatura_C: 20 }); A.darPasos(200);
  ok(cerca(A.ver("vaso").temperatura_C, 43.32, 0.01) && cerca(A.ver("vaso").temperatura_liquido_C, 42.75, 0.01), `vidrio y agua a los 10 s: ${f(A.ver("vaso").temperatura_C)} y ${f(A.ver("vaso").temperatura_liquido_C)} °C (43.32 y 42.75)`);
  ok(cerca(16.8 * A.ver("vaso").temperatura_C + 41.86 * A.ver("vaso").temperatura_liquido_C, 16.8 * 100 + 41.86 * 20, 1e-9), "… y 0 J de diferencia");
  // (2) lámina de cobre (7.7 J/K, 127 °C) y agua (209.3 J/K, 27 °C), G = 3900 W/K, un paso
  const B = mundo();
  B.objeto("cobre", { material: "cobre", masa_g: 7.7 / 387 * 1000, area_aire_cm2: 10, capacidad_mL: 100, area_mojada_cm2: 78000, temperatura_C: 127 });
  B.poner("cobre", { agua_g: 50, temperatura_C: 27 }); B.darPasos(1);
  ok(cerca(B.ver("cobre").temperatura_C, 34.09, 0.01) && cerca(B.ver("cobre").temperatura_liquido_C, 30.42, 0.01), `cobre y agua en un paso: ${f(B.ver("cobre").temperatura_C)} y ${f(B.ver("cobre").temperatura_liquido_C)} °C (34.09 y 30.42)`);
  ok(cerca(7.7 * B.ver("cobre").temperatura_C + 209.3 * B.ver("cobre").temperatura_liquido_C, 7.7 * 127 + 209.3 * 27, 1e-9), "… y 0 J de diferencia (no aparece energía)");
  // (3) alambre (0.037 J/K, 1000 °C) y cápsula (40 J/K, 22 °C), G = 0.05 W/K, un paso
  const C = mundo();
  C.objeto("alambre", { material: "hierro", masa_g: 0.037 / 452 * 1000, area_aire_cm2: 1, temperatura_C: 1000 });
  C.objeto("capsula", { material: "vidrio", masa_g: 40 / 840 * 1000, area_aire_cm2: 60, temperatura_C: 22 });
  C.contacto("alambre", "capsula", { conductancia_W_K: 0.05 }); C.darPasos(1);
  ok(cerca(C.ver("alambre").temperatura_C, 938.10, 0.01) && cerca(C.ver("capsula").temperatura_C, 22.06, 0.01), `alambre y cápsula en un paso: ${f(C.ver("alambre").temperatura_C)} y ${f(C.ver("capsula").temperatura_C)} °C (938.10 y 22.06)`);
  C.soltar("alambre", "capsula"); C.darPasos(1); const tA = C.ver("alambre").temperatura_C; C.darPasos(20);
  ok(C.ver("alambre").temperatura_C === tA, "al soltar el contacto ya no pasa calor");

  // radiación a 100 °C con aire a 22 °C y emisividad 0.9: 602 W/m²
  const R = mundo(calib({ ambiente: { temperatura_C: 22 }, termico: { emisividad: 0.9 } }));
  R.objeto("bloque", { material: "cobre", masa_g: 1e7, area_aire_cm2: 100, temperatura_C: 100 }); R.darPasos(1);
  const rad = -suma(R, "bloque", "energia", ["radiación"]) / (0.01 * DT);
  ok(cerca(rad, 602, 1), `radiación a 100 °C: ${f(rad, 1)} W/m² (a mano: 602)`);
  // convección a 100 °C con 8 W/(m²·K): 624 W/m²
  const K = mundo(calib({ ambiente: { temperatura_C: 22 }, termico: { h_aire_W_m2K: 8 } }));
  K.objeto("bloque", { material: "cobre", masa_g: 1e7, area_aire_cm2: 100, temperatura_C: 100 }); K.darPasos(1);
  ok(cerca(-suma(K, "bloque", "energia", ["al aire"]) / (0.01 * DT), 624, 0.5), "convección a 100 °C: 624 W/m²");
  // evaporar a 25 °C cuesta 2418 kJ/kg (§1.5)
  const V = mundo(calib({ ambiente: { humedad: 0 }, termico: { k_e_kg_s_m2_Pa: 5e-8 } }));
  V.objeto("plato", { material: "vidrio", masa_g: 100, area_aire_cm2: 100, capacidad_mL: 250, area_mojada_cm2: 0, area_superficie_cm2: 50 });
  V.poner("plato", { agua_g: 100, temperatura_C: 25 }); V.darPasos(1);
  const mv = suma(V, "ambiente", "masa:agua", ["vapor"]), qv = -suma(V, "plato:contenido", "energia", ["vapor"]);
  ok(mv > 0 && cerca((qv / mv - 4186 * 25) / 1000, 2418, 1), `evaporar a 25 °C cuesta ${f((qv / mv - 4186 * 25) / 1000, 1)} kJ/kg (a mano: 2418)`);
  ok(V.ver("plato").temperatura_liquido_C < 25, "… y enfría el agua que queda");
  const H = mundo(calib({ ambiente: { humedad: 1, temperatura_C: 25 }, termico: { k_e_kg_s_m2_Pa: 5e-8 } }));
  H.objeto("plato", { material: "vidrio", masa_g: 100, area_aire_cm2: 100, capacidad_mL: 250, area_mojada_cm2: 0, area_superficie_cm2: 50 });
  H.poner("plato", { agua_g: 100, temperatura_C: 25 }); H.darPasos(20);
  ok(H.ver("plato").liquido_g === 100, "con el aire saturado de humedad no se evapora nada");
}

console.log("Disolver, saturar y agitar");
{
  const hacer = (agita) => {
    const M = mundo();
    M.objeto("vaso", { material: "vidrio", masa_g: 100, area_aire_cm2: 100, capacidad_mL: 250, area_mojada_cm2: 0 });
    M.poner("vaso", { agua_g: 100, solido_g: { sal: 50, arena: 20 }, temperatura_C: 25 }); if (agita) M.agitar("vaso", 1);
    return M;
  };
  const M = hacer(false), Q = hacer(true); M.darPasos(100); Q.darPasos(100);
  ok(Q.ver("vaso").disuelto_g.sal > M.ver("vaso").disuelto_g.sal * 1.3 && M.ver("vaso").disuelto_g.sal > 0, `agitando se disuelve más rápido (${f(Q.ver("vaso").disuelto_g.sal)} g contra ${f(M.ver("vaso").disuelto_g.sal)} g en 5 s)`);
  let sat = 0; Q.cuando("se_satura", "vaso", () => sat++); Q.darPasos(20000);
  const v = Q.ver("vaso");
  ok(cerca(v.disuelto_g.sal, 36, 1e-3) && cerca(v.solido_g.sal, 14, 1e-3) && v.saturado && sat === 1, `se satura en 36.0 g por 100 g de agua: ${f(v.disuelto_g.sal, 3)} g disueltos, ${f(v.solido_g.sal, 3)} g sin disolver`);
  ok(v.solido_g.arena === 20 && cerca(Q.masa_g("vaso"), 100 + 100 + 50 + 20, 1e-9), `la arena no se disuelve; la balanza marca ${f(Q.masa_g("vaso"))} g`);
  ok(peor(Q) < 1e-9, "libros cuadran");
}

console.log("Flama por zonas continuas");
{
  const M = mundo();
  M.objeto("capsula", { material: "vidrio", masa_g: 85, area_aire_cm2: 60, capacidad_mL: 100, area_mojada_cm2: 40 });
  M.objeto("tapa", { material: "vidrio", masa_g: 30, area_aire_cm2: 60 });
  M.flama("mechero", { boca_m: [0, 0.14, 0] }).mover("capsula", [0, 0.20, 0]).poner("capsula", { agua_g: 30, temperatura_C: 20 });
  const ev = []; M.cuando("se_enciende", (e) => ev.push(e.evento)); M.cuando("se_apaga", (e) => ev.push(e.evento));
  M.darPasos(1);
  ok(M.ver("mechero").tipo_de_flama === "apagada" && M.ver("capsula").calor_de_flama_W === 0, "apagada: no da calor");
  M.flama("mechero", { llave_grados: 90, collarin_grados: 45, encendida: true }); M.darPasos(1);
  ok(M.ver("mechero").tipo_de_flama === "azul" && M.ver("capsula").calor_de_flama_W === 250 && M.estado().mechero_tipo_de_flama === "azul", "azul con gas abierto: 250 W a lo que está en la zona");
  M.flama("mechero", { collarin_grados: 0 }); M.darPasos(1);
  ok(M.ver("mechero").tipo_de_flama === "amarilla" && cerca(M.ver("capsula").calor_de_flama_W, 150, 1e-9), "collarín cerrado: amarilla, calienta menos");
  M.flama("mechero", { collarin_grados: 45, llave_grados: 45 }); M.darPasos(1);
  ok(cerca(M.ver("capsula").calor_de_flama_W, 125, 1e-9), "media llave: la mitad de potencia");
  M.flama("mechero", { llave_grados: 90 }); M.mover("capsula", [0.035, 0.20, 0]); M.darPasos(1);
  ok(cerca(M.ver("capsula").calor_de_flama_W, 125, 1e-6) && cerca(M.ver("capsula").cercania_flama, 0.5, 1e-9), "en la orilla de la zona la potencia baja poco a poco (mitad de la franja: 125 W)");
  let salto = 0, antes = 250; for (let k = 0; k <= 60; k++) { M.mover("capsula", [k * 0.001, 0.20, 0]); M.darPasos(1); const w = M.ver("capsula").calor_de_flama_W; salto = Math.max(salto, Math.abs(w - antes)); antes = w; }
  ok(salto <= 25.001 && antes === 0, `al alejarla milímetro a milímetro no hay escalones (salto mayor: ${f(salto, 1)} W por mm)`);
  M.mover("capsula", [0, 0.20, 0]); M.mover("tapa", [0, 0.24, 0]); M.darPasos(1);
  ok(M.ver("capsula").calor_de_flama_W === 250 && M.ver("tapa").calor_de_flama_W === 0, "lo de abajo le hace sombra a lo de arriba");
  M.mover("capsula", null); M.darPasos(1);
  ok(M.ver("tapa").calor_de_flama_W === 250, "al quitar lo de abajo, la flama le da a lo de arriba");
  M.mover("capsula", [0, 0.20, 0]); M.mover("tapa", null);
  M.flama("mechero", { llave_grados: 20, collarin_grados: 90 }); M.darPasos(1);
  const FL = CAL.termico.flama;
  ok(M.ver("mechero").tipo_de_flama === "calada" && cerca(M.ver("capsula").calor_de_flama_W, 250 * (20 / 90) * FL.factor_calada, 1e-9) && M.ver("mechero").potencia_W > 0, `mucho aire y poco gas: flama calada, calienta poco (${f(M.ver("mechero").potencia_W, 1)} W) pero no es muda`);
  M.flama("mechero", { llave_grados: 90 }); M.darPasos(1);
  const so = M.ver("mechero");
  ok(so.tipo_de_flama === "sopla" && so.encendida && cerca(so.potencia_W, 250 * FL.factor_sopla, 1e-9) && cerca(so.se_apaga_en_s, FL.sopla_apaga_s - 0.05, 1e-9) && ev.join() === "se_enciende", `mucho aire y mucho gas: sopla, sigue prendida y despegada (le quedan ${f(so.se_apaga_en_s, 2)} s)`);
  M.darPasos(FL.sopla_apaga_s / 0.05 - 2);
  ok(M.ver("mechero").tipo_de_flama === "sopla", "un paso antes de sopla_apaga_s todavía arde");
  M.darPasos(1); const gasAntes = M.ver("mechero").gas_suelto_g; M.darPasos(20);
  { const c = M.porque("se_apaga", "mechero");                 // 22 dic, carril D
    ok(c && c.causa === "flama_despegada" && c.datos.gas === 1 && c.datos.aire_primario > c.datos.aire_max_sin_soplar && c.datos.sopla_apaga_s === FL.sopla_apaga_s, `M.porque("se_apaga"): ${c?.causa} (aire ${c?.datos.aire_primario} > ${c?.datos.aire_max_sin_soplar}, gas ${c?.datos.gas})`); }
  ok(M.ver("mechero").tipo_de_flama === "apagada" && !M.ver("mechero").encendida && M.ver("mechero").se_apaga_en_s === null && M.ver("mechero").gas_sale === 1 && M.ver("mechero").gas_suelto_g > gasAntes, `a los ${FL.sopla_apaga_s} s se apaga sola y el gas sigue saliendo (se junta)`);
  { const M3 = mundo(); M3.flama("q", { boca_m: [0, 0.14, 0], llave_grados: 90, collarin_grados: 90, encendida: true }); M3.darPasos(20); M3.flama("q", { collarin_grados: 45 }); M3.darPasos(100);
    ok(M3.ver("q").tipo_de_flama === "azul" && M3.ver("q").se_apaga_en_s === null, "si se le quita aire antes de que se apague, vuelve a azul y ya no se apaga"); M3.flama("q", { collarin_grados: 90 }); M3.darPasos(49);
    ok(M3.ver("q").tipo_de_flama === "sopla", "y si vuelve a soplar, la cuenta empieza de cero"); }
  { const c = (col, llave) => { const X = mundo(); X.flama("q", { boca_m: [0, 0.14, 0], llave_grados: llave, collarin_grados: col, encendida: true }); X.darPasos(1); return X.ver("q").tipo_de_flama; };
    ok(c(0.24 * 90, 90) === "amarilla" && c(0.26 * 90, 90) === "azul" && c(0.85 * 90, 90) === "azul" && c(0.86 * 90, 90) === "sopla" && c(90, 0.39 * 90) === "calada" && c(90, 0.41 * 90) === "sopla",
      "un solo par de cortes, los de la pieza: luminosa < 0.25 de collarín, azul hasta 0.85; con más aire, calada con menos de 0.4 de gas y sopla con más"); }
  ok(ev.join() === "se_enciende,se_apaga", `eventos: ${ev.join(", ")}`);
  M.flama("mechero", { collarin_grados: 45, encendida: true });
  M.darPasos(1); M.marcar("prende");
  const v = M.ver("capsula"); const t0 = M.t_s, t = hasta(M, () => { M.ver("capsula"); return v.hierve; });
  ok(t - t0 > 0.03 * 4186 * 80 / 250 && v.temperatura_C > v.temperatura_liquido_C, `con la flama bajo la cápsula el agua hierve (${f(t - t0, 1)} s); la cápsula está más caliente que el agua (${f(v.temperatura_C)} y ${f(v.temperatura_liquido_C)} °C)`);
  ok(cerca(suma(M, "capsula", "energia", ["flama"], "prende"), 250 * (t - t0), 1e-6) && peor(M) < 1e-9, "lo que dio la flama está asentado en el libro");
  ok(lanza(() => M.flama("otra", {}), /no hay ninguna entidad|no es una flama/) && lanza(() => M.objeto("tarde", {}), /ya está armada/), "una flama o un objeto nuevos se declaran antes del primer paso");
}

console.log("Gas del mechero (18 dic): gasto según la llave y gas suelto");
{
  const M = mundo(), G = CAL.termico.flama.gasto_max_g_s, TAU = CAL.termico.flama.gas_ventila_s;
  M.flama("mechero", { boca_m: [0, 0.14, 0] }); M.darPasos(1);
  ok(M.ver("mechero").gas_g_s === 0 && M.ver("mechero").gas_sale === 0 && M.ver("mechero").gas_suelto_g === 0, "llave cerrada: no sale gas");
  M.flama("mechero", { llave_grados: 45, collarin_grados: 45 }); M.darPasos(1);
  ok(cerca(M.ver("mechero").gas_g_s, G / 2, 1e-12) && cerca(M.ver("mechero").gas_sale, 0.5, 1e-12), `media llave: la mitad del gasto (${f(M.ver("mechero").gas_g_s * 1e3, 1)} mg/s)`);
  M.flama("mechero", { llave_grados: 90 }); M.darPasos(200);                                 // 10 s sin prender: se junta y se dispersa
  const lleno = G * TAU;                                                                       // donde se equilibra: gasto × τ
  ok(cerca(M.ver("mechero").gas_suelto_g, lleno, lleno * 0.1), `sin flama el gas se junta hasta gasto × τ (${f(M.ver("mechero").gas_suelto_g * 1e3, 1)} mg; ${f(lleno * 1e3, 1)} mg)`);
  M.flama("mechero", { encendida: true }); M.darPasos(200);
  ok(M.ver("mechero").tipo_de_flama === "azul" && M.ver("mechero").gas_suelto_g < lleno * 0.1 && M.ver("mechero").gas_sale === 1, "prendido: el gas arde, ya no se junta y lo suelto se dispersa (el siseo sigue: gas_sale 1)");
  M.flama("mechero", { llave_grados: 0 }); M.darPasos(1);
  ok(M.ver("mechero").gas_g_s === 0 && !M.ver("mechero").encendida, "al cerrar la llave deja de salir gas y la flama se apaga");
  const sin = structuredClone(CAL); delete sin.termico.flama.gasto_max_g_s; const M2 = mundo(sin); M2.flama("q", {}); M2.darPasos(1);
  ok(M2.ver("q").gas_g_s === null && M2.ver("q").gas_suelto_g === null, "una calibración sin gasto_max_g_s no inventa el gas: se lee null");
}

console.log("Llamarada (19 dic): prender con gas suelto");
{
  const hacer = (/** @type {any} */ cal) => { const M = mundo(cal), ev = []; M.flama("mechero", { boca_m: [0, 0.14, 0] }); M.cuando("llamarada", "mechero", (/** @type {any} */ e) => ev.push(e.dato)); return { M, ev }; };
  const L = CAL.termico.flama.llamarada;
  let { M, ev } = hacer();
  M.flama("mechero", { llave_grados: 90, collarin_grados: 45 }); M.darPasos(200);              // 10 s de gas sin prender
  const antes = M.ver("mechero");
  ok(antes.gas_inflamable === true && antes.gas_fraccion > L.limite_inferior && antes.gas_fraccion < L.limite_superior, `llave abierta 10 s sin prender: mezcla inflamable (${f(antes.gas_fraccion * 100, 1)} % de gas junto a la boca)`);
  M.flama("mechero", { encendida: true }); M.darPasos(1);
  ok(ev.length === 1 && cerca(ev[0], antes.gas_fraccion, 1e-12) && M.ver("mechero").tipo_de_flama === "azul", "al prender: una llamarada, con la fracción de gas como dato, y el mechero queda prendido");
  { const c = M.porque("llamarada", "mechero");                // 22 dic, carril D: la causa, con los números de ese paso
    ok(c && c.causa === "gas_suelto_en_rango" && c.datos.gas_fraccion === ev[0] && c.datos.limite_inferior === L.limite_inferior && c.datos.limite_superior === L.limite_superior, `M.porque("llamarada"): ${c?.causa}, ${f(c?.datos.gas_fraccion * 100, 1)} % entre ${L.limite_inferior * 100} y ${L.limite_superior * 100} %`); }
  ok(M.ver("mechero").gas_suelto_g === 0 && M.ver("mechero").gas_inflamable === false, "la llamarada quema el gas suelto");
  M.flama("mechero", { encendida: false }); M.darPasos(2); M.flama("mechero", { encendida: true }); M.darPasos(1);
  ok(ev.length === 1, "apagar y volver a prender enseguida no repite la llamarada");
  ({ M, ev } = hacer());
  M.flama("mechero", { llave_grados: 90, collarin_grados: 45, encendida: true }); M.darPasos(100);
  ok(ev.length === 0, "prender al abrir la llave (lo correcto): sin llamarada");
  ({ M, ev } = hacer());
  M.flama("mechero", { llave_grados: 20, collarin_grados: 20 }); M.darPasos(400); const poco = M.ver("mechero");
  M.flama("mechero", { encendida: true }); M.darPasos(1);
  ok(poco.gas_inflamable === false && poco.gas_fraccion < L.limite_inferior && ev.length === 0, `llave apenas abierta: el gas no llega al límite inferior (${f(poco.gas_fraccion * 100, 1)} %) y no hay llamarada`);
  // 24 dic, pedido 12 de C: con el cuarto lleno de gas (arriba de 9.5 %) la orilla de la nube también prende
  const mucho = structuredClone(CAL); mucho.termico.flama.llamarada.volumen_L = 0.2; ({ M, ev } = hacer(mucho));
  M.flama("mechero", { llave_grados: 90, collarin_grados: 45 }); M.darPasos(400); const lleno = { ...M.ver("mechero") };
  M.flama("mechero", { encendida: true }); M.darPasos(1);
  ok(lleno.gas_fraccion > L.limite_superior && lleno.gas_inflamable === true && ev.length === 1 && M.ver("mechero").gas_suelto_g === 0, `arriba del límite superior (${f(lleno.gas_fraccion * 100, 1)} % de gas) también hay llamarada: prende por la orilla`);
  const sin = structuredClone(CAL); delete sin.termico.flama.llamarada; ({ M, ev } = hacer(sin));
  M.flama("mechero", { llave_grados: 90, collarin_grados: 45 }); M.darPasos(200); M.flama("mechero", { encendida: true }); M.darPasos(1);
  ok(ev.length === 0 && M.ver("mechero").gas_fraccion === null && M.ver("mechero").gas_inflamable === null, "sin flama.llamarada en la calibración no hay llamarada y la fracción se lee null");
}

console.log("Peligro: la temperatura cerca de la mano (interfaz para Tlamatini)");
{
  const hacer = () => {
    const M = mundo(calib({ ambiente: { temperatura_C: 22 } }));
    M.objeto("capsula", { material: "vidrio", masa_g: 85, area_aire_cm2: 60 }).objeto("pinza", { material: "madera", masa_g: 15, area_aire_cm2: 40 });
    M.flama("mechero", { boca_m: [0.3, 0.14, 0] }).mover("capsula", [0, 0.05, 0]).mover("pinza", [0.2, 0.05, 0]);
    return M;
  };
  const M = hacer(), ev = [];
  for (const n of ["peligro_aviso", "peligro_rojo", "peligro_pasa"]) M.cuando(n, "mano", (e) => ev.push([n, e.dato, M.t_s]));
  const u = M.umbralesPeligro();
  ok(u.aviso_C === 44 && u.rojo_C === 49 && u.histeresis_C === 2 && u.radio_m === 0.05, `umbrales: aviso ${u.aviso_C} °C, rojo ${u.rojo_C} °C, histéresis ${u.histeresis_C} °C, radio ${u.radio_m * 100} cm`);
  M.darPasos(1);
  ok(M.ver("mano").nivel === "ninguno" && cerca(M.ver("mano").temperatura_C, 22, 1e-9) && M.estado().mano_peligro === "ninguno", "sin mano en la mesa: temperatura del aire, sin peligro");
  // la mano sostiene la cápsula mientras se calienta despacio (5 W sobre 71.4 J/K: 0.07 °C por segundo)
  M.mano([0, 0.05, 0], { sostiene: "capsula" }); M.fuente("capsula", { potencia_W: 5 });
  hasta(M, () => M.ver("capsula").temperatura_C >= 55, 2000);
  const T = (n) => ev.find((x) => x[0] === n)?.[1];
  ok(ev.length === 2 && ev[0][0] === "peligro_aviso" && ev[1][0] === "peligro_rojo", `al calentarse lo que sostiene: ${ev.map((x) => `${x[0]} a ${f(x[1])} °C`).join(", ")}`);
  ok(T("peligro_aviso") >= 44 && T("peligro_aviso") < 44.01 && T("peligro_rojo") >= 49 && T("peligro_rojo") < 49.01, "el aviso llega al cruzar 44 °C y el rojo al cruzar 49 °C (en el mismo paso, no después)");
  const m = M.ver("mano");
  ok(m.nivel === "rojo" && m.causa === "capsula" && m.sostiene === "capsula" && cerca(m.temperatura_C, M.ver("capsula").temperatura_C, 1e-9) && M.estado().mano_peligro === "rojo" && M.estado().mano_causa === "capsula", `M.ver("mano"): nivel ${m.nivel}, ${f(m.temperatura_C)} °C, causa «${m.causa}»`);
  // se enfría: baja con histéresis (rojo → aviso bajo 47 °C; aviso → nada bajo 42 °C), un evento por cambio
  ev.length = 0; M.fuente("capsula", { potencia_W: -5 });
  hasta(M, () => M.ver("capsula").temperatura_C <= 40, 4000);
  ok(ev.length === 2 && ev[0][0] === "peligro_aviso" && ev[0][1] < 47 && ev[0][1] > 46.99 && ev[1][0] === "peligro_pasa" && ev[1][1] < 42 && ev[1][1] > 41.99, `al enfriarse: ${ev.map((x) => `${x[0]} a ${f(x[1])} °C`).join(", ")} (con histéresis: no parpadea en el umbral)`);
  const C = mundo(calib({ ambiente: { temperatura_C: 22 } }));
  C.objeto("capsula", { material: "vidrio", masa_g: 85, area_aire_cm2: 60, temperatura_C: 180 }).objeto("pinza", { material: "madera", masa_g: 15, area_aire_cm2: 40 });
  C.flama("mechero", { boca_m: [0.3, 0.14, 0] }).mover("capsula", [0, 0.05, 0]).mover("pinza", [0.2, 0.05, 0]);
  C.mano([0.04, 0.05, 0]); C.darPasos(1);
  ok(C.ver("mano").nivel === "rojo" && C.ver("mano").causa === "capsula" && C.ver("mano").sostiene === null, "la mano a 4 cm de una cápsula a 180 °C, sin tocarla: rojo");
  C.mano([0.06, 0.05, 0]); C.darPasos(1);
  ok(C.ver("mano").nivel === "ninguno" && C.ver("mano").causa === null, "a 6 cm (fuera del radio de 5 cm): sin peligro");
  C.mano([0.2, 0.05, 0], { sostiene: "pinza" }); C.darPasos(1);
  ok(C.ver("mano").nivel === "ninguno", "sostener la pinza fría lejos de la cápsula: sin peligro");
  // la flama: la mano entra a la zona caliente
  C.flama("mechero", { llave_grados: 90, collarin_grados: 45, encendida: true }); C.mano([0.3, 0.2, 0], { sostiene: null }); C.darPasos(1);
  ok(C.ver("mano").nivel === "rojo" && C.ver("mano").causa === "mechero" && C.ver("mano").temperatura_C >= 1200, `la mano sobre la flama: rojo (${f(C.ver("mano").temperatura_C, 0)} °C, causa «mechero»)`);
  C.flama("mechero", { encendida: false }); C.darPasos(1);
  ok(C.ver("mano").nivel === "ninguno", "flama apagada: ya no hay peligro ahí");
  // preguntar sin mover la mano: ¿qué tan caliente está ese lugar o ese objeto?
  const q1 = C.peligroEn("capsula"), q2 = C.peligroEn([0.02, 0.05, 0]), q3 = C.peligroEn([0.2, 0.3, 0.2]), q4 = C.peligroEn([0.08, 0.05, 0], 0.1);
  ok(q1.nivel === "rojo" && q1.causa === "capsula" && q2.nivel === "rojo" && q2.causa === "capsula" && q3.nivel === "ninguno" && q3.causa === "ambiente" && q4.nivel === "rojo", `M.peligroEn(id o punto): cápsula ${f(q1.temperatura_C, 0)} °C «${q1.nivel}»; lejos «${q3.nivel}»; con otro radio «${q4.nivel}»`);
  ok(C.ver("mano").nivel === "ninguno" && C.bitacora().every((a) => a.acc !== "peligroEn"), "preguntar no mueve la mano ni entra a la bitácora");
  const G = mundo(calib({ ambiente: { temperatura_C: 22 }, peligro: { aviso_C: 40, rojo_C: 60 } }));
  G.objeto("x", { material: "vidrio", masa_g: 50, area_aire_cm2: 10, temperatura_C: 45 }); G.mano(null, { sostiene: "x" }); G.darPasos(1);
  ok(G.ver("mano").nivel === "aviso" && G.umbralesPeligro().rojo_C === 60, "los umbrales salen de la calibración (no están escritos en el código)");
  ok(peor(C) < 1e-9 && C.fallas === 0 && M.fallas === 0, "la mano no mueve energía: los libros siguen en cero");
  // «No conectes piezas»: ninguna pieza ni otro archivo del kit carga el motor todavía
  const { readdirSync, statSync } = await import("node:fs");
  const INTER = join(OLLIN, "..", ".."), usan = [];
  const ver = (d) => { for (const n of readdirSync(d)) { const p = join(d, n); if (statSync(p).isDirectory()) { if (!/[\\/](vendor|armado|sonidos)$/.test(p) && p !== OLLIN && p !== join(INTER, "ollin")) ver(p); } else if (/\.(js|mjs|html)$/.test(n) && /ollin\//.test(readFileSync(p, "utf8"))) usan.push(p.slice(INTER.length + 1)); } };
  ver(INTER);
  // 19 dic: C conectó el quemador del mechero (PR #76; por ahora solo para el sonido). Una pieza nueva conectada se anota
  // aquí a propósito, para que A revise que pasa sus datos por la calibración y no escribe números propios.
  // 23 dic: el termómetro (E) lee de lugares.js y ambiente.js a cuántos grados hierve el agua, como el mechero; ahí no escribe números propios.
  // 20 dic: la pantalla de Ajustes de B (y su prueba) lee ollin/lugares.js para la lista de ciudades; no simula nada.
  // 24 dic: C conectó el agua del tubo (mechero/tubo.js: masa, calor y hervor salen de Ollin); aviso a A en docs/carriles/C.md, pedido 20.
  // 23 dic: el microscopio (A): su mesa es datos-instrumentos/microscopio.json y la óptica sale de ese archivo, sin números propios.
  // 24 dic: el panel de motores (modo técnico) envuelve crearMundo para medirlo y oír sus eventos; no simula nada.
  // 24 dic: el conector del molde (kit/pieza/ollin.js, D) arma la mesa con los datos y la calibración que le da cada pieza; sin números propios.
  // 26 dic, revisión de A: estos 12, y el ejemplo de la mano, pasan sus datos por la calibración o por las tablas de Ollin (con «calibracion: {}», el módulo trae la suya).
  // Los 5 que traen números propios o son copias viejas están en NUMEROS_PROPIOS y en docs/propuestas/ollin-numeros-propios.md: al corregir uno, se pasa a CONECTADAS.
  const REVISADAS = [
    // 28 dic, G: «La sal» arma su mesa con el conector del molde, la calibración y la-sal.json; el tope del giro sale de materia y cómo cae la sal, de sus datos («echar»). La anotó G; falta la mirada de A
    "la-sal/la-sal.js", "la-sal/manos.js",
    // 27 dic, D: el agua de la célula usa los módulos laminilla y ósmosis con sus datos, sin cuentas propias; el ejemplo de la balanza, la calibración de mecánica
    "balanza/mesa.js", "entrar-celula/agua-ollin.js", "kit/ejemplos/balanza-molde.html", "dinamometro/fuerzas.js", "dinamometro-molde/dinamometro-molde.js", "maitl/ejemplos/mano-molde.html", "estereoscopio/estereo.js", "ph/mezclas.js", "probeta-modelo/probeta-modelo.js", "sub-celula-vegetal/c/index.html", "sub-celula-vegetal/comun/porta-ollin.js",
    "sub-celula-vegetal/pruebas/probar-ollin-laminilla.mjs", "sub-celula-vegetal/pruebas/probar-ollin-osmosis.mjs", "sub-celula-vegetal/pruebas/probar-porta-ollin.mjs", "sub-paramecio/index.html", "sub-paramecio/pruebas/probar-agua-ollin.mjs"];
  const NUMEROS_PROPIOS = ["separacion/mesa.js", "prensa-jeringas/fuerzas.js", "sub-celula-vegetal/comun/ollin-laminilla.js", "sub-celula-vegetal/comun/ollin-osmosis.js"];
  const CONECTADAS = [...REVISADAS, "sub-celula-vegetal/comun/practica.js", "sub-celula-vegetal/comun/osmosis.js", "sub-paramecio/practica.js", "sub-paramecio/paramecio.js", "kit/pieza/ollin.js", "kit/panel/panel.js", "mechero/quemador.js", "mechero/tubo.js", "microscopio-demo/demo.js", "termometro/termometro.js", "kit/ajustes-pantalla.js", "ajustes/pruebas/probar-ajustes-pantalla.mjs"], norm = (p) => p.replace(/\\/g, "/");
  const pendientes = usan.map(norm).filter((p) => NUMEROS_PROPIOS.includes(p)), nuevas = usan.map(norm).filter((p) => !CONECTADAS.includes(p) && !NUMEROS_PROPIOS.includes(p));
  if (pendientes.length) console.log(`  OJO ${pendientes.length} con números propios, sin corregir (docs/propuestas/ollin-numeros-propios.md): ${pendientes.join(", ")}`);
  ok(nuevas.length === 0, `piezas conectadas a Ollin: ${usan.map(norm).join(", ") || "ninguna"}; sin anotar aquí: ${nuevas.join(", ") || "ninguna"}`);
}

console.log("Datos que faltan: la mesa no se arma (nunca un valor inventado)");
{
  ok(lanza(() => { const M = mundo(); M.objeto("c", { material: "laton", masa_g: 85, area_aire_cm2: 60 }); M.armar(); }, /falta un dato: laton\.calor_especifico/), "latón sin calor específico con fuente → no se arma");
  ok(lanza(() => { const M = mundo(); M.objeto("c", { material: "vidrio", masa_g: 85, area_aire_cm2: 60, capacidad_mL: 50, area_mojada_cm2: 10 }); M.poner("c", { solido_g: { azucar: 5 } }); M.armar(); }, /falta un dato: azucar\.c_solido/), "azúcar sin calor específico → no se puede poner");
  ok(lanza(() => { const M = mundo(); M.objeto("c", { material: "vidrio", masa_g: 85, area_aire_cm2: 60, capacidad_mL: 50, area_mojada_cm2: 10 }); M.poner("c", { mercurio_g: 5 }); M.armar(); }, /no está en la tabla/), "una sustancia fuera de la tabla no se simula");
  ok(lanza(() => crearMundo({ modulos: [termico], calibracion: null }), /falta la calibración/), "sin calibración no hay mundo");
  ok(lanza(() => { const c = calib(); delete c.termico.h_pelicula_W_m2K; const M = mundo(c); M.objeto("x", { material: "vidrio", masa_g: 1, area_aire_cm2: 1 }); M.armar(); }, /h_pelicula_W_m2K/), "un parámetro de calibración que falta se nombra");
  const M = mundo(); M.objeto("c", { material: "vidrio", masa_g: 85, area_aire_cm2: 60, capacidad_mL: 50, area_mojada_cm2: 10 }); M.poner("c", { agua_g: 5, etanol_g: 5 });
  ok(/mezcla de líquidos/.test(M.darPasos(1) || M.ver("c").no_se_simula || ""), "agua con alcohol: marcado «no se simula» (la ebullición es solo una tendencia)");
  ok(lanza(() => M.fuente("c", { potencia_W: NaN }), /debe ser un número/) && lanza(() => M.poner("c", { agua_g: -1 }), /no puede ser negativo/), "una acción con datos malos se rechaza hacia la página, antes de entrar");
}

// ---------------------------------------------------------------- blindaje
// la mesa y el guion de la práctica de referencia viven con la página de prueba: el navegador corre los mismos
const mesa3 = (op = {}, extra = []) => mesaDePrueba({ crearMundo, termico, calibracion: CAL }, op, extra);

console.log("Cuarentena: lo roto se aísla y lo demás sigue");
{
  const M = mesa3(); M.darPasos(50);
  let fallas = 0; M.cuando("ollin_falla", () => fallas++);
  M.fuente("tela", { potencia_W: 1e6 });                   // un megawatt sobre 40 g de hierro: pasa de 5000 K en un instante
  M.darPasos(5);
  ok(M.enCuarentena("tela") && !M.enCuarentena("capsula") && !M.enCuarentena("vaso"), "la tela rota entra a cuarentena; cápsula y vaso no");
  ok(M.fallas === 1 && fallas === 1 && M.reportes.length === 1 && M.reportes[0].entidad === "tela", `una falla, un evento «ollin_falla» y un reporte (${M.reportes[0]?.invariante})`);
  const t0 = M.ver("vaso").disuelto_g.sal; M.darPasos(200);
  ok(M.ver("vaso").disuelto_g.sal > t0 && M.ver("tela").en_cuarentena, "el resto de la mesa sigue: la sal del vaso se sigue disolviendo");
  ok(peor(M) < 1e-9, `los libros siguen cuadrando: lo de la tela salió a «cuarentena» con su asiento (${peor(M).toExponential(1)})`);
  const N = mesa3(); N.darPasos(50);
  const J = N.interno(), iC = J.ents.findIndex((x) => x.id === "capsula:contenido");
  N.interno().E[J.ctxs[0].mio.casM[0] + iC] = NaN;         // un NaN en una casilla conservada
  N.darPasos(100);
  ok(N.enCuarentena("capsula") && N.enCuarentena("capsula:contenido") && !N.enCuarentena("vaso") && N.fallas >= 1, "un NaN en el agua de la cápsula: recipiente y contenido salen juntos");
  ok(N.auditar().every((a) => a.relativo - a.relativo === 0 && a.relativo < 1e-9) && Number.isFinite(N.ver("vaso").temperatura_liquido_C), "ningún NaN se propaga: los libros se vuelven a anclar y el vaso sigue con número");
  ok(N.reporte().fallas.length >= 1 && typeof N.reporte().huella === "string" && !JSON.stringify(N.reporte()).includes("navigator"), "el reporte trae versiones, semilla, acciones y la falla (sin datos personales)");
}

console.log("Módulo de juguete (regla N5): entra sin tocar el núcleo");
{
  const juguete = (modo = "") => ({
    id: "juguete", version: "0.0.1", interfaz: INTERFAZ,
    libros: { fichas: { unidad: "fichas", noNegativa: true } },
    campos: { vueltas: { unidad: "n", inicial: 0, min: 0, max: 1e9 } },
    eventos: { diez_vueltas: {} },
    armar(ctx) { const m = ctx.mio = { est: ctx.indice("estante"), amb: ctx.indice("ambiente"), dar: new Map(), tirar: new Map(), o: ctx.campo("vueltas"), ev: ctx.evento("diez_vueltas"), ajeno: modo === "metiche" ? ctx.campo("temperatura_K") : -1 };
      for (let i = 0; i < ctx.N; i++) if (!ctx.entidades[i].deposito) { m.dar.set(i, ctx.cuenta("fichas", m.est, 0, i, 0, "dar")); m.tirar.set(i, ctx.cuenta("fichas", i, 0, m.amb, 0, "tirar")); } },
    iniciar(ctx) { ctx.mio.c = ctx.casilla("fichas", 0); },
    paso(ctx, e, dt) {
      const m = ctx.mio;
      if (modo === "truena" && ctx.paso === 10) throw new Error("juguete roto a propósito");
      if (modo === "metiche" && ctx.paso === 10) e[ctx.oCam + m.ajeno * ctx.N] += 1;
      for (const [i, cu] of m.tirar) { if (e[m.c + i] > 0) ctx.mover(cu, dt); const o = ctx.oCam + m.o * ctx.N + i; e[o] += 1; if (e[o] === 10) ctx.emitir(m.ev, i, 0); }
    },
    vista(ctx, e, i, o) { o.fichas = e[ctx.mio.c + i]; return o; },
    acciones: {
      dar: { preparar: (ctx, id, n) => [ctx.indice(id), n], aplicar(ctx, e, v) { if (v[1] < 0) throw new Error("fichas negativas"); ctx.mover(ctx.mio.dar.get(v[0]), v[1]); } },
    },
  });
  const M = mesa3({}, [juguete()]); M.dar("vaso", 5); let diez = 0; M.cuando("diez_vueltas", "vaso", () => diez++); M.darPasos(100);
  ok(cerca(M.ver("vaso").fichas, 0, 1e-12) && M.ver("vaso").temperatura_C > 0 && diez === 1, "un módulo nuevo con su libro, su campo, su evento y su acción corre junto al térmico");
  ok(M.auditar().some((a) => a.libro === "fichas") && peor(M) < 1e-9 && M.version.modulos.juguete === "0.0.1", "su libro se audita igual que los del térmico");
  const sinJ = mesa3(); sinJ.darPasos(100);
  ok(sinJ.ver("capsula").temperatura_liquido_C === M.ver("capsula").temperatura_liquido_C, "el térmico da exactamente lo mismo con o sin el vecino");
  const T = mesa3({}, [juguete("truena")]); T.darPasos(100);
  ok(T.apagado("juguete") && !T.apagado("termico") && T.fallas === 1 && T.ver("capsula").temperatura_liquido_C === sinJ.ver("capsula").temperatura_liquido_C, "si el módulo lanza un error, se apaga él solo y el térmico sigue idéntico");
  const X = mesa3({}, [juguete("metiche")]); X.darPasos(100);
  ok(X.apagado("juguete") && /N2/.test(X.reportes[0]?.invariante || "") && X.ver("capsula").temperatura_liquido_C === sinJ.ver("capsula").temperatura_liquido_C, "si escribe en una casilla ajena (regla N2), se descarta el paso y se apaga");
  const A = mesa3({}, [juguete()]); A.darPasos(5); A.dar("vaso", -3); A.dar("capsula", 2); A.darPasos(5);
  ok(A.fallas === 1 && !A.apagado("juguete") && A.ver("capsula").fichas > 1.7 && A.ver("vaso").fichas === 0, "una acción de la mano que falla se anula sola; las demás entran");
  ok(lanza(() => crearMundo({ modulos: [termico, { ...juguete(), interfaz: 99 }], calibracion: calib() }).armar(), /interfaz/), "un módulo de otra versión de la interfaz no entra");
}

console.log("Hielo (1.7.0): 334 kJ/kg, a 0 °C mientras se funde, y después sube");
{
  const CV = termico.datos.materiales.vidrio.calor_especifico.valor, MAT = "vidrio";
  const vaso = (q, op = {}, trozo = 1) => { const M = mundo(calib(), op); M.objeto("vaso", { material: MAT, masa_g: 100, area_aire_cm2: 150, capacidad_mL: 400, area_superficie_cm2: 38, area_mojada_cm2: 150, trozo_hielo_cm: trozo }); M.poner("vaso", q); M.agitar("vaso", 1); return M; };
  const v = (M) => M.ver("vaso");
  // a mano, sin pérdidas: lo que pierden el agua y el vaso (que empieza a 20 °C) lo gana el hielo
  const A = vaso({ agua_g: 200, temperatura_C: 23, hielo_g: 20 }); let se = 0; A.cuando("se_funde", () => se++); A.darPasos(12000);
  const esp = (200 * 4.186 * 23 + 100 * CV / 1000 * 20 - 20 * 334) / (220 * 4.186 + 100 * CV / 1000);
  ok(cerca(v(A).temperatura_liquido_C, esp, 0.01) && v(A).hielo_g === 0 && cerca(v(A).agua_g, 220, 1e-9) && se === 1, `200 g a 23 °C con 20 g de hielo: ${f(v(A).temperatura_liquido_C)} °C (a mano ${f(esp)}); avisa una vez que se acabó`);
  const B = vaso({ agua_g: 100, temperatura_C: 20, hielo_g: 100 }); B.darPasos(12000);
  const fun = (100 * 4.186 * 20 + 100 * CV / 1000 * 20) / 334;
  ok(cerca(v(B).temperatura_liquido_C, 0, 0.01) && cerca(100 - v(B).hielo_g, fun, 0.05), `si sobra hielo se queda en 0 °C y se funden ${f(100 - v(B).hielo_g)} g (a mano ${f(fun)})`);
  const C = vaso({ agua_g: 100, temperatura_C: 0, hielo_g: 50, hielo_C: -18 }); C.darPasos(12000);
  const hel = (50 * 2.09 * 18 - 100 * CV / 1000 * 20) / 334;
  ok(cerca(v(C).temperatura_liquido_C, 0, 0.02) && cerca(v(C).hielo_g - 50, hel, 0.05), `el hielo a −18 °C hace crecer hielo: ${f(v(C).hielo_g - 50)} g (a mano ${f(hel)})`);
  // con calor: la energía que entra se va en fundir; mientras haya bastante hielo el agua no sube de 3 °C, y luego sube sola
  const D = vaso({ agua_g: 150, temperatura_C: 0, hielo_g: 100 }); D.fuente("vaso", { potencia_W: 250 }); const nivel = v(D).nivel_mL; let alta = 0, salto = 0, ta = v(D).temperatura_liquido_C, ga = 100;
  while (v(D).hielo_g > 40) { D.darPasos(1); const o = v(D); alta = Math.max(alta, o.temperatura_liquido_C); if (o.hielo_g > ga + 1e-9 && o.temperatura_liquido_C > 0.01) salto = 9; ga = o.hielo_g; }
  const lim = 250 / (2000 * 6 * 0.04 / (917 * 0.01) * (1 + 40 / 210));      // a mano: la diferencia que hace falta para pasar 250 W al hielo que queda
  ok(alta < lim && cerca(v(D).nivel_mL, nivel, 1e-6), `250 W, agitando y con hielo picado: con más de 40 g de hielo llega a ${f(alta)} °C (a mano, menos de ${f(lim)}), y el nivel no cambia al fundirse`);
  ta = v(D).temperatura_liquido_C; while (D.t_s < 400) { D.darPasos(1); const t = v(D).temperatura_liquido_C; salto = Math.max(salto, Math.abs(t - ta)); ta = t; }
  ok(v(D).hielo_g === 0 && ta > 30 && salto < 0.05, `se acaba el hielo y sube a ${f(ta, 1)} °C, sin saltos (el paso más grande, ${salto.toFixed(3)} °C)`);
  const Q = (100 * 334 + 250 * 4.186 * ta + 100 * CV / 1000 * (D.ver("vaso").temperatura_C - 20)) / 1000;
  ok(cerca(Q, 250 * D.t_s / 1000, 0.02), `y la cuenta cierra: ${f(Q)} kJ guardados contra ${f(250 * D.t_s / 1000)} kJ que entraron`);
  const quieto = vaso({ agua_g: 200, temperatura_C: 23, hielo_g: 50 }, {}, 2); quieto.agitar("vaso", 0); const mov = vaso({ agua_g: 200, temperatura_C: 23, hielo_g: 50 }, {}, 2); quieto.darPasos(600); mov.darPasos(600);
  ok(v(quieto).hielo_g > v(mov).hielo_g + 5 && v(quieto).hielo_g > 30, `no desaparece de golpe: a los 30 s quedan ${f(v(quieto).hielo_g, 1)} g quieto y ${f(v(mov).hielo_g, 1)} g agitando`);
  const S = vaso({ hielo_g: 80, hielo_C: -10, temperatura_C: 20 }); S.fuente("vaso", { potencia_W: 200 }); let max = 0, min = 99; for (let k = 0; k < 1500; k++) { S.darPasos(1); max = Math.max(max, v(S).temperatura_liquido_C); min = Math.min(min, v(S).temperatura_liquido_C); }
  ok(max < 12 && min >= -10.001 && v(S).hielo_g < 80, `solo hielo, sin agua: empieza a fundirse sin picos (de ${f(min, 1)} a ${f(max, 1)} °C)`);
  // sacarlo, verter y lo que no se puede
  const E = vaso({ agua_g: 100, temperatura_C: 10, hielo_g: 40 }); E.derramar("vaso", { masa_g: 1e6, hielo_g: 1e6 }); E.darPasos(1);
  ok(v(E).hielo_g === 0 && v(E).agua_g === 0 && peor(E) < 1e-9, "vaciar el vaso con todo y hielo, y el libro cierra");
  ok(lanza(() => vaso({ hielo_g: 5, hielo_C: 3 }).armar(), /no puede pasar de 0/) && lanza(() => vaso({ solido_g: { agua: 5 } }).armar(), /hielo_g/), "hielo a más de 0 °C o como «sólido»: error con nombre");
  const G = vaso({ agua_g: 100, temperatura_C: 10, hielo_g: 40, disuelto_g: { sal: 5 } }); G.darPasos(1);
  ok(/0 °C/.test(v(G).no_se_simula || "") && vaso({ agua_g: 100, hielo_g: 40, temperatura_C: 5 }).ver("vaso").no_se_simula === null, "con sal lo dice: ahí funde bajo 0 °C y no se simula");
  // revoltijo al azar con guardado a la mitad
  let r = 7; const az = () => (r = (r * 48271) % 2147483647) / 2147483647; let falla = 0, H = vaso({ agua_g: 120, temperatura_C: 15, hielo_g: 30 });
  for (let k = 0; k < 400; k++) {
    const q = az();
    if (q < 0.2) H.poner("vaso", { hielo_g: az() * 30, hielo_C: -20 * az() }); else if (q < 0.4) H.poner("vaso", { agua_g: az() * 40, temperatura_C: az() * 95 }); else if (q < 0.55) H.derramar("vaso", { masa_g: az() * 80, hielo_g: az() * 20 });
    else if (q < 0.8) H.fuente("vaso", { potencia_W: az() * 900 - 200 }); else H.agitar("vaso", az());
    H.darPasos(1 + ((az() * 60) | 0)); const o = v(H); if (!(o.temperatura_liquido_C > -60 && o.temperatura_liquido_C < 110 && o.hielo_g >= 0 && o.agua_g >= 0) || H.fallas) falla++;
    if (k === 200) { const txt = H.guardar(), J = vaso({ agua_g: 120, temperatura_C: 15, hielo_g: 30 }); J.cargar(txt); if (J.huella() !== H.huella()) falla += 1000; H = J; }
  }
  ok(falla === 0 && peor(H) < 1e-9, `400 acciones al azar con hielo: ${falla} fallas, libros en ${peor(H).toExponential(1)}`);
}

console.log("Determinismo, guardar y cargar");
let HUELLA = ""; const HUELLA_REF = "6351b26e7b7e8dd7";
{
  const guion = guionDePrueba;
  const TOTAL = PASOS_PRACTICA, op = { depurar: false };
  const A = mesa3(op); for (let k = 0; k < TOTAL; k++) { guion(A, k); A.darPasos(1); }
  const B = mesa3(op); for (let k = 0; k < TOTAL; k += 200) { for (let j = 0; j < 200; j++) if (PASOS_CON_ACCION.includes(k + j)) { B.darPasos(k + j - B.paso); guion(B, k + j); } B.darPasos(k + 200 - B.paso); }
  ok(A.huella() === B.huella() && A.paso === TOTAL && B.paso === TOTAL, `de 1 en 1 o de 200 en 200 pasos: misma huella (${A.huella()})`);
  const C = mesa3(op); C.factor = 64; let k = 0; while (C.paso < TOTAL) { while (k <= C.paso) guion(C, k++); const antes = C.paso; C.cuadro(1000 / 60 / 64 * 3); if (C.paso === antes) C.cuadro(50 / 64); }
  ok(C.huella() === A.huella() || C.paso !== TOTAL, "por cuadros con tiempo acelerado: misma huella");
  const D = mesa3(op); for (let j = 0; j < 3333; j++) { guion(D, j); D.darPasos(1); }
  const txt = D.guardar(), F = mesa3(op); F.cargar(txt);
  ok(F.huella() === D.huella(), "guardar y cargar deja el mismo estado, bit a bit");
  for (let j = 3333; j < TOTAL; j++) { guion(F, j); F.darPasos(1); }
  ok(F.huella() === A.huella(), "… y seguir después de cargar llega a la misma huella");
  const G = mesa3({ depurar: true }); for (let j = 0; j < TOTAL; j++) { guion(G, j); G.darPasos(1); }
  ok(G.huella() === A.huella(), "con depuración (auditoría en cada paso) el resultado es el mismo");
  ok(lanza(() => { const Z = mundo(); Z.objeto("x", { material: "vidrio", masa_g: 1, area_aire_cm2: 1 }); Z.cargar(txt); }, /otra versión o de otra mesa/), "un guardado de otra mesa no se carga");
  ok(peor(A) < 1e-9 && A.fallas === 0 && A.ver("capsula").hierve === false, `8000 pasos (400 s): libros en ${peor(A).toExponential(1)} y sin fallas`);
  HUELLA = A.huella();
  const o1 = A.ver("vaso"), e1 = A.estado(); A.darPasos(1);
  ok(A.ver("vaso") === o1 && A.estado() === e1, "M.ver(id) y M.estado() regresan siempre el mismo objeto (nada nuevo por cuadro)");
  // regresión: si un cambio mueve esta huella, se justifica en docs/ollin-cambios.md (docs/motor.md §5.8 y §13)
  ok(huellaDePractica({ crearMundo, termico, calibracion: CAL }).huella === HUELLA, "la práctica empaquetada (la que corre la página de prueba) da la misma huella");
  ok(HUELLA === HUELLA_REF, `huella de la práctica de 8000 pasos: ${HUELLA} (referencia ${HUELLA_REF})`);
}

console.log("Mono del motor: acciones al azar, nada truena y los libros cuadran");
{
  let s = 20261216; const azar = () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const M = crearMundo({ modulos: [termico], calibracion: calib({ termico: { h_aire_W_m2K: 8, emisividad: 0.9, k_e_kg_s_m2_Pa: 5e-8 } }), depurar: false });
  const rec = ["vaso", "capsula", "tubo"], obj = [...rec, "tela", "pinza"];
  for (const id of rec) M.objeto(id, { material: "vidrio", masa_g: 20 + 80 * azar(), area_aire_cm2: 100, capacidad_mL: 100, area_mojada_cm2: 40, area_superficie_cm2: 20 });
  M.objeto("tela", { material: "hierro", masa_g: 40, area_aire_cm2: 200 }).objeto("pinza", { material: "madera", masa_g: 15, area_aire_cm2: 40 });
  M.flama("mechero", { boca_m: [0, 0.14, 0] });
  const de = (l) => l[Math.floor(azar() * l.length)], p = () => [(azar() - 0.5) * 0.2, 0.1 + azar() * 0.2, (azar() - 0.5) * 0.2];
  let rechazadas = 0, hechas = 0;
  M.armar();
  for (let k = 0; k < 6000; k++) {
    const r = azar();
    try {
      if (r < 0.14) M.poner(de(rec), azar() < 0.5 ? { agua_g: azar() * 30, temperatura_C: azar() * 90 } : { etanol_g: azar() * 5, disuelto_g: { sal: azar() * 3 }, solido_g: { arena: azar() * 4, sal: azar() * 4 } });
      else if (r < 0.27) M.verter(de(rec), de(rec), { masa_g: azar() * 60 });
      else if (r < 0.28) M.derramar(de(rec), { masa_g: azar() * 20 });
      else if (r < 0.4) M.contacto(de(obj), de(obj), azar() < 0.5 ? { area_cm2: azar() * 30 } : { conductancia_W_K: azar() * 50 });
      else if (r < 0.48) M.soltar(de(obj), de(obj));
      else if (r < 0.62) M.mover(de(obj), azar() < 0.15 ? null : p());
      else if (r < 0.76) M.flama("mechero", { llave_grados: azar() * 120, collarin_grados: azar() * 120, encendida: azar() < 0.8, boca_m: azar() < 0.1 ? p() : undefined });
      else if (r < 0.84) M.fuente(de(obj), { potencia_W: (azar() - 0.2) * 600, al_contenido: azar() < 0.3 });
      else if (r < 0.9) M.ambiente({ altitud_m: azar() * 4000, temperatura_C: 5 + azar() * 30, humedad: azar(), corriente: azar() });
      else if (r < 0.95) M.agitar(de(rec), azar());
      else M.mano(azar() < 0.2 ? null : p(), { sostiene: azar() < 0.4 ? de(obj) : null });
      hechas++;
    } catch { rechazadas++; }
    M.darPasos(1 + Math.floor(azar() * 30));
  }
  let finitos = true; for (const id of obj) { const v = M.ver(id); for (const x of Object.values(v)) if (typeof x === "number" && !(x - x === 0)) finitos = false; }
  ok(M.fallas === 0 && M.descartes === 0, `${hechas} acciones al azar en ${M.paso} pasos (${f(M.t_s / 60, 0)} min de mundo): ${M.fallas} fallas, ${rechazadas} rechazadas antes de entrar`);
  ok(finitos && peor(M) < 1e-9, `todo lo que se ve es un número y los libros cuadran (${peor(M).toExponential(1)})`);
}

console.log("Sal «disuelta» sin agua (térmico 1.6.1, reporte de C)");
{
  const M = mundo(); M.objeto("capsula", { material: "porcelana", masa_g: 85, area_aire_cm2: 60, capacidad_mL: 75, area_mojada_cm2: 30 });
  M.poner("capsula", { disuelto_g: { sal: 2 } }); M.darPasos(2); let v = M.ver("capsula");
  ok(v.solido_g.sal > 1.999 && v.disuelto_g.sal === 0, `sin agua queda sólida (${v.solido_g.sal.toFixed(3)} g)`);
  M.poner("capsula", { agua_g: 20 }); M.darPasos(20 * 600); v = M.ver("capsula"); ok(v.disuelto_g.sal > 0.5 && Math.abs(v.disuelto_g.sal + v.solido_g.sal - 2) < 1e-9, `con agua se vuelve a disolver (${v.disuelto_g.sal.toFixed(2)} g) y no se pierde nada`);
}
console.log("Dentro de la flama azul (térmico 1.6.0, pedido 24 de C)");
{
  const B = [0, 0.14, 0], en = (/** @type {any} */ M, /** @type {number} */ r, /** @type {number} */ y) => M.enFlama("mechero", [r, B[1] + y, 0]);
  const arma = (/** @type {number} */ llave, collarin = 60) => { const M = mundo(); M.flama("mechero", { boca_m: B, llave_grados: llave, collarin_grados: collarin, encendida: true }); M.darPasos(1); return M; };
  const M = arma(60), alto = M.ver("mechero").cono_m;
  ok(M.ver("mechero").tipo_de_flama === "azul" && cerca(alto, 0.025, 0.003), `con la llave a dos tercios el cono mide ${f(alto * 1000, 1)} mm`);
  ok(arma(90).ver("mechero").cono_m > alto && arma(40).ver("mechero").cono_m < alto, "más gas, cono más alto; menos gas, más bajo");
  const c = en(M, 0, 0.006); ok(c.zona === "cono" && c.temperatura_C.join() === "300,350" && !c.prende && c.honda_m > 0, "adentro del cono: 300 a 350 °C y nada prende");
  const p = en(M, 0, alto); ok(p.zona === "punta" && p.temperatura_C.join() === "1200,1500" && p.prende, "en la punta: 1200 a 1500 °C");
  const w = en(M, 0.00532 * (1 - 0.006 / alto), 0.006); ok(w.zona === "pared" && w.prende && w.temperatura_C === null, "la pared prende; su temperatura no tiene fuente y no se inventa");
  ok(en(M, 0.012, 0.02).zona === "envoltura" && en(M, 0.012, 0.02).temperatura_C === null && en(M, 0.09, 0.02).zona === "fuera" && en(M, 0, -0.01).zona === "fuera", "envoltura, fuera y debajo de la boca");
  ok(en(arma(90), 0, 0.02).zona === "cono" && en(arma(26), 0, 0.02).prende, "el cerillo a 2 cm de la boca: con mucho gas sigue adentro; con poco, la punta baja y lo alcanza");
  const A = arma(60, 5); ok(A.ver("mechero").cono_m === null && en(A, 0, 0.006).zona === "fuera", "la flama amarilla no tiene cono");
  const antes = M.huella(); en(M, 0, 0.01); ok(M.huella() === antes, "preguntar no cambia nada");
}

console.log("Costo de un paso (mesa de 3 recipientes, tela y pinza; informativo)");
{
  const M = mesa3({ depurar: false }); M.fuente("tela", { potencia_W: 250 }); M.darPasos(2000);
  const ms = []; for (let k = 0; k < 400; k++) { const t = performance.now(); M.darPasos(50); ms.push((performance.now() - t) / 50 * 1000); }
  ms.sort((a, b) => a - b);
  console.log(`  …   mediana ${f(ms[200])} µs · p95 ${f(ms[380])} µs por paso (${M.interno().N} entidades)`);
  ok(ms[380] < 2500, "p95 de un paso: menos de 2.5 ms (5 % del paso de 50 ms)");
}

console.log(`\nhuella de referencia de la práctica de 8000 pasos: ${HUELLA}`);
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN");
process.exit(mal ? 1 : 0);
