// Página de inicio: une la escena con los botones. Si el 3D falla, el título, la información y el enlace siguen completos.
import { movimientoReducido } from "../interactivos/kit/ajustes.js";
import { crearEscena } from "./escena.js";
import { crearPop } from "./sonido.js";

const $ = (id) => document.getElementById(id), T = window.TEXTOS, lienzo = $("lienzo"), marco = $("escenario"), url = new URLSearchParams(location.search);
const quieto = movimientoReducido(), prueba = url.has("prueba");      // ?prueba: el tiempo lo mueve la suite, no el reloj
const pop = crearPop();
let S, pausada = quieto, visible = true, antes = 0, raf = 0;

const vivo = () => S && !pausada && visible && !document.hidden && !prueba;
function cuadro(ahora) {
  raf = 0; if (!vivo()) return;
  const dt = Math.min(0.05, (ahora - antes) / 1000); antes = ahora;
  if (dt > 0) { S.avanzar(dt); S.dibujar(dt); S.Q.cuadro(ahora); }
  raf = requestAnimationFrame(cuadro);
}
function seguir() { if (!raf && vivo()) { antes = performance.now(); raf = requestAnimationFrame(cuadro); } }

const nombre = (id) => (S.actores.find((a) => a.def.id === id).manta?.puesta ? T.tapada : T[id]);
function botones() {
  const L = S.lugares();
  for (const id in L) {
    let b = marco.querySelector(`[data-id="${id}"]`);
    if (!b) {
      b = document.createElement("button"); b.type = "button"; b.className = "toque"; b.dataset.id = id; b.append(document.createElement("span"));
      b.onclick = () => {
        const q = S.tocar(id); if (!q) return;
        if (q === "brinca") pop.sonar(0.35, 0); else pop.tela();
        b.firstChild.textContent = nombre(id);
        b.classList.add("dicho"); clearTimeout(b.reloj); b.reloj = setTimeout(() => b.classList.remove("dicho"), 1600);
        if (pausada) { for (let i = 0; i < 75; i++) S.avanzar(1 / 30); S.dibujar(); }     // en pausa se ve el resultado, sin animarlo
      };
      marco.append(b);
    }
    b.firstChild.textContent = nombre(id);
    Object.assign(b.style, { left: L[id].x + "px", top: L[id].y + "px", width: L[id].w + "px", height: L[id].h + "px" });
  }
}
function medir() { if (S) { S.medir(); botones(); S.dibujar(); } }
function poner(p) {
  pausada = p; $("pausa").classList.toggle("quieta", p); $("pausa").lastElementChild.textContent = p ? T.seguir : T.pausar; $("pausa").title = p ? T.seguir : T.pausar; seguir();
}

async function empezar() {
  S = await crearEscena({ lienzo, marco, solo: url.get("solo"), alCargar: () => { botones(); if (quieto && S) S.dibujar(); }, alTronar: (m, i, tapado) => { if (!quieto) pop.sonar(m, i, tapado); } });
  new ResizeObserver(medir).observe(marco);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; seguir(); }).observe(marco);
  document.addEventListener("visibilitychange", seguir);
  if (matchMedia("(hover: hover)").matches) addEventListener("pointermove", (e) => { S.puntero.x = e.clientX / innerWidth * 2 - 1; S.puntero.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  $("pausa").hidden = $("sonido").hidden = false; poner(quieto);
  const son = (si) => { pop.activar(si); $("sonido").setAttribute("aria-pressed", si); $("sonido").title = $("sonido").lastElementChild.textContent = si ? T.sonidoSi : T.sonidoNo; };
  son(false); $("sonido").onclick = () => { son(!pop.activo); pop.sonar(0.2, 0); };
  $("pausa").onclick = () => poner(!pausada);
  const carga = S.cargar();
  if (quieto || prueba) { await carga; if (quieto) S.terminar(); S.dibujar(); }
  document.fonts?.ready.then(medir);
  window.__pagina = S; await carga; medir(); S.completa = true;
}
empezar().catch((e) => {
  console.error("inicio:", e); lienzo.hidden = true; for (const b of document.querySelectorAll(".toque, .mandos button")) b.hidden = true;
});
