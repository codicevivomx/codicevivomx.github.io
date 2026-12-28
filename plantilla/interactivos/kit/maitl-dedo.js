// Kit · Maitl · de quién es el dedo (28 dic 2026; reglas 3, 4 y 6 de «Cómoda a la primera»). Solo decide: sin 3D ni DOM.
//  · Primero manda la parte tocada; la mitad de la pantalla (o cualquier zona grande) solo cuenta en lo vacío.
//  · Todo se mueve siempre. Lo que deba esperar lo declara la pieza con su razón, y la razón se dice.
//  · Lo que sigue en la mano sin un dedo encima lo dice a los 2 s, una vez por espera. Nunca se suelta.
//
// La pieza declara `dedo` en su comodidad.json (el contrato de comodidad; el sentido de los datos lo revisa `leerDedo`):
//   "dedo": { "vacio": { "platina": "mitades" },                        // qué hace el dedo donde no hay nada, por paso
//             "imagen": { "mueve": ["carroX", "carroY"] },              // qué mueve arrastrar lo que se ve
//             "todavia_no": [{ "control": "laminilla", "pasos": ["platina"], "dice": "Ya está en la luz." }],   // sin pasos: en toda la práctica
//             "en_la_mano": { "laminilla": "Sigue en tu mano. Llévala a la platina." } }
//   const D = crearDedo(leerDedo(COMODIDAD.dedo, TACTO));
//   D.quien({ toque: { id, directo, distPx } | null, vacio: "macro" | null, paso: "platina" | null }) → { control, dice }
export const CERCA_PX = 24;       // una zona invisible cuenta como tocada solo así de cerca del centro del control
export const ESPERA_S = 2;

/** @typedef {{ vacio: Record<string, string>, imagen: string[], todavia_no: { control: string, pasos: string[] | null, dice: string }[], en_la_mano: Record<string, string> }} Dedo */
const SOLTAR = "Sigue en tu mano. Toca Soltar.";      // ya está donde se deja: igual en todas las piezas
/** Revisa el dato y lo regresa completo, o lanza «Dedo: …». Lo que espera sin decir por qué, o se lleva y no avisa, es una falla.
 * @param {any} d @param {{ objetos: Record<string, any>, controles: Record<string, any> }} T lo de tacto.json @returns {Dedo} */
export function leerDedo(d, T) {
  const mal = (/** @type {string} */ m) => { throw new Error(`Dedo: ${m}`); }, dicho = (/** @type {any} */ s) => typeof s === "string" && !!s.trim(), hay = (/** @type {string} */ c) => !!(T.controles[c] || T.objetos[c]);
  if (!d || typeof d !== "object") mal("la pieza no declara de quién es el dedo (comodidad.json, «dedo»)");
  for (const [p, q] of Object.entries(d.vacio ?? {})) if (!["mitades", "nada", "gira_la_vista"].includes(q)) mal(`vacio.${p}: no se conoce «${q}»`);
  const mueve = [d.imagen?.mueve ?? []].flat(), no = [d.todavia_no ?? []].flat();
  for (const c of mueve) if (!T.controles[c]) mal(`imagen.mueve: «${c}» no es un control de la pieza`);
  for (const x of no) { if (!hay(x.control)) mal(`todavia_no: «${x.control}» no es nada que se mueva en la pieza`); if (!dicho(x.dice)) mal(`todavia_no.${x.control}: falta «dice», por qué no se mueve todavía`); }
  for (const id of Object.keys(T.objetos)) if (!dicho(d.en_la_mano?.[id])) mal(`en_la_mano.${id}: falta qué se dice cuando se queda en la mano`);
  return { vacio: { ...(d.vacio ?? {}) }, imagen: mueve, todavia_no: no.map((x) => ({ control: x.control, pasos: x.pasos ? [x.pasos].flat() : null, dice: x.dice })), en_la_mano: { ...(d.en_la_mano ?? {}) } };
}
/** @param {Dedo | null} dato */
export function crearDedo(dato) {
  const T = dato || { vacio: {}, imagen: [], todavia_no: [], en_la_mano: {} };
  return {
    imagen: T.imagen,
    /** ¿En este paso lo vacío se reparte en mitades? @param {string | null} paso */
    mitades: (paso) => !!paso && T.vacio[paso] === "mitades",
    /** @param {{ toque?: { id: string, directo?: boolean, distPx?: number } | null, vacio?: string | null, paso?: string | null }} o @returns {{ control: string | null, dice: string }} */
    quien({ toque = null, vacio = null, paso = null }) {
      const tocada = toque && (!vacio || toque.directo || (toque.distPx ?? Infinity) <= CERCA_PX) ? toque.id : null;
      if (!tocada) return { control: vacio, dice: "" };
      const no = paso ? T.todavia_no.find((x) => x.control === tocada && (!x.pasos || x.pasos.includes(paso))) : null;
      return no ? { control: null, dice: no.dice } : { control: tocada, dice: "" };
    },
    /** lo que se dice de algo que sigue en la mano; `lista`: ya está donde se suelta @param {string} id */
    enLaMano: (id, lista = false) => (T.en_la_mano[id] ? (lista ? SOLTAR : T.en_la_mano[id]) : ""),
  };
}

/** El reloj de la espera: `paso` regresa true una sola vez, a los 2 s de tener algo en la mano sin un dedo. */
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
