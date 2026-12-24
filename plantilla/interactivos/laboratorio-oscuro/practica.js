// La muestra: buscar los matraces con luz verde, decir de qué color es el de en medio y comprobarlo con luz blanca.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { crearEscenario } from "./escenario.js";
import { LUZ, LIQUIDO, TEXTOS } from "./datos.js";
import { crearSonido } from "../kit/caquiztli.js";

const $ = (id) => document.getElementById(id), hoja = $("hoja"), lienzo = $("lienzo"), url = new URLSearchParams(location.search), quieto = matchMedia("(prefers-reduced-motion: reduce)").matches, ligera = innerWidth < 700 && (navigator.deviceMemory || 8) <= 4;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }, boton = (c, x, f) => { const b = el("button", c, x); b.type = "button"; b.onclick = f; return b; };
if (innerWidth >= 1700) $("app").dataset.tamano = "proyector";
// faltan los sonidos propios (pedido a D): se prestan dos del microscopio, que son el mismo objeto real: un interruptor y un vidrio
const S = crearSonido({ pieza: "microscopio" });

const R = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: "low-power" }), E = new THREE.Scene(), C = new THREE.PerspectiveCamera(24, 1, 0.1, 20);
const L = await crearEscenario({ R, E, C, quieto, calidad: ligera ? "ligera" : "alta" }), cargador = new GLTFLoader(); cargador.setMeshoptDecoder(MeshoptDecoder);
const base = (await cargador.loadAsync(new URL("../../pagina/modelos/matraz.glb", import.meta.url).href)).scene, matraces = Object.values(LIQUIDO).map((q, i) => { const g = base.clone(); L.vestir(g, { liquido: q.color }); g.scale.setScalar(2.1); g.position.set((i - 1) * 0.27, L.mesa.y, L.mesa.z + (i === 1 ? 0.02 : -0.03)); E.add(g); return { g, visto: 0 }; });
L.lampara.color(LUZ.verde, true); L.lampara.ir(0, 1.5, true); L.lampara.encender(false, true); let estado = "", dijo = 0, luego = null, quietud = 0, ayudo = 0;

function pinta(...L) { hoja.replaceChildren(...L); medir(); }
function busca() { estado = "busca"; const h = el("div", "hallados"); h.append(el("i"), el("i"), el("i")); h.setAttribute("role", "img"); pinta(el("h2", "", TEXTOS.busca.titulo), el("p", "texto", TEXTOS.busca.texto), h); cuenta(); }
function cuenta() { const n = matraces.filter((m) => m.visto >= 0.5).length, h = hoja.querySelector(".hallados"); if (!h) return n; [...h.children].forEach((e, i) => e.classList.toggle("si", i < n)); h.setAttribute("aria-label", `${n} de 3 encontrados`); return n; }
/** El cono se abre y alumbra a los tres. */
function todos() { L.lampara.ir(0, L.mesa.z + 0.14); L.lampara.abrir(0.78); }
function pregunta() { estado = "pregunta"; todos(); const T = TEXTOS.pregunta, o = el("div", "opciones"); T.opciones.forEach((x, i) => o.append(boton("opcion", x, () => comprueba(i)))); pinta(el("h2", "", T.titulo), o); }
function comprueba(i) { estado = "comprueba"; dijo = i; const T = TEXTOS.comprueba; pinta(el("h2", "", T.titulo), el("p", "texto", T.texto[i]), boton("boton principal", T.boton, porque)); hoja.querySelector("button").focus({ preventScroll: true }); }
/** La sorpresa: un instante a oscuras y, de golpe, luz blanca. */
function porque() {
  if (estado === "porque") return; estado = "porque"; S.suena("interruptor.cambia", { fuerza: 0.8 }); L.lampara.encender(false); todos();
  luego = [quieto ? 0 : 0.5, () => { const T = TEXTOS.porque; L.lampara.color(LUZ.blanca, true); L.lampara.encender(true); S.suena("interruptor.cambia", { fuerza: 1 }); L.lampara.empujar(0.3); pinta(el("h2", "", T.titulo), el("p", "chico", T.dijiste[dijo]), el("p", "texto", T.texto), boton("boton principal", "Probar otras luces", libre), el("p", "chico", T.modelo)); }];
}
function libre() { estado = "libre"; const T = TEXTOS.libre, f = el("div", "luces"); for (const n of Object.keys(LUZ)) { const b = boton("boton", "", () => { alumbra(n); marca(n); q.textContent = T.dice[n]; }); b.dataset.n = n; const i = el("i"); i.style.setProperty("--c", LUZ[n]); b.append(i, n[0].toUpperCase() + n.slice(1)); f.append(b); } const marca = (n) => [...f.children].forEach((b) => b.setAttribute("aria-pressed", b.dataset.n === n)), q = el("p", "texto", T.texto); marca("blanca"); pinta(el("h2", "", T.titulo), q, f, boton("boton", "Empezar otra vez", otra)); }
function otra() { for (const m of matraces) m.visto = 0; L.lampara.color(LUZ.verde); L.lampara.ir(0, 1.5); L.lampara.encender(false); L.lampara.abrir(); quietud = ayudo = 0; busca(); }
function alumbra(n) { luego = null; L.lampara.encender(true); S.suena("interruptor.cambia", { fuerza: 0.8 }); L.lampara.color(LUZ[n]); L.lampara.empujar(0.35); }

// ---- la luz va a donde se toca; con teclado, las flechas
/** La primera vez se prende ahí mismo; después, la lámpara camina. */
function alumbraEn(x, z) { const ya = !L.lampara.prendida; if (ya && luego) return; L.lampara.ir(x, z, ya); if (ya) { L.lampara.encender(true); S.suena("interruptor.cambia", { fuerza: 0.8 }); L.lampara.empujar(0.3); } }
let toca = false; const lleva = (e) => { quietud = 0; const p = L.enMesa(e.clientX / innerWidth, e.clientY / innerHeight, 0.1); alumbraEn(p.x, p.z + 0.1); };
lienzo.addEventListener("pointerdown", (e) => { toca = true; lienzo.setPointerCapture(e.pointerId); lleva(e); }); lienzo.addEventListener("pointermove", (e) => { if (toca) lleva(e); }); for (const n of ["pointerup", "pointercancel"]) lienzo.addEventListener(n, () => { toca = false; });
lienzo.addEventListener("keydown", (e) => { const d = { ArrowLeft: [-0.09, 0], ArrowRight: [0.09, 0], ArrowUp: [0, -0.09], ArrowDown: [0, 0.09] }[e.key]; if (!d) return; e.preventDefault(); quietud = 0; alumbraEn(L.lampara.x + d[0], L.lampara.z + d[1]); });

/** La escena ocupa lo que la hoja deja libre. */
function medir() { R.setPixelRatio(Math.min(devicePixelRatio, ligera ? 1.5 : 2)); R.setSize(innerWidth, innerHeight, false); const h = hoja.getBoundingClientRect(), lado = innerWidth >= 900; L.encuadrar({ ancho: 0.86, alto: 0.86, sube: 0.32, desde: 0.3 }, lado ? { x: 0, y: 0, w: h.left, h: innerHeight } : { x: 0, y: 0, w: innerWidth, h: h.top }); if (quieto) cuadro(0); }
const p = new THREE.Vector3();
function cuadro(dt) {
  if (luego && (luego[0] -= dt) <= 0) { const f = luego[1]; luego = null; f(); }
  L.avanzar(dt);
  for (const m of matraces) { const antes = m.visto; m.visto = Math.max(m.visto, m.visto + (L.lampara.llega(p.copy(m.g.position).setY(L.mesa.y + 0.08)) > 0.55 ? (quieto ? 1 : dt / 0.5) : 0)); if (antes < 0.5 && m.visto >= 0.5 && estado === "busca") { S.suena("laminilla.toca", { fuerza: 0.5 }); cuenta(); } }
  if (estado === "busca") { quietud += dt; if (cuenta() === 3 && (quieto || matraces.every((m) => m.visto >= 1.1))) pregunta(); else if (quietud > (L.lampara.prendida ? 4.5 : 3.5) && !toca) { const m = matraces.find((x) => x.visto < 0.5); if (m) alumbraEn(m.g.position.x, m.g.position.z + 0.1); quietud = 2.2; ayudo++; } }      // nadie se queda atorado: si no tocas, la lámpara busca sola
  R.render(E, C);
}
let antes = 0; const vivo = (t) => { const dt = Math.min(0.05, (t - antes) / 1000); antes = t; if (dt > 0 && !document.hidden) cuadro(dt); requestAnimationFrame(vivo); };
addEventListener("resize", medir); await document.fonts.ready; busca(); if (!url.has("prueba")) requestAnimationFrame(vivo);
window.__oscuro = { L, R, avanzar(s) { for (let i = 0; i < Math.round(s * 60); i++) cuadro(1 / 60); }, estado: () => estado, tocar: alumbraEn, pregunta, comprueba, porque, libre, alumbra, medida: () => ({ triangulos: R.info.render.triangles, llamadas: R.info.render.calls }) };
