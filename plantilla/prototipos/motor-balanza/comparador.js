// Página de prueba: el mismo objeto con el motor de hoy y con el mejorado. Se gira, se abre, se prende y se mide.
import * as THREE from "three";
import { farol } from "./formas/farol.js";
import { soplaluz } from "./formas/soplaluz.js";

const $ = (x) => document.getElementById(x), HACE = { farol, soplaluz }, NOMBRE = { farol: "Farol de cuarzo", soplaluz: "Soplaluz" }, ACCION = { farol: "Girar la llave", soplaluz: "Soplar" }, NIVELES = ["ligera", "alta", "deluxe"], DICE = { ligera: "Ligera", alta: "Alta", deluxe: "Deluxe" };
const S = { pieza: "farol", motor: "mejorado", nivel: "deluxe", noche: true, corte: 0, az: 20, el: 17, acerca: 1 };
const quieto = matchMedia("(prefers-reduced-motion: reduce)"), motores = {}, trae = { hoy: () => import("./motor/hoy.js"), mejorado: () => import("./motor/mejorado.js") };
let E = null, R = null, lienzo = null, turno = 0, sucio = true, cuadro = 1e9, anda = 0, anima = null, ultimo = 0, armar = 0, ocupada = false; const cps = [];
const cam = new THREE.PerspectiveCamera(26, 1, 0.03, 8), mira = new THREE.Vector3();

// ---------------------------------------------------------------- armar y soltar
function suelta() { anima = null; E?.soltar(); R?.dispose(); R?.forceContextLoss(); lienzo?.remove(); E = R = lienzo = null; }
async function monta() {
  const mio = ++turno; $("carga").hidden = false; $("dato").textContent = "Armando…"; pintaBotones(); await new Promise((ok) => setTimeout(ok, 40));
  const m = motores[S.motor] ??= await trae[S.motor](); if (mio !== turno) return;
  suelta(); const t0 = performance.now(), mejor = S.motor === "mejorado";
  R = new THREE.WebGLRenderer({ antialias: mejor ? S.nivel === "ligera" : S.nivel === "alta", alpha: !mejor, powerPreference: "high-performance" }); lienzo = R.domElement; $("lienzo").append(lienzo);
  R.setPixelRatio(Math.min(devicePixelRatio, m.DPR[S.nivel])); R.setSize(innerWidth, innerHeight, false); R.info.autoReset = false;
  lienzo.addEventListener("webglcontextlost", (e) => { if (lienzo === e.target) { e.preventDefault(); $("dato").textContent = "El celular quitó la tarjeta gráfica. Toca una calidad para volver a armar."; E = null; } });
  E = (mejor ? m.motorMejorado : m.motorHoy)({ renderer: R, hacer: HACE[S.pieza], nivel: S.nivel, noche: S.noche });
  for (const b of E.modelo.burbujas ?? []) E.nodos[b].visible = false;
  if (S.corte) E.corte(S.corte); encuadra(); E.pinta(cam, 0, 0); R.getContext().finish(); armar = Math.round(performance.now() - t0); $("carga").hidden = true; toca();
}
function encuadra() {
  if (!E) return; const V = E.modelo.vista, W = innerWidth, H = innerHeight, ancha = W >= 900, abajo = ancha ? 24 : H - $("panel").getBoundingClientRect().top + 6, arriba = 72, libre = Math.max(160, H - abajo - arriba), lado = ancha ? W - 430 : W;
  const t = Math.tan(V.angulo * Math.PI / 360), a = S.az * Math.PI / 180, e = S.el * Math.PI / 180, d = Math.max(V.alto / 2 / t * H / libre, (V.ancho ?? V.alto * 0.62) / 2 / t / (lado / H)) / S.acerca;
  mira.set(...V.mira); cam.fov = V.angulo; cam.aspect = W / H; cam.position.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(d).add(mira); cam.lookAt(mira); cam.setViewOffset(W, H, ancha ? 215 : 0, (abajo - arriba) / 2, W, H); cam.updateMatrixWorld(); E.foco = mira;
}
// ---------------------------------------------------------------- dibujar solo si hace falta
function toca() { sucio = true; cuadro = 1; if (!anda) { ultimo = 0; anda = requestAnimationFrame(bucle); } }
function bucle(t) {
  anda = 0; if (!E) return; let sigue = false;
  if (anima) { sucio = true; if (!anima(t)) anima = null; }
  if (sucio) { sucio = false; encuadra(); R.info.reset(); E.pinta(cam, t / 1000, 0); if (ultimo) { cps.push(t - ultimo); if (cps.length > 40) cps.shift(); } ultimo = t; cuadro = 1; sigue = true; if (cps.length > 8 && !ocupada) { const m = [...cps].sort((a, b) => a - b)[cps.length >> 1]; dice(`${Math.round(1000 / m)} cuadros por segundo`); } }
  else if (cuadro <= (E.afina || 0) && !dedos.size) { ultimo = 0; E.pinta(cam, 0, cuadro++); sigue = true; }
  else if (dedos.size) { ultimo = 0; sigue = true; }
  else { cps.length = 0; if (!ocupada) dice("Quieta: 0 dibujos"); }
  if (sigue || anima) anda = requestAnimationFrame(bucle);
}
const dice = (x) => { const s = /Quieta/.test(x) ? `${x} · ${Math.round(E.modelo.triangulos() / 1000)} mil triángulos` : x; if ($("dato").textContent !== s) $("dato").textContent = s; };
// ---------------------------------------------------------------- dedos
const dedos = new Map(); let sep = 0;
$("lienzo").addEventListener("pointerdown", (e) => { $("lienzo").setPointerCapture(e.pointerId); dedos.set(e.pointerId, [e.clientX, e.clientY]); sep = 0; document.body.classList.add("moviendo"); });
$("lienzo").addEventListener("pointermove", (e) => { const p = dedos.get(e.pointerId); if (!p || ocupada) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; dedos.set(e.pointerId, [e.clientX, e.clientY]);
  if (dedos.size === 1) { S.az -= dx * 0.42; S.el = Math.min(72, Math.max(3, S.el + dy * 0.3)); } else { const [a, b] = [...dedos.values()], s = Math.hypot(a[0] - b[0], a[1] - b[1]); if (sep) S.acerca = Math.min(4, Math.max(1, S.acerca * s / sep)); sep = s; } toca(); });
for (const n of ["pointerup", "pointercancel"]) $("lienzo").addEventListener(n, (e) => { dedos.delete(e.pointerId); sep = 0; if (!dedos.size) document.body.classList.remove("moviendo"); if (E && !anda) anda = requestAnimationFrame(bucle); });
$("lienzo").addEventListener("wheel", (e) => { e.preventDefault(); S.acerca = Math.min(4, Math.max(1, S.acerca * Math.exp(-e.deltaY * 0.0012))); toca(); }, { passive: false });
$("lienzo").addEventListener("dblclick", () => { S.acerca = 1; S.az = 20; S.el = 17; toca(); });
// ---------------------------------------------------------------- lo que hace cada objeto
const suave = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); }, base = { noche: 1, dia: 0.16 };
function accion() {
  if (!E || anima) return; const N = E.nodos, t0 = performance.now(), reposo = S.noche ? base.noche : base.dia;
  if (S.pieza === "farol") { const g0 = ["llave", "cuerda", "engrane_a", "engrane_b", "engrane_c", "engrane_d", "martillo"].map((n) => [N[n], N[n].rotation.x, N[n].rotation.z]);
    anima = (t) => { const s = (performance.now() - t0) / 1000, k = suave(s / 2.2) * 1.0, golpe = Math.exp(-(((s - 2.35) / 0.16) ** 2)), v = k * Math.PI * 2; const giros = [0, v * 0.5, v * 0.5, -v * 0.5 * 30 / 9, v * 0.5 * 30 / 9 * 22 / 15, -v * 0.5 * 30 / 9 * 22 / 12, golpe * 0.16];
      g0.forEach(([n, x, z], i) => { if (i === 0) n.rotation.x = x + v * 2; else n.rotation.z = z + giros[i]; });
      E.luz?.(s < 2.35 ? reposo * (1 - 0.72 * suave(s / 1.2)) : reposo * 0.28 + (reposo * 0.72 + (S.noche ? 0.75 : 1.1) * Math.exp(-(s - 2.35) * 1.5)) * suave((s - 2.35) / 0.1)); E.movio(); void t;
      if (s < 4.6) return true; g0.forEach(([n, x, z]) => { n.rotation.x = x; n.rotation.z = z; }); E.luz?.(reposo); E.movio(); return false; }; }
  else { const B = E.modelo.burbujas.map((n, i) => ({ n: N[n], sale: 0.35 + i * 0.17, r: 0.55 + ((i * 37) % 10) / 9, vx: 0.028 + ((i * 53) % 7) / 260, vz: (((i * 29) % 9) - 4) / 210, sube: 0.03 + ((i * 17) % 8) / 230 })), [bx, by, bz] = E.modelo.boca, gz = N.gatillo.rotation.z, az = N.aguja.rotation.z, fx = N.fuelle.scale.x;
    anima = () => { const s = (performance.now() - t0) / 1000, p = suave(s / 0.3) * (1 - suave((s - 1.5) / 0.7)); N.gatillo.rotation.z = gz - p * 0.3; N.fuelle.scale.x = fx * (1 - 0.42 * p); N.aguja.rotation.z = az - p * 1.9; E.luz?.(reposo + p * (S.noche ? 0.5 : 0.25)); let queda = s < 2.4;
      for (const b of B) { const q = s - b.sale, vida = 3.4; b.n.visible = q > 0 && q < vida; if (!b.n.visible) { queda ||= q <= 0; continue; } queda = true; const f = 1 - Math.exp(-q * 1.5), c = b.r * suave(q / 0.45) * (q > vida - 0.12 ? 1 + (q - vida + 0.12) * 4 : 1); b.n.scale.setScalar(c); b.n.position.set(bx + 0.008 + b.vx * f * 2.1 + 0.004 * Math.sin(q * 2 + b.r * 9), by + b.sube * q + 0.004 * Math.sin(q * 3 + b.r * 5), bz + b.vz * f * 2 + 0.003 * Math.cos(q * 2.3 + b.r * 7)); }
      E.movio(); if (queda) return true; for (const b of B) b.n.visible = false; N.gatillo.rotation.z = gz; N.fuelle.scale.x = fx; N.aguja.rotation.z = az; E.luz?.(reposo); E.movio(); return false; }; }
  toca();
}
// ---------------------------------------------------------------- medir: gira 2.5 s cada motor y calidad, en este aparato
const medidas = [], espera = (f) => new Promise((ok) => requestAnimationFrame((t) => ok(f?.(t))));
async function medirUno() {
  await monta(); const az = S.az, D = []; let antes = 0; const t0 = performance.now(); await espera();
  while (performance.now() - t0 < 2600 && E) { await espera((t) => { S.az = az + (performance.now() - t0) * 0.1; encuadra(); E?.pinta(cam, 0, 0); if (antes && performance.now() - t0 > 400) D.push(t - antes); antes = t; }); }
  S.az = az; if (!E || !D.length) return null; const o = [...D].sort((a, b) => a - b), med = D.reduce((a, b) => a + b, 0) / D.length; return { motor: S.motor, nivel: S.nivel, cps: Math.round(1000 / med), lento: Math.round(o[Math.floor(o.length * 0.95)]), tri: E.modelo.triangulos(), armar, dpr: R.getPixelRatio() };
}
async function medir() {
  if (ocupada) return; ocupada = true; anima = null; const guarda = { ...S }, lista = []; $("mide").hidden = false; $("m-tit").textContent = `Midiendo: ${NOMBRE[S.pieza]}`; $("m-txt").textContent = "Tarda unos 25 segundos. No toques la pantalla."; $("m-cierra").disabled = $("m-copia").disabled = true; const tb = $("m-tabla").tBodies[0]; tb.replaceChildren();
  for (const motor of ["hoy", "mejorado"]) for (const nivel of NIVELES) { Object.assign(S, { motor, nivel }); const r = await medirUno().catch(() => null), tr = document.createElement("tr"), th = document.createElement("th"); th.textContent = `${motor === "hoy" ? "Hoy" : "Mejorado"}, ${DICE[nivel].toLowerCase()}`; tr.append(th); for (const x of r ? [r.cps, `${r.lento} ms`, r.tri.toLocaleString("es-MX")] : ["no abrió", "", ""]) { const td = document.createElement("td"); td.textContent = x; tr.append(td); } tb.append(tr); if (r) lista.push(r); }
  Object.assign(S, guarda); medidas.length = 0; medidas.push(...lista); await monta(); ocupada = false; $("m-tit").textContent = `${NOMBRE[S.pieza]}, en este aparato`; $("m-txt").textContent = `${innerWidth} × ${innerHeight} puntos. Tu pantalla marca el tope: 60, 90, 120 o 144.`; $("m-cierra").disabled = $("m-copia").disabled = false; toca();
}
const texto = () => [`${NOMBRE[S.pieza]}, ${S.noche ? "noche" : "día"}, ${innerWidth}×${innerHeight} @${devicePixelRatio}`, ...medidas.map((r) => `${r.motor} ${r.nivel}: ${r.cps} cps, lento ${r.lento} ms, ${r.tri} tri, armar ${r.armar} ms, dpr ${r.dpr}`), navigator.userAgent].join("\n");
// ---------------------------------------------------------------- botones
function pintaBotones() { document.body.dataset.tema = S.noche ? "oscuro" : "claro"; $("tit").textContent = NOMBRE[S.pieza]; $("accion").textContent = ACCION[S.pieza]; $("noche").setAttribute("aria-pressed", String(S.noche)); for (const k of ["pieza", "motor", "nivel"]) for (const b of $(`s-${k}`).children) b.setAttribute("aria-selected", String(b.dataset.v === S[k])); }
for (const k of ["pieza", "motor", "nivel"]) $(`s-${k}`).addEventListener("click", (e) => { const b = e.target.closest("[data-v]"); if (!b || ocupada) return; if (S[k] === b.dataset.v && E) return; S[k] = b.dataset.v; if (k === "pieza") S.acerca = 1; monta(); });
$("noche").innerHTML = ic("luz"); $("noche").addEventListener("click", () => { if (!ocupada) { S.noche = !S.noche; monta(); } });
$("corte").addEventListener("input", (e) => { S.corte = e.target.value / 100; e.target.style.setProperty("--v", S.corte); E?.corte(S.corte); toca(); });
$("accion").addEventListener("click", accion); $("medir").addEventListener("click", medir); $("m-cierra").addEventListener("click", () => { $("mide").hidden = true; }); $("m-copia").addEventListener("click", async (e) => { try { await navigator.clipboard.writeText(texto()); e.target.textContent = "Copiado"; } catch { e.target.textContent = "No se pudo copiar"; } setTimeout(() => { e.target.textContent = "Copiar"; }, 1600); });
addEventListener("resize", () => { if (R) { R.setSize(innerWidth, innerHeight, false); toca(); } });
window.__prueba = { S, monta, get E() { return E; }, get anda() { return !!anda; }, get cuadro() { return cuadro; }, accion, medir, toca, una() { encuadra(); E.pinta(cam, 0, 0); }, info: () => ({ llamadas: R.info.render.calls, geometrias: R.info.memory.geometries, texturas: R.info.memory.textures }) }; void quieto;
monta().catch((e) => { $("carga").hidden = true; $("dato").textContent = `No abrió: ${e.message}`; });
