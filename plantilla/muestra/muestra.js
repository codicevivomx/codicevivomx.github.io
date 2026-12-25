// Muestra: lo que pasa al bajar después de la portada, y cómo se entra y se sale de una práctica. La portada se mueve sola con su propio guion.
/* global ic */      // interfaz/iconos.js es un guion clásico: index.html lo pide antes
import { movimientoReducido } from "../interactivos/kit/ajustes.js";
import { pedirCierre } from "../interactivos/kit/cierre.js";
import { crearOrilla } from "../laboratorio/orillas.js";
import { crearToma } from "../laboratorio/toma.js";

const $ = (id) => document.getElementById(id), quieto = movimientoReducido(), ancha = matchMedia("(min-width: 640px) and (min-aspect-ratio: 1/1)");
const tope = (v) => Math.min(1, Math.max(0, v)), suave = (v) => { v = tope(v); return v * v * (3 - 2 * v); };
const FUNDE = 70, PASO = 90;                                   // en centésimas de pantalla, como en muestra.css
const TRAMOS = [0, 3, 6.5, 13.5, 20];                          // en qué segundo del clip empieza cada paso; los pone fuentes/graba-probeta.mjs
const actos = [...document.querySelectorAll(".acto")].map((a) => ({ a, f: a.querySelector(".fija"), videos: [...a.querySelectorAll("video")], n: +a.style.getPropertyValue("--pasos") }));
const [noche, agua, alba] = $("cielo").children, prueba = document.querySelector(".prueba"), dentro = document.querySelector(".dentro"), LIS = [...document.querySelectorAll("#como li")], MARCAS = [...document.querySelectorAll(".tramos i")];
$("arriba").innerHTML = ic("regresar"); $("regresa").innerHTML = ic("regresar");

// ---- los clips se piden cuando el acto ya casi llega: lo primero que baja es la portada
function pide(v) { let c = v.dataset.clip; if (v.dataset.pedido || !c) return; if (c.endsWith("-")) c += (v === dentro ? (ancha.matches ? "h" : "v") : ancha.matches ? "pc" : "cel") + ".mp4"; v.dataset.pedido = c; v.poster = c.replace(/mp4$/, "webp"); v.preload = "auto"; if (v !== prueba) { v.src = c; return; }
  // esta se baja entera (menos de 1 MB): así se puede brincar a cualquier paso aunque el servidor no mande pedazos
  const pon = (u) => { if (v.dataset.pedido !== c) return; v.src = u; if (paso >= 0) { paso = -1; pronto(); } }; if (enteros[c]) return pon(enteros[c]); fetch(c).then((r) => (r.ok ? r.blob() : Promise.reject())).then((b) => pon(enteros[c] = URL.createObjectURL(b))).catch(() => pon(c)); }
const enteros = {};
/** lo contrario de pide: un celular solo puede tener unos cuantos videos preparados a la vez. Se queda su primera imagen */
function deja(v) { if (!v.dataset.pedido) return; delete v.dataset.pedido; v.pause(); v.removeAttribute("src"); v.load(); if (v === prueba) paso = -1; }
ancha.addEventListener("change", () => { for (const v of [prueba, dentro]) { deja(v); v.removeAttribute("poster"); } paso = -1; mira(); });
const anda = (v, si) => { if (!v.src) return; if (si && !quieto) v.play().catch(() => {}); else v.pause(); };

// el dibujo se pinta una vez, sin que se vea, mientras está la portada: la primera vez el navegador se traba un cuarto de segundo, y pasaba a media bajada
const tibia = ({ f, videos: [v] }) => { const va = () => { if (f.dataset.ve === "si") return; f.classList.add("tibia"); setTimeout(() => f.classList.remove("tibia"), 500); }; if (v.readyState > 2) va(); else v.addEventListener("canplay", va, { once: true }); };

// el salón y los clips se bajan en cuanto la portada termina de armarse, sin esperar a que se deslice: la primera vez se trababa a medio camino
const adelanta = setInterval(() => { const P = window.__pagina; if (P) pronto(); if (!P?.completa || P.T < 10.4) return; clearInterval(adelanta); P.cargarSalon().catch(() => {}).then(() => { pide(actos[0].videos[0]); for (const { guion } of actos) guion?.alista?.(); tibia(actos[0]); }); }, 400);

// ---- los cinco pasos son una sola toma: al avanzar sigue corriendo; si se brinca, se funde
let paso = -1, fin = 0, salto = 0, vez = 0;
/** lleva la toma a un segundo y avisa cuando ya se ve ese cuadro */
const lleva = (t, luego) => { const va = () => { prueba.addEventListener("seeked", luego, { once: true }); prueba.currentTime = t; }; if (prueba.readyState) va(); else prueba.addEventListener("loadedmetadata", va, { once: true }); };
// mientras se ve de qué trata una práctica solo se bajan sus archivos. Abrirla escondida la dejaba dibujando todo el recorrido y trababa el celular
const alista = (que) => { clearTimeout(alista.t); alista.t = setTimeout(() => trae(que), 900); }, traidas = new Set(), direccion = (que) => new URL(`../interactivos/${PRACTICAS[que].ruta}/index.html`, document.baseURI).href;
async function trae(que) {
  if (traidas.has(que)) return; traidas.add(que); const u = direccion(que), baja1 = (x) => fetch(x, { priority: "low" }).then((r) => r.text());
  try { const d = new DOMParser().parseFromString(await baja1(u), "text/html"); for (const e of d.querySelectorAll('link[rel="modulepreload"], link[rel="preload"], link[rel="stylesheet"], script[src]')) baja1(new URL(e.getAttribute("href") || e.getAttribute("src"), u)).catch(() => {}); } catch { traidas.delete(que); }
}
/** el botón dice lo que abre: los primeros pasos son de la probeta y el último, de la célula */
function rotula(b, que, texto) { if (b.dataset.practica === que) return; b.dataset.practica = que; b.classList.add("cambia"); clearTimeout(rotula.t); rotula.t = setTimeout(() => { b.textContent = texto; b.classList.remove("cambia"); }, quieto ? 0 : 200); }
function cambia(i) {
  if (i === 4) rotula($("abre"), "celula", "Entrar a la célula"); else rotula($("abre"), "probeta", "Prueba con la probeta");
  alista($("abre").dataset.practica);
  const antes = paso; paso = i; LIS.forEach((l, k) => l.classList.toggle("puesto", k === i)); MARCAS.forEach((m, k) => m.classList.toggle("ya", k <= i));
  dentro.classList.toggle("puesta", i === 4); anda(dentro, i === 4); prueba.classList.toggle("puesta", i < 4); clearTimeout(salto); if (i === 4) { vez++; prueba.pause(); return; }
  fin = TRAMOS[i + 1] - 0.15; const t = prueba.currentTime, sigue = !quieto && i === antes + 1 && TRAMOS[i] - t < 1.2 && t < fin;
  const yo = ++vez, va = () => { if (yo !== vez) return; prueba.classList.add("puesta"); anda(prueba, true); };
  if (sigue || (antes < 0 && i === 0 && !quieto)) return va();
  prueba.classList.remove("puesta"); salto = setTimeout(() => lleva(quieto ? fin : TRAMOS[i], va), antes < 0 ? 0 : 260);
}
prueba.addEventListener("timeupdate", () => { if (prueba.currentTime >= fin) prueba.pause(); });
const como = { vivo: false, va(p) { if (p !== paso) cambia(p); else if (this.vivo) return; else if (p === 4) anda(dentro, true); else if (prueba.currentTime < fin) anda(prueba, true); this.vivo = true; }, para() { this.vivo = false; prueba.pause(); dentro.pause(); } };

// ---- las carteleras: al bajar cambia la escena, su orilla viva y su letrero. Se cargan de una en una
function cartelera({ a, f }) {
  const caja = f.querySelector(".escenas"), lis = [...f.querySelectorAll("ol > li")], tira = f.querySelector(".tira"), abajo = f.querySelector(".abajo"), orilla = crearOrilla(f.querySelector(".orilla"), { quieto });
  const ruta = (li) => new URL(`../laboratorio/${li.dataset.clip}-${ancha.matches ? "h" : "v"}`, document.baseURI).href; let i = -1, toma = null, vivo = false, x0 = null;
  const mide = () => { const e = parseFloat(getComputedStyle(a).getPropertyValue("--e")) || 1; orilla.medir({ arriba: abajo.getBoundingClientRect().top - f.getBoundingClientRect().top - 29 * e, alto: f.offsetHeight, e });
    // «data-baja»: hasta dónde llega lo que importa de la escena, en vertical y en horizontal. Si la orilla lo taparía, la escena sube
    const b = lis[i].dataset.baja?.split(" ")[+ancha.matches], W = f.offsetWidth, H = f.offsetHeight, R = Math.max(H, W / (ancha.matches ? 16 / 9 : 0.5)); toma.style.top = b ? Math.min(0, abajo.offsetTop - 90 * e - (H - R) / 2 - b * R) + "px" : ""; };
  const quita = (t) => { t.para(); t.querySelectorAll("video").forEach((v) => { v.removeAttribute("src"); v.load(); }); t.remove(); };
  function pon(k) {
    const li = lis[i = k], antes = toma; toma = crearToma(ruta(li), { quieto, clase: "toma" }); caja.append(toma); if (!antes) toma.style.transition = "none"; void toma.offsetWidth; toma.classList.add("puesta");
    if (antes) setTimeout(quita, quieto ? 0 : 640, antes);
    lis.forEach((l, j) => { l.classList.toggle("puesto", j === k); l.inert = j !== k; }); a.dataset.piel = li.dataset.piel; mide(); orilla.poner(li.dataset.piel); orilla.anda(vivo);
    [...tira.children].forEach((b, j) => b.setAttribute("aria-current", j === k)); const b = tira.children[k]; tira.scrollTo({ left: b.offsetLeft - tira.clientWidth / 2 + b.offsetWidth / 2, behavior: quieto ? "auto" : "smooth" });
    const p = li.querySelector("[data-practica]"); if (p) alista(p.dataset.practica);
  }
  const brinca = (k) => { if (k !== i && lis[k]) baja(a, k); };
  [...tira.children].forEach((b, k) => { b.onclick = () => brinca(k); });
  caja.addEventListener("pointerdown", (e) => { x0 = e.clientX; }); caja.addEventListener("pointerup", (e) => { const dx = e.clientX - x0; if (x0 != null && Math.abs(dx) > 50) brinca(i - Math.sign(dx)); x0 = null; });
  for (const q of ["pointermove", "pointerdown"]) addEventListener(q, (e) => { if (vivo && !abierta) orilla.toca(e.clientX, e.clientY, q === "pointermove" ? e.movementY || 0 : 14); }, { passive: true });
  addEventListener("resize", () => { if (toma) mide(); }); ancha.addEventListener("change", () => { if (toma) pon(i); fotos(); }); document.fonts?.ready.then(() => { if (toma) mide(); });
  const fotos = () => lis.forEach((li, j) => { const u = `url("${ruta(li)}.webp")`; tira.children[j].style.setProperty("--foto", u); });      // la misma imagen con la que empieza cada clip: así ninguna escena aparece vacía
  return { alista: fotos, va(p) { if (p !== i) pon(p); if (!vivo) { vivo = true; toma.anda(); orilla.anda(true); } }, para() { if (vivo) { vivo = false; toma.para(); orilla.anda(false); } if (toma && (!abierta || abierta.lista)) { quita(toma); toma = null; i = -1; } } };
}
for (const x of actos) x.guion = x.a.id === "como" ? como : x.a.classList.contains("carteles") ? cartelera(x) : null;
/** va a un paso de un acto; dentro del mismo acto la escena se funde sola */
const lugar = (a, k = 0) => a.getBoundingClientRect().top + scrollY + actos[0].f.offsetHeight * (FUNDE + 6 + PASO * k) / 100, baja = (a, k) => scrollTo({ top: lugar(a, k), behavior: "instant" });

// ---- al bajar: cuánto se ve cada acto y de qué color va el fondo
let pedido = 0, abierta = null;
function mira() {
  pedido = 0; const lv = actos[0].f.offsetHeight / 100, S = actos.map(({ a }) => { const r = a.getBoundingClientRect(); return { s: -r.top / lv, queda: r.bottom / lv - 100 }; });
  noche.style.opacity = suave(S[0].s / FUNDE / 0.6); agua.style.opacity = suave(S[1].s / FUNDE); window.__pagina?.tapar?.(!!abierta || S[0].s > FUNDE * 0.66);      // ya es de noche: la portada y su salón, abajo, no se dibujan
  alba.style.opacity = suave(S.at(-1).s / FUNDE);
  actos.forEach(({ f, videos, n, guion }, i) => {
    const { s, queda } = S[i], ult = i === actos.length - 1, v = Math.min(suave((s / FUNDE - (i ? 0.4 : 0.52)) / (i ? 0.6 : 0.48)), ult ? 1 : suave((queda / FUNDE - 0.45) / 0.55));      // el que se va se despide antes de que llegue el otro: nunca se ven dos escenas encimadas. El salón, además, ya es de noche cuando llega el tlacuache
    f.style.setProperty("--v", v.toFixed(3)); f.classList.toggle("lejos", v <= 0); f.inert = v < 0.5; videos.forEach(s > -200 && queda > -200 ? pide : deja); const si = v > 0 && !abierta;
    if (guion) { if (si) guion.va(Math.min(n - 1, Math.max(0, Math.floor((s - FUNDE) / PASO)))); else guion.para(); } else if (si !== (f.dataset.anda === "si")) videos.forEach((x) => anda(x, si));
    f.dataset.anda = si ? "si" : "no"; f.dataset.ve = v > 0 ? "si" : "no";
  });
  $("arriba").hidden = S[0].s < FUNDE * 0.75; document.getElementById("inicio").inert = S[0].s > FUNDE * 0.5;
}
const pronto = () => { pedido ||= requestAnimationFrame(mira); }; addEventListener("scroll", pronto, { passive: true }); addEventListener("resize", pronto);

/** Ir lejos sin recorrerlo todo: anochece, se llega y se vuelve a ver. */
async function viaja(id, k) {
  const v = $("velo"); v.classList.add("puesto"); await new Promise((r) => setTimeout(r, quieto ? 60 : 420));
  if (id) baja($(id), k); else scrollTo({ top: 0, behavior: "instant" });
  requestAnimationFrame(() => requestAnimationFrame(() => v.classList.remove("puesto")));
}
$("arriba").onclick = () => viaja(""); $("otra").onclick = () => viaja("laboratorio");
// en la muestra nada de la portada saca a otra página: «Célula» y «Flama» abren su práctica, «Tenochtitlan» baja a «En camino» y «Entrar al laboratorio», al laboratorio. El toque lo atrapa index.html (arma.mjs), aunque esto todavía no baje
const VA = { microscopio: () => abre("celula"), mechero: () => abre("flama"), templo: () => viaja("camino", 0), laboratorio: () => viaja("laboratorio") };

// ---- entrar a una práctica y regresar al mismo lugar. El botón «atrás» del celular también cierra
// toca: su propio «Empezar», para no pedir dos toques · lista: ya se puede ver · avisa: sabe callarse y guardar antes de que se quite (kit/cierre.js) · barra: en celular va debajo del botón de regresar; las demás llenan la pantalla
const sin3d = (d, id) => d.getElementById(id) && !d.getElementById(id).hidden;
const enCelula = { toca: "#b-haz", lista: (w, d) => d.body.dataset.etapa !== "portada" || d.getElementById("b-haz").hidden, avisa: true };
const PRACTICAS = {
  probeta: { ruta: "probeta-modelo", nombre: "la probeta", barra: true, lista: (w, d) => w.__pieza?.abierta && (d.getElementById("app").dataset.agua || sin3d(d, "sin3d")) },
  celula: { ruta: "entrar-celula", nombre: "la célula", ...enCelula }, canal: { ruta: "el-canal", nombre: "el canal", ...enCelula },
  flama: { ruta: "sub-flama", nombre: "la flama", toca: "[data-mini]", juego: "dialog.cv-mini", lista: (w, d) => d.querySelector(".cv-mini-caja")?.shadowRoot?.querySelector("#lienzo, #respaldo") },
};
const P = $("practica"), dice = (t, falla) => { $("aviso-p").textContent = t; $("aviso-p").classList.toggle("falla", !!falla); }; let yendose = null;
/** Una práctica solo existe mientras está abierta, y nunca hay dos: si la anterior todavía se está yendo, se espera. Dos dibujos en 3D no caben en un celular. */
async function abre(que) {
  if (abierta) return; clearTimeout(alista.t); const Q = PRACTICAS[que], m = document.createElement("iframe"), yo = abierta = { m, Q, foco: document.activeElement }; m.title = "Práctica"; m.allow = "autoplay; fullscreen"; m.className = "va";
  document.documentElement.classList.add("abierta"); dice(`Abriendo ${Q.nombre}…`); P.classList.remove("lista"); P.classList.toggle("llena", !Q.barra); if (!P.open) P.showModal(); history.pushState({ practica: que }, ""); mira();      // lo de atrás se detiene desde ahora
  const t0 = performance.now(); await yendose; if (abierta !== yo) return;
  const cargo = new Promise((r) => { m.onload = r; }); m.src = direccion(que); P.append(m);
  cargo.then(async () => {
    // lista: la pieza ya abrió y su dibujo ya se ve. Hasta entonces se queda la escena de atrás
    const d = m.contentDocument, w = m.contentWindow; if (Q.toca) { await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); d?.querySelector(Q.toca)?.click(); }      // al empezar ocupa la página 2 s: primero que salga dibujado el fundido y el aviso
    while (abierta === yo) { const T = performance.now() - t0; if (d?.body && Q.lista(w, d) || (T > 5000 && d && w.__pieza?.abierta)) break; if (T > 20000 || (T > 4000 && !d?.body?.childElementCount)) { return dice(navigator.onLine ? "No se pudo abrir. Regresa e intenta otra vez." : "No hay internet. Regresa e intenta otra vez.", true); } await new Promise((r) => setTimeout(r, 80)); }
    // su primer dibujo traba medio segundo y se comía el fundido: se dibuja casi transparente y se funde cuando ya van tres cuadros seguidos sin trabarse
    P.classList.add("asoma"); for (let bien = 0, a = performance.now(), t1 = a + 1500; bien < 3 && a < t1;) { await new Promise(requestAnimationFrame); const b = performance.now(); bien = b - a < 45 ? bien + 1 : 0; a = b; }
    P.classList.remove("asoma"); if (abierta !== yo) return; dice(""); P.classList.add("lista"); m.focus(); acompaña(yo, d); setTimeout(() => { if (abierta === yo) { yo.lista = true; mira(); } }, 700);      // ya no se ve lo de atrás: que descanse
  });
}
/** Un solo botón de regresar: mientras la práctica enseña el suyo (salir de la célula, salir del agua) o tiene algo abierto encima, el de la página se quita. */
function acompaña(yo, d) {
  let jugo = false; const ve = () => {
    if (abierta !== yo) return clearInterval(reloj); if (yo.Q.barra && !ancha.matches) return;
    const juego = yo.Q.juego && d.querySelector(yo.Q.juego); if (juego) jugo = true; else if (jugo) { clearInterval(reloj); return history.back(); }      // se cerró el minijuego: ya no hay nada que hacer ahí
    const ocupa = ["b-regresar", "chapa"].some((id) => sin3d(d, id)) || !!d.querySelector("dialog[open]"); $("regresa").classList.toggle("fuera", ocupa); $("regresa").inert = ocupa;
  }, reloj = setInterval(ve, 120); ve();
}
function cierra() {
  const yo = abierta; if (!yo) return; abierta = null; P.classList.remove("lista"); $("regresa").classList.remove("fuera"); $("regresa").inert = false; document.documentElement.classList.remove("abierta"); mira();
  const calla = yo.Q.avisa && yo.m.isConnected ? pedirCierre(yo.m) : yo.m.contentWindow?.__pieza?.pausar?.(), otra = yendose;      // que se calle y guarde de una vez, mientras se desvanece
  yendose = (async () => { await new Promise((r) => setTimeout(r, quieto ? 200 : 600)); if (!abierta) { P.close(); yo.foco?.focus?.({ preventScroll: true }); } yo.m.classList.remove("va"); await Promise.all([calla, otra]); suelta(yo.m); })();
}
/** Quita el marco y suelta su tarjeta gráfica: con solo quitarlo, el navegador la deja ocupada hasta que limpia la memoria. */
function suelta(m) {
  const busca = (r) => { for (const e of r?.querySelectorAll("*") || []) { if (e.shadowRoot) busca(e.shadowRoot); if (e.localName === "canvas") (e.getContext("webgl2") || e.getContext("webgl"))?.getExtension("WEBGL_lose_context")?.loseContext(); } };
  try { busca(m.contentDocument); } finally { m.remove(); }
}
addEventListener("popstate", cierra); $("regresa").onclick = () => history.back(); P.addEventListener("cancel", (e) => { e.preventDefault(); history.back(); }); document.addEventListener("click", (e) => { const b = e.target.closest?.("[data-practica]"); if (b) abre(b.dataset.practica); });
if (history.state?.practica) history.replaceState(null, "");      // si se recargó con la práctica abierta, se empieza en la página
mira(); window.__va = (q) => (VA[q] || VA.laboratorio)(); const pide1 = window.__pide || location.hash.slice(1); if (VA[pide1]) __va(pide1);
window.__muestra = { mira, viaja, abre, baja: (id, k) => baja($(id), k), lugar: (id, k) => lugar($(id), k), ver: () => ({ paso, t: +prueba.currentTime.toFixed(2), actos: actos.map(({ f }) => f.style.getPropertyValue("--v")), abierta: !!abierta }) };
