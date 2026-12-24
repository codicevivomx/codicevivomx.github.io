// La página donde se prueban las manos de los personajes. La forma y la pintura son de personaje.js; colocarla, del kit (kit/manos.js).
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { uSolVista } from "../kit/npr.js";
import { crearManos, registrarMano } from "../kit/manos.js";
import { vestirMano, PERSONAS, ESTILOS } from "./personaje.js";

const $ = (id) => /** @type {HTMLElement} */ (document.getElementById(id)), q = new URLSearchParams(location.search), V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), limitar = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches || q.has("quieta"), lienzo = /** @type {HTMLCanvasElement} */ ($("lienzo")), FONDO = 0x101b2e, SOL = V3(-0.55, 0.9, 0.75).normalize();
let renderer = null; try { renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: "high-performance" }); } catch { $("sin3d").hidden = false; }
const cargador = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), escena = new THREE.Scene(), camara = new THREE.PerspectiveCamera(40, 1, 0.02, 6), medida = { value: new THREE.Vector2(1, 1) };
escena.background = new THREE.Color(FONDO);
registrarMano("personaje", { url: "manos/personaje.glb", aspecto: "propio", posturas: { pellizco: "pellizcar", "puño": "apretar", palma: "recorrer", dos_dedos: "pellizcar", punta: "pellizcar", lapiz: "cerillo" } });
function ajustar() { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(w, h, false); renderer.getDrawingBufferSize(medida.value); camara.aspect = w / h; camara.updateProjectionMatrix(); }

if (renderer) { if (q.has("hoja")) hoja(q.get("hoja")); else vista(); }

// ---------------------------------------------------------------- hojas de revisión: muchas manos quietas, para compararlas
async function hoja(cual) {
  $("dice").hidden = $("mando").hidden = $("arrastra").hidden = true; ajustar();
  const g = await cargador.loadAsync("personaje.glb"), nombres = Object.keys(g.scene.getObjectByName("mano").userData.poses), ids = Object.keys(PERSONAS);
  const de = { posturas: nombres.map((p, i) => ({ p, quien: ids[i % 4], prenda: i % 2 ? "ropa" : "bata" })), palma: nombres.map((p, i) => ({ p, quien: ids[i % 4], prenda: i % 2 ? "ropa" : "bata", palma: true })),
    estilos: ["hilo", "apretar", "recorrer"].flatMap((p) => Object.keys(ESTILOS).map((estilo) => ({ p, estilo, clara: 1, quien: "corto", prenda: "bata" }))),
    personas: ids.flatMap((quien) => [{ p: "hilo", quien, prenda: "bata" }, { p: "base", quien, prenda: "ropa" }]).concat([{ p: "hilo", quien: "chongo", prenda: "bata", peligro: 1 }]) }[cual] || [];
  const una = q.get("una"), lista = una ? de.filter((x) => x.p === una).slice(0, 1) : de, col = una ? 1 : Math.ceil(Math.sqrt(lista.length * camara.aspect * 1.25)), fil = Math.ceil(lista.length / col), { clone } = await import("three/addons/utils/SkeletonUtils.js");
  if (cual === "estilos") { const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"); for (let i = 0; i < 64; i++) { x.fillStyle = (i + (i >> 3)) % 2 ? "#d9e2ee" : "#2a4a78"; x.fillRect((i % 8) * 32, (i >> 3) * 32, 32, 32); } escena.background = new THREE.CanvasTexture(c); }
  else escena.background.set(q.get("fondo") ? `#${q.get("fondo")}` : "#a9b4bf");
  const giro = +(q.get("giro") || 0) * Math.PI / 180, alza = +(q.get("alza") || 0) * Math.PI / 180;
  lista.forEach((d, i) => {
    const s = clone(g.scene), caja = new THREE.Group(); caja.add(s); s.position.y = -0.03; caja.rotation.set(alza, (d.palma ? Math.PI : 0) + giro, 0, "XYZ"); caja.position.set((i % col - (col - 1) / 2) * 0.235, ((fil - 1) / 2 - Math.floor(i / col)) * 0.30, 0); escena.add(caja);
    const v = vestirMano(s, { persona: d.quien, prenda: d.prenda, estilo: d.estilo, lienzo: medida }); v.posar(d.p, { ya: true }); v.clara(d.clara || 0); v.peligro(d.peligro || 0); v.paso(0.016);
  });
  const alto = una ? 0.30 : fil * 0.30, ancho = una ? 0.24 : col * 0.235, z = Math.max(alto, ancho / camara.aspect) / 2 / Math.tan(camara.fov * Math.PI / 360) + 0.05; camara.position.set(0, 0, z); camara.lookAt(0, 0, 0); camara.updateMatrixWorld();
  uSolVista.value.copy(SOL); renderer.render(escena, camara); requestAnimationFrame(() => { renderer.render(escena, camara); document.title = "lista"; });
}

// ---------------------------------------------------------------- la vista: tus ojos, tu mano y la piedra que cuelga
function vista() {
  const R = 0.0185, ALTO = 0.225, CM = ALTO * 0.88 / 100, AGUA = 50, HILO = 0.105, pinta = new THREE.MeshBasicMaterial();
  // la mesa y la probeta son un escenario sencillo: la de verdad es la de E
  const mesa = new THREE.Mesh(new THREE.CircleGeometry(1.6, 64), new THREE.ShaderMaterial({ vertexShader: "varying vec2 u; void main() { u = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `varying vec2 u; void main() { float d = length(u - vec2(0.0, 0.02)); vec3 c = mix(vec3(0.075, 0.125, 0.21), vec3(0.0052, 0.0110, 0.0273), smoothstep(0.05, 0.62, d)); c *= 1.0 - 0.55 * exp(-pow(d / 0.045, 2.0)); gl_FragColor = vec4(c, 1.0);\n#include <colorspace_fragment>\n}` }));
  mesa.rotation.x = -Math.PI / 2; escena.add(mesa);
  const vidrio = (color, base, orilla) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: new THREE.Color(color) }, b: { value: base }, o: { value: orilla } }, vertexShader: "varying vec3 n, v; void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); n = normalMatrix * normal; v = -p.xyz; gl_Position = projectionMatrix * p; }",
    fragmentShader: `uniform vec3 c; uniform float b, o; varying vec3 n, v; void main() { float r = 1.0 - abs(dot(normalize(n), normalize(v))); float s = smoothstep(0.93, 0.97, dot(normalize(n), normalize(vec3(-0.75, 0.25, 0.6)))); gl_FragColor = vec4(c + s * 0.5, b + (o - b) * pow(r, 2.4) + s * 0.35);\n#include <colorspace_fragment>\n}` });
  const tubo = new THREE.Mesh(new THREE.CylinderGeometry(R, R, ALTO, 48, 1, true), vidrio("#cfe6ff", 0.05, 0.75)); tubo.position.y = ALTO / 2 + 0.006; tubo.renderOrder = 5;
  const agua = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.93, R * 0.93, 1, 48, 1, true), vidrio("#38b6ff", 0.42, 0.85)); agua.renderOrder = 3;
  const cara = new THREE.Mesh(new THREE.CircleGeometry(R * 0.93, 48), new THREE.MeshBasicMaterial({ color: "#8fdcff", transparent: true, opacity: 0.75, depthWrite: false })); cara.rotation.x = -Math.PI / 2; cara.renderOrder = 4;
  const pie = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.9, R * 2.05, 0.007, 48), vidrio("#cfe6ff", 0.22, 0.8)); pie.position.y = 0.0035;
  escena.add(pie, agua, cara, tubo);
  { const c = document.createElement("canvas"); c.width = 256; c.height = 1024; const x = c.getContext("2d"); x.strokeStyle = x.fillStyle = "#fff"; x.lineCap = "round"; x.font = "700 62px Inter, system-ui, sans-serif"; x.textBaseline = "middle"; x.textAlign = "left";
    for (let m = 5; m <= 100; m += 2.5) { const y = 1024 * (1 - m / 104), g = m % 10 === 0, k = m % 5 === 0; x.lineWidth = g ? 9 : 5; x.beginPath(); x.moveTo(12, y); x.lineTo(g ? 104 : k ? 74 : 52, y); x.stroke(); if (g) x.fillText(String(m), 124, y + 3); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const e = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.012, R * 1.012, CM * 104, 40, 1, true, -0.62, 1.5), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); e.position.y = 0.006 + CM * 52; e.renderOrder = 6; escena.add(e); }
  const piedra = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), new THREE.ShaderMaterial({ uniforms: { s: uSolVista }, vertexShader: "varying vec3 n, p; void main() { p = position; n = normalMatrix * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `uniform vec3 s; varying vec3 n, p; void main() { float l = dot(normalize(n), s) * 0.5 + 0.5; vec3 b = vec3(0.30, 0.33, 0.38) * (1.0 + 0.10 * sin(p.y * 9.0 + sin(p.x * 5.0) * 1.4)); vec3 c = mix(b * 0.42, b, smoothstep(0.30, 0.36, l)); c = mix(c, b * 1.5, smoothstep(0.72, 0.76, l)); gl_FragColor = vec4(c, 1.0);\n#include <colorspace_fragment>\n}` })); piedra.scale.set(0.0118, 0.0195, 0.0112); escena.add(piedra);
  const hilo = new THREE.Mesh(new THREE.CylinderGeometry(0.00055, 0.00055, 1, 8), new THREE.MeshBasicMaterial({ color: "#ffd27a" })); escena.add(hilo);

  const MANO = crearManos({ escena, renderer, cargador, modelo: "personaje", particulas: 0 }); let V = null, postura = "hilo", elige = { persona: "chongo", prenda: "bata", estilo: "suave" };
  try { elige = { ...elige, ...JSON.parse(localStorage.getItem("cv-mano-personaje") || "{}") }; } catch { /* sin almacenamiento */ }      // solo en este aparato
  const toma = V3(0, 0.29, 0), meta = V3(0, 0.29, 0), vel = V3(), ABAJO = V3(0, -1, 0), giroP = { x: 0, v: 0 }; let clara = 0, tapa = 0, baja = 0, vBaja = 0, t0 = 0, nivel = AGUA, tocada = false;
  const LUGAR = { base: [0.075, 0.17, 0.12], recorrer: [0.03, 0.15, 0.03], pellizcar: [0.06, 0.18, 0.09], girar: [0.07, 0.17, 0.1], apretar: [0.07, 0.17, 0.1], cerillo: [0.065, 0.19, 0.09], aros: [0.07, 0.17, 0.1], mango: [0.07, 0.17, 0.1] };
  const ancha = () => innerWidth >= 900, hombro = V3(), ojos = V3(), mira = V3();
  function encuadre() {
    ajustar(); const a = ancha(), arriba = a ? 0 : $("dice").getBoundingClientRect().bottom - 30, abajo = a ? innerHeight : $("mando").getBoundingClientRect().top + 26, libre = (abajo - arriba) / innerHeight;
    camara.fov = 34; camara.updateProjectionMatrix(); const lejos = 0.375 / libre / 2 / Math.tan(17 * Math.PI / 180); mira.set(a ? 0.02 : 0.03, 0.172, 0); ojos.set(0.0, 0.32, 0).addScaledVector(mira, 0); ojos.z = Math.sqrt(Math.max(0.1, lejos * lejos - 0.148 * 0.148)); camara.position.copy(ojos); camara.lookAt(mira); hombro.set(0.66, 0.16, 0.20);
    camara.setViewOffset(innerWidth, innerHeight, a ? -innerWidth * 0.045 : 0, a ? 0 : innerHeight / 2 - (arriba + abajo) / 2, innerWidth, innerHeight); camara.updateMatrixWorld();
  }
  encuadre(); addEventListener("resize", encuadre);

  /** ¿La mano queda entre los ojos y lo que hay que leer? (provisional: la regla buena es la de A, en las manos del kit) */
  const pLee = V3(), pM = V3();
  function tapando() {
    if (!V) return 0; pLee.set(R * 0.5, 0.006 + nivel * CM, R).project(camara); const lado = medida.value.y / 2; let cerca = 9;
    const pasa = (o, radio) => { o.getWorldPosition(pM); const lejos = pM.distanceTo(ojos), px = radio / lejos / Math.tan(camara.fov * Math.PI / 360) * lado; pM.project(camara); const d = Math.hypot((pM.x - pLee.x) * medida.value.x / 2, (pM.y - pLee.y) * lado) / (px + 34 * (devicePixelRatio || 1)); if (d < cerca) cerca = d; };
    for (const h of ["indice2", "indice3", "medio2", "medio3", "anular2", "anular3", "menique3", "pulgar2", "pulgar3"]) pasa(V.huesos[h], 0.014); for (const h of ["indice1", "menique1", "palma"]) pasa(V.huesos[h], 0.030);
    for (const s of [0.05, 0.11, 0.17]) { V.huesos.antebrazo.localToWorld(pM.set(0, -s, 0)); const o = { getWorldPosition: (v) => v.copy(V.huesos.antebrazo.localToWorld(V3(0, -s, 0))) }; pasa(o, 0.05); }
    return cerca;
  }
  function cuadro(ahora) {
    requestAnimationFrame(cuadro); const dt = Math.min(0.05, (ahora - t0) / 1000 || 0.016); t0 = ahora; const conHilo = postura === "hilo", cuelga = !quieto;
    // la mano pesa: sigue al dedo como resorte y respira tantito
    if (conHilo) meta.set(toma.x, toma.y, 0); else meta.set(...LUGAR[postura]).add(pM.set(toma.x, (toma.y - 0.29) * 0.7, 0));
    if (cuelga) meta.y += Math.sin(ahora / 1150) * 0.0012;
    for (let r = dt; r > 0; r -= 0.008) { const h = Math.min(r, 0.008); vel.addScaledVector(pM.copy(meta).sub(MANO_P), 190 * h).multiplyScalar(Math.exp(-17 * h)); MANO_P.addScaledVector(vel, h); }
    if (V) {
      const desde = pM.copy(hombro).sub(MANO_P); desde.y *= 0.25; desde.normalize(); const D = desde.clone();
      const qn = conHilo ? MANO.orientarEje(camara, ABAJO, D) : MANO.orientarDesde(camara, D.set(0.42, -0.62, 0.66).normalize(), postura === "recorrer" ? 0 : -0.35);
      MANO.colocar(MANO_P, qn); MANO.raiz.position.copy(MANO_P).sub(MANO.agarre().clone().applyQuaternion(qn)); MANO.raiz.quaternion.copy(qn); MANO.paso(dt); V.brazo(hombro); V.paso(dt);
      const d = tapando(); tapa = d < 1 ? 1 : d > 1.18 ? 0 : tapa; clara += (tapa - clara) * (1 - Math.exp(-dt * (tapa ? 9 : 6))); if (Math.abs(tapa - clara) < 0.004) clara = tapa; V.clara(clara);
    }
    // la piedra cuelga y se mece; al entrar, el agua sube lo que ella ocupa
    giroP.v += (-88 * giroP.x - vel.x * 26 * (cuelga ? 1 : 0) - giroP.v * (piedra.position.y < 0.006 + nivel * CM ? 7 : 1.3)) * dt; giroP.x += giroP.v * dt; giroP.x = limitar(giroP.x, -0.09, 0.09);
    const L = HILO, py = conHilo ? MANO_P.y - L * Math.cos(giroP.x) : 0.0255, px = conHilo ? MANO_P.x + L * Math.sin(giroP.x) : 0, dentro = conHilo && Math.abs(MANO_P.x) < R * 0.5; piedra.position.set(dentro && py < ALTO ? limitar(px, -R * 0.3, R * 0.3) : px, Math.max(py, 0.0255), 0); piedra.visible = hilo.visible = conHilo;
    hilo.position.set((MANO_P.x + piedra.position.x) / 2, (MANO_P.y + piedra.position.y) / 2, 0); hilo.scale.y = Math.max(0.001, MANO_P.y - piedra.position.y); hilo.rotation.z = Math.atan2(MANO_P.x - piedra.position.x, -(MANO_P.y - piedra.position.y)) + Math.PI;
    const h = limitar((0.006 + nivel * CM - (piedra.position.y - 0.0195)) / 0.039), sube = conHilo ? 9 * (3 * h * h - 2 * h ** 3) : 0; vBaja += ((AGUA + sube - nivel) * 160 - vBaja * 13) * dt; nivel += vBaja * dt;
    agua.scale.y = nivel * CM; agua.position.y = 0.006 + nivel * CM / 2; cara.position.y = 0.006 + nivel * CM;
    uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse); renderer.render(escena, camara); void baja; void pinta;
  }
  const MANO_P = V3(0.05, 0.05, 0.3);      // entra desde abajo
  MANO.mostrar("hilo"); MANO.cargar().then(() => {
    V = vestirMano(MANO.raiz, { ...elige, lienzo: medida }); V.posar("hilo", { ya: true }); (/** @type {any} */ (window)).__mano = { V, MANO, toma, ver: () => ({ clara: +clara.toFixed(3), nivel: +nivel.toFixed(2), postura, elige }) }; document.title = "Tus manos en el laboratorio · Amoxtli (prototipo)"; document.documentElement.dataset.lista = "si";
  });
  requestAnimationFrame(cuadro);

  // ---- mandos
  const guarda = () => { try { localStorage.setItem("cv-mano-personaje", JSON.stringify(elige)); } catch { /* sin almacenamiento */ } };
  function grupo(id, opciones, actual, alElegir) {
    const caja = $(id), marca = (v) => { for (const b of caja.children) { const si = /** @type {any} */ (b).dataset.v === v; b.setAttribute("aria-checked", String(si)); /** @type {any} */ (b).tabIndex = si ? 0 : -1; } };
    for (const [v, nombre, pon] of opciones) { const b = document.createElement("button"); b.type = "button"; b.dataset.v = v; b.setAttribute("role", "radio"); if (pon) { pon(b); b.setAttribute("aria-label", nombre); } else b.textContent = nombre; b.onclick = () => { marca(v); alElegir(v); b.scrollIntoView({ block: "nearest", inline: "center", behavior: quieto ? "auto" : "smooth" }); }; caja.append(b); }
    caja.addEventListener("keydown", (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const l = [...caja.children], i = l.indexOf(/** @type {any} */ (document.activeElement)), b = /** @type {any} */ (l[(i + d + l.length) % l.length]); b.focus(); b.click(); });
    marca(actual);
  }
  const COMO = { chongo: "Cabello en chongo y suéter amarillo", rizos: "Cabello rizado, lentes y suéter verde", trenza: "Trenza y suéter morado", corto: "Cabello corto y suéter rojo" };
  grupo("personas", Object.entries(PERSONAS).map(([id, p]) => [id, COMO[id] || id, (b) => { b.className = "quien"; b.style.setProperty("--piel", p.colores[0]); b.style.setProperty("--ropa", p.colores[2]); }]), elige.persona, (v) => { elige.persona = v; V?.persona(v); V?.estilo(elige.estilo); guarda(); });
  grupo("prendas", [["bata", "Bata"], ["ropa", "Suéter"]], elige.prenda, (v) => { elige.prenda = v; V?.prenda(v); guarda(); });
  grupo("estilos", Object.entries(ESTILOS).map(([id, e]) => [id, e.nombre]), elige.estilo, (v) => { elige.estilo = v; V?.estilo(v); guarda(); });
  grupo("posturas", [["hilo", "Hilo"], ["base", "Suelta"], ["recorrer", "Señalar"], ["pellizcar", "Pinzar"], ["girar", "Girar"], ["apretar", "Puño"], ["cerillo", "Cerillo"], ["mango", "Mango"], ["aros", "Tijera"]], "hilo", (v) => { postura = v; MANO.pose(v); V?.posar(v); });
  const A = $("arrastra"); let p0 = null; const porPx = () => 0.62 / innerHeight;
  const mueve = (dx, dy) => { toma.y = limitar(toma.y - dy, 0.128, 0.31); toma.x = limitar(toma.x + dx, -0.09, 0.09) * (toma.y < 0.29 && Math.abs(toma.x) < R * 1.4 ? 0.8 : 1); if (toma.y < 0.28 && Math.abs(toma.x) > R * 0.55 && Math.abs(toma.x) < R * 4 && postura === "hilo") toma.y = Math.max(toma.y, 0.28); A.setAttribute("aria-valuenow", String(Math.round((toma.y - 0.128) / 0.182 * 100))); if (!tocada) { tocada = true; } };
  A.addEventListener("pointerdown", (e) => { p0 = [e.clientX, e.clientY]; A.setPointerCapture(e.pointerId); }); A.addEventListener("pointermove", (e) => { if (!p0) return; mueve((e.clientX - p0[0]) * porPx(), (e.clientY - p0[1]) * porPx()); p0 = [e.clientX, e.clientY]; });
  for (const n of ["pointerup", "pointercancel"]) A.addEventListener(n, () => { p0 = null; });
  A.addEventListener("keydown", (e) => { const d = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key]; if (d) { e.preventDefault(); mueve(d[0] * 0.01, d[1] * 0.01); } });
}
