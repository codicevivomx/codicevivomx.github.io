// La mesa de Ollin de la balanza (carril C, 24 dic 2026). Sin three ni DOM: se prueba con probar-mesa.mjs.
// El fiel es de Ollin mecánica y el crisol se enfría con Ollin térmico. Van en dos mundos: así el crisol corre más rápido sin apurar al fiel.
import { crearMundo } from "../kit/ollin/nucleo.js";
import { mecanica } from "../kit/ollin/mecanica.js";
import { termico } from "../kit/ollin/termico.js";
import MECANICA from "../kit/ollin/datos/calibracion-mecanica.json" with { type: "json" };
import CALOR from "../kit/ollin/datos/calibracion.json" with { type: "json" };

export const VECES = 30;          // lo que en el laboratorio tarda un cuarto de hora, aquí medio minuto: el paso «esperar» lo dice
const AREA_CM2 = 55;              // la superficie del crisol del modelo, por dentro y por fuera (verificar)

/** @param {number} crisol_g masa del crisol */
export function crearMesa(crisol_g) {
  const F = crearMundo({ modulos: [mecanica], calibracion: MECANICA, semilla: 1 });
  F.balanza("balanza", {});
  const F0 = F.guardar();
  let pedido = "", K = /** @type {any} */ (null), ultima = NaN;
  return {
    /** el brazo otra vez en reposo y en su raya */
    vaciar() { F.cargar(F0); pedido = ""; },
    /**
     * Cada cuadro. carga: lo que hay en el platillo; pesas: lo que marcan los brazos; cero: lo que mueve la perilla; temblor: aire caliente o una
     * mano recargada (todo en g); golpe: el brinco del brazo, en grados por segundo. `choque`: con qué rapidez llegó al tope en este cuadro (0 si no).
     * @param {number} ms @param {{ carga: number, pesas: number, cero: number, temblor: number, golpe: number }} q
     */
    fiel(ms, q) {
      const { velocidad_grados_s: v, tope } = F.ver("balanza");
      const p = `${q.carga}|${q.pesas}|${q.cero}|${q.temblor}`;
      if (p !== pedido || q.golpe) { pedido = p; F.balanza("balanza", { carga_g: q.carga, pesas_g: q.pesas, cero_g: q.cero, temblor_g: q.temblor, golpe_grados_s: q.golpe }); }
      F.cuadro(ms);
      const b = F.ver("balanza");
      return { ang: b.angulo_grados, quieto: b.quieto, en_cero: b.en_cero, choque: b.tope && b.tope !== tope ? Math.abs(v) : 0 };
    },
    /** el crisol se enfría en el aire: de los °C que tiene a los que tendrá al terminar este cuadro */
    enfriar(/** @type {number} */ ms, /** @type {number} */ C) {
      if (C !== ultima) {                                // empieza, o alguien le puso otra temperatura
        K = crearMundo({ modulos: [termico], calibracion: CALOR, semilla: 1 });
        // shortcut: la porcelana no tiene calor específico en la tabla de Ollin (pedido a D); el del borosilicato queda junto
        K.objeto("crisol", { material: "borosilicato", masa_g: crisol_g, area_aire_cm2: AREA_CM2, temperatura_C: C });
      }
      if (K.factor !== VECES) K.adelantar(3600, VECES);
      K.cuadro(ms);
      return (ultima = K.ver("crisol").temperatura_C);
    },
  };
}
