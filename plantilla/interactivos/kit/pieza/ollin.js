// Molde · Ollin: lo que pasa. La pieza dice qué hay en la mesa, qué le hace la mano y qué se lee; el resultado lo calcula el motor.
//   "mesa": { "cosas": [{ "id": "resorte", "tipo": "dinamometro", "con": {} }],
//             "mano":  [{ "cosa": "resorte", "pon": { "jalon_N": "perilla_N" } }],        cada valor es una fórmula del estado
//             "lee":   { "lectura_N": "resorte.lectura_N", "quieto": "resorte.quieto" } }
import { reportar } from "../aviso-error.js";
import { compilar } from "../condicion.js";
import { crearMundo } from "../ollin/nucleo.js";

/** @param {{ modulos: any[], calibracion: any, semilla?: number }} o */
export const conOllin = ({ modulos, calibracion, semilla = 1 }) => (/** @type {any} */ P) => {
  const { cosas = [], mano = [], lee = {} } = P.datos.mesa || {}, M = /** @type {any} */ (crearMundo({ modulos, calibracion, semilla }));
  const tipo = /** @type {Record<string, string>} */ ({});
  for (const c of cosas) { if (typeof M[c.tipo] !== "function") { P.problemas.push(`mesa: ningún módulo conoce «${c.tipo}»`); continue; } M[c.tipo](c.id, c.con || {}); tipo[c.id] = c.tipo; }
  const MANO = mano.filter((/** @type {any} */ m) => tipo[m.cosa] || (P.problemas.push(`mesa.mano: no hay «${m.cosa}» en la mesa`), false))
    .map((/** @type {any} */ m) => ({ cosa: m.cosa, pon: Object.entries(m.pon).map(([k, f]) => { const g = typeof f === "number" ? () => f : compilar(f); if (!g) P.problemas.push(`mesa.mano: no se entiende «${f}»`); return [k, g]; }).filter(([, g]) => g) }));
  const LEE = Object.entries(lee).map(([k, r]) => { const [c, campo] = String(r).split("."); return { k, c, campo }; }).filter((x) => {
    if (tipo[x.c] && x.campo in M.ver(x.c)) return true;
    P.problemas.push(`mesa.lee: «${x.c}.${x.campo}» no existe`); return false;
  });
  M.cuando("ollin_falla", (/** @type {any} */ e) => { reportar(new Error(`«${e.id || "un módulo"}» dejó de simularse`), "Ollin"); });
  const contar = () => { for (const m of MANO) M[tipo[m.cosa]](m.cosa, Object.fromEntries(m.pon.map(([k, f]) => [k, /** @type {any} */ (f)(P.E)]))); };      // se le dice qué hizo la mano, y nada más
  contar();
  return {
    nombre: "Ollin", M, control: contar, paso(/** @type {number} */ ms) { M.cuadro(ms); },
    estado() { const s = /** @type {Record<string, any>} */ ({ __t: M.t_s * 1000 }); for (const x of LEE) s[x.k] = M.ver(x.c)[x.campo]; return s; },
  };
};
