// Página de inicio: une la escena con los botones. Si el 3D falla, el título, la información y el enlace siguen completos.
import { movimientoReducido } from "../interactivos/kit/ajustes.js";
import { crearEscena } from "./escena.js";
import { crearPop } from "./sonido.js";
import { RAFAGA } from "./elenco.js";
import { suave } from "./ritmo.js";

const $ = (id) => document.getElementById(id), T = window.TEXTOS, lienzo = $("lienzo"), marco = $("escenario"), url = new URLSearchParams(location.search);
const quieto = movimientoReducido(), prueba = url.has("prueba");      // ?prueba: el tiempo lo mueve la suite, no el reloj
const pop = crearPop(), raton = matchMedia("(hover: hover)").matches;
let S, pausada = quieto, visible = true, antes = 0, raf = 0;

const vivo = () => S && !pausada && visible && !document.hidden && !prueba;
function cuadro(ahora) {
  raf = 0; if (!vivo()) return;
  const dt = Math.min(0.05, (ahora - antes) / 1000); antes = ahora;
  if (dt > 0) { S.avanzar(dt); S.dibujar(dt); S.Q.cuadro(ahora); S.afinar(); invitar(); alumbrar(); }
  raf = requestAnimationFrame(cuadro);
}
// la tecla se asoma sola: una vez cuando le llega la ráfaga y después muy de vez en cuando, nunca al mismo paso
const tecla = document.querySelector(".entrar"); let asoma = RAFAGA + 0.75;
function invitar() {
  if (S.T < asoma) return;
  asoma = S.T + 19 + 17 * Math.random(); if (tecla.matches(":hover, :focus-visible, :active")) return;
  tecla.classList.add("asoma"); tecla.onanimationend = () => tecla.classList.remove("asoma");
}
function seguir() { if (!raf && vivo()) { antes = performance.now(); raf = requestAnimationFrame(cuadro); } }

// el nombre de la herramienta sale en una sola placa: en PC sobre ella; en el celular, debajo de la escena, donde no tapa nada
const placa = $("nombre");
function nombrar(id, dura = 0) {
  placa.textContent = nombre(id); clearTimeout(placa.reloj); placa.dataset.de = id;
  const L = (S.lugares()[id] || S.lugaresSalon()[id]); placa.style.setProperty("--x", L.x + L.w / 2 + "px"); placa.style.setProperty("--y", L.y + "px");
  placa.classList.add("puesta"); if (dura) placa.reloj = setTimeout(callar, dura);
}
function callar() { clearTimeout(placa.reloj); placa.classList.remove("puesta"); }
const nombre = (id) => (S.salon?.secretos.some((k) => k.id === id) ? (id === "tenochtitlan" ? T.templo : vistas.has(id) ? `${T[id]}. ${T.enConstruccion}` : T.asomarse) : S.actores.find((a) => a.def.id === id).manta?.puesta ? T.tapada : T[id]);
const vistas = new Set();      // las mantas del salón que ya se levantaron una vez
function botones() {
  const L = S.lugares();
  for (const id in L) {
    let b = marco.querySelector(`[data-id="${id}"]`);
    if (!b) {
      b = document.createElement("button"); b.type = "button"; b.className = "toque"; b.dataset.id = id;
      b.onclick = () => {
        const q = S.tocar(id); if (!q) return;
        if (q === "brinca") pop.sonar(0.35, 0); else pop.tela();
        b.setAttribute("aria-label", nombre(id)); nombrar(id, 1800);
        if (pausada) { for (let i = 0; i < 75; i++) S.avanzar(1 / 30); S.dibujar(); }     // en pausa se ve el resultado, sin animarlo
      };
      if (raton) { b.onpointerenter = () => nombrar(id); b.onpointerleave = callar; }
      b.onfocus = () => { if (b.matches(":focus-visible")) nombrar(id); }; b.onblur = callar;
      marco.append(b);
    }
    b.setAttribute("aria-label", nombre(id));
    const { x, y, w, h } = L[id], a = Math.max(w, 46), l = Math.max(h, 46);          // el mechero es delgado: su botón, no
    Object.assign(b.style, { left: x - (a - w) / 2 + "px", top: y - (l - h) / 2 + "px", width: a + "px", height: l + "px" });
  }
}
/** En el salón, cada manta es un botón: se levanta un poco y dice que está en construcción. La especial se quita y lleva a Historia. */
function botonesSalon() {
  const L = S.lugaresSalon();
  for (const id in L) {
    let b = marco.querySelector(`[data-id="${id}"]`);
    if (!b) {
      b = document.createElement("button"); b.type = "button"; b.className = "toque secreto"; b.dataset.id = id;
      b.onclick = () => {
        const q = S.salon.tocar(id); if (!q) return; pop.tela();
        if (q === "destapa") { callar(); b.remove(); const h = $("historia"), l = S.lugaresSalon()[id]; h.style.setProperty("--x", l.x + l.w / 2 + "px"); h.style.setProperty("--y", l.y + "px"); h.classList.add("puesta"); if (b === document.activeElement || !raton) h.focus({ preventScroll: true }); }
        else { vistas.add(id); nombrar(id, 2600); placa.textContent = T.enConstruccion; b.setAttribute("aria-label", nombre(id)); }
        if (pausada) { for (let i = 0; i < (q === "destapa" ? 100 : 36); i++) S.salon.avanzar(1 / 30); S.dibujar(); }
      };
      marco.append(b);
    }
    b.setAttribute("aria-label", nombre(id)); const { x, y, w, h } = L[id], a = Math.max(w, 48), l = Math.max(h, 48); Object.assign(b.style, { left: x - (a - w) / 2 + "px", top: y - (l - h) / 2 + "px", width: a + "px", height: l + "px" });
  }
}
// ---- las tres entradas. La cámara cruza: entra por el ocular, por la flama o por la puerta de la capilla, y del otro lado ya está el tema
const mundo = $("mundo"), MUNDOS = {
  microscopio: { fondo: "url(mundos/celula.svg)", forma: (r, x, y) => `circle(${r}px at ${x}px ${y}px)` },
  mechero: { fondo: "url(mundos/flama.svg)", forma: (r, x, y) => `ellipse(${r * 0.62}px ${r}px at ${x}px ${y}px)` },
  templo: { fondo: "url(../../historia/tenochtitlan/pagina/img/templo-pintada-960.webp)", forma: (r, x, y) => `polygon(${x - r}px ${y - r}px, ${x + r}px ${y - r}px, ${x + r}px ${y + r}px, ${x - r}px ${y + r}px)` },
};
let cruzando = false;
async function cruzar(id, a) {
  cruzando = true; callar(); inicio.classList.add("cruzando"); pop.tela(); const M = MUNDOS[id], luzLista = pedir(id);
  await S.cruzar(id); await Promise.race([luzLista, new Promise((r) => setTimeout(r, 500))]);
  const I = llego ? marcoSalon() : marco.getBoundingClientRect(), x = I.left + I.width / 2, y = I.top + I.height / 2, todo = Math.hypot(innerWidth, innerHeight) * 1.25;
  mundo.style.backgroundImage = M.fondo; mundo.style.transformOrigin = `${x}px ${y}px`; mundo.classList.add("abierto");
  mundo.animate([{ clipPath: M.forma(6, x, y), transform: "scale(1.5)" }, { clipPath: M.forma(todo * 0.16, x, y), transform: "scale(1.22)", offset: 0.45 }, { clipPath: M.forma(todo, x, y), transform: "scale(1)" }], { duration: 760, easing: "cubic-bezier(.5, 0, .2, 1)", fill: "forwards" }).finished.then(() => { if (cruzando) location.href = a.href; }, () => {});
}
function regresar() { if (!cruzando) return; cruzando = false; for (const x of mundo.getAnimations()) x.cancel(); mundo.classList.remove("abierto"); inicio.classList.remove("cruzando"); S?.volver(); S?.dibujar(); }
const pedir = (id) => { const u = /url\((.*)\)/.exec(MUNDOS[id].fondo)[1], i = new Image(); i.src = u; return i.decode().catch(() => {}); };
function entradas() {
  for (const a of document.querySelectorAll("[data-mundo]")) {
    const id = a.dataset.mundo;
    a.addEventListener("click", (e) => { if (!S || quieto || pausada || prueba || cruzando || e.button || e.ctrlKey || e.metaKey || e.shiftKey || !S.actores.find((A) => A.def.id === id)?.piezas) return; e.preventDefault(); cruzar(id, a); });
    const avisa = () => { pedir(id); if (S && !llego && !cruzando && !S.actores.find((A) => A.def.id === id)?.manta?.puesta) S.tocar(id); };      // lo que nombra el botón responde: así se sabe por dónde se entra
    if (raton) a.addEventListener("pointerenter", avisa); a.addEventListener("focus", () => { if (a.matches(":focus-visible")) avisa(); });
  }
  addEventListener("pageshow", regresar); addEventListener("keydown", (e) => { if (e.key === "Escape") regresar(); });
}
function medir() { if (S) { S.medir(); botones(); if (llego) botonesSalon(); S.dibujar(); } }
/** El título viaja de su lugar en la portada a la cápsula de arriba: aquí se mide cuánto. */
function guiar() {
  const t = document.querySelector("h1"), m = document.querySelector(".marca"); inicio.style.setProperty("--t", 0); inicio.style.setProperty("--tx", 0);
  const a = t.getBoundingClientRect(), b = m.getBoundingClientRect(), k = (b.width - 34) / a.width;
  for (const [n, v] of [["--dx", b.left + (b.width - a.width * k) / 2 - a.left + "px"], ["--dy", b.top + (b.height - a.height * k) / 2 - a.top + "px"], ["--ds", k]]) inicio.style.setProperty(n, v);
  luz = -1;
}

// ---- el viaje al salón: lo mueve el desplazamiento de la página; el botón solo desplaza por ti
const caja = $("viaje"), inicio = $("inicio"), paso = $("paso"); let ruta = null, abierto = null, llego = false;
/** La escena se queda fija y la página crece lo que dura el viaje. En el celular el alto cambia al esconderse la barra: solo cuenta el ancho. */
function trazar() {
  if (ruta?.w === innerWidth && (ruta.h === innerHeight || innerWidth < 900)) return; caja.style.height = ""; const H = inicio.offsetHeight, h = innerHeight, sobra = Math.max(0, $("capa").offsetHeight - h);
  ruta = { w: innerWidth, h, de: sobra, largo: Math.round(h * 1.9) }; inicio.style.top = -sobra + "px"; caja.style.height = H + ruta.largo + "px"; guiar();
}
function recorrer() {
  if (!S || !ruta) return; const p = Math.min(1, Math.max(0, (scrollY - ruta.de) / ruta.largo));
  if (p > 0.004 && !S.salon) S.cargarSalon().then(recorrer, (e) => { console.error("salón:", e); caja.style.height = ""; paso.hidden = true; });
  const q = quieto ? Math.round(p) : p > 0.004 ? p : 0; S.viaje.meta = q;
  if (pausada || quieto) { const nuevo = S.salon && !S.salon.listo; if (nuevo) { S.salon.listo = true; for (let i = 0; i < 75; i++) S.salon.avanzar(1 / 30); } S.saltar(q); S.avanzar(0); S.dibujar(); alumbrar(); }
}
/** Dónde cabe el salón: todo lo que se ve arriba de la hoja que se lee, en cualquier tamaño. */
function marcoSalon() {
  const I = inicio.getBoundingClientRect(), K = $("hoja-salon").getBoundingClientRect(), C = $("capa").getBoundingClientRect();
    return new DOMRect(I.left, C.top + 4, I.width, Math.max(120, K.top - C.top - 4));
}
/** Pasa el viaje a la hoja de estilos: por dónde va, cuánta luz hay y cuánto lleva de camino el título. */
let luz = -1;
function alumbrar() {
  const p = +S.viaje.p.toFixed(4), clave = p + "|" + S.viaje.luz.toFixed(2); if (clave === luz) return; luz = clave; const u = suave(p / 0.09), x = suave((p - 0.03) / 0.08);      // primero sube y se achica, luego se va a la orilla: así no pasa encima de los instrumentos
  for (const [n, v] of [["--p", p], ["--l", S.viaje.luz.toFixed(2)], ["--t", u.toFixed(4)], ["--tx", x.toFixed(4)]]) inicio.style.setProperty(n, v);
  inicio.classList.toggle("viajando", p > 0.03); inicio.classList.toggle("regresa", p > 0.5); if (p > 0.03) callar();
  const ya = p > 0.97 && !!S.salon; if (ya !== llego) { llego = ya; inicio.classList.toggle("llego", ya); if (ya) botonesSalon(); }
  $("hoja-inicio").inert = p > 0.14; $("hoja-salon").inert = p < 0.86; const si = p > 0.5; if (si === abierto) return; abierto = si; paso.setAttribute("aria-label", si ? T.volver : T.verSalon);
}
const rotular = (b, t) => { b.title = t; b.setAttribute("aria-label", t); };
const nitido = () => { for (const e of document.querySelectorAll(".ax")) e.toggleAttribute("data-nitido", S.Q.nivel === "ligera"); };
function poner(p) {
  pausada = p; $("pausa").classList.toggle("quieta", p); rotular($("pausa"), p ? T.seguir : T.pausar); seguir();
}

async function empezar() {
  S = await crearEscena({ lienzo, marco, marcoSalon, solo: url.get("solo"), alCargar: () => { botones(); if (quieto && S) S.dibujar(); }, alTronar: (m, i, tapado, obra) => { if (!quieto) obra ? pop.piedra(m) : pop.sonar(m, i, tapado); } });
  new ResizeObserver(medir).observe(marco);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; seguir(); }).observe(marco);
  document.addEventListener("visibilitychange", seguir);
  if (raton) addEventListener("pointermove", (e) => { S.puntero.x = e.clientX / innerWidth * 2 - 1; S.puntero.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  // en el celular, el dedo que recorre también mueve tantito los planos
  addEventListener("touchmove", (e) => { S.puntero.x = (e.touches[0].clientX / innerWidth * 2 - 1) * 0.8; }, { passive: true }); addEventListener("touchend", () => { S.puntero.x = 0; }, { passive: true });
  entradas(); $("mandos").hidden = false; poner(quieto);
  const son = (si) => { pop.activar(si); $("sonido").setAttribute("aria-pressed", si); rotular($("sonido"), si ? T.sonidoSi : T.sonidoNo); };
  son(false); $("sonido").onclick = () => { son(!pop.activo); pop.sonar(0.2, 0); };
  $("pausa").onclick = () => poner(!pausada);
  paso.hidden = false; alumbrar(); trazar(); addEventListener("scroll", recorrer, { passive: true }); addEventListener("resize", () => { trazar(); recorrer(); });
  paso.onclick = () => scrollTo({ top: abierto ? 0 : ruta.de + ruta.largo, behavior: quieto ? "auto" : "smooth" });
  paso.onpointerenter = paso.onfocus = () => S.cargarSalon().catch(() => {});      // se adelanta a la bajada cuando ya casi lo toca
  for (const b of document.querySelectorAll(".entrar, .mandos button, .paso")) b.addEventListener("pointerdown", () => pop.sonar(0.75, 0, true));
  const carga = S.cargar();
  if (quieto || prueba) { await carga; if (quieto) S.terminar(); S.dibujar(); }
  document.fonts?.ready.then(() => { guiar(); alumbrar(); medir(); });
  // vidrio sin desenfoque en equipos lentos: el desenfoque sobre 3D en movimiento es de lo que más cuesta
  setInterval(() => nitido(), 1500); nitido();
  window.__pagina = S; window.__alumbra = alumbrar; await carga; medir(); recorrer(); S.completa = true;
}
empezar().catch((e) => {
  console.error("inicio:", e); lienzo.hidden = true; for (const b of document.querySelectorAll(".toque, .mandos, .paso")) b.hidden = true; caja.style.height = "";
});
