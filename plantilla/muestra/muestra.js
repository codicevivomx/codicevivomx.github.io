// Muestra: lo que pasa al bajar después de la portada, y cómo se entra y se sale de una práctica. La portada se mueve sola con su propio guion.
/* global ic */      // interfaz/iconos.js es un guion clásico: index.html lo pide antes
import { movimientoReducido } from "../interactivos/kit/ajustes.js";

const $ = (id) => document.getElementById(id), quieto = movimientoReducido(), ancha = matchMedia("(min-width: 640px) and (min-aspect-ratio: 1/1)");
const tope = (v) => Math.min(1, Math.max(0, v)), suave = (v) => { v = tope(v); return v * v * (3 - 2 * v); };
const FUNDE = 70, PASO = 90;                                   // en centésimas de pantalla, como en muestra.css
const TRAMOS = [0, 3, 6.5, 13.5, 20];                          // en qué segundo del clip empieza cada paso; los pone fuentes/graba-probeta.mjs
const actos = [...document.querySelectorAll(".acto")].map((a) => ({ a, f: a.querySelector(".fija"), videos: [...a.querySelectorAll("video")] }));
const [noche, agua] = $("cielo").children, prueba = document.querySelector(".prueba"), dentro = document.querySelector(".dentro"), LIS = [...document.querySelectorAll("#como li")], MARCAS = [...document.querySelectorAll(".tramos i")];
$("arriba").innerHTML = ic("regresar"); $("regresa").innerHTML = ic("regresar");

// ---- los clips se piden cuando el acto ya casi llega: lo primero que baja es la portada
function pide(v) { let c = v.dataset.clip; if (v.dataset.pedido || !c) return; if (c.endsWith("-")) c += (v === dentro ? (ancha.matches ? "h" : "v") : ancha.matches ? "pc" : "cel") + ".mp4"; v.dataset.pedido = c; v.poster = c.replace(/mp4$/, "webp"); v.preload = "auto"; if (v !== prueba) { v.src = c; return; }
  // esta se baja entera (menos de 1 MB): así se puede brincar a cualquier paso aunque el servidor no mande pedazos
  const pon = (u) => { if (v.dataset.pedido !== c) return; v.src = u; if (paso >= 0) { paso = -1; pronto(); } }; fetch(c).then((r) => (r.ok ? r.blob() : Promise.reject())).then((b) => pon(URL.createObjectURL(b))).catch(() => pon(c)); }
ancha.addEventListener("change", () => { for (const v of [prueba, dentro]) { delete v.dataset.pedido; v.removeAttribute("src"); v.removeAttribute("poster"); pide(v); } paso = -1; mira(); });
const anda = (v, si) => { if (!v.src) return; if (si && !quieto) v.play().catch(() => {}); else v.pause(); };

// el dibujo se pinta una vez, sin que se vea, mientras está la portada: la primera vez el navegador se traba un cuarto de segundo, y pasaba a media bajada
const tibia = ({ f, videos: [v] }) => { const va = () => { if (f.dataset.ve === "si") return; f.classList.add("tibia"); anda(v, true); setTimeout(() => { f.classList.remove("tibia"); anda(v, f.dataset.ve === "si"); }, 500); }; if (v.readyState > 2) va(); else v.addEventListener("canplay", va, { once: true }); };

// el salón y los clips se bajan en cuanto la portada termina de armarse, sin esperar a que se deslice: la primera vez se trababa a medio camino
const adelanta = setInterval(() => { const P = window.__pagina; if (!P?.completa || P.T < 10.4) return; clearInterval(adelanta); P.cargarSalon().catch(() => {}).then(() => { for (const { videos } of actos) for (const v of videos) pide(v); tibia(actos[0]); }); }, 400);

// ---- los cinco pasos son una sola toma: al avanzar sigue corriendo; si se brinca, se funde
let paso = -1, fin = 0, salto = 0, vez = 0;
/** lleva la toma a un segundo y avisa cuando ya se ve ese cuadro */
const lleva = (t, luego) => { const va = () => { prueba.addEventListener("seeked", luego, { once: true }); prueba.currentTime = t; }; if (prueba.readyState) va(); else prueba.addEventListener("loadedmetadata", va, { once: true }); };
// preparar el agua tarda la primera vez: empieza mientras se ven los pasos
const alista = () => { clearTimeout(prepara.t); prepara.t = setTimeout(() => prepara($("abre").dataset.practica), 900); };
function cambia(i) {
  alista();
  const antes = paso; paso = i; LIS.forEach((l, k) => l.classList.toggle("puesto", k === i)); MARCAS.forEach((m, k) => m.classList.toggle("ya", k <= i));
  dentro.classList.toggle("puesta", i === 4); anda(dentro, i === 4); prueba.classList.toggle("puesta", i < 4); clearTimeout(salto); if (i === 4) { vez++; prueba.pause(); return; }
  fin = TRAMOS[i + 1] - 0.15; const t = prueba.currentTime, sigue = !quieto && i === antes + 1 && TRAMOS[i] - t < 1.2 && t < fin;
  const yo = ++vez, va = () => { if (yo !== vez) return; prueba.classList.add("puesta"); anda(prueba, true); };
  if (sigue || (antes < 0 && i === 0 && !quieto)) return va();
  prueba.classList.remove("puesta"); salto = setTimeout(() => lleva(quieto ? fin : TRAMOS[i], va), antes < 0 ? 0 : 260);
}
prueba.addEventListener("timeupdate", () => { if (prueba.currentTime >= fin) prueba.pause(); });

// ---- al bajar: cuánto se ve cada acto y de qué color va el fondo
let pedido = 0, abierta = null;
function mira() {
  pedido = 0; const lv = actos[0].f.offsetHeight / 100, S = actos.map(({ a }) => { const r = a.getBoundingClientRect(); return { s: -r.top / lv, queda: r.bottom / lv - 100 }; });
  noche.style.opacity = suave(S[0].s / FUNDE / 0.6); agua.style.opacity = suave(S[1].s / FUNDE);
  actos.forEach(({ f, videos }, i) => {
    const { s, queda } = S[i], ult = i === actos.length - 1, v = Math.min(suave((s / FUNDE - (i ? 0.4 : 0.52)) / (i ? 0.6 : 0.48)), ult ? 1 : suave((queda / FUNDE - 0.45) / 0.55));      // el que se va se despide antes de que llegue el otro: nunca se ven dos escenas encimadas. El salón, además, ya es de noche cuando llega el tlacuache
    f.style.setProperty("--v", v.toFixed(3)); f.classList.toggle("lejos", v <= 0); f.inert = v < 0.5; if (s > -160) videos.forEach(pide);
    if (ult) { if (v > 0) { const p = Math.min(4, Math.max(0, Math.floor((s - FUNDE) / PASO))); if (p !== paso) cambia(p); else if (f.dataset.ve !== "si" && p < 4 && prueba.currentTime < fin) anda(prueba, true); } else { prueba.pause(); dentro.pause(); } }
    else if ((v > 0) !== (f.dataset.ve === "si")) videos.forEach((x) => anda(x, v > 0));
    f.dataset.ve = v > 0 ? "si" : "no";
  });
  $("arriba").hidden = S[0].s < FUNDE * 0.75; document.getElementById("inicio").inert = S[0].s > FUNDE * 0.5;
}
const pronto = () => { pedido ||= requestAnimationFrame(mira); }; addEventListener("scroll", pronto, { passive: true }); addEventListener("resize", pronto);

/** Ir lejos sin recorrerlo todo: anochece, se llega y se vuelve a ver. */
async function viaja(id) {
  const v = $("velo"); v.classList.add("puesto"); await new Promise((r) => setTimeout(r, quieto ? 60 : 420));
  const a = id && $(id); scrollTo({ top: a ? a.getBoundingClientRect().top + scrollY + actos[0].f.offsetHeight * (FUNDE + 6) / 100 : 0, behavior: "instant" });
  requestAnimationFrame(() => requestAnimationFrame(() => v.classList.remove("puesto")));
}
$("arriba").onclick = () => viaja("");
// en la muestra, «Entrar al laboratorio» baja a verlo. shortcut: va a «Cómo funciona» mientras no exista la parte de las carteleras
document.addEventListener("click", (e) => { if (!e.target.closest?.(".entrar") || e.button || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); e.stopPropagation(); viaja("como"); }, true);

// ---- entrar a una práctica y regresar al mismo lugar. El botón «atrás» del celular también cierra
const P = $("practica"), dice = (t) => { $("aviso-p").textContent = t; }; let guardada = null;
/** la práctica cargada y sin verse; abre() la usa tal como esté. Al salir no se tira: volver a prepararla trababa la página 4 s */
function prepara(url) {
  if (abierta || guardada?.practica === url) return; guardada?.remove(); const m = guardada = document.createElement("iframe"); m.practica = url; m.title = "Práctica"; m.allow = "autoplay; fullscreen"; m.cargo = new Promise((r) => { m.onload = r; });
  m.src = new URL(url, document.baseURI).href; P.append(m);
}
function abre(url) {
  if (abierta) return; prepara(url); const m = guardada, yo = abierta = { m, foco: document.activeElement }; guardada = null;
  prueba.pause(); dentro.pause(); document.documentElement.classList.add("abierta"); dice(""); P.classList.remove("lista"); P.showModal(); history.pushState({ practica: url }, "");
  const lento = setTimeout(() => dice("Abriendo la práctica…"), 1200), t0 = performance.now();
  m.cargo.then(async () => {
    // lista: la pieza ya abrió y su dibujo ya se ve. Hasta entonces se queda la escena de atrás
    while (abierta === yo) { const w = m.contentWindow, app = m.contentDocument?.getElementById("app"), ya = w.__pieza?.abierta && (app?.dataset.agua || !m.contentDocument.getElementById("sin3d")?.hidden), T = performance.now() - t0; if (ya || (T > 5000 && w.__pieza?.abierta)) break; if (T > 20000 || (!app && T > 4000)) { clearTimeout(lento); return dice(navigator.onLine ? "No se pudo abrir. Regresa e intenta otra vez." : "No hay internet. Regresa e intenta otra vez."); } await new Promise((r) => setTimeout(r, 80)); }
    // su primer dibujo traba medio segundo y se comía el fundido: se dibuja casi transparente y se funde cuando ya van tres cuadros seguidos sin trabarse
    P.classList.add("asoma"); for (let bien = 0, a = performance.now(), t1 = a + 1500; bien < 3 && a < t1;) { await new Promise(requestAnimationFrame); const b = performance.now(); bien = b - a < 45 ? bien + 1 : 0; a = b; }
    clearTimeout(lento); P.classList.remove("asoma"); if (abierta === yo) { dice(""); P.classList.add("lista"); m.focus(); }
  });
}
function cierra() {
  const yo = abierta; if (!yo) return; abierta = null; P.classList.remove("lista"); document.documentElement.classList.remove("abierta");
  guardada = yo.m; setTimeout(() => { if (!abierta) P.close(); yo.foco?.focus?.({ preventScroll: true }); mira(); if (paso === 4) anda(dentro, true); else if (prueba.currentTime < fin) anda(prueba, true); }, quieto ? 200 : 600);
}
addEventListener("popstate", cierra); $("regresa").onclick = () => history.back(); P.addEventListener("cancel", (e) => { e.preventDefault(); history.back(); }); $("abre").onclick = (e) => abre(e.currentTarget.dataset.practica);
if (history.state?.practica) history.replaceState(null, "");      // si se recargó con la práctica abierta, se empieza en la página
mira(); window.__muestra = { mira, viaja, abre, ver: () => ({ paso, t: +prueba.currentTime.toFixed(2), actos: actos.map(({ f }) => f.style.getPropertyValue("--v")), abierta: !!abierta }) };
