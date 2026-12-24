// Molde · Ollin: lo que pasa. La pieza dice qué hay en la mesa, qué le hace la mano y qué se lee; el resultado lo calcula el motor.
//   "mesa": { "cosas": [{ "id": "resorte", "tipo": "dinamometro", "con": {} }],
//             "mano":  [{ "cosa": "resorte", "pon": { "jalon_N": "perilla_N" } }],        cada valor es una fórmula del estado
//             "lee":   { "lectura_N": "resorte.lectura_N", "quieto": "resorte.quieto" } }
//   "momentos": { "entra_al_agua": { "suena": "solido.entra", "fuerte": 40 } }      un evento de Ollin se vuelve momento; su fuerza es dato ÷ «fuerte»
import { reportar } from "../aviso-error.js";
import { compilar } from "../condicion.js";
import { crearMundo } from "../ollin/nucleo.js";

/** @param {{ modulos: any[], calibracion?: any, semilla?: number, dtMs?: number }} o «dtMs»: más fino que 50 solo con mecánica y fluidos */
export const conOllin = ({ modulos, calibracion = {}, semilla = 1, dtMs }) => (/** @type {any} */ P) => {
  const { cosas = [], mano = [], lee = {} } = P.datos.mesa || {}, M = /** @type {any} */ (crearMundo({ modulos, calibracion, semilla, dtMs }));
  const tipo = /** @type {Record<string, string>} */ ({});
  for (const c of cosas) { if (typeof M[c.tipo] !== "function") { P.problemas.push(`mesa: ningún módulo conoce «${c.tipo}»`); continue; } M[c.tipo](c.id, c.con || {}); tipo[c.id] = c.tipo; }
  const MANO = mano.filter((/** @type {any} */ m) => tipo[m.cosa] || (P.problemas.push(`mesa.mano: no hay «${m.cosa}» en la mesa`), false))
    .map((/** @type {any} */ m) => ({ cosa: m.cosa, pon: Object.entries(m.pon).map(([k, f]) => { const g = typeof f === "number" ? () => f : compilar(f); if (!g) P.problemas.push(`mesa.mano: no se entiende «${f}»`); return [k, g]; }).filter(([, g]) => g) }));
  const LEE = Object.entries(lee).map(([k, r]) => { const [c, campo] = String(r).split("."); return { k, c, campo }; }).filter((x) => {
    if (tipo[x.c] && x.campo in M.ver(x.c)) return true;
    P.problemas.push(`mesa.lee: «${x.c}.${x.campo}» no existe`); return false;
  });
  M.cuando("ollin_falla", (/** @type {any} */ e) => { reportar(new Error(`«${e.id || "un módulo"}» dejó de simularse`), "Ollin"); });
  const SUCEDE = new Set(modulos.flatMap((m) => Object.entries(m.eventos || {}).flatMap(([k, e]) => [k, /** @type {any} */ (e).evento_salida])));
  for (const [que, d] of Object.entries(P.datos.momentos || {})) {
    if (!SUCEDE.has(que)) continue;                                    // lo avisa otro: Maitl o la pieza
    const { fuerte, fuerza } = /** @type {any} */ (d);
    if (!(fuerte > 0) && fuerza === undefined) P.problemas.push(`momentos: a «${que}» le falta «fuerte» (qué dato de Ollin ya es fuerza 1), o «fuerza» si siempre es igual`);
    M.cuando(que, (/** @type {any} */ e) => { P.momento({ que, donde: e.id, fuerza: fuerte > 0 ? Math.abs(e.dato) / fuerte : fuerza }); });
  }
  const contar = () => { for (const m of MANO) M[tipo[m.cosa]](m.cosa, Object.fromEntries(m.pon.map(([k, f]) => [k, /** @type {any} */ (f)(P.E)]))); };      // se le dice qué hizo la mano, y nada más
  contar();
  return {
    nombre: "Ollin", M, control: contar, paso(/** @type {number} */ ms) { M.cuadro(ms); },
    estado() { const s = /** @type {Record<string, any>} */ ({ __t: M.t_s * 1000 }); for (const x of LEE) s[x.k] = M.ver(x.c)[x.campo]; return s; },
  };
};
