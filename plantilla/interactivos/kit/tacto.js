// Kit · tacto: los DATOS de tacto de una pieza (docs/maitl-tacto.md §2). La pieza declara en su `tacto.json` qué hay en
// la mesa, cuánto pesa, qué forma tiene y cómo son sus controles; Maitl hace lo demás. Solo números: sin 3D ni DOM
// (corre igual en node). Un dato que falta o no sirve detiene la carga con un mensaje claro: nunca un valor inventado.
//
//   import datos from "./tacto.json" with { type: "json" };
//   const T = leerTacto(datos);                    // revisa y regresa lo mismo, ordenado (o lanza «Tacto: …»)
//   T.objetos.capsula → { id, material, masa_g | masa: "pieza", forma, reposo, casa: [x, y, z], zona }
//   T.fijos → [{ id, en: [x, y, z], forma, material }]            // lo que no se mueve y estorba (obstáculos)
//   T.controles.macro → { id, tipo, min, max, topes, muescas, friccion, forzado, seguro, rosca }
//   paraAgarre(T, { masa }) → { objetos, obstaculos, inventario } // lo que pide crearAgarre (kit/maitl-nucleo.js)
//   retraso_s(masa_g) → segundos que tarda lo cargado en alcanzar a la mano (0: pegado al dedo)
//
// Etapa 1 (19 dic): inventario, objetos (material, masa, forma, reposo), fijos y controles (fricción, topes, muescas).
// `agarres` y `encajes` se aceptan y se guardan tal cual: los usan las etapas 4 y 5.
import TABLA from "./datos/materiales-tacto.json" with { type: "json" };
import { solido } from "./formas.js";

export const MATERIALES = TABLA.materiales;
export const ZONAS = ["limpieza", "consumibles", "proteccion", "desecho", "trabajo"];
const TIPOS_CONTROL = ["giro", "desliza", "palanca"], TOPES = ["duros", "blandos", "sin"], REPOSOS = ["de_pie", "acostado", "cualquiera"];
const fin = (/** @type {any} */ v) => typeof v === "number" && Number.isFinite(v);
const mal = (/** @type {string} */ t) => { throw new Error(`Tacto: ${t}`); };
const esObjeto = (/** @type {any} */ v) => !!v && typeof v === "object" && !Array.isArray(v);
const ID = /^[a-z][a-z0-9_]{0,39}$/i;

/** Segundos en llegar al 90 % de un movimiento, según la masa (tabla «peso»). @param {number} masa_g */
export function retraso_s(masa_g) {
  const t = TABLA.peso.tabla;
  if (!fin(masa_g) || masa_g <= t[0][0]) return t[0][1];
  for (let i = 1; i < t.length; i++) if (masa_g <= t[i][0]) {
    const a = t[i - 1], b = t[i], k = Math.log(masa_g / a[0]) / Math.log(b[0] / a[0]);
    return a[1] + (b[1] - a[1]) * k;
  }
  return t[t.length - 1][1];
}

/** @param {any} v @param {string} que */
function punto(v, que) { if (!Array.isArray(v) || v.length !== 3 || !v.every(fin)) mal(`${que} debe ser [x, y, z] en metros (llegó ${JSON.stringify(v)})`); return [v[0], v[1], v[2]]; }
/** @param {any} f @param {string} que */
function forma(f, que) {
  const una = Array.isArray(f) ? (f.length === 1 ? f[0] : mal(`${que}: por ahora una sola figura por objeto (las formas compuestas llegan en la etapa 3)`)) : f;
  if (!esObjeto(una) || !solido({ id: "x", forma: una })) mal(`${que} no sirve: se espera { tipo: "caja", ancho, alto, fondo } | { tipo: "cilindro" | "capsula", radio, alto } en metros (llegó ${JSON.stringify(f)})`);
  return { ...una };
}
/** @param {any} o @param {string[]} validas @param {string} que */
function soloClaves(o, validas, que) { for (const k of Object.keys(o)) if (!validas.includes(k)) mal(`${que}: no se conoce «${k}» (se aceptan: ${validas.join(", ")})`); }

/** Revisa los datos de tacto de una pieza y los regresa ordenados. @param {any} d */
export function leerTacto(d) {
  if (!esObjeto(d)) mal("los datos deben ser un objeto");
  soloClaves(d, ["version", "pieza", "nota", "inventario", "objetos", "fijos", "controles", "encajes"], "tacto.json");
  if (d.version !== 1) mal(`version debe ser 1 (llegó ${JSON.stringify(d.version)})`);
  const T = { version: 1, pieza: String(d.pieza ?? ""), objetos: /** @type {Record<string, any>} */ ({}), fijos: /** @type {any[]} */ ([]), controles: /** @type {Record<string, any>} */ ({}),
    inventario: /** @type {any[]} */ ([]), encajes: Array.isArray(d.encajes) ? d.encajes : d.encajes === undefined ? [] : mal("encajes debe ser una lista") };
  const ids = new Set();
  const nuevo = (/** @type {any} */ id, /** @type {string} */ que) => { if (typeof id !== "string" || !ID.test(id)) mal(`${que}: id «${id}» no sirve (letras, números y _)`); if (ids.has(id)) mal(`el id «${id}» está dos veces`); ids.add(id); return id; };

  // objetos: lo que se carga
  const objs = d.objetos ?? {};
  if (!esObjeto(objs)) mal("objetos debe ser un objeto { id: { … } }");
  for (const [id, o] of Object.entries(objs)) {
    nuevo(id, "objetos");
    if (!esObjeto(o)) mal(`objetos.${id} debe ser un objeto`);
    soloClaves(o, ["material", "masa_g", "masa", "forma", "reposo", "agarres", "nota"], `objetos.${id}`);
    if (!MATERIALES[/** @type {keyof typeof MATERIALES} */ (o.material)]) mal(`objetos.${id}.material «${o.material}» no está en la tabla (${Object.keys(MATERIALES).join(", ")})`);
    const conMasa = o.masa_g !== undefined, deFuera = o.masa !== undefined;
    if (conMasa === deFuera) mal(`objetos.${id}: falta el peso. Se da masa_g (gramos) o masa: "pieza" (la pieza la dice cada vez, p. ej. de Ollin); una de las dos`);
    if (conMasa && !(fin(o.masa_g) && o.masa_g > 0 && o.masa_g <= 20000)) mal(`objetos.${id}.masa_g debe estar entre 0 y 20 000 g (llegó ${o.masa_g})`);
    if (deFuera && o.masa !== "pieza") mal(`objetos.${id}.masa solo puede ser "pieza" (llegó ${JSON.stringify(o.masa)})`);
    const reposo = o.reposo ?? "de_pie";
    if (!REPOSOS.includes(reposo)) mal(`objetos.${id}.reposo debe ser ${REPOSOS.join(" | ")}`);
    if (o.agarres !== undefined && !Array.isArray(o.agarres)) mal(`objetos.${id}.agarres debe ser una lista`);
    T.objetos[id] = { id, material: o.material, ...(conMasa ? { masa_g: o.masa_g } : { masa: "pieza" }), forma: forma(o.forma, `objetos.${id}.forma`), reposo, agarres: o.agarres ?? [], casa: null, zona: null };
  }
  // fijos: lo que no se mueve y estorba
  if (d.fijos !== undefined && !Array.isArray(d.fijos)) mal("fijos debe ser una lista");
  for (const f of d.fijos ?? []) {
    if (!esObjeto(f)) mal("cada fijo debe ser un objeto");
    soloClaves(f, ["id", "en", "forma", "material", "nota"], `fijos.${f.id}`);
    nuevo(f.id, "fijos");
    if (f.material !== undefined && !MATERIALES[/** @type {keyof typeof MATERIALES} */ (f.material)]) mal(`fijos.${f.id}.material «${f.material}» no está en la tabla`);
    T.fijos.push({ id: f.id, en: punto(f.en, `fijos.${f.id}.en`), forma: forma(f.forma, `fijos.${f.id}.forma`), material: f.material ?? null });
  }
  // inventario: todo lo que se carga tiene su casa en la mesa desde el inicio (regla «nada aparece de la nada»)
  if (!Array.isArray(d.inventario ?? [])) mal("inventario debe ser una lista");
  const vistos = new Set();
  for (const r of d.inventario ?? []) {
    if (!esObjeto(r)) mal("cada renglón del inventario debe ser un objeto");
    soloClaves(r, ["id", "zona", "casa", "nota"], `inventario.${r.id}`);
    const o = T.objetos[r.id];
    if (!o) mal(`inventario: «${r.id}» no está en objetos`);
    if (vistos.has(r.id)) mal(`inventario: «${r.id}» está dos veces`);
    vistos.add(r.id);
    if (!ZONAS.includes(r.zona)) mal(`inventario.${r.id}.zona debe ser ${ZONAS.join(" | ")} (llegó ${JSON.stringify(r.zona)})`);
    o.zona = r.zona; o.casa = punto(r.casa, `inventario.${r.id}.casa`);
    T.inventario.push({ id: r.id, zona: r.zona, casa: o.casa });
  }
  for (const id of Object.keys(T.objetos)) if (!vistos.has(id)) mal(`«${id}» está en objetos y no en el inventario: todo lo que se carga tiene su lugar en la mesa`);
  // controles: lo que se agarra sin cargarlo
  if (d.controles !== undefined && !Array.isArray(d.controles)) mal("controles debe ser una lista");
  for (const c of d.controles ?? []) {
    if (!esObjeto(c)) mal("cada control debe ser un objeto");
    soloClaves(c, ["id", "tipo", "min", "max", "topes", "muescas", "friccion", "forzado", "seguro", "rosca", "nota"], `controles.${c.id}`);
    nuevo(c.id, "controles");
    if (!TIPOS_CONTROL.includes(c.tipo)) mal(`controles.${c.id}.tipo debe ser ${TIPOS_CONTROL.join(" | ")}`);
    if (!(fin(c.friccion) && c.friccion >= 0 && c.friccion <= 1)) mal(`controles.${c.id}.friccion debe ir de 0 (gira libre) a 1 (se detiene al soltarlo); llegó ${c.friccion}`);
    const topes = c.topes ?? "duros";
    if (!TOPES.includes(topes)) mal(`controles.${c.id}.topes debe ser ${TOPES.join(" | ")}`);
    if (topes !== "sin" && !(fin(c.min) && fin(c.max) && c.min < c.max)) mal(`controles.${c.id}: con topes hacen falta min y max (min < max)`);
    const mu = c.muescas ?? null;
    if (mu !== null && !(esObjeto(mu) && ((fin(mu.cada) && mu.cada > 0) || (Array.isArray(mu.en) && mu.en.length > 0 && mu.en.every(fin))))) mal(`controles.${c.id}.muescas debe ser { cada: n } o { en: [valores] }`);
    if (c.forzado !== undefined && !(fin(c.forzado) && c.forzado > 0)) mal(`controles.${c.id}.forzado debe ser cuánto hay que empujar contra el tope para forzarlo, en las unidades del control (llegó ${c.forzado})`);
    T.controles[c.id] = { id: c.id, tipo: c.tipo, min: fin(c.min) ? c.min : null, max: fin(c.max) ? c.max : null, topes, muescas: mu, friccion: c.friccion, seguro: c.seguro ?? null, rosca: c.rosca ?? null, forzado: c.forzado ?? null };
  }
  return T;
}

/** Lo que pide crearAgarre: los objetos en su casa, con forma y masa, y lo fijo como obstáculos.
 * @param {ReturnType<typeof leerTacto>} T @param {{ masa?: (id: string) => number }} [o] masa(id): gramos de lo que dice masa: "pieza" */
export function paraAgarre(T, { masa } = {}) {
  const objetos = Object.values(T.objetos).map((o) => {
    if (o.masa === "pieza" && typeof masa !== "function") mal(`«${o.id}» dice masa: "pieza" y la pieza no dio masa(id)`);
    const r = o.forma.tipo === "caja" ? Math.max(o.forma.ancho, o.forma.fondo) / 2 : o.forma.radio;
    return { id: o.id, x: o.casa[0], y: o.casa[1], z: o.casa[2], radio: r, forma: o.forma, material: o.material, sobre: "mesa",
      ...(o.masa === "pieza" ? { masa: () => /** @type {(id: string) => number} */ (masa)(o.id) } : { masa_g: o.masa_g }) };
  });
  const obstaculos = T.fijos.map((f) => ({ id: f.id, x: f.en[0], y: f.en[1], z: f.en[2], forma: f.forma, material: f.material }));
  return { objetos, obstaculos, inventario: T.inventario.map((r) => r.id) };
}
