// Kit · Amatl, el cuaderno del alumno (docs/amatl-tlamatini.md): dibujos, fotos del ocular, mediciones y hallazgos, con la
// colección de descubrimientos. Todo queda en ESTE aparato (IndexedDB «cv-amatl»): este archivo no usa red y no hay
// ningún campo para escribir, así que no pide nombre ni datos personales. Su hoja de estilos es cuaderno.css.
// Lo que el alumno explica con sus palabras llega de escribe.js, ya escrito, como tipo «palabras»; tampoco sale de aquí.
//
//   import { crearCuaderno } from "../kit/cuaderno.js";
//   import DATOS from "./balanza.json" with { type: "json" };      // trae id, nombre y "coleccion": [{ id, nombre, pista }]
//   const C = crearCuaderno({ datos: DATOS, boton: barra, aviso });
//     (también se puede escribir pieza, nombre o coleccion en la llamada: gana sobre el archivo; así siguen las páginas de antes)
//   await C.guardar({ tipo: "foto", titulo: "Cebolla a 40×", imagen: lienzo, alt: "Lo que se ve por el ocular", datos: [["Aumento", "400×"]] });
//   await C.guardar({ tipo: "medicion", titulo: "Masa de la piedra", datos: [["Masa", "43.4 g"]] });
//   await C.guardar({ tipo: "clasificacion", titulo: "Así clasifiqué a 6 seres vivos", imagen: lienzo, datos: [["Grupo 1", "nopal, helecho"], ["Lo decidí por (grupo 1)", "cómo se nutre"]] });
//   await C.hallazgo("nucleo", { imagen: lienzo });     // una sola vez; encontrarlo de nuevo no lo repite ni cambia su fecha
//   await C.red({ titulo: "Mi red", seres: [{ id: "alga", nombre: "Algas" }, …], flechas: [{ de: "alga", a: "acocil", trazo: "otro" }] });
//     hoja para dibujar quién se come a quién, de 2 a 14 seres (cuaderno-red.js). «flechas» es opcional: lo que ya unió en la pieza.
//     trazo: "aqui" (línea completa), "otro" (a rayas) o "duda" (de puntos). C.flechas(): las que lleva
//   C.dibujar({ titulo: "Mi célula" }) · C.abrir() · C.imprimir() · await C.paginas() · C.faltan: lo mal escrito en la colección (lo revisan las pruebas)
//
// guardar() y hallazgo() devuelven la página, o null si no se pudo (y lo dicen por `aviso`): nunca truenan por falta de espacio.
// centro: [x, y] (de 0 a 1, en la imagen) la recorta en cuadro alrededor de lo que se mira, sin franjas blancas; lado: qué parte del lado corto
//   toma (1, todo). Solo para fotos: en reglas, tablas y dibujos no se pone, porque recorta. Ej.: { imagen: lienzo, centro: [0.4, 0.6], lado: 0.5 }
// imagen: lienzo, <img> o ImageBitmap. Un lienzo WebGL se fotografía justo después de pintar, en el mismo cuadro.
// Páginas viejas: las que la célula y el paramecio dejaron en localStorage («cv-cuaderno») se copian aquí y allá siguen; solo se quitan de
// los dos lados cuando el alumno las borra. No se escribe en esa lista: la célula la recorta a 12.
import { vestir } from "./interfaz.js";
import { contexto2d } from "./lienzo-seguro.js";

export const VERSION = "1.6.0";                      // cada cambio de su forma de uso: docs/amatl-cambios.md
const VIEJO = "cv-cuaderno", TIENDA = "paginas";
export const TIPOS = { dibujo: "Dibujo", foto: "Foto", medicion: "Medición", clasificacion: "Clasificación", red: "Red", hallazgo: "Descubrimiento", palabras: "Con mis palabras" };
/** @typedef {{ id: string, pieza: string, nombre: string, tipo: string, titulo: string, fecha: number, imagen: Blob|string|null, alt: string, datos: string[][], hallazgo?: string }} Pagina */

// ---------------------------------------------------------------- el almacén
/** @type {Promise<IDBDatabase>|null} */
let base = null;
const abrirBase = () => (base ||= new Promise((ok, mal) => {
  const r = indexedDB.open("cv-amatl", 1);
  r.onupgradeneeded = () => r.result.createObjectStore(TIENDA, { keyPath: "id" });
  r.onsuccess = () => { r.result.onclose = () => { base = null; }; ok(r.result); };
  r.onerror = () => mal(r.error);
}));
// una transacción completa: se cumple cuando lo escrito ya quedó en el disco
/** @param {IDBTransactionMode} modo @param {(t: IDBObjectStore) => any} f @returns {Promise<any>} */
async function tx(modo, f) {
  let t;
  try { t = (await abrirBase()).transaction(TIENDA, modo); }
  catch { base = null; t = (await abrirBase()).transaction(TIENDA, modo); }      // Safari cierra la base al dejar la pestaña atrás
  return new Promise((ok, mal) => {
    let r = null;
    t.oncomplete = () => ok(r?.result); t.onabort = () => mal(t.error || new Error("no se guardó"));
    r = f(t.objectStore(TIENDA));
  });
}
// sin IndexedDB (navegador privado o bloqueado) el cuaderno vive en memoria, y la pantalla lo dice
/** @type {Map<string, Pagina>|null} */
let memoria = null;
async function conBase(f, g) {
  if (!memoria) { try { await abrirBase().catch(() => { base = null; return abrirBase(); }); } catch { base = null; memoria = new Map(); } }
  return memoria ? g(memoria) : f();
}
const todas = () => conBase(() => tx("readonly", (t) => t.getAll()), (m) => [...m.values()]);
const poner = (/** @type {Pagina[]} */ ps) => conBase(() => tx("readwrite", (t) => { for (const p of ps) t.put(p); }), (m) => { for (const p of ps) m.set(p.id, p); });

// ---------------------------------------------------------------- páginas viejas de «cv-cuaderno»
function leerViejas() {
  try { const l = JSON.parse(localStorage.getItem(VIEJO) || "[]"); return Array.isArray(l) ? l.filter((g) => g && typeof g === "object") : []; } catch { return []; }
}
const idVieja = (g) => `cv:${g.pieza}:${g.fecha}:${g.titulo}`;
/** @returns {Pagina} */
function deVieja(g) {
  const d = [];
  if (g.ahora != null) d.push(["Protoplasto", `${g.ahora} %`]);
  if (g.minimo != null) d.push(["Mínimo", `${g.minimo} %`]);
  if (Array.isArray(g.partes) && g.partes.length) d.push(["Partes que tocaste", g.partes.join(", ")]);
  if (g.plasmolisis != null) d.push(["Plasmólisis", g.plasmolisis ? "sí" : "todavía no"]);
  if (g.recuperada) d.push(["Le regresaste el agua", "sí"]);
  for (const [k, agua] of [["charco", "agua de charco"], ["diluida", "agua más diluida"], ["sal", "agua con sal"]])      // paramecio
    if (g.latidos?.[k] != null) d.push([`Latidos por minuto en ${agua} (simulados)`, String(g.latidos[k])]);
  if (g.comidas != null) d.push(["Vacuolas de alimento que formó", String(g.comidas)]);
  if (g.gotas != null) d.push(["Gotas", String(g.gotas)]);
  return { id: idVieja(g), pieza: String(g.pieza || ""), nombre: "", tipo: "foto", titulo: String(g.titulo || "Página"), fecha: +g.fecha || 0,
    imagen: typeof g.dibujo === "string" && g.dibujo.startsWith("data:image/") ? g.dibujo : null, alt: "Lo que veías por el ocular", datos: d };
}
/** @returns {Promise<Pagina[]>} la más nueva primero */
async function leerPaginas() {
  let ps = await todas();
  const hay = new Set(ps.map((p) => p.id)), nuevas = leerViejas().filter((g) => !hay.has(idVieja(g))).map(deVieja);
  if (nuevas.length) { try { await poner(nuevas); } catch { /* sin espacio: se ven igual y siguen en cv-cuaderno */ } ps = ps.concat(nuevas); }
  return ps.sort((a, b) => b.fecha - a.fecha);
}
async function borrarPagina(id) {
  const l = leerViejas(), quedan = l.filter((g) => idVieja(g) !== id);
  if (quedan.length < l.length) localStorage.setItem(VIEJO, JSON.stringify(quedan));      // primero aquí: si falla, no se borró nada; si se quedara, volvería a copiarse
  await conBase(() => tx("readwrite", (t) => t.delete(id)), (m) => m.delete(id));
}
async function vaciar() {
  await conBase(() => tx("readwrite", (t) => t.clear()), (m) => m.clear());
  try { for (const k of Object.keys(localStorage)) if (k === VIEJO || k.startsWith("cv-tlamatini:")) localStorage.removeItem(k); } catch { /* sin almacenamiento */ }      // y lo que predijo en cada pieza
  dispatchEvent(new Event("cv-amatl-vacio"));
}

// copia chica sobre papel blanco (lo transparente saldría negro): foto en JPEG; líneas y letras, más grande y en PNG
/** qué pedazo de una imagen de W × H se guarda: toda, o el cuadro alrededor de centro, sin salirse. @param {number} W @param {number} H @param {number[]} [centro] @param {number} [lado] */
export function recorte(W, H, centro, lado = 1) {
  if (!centro) return [0, 0, W, H];
  const l = Math.min(W, H) * Math.min(1, Math.max(0.05, lado)); return [Math.min(W - l, Math.max(0, centro[0] * W - l / 2)), Math.min(H - l, Math.max(0, centro[1] * H - l / 2)), l, l];
}
/** @param {any} f @param {boolean} [lineas] @param {{ centro?: number[], lado?: number }} [cuadro] */
function chica(f, lineas = false, { centro, lado } = {}) {
  const [x, y, w, h] = recorte(f.naturalWidth || f.width, f.naturalHeight || f.height, centro, lado);
  if (!w || !h) throw new Error("la imagen está vacía");
  const k = Math.min(1, (lineas ? 1800 : 1024) / Math.max(w, h)), c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
  const g = contexto2d(c); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(f, x, y, w, h, 0, 0, c.width, c.height);
  return c;
}
/** @param {any} f @param {boolean} [lineas] @param {{ centro?: number[], lado?: number }} [cuadro] @returns {Promise<Blob>} */
function aFoto(f, lineas = false, cuadro) {
  const c = chica(f, lineas, cuadro);
  return new Promise((ok, mal) => c.toBlob((b) => (b ? ok(b) : mal(new Error("no se pudo copiar la imagen"))), lineas ? "image/png" : "image/jpeg", 0.85));
}

/** @param {string} tag @param {string} [clase] @param {string} [texto] @returns {any} */
function el(tag, clase, texto) { const e = document.createElement(tag); if (clase) e.className = clase; if (texto != null) e.textContent = texto; return e; }
const fechaDe = (p) => (p.fecha ? new Date(p.fecha).toLocaleString("es-MX", { dateStyle: "medium", timeStyle: "short" }) : "sin fecha");

// ---------------------------------------------------------------- el cuaderno de una pieza
export function crearCuaderno({ datos, pieza = datos?.id, nombre = datos?.nombre ?? "", coleccion = datos?.coleccion ?? [], boton, aviso = () => {} } = /** @type {Record<string, any>} */ ({})) {
  if (!pieza) throw new Error("cuaderno: falta «pieza» (o «id» en su archivo de datos)");
  const faltan = coleccion.flatMap((c, i) => [...["id", "nombre", "pista"].filter((k) => !c[k]).map((k) => `colección ${c.id || i + 1}: falta ${k}`), ...(coleccion.findIndex((x) => x.id === c.id) < i ? [`colección ${c.id}: repetido`] : [])]);
  let dlg = null, om = null, urls = [], armado = null, quitarHoja = () => {}, trazos = [], tituloDibujo = "", ocupado = false;
  /** @type {ReturnType<typeof import("./cuaderno-red.js").crearRed>|null} */ let RED = null;
  const enRed = () => dlg.dataset.vista === "red";

  async function guardar({ tipo, titulo, imagen = null, centro, lado, alt = "", datos = [], hallazgo } = /** @type {Record<string, any>} */ ({})) {
    if (!TIPOS[tipo] || !titulo) throw new Error(`cuaderno: hace falta titulo y un tipo de ${Object.keys(TIPOS).join(", ")}`);
    try {
      const fecha = Date.now();
      /** @type {Pagina} */
      const p = { id: hallazgo ? `h:${pieza}:${hallazgo}` : `${fecha.toString(36)}-${Math.random().toString(36).slice(2, 8)}`, pieza, nombre, tipo, titulo, fecha,
        imagen: imagen ? await aFoto(imagen, tipo === "red", { centro, lado }) : null, alt: alt || titulo, datos: datos.map((x) => x.map(String)), ...(hallazgo ? { hallazgo } : {}) };
      await poner([p]);
      if (!/firefox/i.test(navigator.userAgent)) navigator.storage?.persist?.().catch(() => {});      // que un cel lleno no lo borre por su cuenta (Firefox abriría una pregunta)
      decir(memoria ? "Está en tu cuaderno, pero este navegador no deja guardar: se borra al cerrar la página." : "Guardado en tu cuaderno.");
      return p;
    } catch (err) {
      console.warn("cuaderno:", err);
      decir(/** @type {any} */ (err)?.name === "QuotaExceededError" ? "No cupo: el aparato está lleno. Borra una página y vuelve a guardar." : "No se pudo guardar esta página. Inténtalo otra vez.");
      return null;
    }
  }
  async function hallazgo(id, extra = {}) {
    const c = coleccion.find((x) => x.id === id);
    if (!c) throw new Error(`cuaderno: «${id}» no está en la colección de ${pieza}`);
    const f = extra.imagen;
    if (f && (f.naturalWidth || f.width)) extra = { ...extra, imagen: chica(f, false, extra), centro: undefined };      // ahora mismo: un lienzo 3D queda en blanco en cuanto el navegador lo pinta
    const h = `h:${pieza}:${id}`, ya = await conBase(() => tx("readonly", (t) => t.get(h)), (m) => m.get(h)).catch(() => null);
    return ya || guardar({ titulo: c.nombre, ...extra, tipo: "hallazgo", hallazgo: id });
  }
  function decir(t) {
    aviso(t);
    if (dlg) { const a = dlg.querySelector(".cv-amatl-aviso"); a.textContent = t; if (om) a.animate({ opacity: [0, 1] }, 250); }
  }

  // ---------- pantalla
  function crear() {
    dlg = el("dialog", "cv-amatl"); dlg.setAttribute("aria-labelledby", "cv-amatl-t");
    dlg.innerHTML = `
      <header><h2 id="cv-amatl-t" tabindex="-1">Mi cuaderno<small>Se guarda solo en este aparato: quien lo use lo ve.</small></h2>
        <button type="button" data-a="cerrar">Listo</button></header>
      <p class="cv-amatl-aviso" role="status"></p>
      <div class="cv-amatl-cuerpo" data-v="paginas"></div>
      <div class="cv-amatl-dibujo" data-v="dibujo"><p>No escribas tu nombre.</p>
        <canvas role="img" aria-label="Hoja para dibujar con el dedo, el lápiz o el mouse"></canvas></div>
      <div class="cv-amatl-red" data-v="red"></div>
      <div class="cv-amatl-fin" data-v="fin"><h3>Terminar clase</h3>
        <p>Deja el cuaderno vacío para quien use después este aparato. Lo que se borra no se puede recuperar.</p>
        <p><b>1.</b> Si quieres conservarlo, imprímelo o guárdalo como PDF.</p><button type="button" data-a="imprimir">Imprimir</button>
        <p><b>2.</b> Después, bórralo.</p><button type="button" class="peligro" data-a="vaciar" data-seguro="Sí, borrar todo el cuaderno">Dejar limpio</button></div>
      <footer data-v="paginas"><button type="button" data-a="dibujar">Dibujar</button><button type="button" data-a="imprimir">Imprimir</button>
        <button type="button" data-a="fin">Terminar clase</button></footer>
      <footer data-v="dibujo red"><button type="button" data-a="deshacer">Deshacer</button><button type="button" data-a="limpiar" data-seguro="¿Borrar todo?">Empezar de nuevo</button>
        <button type="button" data-a="volver">Volver</button><button type="button" class="principal" data-a="guardar-dibujo">Guardar</button></footer>
      <footer data-v="fin"><button type="button" data-a="volver">Volver</button></footer>`;
    dlg.addEventListener("click", clic);
    dlg.addEventListener("close", () => { desarmar(); soltarUrls(); quitarHoja(); if (om) delete om.dataset.hoja; });
    prepararLienzo(dlg.querySelector("canvas"));
    om = /** @type {HTMLElement|null} */ (document.querySelector("[data-om]"));      // solo si la pieza usa «Ojos y manos» (kit/ojos-y-manos.js) se viste como Menú y Ajustes
    if (om) { dlg.classList.add("om-hoja"); dlg.querySelectorAll("button").forEach(deVidrio); }
    (om || document.body).append(dlg);
  }
  /** El azul de «Guardar» y el rojo de borrar son una capa que se difumina sobre el vidrio. @param {HTMLButtonElement} b */
  function deVidrio(b) {
    b.classList.add("om-v"); if (!b.dataset.seguro && !b.classList.contains("principal")) return;
    b.classList.add("om-decide"); b.replaceChildren(el("i"), el("span", "", b.textContent));
  }
  const mostrarHoja = () => { if (!dlg.open) { vestir(dlg, om || undefined); dlg.showModal(); if (om) om.dataset.hoja = "cuaderno"; } };
  const ver = (v) => { desarmar(); dlg.dataset.vista = v; dlg.querySelector(".cv-amatl-aviso").textContent = ""; };
  /** Lo que se va se difumina antes de quitarse; sin «Ojos y manos» no espera nada. */
  const apagar = (xs = [...dlg.querySelectorAll("[data-v], .cv-amatl-aviso")].filter((x) => x.offsetParent)) => Promise.all(om ? xs.map((x) => x.animate({ opacity: 0 }, 140).finished.catch(() => {})) : []);
  const soltarUrls = () => { for (const u of urls.splice(0)) URL.revokeObjectURL(u); };
  /** Al pedir el segundo toque el botón no se encoge: si se encogiera, otro quedaría bajo el dedo. */
  function letrero(b, t, si) { const s = b.querySelector("span"); if (om) b.style.minWidth = si ? `${b.offsetWidth}px` : ""; (s || b).textContent = t; s?.animate({ opacity: [0, 1] }, 250); b.toggleAttribute("data-armado", si); }
  function desarmar() { if (armado) { letrero(armado.b, armado.texto, false); armado = null; } }

  async function clic(e) {
    const b = /** @type {HTMLElement} */ (e.target).closest("button");
    if (armado && armado.b !== b) desarmar();                          // tocar otra cosa cancela
    if (!b || ocupado) return;
    if (!b.dataset.a) { dlg.querySelector(".cv-amatl-aviso").textContent = ""; return; }   // los toques sobre la red los atiende cuaderno-red.js
    if (b.dataset.seguro && !armado) { armado = { b, texto: b.textContent }; letrero(b, b.dataset.seguro, true); return; }   // borrar pide dos toques
    if (!om) desarmar(); ocupado = true;                               // vestido, se desarma al terminar: antes se encogía mientras la página se iba
    try { await ACCIONES[b.dataset.a](b); }
    catch (err) { console.warn("cuaderno:", err); decir("No se pudo hacer. Inténtalo otra vez."); }
    finally { ocupado = false; desarmar(); }
  }
  const ACCIONES = {
    cerrar: () => dlg.close(),
    volver: () => mostrar(),
    imprimir: () => imprimir(),
    dibujar: async () => { await apagar(); dibujar(); },
    fin: async () => { await apagar(); ver("fin"); dlg.querySelector(".cv-amatl-fin button").focus(); },
    vaciar: async () => { await vaciar(); trazos = []; RED?.limpiar(); await mostrar(); decir("El cuaderno quedó limpio."); },
    borrar: async (b) => { await borrarPagina(b.dataset.id); const t = b.closest("article"); await apagar([t]); if (om) t.style.opacity = "0"; await mostrar(); decir("Página borrada."); },
    deshacer: () => { if (enRed()) return RED?.deshacer(); trazos.pop(); pintarDibujo(); },
    limpiar: () => { if (enRed()) return RED?.limpiar(); trazos = []; pintarDibujo(); },
    "guardar-dibujo": async () => {
      if (enRed() && RED) {
        if (!RED.flechas().length) { decir("Tu red no tiene flechas: une a dos seres vivos primero."); return; }
        if (await guardar({ tipo: "red", titulo: tituloDibujo, imagen: RED.imagen(), alt: RED.alt(), datos: RED.datos() })) { await mostrar(); decir("Guardado en tu cuaderno."); }
        return;
      }
      if (!trazos.length) { decir("Tu hoja está en blanco: dibuja algo primero."); return; }
      if (await guardar({ tipo: "dibujo", titulo: tituloDibujo, imagen: dlg.querySelector("canvas"), alt: `Dibujo: ${tituloDibujo}` })) { trazos = []; await mostrar(); decir("Guardado en tu cuaderno."); }
    },
  };

  function tarjeta(p, misUrls, borrable) {
    const a = el("article", "cv-amatl-pagina"); a.dataset.tipo = p.tipo;
    if (p.imagen) {
      const i = el("img"); i.alt = p.alt;
      if (typeof p.imagen === "string") i.src = p.imagen; else { i.src = URL.createObjectURL(p.imagen); misUrls.push(i.src); }
      a.append(i);
    }
    const t = el("div"); t.append(el("h4", "", p.titulo), el("p", "cv-amatl-pie", [TIPOS[p.tipo], p.nombre, fechaDe(p)].filter(Boolean).join(" · ")));
    if (p.datos.length) { const dl = el("dl"); for (const [k, v] of p.datos) { const d = el("div"); d.append(el("dt", "", k), el("dd", "", v)); dl.append(d); } t.append(dl); }
    if (borrable) { const b = el("button", "peligro", "Borrar"); b.type = "button"; b.dataset.a = "borrar"; b.dataset.id = p.id; b.dataset.seguro = "¿Borrar? Toca otra vez"; b.setAttribute("aria-description", p.titulo); if (om) deVidrio(b); t.append(b); }
    a.append(t);
    return a;
  }
  // lo encontrado (también en otras piezas) y, con su pista, lo que esta pieza deja encontrar
  function descubrimientos(ps, conPistas) {
    const hechos = ps.filter((p) => p.hallazgo), ul = el("ul", "cv-amatl-coleccion");
    for (const p of hechos) { const li = el("li", "", `✓ ${p.titulo}`); li.dataset.hallado = "si"; li.append(el("small", "", [p.nombre, fechaDe(p)].filter(Boolean).join(" · "))); ul.append(li); }
    if (conPistas) for (const c of coleccion) if (!hechos.some((p) => p.id === `h:${pieza}:${c.id}`)) { const li = el("li", "", "Por descubrir"); li.append(el("small", "", c.pista)); ul.append(li); }
    return ul.children.length ? [el("h3", "", "Descubrimientos"), ul] : [];
  }
  async function mostrar() {
    if (!dlg) crear();
    if (dlg.open && dlg.dataset.vista !== "paginas") await apagar();
    ver("paginas");
    mostrarHoja();
    const cuerpo = dlg.querySelector(".cv-amatl-cuerpo"), primera = !cuerpo.childElementCount;
    let ps;
    try { ps = await leerPaginas(); } catch (err) { console.warn("cuaderno:", err); decir("No se pudo leer el cuaderno. Cierra y vuelve a abrirlo."); return; }
    soltarUrls();
    cuerpo.replaceChildren(...descubrimientos(ps, true), el("h3", "", "Páginas"),
      ...(ps.length ? ps.map((p) => tarjeta(p, urls, true)) : [el("p", "", "Todavía no guardas ninguna página.")]));
    if (om && primera) cuerpo.animate({ opacity: [0, 1] }, 250);      // las páginas llegan cuando la hoja ya viene subiendo
    if (memoria) decir("Este navegador no deja guardar: lo nuevo se borra al cerrar la página.");
    dlg.querySelector("h2").focus({ preventScroll: true });
  }

  // ---------- dibujo: un lápiz; los trazos van en fracción de la hoja para no deformarse al girar el cel
  function prepararLienzo(c) {
    let dedo = null;
    const punto = (e) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
    c.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });   // sin esto Chrome toma el trazo por un deslizamiento y se come el toque siguiente (~1 s)
    c.addEventListener("pointerdown", (e) => { if (dedo !== null) return; dedo = e.pointerId; c.setPointerCapture(dedo); dlg.querySelector(".cv-amatl-aviso").textContent = ""; trazos.push([punto(e)]); pintarDibujo(); });
    c.addEventListener("pointermove", (e) => { if (e.pointerId !== dedo || !trazos.length) return; trazos[trazos.length - 1].push(punto(e)); pintarDibujo(); });
    for (const t of ["pointerup", "pointercancel"]) c.addEventListener(t, (e) => { if (e.pointerId === dedo) dedo = null; });
    new ResizeObserver(() => pintarDibujo()).observe(c);
  }
  function pintarDibujo() {
    const c = dlg.querySelector("canvas"), W = Math.round(c.clientWidth * Math.min(2, devicePixelRatio || 1));
    if (!W) return;
    if (c.width !== W) { c.width = W; c.height = Math.round(W * 0.75); }
    const g = contexto2d(c);
    g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
    g.strokeStyle = getComputedStyle(dlg).getPropertyValue("--am-lapiz").trim() || "#000"; g.lineWidth = c.width / 130; g.lineCap = g.lineJoin = "round";
    for (const t of trazos) { g.beginPath(); g.moveTo(t[0][0] * c.width, t[0][1] * c.height); for (const [x, y] of t) g.lineTo(x * c.width, y * c.height); g.stroke(); }
  }
  function dibujar({ titulo = "Mi dibujo" } = {}) {
    if (!dlg) crear();
    tituloDibujo = titulo; ver("dibujo");
    mostrarHoja();
    pintarDibujo();
  }
  // la hoja de la red: solo se carga la primera vez que se pide
  async function red({ titulo = "Mi red", seres, flechas } = /** @type {Record<string, any>} */ ({})) {
    if (!dlg) crear();
    RED ||= (await import("./cuaderno-red.js")).crearRed(dlg.querySelector(".cv-amatl-red"));
    RED.poner(seres, flechas); tituloDibujo = titulo; ver("red");
    mostrarHoja();
  }

  // ---------- imprimir: una hoja aparte, hija de <body>; el CSS esconde todo lo demás solo mientras se imprime
  async function imprimir() {
    if (typeof window.print !== "function") { decir("Este navegador no imprime. Abre la página en Chrome o Safari."); return; }
    const ps = await leerPaginas(), suyas = [], hoja = el("div", "cv-amatl-hoja"), raiz = document.documentElement;
    hoja.append(el("h1", "", "Mi cuaderno"), ...descubrimientos(ps, false), el("h3", "", "Páginas"), ...(ps.length ? ps.map((p) => tarjeta(p, suyas, false)) : [el("p", "", "El cuaderno está vacío.")]));
    quitarHoja();
    document.body.append(hoja);
    await Promise.all([...hoja.querySelectorAll("img")].map((i) => i.decode().catch(() => {})));
    raiz.dataset.cvImprime = "cuaderno";
    quitarHoja = () => { hoja.remove(); delete raiz.dataset.cvImprime; for (const u of suyas.splice(0)) URL.revokeObjectURL(u); };
    window.addEventListener("afterprint", quitarHoja, { once: true });      // si el cel no lo manda, se quita al cerrar el cuaderno
    window.print();
  }

  if (boton) { const b = el("button", "cv-amatl-boton", "Mi cuaderno"); b.type = "button"; b.setAttribute("aria-haspopup", "dialog"); b.addEventListener("click", () => mostrar()); boton.append(vestir(b, boton)); }
  return { guardar, hallazgo, dibujar, red, flechas: () => RED?.flechas() ?? [], abrir: mostrar, imprimir, paginas: leerPaginas, faltan, version: VERSION };
}
