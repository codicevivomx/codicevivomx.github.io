// Kit · la pantalla de Ajustes (diseño: docs/ajustes.md; boceto: biblioteca/ajustes-boceto.html). Un solo lugar para
// todo lo que el aparato recuerda; el almacén es kit/ajustes.js (de A): aquí solo se dibuja y se escribe en él.
// No toca codice.css: trae su propia hoja (ajustes-pantalla.css). Lo visual llega a <html> con ajustes.reflejarEnPagina()
// de A (data-letra-grande, data-alto-contraste, data-movimiento-reducido, data-modo-clase = si | no; data-colores =
// normal | rojo-verde | azul-amarillo);
// las piezas que prefieran JS usan ajustes.alCambiar.
//
//   import { crearAjustes } from "../kit/ajustes-pantalla.js";
//   const A = crearAjustes({ boton: document.querySelector("#barra") });   // pone el botón «⚙ Ajustes» ahí
//   A.abrir("laboratorio") · A.cerrar() · A.quitar()
//   Tecla «,» abre, Esc cierra; ?ajustes (o ?ajustes=ver|mano|laboratorio|clase) abre al cargar; ?autor muestra los vetos.
//
// Decisiones de Gato (17 dic): «Forzar calidad» va en Avanzadas; la ciudad se recuerda solo en el aparato (se guarda la
// altitud; la ubicación nunca); los estilos de mano viven aquí; «Preparar para proyector» quita la mano. Desde el
// 17 dic (A, dca6999 y 93d93d9) «Preparar para proyector» y «modo clase» son un solo ajuste (modoClase): él quita la mano.
// Cada renglón sale solo si su clave existe en ajustes.ESQUEMA.
import * as ajustes from "./ajustes.js";

const TXT = {
  titulo: "Ajustes", sub: "De este aparato · nada sale de aquí", listo: "Listo", restablecer: "Restablecer todo",
  preparar: "Preparar para proyector", deshacer: "Deshacer «Preparar para proyector»",
  grupos: { ver: "Ver", mano: "Mano y sonido", laboratorio: "Laboratorio", clase: "Clase" },
  avanzadas: "Opciones avanzadas", probar: "Probar sonido",
  privacidad: "Se recuerda la ciudad que elegiste, solo en este aparato. Tu ubicación no se guarda ni se envía.",
  ubicacion: "Usar mi ubicación", buscando: "Buscando la altitud…", sinAltitud: "Tu aparato no dio la altitud: elige tu ciudad.",
  vetos: (n) => `Sala de vetos (autor) · ${n} vetado${n === 1 ? "" : "s"}`,
};
const eligeMano = () => document.documentElement.dataset.manos === "elige";
const ESTILOS_MANO = { suave: "Suave", cristal: "Cristal", holograma: "Holograma" };
// la lista de §2 de docs/ajustes.md, en el orden en que se ve; cada renglón solo sale si su clave existe en el almacén
const RENGLONES = [
  { g: "ver", k: "letraGrande", nombre: "Letra", tipo: "si-no", si: "Grande", no: "Normal" },
  { g: "ver", k: "altoContraste", nombre: "Contraste", tipo: "si-no", si: "Alto", no: "Normal" },
  { g: "ver", k: "colores", nombre: "Colores", tipo: "lista", textos: { normal: "Normal", "rojo-verde": "Rojo y verde se confunden", "azul-amarillo": "Azul y amarillo se confunden" },
    nota: "Cada estado lleva además su forma (✓ ✕ ⚠ ●)." },
  { g: "ver", k: "reducirMovimiento", nombre: "Movimiento", tipo: "lista", textos: { auto: "Como mi aparato", si: "Reducido", no: "Completo" },
    nota: "Reducido: disolvencias en vez de vuelos. La física no cambia." },
  // la pieza que deja elegir pone data-manos en <html>; donde manda la azul, el estilo de la holograma no cambia nada y no sale
  { g: "mano", k: "mano", nombre: "Mano", tipo: "lista", textos: { personaje: "Azul", holograma: "Holograma" }, cuando: () => eligeMano() },
  { g: "mano", k: "estiloMano", nombre: "Estilo de mano", tipo: "lista", textos: ESTILOS_MANO, cuando: () => !eligeMano() || ajustes.leer("mano") === "holograma" },
  { g: "mano", k: "volumen", nombre: "Volumen", tipo: "volumen" },
  { g: "mano", k: "sonidosVetados", nombre: "Vetos", tipo: "vetos", soloAutor: true },
  { g: "laboratorio", k: "ciudad", nombre: "¿Dónde estás?", tipo: "lugar" },
  { g: "laboratorio", k: "calidad", nombre: "Calidad", tipo: "lista", avanzada: true, textos: { auto: "Automática", ligera: "Ligera", media: "Media", alta: "Alta", deluxe: "Deluxe" },
    nota: "Automática: la pieza baja lo que se ve si el aparato no puede, nunca lo que se hace. Forzar un nivel lo deja quieto." },
  { g: "clase", k: "modoClase", nombre: "Modo clase", tipo: "si-no", si: "Encendido", no: "Apagado",
    nota: "Pantalla completa, letra de proyector y sin la mano en pantalla; flechas, Re Pág/Av Pág o control de presentaciones." },
];
const existe = (k) => !!ajustes.ESQUEMA[k];
const acepta = (k, v) => existe(k) && ajustes.ESQUEMA[k].valida(v);
/** @returns {any[]} */
const valoresDe = (r) => (r.textos ? Object.keys(r.textos).filter((v) => acepta(r.k, v)) : r.tipo === "si-no" ? [true, false] : []);

// ---------- lo visual llega a <html> (las piezas y codice.css, cuando Gato lo apruebe, responden a esto) ----------
const reflejadas = new WeakSet();
export function aplicarAlDocumento(raiz = document.documentElement) {
  if (reflejadas.has(raiz)) return;
  reflejadas.add(raiz); ajustes.reflejarEnPagina(raiz);   // A lo mantiene al día (cambios aquí, en otra pestaña y del sistema)
}

// lugares: la tabla de Ollin si está (sin internet); si no, una lista corta para que la pantalla no se quede vacía
async function cargarLugares() {
  try {
    const m = await import("./ollin/lugares.js");
    return m.lugaresParaElegir().map((l) => ({ id: l.id, nombre: l.nombre + (l.estado && l.tipo !== "alcaldia" ? ", " + l.estado : ""), altitud: l.altitud_m, grupo: l.tipo }));
  } catch {
    return [["cdmx", "Ciudad de México", 2240], ["toluca", "Toluca", 2660], ["puebla", "Puebla", 2135], ["guadalajara", "Guadalajara", 1566],
      ["monterrey", "Monterrey", 540], ["merida", "Mérida", 9], ["veracruz", "Veracruz", 10]].map(([id, nombre, altitud]) => ({ id, nombre, altitud }));
  }
}

let serie = 0;
/**
 * @param {{ boton?: HTMLElement | null, autor?: boolean, alSonar?: () => void }} [op]
 *   boton: dónde poner el botón «⚙ Ajustes» (si no, solo por tecla, enlace o A.abrir()); alSonar: toca un sonido de prueba
 */
export function crearAjustes(op = {}) {
  const q = new URLSearchParams(location.search);
  const autor = op.autor ?? q.has("autor");
  const id = "cv-ajustes-" + ++serie;
  aplicarAlDocumento();
  let lugares = [], antesDeProyector = null, grupoCel = "ver", devolverFoco = null;
  cargarLugares().then((l) => { lugares = l; pintar(); });

  // botón fijo, siempre en el mismo lugar de la barra de la pieza
  const boton = document.createElement("button");
  boton.type = "button"; boton.className = "cv-aj-boton"; boton.setAttribute("aria-haspopup", "dialog"); boton.setAttribute("aria-controls", id);
  boton.innerHTML = `<span aria-hidden="true">⚙</span> ${TXT.titulo}`;
  boton.addEventListener("click", () => abrir());
  op.boton?.append(boton);

  const velo = document.createElement("div"); velo.className = "cv-aj-velo"; velo.hidden = true;
  const panel = document.createElement("section");
  panel.className = "cv-aj"; panel.id = id; panel.hidden = true;
  panel.setAttribute("role", "dialog"); panel.setAttribute("aria-modal", "true"); panel.setAttribute("aria-labelledby", id + "-t");
  panel.innerHTML = `
    <div class="cv-aj-asa" aria-hidden="true"></div>
    <header class="cv-aj-cabeza"><h2 id="${id}-t">${TXT.titulo}<small>${TXT.sub}</small></h2><button type="button" class="cv-aj-listo">${TXT.listo}</button></header>
    <div class="cv-aj-cuerpo">
      <button type="button" class="cv-aj-preparar" aria-pressed="false"></button>
      <div class="cv-aj-pestanas" role="tablist">${["ver", "mano", "laboratorio"].map((g) => `<button type="button" role="tab" data-g="${g}">${TXT.grupos[g]}</button>`).join("")}</div>
      <div class="cv-aj-lista"></div>
    </div>
    <footer class="cv-aj-pie"><button type="button" class="cv-aj-restablecer">${TXT.restablecer}</button></footer>`;
  document.body.append(velo, panel);
  const lista = /** @type {HTMLElement} */ (panel.querySelector(".cv-aj-lista"));

  function renglon(r) {
    const v = ajustes.leer(r.k);
    let valor = "", control = "";
    if (r.tipo === "si-no") {
      valor = v ? r.si : r.no;
      control = `<div class="cv-aj-seg" role="group" aria-label="${r.nombre}">${[false, true].map((x) => `<button type="button" data-v="${x}" aria-pressed="${v === x}">${x ? r.si : r.no}</button>`).join("")}</div>`;
    } else if (r.tipo === "lista") {
      valor = r.textos[v] ?? String(v);
      control = `<div class="cv-aj-seg" role="group" aria-label="${r.nombre}">${valoresDe(r).map((x) => `<button type="button" data-v="${x}" aria-pressed="${v === x}">${r.textos[x]}</button>`).join("")}</div>`;
    } else if (r.tipo === "volumen") {
      valor = v === 0 ? "Sin sonido" : Math.round(v * 100) + " %";
      control = `<input type="range" min="0" max="1" step="0.05" value="${v}" aria-label="Volumen" data-vol>${op.alSonar ? `<button type="button" class="cv-aj-chico" data-probar>${TXT.probar}</button>` : ""}`;
    } else if (r.tipo === "lugar") {
      const alt = ajustes.leer("altitud"), l = v === null ? null : lugares.find((x) => x.id === v), otra = v === null && alt !== null;
      valor = l ? `${l.nombre} · ${l.altitud} m` : otra ? `${alt} m` : "El de cada práctica";
      control = `<select aria-label="Ciudad o alcaldía"><option value="">El de cada práctica</option>${lugares.map((x) => `<option value="${x.id}"${x.id === v ? " selected" : ""}>${x.nombre} (${x.altitud} m)</option>`).join("")}<option value="otra"${otra ? " selected" : ""}>Otra altitud…</option></select>
        <label class="cv-aj-otra"${otra ? "" : " hidden"}>Altitud (metros sobre el nivel del mar) <input type="number" inputmode="numeric" min="-100" max="5000" step="1" value="${alt ?? ""}" data-altitud></label>
        <button type="button" class="cv-aj-chico" data-ubicacion>${TXT.ubicacion}</button><p class="cv-aj-nota">${TXT.privacidad}</p>`;
    } else if (r.tipo === "vetos") {
      valor = TXT.vetos(v.length);
      control = `<p class="cv-aj-nota">Oír lo que eligió el motor y vetar lo que suene mal. Solo Gato.</p><a class="cv-aj-chico" href="${new URL("../sala-sonidos/", import.meta.url)}">Abrir la sala</a>`;
    }
    return `<div class="cv-aj-ajuste" data-k="${r.k}">
      <button type="button" class="cv-aj-renglon" aria-expanded="false"><span class="cv-aj-nombre">${r.nombre}</span><span class="cv-aj-valor">${valor}</span></button>
      <div class="cv-aj-opciones">${control}${r.nota ? `<p class="cv-aj-nota">${r.nota}</p>` : ""}</div></div>`;
  }
  function pintar() {
    const abiertos = new Set([...lista.querySelectorAll(".cv-aj-ajuste.abierto")].map((e) => /** @type {HTMLElement} */ (e).dataset.k));
    const foco = /** @type {HTMLElement|null|undefined} */ (document.activeElement?.closest?.(".cv-aj-ajuste"))?.dataset.k;
    lista.innerHTML = Object.keys(TXT.grupos).map((g) => {
      const rs = RENGLONES.filter((r) => r.g === g && existe(r.k) && (!r.soloAutor || autor) && (!r.cuando || r.cuando()));
      const normales = rs.filter((r) => !r.avanzada), avanz = rs.filter((r) => r.avanzada);
      if (!rs.length) return "";
      return `<div class="cv-aj-grupo" data-g="${g}"><h3>${TXT.grupos[g]}</h3>${normales.map(renglon).join("")}
        ${avanz.length ? `<details class="cv-aj-avanzadas"${avanz.some((r) => abiertos.has(r.k)) ? " open" : ""}><summary>${TXT.avanzadas}</summary>${avanz.map(renglon).join("")}</details>` : ""}</div>`;
    }).join("");
    for (const k of abiertos) abrirRenglon(k);
    for (const t of /** @type {NodeListOf<HTMLElement>} */ (panel.querySelectorAll(".cv-aj-pestanas button"))) t.setAttribute("aria-selected", String(t.dataset.g === grupoCel));
    lista.dataset.g = grupoCel;
    const p = panel.querySelector(".cv-aj-preparar");
    p.textContent = antesDeProyector ? TXT.deshacer : TXT.preparar; p.setAttribute("aria-pressed", String(!!antesDeProyector));
    if (foco) /** @type {HTMLElement|null} */ (lista.querySelector(`.cv-aj-ajuste[data-k="${foco}"] .cv-aj-renglon`))?.focus({ preventScroll: true });
  }
  function abrirRenglon(k, si = true) {
    const c = lista.querySelector(`.cv-aj-ajuste[data-k="${k}"]`); if (!c) return;
    c.classList.toggle("abierto", si); c.querySelector(".cv-aj-renglon").setAttribute("aria-expanded", String(si));
  }
  const renglonDe = (k) => RENGLONES.find((r) => r.k === k);

  // ---------- eventos ----------
  lista.addEventListener("click", (e) => {
    const t = /** @type {HTMLElement} */ (e.target);
    const caja = /** @type {HTMLElement|null} */ (t.closest(".cv-aj-ajuste")); if (!caja) return;
    const k = caja.dataset.k;
    if (t.closest(".cv-aj-renglon")) return abrirRenglon(k, !caja.classList.contains("abierto"));
    const b = /** @type {HTMLElement|null} */ (t.closest(".cv-aj-seg button"));
    if (b) { const v = b.dataset.v; ajustes.poner(k, v === "true" ? true : v === "false" ? false : v); return; }
    if (t.matches("[data-probar]")) return op.alSonar?.();
    if (t.matches("[data-ubicacion]")) return ubicacion(t);
  });
  lista.addEventListener("change", (e) => {
    const t = /** @type {HTMLInputElement} */ (e.target);
    if (t.matches("select")) {
      if (t.value === "otra") { /** @type {HTMLElement} */ (t.parentElement.querySelector(".cv-aj-otra")).hidden = false; /** @type {HTMLElement} */ (t.parentElement.querySelector("[data-altitud]")).focus(); return; }
      ajustes.ponerVarios({ ciudad: t.value === "" ? null : t.value, altitud: null });   // la ciudad manda; la altitud a mano se borra
    }
    if (t.matches("[data-altitud]") && t.value !== "") ajustes.ponerVarios({ ciudad: null, altitud: Math.round(+t.value) });
  });
  lista.addEventListener("input", (e) => { const t = /** @type {HTMLInputElement} */ (e.target); if (t.matches("[data-vol]")) ajustes.poner("volumen", +t.value); });
  function ubicacion(b) {
    if (!navigator.geolocation) { b.textContent = TXT.sinAltitud; return; }
    b.textContent = TXT.buscando;
    navigator.geolocation.getCurrentPosition((p) => {
      const h = p.coords.altitude;   // solo la altitud; latitud y longitud no se leen ni se guardan
      if (h == null || !lugares.length) { b.textContent = TXT.sinAltitud; return; }
      const cerca = lugares.reduce((a, x) => (Math.abs(x.altitud - h) < Math.abs(a.altitud - h) ? x : a));
      ajustes.ponerVarios({ ciudad: cerca.id, altitud: null });   // se guarda la ciudad elegida, nunca la ubicación
    }, () => { b.textContent = TXT.sinAltitud; }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 600000 });
  }
  for (const t of /** @type {NodeListOf<HTMLElement>} */ (panel.querySelectorAll(".cv-aj-pestanas button"))) t.addEventListener("click", () => { grupoCel = t.dataset.g; pintar(); });
  panel.querySelector(".cv-aj-preparar").addEventListener("click", () => {
    if (antesDeProyector) { ajustes.ponerVarios(antesDeProyector); antesDeProyector = null; }
    else {
      const paquete = { modoClase: true, letraGrande: true, altoContraste: true };   // modoClase también quita la mano
      antesDeProyector = Object.fromEntries(Object.keys(paquete).map((k) => [k, ajustes.leer(k)]));
      ajustes.ponerVarios(paquete);
    }
    pintar();
  });
  panel.querySelector(".cv-aj-restablecer").addEventListener("click", () => { antesDeProyector = null; ajustes.restablecer(); });
  panel.querySelector(".cv-aj-listo").addEventListener("click", () => cerrar());
  velo.addEventListener("click", () => cerrar());
  const quitarOyente = ajustes.alCambiar(() => { if (!panel.hidden) pintar(); });

  function teclas(e) {
    const abierto = !panel.hidden;
    if (!abierto) {
      if (e.key === "," && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "") && !/** @type {HTMLElement|null} */ (document.activeElement)?.isContentEditable) { e.preventDefault(); abrir(); }
      return;
    }
    if (e.key === "Escape") { e.preventDefault(); cerrar(); return; }
    // con teclado o control de presentaciones: ↑↓ (Re Pág/Av Pág) por renglón, ←→ cambia el valor del renglón con foco
    const visibles = [.../** @type {NodeListOf<HTMLElement>} */ (panel.querySelectorAll(".cv-aj-preparar, .cv-aj-renglon, .cv-aj-listo, .cv-aj-restablecer"))].filter((x) => (x.checkVisibility ? x.checkVisibility() : !!x.offsetParent));
    const i = visibles.indexOf(/** @type {HTMLElement} */ (document.activeElement));
    if (["ArrowDown", "PageDown", "ArrowUp", "PageUp"].includes(e.key) && !/^(INPUT|SELECT)$/.test(document.activeElement?.tagName || "")) {
      e.preventDefault(); const d = e.key === "ArrowDown" || e.key === "PageDown" ? 1 : -1;
      const s = visibles[(i + d + visibles.length) % visibles.length]; s?.focus(); s?.scrollIntoView({ block: "nearest" });
    }
    if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && document.activeElement?.classList.contains("cv-aj-renglon")) {
      const r = renglonDe(/** @type {HTMLElement} */ (document.activeElement.closest(".cv-aj-ajuste")).dataset.k), vs = r && valoresDe(r);
      if (!vs?.length) return;
      e.preventDefault(); const j = vs.indexOf(ajustes.leer(r.k));
      ajustes.poner(r.k, vs[(j + (e.key === "ArrowRight" ? 1 : -1) + vs.length) % vs.length]);
    }
  }
  document.addEventListener("keydown", teclas);

  function abrir(grupo) {
    if (grupo && TXT.grupos[grupo]) grupoCel = grupo === "clase" ? "ver" : grupo;
    devolverFoco = document.activeElement;
    pintar(); velo.hidden = false; panel.hidden = false;
    if (grupo === "mano") abrirRenglon("volumen");             // callar la pieza: un toque y deslizar
    requestAnimationFrame(() => panel.classList.add("abierto"));
    const objetivo = grupo && lista.querySelector(`.cv-aj-grupo[data-g="${grupo}"] .cv-aj-renglon`);
    /** @type {HTMLElement|null} */ (objetivo || panel.querySelector(".cv-aj-renglon"))?.focus({ preventScroll: true });
    objetivo?.scrollIntoView({ block: "nearest" });
    panel.dispatchEvent(new CustomEvent("cv-ajustes-abierto", { bubbles: true }));   // la pieza pausa (Ollin quieto, sonido callado)
  }
  function cerrar() {
    if (panel.hidden) return;
    panel.classList.remove("abierto"); velo.hidden = true;
    setTimeout(() => { if (!panel.classList.contains("abierto")) panel.hidden = true; }, ajustes.movimientoReducido() ? 0 : 220);
    (devolverFoco instanceof HTMLElement ? devolverFoco : boton).focus?.({ preventScroll: true });
    panel.dispatchEvent(new CustomEvent("cv-ajustes-cerrado", { bubbles: true }));
  }
  function quitar() { quitarOyente(); document.removeEventListener("keydown", teclas); boton.remove(); velo.remove(); panel.remove(); }
  if (q.has("ajustes")) abrir(q.get("ajustes") || undefined);
  return { abrir, cerrar, quitar, panel, boton };
}
