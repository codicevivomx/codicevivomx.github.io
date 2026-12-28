// @ts-check
// Kit · el contrato de comodidad: LA lista de lo que se acepta en comodidad.json. Una sola, para quien crea la pieza (npm run pieza:nueva), quien la revisa
// (revisar:comodidad, revisar:frases, revisar:piezas) y quien la mueve (Maitl con kit/maitl-dedo.js, la mano con kit/oficio-mano.js, la guía con kit/frases.js).
// Hasta el 28 dic cada uno tenía la suya, y un «macro» que aquí se aceptaba tiraba la pieza al abrir. Un valor nuevo se agrega aquí o no existe. Sin DOM ni 3D.

/** «pantalla»: un control que no es un objeto de la mano, como una tarjeta o un botón que la práctica pide tocar */
export const TIPOS_CONTROL = ["tornillo_grande", "tornillo_chico", "perilla", "palanca", "boton", "corona", "se_lleva", "desliza", "pantalla"];
/** no llevan mano: «pantalla» no es un objeto, y «desliza» todavía no tiene postura medida (se avisa) */
export const SIN_MANO = ["pantalla", "desliza"], CON_MANO = TIPOS_CONTROL.filter((t) => !SIN_MANO.includes(t));
export const CON_TOPE = ["tornillo_grande", "tornillo_chico", "perilla", "palanca"], PARECIDOS = [["tornillo_grande", "tornillo_chico"]];
export const HACE = ["empieza", "confirma", "sigue"], TIPOS_PASO = ["pregunta", "accion", "logro"];
/** qué hace el dedo donde no hay nada. El control de cada mitad va en «mitades» o lo decide la pieza; aquí no se nombra un control */
export const VACIO = ["mitades", "nada", "gira_la_vista"];
/** Primero de secundaria lee de 135 a 144 palabras por minuto (SEP, Plan 2011): en 5 s, unas 11. Las letras: lo que cabe en dos renglones a 360 px */
export const LIMITES = { palabras: 11, accion: 6, para: 25, hace: 4, letras_accion: 34, letras_donde: 50 };
/** cuánto dedo puede pedir, en px, el recorrido de un paso: cabe en un movimiento del pulgar */
export const ARRASTRE_PX = [40, 200];

const lista = (/** @type {any} */ x) => (x == null ? [] : Array.isArray(x) ? x : [x]);
/** un hueco de la hoja en blanco no cuenta como escrito @param {any} t */
export const falta = (t) => typeof t !== "string" || !t.trim() || /^(…|\.\.\.|escribe\b|verificar\b)/i.test(t.trim());

/** lo que está mal en «dedo». La llama el contrato, con sus controles y sus pasos, y también Maitl al abrir la pieza, con lo que de verdad se mueve (tacto.json)
 * @param {any} d @param {{ gira: (id: string) => boolean, hay: (id: string) => boolean, se_llevan: string[], paso?: (id: string) => boolean, declarado?: (id: string) => boolean }} o gira: es un control · hay: control u objeto · se_llevan: lo que puede quedarse en la mano · declarado: está en «controles» (un botón no está en tacto.json)
 * @returns {{ regla: number, dice: string }[]} */
export function revisarDedo(d, { gira, hay, se_llevan, paso, declarado = () => true }) {
  const mal = /** @type {{ regla: number, dice: string }[]} */ ([]), di = (/** @type {number} */ regla, /** @type {string} */ dice) => { mal.push({ regla, dice }); };
  if (!d || typeof d !== "object") return [{ regla: 4, dice: "la pieza no declara de quién es el dedo (comodidad.json, «dedo»)" }];
  const existe = (/** @type {string} */ p, /** @type {string} */ donde, /** @type {number} */ regla) => { if (paso && !paso(p)) di(regla, `${donde}: el paso «${p}» no existe`); };
  const control = (/** @type {string} */ c, /** @type {string} */ donde, /** @type {number} */ regla) => { if (!gira(c)) di(regla, `${donde}: «${c}» no es un control de la pieza; no está en «controles»`); };
  for (const [p, q] of Object.entries(d.vacio || {})) { existe(p, "vacio", 4); if (!VACIO.includes(q)) di(4, `vacio.${p}: no se conoce «${q}»; es uno de ${VACIO.join(", ")}`); }
  for (const [p, m] of Object.entries(d.mitades || {})) {
    if (d.vacio?.[p] !== "mitades") di(4, `mitades.${p}: ese paso no dice «mitades» en «vacio»`);
    for (const lado of ["izquierda", "derecha"]) { const L = lista(m[lado]); if (L.length < 1 || L.length > 2) di(4, `mitades.${p}.${lado}: uno o dos controles`); for (const c of L) control(c, `mitades.${p}.${lado}`, 4); }
  }
  for (const c of lista(d.imagen?.mueve)) control(c, "imagen.mueve", 9); for (const p of lista(d.imagen?.pasos)) existe(p, "imagen.pasos", 9);
  for (const x of lista(d.todavia_no)) { if (!hay(x.control)) di(3, `todavia_no: «${x.control}» no es nada que se mueva en la pieza; no está en «controles»`); for (const p of lista(x.pasos)) existe(p, `todavia_no.${x.control}`, 3); if (falta(x.dice)) di(3, `todavia_no.${x.control}: falta «dice», por qué no se mueve todavía`); }
  for (const x of lista(d.parece)) { if (falta(x.nodo) || falta(x.control) || falta(x.dice)) di(3, "parece: cada uno dice su «nodo», lo que se toca por error, su «control» y qué contesta («dice»)"); else if (!declarado(x.control)) di(3, `parece: «${x.control}» no está en «controles»`); for (const p of lista(x.pasos)) existe(p, "parece", 3); }
  for (const [c, n] of Object.entries(d.arrastre_px || {})) { control(c, "arrastre_px", 3); if (!(n >= ARRASTRE_PX[0] && n <= ARRASTRE_PX[1])) di(3, `arrastre_px.${c}: va de ${ARRASTRE_PX.join(" a ")} px (llegó ${n})`); }
  for (const id of se_llevan) if (falta(d.en_la_mano?.[id])) di(6, `en_la_mano.${id}: falta qué se dice cuando se queda en la mano`);
  for (const id of Object.keys(d.en_la_mano || {})) if (!hay(id)) di(6, `en_la_mano: «${id}» no está en «controles»`);
  return mal;
}

/** con qué se mide si lo que nombra una frase se ve: «vista» (desde dónde se mira en cada paso) y «nombres» (qué parte del modelo es cada palabra)
 *  "vista": { "modelo": "x.glb", "cuadros_de": "ojos.js", "posiciones": { … } }   la pieza lleva sus cámaras en ese archivo
 *  "vista": { "molde": true }                                                     la cámara la pone el molde y se mide en pantalla
 * @param {any} C @returns {{ regla: number, dice: string }[]} */
export function revisarVista(C) {
  const mal = /** @type {{ regla: number, dice: string }[]} */ ([]), di = (/** @type {string} */ dice) => { mal.push({ regla: 1, dice }); }, V = C.vista, N = C.nombres, K = C.controles || {};
  if (!N || !Object.keys(N).length) di("falta «nombres»: qué parte del modelo es cada palabra de las frases"); else for (const [n, x] of Object.entries(N)) if (falta(x)) di(`nombres.${n}: falta qué parte del modelo es`);
  if (!V) di("falta «vista»: desde dónde se mira cada paso; en una pieza del molde, { \"molde\": true }");
  else if (V.molde !== true) {
    if (falta(V.modelo)) di("vista: falta «modelo»"); if (falta(V.cuadros_de)) di("vista: falta «cuadros_de», el archivo que trae las cámaras");
    for (const p of lista(C.pasos)) { if (falta(p.cuadro)) di(`pasos.${p.id}: falta «cuadro», desde dónde se mira`); if (falta(p.posicion) || !V.posiciones?.[p.posicion]) di(`pasos.${p.id}: su «posicion» («${p.posicion ?? ""}») no está en vista.posiciones`); }
  }
  for (const p of lista(C.pasos)) {
    if (p.lado) for (const x of p.lado.de === "pantalla" ? [] : [p.lado.de, p.lado.parte]) if (x && !N?.[x]) di(`pasos.${p.id}.lado: «${x}» no está en «nombres»`);
    for (const x of Object.values(p.nombra || {})) if (!String(x).startsWith("«") && !N?.[/** @type {string} */ (x)]) di(`pasos.${p.id}.nombra: «${x}» no está en «nombres»`);
  }
  for (const [id, L] of Object.entries(C.letreros || {})) for (const x of lista(L)) for (const c of [x.control, ...lista(x.tambien)]) if (!K[c]) di(`letreros.${id}: «${c}» no está en «controles»`);
  return mal;
}
/** los pasos del contrato y los de la práctica son los mismos. «de»: el paso de la práctica al que pertenece ese texto @param {any} C @param {string[]} deLaPieza @returns {{ regla: number, dice: string }[]} */
export function revisarPasos(C, deLaPieza) {
  const G = new Set(deLaPieza), suyos = lista(C?.pasos), de = new Set(suyos.map((p) => p.de || p.id));
  return [...[...de].filter((x) => !G.has(x)).map((x) => ({ regla: 1, dice: `el paso «${x}» está en comodidad.json y no en la práctica (${suyos.filter((p) => (p.de || p.id) === x).map((p) => p.id).join(", ")})` })),
    ...[...G].filter((x) => !de.has(x)).map((x) => ({ regla: 1, dice: `el paso «${x}» está en la práctica y no en comodidad.json` }))];
}
/** lo que el contrato de una pieza del molde puede sacar solo: la cámara la pone el molde y cada control ya dice su nombre y su parte @param {any} C */
export function completa(C) {
  if (!C || typeof C !== "object" || C.vista || Array.isArray(C)) return C;
  return { ...C, vista: { molde: true }, nombres: { ...Object.fromEntries(Object.values(C.controles || {}).filter((/** @type {any} */ c) => !falta(c?.nombre) && !falta(c?.nodo)).map((/** @type {any} */ c) => [c.nombre.toLowerCase(), c.nodo])), ...(C.nombres || {}) } };
}
