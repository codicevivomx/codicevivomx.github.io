/* global P */
// Unidad «Lo vivo de cerca»: un recorrido que conecta lo que ya existe (docs/unidad-lo-vivo-de-cerca.md).
// Cada pantalla: arriba lo que se mira (vista), abajo una sola cosa que hacer (titulo, haz) y un solo botón con el acento.
// «haz» es un renglón: dice qué hacer, y si algo no salió, la pista toma su lugar («Todavía no…») y se puede repetir.
//   misterio → microscopio → muestra → respuesta y etiqueta → predicción → célula → cuaderno → ponte a prueba
// - Una sola página. El microscopio (carriles A y C) y la célula (B) se abren en un marco al tocar su botón.
// - El avance se guarda en este aparato (localStorage «cv-unidad-lo-vivo-v1»): al salir y volver se cae en el mismo
//   paso. Sin nombre ni texto libre: la etiqueta se arma con fichas.
// - A cada aparato le toca al azar una de las dos laminillas de la misión (una de planta y una de animal, las dos
//   teñidas de rosa): el color no dice el reino. Se resuelve por la orilla, la forma y el acomodo.
// - Sin puntos, vidas ni reloj. El error regresa a mirar y se puede repetir.
// - Los huecos (lo que todavía no existe) solo se ven en la vista del maestro (?maestro=1). El alumno nunca llega a un
//   paso sin salida: si el microscopio o la célula no le avisan a la unidad, después de abrirlos puede seguir.
// - Tres motores del kit (docs/receta-conectar-pieza.md): Tlamatini pone el misterio, la predicción y su comparación;
//   Amatl, el cuaderno del paso 7; Caquiztli, los sonidos. Aquí solo se declaran datos (datos.js) y se dice qué pasó.
// - Paso 2: el microscopio de A en modo «sin nombre», con su guía corta (docs/microscopio-unidad.md). El paso queda hecho
//   con su aviso «muestra-enfocada» a 10× o con «guia-terminada».
// - Paso 6: en una pantalla baja (menos de 700 px de alto) la célula abre en su propia página y avisa por el almacén.
// - Flechas, Re Pág y Av Pág cambian de paso (para el maestro con el proyector).
import { MUESTRAS, MISION, OBSERVAR, RAZONES, PREGUNTAS, PORQUE, QUE_ES, TLAMATINI, CUADERNO, AZUL } from "./datos.js";
import { crearCelulas, pintarCampo } from "../sub-celula-vegetal/comun/ocular.js";
import { crearSesion } from "../kit/evidencia.js";
import { instalarAvisos } from "../kit/aviso-error.js";
import * as ajustes from "../kit/ajustes.js";
import { crearAjustes } from "../kit/ajustes-pantalla.js";
import { crearTlamatini } from "../kit/guiame.js";
import { crearCuaderno } from "../kit/cuaderno.js";
import { crearSonido } from "../kit/caquiztli.js";
import { alternarSonido, sonidoActivo } from "../kit/sonido.js";
import { toqueFirme } from "../kit/toque-firme.js";

instalarAvisos("unidad-lo-vivo-de-cerca");
ajustes.reflejarEnPagina();
// ---------------------------------------------------------------- Caquiztli: el sonido
// La unidad todavía no tiene eventos propios en kit/sonidos/eventos.js (pedido a A): usa los de «Clasifica», que son los
// mismos momentos (la foto se observa, la respuesta es buena, la hoja se pone).
const SO = crearSonido({ pieza: "clasifica" });
const suena = { enfoca: () => SO.suena("foto.observa"), acierta: () => SO.suena("respuesta.bien"), guarda: () => SO.suena("tarjeta.pone") };
// Aquí no hay botón de sonido: manda el volumen de Ajustes (0 = en silencio). El navegador solo deja sonar después de un toque.
let tocada = false;
const sonidoComoAjustes = () => { if (tocada && sonidoActivo() !== ajustes.leer("volumen") > 0) alternarSonido(); };
for (const t of ["pointerup", "keydown"]) addEventListener(t, () => { tocada = true; sonidoComoAjustes(); }, { once: true, capture: true });
ajustes.alCambiar(sonidoComoAjustes, "volumen");
const A = crearAjustes({ alSonar: suena.acierta });

const CLAVE = "cv-unidad-lo-vivo-v1", CLAVE_CELULA = "cv-unidad-lo-vivo-celula-v1";   // la segunda la escribe la célula cuando abre en su página
const PASOS = ["misterio", "microscopio", "muestra", "respuesta", "prediccion", "celula", "cuaderno", "prueba"];
const NOMBRES = { misterio: "Misterio", microscopio: "Microscopio", muestra: "Muestra", respuesta: "Respuesta", prediccion: "Predicción",
  celula: "Célula", cuaderno: "Cuaderno", prueba: "Ponte a prueba" };
const $ = (id) => /** @type {HTMLElement} */ (document.getElementById(id));
const q = new URLSearchParams(location.search);
const MAESTRO = q.get("maestro") === "1";                 // vista del maestro: enseña los huecos
// ?captura=frio (solo la suite): el microscopio abre igual, con su portada, y además deja su gancho de pruebas para saber dónde poner el dedo
const URL_MICRO = "../microscopio-demo/index.html?incognita=1&muestra=charco&guia=enfocar" + (["1", "frio"].includes(q.get("captura") || "") ? "&captura=" + q.get("captura") : "");
const URL_CELULA = "../sub-celula-vegetal/c/index.html?unidad=lo-vivo-de-cerca";   // con ?unidad= la célula no repite el misterio, la predicción ni el cuaderno
const pantallaBaja = () => innerHeight < 700;
const sesion = crearSesion("unidad-lo-vivo-sesion-v1");

// ---------------------------------------------------------------- avance
const claves = Object.keys(MUESTRAS);
function nuevo() {
  const forzada = q.get("muestra"), semilla = Math.floor(Math.random() * 1e9);
  const muestra = MISION.includes(forzada || "") ? forzada : MISION[semilla % MISION.length];
  try { localStorage.removeItem(CLAVE_CELULA); } catch { /* sin almacén */ }
  return { v: 1, paso: 0, llego: 0, semilla, muestra, foco: 8 + (semilla % 23), focoBueno: 38 + (semilla % 31), zoom: 1, obs: {}, reino: null, razon: null,
    resuelta: false, etiqueta: {}, prediccion: null, micro: false, celula: { despegada: false, recuperada: false }, reto: null, prueba: {}, listas: {}, guardado: false, hallazgos: true };
}
function leer() {
  try { const d = JSON.parse(localStorage.getItem(CLAVE) || "null"); if (d && d.v === 1 && claves.includes(d.muestra)) return d; } catch { /* sin almacén */ }
  return null;
}
let S = (q.has("nuevo") ? null : leer()) || nuevo();
if (q.has("nuevo")) { q.delete("nuevo"); history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "")); }   // al volver con «atrás» no se empieza otra vez
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(S)); } catch { /* lleno o bloqueado: sigue en memoria */ } };
const M = () => MUESTRAS[S.muestra];
const otra = () => { const resto = claves.filter((k) => k !== S.muestra); return resto[S.semilla % resto.length]; };   // la del reto: nunca la misma (aquí sí entra la cebolla sin teñir)
// lo que la célula dejó dicho cuando abrió en su propia página
function leerCelula() {
  try { const d = JSON.parse(localStorage.getItem(CLAVE_CELULA) || "null"); if (d?.despegada) seDespego(); if (d?.recuperada) S.celula.recuperada = true; } catch { /* sin almacén */ }
}
function seDespego() {
  if (S.celula.despegada) return;
  S.celula.despegada = true; guardar(); anotaDespegada();
}

// ---------------------------------------------------------------- Amatl: el cuaderno (en este aparato; sin nombre ni texto libre)
const C = crearCuaderno({ pieza: "unidad-lo-vivo-de-cerca", nombre: "Lo vivo de cerca", coleccion: CUADERNO.coleccion, aviso: (t) => { $("aviso-cuaderno").textContent = t; } });
const etiquetaEscrita = () => `${QUE_ES[S.etiqueta.que] || "—"} · ${M().reino} · ${S.etiqueta.evidencia === "planta" ? "tiene pared celular" : "solo tiene membrana"}`;
// lo que va a la página: la etiqueta, la evidencia, la predicción y lo que pasó (las dos últimas, como las dice Tlamatini)
const hallado = () => [["Etiqueta", etiquetaEscrita()], ["Evidencia", RAZONES.find((x) => x.id === S.razon)?.texto || "—"]];
const paraCuaderno = (r) => [...hallado(), ["Mi predicción", r?.predijiste || "—"],
  ["Lo que pasó", r?.paso ? r.paso + (S.celula.recuperada ? "; con agua de la llave regresó" : "") : "No se alcanzó a ver"]];
const anotaLaminilla = () => C.hallazgo("laminilla", { datos: [["Etiqueta", etiquetaEscrita()]] });
const anotaDespegada = () => C.hallazgo("despegada", { datos: [["Pasó", "Con agua con sal, lo de adentro se despegó de la orilla"]] });
const etiquetaBien = () => S.etiqueta.que === M().que && S.etiqueta.evidencia === M().reino;
// un avance de antes del cuaderno: lo que ya había encontrado se anota una sola vez (si luego se vacía, no regresa)
async function ponerAlDia() {
  if (S.hallazgos) return;
  S.hallazgos = true; guardar();
  if (S.resuelta && etiquetaBien()) await anotaLaminilla();
  if (S.celula.despegada) await anotaDespegada();
}
async function guardarPagina(r) {
  const m = M(), foto = new Image(); foto.src = m.foto;
  const imagen = await foto.decode().then(() => foto, () => null);           // sin foto se guarda igual
  const pag = await C.guardar({ tipo: "foto", titulo: "La laminilla sin etiqueta", imagen, alt: `${QUE_ES[m.que]} vista por el microscopio`,
    datos: [...paraCuaderno(r), ["Foto", `${m.credito.autor}, ${m.credito.licencia}`]] });
  if (pag) { S.guardado = pag.id; guardar(); suena.guarda(); }
  return pag;
}
// ¿la página guardada sigue en el cuaderno? («Terminar clase» lo vacía, y entonces se puede volver a guardar)
let yaGuardada = false;
async function revisarGuardado() {
  const antes = yaGuardada;
  yaGuardada = typeof S.guardado === "string" && (await C.paginas()).some((x) => x.id === S.guardado);
  if (yaGuardada !== antes && paso() === "cuaderno") pintar();
}
// el botón de Tlamatini llama a guardarPagina. Escribe en el botón que se le pasa («Guardado», apagado): se le da uno suelto,
// porque el de abajo es el mismo en toda la unidad y se quedaría apagado en el paso siguiente
let guardandoPagina = false;
async function guardarDesdeMotor() {
  if (guardandoPagina) return; guardandoPagina = true;
  try { await compara.acciones.at(-1)[1]({ currentTarget: h("button", {}, "Guardar") }); await revisarGuardado(); } finally { guardandoPagina = false; }
}
document.addEventListener("close", (e) => { if (/** @type {HTMLElement} */ (e.target).classList.contains("cv-amatl") && paso() === "cuaderno") revisarGuardado(); }, true);

// ---------------------------------------------------------------- Tlamatini: el misterio y la predicción
// La lista de Guíame de la unidad tiene un solo experimento, la célula; el motor le pone «Predice» antes y «Compara» después.
const T = crearTlamatini(TLAMATINI.tlamatini, { alGuardar: guardarPagina });
const celulaVista = () => !!(S.celula.despegada || S.celula.saltada);
const [predice, , compara] = T.conPasos([{ id: "celula", hecho: celulaVista }]);
const OPCIONES = TLAMATINI.tlamatini.predicciones[0].opciones;
// El motor no recuerda la predicción al recargar (pedido a E): se le vuelve a dar la guardada y compara de nuevo
function comparar() {
  predice.reiniciar();
  const o = OPCIONES.find((x) => x.id === S.prediccion);
  if (o) predice.responder(predice.pide.variable, o.texto);
  if (celulaVista()) compara.hecho({ lo_de_adentro: S.celula.despegada ? "encogido" : "sin_ver" });
  return T.resultado("sal");
}
const contarMisterio = () => T.misterio({ alInvestigar: () => ir(1) });
const barajar = (lista, sal) => lista.map((x, i) => [x, (Math.sin((S.semilla % 9973) * (i + 1) * (sal + 1)) + 1) % 1]).sort((a, b) => a[1] - b[1]).map((p) => p[0]);

// ---------------------------------------------------------------- ayudas para pintar
/** @param {string} tag @param {Record<string, any>} [at] @param {...any} hijos */
function h(tag, at = {}, ...hijos) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(at)) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v; else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? "" : String(v));
  }
  for (const c of hijos.flat()) if (c != null && c !== false) el.append(c);
  return el;
}
/** el HTML de una pieza de la interfaz, ya como elemento @param {string} html @param {(e: Event) => void} [f] */
function de(html, f) {
  const x = document.createElement("template"); x.innerHTML = html;
  const el = /** @type {HTMLElement} */ (x.content.firstElementChild); if (f) el.addEventListener("click", f);
  return el;
}
const boton = (t, f, icono = "") => de(P.boton(t, icono ? { icono } : {}), f);
const fila = (...b) => h("div", { class: "fila" }, b);
const hueco = (t) => (MAESTRO ? h("aside", { class: "hueco" }, h("strong", {}, "Para el maestro · hueco: todavía no existe. "), t) : null);
// lo que esta pantalla acaba de decir: no se guarda, se olvida al cambiar de paso
const nada = () => ({ nota: "", casi: /** @type {Set<string>} */ (new Set()), si: "" });
let U = nada();
/** opciones: la que no era queda marcada «Todavía no» y se puede tocar otra @param {string} nombre @param {string[][]} lista @param {(id: string) => void} alElegir @param {string | null} [elegida] */
function opciones(nombre, lista, alElegir, elegida = null) {
  const el = h("div", { class: "opciones", role: "radiogroup", "aria-label": "Respuestas" });
  el.innerHTML = lista.map(([id, texto]) => { const op = `${nombre}:${id}`, si = U.si === op, casi = U.casi.has(op);
    return P.opcion(texto, { clase: si ? "si" : casi ? "casi" : "", marca: si ? "Correcto" : casi ? "Todavía no" : "", elegida: elegida === id || si, "data-op": op, disabled: !!U.si && !si }); }).join("");
  el.addEventListener("click", (e) => { const b = /** @type {HTMLElement} */ (e.target).closest("[data-op]"); if (b && !U.si) alElegir(/** @type {HTMLElement} */ (b).dataset.op.split(":")[1]); });
  return el;
}
// respuesta buena: se ve «Correcto» un momento y sigue lo que toca
function acierta(op, sigue) {
  U.nota = ""; U.si = op; suena.acierta(); guardar(); pintar();
  const deEsta = U; setTimeout(() => { if (U !== deEsta) return; U = nada(); sigue?.(); pintar(); }, 750);
}
function todavia(op, pista) { U.casi.add(op); U.nota = "Todavía no. " + pista; guardar(); pintar(); }
function abrirPorque(clave, titulo) {
  const d = /** @type {HTMLDialogElement} */ ($("porque"));
  d.innerHTML = P.porque({ titulo, pasos: PORQUE[clave] }); d.querySelector(".cierra").addEventListener("click", () => d.close());
  d.showModal();
}
const botonPorque = (clave, titulo) => boton("¿Por\u00a0qué?", () => abrirPorque(clave, titulo), "porque");

// ---------------------------------------------------------------- lo que se mira
// el ocular con la foto real: se recorre con el dedo y se acerca. dif: qué tan lejos está del enfoque (0 = nítida)
function ocular(foto, { alt = "Laminilla vista por el microscopio", mueve = true } = {}) {
  const V = { x: 0, y: 0, z: 1.7, dif: 0 };
  const img = h("img", { src: foto, alt, draggable: "false" }), lente = h("div", { class: "lente" }, img), el = h("div", { class: "ocular", "data-mueve": mueve }, lente);
  const acerca = de(P.icono("Acercar", "mas", { clase: "sobre acerca" }), () => zoom(V.z > 2 ? 1 : 2));
  function pon() {
    const lim = (V.z - 1) / 2 * 100;
    V.x = Math.max(-lim, Math.min(lim, V.x)); V.y = Math.max(-lim, Math.min(lim, V.y));
    lente.style.transform = `translate(${V.x / V.z}%, ${V.y / V.z}%) scale(${V.z})`;
    img.style.filter = `blur(${Math.min(16, V.dif * 0.45).toFixed(1)}px)`;
  }
  function zoom(n) {
    V.z = n === 2 ? 3.4 : 1.7; S.zoom = n; guardar(); pon();
    acerca.setAttribute("aria-label", n === 2 ? "Alejar" : "Acercar"); acerca.innerHTML = de(P.icono("", n === 2 ? "menos" : "mas")).innerHTML;
  }
  let dedo = null;
  if (mueve) {
    el.addEventListener("pointerdown", (e) => { dedo = { id: e.pointerId, x: e.clientX, y: e.clientY }; el.setPointerCapture(e.pointerId); lente.classList.add("sigue"); });
    el.addEventListener("pointermove", (e) => {
      if (!dedo || e.pointerId !== dedo.id) return;
      const r = el.getBoundingClientRect();
      V.x += (e.clientX - dedo.x) / r.width * 100 * V.z; V.y += (e.clientY - dedo.y) / r.height * 100 * V.z;
      dedo.x = e.clientX; dedo.y = e.clientY; pon();
    });
    for (const t of ["pointerup", "pointercancel"]) el.addEventListener(t, () => { dedo = null; lente.classList.remove("sigue"); });
  }
  pon();
  return { nodos: mueve ? [el, acerca] : [el], enfoca(dif) { V.dif = dif; pon(); },
    irA([fx, fy]) { zoom(2); V.x = (0.5 - fx) * 2 * 120; V.y = (0.5 - fy) * 2 * 120; pon(); } };
}
// las células de la pieza de al lado, pintadas con el mismo pintor. V: cuánto llena la célula lo de adentro (1 = entera)
let cebolla = null;
function celulas(V) {
  cebolla ||= crearCelulas().celulas; for (const c of cebolla) c.fis.V = V;
  const lienzo = h("canvas", { role: "img", "aria-label": V < 1 ? "Células de cebolla: lo de adentro se despegó de la orilla" : "Células de cebolla: lo de adentro las llena" });
  new ResizeObserver(() => {
    const R = Math.round(lienzo.clientWidth * Math.min(2, devicePixelRatio) / 2); if (!R) return;
    lienzo.width = lienzo.height = 2 * R; pintarCampo(lienzo.getContext("2d"), { R, campo: 300, celulas: cebolla, nivel: "alta" });
  }).observe(lienzo);
  return { nodos: [h("div", { class: "ocular" }, lienzo)] };
}
const etiquetada = (texto) => { const i = h("i", {}); i.append(...texto); return { nodos: [h("div", { class: "laminilla echada", "aria-label": "La laminilla y su etiqueta", role: "group" }, i)] }; };
const MIRA = {
  caja: () => ({ nodos: [h("div", { class: "caja", role: "img", "aria-label": "Tres laminillas: una dice cebolla, otra dice mejilla y la tercera no tiene etiqueta" },
    ["Cebolla", "Mejilla", "?"].map((t) => h("div", { class: "laminilla" + (t === "?" ? " sin" : "") }, h("i", {}, t)))) ] }),
  aparato: () => ({ nodos: [h("img", { class: "aparato", src: "fotos/microscopio.webp", alt: "El microscopio", width: 720, height: 1024 })] }),
  foto: (clave) => ocular(MUESTRAS[clave].foto),
  azul: () => ocular(AZUL.foto, { alt: "Una muestra teñida de azul" }),
  par: () => ({ nodos: [h("div", { class: "par" }, [["cebolla-rosa", "Planta"], ["mejilla-rosa", "Animal"]].map(([k, t]) => h("figure", {}, ocular(MUESTRAS[k].foto, { alt: "Células de " + t.toLowerCase(), mueve: false }).nodos, h("figcaption", {}, t))))] }),
  celula: (v) => celulas(Number(v)),
  etiqueta: () => etiquetada([h("b", {}, S.etiqueta.que ? QUE_ES[S.etiqueta.que] : "¿Qué es?"), h("span", {}, M().reino === "planta" ? "Planta" : "Animal"), h("span", {}, M().reino === "planta" ? "Tiene pared celular" : "Solo tiene membrana")]),
  resumen: () => { const r = comparar();
    return { nodos: [h("div", { class: "resumen superficie" }, ocular(M().foto, { mueve: false }).nodos, h("dl", {}, h("dt", {}, "Etiqueta"), h("dd", {}, etiquetaEscrita())),
      h("dl", { class: "ancho" }, [["Evidencia", hallado()[1][1]], ["Predijiste", r?.predijiste || "—"], ["Pasó", r?.paso || "No se alcanzó a ver"]].flatMap(([k, v]) => [h("dt", {}, k), h("dd", {}, v)])))] }; },
};
let mirando = "", vista = /** @type {any} */ (null);
function mirar(cual) {                                             // la misma vista no se vuelve a hacer: no parpadea ni pierde a dónde se movió
  if (cual !== mirando) { const [que, con] = cual.split("|"); vista = MIRA[que](con); $("vista").replaceChildren(...vista.nodos); mirando = cual; }
  return vista;
}

// ---------------------------------------------------------------- el marco: el microscopio o la célula dentro de la unidad
const marco = $("marco"), pieza = /** @type {HTMLIFrameElement} */ ($("marco-pieza"));
let vigia = 0, alCerrar = () => {};
function abrirMarco(url, titulo, vigilar, alVolver) {
  pieza.title = titulo; pieza.src = url; marco.hidden = false; document.body.classList.add("con-marco");
  alCerrar = alVolver; $("marco-estado").textContent = "";
  clearInterval(vigia);
  vigia = setInterval(() => { try { vigilar(pieza.contentWindow, pieza.contentDocument); } catch { /* todavía carga, o es de otro origen */ } }, 500);
  volverPrincipal(false); $("marco-volver").focus();
}
const volverPrincipal = (si) => $("marco-volver").classList.toggle("principal", si);      // el acento llega cuando ya hay que volver
function cerrarMarco() {
  if (marco.hidden) return;
  clearInterval(vigia); marco.hidden = true; document.body.classList.remove("con-marco"); pieza.src = "about:blank";
  alCerrar(); pintar();
}

// ---------------------------------------------------------------- los pasos
// Cada uno dice qué se mira, el título, el renglón de qué hacer, lo que se toca y el botón de abajo (si ya hay algo que oprimir).
const seguir = { texto: "Seguir", hacer: () => ir(S.paso + 1) };
const nitida = () => Math.abs(S.foco - S.focoBueno) <= 4;
let girando = false;                                               // con el dedo en el enfoque: la pregunta espera a que lo suelte

const PASO = {
  misterio: () => ({ mira: "caja", titulo: "La laminilla sin etiqueta", haz: "Puede ser de cebolla, que es planta, o de mejilla, que es animal.", mando: { texto: "Investigar", hacer: seguir.hacer } }),

  microscopio: () => ({ mira: "aparato", titulo: S.micro ? (S.microSaltado ? "Sigue tu laminilla" : "¡Ya sabes enfocar!") : "Aprende a enfocar",
    haz: S.micro ? "Ahora mira la laminilla sin etiqueta." : "Prende la luz y enfoca hasta llegar a 10×.",
    paso: [S.micro ? boton("Abrir otra vez", abrirMicro, "ocular") : S.microAbierto ? boton("No pude enfocar: seguir", () => { sesion.error("micro-sin-enfocar"); S.micro = true; S.microSaltado = true; guardar(); pintar(); }) : null,
      hueco("La laminilla del misterio todavía no se mira dentro del microscopio: va en un visor sencillo, con su foto real, en el paso que sigue. El microscopio aquí solo es la práctica de enfocar.")],
    mando: S.micro ? seguir : { texto: "Abrir el microscopio", hacer: abrirMicro } }),

  muestra: () => {
    const v = mirar("foto|" + S.muestra); v.enfoca(Math.abs(S.foco - S.focoBueno));
    if (girando || !nitida()) return { titulo: "Enfoca la laminilla", haz: "Gira hasta ver nítidas las orillas.", paso: [enfoque(v)] };
    const i = OBSERVAR.findIndex((o) => !S.obs[o.id]), o = OBSERVAR[i];
    if (!o) return { titulo: "Ya tienes tres pistas", haz: "Úsalas para decidir de qué es.", paso: [boton("Volver a mirar", () => { S.obs = {}; guardar(); pintar(); }, "otra")], mando: seguir };
    return { titulo: o.pregunta, haz: `Pista ${i + 1} de ${OBSERVAR.length}. Mueve la foto con el dedo.`,
      paso: [opciones(o.id, barajar(o.opciones, o.id.length), (id) => {
        if (id === M().obs[o.id]) acierta(`${o.id}:${id}`, () => { S.obs[o.id] = id; guardar(); });
        else { sesion.error("obs-" + o.id); v.irA(M().zona); todavia(`${o.id}:${id}`, o.mira); }
      })] };
  },

  respuesta: () => {
    const r = M().reino, foto = "foto|" + S.muestra;
    if (S.resuelta) {                                              // la etiqueta: el reino y la evidencia ya los demostró; falta el nombre
      const lista = etiquetaBien();
      return { mira: "etiqueta|" + (S.etiqueta.que || ""), titulo: lista ? "¡Misterio resuelto!" : "Escribe su etiqueta", haz: lista ? `Es de ${S.etiqueta.que}: la evidencia lo demuestra.` : "¿De qué son estas células?",
        paso: lista ? [botonPorque(r, "¿Cómo se sabe?")] : [opciones("que", Object.entries(QUE_ES), (id) => {
          if (id === M().que) { S.etiqueta.que = id; anotaLaminilla(); acierta("que:" + id); } else todavia("que:" + id, `Ya sabes que es de ${r}.`);
        })], mando: lista ? seguir : null };
    }
    if (!S.reino) return { mira: foto, titulo: "¿Planta o animal?", haz: "Decide con lo que viste.", paso: [opciones("reino", [["planta", "Planta"], ["animal", "Animal"]], (id) => { S.reino = id; U = nada(); guardar(); pintar(); })] };
    return { mira: foto, titulo: `¿Cómo sabes que es ${S.reino}?`, haz: "Elige lo que lo demuestra.",
      paso: [opciones("razon", barajar(RAZONES.map((x) => [x.id, x.texto]), 3), (id) => {
        const raz = RAZONES.find((x) => x.id === id);
        if (S.reino === r && raz.de === r) return acierta("razon:" + id, () => { S.razon = id; S.resuelta = true; S.etiqueta = { que: null, evidencia: r }; });
        sesion.error(S.reino !== r ? "reino" : "razon-" + id);
        if (raz.de === "ninguno") return todavia("razon:" + id, raz.si);
        if (S.reino === r) return todavia("razon:" + id, "Eso no es lo que viste en esta. Mira su orilla.");
        const era = S.reino; S.reino = null; U = nada();             // la razón o la foto dicen el otro reino: se vuelve a decidir
        todavia("reino:" + era, raz.de === r ? "Lo que viste es cierto, pero es del otro reino." : "Mira otra vez la orilla de sus células.");
      }), boton("Cambiar a " + (S.reino === "planta" ? "animal" : "planta"), () => { S.reino = S.reino === "planta" ? "animal" : "planta"; U = nada(); guardar(); pintar(); }, "otra")] };
  },

  prediccion: () => {
    const ya = celulaVista(), dicha = OPCIONES.find((o) => o.id === S.prediccion);
    return { mira: "celula|1", titulo: predice.texto, haz: ya ? `Dijiste: «${dicha?.texto || "—"}». Ya lo comprobaste.` : dicha ? "Anotado. Ahora compruébalo." : "Di lo que crees: aquí no hay respuesta mala.",
      paso: ya ? [] : [opciones("prediccion", OPCIONES.map((o) => [o.id, o.texto]), (id) => { S.prediccion = id; guardar(); pintar(); }, S.prediccion)], mando: S.prediccion ? seguir : null };
  },

  celula: () => {
    leerCelula();
    const c = S.celula, r = celulaVista() ? comparar() : null;
    if (r) return { mira: c.despegada ? "celula|0.55" : "celula|1", titulo: !r.paso ? "No se alcanzó a ver" : r.coincide ? "¡Pasó lo que dijiste!" : "Pasó otra cosa",
      haz: r.paso ? `Predijiste: ${r.predijiste}. Pasó: ${r.paso}.` : `Predijiste: ${r.predijiste}. Puedes volver a intentarlo.`,
      paso: [fila(botonPorque("plasmolisis", "¿Por qué se encoge?"), boton("Abrir otra vez", abrirCelula, "ocular"))], mando: seguir };
    return { mira: "celula|1", titulo: "Compruébalo", haz: "Échale agua con sal y jala con el papel.",
      paso: [c.abierta ? boton("No pude: seguir", () => { sesion.error("celula-sin-despegar"); c.saltada = true; guardar(); pintar(); }) : null], mando: { texto: "Abrir la célula", hacer: abrirCelula } };
  },

  cuaderno: () => {
    leerCelula(); comparar(); revisarGuardado();
    return yaGuardada ? { mira: "resumen|" + S.guardado, titulo: "Ya está en tu cuaderno", haz: "Se queda solo en este aparato.", paso: [boton("Abrir mi cuaderno", () => C.abrir(), "cuaderno")], mando: seguir }
      : { mira: "resumen|" + S.celula.despegada + S.etiqueta.que, titulo: "Guarda lo que descubriste", haz: "Va con la foto de tu laminilla.",
        paso: [fila(boton("Abrir mi cuaderno", () => C.abrir(), "cuaderno"), boton("Seguir sin guardar", seguir.hacer))],
        mando: { texto: "Guardar en mi cuaderno", hacer: guardarDesdeMotor } };
  },

  prueba: () => {
    const clave = otra(), m = MUESTRAS[clave], R = S.reto ||= {}, L = S.listas, n = [L.reino, L.razon, ...PREGUNTAS.map((_, i) => L[i])].findIndex((x) => !x), total = PREGUNTAS.length + 2;
    const haz = `Pregunta ${n + 1} de ${total}.`;
    if (n < 0) {
      const bien = PREGUNTAS.filter((pr, i) => Number(S.prueba[i]) === pr.correcta).length + (R.fallo ? 0 : 1);
      return { mira: "etiqueta|" + S.etiqueta.que, titulo: "¡Terminaste!", haz: `${bien} de ${PREGUNTAS.length + 1} a la primera.`,
        paso: [fila(boton("Contestar otra vez", () => { S.prueba = {}; S.listas = {}; S.reto = null; U = nada(); guardar(); pintar(); }, "otra"), boton("Abrir mi cuaderno", () => C.abrir(), "cuaderno"))] };
    }
    if (n < 2) {
      const reino = n === 0, op = reino ? "reto-reino" : "reto-razon", bien = (id) => (reino ? id : RAZONES.find((x) => x.id === id).de) === m.reino;
      return { mira: "foto|" + clave, titulo: reino ? "Otra laminilla: ¿planta o animal?" : `¿Cómo sabes que es ${m.reino}?`, haz,
        paso: [opciones(op, reino ? [["planta", "Planta"], ["animal", "Animal"]] : barajar(RAZONES.map((x) => [x.id, x.texto]), 5), (id) => {
          if (bien(id)) return acierta(`${op}:${id}`, () => { R[reino ? "reino" : "razon"] = id; L[reino ? "reino" : "razon"] = 1; guardar(); });
          R.fallo = true; todavia(`${op}:${id}`, reino ? "Mira la orilla de sus células." : RAZONES.find((x) => x.id === id).si || "Eso no se ve en esta foto.");
        })] };
    }
    const i = n - 2, pr = PREGUNTAS[i], lista = L["v" + i];           // «v»: ya contestó bien y está leyendo el porqué
    return { mira: Array.isArray(pr.mira) ? "par" : pr.mira === "azul" ? "azul" : "celula|" + pr.mira, titulo: pr.pregunta, haz: lista ? pr.porque : haz, ojo: !!lista,
      paso: [opciones("p" + i, pr.opciones.map((x, k) => [String(k), x]), (id) => {
        if (lista) return;
        const bien = Number(id) === pr.correcta;
        if (S.prueba[i] == null) { S.prueba[i] = id; sesion.pregunta(bien); }
        if (bien) { L["v" + i] = 1; U.casi.clear(); U.nota = ""; suena.acierta(); guardar(); pintar(); } else todavia(`p${i}:${id}`, pr.pista);
      }, lista ? String(pr.correcta) : null)],
      mando: lista ? { texto: i === PREGUNTAS.length - 1 ? "Terminar" : "Siguiente", hacer: () => { L[i] = 1; U = nada(); guardar(); pintar(); } } : null };
  },
};
// el enfoque de la laminilla: deslizador de la interfaz y dos botones para ir de a poquito
function enfoque(v) {
  const el = h("div", { class: "enfoque" }), mueve = (x) => { const antes = nitida(); S.foco = Math.max(0, Math.min(100, x)); if (nitida() && !antes) suena.enfoca(); guardar(); v.enfoca(Math.abs(S.foco - S.focoBueno)); };
  const listo = () => { girando = false; if (nitida()) { S.foco = S.focoBueno; guardar(); pintar(); $("titulo").focus({ preventScroll: true }); } };   // al soltarlo ya nítido, queda fino y sale la primera pista
  const d = de(P.desliza("Enfoque", { v: S.foco, clase: "ahora" })), rueda = /** @type {HTMLInputElement} */ (d.querySelector("input"));
  rueda.dataset.enfoque = "si";
  rueda.addEventListener("input", () => { girando = true; mueve(Number(rueda.value)); }); rueda.addEventListener("change", listo);
  const poco = (cuanto) => () => { mueve(S.foco + cuanto); rueda.value = String(S.foco); rueda.style.setProperty("--v", String(S.foco / 100)); listo(); };
  el.append(de(P.icono("Enfocar un poco hacia abajo", "menos"), poco(-2)), d, de(P.icono("Enfocar un poco hacia arriba", "mas"), poco(2)));
  return el;
}
function abrirMicro() {
  S.microAbierto = true; guardar();
  abrirMarco(URL_MICRO, "Microscopio", (w, d) => {
    if (!d || d.__unidad || !/microscopio-demo/.test(d.location.pathname)) return;
    d.__unidad = true;
    const hecho = (t) => { S.micro = true; S.microSaltado = false; guardar(); $("marco-estado").textContent = t; volverPrincipal(true); };
    if (!S.micro) $("marco-estado").textContent = "Sigue la guía hasta 10×.";
    d.addEventListener("muestra-enfocada", (e) => {
      const x = /** @type {CustomEvent} */ (e).detail;
      if (x && x.aumento >= 10) hecho("¡Enfocaste a 10×! Ya puedes volver.");
      else if (x && !S.micro) $("marco-estado").textContent = "Pasa a 10× y afina. ¿No gira? Perillas, «Girar revólver».";
    });
    d.addEventListener("guia-terminada", () => hecho("Terminaste la guía. Ya puedes volver."));
  }, () => {});
}
function abrirCelula() {
  const c = S.celula; c.abierta = true; guardar();
  if (pantallaBaja()) { location.href = URL_CELULA; return; }
  abrirMarco(URL_CELULA, "Célula de cebolla", (w) => {
    const e = w && w.__sub && w.__sub.listo() ? w.__sub.estado() : null;
    if (!e) { $("marco-estado").textContent = "Cargando la célula…"; return; }
    if (e.despegada) seDespego();
    if (e.recuperada && !c.recuperada) { c.recuperada = true; guardar(); }
    volverPrincipal(c.despegada);
    $("marco-estado").textContent = !c.despegada ? "Falta: agua con sal y papel." : !c.recuperada ? "¡Se despegó! Prueba con agua, o vuelve." : "Regresó a su lugar. Ya puedes volver.";
  }, () => {});
}
// qué falta para poder seguir, o "" si ya se puede (el teclado y los tramos del camino también lo respetan)
const FALTA = {
  misterio: () => "", cuaderno: () => "", prueba: () => "último paso",
  microscopio: () => (S.micro ? "" : "enfocar a 10×"),
  muestra: () => (!nitida() ? "enfocar" : OBSERVAR.every((o) => S.obs[o.id]) ? "" : "las tres pistas"),
  respuesta: () => (!S.resuelta ? "el reino y su razón" : etiquetaBien() ? "" : "la etiqueta"),
  prediccion: () => (S.prediccion ? "" : "la predicción"),
  celula: () => (celulaVista() ? "" : "despegar lo de adentro"),
};
const CLARAS = ["misterio", "microscopio", "cuaderno"];              // lo de atrás es claro; en las demás se mira por el ocular

// ---------------------------------------------------------------- pintar la página
const paso = () => PASOS[S.paso];
let mando = /** @type {any} */ (null);
function pintar() {
  S.llego = Math.max(S.llego, S.paso);
  const x = PASO[paso()](), foco = /** @type {HTMLElement} */ (document.activeElement)?.dataset?.op;
  document.body.dataset.tema = CLARAS.includes(paso()) ? "claro" : "oscuro"; document.body.dataset.paso = paso();
  if (x.mira) mirar(x.mira);
  $("titulo").textContent = x.titulo; $("haz").textContent = U.nota || x.haz; $("haz").dataset.ojo = U.nota || x.ojo ? "si" : "";
  document.title = `${NOMBRES[paso()]} · Lo vivo de cerca · Códice Vivo`;
  $("camino").replaceChildren(...PASOS.map((id, i) => h("li", { "aria-current": i === S.paso ? "step" : null, "data-visto": String(i <= S.llego) },
    h("button", { type: "button", disabled: i > S.llego, onclick: () => ir(i), "aria-label": `Paso ${i + 1} de ${PASOS.length}: ${NOMBRES[id]}` }))));
  $("paso").replaceChildren(...(x.paso || []).filter(Boolean));
  mando = x.mando || null; $("mando").hidden = !mando; if (mando) $("seguir").textContent = mando.texto;
  /** @type {HTMLButtonElement} */ ($("atras")).disabled = S.paso === 0;
  if (foco) /** @type {HTMLElement | null} */ (document.querySelector(`[data-op="${foco}"]`))?.focus({ preventScroll: true });
  guardar();
}
function ir(i, enfocar = true) {
  if (i < 0 || i >= PASOS.length || i > S.llego + 1) return;
  if (i > S.paso && FALTA[paso()]() && i > S.llego) return;
  S.paso = i; U = nada(); girando = false; $("aviso-cuaderno").textContent = ""; pintar(); window.scrollTo(0, 0);
  if (enfocar) $("titulo").focus({ preventScroll: true });
  sesion.pasos(1);
}
$("seguir").addEventListener("click", () => mando?.hacer());
// «Seguir» pegado a la orilla de abajo responde aunque la página todavía se deslice; si va viajando con ella, el toque solo la detiene
toqueFirme($("mando"), null, () => $("mando").getBoundingClientRect().bottom >= innerHeight - 2);
addEventListener("keydown", (e) => {
  const t = /** @type {HTMLElement} */ (e.target);
  if (!marco.hidden) { if (e.key === "Escape") cerrarMarco(); return; }
  if (document.querySelector("dialog[open]") || t.closest("input, select, textarea, dialog, [role=dialog]")) return;
  if (e.key === "PageDown" || e.key === "ArrowRight") { if (!FALTA[paso()]()) ir(S.paso + 1); e.preventDefault(); }
  if (e.key === "PageUp" || e.key === "ArrowLeft") { ir(S.paso - 1); e.preventDefault(); }
});
// empezar de nuevo: pide confirmar aquí mismo
$("de-nuevo").addEventListener("click", () => { $("de-nuevo-seguro").hidden = false; $("de-nuevo-si").focus(); });
$("de-nuevo-no").addEventListener("click", () => { $("de-nuevo-seguro").hidden = true; });
$("de-nuevo-si").addEventListener("click", () => { $("de-nuevo-seguro").hidden = true; S = nuevo(); yaGuardada = false; U = nada(); sesion.reiniciar(); pintar(); window.scrollTo(0, 0); contarMisterio(); });

$("creditos-lista").replaceChildren(...[...Object.values(MUESTRAS), AZUL].map((m) => h("li", {}, `«${m.credito.titulo}», ${m.credito.autor}, ${m.credito.licencia}. `, h("a", { href: m.credito.enlace, rel: "noopener" }, "Wikimedia Commons"), ". Recortada.")));
$("tope-atras").replaceWith(de(P.icono("Regresar un paso", "regresar", { id: "atras" }), () => ir(S.paso - 1)));
$("tope-ajustes").replaceWith(de(P.icono("Ajustes", "ajustes", { id: "ajustes", "aria-haspopup": "dialog" }), () => A.abrir()));
$("marco-atras").replaceWith(de(P.boton("Regresar", { icono: "regresar", clase: "regresar", id: "marco-volver" }), cerrarMarco));
S.listas ||= Object.fromEntries(Object.keys(S.prueba).flatMap((k) => [[k, 1], ["v" + k, 1]]));   // un avance de antes: lo ya contestado sigue contestado
if (S.resuelta) S.etiqueta.evidencia = M().reino;
ponerAlDia();
pintar();
if (S.paso === 0 && S.llego === 0) contarMisterio();              // la primera vez; con avance guardado se cae directo en su paso
addEventListener("pageshow", (e) => { if (e.persisted) pintar(); });   // al volver de la célula con «atrás»: lee lo que dejó dicho
/** @type {any} */ (window).__unidad = { listo: true, C, T, estado: () => JSON.parse(JSON.stringify({ ...S, pasoId: paso(), falta: FALTA[paso()](), retoMuestra: otra(), marco: !marco.hidden, maestro: MAESTRO, baja: pantallaBaja() })) };
document.documentElement.dataset.listo = "1";
