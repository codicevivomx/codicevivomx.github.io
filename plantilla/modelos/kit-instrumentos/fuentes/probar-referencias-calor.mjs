// Referencias de calor (docs/referencias/calor.md): cada valor del fichero es una fila de esta prueba, con su margen.
// Tres resultados por fila:  ok (el código coincide) · MAL (no coincide: hay que corregir el código o el fichero) ·
// PEND (el valor todavía no vive en Ollin ni en el kit: no hay qué medir; dice dónde entrará). Un PEND no hace fallar
// la suite, pero se cuenta y se imprime: nadie puede leer «TODO BIEN» como «todo el fichero está cubierto».
// En node, sin navegador ni semáforo.   uso: node probar-referencias-calor.mjs
import { crearMundo, DT_MS } from "../../../interactivos/kit/ollin/nucleo.js";
import { termico } from "../../../interactivos/kit/ollin/termico.js";
import { presionDeAltitud_Pa, ebullicionAgua_C } from "../../../interactivos/kit/ollin/ambiente.js";
import { ambienteDeLugar, LUGAR_POR_OMISION } from "../../../interactivos/kit/ollin/lugares.js";
import CAL from "../../../interactivos/kit/ollin/datos/calibracion.json" with { type: "json" };
import DAT from "../../../interactivos/kit/ollin/datos/termico.json" with { type: "json" };

let mal = 0, bien = 0, pend = 0;
const ok = (c, t) => { if (c) { bien++; console.log("  ok  ", t); } else { mal++; console.log("  MAL ", t); } };
const falta = (t, donde) => { pend++; console.log("  PEND", `${t} — ${donde}`); };
const entre = (x, a, b) => typeof x === "number" && x >= a && x <= b;
const f = (x, d = 2) => (typeof x === "number" ? x.toFixed(d) : String(x));
const hierveA = (h) => ebullicionAgua_C(presionDeAltitud_Pa(h));
const DT = DT_MS / 1000;

// mesa: un tubo de ensayo de borosilicato con 8 mL de agua, en el lugar por omisión (la escuela del piloto)
function tubo({ agua_g = 8, potencia_W = CAL.termico.potencia_util_W, altitud_m = CAL.ambiente.altitud_m } = {}) {
  const c = structuredClone(CAL); c.ambiente = { altitud_m, temperatura_C: 20, humedad: 0.4, corriente: 0 };
  const M = crearMundo({ modulos: [termico], calibracion: c, depurar: true });
  M.objeto("tubo", { material: "borosilicato", masa_g: 12, area_aire_cm2: 30, capacidad_mL: 20, area_mojada_cm2: 12, area_superficie_cm2: 2 });
  if (agua_g) M.poner("tubo", { agua_g });
  M.fuente("tubo", { potencia_W });
  return M;
}
const agua = (M) => M.ver("tubo").liquidos_g?.agua ?? 0;
// mesa con el mechero prendido (flama azul) y un objeto que se lleva a la flama con M.mover. `llave`: 90 = a todo, 45 = medio
const EN_FLAMA = [0, 0.06, 0], FUERA = [0.3, 0.06, 0];
function conMechero(llave, objeto, props, alPoner = null) {
  const c = structuredClone(CAL); c.ambiente = { altitud_m: CAL.ambiente.altitud_m, temperatura_C: 20, humedad: 0.4, corriente: 0 };
  const M = crearMundo({ modulos: [termico], calibracion: c, depurar: true });
  M.objeto(objeto, props);
  M.flama("mechero", { gas: "lp", llave_grados: llave, collarin_grados: 45, encendida: true, boca_m: [0, 0, 0] });
  if (alPoner) M.poner(objeto, alPoner);
  return M;
}
const TUBO = { material: "borosilicato", masa_g: 12, area_aire_cm2: 30, capacidad_mL: 20, area_mojada_cm2: 12, area_superficie_cm2: 2, boca_angosta: true };
// lleva el mundo hasta que se cumpla `listo` (o pasen `tope` segundos) y regresa los segundos que tardó
const hasta = (M, listo, tope = 600) => { const t0 = M.t_s; while (!listo() && M.t_s - t0 < tope) M.darPasos(1); return M.t_s - t0; };

console.log("§1 · Flama del mechero");
{
  const fl = DAT.flama.azul_punta_C;
  ok(fl.valor_min >= 1200 && fl.valor_max <= 1500, `punto más caliente de la flama azul: ${fl.valor_min}–${fl.valor_max} °C (referencia 1200–1500 °C)`);
  ok(fl.valor_max < 1970, `ninguna zona pasa del tope teórico de 1970 °C (máximo en los datos: ${fl.valor_max} °C)`);
  const fa = CAL.termico.flama.factor_amarilla;
  ok(fa > 0 && fa < 1, `la flama amarilla calienta menos que la azul (factor ${fa} de la potencia; la referencia dice «más fría que la azul»)`);
  const P = CAL.termico.potencia_util_W;
  ok(P > 0 && P <= 2100, `potencia útil ${P} W: no pasa de lo que da un mechero escolar (0.4–2.1 kW de gas)`);
  // 8 mL de 20 °C a hervir: tiempo coherente con esa potencia y las pérdidas (ni más rápido que sin pérdidas, ni eterno)
  const M = tubo(), Teb = M.ver("ambiente").ebullicion_agua_C;
  while (!M.ver("tubo").hierve && M.t_s < 600) M.darPasos(1);
  const E = 0.008 * DAT.sustancias.agua.c_liquido.valor * (Teb - 20), minimo = E / P;
  ok(M.ver("tubo").hierve === true && M.t_s >= minimo - DT && M.t_s <= 120, `8 mL de agua de 20 °C a hervir (${f(Teb)} °C) con ${P} W: ${f(M.t_s, 1)} s (sin pérdidas ni vidrio serían ${f(minimo, 1)} s; tope 120 s)`);
  // §5, tiempos del tubo (Claude Science, 16 dic): con el mechero a medio gas, 8 mL hierven entre 10 y 60 s
  const Q = conMechero(45, "tubo", TUBO, { agua_g: 8 }); Q.mover("tubo", EN_FLAMA);
  const tHervir = hasta(Q, () => Q.ver("tubo").hierve, 300);
  ok(Q.ver("tubo").hierve === true && entre(tHervir, 10, 60) && Q.fallas === 0, `mechero a medio gas (${f(Q.ver("mechero").potencia_W, 0)} W útiles, flama ${Q.ver("mechero").color}): 8 mL de 20 °C hierven en ${f(tHervir, 1)} s (referencia: entre 10 y 60 s)`);
  falta("tiempo REAL de un mechero escolar para hervir 8 mL (pendiente 3 del fichero: el 10–60 s sale de un modelo; falta video o medición)", "al medirlo se cierra el margen de la fila anterior");
  falta("dentro del cono interior: 300–350 °C (±50)", "Ollin fase 1 da potencia por zonas, no temperatura de la flama; entra con la sonda al migrar el mechero");
  falta(`flama amarilla: > 1000 °C en su zona caliente (pico ≈ 1700 °C)`, `datos/termico.json la tiene sin valor (${DAT.flama.amarilla_C.valor}): falta abrir la fuente (lección 10)`);
  falta("collarín cerrado → hollín > 0; abierto → 0", "el hollín todavía no se simula (M.ver da hollin_mg = null)");
  falta("ignición del gas: propano 493–604 °C, butano 482–538 °C (el cerillo prende, un alambre a 400 °C no)", "Ollin fase 1 no simula el encendido");
  falta("distancia segura: inflamables a más de 30 cm", "regla de Tlamatini; no hay objetos inflamables en Ollin fase 1");
}

console.log("§2 · Metal al rojo y alambre de nicrom");
{
  const n = DAT.materiales.nicromo.calor_especifico.valor;
  if (n === null) falta("nicrom: calor específico 0.44–0.46 J/(g·°C) a 20 °C", "datos/termico.json lo tiene sin valor («verificar»): falta abrir la ficha de Kanthal (lección 10)");
  else ok(entre(n, 440, 460), `nicrom: calor específico ${n} J/(kg·K) (referencia 440–460)`);
  falta("nicrom: densidad 8.3–8.4 g/cm³, emisividad oxidado ≈ 0.88, uso máximo ≈ 1200 °C, funde ≈ 1380–1400 °C", "sin fila en datos/termico.json todavía");
  falta("escala de color (525 apenas rojo … 1300+ blanco): brillo 0 a 500 °C, > 0 a 550 °C, cereza a 900, naranja a 1200", "es de Tlahcuilo (cómo se ve lo caliente), que no existe todavía; Ollin solo dice si brilla (≥ 525 °C)");
  // alambre de 0.5 mm, valores verificados por Claude Science y aprobados por Gato el 16 dic
  const W = DAT.alambres["nicrom_0.5mm"], v = (k) => W[k].valor;
  ok(v("diametro_mm") === 0.5 && v("tau_calentar_s") === 1.2 && v("maximo_en_flama_C") === 950 && v("tau_enfriar_s") === 4.8 && v("rojo_C") === 800 && v("deja_de_brillar_C") === 525,
    `tabla: alambre de ${v("diametro_mm")} mm, τ calentar ${v("tau_calentar_s")} s hacia ${v("maximo_en_flama_C")} °C, τ enfriar ${v("tau_enfriar_s")} s, bandera a ${v("rojo_C")} °C, deja de brillar a ${v("deja_de_brillar_C")} °C (los aprobados)`);
  ok(entre(v("tau_enfriar_s") / v("tau_calentar_s"), 3.5, 4.5), `enfriar tarda ${f(v("tau_enfriar_s") / v("tau_calentar_s"), 1)}× lo que calentar (el mismo alambre: ~4×)`);
  // 5 cm de alambre de 0.5 mm: π × 0.025² × 5 cm³ × 8.35 g/cm³ = 0.082 g
  const M = conMechero(90, "alambre", { material: "nicromo", masa_g: 0.082, area_aire_cm2: 0.8, alambre: "nicrom_0.5mm" });
  const evs = []; M.cuando("alambre_rojo", "alambre", (e) => evs.push(["rojo", M.t_s, e.dato])); M.cuando("alambre_deja_el_rojo", "alambre", (e) => evs.push(["deja", M.t_s, e.dato]));
  const T = () => M.ver("alambre").temperatura_C;
  M.darPasos(40);
  ok(Math.abs(T() - 20) < 0.01 && M.ver("alambre").alambre_rojo === false && M.ver("alambre").brilla === false, `fuera de la flama, junto al mechero prendido: se queda a ${f(T(), 1)} °C, sin brillar`);
  M.mover("alambre", EN_FLAMA);
  const t525 = hasta(M, () => M.ver("alambre").brilla), t800 = t525 + hasta(M, () => T() >= 800), bandera = M.ver("alambre").alambre_rojo, t900 = t800 + hasta(M, () => T() >= 900);
  ok(Math.abs(t800 - 2.19) <= 0.15 && entre(t800, 1.4, 4.0), `en la flama azul llega a 800 °C en ${f(t800)} s (la exponencial aprobada da 2.19 ±0.15; el modelo completo, 1.4–4.0 s)`);
  ok(bandera === true && evs.length === 1 && evs[0][0] === "rojo" && entre(evs[0][2], 800, 812), `la bandera alambre_rojo salta a 800 °C (evento a ${f(evs[0]?.[2], 1)} °C, una sola vez); empezó a brillar a los ${f(t525)} s`);
  ok(Math.abs(t900 - 3.51) <= 0.2 && entre(t900, 3, 6), `y a 900 °C en ${f(t900)} s (la exponencial da 3.51 ±0.2; prueba del fichero: entre 3 y 6 s)`);
  M.darPasos(600);
  ok(entre(T(), 945, 950.01) && entre(T(), 862, 955), `30 s después no pasa de su máximo: ${f(T(), 1)} °C (≈ 950; el modelo completo da 862–955 °C)`);
  M.mover("alambre", FUERA);
  hasta(M, () => T() <= 900); const t0 = M.t_s, tApaga = hasta(M, () => !M.ver("alambre").brilla), t100 = hasta(M, () => T() <= 100, 60);
  ok(Math.abs(tApaga - 2.67) <= 0.15 && entre(tApaga, 2.5, 3), `fuera de la flama, de 900 °C a dejar de brillar (525 °C): ${f(tApaga)} s (la exponencial da 2.67 ±0.15; prueba del fichero: entre 2.5 y 3 s)`);
  ok(evs.length === 2 && evs[1][0] === "deja" && M.ver("alambre").alambre_rojo === false && evs[1][1] > t0 - 1, `la bandera se quita al enfriarse (a ${f(evs[1]?.[2], 0)} °C); a 100 °C llega ${f(tApaga + t100, 1)} s después de los 900`);
  ok(M.fallas === 0 && M.reportes.length === 0, "en todo eso los libros de energía cuadran (sin fallas ni reportes)");
  // con gases lentos el alambre se queda en 862 °C: la bandera a 800 sí salta; a 900 nunca saltaría
  ok(v("rojo_C") < 862, "la bandera (800 °C) queda abajo del peor caso del modelo (862 °C): salta siempre");
  // la flama amarilla no tiene dato: ahí el alambre no se calienta (queda dicho en los límites del módulo)
  const A = conMechero(90, "alambre", { material: "nicromo", masa_g: 0.082, area_aire_cm2: 0.8, alambre: "nicrom_0.5mm" });
  A.flama("mechero", { collarin_grados: 0 }); A.mover("alambre", EN_FLAMA); A.darPasos(200);
  if (A.ver("mechero").color === "amarilla" && A.ver("alambre").temperatura_C < 21) falta("alambre en la flama amarilla (más fría, pero > 1000 °C en su zona caliente)", "sin temperatura con fuente (datos: amarilla_C sin valor): Ollin no lo calienta y lo declara en sus límites");
  else ok(false, `alambre en flama ${A.ver("mechero").color}: ${f(A.ver("alambre").temperatura_C, 0)} °C (se esperaba amarilla y sin calentar)`);
}

console.log("§3 · Vidrio del tubo de ensayo (borosilicato 3.3)");
{
  // con agua, el tubo nunca se acerca a lo que lo daña: el agua lo mantiene en su punto de ebullición
  const M = tubo(); let maxTubo = -Infinity; const Teb = M.ver("ambiente").ebullicion_agua_C;
  while (agua(M) > 1 && M.t_s < 900) { M.darPasos(1); maxTubo = Math.max(maxTubo, M.ver("tubo").temperatura_C); }
  ok(agua(M) <= 1 && maxTubo < 525, `tubo con agua en la flama: nunca se deforma: el vidrio llega a ${f(maxTubo, 1)} °C mientras queda agua (ebullición ${f(Teb, 1)} °C; se deforma desde 525 °C)`);
  if (maxTubo > 230) falta(`con agua adentro el vidrio debería quedar cerca de la ebullición y bajo 230 °C (uso repetido); aquí sube a ${f(maxTubo, 0)} °C`, "sale de h_pelicula_W_m2K = 500, valor «de prueba» de calibracion.json: se fija con la medición T1 (dos termómetros)");
  falta("densidad 2.23 g/cm³", "sin fila en datos/termico.json (la masa del tubo se da a mano)");
  falta("choque térmico 160 °C, uso corto 500 °C, transformación 525 °C, reblandecimiento 820–825 °C", "el daño todavía no se simula (M.ver da daño = «ninguno»)");
}

console.log("§4 · Cápsula de porcelana");
{
  falta("aguanta ≈ 1150 °C; sin cambios bruscos", "el daño todavía no se simula y la porcelana no tiene calor específico («verificar»)");
  falta("se ennegrece en la flama amarilla (6 s ilustrativo; la fuente previa dice ≈ 1 min; pendiente 2: video)", "el hollín todavía no se simula");
}

console.log("§5 · Agua");
{
  const a = DAT.sustancias.agua;
  ok(entre(a.c_liquido.valor, 4180 * 0.99, 4180 * 1.01), `calor específico ${a.c_liquido.valor} J/(kg·K) (referencia 4.18 J/(g·°C), ±1 %)`);
  ok(entre(a.calor_vaporizacion.valor, 2257e3 * 0.99, 2257e3 * 1.01), `calor para evaporarla ${a.calor_vaporizacion.valor / 1000} J/g (referencia 2257, ±1 %)`);
  // la tabla de la referencia (Engineering ToolBox) no trae margen: ±0.5 °C, que es lo que se lee en un termómetro escolar
  for (const [h, T] of [[1524, 94.7], [1905, 93.4], [2210, 92.4], [2286, 92.1], [2438, 91.6]])
    ok(Math.abs(hierveA(h) - T) <= 0.5, `ebullición a ${h} m: ${f(hierveA(h))} °C (referencia ${T} ±0.5)`);
  ok(Math.abs(hierveA(2240) - 92.3) <= 0.5, `Ciudad de México, 2240 m: ${f(hierveA(2240))} °C (referencia ≈ 92.3 ±0.5)`);
  ok(Math.abs(hierveA(0) - 100) <= 0.5, `al nivel del mar (Veracruz): ${f(hierveA(0))} °C (referencia ≈ 100 ±0.5)`);
  const L = ambienteDeLugar(LUGAR_POR_OMISION);
  ok(LUGAR_POR_OMISION === "tizapan-cdmx" && CAL.ambiente.lugar === LUGAR_POR_OMISION && CAL.ambiente.altitud_m === 2300 && L.altitud_m === 2300 && Math.abs(L.ebullicion_C - 92) <= 0.5,
    `por omisión la escuela del piloto: ${L.nombre}, ${L.altitud_m} m → ${f(L.ebullicion_C)} °C (referencia ≈ 92 ±0.5)`);
  falta("altitud exacta de la escuela (pendiente 1: mapa de elevación)", "lugares.json la lleva como «aproximada, verificar»");
  // 8 mL no pasan del punto de ebullición mientras quede agua
  const M = tubo(), Teb = M.ver("ambiente").ebullicion_agua_C; let maxAgua = -Infinity, t92 = NaN, tSeco = NaN;
  while (M.t_s < 900) {
    M.darPasos(1); const v = M.ver("tubo");
    if (agua(M) > 0.05) maxAgua = Math.max(maxAgua, v.temperatura_liquido_C);
    if (t92 !== t92 && v.hierve) t92 = M.t_s;
    if (agua(M) <= 0.001) { tSeco = M.t_s; break; }
  }
  ok(maxAgua <= Teb + 0.5, `8 mL de agua: mientras queda agua no pasa de ${f(maxAgua)} °C (ebullición del lugar ${f(Teb)} °C, +0.5)`);
  // energía para evaporarla toda entre la de calentarla de 20 °C a hervir: ≈ 7.5× (el fichero se corrigió el 16 dic:
  // antes decía 5.4×, que es de 0 a 100 °C)
  const r20 = a.calor_vaporizacion.valor / (a.c_liquido.valor * (Teb - 20));
  ok(Math.abs(r20 - 7.5) <= 0.2, `evaporar entre calentar de 20 a ${f(Teb, 1)} °C: ${f(r20)}× (referencia ≈ 7.5 ±0.2)`);
  // contando también el vidrio que se calienta el fichero da 6.55×: con el tubo de esta mesa (12 g) sale menos
  const rv = 0.008 * a.calor_vaporizacion.valor / ((0.008 * a.c_liquido.valor + 0.012 * DAT.materiales.borosilicato.calor_especifico.valor) * (Teb - 20));
  ok(rv < r20 && rv > 4, `contando el vidrio del tubo (12 g) la razón baja a ${f(rv)}× (el fichero da 6.55× con su tubo; siempre menos que 7.5)`);
  // ebullición violenta («brincos»): el aviso para Tlamatini llega ANTES de hervir, con el tubo quieto en la flama
  {
    const V = conMechero(45, "tubo", TUBO, { agua_g: 8 }), ev = [];
    V.cuando("ebullicion_violenta", "tubo", (e) => ev.push(["aviso", V.t_s, e.dato])); V.cuando("ebullicion_violenta_pasa", "tubo", (e) => ev.push(["pasa", V.t_s, e.dato])); V.cuando("hierve", "tubo", () => ev.push(["hierve", V.t_s]));
    V.mover("tubo", EN_FLAMA); hasta(V, () => V.ver("tubo").hierve, 300);
    const TebV = V.ver("tubo").ebullicion_C, mg = CAL.termico.ebullicion_violenta.margen_C;
    ok(ev.length === 2 && ev[0][0] === "aviso" && ev[1][0] === "hierve" && entre(ev[0][2], TebV - mg, TebV - mg + 2) && V.ver("tubo").riesgo_ebullicion_violenta === true,
      `tubo quieto en la flama: el aviso de ebullición violenta llega a ${f(ev[0]?.[2], 1)} °C (${mg} °C antes de hervir a ${f(TebV, 1)}), ${f((ev[1]?.[1] ?? NaN) - (ev[0]?.[1] ?? NaN), 1)} s antes de que rompa a hervir`);
    ok(termico.eventos.ebullicion_violenta.atencion === true, "el evento pide atención (lo lee Tlamatini: boca del tubo lejos de uno y de los compañeros, y calentar moviendo)");
    V.agitar("tubo", 1); V.darPasos(2);
    ok(ev.at(-1)[0] === "pasa" && V.ver("tubo").riesgo_ebullicion_violenta === false, "al mover el tubo (agitar) el aviso se quita");
    V.agitar("tubo", 0); V.darPasos(2); const n = ev.length; V.mover("tubo", FUERA); V.darPasos(2);
    ok(ev[n - 1][0] === "aviso" && ev.at(-1)[0] === "pasa", "si se deja quieto otra vez, vuelve; al sacarlo de la flama se quita");
    const C = conMechero(45, "capsula", { material: "borosilicato", masa_g: 40, area_aire_cm2: 60, capacidad_mL: 60, area_mojada_cm2: 30, area_superficie_cm2: 30 }, { agua_g: 8 }); let avisos = 0;
    C.cuando("ebullicion_violenta", "capsula", () => avisos++); C.mover("capsula", EN_FLAMA); hasta(C, () => C.ver("capsula").hierve, 300);
    ok(avisos === 0 && C.ver("capsula").riesgo_ebullicion_violenta === undefined && C.ver("capsula").hierve === true, "un recipiente de boca ancha (cápsula) hierve sin ese aviso");
    falta("la proyección misma (el agua que salta del tubo)", "Ollin avisa el riesgo pero no simula la proyección (queda en los límites del módulo)");
    falta("boca del tubo apuntando lejos de uno y de los compañeros", "es de Tlamatini y de la pieza (hacia dónde apunta el tubo): Ollin solo da el aviso");
  }
  // y en el mundo: evaporar los 8 mL pide al menos m·L de la fuente (nunca menos) y no mucho más (pérdidas del vidrio caliente)
  const P = CAL.termico.potencia_util_W, justo = 0.008 * a.calor_vaporizacion.valor / P, hirviendo = tSeco - t92;
  ok(tSeco === tSeco && hirviendo >= justo * 0.95 && hirviendo <= justo * 1.5, `en el mundo: ${f(t92, 1)} s calentando y ${f(hirviendo, 1)} s hirviendo hasta secarse (evaporar 8 g pide ${f(justo, 1)} s de ${P} W; margen −5 % por lo que se evapora antes de hervir, +50 % por pérdidas)`);
}

console.log("§6 · Piel y mano (aviso de peligro)");
{
  const p = CAL.peligro;
  ok(p.aviso_C === 44 && p.rojo_C === 49, `umbrales: aviso ${p.aviso_C} °C y rojo ${p.rojo_C} °C (decisión del 16 dic: 44 y 49, exactos)`);
  ok(p.aviso_C >= 43 && p.rojo_C <= 52 && p.aviso_C < p.rojo_C, "el aviso no llega antes de 43 °C (sin daño) y el rojo llega antes de 52 °C (quemadura en menos de 1 min)");
  const M = tubo({ agua_g: 0, potencia_W: 2 }), u = M.umbralesPeligro(), niveles = [];
  ok(u.aviso_C === 44 && u.rojo_C === 49, "el mundo usa esos mismos umbrales (M.umbralesPeligro)");
  M.mano([0, 0, 0], { sostiene: "tubo" });
  let antes = "";
  while (M.ver("tubo").temperatura_C < 53 && M.t_s < 3000) { M.darPasos(1); const m = M.ver("mano"); if (m.nivel !== antes) { niveles.push([m.nivel, M.ver("tubo").temperatura_C]); antes = m.nivel; } }
  const en = (n) => niveles.find((x) => x[0] === n)?.[1];
  ok(niveles.map((x) => x[0]).join(">") === "ninguno>aviso>rojo" && entre(en("aviso"), 44, 44.2) && entre(en("rojo"), 49, 49.2),
    `la mano que sostiene algo que se calienta: ${niveles.map((x) => `${x[0]} a ${f(x[1], 1)} °C`).join(", ")} (44 y 49, +0.2)`);
  ok(M.ver("mano").nivel === "rojo" && M.ver("tubo").temperatura_C > 49, "arriba de 49 °C: rojo siempre");
  falta("los metales queman más rápido que el vidrio a la misma temperatura", "Ollin fase 1 usa una sola regla de temperatura; no distingue material");
  falta("distancia de la mano a la flama que ya es peligrosa (pendiente 4)", "radio de prueba en calibracion.json (5 cm), sin fuente");
  falta("«una sola regla en Tlamatini, en todas las piezas»", "ninguna pieza está conectada a Ollin (lo hace C)");
}

console.log(`\n${bien} bien · ${mal} MAL · ${pend} PEND (valores del fichero que todavía no viven en el código)`);
if (mal) { console.log(`${mal} MAL`); process.exit(1); }
console.log("TODO BIEN");
