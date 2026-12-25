// COPIA del prototipo de la probeta de E (prototipo-probeta/prototipo.js, rama prototipos/e-probeta, 24 dic) para verla desde los ojos del personaje.
// Cambios de la copia: es un módulo que se prende y se apaga; el hilo termina en la mano; la vista lejana deja lugar para la mano; al final, «Mira tu cara».
import { crearAgua, CM_POR_ML, R_FUERA } from "./agua.js";
import { crearCalidad } from "../kit/calidad.js";
import { crearSonido } from "../kit/caquiztli.js";
import { alternarSonido, sonidoActivo } from "../kit/sonido.js";

/** alCuadro(estado): en cada cuadro, para colocar las manos; contesta si la mano ya tiene el hilo · alFinal(): terminó y quiere ver su reacción */
export function crearProbeta({ alCuadro = (_) => {}, alFinal = () => {} } = {}) {
let prendida = false, dedo = null;
const $ = (id) => /** @type {HTMLElement} */ (document.getElementById(id)), lienzo = /** @type {HTMLCanvasElement} */ ($("agua")), marcas = $("marcas");
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.movimientoReducido === "si";
const INICIO = 50, G = 981, sube = (v, a, b) => Math.min(b, Math.max(a, v));
// Los dos sólidos son ejemplos de la pieza (probeta.json, «muestras»): la piedra, 9 mL y 24 g; el tornillo de acero, 4 mL y 31 g
const SOLIDOS = {
  1: { nombre: "Piedra", masa: 24, vol: 9, medio: 2.0, hundido: (h) => { const u = sube(h / 4, 0, 1); return 9 * (3 * u * u - 2 * u ** 3); } },          // elipsoide
  2: { nombre: "Tornillo", masa: 31, vol: 4, medio: 2.58, hundido: (h) => sube(h / 4.6, 0, 1) * 2.8 + sube((h - 4.6) / 0.56, 0, 1) * 1.2 },          // vástago y cabeza
};
const ALTO0 = 24.75, TEXTOS = {
  liga: ["¿Hasta dónde subirá el agua?", "Vas a meter esta piedra. Arrastra la liga hasta donde creas que llegará."],
  baja: ["Ahora baja la piedra", "Arrástrala hasta que quede toda bajo el agua."],
  mira: null,
  liga2: ["El tornillo pesa más. ¿Subirá más?", "La piedra pesa 24 gramos y el tornillo, 31. Mueve la liga hasta donde creas."],
  baja2: ["Baja el tornillo", "Arrástralo hasta que quede todo bajo el agua."],
  fin: ["Pesa más y subió menos", "El agua no sabe cuánto pesa lo que metes. Solo se hace a un lado para dejarle lugar, y el tornillo ocupa menos."],
};
const nuevo = (x, tipo) => ({ x, tipo, y: ALTO0, vy: 0, meta: ALTO0, giro: 0, vg: 0, ml: INICIO, nivel: INICIO * CM_POR_ML, ola: [0, 0, 0], vola: [0, 0, 0], liga: INICIO + 2, tocada: false, dentro: false, listo: false });
let tubos = [nuevo(0, 1)], fase = "liga", burbujas = [], cam = null, k = 40, vista = { ox: 0, oy: 0, arriba: 0, abajo: 0 }, ultimo = null, t0 = 0, ocupado = 0, desde = 0, arriba = 1, llama = -1e9, W = 0, H = 0, pendiente = false;

const Q = crearCalidad({ alCambiar: () => ajustar() }), agua = crearAgua(lienzo, () => { $("sin3d").hidden = false; }), S = crearSonido({ pieza: "probeta" }), S2 = crearSonido({ pieza: "termometro" });
if (!agua) $("sin3d").hidden = false;

// ---- dónde queda cada cosa: el hueco libre entre los textos, y de ahí la cámara
function zona() {
  const ancha = W >= 900, d = $("dice").getBoundingClientRect(), b = $("sigue").hidden ? H - 14 : $("sigue").getBoundingClientRect().top - 10, f = $("fichas").hidden ? 0 : $("ficha0").offsetHeight + 10;
  vista = ancha ? { ox: W * 0.67, oy: H / 2, arriba: 12, abajo: H - 12 - f } : { ox: W / 2, oy: 0, arriba: d.bottom - 10, abajo: b - f }; vista.oy = (vista.arriba + vista.abajo) / 2;
}
const escala = () => +getComputedStyle($("app")).getPropertyValue("--e") || 1;
function meta() {
  const alto = vista.abajo - vista.arriba, ancho = W >= 900 ? W * 0.55 : W, dos = tubos.length > 1, T = tubos.at(-1), n = T.nivel;
  const cabe = dos && fase !== "fin" ? (W - vista.ox - 72 * escala()) / 3.45 : 1e3;                  // con dos probetas, la cifra de la liga también debe caber
  const lejos = { k: Math.min(alto / 26, ancho / (dos ? 8 : 5.4), cabe), y: 20.4 }, baja = { k: Math.min(alto / 21.5, ancho / (dos ? 8 : 5.4), cabe), y: 16.6 }, lee = fase === "fin" || fase === "mira", cerca = fase === "fin" ? { k: Math.min(alto / 11.6, ancho / 7.9), y: 10.05 } : { k: Math.min(alto / 9.4, ancho / (dos ? 7.9 : 6.2), cabe), y: 11.1 };   // al final caben enteros la piedra y el tornillo
  // mientras baja, caben la mano y el agua; se acerca a leer hasta que el sólido ya quedó hundido
  const va = lee ? cerca : baja, u = lee ? 1 : sube((ALTO0 - T.y) / (ALTO0 - n), 0, 1), s = u * u * (3 - 2 * u), kk = lejos.k + (va.k - lejos.k) * s;
  // que el agua no se salga nunca por abajo: a lo más queda a 2 cm del borde
  return { x: (dos ? 1.95 : 0) + (W >= 900 || lee ? 0 : 1.7), k: kk, y: Math.min(lejos.y + (va.y - lejos.y) * s, INICIO * CM_POR_ML - 2.2 + alto / 2 / kk) };
}
function ajustar() {
  if (W !== innerWidth) cam = null; W = innerWidth; H = innerHeight; const r = devicePixelRatio || 1, d = (Q.nivel === "alta" ? Math.max(1.6, Math.min(r, Q.dpr())) : Math.min(r, Q.dpr())) * (Q.nivel === "ligera" ? 0.75 : 1); const w = Math.round(W * d), h = Math.round(H * d), cambia = lienzo.width !== w || lienzo.height !== h; if (cambia) { lienzo.width = w; lienzo.height = h; }
  agua?.pasos(Q.nivel === "ligera" ? 30 : Q.nivel === "media" ? 48 : 90); marcas.setAttribute("viewBox", `0 0 ${W} ${H}`); zona();
  if (cambia && ultimo) agua?.dibuja({ ...ultimo, centro: [vista.ox, vista.oy] }); despierta();      // cambiar el tamaño borra el lienzo: se pinta ahí mismo, sin un cuadro vacío
}

// ---- física: el sólido cuelga de un hilo y sigue al dedo con su peso; el agua sube justo lo que él ocupa, y se mece
const W1 = 37, W0 = 48;                                                                         // rad/s del vaivén y de la ola redonda: ω² = g·κ, con κ = 1.84/R y 3.83/R
function fisica(T, dt) {
  const s = SOLIDOS[T.tipo], bajo = T.y - s.medio, w = bajo < T.nivel ? 7 : 11, v0 = T.vy;
  T.vy += (w * w * (T.meta - T.y) - 2 * w * T.vy) * dt; T.y += T.vy * dt;
  T.vg += (-(G / 12) * T.giro - (bajo < T.nivel ? 6 : 1.2) * T.vg) * dt; T.giro = sube(T.giro + T.vg * dt, -0.07, 0.07); if (Math.abs(T.giro) >= 0.07) T.vg *= -0.3;
  let ml = INICIO; for (let i = 0; i < 6; i++) ml = INICIO + s.hundido(ml * CM_POR_ML - (T.y - s.medio)); T.ml = ml; T.nivel = ml * CM_POR_ML;
  if (!T.dentro && T.y - s.medio < T.nivel) { T.dentro = true; const f = sube(-T.vy / 22, 0.25, 1); T.vola[2] -= 5.5 * f; T.vola[0] += 3 * f * (T.giro >= 0 ? 1 : -1); T.vola[1] += 1.6 * f; S2.suena("termometro.sumerge", { fuerza: 0.4 + 0.6 * f }); S.suena("gota.cae", { fuerza: f }); burbujea(T, Math.round(5 + 7 * f)); navigator.vibrate?.(12); }
  if (T.dentro) { T.vola[2] += (T.vy - v0) * 0.035; T.vola[0] += T.vg * 0.05; }
  for (const [i, om, am] of [[0, W1, 3.4], [1, W1, 3.4], [2, W0, 4.6]]) { T.vola[i] += (-om * om * T.ola[i] - 2 * am * T.vola[i]) * dt; T.ola[i] = sube(T.ola[i] + T.vola[i] * dt, -0.16, 0.16); }
}
function burbujea(T, n) { const s = SOLIDOS[T.tipo]; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, r = (T.tipo === 1 ? 1.08 : 0.6) * (0.75 + 0.25 * Math.random()); burbujas.push({ tubo: tubos.indexOf(T), T, a, x: Math.cos(a) * r, z: Math.sin(a) * r, y: T.y - s.medio * (0.2 + 0.9 * Math.random()), r: 0.025 + 0.045 * Math.random() ** 2, espera: Math.random() * 1.6 }); } }
function mueveBurbujas(dt) {
  for (const b of burbujas) { b.espera -= dt; if (b.espera > 0) continue; b.a += dt * 14; b.y += dt * (9 + 90 * b.r); b.x += Math.cos(b.a) * 0.006; }                    // suben más despacio que en el agua real, para que se alcancen a ver
  burbujas = burbujas.filter((b) => b.y < b.T.nivel - b.r);
}

// ---- lo que va dibujado encima: la escala, la liga y las medidas
function pinta() {
  const D = 70, px = (x, y, z = 0) => { const s = D / (D - z); return [vista.ox + (x - cam.x) * s * k, vista.oy - (y - cam.y) * s * k]; }, f1 = (v) => v.toFixed(1), frente = (x) => Math.sqrt(Math.max(0, R_FUERA * R_FUERA - x * x));
  const arco = (T, y, a, b, n = 6) => { let d = ""; for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n, p = px(T.x + x, y, frente(x)); d += (i ? "L" : "M") + f1(p[0]) + " " + f1(p[1]); } return d; };
  const dentro = (y) => { const p = vista.oy - (y - cam.y) * k; return p > vista.arriba + k * 0.3 && p < vista.abajo - k * 0.3; }; let h = "", cifras = "", d1 = "", d5 = "", d10 = "";
  for (const T of tubos) { for (let m = 2; m <= 100; m++) { const y = m * CM_POR_ML; if (!dentro(y)) continue; if (m % 10 === 0) d10 += arco(T, y, -1.12, 0.02); else if (m % 5 === 0) d5 += arco(T, y, -1.12, -0.3); else d1 += arco(T, y, -1.12, -0.58); }
    for (let m = 10; m <= 100; m += 10) { const y = m * CM_POR_ML; if (!dentro(y - 0.3) || !dentro(y + 0.3)) continue; const p = px(T.x + 0.14, y, 1.4); cifras += `<text x="${f1(p[0])}" y="${f1(p[1] + k * 0.23)}" font-size="${f1(k * 0.63)}" stroke-width="${f1(k * (Math.abs(T.liga - m) < 2 ? 0.15 : 0.07))}"${m === 100 ? ` textLength="${f1(k * 0.98)}" lengthAdjust="spacingAndGlyphs"` : ""}>${m}</text>`; } }
  h = `<path class="raya" stroke-width="${f1(k * 0.036)}" d="${d1}"/><path class="raya" stroke-width="${f1(k * 0.044)}" d="${d5}"/><path class="raya" stroke-width="${f1(k * 0.056)}" d="${d10}"/>`;
  const e = escala();
  tubos.forEach((T, i) => {
    const y = T.liga * CM_POR_ML, activa = (fase === "liga" || fase === "baja") && i === 0 || (fase === "liga2" || fase === "baja2") && i === 1; if (!dentro(y)) return;
    h += `<path class="sombra" stroke-width="${f1(k * 0.2)}" d="${arco(T, y - 0.05, -1.45, 1.45, 14)}"/><path class="banda" stroke-width="${f1(k * 0.13)}" d="${arco(T, y, -1.45, 1.45, 14)}"/>`;
    if (!activa && fase !== "mira") return; const g = 1 + 0.35 * Math.max(0, 1 - (performance.now() - llama) / 500), p = px(T.x + R_FUERA, y, 0), a = 56 * e * g, b = 44 * e * g, x = p[0] + 6;
    h += `<rect class="asa" x="${f1(x)}" y="${f1(p[1] - b / 2)}" width="${f1(a)}" height="${f1(b)}" rx="${f1(b / 2)}"/><text class="cifra" x="${f1(x + a / 2)}" y="${f1(p[1] + 7.6 * e)}" font-size="${f1(21 * e)}">${Math.round(T.liga)}</text>`;
    if (!T.tocada) { const m = quieto ? 0 : Math.sin(performance.now() / 260) * 4, z = p[1] - b / 2 - 12 * e - m, c = x + a / 2; h += `<path class="flecha" stroke-width="${f1(4 * e)}" d="M${f1(c - 9 * e)} ${f1(z)}l${f1(9 * e)} ${f1(-9 * e)}l${f1(9 * e)} ${f1(9 * e)}"/>`; }
  });
  h += cifras;                                                                                    // las cifras van encima de la liga: nunca se borran
  if (fase === "baja" || fase === "baja2") { const T = tubos.at(-1), s = SOLIDOS[T.tipo]; if (!T.listo) { const p = px(T.x - R_FUERA, T.y - s.medio, 0), m = quieto ? 0 : Math.sin(performance.now() / 260) * 5, x = p[0] - 26 * e, y = p[1] - 20 * e + m; h += `<path class="flecha" stroke-width="${f1(5 * e)}" d="M${f1(x)} ${f1(y - 34 * e)}v${f1(34 * e)}m${f1(-11 * e)} ${f1(-11 * e)}l${f1(11 * e)} ${f1(11 * e)}l${f1(11 * e)} ${f1(-11 * e)}"/>`; } }
  if (fase === "mira" || fase === "fin") tubos.forEach((T, i) => {                                                  // de dónde a dónde subió
    const lado = i ? 1 : -1, a = px(T.x + lado * R_FUERA, INICIO * CM_POR_ML), b = px(T.x + lado * R_FUERA, T.nivel), x = a[0] + lado * 9 * e, u = sube((performance.now() - desde) / 500, 0, 1), y = a[1] + (b[1] - a[1]) * (quieto ? 1 : u);
    h += `<path class="medida" stroke-width="${f1(3 * e)}" d="M${f1(x - lado * 6 * e)} ${f1(a[1])}H${f1(x)}V${f1(y)}H${f1(x - lado * 6 * e)}"/>`;
    if (fase === "mira") h += `<text class="cuanto" text-anchor="end" x="${f1(x - 9 * e)}" y="${f1((a[1] + b[1]) / 2 + 8 * e)}" font-size="${f1(24 * e)}" stroke-width="3">9 mL</text>`;
  });
  marcas.innerHTML = h;
  const T = tubos.at(-1), li = $("liga"), cu = $("cuelga"), pl = px(T.x, T.liga * CM_POR_ML), ps = px(T.x, T.y), s = SOLIDOS[T.tipo], coloca = (el, x, y, w, al) => { el.style.left = x - w / 2 + "px"; el.style.top = y - al / 2 + "px"; el.style.width = w + "px"; el.style.height = al + "px"; };
  const pone = fase.startsWith("liga"); li.hidden = !(fase === "liga" || fase === "liga2" || ((fase === "baja" || fase === "baja2") && !T.dentro)); cu.hidden = fase === "mira" || fase === "fin";
  // mientras se pone la liga, todo el tubo sirve: basta tocar a la altura que se cree
  const p80 = px(T.x, 80 * CM_POR_ML)[1], p45 = px(T.x, 45 * CM_POR_ML)[1]; coloca(li, pl[0] + 36 * e, pone ? (p80 + p45) / 2 : pl[1], 2 * R_FUERA * k + 90 * e, pone ? p45 - p80 + 58 * e : 58 * e); coloca(cu, ps[0], ps[1], Math.max(120, 3.4 * k), 2 * s.medio * k + 50); li.setAttribute("aria-valuenow", String(Math.round(T.liga))); cu.setAttribute("aria-valuenow", String(Math.round(sube((T.y - 8) / (ALTO0 - 8), 0, 1) * 100)));
  if (fase === "fin") tubos.forEach((q, i) => { const p = px(q.x, 0); $("ficha" + i).style.left = p[0] + "px"; $("ficha" + i).style.top = vista.abajo + 6 + "px"; });
}

// ---- un cuadro. Si ya nada se mueve, se deja de dibujar: el cel descansa
function cuadro(ahora) {
  pendiente = false; const dt = Math.min(0.05, (ahora - t0) / 1000 || 0.016); t0 = ahora;
  for (let i = 0; i < 6; i++) for (const T of tubos) fisica(T, dt / 6); mueveBurbujas(dt);
  const m = meta(); if (!cam || quieto) { cam = { x: m.x, y: m.y }; k = m.k; } else { const a = 1 - Math.exp(-dt * 5); cam.x += (m.x - cam.x) * a; cam.y += (m.y - cam.y) * a; k += (m.k - k) * a; }
  const T = tubos.at(-1), s = SOLIDOS[T.tipo]; if (!T.listo && T.dentro && T.y + s.medio < T.nivel + 0.04) { T.listo = true; T.meta = Math.min(T.meta, T.nivel - s.medio - 0.6); ocupado = ahora; setTimeout(() => pasa(fase === "baja" ? "mira" : "fin"), quieto ? 200 : 1100); }
  const mano = Math.max(T.y + s.medio + 3.2, 22.4 + 1.1); const tiene = alCuadro({ fase, cam, k, vista, T, mano, dedo, W, H, medio: s.medio });
  arriba += ((tiene ? 0 : 1) - arriba) * (quieto ? 1 : 1 - Math.exp(-dt * 7)); const tope = mano - T.y + 16 * arriba;      // mientras la mano no lo toma, el hilo viene de arriba; al tomarlo, la punta baja hasta los dedos
  agua?.dibuja(ultimo = { tope: tubos.length > 1 ? [0, tope] : [tope, 0], centro: [vista.ox, vista.oy], k, dist: 70, t: quieto ? 0 : ahora / 1000, ojo: [cam.x, cam.y], tubos, burbujas: burbujas.filter((b) => b.espera <= 0) }); pinta(); Q.cuadro?.(ahora);
  const vivo = Math.abs(arriba - (tiene ? 0 : 1)) > 0.01 || Math.abs(m.k - k) > 0.05 || Math.abs(m.y - cam.y) > 0.003 || Math.abs(m.x - cam.x) > 0.003 || burbujas.length || tubos.some((q) => Math.abs(q.vy) > 0.01 || Math.abs(q.meta - q.y) > 0.004 || Math.max(...q.ola.map(Math.abs)) > 0.0015 || Math.abs(q.giro) > 0.002) || ahora - ocupado < 1500 || (!quieto && (!T.tocada || (!T.listo && fase.startsWith("baja"))));
  if (vivo) despierta();
}
function despierta() { if (pendiente || !prendida) return; pendiente = true; requestAnimationFrame(cuadro); }

// ---- los pasos
function dice(titulo, texto, boton = "") { $("titulo").textContent = titulo; $("texto").innerHTML = texto; $("sigue").textContent = boton; $("sigue").hidden = !boton; $("fichas").hidden = fase !== "fin"; }
function pasa(f) {
  fase = f; desde = ocupado = performance.now(); const T = tubos.at(-1); if (f === "mira" || f === "fin") T.meta = T.nivel - SOLIDOS[T.tipo].medio - 0.5;
  if (f === "mira") { const d = Math.round(T.liga) - 59; dice("El agua llegó a 59", `Subió 9: la piedra ocupa <b>9 mililitros</b>. ${d === 0 ? "Tu liga quedó justo ahí." : `Tu liga quedó en ${Math.round(T.liga)}, ${Math.abs(d)} ${d > 0 ? "arriba" : "abajo"}.`}`, "Ahora, un tornillo"); }
  else dice(f === "fin" && T.liga < 59 ? "Lo viste venir: subió menos" : TEXTOS[f][0], TEXTOS[f][1], f === "fin" ? "Mira tu cara" : "");
  if (f === "fin") { $("ficha0").innerHTML = "<b>9 mL</b>Piedra, 24 g"; $("ficha1").innerHTML = "<b>4 mL</b>Tornillo, 31 g"; }
  $("cuelga").setAttribute("aria-label", `Altura ${T.tipo === 1 ? "de la piedra" : "del tornillo"}: baja con la flecha de abajo`);
  marcas.setAttribute("aria-label", tubos.map((q) => `Probeta con agua hasta ${Math.round(q.ml)} mililitros`).join(". ")); zona(); despierta();
}
$("sigue").onclick = () => { if (fase === "mira") { tubos.push(nuevo(3.95, 2)); S.suena("probeta.asienta"); pasa("liga2"); } else alFinal(); };
$("sonido").onclick = () => { alternarSonido(); $("sonido").setAttribute("aria-pressed", String(sonidoActivo())); }; $("sonido").setAttribute("aria-pressed", String(sonidoActivo()));

// ---- las manos
function ponLiga(v) { const T = tubos.at(-1), a = Math.round(T.liga); T.liga = sube(v, 45, 80); T.tocada = true; if (Math.round(T.liga) !== a) { S.suena("protector.cambia", { fuerza: 0.12 }); navigator.vibrate?.(3); } ocupado = performance.now(); despierta(); }
function sueltaLiga() { const T = tubos.at(-1); T.liga = Math.round(T.liga); if (fase === "liga") pasa("baja"); else if (fase === "liga2") pasa("baja2"); despierta(); }
function mueveSolido(dy, dx = 0) { const T = tubos.at(-1), s = SOLIDOS[T.tipo];
  if (fase.startsWith("liga")) { T.meta = sube(T.meta + dy, ALTO0 - 0.35, ALTO0 + 0.3); T.vg += dx * 0.5; if (performance.now() - llama > 1500) { llama = performance.now(); $("texto").textContent = "Primero la liga: toca el tubo a la altura donde creas que llegará el agua."; zona(); } ocupado = performance.now(); despierta(); return; }   // jala antes de predecir: se mueve tantito y la liga lo llama
  T.meta = sube(T.meta + dy * 1.3, 6.6, ALTO0 + 0.4); T.vg += dx * 0.5; if (T.dentro && Math.abs(dx) > 0.12 && Math.abs(T.giro) > 0.06) S.suena("solido.resbala", { fuerza: T.tipo === 2 ? 0.5 : 0.25 }); if (T.listo) T.meta = Math.min(T.meta, T.nivel - s.medio - 0.3); ocupado = performance.now(); despierta(); }
/** Si lo suelta ya medio hundido, termina de bajar solo: nadie se atora por unos milímetros. */
function sueltaSolido() { const T = tubos.at(-1), s = SOLIDOS[T.tipo]; if (fase.startsWith("baja") && T.dentro && !T.listo && T.y < T.nivel) { T.meta = T.nivel - s.medio - 0.6; ocupado = performance.now(); despierta(); } }
function arrastra(el, mueve, suelta = () => {}, pulsa = (_) => {}) {
  let y = null, x = 0; el.addEventListener("pointerdown", (e) => { dedo = [e.clientX, e.clientY, el.id]; y = e.clientY; x = e.clientX; el.setPointerCapture(e.pointerId); pulsa(e.clientY); });
  el.addEventListener("pointermove", (e) => { if (y === null) return; dedo = [e.clientX, e.clientY, el.id]; mueve((y - e.clientY) / k, (e.clientX - x) / k); y = e.clientY; x = e.clientX; });
  for (const n of ["pointerup", "pointercancel"]) el.addEventListener(n, () => { if (y === null) return; y = null; dedo = null; suelta(); });
}
arrastra($("liga"), (d) => ponLiga(tubos.at(-1).liga + d / CM_POR_ML), () => tubos.at(-1).tocada && sueltaLiga(), (y) => { const T = tubos.at(-1), v = (cam.y + (vista.oy - y) / k) / CM_POR_ML; if (fase.startsWith("liga") && Math.abs(v - T.liga) * CM_POR_ML * k > 26) ponLiga(v); }); arrastra($("cuelga"), mueveSolido, sueltaSolido);
const flecha = (e) => ({ ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5 })[e.key] || 0;
$("liga").addEventListener("keydown", (e) => { const f = flecha(e); if (f) { e.preventDefault(); ponLiga(Math.round(tubos.at(-1).liga) + f); } else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sueltaLiga(); $("cuelga").focus(); } });
$("cuelga").addEventListener("keydown", (e) => { const f = flecha(e); if (f) { e.preventDefault(); mueveSolido(f * 0.8); } });
addEventListener("resize", ajustar); document.fonts?.ready.then(() => { zona(); despierta(); });

return {
  puede: !!agua, aguaLista: () => !agua || agua.lista(), calidad: Q, suena: S,
  prende() { prendida = true; tubos = [nuevo(0, 1)]; burbujas = []; cam = null; pasa("liga"); ajustar(); }, apaga() { prendida = false; },
  ver: () => ({ fase, tubos, k, cam, vista, calidad: Q.nivel }), liga: (v) => { ponLiga(v); sueltaLiga(); }, ponLiga, baja: (y) => { tubos.at(-1).meta = y; ocupado = performance.now(); despierta(); }, toca: (d) => { dedo = d; despierta(); },
};
}
