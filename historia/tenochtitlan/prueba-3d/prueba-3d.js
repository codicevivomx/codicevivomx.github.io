// Prueba de concepto: el recinto sagrado con las vistas pintadas proyectadas sobre la maqueta (texturas horneadas en
// Blender: fuentes/hornear.py). Cámara libre (órbita), recorrido por las cámaras de las vistas pintadas y lectura de
// cuadros por segundo. «?medir» corre el recorrido 20 s y deja la medida en <html data-fps>.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

const $ = (id) => document.getElementById(id), estado = $("estado"), lectura = $("lectura");
const MEDIR = new URLSearchParams(location.search).has("medir");
const aTres = ([x, y, z]) => new THREE.Vector3(x, z, -y);   // maqueta (X este, Y norte, Z arriba) → three (Y arriba)

const lienzo = $("lienzo");
const pinta = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: "high-performance" });
pinta.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
const escena = new THREE.Scene();
escena.background = new THREE.Color(0x9fc3e6);
escena.fog = new THREE.Fog(0xb9d2e8, 900, 2600);
const camara = new THREE.PerspectiveCamera(50, 16 / 9, 1, 6000);
const orbita = new OrbitControls(camara, lienzo);
orbita.enableDamping = true; orbita.maxPolarAngle = Math.PI * 0.495; orbita.minDistance = 25; orbita.maxDistance = 1400;
orbita.target.set(0, 20, 0); camara.position.set(-330, 190, 260);

const lee = async (f) => { const r = await fetch(f); if (!r.ok) throw new Error(f + " " + r.status); return r.json(); };
const textura = (f, color = true) => new Promise((ok, mal) => new THREE.TextureLoader().load(f, (t) => {
  t.flipY = false; if (color) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(8, pinta.capabilities.getMaxAnisotropy()); ok(t);
}, undefined, mal));
const marcar = { value: 0 };
// color de la textura; con «marcar», lo que ninguna vista pintó sale en rojo
const material = (mapa, falta) => new THREE.ShaderMaterial({
  uniforms: { mapa: { value: mapa }, falta: { value: falta }, marcar, ...THREE.UniformsLib.fog }, fog: true,
  vertexShader: "varying vec2 vUv; \n#include <fog_pars_vertex>\n void main() { vUv = uv; vec4 mvPosition = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mvPosition; \n#include <fog_vertex>\n }",
  fragmentShader: "uniform sampler2D mapa, falta; uniform float marcar; varying vec2 vUv; \n#include <fog_pars_fragment>\n void main() { vec3 c = texture2D(mapa, vUv).rgb; c = mix(c, vec3(.9, .05, .05), marcar * texture2D(falta, vUv).r * .8); gl_FragColor = vec4(c, 1.); \n#include <fog_fragment>\n#include <colorspace_fragment>\n }",
});

let VISTAS = [], modo = "orbita", t0 = 0;
function mirarDesde(v, cam = camara) {
  cam.position.copy(aTres(v.camara.pos)); cam.up.set(0, 1, 0); cam.lookAt(aTres(v.camara.mira));
  cam.fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(Math.atan(v.camara.sensor_mm / 2 / v.camara.lente_mm)) / cam.aspect)); cam.updateProjectionMatrix();
}
// recorrido: la cámara pasa, en curva suave y sin parar, por las cámaras de las vistas pintadas
let curvaPos, curvaMira;
function armarRecorrido() {
  const orden = ["aerea", "zocalo-1519", "lugar-recinto", "lugar-templo", "templo", "vuelo-inicio"].map((id) => VISTAS.find((v) => v.id === id)).filter(Boolean);
  curvaPos = new THREE.CatmullRomCurve3(orden.map((v) => aTres(v.camara.pos)), true, "centripetal");
  curvaMira = new THREE.CatmullRomCurve3(orden.map((v) => aTres(v.camara.mira)), true, "centripetal");
}
function poner(m) {
  modo = m; t0 = performance.now();
  $("b-orbita").setAttribute("aria-pressed", String(m === "orbita")); $("b-recorrido").setAttribute("aria-pressed", String(m === "recorrido"));
  orbita.enabled = m === "orbita";
  if (m === "orbita") { camara.fov = 50; camara.updateProjectionMatrix(); const d = new THREE.Vector3(); camara.getWorldDirection(d); orbita.target.copy(camara.position).addScaledVector(d, Math.max(60, camara.position.y * 1.6)); orbita.target.y = Math.max(2, Math.min(40, orbita.target.y)); orbita.update(); }
}
function medida() {
  const w = lienzo.clientWidth, h = lienzo.clientHeight;
  if (lienzo.width !== Math.round(w * pinta.getPixelRatio()) || lienzo.height !== Math.round(h * pinta.getPixelRatio())) { pinta.setSize(w, h, false); camara.aspect = w / h; camara.updateProjectionMatrix(); }
}

// cuadros por segundo: media de los últimos 2 s; con «?medir», de 20 s de recorrido (media y el 1 % más lento)
const tiempos = []; let ultimo = 0, medidos = [], inicioMedida = 0;
function cuadro(ahora) {
  requestAnimationFrame(cuadro);
  medida();
  if (modo === "recorrido" && curvaPos) {
    const u = Math.max(0, (ahora - t0) / 48000) % 1;   // el primer cuadro puede traer una hora anterior a t0
    camara.position.copy(curvaPos.getPointAt(u)); camara.position.y = Math.max(camara.position.y, 2.6);
    camara.lookAt(curvaMira.getPointAt(u)); camara.fov = 50; camara.updateProjectionMatrix();
  } else orbita.update();
  pinta.render(escena, camara);
  if (ultimo) {
    const dt = ahora - ultimo; tiempos.push(dt); if (tiempos.length > 120) tiempos.shift();
    if (MEDIR && inicioMedida) {
      if (ahora - inicioMedida > 1500) medidos.push(dt);          // el primer segundo y medio no cuenta (subida de texturas)
      if (ahora - inicioMedida > 21500 && !document.documentElement.dataset.fps) {
        const o = [...medidos].sort((a, b) => b - a), media = medidos.reduce((a, b) => a + b, 0) / medidos.length, lento = o[Math.floor(o.length * 0.01)];
        const g = pinta.getContext(), ext = g.getExtension("WEBGL_debug_renderer_info");
        document.documentElement.dataset.fps = JSON.stringify({ fps_media: +(1000 / media).toFixed(1), fps_1pct_lento: +(1000 / lento).toFixed(1), cuadros: medidos.length, ms_peor: +o[0].toFixed(1),
          ancho: lienzo.width, alto: lienzo.height, tarjeta: ext ? g.getParameter(ext.UNMASKED_RENDERER_WEBGL) : "?", triangulos: pinta.info.render.triangles, llamadas: pinta.info.render.calls });
      }
    }
    if (tiempos.length % 20 === 0) { const m = tiempos.reduce((a, b) => a + b, 0) / tiempos.length; lectura.textContent = `${(1000 / m).toFixed(0)} cuadros por segundo · ${pinta.info.render.triangles.toLocaleString("es-MX")} triángulos · ${lienzo.width} × ${lienzo.height}`; }
  }
  ultimo = ahora;
}

async function inicio() {
  const [V, R] = await Promise.all([lee("vistas.json"), lee("reporte.json")]);
  VISTAS = V.vistas;
  const carga = new GLTFLoader(); carga.setMeshoptDecoder(MeshoptDecoder);
  const [modelo, suelo, edificios, fSuelo, fEdificios] = await Promise.all([carga.loadAsync("recinto.glb"), textura("suelo.webp"), textura("edificios.webp"), textura("suelo-falta.png", false), textura("edificios-falta.png", false)]);
  const mats = { suelo: material(suelo, fSuelo), edificios: material(edificios, fEdificios), oculto: new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(...(R.color_oculto || R.color_medio_suelo).map((c) => c / 255), THREE.SRGBColorSpace), fog: true }) };   // caras que no se ven desde fuera: color liso
  const puestos = [];
  modelo.scene.traverse((o) => { if (!o.isMesh) return; const pon = (m) => { puestos.push(m.name + (mats[m.name] ? "" : " (sin textura)")); return mats[m.name] || m; }; o.material = Array.isArray(o.material) ? o.material.map(pon) : pon(o.material); });
  document.documentElement.dataset.materiales = puestos.join(", ");
  escena.add(modelo.scene);
  // más allá de la orilla: un plano con el tono medio del suelo, para que el recinto no flote
  const llano = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000), new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(...R.color_medio_suelo.map((c) => c / 255), THREE.SRGBColorSpace) }));
  llano.rotation.x = -Math.PI / 2; llano.position.y = R.z_suelo - 0.08; escena.add(llano);
  armarRecorrido();
  const NOMBRES = { "lugar-recinto": "El recinto", "lugar-templo": "El templo, desde el suroeste", templo: "El templo, de frente", aerea: "Desde el aire", "zocalo-1519": "Desde el Zócalo", "vuelo-inicio": "La entrada" };
  for (const v of VISTAS) { const b = document.createElement("button"); b.type = "button"; b.textContent = NOMBRES[v.id] || v.id; b.dataset.vista = v.id; b.addEventListener("click", () => { poner("vista"); mirarDesde(v); }); $("vistas").append(b); }
  $("b-orbita").addEventListener("click", () => poner("orbita")); $("b-recorrido").addEventListener("click", () => poner("recorrido"));
  $("b-falta").addEventListener("click", (e) => { marcar.value = marcar.value ? 0 : 1; e.currentTarget.setAttribute("aria-pressed", String(!!marcar.value)); });
  estado.hidden = true; document.documentElement.dataset.listo = "1";
  if (MEDIR) { poner("recorrido"); inicioMedida = performance.now(); }
  requestAnimationFrame(cuadro);
}
inicio().catch((e) => { console.error(e); estado.textContent = "No se pudo cargar el modelo 3D."; });
