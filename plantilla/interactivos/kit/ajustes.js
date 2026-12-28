// Kit · ajustes: el almacén de las preferencias del aparato (no de la persona). Solo guarda cómo quiere verse y oírse
// la práctica en ESTE teléfono o computadora: nada de nombres, correos, escuela ni respuestas (las respuestas viven en
// kit/evidencia.js). La ciudad (o la altitud escrita a mano) para Ollin se recuerda aquí y SOLO aquí: este archivo no
// manda nada a ningún lado (la CI revisa que no use red). Se guarda en localStorage («codice-ajustes»); sin almacenamiento, vive en
// memoria y la página sigue igual. Solo el almacén: la pantalla de ajustes la diseña B.
//
//   import * as ajustes from "../kit/ajustes.js";
//   ajustes.leer("volumen")                         // 0.6
//   ajustes.poner("letraGrande", true)              // valida; lo inválido se ignora con un aviso en la consola
//   const quitar = ajustes.alCambiar((c) => …, "volumen")   // c = { clave, valor, antes, de: "aqui" | "otra-pestana" }
//   ajustes.movimientoReducido()                   // «auto» sigue a prefers-reduced-motion del sistema
//
// `grupo` y `avanzado` de cada campo son para la pantalla de B: lo avanzado va escondido en «Avanzadas» (p. ej.
// forzar la calidad: la regla del 9 dic dice que el alumno no ve un selector de calidad).
// Cada pieza reacciona a lo suyo (alCambiar): el sonido al volumen y a los vetos, la mano a su estilo, la calidad al
// nivel… Un cambio en otra pestaña del mismo aparato también avisa (evento storage).
// Claves viejas que se siguen escribiendo mientras sus piezas migran: «codice-volumen» (kit/sonido.js) y
// «cv-manos-estilo» (manos/manos.js); la primera vez se leen de ahí. Igual «codice-manos» (28 dic): ahí guardaba «Ojos y manos» lo suyo.

const CLAVE = "codice-ajustes";
/** @typedef {{ omision: any, valida: (v: any) => boolean, texto: string, grupo: string, avanzado?: boolean }} Regla */
/** @param {...any} vs */
const lista = (...vs) => (/** @type {any} */ v) => vs.includes(v);
const booleano = (/** @type {any} */ v) => typeof v === "boolean";
/** @type {Record<string, Regla>} */
export const ESQUEMA = {
  mano: { grupo: "mano", omision: "personaje", valida: lista("personaje", "holograma"), texto: "personaje | holograma · la mano que se ve en las piezas del molde (27 dic)" },
  // 28 dic: lo de «Ojos y manos» (kit/ojos-y-manos.js). Las piezas sin esa interfaz no los leen
  verManos: { grupo: "mano", omision: true, valida: booleano, texto: "true | false · «Con mano / Sin mano»" },
  zurdo: { grupo: "mano", omision: false, valida: booleano, texto: "true | false · «Soy zurdo»" },
  botones: { grupo: "mano", omision: false, valida: booleano, texto: "true | false · «Mover con botones»" },
  estiloMano: { grupo: "mano", omision: "holograma", valida: lista("suave", "cristal", "holograma"), texto: "suave | cristal | holograma" },
  // 19 dic (Gato): la vibración viene encendida y se apaga aquí. La respeta vibrar() de kit/sonido.js
  vibracion: { grupo: "sonido", omision: true, valida: booleano, texto: "true | false · vibración corta del cel al tocar, encajar y topar" },
  volumen: { grupo: "sonido", omision: 0.6, valida: (v) => typeof v === "number" && v >= 0 && v <= 1, texto: "número de 0 a 1" },
  sonidosVetados: {
    grupo: "sonido", avanzado: true,
    omision: [],
    valida: (v) => Array.isArray(v) && v.length <= 200 && v.every((x) => typeof x === "string" && /^[a-z0-9~][a-z0-9/_.~-]{0,119}$/i.test(x)),
    texto: "lista (hasta 200) de archivos de sonido, desde interactivos/ y sin .mp3",
  },
  calidad: { grupo: "vista", avanzado: true, omision: "auto", valida: lista("auto", "ligera", "media", "alta", "deluxe"), texto: "auto | ligera | media | alta | deluxe · «Forzar calidad» (solo en Avanzadas, regla del 9 dic). deluxe (23 dic): lo guarda el selector de las piezas con Tlahcuilo; en las demás vale como alta" },
  ciudad: { grupo: "lugar", omision: null, valida: (v) => v === null || (typeof v === "string" && /^[a-z0-9-]{1,60}$/.test(v)), texto: "null o el id de un lugar de la tabla de lugares del motor de física (solo se recuerda en el aparato)" },
  altitud: { grupo: "lugar", omision: null, valida: (v) => v === null || (typeof v === "number" && v >= -100 && v <= 5000), texto: "null (la de la ciudad) o metros de −100 a 5000 escritos a mano" },
  letraGrande: { grupo: "vista", omision: false, valida: booleano, texto: "true | false" },
  altoContraste: { grupo: "vista", omision: false, valida: booleano, texto: "true | false" },
  colores: { grupo: "vista", omision: "normal", valida: lista("normal", "rojo-verde", "azul-amarillo"), texto: "normal | rojo-verde | azul-amarillo (qué colores se confunden; los que son contenido, como el pH o la flama, no cambian)" },
  reducirMovimiento: { grupo: "vista", omision: "auto", valida: lista("auto", "si", "no"), texto: "auto (el del sistema) | si | no" },
  // 17 dic (Gato, decisión por omisión): «Preparar para proyector» y «modo clase» son un solo ajuste. Entre otras
  // cosas quita la mano de la pantalla (manoVisible()). Lo que se guardó como «proyector» se lee aquí.
  modoClase: { grupo: "clase", omision: false, valida: booleano, texto: "true | false · «Modo clase / Preparar para proyector»: entre otras cosas quita la mano" },
};
/** @type {Record<string, string>} */
const VIEJAS = { volumen: "codice-volumen", estiloMano: "cv-manos-estilo" };
// Una pieza armada antes del 28 dic guarda «codice-ajustes» sin estas tres y las borraría: por eso también se escriben aquí y, si faltan allá, se leen de aquí.
const DE_MANOS = "codice-manos", MANOS = ["verManos", "zurdo", "botones"];

const ls = () => { try { return typeof localStorage !== "undefined" ? localStorage : null; } catch { return null; } };
const copia = (/** @type {any} */ v) => (Array.isArray(v) ? v.slice() : v);
const igual = (/** @type {any} */ a, /** @type {any} */ b) => JSON.stringify(a) === JSON.stringify(b);

function cargar() {
  /** @type {Record<string, any>} */
  const out = {};
  /** @type {Record<string, any>} */
  let guardado = {};
  const s = ls();
  try { guardado = JSON.parse(s?.getItem(CLAVE) || "{}") || {}; } catch { guardado = {}; }
  /** @type {Record<string, any>} */
  let deManos = {};
  try { deManos = JSON.parse(s?.getItem(DE_MANOS) || "{}") || {}; } catch { deManos = {}; }
  for (const [k, r] of Object.entries(ESQUEMA)) {
    let v = guardado[k];
    if (k === "modoClase" && v === undefined && guardado.proyector !== undefined) v = guardado.proyector;   // la clave vieja
    if ((v === undefined || !r.valida(v)) && VIEJAS[k] && s) {   // primera vez (o dañado): lo que hay en las claves viejas
      try { const x = s.getItem(VIEJAS[k]); if (x !== null) v = k === "volumen" ? parseFloat(x) : x; } catch { /* nada */ }
    }
    if (v === undefined && MANOS.includes(k)) v = deManos[k];
    if (k === "altoContraste" && deManos.luzSalon === true) v = true;      // «Más contraste» del microscopio y «Contraste» de las demás son el mismo
    out[k] = v !== undefined && r.valida(v) ? copia(v) : copia(r.omision);
  }
  if (deManos.luzSalon !== undefined) guardar(out);      // se pasa una sola vez: si no, volvería a prenderse después de apagarlo
  return out;
}
let valores = cargar();
const oyentes = new Set();

function guardar(v = valores) {
  const s = ls();
  if (!s) return;
  try {
    s.setItem(CLAVE, JSON.stringify({ v: 1, ...v }));
    s.setItem(VIEJAS.volumen, String(v.volumen));
    s.setItem(VIEJAS.estiloMano, v.estiloMano);
    s.setItem(DE_MANOS, JSON.stringify(Object.fromEntries(MANOS.map((k) => [k, v[k]]))));
  } catch { /* lleno o bloqueado: queda en memoria */ }
}
/** @param {Array<{ clave: string, valor: any, antes: any }>} cambios @param {string} de */
function avisar(cambios, de) {
  for (const c of cambios) for (const o of oyentes) if (!o.clave || o.clave === c.clave) { try { o.fn({ ...c, de }); } catch (e) { console.error("ajustes: un oyente falló", e); } }
}

/** @param {string} clave */
export function leer(clave) {
  if (!ESQUEMA[clave]) throw new Error(`ajustes: no existe «${clave}». Hay: ${Object.keys(ESQUEMA).join(", ")}`);
  return copia(valores[clave]);
}
export const todos = () => Object.fromEntries(Object.keys(ESQUEMA).map((k) => [k, copia(valores[k])]));

/**
 * Cambia varios a la vez (un solo guardado). Lo inválido se ignora con aviso. Devuelve las claves que cambiaron.
 * @param {Record<string, any>} obj
 */
export function ponerVarios(obj) {
  const cambios = [];
  for (const [k, v] of Object.entries(obj || {})) {
    const r = ESQUEMA[k];
    if (!r) { console.warn(`ajustes: no existe «${k}»`); continue; }
    if (!r.valida(v)) { console.warn(`ajustes: «${k}» no acepta ${JSON.stringify(v)} (${r.texto})`); continue; }
    if (igual(valores[k], v)) continue;
    cambios.push({ clave: k, valor: copia(v), antes: valores[k] });
    valores[k] = copia(v);
  }
  if (cambios.length) { guardar(); avisar(cambios, "aqui"); }
  return cambios.map((c) => c.clave);
}
/** @param {string} clave @param {any} valor @returns {boolean} si cambió */
export const poner = (clave, valor) => ponerVarios({ [clave]: valor }).length > 0;

/** Vuelve a lo de fábrica una clave o todas. */
/** @param {string} [clave] */
export function restablecer(clave) {
  const ks = clave ? [clave] : Object.keys(ESQUEMA);
  return ponerVarios(Object.fromEntries(ks.filter((k) => ESQUEMA[k]).map((k) => [k, copia(ESQUEMA[k].omision)])));
}

/**
 * Avisa cuando algo cambia (aquí o en otra pestaña). Devuelve la función para dejar de oír.
 * @param {(c: { clave: string, valor: any, antes: any, de: string }) => void} fn @param {string} [clave] solo esa
 */
export function alCambiar(fn, clave) {
  const o = { fn, clave };
  oyentes.add(o);
  return () => oyentes.delete(o);
}

let manoSeQueda = false;
/** Donde la mano es parte de la explicación, el modo clase no la quita (Gato, 28 dic: el microscopio). Lo pide kit/ojos-y-manos.js. */
export const conservarMano = () => { manoSeQueda = true; };
/** false en modo clase («Preparar para proyector»): las piezas con mano (manos/manos.js) la esconden, salvo donde se conserva. */
export const manoVisible = () => manoSeQueda || !valores.modoClase;

/** true si hay que quitar animaciones: «si», o «auto» y el sistema lo pide. */
export function movimientoReducido() {
  const v = valores.reducirMovimiento;
  if (v !== "auto") return v === "si";
  try { return !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches; } catch { return false; }
}

// otra pestaña del mismo aparato cambió algo
if (typeof window !== "undefined" && window.addEventListener) {
  window.addEventListener("storage", (e) => {
    if (e.key !== CLAVE) return;
    const nuevo = cargar(), cambios = [];
    for (const k of Object.keys(ESQUEMA)) if (!igual(nuevo[k], valores[k])) cambios.push({ clave: k, valor: copia(nuevo[k]), antes: valores[k] });
    valores = nuevo;
    if (cambios.length) avisar(cambios, "otra-pestana");
  });
}

/**
 * Deja los ajustes de vista en <html> para que el CSS reaccione sin JavaScript (los estilos los diseña B):
 * data-letra-grande, data-alto-contraste, data-movimiento-reducido y data-modo-clase = "si" | "no";
 * data-colores = normal | rojo-verde | azul-amarillo. Se mantiene al día.
 * @param {HTMLElement} [el]
 */
export function reflejarEnPagina(el = globalThis.document?.documentElement) {
  if (!el) return () => {};
  const poner = () => {
    el.dataset.letraGrande = valores.letraGrande ? "si" : "no";
    el.dataset.altoContraste = valores.altoContraste ? "si" : "no";
    el.dataset.colores = valores.colores;
    el.dataset.movimientoReducido = movimientoReducido() ? "si" : "no";
    el.dataset.modoClase = valores.modoClase ? "si" : "no";
  };
  poner();
  const quitar = alCambiar((c) => { if (["letraGrande", "altoContraste", "colores", "reducirMovimiento", "modoClase"].includes(c.clave)) poner(); });
  try { globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").addEventListener("change", poner); } catch { /* sin matchMedia */ }
  return quitar;
}

/** Solo para pruebas: vuelve a leer el almacenamiento (como si la página recargara). */
export function _recargar() { valores = cargar(); }
