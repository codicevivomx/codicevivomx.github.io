// Sonidos de los instrumentos. Mandan los Ajustes del aparato y nada más (23 dic, Gato): con volumen 0, silencio; con más
// de 0, suena desde el primer toque en la página (antes del primer toque los navegadores no dejan sonar). No hay botón de
// sonido: el botón que se ve es el de Ajustes (kit/ajustes-boton.js), que abre con el volumen a la vista.
// Kit v3: biblioteca de sonidos reales CC0 en kit/sonidos/ (fuente y licencia de cada uno: sonidos/creditos.json). Se
// bajan al prender el sonido (≈ 100 KB en total); mientras llegan, o si alguno falta, suena el sintetizado de antes.
// Ninguna información depende solo del sonido: cada sonido acompaña algo que también se ve (movimiento o aviso).
// 8 dic (pensado para audífonos a volumen alto): todo pasa por una sola salida que baja los agudos (repisa −8 dB desde
// 2.5 kHz y paso bajo de 5 kHz) y un compresor-limitador; cada sonido real se iguala por su volumen medido al bajarlo
// (RMS máximo en ventanas de 30 ms); ningún sonido se repite en ráfaga (intervalo mínimo por sonido y ≤ 8 a la vez);
// el volumen empieza en 60 % y se recuerda.
// 17 dic: el volumen se guarda en kit/ajustes.js (almacén del aparato); si otra pestaña o la pantalla de ajustes lo
// cambia, aquí se oye al momento.
import * as ajustes from "./ajustes.js";
import { ponerBotonAjustes } from "./ajustes-boton.js";
let ctx = null, maestro = null, salida = null, ruido = null, zumbido = null, activo = false, luzPrendida = false, tocada = false;
let volumen = ajustes.leer("volumen");
export const volumenActual = () => volumen;
const curva = (v) => v * v * 1.1;                      // el oído oye el volumen en escala logarítmica: 60 % ≈ −9 dB
function aplicarVolumen(v) {
  volumen = Math.min(1, Math.max(0, v));
  if (salida) salida.gain.setTargetAtTime(curva(volumen), ctx.currentTime, 0.03);
  comoAjustes();
}
export function ponerVolumen(v) {
  aplicarVolumen(v);
  ajustes.poner("volumen", volumen);
}
ajustes.alCambiar((c) => aplicarVolumen(c.valor), "volumen");

export const sonidoActivo = () => activo;

// Deja el sonido como dicen los Ajustes: suena si la página ya se tocó y el volumen es mayor que 0.
function comoAjustes() {
  const quiere = tocada && volumen > 0;
  if (quiere) crearSalida();
  if (quiere && ctx && ctx.state !== "running") ctx.resume();      // en el iPhone, tras una llamada o al cambiar de app, dice «interrupted»
  if (quiere === activo || (quiere && !ctx)) return activo;
  activo = quiere;
  if (activo) pedirMuestras();
  maestro.gain.setTargetAtTime(activo ? 1 : 0, ctx.currentTime, 0.015);
  actualizarZumbido();
  for (const k of Object.keys(bucles)) actualizarBucle(k);
  const viejo = document.getElementById("b-sonido"); if (viejo) viejo.dataset.activo = String(activo);   // piezas que aún lo traen (oculto)
  return activo;
}
/** De cuando cada pieza tenía su botón. Ya no alterna: cuenta como el primer toque y devuelve si suena. */
export function alternarSonido() { tocada = true; return comoAjustes(); }
function crearSalida() {
  if (ctx) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  maestro = ctx.createGain();
  maestro.gain.value = 0;
  const repisa = ctx.createBiquadFilter(), bajo = ctx.createBiquadFilter(), comp = ctx.createDynamicsCompressor();
  repisa.type = "highshelf"; repisa.frequency.value = 2500; repisa.gain.value = -8;          // agudos más suaves
  bajo.type = "lowpass"; bajo.frequency.value = 5000; bajo.Q.value = 0.6;                     // nada chillón arriba de 5 kHz
  comp.threshold.value = -20; comp.knee.value = 10; comp.ratio.value = 8; comp.attack.value = 0.002; comp.release.value = 0.2;
  salida = ctx.createGain(); salida.gain.value = curva(volumen);
  maestro.connect(repisa).connect(bajo).connect(comp).connect(salida).connect(ctx.destination);
  const n = ctx.sampleRate, b = ctx.createBuffer(1, n, n), d = b.getChannelData(0);    // 1 s de ruido blanco
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  ruido = b;
}
// el primer toque: con el dedo cuenta al levantarlo (antes, el navegador no deja); con el mouse o una tecla, al apretar.
// En captura y desde aquí: cuando la página atiende su toque, el sonido ya está listo.
if (typeof window !== "undefined" && window.addEventListener) {
  const EV = ["pointerdown", "pointerup", "keydown", "click"];
  const alTocar = (/** @type {any} */ ev) => {
    if (ev.type === "pointerdown" && ev.pointerType !== "mouse") return;
    if (!ev.isTrusted) return;                          // un toque de guion no cuenta: el navegador tampoco lo acepta
    tocada = true; comoAjustes();
  };
  for (const e of EV) window.addEventListener(e, alTocar, { capture: true, passive: true });
  // dentro de un marco que dejó de verse (kit/arranque.js, punto 5): también se calla
  window.addEventListener("vista", (/** @type {any} */ ev) => { if (!ev.detail.seVe) ctx?.suspend(); else if (activo) ctx?.resume(); });
}

// ---- sonidos reales (muestras)
const BASE = new URL("./sonidos/", import.meta.url);
const ARCHIVOS = ["perilla", "interruptor", "clic", "vidrio", "agua", "flama", "hervor"];
const muestras = {}, bucles = {}, iguala = {};
const RMS_META = 0.2;                                   // ≈ −14 dBFS en lo más fuerte de cada sonido
function medirIgualacion(buf) {                         // ganancia que lleva lo más fuerte (30 ms) de la muestra a RMS_META
  const d = buf.getChannelData(0), v = Math.max(1, Math.round(buf.sampleRate * 0.03));
  let max = 0;
  for (let i = 0; i + v <= d.length; i += v >> 1) { let q = 0; for (let j = i; j < i + v; j++) q += d[j] * d[j]; max = Math.max(max, Math.sqrt(q / v)); }
  return max > 1e-4 ? Math.min(4, RMS_META / max) : 1;
}
// ---- variantes (13 dic, regla de Gato: «algunos sonidos se repiten»). Un archivo puede traer 3 o 4 tomas de la misma
// acción separadas por silencio (las arma hacer-sonido.mjs): al bajarlo se parte solo en sus tomas y cada vez suena una
// distinta de la anterior, con el tono y el volumen un poco cambiados. Un archivo de una sola toma sigue sirviendo.
const tomas = {}, tomaAnt = {};
function partir(buf) {                                 // [inicio, duración] de cada toma (silencios de 90 ms o más las separan)
  const d = buf.getChannelData(0), sr = buf.sampleRate, v = Math.max(1, Math.round(sr * 0.005)), n = Math.floor(d.length / v), e = new Float32Array(n);
  let pico = 0;
  for (let i = 0; i < n; i++) { let q = 0; for (let j = i * v; j < (i + 1) * v; j++) q += d[j] * d[j]; e[i] = Math.sqrt(q / v); pico = Math.max(pico, e[i]); }
  const umbral = pico * 0.02, hueco = 18, out = [];    // 18 ventanas de 5 ms = 90 ms
  let ini = -1, callado = 0;
  for (let i = 0; i <= n; i++) {
    const suena = i < n && e[i] > umbral;
    if (suena) { if (ini < 0) ini = i; callado = 0; }
    else if (ini >= 0 && (++callado >= hueco || i === n)) { const fin = i - callado + 1; if ((fin - ini) * 0.005 >= 0.012) out.push([Math.max(0, ini - 1) * 0.005, (fin - ini + 3) * 0.005]); ini = -1; callado = 0; }
  }
  return out.length > 1 ? out : null;                  // una sola toma: el archivo entero, como siempre
}
function otraToma(n) {                                 // nunca la misma dos veces seguidas
  const T = tomas[n];
  if (!T) return null;
  let k = Math.floor(Math.random() * (T.length - 1));
  if (k >= (tomaAnt[n] ?? -1) && tomaAnt[n] !== undefined) k++;
  tomaAnt[n] = k % T.length;
  return T[tomaAnt[n]];
}
export const tomasDe = (n) => tomas[n]?.length || (muestras[n] ? 1 : 0);    // para las pruebas y la sala de sonidos
// ---- elecciones de la sala de sonidos (sala-sonidos/): kit/sonidos/elecciones.json dice, por objeto, qué candidato
// eligió Gato ({ "microscopio/macro": "sala-sonidos/candidatos/microscopio-macro-b" }, ruta desde interactivos/ y sin
// .mp3). En el mismo aparato, lo que se elige en la sala (localStorage) se oye en las piezas al momento, sin esperar
// a que el JSON llegue al repo.
const RAIZ = new URL("../", import.meta.url), CLAVE_SALA = "codice-sonidos-elegidos";
let elecciones = {};
const urlDe = (n) => (n.includes("/") ? new URL(n + ".mp3", RAIZ) : new URL(n + ".mp3", BASE));
const archivoDe = (clave) => elecciones[clave] || OBJETOS[clave]?.archivo;
function leerElecciones() {
  let local = {};
  try { local = JSON.parse(localStorage.getItem(CLAVE_SALA) || "{}") || {}; } catch { /* sin almacenamiento */ }
  return fetch(new URL("elecciones.json", BASE)).then((r) => (r.ok ? r.json() : {})).catch(() => ({}))
    .then((/** @type {any} */ j) => { elecciones = { ...(j.elecciones || {}), ...local }; });
}
let pedidas = false, pElecciones = null;

function bajar(n) {
  if (!n || muestras[n] || bajando[n]) return bajando[n];
  return (bajando[n] = fetch(urlDe(n)).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
    .then((b) => new Promise((ok, no) => ctx.decodeAudioData(b, ok, no)))
    .then((buf) => { muestras[n] = buf; iguala[n] = medirIgualacion(buf); const T = partir(buf); if (T) tomas[n] = T; (window.__sonidosReales ||= []).push(n); for (const k of Object.keys(bucles)) actualizarBucle(k); })
    .catch(() => { /* sin archivo: queda el sintetizado */ }));
}
const bajando = {};
function pedirMuestras() {
  if (pedidas || !ctx) return;
  pedidas = true;
  for (const n of ARCHIVOS) bajar(n);
  (pElecciones = leerElecciones()).then(() => { for (const k of Object.keys(OBJETOS)) bajar(archivoDe(k)); });
}
// la sala de sonidos: prueba un archivo cualquiera (ruta desde interactivos/, sin .mp3) como golpe o como roce
export function probarSonido(n, { continuo = false, velocidad = 0.6, gan = 0.7, varia = 0.06 } = {}) {
  if (!activo || !ctx) return Promise.resolve(false);
  return Promise.resolve(bajar(n)).then(() => {
    if (!muestras[n]) return false;
    if (continuo) { OBJETOS["sala/" + n] ||= { archivo: n, gan, continuo: true, varia: 0 }; roce("sala/" + n, velocidad); }
    else muestra(n, { gan: gan * (0.9 + Math.random() * 0.2), tono: 1 - varia / 2 + Math.random() * varia, toma: true });
    return true;
  });
}
// ---- cada objeto, su sonido (12 dic, regla de Gato: nada de reciclar; la jeringa sonaba igual que las perillas del
// microscopio). La pieza declara qué archivo de kit/sonidos/ es de cada uno de sus objetos y lo toca por su nombre:
//   declararSonidos("microscopio", { macro: { archivo: "tornillo-macro", respaldo: "trinquete" }, … });
//   sonarObjeto("microscopio/macro", fuerza)        // fuerza 0–1: más fuerte si se gira rápido
// archivo: nombre sin .mp3 · gan: volumen base (0.7) · cada: ms mínimos entre dos (70) · varia: cuánto cambia el tono
// al azar (0.06) · respaldo: el sintetizado de `sonar` que suena mientras el archivo baja o si falta.
// El catálogo de todos (kit/sonidos/catalogo.json) y la revisión (revisar-sonidos.mjs) impiden que dos objetos
// distintos compartan archivo.
// continuo: true → el objeto no suena por clics sino de corrido (roce): ver `roce` más abajo.
const OBJETOS = {};
export function declararSonidos(pieza, mapa) {
  for (const [objeto, o] of Object.entries(mapa)) {
    OBJETOS[`${pieza}/${objeto}`] = { gan: 0.7, cada: 70, varia: 0.06, ...o };
    if (pedidas && ctx) (pElecciones || Promise.resolve()).then(() => bajar(archivoDe(`${pieza}/${objeto}`)));
  }
}
let tonoAnt = 1;
export function sonarObjeto(clave, fuerza = 1) {
  const o = OBJETOS[clave];
  if (!o) return;
  if (o.continuo) { roce(clave, fuerza); return; }
  if (!listo(clave, o.cada)) return;
  anotar(clave);
  const f = Math.min(1, Math.max(0, fuerza));
  // tono y volumen un poco distintos cada vez, y nunca el mismo tono dos veces seguidas
  let tono = 1 - o.varia / 2 + Math.random() * o.varia;
  if (o.varia && Math.abs(tono - tonoAnt) < o.varia * 0.15) tono += (tono < 1 ? 1 : -1) * o.varia * 0.3;
  tonoAnt = tono;
  if (muestra(archivoDe(clave), { gan: o.gan * (0.45 + 0.55 * f) * (o.varia ? 0.88 + Math.random() * 0.24 : 1), tono, toma: true })) return;
  if (o.respaldo && sonar[o.respaldo]) { ultimo[o.respaldo] = -1e9; sonar[o.respaldo](f); }
}
export const sonidosDeclarados = () => Object.fromEntries(Object.entries(OBJETOS).filter(([k]) => !k.startsWith("sala/")).map(([k, o]) => [k, o.archivo]));
// ---- acciones continuas (deslizar, girar): suenan de corrido, no como clics repetidos. La pieza llama
//   roce("microscopio/macro", velocidad)      // velocidad 0–1: qué tan rápido va el dedo en este momento
// cada vez que el mando se mueve; el kit mantiene un solo bucle por objeto y le sube o baja el volumen y el tono con
// la velocidad. Si deja de llamarse (el dedo se detuvo o soltó), se apaga solo en ≈ 0.15 s. El archivo del objeto es
// una grabación continua que se repite sin costura (hacer-sonido.mjs --bucle); mientras baja, o si falta, el roce se
// sintetiza (ruido filtrado: `tono` Hz del objeto, 900 por omisión).
const roces = {}, sinCostura = {};
let relojRoce = 0;
// bucle sin costura de cualquier grabación continua: se le quitan 60 ms de cada punta (el relleno del MP3) y el final
// se funde con el principio (cruce de igual potencia); el resultado se repite entero, exacto a la muestra
function bucleDe(n) {
  if (sinCostura[n]) return sinCostura[n];
  const buf = muestras[n];
  if (!buf || buf.duration < 0.6) return null;
  const sr = buf.sampleRate, d = buf.getChannelData(0), a = Math.round(sr * 0.06), N = d.length - 2 * a, X = Math.min(Math.round(sr * 0.25), N >> 2), L = N - X;
  const out = ctx.createBuffer(1, L, sr), o = out.getChannelData(0);
  for (let i = 0; i < L; i++) o[i] = d[a + i];
  for (let i = 0; i < X; i++) { const k = i / X; o[i] = d[a + i] * Math.sin(k * Math.PI / 2) + d[a + L + i] * Math.cos(k * Math.PI / 2); }
  return (sinCostura[n] = out);
}
export function roce(clave, velocidad = 0.5) {
  const o = OBJETOS[clave];
  if (!o || !activo || !ctx || ctx.state === "closed") return;
  const v = Math.min(1, Math.max(0, velocidad)), t = ctx.currentTime;
  let r = roces[clave];
  if (!r) {
    const n = archivoDe(clave), buf = bucleDe(n), f = ctx.createBufferSource(), g = ctx.createGain();
    f.loop = true;
    if (buf) { f.buffer = buf; f.connect(g); r = { f, g, real: true, k: iguala[n] || 1 }; }
    else {                                             // respaldo sintetizado
      const fil = ctx.createBiquadFilter();
      f.buffer = ruido; fil.type = "bandpass"; fil.frequency.value = o.tono || 900; fil.Q.value = 1.1;
      f.connect(fil).connect(g); r = { f, g, real: false, k: 0.35 };
    }
    g.gain.setValueAtTime(0.0001, t); g.connect(maestro);
    f.start(t, Math.random() * (r.real ? f.buffer.duration * 0.9 : 0.5));
    roces[clave] = r;
    anotar("roce:" + clave);
  }
  r.t = performance.now(); r.v = v;
  r.g.gain.setTargetAtTime(o.gan * r.k * (0.12 + 0.88 * Math.pow(v, 0.7)), t, 0.04);
  r.f.playbackRate.setTargetAtTime(0.78 + 0.5 * v, t, 0.06);
  if (!relojRoce) relojRoce = setInterval(cuidarRoces, 50);
}
function cuidarRoces() {
  const ahora = performance.now();
  for (const [k, r] of Object.entries(roces)) {
    const quieto = ahora - r.t;
    if (quieto > 110 && !r.baja) { r.baja = true; r.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05); }
    else if (quieto <= 110) r.baja = false;
    if (quieto > 600 || !activo) { try { r.f.stop(); } catch { /* ya paró */ } r.g.disconnect(); delete roces[k]; }
  }
  if (!Object.keys(roces).length) { clearInterval(relojRoce); relojRoce = 0; }
}
// lo mismo, a partir de cuánto se movió el mando desde la llamada anterior: `rapido` = unidades por segundo que ya
// cuentan como girar rápido (ahí el roce suena a todo su volumen)
const ultRoce = {};
// ---- mandos con dientes (prueba, 27 dic): un tornillo no es una grabación que se acelera; cada diente que pasa es un toque. Más rápido son
// MÁS toques, no un tono más agudo. Se calculan con las notas del metal, cuatro tomas por receta; la fuerza cambia volumen y brillo.
const POR_DIENTE = { "microscopio/macro.gira": 0.01 / 36, "microscopio/micro.gira": 0.0002 / 30 };       // recorrido (m) por diente: vuelta de 10 mm y de 0.2 mm
const RECETAS_DIENTE = {                                       // [Hz, cuánto suena, segundos en apagarse] · ruido del roce · Hz del filtro de suave a fuerte
  engrane: { macro: { m: [[1180, 1, 0.05], [2250, 0.6, 0.032], [3900, 0.35, 0.02], [6100, 0.14, 0.012]], r: 0.5, f: [1800, 7500], g: 0.5 }, micro: { m: [[2350, 1, 0.026], [4100, 0.55, 0.018], [6800, 0.22, 0.01]], r: 0.35, f: [2600, 9000], g: 0.34 } },
  suave: { macro: { m: [[420, 1, 0.055], [870, 0.45, 0.035], [1500, 0.12, 0.02]], r: 0.16, f: [700, 2400], g: 0.46 }, micro: { m: [[760, 1, 0.032], [1480, 0.35, 0.02]], r: 0.1, f: [1000, 3000], g: 0.3 } },
  fino: { macro: { m: [[2600, 1, 0.02], [4700, 0.6, 0.014], [7300, 0.25, 0.008]], r: 0.4, f: [3000, 9500], g: 0.34 }, micro: { m: [[4300, 1, 0.012], [7100, 0.5, 0.008]], r: 0.3, f: [4000, 11000], g: 0.24 } },
};
const CLAVE_DIENTES = "amoxtli-tornillos", eligeDiente = { macro: "suave", micro: "suave" }, tomasDiente = {}, cuentaDiente = {}, ultimaDiente = {};
try { Object.assign(eligeDiente, JSON.parse(localStorage.getItem(CLAVE_DIENTES) || "{}")); } catch { /* sin almacenamiento */ }
function tomasDe_(rec, cual) {
  const n = rec + "/" + cual; if (tomasDiente[n]) return tomasDiente[n];
  const R = RECETAS_DIENTE[rec][cual], sr = ctx.sampleRate, N = Math.round(sr * 0.08);
  return (tomasDiente[n] = [0, 1, 2, 3].map(() => { const b = ctx.createBuffer(1, N, sr), d = b.getChannelData(0); let pico = 0, ant = 0;
    const M = R.m.map(([h, a, t]) => [2 * Math.PI * h * (0.985 + Math.random() * 0.03) / sr, a * (0.8 + Math.random() * 0.4), 6.9 / (t * sr), Math.random() * 6.28]);
    for (let i = 0; i < N; i++) { let y = 0; for (const [w, a, k, f] of M) y += a * Math.sin(w * i + f) * Math.exp(-k * i); const x = Math.random() * 2 - 1; y += R.r * (x - ant) * Math.exp(-i / (sr * 0.0012)); ant = x; d[i] = y * Math.min(1, i / (sr * 0.0004)); pico = Math.max(pico, Math.abs(d[i])); }
    for (let i = 0; i < N; i++) d[i] /= pico; return b; }));
}
function tocarDiente(cual, fuerza, cuando = 0, rec = eligeDiente[cual]) {
  const R = RECETAS_DIENTE[rec]?.[cual]; if (!R || !activo || !ctx || !salida) return;
  const T = tomasDe_(rec, cual); let k = Math.floor(Math.random() * 3); if (k >= (ultimaDiente[cual] ?? 9)) k++; ultimaDiente[cual] = k;
  const f = ctx.createBufferSource(), g = ctx.createGain(), l = ctx.createBiquadFilter(), v = Math.min(1, Math.max(0, fuerza));
  f.buffer = T[k]; l.type = "lowpass"; l.frequency.value = R.f[0] + (R.f[1] - R.f[0]) * v; g.gain.value = 1.4 * R.g * (0.34 + 0.66 * v) * (0.88 + Math.random() * 0.24);
  f.connect(l).connect(g).connect(salida); f.start(ctx.currentTime + cuando); f.onended = () => g.disconnect();
}
function dientes(clave, delta) {
  const cual = clave.includes("/macro") ? "macro" : "micro", ahora = performance.now(), c = (cuentaDiente[clave] ||= { x: 0, t: ahora }), dt = Math.min(0.15, Math.max(0.008, (ahora - c.t) / 1000)); c.t = ahora;
  c.x += Math.abs(delta) / POR_DIENTE[clave]; const n = Math.floor(c.x); if (!n) return; c.x -= n;
  const porS = n / dt, v = Math.min(1, porS / 45), m = Math.min(n, 5);          // muy rápido: no se amontonan
  for (let i = 0; i < m; i++) tocarDiente(cual, (0.25 + 0.75 * v) * (m < n ? 0.85 : 1), (i / m) * dt);
  anotar("dientes:" + clave);
}
export const dienteElegido = (cual) => eligeDiente[cual];
export function elegirDiente(cual, rec) { eligeDiente[cual] = rec; try { localStorage.setItem(CLAVE_DIENTES, JSON.stringify(eligeDiente)); } catch { /* sin almacenamiento */ } }
/** Para oírlo sin girar: despacio, rápido y despacio, como al enfocar. */
export function probarDiente(cual) { let t = 0; for (let i = 0; i < 26; i++) { const v = Math.sin(Math.PI * i / 25); tocarDiente(cual, 0.2 + 0.8 * v, t); t += 0.13 - 0.1 * v; } }
export function roceMovido(clave, delta, rapido) {
  if (POR_DIENTE[clave]) { if (delta) dientes(clave, delta); return; }
  const t = performance.now(), dt = Math.min(0.12, Math.max(0.008, (t - (ultRoce[clave] ?? t - 16)) / 1000));
  ultRoce[clave] = t;
  if (delta) roce(clave, Math.abs(delta) / dt / rapido);
}
export const rozando = (clave) => (roces[clave] && !roces[clave].baja ? roces[clave].v : 0);
// toca una muestra una vez: gan (volumen), tono (velocidad), desde / dur (un trozo, con entrada y salida suaves)
// toma: true → una de las tomas del archivo (otraToma), distinta de la anterior
function muestra(n, { gan = 1, tono: v = 1, desde = 0, dur = 0, cuando = 0, toma = false } = {}) {
  const buf = muestras[n];
  if (!buf) return false;
  if (voces >= MAX_VOCES) return true;                 // ya suenan muchas: esta se calla (no se amontonan)
  gan *= iguala[n] || 1;
  const t = ctx.currentTime + cuando, f = ctx.createBufferSource(), g = ctx.createGain();
  f.buffer = buf; f.playbackRate.value = v;
  voces++; f.onended = () => { voces--; };
  const T = toma ? otraToma(n) : null;
  if (T) {                                             // el trozo de esa toma, con una salida corta para que no truene
    const d = T[1] / v;
    g.gain.setValueAtTime(gan, t); g.gain.setValueAtTime(gan, t + Math.max(0, d - 0.012)); g.gain.linearRampToValueAtTime(0.0001, t + d);
    f.connect(g).connect(maestro); f.start(t, T[0], T[1] + 0.01);
    (window.__tomas ||= []).push(`${n}#${tomaAnt[n]}`);
    return true;
  }
  if (dur) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gan, t + 0.04); g.gain.setValueAtTime(gan, t + dur - 0.08); g.gain.linearRampToValueAtTime(0.0001, t + dur); }
  else g.gain.value = gan;
  f.connect(g).connect(maestro);
  if (dur) f.start(t, desde, dur + 0.02); else f.start(t, desde);
  return true;
}
// bucles (flama, hervor): bucle("flama", true, 0.8) lo prende o le cambia el volumen; bucle("flama", false) lo apaga.
// Con el sonido apagado no suena, pero se acuerda: al prender el sonido, entra.
export function bucle(nombre, on, vol = 1) {
  const b = (bucles[nombre] ||= { on: false, vol: 1, nodo: null });
  if (b.on === !!on && b.vol === vol) return;
  b.on = !!on; b.vol = vol;
  actualizarBucle(nombre);
}
function actualizarBucle(nombre) {
  const b = bucles[nombre];
  if (!b || !ctx) return;
  const quiere = activo && b.on && muestras[nombre];
  if (quiere && !b.nodo) {
    const f = ctx.createBufferSource(), g = ctx.createGain(), buf = muestras[nombre];
    f.buffer = buf; f.loop = true; f.loopStart = 0.15; f.loopEnd = Math.max(0.3, buf.duration - 0.15);
    g.gain.setValueAtTime(0.0001, ctx.currentTime); g.gain.setTargetAtTime(b.vol * 0.6 * (iguala[nombre] || 1), ctx.currentTime, 0.12);
    f.connect(g).connect(maestro); f.start(0, 0.15);
    b.nodo = { f, g };
    anotar("bucle:" + nombre);
  } else if (quiere && b.nodo) b.nodo.g.gain.setTargetAtTime(b.vol * 0.6 * (iguala[nombre] || 1), ctx.currentTime, 0.12);
  else if (!quiere && b.nodo) {
    const { f, g } = b.nodo; b.nodo = null;
    g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08); f.stop(ctx.currentTime + 0.5);
  }
}
export const bucleSonando = (nombre) => !!bucles[nombre]?.nodo;

function anotar(nombre) { (window.__sonidos ||= []).push(nombre); }   // para las pruebas
// sin ráfagas: cada sonido espera su intervalo mínimo (ms) antes de volver a sonar; y nunca más de MAX_VOCES a la vez
const MAX_VOCES = 8, ultimo = {};
let voces = 0;
function puede(nombre, ms) {
  const t = performance.now();
  if (t - (ultimo[nombre] ?? -1e9) < ms) return false;
  ultimo[nombre] = t;
  return true;
}

// golpe de ruido filtrado: base de clics, trinquetes y vidrio
function golpe(t, { f = 2000, q = 3, dur = 0.03, gan = 0.4, tipo = "bandpass" } = {}) {
  const s = ctx.createBufferSource(), fil = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = ruido;
  fil.type = tipo; fil.frequency.value = f; fil.Q.value = q;
  g.gain.setValueAtTime(gan, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(fil).connect(g).connect(maestro);
  voces++; s.onended = () => { voces--; };
  s.start(t, Math.random() * 0.5, dur + 0.02);
}
// tono que se apaga: cuerpo del clic y timbre del vidrio
function tono(t, { f = 800, dur = 0.06, gan = 0.2, forma = "sine" } = {}) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = forma; o.frequency.value = f;
  g.gain.setValueAtTime(gan, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(maestro);
  voces++; o.onended = () => { voces--; };
  o.start(t); o.stop(t + dur + 0.02);
}
const listo = (nombre, ms = 90) => activo && ctx && ctx.state !== "closed" && voces < MAX_VOCES && puede(nombre, ms);

export const sonar = {
  revolver() {                 // clic del resorte al encajar el objetivo
    if (!listo("revolver", 150)) return; anotar("revolver");
    if (muestra("clic", { gan: 0.8, tono: 0.8 })) return;
    const t = ctx.currentTime;
    golpe(t, { f: 2600, q: 5, dur: 0.025, gan: 0.55 });
    tono(t, { f: 950, dur: 0.045, gan: 0.18, forma: "triangle" });
    golpe(t + 0.035, { f: 3400, q: 6, dur: 0.015, gan: 0.2 });
  },
  trinquete(fuerza = 0.5) {    // un diente del tornillo (más fuerte si se gira rápido)
    if (!listo("trinquete", 45)) return; anotar("trinquete");
    if (muestra("perilla", { gan: 0.2 + 0.25 * Math.min(1, fuerza), tono: 0.92 + Math.random() * 0.16 })) return;
    const t = ctx.currentTime;
    golpe(t, { f: 3200 + Math.random() * 600, q: 7, dur: 0.012, gan: 0.06 + 0.14 * Math.min(1, fuerza) });
  },
  interruptor() {              // clic del interruptor de balancín
    if (!listo("interruptor", 90)) return; anotar("interruptor");
    if (muestra("interruptor", { gan: 0.8 })) return;
    const t = ctx.currentTime;
    golpe(t, { f: 1800, q: 2, dur: 0.02, gan: 0.5 });
    tono(t, { f: 180, dur: 0.05, gan: 0.25 });
    golpe(t + 0.012, { f: 4200, q: 4, dur: 0.012, gan: 0.2 });
  },
  pinza() {                    // la pinza de resorte regresa y golpea la mordaza: clic metálico
    if (!listo("pinza", 120)) return; anotar("pinza");
    if (muestra("clic", { gan: 0.6, tono: 1.15 })) return;
    const t = ctx.currentTime;
    golpe(t, { f: 3000, q: 4, dur: 0.02, gan: 0.5 });
    tono(t, { f: 1250, dur: 0.07, gan: 0.12, forma: "triangle" });
    golpe(t + 0.02, { f: 5200, q: 5, dur: 0.01, gan: 0.15 });
  },
  vidrio() {                   // laminilla de vidrio que se apoya sobre la platina de metal
    if (!listo("vidrio", 200)) return; anotar("vidrio");
    if (muestra("vidrio", { gan: 0.6 })) return;
    const t = ctx.currentTime;
    golpe(t, { f: 3200, q: 3, dur: 0.02, gan: 0.15, tipo: "bandpass" });
    for (const [f, g, d] of [[2390, 0.06, 0.35], [3710, 0.035, 0.25]]) tono(t + 0.003, { f, dur: d, gan: g });
    golpe(t + 0.06, { f: 3000, q: 6, dur: 0.012, gan: 0.05 });       // un segundo toquecito al asentarse
  },
  crujido() {                  // el objetivo de 40× toca la laminilla: el vidrio cruje
    if (!listo("crujido", 500)) return; anotar("crujido");
    const t = ctx.currentTime;
    for (let k = 0; k < 14; k++) {
      const dt = 0.02 * k + Math.random() * 0.025;
      golpe(t + dt, { f: 1600 + Math.random() * 1800, q: 1.5, dur: 0.01 + Math.random() * 0.02, gan: 0.1 + Math.random() * 0.15, tipo: "bandpass" });
    }
    tono(t, { f: 2400, dur: 0.18, gan: 0.03 });
  },
  // ---- balanza y recipientes (kit v2)
  pesa() {                     // la pesa corrediza cae en su muesca: clic metálico corto y grave
    if (!listo("pesa", 90)) return; anotar("pesa");
    if (muestra("clic", { gan: 0.7, tono: 0.95 + Math.random() * 0.1 })) return;
    const t = ctx.currentTime;
    golpe(t, { f: 1500, q: 4, dur: 0.018, gan: 0.45 });
    tono(t, { f: 620, dur: 0.05, gan: 0.14, forma: "triangle" });
  },
  tope(fuerza = 0.6) {         // el fiel (o un brazo) golpea su tope: golpe sordo
    if (!listo("tope", 120)) return; anotar("tope");
    const t = ctx.currentTime;
    golpe(t, { f: 700, q: 1.2, dur: 0.04, gan: 0.25 + 0.35 * Math.min(1, fuerza), tipo: "lowpass" });
    tono(t, { f: 140, dur: 0.07, gan: 0.2 * Math.min(1, fuerza) });
  },
  gota(alto = 0.5) {           // una gota que cae en líquido (alto: 0 grave/gorda, 1 aguda/chica)
    if (!listo("gota", 70)) return; anotar("gota");
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(), f = 900 + 900 * alto;
    o.type = "sine";
    o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 2.2, t + 0.05);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    o.connect(g).connect(maestro); o.start(t); o.stop(t + 0.09);
  },
  verter(fuerza = 0.5) {       // chorro que cae: un pedazo de ruido de agua (la página lo llama cada ~0.12 s mientras sale)
    if (!listo("verter", 100)) return; anotar("verter");
    if (muestra("agua", { gan: 0.25 + 0.35 * Math.min(1, fuerza), desde: 0.3 + Math.random() * 1.6, dur: 0.32 })) return;
    const t = ctx.currentTime, k = Math.min(1, fuerza);
    golpe(t, { f: 600 + 500 * k, q: 0.8, dur: 0.16, gan: 0.05 + 0.12 * k, tipo: "bandpass" });
    if (Math.random() < 0.35) this.gota(0.2 + Math.random() * 0.5);
  },
  hervor() {                   // burbujas al evaporar (la página lo llama cada ~0.3 s mientras hierve)
    if (!listo("hervor", 250)) return; anotar("hervor");
    const t = ctx.currentTime;
    for (let k = 0; k < 3; k++) golpe(t + Math.random() * 0.25, { f: 300 + Math.random() * 500, q: 3, dur: 0.03, gan: 0.12, tipo: "bandpass" });
  },
  servir() {                   // se sirve agua en un vaso: el chorro completo (≈ 1.4 s)
    if (!listo("servir", 1200)) return; anotar("servir");
    if (muestra("agua", { gan: 0.6, desde: 0.25, dur: 1.4 })) return;
    for (let k = 0; k < 6; k++) golpe(ctx.currentTime + k * 0.12, { f: 700 + Math.random() * 500, q: 0.8, dur: 0.16, gan: 0.12, tipo: "bandpass" });
  },
  vertido() {                  // derrame en la mesa: salpicadura
    if (!listo("vertido", 400)) return; anotar("vertido");
    const t = ctx.currentTime;
    golpe(t, { f: 1200, q: 0.7, dur: 0.25, gan: 0.2, tipo: "bandpass" });
  },
};

// zumbido muy bajo del LED mientras está prendido (y el sonido activo)
export function luzLED(prendida) { luzPrendida = prendida; actualizarZumbido(); }
function actualizarZumbido() {
  if (!ctx) return;
  const quiere = activo && luzPrendida;
  if (quiere && !zumbido) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), fil = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = "sawtooth"; o.frequency.value = 120;
    o2.type = "sine"; o2.frequency.value = 240;
    fil.type = "lowpass"; fil.frequency.value = 420;
    g.gain.setValueAtTime(0, ctx.currentTime);
    g.gain.linearRampToValueAtTime(0.012, ctx.currentTime + 0.3);
    o.connect(fil); o2.connect(fil); fil.connect(g).connect(maestro);
    o.start(); o2.start();
    zumbido = { o, o2, g };
    anotar("zumbido");
  } else if (!quiere && zumbido) {
    const z = zumbido, t = ctx.currentTime;
    zumbido = null;
    z.g.gain.setTargetAtTime(0, t, 0.05);
    z.o.stop(t + 0.3); z.o2.stop(t + 0.3);
  }
}
export const zumbando = () => !!zumbido;

// vibración corta (si el aparato la tiene); nunca truena
/** @param {number | number[]} [ms] */
export function vibrar(ms = 10) {
  if (ajustes.leer("vibracion") === false) return;      // se apaga en Ajustes (Gato, 19 dic); encendida por omisión
  (window.__vibraciones ||= []).push(ms);
  try { navigator.vibrate?.(ms); } catch { /* sin vibración */ }
}

// ---- el botón de Ajustes, en el lugar del de sonido (kit/ajustes-boton.js); al soltar el volumen se oye cómo quedó
const probarVolumen = () => { if (listo("prueba-volumen", 250)) muestra("clic", { gan: 0.7 }); };
if (typeof document !== "undefined") {
  const poner = () => { ponerBotonAjustes(probarVolumen); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", poner); else poner();
}
// para las pruebas: lo más fuerte (RMS en ventanas de 2048 muestras) que sale mientras dura `ms`, ya con filtro, compresor y volumen
export function medirSalida(ms = 600) {
  if (!ctx) return Promise.resolve(0);
  const a = ctx.createAnalyser(); a.fftSize = 2048; salida.connect(a);
  const d = new Float32Array(a.fftSize); let max = 0;
  return new Promise((ok) => {
    const t0 = performance.now(), paso = () => {
      a.getFloatTimeDomainData(d); let q = 0; for (const x of d) q += x * x; max = Math.max(max, Math.sqrt(q / d.length));
      if (performance.now() - t0 < ms) setTimeout(paso, 15); else { salida.disconnect(a); ok(max); }
    };
    paso();
  });
}
