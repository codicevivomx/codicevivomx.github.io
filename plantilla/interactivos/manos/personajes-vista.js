// La página donde se prueban las manos de los personajes. La forma y la pintura son de personaje.js; colocarla, del kit (kit/manos.js).
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { uSolVista } from "../kit/npr.js";
import { crearCalidad } from "../kit/calidad.js";
import { crearManos, registrarMano } from "../kit/manos.js";
import { crearPersonaje, vestirMano, MANO_PERSONAJE, PERSONAS, ESTILOS } from "./personaje.js";

const $ = (id) => /** @type {HTMLElement} */ (document.getElementById(id)), q = new URLSearchParams(location.search), V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), limitar = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches || q.has("quieta"), lienzo = /** @type {HTMLCanvasElement} */ ($("lienzo")), FONDO = 0x101b2e, SOL = V3(-0.55, 0.9, 0.75).normalize();
let renderer = null; const CAL = crearCalidad({ alCambiar: () => ajustar() }); try { renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: CAL.p.antialias, powerPreference: "high-performance" }); } catch { $("sin3d").hidden = false; }
const cargador = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), escena = new THREE.Scene(), camara = new THREE.PerspectiveCamera(34, 1, 0.02, 6);
escena.background = new THREE.Color(FONDO);
registrarMano("personaje", MANO_PERSONAJE);
function ajustar() { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(CAL.dpr()); renderer.setSize(w, h, false); camara.aspect = w / h; camara.updateProjectionMatrix(); }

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
    const v = vestirMano(s, { renderer, persona: d.quien, prenda: d.prenda, estilo: d.estilo }); v.posar(d.p, { ya: true }); v.clara(d.clara || 0); v.peligro(d.peligro || 0); v.paso(0.016);
  });
  const alto = una ? 0.30 : fil * 0.30, ancho = una ? 0.24 : col * 0.235, z = Math.max(alto, ancho / camara.aspect) / 2 / Math.tan(camara.fov * Math.PI / 360) + 0.05; camara.position.set(0, 0, z); camara.lookAt(0, 0, 0); camara.updateMatrixWorld();
  uSolVista.value.copy(SOL); renderer.render(escena, camara); requestAnimationFrame(() => { renderer.render(escena, camara); document.title = "lista"; });
}

// ---------------------------------------------------------------- la vista: tus ojos, tu mano y la piedra que cuelga
function vista() {
  const R = 0.0162, ALTO = 0.16, CM = ALTO * 0.88 / 100, AGUA = 50, HILO = 0.112, ARRIBA = 0.312, ABAJO_Y = ALTO + 0.018;      // por dentro, 100 mL ocupan 14 cm; la mano no cabe en el tubo: se queda sobre la boca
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
    fragmentShader: `uniform vec3 s; varying vec3 n, p; void main() { float l = dot(normalize(n), s) * 0.5 + 0.5; vec3 b = vec3(0.30, 0.33, 0.38) * (1.0 + 0.10 * sin(p.y * 9.0 + sin(p.x * 5.0) * 1.4)); vec3 c = mix(b * 0.42, b, smoothstep(0.30, 0.36, l)); c = mix(c, b * 1.5, smoothstep(0.72, 0.76, l)); gl_FragColor = vec4(c, 1.0);\n#include <colorspace_fragment>\n}` })); piedra.scale.set(0.0111, 0.0184, 0.0105); escena.add(piedra);      // 9 mL
  const gH = CAL.nivel === "ligera" ? 0.0010 : 0.00055, hilo = new THREE.Mesh(new THREE.CylinderGeometry(gH, gH, 1, 8), new THREE.MeshBasicMaterial({ color: "#ffd27a" })); escena.add(hilo);

  let postura = "hilo", elige = { persona: "chongo", prenda: "bata", estilo: "suave" };
  try { elige = { ...elige, ...JSON.parse(localStorage.getItem("cv-mano-personaje") || "{}") }; } catch { /* sin almacenamiento */ }      // solo en este aparato
  const YO = crearPersonaje({ renderer, ...elige }), MANO = crearManos({ escena, renderer, cargador, modelo: "personaje", calidad: CAL.nivel, particulas: 0, vestir: YO.vestir });
  const toma = V3(0, ARRIBA, 0), meta = V3(), vel = V3(), ABAJO = V3(0, -1, 0), giroP = { x: 0, v: 0 }, pM = V3(); let vBaja = 0, t0 = 0, nivel = AGUA;
  const LUGAR = { base: [0.075, 0.17, 0.12], recorrer: [0.045, 0.10, 0.04] }, DESDE = { base: [0.42, -0.62, 0.66, -0.35], recorrer: [0.9, -0.35, 0.45, 0.8] };      // las demás, de lado: que se vean los dedos
  const ancha = () => innerWidth >= 900, hombro = V3(), mira = V3();
  function encuadre() {
    ajustar(); const a = ancha(), arriba = a ? 0 : $("dice").getBoundingClientRect().bottom - 10, abajo = a ? innerHeight : $("mando").getBoundingClientRect().top + 26, libre = (abajo - arriba) / innerHeight;
    const lejos = (a ? 0.41 : 0.405) / libre / 2 / Math.tan(17 * Math.PI / 180); mira.set(a ? 0.02 : 0.03, a ? 0.186 : 0.192, 0); camara.position.set(0, 0.32, Math.sqrt(Math.max(0.1, lejos * lejos - (0.32 - mira.y) ** 2))); camara.lookAt(mira); hombro.set(0.66, 0.16, 0.20);
    camara.setViewOffset(innerWidth, innerHeight, a ? -innerWidth * 0.09 : 0, a ? 0 : innerHeight / 2 - (arriba + abajo) / 2, innerWidth, innerHeight); camara.updateMatrixWorld();
  }

  let paso = 0; const dice = (n, t) => { paso = n; $("texto").textContent = t; };
  function cuadro(ahora) {
    requestAnimationFrame(cuadro); const dt = Math.min(0.05, (ahora - t0) / 1000 || 0.016); t0 = ahora; const conHilo = postura === "hilo", cuelga = !quieto;
    // la mano pesa: sigue al dedo como resorte y respira tantito
    if (conHilo) meta.set(toma.x, toma.y, 0.075 * THREE.MathUtils.smoothstep(Math.abs(toma.x), R, R * 3)); else meta.set(...(LUGAR[postura] || [0.02, 0.2, 0.09])).add(pM.set(toma.x, (toma.y - ARRIBA) * 0.7, 0));      // al lado del tubo, el brazo pasa por delante
    if (cuelga) meta.y += Math.sin(ahora / 1150) * 0.0012;
    for (let r = dt; r > 0; r -= 0.008) { const h = Math.min(r, 0.008); vel.addScaledVector(pM.copy(meta).sub(MANO_P), 190 * h).multiplyScalar(Math.exp(-17 * h)); MANO_P.addScaledVector(vel, h); }
    if (MANO.lista) {
      const desde = pM.copy(hombro).sub(MANO_P); desde.y *= 0.25; desde.normalize(); const D = desde.clone();
      const qn = conHilo ? MANO.orientarEje(camara, ABAJO, D) : ((d) => MANO.orientarDesde(camara, D.set(d[0], d[1], d[2]).normalize(), d[3]))(DESDE[postura] || [0.9, -0.25, 0.25, -1.1]);
      MANO.colocar(MANO_P, qn); MANO.raiz.position.copy(MANO_P).sub(MANO.agarre().clone().applyQuaternion(qn)); MANO.raiz.quaternion.copy(qn); MANO.paso(dt); YO.brazo(hombro); YO.paso(dt, MANO);
    }
    // la piedra cuelga y se mece; al entrar, el agua sube lo que ella ocupa
    giroP.v += (-88 * giroP.x - vel.x * 26 * (cuelga ? 1 : 0) - giroP.v * (piedra.position.y < 0.006 + nivel * CM && Math.abs(MANO_P.x) < R ? 7 : 1.3)) * dt; giroP.x += giroP.v * dt; giroP.x = limitar(giroP.x, -0.09, 0.09);
    const L = HILO, py = conHilo ? MANO_P.y - L * Math.cos(giroP.x) : 0, px = MANO_P.x + L * Math.sin(giroP.x), dentro = conHilo && Math.abs(MANO_P.x) < R && py < ALTO + 0.024; piedra.position.set(dentro ? limitar(px, -R * 0.24, R * 0.24) : px, Math.max(py, dentro ? 0.0246 : 0.0186), MANO_P.z); piedra.visible = hilo.visible = conHilo;
    hilo.position.set((MANO_P.x + piedra.position.x) / 2, (MANO_P.y + piedra.position.y) / 2, MANO_P.z); hilo.scale.y = Math.max(0.001, MANO_P.y - piedra.position.y); hilo.rotation.z = Math.atan2(MANO_P.x - piedra.position.x, -(MANO_P.y - piedra.position.y)) + Math.PI;
    const h = limitar((0.006 + nivel * CM - (piedra.position.y - 0.0184)) / 0.0368), sube = dentro ? 9 * (3 * h * h - 2 * h ** 3) : 0; vBaja += ((AGUA + sube - nivel) * 160 - vBaja * 13) * dt; nivel += vBaja * dt;
    agua.scale.y = nivel * CM; agua.position.y = 0.006 + nivel * CM / 2; cara.position.y = 0.006 + nivel * CM;
    if (paso === 0 && sube > 8.9 && nivel > 58.6) dice(1, "Subió de 50 a 59 mL: la piedra ocupa 9 mL. Ahora toca «Señalar» y tapa los números.");
    if (paso < 2 && MANO.estado().clara > 0.9) dice(2, "Se hizo transparente para dejarte leer. ¿Cuál se ve mejor: suave, cristal u holograma?");
    CAL.cuadro(ahora);      // antes de pintar: si cambia el tamaño del lienzo, lo borra
    uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse); renderer.render(escena, camara);
  }
  const MANO_P = V3(0.05, 0.05, 0.3);      // entra desde abajo
  // lo que se lee: la escala alrededor del nivel. Con esto el kit decide cuándo se hace transparente
  MANO.hayQueVer(() => { const y = 0.006 + nivel * CM, x = R * 0.55, z = R * 0.85; return [{ de: [x, y - 10 * CM, z], a: [x, y + 10 * CM, z], radio: 0.01, lee: true }]; }, camara);
  MANO.mostrar("hilo"); MANO.cargar().then(() => {
    (/** @type {any} */ (window)).__mano = { YO, MANO, toma, ver: () => ({ ...MANO.estado(), calidad: CAL.nivel, nivel: +nivel.toFixed(2), elige }) }; document.title = "Tus manos en el laboratorio · Amoxtli (prototipo)"; document.documentElement.dataset.lista = "si";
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
  grupo("personas", Object.entries(PERSONAS).map(([id, p]) => [id, COMO[id] || id, (b) => { b.className = "quien"; b.style.setProperty("--piel", p.colores[0]); b.style.setProperty("--ropa", p.colores[2]); }]), elige.persona, (v) => { elige.persona = v; YO.persona(v); guarda(); });
  grupo("prendas", [["bata", "Bata"], ["ropa", "Suéter"]], elige.prenda, (v) => { elige.prenda = v; YO.prenda(v); guarda(); });
  grupo("estilos", Object.entries(ESTILOS).map(([id, e]) => [id, e.nombre]), elige.estilo, (v) => { elige.estilo = v; YO.estilo(v); guarda(); });
  grupo("posturas", [["hilo", "Hilo"], ["base", "Suelta"], ["recorrer", "Señalar"], ["pellizcar", "Pinzar"], ["girar", "Girar"], ["apretar", "Puño"], ["cerillo", "Cerillo"], ["mango", "Mango"], ["aros", "Tijera"]], "hilo", (v) => { postura = v; toma.set(0, ARRIBA, 0); MANO.pose(v); });      // cada postura empieza en su lugar
  encuadre(); addEventListener("resize", encuadre); document.fonts.ready.then(encuadre);      // con los botones ya puestos: el lugar libre depende de ellos
  $("peligro").onclick = () => MANO.peligro(1800);
  const A = $("arrastra"); let p0 = null; const porPx = () => 0.62 / innerHeight;
  const BORDE = ALTO + 0.006 + HILO + 0.0214;      // más abajo, la piedra ya va dentro (o choca con el vidrio)
  const mueve = (dx, dy) => { const x = limitar(toma.x + dx, -0.09, 0.09), y = limitar(toma.y - dy, 0.135, ARRIBA + 0.01);
    if (postura !== "hilo") { toma.x = x; toma.y = Math.max(y, ABAJO_Y); } else if (toma.y < BORDE && Math.abs(toma.x) < R) { toma.y = Math.max(y, ABAJO_Y); toma.x *= 0.8; }      // la piedra ya entró: el vidrio la guía
    else { toma.x = x; const choca = Math.abs(x) < R * 2.4 && toma.y >= BORDE; toma.y = y; if (y < BORDE && choca) { if (Math.abs(x) < R * 1.6) toma.x = x * 0.5; else toma.y = BORDE; } else if (y < BORDE && Math.abs(x) < R * 2.4) toma.x = Math.sign(x) * R * 2.4; }
    A.setAttribute("aria-valuenow", String(Math.round((toma.y - 0.135) / (ARRIBA + 0.01 - 0.135) * 100))); };
  A.addEventListener("pointerdown", (e) => { p0 = [e.clientX, e.clientY]; A.setPointerCapture(e.pointerId); }); A.addEventListener("pointermove", (e) => { if (!p0) return; mueve((e.clientX - p0[0]) * porPx(), (e.clientY - p0[1]) * porPx()); p0 = [e.clientX, e.clientY]; });
  for (const n of ["pointerup", "pointercancel"]) A.addEventListener(n, () => { p0 = null; });
  A.addEventListener("keydown", (e) => { const d = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key]; if (d) { e.preventDefault(); mueve(d[0] * 0.01, d[1] * 0.01); } });
}
