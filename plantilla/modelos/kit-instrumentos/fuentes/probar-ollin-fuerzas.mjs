// Ollin · módulo de mecánica (kit/ollin/mecanica.js) contra las cuentas hechas aparte de docs/ollin-fuerzas.md §5:
// oscilador de libro, dinamómetro, balanza de tres brazos y prensa de jeringas; determinismo, convivencia con el
// térmico (su huella no cambia), errores con nombre y blindaje. En node, sin navegador ni semáforo.
// Los números esperados están escritos aquí como vienen del documento: no salen del código que se prueba.
// uso: node probar-ollin-fuerzas.mjs
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { crearMundo } from "../../../interactivos/kit/ollin/nucleo.js";
import { mecanica, transicion } from "../../../interactivos/kit/ollin/mecanica.js";
import { optica } from "../../../interactivos/kit/ollin/optica.js";
import { termico } from "../../../interactivos/kit/ollin/termico.js";
import CAL_CALOR from "../../../interactivos/kit/ollin/datos/calibracion.json" with { type: "json" };
import CAL_MEC from "../../../interactivos/kit/ollin/datos/calibracion-mecanica.json" with { type: "json" };
const CAL = { ...CAL_CALOR, ...CAL_MEC };          // mecánica va en su archivo: las piezas de calor no la cargan
import { huellaDePractica, mesaDePrueba } from "../../../interactivos/ollin/practica.js";

const OLLIN = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos", "kit", "ollin");
let mal = 0;
const ok = (c, t) => { if (!c) { mal++; console.log("  MAL", t); } else console.log("  ok ", t); };
const cerca = (a, b, tol) => Math.abs(a - b) <= tol;
const lanza = (fn, re) => { try { fn(); } catch (e) { return re.test(e.message); } return false; };
const calib = (din = {}, bal = {}) => { const c = structuredClone(CAL); Object.assign(c.mecanica.dinamometro, din); Object.assign(c.mecanica.balanza, bal); return c; };
const mundo = (c = CAL, op = {}) => crearMundo({ modulos: [mecanica], calibracion: c, depurar: true, ...op });
const HUELLA_TERMICO = "aec9d1cebe2d41f7";          // docs/ollin-cambios.md, térmico 1.4.0: este encargo no la puede mover

console.log("1. El oscilador de libro (docs/motor.md §8.2: m = 0.100 kg, k = 10 N/m, b = 0.2 kg/s)");
{
  // x(t) = x₀ e^(−γt) [cos ωt + (γ/ω) sen ωt], con γ = b/2m = 1 s⁻¹ y ω = √99 = 9.9499 rad/s (OpenStax 15.24 y 15.26)
  const P = new Float64Array(4); let y = 0.01, v = 0;
  transicion(100, 2, 0.05, P);
  for (let k = 0; k < 20; k++) { const a = P[0] * y + P[1] * v; v = P[2] * y + P[3] * v; y = a; }
  ok(cerca(y, -0.003368516805904, 1e-14) && cerca(v, 0.01853457069846, 1e-13), `con freno, a 1 s: x = ${(y * 1e3).toFixed(6)} mm (a mano −3.368517) y v = ${(v * 1e3).toFixed(5)} mm/s (18.53457)`);
  // el mismo caso dentro del mundo: dinamómetro con ese resorte y esa masa; se jala 0.1 N (1 cm) y se suelta
  const caso = (freno) => {
    const M = mundo(calib({ resorte_N_m: 10, masa_movil_g: 100, freno_kg_s: freno, tope_arriba_mm: -50 }));
    M.dinamometro("d", { jalon_N: 0.1 }); M.darPasos(1);
    ok(cerca(M.ver("d").alargamiento_mm, 10, 1e-12) || freno !== 0, "empieza en reposo, estirado x = F/k = 0.1/10 = 10 mm");
    M.dinamometro("d", { jalon_N: 0 }); M.darPasos(20);
    return M;
  };
  let M = caso(0), d = M.ver("d");
  // sin freno: x(1 s) = 0.01 cos(10) = −8.390715 mm; la energía ½kx² + ½mv² se queda en 5.0 × 10⁻⁴ J
  const en = 0.5 * 10 * (d.alargamiento_mm * 1e-3) ** 2 + 0.5 * 0.1 * (d.velocidad_mm_s * 1e-3) ** 2;
  ok(cerca(d.alargamiento_mm, -8.390715290765, 1e-9), `sin freno (ω₀ = 10 rad/s, T = 0.628 s), a 1 s: x = ${d.alargamiento_mm.toFixed(6)} mm (a mano −8.390715)`);
  ok(cerca(en, 5e-4, 5e-16), `la energía mecánica no cambia: ${en.toExponential(6)} J (5.000000e-4); error ${(Math.abs(en - 5e-4) / 5e-4).toExponential(1)} (tope 1e-9)`);
  M.darPasos(20000); d = M.ver("d");
  const en2 = 0.5 * 10 * (d.alargamiento_mm * 1e-3) ** 2 + 0.5 * 0.1 * (d.velocidad_mm_s * 1e-3) ** 2;
  ok(Math.abs(en2 - 5e-4) / 5e-4 < 1e-9, `ni después de 20 000 pasos más (error ${(Math.abs(en2 - 5e-4) / 5e-4).toExponential(1)})`);
  M = caso(0.2);
  ok(cerca(M.ver("d").alargamiento_mm, -3.368516805904, 1e-9), `con freno b = 0.2, a 1 s: ${M.ver("d").alargamiento_mm.toFixed(6)} mm (a mano −3.368517)`);
  // crítico: b = √(4mk) = 2.0 kg/s → x(t) = x₀ (1 + ω₀t) e^(−ω₀t); a 1 s: 0.01 × 11 × e⁻¹⁰ = 4.993992e-6 m, y nunca cruza
  M = mundo(calib({ resorte_N_m: 10, masa_movil_g: 100, freno_kg_s: 2, tope_arriba_mm: -50 }));
  M.dinamometro("d", { jalon_N: 0.1 }); M.darPasos(1); M.dinamometro("d", { jalon_N: 0 });
  let cruza = false; for (let k = 0; k < 20; k++) { M.darPasos(1); if (M.ver("d").alargamiento_mm < 0) cruza = true; }
  ok(cerca(M.ver("d").alargamiento_mm, 4.993992273873e-3, 1e-12) && !cruza, `amortiguamiento crítico (b = 2.0): a 1 s quedan ${(M.ver("d").alargamiento_mm * 1e3).toFixed(4)} µm (a mano 4.9940) y nunca cruza el equilibrio`);
}

console.log("2. Dinamómetro de 5 N (calibración de prueba: 50 N/m)");
{
  const M = mundo(), ev = [];
  M.dinamometro("d", {}); M.cuando("se_aquieta", "d", (e) => ev.push(e)); M.cuando("se_mueve", "d", (e) => ev.push(e)); M.cuando("tope", "d", (e) => ev.push(e)); M.cuando("deja_el_tope", "d", (e) => ev.push(e));
  M.darPasos(1);
  const d = M.ver("d");
  ok(d.lectura_N === 0 && d.quieto && d.tope === 0, "sin carga marca 0 N y está quieto");
  // «quieto» no puede ser cierto con la lectura de antes: ni en M.ver ni en M.estado(), sin dar ni un paso
  M.estado(); M.dinamometro("d", { colgado_g: 66.3 });
  ok(!M.ver("d").quieto && M.estado().d_quieto === false && d.lectura_N === 0, "recién colgado, antes del paso siguiente, ya no dice «quieto»");
  M.dinamometro("d", { colgado_g: 0 }); ok(M.ver("d").quieto && M.estado().d_quieto === true, "si la mano se arrepiente en ese rato, sigue quieto");
  M.dinamometro("d", { colgado_g: 66.3 }); M.darPasos(1);
  ok(!M.ver("d").quieto && ev.at(-1)?.evento === "se_mueve", "al colgar el cilindro el indicador se mueve (evento se_mueve)");
  let pico = 0; while (ev.at(-1)?.evento !== "se_aquieta" && M.t_s < 10) { M.darPasos(1); pico = Math.max(pico, M.ver("d").lectura_N); }
  // cilindro de aluminio de 66.3 g (prensa-jeringas.json): 0.0663 × 9.80665 = 0.650181 N → 0.650181 ÷ 50 = 13.0036 mm
  ok(cerca(d.lectura_N, 0.650180895, 0.011) && pico > 0.66 && M.t_s > 1 && M.t_s < 4, `oscila (llega a ${pico.toFixed(3)} N) y se aquieta solo a los ${M.t_s.toFixed(2)} s, a menos de 0.01 N de 0.650`);
  M.darPasos(200); M.ver("d");
  ok(cerca(d.lectura_N, 0.650180895, 1e-9) && cerca(d.alargamiento_mm, 13.0036179, 1e-6) && cerca(d.lectura_g, 66.3, 1e-7), `en reposo: ${d.lectura_N.toFixed(6)} N (a mano 0.650181), ${d.alargamiento_mm.toFixed(4)} mm (13.0036), ${d.lectura_g.toFixed(2)} g`);
  // dentro del agua: empuje = 998.2 kg/m³ × 24.54 cm³ × g = 0.240222 N → marca 0.409959 N (la ficha dice 0.41)
  M.dinamometro("d", { empuje_N: 0.240222012 }); M.darPasos(200); M.ver("d");
  ok(cerca(d.lectura_N, 0.409958883, 1e-8), `con el empuje del agua marca ${d.lectura_N.toFixed(6)} N (a mano 0.409959)`);
  M.dinamometro("d", { empuje_N: 1 }); M.darPasos(200); M.ver("d");
  ok(cerca(d.lectura_N, 0, 1e-9) && d.fuerza_N === 0, "con más empuje que peso el hilo se afloja: marca 0, no negativo");
  // cero corrido 1 mm: 50 N/m × 0.001 m = 0.05 N de más
  M.dinamometro("d", { empuje_N: 0, cero_mm: 1 }); M.darPasos(200); M.ver("d");
  ok(cerca(d.lectura_N, 0.700180895, 1e-8), `con el cero corrido 1 mm marca ${d.lectura_N.toFixed(4)} N (0.6502 + 0.05)`);
  // sobrecarga: 600 g pesan 5.884 N → 117.7 mm, pero el tope está a 108 mm → 50 × 0.108 = 5.4 N
  ev.length = 0; M.dinamometro("d", { cero_mm: 0, colgado_g: 600 }); M.darPasos(100); M.ver("d");
  ok(d.tope === 1 && cerca(d.lectura_N, 5.4, 1e-12) && ev.some((e) => e.evento === "tope" && e.dato === 1), `sobrecarga de 600 g: el indicador se queda en el tope (${d.lectura_N.toFixed(2)} N) y sale el evento «tope»`);
  M.dinamometro("d", { colgado_g: 100 }); M.darPasos(300); M.ver("d");
  ok(d.tope === 0 && ev.some((e) => e.evento === "deja_el_tope") && cerca(d.lectura_N, 0.980665, 1e-6), `al cambiarla por 100 g deja el tope y marca ${d.lectura_N.toFixed(4)} N (0.9807)`);
  ok(M.estado().d_lectura_N === d.lectura_N && M.estado().d_quieto === true, "M.estado(): d_lectura_N y d_quieto para el Guíame");
}

console.log("3. Balanza de tres brazos (calibración de prueba: 0.65°/g, tope ±1.3°)");
{
  const M = mundo(), ev = [];
  M.balanza("b", {}); for (const k of ["se_aquieta", "se_mueve", "tope", "deja_el_tope"]) M.cuando(k, "b", (e) => ev.push(e));
  M.darPasos(1);
  const b = M.ver("b");
  ok(b.angulo_grados === 0 && b.en_cero && b.quieto, "vacía y ajustada: el fiel en cero");
  // moneda de $10 (10.329 g, Banxico) sin mover las pesas: 10.329 × 0.65 = 6.71° → se va al tope de arriba (+1.3°)
  M.balanza("b", { carga_g: 10.329 }); M.darPasos(60); M.ver("b");
  ok(b.tope === 1 && cerca(b.angulo_grados, 1.3, 1e-12) && ev.some((e) => e.evento === "tope" && e.dato === 1) && !b.en_cero, "moneda de $10 sin pesas: el brazo descansa en el tope de arriba");
  // pesas en 10.3 g: desequilibrio 0.029 g → 0.029 × 0.65 = 0.01885°; torque = 9.80665 × 0.05 × 0.029e-3 = 1.42196e-5 N·m
  ev.length = 0; M.balanza("b", { pesas_g: 10.3 }); M.darPasos(1);
  ok(ev.some((e) => e.evento === "deja_el_tope"), "al correr las pesas a 10.3 g el brazo deja el tope");
  let cruces = 0, antes = b.angulo_grados - 0.01885; while (ev.at(-1)?.evento !== "se_aquieta" && M.t_s < 20) { M.darPasos(1); M.ver("b"); const y = b.angulo_grados - 0.01885; if (y * antes < 0) cruces++; antes = y; }
  const tQuieto = M.t_s - 3.05;
  ok(cruces >= 2 && cruces <= 8 && tQuieto > 1.5 && tQuieto < 5, `el fiel oscila (${cruces} cruces) y se aquieta solo en ${tQuieto.toFixed(2)} s («2 o 3 oscilaciones, ≈ 2 s» más 1 s quieto)`);
  M.darPasos(400); M.ver("b");
  ok(cerca(b.angulo_grados, 0.01885, 1e-9) && cerca(b.desequilibrio_g, 0.029, 1e-12) && cerca(b.torque_mN_m, 0.0213295, 1e-7), `reposo en ${b.angulo_grados.toFixed(5)}° (a mano 0.01885) con torque ${b.torque_mN_m.toFixed(5)} mN·m (0.02133: 9.80665 × 0.075 m × 0.029 g)`);
  ok(b.en_cero, "a 0.029 g de la raya (menos de media raya de 0.05 g) el fiel se da por en cero: la moneda de $10 se lee 10.3 g, como en balanza.json");
  // pesas en 10.2 g: 0.129 g de más → 0.129 × 0.65 = 0.08385°: quieto, pero fuera de la raya
  M.balanza("b", { pesas_g: 10.2 }); ok(M.ver("b").quieto === false && !b.en_cero && M.estado().b_en_cero === false, "al mover una pesa, el fiel deja de estar «en cero» en ese mismo momento");
  M.darPasos(400); M.balanza("b", { pesas_g: 10.2 }); ok(M.ver("b").quieto, "volver a pedir lo mismo (una pieza que lo manda cada cuadro) no lo mueve");
  { const h = M.huella(), q = M.ver("b").quieto; M.balanza("b", { golpe_grados_s: 5 }); ok(q && !M.ver("b").quieto && M.huella() === h, "un golpe pendiente también lo quita, sin tocar la huella"); }
  M.darPasos(400); M.ver("b");
  ok(b.quieto && !b.en_cero && cerca(b.angulo_grados, 0.08385, 1e-9), `con 10.2 g queda quieto en ${b.angulo_grados.toFixed(5)}° (a mano 0.08385), fuera de la raya: todavía no se puede leer`);
  // ajuste de cero: vacía y con la perilla corrida 0.5 g → 0.5 × 0.65 = 0.325°; regresarla lo deja en 0
  M.balanza("b", { carga_g: 0, pesas_g: 0, cero_g: 0.5 }); M.darPasos(400); M.ver("b");
  ok(cerca(b.angulo_grados, 0.325, 1e-9) && !b.en_cero, `vacía con el cero corrido 0.5 g: el fiel queda en ${b.angulo_grados.toFixed(4)}° (a mano 0.325)`);
  M.balanza("b", { cero_g: 0 }); M.darPasos(400); M.ver("b");
  ok(b.en_cero && cerca(b.angulo_grados, 0, 1e-9), "al regresar la perilla, el fiel vuelve a cero");
  // un cero corrido se compensa con las pesas: carga 10 g, cero +0.5 g → equilibra con las pesas en 10.5 g (lectura falsa)
  M.balanza("b", { carga_g: 10, cero_g: 0.5, pesas_g: 10.5 }); M.darPasos(400);
  ok(M.ver("b").en_cero && M.estado().b_en_cero === true, "con el cero corrido +0.5 g, 10 g «pesan» 10.5 g: por eso se ajusta antes");
  ok(cerca(M.estado().b_desequilibrio_g, 0, 1e-12) && M.estado().b_tope === 0 && typeof M.estado().b_angulo === "number", "M.estado(): b_angulo, b_desequilibrio_g, b_tope, b_en_cero");
  // hallazgo 1 de E (22 dic): la pieza mueve la pesa de 10 g en pasos de 0.1 g, así que la mejor posición puede quedar a 0.05 g
  // (media raya, lo que pide balanza.json). Toda muestra de la ficha debe dar «en cero» en su décima más cercana, y no a 0.2 g.
  const ficha = JSON.parse(readFileSync(new URL("../../../interactivos/balanza/balanza.json", import.meta.url), "utf8"));
  const masas = []; JSON.stringify(ficha, (k, v) => { if (k === "masa_g" && typeof v === "number" && v <= 610) masas.push(v); return v; });
  const malas = [];
  for (const m of [...masas, 0.05, 3.95, 10.35, 99.95, 609.95]) {                       // y los peores casos: justo a media raya
    const d = Math.round(m * 10) / 10, otro = d > m ? d - 0.1 : d + 0.1;               // la décima más cercana y la del otro lado
    M.balanza("b", { carga_g: m, cero_g: 0, pesas_g: d }); M.darPasos(600); if (!M.ver("b").en_cero) malas.push(`${m} g con ${d.toFixed(1)}`);
    if (Math.abs(m - otro) <= 0.05 + 1e-9) { M.balanza("b", { pesas_g: otro }); M.darPasos(600); if (!M.ver("b").en_cero) malas.push(`${m} g con ${otro.toFixed(1)}`); }
    M.balanza("b", { pesas_g: d + 0.2 }); M.darPasos(600); if (M.ver("b").en_cero) malas.push(`${m} g con ${(d + 0.2).toFixed(1)} (no debía)`);
  }
  ok(masas.length >= 8 && !malas.length, `con pasos de 0.1 g las ${masas.length} muestras de balanza.json y los casos a media raya llegan a «en cero»; a 0.2 g no`, malas.join(" · "));

  // periodo sin freno, T = 2π √(I/κ) (OpenStax 15.22). κ = g r ÷ sensibilidad = 9.80665 × 0.075 ÷ 11.34464 rad/kg = 0.0648323 N·m/rad
  //   vacía: I = 1.05e-3 → T = 2π √(0.0161957) = 0.7996 s;  con 610 g: I = 1.05e-3 + 0.610 × 0.075² = 4.48125e-3 → T = 2π √(0.0691207) = 1.6519 s
  const periodo = (carga_g) => {
    const W = mundo(calib({}, { freno_N_m_s: 0, tope_grados: 30 }));
    W.balanza("b", { carga_g, pesas_g: carga_g, cero_g: 1 }); W.darPasos(1); W.balanza("b", { cero_g: 0 });
    const t = []; let y0 = W.ver("b").angulo_grados, t0 = W.t_s;
    while (t.length < 9 && W.t_s < 60) { W.darPasos(1); const y1 = W.ver("b").angulo_grados; if (y0 > 0 && y1 <= 0) t.push(t0 + (W.t_s - t0) * y0 / (y0 - y1)); y0 = y1; t0 = W.t_s; }
    return (t[8] - t[0]) / 8;
  };
  const T0 = periodo(0), T610 = periodo(610);
  ok(cerca(T0, 0.7996, 0.002), `periodo del brazo vacío sin freno: ${T0.toFixed(4)} s (a mano 0.7996)`);
  ok(cerca(T610, 1.6519, 0.002), `con 610 g en el platillo oscila más lento: ${T610.toFixed(4)} s (a mano 1.6519)`);

  // 1.1.0 · golpe: se suma una vez a la velocidad. Sin freno la amplitud es v ÷ ω = 2.5 ÷ (2π ÷ 0.7996) = 0.31815°
  {
    const W = mundo(calib({}, { freno_N_m_s: 0 })), ev = []; W.balanza("b", {}); W.cuando("se_mueve", "b", (e) => ev.push(e)); W.darPasos(5);
    W.balanza("b", { golpe_grados_s: 2.5 }); let max = 0; for (let k = 0; k < 40; k++) { W.darPasos(1); const a = W.ver("b").angulo_grados; if (a > max) max = a; }
    ok(cerca(max, 0.31815, 0.003) && ev.length === 1, `un golpe de 2.5 °/s a la balanza vacía sin freno: el fiel llega a ${max.toFixed(4)}° (a mano 0.3182) y sale «se_mueve»`);
    const V = mundo(), X = mundo(); for (const Y of [V, X]) { Y.balanza("b", {}); Y.darPasos(5); }
    V.balanza("b", { golpe_grados_s: 6 }); V.darPasos(1); X.balanza("b", { golpe_grados_s: 6 }); X.balanza("b", {}); X.darPasos(1);
    ok(V.huella() === X.huella() && V.ver("b").velocidad_grados_s !== 0, "el golpe no se guarda: una llamada posterior sin golpe no lo repite ni lo borra");
    V.darPasos(400); ok(V.ver("b").en_cero, "con freno, después del golpe el fiel vuelve solo a cero");
    // temblor: 0.2 g de más mientras dure → 0.2 × 0.65 = 0.13°, sin tocar desequilibrio_g; al quitarlo regresa
    V.balanza("b", { temblor_g: 0.2 }); V.darPasos(400); let b = V.ver("b");
    ok(cerca(b.angulo_grados, 0.13, 1e-9) && b.desequilibrio_g === 0 && b.temblor_g === 0.2 && !b.en_cero, `temblor de 0.2 g: el fiel se va a ${b.angulo_grados.toFixed(3)}° (a mano 0.13) y no está en cero; desequilibrio_g sigue en 0`);
    V.balanza("b", { temblor_g: 0 }); V.darPasos(400); ok(V.ver("b").en_cero, "sin temblor vuelve a cero");
    ok(lanza(() => V.dinamometro("b", {}), /no es un dinamómetro/) && lanza(() => { const D = mundo(); D.dinamometro("d", {}); D.darPasos(1); D.dinamometro("d", { golpe_grados_s: 1 }); }, /no entiende «golpe_grados_s»/), "el golpe y el temblor son solo de la balanza");
  }
}

console.log("4. Prensa de jeringas (Pascal)");
{
  // cuenta de docs/motor.md §8.3: émbolos de 1 y 4 cm² (Ø 11.2838 y 22.5676 mm). 40 N de carga (4078.86 g) se sostienen
  // con 10 N; si el chico baja 4 cm (4 mL), el grande sube 1 cm
  let M = mundo();
  M.prensa("p", { d_chica_mm: 11.283791670955, d_grande_mm: 22.56758334191, capacidad_chica_mL: 10, capacidad_grande_mL: 40, agua_mL: 10, chica_mL: 10, carga_g: 4078.8648519 });
  M.darPasos(1);
  let p = M.ver("p"); const g0 = p.embolo_grande_mm, c0 = p.embolo_chico_mm;
  M.prensa("p", { chica_mL: 6 }); M.darPasos(1); M.ver("p");
  ok(cerca(p.ventaja, 4, 1e-9) && cerca(p.fuerza_carga_N, 40, 1e-6) && cerca(p.fuerza_dedo_N, 10, 1e-6), `émbolos de 1 y 4 cm²: ${p.fuerza_dedo_N.toFixed(3)} N en el chico sostienen ${p.fuerza_carga_N.toFixed(2)} N en el grande (10 y 40)`);
  ok(cerca(c0 - p.embolo_chico_mm, 40, 1e-9) && cerca(p.embolo_grande_mm - g0, 10, 1e-9), `el chico baja ${(c0 - p.embolo_chico_mm).toFixed(2)} mm y el grande sube ${(p.embolo_grande_mm - g0).toFixed(2)} mm (40 y 10)`);
  ok(cerca(p.presion_kPa, 100, 1e-5), `la presión es la misma en todo el líquido: ${p.presion_kPa.toFixed(3)} kPa (40 N ÷ 4 cm² = 100)`);
  // las jeringas de la pieza de C (prensa-jeringas.json): 5 mL (Ø 12.45 mm, 1.217 cm²) y 20 mL (Ø 20.05 mm, 3.157 cm²), pesa de 100 g
  //   ventaja 3.157 ÷ 1.217 = 2.594 · p = 0.980665 N ÷ 3.1573e-4 m² = 3.106 kPa · dedo = 3106 Pa × 1.2174e-4 m² = 0.3781 N
  //   2 mL: el chico recorre 2 × 8.214 = 16.43 mm y el grande 2 × 3.167 = 6.33 mm
  M = mundo();
  M.prensa("p", { d_chica_mm: 12.45, d_grande_mm: 20.05, capacidad_chica_mL: 5, capacidad_grande_mL: 20, agua_mL: 5, chica_mL: 5, carga_g: 100 });
  M.darPasos(1); p = M.ver("p");
  ok(p.asentada && p.presion_kPa === 0 && p.grande_mL === 0, "con toda el agua en la chica, el émbolo grande está en el fondo: la carga no descansa en el agua");
  M.prensa("p", { chica_mL: 3 }); M.darPasos(1); M.ver("p");
  ok(cerca(p.ventaja, 2.594, 0.001) && cerca(p.presion_kPa, 3.106, 0.001) && cerca(p.fuerza_dedo_N, 0.3781, 0.0001), `5 → 20 mL con 100 g: ventaja ${p.ventaja.toFixed(3)} (2.594), ${p.presion_kPa.toFixed(3)} kPa (3.106), dedo ${p.fuerza_dedo_N.toFixed(4)} N (0.3781)`);
  ok(cerca(p.embolo_grande_mm, 6.334, 0.001) && cerca(5 * 8.214 - p.embolo_chico_mm, 16.43, 0.01), `2 mL: el chico baja ${(5 * 8.214 - p.embolo_chico_mm).toFixed(2)} mm (16.43) y el grande sube ${p.embolo_grande_mm.toFixed(2)} mm (6.33)`);
  ok(cerca(p.fuerza_dedo_N * (5 * 8.214 - p.embolo_chico_mm), p.fuerza_carga_N * p.embolo_grande_mm, 0.01), "trabajo: fuerza × recorrido es igual en los dos lados (lo que se gana en fuerza se pierde en recorrido)");
  M.prensa("p", { chica_mL: 9 }); M.darPasos(1); M.ver("p");
  ok(p.chica_mL === 5, "el émbolo chico no pasa de su tope (5 mL)");
  M.prensa("p", { chica_mL: 0 }); M.darPasos(1); M.ver("p");
  ok(p.chica_mL === 0 && cerca(p.grande_mL, 5, 1e-12) && cerca(M.estado().p_chica_mL + M.estado().p_grande_mL, 5, 1e-12), "el volumen se conserva: lo que sale de una entra a la otra");
  ok(lanza(() => M.prensa("p", { d_chica_mm: 20 }), /d_chica_mm.*se declara completo en la primera llamada/), "cambiar la jeringa a media práctica lanza un error claro");
}

console.log("5. Errores con nombre");
{
  ok(lanza(() => { const M = mundo(); M.balanza("b", { carga_g: -1 }); M.armar(); }, /carga_g no puede ser menor que 0/), "carga negativa: lo dice al armar");
  ok(lanza(() => { const M = mundo(); M.balanza("b", {}); M.armar(); M.balanza("b", { carga_g: NaN }); }, /carga_g debe ser un número/), "NaN: lanza al llamar");
  ok(lanza(() => { const M = mundo(); M.balanza("b", {}); M.armar(); M.balanza("b", { peso: 3 }); }, /balanza no entiende «peso»/), "nombre desconocido: lo nombra");
  ok(lanza(() => { const M = mundo(); M.balanza("b", {}); M.armar(); M.dinamometro("b", { colgado_g: 3 }); }, /«b» no es un dinamómetro/), "acción en el mecanismo equivocado");
  ok(lanza(() => { const M = mundo(); M.prensa("p", { d_chica_mm: 12 }); M.armar(); }, /falta un dato: p\.d_grande_mm/), "prensa sin un dato: no se arma y dice cuál falta");
  ok(lanza(() => { const M = mundo(); M.prensa("p", { d_chica_mm: 12, d_grande_mm: 20, capacidad_chica_mL: 5, capacidad_grande_mL: 20, agua_mL: 30 }); M.armar(); }, /no le cabe tanta agua/), "más agua de la que cabe: no se arma");
  ok(lanza(() => { const c = structuredClone(CAL); delete c.mecanica.balanza.inercia_kg_m2; const M = mundo(c); M.balanza("b", {}); M.armar(); }, /falta en la calibración: mecanica\.balanza\.inercia_kg_m2/), "calibración incompleta: no hay valor por omisión");
  ok(!lanza(() => { const c = structuredClone(CAL); delete c.mecanica; const M = mundo(c); M.prensa("p", { d_chica_mm: 12, d_grande_mm: 20, capacidad_chica_mL: 5, capacidad_grande_mL: 20, agua_mL: 5 }); M.armar(); }, /./), "la prensa sola no pide calibración de balanza ni de dinamómetro");
}

console.log("6. Determinismo, guardar y cargar");
{
  const guion = (M, k) => { if (k === 10) M.balanza("b", { carga_g: 86.4, pesas_g: 80 }); if (k === 15) M.dinamometro("d", { colgado_g: 66.3 }); if (k === 90) M.balanza("b", { pesas_g: 86.4 }); if (k === 120) M.dinamometro("d", { jalon_N: 2 }); if (k === 200) M.prensa("p", { chica_mL: 2 }); };
  const mesa = (op) => { const M = mundo(CAL, op); M.balanza("b", {}); M.dinamometro("d", {}); M.prensa("p", { d_chica_mm: 12.45, d_grande_mm: 20.05, capacidad_chica_mL: 5, capacidad_grande_mL: 20, agua_mL: 5, chica_mL: 5, carga_g: 100 }); return M; };
  const A = mesa(); for (let k = 0; k < 400; k++) { guion(A, k); A.darPasos(1); }
  const B = mesa({ depurar: false }); for (let k = 0; k < 400; k++) { guion(B, k); B.cuadro(50); }
  ok(A.huella() === B.huella() && A.paso === 400 && B.paso === 400, `misma huella paso a paso y por cuadros, con y sin depuración (${A.huella()})`);
  const C = mesa(); for (let k = 0; k < 150; k++) { guion(C, k); C.darPasos(1); }
  const D = mesa(); D.cargar(C.guardar()); for (let k = 150; k < 400; k++) { guion(D, k); D.darPasos(1); }
  ok(D.huella() === A.huella(), "guardar a medias, cargar en otra mesa y seguir: misma huella");
  ok(A.fallas === 0 && A.descartes === 0, "ningún paso descartado");
  const v = A.version;
  ok(v.api === "1.0" && v.modulos.mecanica === "1.1.1" && /^1\.0\.0 \(2026-12-21\)$/.test(v.datos.mecanica), `M.version: API ${v.api}, mecanica ${v.modulos.mecanica}, datos ${v.datos.mecanica}`);
}

console.log("7. Convivencia con el térmico (su huella no se mueve)");
{
  ok(huellaDePractica({ crearMundo, termico, calibracion: CAL }).huella === HUELLA_TERMICO, `la práctica de 8000 pasos del térmico da ${HUELLA_TERMICO}, la de docs/ollin-cambios.md`);
  const solo = mesaDePrueba({ crearMundo, termico, calibracion: CAL });
  const junto = mesaDePrueba({ crearMundo, termico, calibracion: CAL }, {}, [mecanica, optica]);
  junto.balanza("b", { carga_g: 20 }); junto.dinamometro("d", { colgado_g: 50 });
  solo.darPasos(2000); junto.darPasos(2000);
  const a = solo.ver("capsula"), b = junto.ver("capsula");
  ok(Object.is(a.temperatura_C, b.temperatura_C) && Object.is(a.temperatura_liquido_C, b.temperatura_liquido_C) && Object.is(a.liquido_g, b.liquido_g), `con mecánica y óptica en la misma mesa, el térmico da los mismos bits (cápsula a ${b.temperatura_liquido_C.toFixed(3)} °C)`);
  ok(junto.fallas === 0 && Math.max(...junto.auditar().map((x) => x.relativo)) <= 1e-9 && junto.ver("b").tope === 1, "los libros del térmico siguen cuadrando y la balanza trabaja a su lado");
  const src = readFileSync(join(OLLIN, "termico.js"), "utf8") + readFileSync(join(OLLIN, "nucleo.js"), "utf8");
  ok(!/mecanica|optica\.js/.test(src.replace(/ORDEN = \[[^\]]*\]/, "").replace(/\/\/.*$/gm, "").replace(/\| `kit[^\n]*/g, "")), "ni el núcleo ni el térmico conocen a los módulos nuevos (N1)");
}

console.log("8. Blindaje y reglas del motor");
{
  const M = mundo(); M.balanza("b", { carga_g: 5, pesas_g: 5 }); M.dinamometro("d", { colgado_g: 100 }); M.darPasos(5);
  const I = M.interno(), ib = I.ents.findIndex((x) => x.id === "b"), cx = I.campos.find((c) => c.nombre === "mec_x").o;
  let falla = null; M.cuando("ollin_falla", (e) => { falla = e; });
  I.E[I.oCam + cx * I.N + ib] = NaN; M.darPasos(40);
  ok(falla?.id === "b" && M.enCuarentena("b") && !M.enCuarentena("d") && M.fallas === 1, "un número roto en la balanza: sale sola a cuarentena con ollin_falla y nada lanza hacia la página");
  ok(cerca(M.ver("d").lectura_N, 0.980665, 1e-6), "el dinamómetro sigue simulándose");
  for (const a of ["mecanica.js", "optica.js"]) {
    const s = readFileSync(join(OLLIN, a), "utf8").replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "");
    ok(!/Math\.(exp|log|log10|log2|pow|sin|cos|tan|asin|acos|atan|atan2|expm1|log1p|cbrt|hypot|random)\(|\*\*|Date|performance/.test(s), `${a} no usa Math.exp/log/pow, trigonométricas, azar ni relojes (docs/motor.md §3)`);
  }
  ok(mecanica.limites.length >= 6 && mecanica.limites.every((l) => l.que && l.deja_de_valer && l.hace), `límites declarados: ${mecanica.limites.length}`);
  // costo: informativo, con tope holgado
  const W = mundo(CAL, { depurar: false }); W.balanza("b", { carga_g: 5 }); W.dinamometro("d", { colgado_g: 100 }); W.darPasos(100);
  const t0 = performance.now(); W.darPasos(20000); const us = (performance.now() - t0) / 20000 * 1000;
  ok(us < 2500, `costo de un paso con balanza y dinamómetro: ${us.toFixed(2)} µs (informativo; tope 2.5 ms)`);
}

console.log("9. Causas de la balanza: M.porque con los números de ese paso");
{
  // caben 1.3° ÷ 0.65°/g = 2 g de desequilibrio. Con 10 g en el platillo y sin pesas: al tope; se arregla con 10 g de pesas
  const M = mundo(); M.balanza("b", {}); M.darPasos(2); M.balanza("b", { carga_g: 10 }); M.darPasos(100);
  const t = M.porque("tope", "b");
  ok(t && t.causa === "desequilibrio_mayor_que_el_tope" && cerca(t.datos.cabe_g, 2, 1e-9) && cerca(t.datos.desequilibrio_g, 10, 1e-9) && t.datos.tope === 1 && t.que_lo_cambiaria[0].que === "pesas_g" && t.que_lo_cambiaria[0].hacia === "mas" && cerca(t.que_lo_cambiaria[0].hasta, 10, 1e-9), `«tope»: ${t?.causa}, desequilibrio ${t?.datos.desequilibrio_g} g y caben ${t?.datos.cabe_g?.toFixed(2)} g (a mano 2.00); más pesas, hasta ${t?.que_lo_cambiaria[0].hasta} g`);
  const q = M.porque("se_aquieta", "b");
  ok(q && q.causa === "descansa_en_un_tope" && q.datos.en_cero === 0, `«se_aquieta» en el tope: ${q?.causa}`);
  M.balanza("b", { pesas_g: 10 }); M.darPasos(600);
  const z = M.porque("se_aquieta", "b");
  ok(z && z.causa === "el_freno_lo_detuvo" && z.datos.en_cero === 1 && z.que_lo_cambiaria.length === 0 && z.paso > q.paso, `con 10 g de pesas: ${z?.causa}, en cero, nada que cambiar`);
  // un golpe con la balanza equilibrada llega al tope sin desequilibrio
  M.balanza("b", { golpe_grados_s: 60 }); M.darPasos(40);
  const g = M.porque("tope", "b");
  ok(g && g.causa === "la_oscilacion_llego_al_tope" && g.paso > z.paso && cerca(g.datos.desequilibrio_g, 0, 1e-9), `un golpe fuerte: ${g?.causa}`);
  ok(M.porque("se_mueve", "b") === null, "«se_mueve» todavía no declara causa: null");
}

console.log(mal ? `\nMAL: ${mal} comprobaciones fallaron` : "\nTODO BIEN");
process.exit(mal ? 1 : 0);
