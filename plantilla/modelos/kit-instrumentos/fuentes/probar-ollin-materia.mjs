// Ollin · módulo de materia (kit/ollin/materia.js, PROTOTIPO) contra cuentas hechas aparte (docs/ollin-materia.md):
// oleaje (frecuencia e inclinación), derrame con la masa conservada, remolino, arena que se asienta por tamaño, la
// pila con su ángulo de reposo, errores con nombre, determinismo, convivencia con el térmico y las causas (M.porque).
// En node, sin navegador ni semáforo. Los números esperados se calcularon a mano: no salen del código que se prueba.
// uso: node probar-ollin-materia.mjs
import { crearMundo } from "../../../interactivos/kit/ollin/nucleo.js";
import { termico } from "../../../interactivos/kit/ollin/termico.js";
import { materia } from "../../../interactivos/kit/ollin/materia.js";
import CAL_CALOR from "../../../interactivos/kit/ollin/datos/calibracion.json" with { type: "json" };
import CAL_MAT from "../../../interactivos/kit/ollin/datos/calibracion-materia.json" with { type: "json" };
import TABLA from "../../../interactivos/kit/ollin/datos/materia.json" with { type: "json" };
import TERMO from "../../../interactivos/kit/ollin/datos/termico.json" with { type: "json" };
import { crearContenido, indiceSustancias } from "../../../interactivos/kit/mezcla.js";
import SUSTANCIAS from "../../../datos-instrumentos/sustancias.json" with { type: "json" };

let mal = 0;
const ok = (c, t, extra = "") => { if (!c) { mal++; console.log("  MAL", t, extra); } else console.log("  ok ", t); };
const cerca = (a, b, tol) => Math.abs(a - b) <= tol;
const peor = (M) => Math.max(...M.auditar().map((a) => a.relativo));
const lanza = (fn, re) => { try { fn(); } catch (e) { return re.test(e.message); } return false; };
const CAL = { ...CAL_CALOR, ...CAL_MAT };
const calib = (cambios = {}) => { const c = structuredClone(CAL); for (const [ruta, v] of Object.entries(cambios)) { const p = ruta.split("."); let o = c.materia; for (const k of p.slice(0, -1)) o = o[k]; o[p.at(-1)] = v; } return c; };
// Mesa de prueba: un vaso de 60 mm de diámetro interior y 60 mm de alto (caben π × 3² × 6 = 169.646 mL) sobre la mesa.
// Con 84.67 g de agua (998.2 kg/m³) el líquido llega a 30.000 mm.
const MESA = { material: "madera", masa_g: 5000, area_aire_cm2: 2000, capacidad_mL: 5000, area_superficie_cm2: 100, area_mojada_cm2: 100 };
const VASO = { material: "borosilicato", masa_g: 100, area_aire_cm2: 200, capacidad_mL: 170, area_superficie_cm2: 28.3, area_mojada_cm2: 85, radio_interior_mm: 30, alto_mm: 60, derrama_en: "mesa" };
const mundo = (c = CAL, vaso = VASO, mods = [termico, materia]) => { const M = crearMundo({ modulos: mods, calibracion: c, depurar: true }); M.objeto("mesa", MESA); M.objeto("vaso", vaso); return M; };
const oir = (M, ...evs) => { const l = []; for (const k of evs) M.cuando(k, (e) => l.push(e)); return l; };
// lo que hay de masa en vaso + mesa + lo que se fue al ambiente, en gramos
const total = (M) => { let v = 0; for (const id of ["vaso:contenido", "mesa:contenido"]) for (const r of M.balance(id)) if (r.libro.startsWith("masa") && r.a === "ambiente") v += r.cantidad * 1e3; return M.masa_g("vaso") - 100 + M.masa_g("mesa") - 5000 + v; };

console.log("0. Los datos");
{
  ok(TERMO.sustancias.agua.densidad_kg_m3.valor === 998.2, "la densidad del agua de termico.json es 998.2 kg/m³ (las cuentas de abajo la usan)");
  const repetidos = []; for (const [id, m] of Object.entries(TABLA.materiales)) for (const k of Object.keys(m)) if (TERMO.sustancias[id]?.[k] !== undefined || TERMO.materiales?.[id]?.[k] !== undefined) repetidos.push(`${id}.${k}`);
  ok(!repetidos.length, "materia.json no repite ningún dato de termico.json (una sola tabla, sin duplicar)", repetidos.join(", "));
  const sinFuente = []; const mira = (o, ruta) => { if (o && typeof o === "object" && !Array.isArray(o)) { if ("valor" in o || "expresion" in o) { if (o.valor === null ? !o.verificar : !o.fuente) sinFuente.push(ruta); } else for (const [k, v] of Object.entries(o)) mira(v, `${ruta}.${k}`); } };
  mira(TABLA.materiales, "materiales"); mira(TABLA.formulas, "formulas");
  ok(!sinFuente.length, "cada dato de materia.json trae fuente, o es nulo y dice «verificar»", sinFuente.join(", "));
  ok(["agua", "agua_salada", "sal", "arena", "vidrio", "porcelana", "acero", "hule", "papel"].every((k) => typeof TABLA.materiales[k]?.sonido === "string"), "los 9 materiales están y cada uno declara su sonido");
}

console.log("1. Oleaje: frecuencia del primer modo e inclinación");
{
  // ω² = (1.8412 × 9.80665 ÷ 0.030) × tanh(1.8412 × 30 ÷ 30) = 601.868 × 0.950911 = 572.323 → ω = 23.9233 rad/s → T = 0.26264 s
  const M = mundo(calib({ "oleaje.freno": 1e-7 })); M.poner("vaso", { agua_g: 84.67 }); M.darPasos(2);
  ok(cerca(M.ver("vaso").nivel_mm, 30, 0.001), `84.67 g de agua llegan a ${M.ver("vaso").nivel_mm.toFixed(3)} mm (a mano 30.000)`);
  M.sacudir("vaso", { golpe_x_m_s: 0.01 });
  const t = []; let y0 = M.ver("vaso").superficie_grados_x, t0 = M.t_s;
  while (t.length < 21 && M.t_s < 30) { M.darPasos(1); const y1 = M.ver("vaso").superficie_grados_x; if (y0 > 0 && y1 <= 0) t.push(t0 + (M.t_s - t0) * y0 / (y0 - y1)); y0 = y1; t0 = M.t_s; }
  const T = (t[20] - t[0]) / 20;
  ok(cerca(T, 0.26264, 0.0005), `periodo del oleaje sin freno: ${T.toFixed(5)} s (a mano 0.26264)`);
  // empujón sostenido de 1 m/s²: la superficie queda perpendicular a la gravedad aparente: −1 ÷ 9.80665 rad = −5.8426°
  const W = mundo(calib({ "oleaje.freno": 0.5 })); W.poner("vaso", { agua_g: 84.67 }); W.sacudir("vaso", { acel_x_m_s2: 1 }); W.darPasos(200);
  ok(cerca(W.ver("vaso").superficie_grados_x, -5.8426, 0.001), `con 1 m/s² sostenido la superficie queda a ${W.ver("vaso").superficie_grados_x.toFixed(4)}° (a mano −5.8426)`);
  // un golpecito y a esperar: sale «oleaje» y después «se_calma», una vez cada uno
  const V = mundo(), ev = oir(V, "oleaje", "se_calma"); V.poner("vaso", { agua_g: 84.67 }); V.darPasos(2); V.sacudir("vaso", { golpe_x_m_s: 0.05 }); V.darPasos(600);
  ok(ev.length === 2 && ev[0].evento === "oleaje" && ev[1].evento === "se_calma" && V.ver("vaso").en_calma, `un golpecito: «oleaje» y luego «se_calma» (a los ${(ev[1]?.paso * 0.05).toFixed(1)} s con el freno de prueba)`);
  ok(V.ver("vaso").derramado_g === 0, "con 30 mm libres ese golpecito no derrama nada");
}

console.log("2. Derrame: lo que sale del vaso llega a la mesa");
{
  // más de lo que cabe: 200 g son 200.3606 mL; caben 169.6460 → sobran 30.7146 mL = 30.659 g
  const M = mundo(), ev = oir(M, "derrame"); M.poner("vaso", { agua_g: 200 }); M.darPasos(3);
  const v = M.ver("vaso");
  ok(cerca(v.derramado_g, 30.659, 0.01) && ev.length === 1 && cerca(M.masa_g("mesa") - 5000, 30.659, 0.01), `200 g en un vaso de 169.6 mL: se derraman ${v.derramado_g.toFixed(3)} g (a mano 30.659) y están en la mesa; un solo evento`);
  ok(cerca(total(M), 200, 1e-9), `vaso + mesa + vapor = ${total(M).toFixed(9)} g (salieron 200 del estante)`);
  // oleaje: 150 g → 53.15 mm, quedan 6.85 mm libres; un jalón de 0.3 m/s levanta la orilla más que eso
  const W = mundo(), ew = oir(W, "derrame"); W.poner("vaso", { agua_g: 150, disuelto_g: { sal: 10 } }); W.darPasos(2);
  const antes = W.ver("vaso").liquido_mL; W.sacudir("vaso", { golpe_x_m_s: 0.3 }); W.darPasos(400);
  const w = W.ver("vaso"), enMesa = W.masa_g("mesa") - 5000;
  ok(w.derramado_g > 1 && ew.length >= 1 && w.liquido_mL < antes && enMesa > 0.9 * w.derramado_g && enMesa <= w.derramado_g, `un jalón de 0.3 m/s con el vaso casi lleno derrama ${w.derramado_g.toFixed(2)} g: están en la mesa (menos lo que el charco ya evaporó: ${(w.derramado_g - enMesa).toFixed(4)} g)`);
  ok(cerca(total(W), 160, 1e-9), `la cuenta cuadra con sal disuelta: ${total(W).toFixed(9)} g de 160`);
  const sal = W.ver("mesa").disuelto_g.sal;
  ok(cerca(sal / w.derramado_g, 10 / 160, 1e-6), `lo derramado lleva la sal en la misma proporción: ${sal.toFixed(4)} g de sal en la mesa (10 ÷ 160 del charco)`);
  ok(W.fallas === 0 && M.fallas === 0 && W.reportes.length === 0, "ningún paso falló y los libros cuadran (auditoría del núcleo en cada paso)");
}

console.log("3. Remolino");
{
  // giro de 12 rad/s en un vaso de 30 mm de radio: hundimiento = 12² × 0.03² ÷ (2 × 9.80665) = 6.6078 mm
  const M = mundo(); M.poner("vaso", { agua_g: 84.67 }); M.revolver("vaso", { giro_rad_s: 12 }); M.darPasos(200);
  let v = M.ver("vaso");
  ok(cerca(v.giro_rad_s, 12, 1e-3) && cerca(v.hundimiento_mm, 6.6078, 0.002) && cerca(v.agita, 1, 1e-4), `revolviendo a 12 rad/s: el líquido gira a ${v.giro_rad_s.toFixed(3)} y el centro se hunde ${v.hundimiento_mm.toFixed(4)} mm (a mano 6.6078)`);
  // al sacar el agitador se frena solo: cada paso ÷ (1 + 0.05 ÷ 4); en 80 pasos (4 s) queda 12 × 1.0125⁻⁸⁰ = 4.4420
  M.revolver("vaso", { giro_rad_s: 0 }); M.darPasos(80); v = M.ver("vaso");
  ok(cerca(v.giro_rad_s, 4.442, 0.002), `4 s después de sacar el agitador gira a ${v.giro_rad_s.toFixed(4)} rad/s (a mano 4.4420, con el freno de prueba)`);
  ok(lanza(() => M.revolver("vaso", { giro_rad_s: -1 }), /no puede ser negativo/), "giro negativo: error con nombre");
}

console.log("4. Arena que se asienta por tamaño");
{
  // líquido de 30 mm; se revuelve y el giro se corta de golpe (frena_s = 0.001). Cada paso: ÷ (1 + caída × 0.05 ÷ 0.030)
  //   fina 0.021 m/s → 0.966184 por paso; media 0.053 → 0.918836; gruesa 0.10 → 0.857143. En 20 pasos: 0.5026 · 0.1840 · 0.0458
  const M = mundo(calib({ "remolino.frena_s": 0.001 })), ev = oir(M, "turbio", "se_aclara"); M.poner("vaso", { agua_g: 84.67, solido_g: { arena: 10 } });
  M.darPasos(2); ok(M.ver("vaso").arena_suspendida_g === 0, "la arena recién echada y sin revolver está en el fondo");
  M.revolver("vaso", { giro_rad_s: 12 }); M.darPasos(200);
  let v = M.ver("vaso"); const s0 = [...v.suspendido_por_clase];
  ok(s0.every((s) => s > 0.99) && v.turbio && cerca(v.arena_suspendida_g, 10, 0.1), `revolviendo, las tres clases quedan en suspensión (${v.arena_suspendida_g.toFixed(2)} g de 10) y el agua está turbia`);
  M.revolver("vaso", { giro_rad_s: 0 }); M.darPasos(2);                       // dos pasos para que el giro baje de los tres umbrales
  const s2 = [...M.ver("vaso").suspendido_por_clase]; M.darPasos(20); v = M.ver("vaso");
  const r = v.suspendido_por_clase.map((s, k) => s / s2[k]);
  ok(cerca(r[0], 0.5026, 0.002) && cerca(r[1], 0.184, 0.002) && cerca(r[2], 0.0458, 0.002), `1 s después queda en suspensión: fina ${r[0].toFixed(4)}, media ${r[1].toFixed(4)}, gruesa ${r[2].toFixed(4)} (a mano 0.5026 · 0.1840 · 0.0458): la gruesa cae primero`);
  M.darPasos(600); v = M.ver("vaso");
  ok(ev.length === 2 && ev[0].evento === "turbio" && ev[1].evento === "se_aclara" && !v.turbio && cerca(v.arena_asentada_g, 10, 0.01), "el agua se aclara sola: «turbio» y «se_aclara», una vez cada uno; la arena está otra vez en el fondo");
  // 5 · la pila: 10 g de arena (1555 kg/m³ a granel, 34°): V = 6.4309 cm³; r = ∛(3 V ÷ (π tan 34°)) = 20.88 mm; alto = r tan 34° = 14.08 mm
  ok(cerca(v.pila.radio_mm, 20.88, 0.02) && cerca(v.pila.alto_mm, 14.08, 0.02) && cerca(v.pila.g, 10, 0.01), `la pila es un cono de ${v.pila.radio_mm.toFixed(2)} mm de radio y ${v.pila.alto_mm.toFixed(2)} mm de alto (a mano 20.88 y 14.08)`);
  // 150 g no caben como cono en 30 mm de radio: capa pareja con copete. cono = π × 0.03³ × 0.67451 ÷ 3 = 19.071 cm³;
  //   alto = (96.463 − 19.071) cm³ ÷ 28.274 cm² + 30 × 0.67451 = 27.37 + 20.24 = 47.61 mm
  const W = mundo(); W.poner("vaso", { solido_g: { arena: 150 } }); W.darPasos(2);
  ok(cerca(W.ver("vaso").pila.alto_mm, 47.61, 0.05) && W.ver("vaso").pila.radio_mm === 30, `150 g de arena llenan el fondo: ${W.ver("vaso").pila.alto_mm.toFixed(2)} mm de alto con copete (a mano 47.61)`);
}

console.log("5. Errores con nombre");
{
  const sin = (k) => { const v = { ...VASO }; delete v[k]; return v; };
  ok(lanza(() => mundo(CAL, sin("alto_mm")).darPasos(1), /falta un dato: vaso\.alto_mm/), "vaso sin alto_mm: no se arma y dice cuál falta");
  ok(lanza(() => mundo(CAL, sin("derrama_en")).darPasos(1), /falta un dato: vaso\.derrama_en/), "vaso sin derrama_en: no hay valor por omisión");
  ok(lanza(() => mundo(CAL, { ...VASO, derrama_en: "piso" }).darPasos(1), /piso/), "derrama_en apunta a algo que no existe: error");
  ok(lanza(() => { const M = mundo(CAL, sin("radio_interior_mm")); M.sacudir("vaso", { golpe_x_m_s: 1 }); M.darPasos(1); }, /no es un recipiente de materia/), "sin radio_interior_mm el vaso no es de materia: sacudirlo lo dice");
  ok(lanza(() => mundo(CAL_CALOR).darPasos(1), /falta en la calibración: materia\./), "sin calibración de materia: no se arma");
  ok(lanza(() => mundo(calib({ "arena.clases": [{ nombre: "a", grano_mm: 1, fraccion: 0.5, caida_m_s: 0.1 }, { nombre: "b", grano_mm: 1, fraccion: 0.2, caida_m_s: 0.1 }, { nombre: "c", grano_mm: 1, fraccion: 0.2, caida_m_s: 0.1 }] })).darPasos(1), /deben sumar 1/), "clases de arena que no suman 1: error");
  ok(lanza(() => { const M = crearMundo({ modulos: [materia], calibracion: CAL }); M.objeto("mesa", MESA); M.objeto("vaso", VASO); M.darPasos(1); }, /necesita el módulo «termico»/), "materia sin el térmico en la mesa: lo dice");
  ok(lanza(() => { const M = mundo(); M.sacudir("vaso", { fuerza: 1 }); }, /no entiende «fuerza»/) || lanza(() => { const M = mundo(); M.darPasos(1); M.sacudir("vaso", { fuerza: 1 }); M.darPasos(1); }, /no entiende «fuerza»/), "nombre desconocido en sacudir");
}

console.log("6. Determinismo, guardar y cargar, y convivencia con el térmico");
{
  const practica = (M) => { M.poner("vaso", { agua_g: 120, solido_g: { arena: 8, sal: 6 } }); M.darPasos(20); M.revolver("vaso", { giro_rad_s: 9 }); M.darPasos(100); M.sacudir("vaso", { golpe_x_m_s: 0.4 }); M.darPasos(60); M.revolver("vaso", { giro_rad_s: 0 }); M.darPasos(200); return M; };
  const A = practica(mundo()), B = practica(mundo());
  ok(A.huella() === B.huella(), `la misma práctica dos veces da la misma huella (${A.huella()})`);
  const C = mundo(); C.poner("vaso", { agua_g: 120, solido_g: { arena: 8, sal: 6 } }); C.darPasos(20); C.revolver("vaso", { giro_rad_s: 9 }); C.darPasos(100);
  const D = mundo(); D.poner("vaso", {}); D.cargar(C.guardar());
  for (const X of [C, D]) { X.sacudir("vaso", { golpe_x_m_s: 0.4 }); X.darPasos(60); X.revolver("vaso", { giro_rad_s: 0 }); X.darPasos(200); }
  ok(C.huella() === A.huella() && D.huella() === A.huella(), "guardar a media práctica y cargar en otra mesa: termina en la misma huella");
  // sin sacudir ni revolver, el térmico hace lo mismo con materia que sin ella
  const solo = mundo(CAL, VASO, [termico]), junto = mundo();
  for (const X of [solo, junto]) { X.poner("vaso", { agua_g: 100, solido_g: { sal: 20 }, temperatura_C: 60 }); X.darPasos(600); }
  const a = solo.ver("vaso"), b = junto.ver("vaso");
  ok(a.temperatura_liquido_C === b.temperatura_liquido_C && a.agua_g === b.agua_g && a.disuelto_g.sal === b.disuelto_g.sal, `con la mesa quieta el térmico da lo mismo con materia que sin ella (${b.temperatura_liquido_C.toFixed(4)} °C, ${b.disuelto_g.sal.toFixed(4)} g disueltos)`);
  const v = junto.version;
  ok(v.modulos.materia === "0.1.0" && materia.limites.length >= 6, `M.version: materia ${v.modulos.materia}; límites declarados: ${materia.limites.length}`);
}

console.log("7. Causas: M.porque(evento) con los números de ese paso");
if (typeof mundo().porque !== "function") ok(false, "M.porque no existe todavía en el núcleo");
else {
  // 20 g de sal ya disuelta en 50 g de agua a 22 °C: caben 36 × 50 ÷ 100 = 18 g, sobran 2; para que quepan los 20 harían falta 20 × 100 ÷ 36 = 55.56 g de agua
  const M = mundo(), ev = oir(M, "se_satura"); M.poner("vaso", { agua_g: 50, disuelto_g: { sal: 20 }, temperatura_C: 22 }); M.darPasos(5);
  const c = M.porque("se_satura", "vaso");
  ok(ev.length === 1 && c && c.evento === "se_satura" && c.id === "vaso" && c.paso === ev[0].paso && c.causa === "disuelto_llega_al_maximo" && c.sustancia === "sal", `«se_satura» trae su causa: ${c?.causa} de ${c?.sustancia} (paso ${c?.paso})`);
  ok(c && cerca(c.datos.maximo_g, 18, 0.05) && cerca(c.datos.disuelto_g, c.datos.maximo_g, 0.05) && cerca(c.datos.agua_g, 50, 0.1) && cerca(c.datos.sin_disolver_g, 2, 0.1), `con los números de ese paso: ${c?.datos.disuelto_g.toFixed(2)} g disueltos de ${c?.datos.maximo_g.toFixed(2)} que caben en ${c?.datos.agua_g.toFixed(2)} g de agua (a mano 18.00), ${c?.datos.sin_disolver_g.toFixed(2)} g sin disolver`);
  ok(c && typeof c.regla === "string" && Object.keys(c.datos).every((k) => typeof c.datos[k] === "number") && Array.isArray(c.que_lo_cambiaria), "trae regla (texto fijo), datos numéricos y la lista de qué lo cambiaría");
  const agua = c?.que_lo_cambiaria.find((q) => q.que === "agua_g");
  ok(agua && agua.hacia === "mas" && cerca(agua.hasta, 55.56, 0.3), `qué lo cambiaría: más agua, hasta ${agua?.hasta?.toFixed(2)} g para que quepa toda la sal (a mano 55.56)`);
  // la sal en grano que «ya no se disuelve»: el térmico avisa con «cristaliza» al llegar a 98 % del máximo con sólido de sobra (17.64 de 18 g)
  const G = mundo(), eg = oir(G, "cristaliza"); G.poner("vaso", { agua_g: 50, solido_g: { sal: 20 }, temperatura_C: 22 }); G.agitar("vaso", 1); G.darPasos(4000);
  const cg = G.porque("cristaliza", "vaso");
  ok(eg.length === 1 && cg && cg.causa === "queda_solido_y_ya_casi_no_cabe" && cg.paso === eg[0].paso && cg.datos.disuelto_g >= 0.98 * cg.datos.maximo_g - 0.01 && cg.datos.disuelto_g <= cg.datos.maximo_g && cerca(cg.datos.disuelto_g + cg.datos.sin_disolver_g, 20, 0.01), `«cristaliza» (sal en grano que ya no se disuelve): ${cg?.datos.disuelto_g.toFixed(2)} g disueltos de ${cg?.datos.maximo_g.toFixed(2)}, quedan ${cg?.datos.sin_disolver_g.toFixed(2)} g en grano`);
  ok(M.porque(ev[0])?.paso === c.paso, "M.porque(e) con el objeto que entrega M.cuando da la misma causa");
  // los números son los del paso del evento, no los de ahora: se agrega agua y la causa guardada no cambia
  const antes = JSON.stringify(c); M.poner("vaso", { agua_g: 50 }); M.darPasos(200);
  ok(JSON.stringify(M.porque("se_satura", "vaso")) === antes, "la causa guardada no cambia cuando el mundo sigue: son los números de ese paso");
  ok(M.porque("hierve", "vaso") === null && M.porque("oleaje", "vaso") === null, "un evento que no ha ocurrido (o sin causa declarada) regresa null: nunca inventa");
  // derrame por oleaje y por llenar de más
  const W = mundo(); W.poner("vaso", { agua_g: 150 }); W.darPasos(2); W.sacudir("vaso", { golpe_x_m_s: 0.3 }); W.darPasos(40);
  const d = W.porque("derrame", "vaso");
  ok(d && d.causa === "oleaje" && d.datos.orilla_mm > d.datos.libre_mm && cerca(d.datos.libre_mm, 6.85, 0.3) && d.que_lo_cambiaria.some((q) => q.que === "liquido_mL" && q.hacia === "menos"), `«derrame» por oleaje: la orilla subió ${d?.datos.orilla_mm.toFixed(1)} mm y solo había ${d?.datos.libre_mm.toFixed(2)} mm libres (a mano 6.85)`);
  const L = mundo(); L.poner("vaso", { agua_g: 200 }); L.darPasos(3);
  const l = L.porque("derrame", "vaso");
  ok(l && l.causa === "mas_de_lo_que_cabe" && cerca(l.datos.cabe_mL, 169.646, 0.01), `«derrame» por llenar de más: caben ${l?.datos.cabe_mL.toFixed(2)} mL (a mano 169.65)`);
  // las causas no entran al estado: la huella es la misma se pregunte o no
  const X = mundo(), Y = mundo(); for (const Z of [X, Y]) { Z.poner("vaso", { agua_g: 200 }); Z.darPasos(5); } X.porque("derrame", "vaso");
  ok(X.huella() === Y.huella(), "preguntar la causa no mueve la huella (las causas van fuera del estado)");
}

console.log("9. Una sola cuenta: kit/mezcla.js como fachada del libro de masa (parte A)");
{
  // La mesa de la separación: vaso de la mezcla, papel, vaso de abajo, cápsula, la mesa (charco), lo que va en el aire
  // («transito») y lo que se perdió («fuera»). Densidad 1 g/mL en la fachada para comparar con la cuenta vieja, que la supone.
  const S = indiceSustancias(SUSTANCIAS), CAJA = { material: "borosilicato", masa_g: 100, area_aire_cm2: 200, capacidad_mL: 5000, area_superficie_cm2: 28.3, area_mojada_cm2: 85 };
  const IDS = ["vaso", "papel", "abajo", "capsula", "fuera", "transito"];
  const mesa = () => { const M = mundo(CAL, { ...VASO, capacidad_mL: 2200, radio_interior_mm: 60, alto_mm: 200 }); for (const id of IDS.slice(1)) M.objeto(id, CAJA); M.darPasos(1); return M; };
  const fachadas = (M) => Object.fromEntries(IDS.map((id) => [id, crearContenido(S, { mundo: { M, id, transito: "transito" } })]));
  const gramos = (x) => { let g = 0; for (const campo of ["partes", "disuelto", "solidos", "cristales"]) for (const k in x[campo]) g += x[campo][k]; return g; };
  // todo lo que hay en la mesa más el vapor que se fue, en gramos (lo que debe ser igual a lo que salió del estante)
  const enTotal = (M) => { let g = 0; for (const id of [...IDS, "mesa"]) { const v = M.ver(id); for (const o of [v.liquidos_g, v.disuelto_g, v.solido_g]) for (const k in o) g += o[k]; for (const r of M.balance(id + ":contenido")) if (r.libro.startsWith("masa") && r.a === "ambiente") g += r.cantidad * 1e3; } return g; };
  // la misma secuencia que hace separacion.js (verter con 30 % que cae fuera, filtrar, pasar a la cápsula), en las dos cuentas
  const practica = (c, alPerder, paso = () => {}) => {
    c.vaso.agregar("agua", 50); c.vaso.agregar("agua_con_sal", 20, { gramos: { sal: 10 } }); c.vaso.agregar("agua_con_arena", 30, { gramos: { arena: 10 } }); paso();
    c.vaso.agitar(1); paso();
    const parte = c.vaso.sacar(40), cae = parte.sacar(parte.volumen * 0.3, { solidos: "suspendido" }); alPerder(cae); c.papel.agregar(parte); paso();
    c.abajo.agregar(c.papel.sacar(20, { solidos: "ninguno" })); paso();
    c.capsula.agregar(c.abajo.sacar(15)); paso();
  };
  const V = Object.fromEntries(IDS.map((id) => [id, crearContenido(S)])); practica(V, (cae) => V.fuera.agregar(cae), () => { for (const id of IDS) V[id].paso(0.05); });
  const M = mesa(), F = fachadas(M); practica(F, (cae) => F.fuera.agregar(cae), () => M.darPasos(1));
  // Diferencias esperadas (decisión A3: manda Ollin): en 5 pasos se evaporan ≈ 5 × 10⁻⁵ g de agua, y la arena en suspensión la lleva
  // materia.js por tamaño de grano (la cuenta vieja usa una sola exponencial): por eso la arena se compara con 1.5 g de holgura.
  const dif = []; let peorG = 0, peorArena = 0;
  for (const id of IDS) for (const [campo, tol] of [["partes", 1e-3], ["disuelto", 1e-4], ["solidos", 1.5], ["cristales", 1e-4]]) for (const k of new Set([...Object.keys(V[id][campo]), ...Object.keys(F[id][campo])])) {
    const d = Math.abs((V[id][campo][k] || 0) - (F[id][campo][k] || 0)); if (campo !== "solidos") peorG = Math.max(peorG, d); else peorArena = Math.max(peorArena, d); if (d > tol) dif.push(`${id}.${campo}.${k}: vieja ${V[id][campo][k]} · Ollin ${F[id][campo][k]}`);
  }
  ok(!dif.length, `la práctica de separación da los mismos gramos en la cuenta vieja y en la de Ollin (líquido y disuelto: peor diferencia ${peorG.toExponential(1)} g; arena, por el modelo de suspensión: ${peorArena.toFixed(2)} g)`, dif.join(" | "));
  ok(cerca(F.capsula.disuelto.sal, V.capsula.disuelto.sal, 1e-4) && F.capsula.disuelto.sal > 0.5 && cerca(IDS.reduce((a, id) => a + (F[id].solidos.arena || 0), 0), 10, 1e-9), `la sal que llega a la cápsula: ${F.capsula.disuelto.sal.toFixed(6)} g en Ollin, ${V.capsula.disuelto.sal.toFixed(6)} g en la vieja; la arena suma 10 g exactos`);
  ok(cerca(enTotal(M), 120, 1e-9) && peor(M) < 1e-9 && M.fallas === 0, `nada se pierde: en la mesa hay ${enTotal(M).toFixed(9)} g de los 120 que salieron del estante, y los libros cuadran`);
  ok(gramos(F.transito) < 1e-9 && gramos(F.fuera) > 1, `lo que cayó fuera está en «fuera» (${gramos(F.fuera).toFixed(3)} g) y no queda nada en el aire`);
  // la cuenta vieja deja desaparecer lo que nadie recibe; la de Ollin lo deja a la vista en «transito»
  const M2 = mesa(), F2 = fachadas(M2); practica(F2, () => {}, () => M2.darPasos(1));
  ok(gramos(F2.transito) > 1 && cerca(enTotal(M2), 120, 1e-9), `si la página olvida lo que cayó, no desaparece: quedan ${gramos(F2.transito).toFixed(3)} g en «transito» y el total sigue en 120 g`);
  // varias órdenes dentro del mismo paso: la fachada ya cuenta lo que pidió aunque Ollin lo asiente al paso siguiente
  const M3 = mesa(), F3 = fachadas(M3); F3.vaso.agregar("agua", 100); const antes = F3.vaso.volumen; F3.abajo.agregar(F3.vaso.sacar(30));
  ok(antes === 100 && cerca(F3.vaso.volumen, 70, 1e-9) && cerca(F3.abajo.volumen, 30, 1e-9) && M3.ver("vaso").liquido_g === 0, "en el mismo paso la fachada ya lee 70 y 30 mL (Ollin todavía no asienta)");
  M3.darPasos(1);
  ok(cerca(F3.vaso.volumen, 70, 1e-3) && cerca(M3.ver("abajo").liquido_g, 30, 1e-3), `al paso siguiente Ollin dice lo mismo (${M3.ver("vaso").liquido_g.toFixed(4)} y ${M3.ver("abajo").liquido_g.toFixed(4)} g)`);
  // lo que ya no hace la fachada, y los errores con nombre
  F3.vaso.calentar(1, 100); F3.vaso.evaporar(5); F3.vaso.temperatura = 80;
  ok(F3.vaso.ignoradas.calentar === 1 && F3.vaso.ignoradas.evaporar === 1 && F3.vaso.ignoradas.temperatura === 1 && cerca(F3.vaso.volumen, 70, 1e-3), "calentar, evaporar y escribir la temperatura no hacen cuentas: se cuentan en «ignoradas»");
  ok(lanza(() => { F3.vaso.partes = {}; }, /lo lleva Ollin/) && lanza(() => { F3.vaso.disuelto.sal = 10; }, /./), "escribirle a mano a partes o a disuelto da error (antes así se colaba masa sin cuenta)");
  ok(lanza(() => crearContenido(S, { mundo: { M: M3, id: "vaso" } }).sacar(5), /mundo\.transito/), "sacar sin «transito» da error con nombre");
  ok(lanza(() => F3.vaso.agregar("vinagre", 10), /no está en la tabla de sustancias/), "una sustancia que Ollin no tiene (vinagre) no entra a escondidas: error con nombre");
  ok(lanza(() => M3.pasar("vaso", "vaso", {}), /dos recipientes distintos/) && lanza(() => M3.pasar("vaso", "abajo", { liquido_g: { agua: -1 } }), /no puede ser negativo/) && lanza(() => M3.pasar("vaso", "abajo", { gas_g: {} }), /no entiende/), "M.pasar revisa lo que le dan");
  M3.pasar("vaso", "abajo", { liquido_g: { agua: 1e6 } }); M3.darPasos(1);
  ok(M3.ver("vaso").liquido_g === 0 && cerca(M3.ver("abajo").liquido_g, 100, 1e-2) && peor(M3) < 1e-9, "pedir más de lo que hay pasa solo lo que hay");
  const suelto = crearContenido(S, { sustancia: "agua", mL: 10 });
  ok(suelto.volumen === 10 && suelto.mundo === undefined && suelto.calentar(1, 4.18 * 10) === 0 && cerca(suelto.temperatura, 21, 1e-9), "sin «mundo», mezcla.js sigue como antes (pH y probeta no cambian)");
  // mono: 2000 acciones al azar (agregar, verter, filtrar, perder, olvidar, agitar) con pasos en medio
  const Z = mesa(), C = fachadas(Z), donde = IDS.slice(0, 5); let sem = 12345, puesto = 0, malas = 0;
  const azar = () => { sem = (sem * 1103515245 + 12345) & 0x7fffffff; return sem / 0x7fffffff; }, uno = (l) => l[Math.floor(azar() * l.length) % l.length];
  for (let n = 0; n < 2000; n++) {
    const r = azar(), a = uno(donde);
    if (r < 0.2 && puesto < 1500) { const s = uno(["agua", "agua_con_sal", "agua_con_arena", "agua_con_arena_y_sal"]), ml = 1 + azar() * 9, g = { sal: azar() * 2, arena: azar() * 2 }; C[a].agregar(s, ml, { gramos: g }); puesto += ml + (S[s].disuelto?.length ? g.sal : 0) + (S[s].solidos?.length ? g.arena : 0); }
    else if (r < 0.8) { const p = C[a].sacar(azar() * 20, { solidos: uno(["suspendido", "ninguno", "todo"]) }), b = uno(donde.filter((x) => x !== a)); if (azar() < 0.3) C.fuera.agregar(p.sacar(p.volumen * azar())); if (azar() > 0.05) C[b].agregar(p); }
    else if (r < 0.9) C[a].agitar(azar());
    if (azar() < 0.7) Z.darPasos(1 + Math.floor(azar() * 3));
    if (n % 100 === 99) { Z.darPasos(1); if (!(Math.abs(enTotal(Z) - puesto) < 1e-6) || !(peor(Z) < 1e-9) || Z.fallas !== 0) malas++; }
  }
  if (malas) console.log("      diagnóstico:", Z.fallas, JSON.stringify(Z.reporte().fallas).slice(0, 900), IDS.map((id) => id + " " + gramos(C[id]).toFixed(2) + (Z.ver(id).en_cuarentena ? " CUARENTENA" : "")).join(" · "));
  ok(malas === 0, `mono de 2000 acciones: en 20 revisiones la mesa siempre suma lo que salió del estante (${puesto.toFixed(3)} g; al final ${enTotal(Z).toFixed(6)}) y los libros cuadran`, `${malas} revisiones malas`);
  ok(gramos(C.transito) > 0, `lo que el mono olvidó entregar quedó a la vista en «transito»: ${gramos(C.transito).toFixed(3)} g`);
}

console.log(mal ? `\nMAL: ${mal} comprobaciones fallaron` : "\nTODO BIEN");
process.exit(mal ? 1 : 0);
