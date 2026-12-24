// Kit · Ollin · «¿Dónde estás?»: el alumno dice dónde está su laboratorio y la página calcula a qué temperatura hierve
// ahí el agua. Sin three. Todo se calcula en el aparato:
//   · la lista de ciudades y alcaldías viaja con la página (datos/lugares.json): no hace falta internet;
//   · «Usar mi ubicación» es opcional. Solo se lee la ALTITUD que da el aparato; latitud y longitud no se usan. Lo que da
//     la ubicación no se guarda (ni en el aparato) y nada se envía. Si el aparato no da la altitud, se pide la ciudad.
//   · 17 dic: la ciudad elegida en la lista (o la altitud escrita a mano) se recuerda SOLO en el aparato (kit/ajustes.js:
//     ciudad y altitud) y la próxima práctica empieza ahí. Nunca se manda a ningún lado.
// Uso:
//   const D = crearDonde(caja, { alCambiar: (a) => M.ambiente({ altitud_m: a.altitud_m, temperatura_C: a.temperatura_C }) });
//   D.valor() → { id, nombre, altitud_m, presion_kPa, ebullicion_C, temperatura_C, origen: "tabla" | "altitud" | "ubicacion" }
import { ALTITUD_MAX_M, ALTITUD_MIN_M, ambienteDeAltitud } from "./ambiente.js";
import { LUGAR_POR_OMISION, LUGARES, ambienteDeLugar, lugaresParaElegir } from "./lugares.js";
import * as ajustes from "../ajustes.js";

const GRUPOS = [["entidad", "Ciudad de México"], ["alcaldia", "Alcaldías de la Ciudad de México"], ["capital", "Capitales de los estados"], ["ciudad", "Otras ciudades"]];
export const TEXTOS = {
  titulo: "¿Dónde estás?", otra: "Otra altitud…", altitud: "Altitud (metros sobre el nivel del mar)", temperatura: "Temperatura del salón (°C)",
  ubicacion: "Usar mi ubicación", buscando: "Buscando la altitud…",
  privacidad: "Opcional. La altitud se calcula en tu aparato: tu ubicación no se guarda ni se envía.",
  sinAltitud: "Tu aparato no dio la altitud. Elige tu ciudad en la lista.",
  sinPermiso: "No se pudo leer tu ubicación. No pasa nada: elige tu ciudad en la lista.",
  fueraDeRango: `Escribe una altitud entre ${ALTITUD_MIN_M} y ${ALTITUD_MAX_M} m.`,
};
let serie = 0;

/**
 * @param {HTMLElement} caja
 * @param {{ alCambiar?: (a: any) => void, lugar?: string, temperatura_C?: number, conTemperatura?: boolean, geo?: any }} [op]
 */
export function crearDonde(caja, op = {}) {
  const { alCambiar, conTemperatura = true } = op;
  const doc = caja.ownerDocument, n = ++serie;
  const geo = op.geo !== undefined ? op.geo : (typeof navigator !== "undefined" && globalThis.isSecureContext !== false ? navigator.geolocation : null);
  /** @param {string} tag @param {Record<string, any>} [props] @param {(Node | string)[]} [hijos] */
  const h = (tag, props = {}, hijos = []) => { const e = doc.createElement(tag); for (const [k, v] of Object.entries(props)) { if (k === "class") e.className = v; else if (k === "text") e.textContent = v; else e.setAttribute(k, v); } for (const c of hijos) e.append(c); return e; };

  const lista = /** @type {HTMLSelectElement} */ (h("select", { id: `ollin-donde-${n}`, class: "ollin-donde__lista" }));
  const todos = lugaresParaElegir();
  for (const [tipo, nombre] of GRUPOS) {
    const g = /** @type {HTMLOptGroupElement} */ (h("optgroup", { label: nombre }));
    for (const l of todos) if (l.tipo === tipo) g.append(h("option", { value: l.id, text: `${l.nombre}${tipo === "capital" || tipo === "ciudad" ? `, ${l.estado}` : ""} · ${l.aproximada ? "≈ " : ""}${l.altitud_m} m` }));
    if (g.children.length) lista.append(g);
  }
  lista.append(h("option", { value: "otra", text: TEXTOS.otra }));
  const altitud = /** @type {HTMLInputElement} */ (h("input", { id: `ollin-altitud-${n}`, type: "number", inputmode: "numeric", min: String(ALTITUD_MIN_M), max: String(ALTITUD_MAX_M), step: "1", class: "ollin-donde__numero" }));
  const filaAlt = h("div", { class: "ollin-donde__fila", hidden: "" }, [h("label", { for: altitud.id, text: TEXTOS.altitud }), altitud]);
  const temp = /** @type {HTMLInputElement} */ (h("input", { id: `ollin-temp-${n}`, type: "number", inputmode: "decimal", min: "0", max: "45", step: "0.5", class: "ollin-donde__numero" }));
  const filaTemp = h("div", { class: "ollin-donde__fila" }, [h("label", { for: temp.id, text: TEXTOS.temperatura }), temp]);
  const boton = /** @type {HTMLButtonElement} */ (h("button", { type: "button", class: "ollin-donde__ubicacion", text: TEXTOS.ubicacion }));
  const lectura = h("p", { class: "ollin-donde__lectura", "aria-live": "polite" });
  const aviso = h("p", { class: "ollin-donde__aviso", "aria-live": "polite", hidden: "" });
  const privacidad = h("p", { class: "ollin-donde__privacidad", text: TEXTOS.privacidad });
  const raiz = h("div", { class: "ollin-donde" }, [h("label", { for: lista.id, class: "ollin-donde__titulo", text: TEXTOS.titulo }), lista, filaAlt, lectura]);
  if (conTemperatura) raiz.append(filaTemp);
  if (geo) raiz.append(boton, privacidad);
  raiz.append(aviso);
  caja.append(raiz);

  /** @type {{ id: string | null, nombre: string, altitud_m: number, presion_kPa: number, ebullicion_C: number, temperatura_C: number, origen: string }} */
  const v = { id: null, nombre: "", altitud_m: 0, presion_kPa: 0, ebullicion_C: 0, temperatura_C: op.temperatura_C ?? 22, origen: "tabla" };
  temp.value = String(v.temperatura_C);
  const avisar = (/** @type {string} */ t) => { aviso.textContent = t; aviso.hidden = !t; };
  function pintar() {
    const m = `${v.id && ambienteDeLugar(v.id).aproximada ? "unos " : ""}${v.altitud_m} m`;
    lectura.textContent = v.ebullicion_C > 99.5
      ? `A ${m} sobre el nivel del mar el aire empuja con ${v.presion_kPa.toFixed(1)} kPa: aquí el agua hierve a ${v.ebullicion_C.toFixed(1)} °C.`
      : `A ${m} sobre el nivel del mar el aire empuja menos (${v.presion_kPa.toFixed(1)} kPa): aquí el agua hierve a ${v.ebullicion_C.toFixed(1)} °C, no a 100.`;
    alCambiar?.({ ...v });
  }
  /** @param {string} id */
  function elegir(id) {
    const a = ambienteDeLugar(id);
    v.id = a.id; v.nombre = a.nombre; v.altitud_m = a.altitud_m; v.presion_kPa = a.presion_kPa; v.ebullicion_C = a.ebullicion_C; v.origen = "tabla";
    lista.value = id; filaAlt.hidden = true; avisar(""); pintar();
  }
  /** @param {number} m @param {string} [origen] @returns {boolean} */
  function ponerAltitud(m, origen = "altitud") {
    if (typeof m !== "number" || !(m - m === 0) || m < ALTITUD_MIN_M || m > ALTITUD_MAX_M) { avisar(TEXTOS.fueraDeRango); return false; }
    m = Math.round(m);
    const a = ambienteDeAltitud(m);
    v.id = null; v.nombre = origen === "ubicacion" ? "Mi ubicación" : "Otra altitud"; v.altitud_m = m; v.presion_kPa = a.presion_kPa; v.ebullicion_C = a.ebullicion_C; v.origen = origen;
    lista.value = "otra"; filaAlt.hidden = false; altitud.value = String(m); avisar(""); pintar();
    return true;
  }
  // lo que contesta el aparato: solo se mira coords.altitude (y su margen); el resto no se lee ni se conserva
  /** @param {any} pos */
  function conPosicion(pos) {
    boton.disabled = false; boton.textContent = TEXTOS.ubicacion;
    const alt = pos && pos.coords ? pos.coords.altitude : null, margen = pos && pos.coords ? pos.coords.altitudeAccuracy : null;
    if (typeof alt !== "number" || !(alt - alt === 0) || alt < ALTITUD_MIN_M || alt > ALTITUD_MAX_M || (typeof margen === "number" && margen > 150)) { avisar(TEXTOS.sinAltitud); return; }
    if (ponerAltitud(alt, "ubicacion")) avisar(`Tu aparato dice que estás a ${Math.round(alt)} m${typeof margen === "number" && margen > 0 ? ` (más o menos ${Math.round(margen)} m)` : ""}. Si no te parece, elige tu ciudad.`);
  }
  function sinPosicion() { boton.disabled = false; boton.textContent = TEXTOS.ubicacion; avisar(TEXTOS.sinPermiso); }
  function usarUbicacion() {
    if (!geo) { avisar(TEXTOS.sinAltitud); return; }
    boton.disabled = true; boton.textContent = TEXTOS.buscando; avisar("");
    try { geo.getCurrentPosition(conPosicion, sinPosicion, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }); } catch { sinPosicion(); }
  }

  // lo que el alumno elige se recuerda en el aparato (la ubicación no: solo la ciudad de la lista o la altitud escrita)
  const recordar = () => { if (v.origen === "tabla") ajustes.ponerVarios({ ciudad: v.id, altitud: null }); else if (v.origen === "altitud") ajustes.ponerVarios({ ciudad: null, altitud: v.altitud_m }); };
  lista.addEventListener("change", () => { if (lista.value === "otra") { filaAlt.hidden = false; altitud.value = String(v.altitud_m); altitud.focus(); ponerAltitud(v.altitud_m); } else elegir(lista.value); recordar(); });
  altitud.addEventListener("change", () => { ponerAltitud(altitud.value === "" ? NaN : Number(altitud.value)); recordar(); });
  temp.addEventListener("change", () => { const t = Number(temp.value); if (temp.value !== "" && t >= 0 && t <= 45) { v.temperatura_C = t; pintar(); } else temp.value = String(v.temperatura_C); });
  boton.addEventListener("click", usarUbicacion);
  const ciudad = ajustes.leer("ciudad"), alt = ajustes.leer("altitud");
  if (op.lugar) elegir(op.lugar);
  else if (ciudad && LUGARES.some((l) => l.id === ciudad)) elegir(ciudad);
  else if (alt !== null) ponerAltitud(alt);
  else elegir(LUGAR_POR_OMISION);

  return { elemento: raiz, valor: () => ({ ...v }), elegir, ponerAltitud, usarUbicacion, conPosicion, sinPosicion };
}
