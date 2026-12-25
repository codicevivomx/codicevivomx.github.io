// «El canal» (prototipo, carril B, 24 dic 2026): los primeros 20 segundos. Orilla → superficie → fondo, sin cortes, con una
// sola cámara. Abajo hay que encontrar a quien te está viendo: un ajolote del color del fondo.
import * as THREE from "three";
import { crearSonido, callar } from "../kit/caquiztli.js";
import { SALIDA } from "./salida.js";
import { crearCalidad } from "../kit/calidad.js";
import { crearAjustes } from "../kit/ajustes-pantalla.js";
import { leer, movimientoReducido } from "../kit/ajustes.js";
import { alternarSonido, sonidoActivo, vibrar } from "../kit/sonido.js";
import { crearTlamatini } from "../kit/guiame.js";
import { crearCuaderno } from "../kit/cuaderno.js";
import { leerTacto } from "../kit/tacto.js";
import { crearControles, limitarVibracion, VIBRA } from "../kit/maitl-controles.js";
import TACTO from "./tacto.json" with { type: "json" };
import { TLAMATINI, CUADERNO } from "./aprende.js";
import { crearEscena, suelo, AJOLOTE } from "./escena.js";
import { FUENTES } from "./datos.js";

const $ = (id) => /** @type {any} */ (document.getElementById(id)), Q_URL = new URLSearchParams(location.search);
const limita = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mezcla = (a, b, k) => a + (b - a) * k, suave = (a, b, x) => { const t = limita((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const SO = crearSonido({ pieza: "termometro" }), reducido = () => movimientoReducido();   // todavía no hay sonidos propios del canal: ver los pedidos a Caquiztli
$("fuentes").replaceChildren(...FUENTES.map(([t, d, u]) => { const li = document.createElement("li"), b = document.createElement("b"), a = document.createElement("a"); b.textContent = t; a.textContent = d; a.href = u; a.target = "_blank"; a.rel = "noopener"; li.append(b, a); return li; }));

// ---------------------------------------------------------------- estado
let etapa = "portada";                                           // portada · orilla · busca · halla · visto
const ESTILO = Q_URL.get("estilo") || "vivo";              // solo para comparar: Gato elige uno y los otros se quitan
let nivel = "alta", W = 1, H = 1, R, E, p = 0, pMeta = 0, soltado = true, reloj = 0, marea = 0, buscando = 0, quieto = 0, hallado = -1, aviso = "", avisoT = 0, salpico = false, tic = 0, visto = false;
const cam = new THREE.PerspectiveCamera(60, 1, 0.5, 9000), ojo = new THREE.Vector3(), meta = new THREE.Vector3(), mira = { yaw: 0, pitch: 0 }, FINAL = new THREE.Vector3(), CARA = new THREE.Vector3(), AQUI = new THREE.Vector3();      // AQUI: a dónde se apunta para que quepa de la cabeza a la cola
const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), dir = (v, yaw, pitch) => v.set(-Math.sin(yaw) * Math.cos(pitch), Math.cos(yaw) * Math.cos(pitch), Math.sin(pitch));

// el camino de la orilla al fondo: avance, x, y, z, giro, inclinación. z = 0 es la superficie
const CAMINO = [[0, -62, -150, 88, 0.13, -0.12], [0.2, -52, -112, 60, 0.09, -0.09], [0.4, -36, -64, 21, 0.04, -0.03], [0.47, -30, -48, 6.5, 0.03, 0.01], [0.52, -25, -36, 0, 0.02, 0.03], [0.57, -20, -23, -6.5, 0.01, 0.10], [0.65, -13, -4, -25, 0, 0.48], [0.77, -5, 30, -56, -0.01, 0.52], [0.9, -1, 64, -92, 0, 0.13], [1, 0, 84, -110, 0, -0.06]];
const LLEGA = CAMINO[CAMINO.length - 1], SUPERFICIE = 0.52;
/** curva suave por los puntos del camino (Hermite) */
function camino(q, k) { let i = 1; while (i < CAMINO.length - 1 && q > CAMINO[i][0]) i++; const a = CAMINO[i - 1], b = CAMINO[i], z = CAMINO[i - 2] || a, y = CAMINO[i + 1] || b, h = b[0] - a[0], t = limita((q - a[0]) / h), m0 = i > 1 ? ((b[k] - z[k]) / (b[0] - z[0])) * h : 0, m1 = i < CAMINO.length - 1 ? ((y[k] - a[k]) / (y[0] - a[0])) * h : 0, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * a[k] + (t3 - 2 * t2 + t) * m0 + (3 * t2 - 2 * t3) * b[k] + (t3 - t2) * m1; }

function poner(et) {
  etapa = et; document.body.dataset.etapa = et; $("b-regresar").hidden = !(et === "busca" || et === "visto"); $("chapa").hidden = et !== "visto"; $("b-cuaderno").hidden = et === "halla"; if (et === "visto") visto = true; if (et === "busca") sincroniza(); arriba = 0; guiar();
}
// ---------------------------------------------------------------- lo que se mueve con el dedo (Maitl), la pregunta (Tlamatini) y el cuaderno (Amatl)
const vibra = limitarVibracion(vibrar); let guia = /** @type {{ y: number, p: number } | null} */ (null);
const CT = crearControles(leerTacto(TACTO).controles, { alCambiar(/** @type {string} */ id, /** @type {number} */ v) { if (id === "entrar") pMeta = v; else if (id === "giro") mira.yaw = v; else mira.pitch = v; }, alTope(/** @type {string} */ id) { if (id !== "entrar") vibra(VIBRA.tope); } });
/** la página decide el valor (llegar al fondo, volver a empezar): sin avisos ni vibración */
const meterse = (/** @type {number} */ v) => { CT.poner("entrar", v, { motivo: "reinicio" }); pMeta = v; };
function sincroniza() { const y = mira.yaw, q = mira.pitch; guia = null; CT.poner("giro", y, { motivo: "reinicio" }); CT.poner("alto", q, { motivo: "reinicio" }); mira.yaw = y; mira.pitch = q; }
const T = crearTlamatini(TLAMATINI.tlamatini, { cambio: () => { if (DONDE.prediccion() !== null && etapa === "orilla") { guiar(); entrar(); } } });
const DONDE = T.repetir("donde", { en: $("pregunta") }); let dicho = "", retrato = "", arriba = 0;
let avisoC = 0; const C = crearCuaderno({ pieza: "el-canal", nombre: CUADERNO.nombre, coleccion: CUADERNO.coleccion, aviso: (/** @type {string} */ t) => { $("aviso").textContent = t; $("aviso").hidden = false; clearTimeout(avisoC); avisoC = setTimeout(() => { $("aviso").hidden = true; }, 2600); } });
const HALLAZGOS = { ajolote: { alt: "El ajolote en el fondo del canal, volteando a verte", datos: () => [["Mide", "unos 24 cm"], ["Dónde estaba", "en el fondo"], ...(dicho ? [["Predijiste", dicho]] : []), ["Es", "un modelo"]] }, superficie: { alt: "La superficie del canal vista desde adentro del agua", datos: () => [["Es", "un modelo"]] } };
/** la foto se toma en el mismo cuadro en que se pintó */
function apuntar() { const id = /** @type {"ajolote" | "superficie"} */ (retrato); retrato = ""; if (!hold) guardando = C.hallazgo(id, { imagen: $("lienzo"), alt: HALLAZGOS[id].alt, datos: HALLAZGOS[id].datos() }); }

/** una sola instrucción y, si hace falta, un solo botón. La primera vez, la pregunta toma el lugar del botón: elegir ya es entrar */
function guiar() {
  const pregunta = etapa === "orilla" && p <= 0.3 && !dicho && DONDE.prediccion() === null && !visto; $("pregunta").hidden = !pregunta;
  const [t, b, principal = true, chico = ""] = {
    portada: ["Algo te está viendo desde el agua.", "Empezar"], orilla: p > 0.3 || pregunta ? ["", ""] : ["Desliza hacia abajo para entrar al agua.", "Entrar", false],
    busca: [aviso || "Alguien te está viendo. Búscalo.", buscando > 9 ? "Dame una pista" : "", false], halla: ["", ""],
    visto: ["Era un ajolote.", "Verlo otra vez", false, `${dicho ? `Predijiste: ${dicho.toLowerCase()}. Estaba en el fondo. ` : ""}${TLAMATINI.tlamatini.predicciones[0].porque}`],
  }[etapa];
  if ($("haz").textContent !== t) $("haz").textContent = t; $("haz").hidden = !t; $("porque").textContent = chico; $("porque").hidden = !chico;
  $("b-haz").hidden = !b; if (b) $("b-haz").textContent = b; $("b-haz").classList.toggle("principal", principal); $("b-haz").classList.toggle("sobre", !principal);
}
function avisar(t) { aviso = t; avisoT = reloj + 3.2; guiar(); }

// ---------------------------------------------------------------- arranque: el 3D se pide al tocar «Empezar»
const Q = crearCalidad({ alCambiar: () => { if (R && Q.nivel === "ligera" && nivel !== "ligera") { nivel = "ligera"; marcarNivel(); levantar(); } } });
nivel = ["ligera", "alta", "deluxe"].includes(Q_URL.get("calidad") || "") ? /** @type {string} */ (Q_URL.get("calidad")) : Q.nivel === "ligera" ? "ligera" : "alta";
const dpr = () => Math.min(devicePixelRatio || 1, { ligera: 1, alta: Q.nivel === "media" ? 1.5 : 2, deluxe: 2.5 }[nivel]);
export async function empezar() {
  if (!sonidoActivo() && leer("volumen") > 0) alternarSonido();      // el navegador solo deja sonar después de un toque: este
  SO.seguir("agua.hierve", () => { const s = E ? E.uBur.uSalta.value : 0; return s > 0 && etapa !== "portada" ? 0.85 * suave(0, 0.12, s) * Math.exp(-s * 1.15) * suave(4, 2.6, s) : 0; });      // las burbujas que quedan alrededor al entrar, y luego el silencio de abajo
  R = new THREE.WebGLRenderer({ canvas: $("lienzo"), antialias: nivel !== "ligera", powerPreference: "high-performance" }); arma(); await E.compila(R, cam); calienta();
  const g = new THREE.Vector3(Math.cos(AJOLOTE.rumbo), Math.sin(AJOLOTE.rumbo), 0); CARA.set(AJOLOTE.x, AJOLOTE.y, E.donde.ajolote.z).addScaledVector(g, 1.9); CARA.z += 0.7;
  encuadra();
  poner("orilla"); requestAnimationFrame(ciclo); $("lienzo").classList.add("listo"); $("fija").classList.add("se-va"); setTimeout(() => { $("fija").hidden = true; }, 600);
}
/** de tres cuartos: se ven la cabeza, las branquias de los dos lados, el lomo, las patas y la cola */
function encuadra() { const g = new THREE.Vector3(Math.cos(AJOLOTE.rumbo), Math.sin(AJOLOTE.rumbo), 0), a = W > H; AQUI.copy(CARA).addScaledVector(g, a ? -4.6 : -3.4); AQUI.z += 0.2; FINAL.copy(CARA).addScaledVector(g.applyAxisAngle(new THREE.Vector3(0, 0, 1), 0.85), a ? 16 : 17.5); FINAL.z += a ? 5.4 : 7; }
/** arma el lugar y lo pinta una vez arriba y una abajo, para que nada se compile a medio camino */
function levantar() { arma(); calienta(); }
function arma() {
  const vieja = E; E = crearEscena(nivel, ESTILO); ajustar(); if (vieja) { for (const k of ["uAlza", "uAbre", "uLodo", "uCola", "uGira", "uPaso"]) E.ajolote[k].value = vieja.ajolote[k].value; vieja.soltar(); }
}
function calienta() {
  const b = E.uBur.uSalta.value, l = E.uPol.uSalta.value; E.uBur.uSalta.value = E.uPol.uSalta.value = 0.5; R.setViewport(0, 0, 8, 8); for (const z of [60, 1, -60]) { cam.position.set(0, 0, z); cam.lookAt(0, 200, z); E.anima(0, 0, cam.position, 0); E.pinta(R, cam); } E.uBur.uSalta.value = b; E.uPol.uSalta.value = l; R.setViewport(0, 0, W, H);
}
function ajustar() {
  W = innerWidth; H = innerHeight; R.setPixelRatio(dpr()); R.setSize(W, H, false); cam.aspect = W / H; cam.fov = W > H ? 50 : 64; subido = -1; asoma();
  E.medir(W * dpr(), H * dpr(), (H * dpr()) / (2 * Math.tan((cam.fov * Math.PI) / 360)));
}
addEventListener("resize", () => { if (R) ajustar(); });

// ---------------------------------------------------------------- el ciclo
let tAntes = 0, cuadro = 0; const hold = Q_URL.has("captura");
// al cerrarse dentro de otra página: calla y se detiene al instante, y espera la foto que se esté guardando
let cerrada = false, guardando = /** @type {Promise<any>} */ (Promise.resolve(true));
SALIDA.conecta({ callar: () => { callar(true); cerrada = true; }, alCerrar: async () => (await guardando) !== null });
function ciclo(ms) { if (cerrada) return; const dt = Math.min(0.05, (ms - tAntes) / 1000 || 0.016); tAntes = ms; if (!hold) paso(dt); Q.cuadro(ms); if (!document.hidden || hold) requestAnimationFrame(ciclo); }
document.addEventListener("visibilitychange", () => { if (!document.hidden && R && !cerrada) { tAntes = performance.now(); requestAnimationFrame(ciclo); } });
const de = { ojo: new THREE.Vector3(), yaw: 0, pitch: 0 };
/** @param {number} dt @param {boolean} [mudo] */
function paso(dt, mudo = false) {
  reloj += dt; marea += dt * (reducido() ? 0.3 : 1); const u = E.ajolote;      // con «reducir movimiento» todo se mece más despacio
  if (etapa === "orilla") {
    if (p > 0.34) { soltado = true; if (pMeta !== 1) meterse(1); } const x = pMeta - p, v = soltado ? 0.155 : 2.2 * Math.abs(x) + 0.03; p += Math.sign(x) * Math.min(Math.abs(x), dt * v * (soltado ? mezcla(0.45, 1, suave(1, 0.86, p)) * (1 - 0.5 * suave(0.42, 0.485, p) * suave(0.60, 0.54, p)) : 1));      // justo en la superficie va más despacio: es el gran momento
    if (E.lente.t < 0 && p > 0.474 && p < 0.6) E.lente.t = 0;
    ojo.set(camino(p, 1), camino(p, 2), camino(p, 3)); if (!reducido()) ojo.z += Math.sin(reloj * 0.8) * 0.9 * (1 - suave(0.3, 0.5, p)); mira.yaw = camino(p, 4) + (reducido() ? 0 : Math.sin(reloj * 0.21) * 0.012); mira.pitch = camino(p, 5);
    if (!salpico && p >= SUPERFICIE) { salpico = true; E.uBur.uSalta.value = 1e-3; E.uBur.uDonde.value.set(ojo.x, ojo.y, -12); E.U.uOnda.value.set(ojo.x, ojo.y, 0); SO.suena("termometro.sumerge"); }
    if (p > 0.3 && !$("haz").hidden) guiar(); if (p >= 0.9995) { p = 1; meta.copy(ojo); buscando = quieto = 0; aviso = ""; poner("busca"); }
  } else if (etapa === "busca") {
    CT.paso(dt); if (guia) { const j = 1 - Math.exp(-dt * 4.5); CT.poner("giro", mira.yaw + (guia.y - mira.yaw) * j); CT.poner("alto", mira.pitch + (guia.p - mira.pitch) * j); if (Math.hypot(guia.y - mira.yaw, guia.p - mira.pitch) < 0.004) guia = null; }
    if (mira.pitch > 0.75) { const a0 = arriba; arriba += dt; if (a0 <= 0.8 && arriba > 0.8) retrato = "superficie"; } else arriba = 0;
    ojo.lerp(meta, 1 - Math.exp(-dt * 2.6)); const b0 = buscando; buscando += dt; if (b0 <= 9 && buscando > 9) guiar(); if (aviso && reloj > avisoT) { aviso = ""; guiar(); }
    // si no lo encuentran, se delata: mueve apenas una branquia
    if (buscando > 5 && Math.floor(buscando / 4.5) !== Math.floor(b0 / 4.5)) tic = 1; tic = Math.max(0, tic - dt * 1.1); u.uTic.value = Math.sin(tic * Math.PI) * 0.8;
    const d = v2.copy(E.donde.ajolote).sub(ojo).normalize().angleTo(dir(v1, mira.yaw, mira.pitch)); quieto = d < 0.085 && soltado && buscando > 1 ? quieto + dt : 0; if (quieto > 1.1) hallar();
  } else if (etapa === "halla" || etapa === "visto") {
    const t = (hallado += dt), k = suave(0, 2.3, t); if (etapa === "halla") { ojo.copy(de.ojo).lerp(FINAL, k); ojo.z += Math.sin(k * Math.PI) * 7; v1.copy(AQUI).sub(ojo).normalize(); const y = Math.atan2(-v1.x, v1.y), q = Math.asin(v1.z), j = suave(0, 1.6, t); mira.yaw = mezcla(de.yaw, y, j); mira.pitch = mezcla(de.pitch, q, j); }
    else if (soltado) { v1.copy(AQUI).sub(ojo).normalize(); const j = 1 - Math.exp(-dt * 1.4); mira.yaw += (Math.atan2(-v1.x, v1.y) - mira.yaw) * j; mira.pitch += (Math.asin(v1.z) - mira.pitch) * j; }
    u.uTic.value = 0; u.uAbre.value = suave(2.7, 3.7, t) * (1 + 0.1 * Math.sin(Math.max(0, t - 2.7) * 3.2) * Math.exp(-Math.max(0, t - 2.7))); u.uAlza.value = suave(2.5, 3.6, t); u.uGira.value = suave(2.9, 4.4, t) * (0.30 + 0.05 * Math.sin(t * 0.7) + 0.10 * suave(0.35, 0.8, Math.sin(t * 0.43 - 1.2))); u.uPaso.value = suave(3.3, 4.3, t); u.uLodo.value = mezcla(1, 0.16, suave(2.6, 5, t)); u.uCola.value = suave(2.4, 3, t) * suave(6, 4, t) * 1.4;
    if (t >= 2.5 && E.uPol.uSalta.value === 0) { E.uPol.uSalta.value = 1e-3; SO.suena("agua.chasquea"); } if (etapa === "halla" && t > 4) poner("visto"); if (t > 4.8 && t - dt <= 4.8) retrato = "ajolote";
  }
  for (const x of [E.uBur, E.uPol]) if (x.uSalta.value > 0) x.uSalta.value += dt; E.U.uOnda.value.z += dt; if (E.lente.t >= 0) E.lente.t += dt; cuadro = dt;
  E.U.uFaro.value = etapa === "orilla" ? suave(0.8, 1, p) : 1;
  if (!mudo) pintar();
}
/** en pantallas anchas la escena sube un poco al hallarlo, para que el letrero no le tape la barbilla */
let subido = -1;
function asoma() { const s = (W > H ? 0.05 : 0.07) + (W > H && (etapa === "halla" || etapa === "visto") ? 0.055 * suave(0, 2.3, hallado) : 0); if (Math.abs(s - subido) < 1e-5) return; subido = s; cam.setViewOffset(W, H, 0, H * s, W, H); cam.updateProjectionMatrix(); }
function pintar() {
  asoma();
  cam.position.copy(ojo); if (ojo.z < -3 && !reducido()) { cam.position.x += Math.sin(reloj * 0.5) * 0.35; cam.position.z += Math.sin(reloj * 0.7) * 0.3; } dir(v1, mira.yaw, mira.pitch); E.U.uMira.value.copy(v1); cam.up.set(0, 0, 1); cam.lookAt(v2.copy(cam.position).add(v1)); cam.updateMatrixWorld();
  E.U.uQuieta.value = reducido() ? 1 : 0; E.anima(marea, cuadro, cam.position, etapa === "orilla" ? p : 1, reducido()); cuadro = 0; E.pinta(R, cam); if (retrato) apuntar();
  { const o = etapa === "orilla" ? 1 - suave(0.2, 0.3, p) : 1; for (const x of [$("haz"), $("pregunta"), $("b-haz")]) { x.style.opacity = String(o); x.style.visibility = o === 0 ? "hidden" : ""; } document.querySelector(".abajo")?.classList.toggle("vacio", o < 0.4 || ($("haz").hidden && $("porque").hidden && $("pregunta").hidden && $("b-haz").hidden)); }
  const s = $("senal"), ver = etapa === "orilla" && p < 0.03; s.hidden = !ver;
}

// ---------------------------------------------------------------- lo que hace el dedo
function fundido(f) { $("velo").classList.add("puesto"); setTimeout(() => { f(); setTimeout(() => $("velo").classList.remove("puesto"), 60); }, 380); }
function entrar() { if (etapa !== "orilla") return; if (reducido()) fundido(() => { meterse(1); p = 1; salpico = true; }); else { soltado = true; meterse(1); } }
function hallar() {
  if (etapa !== "busca") return; de.ojo.copy(ojo); mira.yaw = Math.atan2(Math.sin(mira.yaw), Math.cos(mira.yaw)); de.yaw = mira.yaw; de.pitch = mira.pitch; guia = null; hallado = 0; compara(); E.uPol.uSalta.value = 0; poner("halla");
  if (reducido()) fundido(() => { hallado = 3.9; ojo.copy(FINAL); de.ojo.copy(FINAL); });
}
/** lo que dijo contra lo que mide la escena: qué tan arriba del lodo está */
function compara() { const a = E.donde.ajolote, r = DONDE.mirar({ sobre_fondo_cm: a.z - suelo(a.x, a.y) }); if (r) dicho = r.predijiste; }
function dormir() { hallado = -1; const u = E.ajolote; u.uAbre.value = u.uAlza.value = u.uCola.value = u.uTic.value = u.uGira.value = u.uPaso.value = 0; u.uLodo.value = 1; E.uPol.uSalta.value = 0; E.uBur.uSalta.value = 0; E.lente.t = -1; salpico = false; aviso = retrato = ""; guia = null; }
function salir() { if (etapa !== "busca" && etapa !== "visto") return; fundido(() => { dormir(); meterse(0); p = 0; poner("orilla"); }); }
/** se puede nadar un poco: dentro del agua, sin tocar fondo ni orillas y sin meterse en la cara de nadie */
function nadar(d, v) {
  meta.addScaledVector(v, d); for (let i = 0; i < 4; i++) { meta.x = limita(meta.x, -120, 120); meta.y = limita(meta.y, 0, 300); meta.z = limita(meta.z, suelo(meta.x, meta.y) + 17, -12); for (const o of [E.donde.ajolote, ...E.donde.palos]) { const l = meta.distanceTo(o); if (l < 34) meta.addScaledVector(v1.copy(meta).sub(o).setZ(Math.abs(meta.z - o.z) + 4).normalize(), 34 - l + 0.1); } }
}
function tocar(x, y) {
  if (etapa === "orilla") { entrar(); return; } if (etapa !== "busca") return;
  const lista = [["ajolote", E.donde.ajolote], ...E.donde.palos.map((o) => ["palo", o]), ["pez", E.cardumen]]; let mejor = null, menor = Math.max(46, Math.min(W, H) * 0.09);
  for (const [q, o] of lista) { v1.copy(o).project(cam); if (v1.z > 1) continue; const l = Math.hypot((v1.x * 0.5 + 0.5) * W - x, (0.5 - v1.y * 0.5) * H - y) * (q === "ajolote" ? 0.8 : 1); if (l < menor && o.distanceTo(ojo) < 190) { menor = l; mejor = [q, o]; } }
  if (mejor?.[0] === "ajolote") { hallar(); return; }
  if (mejor) { avisar(mejor[0] === "palo" ? "Ese sí es un palo. Sigue buscando." : "Es un pez, y se asustó. Mira más abajo."); if (mejor[0] === "pez") E.asusta(ojo, 1); SO.suena("agua.chasquea"); return; }
  nadar(34, v1.set((x / W) * 2 - 1, 1 - (y / H) * 2, 0.5).unproject(cam).sub(cam.position).normalize().clone());
}
const dedos = new Map(); let pellizco = 0, toque = null; const L = $("lienzo");
L.addEventListener("pointerdown", (ev) => { L.setPointerCapture(ev.pointerId); dedos.set(ev.pointerId, { x: ev.clientX, y: ev.clientY }); soltado = false; guia = null; for (const id of etapa === "orilla" ? ["entrar"] : etapa === "busca" ? ["giro", "alto"] : []) CT.tomar(id); toque = dedos.size === 1 ? { x: ev.clientX, y: ev.clientY, t: performance.now() } : null; pellizco = 0; });
L.addEventListener("pointermove", (ev) => {
  const d = dedos.get(ev.pointerId); if (!d) return; const dx = ev.clientX - d.x, dy = ev.clientY - d.y; d.x = ev.clientX; d.y = ev.clientY; if (toque && Math.hypot(d.x - toque.x, d.y - toque.y) > 9) toque = null;
  if (dedos.size > 1) { const [a, b] = [...dedos.values()], l = Math.hypot(a.x - b.x, a.y - b.y); if (pellizco) empujar(l / pellizco); pellizco = l; return; }
  if (etapa === "orilla") { if (!reducido()) CT.empujar("entrar", dy / (H * 0.75)); else if (dy > 4) entrar(); return; } if (toque || (etapa !== "busca" && etapa !== "visto")) return;
  const k = (cam.fov * Math.PI) / 180 / H; if (etapa === "busca") { CT.empujar("giro", dx * k); CT.empujar("alto", dy * k); } else { mira.yaw += dx * k * 0.35; mira.pitch = limita(mira.pitch + dy * k * 0.35, -1.1, 1.2); }      // ya con él enfrente, la vista apenas cede y regresa sola
});
const alSoltar = (ev) => { if (!dedos.delete(ev.pointerId)) return; soltado = !dedos.size; pellizco = 0; if (soltado) for (const id of CT.ids) CT.soltar(id); if (toque && ev.type === "pointerup" && performance.now() - toque.t < 700) tocar(ev.clientX, ev.clientY); toque = null; if (etapa === "orilla" && soltado && pMeta > 0.1) meterse(1); };
L.addEventListener("pointerup", alSoltar); L.addEventListener("pointercancel", alSoltar);
function empujar(k) { if (etapa === "orilla") { if (reducido()) entrar(); else CT.poner("entrar", pMeta + Math.abs(Math.log(k)) * 0.4); } else if (etapa === "busca") nadar(limita(Math.log(k) * 90, -40, 40), dir(new THREE.Vector3(), mira.yaw, mira.pitch)); }
L.addEventListener("wheel", (ev) => { ev.preventDefault(); if (etapa === "orilla") { if (ev.deltaY > 0) entrar(); } else empujar(Math.exp(-ev.deltaY * 0.0016)); }, { passive: false });
L.addEventListener("keydown", (ev) => {
  const k = ev.key, g = 0.12; if (etapa === "orilla" && (k === "Enter" || k === " " || k === "ArrowDown")) entrar(); else if (k === "Escape") salir(); else if (etapa === "busca" && (k === "Enter" || k === " ")) tocar(W / 2, H * 0.43); else if (etapa === "busca" && (k === "+" || k === "-")) empujar(k === "+" ? 1.4 : 1 / 1.4);
  else if (etapa === "busca" && k.startsWith("Arrow")) { guia = null; if (k === "ArrowLeft") CT.poner("giro", mira.yaw + g); if (k === "ArrowRight") CT.poner("giro", mira.yaw - g); if (k === "ArrowUp") CT.poner("alto", mira.pitch + g); if (k === "ArrowDown") CT.poner("alto", mira.pitch - g); } else return; ev.preventDefault();
});
/** la pista voltea la vista hacia él; si ya lo tiene enfrente, el ajolote se delata y se acerca */
function pista() { const v = v1.copy(E.donde.ajolote).sub(ojo).normalize(), y = Math.atan2(-v.x, v.y); let dy = y - mira.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); const dp = Math.asin(v.z) - mira.pitch; guia = { y: mira.yaw + dy, p: mira.pitch + dp }; tic = 1; avisar("Uno de estos palos respira."); }
$("b-haz").addEventListener("click", () => { if (etapa === "orilla") entrar(); else if (etapa === "busca") pista(); else if (etapa === "visto") salir(); });
$("b-regresar").addEventListener("click", salir);
const A = crearAjustes({}); $("b-ajustes").addEventListener("click", () => A.abrir()); const dlg = $("d-datos"); $("b-datos").addEventListener("click", () => dlg.showModal()); $("b-cerrar").addEventListener("click", () => dlg.close()); dlg.addEventListener("click", (ev) => { if (ev.target === dlg) dlg.close(); });
function marcarNivel() { for (const b of $("calidad").children) b.setAttribute("aria-checked", String(b.dataset.nivel === nivel)); } marcarNivel();
$("calidad").addEventListener("click", (ev) => { const n = ev.target.closest("[data-nivel]")?.dataset.nivel; if (!n || n === nivel) return; nivel = n; marcarNivel(); if (R) levantar(); });
$("b-cuaderno").addEventListener("click", () => C.abrir()); $("b-datos").hidden = $("b-ajustes").hidden = false;

/** @type {any} */ (globalThis).__canal = {
  estado: () => ({ etapa, p, ojo: ojo.toArray(), yaw: mira.yaw, pitch: mira.pitch, hallado, buscando, nivel, abre: E?.ajolote.uAbre.value ?? 0, tri: E?.triangulos(), dibuja: R ? { llamadas: R.info.render.calls, triangulos: R.info.render.triangles } : null }),
  poner: (o) => { if ("p" in o) { meterse(o.p); p = o.p; salpico = p > SUPERFICIE; } if (o.etapa) poner(o.etapa); if (o.etapa === "busca") { ojo.set(LLEGA[1], LLEGA[2], LLEGA[3]); meta.copy(ojo); mira.yaw = LLEGA[4]; mira.pitch = LLEGA[5]; buscando = 0; } if (o.ojo) { ojo.set(...o.ojo); meta.copy(ojo); const v = v1.set(...o.a).sub(ojo).normalize(); mira.yaw = Math.atan2(-v.x, v.y); mira.pitch = Math.asin(v.z); } if ("yaw" in o) mira.yaw = o.yaw; if ("pitch" in o) mira.pitch = o.pitch; sincroniza(); },
  revisa: () => [...CT.revisar(), ...T.faltan, ...T.sinEntender, ...C.faltan], dicho: () => dicho,
  donde: (q) => { v1.copy(q === "palo" ? E.donde.palos[0] : E.donde.ajolote).project(cam); return [(v1.x * 0.5 + 0.5) * W, (0.5 - v1.y * 0.5) * H]; }, dormir, hallar, paso, empezar,
};
