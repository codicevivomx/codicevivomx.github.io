// Kit · Maitl · de quién es el dedo (28 dic 2026; reglas 3, 4 y 6 de «Cómoda a la primera»). Solo decide: sin 3D ni DOM.
//  · Primero manda la parte tocada; la mitad de la pantalla (o cualquier zona grande) solo cuenta en lo vacío.
//  · Todo se mueve siempre. Lo que deba esperar lo declara la pieza con su razón, y la razón se dice.
//  · Lo que sigue en la mano sin un dedo encima lo dice al segundo y medio, una vez por espera. Nunca se suelta.
//
// La pieza declara `dedo` en su comodidad.json (el contrato de comodidad; el sentido de los datos lo revisa `leerDedo`):
//   "dedo": { "vacio": { "platina": "mitades" },                        // qué hace el dedo donde no hay nada, por paso
//                                                                    // «mitades»: lo que dice `manos` en ese paso ({ izq: ["micro"], der: ["carroX", "carroY"] }; dos controles: el primero, a los lados; el segundo, arriba y abajo) o, sin él, los dos tornillos. También el nombre de un control: toda la pantalla lo mueve
//             "imagen": { "mueve": ["carroX", "carroY"] },              // qué mueve arrastrar lo que se ve
//             "todavia_no": [{ "control": "laminilla", "pasos": ["platina"], "dice": "Ya está en la luz." }],   // sin pasos: en toda la práctica
//             "parece": [{ "nodo": "x_platina", "control": "macro", "pasos": ["platina"], "dice": "Se sube con el tornillo grande." }],   // lo que uno toca creyendo que es el control
//             "arrastre_px": { "macro": 130 },                          // cuánto dedo cuesta, en la práctica, el recorrido que pide el paso
//             "en_la_mano": { "laminilla": "Sigue en tu mano. Llévala a la platina." } }
//   const D = crearDedo(leerDedo(COMODIDAD.dedo, TACTO, COMODIDAD.pasos));
//   D.quien({ toque: { id, directo, distPx } | null, vacio: "macro" | null, paso: "platina" | null }) → { control, dice }
import { revisarDedo } from "./contrato.js";

export const CERCA_PX = 24;       // una zona invisible cuenta como tocada solo así de cerca del centro del control
export const ESPERA_S = 1.5;
export const ARRASTRE_MAX_PX = 200;      // un paso no pide más dedo que esto: cabe en un movimiento del pulgar

/** @typedef {{ vacio: Record<string, string>, mitades: Record<string, { izquierda: string[], derecha: string[] }>, imagen: string[], todavia_no: { control: string, pasos: string[] | null, dice: string }[], parece: { nodo: string, control: string, dice: string, pasos?: string[] }[], arrastre_px: Record<string, number>, en_la_mano: Record<string, string>, en_la_mano_corto: Record<string, any> }} Dedo */
const SOLTAR = "Sigue en tu mano. Toca Soltar.";      // ya está donde se deja: igual en todas las piezas
/** Revisa el dato y lo regresa completo, o lanza «Dedo: …». Lo que espera sin decir por qué, o se lleva y no avisa, es una falla.
 * @param {any} d @param {{ objetos: Record<string, any>, controles: Record<string, any> }} T lo de tacto.json @param {any[]} [pasos] los del contrato: su `manos` dice qué mueve cada mitad, si `mitades` no lo dice @returns {Dedo} */
export function leerDedo(d, T, pasos = []) {
  // qué se acepta lo dice kit/contrato.js, el mismo que lee quien crea y quien revisa la pieza
  const mal = revisarDedo(d, { gira: (c) => !!T.controles[c], hay: (c) => !!(T.controles[c] || T.objetos[c]), se_llevan: Object.keys(T.objetos) }); if (mal.length) throw new Error(`Dedo: ${mal[0].dice}`);
  const mitades = /** @type {Record<string, { izquierda: string[], derecha: string[] }>} */ ({}), L = (/** @type {any} */ x) => [x ?? []].flat();
  for (const { id: p, manos: m } of pasos) if (m && d.vacio?.[p] === "mitades" && L(m.izq).length && L(m.der).length) mitades[p] = { izquierda: L(m.izq), derecha: L(m.der) };
  for (const [p, m] of Object.entries(d.mitades ?? {})) mitades[p] = { izquierda: L(m.izquierda), derecha: L(m.derecha) };
  return { vacio: { ...(d.vacio ?? {}) }, mitades, imagen: L(d.imagen?.mueve), todavia_no: L(d.todavia_no).map((x) => ({ control: x.control, pasos: x.pasos ? [x.pasos].flat() : null, dice: x.dice })), parece: L(d.parece), arrastre_px: { ...(d.arrastre_px ?? {}) }, en_la_mano: { ...(d.en_la_mano ?? {}) }, en_la_mano_corto: { ...(d.en_la_mano_corto ?? {}) } };
}
/** @param {Dedo | null} dato */
export function crearDedo(dato) {
  const T = dato || { vacio: {}, mitades: {}, imagen: [], todavia_no: [], parece: [], arrastre_px: {}, en_la_mano: {}, en_la_mano_corto: {} };
  return {
    imagen: T.imagen,
    /** ¿En este paso lo vacío mueve algo? @param {string | null} paso */
    mitades: (paso) => !!paso && !!T.vacio[paso] && !["nada", "gira_la_vista"].includes(T.vacio[paso]),
    /** qué mueve esa mitad en ese paso, si la pieza lo reparte ella: uno o dos controles @param {string} paso @param {boolean} izquierda @returns {string[] | null} */
    mitad: (paso, izquierda) => T.mitades[paso]?.[izquierda ? "izquierda" : "derecha"] ?? (T.vacio[paso] && !["mitades", "nada", "gira_la_vista"].includes(T.vacio[paso]) ? [T.vacio[paso]] : null),
    /** @param {{ toque?: { id: string, directo?: boolean, distPx?: number } | null, vacio?: string | null, paso?: string | null }} o @returns {{ control: string | null, dice: string }} */
    quien({ toque = null, vacio = null, paso = null }) {
      const tocada = toque && (!vacio || toque.directo || (toque.distPx ?? Infinity) <= CERCA_PX) ? toque.id : null;
      if (!tocada) return { control: vacio, dice: "" };
      const no = paso ? T.todavia_no.find((x) => x.control === tocada && (!x.pasos || x.pasos.includes(paso))) : null;
      return no ? { control: null, dice: no.dice } : { control: tocada, dice: "" };
    },
    /** tocó algo que parece el control y no lo es: con qué se mueve de verdad. `pasos` (opcional): solo en esos @param {string | null} nodo @param {string | null} paso */
    parece: (nodo, paso) => T.parece.find((x) => x.nodo === nodo && (!x.pasos || (!!paso && x.pasos.includes(paso)))) ?? null,
    /** por cuánto se multiplica el avance para que el recorrido del paso cueste lo declarado @param {string} control @param {number} px lo que cuesta sin esto */
    rapidez: (control, px) => (T.arrastre_px[control] ? Math.max(1, px / T.arrastre_px[control]) : 1),
    /** lo que se dice de algo que sigue en la mano; `lista`: ya está donde se suelta. En pantallas de hasta `hasta_px`, el corto @param {string} id */
    enLaMano: (id, lista = false, ancho = globalThis.innerWidth || Infinity) => (!T.en_la_mano[id] ? "" : lista ? SOLTAR : (ancho <= (T.en_la_mano_corto.hasta_px || 0) && T.en_la_mano_corto[id]) || T.en_la_mano[id]),
  };
}

/** El reloj de la espera: `paso` regresa true una sola vez, al segundo y medio de tener algo en la mano sin un dedo. */
export function crearEspera(espera_s = ESPERA_S) {
  /** @type {string | null} */ let quien = null; let desde = 0, dicho = false;
  return {
    get dicho() { return dicho; },
    /** @param {number} t segundos @param {string | null} enMano @param {boolean} dedo */
    paso(t, enMano, dedo) {
      if (!enMano || dedo || enMano !== quien) { quien = dedo ? null : enMano; desde = t; dicho = false; return false; }
      if (dicho || t - desde < espera_s) return false;
      return (dicho = true);
    },
  };
}

/** Dos dedos no hacen lo de uno: arrastra solo el primero, y si llega otro al mismo lugar, lo que llevaba movido regresa y se avisa (`alDos`).
 *  Regresa true en `baja` si ese dedo es el que arrastra. Un dedo en otro lugar (un tornillo) no cuenta: ahí sí trabajan las dos manos.
 *  @param {{ alDos: () => void }} o */
export function crearUnDedo({ alDos }) {
  const en = new Set(); let uno = /** @type {number | null} */ (null);
  return {
    baja(/** @type {number} */ id) { en.add(id); if (en.size === 1) { uno = id; return true; } if (uno !== null) { uno = null; alDos(); } return false; },
    es: (/** @type {number} */ id) => id === uno,
    sube(/** @type {number} */ id) { en.delete(id); if (id === uno) uno = null; },
  };
}
