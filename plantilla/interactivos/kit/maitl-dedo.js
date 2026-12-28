// Kit · Maitl · de quién es el dedo (28 dic 2026; reglas 3, 4 y 6 de «Cómoda a la primera»). Solo decide: sin 3D ni DOM.
//  · Primero manda la parte tocada; la mitad de la pantalla (o cualquier zona grande) solo cuenta en lo vacío.
//  · Todo se mueve siempre. Lo que deba esperar lo declara la pieza con su razón, y la razón se dice.
//  · Lo que sigue en la mano sin un dedo encima lo dice a los 2 s, una vez por espera. Nunca se suelta.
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
export const CERCA_PX = 24;       // una zona invisible cuenta como tocada solo así de cerca del centro del control
export const ESPERA_S = 2;
export const ARRASTRE_MAX_PX = 200;      // un paso no pide más dedo que esto: cabe en un movimiento del pulgar

/** @typedef {{ vacio: Record<string, string>, mitades: Record<string, { izquierda: string[], derecha: string[] }>, imagen: string[], todavia_no: { control: string, pasos: string[] | null, dice: string }[], parece: { nodo: string, control: string, dice: string, pasos?: string[] }[], arrastre_px: Record<string, number>, en_la_mano: Record<string, string> }} Dedo */
const SOLTAR = "Sigue en tu mano. Toca Soltar.";      // ya está donde se deja: igual en todas las piezas
/** Revisa el dato y lo regresa completo, o lanza «Dedo: …». Lo que espera sin decir por qué, o se lleva y no avisa, es una falla.
 * @param {any} d @param {{ objetos: Record<string, any>, controles: Record<string, any> }} T lo de tacto.json @param {any[]} [pasos] los del contrato: su `manos` dice qué mueve cada mitad @returns {Dedo} */
export function leerDedo(d, T, pasos = []) {
  const mal = (/** @type {string} */ m) => { throw new Error(`Dedo: ${m}`); }, dicho = (/** @type {any} */ s) => typeof s === "string" && !!s.trim(), hay = (/** @type {string} */ c) => !!(T.controles[c] || T.objetos[c]);
  if (!d || typeof d !== "object") mal("la pieza no declara de quién es el dedo (comodidad.json, «dedo»)");
  for (const [p, q] of Object.entries(d.vacio ?? {})) if (!["mitades", "nada", "gira_la_vista"].includes(q) && !T.controles[/** @type {string} */ (q)]) mal(`vacio.${p}: no se conoce «${q}»`);
  const mitades = /** @type {Record<string, { izquierda: string[], derecha: string[] }>} */ ({});
  for (const { id: p, manos: m } of pasos) {
    if (!m || d.vacio?.[p] !== "mitades") continue;
    mitades[p] = { izquierda: [m.izq ?? []].flat(), derecha: [m.der ?? []].flat() };
    for (const [lado, L] of Object.entries(mitades[p])) { if (L.length < 1 || L.length > 2) mal(`pasos.${p}.manos, ${lado}: uno o dos controles`); for (const c of L) if (!T.controles[c]) mal(`pasos.${p}.manos, ${lado}: «${c}» no es un control de la pieza`); }
  }
  const mueve = [d.imagen?.mueve ?? []].flat(), no = [d.todavia_no ?? []].flat();
  for (const c of mueve) if (!T.controles[c]) mal(`imagen.mueve: «${c}» no es un control de la pieza`);
  for (const x of no) { if (!hay(x.control)) mal(`todavia_no: «${x.control}» no es nada que se mueva en la pieza`); if (!dicho(x.dice)) mal(`todavia_no.${x.control}: falta «dice», por qué no se mueve todavía`); }
  const parece = [d.parece ?? []].flat(), px = d.arrastre_px ?? {};
  for (const x of parece) { if (!dicho(x.nodo) || !dicho(x.control) || !dicho(x.dice)) mal("parece: cada uno dice su «nodo», su «control» y qué contesta («dice»)"); }
  for (const [c, n] of Object.entries(px)) { if (!T.controles[c]) mal(`arrastre_px: «${c}» no es un control de la pieza`); if (!(n >= 40 && n <= ARRASTRE_MAX_PX)) mal(`arrastre_px.${c}: va de 40 a ${ARRASTRE_MAX_PX} px (llegó ${n})`); }
  for (const id of Object.keys(T.objetos)) if (!dicho(d.en_la_mano?.[id])) mal(`en_la_mano.${id}: falta qué se dice cuando se queda en la mano`);
  return { vacio: { ...(d.vacio ?? {}) }, mitades, imagen: mueve, todavia_no: no.map((x) => ({ control: x.control, pasos: x.pasos ? [x.pasos].flat() : null, dice: x.dice })), parece, arrastre_px: { ...px }, en_la_mano: { ...(d.en_la_mano ?? {}) } };
}
/** @param {Dedo | null} dato */
export function crearDedo(dato) {
  const T = dato || { vacio: {}, mitades: {}, imagen: [], todavia_no: [], parece: [], arrastre_px: {}, en_la_mano: {} };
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
