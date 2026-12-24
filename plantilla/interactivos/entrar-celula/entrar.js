// «Entrar a la célula» (prototipo, carril B, 23 dic 2026). Un solo viaje, sin cortes:
//   microscopio → lente → campo real (foto a 400×) → una célula → adentro → y de regreso.
// Dos escenas y una sola cámara. El cambio de una a otra ocurre con el ojo pegado al lente, cuando las dos pintan
// exactamente lo mismo (campo.js). Lo que pasa adentro lo decide osmosis.js: aquí no hay ninguna animación grabada del agua.
import * as THREE from "three";
import { crearSonido } from "../kit/caquiztli.js";
import { crearCalidad } from "../kit/calidad.js";
import { crearAjustes } from "../kit/ajustes-pantalla.js";
import { movimientoReducido } from "../kit/ajustes.js";
import { crearCelula, pasoCelula, crearPorta, echarGota, pasoPorta, concentracionEn, PARAM as AGUA } from "../sub-celula-vegetal/comun/osmosis.js";
import { FOTO, FUENTES, celulas, dentroDe } from "./datos.js";
import { crearCampo, crearPlano } from "./campo.js";
import { crearAparato, LENTE, EJE, PUPILA } from "./aparato.js";
import { crearCelula3D } from "./celula3d.js";

const $ = (id) => /** @type {any} */ (document.getElementById(id)), Q_URL = new URLSearchParams(location.search);
const limita = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mezcla = (a, b, k) => a + (b - a) * k;
const suave = (a, b, x) => { const t = limita((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const FOV = 46, FOV_DENTRO = 74, RAPIDO = 2;                    // RAPIDO: el tiempo del agua va al doble de osmosis.js
const SITIO_MM = 4;                                            // a cuánto de la orilla del vidrio está esta célula
const SO = crearSonido({ pieza: "ph" });
$("fuentes").replaceChildren(...FUENTES.map(([t, d, u]) => { const li = document.createElement("li"), b = document.createElement("b"), a = document.createElement("a"); b.textContent = t; a.textContent = d; a.href = u; a.target = "_blank"; a.rel = "noopener"; li.append(b, a); return li; }));
$("credito").textContent = FOTO.credito;

// ---------------------------------------------------------------- estado
let etapa = "portada";                                          // portada · viaje · campo · entra · dentro · sale
let nivel = "alta", W = 1, H = 1, tan = 0.2, base = 0.2, D0 = 1000, sube = 0;      // sube: px que se sube la imagen para que el texto de abajo no la tape
let R, S1, S2, plano, U, celula = null, elegida = "A";
let p = 0, pMeta = 0, e = 0, eMeta = 0, foco = 9, focoMeta = 9, nitido = false, soltado = true;
const vista = { x: 0, y: 0, z: 1 }, mira = { yaw: 0, pitch: 0, vy: 0, vp: 0, avance: 0.17, avanceMeta: 0.17 };
const agua = { cel: crearCelula(), porta: crearPorta(), modo: "", quieto: 0, vAntes: 1, flujo: 0 };
const cam1 = new THREE.PerspectiveCamera(FOV, 1, 0.002, 6), cam2 = new THREE.PerspectiveCamera(FOV, 1, 0.4, 6000);
const reducido = () => movimientoReducido();

function poner(et) {
  etapa = et; document.body.dataset.etapa = et;
  const oscuro = et === "campo" || et === "entra" || et === "dentro" || (et === "sale" && p > 0.5);
  document.body.dataset.tema = oscuro ? "oscuro" : "claro";
  $("b-regresar").hidden = !(et === "campo" || et === "dentro"); $("b-regresar").setAttribute("aria-label", et === "dentro" ? "Salir de la célula" : "Regresar al microscopio");
  $("chapa").hidden = !(et === "campo" || et === "entra" || et === "dentro"); chapa();
  $("credito").hidden = et !== "campo"; $("enfoque").hidden = !(et === "campo" && !nitido); guiar();
}
/** qué se está viendo: la foto manda hasta que se abre la célula */
function chapa() { const t = etapa === "campo" || e < 0.3 ? "400× · foto real" : "Modelo · acelerado"; if ($("chapa").textContent !== t) $("chapa").textContent = t; }
/** una sola instrucción y, si hace falta, un solo botón */
function guiar() {
  const [t, b, principal = true] = {
    portada: ["Entra a una célula de cebolla.", "Empezar"],
    viaje: ["Desliza hacia arriba para acercarte al lente.", "Acercar", false],
    campo: nitido ? ["Toca una célula morada.", ""] : ["Enfoca hasta ver las orillas.", ""],
    entra: ["", ""], sale: ["", ""],
    dentro: { "": ["Estás dentro de la vacuola. Arrastra para mirar.", "Poner agua con sal"], sal: ["Afuera hay más sal: el agua sale.", ""], seca: ["La membrana se despegó de la pared.", "Poner agua"], agua: ["El agua regresa a la vacuola.", ""], llena: ["Llena otra vez: la membrana toca la pared.", "Salir de la célula"] }[agua.modo],
  }[etapa];
  if ($("haz").textContent !== t) $("haz").textContent = t; $("haz").hidden = !t;
  $("b-haz").hidden = !b; $("b-haz").textContent = b; $("b-haz").classList.toggle("principal", principal); $("b-haz").classList.toggle("sobre", !principal);
}

// ---------------------------------------------------------------- arranque: el 3D se pide al tocar «Empezar»
const Q = crearCalidad({ alCambiar: () => { if (R) { if (Q.nivel === "ligera") nivel = "ligera"; ajustar(); } } });
nivel = ["ligera", "alta", "deluxe"].includes(Q_URL.get("calidad") || "") ? /** @type {string} */ (Q_URL.get("calidad")) : Q.nivel === "ligera" ? "ligera" : "alta";
const dpr = () => Math.min(devicePixelRatio || 1, { ligera: 1, alta: Q.nivel === "media" ? 1.5 : 2, deluxe: 2.5 }[nivel]);

export async function empezar() {
  R = new THREE.WebGLRenderer({ canvas: $("lienzo"), antialias: nivel !== "ligera", alpha: true, powerPreference: "high-performance" });
  R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1; R.autoClear = true;
  const foto = await new THREE.TextureLoader().loadAsync(new URL(FOTO.archivos[nivel], import.meta.url).href);
  U = crearCampo(foto); S1 = await crearAparato(R, U, { nivel });
  S2 = new THREE.Scene(); plano = crearPlano(U); S2.add(plano.malla);
  levantar("A"); ajustar();
  poner("viaje"); requestAnimationFrame(ciclo);
  $("lienzo").classList.add("listo"); $("fija").classList.add("se-va"); setTimeout(() => { $("fija").hidden = true; }, 600);
}
function levantar(id) {
  if (celula && elegida === id && celula.nivel === nivel) return;
  if (celula) { S2.remove(celula.grupo); celula.soltar(); }
  elegida = id;
  const vecinas = Object.values(celulas).filter((c) => c.id !== id).map((c) => ({ color: c.color, dentro: (x, y) => dentroDe(c.contorno, x, y) }));
  celula = Object.assign(crearCelula3D(celulas[id], { nivel, vecinas }), { nivel }); celula.grupo.visible = false; S2.add(celula.grupo); plano.recortar(id);
}
function ajustar() {
  W = innerWidth; H = innerHeight; R.setPixelRatio(dpr()); R.setSize(W, H, false);
  for (const c of [cam1, cam2]) c.aspect = W / H;
  const tv = Math.tan((FOV * Math.PI) / 360), ancha = W > H; base = Math.min(tv, (tv * W) / H); tan = base * (ancha ? 0.8 : 0.94); sube = Math.round(H * (ancha ? 0.085 : 0.03));
  for (const c of [cam1, cam2]) c.setViewOffset(W, H, 0, sube, W, H);
  D0 = FOTO.radioUm / tan; if (S1) S1.uL.uTan.value = tan;
}
addEventListener("resize", () => { if (R) ajustar(); });

// ---------------------------------------------------------------- la cámara
const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3(), ARRIBA = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);
const q0 = new THREE.Quaternion(), qA = new THREE.Quaternion(), q1 = new THREE.Quaternion(), M = new THREE.Matrix4(), giro = new THREE.Quaternion(), O = new THREE.Vector3();
const hacia = (q, dir, arriba) => q.setFromRotationMatrix(M.lookAt(O, dir, arriba));

function camaraMicro(t) {
  const k = suave(0, 1, p), chico = Math.min(1, W / H), d0 = 0.0375 / (2 * base * mezcla(0.5, 0.66, 1 - chico)), ac = Math.sin(t * 0.35) * 0.05 * (1 - k);
  v1.set(0.62 + ac, 0.62, 0.86).normalize();                      // de dónde se mira al empezar: de lado y desde arriba
  const a = suave(0, 0.86, p); v1.lerp(EJE, a).normalize();
  const d = d0 * Math.pow(PUPILA / d0, k);                        // acercarse a paso parejo: cada tanto, la mitad de lo que falta
  cam1.position.copy(LENTE).addScaledVector(v1, d);
  v2.copy(LENTE).addScaledVector(v3.set(-0.006, -0.036, -0.012), (1 - a) * (d0 / 0.19)); cam1.up.copy(ARRIBA); cam1.lookAt(v2);
  cam1.near = Math.max(0.0015, d * 0.08); cam1.fov = FOV; cam1.updateProjectionMatrix(); S1.uL.uCerca.value = suave(0.45, 0.95, p); S1.apagar(suave(0.84, 0.97, p));
}
function camaraCelula(t) {
  const c = celula, k1 = suave(0, 0.46, e), k2 = suave(0.3, 1, e), h = (Math.exp(-6 * e) - Math.exp(-6)) / (1 - Math.exp(-6)), D = D0 / vista.z;
  hacia(q0, v1.set(0, 0, -1), ARRIBA); if (e <= 0) { cam2.quaternion.copy(q0); cam2.position.set(vista.x, vista.y, D); cam2.fov = FOV; cam2.near = 1; cam2.updateProjectionMatrix(); return; }
  hacia(qA, v1.set(0, 0, -1), c.eje); hacia(q1, c.eje, Z);
  const u = c.xMin + c.LARGO * mira.avance; c.ojo(u, e < 0.75);
  v2.copy(c.centro).addScaledVector(c.eje, u); v2.x += Math.sin(t * 0.31) * 0.5; v2.z += Math.sin(t * 0.43) * 0.6 - 1;
  cam2.position.set(mezcla(vista.x, v2.x, suave(0, 0.55, e)), mezcla(vista.y, v2.y, suave(0, 0.55, e)), v2.z + (D - v2.z) * h);
  cam2.quaternion.copy(q0).slerp(qA, k1).slerp(q1, k2);
  const k = suave(0.8, 1, e); giro.setFromAxisAngle(Z, mira.yaw * k); cam2.quaternion.premultiply(giro); cam2.quaternion.multiply(giro.setFromAxisAngle(v1.set(1, 0, 0), mira.pitch * k));
  cam2.fov = mezcla(FOV, FOV_DENTRO, suave(0.25, 1, e)); cam2.near = mezcla(1, 0.4, suave(0.2, 0.5, e)); cam2.updateProjectionMatrix();
}

// ---------------------------------------------------------------- el agua: la decide osmosis.js
function ponerGota(sal) {
  agua.porta.papel.puesto = true; agua.porta.papel.mojado = 0; agua.porta.charco = 0;              // papel nuevo del otro lado: jala
  for (let i = 0; i < 4; i++) echarGota(agua.porta, sal ? AGUA.cSal : AGUA.cLlave);
  agua.modo = sal ? "sal" : "agua"; agua.quieto = 0; mira.avanceMeta = sal ? 0.035 : 0.17; guiar();      // con sal, la membrana lo rebasa y lo deja en el hueco
}
function correrAgua(dt) {
  if (!agua.modo) return;
  const V0 = agua.cel.V;
  for (let i = 0; i < 4; i++) { const h = (dt * RAPIDO) / 4; pasoPorta(agua.porta, h); pasoCelula(agua.cel, concentracionEn(agua.porta, SITIO_MM), h); }
  const dV = (agua.cel.V - V0) / Math.max(dt, 1e-3); agua.flujo += (-dV * 14 - agua.flujo) * limita(dt * 3);
  agua.quieto = Math.abs(dV) < 0.006 ? agua.quieto + dt : 0;
  if (agua.modo === "sal" && agua.cel.V < 0.6 && (agua.quieto > 0.6 || agua.cel.V < 0.44)) { agua.modo = "seca"; guiar(); }
  if (agua.modo === "agua" && agua.cel.V > 0.995 && agua.quieto > 0.8) { agua.modo = "llena"; guiar(); }
}

// ---------------------------------------------------------------- el nombre de lo que se mira
const spans = /** @type {HTMLElement[]} */ ([...$("nombres").children]);
function nombrar() {
  const listo = etapa === "dentro" && e > 0.995; if (!listo) { for (const s of spans) s.hidden = true; return; }
  const c = celula, suelta = agua.cel.V < 0.72, lista = [];
  lista.push(["Núcleo", c.nucleo, 0.55, c.radioNucleo]); if (!suelta) lista.push(["Citoplasma", c.medios[1], 0.95, 1.5]);
  for (const [u, v] of [[0.25, 0.5], [0.75, 0.5], [0.02, 0.6], [0.5, 0.4], [0.35, 0.55], [0.85, 0.45]]) lista.push(["Pared celular", c.sitio(u, v, 0), 1.25, 0, u, v]); if (c.U.uFuera.value) lista.push(["Vacuola", v3.copy(c.centro).addScaledVector(c.eje, c.punta() + 10).clone(), 0.8, 12]);
  let mejor = null, menor = 0.62;
  for (const x of lista) { v1.copy(x[1]).project(cam2); if (v1.z > 1 || Math.abs(v1.x) > 0.7 || v1.y < -0.25 || v1.y > 0.62) continue; const d = Math.hypot(v1.x * Math.min(1, W / H), v1.y) * x[2]; if (d < menor) { menor = d; mejor = x; } }
  const salen = []; if (mejor) { salen.push([mejor[0], mejor[1], mejor[3]]); if (mejor.length > 4) salen.push([suelta ? "Membrana" : "Citoplasma", c.sitio(mejor[4], mejor[5] - 0.16), 0]); }
  spans.forEach((s, i) => {
    const x = salen[i]; if (!x) { s.hidden = true; return; }
    v1.copy(x[1]); v1.z += x[2]; v1.project(cam2); if (v1.z > 1 || Math.abs(v1.x) > 0.86) { s.hidden = true; return; }
    if (s.textContent !== x[0]) s.textContent = x[0]; s.hidden = false;
    s.style.transform = `translate(calc(${((v1.x * 0.5 + 0.5) * W).toFixed(1)}px - 50%), calc(${((0.5 - v1.y * 0.5) * H).toFixed(1)}px - 100% - 20px))`;
  });
}
function senalar() {
  const s = $("senal"); s.classList.toggle("sube", etapa === "viaje");
  if (etapa === "viaje" && p < 0.04) { v1.copy(LENTE).project(cam1); } else if (etapa === "campo" && nitido && e === 0) { const c = celulas.A.contorno, m = c.reduce((a, q) => [a[0] + q[0] / c.length, a[1] + q[1] / c.length], [0, 0]); v1.set(m[0], m[1], 0).project(cam2); } else { s.hidden = true; return; }
  s.hidden = false; s.style.left = `${(v1.x * 0.5 + 0.5) * W}px`; s.style.top = `${(0.5 - v1.y * 0.5) * H}px`;
}

// ---------------------------------------------------------------- el ciclo
let tAntes = 0, reloj = 0, tEntra = 0;
const hold = Q_URL.has("captura");                               // las pruebas mueven el tiempo a mano (__entrar.paso)
function ciclo(ms) { const dt = Math.min(0.05, (ms - tAntes) / 1000 || 0.016); tAntes = ms; if (!hold) paso(dt); Q.cuadro(ms); if (!document.hidden || hold) requestAnimationFrame(ciclo); }
document.addEventListener("visibilitychange", () => { if (!document.hidden && R) { tAntes = performance.now(); requestAnimationFrame(ciclo); } });

function paso(dt) {
  const paseo = agua.modo === "sal" || agua.modo === "agua" ? 0.03 : 0.5;                 // mientras corre el agua, el ojo se mueve despacio
  reloj += dt;
  if (etapa === "viaje" || etapa === "sale") {
    if (soltado && etapa === "viaje") pMeta = pMeta > 0.3 ? 1 : pMeta;      // un jalón corto se queda donde lo dejó el dedo
    const v = etapa === "sale" ? 0.42 : 0.55, x = pMeta - p; p += Math.sign(x) * Math.min(Math.abs(x), dt * (soltado || etapa === "sale" ? v : 4 * Math.abs(x) + 0.05));
    if (etapa === "viaje" && p >= 0.9995) { p = 1; poner("campo"); }
  }
  if (etapa === "entra" || (etapa === "sale" && e > 0)) {
    const dur = etapa === "sale" ? 3 : 4.6; e = limita(e + (eMeta > e ? dt : -dt) / dur);
    if (etapa === "entra" && e > 0.3 && $("letrero").hidden && !tEntra) { $("letrero").hidden = false; tEntra = reloj; }
    if (etapa === "entra" && e >= 1) poner("dentro");
    if (etapa === "sale" && e <= 0) { celula.grupo.visible = false; reponer(); setTimeout(() => { pMeta = 0; }, 350); }
  }
  if (tEntra && reloj - tEntra > 4.4) { $("letrero").hidden = true; }
  if (etapa === "sale" && e === 0 && p <= 0.0005 && pMeta === 0) { p = 0; poner("viaje"); }
  if (etapa === "sale" || etapa === "viaje") { const o = p > 0.52 ? "oscuro" : "claro"; if (document.body.dataset.tema !== o) document.body.dataset.tema = o; }
  foco += (focoMeta - foco) * limita(dt * 10); U.uBorroso.value = foco < 0.3 ? 0 : foco;
  if (etapa === "dentro" || e > 0.6) { if (soltado) { mira.yaw += mira.vy * dt; mira.pitch = limita(mira.pitch + mira.vp * dt, -1.35, 1.35); const f = Math.exp(-dt * 3.2); mira.vy *= f; mira.vp *= f; } mira.avance += limita((mira.avanceMeta - mira.avance) * limita(dt * 4), -dt * paseo, dt * paseo); }
  correrAgua(dt); pintar();
}
function pintar() {
  if (p < 1) { camaraMicro(reloj); R.setClearColor(0x000000, 0); R.render(S1.escena, cam1); }
  else {
    const c = celula; if (e > 0) {
      c.grupo.visible = e > 0.01; plano.uAbre.value = suave(0.1, 0.42, e); plano.uLejos.value = suave(0.2, 0.6, e); c.poner(agua.cel.V);
      c.U.uReloj.value = reloj; c.U.uFlujo.value = agua.flujo; c.U.uSal.value = limita((concentracionEn(agua.porta, SITIO_MM) - AGUA.cLlave) / AGUA.cSal);
    } else { plano.uAbre.value = 0; plano.uLejos.value = 0; }
    camaraCelula(reloj); c.U.uPx.value = (2 * Math.tan((cam2.fov * Math.PI) / 360)) / (H * dpr());
    R.setClearColor(e > 0.75 ? 0xc9bccf : 0x05070b, 1); R.render(S2, cam2);
  }
  { const o = etapa === "viaje" ? String(1 - suave(0.3, 0.45, p)) : ""; for (const x of [$("haz"), $("b-haz")]) { x.style.opacity = o; x.style.visibility = o === "0" ? "hidden" : ""; } }
  senalar(); nombrar(); if (e > 0) chapa();
}

// ---------------------------------------------------------------- lo que hace el dedo
/** con «reducir movimiento» no se viaja: se funde a negro y se aparece del otro lado @param {() => void} f */
function fundido(f) { $("velo").classList.add("puesto"); setTimeout(() => { f(); setTimeout(() => $("velo").classList.remove("puesto"), 60); }, 380); }
function acercar() { if (etapa !== "viaje") return; if (reducido()) fundido(() => { p = pMeta = 1; poner("campo"); }); else { soltado = true; pMeta = 1; } }
function entrarA(id) {
  if (etapa !== "campo" || !nitido) return;
  levantar(id); agua.cel = crearCelula(); agua.porta = crearPorta(); agua.modo = ""; agua.flujo = 0; Object.assign(mira, { yaw: 0, pitch: 0, vy: 0, vp: 0, avance: 0.17, avanceMeta: 0.17 }); tEntra = 0; eMeta = 1; SO.suena("tabla.anota");
  if (reducido()) fundido(() => { e = 1; poner("dentro"); $("letrero").hidden = false; tEntra = reloj; }); else poner("entra");
}
function salir() {
  $("letrero").hidden = true;
  if (etapa === "campo") { if (reducido()) fundido(() => { p = pMeta = 0; reponer(); poner("viaje"); }); else { poner("sale"); pMeta = 0; reponer(); } return; }
  if (etapa !== "dentro") return;
  if (reducido()) fundido(() => { e = eMeta = 0; p = pMeta = 0; celula.grupo.visible = false; reponer(); poner("viaje"); }); else { eMeta = 0; mira.vy = mira.vp = 0; mira.yaw = Math.atan2(Math.sin(mira.yaw), Math.cos(mira.yaw)); poner("sale"); }
}
function reponer() { vista.x = vista.y = 0; vista.z = 1; agua.modo = ""; agua.cel = crearCelula(); agua.flujo = 0; }

const dedos = new Map(); let pellizco = 0, toque = null;
const L = $("lienzo");
L.addEventListener("pointerdown", (ev) => { L.setPointerCapture(ev.pointerId); dedos.set(ev.pointerId, { x: ev.clientX, y: ev.clientY }); soltado = false; mira.vy = mira.vp = 0; toque = dedos.size === 1 ? { x: ev.clientX, y: ev.clientY, t: performance.now() } : null; pellizco = 0; });
L.addEventListener("pointermove", (ev) => {
  const d = dedos.get(ev.pointerId); if (!d) return; const dx = ev.clientX - d.x, dy = ev.clientY - d.y; d.x = ev.clientX; d.y = ev.clientY;
  if (toque && Math.hypot(d.x - toque.x, d.y - toque.y) > 9) toque = null;
  if (dedos.size > 1) { const [a, b] = [...dedos.values()], l = Math.hypot(a.x - b.x, a.y - b.y); if (pellizco) escalar(l / pellizco); pellizco = l; return; }
  if (etapa === "viaje") { if (!reducido()) pMeta = limita(pMeta - dy / (H * 0.62)); else if (dy < -4) { soltado = true; acercar(); } }
  else if (etapa === "campo") { const k = (2 * D0 * Math.tan((FOV * Math.PI) / 360)) / H / vista.z; vista.x -= dx * k; vista.y += dy * k; acotar(); }
  else if (etapa === "dentro") { const k = (FOV_DENTRO * Math.PI) / 180 / H; mira.yaw += dx * k; mira.pitch = limita(mira.pitch + dy * k, -1.35, 1.35); mira.vy = mezcla(mira.vy, dx * k * 60, 0.4); mira.vp = mezcla(mira.vp, dy * k * 60, 0.4); }
});
const alSoltar = (ev) => {
  if (!dedos.delete(ev.pointerId)) return; soltado = !dedos.size; pellizco = 0;
  if (toque && ev.type === "pointerup" && performance.now() - toque.t < 700) tocar(ev.clientX, ev.clientY); toque = null;
};
L.addEventListener("pointerup", alSoltar); L.addEventListener("pointercancel", alSoltar);
L.addEventListener("wheel", (ev) => { ev.preventDefault(); escalar(Math.exp(-ev.deltaY * 0.0016)); }, { passive: false });
function escalar(k) {
  if (etapa === "viaje") { if (reducido()) { if (k > 1) acercar(); } else { pMeta = limita(pMeta + Math.log(k) * 0.55); } }
  else if (etapa === "campo") { vista.z = limita(vista.z * k, 1, 4); acotar(); }
  else if (etapa === "dentro") mira.avanceMeta = limita(mira.avanceMeta + Math.log(k) * 0.35, 0.035, 0.84);
}
function acotar() { const m = FOTO.radioUm * (1 - 0.72 / vista.z), l = Math.hypot(vista.x, vista.y); if (l > m) { vista.x *= m / l; vista.y *= m / l; } }
function tocar(x, y) {
  if (etapa === "viaje") { acercar(); return; }
  if (etapa !== "campo" || !nitido) return;
  const k = (2 * (D0 / vista.z) * Math.tan((FOV * Math.PI) / 360)) / H, ux = vista.x + (x - W / 2) * k, uy = vista.y - (y + sube - H / 2) * k;
  const c = Object.values(celulas).find((q) => q.color > 0.5 && dentroDe(q.contorno, ux, uy)); if (c) entrarA(c.id); else $("haz").textContent = "Prueba con la del punto azul.";
}
L.addEventListener("keydown", (ev) => {
  const paso2 = 0.12, k = ev.key;
  if ((k === "Enter" || k === " ") && etapa === "viaje") acercar(); else if ((k === "Enter" || k === " ") && etapa === "campo") entrarA("A"); else if (k === "Escape") salir();
  else if (etapa === "dentro" && k.startsWith("Arrow")) { if (k === "ArrowLeft") mira.yaw += paso2; if (k === "ArrowRight") mira.yaw -= paso2; if (k === "ArrowUp") mira.pitch = limita(mira.pitch + paso2, -1.35, 1.35); if (k === "ArrowDown") mira.pitch = limita(mira.pitch - paso2, -1.35, 1.35); } else return;
  ev.preventDefault();
});
$("r-enfoque").addEventListener("input", (ev) => {
  const v = Number(ev.target.value), d = Math.abs(v - 62); ev.target.style.setProperty("--v", String(v / 100)); focoMeta = d < 3 ? 0 : (d / 62) * 13;
});
$("r-enfoque").addEventListener("change", () => { if (focoMeta < 1.6) { focoMeta = 0; nitido = true; poner("campo"); L.focus({ preventScroll: true }); } });
$("r-enfoque").style.setProperty("--v", "0.18"); focoMeta = foco = 9.2;
$("b-haz").addEventListener("click", () => {
  if (etapa === "viaje") acercar();
  else if (etapa === "dentro") { if (agua.modo === "") ponerGota(true); else if (agua.modo === "seca") ponerGota(false); else if (agua.modo === "llena") salir(); }
});
$("b-regresar").addEventListener("click", salir);
const A = crearAjustes({}); $("b-ajustes").addEventListener("click", () => A.abrir());
const dlg = $("d-datos"); $("b-datos").addEventListener("click", () => dlg.showModal()); $("b-cerrar").addEventListener("click", () => dlg.close()); dlg.addEventListener("click", (ev) => { if (ev.target === dlg) dlg.close(); });
function marcarNivel() { for (const b of $("calidad").children) b.setAttribute("aria-checked", String(b.dataset.nivel === nivel)); } marcarNivel();
$("calidad").addEventListener("click", (ev) => {
  const n = ev.target.closest("[data-nivel]")?.dataset.nivel; if (!n || n === nivel) return; nivel = n; marcarNivel();
  if (R) { const V = agua.cel.V; levantar(elegida); celula.poner(V); ajustar(); }
});
$("b-datos").hidden = $("b-ajustes").hidden = false;

// para las pruebas: leer el estado y, con ?captura, mover el tiempo a mano
/** @type {any} */ (globalThis).__entrar = {
  estado: () => ({ etapa, p, e, V: agua.cel.V, T: celula?.U.uT.value ?? 0, modo: agua.modo, nitido, nivel, elegida, yaw: mira.yaw, pitch: mira.pitch, z: vista.z, tri: { microscopio: S1?.triangulos, celula: celula?.triangulos() }, dibuja: R ? { llamadas: R.info.render.calls, triangulos: R.info.render.triangles } : null }),
  poner: (o) => { if ("p" in o) p = pMeta = o.p; if ("e" in o) e = eMeta = o.e; if ("foco" in o) { focoMeta = foco = o.foco; nitido = o.foco < 1; } if ("V" in o) { agua.cel.V = o.V; } if ("modo" in o) agua.modo = o.modo; if ("flujo" in o) agua.flujo = o.flujo; Object.assign(mira, o.mira || {}); if (o.celula) levantar(o.celula); if (o.etapa) poner(o.etapa); },
  paso, empezar,
};
