// Kit · Tlamatini, «¿Por qué?» (docs/por-que.md): cuando un paso o un error YA ocurrió, deja un botón con su pregunta. El
// alumno lo toca y ve tres escalones, de uno en uno: qué pasó, por qué y la regla. Nunca se abre solo ni detiene la práctica.
// Los textos viven en contenido/por-que/<pieza>.json y de ahí se leen: aquí no hay copias. Si no se pueden leer, no sale nada.
//
//   const PQ = crearPorQue({ pieza: "balanza" });       // va en .zona-conocer: la cámara del kit ya deja libre esa franja
//   PQ.guia(pasos, G.paso);                             // en alCambiarPaso de crearGuiame (se puede llamar en cada cuadro)
//   PQ.ocurrio("error", id);                            // donde la pieza cuenta el error («aviso» y «pregunta» también sirven)
//
// Un momento puede traer «casos»: [{ "si": "recuperacion < 98", "que_paso": "…" }]. Entonces la pieza da su estado y sale el texto de lo
// que de verdad pasó: crearPorQue({ pieza, estado: () => L.derivar(E) }). Sin «estado» sale el texto general.
//
// En una página sin .zona-conocer (con pasos propios): crearPorQue({ pieza, en: <un elemento que la página no vuelva a pintar> });
// ahí se abre en su lugar, empujando lo de abajo (docs/receta-conectar-pieza.md §4).
//
// Un solo botón a la vez: lo más nuevo reemplaza a lo anterior, menos mientras se está leyendo o con un dedo en la pantalla
// (sale al cerrar o al soltar). Estilos: kit/por-que.css.
import { compilar } from "./condicion.js";
import { vestir } from "./interfaz.js";

const SEGURIDAD = new Set(["huele_a_gas"]);              // excepción aprobada: la instrucción se ve completa sin tocar nada
const ESCALONES = [["que_paso", "Qué pasó"], ["por_que", "Por qué"], ["regla", "La regla"]];

/** @param {{ pieza: string, en?: Element | null, estado?: () => Record<string, any> }} opciones */
export function crearPorQue({ pieza, en = document.querySelector(".zona-conocer"), estado }) {
  const caja = document.createElement("section");
  caja.className = "cv-porque"; caja.setAttribute("aria-label", "¿Por qué?");
  caja.innerHTML = `<button type="button" class="porque-boton" aria-expanded="false" aria-controls="porque-panel" hidden><span class="porque-corto" aria-hidden="true">¿Por qué?</span><span class="porque-titulo"></span></button>
    <div id="porque-panel" class="porque-panel" hidden><p class="porque-texto"></p><div class="porque-escalones" role="group" aria-label="Escalones"></div></div>
    <p class="solo-lector" role="status"></p><p class="solo-lector" role="alert"></p>`;
  const [boton, panel, texto, fila, voz, alarma] = /** @type {any[]} */ ([".porque-boton", ".porque-panel", ".porque-texto", ".porque-escalones", "[role=status]", "[role=alert]"].map((s) => caja.querySelector(s)));
  let momentos = [], actual = null, dicho = null, espera = null, abierto = false, visto = 0;
  const dedos = new Set();
  const listo = fetch(new URL(`../../../contenido/por-que/${pieza}.json`, location.href)).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((d) => { momentos = d.momentos; return true; }).catch((e) => { console.warn(`por-que: sin textos de «${pieza}» (${e.message})`); return false; });

  const urge = (m) => !!m && SEGURIDAD.has(m.id);
  const rotulo = (k) => (k === 0 && urge(actual) ? "Qué hacer" : ESCALONES[k][1]);
  const pasos = ESCALONES.map((_, k) => {
    const b = document.createElement("button"); b.type = "button"; b.addEventListener("click", () => escalon(k)); fila.append(b); return b;
  });

  function escalon(k, decir = true) {
    visto = Math.max(visto, k);
    texto.textContent = dicho[ESCALONES[k][0]];
    pasos.forEach((b, i) => { b.textContent = rotulo(i); b.hidden = i > visto + 1; b.setAttribute("aria-pressed", String(i === k)); });   // solo se ofrece el que sigue
    if (decir) voz.textContent = `${rotulo(k)}: ${texto.textContent}`;
  }
  function abrir(v, decir = true) {
    abierto = v; panel.hidden = !v; caja.classList.toggle("abierto", v); boton.setAttribute("aria-expanded", String(v));
    if (v) escalon(0, decir);
    else { voz.textContent = ""; alarma.textContent = ""; soltar(); }
    medir();
  }
  // hasta dónde llega el panel, para que «Soltar» (kit/maitl.js) se ponga encima y no tape la pregunta (25 dic, lo vio C en la balanza). El alto cambia
  // con el texto. Solo cuenta si ocupa el centro de la escena, donde sale «Soltar»: en PC el panel puede ir a un lado
  function medir() {
    const esc = /** @type {HTMLElement | null} */ (caja.closest(".escena")); if (!esc) return;
    const e = esc.getBoundingClientRect(), q = caja.getBoundingClientRect(), centro = (e.left + e.right) / 2;
    if ((abierto || (urge(actual) && !boton.hidden)) && q.height && q.left < centro + 80 && q.right > centro - 80) esc.style.setProperty("--porque-alto", `${Math.round(e.bottom - q.top)}px`);
    else esc.style.removeProperty("--porque-alto");
  }
  if (typeof ResizeObserver === "function") new ResizeObserver(medir).observe(caja);
  addEventListener("resize", medir);
  function soltar() { if (espera && !abierto && !dedos.size) { const m = espera; espera = null; poner(m); } }
  function mostrar(m) {
    if (urge(m) ? m === actual && abierto : m === actual) return;
    if (!urge(m) && (abierto || dedos.size)) { espera = m; return; }
    if (urge(m) && abierto) espera ||= actual;           // lo que leía lo espera
    poner(m);
  }
  function poner(m) {
    if (caja.contains(document.activeElement)) boton.focus();
    actual = m; visto = 0;
    dicho = { ...m, ...(estado && m.casos?.find((c) => compilar(c.si)?.(estado()))) };
    boton.querySelector(".porque-titulo").textContent = dicho.titulo; boton.hidden = false; caja.classList.toggle("urge", urge(m));
    if (!urge(m)) { voz.textContent = `Hay una explicación: ${dicho.titulo}`; return; }
    abrir(true, false); alarma.textContent = `${dicho.titulo} ${dicho.que_paso}`;
  }
  const buscar = (campo, valores) => momentos.find((m) => m.sale[campo] && valores.includes(m.sale[campo]));

  // error, aviso o pregunta que acaba de ocurrir
  function ocurrio(campo, valor) { return listo.then(() => { const m = buscar(campo, [valor]); if (m) mostrar(m); return m?.id ?? null; }); }

  // los pasos que se cumplieron desde la vez pasada. La primera vez con una guía solo toma nota: lo que ya estaba hecho no cuenta
  let lista = null, hechos = 0;
  function guia(ps, n) {
    if (ps !== lista || n < hechos) { lista = ps; hechos = n; if (!urge(actual)) limpiar(); return; }
    if (n === hechos) return;
    const nuevos = ps.slice(hechos, n).reverse(); hechos = n;
    listo.then(() => { for (const p of nuevos) { const m = buscar("paso", [p.id, p.titulo]); if (m) { mostrar(m); return; } } });   // el microscopio no tiene ids: usa el título
  }
  function limpiar() { espera = null; if (abierto) abrir(false); actual = null; boton.hidden = true; voz.textContent = ""; }

  boton.addEventListener("click", () => abrir(!abierto));
  caja.addEventListener("keydown", (e) => { if (e.key === "Escape" && abierto) { e.stopPropagation(); boton.focus(); abrir(false); } });
  addEventListener("pointerdown", (e) => dedos.add(e.pointerId), true);
  for (const t of ["pointerup", "pointercancel"]) addEventListener(t, (e) => { dedos.delete(/** @type {PointerEvent} */ (e).pointerId); soltar(); }, true);
  if (en) en.append(vestir(caja, en)); else console.warn("por-que: no hay .zona-conocer; di dónde va con «en»");
  const PQ = { listo, guia, ocurrio, limpiar, momentos: () => momentos, estado: () => ({ id: actual?.id ?? null, abierto, espera: espera?.id ?? null }) };
  /** @type {any} */ (caja).porQue = PQ;                 // para las pruebas: document.querySelector(".cv-porque").porQue
  return PQ;
}
