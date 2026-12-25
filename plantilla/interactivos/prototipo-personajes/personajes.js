// Ser el personaje: 1) elige quién · 2) se prepara · 3) la cámara entra a su ojo · 4) baja la piedra con sus manos · 5) la cámara sale y se ve su reacción.
// Un solo lienzo de three para lo de afuera y para las manos; el agua es la de E y va detrás. La elección se guarda solo en este aparato.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { crearVestidor, COMO } from "./vestidor.js";
import { crearMisManos } from "./mis-manos.js";
import { crearProbeta } from "./probeta.js";
import { crearOye } from "./oye.js";
import { crearSonido } from "../kit/caquiztli.js";
import { suave, limitar, mezcla } from "../../pagina/ritmo.js";

const $ = (id) => /** @type {any} */ (document.getElementById(id)), q = new URLSearchParams(location.search), quieto = matchMedia("(prefers-reduced-motion: reduce)").matches, app = $("app");
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), CLAVE = "amoxtli-personaje", guarda = { lee() { try { return localStorage.getItem(CLAVE); } catch { return null; } }, pon(v) { try { localStorage.setItem(CLAVE, v); } catch { /* sin permiso: solo se vuelve a elegir */ } } };
const esperas = [], hasta = (ya) => new Promise((r) => { esperas.push([ya, r]); }), espera = (s) => { const fin = reloj + s; return hasta(() => reloj >= fin); }; let reloj = 0;
if (innerWidth >= 1700) app.dataset.tamano = "proyector";

const marca = (n) => performance.mark(n); marca("código");      // para medir la carga (pruebas/captura-personajes.mjs, ?frio)
const proto = crearProbeta({ alCuadro: (p) => manos?.pon(p), alFinal: () => salir() }), Q = proto.calidad;
const renderer = new THREE.WebGLRenderer({ canvas: $("tres"), antialias: Q.p.antialias, alpha: true, powerPreference: "high-performance" }); renderer.setClearColor(0, 0); renderer.autoClear = true; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const cargador = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), C = new THREE.PerspectiveCamera(26, 1, 0.05, 12);
/** El laboratorio lleva tono de foto; las manos de adentro conservan el suyo. */
function pintaAfuera() { renderer.toneMapping = THREE.NeutralToneMapping; renderer.render(vest.escena, C); renderer.toneMapping = THREE.NoToneMapping; }
let manos = null, etapa = "carga", quien = null, turno = 0; const S = crearSonido({ pieza: "personaje" }), oye = crearOye(S);
const vest = await crearVestidor({ renderer, cargador, quieto }); marca("modelos"); manos = await crearMisManos({ renderer, cargador, calidad: Q.nivel, quieto });
renderer.toneMapping = THREE.NeutralToneMapping; const compila = renderer.compileAsync(vest.escena, C); renderer.toneMapping = THREE.NoToneMapping; marca("mandados"); await compila; marca("listos");      // todas las versiones a la vez, sin trabar la espera

// ---------------------------------------------------------------- la cámara de afuera: a dónde mira, qué tan lejos y qué hueco de la pantalla usa
const cam = { mira: V(0, 1, 0), dist: 6, el: 0.06, ox: 0, oy: 0 }; let vuelo = null;
const e = () => +getComputedStyle(app).getPropertyValue("--e") || 1;
/** Cabe una caja de ancho × alto (en alumnos) centrada en «c», en el hueco entre «arriba» y «abajo» (px). baja: cuánto de lo que sobra queda arriba. */
function cabe(c, ancho, alto, arriba, abajo, el = 0.06, baja = 0) { const W = innerWidth, H = innerHeight, t = Math.tan(C.fov * Math.PI / 360), hueco = Math.max(120, abajo - arriba), px = Math.min(hueco / alto, W / ancho); return { mira: c, dist: H / px / 2 / t, el, ox: 0, oy: H / 2 - (arriba + abajo) / 2 - baja * (hueco - alto * px) / 2 }; }
function encuadre(et = etapa) {
  const H = innerHeight, arriba = $("cabeza").getBoundingClientRect().bottom + 6, abajo = H - ($("pie").offsetHeight || 20) - 4;
  if (et === "prepara") return cabe(V(-1.52, 0.52, -0.30), 0.98, 1.16, arriba, abajo, 0.08);      // el perchero y quien se prepara
  if (et === "fin") return cabe(vest.FIN.clone().add(V(0, 0.6, 0.1)), 1.02, 1.12, arriba, abajo, 0.1);
  return cabe(V(-0.045, 0.50, 0), 1.76, 1.26, arriba, abajo, 0.2, 0.34);
}
function aplica(c) { const b = Math.cos(c.el) * c.dist; C.position.set(c.mira.x, c.mira.y + Math.sin(c.el) * c.dist, c.mira.z + b); C.lookAt(c.mira); C.near = Math.max(0.002, c.dist * 0.12); C.far = c.dist + 9; C.aspect = innerWidth / innerHeight; C.setViewOffset(innerWidth, innerHeight, c.ox, c.oy, innerWidth, innerHeight); C.updateMatrixWorld(); }
/** Vuela sin corte: la distancia cambia por proporción (se siente parejo) y lo que se mira se queda en su lugar mientras uno se acerca. */
function vuela(meta, dura, alPaso) { if (quieto) dura = 0.01; const d = { mira: cam.mira.clone(), dist: cam.dist, el: cam.el, ox: cam.ox, oy: cam.oy }; return new Promise((r) => { vuelo?.r(); vuelo = { d, meta, t: 0, dura, r, alPaso }; }); }
function mueve(dt) {
  if (vuelo) {
    const v = vuelo; v.t = Math.min(1, v.t + dt / v.dura); const m = typeof v.meta === "function" ? v.meta() : v.meta, u = suave(v.t), zoom = Math.abs(Math.log(m.dist / v.d.dist)) > 1.2, k = zoom ? u * u * (1.6 - 0.6 * u) : u; cam.dist = v.d.dist * (m.dist / v.d.dist) ** (m.dist < v.d.dist ? k : zoom ? 1 - (1 - u) ** 1.7 : u);
    const w = zoom ? limitar((v.d.dist - cam.dist) / (v.d.dist - m.dist)) : u; cam.mira.lerpVectors(v.d.mira, m.mira, w); cam.el = mezcla(v.d.el, m.el, w); cam.ox = mezcla(v.d.ox, m.ox, w); cam.oy = mezcla(v.d.oy, m.oy, w); v.alPaso?.(v.t);
    if (v.t >= 1) { vuelo = null; v.r(); }
  }
  aplica(cam);
}
/** Su ojo completo, de cerca: así, al salir, primero se ve que alguien te mira y luego quién es. */
const anteOjo = () => { const W = innerWidth, H = innerHeight; return { mira: vest.pupila(vest.A[quien]), dist: 0.105 * H / Math.min(W, H) / 2 / Math.tan(C.fov * Math.PI / 360), el: 0, ox: 0, oy: 0 }; };
const alOjo = () => ({ mira: vest.pupila(vest.A[quien]), dist: 0.029 * innerHeight / Math.hypot(innerWidth, innerHeight), el: 0, ox: 0, oy: 0 });      // justo donde la pupila cubre la pantalla

// ---------------------------------------------------------------- lo de encima
function dice(t1, t2 = "") { $("t1").textContent = t1; $("t2").textContent = t2; }
function boton(texto, clase, hace) { const b = document.createElement("button"); b.type = "button"; b.className = "boton " + clase; b.textContent = texto; b.onclick = hace; return b; }
const pie = (...B) => $("pie").replaceChildren(...B);
/** Un botón de verdad sobre cada cosa del 3D: se toca con el dedo, con el ratón o con el teclado. */
let toques = [];
function ponToques(L) { toques = L; $("toques").replaceChildren(...L.map((t) => { const b = document.createElement("button"); b.type = "button"; if (t.nombre) { b.className = "cosa"; const s = document.createElement("span"); s.textContent = t.nombre; b.append(s); } b.setAttribute("aria-label", t.voz || t.nombre); if (t.elegido) b.setAttribute("aria-pressed", String(t.elegido())); b.onclick = t.hace; t.b = b; return b; })); }
const p3 = V(), px = (v) => { p3.copy(v).project(C); return [(p3.x + 1) / 2 * innerWidth, (1 - p3.y) / 2 * innerHeight]; };
function sigueToques() { for (const t of toques) { if (t.caja) { const [a, b] = t.caja().map((v) => px(v)); t.b.style.cssText = `left:${Math.min(a[0], b[0])}px;top:${Math.min(a[1], b[1])}px;width:${Math.abs(a[0] - b[0])}px;height:${Math.abs(a[1] - b[1])}px`; } else { const [x, y] = px(t.punto()), m = t.b.firstChild?.offsetWidth / 2 + 10 || 40; t.b.style.left = limitar(x, m, innerWidth - m) + "px"; t.b.style.top = y + "px"; } } }

// ---------------------------------------------------------------- 1) elegir
function elige(previo = null) {
  etapa = "elige"; turno++; quien = previo; $("fuera").hidden = false; $("manejo").hidden = true; seVa(); $("visor").style.opacity = 0;
  colgada(quien || "chongo"); vest.modo("elige", quien); dice("¿Quién quieres ser?", "Toca a alguien."); ponPie();
  ponToques(vest.IDS.map((id) => ({ voz: COMO[id], elegido: () => quien === id, hace: () => saluda(id), caja: () => { const g = vest.A[id].g; return [g.position.clone().add(V(-0.215, 1.02, 0)), g.position.clone().add(V(0.215, 0, 0))]; } })));
}
function ponPie() { const sin = boton("Sin personaje", "sobre", () => entra(null)); pie(...(quien ? [boton("Quiero ser yo", "principal", () => prepara()), sin] : [sin])); if (quien) $("pie").firstChild.textContent = "Seré yo"; }
function saluda(id) {
  const nuevo = quien !== id; if (quien && nuevo) vest.pasa(vest.A[quien], "platica"); quien = id; vest.foco(id); vest.pasa(vest.A[id], "saluda"); S.suena("cosa.toca", { fuerza: 0.25 }); navigator.vibrate?.(8);
  for (const t of toques) t.b.setAttribute("aria-pressed", String(t.elegido())); if (nuevo) ponPie();
}

/** En el perchero siempre hay una bata: la de quien se va a preparar. */
const colgada = (id) => { for (const i of vest.IDS) vest.A[i].conBata = i === id; };

// ---------------------------------------------------------------- 2) prepararse: tres cosas, en el orden que quiera
async function prepara() {
  const id = quien, a = vest.A[id], mio = ++turno; guarda.pon(id); etapa = "prepara"; ponToques([]); vest.desviste(a); colgada(id); vest.modo("prepara", id); if (!a.recoge) a.hechos.pelo = 1;      // el pelo corto no se recoge
  const llegas = "Toca lo que falta."; dice("Prepárate"); pie(boton("Saltar", "sobre", () => { disuelve(); a.viaje = null; vest.viste(a); vest.pasa(a, "listo"); mirar(); })); alista(id); vuela(encuadre, 1.9);
  const cosas = [["pelo", "Cabello", () => vest.donde.pelo(a)], ["bata", "Bata", () => vest.donde.bata(a)], ["lentes", "Lentes", () => vest.donde.lentes(a)]];
  const pinta = () => { const faltan = cosas.filter(([k]) => !a.hechos[k]); a.siguiente = faltan[0]?.[0]; ponToques(faltan.map(([k, nombre, punto]) => ({ nombre, punto, hace: () => toca(k) }))); sigueToques(); };
  let cola = Promise.resolve();
  function toca(k) { if (a.hechos[k]) return; a.hechos[k] = 1; pinta(); cola = cola.then(async () => { if (mio !== turno) return; vest.pasa(a, k); dice("Prepárate", "Toca la pantalla para ir más rápido."); S.suena("cosa.toca", { fuerza: 0.4 }); if (quieto && k === "bata") espera(0.4).then(disuelve); await hasta(() => mio !== turno || a.t >= vest.dura(a, k)); if (mio !== turno) return; dice("Prepárate", llegas); if (Object.keys(a.hechos).length === 3 && k === ultimo()) { vest.pasa(a, "listo"); dice("¡Listo!"); await espera(vest.G.DURA.listo); if (mio === turno) mirar(); } else vest.pasa(a, "atento"); }); orden.push(k); }
  const orden = [], ultimo = () => orden.at(-1); await hasta(() => mio !== turno || !a.viaje); if (mio !== turno) return; vest.pasa(a, "atento"); dice("Prepárate", llegas); pinta();
}
// un toque en cualquier parte apura lo que está haciendo: el mismo movimiento, más rápido
app.addEventListener("pointerdown", (ev) => { const a = vest?.A[quien]; if (etapa === "prepara" && a && !ev.target.closest("button") && ["pelo", "bata", "lentes", "va"].includes(a.estado)) a.rapidez = 2.4; });

// ---------------------------------------------------------------- 3) la cámara entra a su ojo, sin corte
/** Lo de adentro se ve por su pupila: la ventana la sigue en la pantalla. Cuando la pupila lo llena todo, ya se está adentro; al salir, al revés. */
let ventana = false; const dentro = $("dentro"), lienzo = renderer.domElement;
function asoma() {
  const a = vest.A[quien], [x, y] = px(vest.pupila(a)), r = 0.0105 * a.g.scale.x * innerHeight / 2 / Math.tan(C.fov * Math.PI / 360) / cam.dist;
  dentro.style.zIndex = 1; dentro.style.opacity = suave(limitar((r / Math.min(innerWidth, innerHeight) - 0.10) / 0.25)); dentro.style.webkitMaskImage = `radial-gradient(circle ${r.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px, #000 76%, #0000)`;
}
/** Lo de adentro se desvanece encima de lo de afuera. */
function seVa() {
  if (dentro.hidden) return proto.apaga(); dentro.style.zIndex = 1;
  return anima(0.6, (t) => { dentro.style.opacity = 1 - suave(t); }).then(() => { if (etapa === "dentro" || etapa === "entra") return; dentro.hidden = true; dentro.style.cssText = ""; proto.apaga(); });
}
const alista = (id) => Promise.all([Promise.resolve(manos.viste(id)).then(() => renderer.compileAsync(manos.escena, manos.camara)), hasta(proto.aguaLista)]);      // así no se traba al entrar
async function mirar() {
  const a = vest.A[quien], mio = ++turno; etapa = "entra"; ponToques([]); pie(); dice(""); vest.pasa(a, "ojos"); a.metaGiro = 0; const listas = alista(quien);
  if (quieto) { await listas; if (mio !== turno) return; disuelve(); return adentro(true); }
  dentro.style.opacity = 0; dentro.hidden = false; proto.prende(); await espera(0.25); ventana = true; await vuela(alOjo, 1.9); await listas; if (mio === turno) adentro(true);
}
async function entra(id) { quien = id; if (!id) { guarda.pon("ninguno"); const mio = ++turno; ponToques([]); pie(); await alista(null); if (mio !== turno) return; disuelve(); adentro(false); } }
/** Primero se ven las manos y luego, la probeta. */
async function adentro(conOjo) {
  const mio = ++turno, nueva = dentro.hidden; etapa = "dentro"; vest.modo("ojos", quien); ventana = false; $("fuera").hidden = true; dentro.hidden = $("manejo").hidden = false; dentro.style.cssText = ""; renderer.clear(); $("dice").style.opacity = 0; if (nueva) proto.prende(); await espera(0.05); manos.etapa("presenta");
  if (conOjo) anima(0.6, (t) => { $("visor").style.opacity = t; }); await espera(!quien ? 0 : quieto ? 1 : 2.8); if (mio !== turno) return; manos.etapa("agua"); anima(0.4, (t) => { $("dice").style.opacity = t; $("visor").style.opacity = conOjo ? 1 - t : 0; });
}

// ---------------------------------------------------------------- 5) la cámara sale y se ve su cara
async function salir() {
  const mio = ++turno; await anima(0.45, (t) => { lienzo.style.opacity = $("manejo").style.opacity = 1 - t; }); $("manejo").hidden = true; lienzo.style.opacity = $("manejo").style.opacity = ""; if (mio !== turno) return; dentro.style.zIndex = 1; if (!quien) return elige(null);
  const a = vest.A[quien]; etapa = "fin"; $("fuera").hidden = false; vest.viste(a); vest.modo("fin", quien); vest.pasa(a, "ojos"); a.metaGiro = 0; dice(""); pie(); vuelo = null; await espera(0.05);
  // sales de su mirada: lo de adentro se queda en su pupila, te mira, y la cámara se aleja hasta ver quién es
  if (quieto) { Object.assign(cam, encuadre()); await seVa(); } else { Object.assign(cam, alOjo()); ventana = true; await vuela(anteOjo, 1.4); ventana = false; dentro.hidden = true; dentro.style.cssText = ""; proto.apaga(); await espera(0.4); if (mio !== turno) return; vuela(encuadre, 1.5); await espera(0.9); }
  if (mio !== turno) return; vest.pasa(a, "sorpresa"); await espera(0.9); if (mio !== turno) return;
  dice("Pesa más y subió menos", "¿También pusiste esa cara?"); pie(boton("Otra vez", "principal", () => { mirar(); }), boton("Ser alguien más", "sobre", () => { disuelve(); elige(null); Object.assign(cam, encuadre()); }));
}

// ---------------------------------------------------------------- el tiempo
const animas = []; function anima(dura, hace) { return new Promise((r) => { animas.push({ t: 0, dura, hace, r }); }); }
/** Pasa de lo que se ve a lo que sigue sin corte: lo de antes se queda pintado encima y se desvanece. */
function disuelve() { const c = document.createElement("canvas"), g = renderer.domElement; c.width = g.width; c.height = g.height; pintaAfuera(); c.getContext("2d").drawImage(g, 0, 0); c.className = "disuelve"; g.after(c); c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 650, easing: "ease-in-out", fill: "forwards" }).onfinish = () => c.remove(); }
let medido = ""; function medida() { const p = Math.min(devicePixelRatio || 1, Q.dpr()), clave = `${innerWidth} ${innerHeight} ${p}`, cambia = clave !== medido; if (cambia) { medido = clave; renderer.setPixelRatio(p); renderer.setSize(innerWidth, innerHeight, false); } if (!vuelo && ["elige", "prepara", "fin"].includes(etapa)) Object.assign(cam, encuadre());
  if (cambia && etapa !== "carga") { if (etapa === "dentro") renderer.render(manos.escena, manos.camara); else { aplica(cam); pintaAfuera(); } } }      // cambiar el tamaño borra el lienzo: se pinta ahí mismo
addEventListener("resize", medida); let t0 = 0, dprAntes = 0;
function cuadro(ahora) {
  requestAnimationFrame(cuadro); const dt = Math.min(0.05, (ahora - t0) / 1000 || 0.016); t0 = ahora; reloj += dt; for (let i = esperas.length; i--;) if (esperas[i][0]()) esperas.splice(i, 1)[0][1]();
  for (let i = animas.length; i--;) { const a = animas[i]; a.t = Math.min(1, a.t + dt / a.dura); a.hace(a.t); if (a.t >= 1) { animas.splice(i, 1); a.r(); } }
  if (Q.dpr() !== dprAntes) { dprAntes = Q.dpr(); medida(); } if (etapa === "dentro") { manos.paso(dt); renderer.render(manos.escena, manos.camara); } else { mueve(dt); vest.paso(dt, C); oye(etapa === "prepara" && !quieto ? vest.A[quien] : null, dt); if (ventana) asoma(); pintaAfuera(); if (toques.length) sigueToques(); } Q.cuadro?.(ahora);
}
const antes = guarda.lee(); medida(); elige(vest.IDS.includes(antes) ? antes : null); Object.assign(cam, encuadre()); requestAnimationFrame(cuadro); $("carga").classList.add("va"); setTimeout(() => $("carga").remove(), 600);
document.fonts?.ready.then(medida);
/** @type {any} */ (window).__perso = { elige, saluda, prepara, mirar, adentro, salir, vest, manos, proto, cam, C, ver: () => ({ etapa, quien, clara: manos.clara(), reloj }), poner(id) { quien = id; }, toques: () => toques };
