// Maitl en «Entrar a la célula»: tomar la gota de abajo y llevarla afuera, arriba de la célula. Con el dedo o con el botón, que la lleva por el mismo camino.
// Aquí se dice dónde está su lugar y hasta dónde hay que subirla; cómo sigue al dedo y qué se puede dejar lo decide Maitl.
// La pantalla es la mesa: 1 px de la página (sin escala) = 1 mm. x a la derecha, z hacia abajo. Sin DOM, para probarlo en node.
//   const G = crearManoGota({ casa: () => [x, y], arriba: () => [x, y], alLlegar }); G.tomar(); G.dedo(x, y); G.dejar(); G.sola(); G.paso(dt)
import { crearAgarre } from "../kit/maitl-nucleo.js";

const ALTO = 0.1, CAMINO = 0.55, suave = (/** @type {number} */ u) => u * u * (3 - 2 * u);

/** @param {{ casa: () => number[], arriba: () => number[], alLlegar?: () => void, alVolver?: () => void }} o */
export function crearManoGota({ casa, arriba, alLlegar, alVolver }) {
  let dedo = false, camino = /** @type {any} */ (null), donde = "casa";
  const lugar = (/** @type {string} */ id, /** @type {number[]} */ p, /** @type {number} */ radio) => ({ id, x: p[0] / 1000, y: ALTO, z: p[1] / 1000, radio, centra: true, acepta: () => true });
  const N = crearAgarre({
    objetos: [{ id: "gota", x: casa()[0] / 1000, y: ALTO, z: casa()[1] / 1000, masa_g: 0.05, reposo: "de_pie" }],      // 0.05 g: una gota de 50 µL de agua
    mesa: { y: 0, acepta: () => false }, limites: { x: [-0.2, 4], z: [-0.2, 4], yMax: 0.3 }, plano: () => ALTO, velocidad: 6, velocidadY: 2,
    superficies: () => (dedo ? [] : [lugar("casa", casa(), 0.03), lugar("arriba", arriba(), 0.03)]),                 // con el dedo encima nada la jala
  });
  const ver = () => { const o = N.objeto("gota"); return { x: o.x * 1000, y: o.z * 1000 }; };
  function poner(/** @type {string} */ id) { const p = id === "casa" ? casa() : arriba(); if (N.mano) N.cancelar(); N.colocar("gota", { x: p[0] / 1000, y: ALTO, z: p[1] / 1000, sobre: id }, { motivo: "reinicio" }); donde = id; dedo = false; camino = null; }
  function ir(/** @type {string} */ id) { const p = ver(); camino = { id, de: [p.x, p.y], u: 0 }; dedo = true; donde = "camino"; }
  poner("casa");
  return {
    N, ver, poner,
    get donde() { return donde; }, get enMano() { return !!N.mano; },
    tomar() { if (donde === "arriba") return false; camino = null; dedo = true; donde = "mano"; return !!N.mano || N.tomar("gota"); },
    dedo(/** @type {number} */ x, /** @type {number} */ y) { if (N.mano && !camino) N.llevar(x / 1000, y / 1000); },
    /** levanta el dedo: si ya subió lo suficiente, se va afuera; si no, regresa a su lugar por un camino */
    dejar() { if (!N.mano) return null; const a = arriba(), c = casa(), id = ver().y < a[1] + (c[1] - a[1]) * 0.62 ? "arriba" : "casa"; ir(id); return id; },
    /** sin dedo: el botón la lleva */
    sola() { if (!this.tomar()) return false; ir("arriba"); return true; },
    paso(/** @type {number} */ dt) {
      if (camino) { const c = camino, m = c.id === "casa" ? casa() : arriba(); c.u = Math.min(1, c.u + dt / CAMINO); const e = suave(c.u); N.llevar((c.de[0] + (m[0] - c.de[0]) * e) / 1000, (c.de[1] + (m[1] - c.de[1]) * e) / 1000); }
      N.paso(dt);
      if (camino && camino.u >= 1) { const m = camino.id === "casa" ? casa() : arriba(), p = ver(); if (Math.hypot(p.x - m[0], p.y - m[1]) > 1) return; const id = camino.id; camino = null; dedo = false; if (N.mano) N.soltar(); donde = id; (id === "arriba" ? alLlegar : alVolver)?.(); }
    },
    revisar: () => [...N.revisar(), ...N.teletransportes.map((/** @type {any} */ t) => `«${t.id}» saltó de lugar (${t.motivo})`)],
  };
}
