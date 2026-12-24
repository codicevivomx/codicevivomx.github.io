// Prensa de jeringas · lo que pasa, según Ollin (kit/ollin/mecanica.js). La página solo dice qué hizo la mano (hasta dónde empuja el
// émbolo, qué hay en el platillo, qué cuelga del dinamómetro) y dibuja lo que Ollin calcula. Dos mesas, porque en la práctica son dos:
//   · la prensa: cuánto sube un émbolo cuando baja el otro, la presión del agua, la fuerza del dedo y cuántas veces se multiplica;
//   · la de Arquímedes: cuánto se estira el resorte del dinamómetro, cómo oscila y cuándo se queda quieto.
// Lo que Ollin todavía no trae (motor.md, módulo de fluidos) y aquí se calcula con datos de prensa-jeringas.json: el empuje del agua sobre
// el cilindro, el aire que se aplasta (Boyle) y la fricción del émbolo. Cuando Ollin lo traiga, se quita de aquí.
import { crearMundo } from "../kit/ollin/nucleo.js";
import { mecanica } from "../kit/ollin/mecanica.js";
import constantes from "../kit/ollin/datos/mecanica.json" with { type: "json" };
import calibracion from "../kit/ollin/datos/calibracion-mecanica.json" with { type: "json" };

const PASO_MS = 5;                                   // el resorte oscila unas 4 veces por segundo: con el paso de 50 ms se vería a brincos
const N_POR_M = calibracion.mecanica.dinamometro.resorte_N_m;
const positivo = (/** @type {number} */ v) => (v > 0 ? v : 0);

/**
 * @param {{ jeringas: Record<number, { d_mm: number, cabe_mL: number }>, cilindro: { masa_g: number, empuje_N: number }, patm_kPa: number, friccion_N: number,
 *   alTope?: (lado: number, rapidez: number) => void, alFallar?: (e: unknown) => void }} o   d_mm: diámetro por dentro · cabe_mL: hasta dónde llega su émbolo sin salirse
 */
export function crearFuerzas({ jeringas, cilindro, patm_kPa, friccion_N, alTope = () => {}, alFallar = () => {} }) {
  /** @type {any} */ let PR = null, /** @type {any} */ AR = null;
  /** @type {{ jeringa: number, chica_mL: number, salida_mL: number, carga_g: number } | null} */ let hay = null;       // lo que Ollin tiene en su mesa
  let area_salida_cm2 = 0, rapidez = 0, /** @type {Record<string, number>} */ mandado = {};
  const vigilar = (/** @type {any} */ OL) => OL.cuando("ollin_falla", (/** @type {any} */ e) => alFallar(new Error(`Ollin: «${e.id || "la mecánica"}» dejó de simularse`)));

  /** Lo que hay en las dos jeringas y en el platillo. Si cambió algo que no fue empujar (otra jeringa, más agua, la pesa), la mesa se arma de nuevo. */
  function prensa(/** @type {{ jeringa: number, chica_mL: number, salida_mL: number, carga_g: number }} */ q) {
    if (hay && hay.jeringa === q.jeringa && hay.carga_g === q.carga_g && Math.abs(hay.chica_mL - q.chica_mL) < 0.002 && Math.abs(hay.salida_mL - q.salida_mL) < 0.002) return;
    hay = { ...q };
    const c = jeringas[5], g = jeringas[q.jeringa];
    area_salida_cm2 = Math.PI * g.d_mm ** 2 / 400;
    PR = crearMundo({ modulos: [mecanica], calibracion, semilla: 1 });
    PR.prensa("prensa", { d_chica_mm: c.d_mm, d_grande_mm: g.d_mm, capacidad_chica_mL: c.cabe_mL, capacidad_grande_mL: g.cabe_mL,
      agua_mL: Math.max(1e-6, q.chica_mL + q.salida_mL), chica_mL: q.chica_mL, carga_g: q.carga_g });
    vigilar(PR); PR.darPasos(1);
  }
  /** La mano mueve el émbolo chico `mL` (negativo: lo empuja). Contesta cuánto se movió de verdad: Ollin lo detiene donde se acaba una jeringa. */
  function empujar(/** @type {number} */ mL) {
    const antes = PR.ver("prensa").chica_mL;
    PR.prensa("prensa", { chica_mL: positivo(antes + mL) }); PR.darPasos(1);
    const v = PR.ver("prensa");
    if (hay) { hay.chica_mL = v.chica_mL; hay.salida_mL = v.grande_mL; }
    return v.chica_mL - antes;
  }
  /** Cuánto de su volumen pierde el aire encerrado mientras se empuja (ley de Boyle), con la presión de Ollin más la fricción del émbolo. */
  function aplasta() {
    const p = PR.ver("prensa").presion_kPa + friccion_N / area_salida_cm2 * 10;
    return 1 - patm_kPa / (patm_kPa + p);
  }

  /** Arquímedes. `baja_m`: lo que podría bajar el cilindro desde el resorte sin estirar hasta tocar el fondo del vaso. */
  const deLaMano = (/** @type {{ colgado: boolean, sumergido: number, baja_m: number }} */ q) => {
    if (!q.colgado) return { colgado_g: 0, empuje_N: 0 };
    const agua = cilindro.empuje_N * q.sumergido, peso = cilindro.masa_g / 1000 * constantes.constantes.g_m_s2.valor;
    const fondo = positivo(peso - agua - positivo(q.baja_m) * N_POR_M);     // si ya tocó, el resorte se queda estirado lo que hay de hueco y el resto lo sostiene el fondo
    return { colgado_g: cilindro.masa_g, empuje_N: agua + fondo };
  };
  const estirado = () => AR.ver("dina");
  /** @param {{ colgado: boolean, sumergido: number, baja_m: number }} q */
  function arquimedes(q) {
    AR = crearMundo({ modulos: [mecanica], calibracion, semilla: 1, dtMs: PASO_MS });
    mandado = deLaMano(q); AR.dinamometro("dina", mandado); rapidez = 0;
    AR.cuando("tope", "dina", (/** @type {any} */ e) => alTope(e.dato, rapidez));
    vigilar(AR); AR.darPasos(1);
  }
  /** Contesta con cuántos newtons sostiene el fondo del vaso al cilindro (0: cuelga libre). @param {{ colgado: boolean, sumergido: number, baja_m: number }} q */
  function colgar(q) {
    const a = deLaMano(q);
    if (a.colgado_g !== mandado.colgado_g || Math.abs(a.empuje_N - mandado.empuje_N) > 1e-6) { mandado = a; AR.dinamometro("dina", a); }
    return q.colgado ? a.empuje_N - cilindro.empuje_N * q.sumergido : 0;
  }
  return {
    prensa, empujar, aplasta, arquimedes, colgar,
    /** @param {number} ms */
    cuadro(ms) { rapidez = Math.abs(estirado().velocidad_mm_s); AR.cuadro(ms); },
    ver: () => PR.ver("prensa"), dina: estirado, area: () => area_salida_cm2, mundos: () => ({ prensa: PR, arquimedes: AR }),
  };
}
