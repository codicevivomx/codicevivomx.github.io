// Maitl en esta pieza: cada objeto cuelga de su hilo (kit/maitl-hilo.js). La altura del objeto es una variable más («hilo_t1»), así que Ollin
// la recibe como la de cualquier control y dice cuánta agua sube. Aquí se junta lo que el dibujo pregunta de cada cosa: dónde va, cuánto se
// mece y hasta dónde llega el agua. Si topa con el vidrio, lo avisa Maitl con su fuerza.
import { crearHilo } from "../kit/maitl-hilo.js";

// qué tan pegada va la cosa al dedo: 61 ms detrás en el aire y 116 en el agua. Con lo del kit (11 y 7) eran 171 y 284, y se sentía tarde
const SIGUE = { aire: 28, agua: 16 };
const TUBO = { x: 0, radio_m: 0.0129, boca_m: 0.26, fondo_m: 0 };

export const conHilos = () => (/** @type {any} */ P) => {
  const LIM = Object.fromEntries(P.datos.variables.map((v) => [v.id, [v.min / 100, v.max / 100]])), de = (/** @type {string} */ control) => COSAS[control.slice(5)];
  const COSAS = Object.fromEntries(P.datos.mesa.cosas.map((c) => {
    const medio = -c.abajo_cm / 100, H = crearHilo({ id: c.id, masa_g: c.con.masa_g, volumen_ml: c.volumen_mL, medio_m: medio, y: P.E["hilo_" + c.id] / 100, limites: { y: LIM["hilo_" + c.id] }, tubo: TUBO, fondo: null, sigue: SIGUE,
      bajo: () => P.motores.Ollin.M.ver(c.id).sumergido, alContacto: (t) => { if (t.que === "topa") P.momento({ que: "topa", donde: c.id, fuerza: t.fuerza }); } });
    return [c.id, { ...c, H, y: H.y * 100, vy: 0, giro: 0, tiron: 0, mL: c.con.agua_mL, sumergido: 0, dentro: false }];
  }));
  /** lo que dice Ollin de cada cosa, junto a lo que dice su hilo */
  function lee(c) { const o = P.motores.Ollin.M.ver(c.id), v = c.H.vy * 100; Object.assign(c, { y: c.H.y * 100, tiron: v - c.vy, vy: v, giro: c.H.giro, mL: o.nivel_mL, sumergido: o.sumergido, dentro: o.dentro }); }
  const visibles = () => P.datos.escenas[P.E.escena].map((id) => COSAS[id]);
  return {
    nombre: "hilos", COSAS, visibles,
    tomar: (id) => de(id).H.tomar(), soltar: (id) => de(id).H.soltar(), topeDe: (id) => de(id).H.tope,
    empujar(id, cm) { de(id).H.arrastrar(0, cm / 100); }, ladear(id, cm) { de(id).H.ladear(cm / 100); },
    limites(id, a, b) { de(id).H.limites(a / 100, b / 100); },
    poner(id, cm, motivo) { if (!id.startsWith("hilo_")) return false; const { H } = de(id); if (motivo === "reinicio") { H.poner({ y: cm / 100 }); P.cambiar(id, cm, motivo); } else H.llevar({ y: cm / 100 }); return true; },
    paso(ms) { const dt = Math.min(ms, 50) / 1000; for (const c of visibles()) { c.H.paso(dt); P.cambiar("hilo_" + c.id, c.H.y * 100); lee(c); } },
    estado() { const s = {}; for (const c of Object.values(COSAS)) s["calmado_" + c.id] = Math.abs(c.vy) < 1.2; return s; },
    abre() { for (const c of Object.values(COSAS)) lee(c); }, reinicio() { for (const c of Object.values(COSAS)) lee(c); },
  };
};
