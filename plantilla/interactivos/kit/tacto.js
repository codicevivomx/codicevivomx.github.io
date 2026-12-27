// Kit · tacto: los DATOS de tacto de una pieza (docs/maitl-tacto.md §2). La pieza declara en su `tacto.json` qué hay en
// la mesa, cuánto pesa, qué forma tiene y cómo son sus controles; Maitl hace lo demás. Solo números: sin 3D ni DOM
// (corre igual en node). Un dato que falta o no sirve detiene la carga con un mensaje claro: nunca un valor inventado.
//
//   import datos from "./tacto.json" with { type: "json" };
//   const T = leerTacto(datos);                    // revisa y regresa lo mismo, ordenado (o lanza «Tacto: …»)
//   T.objetos.capsula → { id, material, masa_g | masa: "pieza", forma, reposo, casa: [x, y, z], zona }
//   T.fijos → [{ id, en: [x, y, z], forma, material }]            // lo que no se mueve y estorba (obstáculos)
//   T.controles.macro → { id, tipo, min, max, topes, muescas, friccion, forzado, seguro, rosca }
//   T.controles.hilo → { id, tipo: "cuelga", min, max, masa_g, medio_cm, volumen_ml?, radio_cm?, hilo_cm?, fondo?, tubo?: { radio_cm, boca_cm, fondo_cm? } }        // en cm (kit/maitl-hilo.js)
//   paraAgarre(T, { masa }) → { objetos, obstaculos, inventario } // lo que pide crearAgarre (kit/maitl-nucleo.js)
//   retraso_s(masa_g) → segundos que tarda lo cargado en alcanzar a la mano (0: pegado al dedo)
//
// Etapa 3 (24 dic): formas con hueco, giradas y compuestas (kit/formas.js); `reposo` y `rumbo` (grados: hacia dónde queda
// tirado); `recibe: true | [ids]` en objetos y fijos: qué se puede dejar dentro o encima; `mesa: { x: [a, b], z: [a, b] }`:
// el tablero. Lo que se suelta fuera de él regresa a su casa. La casa es el punto de la base del objeto.
// Etapa 4 (24 dic): `agarres: [{ id, en: [x, y, z] desde la base, postura, con?: "mano" | id de una herramienta, si?: "fria", eje?, desde? }]`:
// por dónde se toma, cómo va la mano y con qué; `si` lo contesta la página (condiciones). `eje`: la dirección de la pieza que
// cruza la mano; `desde`: de dónde llega la muñeca. `herramienta: { punta: [x, y, z], tol_mm? }`: sirve para tomar otras cosas.
// `no_tocar: [{ id, en, radio }]`: donde no se debe tocar (avisa, no lo impide).
// Etapa 1 (19 dic): inventario, objetos (material, masa, forma, reposo), fijos y controles (fricción, topes, muescas).
// Etapa 5 (24 dic): `encajes: [{ id, tipo, recibe, en: [x, y, z], eje?, tol_mm, tol_max_mm?, tol_grados?, holgura_mm?, fondo_mm?, vueltas?, paso_mm?, de? }]`:
// dónde entra cada cosa. `en` es la boca (en «enroscar», su lugar ya apretada) y `eje`, hacia dónde sale. `recibe`: lista de ids, o
// { id: [x, y, z] } con el punto del objeto que encaja (la argolla de una pesa). `de`: lo fijo donde está, para que no le estorbe.
import TABLA from "./datos/materiales-tacto.json" with { type: "json" };
import { solido } from "./formas.js";

export const MATERIALES = TABLA.materiales;
export const ZONAS = ["limpieza", "consumibles", "proteccion", "desecho", "trabajo"];
export const TIPOS_ENCAJE = ["meter", "posar", "colgar", "pinzar", "enroscar"];
const TIPOS_CONTROL = ["giro", "desliza", "palanca", "cuelga"], TOPES = ["duros", "blandos", "sin"], REPOSOS = ["de_pie", "acostado", "cualquiera"];
/** Las posturas de la mano. Qué pose del modelo las dibuja lo dice kit/datos/manos.json */
export const POSTURAS = ["pellizco", "puño", "palma", "aros", "mango", "dos_dedos", "punta", "lapiz", "girar"];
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
  const una = Array.isArray(f) && f.length === 1 && esObjeto(f[0]) && f[0].en === undefined ? f[0] : f;
  if (Array.isArray(una)) {
    if (!una.length) mal(`${que}: la lista de figuras está vacía`);
    return una.map((p, i) => { if (Array.isArray(p)) mal(`${que}[${i}]: una lista dentro de otra no sirve`); if (p?.en !== undefined) punto(p.en, `${que}[${i}].en`); if (p?.en && p.en[1] < 0) mal(`${que}[${i}].en: la altura no puede ser negativa`); return figura(p, `${que}[${i}]`); });
  }
  if (una?.en !== undefined) mal(`${que}.en solo se usa en una lista de figuras`);
  return figura(una, que);
}
/** @param {any} f @param {string} que */
function figura(f, que) {
  if (!esObjeto(f)) mal(`${que} no sirve (llegó ${JSON.stringify(f)})`);
  soloClaves(f, ["tipo", "ancho", "alto", "fondo", "radio", "giro", "hueco", "en", "nota"], que);
  if (!solido({ id: "x", forma: { ...f, hueco: undefined } })) mal(`${que} no sirve: se espera { tipo: "caja", ancho, alto, fondo } | { tipo: "cilindro" | "capsula", radio, alto } en metros (llegó ${JSON.stringify(f)})`);
  if (f.hueco !== undefined && !solido({ id: "x", forma: f })) mal(`${que}.hueco no sirve: { radio, piso } o, en una caja, { ancho, fondo, piso }; menor que la figura por fuera y con el piso más bajo que su alto (llegó ${JSON.stringify(f.hueco)})`);
  return { ...f };
}
/** @param {any} r @param {string} que */
function recibe(r, que) { if (r === undefined) return null; if (r === true || (Array.isArray(r) && r.every((/** @type {any} */ x) => typeof x === "string"))) return r; return mal(`${que}.recibe debe ser true o una lista de ids`); }
/** @param {any} l @param {string} que @returns {any[]} */
function agarres(l, que) {
  if (l === undefined) return [];
  if (!Array.isArray(l) || !l.length) mal(`${que} debe ser una lista con al menos un agarre`);
  const vistos = new Set();
  return l.map((/** @type {any} */ a, /** @type {number} */ i) => {
    const q = `${que}[${i}]`; if (!esObjeto(a)) mal(`${q} debe ser un objeto`);
    soloClaves(a, ["id", "en", "postura", "con", "si", "eje", "desde", "nota"], q);
    if (typeof a.id !== "string" || !ID.test(a.id) || vistos.has(a.id)) mal(`${q}.id «${a.id}» no sirve o está dos veces`); vistos.add(a.id);
    if (!POSTURAS.includes(a.postura)) mal(`${q}.postura debe ser ${POSTURAS.join(" | ")} (llegó ${JSON.stringify(a.postura)})`);
    if (a.si !== undefined && (typeof a.si !== "string" || !ID.test(a.si))) mal(`${q}.si debe ser el nombre de una condición`);
    if (a.con !== undefined && typeof a.con !== "string") mal(`${q}.con debe ser "mano" o el id de una herramienta`);
    return { id: a.id, en: punto(a.en, `${q}.en`), postura: a.postura, con: a.con ?? "mano", si: a.si ?? null, eje: a.eje === undefined ? null : punto(a.eje, `${q}.eje`), desde: a.desde === undefined ? null : punto(a.desde, `${q}.desde`) };
  });
}
/** @param {any} h @param {string} que */
function herramienta(h, que) {
  if (h === undefined) return null;
  if (!esObjeto(h)) mal(`${que} debe ser { punta: [x, y, z] }`);
  soloClaves(h, ["punta", "tol_mm", "nota"], que);
  if (h.tol_mm !== undefined && !(fin(h.tol_mm) && h.tol_mm > 0 && h.tol_mm <= 50)) mal(`${que}.tol_mm debe ir de 0 a 50 mm (llegó ${h.tol_mm})`);
  return { punta: punto(h.punta, `${que}.punta`), tol_m: (h.tol_mm ?? 15) / 1000 };
}
/** @param {any} l @param {string} que @returns {any[]} */
function noTocar(l, que) {
  if (l === undefined) return [];
  if (!Array.isArray(l)) mal(`${que} debe ser una lista`);
  return l.map((/** @type {any} */ n, /** @type {number} */ i) => { if (!esObjeto(n) || typeof n.id !== "string" || !(fin(n.radio) && n.radio > 0)) mal(`${que}[${i}] debe ser { id, en: [x, y, z], radio }`); return { id: n.id, en: punto(n.en, `${que}[${i}].en`), radio: n.radio }; });
}
/** Un encaje revisado y listo para Maitl (la página puede dar los suyos así: `encajes: () => [leerEncaje({ … })]`).
 * @param {any} e @param {string} [que] */
export function leerEncaje(e, que = `encajes.${e?.id}`) {
  if (!esObjeto(e)) mal(`${que} debe ser un objeto`);
  soloClaves(e, ["id", "tipo", "recibe", "en", "eje", "tol_mm", "tol_max_mm", "tol_grados", "holgura_mm", "fondo_mm", "vueltas", "paso_mm", "de", "nota"], que);
  if (typeof e.id !== "string" || !ID.test(e.id)) mal(`${que}: id «${e.id}» no sirve`);
  if (!TIPOS_ENCAJE.includes(e.tipo)) mal(`${que}.tipo debe ser ${TIPOS_ENCAJE.join(" | ")} (llegó ${JSON.stringify(e.tipo)})`);
  const lista = Array.isArray(e.recibe) ? e.recibe : esObjeto(e.recibe) ? Object.keys(e.recibe) : [];
  if (!lista.length || !lista.every((/** @type {any} */ i) => typeof i === "string")) mal(`${que}.recibe debe ser una lista de ids o { id: [x, y, z] }`);
  const puntos = /** @type {Record<string, number[]>} */ ({}); if (!Array.isArray(e.recibe)) for (const i of lista) puntos[i] = punto(e.recibe[i], `${que}.recibe.${i}`);
  const en = punto(e.en, `${que}.en`), v = e.eje === undefined ? [0, 1, 0] : punto(e.eje, `${que}.eje`), l = Math.hypot(v[0], v[1], v[2]); if (!(l > 1e-6)) mal(`${que}.eje no puede ser cero`);
  const mm = (/** @type {string} */ k, /** @type {any} */ om, /** @type {number} */ min) => { const x = e[k] ?? om; if (x === undefined) mal(`${que}: falta ${k}`); if (!(fin(x) && x >= min && x <= 200)) mal(`${que}.${k} debe ir de ${min} a 200 mm (llegó ${JSON.stringify(e[k])})`); return x / 1000; };
  const tol = mm("tol_mm", undefined, 0.1), holgura = mm("holgura_mm", Math.min(1, tol * 500), 0); if (holgura > tol) mal(`${que}: la holgura no puede ser mayor que la tolerancia`);
  if (e.tol_grados !== undefined && !(fin(e.tol_grados) && e.tol_grados > 0 && e.tol_grados <= 180)) mal(`${que}.tol_grados debe ir de 0 a 180`);
  const vertical = v[1] / l > 0.7; if (!vertical && (e.tipo === "meter" || e.tipo === "posar" || e.tipo === "enroscar")) mal(`${que}: «${e.tipo}» entra por arriba; su eje debe apuntar hacia arriba`);
  const rosca = e.tipo === "enroscar"; if (rosca && !(fin(e.vueltas) && e.vueltas > 0 && e.vueltas <= 20)) mal(`${que}: «enroscar» pide vueltas (0 a 20)`);
  const avance = rosca ? e.vueltas * mm("paso_mm", undefined, 0.1) : 0;
  return { id: e.id, tipo: e.tipo, recibe: lista, puntos, x: en[0], y: en[1], z: en[2], ex: v[0] / l, ey: v[1] / l, ez: v[2] / l, vertical, tol_m: tol, tol_max_m: e.tol_max_mm === undefined ? Infinity : mm("tol_max_mm", undefined, 0.1), holgura_m: holgura,
    cos_tol: Math.cos((e.tol_grados ?? (e.tipo === "colgar" ? 45 : 180)) * Math.PI / 180), fondo_m: e.tipo === "meter" ? mm("fondo_mm", undefined, 0.1) : -avance, vueltas: rosca ? e.vueltas : 0, avance_m: avance, de: e.de ?? null };
}
/** @param {any} o @param {string[]} validas @param {string} que */
function soloClaves(o, validas, que) { for (const k of Object.keys(o)) if (!validas.includes(k)) mal(`${que}: no se conoce «${k}» (se aceptan: ${validas.join(", ")})`); }

/** Revisa los datos de tacto de una pieza y los regresa ordenados. @param {any} d */
export function leerTacto(d) {
  if (!esObjeto(d)) mal("los datos deben ser un objeto");
  soloClaves(d, ["version", "pieza", "nota", "mesa", "inventario", "objetos", "fijos", "controles", "encajes"], "tacto.json");
  if (d.version !== 1) mal(`version debe ser 1 (llegó ${JSON.stringify(d.version)})`);
  const T = { version: 1, pieza: String(d.pieza ?? ""), mesa: /** @type {any} */ (null), objetos: /** @type {Record<string, any>} */ ({}), fijos: /** @type {any[]} */ ([]), controles: /** @type {Record<string, any>} */ ({}),
    inventario: /** @type {any[]} */ ([]), encajes: /** @type {any[]} */ ([]) };
  if (d.mesa !== undefined) {
    const par = (/** @type {any} */ v) => Array.isArray(v) && v.length === 2 && v.every(fin) && v[0] < v[1];
    if (!esObjeto(d.mesa) || !par(d.mesa.x) || !par(d.mesa.z)) mal("mesa debe ser { x: [de, a], z: [de, a] } en metros: el tablero");
    T.mesa = { x: [...d.mesa.x], z: [...d.mesa.z] };
  }
  const ids = new Set();
  const nuevo = (/** @type {any} */ id, /** @type {string} */ que) => { if (typeof id !== "string" || !ID.test(id)) mal(`${que}: id «${id}» no sirve (letras, números y _)`); if (ids.has(id)) mal(`el id «${id}» está dos veces`); ids.add(id); return id; };

  // objetos: lo que se carga
  const objs = d.objetos ?? {};
  if (!esObjeto(objs)) mal("objetos debe ser un objeto { id: { … } }");
  for (const [id, o] of Object.entries(objs)) {
    nuevo(id, "objetos");
    if (!esObjeto(o)) mal(`objetos.${id} debe ser un objeto`);
    soloClaves(o, ["material", "masa_g", "masa", "forma", "reposo", "rumbo", "recibe", "agarres", "herramienta", "no_tocar", "nota"], `objetos.${id}`);
    if (!MATERIALES[/** @type {keyof typeof MATERIALES} */ (o.material)]) mal(`objetos.${id}.material «${o.material}» no está en la tabla (${Object.keys(MATERIALES).join(", ")})`);
    const conMasa = o.masa_g !== undefined, deFuera = o.masa !== undefined;
    if (conMasa === deFuera) mal(`objetos.${id}: falta el peso. Se da masa_g (gramos) o masa: "pieza" (la pieza la dice cada vez, p. ej. de Ollin); una de las dos`);
    if (conMasa && !(fin(o.masa_g) && o.masa_g > 0 && o.masa_g <= 20000)) mal(`objetos.${id}.masa_g debe estar entre 0 y 20 000 g (llegó ${o.masa_g})`);
    if (deFuera && o.masa !== "pieza") mal(`objetos.${id}.masa solo puede ser "pieza" (llegó ${JSON.stringify(o.masa)})`);
    const reposo = o.reposo ?? "de_pie";
    if (!REPOSOS.includes(reposo)) mal(`objetos.${id}.reposo debe ser ${REPOSOS.join(" | ")}`);
    if (o.rumbo !== undefined && !fin(o.rumbo)) mal(`objetos.${id}.rumbo debe ir en grados (llegó ${JSON.stringify(o.rumbo)})`);
    T.objetos[id] = { id, material: o.material, ...(conMasa ? { masa_g: o.masa_g } : { masa: "pieza" }), forma: forma(o.forma, `objetos.${id}.forma`), reposo, rumbo: o.rumbo ?? 0, recibe: recibe(o.recibe, `objetos.${id}`), agarres: agarres(o.agarres, `objetos.${id}.agarres`), herramienta: herramienta(o.herramienta, `objetos.${id}.herramienta`), no_tocar: noTocar(o.no_tocar, `objetos.${id}.no_tocar`), casa: null, zona: null };
  }
  for (const o of Object.values(T.objetos)) for (const a of o.agarres) if (a.con !== "mano" && (a.con === o.id || !T.objetos[a.con]?.herramienta)) mal(`objetos.${o.id}.agarres: «${a.con}» no es una herramienta de la mesa`);
  // fijos: lo que no se mueve y estorba
  if (d.fijos !== undefined && !Array.isArray(d.fijos)) mal("fijos debe ser una lista");
  for (const f of d.fijos ?? []) {
    if (!esObjeto(f)) mal("cada fijo debe ser un objeto");
    soloClaves(f, ["id", "en", "forma", "material", "recibe", "nota"], `fijos.${f.id}`);
    nuevo(f.id, "fijos");
    if (f.material !== undefined && !MATERIALES[/** @type {keyof typeof MATERIALES} */ (f.material)]) mal(`fijos.${f.id}.material «${f.material}» no está en la tabla`);
    T.fijos.push({ id: f.id, en: punto(f.en, `fijos.${f.id}.en`), forma: forma(f.forma, `fijos.${f.id}.forma`), material: f.material ?? null, recibe: recibe(f.recibe, `fijos.${f.id}`) });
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
  for (const [id, r] of [...Object.entries(T.objetos).map(([k, o]) => [k, o.recibe]), ...T.fijos.map((f) => [f.id, f.recibe])]) if (Array.isArray(r)) for (const q of r) if (!T.objetos[q]) mal(`${id}.recibe: «${q}» no está en objetos`);
  if (T.mesa) for (const r of T.inventario) if (r.casa[0] < T.mesa.x[0] || r.casa[0] > T.mesa.x[1] || r.casa[2] < T.mesa.z[0] || r.casa[2] > T.mesa.z[1]) mal(`inventario.${r.id}.casa está fuera de la mesa`);
  // encajes: dónde entra cada cosa
  if (d.encajes !== undefined && !Array.isArray(d.encajes)) mal("encajes debe ser una lista");
  for (const e of d.encajes ?? []) {
    const r = leerEncaje(e); nuevo(r.id, "encajes"); for (const i of r.recibe) if (!T.objetos[i]) mal(`encajes.${r.id}.recibe: «${i}» no está en objetos`);
    if (r.de !== null && !T.objetos[r.de] && !T.fijos.some((f) => f.id === r.de)) mal(`encajes.${r.id}.de: «${r.de}» no está en la mesa`);
    T.encajes.push(r);
  }
  // controles: lo que se agarra sin cargarlo
  if (d.controles !== undefined && !Array.isArray(d.controles)) mal("controles debe ser una lista");
  for (const c of d.controles ?? []) {
    if (!esObjeto(c)) mal("cada control debe ser un objeto");
    soloClaves(c, ["id", "tipo", "min", "max", "topes", "muescas", "friccion", "forzado", "seguro", "rosca", "nota", ...(c.tipo === "cuelga" ? ["masa_g", "medio_cm", "volumen_ml", "radio_cm", "hilo_cm", "fondo", "tubo"] : [])], `controles.${c.id}`);
    nuevo(c.id, "controles");
    if (!TIPOS_CONTROL.includes(c.tipo)) mal(`controles.${c.id}.tipo debe ser ${TIPOS_CONTROL.join(" | ")}`);
    if (c.tipo === "cuelga") {                        // cuelga de un hilo (kit/maitl-hilo.js): todo en cm
      if (!(fin(c.min) && fin(c.max) && c.min < c.max)) mal(`controles.${c.id}: lo que cuelga pide min y max en cm (min < max)`);
      for (const k of ["masa_g", "medio_cm"]) if (!(fin(c[k]) && c[k] > 0)) mal(`controles.${c.id}.${k} debe ser mayor que cero (llegó ${c[k]})`);
      for (const k of ["volumen_ml", "radio_cm", "hilo_cm"]) if (c[k] !== undefined && !(fin(c[k]) && c[k] > 0)) mal(`controles.${c.id}.${k} debe ser mayor que cero (llegó ${c[k]})`);
      if (c.tubo !== undefined) {
        const u = c.tubo || {}, r = c.radio_cm ?? c.medio_cm * 0.54; soloClaves(u, ["radio_cm", "boca_cm", "fondo_cm"], `controles.${c.id}.tubo`);
        if (!(fin(u.radio_cm) && u.radio_cm > r)) mal(`controles.${c.id}.tubo.radio_cm: lo que cuelga (${r} cm de radio) no cabe en ${u.radio_cm}`);
        if (!(fin(u.boca_cm) && u.boca_cm > (u.fondo_cm ?? 0)) || (u.fondo_cm !== undefined && !fin(u.fondo_cm))) mal(`controles.${c.id}.tubo pide boca_cm más arriba que fondo_cm`);
      }
      T.controles[c.id] = { id: c.id, tipo: c.tipo, min: c.min, max: c.max, masa_g: c.masa_g, medio_cm: c.medio_cm, volumen_ml: c.volumen_ml ?? null, radio_cm: c.radio_cm ?? null, hilo_cm: c.hilo_cm ?? null, fondo: c.fondo ?? null, tubo: c.tubo ?? null }; continue;
    }
    if (!(fin(c.friccion) && c.friccion >= 0 && c.friccion <= 1)) mal(`controles.${c.id}.friccion debe ir de 0 (gira libre) a 1 (se detiene al soltarlo); llegó ${c.friccion}`);
    const topes = c.topes ?? "duros";
    if (!TOPES.includes(topes)) mal(`controles.${c.id}.topes debe ser ${TOPES.join(" | ")}`);
    if (topes !== "sin" && !(fin(c.min) && fin(c.max) && c.min < c.max)) mal(`controles.${c.id}: con topes hacen falta min y max (min < max)`);
    const mu = c.muescas ?? null;
    if (mu !== null && !(esObjeto(mu) && ((fin(mu.cada) && mu.cada > 0) || (Array.isArray(mu.en) && mu.en.length > 0 && mu.en.every(fin))) && (mu.alcance === undefined || (fin(mu.alcance) && mu.alcance > 0)))) mal(`controles.${c.id}.muescas debe ser { cada: n } o { en: [valores] }, con alcance opcional mayor que cero`);
    if (c.forzado !== undefined && !(fin(c.forzado) && c.forzado > 0)) mal(`controles.${c.id}.forzado debe ser cuánto hay que empujar contra el tope para forzarlo, en las unidades del control (llegó ${c.forzado})`);
    T.controles[c.id] = { id: c.id, tipo: c.tipo, min: fin(c.min) ? c.min : null, max: fin(c.max) ? c.max : null, topes, muescas: mu, friccion: c.friccion, seguro: c.seguro ?? null, rosca: c.rosca ?? null, forzado: c.forzado ?? null };
  }
  return T;
}

/** @param {any} r recibe → acepta(obj); sin `recibe`, nada se deja ahí a propósito */
const aceptaDe = (r) => (r === null ? {} : { acepta: (/** @type {any} */ q) => r === true || r.includes(q.id) });

/** Lo que pide crearAgarre: los objetos en su casa, con forma y masa, y lo fijo como obstáculos.
 * @param {ReturnType<typeof leerTacto>} T @param {{ masa?: (id: string) => number }} [o] masa(id): gramos de lo que dice masa: "pieza" */
export function paraAgarre(T, { masa } = {}) {
  const objetos = Object.values(T.objetos).map((o) => {
    if (o.masa === "pieza" && typeof masa !== "function") mal(`«${o.id}» dice masa: "pieza" y la pieza no dio masa(id)`);
    const r = o.forma.tipo === "caja" ? Math.max(o.forma.ancho, o.forma.fondo) / 2 : solido({ id: o.id, forma: o.forma })?.r;
    return { id: o.id, x: o.casa[0], y: o.casa[1], z: o.casa[2], radio: r, forma: o.forma, material: o.material, sobre: "mesa", reposo: o.reposo, rumbo: o.rumbo, casa: o.casa, agarres: o.agarres, herramienta: o.herramienta, no_tocar: o.no_tocar, ...aceptaDe(o.recibe),
      ...(o.masa === "pieza" ? { masa: () => /** @type {(id: string) => number} */ (masa)(o.id) } : { masa_g: o.masa_g }) };
  });
  const obstaculos = T.fijos.map((f) => ({ id: f.id, x: f.en[0], y: f.en[1], z: f.en[2], forma: f.forma, material: f.material, ...aceptaDe(f.recibe) }));
  return { objetos, obstaculos, encajes: T.encajes, mesa: T.mesa, inventario: T.inventario.map((r) => r.id) };
}
