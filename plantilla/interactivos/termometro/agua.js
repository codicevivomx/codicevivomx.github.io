// El vaso con agua del termómetro, en la misma mesa de Ollin que la flama (como mechero/tubo.js). Sin three ni DOM: se declara el vaso, se le
// dice a Ollin lo que hace la mano y se lee lo que pasó. Calentar, enfriar, hervir, evaporar y fundir el hielo son de Ollin; la página no lleva
// otra cuenta de calor ni de agua.
const R = 0.0322, AREA_CM2 = Math.PI * R * R * 1e4;      // por dentro: 68 mm de diámetro menos dos paredes de 1.8 mm (modelos/vaso/datos.json)
// masa y áreas, de esa geometría con vidrio de 2.23 g/cm³ y 95 mm de alto (verificar con el vaso de la escuela). Hielo picado: trozos de 1 cm
const VASO = { material: "borosilicato", masa_g: 98, capacidad_mL: 330, area_aire_cm2: 240, area_mojada_cm2: 158, area_superficie_cm2: +AREA_CM2.toFixed(1), trozo_hielo_cm: 1 };
export const RITMO = 7.5;                                 // con flama, un minuto de la práctica dura 8 s
const PASO_S = 0.05, REPOSO = 900;                       // 45 s

/** @param {any} OL la mesa de la flama  @param {{ altitud_m: number, aire_C: number, boca?: () => number[] | undefined }} aqui  boca: dónde está la boca del mechero */
export function crearAgua(OL, aqui) {
  let donde = /** @type {number[] | null} */ (null), limpio = /** @type {any} */ (null), revuelve = 0;
  OL.objeto("vaso", VASO);
  const ambiente = () => OL.ambiente({ altitud_m: aqui.altitud_m, temperatura_C: aqui.aire_C });
  ambiente();
  const V = {
    ver: () => OL.ver("vaso"),
    /** la mesa volvió a su principio (OL.cargar) */
    reponer() { revuelve = 0; ambiente(); if (donde) OL.mover("vaso", donde); limpio = OL.guardar(); },
    /** p: el fondo del vaso [x, y, z] en m, sobre la tela */
    poner(p) { donde = p; V.reponer(); },
    /** otro vaso, limpio, con esto dentro. La flama se queda como estaba. Sin hielo, el vaso ya tiene rato con esa agua: vidrio y agua parejos,
     * para que el vidrio frío no le quite varios grados de golpe; por eso se busca con cuánto hay que servirla */
    llenar({ agua_g = 0, hielo_g = 0, temperatura_C = aqui.aire_C } = {}) {
      const f = OL.ver("mechero"); let sirve = temperatura_C;
      for (let k = 0; k < (agua_g > 0 && !(hielo_g > 0) ? 5 : 1); k++) {
        OL.cargar(limpio); if (agua_g > 0 || hielo_g > 0) OL.poner("vaso", { agua_g, hielo_g, temperatura_C: sirve });
        if (hielo_g > 0 || !(agua_g > 0)) break;
        OL.darPasos(REPOSO); sirve = Math.min(OL.ver("vaso").ebullicion_C, sirve + temperatura_C - OL.ver("vaso").temperatura_liquido_C);
      }
      OL.flama("mechero", { llave_grados: f.llave_grados, collarin_grados: f.collarin_grados, encendida: f.encendida, boca_m: aqui.boca?.() }); revuelve = 0; OL.darPasos(1);
    },
    servir(agua_g, temperatura_C) { OL.poner("vaso", { agua_g, temperatura_C }); OL.darPasos(1); },
    /** subir y bajar el termómetro revuelve un poco el agua */
    revolver(si) { if (si !== revuelve) { revuelve = si; OL.agitar("vaso", si); } },
    /** de un jalón, para «Esperar 1 min» */
    saltar(s) { OL.darPasos(Math.round(s / PASO_S)); },
    /** con flama el tiempo corre más aprisa. Ollin lo detiene cuando pasa algo; aquí se le vuelve a pedir */
    aprisa(si) { if (si && OL.factor === 1) OL.adelantar(3600, RITMO); else if (!si && OL.factor !== 1) OL.adelantar(0, 1); },
  };
  return V;
}
