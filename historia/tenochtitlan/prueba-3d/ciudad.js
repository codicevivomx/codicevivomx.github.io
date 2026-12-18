// La maqueta completa en 3D, en mosaicos de 500 m con tres niveles (prueba-3d/RECORRIDO.md; fuentes/mosaicos.py).
// Sin pintar: cada vértice trae el color plano de su tipo. Cada mosaico carga el nivel que le toca por su distancia a
// la cámara: «cerca» a menos de 300 m (solo existe junto a las paradas), «medio» hasta 1.5 km y «lejos» más allá.
// Recorrido por las 11 paradas de datos.json → viaje. «?medir» hace el recorrido completo una vez y deja la medida en
// <html data-fps> (cuadros por segundo, triángulos y llamadas de dibujo visibles, lo descargado).
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

const $ = (id) => document.getElementById(id), estado = $("estado"), lectura = $("lectura");
const MEDIR = new URLSearchParams(location.search).has("medir");
const aTres = ([x, y, z]) => new THREE.Vector3(x, z, -y);   // maqueta (X este, Y norte, Z arriba) → three (Y arriba)

const lienzo = $("lienzo");
const pinta = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: "high-performance" });
pinta.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
pinta.outputColorSpace = THREE.LinearSRGBColorSpace;   // los colores por vértice ya vienen en sRGB (los de color.png)
const escena = new THREE.Scene();
escena.background = new THREE.Color(0xdee4e8);
escena.fog = new THREE.Fog(0xdee4e8, 1500, 9000);
escena.add(new THREE.HemisphereLight(0xffffff, 0x8a7458, 0.75));
const sol = new THREE.DirectionalLight(0xffffff, 0.55); sol.position.set(-0.5, 0.8, 0.35); escena.add(sol);
const material = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide });
const camara = new THREE.PerspectiveCamera(50, 16 / 9, 0.5, 20000);
const orbita = new OrbitControls(camara, lienzo);
orbita.enableDamping = true; orbita.maxPolarAngle = Math.PI * 0.495; orbita.minDistance = 10; orbita.maxDistance = 6000;

const cargador = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const cargar = (f) => new Promise((ok, mal) => cargador.load("ciudad/" + f, (g) => {
  g.scene.traverse((o) => { if (o.isMesh) { o.material = material; o.matrixAutoUpdate = false; o.updateMatrix(); } });
  ok(g.scene);
}, undefined, mal));

let IND, MOS = [], PASOS = [], cargando = 0;
const RC = () => IND.radio_cerca_m, RM = () => IND.medio_hasta_m, L = () => IND.lado_m;
function nivelPara(m, d) {
  if (d < RC() && m.niveles.cerca) return "cerca";
  if (d < RM() && m.niveles.medio) return "medio";
  return m.niveles.lejos ? "lejos" : (m.niveles.medio ? "medio" : "cerca");
}
function distancia(m) {   // de la cámara al cuadro, en metros de la maqueta (con la altura)
  const x = camara.position.x, y = -camara.position.z, h = camara.position.y;
  const dx = Math.max(m.ix * L() - x, 0, x - (m.ix + 1) * L()), dy = Math.max(m.iy * L() - y, 0, y - (m.iy + 1) * L());
  return Math.hypot(dx, dy, h);
}
function actualizar() {
  for (const m of MOS) {
    const d = distancia(m), quiere = nivelPara(m, d);
    if (!m.obj[quiere] && !m.pide[quiere] && cargando < 8) {
      m.pide[quiere] = true; cargando++;
      cargar(m.niveles[quiere].archivo).then((o) => { m.obj[quiere] = o; o.visible = false; escena.add(o); }).catch((e) => console.error(e)).finally(() => { cargando--; m.pide[quiere] = false; });
    }
    if (m.obj[quiere]) {
      for (const [n, o] of Object.entries(m.obj)) o.visible = n === quiere;
      m.actual = quiere;
    }
    if (m.obj.cerca && quiere !== "cerca" && d > RC() * 2) {   // lo de cerca se suelta al alejarse
      escena.remove(m.obj.cerca); m.obj.cerca.traverse((o) => o.geometry?.dispose()); delete m.obj.cerca;
    }
  }
  document.documentElement.dataset.cargando = String(cargando + MOS.filter((m) => !m.obj[nivelPara(m, distancia(m))]).length);
}

function ponerCamara(c) {
  camara.position.copy(aTres(c.pos)); camara.up.set(0, 1, 0); camara.lookAt(aTres(c.mira));
  camara.fov = THREE.MathUtils.radToDeg(2 * Math.atan(18 / c.lente_mm / camara.aspect)); camara.updateProjectionMatrix();
  orbita.target.copy(aTres(c.mira));
}

// recorrido: de parada en parada, con un arco de altura según la distancia, y una pausa en cada una
let modo = "orbita", tramo = null;
const suave = (t) => t * t * (3 - 2 * t);
function siguienteTramo(i) {
  const a = PASOS[i].camara, b = PASOS[(i + 1) % PASOS.length].camara;
  const dist = Math.hypot(b.pos[0] - a.pos[0], b.pos[1] - a.pos[1]);
  tramo = { i, a, b, t0: performance.now() + 1200, dur: (2500 + dist / 300 * 1000), arco: Math.min(150, dist * 0.18) };
}
function volar(ahora) {
  const { a, b, t0, dur, arco } = tramo, t = Math.min(1, Math.max(0, (ahora - t0) / dur)), e = suave(t);
  const lerp = (p, q) => p.map((v, k) => v + (q[k] - v) * e);
  const pos = lerp(a.pos, b.pos); pos[2] += Math.sin(Math.PI * e) * arco;
  ponerCamara({ pos, mira: lerp(a.mira, b.mira), lente_mm: a.lente_mm + (b.lente_mm - a.lente_mm) * e });
  return t >= 1;
}

function tamano() {
  const w = lienzo.clientWidth, h = lienzo.clientHeight;
  pinta.setSize(w, h, false); camara.aspect = w / h; camara.updateProjectionMatrix();
}
addEventListener("resize", tamano);

let medida = null, ultimo = 0, sigAct = 0;
function cuadro(ahora) {
  requestAnimationFrame(cuadro);
  if (modo === "recorrido" && tramo && volar(ahora)) {
    if (tramo.i + 1 >= PASOS.length - 1 && medida) terminarMedida();
    if (tramo.i + 1 < PASOS.length - 1) siguienteTramo(tramo.i + 1); else { modo = "orbita"; marcar(); }
  }
  if (modo === "orbita") orbita.update();
  if (ahora > sigAct) { actualizar(); sigAct = ahora + 150; }
  pinta.render(escena, camara);
  const r = pinta.info.render;
  if (medida && ultimo) { medida.dt.push(ahora - ultimo); medida.tris = Math.max(medida.tris, r.triangles); medida.llamadas = Math.max(medida.llamadas, r.calls); }
  ultimo = ahora;
  lectura.textContent = `${r.triangles.toLocaleString("es-MX")} triángulos · ${r.calls} llamadas · ${MOS.filter((m) => m.actual === "cerca").length} mosaicos cerca, ${MOS.filter((m) => m.actual === "medio").length} medio, ${MOS.filter((m) => m.actual === "lejos").length} lejos`;
}
function terminarMedida() {
  const dt = medida.dt.slice(5).sort((a, b) => a - b), media = dt.reduce((a, b) => a + b, 0) / dt.length;
  const p99 = dt[Math.floor(dt.length * 0.99)] || media;
  const bytes = performance.getEntriesByType("resource").filter((e) => e.name.includes("/ciudad/")).reduce((a, e) => a + (e.encodedBodySize || e.transferSize || 0), 0);
  document.documentElement.dataset.fps = JSON.stringify({ fps_media: Math.round(1000 / media), fps_1pct: Math.round(1000 / p99), cuadros: dt.length, segundos: Math.round((performance.now() - medida.t0) / 1000),
    tris_visibles_max: medida.tris, llamadas_max: medida.llamadas, descargado_kb: Math.round(bytes / 1024), gpu: pinta.getContext().getParameter(pinta.getContext().getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL ?? 7937) });
  medida = null;
}

function marcar() { $("b-recorrido").setAttribute("aria-pressed", String(modo === "recorrido")); $("b-orbita").setAttribute("aria-pressed", String(modo === "orbita")); orbita.enabled = modo === "orbita"; }
$("b-recorrido").addEventListener("click", () => { modo = "recorrido"; ponerCamara(PASOS[0].camara); siguienteTramo(0); marcar(); });
$("b-orbita").addEventListener("click", () => { modo = "orbita"; marcar(); });

(async () => {
  try {
    tamano();
    const [ind, datos] = await Promise.all([fetch("ciudad/mosaicos.json").then((r) => r.json()), fetch("../datos.json").then((r) => r.json())]);
    IND = ind; PASOS = datos.viaje.pasos;
    MOS = ind.mosaicos.map((m) => ({ ...m, obj: {}, pide: {}, actual: null }));
    escena.add(await cargar(ind.fondo.archivo));
    const fila = $("paradas");
    PASOS.forEach((p, i) => {
      const b = document.createElement("button"); b.type = "button"; b.dataset.parada = p.id; b.textContent = `${i + 1} · ${p.id}`;
      b.addEventListener("click", () => { modo = "orbita"; marcar(); ponerCamara(p.camara); }); fila.append(b);
    });
    ponerCamara(PASOS[0].camara);
    requestAnimationFrame(cuadro);
    for (let i = 0; i < 600; i++) { actualizar(); if (document.documentElement.dataset.cargando === "0") break; await new Promise((r) => setTimeout(r, 100)); }
    estado.hidden = true; document.documentElement.dataset.listo = "1";
    if (MEDIR) { medida = { dt: [], tris: 0, llamadas: 0, t0: performance.now() }; modo = "recorrido"; siguienteTramo(0); marcar(); }
  } catch (e) { estado.textContent = "No se pudo cargar: " + e.message; console.error(e); }
})();
