// La mesa de Ollin de la separación (carril C, 24 dic 2026). Sin three ni DOM: se prueba con probar-mesa.mjs.
// Una sola cuenta: el agua, la sal y la arena viven en el libro de masa de Ollin, y lo que se pierde queda en «fuera», no se borra.
// Disolver, asentarse, calentar, hervir, evaporar, cristalizar y enfriar son de Ollin, y también el fiel de la balanza. La pieza dice qué hace la mano y lee lo que pasó.
import { crearMundo } from "../kit/ollin/nucleo.js";
import { termico } from "../kit/ollin/termico.js";
import { materia } from "../kit/ollin/materia.js";
import { mecanica } from "../kit/ollin/mecanica.js";
import CALOR from "../kit/ollin/datos/calibracion.json" with { type: "json" };
import MATERIA from "../kit/ollin/datos/calibracion-materia.json" with { type: "json" };
import MECANICA from "../kit/ollin/datos/calibracion-mecanica.json" with { type: "json" };
import { crearContenido } from "../kit/mezcla.js";

// masas y áreas de la geometría de los modelos del kit (verificar con los de la escuela); la cápsula, 51 g: ficha Eisco CH0071C
const VASO = { material: "borosilicato", masa_g: 100, area_aire_cm2: 200, capacidad_mL: 250, area_superficie_cm2: 34, area_mojada_cm2: 80, radio_interior_mm: 33, alto_mm: 90, derrama_en: "mesa" };
const DEPOSITO = { material: "madera", masa_g: 5000, area_aire_cm2: 2000, capacidad_mL: 5000, area_superficie_cm2: 1, area_mojada_cm2: 100 };
export const CAPSULA_G = 51;
const COSAS = {
  mesa: DEPOSITO, fuera: DEPOSITO, transito: DEPOSITO,
  vasoA: VASO, vasoB: VASO,
  papel: { material: "madera", masa_g: 1, area_aire_cm2: 100, capacidad_mL: 60, area_superficie_cm2: 30, area_mojada_cm2: 60 },
  capsula: { material: "porcelana", masa_g: CAPSULA_G, area_aire_cm2: 90, capacidad_mL: 80, area_superficie_cm2: 45, area_mojada_cm2: 55 },
};
const RECIPIENTES = { A: "vasoA", P: "papel", B: "vasoB", C: "capsula", F: "fuera" };
export const GIRO = 12;                               // rad/s del agitador: unas dos vueltas por segundo, la agitación completa de Ollin
const SOBRE_LA_BOCA = 0.062, LEJOS = [-0.4, 0, 0.2];      // m: el fondo de la cápsula sobre la tela · el azulejo
const RESBALA_ML = 10;                          // con esto o menos en el vaso, la arena del fondo se va con el agua (verificar)
// lo que la tela de alambre guarda y le sigue dando a la cápsula al apagar: 35 g de hierro (0.45 J/g·K) unos 300 °C arriba del agua que hierve (verificar)
const TELA_W = 80, TELA_S = 60;

/** @param {Record<string, any>} S sustancias (kit/mezcla.js) */
export function crearMesa(S) {
  const OL = crearMundo({ modulos: [termico, materia, mecanica], calibracion: { ...CALOR, ...MATERIA, ...MECANICA }, semilla: 1 });
  for (const [id, p] of Object.entries(COSAS)) OL.objeto(id, p);
  OL.flama("mechero", { gas: "lp", llave_grados: 0, collarin_grados: 0, encendida: false });
  OL.balanza("balanza", {});
  OL.mover("capsula", LEJOS);
  const OL0 = OL.guardar(), c = /** @type {Record<string, any>} */ ({});
  for (const [k, id] of Object.entries(RECIPIENTES)) c[k] = crearContenido(S, { mundo: { M: OL, id, transito: "transito" } });
  OL.darPasos(1);
  let revuelve = false, enFuego = false, tela = 0, puesta = 0, pesado = "";       // tela: 1 recién apagada … 0 fría; puesta: W que le da ahora
  const sal = (/** @type {string} */ k) => (c[k].disuelto.sal || 0) + (c[k].cristales.sal || 0);
  const m = {
    OL, c, sal,
    /** otra vez todo limpio: la misma mesa vuelve a su principio */
    vaciar() { OL.cargar(OL0); for (const k in c) void c[k].volumen; OL.darPasos(1); revuelve = enFuego = false; tela = puesta = 0; pesado = ""; },      // leer en ese instante tira lo que estaba pedido y no se asentó
    /** lo que cae del papel de pesar al vaso: { sal } o { arena }, en gramos */
    echar(/** @type {Record<string, number>} */ g) { const x = crearContenido(S), { sal: s = 0, ...resto } = g; x.solidos = resto; x.cristales = s ? { sal: s } : {}; c.A.agregar(x); },
    /** todo lo que hay en un recipiente se pierde (cae a la mesa o a la tarja) */
    tirar(/** @type {string} */ k) { c.F.agregar(c[k]); },
    /** se pierden g gramos de sal del recipiente: primero la disuelta */
    perderSal(/** @type {string} */ k, /** @type {number} */ g) {
      const d = Math.min(g, c[k].disuelto.sal || 0), s = Math.min(g - d, c[k].cristales.sal || 0);
      if (d + s > 0) OL.pasar(RECIPIENTES[k], "fuera", { disuelto_g: { sal: d }, solido_g: { sal: s } });
    },
    /** gramos de un sólido que pasan de un recipiente a otro (la arena que se cuela, la sal que quedó sin disolver) */
    colar(/** @type {string} */ de, /** @type {string} */ a, /** @type {string} */ que, /** @type {number} */ g) { if (g > 0) OL.pasar(RECIPIENTES[de], RECIPIENTES[a], { solido_g: { [que]: g } }); },
    /** la arena asentada resbala con lo último que sale del vaso de la mezcla: con menos de RESBALA_ML, el doble de la parte de agua que salió */
    resbala(/** @type {number} */ antes_mL, /** @type {number} */ salio_mL) {
      if (antes_mL < RESBALA_ML) this.colar("A", "P", "arena", (c.A.solidos.arena || 0) * Math.min(1, 2 * salio_mL / antes_mL));
    },
    /** el agitador da vueltas dentro de la mezcla (o ya no) */
    revolver(/** @type {boolean} */ si) { if (si === revuelve) return; revuelve = si; OL.revolver("vasoA", { giro_rad_s: si ? GIRO : 0 }); OL.agitar("vasoA", si ? 1 : 0); },
    /** cada cuadro: dónde está la cápsula (sobre la tela o no), si hay flama debajo y cuántas veces más rápido corre el tiempo */
    paso(/** @type {number} */ dt, /** @type {{ tripie: boolean, flama: boolean, veces: number }} */ q) {
      if (q.tripie !== enFuego) { enFuego = q.tripie; OL.mover("capsula", enFuego ? [0, SOBRE_LA_BOCA, 0] : LEJOS); }
      tela = !enFuego ? 0 : q.flama ? 1 : tela < 0.01 ? 0 : tela * Math.exp(-dt * OL.factor / TELA_S);
      const W = q.flama ? 0 : TELA_W * tela;
      if (W !== puesta) { puesta = W; OL.fuente("capsula", { potencia_W: W }); }
      if (q.veces !== OL.factor) OL.adelantar(q.veces > 1 ? 3600 : 0, q.veces);
    },
    /** el fiel: lo que hay en el platillo contra lo que marcan las pesas (g); temblor: el aire caliente que sube de la cápsula */
    pesar(/** @type {number} */ carga_g, /** @type {number} */ pesas_g, temblor_g = 0) {
      const q = `${carga_g}|${pesas_g}|${temblor_g}`; if (q !== pesado) { pesado = q; OL.balanza("balanza", { carga_g, pesas_g, temblor_g }); }
      return OL.ver("balanza");                          // angulo_grados, quieto, en_cero
    },
    /** masa que siente la balanza: la cápsula y todo lo que trae */
    masaCapsula() { const { partes, disuelto, cristales, solidos } = c.C; let g = CAPSULA_G; for (const o of [partes, disuelto, cristales, solidos]) for (const k in o) g += o[k]; return g; },
    /** la sal que ya no se va a recuperar: la que cayó fuera y la que se quedó en el papel */
    perdida: () => sal("F") + sal("P"),
  };
  return m;
}
