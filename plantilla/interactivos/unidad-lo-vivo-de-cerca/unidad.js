// Unidad «Lo vivo de cerca», etapa 1: un recorrido que conecta lo que ya existe (docs/unidad-lo-vivo-de-cerca.md).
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
import { MUESTRAS, MISION, OBSERVAR, RAZONES, PREGUNTAS, PORQUE, QUE_ES, TLAMATINI, CUADERNO } from "./datos.js";
import { crearSesion } from "../kit/evidencia.js";
import { instalarAvisos } from "../kit/aviso-error.js";
import * as ajustes from "../kit/ajustes.js";
import { crearAjustes } from "../kit/ajustes-pantalla.js";
import { crearTlamatini } from "../kit/guiame.js";
import { crearCuaderno } from "../kit/cuaderno.js";
import { crearSonido } from "../kit/caquiztli.js";
import { alternarSonido, sonidoActivo } from "../kit/sonido.js";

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
crearAjustes({ boton: document.getElementById("ajustes"), alSonar: suena.acierta });

const CLAVE = "cv-unidad-lo-vivo-v1", CLAVE_CELULA = "cv-unidad-lo-vivo-celula-v1";   // la segunda la escribe la célula cuando abre en su página
const PASOS = ["misterio", "microscopio", "muestra", "respuesta", "prediccion", "celula", "cuaderno", "prueba"];
const NOMBRES = { misterio: "Misterio", microscopio: "Microscopio", muestra: "Muestra", respuesta: "Respuesta", prediccion: "Predicción",
  celula: "Célula", cuaderno: "Cuaderno", prueba: "Ponte a prueba" };
const TITULOS = { misterio: "La laminilla sin etiqueta", microscopio: "Aprende a enfocar", muestra: "Mira la laminilla", respuesta: "¿Planta o animal?",
  prediccion: "¿Qué crees que pase?", celula: "Pruébalo en la célula", cuaderno: "Tu cuaderno", prueba: "Ponte a prueba" };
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
    resuelta: false, etiqueta: {}, prediccion: null, micro: false, celula: { despegada: false, recuperada: false }, reto: null, prueba: {}, guardado: false, hallazgos: true };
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
async function revisarGuardado(caja) {
  if (typeof S.guardado === "string" && (await C.paginas()).some((x) => x.id === S.guardado)) caja.replaceChildren(p("Ya está en tu cuaderno.", "bien"));
}
document.addEventListener("close", (e) => { if (/** @type {HTMLElement} */ (e.target).classList.contains("cv-amatl") && paso() === "cuaderno") pintar(); }, true);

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
  return compara.texto();
}
const contarMisterio = () => T.misterio({ alInvestigar: () => ir(1) });
const barajar = (lista, sal) => lista.map((x, i) => [x, (Math.sin((S.semilla % 9973) * (i + 1) * (sal + 1)) + 1) % 1]).sort((a, b) => a[1] - b[1]).map((p) => p[0]);

// ---------------------------------------------------------------- ayudas para pintar
/** @param {string} tag @param {Record<string, any>} [at] @param {...any} hijos */
function h(tag, at = {}, ...hijos) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(at)) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v; else if (k === "html") el.innerHTML = v; else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? "" : String(v));
  }
  for (const c of hijos.flat()) if (c != null && c !== false) el.append(c);
  return el;
}
const p = (t, cl = "") => h("p", { class: cl }, t);
const boton = (t, f, cl = "") => h("button", { type: "button", class: "boton " + cl, onclick: f }, t);
const hueco = (t) => (MAESTRO ? h("aside", { class: "hueco" }, h("strong", {}, "Para el maestro · hueco: todavía no existe. "), t) : null);
function opciones(nombre, lista, elegida, alElegir) {
  return h("div", { class: "opciones", role: "group", "aria-label": nombre }, lista.map(([id, texto]) =>
    h("button", { type: "button", class: "opcion", "data-op": `${nombre}:${id}`, "aria-pressed": String(elegida === id), onclick: () => alElegir(id) }, texto)));
}
const regla = (clave) => h("details", {}, h("summary", {}, "¿De dónde viene la regla?"), h("p", {}, PORQUE[clave][2]));
function porque(clave) {
  const [que, por] = PORQUE[clave];
  return h("div", { class: "porque" }, h("p", {}, h("strong", {}, "Qué pasó. "), que), h("details", {}, h("summary", {}, "¿Por qué?"), h("p", {}, por), regla(clave)));
}

// ---------------------------------------------------------------- el visor de la laminilla (foto real, enfoque y carro)
function visor(clave, { enfocada = false } = {}) {
  const m = MUESTRAS[clave], V = { x: 0, y: 0 };
  const img = h("img", { src: m.foto, alt: "Laminilla vista por el microscopio", draggable: "false" });
  const lente = h("div", { class: "lente" }, img);
  const ocular = h("div", { class: "ocular", "data-visor": clave }, lente), fijo = h("div", { class: "ocular-fijo" }, ocular);
  const dif = () => (enfocada ? 0 : Math.abs(S.foco - S.focoBueno));
  const nitida = () => dif() <= 4;
  const estado = p("", "visor-estado");
  function pintar() {
    const z = S.zoom === 2 ? 3.4 : 1.7, lim = (z - 1) / 2 * 100;
    V.x = Math.max(-lim, Math.min(lim, V.x)); V.y = Math.max(-lim, Math.min(lim, V.y));
    lente.style.transform = `translate(${V.x / z}%, ${V.y / z}%) scale(${z})`;
    lente.style.transformOrigin = "50% 50%";
    img.style.filter = `blur(${Math.min(16, dif() * 0.45).toFixed(1)}px)`;
    ocular.dataset.nitida = String(nitida());
    estado.textContent = nitida() ? "Enfocada. Arrastra la imagen para recorrerla." : "Está borrosa: gira el enfoque hasta que las orillas se vean nítidas.";
    rueda.value = String(S.foco); acerca.textContent = S.zoom === 2 ? "Alejar" : "Acercar";
  }
  // recorrer: arrastrar la imagen (como mover la laminilla con el carro)
  let dedo = null;
  ocular.addEventListener("pointerdown", (e) => { dedo = { id: e.pointerId, x: e.clientX, y: e.clientY }; ocular.setPointerCapture(e.pointerId); });
  ocular.addEventListener("pointermove", (e) => {
    if (!dedo || e.pointerId !== dedo.id) return;
    const r = ocular.getBoundingClientRect();
    V.x += (e.clientX - dedo.x) / r.width * 100 * (S.zoom === 2 ? 3.4 : 1.7); V.y += (e.clientY - dedo.y) / r.height * 100 * (S.zoom === 2 ? 3.4 : 1.7);
    dedo.x = e.clientX; dedo.y = e.clientY; pintar();
  });
  const suelta = () => { dedo = null; };
  ocular.addEventListener("pointerup", suelta); ocular.addEventListener("pointercancel", suelta);
  const pone = (foco) => { const antes = nitida(); S.foco = Math.max(0, Math.min(100, foco)); if (nitida() && !antes) suena.enfoca(); guardar(); pintar(); alCambiar(); };   // suena una vez: al quedar nítida
  const rueda = /** @type {HTMLInputElement} */ (h("input", { type: "range", min: "0", max: "100", step: "1", id: "enfoque", "aria-label": "Enfoque",
    oninput: () => pone(Number(rueda.value)) }));
  const acerca = boton("Acercar", () => { S.zoom = S.zoom === 2 ? 1 : 2; guardar(); pintar(); }, "chico");
  let alCambiar = () => {};
  const controles = enfocada ? h("div", { class: "visor-controles" }, acerca) : h("div", { class: "visor-controles" },
    h("label", { for: "enfoque" }, "Enfoque"), boton("−", () => pone(S.foco - 2), "chico redondo"), rueda, boton("+", () => pone(S.foco + 2), "chico redondo"), acerca);
  controles.querySelectorAll(".redondo").forEach((b, i) => b.setAttribute("aria-label", i ? "Enfocar un poco hacia arriba" : "Enfocar un poco hacia abajo"));
  pintar();
  return { el: h("div", { class: "visor" }, fijo, enfocada ? null : estado, controles), nitida, pintar,
    irA([fx, fy]) { S.zoom = 2; V.x = (0.5 - fx) * 2 * 120; V.y = (0.5 - fy) * 2 * 120; guardar(); pintar(); },
    alCambiar(f) { alCambiar = f; } };
}

// ---------------------------------------------------------------- el marco: el microscopio o la célula dentro de la unidad
const marco = $("marco"), pieza = /** @type {HTMLIFrameElement} */ ($("marco-pieza"));
let vigia = 0, alCerrar = () => {};
function abrirMarco(url, titulo, vigilar, alVolver) {
  pieza.title = titulo; pieza.src = url; marco.hidden = false; document.body.classList.add("con-marco");
  alCerrar = alVolver; $("marco-estado").textContent = "";
  clearInterval(vigia);
  vigia = setInterval(() => { try { vigilar(pieza.contentWindow, pieza.contentDocument); } catch { /* todavía carga, o es de otro origen */ } }, 500);
  $("marco-volver").focus();
}
function cerrarMarco() {
  if (marco.hidden) return;
  clearInterval(vigia); marco.hidden = true; document.body.classList.remove("con-marco"); pieza.src = "about:blank";
  alCerrar(); pintar();
}
$("marco-volver").addEventListener("click", cerrarMarco);

// ---------------------------------------------------------------- los pasos: cada uno pinta y dice qué falta para seguir
const PINTA = {
  misterio: () => [
    h("div", { class: "caja-laminillas", role: "img", "aria-label": "Una caja con tres laminillas: una dice cebolla, otra dice mejilla y la tercera no tiene etiqueta" },
      h("span", { class: "laminilla" }, h("i", {}, "cebolla")), h("span", { class: "laminilla" }, h("i", {}, "mejilla")), h("span", { class: "laminilla sin" }, h("i", {}, "?"))),
    p("No se vale adivinar: vas a enfocarla, buscar evidencia y escribirle su etiqueta.", "fuerte"),
    boton("Leer el misterio", contarMisterio, "chico"),
  ],
  microscopio: () => [
    p("Primero practica con el microscopio. Trae una laminilla de práctica y una guía corta: prende la luz, empieza con el objetivo más chico (4×), sube la platina y enfoca. Luego pasa a 10× y afina."),
    boton(S.micro ? "Abrir otra vez el microscopio" : "Abrir el microscopio", () => {
      S.microAbierto = true; guardar();
      abrirMarco(URL_MICRO, "Microscopio", (w, d) => {
        if (!d || d.__unidad || !/microscopio-demo/.test(d.location.pathname)) return;
        d.__unidad = true;
        const hecho = (t) => { S.micro = true; guardar(); $("marco-estado").textContent = t; };
        if (!S.micro) $("marco-estado").textContent = "Sigue la guía hasta enfocar a 10×.";
        d.addEventListener("muestra-enfocada", (e) => {
          const x = /** @type {CustomEvent} */ (e).detail;
          if (x && x.aumento >= 10) hecho("¡Enfocaste a 10×! Ya puedes volver.");
          else if (x && !S.micro) $("marco-estado").textContent = `Enfocada a ${x.aumento}×. Pasa a 10× y afina. ¿No gira el revólver? Perillas, «Girar revólver».`;
        });
        d.addEventListener("guia-terminada", () => hecho("Terminaste la guía. Ya puedes volver."));
      }, () => {});
    }, "principal grande"),
    S.micro ? p(S.microSaltado ? "Seguiste sin enfocar. Puedes volver a intentarlo cuando quieras." : "Ya enfocaste: puedes seguir.", S.microSaltado ? "tenue" : "bien")
      : S.microAbierto ? boton("No pude enfocar: seguir de todos modos", () => { sesion.error("micro-sin-enfocar"); S.micro = true; S.microSaltado = true; guardar(); pintar(); }, "chico") : null,
    hueco("La laminilla del misterio todavía no se mira dentro del microscopio: va en un visor sencillo, con su foto real, en el paso que sigue. El microscopio aquí solo es la práctica de enfocar."),
  ],
  muestra: () => {
    const v = visor(S.muestra), caja = h("div", { class: "observa" });
    function preguntas() {
      caja.replaceChildren();
      if (!v.nitida()) { caja.append(p("Cuando esté enfocada vas a marcar lo que ves.", "tenue")); return; }
      // una pregunta a la vez, junto a la foto (que se queda arriba): las ya contestadas quedan en un renglón
      const i = OBSERVAR.findIndex((o) => !S.obs[o.id]), hechas = OBSERVAR.filter((o) => S.obs[o.id]);
      if (hechas.length) caja.append(h("ul", { class: "hechas" }, hechas.map((o) => h("li", {}, o.opciones.find(([id]) => id === S.obs[o.id])?.[1]))));
      if (i < 0) {
        caja.append(p("Ya marcaste las tres cosas. Puedes seguir.", "bien"), boton("Cambiar lo que marqué", () => { S.obs = {}; guardar(); preguntas(); actualizar(); }, "chico"));
        return;
      }
      const o = OBSERVAR[i];
      caja.append(p(`Pregunta ${i + 1} de ${OBSERVAR.length} · mira la foto antes de contestar`, "cuenta"), h("h3", {}, o.pregunta),
        opciones(o.id, barajar(o.opciones, o.id.length), null, (id) => {
          if (id === M().obs[o.id]) { S.obs[o.id] = id; aviso.textContent = ""; suena.acierta(); }
          else { sesion.error("obs-" + o.id); aviso.textContent = o.mira; v.irA(M().zona); }
          guardar(); preguntas(); actualizar();
          caja.scrollIntoView({ block: "start" });     // la pregunta que sigue queda pegada bajo la foto (en pantallas bajas se escondía detrás)
        }));
    }
    const aviso = p("", "aviso"); aviso.setAttribute("role", "status");
    v.alCambiar(() => { preguntas(); actualizar(); });
    preguntas();
    return [p("Esta es la laminilla sin etiqueta. Primero enfócala."), v.el, caja, aviso];
  },
  respuesta: () => {
    const cont = h("div", {}), r = M().reino;
    function pintaR() {
      const aviso = p("", "aviso"); aviso.setAttribute("role", "status");
      cont.replaceChildren(
        h("ul", { class: "lo-visto" }, OBSERVAR.map((o) => h("li", {}, o.opciones.find(([id]) => id === S.obs[o.id])?.[1] || "—"))),
        h("h3", {}, "La laminilla es de…"), opciones("reino", [["planta", "Planta"], ["animal", "Animal"]], S.reino, (id) => { S.reino = id; S.resuelta = false; guardar(); pintaR(); actualizar(); if (S.resuelta) suena.acierta(); }),
        h("h3", {}, "Lo sé porque…"), opciones("razon", barajar(RAZONES.map((x) => [x.id, x.texto]), 3), S.razon, (id) => { S.razon = id; S.resuelta = false; guardar(); pintaR(); actualizar(); if (S.resuelta) suena.acierta(); }),
        aviso);
      if (!S.reino || !S.razon) return;
      const raz = RAZONES.find((x) => x.id === S.razon);
      if (S.reino === r && raz.de === r) {
        S.resuelta = true; guardar();
        cont.append(p(`Sí: es de ${r}, y tu razón lo demuestra.`, "bien"), porque(r), etiqueta());
      } else {
        sesion.error(S.reino !== r ? "reino" : "razon-" + raz.id);
        aviso.textContent = raz.de === "ninguno" ? raz.si
          : S.reino === r ? "Acertaste el reino, pero esa razón es del otro reino y no es lo que marcaste aquí. ¿Qué viste que solo tenga este?"
          : raz.de === r ? "Tu razón sí es lo que viste, pero apunta al otro reino. Revisa cuál de los dos tiene eso."
          : "Eso no es lo que marcaste en esta laminilla. Mira otra vez tus tres observaciones.";
      }
    }
    function etiqueta() {
      const e = S.etiqueta, bien = etiquetaBien;
      const pone = (k, id) => {
        const antes = bien(); e[k] = id; guardar(); pinta(); actualizar();
        if (bien() && !antes) { suena.acierta(); anotaLaminilla(); }
      };
      const caja = h("div", { class: "etiqueta-caja" });
      const pinta = () => {
        caja.replaceChildren(h("h3", {}, "Escribe su etiqueta"),
          h("div", { class: "etiqueta", "aria-label": "La etiqueta de la laminilla" }, h("b", {}, e.que ? QUE_ES[e.que] : "¿Qué es?"), h("span", {}, r === "planta" ? "Planta" : "Animal"),
            h("small", {}, e.evidencia ? (e.evidencia === "planta" ? "Tiene pared celular" : "Solo tiene membrana") : "¿Cómo lo supe?")),
          opciones("que", Object.entries(QUE_ES), e.que, (id) => pone("que", id)),
          opciones("evidencia", [["planta", "Tiene pared celular"], ["animal", "Solo tiene membrana"]], e.evidencia, (id) => pone("evidencia", id)),
          e.que && e.evidencia ? p(bien() ? "Etiqueta lista." : "La etiqueta no cuadra con lo que encontraste: en la caja solo había cebolla (planta) y mejilla (animal).", bien() ? "bien" : "aviso") : null);
      };
      pinta(); return caja;
    }
    pintaR();
    return [p("Esto fue lo que viste:"), cont];
  },
  prediccion: () => [
    p(M().reino === "planta" ? "Ya sabes que tu laminilla es de cebolla. Ahora vas a ponerle una gota de agua con sal a una célula de cebolla."
      : "En la caja también estaba la laminilla de cebolla, la de planta. Ahora vas a ponerle una gota de agua con sal a una de sus células."),
    h("h3", {}, predice.texto),
    // si ya lo vio en la célula, no se le pide adivinar (regla de Tlamatini): se queda lo que dijo
    celulaVista() ? p(`Tu predicción: «${OPCIONES.find((o) => o.id === S.prediccion)?.texto || "—"}». Ya la comprobaste en la célula.`)
      : opciones("prediccion", OPCIONES.map((o) => [o.id, o.texto]), S.prediccion, (id) => { S.prediccion = id; guardar(); pintar(); }),
    S.prediccion && !celulaVista() ? p("Anotado. Aquí no hay respuesta mala: en el paso que sigue lo compruebas.", "bien") : null,
  ],
  celula: () => {
    leerCelula();
    const c = S.celula, baja = pantallaBaja();
    return [
      p("En la mesa hay frascos con agua con sal y agua de la llave. Pon gotas de agua con sal junto al cubreobjetos y jala del otro lado con el papel. Luego haz lo mismo con agua."),
      baja ? p("En esta pantalla la célula abre en su propia página. Al terminar, toca «Volver a la unidad», arriba.", "tenue") : null,
      boton(c.despegada ? "Abrir otra vez la célula" : "Abrir la célula", () => {
        c.abierta = true; guardar();
        if (pantallaBaja()) { location.href = URL_CELULA; return; }
        abrirMarco(URL_CELULA, "Célula de cebolla", (w) => {
          const e = w && w.__sub && w.__sub.listo() ? w.__sub.estado() : null;
          if (!e) { $("marco-estado").textContent = "Cargando la célula…"; return; }
          if (e.despegada) seDespego();
          if (e.recuperada && !c.recuperada) { c.recuperada = true; guardar(); }
          $("marco-estado").textContent = !c.despegada ? "Falta: agua con sal, y jalar con el papel."
            : !c.recuperada ? "Se despegó. Prueba con agua de la llave, o vuelve." : "Listo: regresó a su lugar.";
        }, () => {});
      }, "principal grande"),
      h("ul", { class: "lista-hecho" }, h("li", { "data-hecho": String(c.despegada) }, "Lo de adentro se despegó de la orilla"), h("li", { "data-hecho": String(c.recuperada) }, "Con agua, regresó a su lugar")),
      c.despegada ? h("div", { class: "porque" }, h("p", { id: "compara" }, comparar()), regla("plasmolisis"))
        : c.saltada ? h("div", {}, h("p", { id: "compara" }, comparar()), porque("plasmolisis"))
        : c.abierta ? boton("No pude despegarla: seguir de todos modos", () => { sesion.error("celula-sin-despegar"); c.saltada = true; guardar(); pintar(); }, "chico") : null,
    ];
  },
  cuaderno: () => {
    leerCelula();
    const loQuePaso = comparar();
    const [texto, guardaMotor] = compara.acciones.at(-1);                    // «Guardar en mi cuaderno», el botón de Tlamatini
    const caja = h("div", { id: "guardar" }, boton(texto, guardaMotor, "principal grande"));
    revisarGuardado(caja);
    return [
      p("Esto es lo que va a tu cuaderno, con la foto de tu laminilla. Se queda solo en este aparato."),
      h("dl", { class: "resumen" }, [...hallado(), ["Predicción y lo que pasó", loQuePaso || "—"]].flatMap(([k, v]) => [h("dt", {}, k), h("dd", {}, v)])),
      caja, boton("Abrir mi cuaderno", () => C.abrir()),
    ];
  },
  prueba: () => {
    const clave = otra(), m = MUESTRAS[clave], R = S.reto || (S.reto = {}), cont = h("div", {});
    const v = visor(clave, { enfocada: true });
    const suenaReto = () => { if (R.reino === m.reino && RAZONES.find((x) => x.id === R.razon)?.de === m.reino) suena.acierta(); };
    function pintaP() {
      const hechoReto = R.reino && R.razon;
      const raz = RAZONES.find((x) => x.id === R.razon);
      cont.replaceChildren(
        h("h3", {}, "Reto: otra laminilla sin etiqueta"), v.el,
        opciones("reto-reino", [["planta", "Planta"], ["animal", "Animal"]], R.reino, (id) => { if (!hechoReto) { R.reino = id; guardar(); pintaP(); suenaReto(); } }),
        opciones("reto-razon", barajar(RAZONES.map((x) => [x.id, x.texto]), 5), R.razon, (id) => { if (!hechoReto) { R.razon = id; guardar(); pintaP(); suenaReto(); } }),
        hechoReto ? p(R.reino === m.reino && raz.de === m.reino ? `Bien: es de ${m.reino}.` : `Es de ${m.reino}. ${PORQUE[m.reino][0]}`, R.reino === m.reino && raz.de === m.reino ? "bien" : "aviso") : null,
        hechoReto ? boton("Intentar el reto otra vez", () => { S.reto = {}; guardar(); pintar(); }, "chico") : null,
        ...PREGUNTAS.flatMap((pr, i) => {
          const dada = S.prueba[i];
          return [h("h3", {}, `${i + 1}. ${pr.pregunta}`),
            opciones("p" + i, pr.opciones.map((t, k) => [String(k), t]), dada, (k) => { if (dada == null) { S.prueba[i] = k; sesion.pregunta(Number(k) === pr.correcta); if (Number(k) === pr.correcta) suena.acierta(); guardar(); pintaP(); actualizar(); } }),
            dada != null ? p((Number(dada) === pr.correcta ? "Sí. " : "No. ") + pr.porque, Number(dada) === pr.correcta ? "bien" : "aviso") : null];
        }));
      const n = Object.keys(S.prueba).length;
      if (n === PREGUNTAS.length) {
        const bien = PREGUNTAS.filter((pr, i) => Number(S.prueba[i]) === pr.correcta).length;
        cont.append(p(`Terminaste: ${bien} de ${PREGUNTAS.length} preguntas bien.`, "fuerte"), boton("Contestar otra vez", () => { S.prueba = {}; guardar(); pintar(); }, "chico"));
      }
    }
    pintaP();
    return [p("Sin ayuda y sin prisa. Puedes repetirlo las veces que quieras."), cont];
  },
};
// qué falta para poder seguir (texto), o "" si ya se puede
const FALTA = {
  misterio: () => "",
  microscopio: () => (S.micro ? "" : "Abre el microscopio y sigue su guía hasta enfocar a 10×."),
  muestra: () => (Math.abs(S.foco - S.focoBueno) > 4 ? "Enfoca la laminilla." : OBSERVAR.every((o) => S.obs[o.id]) ? "" : "Marca las tres cosas que ves."),
  respuesta: () => (!S.resuelta ? "Elige el reino y una razón que lo demuestre." : etiquetaBien() ? "" : "Escribe la etiqueta."),
  prediccion: () => (S.prediccion ? "" : "Elige qué crees que va a pasar."),
  celula: () => (S.celula.despegada || S.celula.saltada ? "" : "Abre la célula y despega lo de adentro con agua con sal."),
  cuaderno: () => "",
  prueba: () => "Este es el último paso.",
};

// ---------------------------------------------------------------- pintar la página
const paso = () => PASOS[S.paso];
function actualizar() {
  const f = FALTA[paso()]();
  $("falta").textContent = f;
  const seguir = /** @type {HTMLButtonElement} */ ($("seguir"));
  seguir.disabled = !!f; seguir.hidden = S.paso === PASOS.length - 1;
  seguir.textContent = S.paso === 0 ? "Investigar" : "Seguir";
  /** @type {HTMLButtonElement} */ ($("atras")).disabled = S.paso === 0;
}
function pintar() {
  S.llego = Math.max(S.llego, S.paso);
  $("titulo").textContent = TITULOS[paso()];
  document.title = `${TITULOS[paso()]} · Lo vivo de cerca · Códice Vivo`;
  $("camino").replaceChildren(...PASOS.map((id, i) => h("li", { "aria-current": i === S.paso ? "step" : null, "data-visto": String(i <= S.llego) },
    h("button", { type: "button", disabled: i > S.llego, onclick: () => ir(i), "aria-label": `Paso ${i + 1} de ${PASOS.length}: ${NOMBRES[id]}` }, h("span", {}, String(i + 1)), h("em", {}, NOMBRES[id])))));
  $("paso").replaceChildren(...PINTA[paso()]().filter(Boolean));
  $("paso").dataset.paso = paso();
  actualizar(); guardar();
}
function ir(i, enfocar = true) {
  if (i < 0 || i >= PASOS.length || i > S.llego + 1) return;
  if (i > S.paso && FALTA[paso()]() && i > S.llego) return;
  S.paso = i; $("aviso-cuaderno").textContent = ""; pintar(); window.scrollTo(0, 0);
  if (enfocar) $("titulo").focus({ preventScroll: true });
  sesion.pasos(1);
}
$("seguir").addEventListener("click", () => { if (!FALTA[paso()]()) ir(S.paso + 1); });
$("atras").addEventListener("click", () => ir(S.paso - 1));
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
$("de-nuevo-si").addEventListener("click", () => { $("de-nuevo-seguro").hidden = true; S = nuevo(); sesion.reiniciar(); pintar(); window.scrollTo(0, 0); contarMisterio(); });

$("creditos-lista").replaceChildren(...Object.values(MUESTRAS).map((m) => h("li", {}, `«${m.credito.titulo}», ${m.credito.autor}, ${m.credito.licencia}. `, h("a", { href: m.credito.enlace, rel: "noopener" }, "Wikimedia Commons"), ". Recortada.")));
ponerAlDia();
pintar();
if (S.paso === 0 && S.llego === 0) contarMisterio();              // la primera vez; con avance guardado se cae directo en su paso
addEventListener("pageshow", (e) => { if (e.persisted) pintar(); });   // al volver de la célula con «atrás»: lee lo que dejó dicho
/** @type {any} */ (window).__unidad = { listo: true, C, T, estado: () => JSON.parse(JSON.stringify({ ...S, pasoId: paso(), falta: FALTA[paso()](), retoMuestra: otra(), marco: !marco.hidden, maestro: MAESTRO, baja: pantallaBaja() })) };
document.documentElement.dataset.listo = "1";
