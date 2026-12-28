// Molde · Ollin: lo que pasa. La pieza dice qué hay en la mesa, qué le hace la mano y qué se lee; el resultado lo calcula el motor.
//   "mesa": { "cosas": [{ "id": "resorte", "tipo": "dinamometro", "con": {} }],
//             "mano":  [{ "cosa": "resorte", "pon": { "jalon_N": "perilla_N" } }],        cada valor es una fórmula del estado
//             "lee":   { "lectura_N": "resorte.lectura_N", "quieto": "resorte.quieto" } }      también algo de adentro: "vaso.solido_g.sal"; y "vaso.masa_g",
//                                                                     lo que pesa con todo lo que trae
// Con algo adentro (térmico): { "id": "vaso", "tipo": "objeto", "con": { … }, "trae": { "agua_g": 50 } }. Al reiniciar regresa a eso.
// Una fórmula de «mano» puede usar lo que se lee: así una balanza pesa lo que hay de verdad en el vaso, se vea o no.
//   { "cosa": "pesas", "pon": { "carga_g": "masa_vaso_g + 12.6", "pesas_g": "jinete_100 + jinete_10" } }
//   "calibra": { "termico.disolver": { "quieta_1_s": 0.0009, "revuelta_1_s": 0.1 } }      lo que esta pieza cambia de la calibración
// «aparte»: otro mundo con su propio reloj, para que acelerar el agua no apure a la aguja: conOllin({ modulos: [termico, materia], calibracion,
//   aparte: { modulos: [mecanica], calibracion: calibracionMecanica, dtMs: 5 } }). Cada cosa va en el mundo que conoce su tipo.
//   "momentos": { "entra_al_agua": { "suena": "solido.entra", "fuerte": 40 } }      un evento de Ollin se vuelve momento; su fuerza es dato ÷ «fuerte»
import { reportar } from "../aviso-error.js";
import { compilar } from "../condicion.js";
import { crearMundo } from "../ollin/nucleo.js";

const NADA = 5e-5, PALABRA = /[A-Za-z_áéíóúñÁÉÍÓÚÑ][\wáéíóúñÁÉÍÓÚÑ]*/g;      // lo que se lee y se vuelve a poner solo cuenta si cambió más que eso: el mismo tanto con que la pieza dice «cambió algo»
/** la calibración con lo que cambia la pieza; la original no se toca @param {any} c @param {Record<string, any>} [q] */
function calibrar(c, q) {
  if (!q) return c;
  const r = structuredClone(c); for (const [ruta, v] of Object.entries(q)) { const K = ruta.split("."), u = /** @type {string} */ (K.pop()); let o = r; for (const k of K) o = o[k] ??= {}; o[u] = v; } return r;
}

/** @param {{ modulos: any[], calibracion?: any, semilla?: number, dtMs?: number, aparte?: { modulos: any[], calibracion?: any, dtMs?: number } }} o «dtMs»: más fino que 50 solo con mecánica y fluidos */
export const conOllin = ({ modulos, calibracion = {}, semilla = 1, dtMs, aparte }) => (/** @type {any} */ P) => {
  const { cosas = [], mano = [], lee = {}, calibra } = P.datos.mesa || {}, M = /** @type {any} */ (crearMundo({ modulos, calibracion: calibrar(calibracion, calibra), semilla, dtMs }));
  const F = aparte ? /** @type {any} */ (crearMundo({ calibracion: {}, ...aparte, semilla })) : null, MUNDOS = F ? [M, F] : [M];
  const tipo = /** @type {Record<string, string>} */ ({}), de = /** @type {Record<string, any>} */ ({});
  for (const c of cosas) { const W = MUNDOS.find((w) => typeof w[c.tipo] === "function"); if (!W) { P.problemas.push(`mesa: ningún módulo conoce «${c.tipo}»`); continue; } W[c.tipo](c.id, c.con || {}); tipo[c.id] = c.tipo; de[c.id] = W; }
  for (const c of cosas) if (c.trae && de[c.id]) de[c.id].poner(c.id, c.trae);
  const usaLectura = (/** @type {any} */ f) => (String(f).match(PALABRA) || []).some((p) => p in lee && !(p in P.E));
  const MANO = mano.filter((/** @type {any} */ m) => tipo[m.cosa] || (P.problemas.push(`mesa.mano: no hay «${m.cosa}» en la mesa`), false))
    .map((/** @type {any} */ m) => ({ cosa: m.cosa, pon: Object.entries(m.pon).map(([k, f]) => { const g = typeof f === "number" ? () => f : compilar(f); if (!g) P.problemas.push(`mesa.mano: no se entiende «${f}»`); return [k, g, usaLectura(f)]; }).filter(([, g]) => g) }));
  // lo que falte sale en problemas, no a medio cuadro
  const LEE = Object.entries(lee).map(([k, r]) => { const [c, campo, ...dentro] = String(r).split("."), W = de[c]; return { k, c, campo, dentro, W, pesa: !!W && campo === "masa_g" && !dentro.length && typeof W.masa_g === "function" && !(campo in W.ver(c)) }; }).filter((x) => {
    if (x.W && (x.pesa || (x.campo in x.W.ver(x.c) && (!x.dentro.length || leer(x) !== undefined)))) return true;
    P.problemas.push(`mesa.lee: «${[x.c, x.campo, ...x.dentro].join(".")}» no existe`); return false;
  });
  function leer(/** @type {any} */ x) { return x.pesa ? x.W.masa_g(x.c) : x.dentro.reduce((/** @type {any} */ o, /** @type {string} */ k) => o?.[k], x.W.ver(x.c)[x.campo]); }
  const oir = (/** @type {string} */ que, /** @type {(e: any) => void} */ f) => { for (const W of MUNDOS) W.cuando(que, f); };
  oir("ollin_falla", (e) => { reportar(new Error(`«${e.id || "un módulo"}» dejó de simularse`), "Ollin"); });
  const SUCEDE = new Set([...modulos, ...(aparte?.modulos || [])].flatMap((m) => Object.entries(m.eventos || {}).flatMap(([k, e]) => [k, /** @type {any} */ (e).evento_salida])));
  for (const [que, d] of Object.entries(P.datos.momentos || {})) {
    if (!SUCEDE.has(que)) continue;                                    // lo avisa otro: Maitl o la pieza
    const { fuerte, fuerza } = /** @type {any} */ (d);
    if (!(fuerte > 0) && fuerza === undefined) P.problemas.push(`momentos: a «${que}» le falta «fuerte» (qué dato de Ollin ya es fuerza 1), o «fuerza» si siempre es igual`);
    oir(que, (e) => { P.momento({ que, donde: e.id, fuerza: fuerte > 0 ? Math.abs(e.dato) / fuerte : fuerza }); });
  }
  // lo que depende de una lectura no lo hace la mano: se vuelve a contar en cada cuadro, y solo se dice si cambió
  const SIGUE = MANO.flatMap((/** @type {any} */ m) => m.pon.filter((/** @type {any[]} */ x) => x[2]).map((/** @type {any[]} */ [k, f]) => ({ cosa: m.cosa, k, f, dado: NaN })));
  const contar = () => { for (const m of MANO) de[m.cosa][tipo[m.cosa]](m.cosa, Object.fromEntries(m.pon.filter((/** @type {any[]} */ x) => !x[2]).map((/** @type {any[]} */ [k, f]) => [k, f(P.E)]))); };      // se le dice qué hizo la mano, y nada más
  const lecturas = () => { const s = /** @type {Record<string, any>} */ ({}); for (const x of LEE) s[x.k] = leer(x); return s; };
  function seguir() {
    if (!SIGUE.length) return;
    const s = { ...P.E, ...lecturas() };
    for (const x of SIGUE) { const v = x.f(s); if (!Number.isFinite(v) || Math.abs(v - x.dado) <= NADA) continue; x.dado = v; de[x.cosa][tipo[x.cosa]](x.cosa, { [x.k]: v }); }
  }
  contar(); seguir();
  const inicio = cosas.some((/** @type {any} */ c) => c.trae && de[c.id]) ? M.guardar() : ""; let antes_s = 0;      // lo que se echó, se disolvió o se evaporó vuelve a su lugar
  /** otro estado de la mesa sin que el reloj de la práctica brinque @param {string[]} T uno por mundo */
  const poner = (T) => { const t = M.t_s; T.forEach((x, k) => MUNDOS[k].cargar(x)); antes_s += t - M.t_s; for (const x of SIGUE) x.dado = NaN; contar(); seguir(); };
  return {
    nombre: "Ollin", M, /** el mundo «aparte» */ F, control: contar, paso(/** @type {number} */ ms) { M.cuadro(ms); seguir(); F?.cuadro(ms); },
    reinicio() { if (!inicio) return; antes_s += M.t_s; M.cargar(inicio); for (const x of SIGUE) x.dado = NaN; contar(); seguir(); },
    /** la mesa como está. De la bitácora, solo lo que falta por hacer («iBit» es por cuál va): lo ya hecho crece con cada movimiento y solo sirve para repetir una falla */
    guarda: () => MUNDOS.map((W) => { const o = JSON.parse(W.guardar()); return { ...o, bitacora: o.bitacora.slice(o.iBit), iBit: 0 }; }), recuerda(/** @type {any[]} */ x) { poner(x.map((o) => JSON.stringify(o))); },
    estado() { return Object.assign(/** @type {Record<string, any>} */ ({ __t: (antes_s + M.t_s) * 1000 }), lecturas()); },
  };
};
