// @ts-check
// Molde · el contrato de comodidad (docs/comodidad.md): lo que toda pieza declara en su comodidad.json para que se entienda y se use a la primera.
// Sin DOM: lo usan «npm run pieza:nueva», que no crea la pieza si falta algo, y «npm run revisar:comodidad», que además lo comprueba en pantalla.
//
//   controles   qué se mueve y su oficio: qué hace, qué mueve, para qué y cuándo (C)      dedo        qué toma el dedo, y qué dice lo que espera (A)
//   pasos       la acción, dónde, para qué, su control y lo que hay que mirar (E y F)     encontrar   qué hay que descubrir (B)
//
// Regresa [{ regla, dice }]: el número es el de las diez reglas. Vacío: no falta nada. Que los datos estén completos no quiere decir que la pieza sea cómoda.
import { CON_MANO, CON_TOPE, falta, HACE, PARECIDOS, revisarDedo, revisarPasos, revisarVista, SIN_MANO, TIPOS_CONTROL, TIPOS_PASO } from "../contrato.js";
import { revisaOficio, revisaPaso } from "../frases.js";

export const REGLAS = /** @type {Record<number, string>} */ ({ 1: "Se sabe qué hacer y dónde", 2: "Nadie lo hace por ti", 3: "Se mueve siempre", 4: "El dedo mueve lo que toca", 5: "Cada mano, su oficio", 6: "Si espera, lo dice", 7: "Nada tapa ni se asoma", 8: "Los ojos descansan", 9: "Hay algo que encontrar", 10: "Lo aprobado sigue ahí" });
const esPunto = (/** @type {any} */ v) => Array.isArray(v) && v.length === 3 && v.every(Number.isFinite) && v.some(Boolean);
const PUNTOS = 3, RAZON = 20;

const lista = (/** @type {any} */ x) => (x == null ? [] : Array.isArray(x) ? x : [x]);
/** «no aplica» con su razón: no se vale dejarlo vacío */
export const noAplica = (/** @type {any} */ x) => !falta(x?.no_aplica) && x.no_aplica.trim().length >= RAZON;

/** @param {any} C lo que trae comodidad.json @returns {{ regla: number, dice: string }[]} */
export function revisarContrato(C) {
  const mal = /** @type {{ regla: number, dice: string }[]} */ ([]), di = (/** @type {number} */ regla, /** @type {string} */ dice) => { mal.push({ regla, dice }); };
  if (!C || typeof C !== "object" || Array.isArray(C)) return [1, 2, 3, 4, 5, 6, 7, 9].map((regla) => ({ regla, dice: "la pieza no declara nada: falta comodidad.json" }));
  const K = /** @type {Record<string, any>} */ (C.controles || {}), ids = Object.keys(K), pasos = lista(C.pasos), D = C.dedo || {}, existe = new Set(ids), P = new Set(pasos.map((/** @type {any} */ p) => p.id));

  // 5 y 4 · los controles y su oficio
  if (!ids.length) { di(5, "controles: no declara ninguno"); di(3, "controles: sin ellos no se sabe qué se puede mover"); di(4, "controles: sin ellos no se sabe qué toma el dedo"); }
  for (const id of ids) {
    const c = K[id] || {}, o = c.oficio || {}, donde = `controles.${id}`;
    if (falta(c.nombre)) di(5, `${donde}: falta «nombre», como lo dice un alumno`);
    if (!TIPOS_CONTROL.includes(c.tipo)) di(5, `${donde}: «tipo» es uno de ${TIPOS_CONTROL.join(", ")}`);
    if (falta(c.nodo) && falta(c.elemento)) di(4, `${donde}: falta «nodo» (la parte del modelo) o «elemento» (lo de la pantalla): sin eso no se sabe qué toca el dedo`);
    for (const [k, que] of [["hace", "qué hace, en 4 palabras"], ["mueve", "qué mueve"], ["para", "para qué sirve"], ["cuando", "cuándo se usa"]]) if (falta(o[k])) di(5, `${donde}.oficio: falta «${k}» (${que})`);
    if (!falta(o.hace) && !falta(o.para)) for (const x of revisaOficio(c)) di(5, `${donde}: ${x}`);
    if (CON_TOPE.includes(c.tipo) && falta(c.tope) && !noAplica(c.tope)) di(6, `${donde}: falta «tope», qué se dice cuando ya no gira más y hacia dónde seguir`);
    if (!falta(c.nodo) && CON_MANO.includes(c.tipo) && !esPunto(c.sale)) di(5, `${donde}: falta «sale», hacia dónde sale el control: [x, y, z]; con eso la mano sabe por dónde tomarlo`);
    if (c.recorrido && !(c.recorrido.max > c.recorrido.min)) di(3, `${donde}.recorrido: «max» debe ser mayor que «min»`);
    if (c.tipo === "corona" && (lista(c.posiciones).length < 2 || lista(c.posiciones).some((/** @type {any} */ x) => falta(x.es) || falta(x.se_reconoce)))) di(5, `${donde}: falta «posiciones»: cuál es cada una y cómo se reconoce`);
  }
  for (let i = 0; i < ids.length; i++) for (let k = i + 1; k < ids.length; k++) {
    const a = K[ids[i]], b = K[ids[k]], par = a?.tipo === b?.tipo ? ![...SIN_MANO.slice(0, 1), "se_lleva"].includes(a?.tipo) : PARECIDOS.some((p) => p.includes(a?.tipo) && p.includes(b?.tipo));
    if (par && falta(a.distingue?.[ids[k]]) && falta(b.distingue?.[ids[i]])) di(5, `«${ids[i]}» y «${ids[k]}» se parecen: falta «distingue», en qué son distintos`);
  }

  // 3, 4 y 6 · el dedo
  const nombra = (/** @type {string} */ id, /** @type {string} */ donde, regla = 4) => { if (!existe.has(id)) di(regla, `${donde}: «${id}» no está en «controles»`); };
  const paso = (/** @type {string} */ id, /** @type {string} */ donde, regla = 4) => { if (!P.has(id)) di(regla, `${donde}: el paso «${id}» no existe`); };
  for (const x of revisarDedo(D, { gira: (id) => existe.has(id), hay: (id) => existe.has(id), se_llevan: ids.filter((id) => K[id]?.tipo === "se_lleva"), paso: (id) => P.has(id), declarado: (id) => existe.has(id) })) di(x.regla, `dedo.${x.dice}`);
  if (D.imagen === undefined) di(9, "dedo.imagen: falta qué mueve arrastrar lo que se ve, o «no_aplica» con su razón");
  else if (D.imagen.no_aplica !== undefined) { if (!noAplica(D.imagen)) di(9, `dedo.imagen.no_aplica: di por qué, en ${RAZON} letras o más`); }
  else { if (!lista(D.imagen.mueve).length) di(9, "dedo.imagen.mueve: falta qué mueve"); }

  // 1, 2 y 7 · los pasos
  if (!pasos.length) { di(1, "pasos: no declara ninguno"); di(2, "pasos: sin ellos no se sabe qué hace el botón principal"); di(7, "pasos: sin ellos no se sabe qué hay que mirar"); }
  if (pasos.length && !pasos.some((/** @type {any} */ p) => p.tipo === "accion")) di(1, "pasos: en ninguno hace algo el alumno (tipo «accion»)");
  for (const p of pasos) {
    const donde = `pasos.${p.id || "sin id"}`, acc = p.tipo === "accion";
    if (falta(p.id)) di(1, "pasos: a uno le falta «id»");
    if (!TIPOS_PASO.includes(p.tipo)) di(1, `${donde}: «tipo» es ${TIPOS_PASO.join(", ")}`);
    if (falta(p.accion)) di(1, `${donde}: falta «accion», la frase que se lee`);
    if (acc) {
      if (falta(p.donde)) di(1, `${donde}: dice qué hacer, pero no dónde; falta «donde»`);
      if (falta(p.para)) di(1, `${donde}: falta «para», por qué se hace`);
      if (falta(p.senala)) di(1, `${donde}: falta «senala», la parte que se señala al llegar`);
      if (!lista(p.usa).length) di(1, `${donde}: falta «usa», con qué control se hace`);
      if (!lista(p.mira).length) di(7, `${donde}: falta «mira», lo que nada debe tapar`);
      if (p.boton === undefined) di(2, `${donde}: falta «boton»: null, o qué dice y qué hace`);
    }
    if (!falta(p.accion) && (!acc || (!falta(p.donde) && !falta(p.para) && !falta(p.senala)))) for (const x of revisaPaso(p)) di(/botón principal/.test(x) ? 2 : 1, `${donde}: ${x}`);      // que se lea, que diga dónde y que el botón no haga el paso
    for (const c of lista(p.usa)) nombra(c, donde, 1);
    if (p.manos) { for (const l of ["izq", "der"]) for (const c of lista(p.manos[l])) nombra(c, `${donde}.manos.${l}`, 5); if (!["igual", "espejo"].includes(p.manos.zurdos)) di(5, `${donde}.manos: «zurdos» es «igual» o «espejo»`); }
    if (p.meta && (falta(p.meta.que) || falta(p.meta.hacia))) di(6, `${donde}.meta: falta «que» se acerca o «hacia» dónde`);
    if (p.boton) {
      if (falta(p.boton.dice) || !HACE.includes(p.boton.hace)) di(2, `${donde}.boton: «hace» solo puede ser ${HACE.join(", ")}`);
      if (!falta(p.alternativo) && p.boton.dice === p.alternativo) di(2, `${donde}: el botón principal hace la acción; eso es un control alternativo`);
    }
  }

  // 1 · con qué se mide que lo nombrado se vea
  for (const x of revisarVista(C)) di(x.regla, x.dice);

  // 2 · la segunda parte: se puede dejar, y quien no entra ya terminó
  if (C.segunda) {
    const S = C.segunda, suyos = lista(S.pasos); if (S.opcional !== true) di(2, "segunda: es opcional; escribe «opcional»: true"); if (falta(S.invita)) di(2, "segunda: falta «invita», lo que dice el botón para entrar");
    paso(S.despues_de, "segunda.despues_de", 1); if (!suyos.length) di(1, "segunda: falta qué pasos lleva"); for (const x of suyos) paso(x, "segunda.pasos", 1);
  }

  // 9 · qué hay que encontrar
  const X = C.encontrar;
  if (X === undefined) di(9, "encontrar: falta qué hay que descubrir, o «no_aplica» con su razón");
  else if (X.no_aplica !== undefined) { if (!noAplica(X)) di(9, `encontrar.no_aplica: di por qué, en ${RAZON} letras o más`); }
  else if (!Object.keys(X).length) di(9, "encontrar: está vacío");
  else for (const [m, v] of Object.entries(X)) {
    const Q = lista(/** @type {any} */ (v)?.puntos);
    if (Q.length < PUNTOS) di(9, `encontrar.${m}: tiene ${Q.length}; hacen falta ${PUNTOS} o más`);
    for (const q of Q) for (const k of ["nombre", "pregunta"]) if (falta(q[k])) di(9, `encontrar.${m}.${q.id || "sin id"}: falta «${k}»`);
  }
  return mal;
}

/** lo que une el contrato con los datos de una pieza del molde: mismos controles y mismos pasos @param {any} C @param {any} datos @param {any} [tacto] @returns {string[]} */
export function revisarConDatos(C, datos, tacto) {
  const r = /** @type {string[]} */ ([]), hay = new Set([...lista(datos?.variables).map((/** @type {any} */ v) => v.id), ...lista(datos?.acciones).map((/** @type {any} */ a) => a.id), ...lista(datos?.cosas).map((/** @type {any} */ a) => a.id), ...Object.keys(datos?.mano?.objetos || {})]), G = new Set(lista(datos?.guia).map((/** @type {any} */ g) => g.id));
  for (const [id, c] of Object.entries(C?.controles || {})) if (/** @type {any} */ (c).tipo !== "pantalla" && !hay.has(id)) r.push(`comodidad: el control «${id}» no existe en los datos de la pieza`);
  for (const t of lista(tacto?.controles)) if (!C?.controles?.[t.id]) r.push(`comodidad: «${t.id}» se mueve con el dedo y no dice su oficio`);
  for (const x of revisarPasos(C, [...G])) r.push(`comodidad: ${x.dice}`);
  return r;
}

/** los pasos del molde toman sus palabras del contrato: se escriben una sola vez @param {any} datos @param {any} C */
export function conPalabras(datos, C) {
  if (!C) return datos; const de = new Map(lista(C.pasos).map((/** @type {any} */ p) => [p.id, p]));
  return { ...datos, guia: lista(datos.guia).map((/** @type {any} */ g) => { const p = de.get(g.id); return p ? { ...g, titulo: p.accion, texto: p.donde ?? g.texto } : g; }) };
}

/** la hoja para llenar: cada «Escribe…» cuenta como que falta */
export const hojaEnBlanco = () => ({
  contrato: 1,
  controles: { control_1: { nombre: "Escribe cómo le dice un alumno", tipo: "perilla", nodo: "Escribe la parte del modelo", sale: [0, 0, 0], recorrido: { min: 0, max: 1, unidad: "" }, suena: { mueve: "metal · girar", tope: "metal · golpe" }, tope: "Escribe qué se dice cuando ya no gira más", oficio: { hace: "Escribe qué hace, en 4 palabras", mueve: "Escribe qué mueve", para: "Escribe para qué sirve", cuando: "Escribe cuándo se usa" } } },
  dedo: { vacio: {}, imagen: { no_aplica: "Escribe por qué no se explora arrastrando, o cambia esto por «mueve»" }, todavia_no: [], en_la_mano: {} },
  pasos: [{ id: "paso_1", tipo: "accion", accion: "Escribe la acción", donde: "Escribe dónde está", para: "Escribe para qué se hace", senala: "control_1", usa: ["control_1"], mira: [], boton: null }],
  vista: { molde: true }, nombres: { "Escribe la palabra": "Escribe la parte del modelo" },
  encontrar: { muestra_1: { puntos: [1, 2, 3].map((n) => ({ id: `punto_${n}`, nombre: "Escribe qué es", pregunta: "Escribe la pregunta" })), no_esta: [] } },
});
