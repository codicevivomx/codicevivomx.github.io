// Dentro de la flama (prototipo, 24 dic 2026). Los primeros 20 segundos y la sorpresa:
//   0 s   un cerillo sostenido dentro de la flama que no se prende
//   entra la cámara cruza la pared azul: adentro no hay fuego, solo gas que sube
//   ¿más gas o menos?  con más, el cono crece y no pasa nada; con menos, la punta baja hasta el cerillo y prende
// Ollin dice qué flama es y cuánta potencia da con esa llave; de ahí salen el alto del cono y el sonido. Lo que Ollin todavía no
// sabe (qué hay adentro del cono) está en zonas.js, con su fuente.
import { crearMundo } from "../kit/ollin/nucleo.js";
import { termico } from "../kit/ollin/termico.js";
import calibracion from "../kit/ollin/datos/calibracion.json" with { type: "json" };
import { crearControles } from "../kit/maitl-controles.js";
import { crearSonido, callar } from "../kit/caquiztli.js";
import { crearCuaderno } from "../kit/cuaderno.js";
import { instalarAvisos } from "../kit/aviso-error.js";
import TACTO from "./tacto.json" with { type: "json" };
import DATOS from "./sub-flama.json" with { type: "json" };
import { altoCono, calentar, POTENCIA_MAX } from "./zonas.js";
import { crearNitidez } from "./nitidez.js";
import { crearDibujo } from "./dibujo.js";

instalarAvisos("Dentro de la flama");
const ic = /** @type {any} */ (globalThis).__ic;
const $ = (/** @type {string} */ id) => /** @type {any} */ (document.getElementById(id));
const mezcla = (a, b, t) => a + (b - a) * t, tope = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), suave = (t) => { t = tope(t); return t * t * (3 - 2 * t); };
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
const lienzo = $("lienzo"), D = crearDibujo(lienzo, { fondo: "../mechero/laboratorio.webp" });
$("regresar").innerHTML = ic("regresar") + "Mechero"; $("salir").innerHTML = ic("regresar") + "Salir del cono"; $("sonido").innerHTML = ic("sonido");
$("entrar").innerHTML = ic("subir") + "Entra a la flama"; $("otra").innerHTML = ic("otra") + "Otra vez";

// ---------------------------------------------------------------- lo que manda
const OL = crearMundo({ modulos: [termico], calibracion, semilla: 1 });
OL.flama("mechero", { gas: "lp", llave_grados: 56, collarin_grados: 36, encendida: true });
const S = crearSonido({ pieza: "mechero" });
const C = crearControles(TACTO.controles, { alCambiar: (id, v) => { if (id === "gas") OL.flama("mechero", { llave_grados: v * 0.9, collarin_grados: 36, encendida: true }); } });
const potencia = () => OL.ver("mechero").potencia_W;
let fase = "afuera", viaje = null, x = 0, giro = 0, H = altoCono(155), calor = 0, tPrendio = -1, tFase = 0, tMovio = 0, probo = "", guardado = false, fase3 = 0, sube = 0, T = 0;
S.seguir("flama.arde", () => potencia() / POTENCIA_MAX * (1 - 0.6 * dentro()));
S.seguir("gas.sale", () => 0.55 * dentro() * C.valor("gas") / 100);
const cuaderno = crearCuaderno({ datos: DATOS, boton: $("mi-cuaderno"), aviso: (t) => { $("aviso").textContent = t + " En el laboratorio, esto lo hace tu maestro."; } });

function dice(titulo, texto) {
  if ($("titulo").textContent === titulo) return;
  $("titulo").textContent = titulo; $("texto").textContent = texto; $("dice").classList.remove("entra"); void $("dice").offsetWidth; $("dice").classList.add("entra"); medir();
}
function poner(f) {
  fase = f; tFase = 0; tMovio = 0; $("abajo").classList.remove("pista");
  $("paso-entrar").hidden = f !== "afuera"; $("paso-gas").hidden = f !== "pregunta"; $("modelo").hidden = f !== "dentro" && f !== "pregunta"; $("paso-final").hidden = f !== "final";
  $("lectura").hidden = f !== "dentro" && f !== "pregunta"; $("salir").hidden = f !== "dentro" && f !== "pregunta"; $("regresar").hidden = !$("salir").hidden;
  for (const id of ["m-dentro", "m-punta"]) $(id).hidden = f !== "final"; $("rayas").style.display = f === "final" ? "" : "none";
  if (f === "afuera") dice("¿Por qué no se prende este cerillo?", "Está en medio de la flama.");
  if (f === "dentro") { dice("Aquí adentro no hay fuego.", "El fuego es la pared. Aquí solo sube gas."); navigator.vibrate?.(15); }
  if (f === "pregunta") dice("¿Cómo prendes el cerillo?", "¿Con más gas o con menos? Pruébalo.");
  if (f === "prendio") dice("¡Con menos gas se prendió!", "");
  medir();
}
const dentro = () => suave((1.35 - radio) / 0.6);
const viajar = (a, s) => { viaje = { de: x, a, t: 0, s: quieto ? 0.01 : s }; };
function entrar() { if (fase === "afuera" && !(viaje?.a === 1)) viajar(1, 2.4 * (1 - x) + 0.3); }
function salir() { if (fase === "dentro" || fase === "pregunta") { poner("afuera"); viajar(0, 1.6); } }
function moverGas(v) { if (fase === "pregunta") { C.poner("gas", v); tMovio = 0.001; } }
function otra() { fase3 = 0; tPrendio = -1; calor = 0; probo = ""; giro = 0; C.poner("gas", 62, { motivo: "reinicio" }); OL.flama("mechero", { llave_grados: 56 }); x = 0; viaje = null; poner("afuera"); }

// ---------------------------------------------------------------- manos: arrastre, rueda, teclas, botón y perilla
let dedo = null;
lienzo.addEventListener("pointerdown", (e) => { if (dedo || !e.isPrimary) return; dedo = { id: e.pointerId, x: e.clientX, y: e.clientY }; lienzo.setPointerCapture(e.pointerId); if (fase === "afuera") { viaje = null; C.poner("entrar", x * 100, { motivo: "reinicio" }); C.tomar("entrar"); } if (fase === "pregunta") C.tomar("gas"); });
lienzo.addEventListener("pointermove", (e) => {
  if (dedo?.id !== e.pointerId) return; const dy = dedo.y - e.clientY, dx = e.clientX - dedo.x; dedo.x = e.clientX; dedo.y = e.clientY;
  if (fase === "afuera") { C.empujar("entrar", dy / tope(innerHeight * 0.38, 170, 380) * 100); x = C.valor("entrar") / 100; if (x > 0.8) { C.soltar("entrar"); entrar(); } }
  else if (fase === "pregunta") { C.empujar("gas", dy / tope(innerHeight * 0.5, 240, 480) * 85); if (dy) tMovio = 0.001; giro = tope(giro - dx * 0.004, -1.1, 1.1); }
  else if (fase === "dentro") giro = tope(giro - dx * 0.004, -1.1, 1.1);
});
const suelta = (e) => { if (dedo?.id !== e.pointerId) return; dedo = null; C.soltar("gas"); C.soltar("entrar"); if (fase === "afuera" && !viaje) { if (x > 0.12) entrar(); else viajar(0, 0.4); } };
for (const ev of ["pointerup", "pointercancel"]) lienzo.addEventListener(ev, suelta);
lienzo.addEventListener("wheel", (e) => { e.preventDefault(); if (fase === "afuera") entrar(); else if (fase === "pregunta") moverGas(C.valor("gas") - Math.sign(e.deltaY) * 4); }, { passive: false });
$("entrar").onclick = entrar; $("salir").onclick = salir; $("otra").onclick = otra; $("gas").oninput = () => moverGas(+$("gas").value);
let mudo = false; $("sonido").onclick = () => { mudo = !mudo; callar(mudo); $("sonido").setAttribute("aria-pressed", mudo); $("sonido").setAttribute("aria-label", mudo ? "Poner el sonido" : "Quitar el sonido"); $("sonido").innerHTML = ic(mudo ? "mudo" : "sonido"); };
addEventListener("keydown", (e) => { if (e.target instanceof HTMLInputElement) return; const s = e.key === "ArrowUp" ? 1 : e.key === "ArrowDown" ? -1 : 0; if (!s) { if (e.key === "Escape") salir(); return; } e.preventDefault(); if (fase === "afuera" && s > 0) entrar(); else moverGas(C.valor("gas") + 4 * s); });

// ---------------------------------------------------------------- dónde queda libre la pantalla para la flama
let libre = { cx: 0, cy: 0, alto: 1, ancho: 1 }, va = null; const N = crearNitidez(Math.min(Math.max(devicePixelRatio || 1, 1.5), 2));
function medir() {
  const W = innerWidth, Hp = innerHeight;
  if (W >= 1800) document.body.dataset.tamano = "proyector"; else delete document.body.dataset.tamano;
  const col = $("columna").getBoundingClientRect(), a = $("dice").getBoundingClientRect(), b = $("abajo").getBoundingClientRect(), lado = col.width < W - 10;
  const r = lado ? [col.right, 0, W, Hp] : [0, a.bottom, W, b.top];
  libre = { cx: (r[0] + r[2]) / 2 / W * 2 - 1, cy: 1 - (r[1] + r[3]) / Hp, alto: Math.max(r[3] - r[1], 120) / Hp, ancho: (r[2] - r[0]) / Hp };
  const w = Math.round(W * N.escala), h = Math.round(Hp * N.escala); if (lienzo.width !== w || lienzo.height !== h) { lienzo.width = w; lienzo.height = h; }
}
addEventListener("resize", medir);

// ---------------------------------------------------------------- la cámara: de afuera (toda la flama) al fondo del cono, por un solo camino
let ojo = [0, 3, 16], ejes = new Float32Array(9), tan = 0.3, desp = [0, 0], radio = 16;
function camara(dt) {
  if (!va) va = { ...libre, y0: -1.3, y1: 6.9 };
  const k = 1 - Math.exp(-dt * 5), fin = tPrendio >= 0, meta = { ...libre, y0: fin ? (innerWidth < 700 ? -2.3 : -1.5) : -1.3, y1: fin ? 4.7 : 6.9 };
  for (const c in meta) va[c] = mezcla(va[c], meta[c], k);
  const s = suave(x), asp = innerWidth / innerHeight, t0 = 0.3, alto = va.y1 - va.y0, yc = (va.y0 + va.y1) / 2;
  const lejos = Math.max(alto / (2 * t0 * va.alto * 0.96), 5.7 / (2 * t0 * va.ancho * 0.96));
  radio = Math.exp(mezcla(Math.log(lejos), Math.log(0.62), s)); const y = mezcla(yc + lejos * 0.045, 0.3, suave(x * 1.05)), g = giro * s;
  ojo = [Math.sin(g) * radio, y, Math.cos(g) * radio];
  if (dentro() > 0.5 && !quieto) { const v = 0.004 + 0.012 * tope((2.8 - H) / 1.3) * (tPrendio < 0 ? 1 : 0); ojo[0] += Math.sin(T * 23) * v; ojo[1] += Math.sin(T * 31 + 1) * v * 0.6; }
  tan = mezcla(t0, tope(0.80 / Math.min(asp, 1), 0.80, 1.3), s);
  const m = [0, mezcla(yc, asp < 1 ? 1.85 : 1.55, s), 0], f = m.map((v, i) => v - ojo[i]), n = Math.hypot(...f); for (let i = 0; i < 3; i++) f[i] /= n;
  const rl = Math.hypot(f[0], f[2]), d = [-f[2] / rl, 0, f[0] / rl], u = [d[1] * f[2] - d[2] * f[1], d[2] * f[0] - d[0] * f[2], d[0] * f[1] - d[1] * f[0]];
  const la = (quieto ? 0.16 : 0.16 + 0.035 * Math.sin(T * 0.6)) * s, cl = Math.cos(la), sl = Math.sin(la);          // por dentro la mirada va ladeada: el cerillo a un lado y la punta al otro
  ejes.set([...d.map((v, i) => v * cl + u[i] * sl), ...u.map((v, i) => v * cl - d[i] * sl), -f[0], -f[1], -f[2]]); desp = [va.cx, va.cy];
}
/** punto del mundo → px de la pantalla */
function enPantalla(p) {
  const v = p.map((c, i) => c - ojo[i]), e = (i) => v[0] * ejes[i * 3] + v[1] * ejes[i * 3 + 1] + v[2] * ejes[i * 3 + 2], z = -e(2);
  return [((e(0) / (tan * innerWidth / innerHeight) / z + desp[0]) + 1) / 2 * innerWidth, (1 - (e(1) / tan / z + desp[1])) / 2 * innerHeight];
}
function marcas() {
  if (fase !== "final") return;
  const e = parseFloat(getComputedStyle(document.body).getPropertyValue("--e")) || 1, angosta = innerWidth < 700, bajo = enPantalla([0, -0.35, 0])[1];
  for (const [id, r, p, lado, sube] of /** @type {[string, string, number[], number, number][]} */ ([["m-dentro", "r-dentro", [-0.45, Math.min(H, 1.2) * 0.35, 0], -1, 70], ["m-punta", "r-punta", [0.12, H + 0.12, 0], 1, 6]])) {
    const [px, py] = enPantalla(p), c = $(id), w = c.offsetWidth, h = c.offsetHeight, hueco = 110 * e;
    // en el celular van abajo, a los lados del tubo, y la raya sube; en lo ancho, a los lados de la flama
    const cx = angosta ? (lado < 0 ? 8 : innerWidth - w - 8) : px + lado * hueco - (lado < 0 ? w : 0), cy = angosta || lado < 0 ? bajo : py + sube * e - h / 2;
    c.style.left = cx + "px"; c.style.top = cy + "px";
    $(r).setAttribute("d", `M${px} ${py}L${angosta ? cx + w * (lado < 0 ? 0.8 : 0.4) : lado < 0 ? cx + w : cx} ${angosta ? cy : cy + h / 2}`);
  }
}

// ---------------------------------------------------------------- cada cuadro
let antes = 0;
function cuadro(ms) {
  requestAnimationFrame(cuadro); const real = ms - antes, dt = Math.min(real / 1000, 0.6); antes = ms; if (!(dt > 0)) return;      // en un equipo lento el viaje dura lo mismo, con menos cuadros
  T += dt; tFase += dt; C.paso(Math.min(dt, 0.05)); OL.cuadro(real);
  if (viaje) { viaje.t += dt / viaje.s; x = mezcla(viaje.de, viaje.a, suave(viaje.t)); if (viaje.t >= 1) { x = viaje.a; viaje = null; } }
  if (fase === "afuera" && x > 0.985 && viaje?.a !== 0) poner("dentro");
  if (fase === "dentro" && tFase > 2.8) poner("pregunta");
  const W = potencia(); H += (altoCono(W) - H) * (1 - Math.exp(-dt * 7)); sube += dt * (0.5 + 0.55 * H); fase3 += dt * (1 + H * 0.35);
  if (fase === "pregunta") {
    const v = C.valor("gas"); $("gas").value = v; $("gas").style.setProperty("--v", (v - 15) / 85); $("cuanto").textContent = Math.round(v) + " %";
    if (tMovio) { tMovio += dt; if (v > 82 && probo !== "mas") { probo = "mas"; dice("Más gas, más flama.", "Y el cerillo, igual. ¿Y con menos?"); tFase = 1; } else if (v < 50) { probo = "menos"; dice("La punta viene bajando.", "Sigue, ya casi."); } }
    $("abajo").classList.toggle("pista", tFase > 6 && v > 50);
    if (tFase > 9 && v > 50) dice("Prueba con menos gas.", "Baja la llave y mira la punta del cono.");
    calor = calentar(calor, H, dt); if (calor >= 1) { tPrendio = 0; poner("prendio"); S.suena("cerillo.prende"); navigator.vibrate?.([30, 40, 70]); C.soltar("gas"); }
  }
  if (tPrendio >= 0) { const t = tPrendio; tPrendio += dt; if (t < 0.9 && tPrendio >= 0.9) viajar(0, 2.4); if (t < 3.2 && tPrendio >= 3.2) poner("final"); }
  camara(dt);
  D.pintar({ ojo, ejes, desp, uTan: tan, uT: T % 1000, uFase: fase3, uH: H, uSube: sube, uPasos: N.pasos, uDentro: dentro(), uPrendio: tPrendio >= 0 && tPrendio < 1.6 && !quieto ? 1 : 0, uTi: Math.max(tPrendio, 0),
    uDestello: tPrendio < 0 ? 0 : Math.exp(-tPrendio * 3.4) * suave(tPrendio * 14), uArde: tPrendio < 0 ? 0 : suave(tPrendio / 0.8), uQuema: tPrendio < 0 ? 0 : suave(tPrendio / 1.6) });
  if (tPrendio > 4.2 && !guardado) { guardado = true; const c = document.createElement("canvas"), l = Math.min(lienzo.width, lienzo.height); c.width = c.height = 640; c.getContext("2d")?.drawImage(lienzo, (desp[0] + 1) / 2 * lienzo.width - l / 2, tope((1 - desp[1]) / 2 * lienzo.height - l / 2, 0, lienzo.height - l), l, l, 0, 0, 640, 640);
    cuaderno.hallazgo("pared", { imagen: c, alt: "La flama ya bajita: la punta del cono azul toca la cabeza del cerillo, que arde.", datos: [["Dentro del cono", "300 a 350 °C"], ["En la punta", "1200 a 1500 °C"]] }).catch(() => {}); }
  marcas(); lectura();
  // si el equipo no alcanza, menos puntos y menos pasos; nunca menos funciones
  if (N.cuadro(real)) medir();
}
function lectura() { if ($("lectura").hidden) return; const c = $("lectura"), py = (1 - desp[1]) / 2 * innerHeight, r = libre.alto * innerHeight / 2; c.style.left = (desp[0] + 1) / 2 * innerWidth - c.offsetWidth / 2 + "px"; c.style.top = py + r - c.offsetHeight - 14 + "px"; }

if (!D) { const i = new Image(); i.id = "respaldo"; i.src = "respaldo.webp"; i.alt = lienzo.getAttribute("aria-label"); lienzo.replaceWith(i); dice("El fuego está en la pared.", "Tu navegador no puede mostrar la flama por dentro."); $("paso-entrar").hidden = true; $("paso-final").hidden = false; $("otra").hidden = true; $("porque").innerHTML = "<strong>¿Por qué?</strong> El gas no arde dentro del cono: empieza a arder en la pared azul. Por eso el cerillo, en medio, no se prende."; }
else { medir(); document.fonts?.ready.then(medir); $("rayas").style.display = "none"; requestAnimationFrame(cuadro); }
/** @type {any} */ (globalThis).__flama = { C, estado: () => ({ fase, x, H, calor, gas: C.valor("gas"), tPrendio, escala: N.escala, pasos: N.pasos, probo }), medir };
