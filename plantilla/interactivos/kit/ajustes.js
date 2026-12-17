// Kit · ajustes: el almacén de las preferencias del aparato (no de la persona). Solo guarda cómo quiere verse y oírse
// la práctica en ESTE teléfono o computadora: nada de nombres, correos, escuela, ubicación ni respuestas (las
// respuestas viven en kit/evidencia.js). Se guarda en localStorage («codice-ajustes»); sin almacenamiento, vive en
// memoria y la página sigue igual. Solo el almacén: la pantalla de ajustes la diseña B.
//
//   import * as ajustes from "../kit/ajustes.js";
//   ajustes.leer("volumen")                         // 0.6
//   ajustes.poner("letraGrande", true)              // valida; lo inválido se ignora con un aviso en la consola
//   const quitar = ajustes.alCambiar((c) => …, "volumen")   // c = { clave, valor, antes, de: "aqui" | "otra-pestana" }
//   ajustes.movimientoReducido()                   // «auto» sigue a prefers-reduced-motion del sistema
//
// Cada pieza reacciona a lo suyo (alCambiar): el sonido al volumen y a los vetos, la mano a su estilo, la calidad al
// nivel… Un cambio en otra pestaña del mismo aparato también avisa (evento storage).
// Claves viejas que se siguen escribiendo mientras sus piezas migran: «codice-volumen» (kit/sonido.js) y
// «cv-manos-estilo» (manos/manos.js); la primera vez se leen de ahí.

const CLAVE = "codice-ajustes";
/** @typedef {{ omision: any, valida: (v: any) => boolean, texto: string }} Regla */
const lista = (...vs) => (v) => vs.includes(v);
const booleano = (v) => typeof v === "boolean";
/** @type {Record<string, Regla>} */
export const ESQUEMA = {
  estiloMano: { omision: "holograma", valida: lista("suave", "cristal", "holograma"), texto: "suave | cristal | holograma" },
  volumen: { omision: 0.6, valida: (v) => typeof v === "number" && v >= 0 && v <= 1, texto: "número de 0 a 1" },
  sonidosVetados: {
    omision: [],
    valida: (v) => Array.isArray(v) && v.length <= 200 && v.every((x) => typeof x === "string" && /^[a-z0-9~][a-z0-9/_.~-]{0,119}$/i.test(x)),
    texto: "lista (hasta 200) de archivos de sonido, desde interactivos/ y sin .mp3",
  },
  calidad: { omision: "auto", valida: lista("auto", "ligera", "media", "alta"), texto: "auto | ligera | media | alta" },
  altitud: { omision: null, valida: (v) => v === null || (typeof v === "number" && v >= -100 && v <= 5000), texto: "null (la del lugar de la práctica) o metros de −100 a 5000" },
  letraGrande: { omision: false, valida: booleano, texto: "true | false" },
  altoContraste: { omision: false, valida: booleano, texto: "true | false" },
  reducirMovimiento: { omision: "auto", valida: lista("auto", "si", "no"), texto: "auto (el del sistema) | si | no" },
  modoClase: { omision: false, valida: booleano, texto: "true | false" },
};
const VIEJAS = { volumen: "codice-volumen", estiloMano: "cv-manos-estilo" };

const ls = () => { try { return typeof localStorage !== "undefined" ? localStorage : null; } catch { return null; } };
const copia = (v) => (Array.isArray(v) ? v.slice() : v);
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function cargar() {
  /** @type {Record<string, any>} */
  const out = {};
  let guardado = {};
  const s = ls();
  try { guardado = JSON.parse(s?.getItem(CLAVE) || "{}") || {}; } catch { guardado = {}; }
  for (const [k, r] of Object.entries(ESQUEMA)) {
    let v = guardado[k];
    if ((v === undefined || !r.valida(v)) && VIEJAS[k] && s) {   // primera vez (o dañado): lo que hay en las claves viejas
      try { const x = s.getItem(VIEJAS[k]); if (x !== null) v = k === "volumen" ? parseFloat(x) : x; } catch { /* nada */ }
    }
    out[k] = v !== undefined && r.valida(v) ? copia(v) : copia(r.omision);
  }
  return out;
}
let valores = cargar();
const oyentes = new Set();

function guardar() {
  const s = ls();
  if (!s) return;
  try {
    s.setItem(CLAVE, JSON.stringify({ v: 1, ...valores }));
    s.setItem(VIEJAS.volumen, String(valores.volumen));
    s.setItem(VIEJAS.estiloMano, valores.estiloMano);
  } catch { /* lleno o bloqueado: queda en memoria */ }
}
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
 * data-letra-grande, data-alto-contraste, data-movimiento-reducido y data-modo-clase = "si" | "no". Se mantiene al día.
 * @param {HTMLElement} [el]
 */
export function reflejarEnPagina(el = globalThis.document?.documentElement) {
  if (!el) return () => {};
  const poner = () => {
    el.dataset.letraGrande = valores.letraGrande ? "si" : "no";
    el.dataset.altoContraste = valores.altoContraste ? "si" : "no";
    el.dataset.movimientoReducido = movimientoReducido() ? "si" : "no";
    el.dataset.modoClase = valores.modoClase ? "si" : "no";
  };
  poner();
  const quitar = alCambiar((c) => { if (["letraGrande", "altoContraste", "reducirMovimiento", "modoClase"].includes(c.clave)) poner(); });
  try { globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").addEventListener("change", poner); } catch { /* sin matchMedia */ }
  return quitar;
}

/** Solo para pruebas: vuelve a leer el almacenamiento (como si la página recargara). */
export function _recargar() { valores = cargar(); }
