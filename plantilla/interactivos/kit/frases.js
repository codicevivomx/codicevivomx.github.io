// Tlamatini · las frases y el ritmo de una práctica (reglas 1 y 2 de comodidad, 28 dic 2026). Sin página ni 3D: entran datos, salen datos.
// Los pasos y los controles son los de comodidad.json (amoxtli-reunion/comodidad/CONTRATO.md). Un paso dice qué hacer, dónde y para qué:
//   { "id": "platina", "tipo": "accion", "accion": "Sube la platina", "donde": "Tornillo grande, a la {lado}. Mira de lado.", "para": "…solo al tocar la frase…",
//     "senala": "macro", "usa": ["macro"], "lado": { "dice": "izquierda", "de": "platina", "espeja": true },      espeja: con zurdos es el otro
//     "boton": null, "alternativo": "Subir la platina" }
//   const p = leePaso(paso, { zurdo });  U.paso({ frase: p.accion, texto: p.donde, largo: p.para });
//   const R = crearRitmo();  en cada cuadro: const { senala, ensena, k } = R.paso(t, { clave, gesto, llego, dedo, hecho, ocupado });
//   const O = crearOficios(controles);  O.primera("macro") → «Tornillo grande (macrométrico): acerca rápido…», una sola vez; después, null

import { HACE, LIMITES, TIPOS_PASO } from "./contrato.js";      // qué se acepta: la misma lista para todos
import META from "./datos/meta.json" with { type: "json" };

export { HACE, LIMITES };
/** ms. mano: lo que tarda en leerse la acción (6 palabras). La atención se va cerca de los 10 s: antes de eso la mano ya enseñó una vez y va por la segunda */
export const RITMO = { mano: 2500, repite: [6000, 12000, 24000], sabe: 6000, intento: 4000, gesto: 1900 };

const OTRO = /** @type {Record<string, string>} */ ({ derecha: "izquierda", izquierda: "derecha" });
// «Mira de lado» dice cómo, no dónde
const LUGAR = /(?<!\p{L})(derecha|izquierda|arriba|abajo|al centro|en medio|junto al?|(al lado|encima|debajo|dentro|fuera|detrás|atrás|delante|adelante|enfrente) del?|(sobre|en) (el|la|los|las|tu|su)|donde dice)(?!\p{L})/iu;
/** @param {string} [t] */
export const palabras = (t) => (t || "").trim().split(/\s+/).filter((x) => /[\p{L}\d]/u.test(x)).length;
/** el verbo, sin su terminación: «Prende» y «Prender» son el mismo */
const raiz = (/** @type {string} */ t) => (t || "").toLowerCase().normalize("NFD").replace(/[^a-z ]/g, "").trim().split(" ")[0].replace(/(ar|er|ir|a|e)$/, "");

/** lo que se lee en ese paso. hacia: «arriba» o «abajo», si el paso cambia su acción según el lado que falta (accion_hacia) @param {any} p @param {{ zurdo?: boolean, hacia?: string }} [o] */
export function leePaso(p, { zurdo = false, hacia = "" } = {}) {
  const l = p.lado && (zurdo && p.lado.espeja ? OTRO[p.lado.dice] : p.lado.dice), pon = (/** @type {string} */ t) => (t || "").replaceAll("{lado}", l || "");
  return { accion: pon(p.accion_hacia?.[hacia] || p.accion), donde: pon(p.donde), para: pon(p.para), lado: l || null };
}
/** el botón azul del paso, o nada: el que hace la acción no sale aquí aunque los datos lo pidan @param {any} p */
export const principal = (p) => (p.boton && HACE.includes(p.boton.hace) ? p.boton : null);

/** lo que está mal en un paso, sin mirar el modelo @param {any} p @returns {string[]} */
export function revisaPaso(p) {
  const mal = /** @type {string[]} */ ([]), L = LIMITES, t = leePaso(p), n = palabras(t.accion) + palabras(t.donde), pide = p.tipo === "accion";
  if (!TIPOS_PASO.includes(p.tipo)) mal.push(`el tipo «${p.tipo}» no existe`);
  if (!t.accion) mal.push("no dice nada");
  if (pide && !LUGAR.test(`${t.accion} ${t.donde}`)) mal.push("no dice dónde");
  const tope = p.palabras_gato || L.palabras; if (n > tope) mal.push(`muy larga: ${n} palabras a la vista, y en 5 s se leen ${tope}`);      // palabras_gato: la frase la dictó él, con ese número de palabras
  if (palabras(t.accion) > L.accion) mal.push(`muy larga: la acción lleva ${palabras(t.accion)} palabras, máximo ${L.accion}`);
  if (t.accion.length > L.letras_accion) mal.push(`muy larga: la acción no cabe en dos renglones a 360 (${t.accion.length} letras de ${L.letras_accion})`);
  if (t.donde.length > L.letras_donde) mal.push(`muy larga: el dónde no cabe en dos renglones a 360 (${t.donde.length} letras de ${L.letras_donde})`);
  if (palabras(t.para) > L.para) mal.push(`muy larga: la explicación lleva ${palabras(t.para)} palabras, máximo ${L.para}`);
  if (p.lado && !`${p.accion} ${p.donde}`.includes("{lado}")) mal.push("trae «lado» y la frase no lo usa");
  if (!p.lado && /derecha|izquierda/i.test(`${t.accion} ${t.donde}`)) mal.push("dice un lado sin declararlo en «lado»: nadie lo puede medir");
  if (pide && !p.senala) mal.push("no dice qué se señala");
  if (p.boton && !HACE.includes(p.boton.hace)) mal.push(`el botón principal «${p.boton.dice}» no empieza, confirma ni sigue`);
  else if (p.boton && pide && raiz(p.boton.dice) === raiz(t.accion)) mal.push(`el botón principal «${p.boton.dice}» hace la acción del paso`);
  return mal;
}
/** lo que se dice de un control la primera vez que se usa: su «dice» y, si no lo trae, lo que hace y para qué. La frase se escribe una sola vez @param {any} c @returns {string} */
export const diceDe = (c) => c?.dice || (c?.oficio?.hace && c.oficio.para ? `${c.oficio.hace} para ${c.oficio.para.replace(/[.\s]+$/, "")}.` : "");
/** lo que está mal en cómo se explica un control @param {any} c @returns {string[]} */
export function revisaOficio(c) {
  const mal = /** @type {string[]} */ ([]);
  const dice = diceDe(c); if (!dice) mal.push("nadie explica para qué sirve la primera vez que se usa");
  else if (palabras(dice) > LIMITES.palabras) mal.push(`su explicación lleva ${palabras(dice)} palabras, máximo ${LIMITES.palabras}`);
  if (!c.oficio?.hace) mal.push("su rótulo no dice qué hace"); else if (palabras(c.oficio.hace) > LIMITES.hace) mal.push(`su rótulo lleva ${palabras(c.oficio.hace)} palabras, máximo ${LIMITES.hace}`);
  return mal;
}
/** la explicación de cada control sale una vez, la primera que se usa @param {Record<string, any>} controles */
export function crearOficios(controles) { const ya = new Set(); return { primera: (/** @type {string} */ id) => { const d = diceDe(controles[id]); if (ya.has(id) || !d) return null; ya.add(id); return d; }, olvida: () => ya.clear() }; }

/** lo que se dice cuando un control ya no gira más. hacia: por dónde se regresa, si se sabe. alcanza: false si de ese lado ya no se puede terminar; entonces manda la lente
 * @param {any} c el control @param {{ hacia?: string, alcanza?: boolean, lente?: string }} [o] */
export const leeTope = (c, { hacia = "", alcanza = true, lente = "" } = {}) => (!alcanza && c.no_alcanza?.[lente]) || (typeof c.tope !== "string" ? "" : hacia ? c.tope.replace("al otro lado", `hacia ${hacia}`) : c.tope);

/** cuánto falta en un paso con «meta»: «Faltan 3 mm», «Te pasaste 2 mm» o «En su lugar» (datos/meta.json) @param {number} mm lo que falta; negativo, si se pasó @param {boolean} [lista] la pieza ya lo da por bueno */
export function leeMeta(mm, lista = false) {
  if (lista) return META.lista; const a = Math.abs(mm), n = a >= 0.95 ? Math.round(a) : Math.max(0.1, Math.round(a * 10) / 10);      // nunca «0 mm» si todavía no llega
  return mm < 0 ? META.pasa.replace("{n}", String(n)) : n === 1 ? META.falta_uno : META.falta.replace("{n}", String(n));
}

/** cuándo se señala la parte y cuándo la mano enseña el gesto. No dibuja nada: eso es de la interfaz (F) y de la mano (Maitl) */
export function crearRitmo(R = RITMO) {
  let clave = /** @type {any} */ (null), desde = 0, veces = 0, demo = -1, intento = false; const sabe = new Set(), NADA = { senala: false, ensena: false, k: 0 };
  return {
    /** clave: el paso · gesto: qué se hace («girar», «tocar»…) · llego: la vista ya está quieta · dedo: hay un dedo en la pantalla · ocupado: hay una hoja abierta o algo va en camino
     * @param {number} t ms @param {{ clave: any, gesto?: string, llego?: boolean, dedo?: boolean, hecho?: boolean, ocupado?: boolean }} s */
    paso(t, { clave: c, gesto = "", llego = true, dedo = false, hecho = false, ocupado = false }) {
      if (c !== clave) { clave = c; desde = t; veces = 0; demo = -1; intento = false; }
      if (hecho) { if (gesto) sabe.add(gesto); demo = -1; return NADA; }
      if (!llego || ocupado) { desde = t; demo = -1; return NADA; }
      if (dedo) { desde = t; veces = 0; demo = -1; intento = true; return NADA; }      // el dedo manda: todo se quita al momento
      if (demo >= 0 && t - demo >= R.gesto) { demo = -1; desde = t; veces++; intento = false; }
      const espera = intento ? R.intento : veces ? R.repite[Math.min(veces, R.repite.length) - 1] : sabe.has(gesto) ? R.sabe : R.mano;
      if (demo < 0 && t - desde >= espera) demo = t;
      return { senala: true, ensena: demo >= 0, k: demo < 0 ? 0 : (t - demo) / R.gesto };
    },
  };
}
