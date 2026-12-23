// Página de inicio: une la escena con los botones. Si el 3D falla, el título, la información y el enlace siguen completos.
import { movimientoReducido } from "../interactivos/kit/ajustes.js";
import { crearEscena } from "./escena.js";
import { crearPop } from "./sonido.js";
import { RAFAGA } from "./elenco.js";

const $ = (id) => document.getElementById(id), T = window.TEXTOS, lienzo = $("lienzo"), marco = $("escenario"), url = new URLSearchParams(location.search);
const quieto = movimientoReducido(), prueba = url.has("prueba");      // ?prueba: el tiempo lo mueve la suite, no el reloj
const pop = crearPop(), raton = matchMedia("(hover: hover)").matches;
let S, pausada = quieto, visible = true, antes = 0, raf = 0;

const vivo = () => S && !pausada && visible && !document.hidden && !prueba;
function cuadro(ahora) {
  raf = 0; if (!vivo()) return;
  const dt = Math.min(0.05, (ahora - antes) / 1000); antes = ahora;
  if (dt > 0) { S.avanzar(dt); S.dibujar(dt); S.Q.cuadro(ahora); S.afinar(); invitar(); abrir(); alumbrar(); }
  raf = requestAnimationFrame(cuadro);
}
// la tecla se asoma sola: una vez cuando le llega la ráfaga y después muy de vez en cuando, nunca al mismo paso
const tecla = document.querySelector(".entrar"); let asoma = RAFAGA + 0.75;
function invitar() {
  if (S.T < asoma) return;
  asoma = S.T + 19 + 17 * Math.random(); if (tecla.matches(":hover, :focus-visible, :active")) return;
  tecla.classList.add("asoma"); tecla.firstChild.onanimationend = () => tecla.classList.remove("asoma");
}
function seguir() { if (!raf && vivo()) { antes = performance.now(); raf = requestAnimationFrame(cuadro); } }

// el nombre de la herramienta sale en una sola placa: en PC sobre ella; en el celular, en la orilla del recuadro, donde no tapa nada
const placa = $("nombre");
function nombrar(id, dura = 0) {
  placa.textContent = nombre(id); clearTimeout(placa.reloj); placa.dataset.de = id;
  const L = S.lugares()[id]; placa.style.setProperty("--x", L.x + L.w / 2 + "px"); placa.style.setProperty("--y", L.y + "px");
  placa.classList.add("puesta"); if (dura) placa.reloj = setTimeout(callar, dura);
}
function callar() { clearTimeout(placa.reloj); placa.classList.remove("puesta"); }
const nombre = (id) => (S.actores.find((a) => a.def.id === id).manta?.puesta ? T.tapada : T[id]);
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
function medir() { if (S) { S.medir(); botones(); S.dibujar(); } }

// ---- el viaje al salón: lo mueve el desplazamiento de la página; el botón solo desplaza por ti
const caja = $("viaje"), inicio = $("inicio"), paso = $("paso"); let ruta = null, abierto = false;
/** El inicio se queda fijo y la página crece lo que dura el viaje. En el celular el alto cambia al esconderse la barra: solo cuenta el ancho. */
function trazar() {
  if (ruta?.w === innerWidth) return; caja.style.height = ""; const H = inicio.offsetHeight, h = innerHeight;
  ruta = { w: innerWidth, de: Math.max(0, H - h), largo: Math.round(h * 1.25) }; inicio.style.top = Math.min(0, h - H) + "px"; caja.style.height = H + ruta.largo + "px";
}
function recorrer() {
  if (!S || !ruta) return; const p = Math.min(1, Math.max(0, (scrollY - ruta.de) / ruta.largo));
  if (p > 0.004 && !S.salon) S.cargarSalon().then(recorrer, (e) => { console.error("salón:", e); caja.style.height = ""; paso.hidden = true; });
  const q = quieto ? Math.round(p) : p > 0.004 ? p : 0; S.viaje.meta = q;
  if (pausada || quieto) { const nuevo = S.salon && !S.salon.listo; if (nuevo) { S.salon.listo = true; for (let i = 0; i < 75; i++) S.salon.avanzar(1 / 30); } S.saltar(q); S.avanzar(0); S.dibujar(); alumbrar(); }
  abrir(); hojear(q);
}
/** Dónde cabe el salón: en PC, junto al recuadro; en el celular, todo lo que se ve arriba de él (el título se va). */
function marcoSalon() {
  if (matchMedia("(min-width: 900px) and (min-aspect-ratio: 1/1)").matches) return marco.getBoundingClientRect();
  const I = inicio.getBoundingClientRect(), y = I.top + Math.max(0, I.height - innerHeight), fin = document.querySelector(".informacion").getBoundingClientRect().top - 4;
  return new DOMRect(I.left, y, I.width, Math.max(120, fin - y));
}
/** El lienzo crece a toda la pantalla mientras dura el viaje; al terminar de volver, cada botón regresa a su herramienta. */
function abrir() { const a = S.viaje.meta > 0 || S.viaje.p > 0; if (a !== inicio.classList.contains("abierto")) { inicio.classList.toggle("abierto", a); callar(); medir(); } }
function hojear(p) {      // el texto cambia a la mitad del camino, de una vez, sin moverse
  const si = p > 0.5; if (si === abierto && paso.dataset.listo) return; abierto = si; paso.dataset.listo = 1;
  inicio.classList.toggle("en-salon", si); $("hoja-inicio").inert = si; $("hoja-salon").inert = !si; $("paso-texto").textContent = si ? T.volver : T.verSalon;
}
let luz = -1; function alumbrar() { const l = +S.viaje.luz.toFixed(2); if (l !== luz) { luz = l; inicio.style.setProperty("--l", l); } }
const rotular = (b, t) => { b.title = t; b.setAttribute("aria-label", t); };
function poner(p) {
  pausada = p; $("pausa").classList.toggle("quieta", p); rotular($("pausa"), p ? T.seguir : T.pausar); seguir();
}

async function empezar() {
  S = await crearEscena({ lienzo, marco, marcoSalon, solo: url.get("solo"), alCargar: () => { botones(); if (quieto && S) S.dibujar(); }, alTronar: (m, i, tapado) => { if (!quieto) pop.sonar(m, i, tapado); } });
  new ResizeObserver(medir).observe(marco);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; seguir(); }).observe(marco);
  document.addEventListener("visibilitychange", seguir);
  if (raton) addEventListener("pointermove", (e) => { S.puntero.x = e.clientX / innerWidth * 2 - 1; S.puntero.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  $("pausa").hidden = $("sonido").hidden = false; poner(quieto);
  const son = (si) => { pop.activar(si); $("sonido").setAttribute("aria-pressed", si); rotular($("sonido"), si ? T.sonidoSi : T.sonidoNo); };
  son(false); $("sonido").onclick = () => { son(!pop.activo); pop.sonar(0.2, 0); };
  $("pausa").onclick = () => poner(!pausada);
  paso.hidden = false; hojear(0); trazar(); addEventListener("scroll", recorrer, { passive: true }); addEventListener("resize", () => { trazar(); recorrer(); });
  paso.onclick = () => scrollTo({ top: abierto ? 0 : ruta.de + ruta.largo, behavior: quieto ? "auto" : "smooth" });
  paso.onpointerenter = paso.onfocus = () => S.cargarSalon().catch(() => {});      // se adelanta a la bajada cuando ya casi lo toca
  for (const b of document.querySelectorAll(".entrar, .perilla, .paso")) b.addEventListener("pointerdown", () => pop.sonar(0.75, 0, true));
  const carga = S.cargar();
  if (quieto || prueba) { await carga; if (quieto) S.terminar(); S.dibujar(); }
  document.fonts?.ready.then(medir);
  window.__pagina = S; await carga; medir(); recorrer(); S.completa = true;
}
empezar().catch((e) => {
  console.error("inicio:", e); lienzo.hidden = true; for (const b of document.querySelectorAll(".toque, .perilla, .paso")) b.hidden = true; caja.style.height = "";
});
