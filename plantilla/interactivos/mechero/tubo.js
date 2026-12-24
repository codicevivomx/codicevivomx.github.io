// El tubo de ensayo con agua, en la misma mesa de Ollin que la flama (carril C, 23 dic 2026). Sin three ni DOM: aquí se declara el
// tubo, se le dice a Ollin lo que hace la mano y se lee lo que pasó. Calentar, hervir, evaporar y enfriar son de Ollin; la pieza no
// lleva otra cuenta de calor ni de agua. El hervor sale de la presión del lugar (ebullicion_C), nunca de un número escrito aquí.
import { leer, alCambiar } from "../kit/ajustes.js";
import calibracion from "../kit/ollin/datos/calibracion.json" with { type: "json" };

export const AGUA_ML = 8;                     // un tercio del tubo de 24 mL (verificar el tercio)
// tubo de 16 × 150 mm con pared de 0.9 mm; masa y áreas, de esa geometría (verificar con el tubo de la escuela)
const TUBO = { material: "borosilicato", masa_g: 14.2, area_aire_cm2: 75, capacidad_mL: 24, area_mojada_cm2: 23.6, area_superficie_cm2: 1.6, boca_angosta: true };
// shortcut: el agua que brinca cae en este recipiente aparte, para que masa y calor cuadren; se quita cuando Ollin tenga «derramar» (pedido 13 a D)
const SALPICADURA = { material: "borosilicato", masa_g: 100, area_aire_cm2: 200, capacidad_mL: 24, area_mojada_cm2: 100 };
const BRINCO_G = 2.5, QUEDA_G = 2;            // lo que avienta un brinco y lo que siempre queda abajo (ilustrativo, verificar)
const PASO_M = 0.005;                         // se avisa a Ollin cada 5 mm: su bitácora guarda cada acción
const ALTA_M = 500;                           // desde aquí el hervor ya se nota más bajo que al nivel del mar (≈ 98 °C): cambia la explicación

export function crearTubo(OL) {
  let pos = null, mueve = false, altitud = null, nombre = "";
  OL.objeto("tubo", TUBO); OL.objeto("salpicadura", SALPICADURA);
  OL.poner("tubo", { agua_g: AGUA_ML });
  const ambiente = () => { if (altitud !== null) OL.ambiente({ altitud_m: altitud }); };
  // el lugar que el alumno eligió en Ajustes (la altitud escrita a mano manda); sin elegir, el de la calibración
  async function lugar() {
    const { ambienteDeLugar, LUGAR_POR_OMISION } = await import("../kit/ollin/lugares.js");
    let l; try { l = ambienteDeLugar(leer("ciudad") || LUGAR_POR_OMISION); } catch { l = ambienteDeLugar(); }   // un id que ya no está en la tabla
    const mano = leer("altitud");
    altitud = mano ?? l.altitud_m; nombre = mano === null ? (l.estado === "Ciudad de México" ? "la Ciudad de México" : l.nombre) : "";
    ambiente();
  }
  alCambiar(lugar, "ciudad"); alCambiar(lugar, "altitud");
  const T = {
    listo: lugar().catch(() => {}),           // si la tabla no baja, queda el lugar de la calibración
    /** la mesa volvió a su principio (OL.cargar): el lugar se pone otra vez */
    reponer() { pos = null; mueve = false; ambiente(); },
    ver: () => OL.ver("tubo"),
    /** p: el centro del agua [x, y, z] en m, o null si no está en la mano; moviendo: el vaivén (sin él hay riesgo de que brinque) */
    llevar(p, moviendo = false) {
      if (!p) { if (pos) { pos = null; OL.mover("tubo", null); } }
      else if (!pos || Math.hypot(p[0] - pos[0], p[1] - pos[1], p[2] - pos[2]) >= PASO_M) { pos = p; OL.mover("tubo", p); }
      if (moviendo !== mueve) { mueve = moviendo; OL.agitar("tubo", mueve ? 1 : 0); }
    },
    /** el agua que salta por la boca: sale de Ollin con su masa y su calor. Falso si ya queda muy poca */
    brincar() {
      const masa_g = Math.min(BRINCO_G, T.ver().liquido_g - QUEDA_G);
      if (!(masa_g > 0)) return false;
      OL.verter("tubo", "salpicadura", { masa_g }); return true;
    },
    /** 0 con el agua a la temperatura del cuarto, 1 en su punto de ebullición: de aquí salen burbujas, vapor y vaho */
    avance() { const v = T.ver(), a = OL.ver("ambiente"), t0 = a.temperatura_C; return Math.min(1, Math.max(0, (v.temperatura_liquido_C - t0) / ((v.ebullicion_C ?? a.ebullicion_agua_C) - t0))); },
    /** por qué hierve a esa temperatura; el número y el lugar salen de Ollin */
    explica() {
      const n = Math.round(OL.ver("ambiente").ebullicion_agua_C), m = altitud ?? calibracion.ambiente.altitud_m;
      if (m < ALTA_M) return `Aquí hierve a unos ${n} °C: ${nombre || "este lugar"} está cerca del nivel del mar.`;
      return nombre ? `En ${nombre} hierve a unos ${n} °C porque la ciudad está alta (unos ${m} m) y hay menos presión de aire.` : `Aquí hierve a unos ${n} °C porque el lugar está alto (unos ${m} m) y hay menos presión de aire.`;
    },
  };
  return T;
}
