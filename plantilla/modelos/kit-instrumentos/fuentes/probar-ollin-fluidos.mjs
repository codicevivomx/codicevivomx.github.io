// Ollin · módulo de fluidos (kit/ollin/fluidos.js): cuánta agua mueve un objeto al meterlo. Los números esperados salen de
// geometría hecha a mano o de otro camino (bisección), no del código que se prueba. En node, sin navegador ni turno.
// uso: node probar-ollin-fluidos.mjs
import { crearMundo } from "../../../interactivos/kit/ollin/nucleo.js";
import { fluidos, nivelCon, volumenHasta } from "../../../interactivos/kit/ollin/fluidos.js";
import { mecanica } from "../../../interactivos/kit/ollin/mecanica.js";
import CAL from "../../../interactivos/kit/ollin/datos/calibracion-mecanica.json" with { type: "json" };
let mal = 0;
const ok = (c, t) => { if (!c) mal++; console.log(c ? "  ok " : "  MAL", t); };
const cerca = (a, b, tol) => Math.abs(a - b) <= tol;
const lanza = (fn, re) => { try { fn(); } catch (e) { return re.test(e.message) || console.log("     dijo:", e.message); } return false; };
const mundo = (op = {}) => crearMundo({ modulos: [fluidos], calibracion: { version: "sin calibración" }, depurar: true, ...op });

console.log("1. Cilindro de 10 mL y 5 cm en un tubo de 10 cm² con 100 mL (a mano)");
{
  const R = Math.sqrt(10 / Math.PI), T = { radio_cm: R, agua_mL: 100, masa_g: 27, perfil: [[0, 0], [5, 10]] }, M = mundo(); M.sumergible("a", T);
  let v = M.ver("a"); ok(cerca(v.nivel_mL, 100, 1e-12) && !v.dentro && v.empuje_N === 0, "afuera: 100 mL y sin empuje");
  M.sumergible("a", { base_cm: 8 }); v = M.ver("a");
  // sección 2 cm²: 10 L = 100 + 2 (L − 8) → L = 84/8 = 10.5 cm; desplaza 5 mL
  ok(cerca(v.nivel_cm, 10.5, 1e-12) && cerca(v.desplazado_mL, 5, 1e-12) && cerca(v.sumergido, 0.5, 1e-12), `a la mitad: nivel ${v.nivel_cm} cm (10.5), desplaza ${v.desplazado_mL} mL (5)`);
  ok(cerca(v.empuje_N, 5 * 0.99821e-3 * 9.80665, 1e-15) && cerca(v.jala_N, 0.027 * 9.80665 - v.empuje_N, 1e-15), `empuje ${v.empuje_N.toFixed(5)} N = peso del agua desplazada; el hilo siente ${v.jala_N.toFixed(5)} N`);
  M.sumergible("a", { base_cm: 0 }); v = M.ver("a");
  ok(cerca(v.nivel_mL, 110, 1e-12) && v.cubierto && v.en_el_fondo, "abajo: 110 mL, cubierto y en el fondo");
  M.sumergible("a", { base_cm: 5 }); ok(cerca(M.ver("a").nivel_mL, 110, 1e-12), "cubierto a otra altura: el nivel no cambia, solo importa el volumen");
  M.sumergible("a", { base_cm: -3 }); ok(M.ver("a").base_cm === 0, "no atraviesa el fondo");
}

console.log("2. Una piedra: el nivel exacto contra otro camino (bisección), en 2000 alturas");
{
  const p = [[0, 0]]; for (let k = 1; k <= 40; k++) { const h = k * 0.06, x = h / 2.4; p.push([h, 8 * (3 * x * x - 2 * x * x * x)]); }      // esferoide de 2.4 cm y 8 mL, sección de hasta 5.0 cm² en un tubo de 5.2
  const A = Math.PI * 1.29 * 1.29; let peor = 0, antes = Infinity, monotono = true;
  for (let k = 0; k <= 2000; k++) {
    const base = k * 0.006, L = nivelCon(A, 50, p, base); let a = 0, b = 100;
    for (let j = 0; j < 80; j++) { const c = (a + b) / 2; if (A * c - 50 - volumenHasta(p, c - base) < 0) a = c; else b = c; }
    peor = Math.max(peor, Math.abs(L - a)); if (L > antes + 1e-12) monotono = false; antes = L;
  }
  ok(peor < 1e-10, `la mayor diferencia es ${peor.toExponential(1)} cm`); ok(monotono, "al bajar la piedra el nivel nunca baja");
}

console.log("3. Eventos: suave y fuerte");
{
  const T = { radio_cm: 1.29, agua_mL: 50, masa_g: 24, perfil: [[0, 0], [2, 9]] };
  const baja = (cm_s, dtMs = 50, cuadro = 1000 / 60) => {
    const M = mundo({ dtMs, depurar: false }), vio = []; M.sumergible("t", { ...T, base_cm: 14 });
    for (const e of ["entra_al_agua", "queda_cubierto", "toca_el_fondo", "sale_del_agua", "se_asoma", "deja_el_fondo"]) M.cuando(e, "t", (x) => vio.push([e, x.dato]));
    let b = 14; while (b > 0) { b = Math.max(0, b - cm_s * cuadro / 1000); M.sumergible("t", { base_cm: b }); M.cuadro(cuadro); } for (let k = 0; k < 12; k++) M.cuadro(cuadro);
    return { vio, M };
  };
  const suave = baja(4), fuerte = baja(60);
  ok(suave.vio.map((x) => x[0]).join() === "entra_al_agua,queda_cubierto,toca_el_fondo", `en orden y una sola vez: ${suave.vio.map((x) => x[0]).join(", ")}`);
  ok(cerca(suave.vio[0][1], 4, 0.8), `suave: entra a ${suave.vio[0][1].toFixed(1)} cm/s (la mano iba a 4)`);
  ok(cerca(fuerte.vio[0][1], 60, 12), `fuerte: entra a ${fuerte.vio[0][1].toFixed(1)} cm/s (la mano iba a 60)`);
  const fino = baja(60, 5); ok(cerca(fino.vio[0][1], 60, 12), `con pasos de 5 ms también: ${fino.vio[0][1].toFixed(1)} cm/s`);
  const por = suave.M.porque("queda_cubierto", "t"); ok(por?.causa === "ya_no_hay_mas_objeto_que_meter" && cerca(por.datos.nivel_mL, 59, 1e-9), "el porqué: ya no hay más objeto que meter (59 mL)");
  const { M, vio } = suave; vio.length = 0; M.sumergible("t", { base_cm: 14 }); M.darPasos(1); ok(vio.map((x) => x[0]).join() === "sale_del_agua,se_asoma,deja_el_fondo", "al sacarla, los tres de regreso");
}

console.log("4. Lo que se ve no espera al paso, y se guarda igual");
{
  const M = mundo(); M.sumergible("t", { radio_cm: 1.29, agua_mL: 50, masa_g: 24, perfil: [[0, 0], [2, 9]] }); M.darPasos(3);
  M.sumergible("t", { base_cm: 1 }); ok(cerca(M.ver("t").nivel_mL, 59, 1e-9) && cerca(M.estado().t_nivel_mL, 59, 1e-9), "el nivel cambia en el mismo cuadro, en M.ver y en M.estado");
  M.sumergible("t", { agua_mL: 30 }); M.darPasos(1); ok(cerca(M.ver("t").nivel_mL, 39, 1e-9), "se puede echar o quitar agua");
  const g = M.guardar(), h = M.huella(), Q = mundo(); Q.sumergible("t", { radio_cm: 1.29, agua_mL: 50, masa_g: 24, perfil: [[0, 0], [2, 9]] }); Q.cargar(g); ok(Q.huella() === h, "guardar y cargar dan la misma huella");
  Q.darPasos(1); ok(cerca(Q.ver("t").nivel_mL, 39, 1e-9), "y sigue donde iba");
  const F = mundo(); F.sumergible("c", { radio_cm: 2, agua_mL: 60, masa_g: 4, perfil: [[0, 0], [2, 9]], base_cm: 0 }); ok(F.ver("c").flota && F.ver("c").jala_N === 0, "algo ligero flotaría: lo dice y el hilo no empuja");
}

console.log("5. Errores con nombre y convivencia");
{
  const T = { radio_cm: 1.29, agua_mL: 50, masa_g: 24, perfil: [[0, 0], [2, 9]] }, arma = (q) => () => { const M = mundo(); M.sumergible("t", { ...T, ...q }); M.armar(); };
  ok(lanza(arma({ perfil: [[0, 0], [1, 9]] }), /no cabe en su tubo/), "una piedra más ancha que el tubo");
  ok(lanza(arma({ perfil: [[0, 1], [2, 9]] }), /empieza en \[0, 0\]/), "un perfil que no empieza en la punta");
  ok(lanza(arma({ perfil: [[0, 0], [1, 3], [2, 2]] }), /nunca baja/), "un volumen que baja");
  ok(lanza(arma({ masa_g: undefined }), /falta un dato: t\.masa_g/), "falta la masa");
  const M = mundo(); M.sumergible("t", T); M.armar(); ok(lanza(() => M.sumergible("t", { masa_g: 30 }), /ya no cambia/), "la masa no cambia a media práctica"); ok(lanza(() => M.sumergible("t", { altura: 3 }), /no entiende/), "un nombre equivocado");
  const J = crearMundo({ modulos: [fluidos, mecanica], calibracion: CAL }); J.dinamometro("d", { colgado_g: 24 }); J.sumergible("t", { ...T, base_cm: 1 }); J.dinamometro("d", { empuje_N: J.ver("t").empuje_N }); J.darPasos(200);
  ok(cerca(J.ver("d").lectura_N, J.ver("t").jala_N, 1e-6), `con el dinamómetro: marca ${J.ver("d").lectura_N.toFixed(4)} N, lo mismo que siente el hilo`);
  const t0 = performance.now(); for (let k = 0; k < 20000; k++) { J.sumergible("t", { base_cm: k % 14 }); J.ver("t"); } ok(performance.now() - t0 < 2000, `20 000 lecturas en ${Math.round(performance.now() - t0)} ms`);
}
console.log("La primera altura no es un movimiento (reporte de E)");
for (const dada of [true, false]) {
  const { base_cm, ...sin } = { radio_cm: Math.sqrt(10 / Math.PI), agua_mL: 100, masa_g: 27, perfil: [[0, 0], [5, 10]], base_cm: 24 }, M = mundo({ dtMs: 10 }), v = /** @type {number[]} */ ([]);
  M.cuando("entra_al_agua", (/** @type {any} */ e) => v.push(e.dato)); M.sumergible("t", dada ? { ...sin, base_cm } : sin); if (!dada) M.sumergible("t", { base_cm });
  M.darPasos(1); const quieta = M.ver("t").rapidez_cm_s;
  for (let b = 24; b > 0 && !v.length; b -= 0.37) { M.sumergible("t", { base_cm: b }); M.darPasos(1); }
  ok(quieta === 0 && Math.abs(v[0] - 37) < 2, `${dada ? "con" : "sin"} base_cm al declarar: a 37 cm/s entra a ${v[0]?.toFixed(1)}`);
}
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
