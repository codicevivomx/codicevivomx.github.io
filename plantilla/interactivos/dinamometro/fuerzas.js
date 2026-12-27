// Dinamómetro · lo que pasa, según Ollin (kit/ollin/mecanica.js): el resorte y la balanza viven en la misma mesa.
// La página solo dice qué hizo la mano (qué cuelga, cuánto jala, dónde están las pesitas) y dibuja lo que Ollin calcula:
// cuánto se estira, cómo oscila, cuándo se queda quieto y cuándo pega en su tope. Aquí no hay fórmulas.
import { crearMundo } from "../kit/ollin/nucleo.js";
import { mecanica } from "../kit/ollin/mecanica.js";
import calibracion from "../kit/ollin/datos/calibracion-mecanica.json" with { type: "json" };

// El resorte con el cilindro sube y baja unas 4 veces por segundo: con el paso de 50 ms se vería a brincos. La mecánica se
// resuelve exacta, así que con 5 ms da los mismos números (comprobado en probar-fuerzas.mjs).
const PASO_MS = 5;

/** @param {{ alTope?: (que: "dina" | "balanza", lado: number, rapidez: number) => void, alFallar?: (e: unknown) => void }} [o] */
export function crearFuerzas({ alTope = () => {}, alFallar = () => {} } = {}) {
  /** @type {any} */ let OL = null;
  const rapidez = { dina: 0, balanza: 0 };           // la del cuadro anterior: al llegar al tope Ollin ya la dejó en cero
  /** @type {Record<string, number>} */ let mandado = {};

  // lo que hace la mano, en las unidades de Ollin
  const deLaMano = (/** @type {Record<string, any>} */ E) => ({
    dina: { colgado_g: E.masa_colgado_g, jalon_N: E.jalon_N, cero_mm: E.cero_mm },
    balanza: { carga_g: E.masa_platillo_g, pesas_g: E.jinete_500 + E.jinete_100 + E.jinete_10 },
  });
  /** Arma la mesa de nuevo con lo que hay: cada cosa empieza quieta en su lugar (la práctica empieza o se reinicia). */
  function mesa(/** @type {Record<string, any>} */ E) {
    const a = deLaMano(E);
    OL = crearMundo({ modulos: [mecanica], calibracion, semilla: 1, dtMs: PASO_MS });
    OL.dinamometro("dina", a.dina); OL.balanza("balanza", a.balanza);
    mandado = { ...a.dina, ...a.balanza }; rapidez.dina = rapidez.balanza = 0;
    for (const id of /** @type {const} */ (["dina", "balanza"])) OL.cuando("tope", id, (/** @type {any} */ e) => alTope(id, e.dato, rapidez[id]));
    OL.cuando("ollin_falla", (/** @type {any} */ e) => alFallar(new Error(`Ollin: «${e.id || "la mecánica"}» dejó de simularse`)));
    OL.darPasos(1);
  }
  /** La mano cambió algo: se le dice a Ollin, y solo lo que cambió. */
  function mano(/** @type {Record<string, any>} */ E) {
    const a = deLaMano(E), nuevo = { ...a.dina, ...a.balanza };
    const cambio = (/** @type {Record<string, number>} */ o) => Object.keys(o).some((k) => o[k] !== mandado[k]);
    if (cambio(a.dina)) OL.dinamometro("dina", a.dina);
    if (cambio(a.balanza)) OL.balanza("balanza", a.balanza);
    mandado = nuevo;
  }
  return {
    mesa, mano,
    /** @param {number} ms */
    cuadro(ms) { rapidez.dina = Math.abs(OL.ver("dina").velocidad_mm_s); rapidez.balanza = Math.abs(OL.ver("balanza").velocidad_grados_s); OL.cuadro(ms); },
    dina: () => OL.ver("dina"), balanza: () => OL.ver("balanza"), mundo: () => OL,
    /** Lo que leen la guía, los errores, las predicciones y el cuaderno. */
    leer() {
      const d = OL.ver("dina"), quieta = { d: d.quieto, n: d.lectura_N, g: d.lectura_g, t: d.tope }, b = OL.ver("balanza");
      return { indicador_quieto: quieta.d, fiel_quieto: b.quieto, marca_N: quieta.n, marca_g: quieta.g, resorte_tope: quieta.t, desequilibrio_g: b.desequilibrio_g };
    },
    quietos: () => OL.ver("dina").quieto && OL.ver("balanza").quieto,
  };
}
