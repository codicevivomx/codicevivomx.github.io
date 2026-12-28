// Molde · Maitl: la mano. Declara lo que se agarra (tacto.json) y conecta el dedo con el control que toca.
//   "gestos": [{ "control": "perilla_N", "nodo": "x_perilla", "eje": "x", "sentido": 1 }] · con un solo gesto, sin «nodo», sirve todo el dibujo.
//   "momentos": { "entra_al_agua": { "vibra": 14 } }      ms con fuerza 1; un momento muy suave no vibra
// Lo que cuelga de un hilo (control "cuelga") avisa qué tocó y con qué fuerza: entra_agua, hundido, sale_agua, topa, fondo, tensa. El que esté en
// "momentos" se vuelve un momento. Si eso mismo ya lo avisa Ollin (entra_al_agua…), se declara solo uno: revisar() lo dice.
// Agrega al estado: «en_tope» (algún control está en su máximo) y «<control>_tope» (−1, 0 o 1).
import { proteger } from "../aviso-error.js";
import { crearControles, limitarVibracion, VIBRA } from "../maitl-controles.js";
import { vibrar } from "../sonido.js";
import { leerTacto } from "../tacto.js";

const CORRE_PX = 24;      // todo su recorrido en la pantalla; con menos, el dedo no podría afinar

/** @param {any} datosTacto */
export const conMaitl = (datosTacto) => (/** @type {any} */ P) => {
  const T = leerTacto(datosTacto), vibra = limitarVibracion(vibrar), GESTOS = P.datos.gestos || [];
  const MOM = P.datos.momentos || {};
  for (const [deOllin, deMaitl] of [["entra_al_agua", "entra_agua"], ["queda_cubierto", "hundido"], ["sale_del_agua", "sale_agua"], ["toca_el_fondo", "fondo"]]) if (MOM[deOllin] && MOM[deMaitl]) P.problemas.push(`momentos: «${deOllin}» (Ollin) y «${deMaitl}» (Maitl) son lo mismo y sonarían dos veces: deja uno`);
  let porque = "";                                                     // por qué cambia: reiniciar no suena como si alguien girara el control
  const CT = crearControles(T.controles, {
    alCambiar(/** @type {string} */ id, /** @type {number} */ v) { P.cambiar(id, v, porque); },
    alTope(/** @type {string} */ id) { for (const c of Object.values(P.motores)) c.tope?.(id); vibra(VIBRA.tope); },      // UN aviso por llegada: lo cuenta Maitl
    alMuesca(/** @type {string} */ id) { for (const c of Object.values(P.motores)) c.muesca?.(id); vibra(VIBRA.muesca); },
    alContacto(/** @type {any} */ c) { if (MOM[c.que]) P.momento({ que: c.que, donde: c.quien, fuerza: c.fuerza }); },
  });
  for (const id of CT.ids) if (id in P.E) CT.poner(id, P.E[id], { motivo: "reinicio" }); else P.problemas.push(`tacto.json: el control «${id}» no está en "variables"`);
  const rango = (/** @type {string} */ id) => { const c = T.controles[id]; return c && c.max > c.min ? c.max - c.min : 1; };

  /** @type {{ id: number, x: number, y: number, g: any } | null} */ let dedo = null;
  const soltar = () => { if (dedo) { CT.soltar(dedo.g.control); dedo = null; } };
  function conectar() {
    const lienzo = P.$("lienzo"), vista = P.motores.Tlahcuilo?.vista, PUNTOS = Object.fromEntries(GESTOS.filter((/** @type {any} */ g) => P.comodidad?.controles?.[g.control]?.punto).map((/** @type {any} */ g) => [g.nodo, P.comodidad.controles[g.control].punto]));      // dónde se toma, si no es el centro
    if (!lienzo || !GESTOS.length) return;
    const cual = (/** @type {PointerEvent} */ e) => (GESTOS.length === 1 && !GESTOS[0].nodo ? GESTOS[0] : GESTOS.find((/** @type {any} */ g) => g.nodo === vista?.queToca(e.clientX, e.clientY, GESTOS.map((/** @type {any} */ x) => x.nodo), PUNTOS)));
    lienzo.addEventListener("pointerdown", proteger((/** @type {PointerEvent} */ e) => {
      const g = !dedo && cual(e), I = P.motores.interfaz; if (!g) { if (!dedo) I?.toco(e); return; } if (I?.espera(g.control)) return;
      dedo = { id: e.pointerId, x: e.clientX, y: e.clientY, g }; try { lienzo.setPointerCapture(e.pointerId); } catch { /* sin captura: igual sirve */ }
      CT.tomar(g.control);
    }, "tomar un control"));
    lienzo.addEventListener("pointermove", proteger((/** @type {PointerEvent} */ e) => {
      if (!dedo || dedo.id !== e.pointerId) return;
      const { g } = dedo, u = g.nodo && vista?.porUnidad(g.nodo), l = u ? Math.hypot(u[0], u[1]) : 0;
      // lo que se desliza va con el dedo: los mismos píxeles, hacia donde se ve que corre. Si de frente casi no se mueve, como lo demás
      if (l * rango(g.control) >= CORRE_PX) { CT.empujar(g.control, ((e.clientX - dedo.x) * u[0] + (e.clientY - dedo.y) * u[1]) / (l * l)); dedo.x = e.clientX; dedo.y = e.clientY; return; }
      const d = g.eje === "y" ? (dedo.y - e.clientY) / (lienzo.clientHeight || 1) : (e.clientX - dedo.x) / (lienzo.clientWidth || 1);
      CT.empujar(g.control, d * (g.sentido || 1) * rango(g.control)); dedo.x = e.clientX; dedo.y = e.clientY;      // todo el ancho, todo el recorrido
    }, "mover un control"));
    for (const t of ["pointerup", "pointercancel"]) lienzo.addEventListener(t, proteger((/** @type {any} */ e) => { if (dedo?.id === e.pointerId) soltar(); }, "soltar un control"));
    addEventListener("blur", soltar);                                  // un «pointerup» que no llega no deja el dedo pegado
  }

  return {
    nombre: "Maitl", CT, tacto: T, rango, conectar, ocupado: () => !!dedo,
    estado() { const s = /** @type {Record<string, any>} */ ({ en_tope: false }); for (const id of CT.ids) { const t = CT.estado(id).tope; s[`${id}_tope`] = Math.sign(t); if (t > 0) s.en_tope = true; } return s; },
    poner(/** @type {string} */ id, /** @type {any} */ v, /** @type {string} */ motivo) { if (!CT.ids.includes(id)) return false; porque = motivo; CT.poner(id, v, { motivo }); porque = ""; return true; },
    paso(/** @type {number} */ ms) { CT.paso(ms / 1000); },
    momento(/** @type {any} */ m) { if (m.datos.vibra && m.fuerza > 0.1) vibra(Math.round(m.datos.vibra * (0.4 + 0.6 * m.fuerza))); },
    pausa(/** @type {boolean} */ si) { if (si) soltar(); },
    revisar: () => [...CT.revisar(), ...GESTOS.filter((/** @type {any} */ g) => !CT.ids.includes(g.control)).map((/** @type {any} */ g) => `gestos: «${g.control}» no está en tacto.json`)].map(String),
  };
};
