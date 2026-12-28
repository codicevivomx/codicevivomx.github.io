// La balanza que se juega. Una práctica: llevar la moneda, mover las pesas, leer y escribir la masa. Al final, «¿Y si…?»: lo mismo en la Luna.
// La página no sabe con cuál motor juega: los dos entienden lo mismo (toca, grupo, circulo, cuadro). Lo que cambia es cuánto repinta cada uno.
// Reglas que cumple (docs/interfaz.md y la guía de diseño): todo se hace con la mano y nada con un toque; el ayudante se arrastra; lo que se agarra manda sobre la
// cámara; fuera de eso, el dedo gira la mesa; lo que hay que mirar nunca queda tapado; los botones equivalentes viven en Controles alternativos.
import * as THREE from "three";
import { conBalanza, abreGrabados, corre, enMundo } from "../formas/balanza.js";
import GRABADOS from "../formas/grabados.js";
import { MUNDOS } from "../motor/mundos.js";
import { crearBrazo, MUESTRAS } from "./fisica.js";
import { crearVista } from "./camara.js";
import { medidor } from "./medir.js";

const $ = (x) => document.getElementById(x), q = new URLSearchParams(location.search), NIVELES = ["ligera", "alta", "deluxe"], DICE = { ligera: "Ligera", alta: "Alta", deluxe: "Deluxe" }, trae = { hoy: () => import("../motor/hoy.js"), mejorado: () => import("../motor/mejorado.js") }, motores = {};
const guardado = (() => { try { return JSON.parse(localStorage.getItem("balanza-prueba") || "{}"); } catch { return {}; } })(), ultra = (devicePixelRatio >= 2 && (navigator.hardwareConcurrency || 4) >= 8);
// paso: pesar · mover · listo · predice · viaje · soltar · mirar · luna      donde: mesa · aire · platillo      marca: su predicción, en rayas (null = todavía no la pone)
const S = { motor: q.get("motor") ?? guardado.motor ?? "mejorado", nivel: q.get("nivel") ?? guardado.nivel ?? (ultra ? "alta" : "ligera"), alterna: q.has("alterna") || !!guardado.alterna, salon: q.has("salon") || !!guardado.salon, proy: q.has("proyector") || !!guardado.proy, mundo: "tierra", paso: "pesar", que: "moneda_10", pesas: { balanza_jinete_500g: 0, balanza_jinete_100g: 0, balanza_jinete_10g: 0 }, donde: "mesa", marca: null, movida: false, escribe: false, registro: [] };
const guarda = () => { try { localStorage.setItem("balanza-prueba", JSON.stringify({ motor: S.motor, nivel: S.nivel, alterna: S.alterna, salon: S.salon, proy: S.proy })); } catch { /* sin memoria, no pasa nada */ } };
const quieto = matchMedia("(prefers-reduced-motion: reduce)"), hacer = conBalanza(abreGrabados(GRABADOS)), PIVOTE = new THREE.Vector3(-.065, .098, 0), PLATO = new THREE.Vector3(-.14, .1567, .002), RAYA = .003;
const CENTRAR = `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.6V6.2A2.2 2.2 0 0 1 6.2 4h2.4M15.4 4h2.4A2.2 2.2 0 0 1 20 6.2v2.4M20 15.4v2.4a2.2 2.2 0 0 1-2.2 2.2h-2.4M8.6 20H6.2A2.2 2.2 0 0 1 4 17.8v-2.4"/><circle class="pt" cx="12" cy="12" r="2.6"/></svg>`;      // falta en iconos.js: está anotado en LEEME
for (const n of ["regresar", "cuaderno", "ajustes"]) $(n).innerHTML = ic(n); $("centrar").innerHTML = CENTRAR;
let E = null, R = null, lienzo = null, turno = 0, anda = 0, ultimo = 0, W = innerWidth, H = innerHeight, brazo = crearBrazo(MUNDOS.tierra.g), angVisto = NaN, dedo = null, armar = 0, ocupada = false, cr = null, ca = null, centroRoja = .003, camSucia = false; const animas = new Set(), casa = {}, inicio = {}, dedos = new Map();
const cam = new THREE.PerspectiveCamera(34, 1, .05, 8), pose = { pos: new THREE.Vector3(), mira: new THREE.Vector3(), fov: 34, offx: 0, off: 0 }, v = new THREE.Vector3(), rayo = new THREE.Raycaster(), nodo = (n = S.que) => E.nodos[n], ancha = () => W >= 900 && W > H, ee = () => (S.proy ? 1.65 : 1), hipo = () => MUNDOS[S.mundo].hipotetico;
const suave = (x) => x * x * (3 - 2 * x), sm = (a, b, x) => suave(Math.min(1, Math.max(0, (x - a) / (b - a)))), limita = (x, a, b) => Math.min(b, Math.max(a, x)), px = (x, y, z) => { v.set(x, y, z).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };

// ---------------------------------------------------------------- el lugar libre y las cámaras de cada paso
/** la parte de la pantalla que le toca a la escena: sin el texto, sin los botones y sin la hoja que esté abierta */
let suelo = 12;
function zona() {
  const e = ee(); if (ancha()) return { x0: 394 * e, x1: W - 64 * e, y0: 12 * e, y1: H - 16 * e, e };
  const p = $("pie").getBoundingClientRect(), hoja = S.escribe ? $("capa").getBoundingClientRect().top : 0, alto = (S.alterna ? 56 : 0) + 56; if (p.bottom) suelo = H - p.bottom; return { x0: 8, x1: W - 8, y0: (hipo() ? 152 : 124) * e, y1: (hoja || H - suelo - alto * e) - 8, e };
}
/** arriba los tres brazos; abajo, los círculos con su nombre y el lugar de la mano. Lo que sobra se reparte */
function reparte() {
  const z = zona(), an = z.x1 - z.x0, al = z.y1 - z.y0, pc = ancha(), x0 = pc ? -.222 : -.056, x1 = pc ? .236 : .232, m = Math.min(an / (x1 - x0), al * (pc ? .46 : .36) / (pc ? .142 : .098)), arr = m * (pc ? .084 : .046), aba = m * (pc ? .058 : .052), rot = 34 * z.e, mano = pc || S.escribe || al < 400 ? 0 : 66 * z.e;
  const l1 = Math.round(limita(Math.min(an * .51, al - arr - aba - rot - mano - 20), 104, 220 * Math.min(1.5, z.e))), l2 = Math.round(l1 * (pc ? .8 : .673)), sobra = Math.max(0, al - arr - aba - l1 - rot - mano); return { z, x0, x1, m, l1, l2, yb: z.y0 + sobra * .3 + arr, yc: Math.round(z.y0 + sobra * .72 + arr + aba) };
}
const POSES = {
  mesa() { const z = zona(), m = new THREE.Vector3(.012, .075, .03), l = Math.max(.9, .8045 / ((z.x1 - z.x0) / H)); return { pos: v.set(.2, .36, 1).normalize().multiplyScalar(l).add(m).clone(), mira: m, fov: 34, offx: W / 2 - (z.x0 + z.x1) / 2, off: ancha() ? 0 : -H * .075 }; },
  brazos() { const r = reparte(), fov = 22, d = H / r.m / 2 / Math.tan(fov * Math.PI / 360), cx = (r.x0 + r.x1) / 2, el = 17 * Math.PI / 180; return { pos: new THREE.Vector3(cx, .103 + d * Math.sin(el), d * Math.cos(el)), mira: new THREE.Vector3(cx, .103, 0), fov, offx: W / 2 - (r.z.x0 + r.z.x1) / 2, off: H / 2 - r.yb }; },      // 17°: casi de frente a las reglas, que están inclinadas 20°
};
let vista = "mesa";
const V3 = crearVista({ cam, pose, quieto: () => quieto.matches, lejos: () => POSES.mesa().pos.distanceTo(POSES.mesa().mira) * 1.3, cambio: () => { camSucia = true; toca(); } });
function ponCamara() { camSucia = false; cam.fov = pose.fov; cam.aspect = W / H; cam.position.copy(pose.pos); cam.lookAt(pose.mira); cam.setViewOffset(W, H, pose.offx, pose.off, W, H); cam.updateMatrixWorld(); E.foco = pose.mira; E.camara(cam); E.mueveCamara(); toca(); }
const llevaCamara = (f, ms) => { const d = { pos: pose.pos.clone(), mira: pose.mira.clone(), fov: pose.fov, offx: pose.offx, off: pose.off }; V3.alto(); if (quieto.matches || !ms) { E.congela?.(quieto.matches ? 250 : 0); Object.assign(pose, f); ponCamara(); return Promise.resolve(); } return anima(ms, (k) => { const s = suave(k); pose.pos.lerpVectors(d.pos, f.pos, s); pose.mira.lerpVectors(d.mira, f.mira, s); for (const n of ["fov", "offx", "off"]) pose[n] = d[n] + (f[n] - d[n]) * s; ponCamara(); }); };
const movida = (si) => { if (S.movida !== si) { S.movida = si; $("centrar").hidden = !si; } };
/** la cámara va a la vista de un paso; los círculos se guardan mientras y aparecen al llegar */
function ve(a, ms = 900) { vista = a; movida(false); quitaCirculos(); return llevaCamara(POSES[a](), ms).then(() => { if (vista === a && a === "brazos") ponCirculos(); dice(); }); }
/** regresa a la vista del paso sin tocar los círculos: ellos nunca se movieron */
const centra = (ms = 520) => { movida(false); return llevaCamara(POSES[vista](), ms).then(ayuda); };
/** algo cambió de tamaño (pantalla, hoja, letra): todo se vuelve a repartir */
const acomoda = (ms = 0) => { if (E && !ocupada) return vista === "brazos" ? ve("brazos", ms) : S.movida && !ms ? ponCamara() : centra(ms); };
function anima(ms, f) { const mio = turno; return new Promise((ok) => { const a = { t: 0, ms, f, ok, mio }; animas.add(a); toca(); }); }
const espera = (ms) => anima(ms, () => {});

// ---------------------------------------------------------------- los círculos «de cerca»
function camCerca(mira, desde, radio) { const c = new THREE.PerspectiveCamera(20, 1, .02, 4); c.userData = { d: desde, radio }; apunta(c, mira); return c; }
function apunta(c, mira) { const d = c.userData.d; c.position.set(mira[0] + d[0], mira[1] + d[1], mira[2] + d[2]); c.fov = 2 * Math.atan(c.userData.radio / Math.hypot(...d)) * 180 / Math.PI; c.lookAt(...mira); c.updateProjectionMatrix(); c.updateMatrixWorld(); }
const miraRoja = () => [enMundo("balanza_jinete_10g")[0] + centroRoja, .1035, .02], conMarca = () => ["predice", "viaje", "soltar", "mirar", "luna"].includes(S.paso);
function ponCirculos() {
  quitaCirculos(); const r = reparte(), z = r.z, e = z.e, an = z.x1 - z.x0; sigueRoja(true);
  const pon = (id, nombre, lado, x, y, mira, desde, radio) => { const c = camCerca(mira, desde, radio), o = E.circulo({ id, camara: c, mira: new THREE.Vector3(...mira), x, y: H - y - lado, lado, de: ["brazo"], alfa: 0 }), a = document.createElement("div"), t = document.createElement("div"), b = 4 * e; a.className = "aro"; a.style.cssText = `left:${x - b}px;top:${y - b}px;width:${lado + 2 * b}px;height:${lado + 2 * b}px`; t.className = "rot"; t.textContent = nombre; $("aros").append(a, t); const w = t.offsetWidth / 2; t.style.cssText = `left:${limita(x + lado / 2, z.x0 + w, z.x1 - w)}px;top:${y + lado + b + 6 * e}px`; o.caja = [x, y, lado]; return o; };
  const AG = [[.2102, .108, .025], [0, .017, .295], .0125];
  if (conMarca()) { const l = Math.round(Math.min(r.l1 * 1.06, an - 140 * e)), x = Math.round(ancha() ? (z.x0 + z.x1) / 2 - l / 2 + 60 * e : z.x1 - 10 - l); ca = pon("aguja", "La aguja", l, x, r.yc, ...AG); }
  else { const libre = (an - r.l1 - r.l2) / 3, m = Math.min(libre, 70 * e), x1 = Math.round(ancha() ? (z.x0 + z.x1) / 2 - (r.l1 + r.l2 + m) / 2 : z.x0 + libre), x2 = Math.round(ancha() ? x1 + r.l1 + m : z.x1 - libre - r.l2); cr = pon("roja", "La pesa roja", r.l1, x1, r.yc, miraRoja(), [0, .0815, .33], .0128); ca = pon("aguja", "La aguja", r.l2, x2, r.yc + r.l1 - r.l2, ...AG); }
  $("aros").classList.add("ya"); for (const c of E.circulos) c.sucia = true; anima(220, (k) => { for (const c of E.circulos) c.alfa = E.nombre === "hoy" ? 1 : k; E.nombre === "hoy" && E.mueveCamara(); }).then(ayuda); ponMarca(); ayuda();
}
function quitaCirculos() { cr = ca = null; $("aros").classList.remove("ya"); $("aros").replaceChildren(); E?.sinCirculos(); ponMarca(); }
/** si la pesa roja se acerca a la orilla de su círculo, el círculo la acompaña */
function sigueRoja(sin = false) { const x = corre.balanza_jinete_10g(S.pesas.balanza_jinete_10g), m = .0062, antes = centroRoja; if (x < centroRoja - m) centroRoja = E?.nombre === "hoy" ? x - .003 : x + m; else if (x > centroRoja + m) centroRoja = E?.nombre === "hoy" ? x + .003 : x - m; centroRoja = limita(centroRoja, .003, .178); if (sin || antes === centroRoja || !cr) return; apunta(cr.camara, miraRoja()); cr.mira.set(...miraRoja()); const k = cr.caja; cr = E.mueveCirculo(cr); cr.caja = k; }

// ---------------------------------------------------------------- armar un motor
function suelta() { for (const a of animas) a.ok(); animas.clear(); quitaCirculos(); E?.soltar(); R?.dispose(); R?.forceContextLoss(); lienzo?.remove(); E = R = lienzo = null; }
async function monta() {
  const mio = ++turno; $("carga").hidden = false; await new Promise((ok) => setTimeout(ok, 30)); const m = motores[S.motor] ??= await trae[S.motor](); if (mio !== turno) return; suelta(); const t0 = performance.now(), mejor = S.motor === "mejorado";
  R = new THREE.WebGLRenderer({ antialias: !mejor && S.nivel !== "deluxe", alpha: !mejor, powerPreference: "high-performance" }); lienzo = R.domElement; $("lienzo").append(lienzo); R.info.autoReset = false; medidas();
  lienzo.addEventListener("webglcontextlost", (e) => { if (lienzo !== e.target) return; e.preventDefault(); E = null; $("carga").hidden = false; $("carga").textContent = "Se pausó la imagen. Toca Ajustes y elige una calidad."; });
  E = (mejor ? m.motorMejorado : m.motorHoy)({ renderer: R, hacer, nivel: S.nivel, mundo: S.mundo, vivos: { brazo: ["balanza_brazo", "balanza_soporte_platillo"], muestra: [S.que] } }); E.apertura = .0011; for (const n of Object.keys(MUESTRAS)) { inicio[n] ??= E.nodos[n].position.clone(); casa[n] ??= inicio[n].clone(); if (n !== S.que || S.donde !== "platillo") E.nodos[n].position.copy(casa[n]); }
  brazo.g = MUNDOS[S.mundo].g; angVisto = NaN; ponPesas(); if (S.donde === "platillo") asienta(); else S.donde = "mesa"; ponBrazo(); movida(false); Object.assign(pose, POSES[vista]()); ponCamara(); await E.prepara(cam); if (mio !== turno) return;
  if (vista === "brazos") ponCirculos(); E.cuadro(performance.now()); R.getContext().finish(); armar = Math.round(performance.now() - t0); $("carga").hidden = true; tema(); dice(); toca();
}
function medidas() { W = innerWidth; H = innerHeight; R.setPixelRatio(Math.min(devicePixelRatio, motores[S.motor].DPR[S.nivel])); R.setSize(W, H, false); }
function tema() { const M = MUNDOS[S.mundo], b = document.body; b.dataset.tema = M.tema; b.style.setProperty("--tema-velo", M.velo); b.style.setProperty("--tema-sombra", M.sombraUI); $("si").hidden = !M.hipotetico; $("si").textContent = `¿Y si…? ${M.nombre}`; if (S.salon) b.dataset.luz = "prendida"; else delete b.dataset.luz; if (S.proy) b.dataset.tamano = "proyector"; else delete b.dataset.tamano; }

// ---------------------------------------------------------------- lo que se mueve
function ponPesas() { for (const [n, g] of Object.entries(S.pesas)) E.nodos[n].position.x = .035 + corre[n](g); brazo.pesas = S.pesas.balanza_jinete_500g + S.pesas.balanza_jinete_100g + S.pesas.balanza_jinete_10g; brazo.mueve(); E.toca("brazo"); toca(); }
function ponBrazo() { const a = brazo.angulo, N = E.nodos; if (a === angVisto) return; angVisto = a; N.balanza_brazo.rotation.z = a; const c = Math.cos(a), s = Math.sin(a); N.balanza_soporte_platillo.position.set(PIVOTE.x - .075 * c - .02 * s, PIVOTE.y - .075 * s + .02 * c, 0); E.toca("brazo"); }
/** dónde está ahora el platillo: sube y baja con el brazo */
const plato = () => { const p = E.nodos.balanza_soporte_platillo.position; return [p.x, p.y + PLATO.y - .118, PLATO.z]; };
function asienta() { const n = nodo(), p = E.nodos.balanza_platillo; p.add(n); n.position.set(0, PLATO.y - (.118 + .0398), .002); n.rotation.set(0, 0, 0); S.donde = "platillo"; brazo.carga = MUESTRAS[S.que].masa; brazo.mueve(); E.grupo("muestra", []); toca(); }
function levanta() { const n = nodo(); if (S.donde === "platillo") { E.escena.updateMatrixWorld(true); n.getWorldPosition(v); E.nodos.raiz.add(n); n.position.copy(v); n.rotation.set(0, 0, 0); brazo.carga = 0; brazo.mueve(); E.grupo("muestra", [S.que]); } S.donde = "aire"; }
function mueveMuestra(p) { nodo().position.copy(p); E.toca("muestra"); toca(); }
const ALTO = { moneda_10: .0025, moneda_5: .0022, piedra: .024 }, RADIO = { moneda_10: .014, moneda_5: .0105, piedra: .029 };
/** qué tan alto hay que pasar en ese lugar para no atravesar nada: balanza, platillo, vidrio de reloj y las otras muestras. Es una loma suave, no un escalón */
function loma(x, z, quien = S.que) {
  const p = plato(), dx = Math.max(-.2 - x, 0, x - .235), dz = Math.max(Math.abs(z) - .045, 0), pi = Math.hypot(x + .14, z), loma1 = .140 * (1 - sm(0, .075, Math.hypot(dx, dz))), base = .042 * (1 - sm(.066, .096, pi)), pl = (p[1] + .012) * (1 - sm(0, .062, Math.max(0, Math.hypot(x - p[0], z - p[2]) - .066))); let h = Math.max(loma1, base, pl, .013 * (1 - sm(.038 + RADIO[quien], .056 + RADIO[quien], Math.hypot(x + .108, z - .128))));
  for (const n of Object.keys(MUESTRAS)) if (n !== quien) { const c = casa[n], r = RADIO[n] + RADIO[quien]; h = Math.max(h, (ALTO[n] + .004) * (1 - sm(r, r + .014, Math.hypot(x - c.x, z - c.z)))); } return h;
}
/** el lugar bajo el dedo, desde cualquier ángulo: lo primero que toca la mirada, sea la loma o una pared parada a la altura del platillo. Así la mano la lleva por
    la mesa, la sube a la balanza o la levanta, sin que nada se atraviese */
function bajoDedo(x, y, fondo) {
  rayo.setFromCamera(new THREE.Vector2(x / W * 2 - 1, 1 - y / H * 2), cam); const o = rayo.ray.origin, d = rayo.ray.direction, n = fondo.n, dn = d.dot(n); let tf = dn > 1e-3 ? (fondo.d - o.dot(n)) / dn : 9, t = 0, p = new THREE.Vector3(), en = (s) => { p.copy(o).addScaledVector(d, s); return p.y - loma(p.x, p.z) - .006; };
  if (tf < 0) tf = 9; tf = Math.min(tf, 4); for (const paso = .008; t < tf; t += paso) if (en(t + paso) < 0) { let a = t, b = t + paso; for (let i = 0; i < 12; i++) { const c = (a + b) / 2; if (en(c) < 0) b = c; else a = c; } tf = a; break; }
  p.copy(o).addScaledVector(d, tf); p.x = limita(p.x, -.27, .30); p.z = limita(p.z, -.10, .25); p.y = limita(p.y, loma(p.x, p.z) + .006, .30); return p;
}
const fondoDe = (p) => { const n = new THREE.Vector3().subVectors(pose.mira, pose.pos).setY(0).normalize(); return { n, d: Math.max(n.dot(PLATO), n.dot(p)) }; };
const sobrePlato = (p) => { const c = plato(); return Math.hypot(p.x - c[0], p.z - c[2]) < .058 && p.y > c[1] - .004; };
/** cae con la gravedad del lugar: en la Luna tarda 2.5 veces más. El suelo puede ser el platillo, que se está moviendo */
function cae(suelo) { const n = nodo(), y0 = n.position.y, T = Math.sqrt(2 * Math.max(0, y0 - suelo()) / brazo.g) * 1000; return anima(Math.max(16, T), (k) => mueveMuestra(v.set(n.position.x, y0 - (y0 - suelo()) * k * k, n.position.z).clone())); }
async function alPlato() { const alto = nodo().position.y - plato()[1]; await cae(() => plato()[1]); const c = plato(), lado = [nodo().position.x - c[0], nodo().position.z - c[2] + .002]; asienta(); nodo().position.x = lado[0]; nodo().position.z = lado[1]; brazo.golpe(Math.min(14, Math.sqrt(Math.max(0, alto) * 2 * brazo.g) * 14)); vibra(10); }
/** va de un lugar a otro por encima de todo */
function brinca(b, ms = 480) { const a = nodo().position.clone(); return anima(quieto.matches ? 200 : ms, (k) => { const s = suave(k), p = new THREE.Vector3().lerpVectors(a, b, s); p.y = k >= 1 ? b.y : Math.max(p.y + Math.sin(Math.PI * s) * .02, loma(p.x, p.z) + .004 * Math.sin(Math.PI * s)); mueveMuestra(p); }); }
/** se queda donde la soltaste; si ahí no cabe, en el lugar libre más cercano */
async function aLaMesa(donde = null) {
  levanta(); const p = (donde ?? nodo().position).clone(), libre = (x, z) => loma(x, z) < .0012 && x > -.27 && x < .30 && z < .235; let b = null; for (let r = 0; r < .34 && !b; r += .008) for (let i = 0; i < (r ? 20 : 1); i++) { const a = i / 20 * 2 * Math.PI + Math.PI / 2, x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r; if (z > .05 && libre(x, z)) { b = new THREE.Vector3(x, inicio[S.que].y, z); break; } } b ??= inicio[S.que].clone();
  if (Math.hypot(b.x - nodo().position.x, b.z - nodo().position.z) < 1e-4) await cae(() => b.y); else await brinca(b); mueveMuestra(b); casa[S.que].copy(b); S.donde = "mesa"; vibra(6);
}
const vibra = (n) => { try { navigator.vibrate?.(n); } catch { /* no todos vibran */ } };

// ---------------------------------------------------------------- el cuadro
function toca() { if (!anda && E) { ultimo = 0; anda = requestAnimationFrame(bucle); } }
function bucle(t) {
  anda = 0; if (!E || ocupada) return; const conDedo = dedo || dedos.size; if (ultimo && !conDedo && t - ultimo < 14.5) { anda = requestAnimationFrame(bucle); return; }      // tope de 60, menos cuando hay un dedo: ahí, todo lo que dé la pantalla
  const dt = ultimo ? Math.min(60, t - ultimo) : 16; ultimo = t; for (const a of [...animas]) { if (a.mio !== turno) { animas.delete(a); continue; } a.t += dt; const k = Math.min(1, a.t / a.ms); a.f(k); if (k >= 1) { animas.delete(a); a.ok(); } }
  let sigue = !dedos.size && V3.paso(dt); if (camSucia) { ponCamara(); ayuda(); }
  if (dedo?.meta) { const p = nodo().position, a = 1 - Math.exp(-dt / 42); if (p.distanceToSquared(dedo.meta) > 1e-9) { const s = p.clone().lerp(dedo.meta, a); s.y = Math.max(s.y, loma(s.x, s.z) + .003); mueveMuestra(s); lineas(); } }      // la muestra sigue al dedo con un poco de peso
  const estaba = brazo.quieto; if (!brazo.quieto) { brazo.paso(dt); if (brazo.choque > 1.2) vibra(6); const pxm = H / 2 / Math.tan(pose.fov * Math.PI / 360) / pose.pos.distanceTo(pose.mira); if (brazo.quieto || Math.abs(brazo.angulo - angVisto) * .27 * pxm * (ca ? 6 : 1) > .1 || Number.isNaN(angVisto)) ponBrazo(); }
  if (estaba !== brazo.quieto || !brazo.quieto) dice(); R.info.reset(); sigue = E.cuadro(t) || sigue; if (sigue || animas.size || !brazo.quieto || conDedo) anda ||= requestAnimationFrame(bucle);
}

// ---------------------------------------------------------------- qué dice la página en cada paso (dos renglones de título y dos de texto)
const g1 = (x) => `${Math.round(x * 100) / 100}`, lectura = () => Math.round((S.pesas.balanza_jinete_500g + S.pesas.balanza_jinete_100g + S.pesas.balanza_jinete_10g) * 100) / 100, corta = () => (S.que === "piedra" ? "la piedra" : "la moneda"), signo = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");
function sugiere() { const f = Math.round((MUESTRAS[S.que].masa - lectura()) * 1000) / 1000, c = S.pesas.balanza_jinete_100g; if (S.pesas.balanza_jinete_500g) return ["balanza_jinete_500g", -1]; if (Math.abs(f) <= .055) return null; if (MUESTRAS[S.que].masa >= c + 10 && c < 100) return ["balanza_jinete_100g", 1]; if (c > MUESTRAS[S.que].masa) return ["balanza_jinete_100g", -1]; return ["balanza_jinete_10g", f > 0 ? 1 : -1]; }
const enCero = () => S.donde === "platillo" && brazo.enCero && brazo.carga > 0 && !dedo;
let ultimaVoz = "", ultimosBotones = "", pista = "";
function dice() {
  if (!E || ocupada) return; const M = MUESTRAS[S.que], primera = !S.registro.length, C = corta(); let t = "", x = "", b = [], alt = [];
  if (S.paso === "pesar") {
    if (S.donde === "platillo") { t = primera ? "Ya está en el platillo" : `Quita ${C}`; x = primera ? "Mira la aguja." : "Llévala a la mesa y pesa otra cosa."; if (!animas.size) b = [["sobre", "Volver a las pesas", () => { S.paso = "mover"; ve("brazos"); }]]; alt = [[`Quitar ${C}`, () => aLaMesa(inicio[S.que]).then(dice)]]; }
    else { t = primera ? "Pesa la moneda de $10" : "Pesa otra cosa"; x = S.donde === "aire" ? (dedo?.ya ? "Ahí es: suéltala." : "Suéltala sobre el platillo.") : primera ? "Llévala al platillo. La mesa también se gira." : "Lleva al platillo una moneda o la piedra."; alt = [[`Pesar ${C}`, () => solaAlPlato()], ["Otra muestra", () => { const L = Object.keys(MUESTRAS); elige(L[(L.indexOf(S.que) + 1) % L.length]); dice(); }]]; }
  } else if (S.paso === "mover") {
    const s = sugiere(); alt = [["100 g −", () => empuja("balanza_jinete_100g", -10)], ["100 g +", () => empuja("balanza_jinete_100g", 10)], ["Roja −", () => empuja("balanza_jinete_10g", -.1)], ["Roja +", () => empuja("balanza_jinete_10g", .1)]];
    if (enCero()) { t = `¿Qué masa tiene ${C}?`; x = pista || "Suma lo que marcan las pesas."; b = [["principal", "Escribir la masa", escribe]]; }
    else { pista = ""; t = "Lleva la aguja al 0"; x = !s ? "Ahí es. Suelta y espera a la aguja." : s[0] === "balanza_jinete_500g" ? "Te pasaste: regresa la pesa de 500 g." : s[0] === "balanza_jinete_100g" ? (s[1] > 0 ? "Falta masa: recorre la pesa de 100 g." : "Te pasaste: regresa la pesa de 100 g.") : s[1] > 0 ? "Falta poco: recorre la pesa roja." : "Te pasaste un poco: regresa la roja."; }
  } else if (S.paso === "listo") { const p = S.pesas; t = `${M.lee} g: así se pesa`; x = `${p.balanza_jinete_100g ? `${p.balanza_jinete_100g} g de la pesa de 100 y ` : ""}${g1(p.balanza_jinete_10g)} g de la roja.`; b = [["sobre", "Pesar otra", otra], hipo() ? ["principal", "Volver a la Tierra", deRegreso] : ["principal", "¿Y en la Luna?", predice]]; }
  else if (S.paso === "predice") { t = "En la Luna, ¿dónde parará la aguja?"; x = S.marca === null ? "Allá todo pesa 6 veces menos. Mueve la marca." : `La pusiste en ${signo(S.marca)}. Puedes cambiarla.`; b = [["principal", "Ir a la Luna", viaja, S.marca === null]]; alt = [["Bajar la marca", () => muevePrediccion(-1)], ["Subir la marca", () => muevePrediccion(1)]]; }
  else if (S.paso === "viaje") { t = "A la Luna, con todo y balanza"; }
  else if (S.paso === "soltar") { t = "Ya estás en la Luna"; x = S.donde === "platillo" ? `Levanta ${C} y suéltala.` : S.donde === "aire" ? "Suéltala: mira cómo cae." : "Regrésala al platillo."; alt = [["Levantar y soltar", () => solaAlPlato()]]; }
  else if (S.paso === "mirar") { t = "Mira la aguja"; x = "Se mueve más despacio que en la Tierra."; }
  else if (S.paso === "luna") { t = "La aguja regresó al 0"; x = S.marca === 0 ? `Ahí la pusiste. Siguen siendo ${M.lee} g.` : `La pusiste en ${signo(S.marca ?? 0)}. Siguen siendo ${M.lee} g.`; b = [["principal", "¿Por qué?", porque]]; }
  x = x.replace(/(\d) g/g, "$1\u00a0g"); if (t + x !== ultimaVoz) { ultimaVoz = t + x; $("tit").textContent = t; $("txt").textContent = x; }
  if (!S.alterna || dedo || animas.size > 1) alt = S.alterna ? alt : []; const firma = b.map((k) => k[1] + !!k[3]).join() + "|" + alt.map((k) => k[0]).join(); if (firma !== ultimosBotones) {
    ultimosBotones = firma; const foco = document.activeElement?.textContent, bo = ([c, n, f, no]) => { const e = document.createElement("button"); e.type = "button"; e.className = `boton ${c}`; e.textContent = n; e.disabled = !!no; e.addEventListener("click", f); return e; }, o = document.createElement("div"); o.className = "otros"; o.append(...alt.map(([n, f]) => bo(["sobre", n, () => { if (!animas.size) f(); }]))); $("pie").replaceChildren(...(alt.length ? [o] : []), ...b.map(bo)); for (const e of $("pie").querySelectorAll("button")) if (e.textContent === foco) e.focus({ preventScroll: true });
  }
  $("velo2").dataset.si = alt.length ? "2" : b.length ? "1" : ""; $("regresar").hidden = ["pesar", "viaje"].includes(S.paso) && !S.escribe; ayuda();
}
/** lo mismo que hace la mano, para quien no puede arrastrar (Controles alternativos) */
const empuja = (n, g) => { S.pesas[n] = Math.round(limita(S.pesas[n] + g, 0, MAX[n]) * 100) / 100; if (S.paso === "listo") S.paso = "mover"; vibra(6); if (n === "balanza_jinete_10g") sigueRoja(); ponPesas(); dice(); };
function elige(n) { if (n === S.que) return; S.que = n; E.grupo("muestra", [n]); toca(); }
async function solaAlPlato() { const p = plato(); levanta(); dice(); await brinca(new THREE.Vector3(p[0], p[1] + .045, p[2]), 700); return llega(); }
function muevePrediccion(d) { S.marca = limita((S.marca ?? (d > 0 ? -4 : 4)) + d, -3, 3); ponMarca(); dice(); }

// ---------------------------------------------------------------- los ayudantes: la mano (se arrastra igual que su objeto) y el asa de la predicción
const junta = (P, m = 0) => ({ left: Math.min(...P.map((p) => p[0])) - m, right: Math.max(...P.map((p) => p[0])) + m, top: Math.min(...P.map((p) => p[1])) - m, bottom: Math.max(...P.map((p) => p[1])) + m });
/** lo que hay que mirar en este paso, en cajas de la pantalla. Nada lo tapa: lo usan la mano para acomodarse y la prueba del lugar de los botones */
function protegidas() {
  const L = [], c = E.nodos[S.que], p = plato(), r = RADIO[S.que]; if (vista === "mesa" && !S.movida) { L.push({ ...junta([0, 1, 2, 3, 4, 5, 6, 7].map((i) => px(p[0] + Math.cos(i * .785) * .062, p[1], p[2] + Math.sin(i * .785) * .062))), que: "el platillo" }); if (S.donde === "mesa") { const w = casa[S.que]; L.push({ ...junta([[-r, 0], [r, 0], [0, -r], [0, r]].map(([a, b]) => px(w.x + a, ALTO[S.que] / 2, w.z + b))), que: corta() }); } } void c;
  if (vista === "brazos" && !S.movida) L.push({ ...junta([[-.046, .127, -.018], [.166, .127, -.018], [-.046, .094, .024], [.166, .094, .024]].map((k) => px(...k))), que: "los tres brazos" });
  for (const [o, n] of [[cr, "la pesa roja"], [ca, "la aguja"]]) if (o) { const [x, y, l] = o.caja; L.push({ left: x, right: x + l, top: y, bottom: y + l, que: n }); } return L;
}
const deRect = (e) => { const r = e.getBoundingClientRect(); return r.width && getComputedStyle(e).visibility !== "hidden" ? [{ left: r.left, right: r.right, top: r.top, bottom: r.bottom }] : []; };
/** de todos los lados del objeto, el que tiene espacio: cerca de la orilla cambia de lado */
function lado(C, hacia) {
  const e = ee(), R = 28 * e + 2, z = zona(), o = [...protegidas(), ...[...document.querySelectorAll("#tit, #txt, .q, .pie .boton, .rot")].flatMap(deRect)], f = 26 * e; let mejor = null, m = 1e9;
  C.forEach(([x, y], i) => { const b = { left: x - R - (hacia === "izquierda" ? f : 0), right: x + R + (hacia === "derecha" ? f : 0), top: y - R - (hacia === "arriba" ? f : 0), bottom: y + R + (hacia === "abajo" ? f : 0) }; let k = i * 3; for (const [d, q] of [[z.x0 - b.left, 40], [b.right - z.x1, 40], [z.y0 - 30 - b.top, 40], [b.bottom - (H - 12), 40]]) if (d > 0) k += d * q; for (const r of o) { const w = Math.min(b.right, r.right) - Math.max(b.left, r.left), h = Math.min(b.bottom, r.bottom) - Math.max(b.top, r.top); if (w > 0 && h > 0) k += Math.min(w, h) * 12; } if (k < m) { m = k; mejor = [x, y]; } }); return mejor;
}
const rumbo = (a, b) => { const x = b[0] - a[0], y = b[1] - a[1]; return Math.abs(x) > Math.abs(y) * 1.3 ? (x > 0 ? "derecha" : "izquierda") : y < 0 ? "arriba" : "abajo"; };
let manoDe = "", manoQue = null, manoEn = [0, 0];
function ayuda() {
  if (!E) return; const A = $("ayuda"), e = ee(), libre = !dedo && !dedos.size && $("capa").hidden && !ocupada, D = 28 * e; let d = null;
  if (libre && !animas.size && (S.paso === "pesar" || S.paso === "soltar") && S.donde !== "aire" && !(S.paso === "pesar" && S.donde === "platillo" && !S.registro.length)) {
    const en = S.donde === "platillo", w = en ? E.nodos[S.que].getWorldPosition(new THREE.Vector3()) : casa[S.que], c = px(w.x, w.y + ALTO[S.que] / 2, w.z), r = RADIO[S.que], q = en ? junta([0, 1, 2, 3, 4, 5, 6, 7].map((i) => px(plato()[0] + Math.cos(i * .785) * .064, plato()[1], Math.sin(i * .785) * .064)).concat([c])) : junta([[-r, 0], [r, 0], [0, -r], [0, r]].map(([a, b]) => px(w.x + a, w.y + ALTO[S.que] / 2, w.z + b))), h = S.paso === "soltar" && en ? "arriba" : en ? "abajo" : rumbo(c, px(...plato()));
    if (c[0] > 0 && c[0] < W && c[1] > 0 && c[1] < H) { const m = D + 8 * e, f = (d) => (h === d ? 24 * e : 0), s = lado([...(h === "arriba" && en ? [[c[0], q.top - m]] : []), [c[0], q.bottom + m + f("arriba")], [q.right + m + f("izquierda"), c[1] + 4], [q.left - m - f("derecha"), c[1] + 4], [c[0], q.top - m - f("abajo")]], h); d = [s, h, en && S.paso === "soltar" ? `Levantar ${corta()}` : en ? `Llevar ${corta()} a la mesa` : `Llevar ${MUESTRAS[S.que].la} al platillo`, "muestra", c]; }
  }
  if (libre && S.paso === "mover" && cr && S.donde === "platillo" && !S.escribe) { const s = sugiere(); if (s && s[0] !== "balanza_jinete_10g") { const c = pesaEn(s[0]), a = ejeDe(s[0]), h = rumbo([0, 0], [a[0] * s[1], a[1] * s[1]]); if (c[0] > 0 && c[0] < W) d = [lado([[c[0], c[1] - D - 24 * e], [c[0], c[1] + D + 54 * e], [c[0] - D - 26 * e, c[1]], [c[0] + D + 26 * e, c[1]]], h), h, `Mover la ${NOMBRE[s[0]].toLowerCase()}`, s[0], c]; } else if (s) { const [x, y, l] = cr.caja, c = [x + l / 2, y + l / 2], h = s[1] > 0 ? "derecha" : "izquierda"; d = [lado([[c[0], y + l + 46 * e + D], [x - D - 14 * e, c[1]], [x + l + D + 14 * e, c[1]], [c[0], y - D - 14 * e]], h), h, "Mover la pesa roja", s[0], c]; } }
  lineas(); if (!d) { A.dataset.no = ""; manoQue = null; return; } delete A.dataset.no; const k = d[1] + d[2]; if (k !== manoDe) { manoDe = k; A.innerHTML = ayudante("mano", { nombre: d[2], hacia: d[1], estado: "mueve" }); } manoQue = d[3]; manoEn = d[0]; A.style.transform = `translate(${Math.round(d[0][0])}px,${Math.round(d[0][1])}px)`;
}
/** el camino de la muestra al platillo: punteado; continuo y verde cuando ya se puede soltar */
function lineas() {
  const L = $("lineas"), P = L.querySelectorAll("path"), en = E && (S.paso === "pesar" || S.paso === "soltar") && (dedo?.que === "muestra" || (S.donde === "mesa" && !animas.size && $("capa").hidden && !dedos.size)); if (!en) { if (L.style.opacity !== "0") L.style.opacity = 0; if (P[0].getAttribute("d")) { P[1].classList.remove("camino"); for (const x of P) x.removeAttribute("d"); } return; }
  const n = nodo().position, p = plato(), a = px(n.x, n.y + ALTO[S.que], n.z), O = new THREE.Vector3().subVectors(pose.pos, pose.mira).setY(0).normalize(), b = px(p[0] + O.x * .063, p[1], p[2] + O.z * .063), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), ya = dedo && sobrePlato(n), fuera = [a, b].some((q) => q[0] < 0 || q[0] > W || q[1] < 0 || q[1] > H); L.style.opacity = 1; if (ya) L.dataset.ya = ""; else delete L.dataset.ya;
  const s = 20 * ee(), d = ya || fuera || l < s * 2 ? "" : `M${(a[0] + dx / l * s).toFixed(1)} ${(a[1] + dy / l * s).toFixed(1)}Q${(a[0] + dx * .25 + dy * .16).toFixed(1)} ${(a[1] + dy * .62 - dx * .16).toFixed(1)} ${(b[0]).toFixed(1)} ${(b[1] + 7).toFixed(1)}`; for (const x of P) if (d) x.setAttribute("d", d); else x.removeAttribute("d"); P[1].classList.toggle("camino", !!d);
}
const yDe = (r) => { const [, y, l] = ca.caja; return y + l / 2 - r * RAYA / .0125 * l / 2; };
/** el asa: su predicción, junto a la escala de la aguja. Se queda ahí todo el viaje para compararla */
function ponMarca(y = null) {
  const A = $("marca"); if (!E || !ca || !conMarca()) { A.dataset.no = ""; $("raya").style.opacity = 0; return; } const e = ee(), [x, , l] = ca.caja, n = S.marca, ax = x - 66 * e, ay = y ?? yDe(n ?? -4.1), t = n === null ? "?" : signo(n); delete A.dataset.no; if (!A.firstChild) { A.innerHTML = ayudante("asa", { nombre: "", numero: "?", hacia: "arriba", estado: "mueve" }); }
  const B = A.firstChild; if (B.children[1].textContent !== t) B.children[1].textContent = t; B.setAttribute("aria-label", n === null ? "Tu marca: súbela a donde creas que parará la aguja" : `Tu marca, en ${t}`); B.dataset.estado = n === null ? (dedo?.que === "marca" ? "quieto" : "mueve") : "logrado"; A.style.transform = `translate(${Math.round(ax)}px,${Math.round(ay)}px)`;
  const r = $("raya"); r.style.opacity = n === null ? 0 : 1; if (n !== null) { const yy = yDe(n), dy = Math.abs(yy - (ca.caja[1] + l / 2)), fin = x + l / 2 - Math.sqrt(Math.max(0, l * l / 4 - dy * dy)) - 5 * e; r.style.cssText += `;left:${ax + 40 * e}px;width:${Math.max(0, fin - ax - 40 * e)}px;top:${yy}px`; }
}

// ---------------------------------------------------------------- el dedo: lo que se agarra manda; en lo libre, se gira la vista
const pesaEn = (n) => { const p = enMundo(n), y = n === "balanza_jinete_10g" ? .1035 : n === "balanza_jinete_500g" ? .1135 : .1235; return px(p[0] + corre[n](S.pesas[n]), y, p[2]); }, NOMBRE = { balanza_jinete_500g: "Pesa de 500 g", balanza_jinete_100g: "Pesa de 100 g", balanza_jinete_10g: "Pesa roja" }, MAX = { balanza_jinete_500g: 500, balanza_jinete_100g: 100, balanza_jinete_10g: 10 }, CADA = { balanza_jinete_500g: 100, balanza_jinete_100g: 10, balanza_jinete_10g: .05 };
/** hacia dónde corre en la pantalla una pesa: vale de frente, de lado y por atrás */
const ejeDe = (n) => { const a = enMundo(n), p = px(a[0], a[1], a[2]), f = px(a[0] + .18, a[1], a[2]); return [f[0] - p[0], f[1] - p[1]]; };
const lona = $("lienzo"), puedeMuestra = () => ["pesar", "mover", "listo", "soltar"].includes(S.paso) && (!animas.size || asomada), puedePesa = () => ["mover", "listo"].includes(S.paso);
/** qué hay bajo el dedo: lo más cercano, si está a menos de 20 px de su orilla */
function queHay(x, y) {
  const C = [], cerca = (que, p, r, extra = {}) => { const d = Math.hypot(p[0] - x, p[1] - y); if (d < r) C.push([d / r, { que, ...extra }]); }, k = H / 2 / Math.tan(pose.fov * Math.PI / 360);
  if (conMarca() && S.paso === "predice" && ca) { const [cx, cy, l] = ca.caja; if (Math.hypot(cx + l / 2 - x, cy + l / 2 - y) < l / 2 + 4) return { que: "marca" }; }
  if (puedePesa() && cr) { const [a, b, l] = cr.caja; if (Math.hypot(a + l / 2 - x, b + l / 2 - y) < l / 2 + 8) return { que: "balanza_jinete_10g", deCerca: true }; }
  if (puedeMuestra()) for (const n of Object.keys(MUESTRAS)) { if (S.donde === "platillo" && n !== S.que) continue; const w = E.nodos[n].getWorldPosition(new THREE.Vector3()), r = RADIO[n] * k / cam.position.distanceTo(w); cerca("muestra", px(w.x, w.y + ALTO[n] / 2, w.z), Math.max(8, r) + 20, { cual: n }); }
  if (puedePesa()) { const s = sugiere()?.[0]; for (const m of Object.keys(S.pesas)) cerca(m, pesaEn(m), m === s ? 40 : 30); }
  C.sort((a, b) => a[0] - b[0]); return C[0]?.[1] ?? null;
}
/** empieza a llevar algo. mano: lo agarró del ayudante, así que se mueve tanto como él; si no, sube un poco para que el dedo no lo tape */
function toma(e, que, mano = false) {
  const x = e.clientX, y = e.clientY; dedo = { id: e.pointerId, que: que.que, x, y, x0: x, y0: y, movio: false, mano }; pista = "";
  if (que.que === "muestra") { if (que.cual) elige(que.cual); const w = E.nodos[S.que].getWorldPosition(new THREE.Vector3()), c = px(w.x, w.y, w.z); dedo.era = S.donde; dedo.dx = c[0] - x; dedo.dy = c[1] - y; dedo.sube = mano || e.pointerType === "mouse" ? 0 : -40; dedo.fondo = fondoDe(w); dedo.w = w; }
  else if (que.que === "marca") { dedo.dy = mano ? Number($("marca").style.transform.match(/, ?(-?\d+)px/)?.[1] ?? y) - y : 0; dedo.era = S.marca; }
  else { const n = que.que, a = ejeDe(n), l = Math.hypot(...a); dedo.de = S.pesas[n]; if ((que.deCerca || mano) && n === "balanza_jinete_10g" && cr) { dedo.eje = [1, 0]; dedo.k = 2 * .0128 / cr.caja[2] / .18 * 10; } else { dedo.eje = [a[0] / l, a[1] / l]; dedo.k = MAX[n] / Math.max(90, l); } }
  try { lona.setPointerCapture(e.pointerId); } catch { /* el dedo ya se fue */ } document.body.classList.add("arrastra"); dice(); toca();
}
function sueltaDedo() { dedo = null; document.body.classList.remove("arrastra"); $("cual").classList.remove("ya"); }
$("ayuda").addEventListener("pointerdown", (e) => { if (!E || dedo || dedos.size || !manoQue || animas.size) return; e.preventDefault(); toma(e, { que: manoQue }, true); });
$("ayuda").addEventListener("click", (e) => { if (!e.detail) { S.alterna = true; guarda(); dice(); acomoda(); } });      // con teclado no se arrastra: aparecen los botones equivalentes
$("marca").addEventListener("pointerdown", (e) => { if (!E || dedo || S.paso !== "predice") return; e.preventDefault(); toma(e, { que: "marca" }, true); });
$("marca").addEventListener("keydown", (e) => { const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (d && S.paso === "predice") { e.preventDefault(); muevePrediccion(d); } });
let pellizco = null, toque = null; const entre = () => { const [a, b] = [...dedos.values()]; return { d: Math.hypot(a[0] - b[0], a[1] - b[1]), x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 }; };
lona.addEventListener("pointerdown", (e) => {
  if (!E || ocupada) return; if (!$("capa").hidden && !S.escribe) { cierra(); return; } const x = e.clientX, y = e.clientY; lona.focus({ preventScroll: true });
  if (dedo) {      // un segundo dedo: si el primero todavía no llevaba nada, era un pellizco; si ya llevaba algo, el segundo gira la vista
    if (!dedo.movio) { const id = dedo.id, p = [dedo.x, dedo.y]; sueltaDedo(); dedos.set(id, p); } }
  else if (!dedos.size && e.button === 0 && !e.shiftKey) { const h = queHay(x, y); if (h) { toma(e, h); return; } }
  if (animas.size && vista !== "mesa" && !dedo && !cr && !ca) return; V3.alto(); dedos.set(e.pointerId, [x, y]); try { lona.setPointerCapture(e.pointerId); } catch { /* */ } toque = dedos.size === 1 ? { x, y, t: e.timeStamp, movio: false, antes: toque, tb: e.timeStamp, recorre: e.button === 2 || e.shiftKey } : null; pellizco = dedos.size === 2 ? entre() : null; ayuda();
});
lona.addEventListener("pointermove", (e) => {
  if (!E) return; const x = e.clientX, y = e.clientY;
  if (dedos.has(e.pointerId)) {
    const p = dedos.get(e.pointerId), dx = x - p[0], dy = y - p[1]; if (toque && !toque.movio) { if (Math.hypot(x - toque.x, y - toque.y) < 6) return; toque.movio = true; document.body.classList.add("arrastra"); for (const a of [...animas]) if (a.camara) animas.delete(a); } dedos.set(e.pointerId, [x, y]); if (S.paso !== "viaje") movida(true);
    if (dedos.size === 2 && pellizco) { const n = entre(); V3.acerca(pellizco.d / Math.max(20, n.d), n.x, n.y); pellizco = n; } else if (toque?.recorre) V3.recorre(dx, dy); else { V3.arrastra(dx, dy, Math.max(1, e.timeStamp - (toque?.tb ?? e.timeStamp - 16))); if (toque) toque.tb = e.timeStamp; } if (dedo?.que === "muestra") dedo.fondo = fondoDe(dedo.w); return;
  }
  if (!dedo || e.pointerId !== dedo.id) return; if (!dedo.movio) { if (Math.hypot(x - dedo.x0, y - dedo.y0) < 5) return; dedo.movio = true; if (dedo.que === "muestra") { if (S.paso === "mover" || S.paso === "listo") S.paso = "pesar"; yaAsomo(); levanta(); dice(); } } dedo.x = x; dedo.y = y;
  if (dedo.que === "muestra") { if (dedo.sube) { const r = Math.min(1, Math.hypot(x - dedo.x0, y - dedo.y0) / 46); dedo.meta = bajoDedo(x + dedo.dx * (1 - r), y + dedo.dy * (1 - r) + dedo.sube * r, dedo.fondo); } else dedo.meta = bajoDedo(x + dedo.dx, y + dedo.dy, dedo.fondo); const ya = sobrePlato(dedo.meta); if (ya !== dedo.ya) { dedo.ya = ya; if (ya) vibra(5); dice(); } toca(); return; }
  if (dedo.que === "marca") { const yy = y + dedo.dy, r = (ca.caja[1] + ca.caja[2] / 2 - yy) / (RAYA / .0125 * ca.caja[2] / 2), n = r < -3.6 ? null : limita(Math.round(r), -3, 3); if (n !== S.marca) { S.marca = n; vibra(6); dice(); } ponMarca(limita(yy, yDe(3.4), yDe(-4.1))); return; }
  const n = dedo.que, c = CADA[n], g = limita(Math.round((dedo.de + ((x - dedo.x0) * dedo.eje[0] + (y - dedo.y0) * dedo.eje[1]) * dedo.k) / c) * c, 0, MAX[n]); if (Math.abs(g - S.pesas[n]) > 1e-6) { if (S.paso === "listo") S.paso = "mover"; if (c >= 10) vibra(6); S.pesas[n] = Math.round(g * 100) / 100; if (n === "balanza_jinete_10g") sigueRoja(); ponPesas(); } const p = pesaEn(n), C = $("cual"); C.textContent = NOMBRE[n]; C.style.left = `${limita(p[0], 70 * ee(), W - 70 * ee())}px`; C.style.top = `${p[1] - 26 * ee()}px`; C.classList.add("ya");
});
function alza(e) {
  if (dedos.has(e.pointerId)) { const p = dedos.get(e.pointerId); dedos.delete(e.pointerId); pellizco = null; if (!dedos.size) { if (!dedo) document.body.classList.remove("arrastra"); if (toque && !toque.movio) dobleToque(p[0], p[1], e.timeStamp); else if (toque?.movio && e.timeStamp - toque.tb > 60) V3.alto(); else V3.suelta(); } else toque = { x: 0, y: 0, movio: true, tb: e.timeStamp }; dice(); toca(); return; }
  if (!dedo || e.pointerId !== dedo.id) return; const d = dedo; sueltaDedo(); if (!E) return;
  if (d.que === "marca") { ponMarca(); dice(); return; }
  if (d.que !== "muestra") { if (!d.movio) dobleToque(d.x, d.y, e.timeStamp); dice(); toca(); return; }
  if (!d.movio) { if (!dobleToque(d.x, d.y, e.timeStamp)) asoma(); dice(); return; }
  const p = nodo().position; if (d.meta) mueveMuestra(d.meta.y < loma(d.meta.x, d.meta.z) ? p.clone() : d.meta.clone()); dice(); if (sobrePlato(p)) llega(); else aLaMesa().then(() => { if (vista !== "mesa" && S.paso === "pesar") ve("mesa"); dice(); });
}
for (const n of ["pointerup", "pointercancel"]) lona.addEventListener(n, alza);
/** un toque no resuelve nada: la muestra brinca tantito, para que se note que se puede llevar */
let asomada = null; function asoma() { if (S.donde !== "mesa" || animas.size) return; const b = casa[S.que].clone(), p = b.clone(); anima(260, (k) => mueveMuestra(p.copy(b).setY(b.y + Math.sin(Math.PI * k) * .007).clone())).then(() => { asomada = null; dice(); }); asomada = [...animas].at(-1); }
function yaAsomo() { if (!asomada) return; animas.delete(asomada); asomada = null; if (S.donde === "mesa") mueveMuestra(casa[S.que].clone()); }
let antes = null;
/** doble toque: en algo, lo pone al centro y de cerca; en lo libre, regresa a la vista del paso */
function dobleToque(x, y, t) {
  if (!antes || t - antes.t > 340 || Math.hypot(x - antes.x, y - antes.y) > 34) { antes = { x, y, t }; return false; } antes = null; yaAsomo(); if (animas.size || S.paso === "viaje") return true; const h = queHay(x, y), P = h?.que === "muestra" ? E.nodos[h.cual ?? S.que].getWorldPosition(new THREE.Vector3()) : V3.bajo(x, y).clone(), cerca = pose.pos.distanceTo(pose.mira) < .36;
  if (cerca || (P.y < .02 && h?.que !== "muestra") || P.y > .4) { centra(); return true; } P.y = limita(P.y, 0, .17); const f = { pos: P.clone().add(v.subVectors(pose.pos, pose.mira).normalize().multiplyScalar(.30 * (34 / pose.fov))), mira: P, fov: pose.fov, offx: pose.offx, off: pose.off }; movida(true); llevaCamara(f, 520).then(ayuda); return true;
}
lona.addEventListener("wheel", (e) => { e.preventDefault(); if (!E || ocupada || S.paso === "viaje" || animas.size) return; movida(true); V3.acerca(Math.exp(limita(e.deltaY * (e.deltaMode ? 24 : 1), -240, 240) * (e.ctrlKey ? .008 : .0011)), e.clientX, e.clientY); }, { passive: false }); lona.addEventListener("contextmenu", (e) => e.preventDefault());
lona.addEventListener("keydown", (e) => { if (!E || ocupada || S.paso === "viaje") return; const g = { ArrowLeft: [-.14, 0], ArrowRight: [.14, 0], ArrowUp: [0, -.1], ArrowDown: [0, .1] }[e.key], z = { "+": .86, "=": .86, "-": 1.16 }[e.key]; if (g) V3.gira(...g); else if (z) V3.acerca(z, W / 2 - pose.offx, H / 2 - pose.off); else if (e.key === "0") { centra(); return; } else return; e.preventDefault(); movida(true); });
$("centrar").addEventListener("click", () => { if (E && !animas.size) centra(); });

/** cayó en el platillo: qué sigue depende del paso */
async function llega() {
  await alPlato(); dice(); await espera(quieto.matches ? 200 : 700);
  if (S.paso === "pesar") { S.paso = "mover"; dice(); await ve("brazos", 1000); }
  else if (S.paso === "soltar") { S.paso = "mirar"; dice(); await ve("brazos", 900); while (!brazo.quieto) await espera(120); await espera(250); if (S.paso !== "mirar") return; S.paso = "luna"; if (!S.registro.some((r) => r[0] === S.que && r[2] === S.mundo)) S.registro.push([S.que, MUESTRAS[S.que].lee, S.mundo]); dice(); }
}
const lleva = () => solaAlPlato();

// ---------------------------------------------------------------- hojas: escribir, cuaderno, ajustes, por qué. La escena sigue a la vista: ahí está la pista
const X = () => `<button type="button" class="boton sobre icono redondo" data-cierra aria-label="Cerrar">${ic("cerrar")}</button>`;
function hoja(html, listo, clase = "") { const c = $("capa"); c.innerHTML = `<div class="superficie ${clase}" role="dialog" aria-label="${html.match(/<h2[^>]*>([^<]*)/)?.[1] ?? "Escribe la masa"}" data-nitido>${html}</div>`; c.hidden = false; $("pie").hidden = true; document.body.classList.toggle("hoja", clase !== "teclado"); if (clase !== "teclado") for (const r of document.querySelectorAll(".rot, #marca > *, #raya")) r.style.visibility = r.getBoundingClientRect().bottom > c.getBoundingClientRect().top - 4 && !ancha() ? "hidden" : ""; $("col").dataset.hoja = clase === "teclado" ? "corta" : "larga"; const h = c.firstChild; for (const b of h.querySelectorAll("[data-cierra]")) b.addEventListener("click", cierra); listo?.(h); (h.querySelector("[data-foco], .principal:not(:disabled), .boton") ?? h).focus?.({ preventScroll: true }); ayuda(); return h; }
function cierraHoja() { $("capa").hidden = true; $("capa").replaceChildren(); $("pie").hidden = false; document.body.classList.remove("hoja"); for (const r of document.querySelectorAll(".rot, #marca > *, #raya")) r.style.visibility = ""; delete $("col").dataset.hoja; const e = S.escribe; S.escribe = false; return e; }
function cierra() { if (cierraHoja()) acomoda(280); dice(); toca(); }
addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("capa").hidden && !ocupada) cierra(); });
function escribe() {
  let n = ""; S.escribe = true; const h = hoja(`<div class="cifra" aria-live="polite"><span>0</span><small>g</small></div><button type="button" class="boton principal" id="revisa" disabled>Revisar</button>${["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", ".", "←"].map((k) => `<button type="button" class="boton sobre" data-k="${k}"${k === "←" ? ' aria-label="Borrar"' : k === "." ? ' aria-label="Punto"' : k === "1" ? " data-foco" : ""}>${k}</button>`).join("")}`, null, "teclado"); acomoda(280); dice();
  const pon = (k) => { if (k === "←") n = n.slice(0, -1); else if (k === ".") { if (!n.includes(".")) n = (n || "0") + "."; } else if (n.replace(".", "").length < 5) n = n === "0" ? k : n + k; h.querySelector(".cifra span").textContent = n || "0"; h.querySelector("#revisa").disabled = !n; }, revisa = () => {
    const x = parseFloat(n), L = lectura(), p = S.pesas; if (!enCero()) { pista = ""; dice(); return; } if (Math.abs(x - L) <= .051) { S.paso = "listo"; pista = ""; if (!S.registro.some((r) => r[0] === S.que && r[2] === S.mundo)) S.registro.push([S.que, MUESTRAS[S.que].lee, S.mundo]); vibra([12, 40, 12]); cierra(); return; }
    const dec = p.balanza_jinete_10g, malo = Math.abs(x - (p.balanza_jinete_100g + dec * 10)) < .06 || Math.abs(x - (p.balanza_jinete_100g + dec / 10)) < .006; pista = malo ? "Casi: en la roja, cada raya chica es 0.1 g." : Math.abs(x - p.balanza_jinete_100g) < .01 || Math.abs(x - dec) < .01 ? "Te falta sumar una pesa." : "Todavía no. Vuelve a leer cada pesa."; dice(); vibra(30); };
  h.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (b) pon(b.dataset.k); else if (e.target.closest("#revisa")) revisa(); }); h.addEventListener("keydown", (e) => { if (/^[0-9.]$/.test(e.key)) pon(e.key); else if (e.key === "Backspace") pon("←"); else if (e.key === "Enter" && n && !e.target.dataset.k) { e.preventDefault(); revisa(); } });
}
function otra() { S.paso = "pesar"; dice(); ve("mesa", 800); }
/** todo en su lugar: las muestras en la mesa y las pesas en 0 (pruebas y volver a empezar) */
async function empieza(que = S.que) {
  S.paso = "pesar"; S.marca = null; if (vista !== "mesa") ve("mesa", 700); if (S.donde !== "mesa") await aLaMesa(inicio[S.que]); const pesas = { ...S.pesas }; if (Object.values(pesas).some((x) => x)) await anima(420, (k) => { for (const n of Object.keys(pesas)) S.pesas[n] = pesas[n] * (1 - suave(k)); ponPesas(); }); for (const n of Object.keys(pesas)) S.pesas[n] = 0; centroRoja = .003; ponPesas(); elige(que); dice(); toca();
}
function predice() { S.paso = "predice"; S.marca = null; dice(); ve("brazos", S.movida ? 500 : 200); }
function ponMundo(id, ms = 700) { S.mundo = id; E.ponMundo(id, quieto.matches ? 250 : ms); brazo.g = MUNDOS[id].g; tema(); ultimaVoz = ""; dice(); toca(); }
async function viaja() { S.paso = "viaje"; dice(); await ve("mesa", 800); ponMundo("luna", 1100); await espera(1300); S.paso = "soltar"; dice(); }
function porque() { hoja(`<div class="cabeza-h"><h2>¿Por qué marca lo mismo?</h2>${X()}</div><p>La Luna jala menos a ${corta()}, pero también jala menos a las pesas. La balanza las compara: por eso mide <strong>masa</strong>, no peso.</p><div><h3>En la vida real</h3><p>Una báscula de baño sí marcaría la sexta parte, porque esa mide tu <strong>peso</strong>.</p></div><button type="button" class="boton principal" id="vuelve" data-foco>Volver a la Tierra</button>`, (h) => h.querySelector("#vuelve").addEventListener("click", () => { cierraHoja(); deRegreso(); })); }
async function deRegreso() { S.paso = "pesar"; dice(); await ve("mesa", 700); ponMundo("tierra", 900); await espera(900); S.marca = null; dice(); }
$("regresar").addEventListener("click", () => { if (!E || animas.size || ocupada) return; if (!$("capa").hidden) cierra(); else if (S.paso === "mover" || S.paso === "listo") otra(); else if (S.paso === "predice") { S.paso = "listo"; S.marca = null; dice(); ve("brazos", 200); } else if (["soltar", "luna", "mirar"].includes(S.paso)) { if (S.donde !== "platillo") aLaMesa(); deRegreso(); } });
$("cuaderno").addEventListener("click", () => { if (ocupada) return; hoja(`<div class="cabeza-h izq"><button type="button" class="boton sobre icono redondo" data-cierra data-foco aria-label="Regresar">${ic("regresar")}</button><h2>Mi cuaderno</h2></div>${S.registro.length ? `<table class="tabla"><thead><tr><th>Qué pesé</th><th>Dónde</th><th>Masa</th></tr></thead><tbody>${S.registro.map(([a, b, c]) => `<tr><th>${MUESTRAS[a].nombre}</th><td>${MUNDOS[c].nombre}${MUNDOS[c].hipotetico ? " (¿y si…?)" : ""}</td><td>${b} g</td></tr>`).join("")}</tbody></table>` : "<p>Aquí se anota cada masa que midas.</p>"}`, (h) => { h.dataset.tema = "claro"; }); });
$("ajustes").addEventListener("click", () => { if (!ocupada) ajustes(); });
function ajustes() {
  const fila = (t, k, L) => `<div class="grupo-b"><h3>${t}</h3><div class="pestanas grupo" role="radiogroup" aria-label="${t}">${L.map(([a, b]) => `<button type="button" role="radio" class="pestana" data-c="${k}" data-v="${a}" aria-checked="${S[k] === a}" aria-selected="${S[k] === a}">${b}</button>`).join("")}</div></div>`, sw = (t, n, k) => `<label class="interruptor"><span>${t}<small>${n}</small></span><input type="checkbox" role="switch" data-s="${k}"${S[k] ? " checked" : ""}><i aria-hidden="true"></i></label>`;
  hoja(`<div class="cabeza-h"><h2>Ajustes</h2>${X()}</div>${fila("Motor", "motor", [["hoy", "De hoy"], ["mejorado", "Mejorado"]])}${fila("Calidad", "nivel", NIVELES.map((n) => [n, DICE[n]]))}${fila("Lugar", "mundo", Object.entries(MUNDOS).map(([a, m]) => [a, m.nombre]))}${sw("Controles alternativos", "Botones para quien no puede arrastrar", "alterna")}${sw("Luz del salón prendida", "Más contraste, para el proyector", "salon")}${sw("Letra de proyector", "Todo 1.65 veces más grande", "proy")}<p id="dato">${estado()}</p><div class="fila"><button type="button" class="boton sobre" id="mide">Medir</button><button type="button" class="boton sobre" id="fuerza">¿Cuántas aguanta?</button></div>`, (h) => { h.classList.add("alta");
    h.addEventListener("click", async (e) => { const b = e.target.closest("[data-c]"); if (!b || ocupada || S[b.dataset.c] === b.dataset.v) return; const k = b.dataset.c; for (const o of h.querySelectorAll(`[data-c="${k}"]`)) for (const a of ["aria-checked", "aria-selected"]) o.setAttribute(a, String(o === b)); if (k === "mundo") { if (conMarca()) { S.paso = "pesar"; S.marca = null; if (vista !== "mesa") ve("mesa", 0); } ponMundo(b.dataset.v); acomoda(); } else { S[k] = b.dataset.v; guarda(); await monta(); } const d = h.querySelector("#dato"); if (d) d.textContent = estado(); });
    h.addEventListener("change", (e) => { const k = e.target.dataset.s; if (!k) return; S[k] = e.target.checked; guarda(); tema(); ultimosBotones = ""; dice(); acomoda(); });
    h.querySelector("#mide").addEventListener("click", mide); h.querySelector("#fuerza").addEventListener("click", fuerza); });
}
const estado = () => (E ? `${Math.round(E.modelo.triangulos() / 1000)} mil triángulos · ${Math.round(R.getPixelRatio() * 100) / 100} puntos por punto · se armó en ${armar} ms` : "");

// ---------------------------------------------------------------- medir
const elMedidor = () => medidor({ S, monta, motor: () => ({ E, R, cam }), armo: () => armar, gira: (a) => { Object.assign(pose, POSES.mesa()); pose.pos.applyAxisAngle(new THREE.Vector3(0, 1, 0), a); ponCamara(); }, juega: (a) => { E.nodos.balanza_brazo.rotation.z = a; E.toca("brazo"); }, aBrazos: () => { vista = "brazos"; Object.assign(pose, POSES.brazos()); ponCamara(); ponCirculos(); for (const c of E.circulos) c.alfa = 1; animas.clear(); } });
/** cada vez más balanzas, hasta que un cuadro tarde más de lo que cabe en 60 por segundo */
async function fuerza() {
  if (ocupada) return; ocupada = true; const v0 = vista; vista = "mesa"; cierraHoja(); quitaCirculos(); $("pie").replaceChildren(); $("ayuda").dataset.no = ""; $("lineas").style.opacity = 0; $("tit").textContent = "¿Cuántas aguanta?"; $("txt").textContent = "Una…";
  const ce = new THREE.Vector3(), ta = new THREE.Vector3(), r = await elMedidor().fuerza((b, a = 0) => { b.getCenter(ce); b.getSize(ta); const an = Math.max(ta.x, .5) * .62 / Math.tan(17 * Math.PI / 180) / (W / H), al = (ta.z * .8 + .3) * .62 / Math.tan(17 * Math.PI / 180), d = Math.max(an, al, 1.5); pose.mira.copy(ce).setY(.05); pose.pos.set(Math.sin(a + .2) * .85, .62, .85).normalize().multiplyScalar(d).add(pose.mira); pose.fov = 34; pose.off = 0; ponCamara(); }, (n, t) => { $("txt").textContent = `${n} ${n === 1 ? "balanza" : "balanzas"}: ${t} ms por cuadro`; }).catch((e) => { console.error(e); return null; });
  const mt = r ? Math.round(r.n * r.tri / 1e5) / 10 : 0, cab = (t) => `<div class="cabeza-h"><h2>${t}</h2>${X()}</div>`; window.__fuerza = r; ocupada = false; vista = v0; await monta(); ultimaVoz = ultimosBotones = ""; dice(); hoja(r && !r.n ? `${cab("Aquí no llega a 60")}<p>Con una sola balanza, cada cuadro tarda ${r.ms} ms y tendría que tardar menos de 16.7. Baja la calidad en Ajustes.</p>` : r ? `${cab(`Aguanta ${r.n} ${r.n === 1 ? "balanza" : "balanzas"} a la vez`)}<p>A 60 cuadros por segundo, motor ${S.motor === "hoy" ? "de hoy" : "mejorado"} en ${DICE[S.nivel].toLowerCase()}. Son ${mt} millones de triángulos en cada cuadro${r.n >= 100 ? ", y ahí dejé de contar" : ""}.</p><p>En el juego solo hay una: lo demás es la fuerza que sobra.</p>` : cab("No se pudo medir")); toca();
}
async function mide() {
  if (ocupada) return; ocupada = true; const antes = { motor: S.motor, nivel: S.nivel }, v0 = vista, M = elMedidor(); quitaCirculos(); $("ayuda").dataset.no = ""; $("lineas").style.opacity = 0;
  const h = hoja(`<h2 id="m-tit">Midiendo…</h2><p id="m-txt">Tarda como medio minuto. No toques la pantalla.</p><div class="rueda"><table class="tabla" id="m-tabla"><thead><tr><th>Motor y calidad</th><th>Girando</th><th>Moviendo una pesa</th></tr></thead><tbody></tbody></table></div><div class="fila"><button class="boton sobre" id="m-copia" type="button" disabled>Copiar</button><button class="boton sobre" id="m-cierra" type="button" disabled>Cerrar</button></div>`), tb = h.querySelector("tbody"), r = [];
  for (const motor of ["hoy", "mejorado"]) for (const nivel of NIVELES) { S.motor = motor; S.nivel = nivel; vista = "mesa"; let x = null; try { x = await M.uno(); r.push(x); } catch (e) { console.error(e); } const f = document.createElement("tr"); f.innerHTML = `<th>${motor === "hoy" ? "Hoy" : "Mejorado"}, ${DICE[nivel].toLowerCase()}</th><td>${x ? `${x.gira} ms` : "no abrió"}</td><td>${x ? `${x.juega} ms` : ""}</td>`; tb.append(f); }
  Object.assign(S, antes); vista = v0; ocupada = false; await monta(); ultimaVoz = ultimosBotones = ""; dice(); h.querySelector("#m-tit").textContent = "Lo que tarda cada cuadro"; h.querySelector("#m-txt").textContent = "Menos es mejor. Para 60 cuadros por segundo hay que tardar menos de 16.7 ms; para 120, menos de 8.3."; for (const b of h.querySelectorAll("button")) b.disabled = false;
  const txt = M.texto(r); window.__medidas = r; h.querySelector("#m-copia").addEventListener("click", async (e) => { try { await navigator.clipboard.writeText(txt); e.target.textContent = "Copiado"; } catch { e.target.textContent = "No se pudo copiar"; } setTimeout(() => { e.target.textContent = "Copiar"; }, 1600); }); h.querySelector("#m-cierra").addEventListener("click", cierra); toca();
}
addEventListener("resize", () => { if (!R || !E || ocupada) return; medidas(); movida(false); acomoda(); dice(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden && E) { E.mueveCamara(); toca(); } });
window.__juego = { S, get E() { return E; }, get R() { return R; }, cam, pose, brazo, monta, ve, centra, lleva, ponPesas, ponMundo, empieza, px, pesaEn, casa, plato, loma, protegidas, V3, get vista() { return vista; }, get anda() { return !!anda; }, get animas() { return animas.size; }, get cr() { return cr; }, get ca() { return ca; }, get mano() { return [manoQue, manoEn]; }, viaja, dice, sobrePlato, nodo };
tema(); monta().catch((e) => { console.error(e); $("carga").textContent = `No abrió: ${e.message}`; });
