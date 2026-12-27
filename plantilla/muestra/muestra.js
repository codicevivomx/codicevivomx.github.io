// Muestra: lo que pasa al bajar después de la portada, y cómo se entra y se sale de una práctica. La portada se mueve sola con su propio guion.
/* global ic */      // interfaz/iconos.js es un guion clásico: index.html lo pide antes
import { movimientoReducido } from "../interactivos/kit/ajustes.js";
import { pedirCierre } from "../interactivos/kit/cierre.js";
import { crearOrilla } from "../laboratorio/orillas.js";
import { crearToma } from "../laboratorio/toma.js";
import { crearUmbral } from "../laboratorio/umbral.js";
import { crearUmbralProbeta } from "../laboratorio/umbral-probeta.js";
import { crearJuego } from "./juego-probeta.js";
import { crearRelato } from "./relato.js";

const $ = (id) => document.getElementById(id), quieto = movimientoReducido(), ancha = matchMedia("(min-width: 640px) and (min-aspect-ratio: 1/1)");
const tope = (v) => Math.min(1, Math.max(0, v)), suave = (v) => { v = tope(v); return v * v * (3 - 2 * v); };
const FUNDE = 70, PASO = 90;                                   // en centésimas de pantalla, como en muestra.css
const actos = [...document.querySelectorAll(".acto")].map((a) => ({ a, f: a.querySelector(".fija"), videos: [...a.querySelectorAll("video")], n: +a.style.getPropertyValue("--pasos") }));
const [noche, agua, alba] = $("cielo").children, dentro = document.querySelector(".dentro"), LIS = [...document.querySelectorAll("#como li")], MARCAS = [...document.querySelectorAll(".tramos i")];
$("arriba").innerHTML = ic("regresar"); $("regresa").innerHTML = ic("regresar");

// ---- los clips se piden cuando el acto ya casi llega: lo primero que baja es la portada
function pide(v) { let c = v.dataset.clip; if (v.dataset.pedido || !c) return; if (c.endsWith("-")) c += (ancha.matches ? "h" : "v") + ".mp4"; v.dataset.pedido = c; v.poster = c.replace(/mp4$/, "webp"); v.preload = "auto"; v.src = c; }
/** lo contrario de pide: un celular solo puede tener unos cuantos videos preparados a la vez. Se queda su primera imagen */
function deja(v) { if (!v.dataset.pedido) return; delete v.dataset.pedido; v.pause(); v.removeAttribute("src"); v.load(); }
ancha.addEventListener("change", () => { deja(dentro); dentro.removeAttribute("poster"); mira(); });
const anda = (v, si) => { if (!v.src) return; if (si && !quieto) v.play().catch(() => {}); else v.pause(); };

// el salón y las primeras imágenes se bajan en cuanto la portada termina de armarse, sin esperar a que se deslice: la primera vez se trababa a medio camino. Quien ya bajó o le puso pausa la detiene: ahí no se espera a que se arme
let vueltas = 0; const adelanta = setInterval(() => { const P = window.__pagina; if (P) pronto(); if (!P?.completa || (P.T < 10.4 && $("arriba").hidden && ++vueltas < 45)) return; clearInterval(adelanta); (P.T < 10.4 ? Promise.resolve() : P.cargarSalon()).catch(() => {}).then(() => { for (const { guion } of actos) guion?.alista?.(); }); }, 400);

// ---- los cinco pasos: la probeta se juega ahí mismo (juego-probeta.js) y el último enseña una célula por dentro
let paso = -1;
// mientras se ve de qué trata una práctica solo se bajan sus archivos. Abrirla escondida la dejaba dibujando todo el recorrido y trababa el celular
const alista = (que) => { clearTimeout(alista.t); alista.t = setTimeout(() => trae(que), 900); }, traidas = new Set(), direccion = (que) => new URL(`../interactivos/${PRACTICAS[que].ruta}/index.html`, document.baseURI).href;
async function trae(que) {
  if (traidas.has(que)) return; traidas.add(que); const u = direccion(que), baja1 = (x) => fetch(x, { priority: "low" }).then((r) => r.text());
  try { const d = new DOMParser().parseFromString(await baja1(u), "text/html"); for (const e of d.querySelectorAll('link[rel="modulepreload"], link[rel="preload"], link[rel="stylesheet"], script[src]')) baja1(new URL(e.getAttribute("href") || e.getAttribute("src"), u)).catch(() => {}); } catch { traidas.delete(que); }
}
/** el botón dice lo que abre: los primeros pasos son de la probeta y el último, de la célula */
function rotula(b, que, texto) { if (b.dataset.practica === que) return; b.dataset.practica = que; b.classList.add("cambia"); clearTimeout(rotula.t); rotula.t = setTimeout(() => { b.textContent = texto; b.classList.remove("cambia"); }, quieto ? 0 : 200); }
const DICEN = LIS.map((l) => l.querySelector("p")), DECIA = DICEN.map((p) => p.textContent), A0 = actos.find((x) => x.a.id === "como"), prueba = document.querySelector(".prueba");
const juego = crearJuego(prueba, { quieto, ancha,
  /** el hueco libre para la probeta: en el celular, entre el texto y el botón; en PC, a la derecha del texto */
  dondeVa() { const y = (e, l) => e.getBoundingClientRect()[l] - A0.f.getBoundingClientRect().top; return ancha.matches ? { x: A0.f.clientWidth * 0.64, arriba: 14, abajo: $("abre").closest(".capa2").offsetHeight - 40 } : { x: A0.f.clientWidth / 2, arriba: y(LIS[0].parentElement, "bottom") + 4, abajo: y($("abre"), "top") - 12 }; },
  /** al quedar la piedra en el agua, el texto dice si acertó; si la saca, vuelve a decir qué hacer. En «Descubre por qué» solo cambia si falta predecir */
  alCambiar(que, freno) { for (const k of [0, 1, 2, 3]) { const q = k < 3 || freno ? que : ""; DICEN[k].textContent = q || DECIA[k]; DICEN[k].classList.toggle("dicho", !!q); } } });
addEventListener("resize", () => juego.mide()); document.fonts?.ready.then(() => juego.mide());
function cambia(i) {
  if (i === 4) rotula($("abre"), "celula", "Entrar a la célula"); else rotula($("abre"), "probeta", "Prueba con la probeta");
  alista($("abre").dataset.practica);
  paso = i; LIS.forEach((l, k) => { l.classList.toggle("puesto", k === i); l.setAttribute("aria-hidden", k !== i); }); MARCAS.forEach((m, k) => m.classList.toggle("ya", k <= i));
  dentro.classList.toggle("puesta", i === 4); prueba.classList.toggle("puesta", i < 4); prueba.inert = i === 4;
}
const como = { vivo: false, alista: () => juego.baja(), acerca: () => juego.prepara(), suelta: () => juego.suelta(), va(p) { if (p === paso && this.vivo) return; if (p !== paso) cambia(p); this.vivo = true; juego.paso(p); juego.anda(p < 4); anda(dentro, p === 4); }, para() { if (!this.vivo) return; this.vivo = false; juego.anda(false); dentro.pause(); } };

// ---- las carteleras: al bajar cambia la escena, su orilla viva y su letrero. Se cargan de una en una
function cartelera({ a, f }) {
  const caja = f.querySelector(".escenas"), lis = [...f.querySelectorAll("ol > li")], tira = f.querySelector(".tira"), abajo = f.querySelector(".abajo"), orilla = crearOrilla(f.querySelector(".orilla"), { quieto });
  const ruta = (li) => new URL(`../laboratorio/${li.dataset.clip}-${ancha.matches ? "h" : "v"}`, document.baseURI).href; let i = -1, toma = null, vivo = false, x0 = null;
  const mide = () => { const e = parseFloat(getComputedStyle(a).getPropertyValue("--e")) || 1; orilla.medir({ arriba: abajo.getBoundingClientRect().top - f.getBoundingClientRect().top - 29 * e, alto: f.offsetHeight, e }); toma.mide?.(); };
  const quita = (t) => { t.para(); t.suelta?.(); t.querySelectorAll("video").forEach((v) => { v.removeAttribute("src"); v.load(); }); t.remove(); };
  function pon(k) {
    const li = lis[i = k], antes = toma, u = li.dataset.umbral; toma = li.dataset.piel === "agua" ? crearUmbralProbeta(new URL("../laboratorio/" + u, document.baseURI).href, { quieto, clase: "toma umbral probeta", ancha }) : u ? crearUmbral(new URL("../laboratorio/" + u, document.baseURI).href, { quieto, clase: "toma umbral", ancha }) : crearToma(ruta(li), { quieto, clase: "toma" }); caja.append(toma); if (!antes) toma.style.transition = "none"; void toma.offsetWidth; toma.classList.add("puesta");
    if (antes) setTimeout(quita, quieto ? 0 : 640, antes);
    lis.forEach((l, j) => { l.classList.toggle("puesto", j === k); l.inert = j !== k; }); a.dataset.piel = li.dataset.piel; mide(); f.classList.toggle("sin-orilla", !!u); if (!u) orilla.poner(li.dataset.piel); orilla.anda(vivo && !u); if (u && vivo) toma.anda();
    [...tira.children].forEach((b, j) => b.setAttribute("aria-current", j === k)); const b = tira.children[k]; tira.scrollTo({ left: b.offsetLeft - tira.clientWidth / 2 + b.offsetWidth / 2, behavior: quieto ? "auto" : "smooth" });
    const p = li.querySelector("[data-practica]"); if (p) alista(p.dataset.practica);
  }
  const brinca = (k) => { if (k !== i && lis[k]) baja(a, k); };
  [...tira.children].forEach((b, k) => { b.onclick = () => brinca(k); });
  caja.addEventListener("pointerdown", (e) => { x0 = e.clientX; }); caja.addEventListener("pointerup", (e) => { const dx = e.clientX - x0; if (x0 != null && Math.abs(dx) > 50 && !toma?.toca) brinca(i - Math.sign(dx)); x0 = null; });
  let toco = [0, 0]; caja.addEventListener("pointerdown", (e) => { toco = [e.clientX, e.clientY]; }); caja.addEventListener("click", (e) => { if (Math.hypot(e.clientX - toco[0], e.clientY - toco[1]) < 12) lis[i]?.querySelector("[data-practica]")?.click(); });      // tocar la escena abre su práctica. Con «click», deslizar para bajar no cuenta: de eso se encarga el navegador
  for (const q of ["pointermove", "pointerdown"]) addEventListener(q, (e) => { if (!vivo || abierta) return; if (toma?.toca) toma.toca(e.clientX, q === "pointerdown"); else orilla.toca(e.clientX, e.clientY, q === "pointermove" ? e.movementY || 0 : 14); }, { passive: true });
  addEventListener("resize", () => { if (toma) mide(); }); ancha.addEventListener("change", () => { if (toma) pon(i); fotos(); }); document.fonts?.ready.then(() => { if (toma) mide(); });
  const fotos = () => lis.forEach((li, j) => { const u = `url("${ruta(li)}.webp")`; tira.children[j].style.setProperty("--foto", u); });      // la misma imagen con la que empieza cada clip: así ninguna escena aparece vacía
  // al irse, la escena se quita cuando ya se desvaneció (.fija tarda .2s): antes se asomaba un instante la anterior
  return { alista: fotos, va(p) { if (p !== i) pon(p); if (!vivo) { vivo = true; toma.anda(); orilla.anda(!toma.toca); } }, para() { if (vivo) { vivo = false; toma.para(); orilla.anda(false); } if (toma && (!abierta || abierta.lista)) { setTimeout(quita, 700, toma); toma = null; i = -1; } } };
}
for (const x of actos) x.guion = x.a.id === "como" ? como : x.a.id === "curiosidad" ? crearRelato(x.f, { quieto, ancha }) : x.a.classList.contains("carteles") ? cartelera(x) : null;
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
    f.style.setProperty("--v", v.toFixed(3)); f.classList.toggle("lejos", v <= 0); f.inert = v < 0.5; const cerca = s > -200 && queda > -200, si = v > 0 && !abierta; videos.forEach(cerca ? pide : deja);
    if (guion) { if (cerca) guion.acerca?.(); else guion.suelta?.(); if (si) guion.va(Math.min(n - 1, Math.max(0, Math.floor((s - FUNDE) / PASO)))); else guion.para(); } else if (si !== (f.dataset.anda === "si")) videos.forEach((x) => anda(x, si));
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
// en la muestra nada de la portada saca a otra página: «Célula» y «Flama» abren su práctica y «Entrar al laboratorio» baja al laboratorio. El toque lo atrapa index.html (arma.mjs), aunque esto todavía no baje
const VA = { microscopio: () => abre("celula"), mechero: () => abre("flama"), laboratorio: () => viaja("laboratorio") };

// ---- entrar a una práctica y regresar al mismo lugar. El botón «atrás» del celular también cierra
// toca: su propio «Empezar», para no pedir dos toques · pronta: ese botón ya hace caso (la célula lo conecta después de su «load») · lista: ya se puede ver · avisa: sabe callarse y guardar antes de que se quite (kit/cierre.js) · barra: en celular va debajo del botón de regresar; las demás llenan la pantalla
const sin3d = (d, id) => d.getElementById(id) && !d.getElementById(id).hidden;
const enCelula = { toca: "#b-haz", pronta: (w) => w.__entrar || w.__canal, lista: (w, d) => d.body.dataset.etapa !== "portada" || d.getElementById("b-haz").hidden, avisa: true };
/** desde su portada ya se cruzó la pared: la práctica entra sola, sin pedir otra vez el mismo botón ni repetir la pregunta, y se deja ver cuando va llegando */
async function cruzaFlama(w, d) {
  const R = d.querySelector(".cv-mini-caja")?.shadowRoot, b = R?.querySelector("#entrar"), t = R?.querySelector("#dice"); if (!b || !w.__flama) return;
  const hasta = async (f) => { for (const a = performance.now(); performance.now() - a < 3500 && w.__flama && !f(w.__flama.estado());) await new Promise(requestAnimationFrame); };
  b.click(); R.querySelector("#paso-entrar").hidden = true; t.style.opacity = 0; hasta((e) => e.fase !== "afuera").then(() => { t.style.opacity = ""; }); await hasta((e) => e.x > 0.45);
}
/** igual en la probeta: la vista espera a la altura del agua y, ya lista la práctica, llega justo a donde ella abre */
async function cruzaProbeta(w) {
  const T = w.__pieza.motores.Tlahcuilo, r = w.frameElement.getBoundingClientRect(), [x, y] = T.px(0, 50 / (Math.PI * 1.29 ** 2)); await document.querySelector("#laboratorio .umbral.puesta")?.aterriza?.({ x: r.left + x, y: r.top + y, k: T.k });      // 50 mL en un tubo de 1.29 cm de radio
}
const PRACTICAS = {
  probeta: { ruta: "probeta-modelo", nombre: "la probeta", barra: true, cruza: cruzaProbeta, lista: (w, d) => w.__pieza?.abierta && (d.getElementById("app").dataset.agua || sin3d(d, "sin3d")) },
  celula: { ruta: "entrar-celula", nombre: "la célula", ...enCelula }, canal: { ruta: "el-canal", nombre: "el canal", ...enCelula },
  flama: { ruta: "sub-flama", nombre: "la flama", toca: "[data-mini]", juego: "dialog.cv-mini", cruza: cruzaFlama, lista: (w, d) => d.querySelector(".cv-mini-caja")?.shadowRoot?.querySelector("#lienzo, #respaldo") },
};
const P = $("practica"), dice = (t, falla) => { const p = $("aviso-p"); if (p.textContent !== t) p.textContent = t; p.classList.toggle("falla", !!falla); }; let yendose = null;
/** ¿De verdad falló? Algo no bajó o se descompuso, y ya van 10 s sin que llegue nada. Con internet lento siguen llegando archivos, o falta uno grande: eso no es una falla */
const fallida = (w, tropiezo) => { const R = w.performance.getEntriesByType("resource"); return w.performance.now() - Math.max(0, ...R.map((e) => e.responseEnd)) > 10000 && (tropiezo || R.some((e) => e.responseStatus >= 400 || (e.responseStatus === 0 && !e.decodedBodySize && e.name.startsWith(location.origin)))); };
/** Una práctica solo existe mientras está abierta, y nunca hay dos: si la anterior todavía se está yendo, se espera. Dos dibujos en 3D no caben en un celular. */
async function abre(que) {
  if (abierta) return; clearTimeout(alista.t); const Q = PRACTICAS[que], m = document.createElement("iframe"), yo = abierta = { m, Q, foco: document.activeElement }, t0 = performance.now(); let fallo = false; m.title = "Práctica"; m.allow = "autoplay; fullscreen"; m.className = "va";
  yo.cruza = Q.cruza && document.querySelector("#laboratorio .umbral.puesta")?.cruza(); P.classList.toggle("cruza", !!yo.cruza); document.documentElement.classList.add("abierta"); P.classList.remove("lista"); P.classList.toggle("llena", !Q.barra); if (!P.open) { P.showModal(); P.focus(); } P.classList.add("abre"); history.pushState({ practica: que }, ""); mira();      // lo de atrás se detiene desde ahora
  // con internet lento se dice que sigue cargando; «no se pudo», solo si de verdad falló. Aun así se queda pendiente: si al fin llega, se abre
  const avisa = () => { if (m.isConnected && !m.contentDocument) fallo = true; const f = !navigator.onLine ? "No hay internet. Regresa e intenta otra vez." : fallo ? "No se pudo abrir. Regresa e intenta otra vez." : ""; dice(f || (performance.now() - t0 > 8000 ? `Sigue cargando ${Q.nombre}…\nPuedes esperar o regresar.` : `Abriendo ${Q.nombre}…`), f); }; avisa(); yo.avisos = setInterval(avisa, 1000);
  await yendose; if (abierta !== yo) return;
  const cargo = new Promise((r) => { m.onload = r; });
  m.src = direccion(que); P.append(m); vigila(yo);
  cargo.then(async () => {
    if (abierta !== yo) return; const t1 = performance.now(), falla = () => { fallo = true; avisa(); };
    // lista: la pieza ya abrió y su dibujo ya se ve. Hasta entonces se queda la escena de atrás
    const d = m.contentDocument, w = m.contentWindow; if (!d || w.performance.getEntriesByType("navigation")[0]?.responseStatus >= 400) return falla(); yo.cargada = true; vigila(yo); let tropiezo = false, toque = !!Q.toca; w.addEventListener("popstate", () => { if (abierta === yo && !P.classList.contains("lista")) history.back(); });      // el minijuego de la flama guarda su propio paso: si aún no se ve, un solo toque cierra los dos
     for (const q of ["error", "unhandledrejection"]) w.addEventListener(q, () => { tropiezo = true; }); if (Q.toca) { await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); }      // al empezar ocupa la página 2 s: primero que salga dibujado el fundido y el aviso
    while (abierta === yo) { const T = performance.now() - t1, b = toque && (!Q.pronta || Q.pronta(w)) && d.querySelector(Q.toca); if (b) { toque = false; b.click(); } if (d.body && Q.lista(w, d) || (T > 5000 && w.__pieza?.abierta)) break; if (!fallo && ((T > 20000 && fallida(w, tropiezo)) || (T > 4000 && !d.body?.childElementCount))) falla(); await new Promise((r) => setTimeout(r, 80)); }
    // su primer dibujo traba medio segundo y se comía el fundido: se dibuja casi transparente y se funde cuando ya van tres cuadros seguidos sin trabarse
    P.classList.add("previa"); for (let bien = 0, a = performance.now(), fin = a + 1500; bien < 3 && a < fin;) { await new Promise(requestAnimationFrame); const b = performance.now(); bien = b - a < 45 ? bien + 1 : 0; a = b; }
    if (yo.cruza) await Q.cruza(w, d);
    P.classList.remove("previa"); if (abierta !== yo) return; clearInterval(yo.avisos); P.classList.replace("abre", "lista"); m.focus(); acompaña(yo, d); setTimeout(() => { if (abierta === yo) { yo.lista = true; mira(); } }, 700);      // ya no se ve lo de atrás: que descanse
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
  const yo = abierta; if (!yo) return; abierta = null; clearInterval(yo.avisos); P.classList.remove("lista", "abre"); $("regresa").classList.remove("fuera"); $("regresa").inert = false; document.documentElement.classList.remove("abierta"); mira();
  const calla = yo.Q.avisa && yo.cargada && yo.m.isConnected ? pedirCierre(yo.m) : yo.m.contentDocument && yo.m.contentWindow.__pieza?.pausar?.(), otra = yendose;      // sin internet, el marco trae la hoja de error del navegador y no se deja leer. Que se calle y guarde de una vez, mientras se desvanece
  yendose = (async () => { await new Promise((r) => setTimeout(r, 600)); if (!abierta) { P.close(); yo.foco?.focus?.({ preventScroll: true }); } yo.m.classList.remove("va"); await Promise.all([calla, otra]);
    try { yo.m.contentWindow.requestAnimationFrame = () => 0; } catch { /* la hoja de error del navegador no se deja tocar */ }      // mientras se va, ya no dibuja
    for (const fin = performance.now() + 15000; yo.prepara?.some((f) => f()) && performance.now() < fin;) await new Promise((r) => setTimeout(r, 60));
    suelta(yo.m); })();
}
/** Lo que la práctica está preparando en la tarjeta. Quitársela a medias congelaba la página entera hasta que acababa (2.8 s al salir de la probeta), así que al salir se espera sin que se note; y desde que se sale, la práctica cree que sigue sin acabar y no prepara nada más. */
function vigila(yo) {
  const w = yo.m.contentWindow; if (w.__vigila) return; w.__vigila = true; yo.prepara ||= [];
  for (const { prototype: G } of [w.WebGL2RenderingContext, w.WebGLRenderingContext].filter(Boolean)) {
    const { linkProgram, getProgramParameter } = G, LISTO = 0x91b1;      // COMPLETION_STATUS_KHR
    G.linkProgram = function (p) { linkProgram.call(this, p); if (this.getExtension("KHR_parallel_shader_compile")) yo.prepara.push(() => getProgramParameter.call(this, p, LISTO) === false); };
    G.getProgramParameter = function (p, q) { return (q !== LISTO || abierta === yo) && getProgramParameter.call(this, p, q); };
  }
}
/** Quita el marco y suelta su tarjeta gráfica: con solo quitarlo, el navegador la deja ocupada hasta que limpia la memoria. */
function suelta(m) {
  const busca = (r) => { for (const e of r?.querySelectorAll("*") || []) { if (e.shadowRoot) busca(e.shadowRoot); if (e.localName === "canvas") (e.getContext("webgl2") || e.getContext("webgl"))?.getExtension("WEBGL_lose_context")?.loseContext(); } };
  try { busca(m.contentDocument); } finally { m.remove(); }
}
addEventListener("popstate", cierra); $("regresa").onclick = () => history.back(); P.addEventListener("cancel", (e) => { e.preventDefault(); history.back(); }); document.addEventListener("click", (e) => { const b = e.target.closest?.("[data-practica]"); if (b) abre(b.dataset.practica); });
if (history.state?.practica) history.replaceState(null, "");      // si se recargó con la práctica abierta, se empieza en la página
mira(); window.__va = (q) => (VA[q] || VA.laboratorio)();
// la maqueta del Templo Mayor no lleva a ningún lado: solo dice «Muy pronto» (después de que la portada ponga su nombre)
window.__toca = (id) => { if (id === "microscopio" || id === "mechero") __va(id); else if (id === "templo") queueMicrotask(() => { $("nombre").textContent = TEXTOS.historia; document.querySelector(".toque[data-id=templo]").setAttribute("aria-label", TEXTOS.templo + ". " + TEXTOS.historia); }); };
const pide1 = window.__pide || location.hash.slice(1); if (VA[pide1]) __va(pide1);
window.__parte = () => { const i = actos.findLastIndex(({ f }) => +f.style.getPropertyValue("--v") > 0), x = actos[i]; if (!x) return "Portada"; const k = Math.floor((-x.a.getBoundingClientRect().top / (x.f.offsetHeight / 100) - FUNDE) / PASO); return x.a.querySelector("h2").textContent.trim() + (x.n > 1 ? ` · ${Math.min(x.n, Math.max(1, k + 1))} de ${x.n}` : ""); };      // para ?medir (kit/medir.js)
window.__muestra = { mira, viaja, abre, baja: (id, k) => baja($(id), k), lugar: (id, k) => lugar($(id), k), ver: () => ({ paso, juego: juego.ver(), relato: actos[0].guion.ver(), actos: actos.map(({ f }) => f.style.getPropertyValue("--v")), abierta: !!abierta }) };
