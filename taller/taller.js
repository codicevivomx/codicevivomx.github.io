// Taller Códice Vivo — página del garaje-taller (Fase 2, lote 2.4).
// Diseño: claude/diseno-taller.md · Tubería de los modelos: plantilla/modelos/taller/ver.html (lotes 2.1-2.3).
// Zonas con botones y deslizar (riel con snap), intro del portón (primera visita), oclusión dinámica de cerchas,
// herramientas tocables con ficha, lonas «próximamente», zambullida al diorama → lámina de caída libre y regreso,
// atmósfera (cielo, isla de pasto, rayos de luz, halos y bruma; botón «Atmósfera» en modo prueba),
// detalle por zona al acercarse (mesa, herramientas héroe y paquetes de zonas.json), texturas de detalle, sonido silenciado al inicio, modo ligero y escala de resolución dinámica. ?prueba muestra fps/draw calls.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { ajustarContorno, agregarContorno } from "../plantilla/interactivos/caida-libre/taller/toon.js";
import { estilizarDiorama, texturaPaleta } from "../plantilla/modelos/taller/toon-paleta.js";

const MODELOS = "../plantilla/modelos/taller/";
const LAMINA = "../plantilla/interactivos/caida-libre/taller/?desde=taller";
const $ = (s) => document.querySelector(s);
const guardado = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } },
};
const sesion = {
  get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch (e) { /* nada */ } },
};
const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;
const prueba = new URLSearchParams(location.search).has("prueba") || location.hash === "#prueba";
const V3 = THREE.Vector3;
const suave = (k) => (k < 0.5 ? 4 * k * k * k : 1 - ((2 - 2 * k) ** 3) / 2);
const clamp = THREE.MathUtils.clamp;

// Enlace directo al experimento: va derecho a la lámina.
if (location.hash === "#caida-libre") location.replace(LAMINA);

// ---------- Escena y cámara ortográfica isométrica (dirección del greybox y de ver.html) ----------
const lienzo = $("#lienzo");
const renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: "high-performance" });
renderer.setClearColor(0xe9e6e0);
renderer.info.autoReset = false;   // el medidor cuenta también las pasadas de «película»
let ligero = guardado.get("cv-taller-ligero", reducir);
let escalaRes = guardado.get("cv-taller-res", Math.min(devicePixelRatio || 1, 2));
const resMax = () => Math.min(devicePixelRatio || 1, ligero ? 1.5 : 2);
const escena = new THREE.Scene();
const DIR = new V3(1, 0.95, 1).normalize();
const camara = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
const cam = { objetivo: new V3(), zoom: 1, dir: DIR.clone() };
function aplicarCam() {
  camara.position.copy(cam.objetivo).addScaledVector(cam.dir, 60);
  camara.lookAt(cam.objetivo);
  camara.zoom = cam.zoom;
  camara.updateProjectionMatrix();
}
const ajuste = (w, h) => Math.min((camara.right - camara.left) / w, (camara.top - camara.bottom) / h);

// Zonas (ejes de three: X a lo largo, fondo -6 · entrada +6; Z a lo ancho, muro del fondo -3).
// d = dirección de la cámara por zona (inclinación variable): isométrico de lejos; de cerca la cámara «se endereza»:
// la mesa desde arriba (34°: así la lámpara colgante no tapa el diorama; mesa derecha en pantalla) y lo que está en la pared, de frente.
const dirDe = (x, y, z) => new V3(x, y, z).normalize();
const CENITAL = dirDe(0, Math.cos(THREE.MathUtils.degToRad(34)), Math.sin(THREE.MathUtils.degToRad(34)));
const ZONAS = {
  panorama: { n: "Panorama", t: new V3(0, 1.0, 0), w: 15.5, h: 10.5, d: DIR },
  entrada: { n: "Entrada", t: new V3(4.6, 1.4, 0.4), w: 5.6, h: 4.4, d: DIR },
  mesa: { n: "Mesa", t: new V3(1.8, 0.95, 0.2), w: 2.5, h: 1.9, d: CENITAL },
  herramientas: { n: "Herramientas", t: new V3(0, 1.45, -2.75), w: 3.2, h: 2.3, d: dirDe(0, 0.55, 1) },
  pizarron: { n: "Pizarrón", t: new V3(-1.9, 1.35, 0.5), w: 2.6, h: 2.0, d: dirDe(0.34, 0.3, 0.94) },
  biblioteca: { n: "Biblioteca", t: new V3(-4.8, 2.75, -1.9), w: 3.6, h: 2.7, d: dirDe(0.6, 1.1, 1) },
  proximamente: { n: "Próximamente", t: new V3(-4.5, 1.0, 1.4), w: 4.8, h: 3.5, d: DIR },
};
const RIEL = ["entrada", "mesa", "herramientas", "pizarron", "biblioteca", "proximamente"];
const ETIQUETAS = [
  ["Portón", [6, 0.2, 2.9]], ["Corcho", [4.65, 2.3, -2.95]], ["Mesa de experimentos", [1.8, 1.75, 0.2]],
  ["Banco y tablero de sombras", [0, 2.45, -2.95]], ["Pizarrón", [-1.9, 2.25, 0.5]],
  ["Biblioteca · historia (pronto)", [-4.9, 3.45, -2.75], true], ["Química (pronto)", [-5.55, 2.55, 0.9], true],
  ["Robótica (pronto)", [-3.2, 1.45, 2.1], true],
];
// Puntos clave del garaje: plantilla/modelos/taller/zonas.json (lo escribe fuentes/rincon.py desde fuentes/escala.py).
// La página arma sus encuadres y etiquetas desde ahí; si cambia el garaje en Blender, la página se acomoda sola.
let PUNTOS = null;
function aplicarPuntos(z) {
  PUNTOS = z;
  const v = (a, dx = 0, dy = 0, dz = 0) => new V3(a[0] + dx, a[1] + dy, a[2] + dz);
  const gmin = z.garaje.min, gmax = z.garaje.max, ancho = gmax[0] - gmin[0];
  const r = z.proximamente.robotica, q = z.proximamente.quimica;
  Object.assign(ZONAS.panorama, { t: new V3((gmin[0] + gmax[0]) / 2, 0.85, (gmin[2] + gmax[2]) / 2), w: ancho * 1.16, h: ancho * 0.8 });
  Object.assign(ZONAS.entrada, { t: v(z.porton, -1.3, 0.1, 0.3), w: 4.8, h: 3.7 });
  Object.assign(ZONAS.mesa, { t: v(z.mesa), w: 2.9, h: 2.1 });
  Object.assign(ZONAS.herramientas, { t: v(z.tablero, 0, -0.05, 0), w: 2.9, h: 2.2 });
  Object.assign(ZONAS.pizarron, { t: v(z.pizarron, 0, -0.1, 0), w: 2.8, h: 2.2 });
  Object.assign(ZONAS.biblioteca, { t: v(z.biblioteca, 0, 0.2, 0.3), w: 3.2, h: 2.4 });
  Object.assign(ZONAS.proximamente, { t: new V3((r[0] + q[0]) / 2, 0.9, (r[2] + q[2]) / 2), w: 4.2, h: 3.1 });
  const pos = [v(z.porton, 0, -0.95, 2.2), v(z.corcho, 0, 0.65, 0.05), v(z.mesa, 0, 0.8, 0), v(z.tablero, 0, 0.85, 0),
    v(z.pizarron, 0.3, 1.25, -0.3), v(z.biblioteca, 0, 1.0, 0), v(q, 0, 1.1, 0), v(r, 0, -0.35, 0.6)];
  pos.forEach((p, i) => { ETIQUETAS[i][1] = [p.x, p.y, p.z]; });
}
$("#zonas").innerHTML = Object.keys(ZONAS).map((k) => `<button class="chip" data-zona="${k}">${ZONAS[k].n}</button>`).join("");
$("#etiquetas").innerHTML = ETIQUETAS.map(([t, , p]) => `<div class="et${p ? " pronto" : ""}"></div>`).join("");
const etiquetas = [...document.querySelectorAll("#etiquetas .et")];
etiquetas.forEach((el, i) => { el.textContent = ETIQUETAS[i][0]; });

// ---------- Sonido (arranca silenciado; el audio se crea solo al tocar el botón) ----------
let ac = null, sonido = false;
function sfx(tipo) {
  if (!sonido || !ac) return;
  try {
    const t = ac.currentTime;
    if (tipo === "clic") {
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = 880; g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.09);
      return;
    }
    const dur = tipo === "porton" ? 2.2 : 0.9;
    const b = ac.createBuffer(1, Math.floor(ac.sampleRate * dur), ac.sampleRate), ch = b.getChannelData(0);
    for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
    const n = ac.createBufferSource(); n.buffer = b;
    const f = ac.createBiquadFilter(); f.type = tipo === "porton" ? "lowpass" : "bandpass";
    f.frequency.setValueAtTime(tipo === "porton" ? 500 : 300, t);
    f.frequency.exponentialRampToValueAtTime(tipo === "porton" ? 900 : 1800, t + dur * 0.8);
    const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.09, t + 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    n.connect(f).connect(g).connect(ac.destination); n.start(t);
  } catch (e) { /* sin audio */ }
}
$("#b-sonido").addEventListener("click", () => {
  sonido = !sonido;
  if (sonido && !ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { sonido = false; } }
  if (ac && sonido) ac.resume().catch(() => {});
  $("#b-sonido").textContent = "Sonido: " + (sonido ? "sí" : "no");
  $("#b-sonido").setAttribute("aria-pressed", sonido);
  sfx("clic");
});
function ponerLigero(v) {
  ligero = v; guardado.set("cv-taller-ligero", v); $("#b-ligero").setAttribute("aria-pressed", v);
  escalaRes = Math.min(escalaRes, resMax()); renderer.setPixelRatio(escalaRes); tamano();
}
$("#b-ligero").addEventListener("click", () => ponerLigero(!ligero));
$("#b-ligero").setAttribute("aria-pressed", ligero);

// ---------- Avisos y ficha ----------
let avisoT = 0;
function aviso(txt, ms = 2600) {
  const el = $("#aviso"); el.textContent = txt; el.hidden = false;
  clearTimeout(avisoT); avisoT = setTimeout(() => { el.hidden = true; }, ms);
}
// Fichas: solo instrumentos reales, con los datos que tendría uno profesional (claude/diseno-taller.md §6).
const FICHAS = {
  cronometro: { t: "Cronómetro analógico de bolsillo", d: [["Mide", "tiempo"], ["Rango", "30 s por vuelta (contador de 15 min)"],
    ["Resolución", "0.1 s"], ["Error", "± 0.2 s (tu reacción)"]], n: "Lo usas en «El salto» para medir cuánto tarda la caída." },
  computadora: { t: "Computadora de salto de muñeca", d: [["Mide", "velocidad vertical y altitud"], ["Rango", "0–80 m/s"],
    ["Resolución", "1 m/s"]], n: "La llevan los paracaidistas: calcula la velocidad con el cambio de presión del aire." },
  altimetro: { t: "Altímetro analógico de muñeca", d: [["Mide", "altura"], ["Rango", "0–4 000 m"], ["Marcas", "cada 100 m"]],
    n: "El instrumento que lleva todo paracaidista; las zonas amarilla y roja avisan cuándo abrir." },
};
function abrirFicha(id) {
  const f = FICHAS[id]; if (!f) return;
  $("#ficha-titulo").textContent = f.t;
  const dl = $("#ficha-datos"); dl.textContent = "";
  for (const [a, b] of f.d) {
    const dt = document.createElement("dt"); dt.textContent = a;
    const dd = document.createElement("dd"); dd.textContent = b; dl.append(dt, dd);
  }
  $("#ficha-nota").textContent = f.n;
  $("#ficha").hidden = false; sfx("clic");
}
$("#ficha-cerrar").addEventListener("click", () => { $("#ficha").hidden = true; if (enfoque) { enfoque = null; ir(zona); } });
function velo(v, cb) { $("#velo").style.opacity = v; setTimeout(() => cb && cb(), reducir ? 0 : 320); }

// ---------- Carga de modelos (al tocar «Entrar») ----------
const cargador = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const texturas = new THREE.TextureLoader();
let g = null;               // escenas cargadas
let txDetalle = null;       // texturas de detalle (madera, concreto, metal)
let matCerchas = [], matLonas = [], matPorton = [], paneles = [], diorama = null, sello = null, ancla = null;
// Horneado: color de paleta × luz. gltfpack guarda la corrección de UV cuantizado (KHR_texture_transform)
// solo en la paleta: el lightmap usa esa misma (ver plantilla/modelos/taller/ver.html).
function horneado(raiz, nombre, luz, transparente = false, contorno = true) {
  const intensidad = raiz.getObjectByName(nombre)?.userData.intensidad_luz ?? 1;
  const mats = [];
  raiz.traverse((o) => {
    if (!o.isMesh || o.name === "contorno") return;
    const mapa = o.material.map, lm = luz.clone();
    lm.flipY = false; lm.colorSpace = THREE.SRGBColorSpace; lm.channel = 1;
    lm.offset.copy(mapa.offset); lm.repeat.copy(mapa.repeat); lm.rotation = mapa.rotation; lm.center.copy(mapa.center);
    lm.needsUpdate = true;
    // Follaje del kit (tarjetas pintadas): su propio atlas (no la paleta), alfa recortado y doble cara; sin contorno.
    const follaje = /^follaje/i.test(o.material.name || "") || o.material.alphaTest > 0;
    const conLuz = !!o.geometry.attributes.uv1;
    o.material = new THREE.MeshBasicMaterial({ map: follaje ? mapa : texturaPaleta(mapa), lightMap: conLuz ? lm : null,
      transparent: transparente, lightMapIntensity: intensidad * Math.PI,
      alphaTest: follaje ? 0.5 : 0, side: follaje ? THREE.DoubleSide : THREE.FrontSide });
    if (!follaje) detallar(o.material);
    mats.push(o.material);
    if (contorno && !follaje && !/piso_detalle/i.test(o.name + " " + (o.parent?.name || ""))) { const c = agregarContorno(o); c.userData.interactivo = nombre === "Herramientas"; c.visible = verContorno(c); contornosTaller.push(c); }
  });
  escena.add(raiz);
  return mats;
}
// Texturas de detalle (contra el «look de plastilina»): cada celda de la paleta tiene un tipo (R madera, G concreto,
// B metal) y se multiplica una textura repetible con proyección triplanar en mundo (como plantilla/modelos/taller/ver.html).
const CLASE = { madera: ["C59A6B", "E0BE94", "A67B50", "87613F"], concreto: ["C9C4BB", "ADA89F", "9A958C"],
  metal: ["9AA0AA", "5E636D", "C9CED6", "8E94A0", "C3C8CE", "8E9398"] };
let texTipo = null;
// Estilo ilustrado (contra el «look de plastilina»): la luz horneada se pinta en bandas suaves, con sombras frías y
// luces cálidas (como un ilustrador), un poco más de saturación y contorno de tinta fino en los objetos.
// fuerza 0 = como sale de Blender; 1 = ilustrado.
const ESTILO = { fuerza: { value: guardado.get("cv-taller-estilo", 0) } };   // versión posible: arranca apagado
const contornosTaller = [];
// Preset «Ghibli» (prueba de estilo): sombras de color sin bandas, manchas de sol entre hojas, filtro de pintura y
// contorno solo en lo que se puede tocar (como los personajes de Ghibli sobre fondos pintados).
const GHIBLI = { on: guardado.get("cv-taller-ghibli", false), sombra: { value: 0 }, pintura: 0,
  pincel: { value: guardado.get("cv-taller-pincel", false) ? 1 : 0 },
  npr: { value: guardado.get("cv-taller-npr", false) ? 1 : 0 } };
// Dirección del sol de tarde (entra por el portón, +x) para la luz de borde del render ilustrado.
const SOL = new THREE.Vector3(1, 0.85, 0.35).normalize();
GHIBLI.sombra.value = GHIBLI.on ? 1 : 0;
const verContorno = (c) => !c.userData.sinContorno && (ESTILO.fuerza.value > 0.5 || (GHIBLI.on && c.userData.interactivo));
const ATMOS_TARDE = { value: guardado.get("cv-taller-atmos", false) ? 1 : 0 };   // lo usa la atmósfera (más abajo)
function tipoDePaleta(img) {
  const cv = document.createElement("canvas"); cv.width = cv.height = 16;
  const c2 = cv.getContext("2d"); c2.imageSmoothingEnabled = false; c2.drawImage(img, 0, 0, 16, 16);
  const px = c2.getImageData(0, 0, 16, 16).data, datos = new Uint8Array(16 * 16 * 4);
  const hex = (i) => [0, 1, 2].map((k) => px[i + k].toString(16).padStart(2, "0")).join("").toUpperCase();
  const cerca = (h, lista) => lista.some((l) => [0, 2, 4].every((k) => Math.abs(parseInt(h.substr(k, 2), 16) - parseInt(l.substr(k, 2), 16)) <= 3));
  for (let i = 0; i < 256; i++) {
    const h = hex(i * 4);
    datos[i * 4] = cerca(h, CLASE.madera) ? 255 : 0; datos[i * 4 + 1] = cerca(h, CLASE.concreto) ? 255 : 0;
    datos[i * 4 + 2] = cerca(h, CLASE.metal) ? 255 : 0; datos[i * 4 + 3] = 255;
  }
  const t = new THREE.DataTexture(datos, 16, 16);
  t.magFilter = t.minFilter = THREE.NearestFilter; t.needsUpdate = true;
  return t;
}
// GLSL del render ilustrado (NPR), compartido por el escenario y las herramientas héroe.
const GLSL_NPR = `
float nH(vec2 p) { return fract(sin(dot(mod(p, 289.0), vec2(127.1, 311.7))) * 43758.5453); }
float nN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(nH(i), nH(i + vec2(1, 0)), f.x), mix(nH(i + vec2(0, 1)), nH(i + vec2(1, 1)), f.x), f.y); }
vec3 aHSV(vec3 c) { vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0); vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r)); float d = q.x - min(q.w, q.y);
  return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + 1e-10)), d / (q.x + 1e-10), q.x); }
vec3 aRGB(vec3 c) { vec3 p = abs(fract(c.xxx + vec3(1.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0); return c.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), c.y); }
// Sombra de color: el tono gira hacia el azul por el camino corto, gana saturación y baja de valor.
// Lo casi neutro (blancos, cremas, grises) se sombrea azul-lavanda, como en las pinturas de fondo.
vec3 nprSombra(vec3 a) { vec3 h = aHSV(a); float d = 0.62 - h.x; d -= floor(d + 0.5);
  float gris = 1.0 - smoothstep(0.1, 0.32, h.y);
  vec3 colorida = aRGB(vec3(fract(h.x + clamp(d, -0.05, 0.08)), clamp(h.y * 1.2, 0.0, 1.0), h.z * 0.62));
  vec3 neutra = aRGB(vec3(0.64, 0.17, h.z * 0.68));
  return mix(colorida, neutra, gris); }
// 3 tonos (sombra / medio / luz cálida) con orilla suave que tiembla con ruido en coordenadas de pantalla.
vec3 nprTonos(vec3 a, float l, float u1, float u2) {
  float nz = nN(gl_FragCoord.xy / 7.0) * 0.6 + nN(gl_FragCoord.xy / 2.6) * 0.4 - 0.5;
  float e1 = smoothstep(u1 - 0.05, u1 + 0.05, l + nz * 0.09), e2 = smoothstep(u2 - 0.05, u2 + 0.05, l + nz * 0.07);
  return mix(mix(nprSombra(a), a * 0.88, e1), a * vec3(1.04, 1.0, 0.94), e2);
}`;
// Herramientas héroe en render ilustrado: metal con el matcap pintado del kit (bandas + brillo dibujado),
// lo demás con 3 tonos, luz de borde; lo impreso de la carátula conserva su color (cae en el tono de luz).
let matcapMetal = null;
function materialHeroeNPR(orig) {
  return new THREE.ShaderMaterial({
    uniforms: { mapa: { value: orig.map }, mr: { value: orig.metalnessMap || orig.roughnessMap }, matMetal: { value: matcapMetal }, uSol: { value: SOL } },
    vertexShader: `varying vec2 vUv; varying vec3 vN, vNv, vPosW;
      void main() { vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vNv = normalize(normalMatrix * normal);
        vec4 w = modelMatrix * vec4(position, 1.0); vPosW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `#include <common>
      uniform sampler2D mapa, mr, matMetal; uniform vec3 uSol; varying vec2 vUv; varying vec3 vN, vNv, vPosW;
      ${GLSL_NPR}
      void main() {
        vec3 a = texture2D(mapa, vUv).rgb; float metal = texture2D(mr, vUv).b;
        vec3 N = normalize(vN), V = normalize(cameraPosition - vPosW);
        float l = dot(N, uSol) * 0.5 + 0.5;
        vec3 c = nprTonos(a, l, 0.36, 0.62);
        vec3 mc = texture2D(matMetal, normalize(vNv).xy * 0.48 + 0.5).rgb;
        c = mix(c, mc * mix(vec3(1.0), a * 1.5, 0.2), smoothstep(0.4, 0.6, metal));
        c += vec3(1.0, 0.84, 0.6) * pow(1.0 - max(dot(N, V), 0.0), 3.0) * max(dot(N, uSol), 0.0) * 0.35;
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  });
}
function aplicarNPRHeroe() {
  if (!heroe) return;
  heroe.raiz.traverse((o) => {
    if (!o.isMesh || o.name.startsWith("contorno") || o.material?.name === "vidrio") return;
    if (!o.userData.matPBR) { if (!o.material.map) return; o.userData.matPBR = o.material; }
    if (GHIBLI.npr.value > 0 && matcapMetal) o.material = (o.userData.matNPR ??= materialHeroeNPR(o.userData.matPBR));
    else o.material = o.userData.matPBR;
  });
}
function detallar(m) {
  if (!m.map || !txDetalle || !m.map.image) return;
  texTipo ??= tipoDePaleta(m.map.image);
  const [txMadera, txConcreto, txMetal] = txDetalle;
  for (const t of txDetalle) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; }
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { tTipo: { value: texTipo }, tMadera: { value: txMadera }, tConcreto: { value: txConcreto }, tMetal: { value: txMetal }, uEstilo: ESTILO.fuerza, uTarde: ATMOS_TARDE, uSombra: GHIBLI.sombra, uPincel: GHIBLI.pincel, uNPR: GHIBLI.npr, uSol: { value: SOL } });
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vPosW; varying vec3 vNorW;")
      .replace("#include <fog_vertex>", "#include <fog_vertex>\nvPosW = (modelMatrix * vec4(transformed, 1.0)).xyz; vNorW = normalize(mat3(modelMatrix) * normal);");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vPosW; varying vec3 vNorW;
uniform sampler2D tTipo, tMadera, tConcreto, tMetal; uniform float uEstilo, uTarde, uSombra, uPincel, uNPR; uniform vec3 uSol;
${GLSL_NPR}
float triplanar(sampler2D t, vec3 p, vec3 w) { return texture2D(t, p.zy).r * w.x + texture2D(t, p.xz).r * w.y + texture2D(t, p.xy).r * w.z; }
// Pincel (prueba de estilo «pintado a mano»): ruido procedural en mundo, sin texturas.
float pH(vec2 p) { return fract(sin(dot(mod(p, 289.0), vec2(127.1, 311.7))) * 43758.5453); }
float pN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(pH(i), pH(i + vec2(1, 0)), f.x), mix(pH(i + vec2(0, 1)), pH(i + vec2(1, 1)), f.x), f.y); }
float pMancha(vec2 p) { return 0.6 * pN(p) + 0.4 * pN(p * 2.3 + 7.1); }
// Trazo de pincel: ruido muy estirado en una dirección (un poco inclinada), en dos tamaños.
float pTrazo(vec2 p) { p = mat2(0.94, 0.34, -0.34, 0.94) * p;
  return (0.6 * pN(vec2(p.x * 2.0, p.y * 15.0)) + 0.4 * pN(vec2(p.x * 1.1 + 3.0, p.y * 6.5))) * 2.0 - 1.0; }`)
      .replace("#include <map_fragment>", `#include <map_fragment>
{
  vec3 tipo = texture2D(tTipo, vMapUv).rgb;
  if (tipo.r + tipo.g + tipo.b > 0.5) {
    vec3 w = abs(normalize(vNorW)); w /= (w.x + w.y + w.z);
    float k = tipo.r * (triplanar(tMadera, vPosW / 0.6, w) * 2.0 - 1.0) * 0.30
            + tipo.g * (triplanar(tConcreto, vPosW / 1.2, w) * 2.0 - 1.0) * 0.40
            + tipo.b * (triplanar(tMetal, vPosW / 0.3, w) * 2.0 - 1.0) * 0.25;
    diffuseColor.rgb *= 1.0 + k;
  }
  float lumC = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
  diffuseColor.rgb = mix(vec3(lumC), diffuseColor.rgb, 1.0 + 0.18 * uEstilo);   // un poco más de color
  if (uPincel > 0.0) {
    // Como gouache: dentro de una misma superficie el color cambia de tono (manchas cálidas y frías) y se notan
    // los trazos del pincel. Proyección triplanar con mezcla cerrada para que el trazo siga la cara.
    vec3 w2 = pow(abs(normalize(vNorW)), vec3(4.0)); w2 /= (w2.x + w2.y + w2.z);
    vec3 q = vPosW;
    float man = pMancha(q.zy * 1.4) * w2.x + pMancha(q.xz * 1.4 + 11.0) * w2.y + pMancha(q.xy * 1.4 + 23.0) * w2.z;
    float tra = pTrazo(q.zy * 1.6) * w2.x + pTrazo(q.xz * 1.6 + 5.0) * w2.y + pTrazo(q.xy * 1.6 + 9.0) * w2.z;
    vec3 tono = mix(vec3(0.89, 0.96, 1.10), vec3(1.09, 1.0, 0.87), smoothstep(0.25, 0.75, man));
    diffuseColor.rgb *= mix(vec3(1.0), tono * (1.0 + tra * 0.11), uPincel);
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * diffuseColor.rgb * 1.25, 0.12 * uPincel);  // colores más densos
  }
}`)
      .replace("#include <aomap_fragment>", `#ifdef USE_LIGHTMAP
{
  // Luz en bandas suaves + sombras frías / luces cálidas.
  vec3 Lc = reflectedLight.indirectDiffuse;
  float l = dot(Lc, vec3(0.299, 0.587, 0.114));
  float b = l * 3.0;
  float lb = (floor(b) + smoothstep(0.3, 0.7, fract(b))) / 3.0;
  float ls = mix(l, lb, 0.75 * uEstilo);
  vec3 tinte = mix(vec3(0.80, 0.86, 1.04), vec3(1.05, 1.0, 0.90), smoothstep(0.2, 0.95, ls));
  reflectedLight.indirectDiffuse = Lc * (ls / max(l, 1e-3)) * mix(vec3(1.0), tinte, max(uEstilo, 0.85 * uSombra));
  // Atmósfera: el interior queda un poco a la sombra (fresco) para que los rayos de sol se lean.
  reflectedLight.indirectDiffuse *= mix(vec3(1.0), vec3(0.9, 0.91, 0.97), uTarde);
  // Pincel: filo de luz pintado en las orillas redondeadas (donde la normal cambia rápido en pantalla).
  float filo = clamp(length(fwidth(normalize(vNorW))) * 5.0 - 0.15, 0.0, 1.0);
  reflectedLight.indirectDiffuse *= 1.0 + filo * 0.28 * uPincel * vec3(1.0, 0.96, 0.86);
  // Render ilustrado (NPR pintado, como el laboratorio del kit): 3 tonos con orilla de pincel que tiembla en
  // pantalla, sombra de color saturada (gira hacia el azul), luz de borde cálida y grano de papel.
  if (uNPR > 0.0) {
    vec3 a = max(diffuseColor.rgb, vec3(0.02));
    float lv = dot(reflectedLight.indirectDiffuse, vec3(0.299, 0.587, 0.114));
    vec3 c = nprTonos(a, lv, 0.46, 0.80);
    c = mix(c, c * (lv / max(mix(mix(0.36, 0.7, smoothstep(0.42, 0.5, lv)), 1.0, smoothstep(0.76, 0.84, lv)), 0.05)), 0.22);
    vec3 N = normalize(vNorW), V = normalize(cameraPosition - vPosW);
    c += a * vec3(1.0, 0.84, 0.6) * pow(1.0 - max(dot(N, V), 0.0), 3.0) * max(dot(N, uSol), 0.0) * 0.5;
    c *= 1.0 + (pN(gl_FragCoord.xy * 0.9) - 0.5) * 0.045;
    reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, c / a, uNPR);
  }
}
#endif
#include <aomap_fragment>`);
  };
  m.customProgramCacheKey = () => "detalle";
  m.needsUpdate = true;
}

async function cargarTodo() {
  const lista = ["garaje-cascaron.glb", "cerchas.glb", "porton.glb", "rincon-mesa.glb", "diorama-caida-libre.glb",
    "mobiliario.glb", "lonas.glb", "herramientas-tablero.glb", "garaje-luz.webp", "rincon-mesa-luz.webp",
    "mobiliario-luz.webp", "lonas-luz.webp", "herramientas-luz.webp",
    "detalle-madera.webp", "detalle-concreto.webp", "detalle-metal.webp"];
  let hechos = 0;
  const marca = (p) => p.then((r) => { hechos++; $("#avance").textContent = Math.round(hechos / lista.length * 100); return r; });
  const puntos = fetch(MODELOS + "zonas.json").then((x) => x.json()).then(aplicarPuntos).catch(() => {});
  const r = await Promise.all(lista.map((n) => marca(n.endsWith(".glb") ? cargador.loadAsync(MODELOS + n) : texturas.loadAsync(MODELOS + n))));
  await puntos;
  const [casc, cer, por, rin, dio, mob, lon, her, lGar, lRin, lMob, lLon, lHer, dMad, dCon, dMet] = r;
  txDetalle = [dMad, dCon, dMet];
  g = { casc: casc.scene, cer: cer.scene, por: por.scene, rin: rin.scene, mob: mob.scene, lon: lon.scene, her: her.scene };
  horneado(g.casc, "Cascaron", lGar);
  matCerchas = horneado(g.cer, "Cerchas", lGar, true, false);
  horneado(g.rin, "Rincon", lRin);
  horneado(g.mob, "Mobiliario", lMob);
  registrarAnimables(g.rin); registrarAnimables(g.mob); registrarAnimables(g.her);
  matLonas = horneado(g.lon, "Lonas", lLon, true);
  horneado(g.her, "Herramientas", lHer);
  // Portón: paneles sin lightmap (se mueven) con luz sencilla; posiciones cerrado/abierto en los extras.
  escena.add(new THREE.HemisphereLight(0xeef4ff, 0x9a958c, 1.6));
  const sol = new THREE.DirectionalLight(0xffffff, 1.2); sol.position.set(6, 5, 4); escena.add(sol);
  g.por.traverse((o) => { if (o.isMesh) { o.material = new THREE.MeshLambertMaterial({ map: texturaPaleta(o.material.map), transparent: true }); matPorton.push(o.material); } });
  g.por.traverse((o) => {
    if (!/^porton_panel_\d$/.test(o.name) || !o.userData.abierto_pos) return;
    const u = o.userData;
    paneles.push({ o, p0: new V3(...u.cerrado_pos), p1: new V3(...u.abierto_pos),
      q0: new THREE.Quaternion(), q1: new THREE.Quaternion().setFromEuler(new THREE.Euler(...u.abierto_rot)) });
  });
  escena.add(g.por);
  // Diorama (toon) sobre su ancla en el tapete + sello de «completado».
  diorama = dio.scene; estilizarDiorama(diorama); registrarAnimables(diorama);
  ancla = g.rin.getObjectByName("ancla_diorama"); ancla.add(diorama);
  sello = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.012, 6, 48), new THREE.MeshBasicMaterial({ color: 0x3fbf8c }));
  sello.rotation.x = Math.PI / 2; sello.position.y = 0.08; sello.visible = guardado.get("cv-hecho-caida-libre", false);
  ancla.add(sello);
  crearPolvo();
  crearAtmosfera();
  // Exterior (banqueta, barda con bugambilia, árbol, poste): siempre visible, pero se baja después del garaje.
  cargarPaquete("exterior").then((pq) => { if (pq?.raiz) pq.raiz.visible = true; });
}
function ponerPorton(a) {
  for (const pn of paneles) {
    const k = Number(pn.o.name.split("_").pop());          // 1 abajo … 6 arriba (ver.html)
    const t = clamp(a * 1.5 - (6 - k) * 0.1, 0, 1), e = t * t * (3 - 2 * t);
    pn.o.position.lerpVectors(pn.p0, pn.p1, e);
    pn.o.quaternion.slerpQuaternions(pn.q0, pn.q1, clamp(e * 1.6 - 0.3, 0, 1));
  }
}
const centroDiorama = () => ancla.localToWorld(new V3(0, 0.2, 0));

// ---------- Detalle por zona (LOD): la mesa de cerca se descarga al entrar a la zona Mesa y se libera al salir ----------
let det = null, detPromesa = null, detActivo = false;
const quiereDetalle = () => zona === "mesa" || modo === "zambullida" || modo === "regreso";
function cargarDetalle() {
  if (!detPromesa) {
    detPromesa = Promise.all([cargador.loadAsync(MODELOS + "mesa-detalle.glb"), texturas.loadAsync(MODELOS + "mesa-detalle-luz.webp")])
      .then(([gd, luz]) => {
        horneado(gd.scene, "MesaDetalle", luz);
        // Parche de piso: se desvanece en sus orillas con el alfa por vértice (ver plantilla/modelos/taller/ver.html).
        gd.scene.getObjectByName("Piso_detalle")?.traverse((o) => {
          if (!o.isMesh) return;
          Object.assign(o.material, { transparent: true, vertexColors: true, depthWrite: false }); o.material.needsUpdate = true;
          o.renderOrder = 1;
        });
        gd.scene.visible = false;
        registrarAnimables(gd.scene);
        det = { raiz: gd.scene, ancla: gd.scene.getObjectByName("ancla_diorama") };
        return det;
      })
      .catch(() => { detPromesa = null; return null; });
  }
  return detPromesa;
}
function liberar(raiz) {
  // Suelta la memoria de video; si se vuelve a mostrar, three la sube de nuevo (el archivo ya está en caché).
  raiz.traverse((o) => {
    if (!o.isMesh) return;
    o.geometry.dispose();
    for (const m of [].concat(o.material)) { m.map?.dispose(); m.lightMap?.dispose(); m.dispose(); }
  });
}
// Herramientas héroe (LOD de la zona Herramientas): PBR que refleja el taller (entorno.webp, Cycles).
let heroe = null, heroePromesa = null, heroeActivo = false;
function cargarHeroe() {
  if (!heroePromesa) {
    heroePromesa = Promise.all([cargador.loadAsync(MODELOS + "herramientas-heroe.glb"), texturas.loadAsync(MODELOS + "entorno.webp"),
      texturas.loadAsync(MODELOS + "matcap-metal-pintado.webp").catch(() => null)])
      .then(([gh, ent, mc]) => {
        if (mc) { mc.colorSpace = THREE.SRGBColorSpace; matcapMetal = mc; }
        ent.mapping = THREE.EquirectangularReflectionMapping; ent.colorSpace = THREE.SRGBColorSpace;
        const pmrem = new THREE.PMREMGenerator(renderer);
        const env = pmrem.fromEquirectangular(ent).texture; pmrem.dispose(); ent.dispose();
        gh.scene.traverse((o) => {
          if (!o.isMesh) return;
          o.material.envMap = env;
          if (o.material.name !== "vidrio" && !o.name.startsWith("contorno")) { const c = agregarContorno(o); c.userData.interactivo = true; c.visible = verContorno(c); contornosTaller.push(c); }
          if (o.material.name === "vidrio") {
            // Vidrio: casi no tapa lo de abajo y SUMA el reflejo (igual que ver.html; una sola pasada).
            Object.assign(o.material, { color: new THREE.Color(0x000000), roughness: 0.03, metalness: 0, opacity: 0.06,
              transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor,
              blendDst: THREE.OneMinusSrcAlphaFactor, envMapIntensity: 1.6, side: THREE.FrontSide });
            o.renderOrder = 2;
          }
        });
        registrarAnimables(gh.scene);
        gh.scene.visible = false; escena.add(gh.scene);
        heroe = { raiz: gh.scene, env };
        aplicarNPRHeroe();
        return heroe;
      })
      .catch(() => { heroePromesa = null; return null; });
  }
  return heroePromesa;
}
async function ponerHeroe(si) {
  if (si === heroeActivo || !g) return;
  if (si) {
    const h = await cargarHeroe();
    if (!h || heroeActivo || zona !== "herramientas") return;
    heroeActivo = true; h.raiz.visible = true; g.her.visible = false;
  } else {
    heroeActivo = false; g.her.visible = true;
    if (heroe) { heroe.raiz.visible = false; liberar(heroe.raiz); }
  }
}
// Acercamiento a una herramienta: la cámara se pone de frente a ella (aquí se luce la versión héroe) y abre su ficha.
let enfoque = null;
function enfocar(id) {
  if (zona !== "herramientas") { zona = "herramientas"; marcarZona(); ponerDetalle(false); ponerPaquete("herramientas"); }
  ponerHeroe(true);
  const o = (heroeActivo ? heroe.raiz : g.her).getObjectByName(id) || g.her.getObjectByName(id);
  if (!o) { abrirFicha(id); return; }
  enfoque = id; brincar(o);
  cargarHeroe().then((h) => { const oh = h?.raiz.getObjectByName(id); if (oh && enfoque === id) brincar(oh); });
  const z = ZONAS.herramientas, p = o.getWorldPosition(new V3());
  // La ficha tapa la parte de abajo: la herramienta se ve un poco arriba del centro.
  irA(p.clone().add(new V3(0, -0.07, 0)), ajuste(0.3, 0.3), 800, null, z.d);
  abrirFicha(id);
}
// Brinquito al tocar (squash and stretch): se aplasta, salta estirándose y rebota hasta quedarse quieta.
const brincos = [];
function brincar(o) {
  if (reducir || brincos.some((b) => b.o === o)) return;
  brincos.push({ o, base: o.scale.clone(), y0: o.position.y, t0: performance.now() });
}
function pasoBrincos(ahora) {
  for (let i = brincos.length - 1; i >= 0; i--) {
    const b = brincos[i], t = (ahora - b.t0) / 1000;
    if (t > 0.9) { b.o.scale.copy(b.base); b.o.position.y = b.y0; brincos.splice(i, 1); continue; }
    const aplasta = t < 0.1 ? Math.sin(t / 0.1 * Math.PI) * 0.18 : 0;            // anticipación
    const salto = t >= 0.1 && t < 0.45 ? Math.sin((t - 0.1) / 0.35 * Math.PI) : 0; // en el aire
    const resorte = t >= 0.45 ? Math.exp(-(t - 0.45) * 9) * Math.sin((t - 0.45) * 30) * 0.08 : 0;
    const sy = 1 - aplasta + salto * 0.12 + resorte, sx = 1 + aplasta * 0.6 - salto * 0.05 - resorte * 0.5;
    b.o.scale.set(b.base.x * sx, b.base.y * sy, b.base.z * sx);
    b.o.position.y = b.y0 + salto * 0.035;
  }
}

// Polvo flotando en el haz de luz del portón (vida en reposo; 1 draw call).
let polvo = null;
function crearPolvo() {
  const n = 140, pos = new Float32Array(n * 3), fase = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const px = PUNTOS ? PUNTOS.porton[0] : 6, zz = PUNTOS ? PUNTOS.garaje.max[2] : 3;
    pos[i * 3] = px - 3.0 + Math.random() * 2.8; pos[i * 3 + 1] = 0.2 + Math.random() * 2.3; pos[i * 3 + 2] = -zz * 0.85 + Math.random() * zz * 1.7;
    fase[i] = Math.random() * 100;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("fase", new THREE.BufferAttribute(fase, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { t: { value: 0 }, escala: { value: 1 } },
    vertexShader: `attribute float fase; uniform float t; uniform float escala; varying float vA;
      void main() {
        vec3 p = position + vec3(sin(t * 0.21 + fase) * 0.25, mod(t * 0.05 + fase * 0.13, 0.6) - 0.3, cos(t * 0.17 + fase * 1.3) * 0.25);
        vA = 0.35 + 0.35 * sin(t * 0.8 + fase * 3.0);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = 3.0 * escala;
      }`,
    fragmentShader: `varying float vA;
      void main() { float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vec3(1.0, 0.94, 0.8) * vA * smoothstep(0.5, 0.0, d), 1.0); }`,
  });
  polvo = new THREE.Points(geo, mat); polvo.frustumCulled = false; escena.add(polvo);
}
// ---------- Atmósfera (lote A, «como lo pintaría Ghibli»): cielo pintado, isla de pasto, rayos de luz, halos y bruma ----------
// Todo es de la página (sin modelos nuevos): 2 pasadas a pantalla completa + 4 mallas aditivas. Se compara con el botón «Atmósfera».
const ATMOS = { on: guardado.get("cv-taller-atmos", false), t: { value: 0 }, octavas: { value: 4 }, par: { value: new THREE.Vector2() },
  haz: { value: 1 }, halo: 1, grupos: [], halos: [] };
const RUIDO = `
  float h21(vec2 p) { p = mod(p, 289.0); return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
  uniform float octavas;
  float fbm(vec2 p) { float s = 0.0, a = 0.5, n = 0.0; for (int i = 0; i < 5; i++) { if (float(i) >= octavas) break; s += a * vnoise(p); n += a; p = p * 2.03 + 17.1; a *= 0.5; } return s / n; }`;
let texHalo = null;
function haloTextura() {
  if (texHalo) return texHalo;
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const x = c.getContext("2d"), gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,240,200,1)"); gr.addColorStop(0.25, "rgba(255,214,150,0.55)"); gr.addColorStop(1, "rgba(255,200,130,0)");
  x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  texHalo = new THREE.CanvasTexture(c); texHalo.colorSpace = THREE.SRGBColorSpace;
  return texHalo;
}
function halo(escalaX, escalaY, fuerza) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTextura(), blending: THREE.AdditiveBlending, depthWrite: false,
    transparent: true, opacity: fuerza, fog: false }));
  s.scale.set(escalaX, escalaY, 1); s.userData.fuerza = fuerza; s.visible = ATMOS.on; ATMOS.halos.push(s);
  return s;
}
function haloLampara(o) {
  // El foco queda abajo de la pantalla de la lámpara (se mide con su caja en reposo).
  o.updateWorldMatrix(true, true);
  const caja = new THREE.Box3().setFromObject(o), foco = new V3((caja.min.x + caja.max.x) / 2, caja.min.y - 0.02, (caja.min.z + caja.max.z) / 2);
  const h = halo(0.95, 0.95, 0.5); h.position.copy(o.worldToLocal(foco)); h.userData.lampara = true; o.add(h);
}
// Rayo de luz (god ray): un tronco de pirámide aditivo que nace en una abertura y llega al piso, donde deja
// una mancha de sol (charco de luz). Las caras de lado se desvanecen para que se vea como volumen y no como vidrio.
const matRayo = (fuerza, piso) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  uniforms: { t: ATMOS.t, fuerza: { value: fuerza }, haz: ATMOS.haz, hojas: GHIBLI.sombra },
  vertexShader: `varying vec2 vUv; varying float vCara; varying vec3 vP;
    void main() { vUv = uv; vP = position; vec3 n = normalize(normalMatrix * normal); vCara = abs(n.z);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `uniform float t, fuerza, haz, hojas; varying vec2 vUv; varying float vCara; varying vec3 vP;
    float hh(vec2 p) { return fract(sin(dot(mod(p, 289.0), vec2(127.1, 311.7))) * 43758.5453); }
    float rr(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }
    void main() {
      ${piso ? `float a = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x) * smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.82, vUv.y);
      a *= 0.9 + 0.1 * sin(t * 0.5 + vP.x * 1.7);
      // Luz entre hojas (komorebi): la mancha de sol se rompe en manchitas que tiemblan con el viento.
      vec2 q = vP.xz * 3.2 + vec2(sin(t * 0.7) * 0.25, cos(t * 0.53) * 0.2);
      float hoja = smoothstep(0.42, 0.6, rr(q) * 0.65 + rr(q * 2.3 + 7.0) * 0.35);
      a *= mix(1.0, mix(0.35, 1.25, hoja), hojas);`
      : `float a = smoothstep(0.0, 0.1, vUv.y) * (0.3 + 0.7 * (1.0 - vUv.y));
      a *= smoothstep(0.0, 0.3, vUv.x) * smoothstep(1.0, 0.7, vUv.x) * (0.3 + 0.7 * vCara);
      a *= 0.75 + 0.25 * sin(vUv.x * 19.0 + vP.y * 2.0 + t * 0.6) * sin(vUv.x * 7.0 - t * 0.35);`}
      gl_FragColor = vec4(vec3(1.0, 0.84, 0.56) * a * fuerza * haz, 1.0);
    }`,
});
function rayoDeLuz(esquinas, dir, abre, fuerza) {
  const ini = esquinas.map((p) => new V3(...p));
  let fin = ini.map((p) => p.clone().addScaledVector(dir, (p.y - 0.015) / -dir.y));     // donde cada orilla toca el piso
  const cf = fin.reduce((a, p) => a.add(p), new V3()).multiplyScalar(0.25);
  fin = fin.map((p) => p.sub(cf).multiplyScalar(abre).add(cf));
  const pos = [], uv = [];
  for (let i = 0; i < 4; i++) {
    const a = ini[i], b = ini[(i + 1) % 4], a2 = fin[i], b2 = fin[(i + 1) % 4];
    for (const [p, u, v] of [[a, 0, 0], [b, 1, 0], [b2, 1, 1], [a, 0, 0], [b2, 1, 1], [a2, 0, 1]]) { pos.push(p.x, p.y, p.z); uv.push(u, v); }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.computeVertexNormals();
  const haz = new THREE.Mesh(geo, matRayo(fuerza, false)); haz.renderOrder = 3; haz.frustumCulled = false;
  // Mancha de sol en el piso (el cuadrilátero donde aterriza el rayo).
  const gp = new THREE.BufferGeometry(), q = fin;
  gp.setAttribute("position", new THREE.Float32BufferAttribute([q[0], q[1], q[2], q[0], q[2], q[3]].flatMap((p) => [p.x, p.y, p.z]), 3));
  gp.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2));
  gp.setAttribute("normal", new THREE.Float32BufferAttribute(Array(18).fill(0).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  const mancha = new THREE.Mesh(gp, matRayo(fuerza * 1.3, true)); mancha.renderOrder = 2; mancha.frustumCulled = false;
  return [haz, mancha];
}
function crearAtmosfera() {
  const gmin = PUNTOS ? PUNTOS.garaje.min : [-5.2, 0, -2.7], gmax = PUNTOS ? PUNTOS.garaje.max : [5.06, 3, 2.5];
  const px = PUNTOS ? PUNTOS.porton[0] : 5;
  // 1. Cielo pintado: degradado de tarde y cúmulos de dos tonos (luz cálida arriba, sombra lila abajo) que avanzan despacio.
  const cielo = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false,
    uniforms: { t: ATMOS.t, aspecto: { value: 1 }, octavas: ATMOS.octavas, par: ATMOS.par, glitch: POST.glitch },
    vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }`,
    fragmentShader: `uniform float t, aspecto, glitch; uniform vec2 par; varying vec2 vUv; ${RUIDO}
      void main() {
        // Falla de videojuego: de vez en cuando una franja del cielo se corre y se pixela un instante.
        vec2 uv0 = vUv; float tg = floor(t * 2.0), act = step(0.82, h21(vec2(tg, 3.0))) * glitch;
        float yb = h21(vec2(tg, 7.0)), enb = act * step(abs(vUv.y - yb), 0.035);
        vec2 vUv = mix(uv0, floor(uv0 * vec2(48.0, 90.0)) / vec2(48.0, 90.0) + vec2((h21(vec2(tg, 9.0)) - 0.5) * 0.12, 0.0), enb);
        vec3 arriba = vec3(0.36, 0.62, 0.88), medio = vec3(0.66, 0.83, 0.94), abajo = vec3(0.99, 0.88, 0.72);
        vec3 c = mix(abajo, medio, smoothstep(0.0, 0.45, vUv.y)); c = mix(c, arriba, smoothstep(0.45, 1.0, vUv.y));
        vec2 p = vec2(vUv.x * aspecto, vUv.y) * 2.2 + par + vec2(t * 0.012 + 31.7, 11.3);
        // Cúmulos: cada celda puede tener una nube hecha de 7 bolitas en domo, con base plana;
        // arriba crema (le pega el sol) y abajo lila (sombra). Dos capas: lejana (pálida) y cercana.
        {
         vec2 q=p*vec2(0.8,1.6) + vec2(1.0*13.7, 1.0*5.1);
         float m=-1.0, luz=0.0; float baseY=0.0;
         vec2 ci=floor(q);
         for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
           vec2 c0=ci+vec2(i,j); float h=h21(c0+1.0*41.0);
           if(h<0.55) continue;
           vec2 cen=c0+vec2(0.5,0.4)+(vec2(h21(c0+3.1),h21(c0+7.7))-0.5)*vec2(0.4,0.3);
           float ancho=0.55+0.35*h21(c0+9.3);
           float bajo=cen.y-0.06;
           float mc=-1.0, lc=0.0;
           for(int k=0;k<7;k++){ float fk=float(k)/6.0*2.0-1.0;
             float rnd=h21(c0+float(k)*1.37);
             vec2 pc=cen+vec2(fk*ancho*0.5, (1.0-fk*fk)*0.12+rnd*0.04);
             float rad=(0.1+0.09*(1.0-fk*fk)+0.04*rnd)*(0.7+0.5*ancho);
             float d=rad-length(q-pc);
             if(d>mc){ mc=d; lc=clamp(((q.y-pc.y)/rad)*0.8+0.55 - (q.x-pc.x)/rad*0.25,0.0,1.0); }
           }
           mc=min(mc,(q.y-bajo)*0.8);       // base plana
           if(mc>m){ m=mc; luz=smoothstep(0.03,0.2,q.y-bajo)*0.8+0.2*lc; }
         }
         float ed=fwidth(m)*0.8+0.0015;
         float forma=smoothstep(-ed,ed,m)*0.55*smoothstep(0.25,0.55,vUv.y);
         vec3 cs=vec3(0.73,0.75,0.9), cl=vec3(1.0,0.97,0.9);
         float l2=smoothstep(0.45,0.55,luz)*0.85+0.15*luz; l2=max(l2, smoothstep(0.03,0.0,m)*step(0.4,luz));
         c=mix(c,mix(cs,cl,l2),forma);
         }
        
         {
         vec2 q=p*vec2(0.5,1.0) + vec2(2.0*13.7, 2.0*5.1);
         float m=-1.0, luz=0.0; float baseY=0.0;
         vec2 ci=floor(q);
         for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
           vec2 c0=ci+vec2(i,j); float h=h21(c0+2.0*41.0);
           if(h<0.62) continue;
           vec2 cen=c0+vec2(0.5,0.4)+(vec2(h21(c0+3.1),h21(c0+7.7))-0.5)*vec2(0.4,0.3);
           float ancho=0.55+0.35*h21(c0+9.3);
           float bajo=cen.y-0.06;
           float mc=-1.0, lc=0.0;
           for(int k=0;k<7;k++){ float fk=float(k)/6.0*2.0-1.0;
             float rnd=h21(c0+float(k)*1.37);
             vec2 pc=cen+vec2(fk*ancho*0.5, (1.0-fk*fk)*0.12+rnd*0.04);
             float rad=(0.1+0.09*(1.0-fk*fk)+0.04*rnd)*(0.7+0.5*ancho);
             float d=rad-length(q-pc);
             if(d>mc){ mc=d; lc=clamp(((q.y-pc.y)/rad)*0.8+0.55 - (q.x-pc.x)/rad*0.25,0.0,1.0); }
           }
           mc=min(mc,(q.y-bajo)*0.8);       // base plana
           if(mc>m){ m=mc; luz=smoothstep(0.03,0.2,q.y-bajo)*0.8+0.2*lc; }
         }
         float ed=fwidth(m)*0.8+0.0015;
         float forma=smoothstep(-ed,ed,m)*0.95*smoothstep(0.25,0.55,vUv.y);
         vec3 cs=vec3(0.73,0.75,0.9), cl=vec3(1.0,0.97,0.9);
         float l2=smoothstep(0.45,0.55,luz)*0.85+0.15*luz; l2=max(l2, smoothstep(0.03,0.0,m)*step(0.4,luz));
         c=mix(c,mix(cs,cl,l2),forma);
         }
        
        gl_FragColor = vec4(pow(c, vec3(2.2)), 1.0);   // a lineal: three lo convierte al pintar el fondo
      }`,
  }));
  cielo.frustumCulled = false;
  // El cielo se pinta en una textura chica (es suave) y se refresca cada pocos cuadros: casi no cuesta.
  ATMOS.escCielo = new THREE.Scene(); ATMOS.escCielo.add(cielo); ATMOS.camCielo = new THREE.Camera();
  ATMOS.rt = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false });
  ATMOS.cuadro = 0;
  // 2. Isla de pasto bajo el garaje: pasto con manchones, cochera de concreto frente al portón, sombras de nubes que pasan
  //    y sombra de contacto junto a los muros. Se desvanece en el cielo en sus orillas (diorama).
  const cx = (gmin[0] + gmax[0]) / 2, cz = (gmin[2] + gmax[2]) / 2;
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(34, 26).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { t: ATMOS.t, glitch: POST.glitch, octavas: ATMOS.octavas, gmin: { value: new THREE.Vector2(gmin[0], gmin[2]) },
      gmax: { value: new THREE.Vector2(gmax[0], gmax[2]) }, centro: { value: new THREE.Vector2(cx + 1.5, cz + 0.8) }, px: { value: px } },
    vertexShader: `varying vec2 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float t, px, glitch; uniform vec2 gmin, gmax, centro; varying vec2 vW; ${RUIDO}
      void main() {
        float m = fbm(vW * 0.35), f = vnoise(vW * 3.1);
        vec3 c = mix(vec3(0.45, 0.66, 0.36), vec3(0.62, 0.76, 0.4), smoothstep(0.35, 0.65, m));
        c = mix(c, vec3(0.78, 0.8, 0.45), smoothstep(0.62, 0.72, m) * 0.6);
        c *= 0.93 + 0.1 * f;
        // Cochera (frente al portón) y banqueta a lo largo del frente.
        float coch = step(px - 0.1, vW.x) * step(abs(vW.y), 1.75) * step(vW.x, px + 5.0);
        float banq = step(gmax.y + 0.9, vW.y) * step(vW.y, gmax.y + 2.0);
        vec3 conc = vec3(0.86, 0.83, 0.77) * (0.95 + 0.06 * f);
        c = mix(c, conc, max(coch, banq));
        c = mix(c, conc * 0.8, banq * step(fract(vW.x * 0.5), 0.03));
        // Sombra de contacto junto al garaje.
        vec2 d = max(gmin - vW, vW - gmax); float fuera = length(max(d, 0.0));
        c *= mix(0.72, 1.0, smoothstep(0.0, 0.9, fuera));
        // Sombras de nubes que pasan (las mismas nubes del cielo, sobre el suelo).
        float nub = smoothstep(0.45, 0.6, fbm(vW * 0.09 + vec2(t * 0.02, t * 0.006)));
        c = mix(c, c * vec3(0.78, 0.82, 0.95), nub * 0.5);
        // Orilla de la isla: se funde con el cielo, con borde irregular.
        float r = length((vW - centro) / vec2(11.5, 8.0)) + (m - 0.5) * 0.25;
        float alfa = smoothstep(1.0, 0.82, r);
        // Mundo sin cargar: en la orilla el pasto se vuelve píxeles grandes; algunos faltan y otros parpadean.
        vec2 cel = floor(vW / 0.42), wq = (cel + 0.5) * 0.42;
        float rq = length((wq - centro) / vec2(11.5, 8.0)) + (fbm(wq * 0.35) - 0.5) * 0.25;
        float hc = h21(cel + floor(t * 1.5 + h21(cel) * 4.0) * step(0.86, rq) * 7.0);
        vec3 cq = mix(vec3(0.45, 0.66, 0.36), vec3(0.62, 0.76, 0.4), step(0.5, h21(cel * 1.7)));
        float borde = smoothstep(0.66, 0.74, rq);
        vec3 cg = mix(c, cq * (0.96 + 0.08 * h21(cel + 9.0)), borde);
        float ag = step(rq, 0.8 + 0.2 * hc);
        c = mix(c, cg, glitch); alfa = mix(alfa, ag, glitch);
        gl_FragColor = vec4(c, alfa);
      }`,
  }));
  suelo.position.y = -0.02; suelo.renderOrder = -50;
  // 3. Rayos de luz: por el portón (hacia adentro y abajo) y por las dos ventanas altas del muro del fondo.
  const zf = gmin[2] + 0.22;
  const rayos = [
    ...rayoDeLuz([[px, 2.2, -1.3], [px, 2.2, 1.3], [px, 0.1, 1.3], [px, 0.1, -1.3]], new V3(-1, -0.62, -0.18).normalize(), 1.08, 0.15),
    ...rayoDeLuz([[0.15, 2.92, zf], [1.45, 2.92, zf], [1.45, 2.62, zf], [0.15, 2.62, zf]], new V3(-0.25, -1, 0.95).normalize(), 1.25, 0.22),
    ...rayoDeLuz([[3.05, 2.92, zf], [3.85, 2.92, zf], [3.85, 2.62, zf], [3.05, 2.62, zf]], new V3(-0.25, -1, 0.95).normalize(), 1.25, 0.22),
  ];
  // 4. Halos: ventanas y lámpara (la lámpara lo recibe en registrarAnimables).
  const hv = [halo(1.9, 0.75, 0.45), halo(1.3, 0.7, 0.4)];
  hv[0].position.set(0.8, 2.78, zf + 0.05); hv[1].position.set(3.45, 2.78, zf + 0.05);
  for (const o of anim.lamparas) haloLampara(o);
  // 5. Bruma de tarde: lo lejano se aclara un poco hacia el azul del cielo (perspectiva atmosférica).
  ATMOS.niebla = new THREE.Fog(0xdde6ee, 57, 112);
  // 6. Acabado de pantalla: viñeta fría en las esquinas y un poco de luz cálida entrando por arriba a la derecha.
  const acabado = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false, transparent: true, uniforms: { aspecto: { value: 1 } },
    vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `uniform float aspecto; varying vec2 vUv;
      void main() {
        vec2 q = (vUv - 0.5) * vec2(aspecto, 1.0); float v = smoothstep(0.42, 1.05, length(q) * 1.25);
        float sol = smoothstep(0.85, 0.0, length(vUv - vec2(1.05, 1.02)));
        vec3 c = mix(vec3(0.2, 0.22, 0.4), vec3(1.0, 0.9, 0.7), sol / max(sol + v, 0.001));
        gl_FragColor = vec4(c, v * 0.2 + sol * 0.14);
      }`,
  }));
  acabado.frustumCulled = false; acabado.renderOrder = 1000;
  const fondo = new THREE.Group(); voxeles = crearVoxeles(); fondo.add(suelo, voxeles);
  const luz = new THREE.Group(); luz.add(...rayos, ...hv);
  escena.add(fondo, luz, acabado);
  ATMOS.grupos = [fondo, luz, acabado];
  ATMOS.cielo = cielo; ATMOS.acabado = acabado;
  ponerAtmos(ATMOS.on);
}
function ponerAtmos(v) {
  ATMOS.on = v; guardado.set("cv-taller-atmos", v);
  for (const gr of ATMOS.grupos) gr.visible = v;
  for (const h of ATMOS.halos) h.visible = v;
  escena.fog = v ? ATMOS.niebla : null; ATMOS_TARDE.value = v ? 1 : 0;
  escena.background = v && ATMOS.rt ? ATMOS.rt.texture : null; ATMOS.cuadro = 0;
  if (ATMOS.acabado) ATMOS.acabado.visible = v && !ligero;
  const b = $("#b-atmos"); if (b) { b.textContent = "Atmósfera: " + (v ? "sí" : "no"); b.setAttribute("aria-pressed", v); }
}
function pasoAtmos(t, dt) {
  if (!ATMOS.on || !ATMOS.cielo) return;
  ATMOS.t.value = reducir ? 0 : t;
  ATMOS.octavas.value = ligero ? 2 : 4;
  const a = innerWidth / innerHeight;
  ATMOS.cielo.material.uniforms.aspecto.value = a; ATMOS.acabado.material.uniforms.aspecto.value = a;
  const div = ligero ? 4 : 2.5, rw = Math.max(4, Math.round(innerWidth * renderer.getPixelRatio() / div)), rh = Math.max(4, Math.round(innerHeight * renderer.getPixelRatio() / div));
  if (ATMOS.rt.width !== rw || ATMOS.rt.height !== rh) { ATMOS.rt.setSize(rw, rh); ATMOS.cuadro = 0; }
  ATMOS.acabado.visible = !ligero;
  // Paralaje: el cielo se corre un poco al moverse entre zonas (se siente lejos).
  ATMOS.par.value.set((cam.objetivo.x - cam.objetivo.z) * 0.035, cam.objetivo.y * 0.03);
  if (ATMOS.cuadro-- <= 0) {
    ATMOS.cuadro = ligero ? 6 : 3;
    renderer.setRenderTarget(ATMOS.rt); renderer.render(ATMOS.escCielo, ATMOS.camCielo); renderer.setRenderTarget(null);
  }
  // De cerca los rayos y halos bajan para no lavar los detalles (la mesa desde arriba y el tablero de frente).
  const meta = zona === "herramientas" ? 0.3 : zona === "mesa" ? 0.45 : modo === "zambullida" ? 0 : 1;
  ATMOS.haz.value += (meta - ATMOS.haz.value) * Math.min(1, dt * 4);
  const metaT = zona === "panorama" || zona === "entrada" || zona === "proximamente" ? 1 : zona === "mesa" ? 0.35 : 0.55;
  POST.fuerzaTilt += (metaT - POST.fuerzaTilt) * Math.min(1, dt * 3);
  // La pintura afloja de cerca para que las herramientas se lean nítidas.
  const metaP = (!GHIBLI.on ? 0 : zona === "herramientas" ? 0.25 : zona === "mesa" ? 0.35 : 0.55) * (GHIBLI.npr.value > 0 ? 0.4 : 1);
  GHIBLI.pintura += (metaP - GHIBLI.pintura) * Math.min(1, dt * 3);
  for (const h of ATMOS.halos) h.material.opacity = h.userData.fuerza * (h.userData.lampara ? Math.max(0.5, ATMOS.haz.value) : ATMOS.haz.value);
}
// ---------- «Look película» y «mundo sin cargar» (prueba B del estilo) ----------
// Película: el cuadro ya pintado se copia y se le aplica tilt-shift (desenfoque arriba y abajo: se lee como maqueta),
// bloom (lo brillante sangra luz) y gradación de color (sombras azuladas, luces durazno). Se trabaja sobre la copia
// de la pantalla para respetar los colores de todos los materiales tal como ya se ven.
// Mundo sin cargar: la orilla de la isla se deshace en píxeles y alrededor flotan vóxeles que suben, parpadean y se
// rearman, como un videojuego que todavía está cargando el mapa (1 draw call). Con «reducir movimiento» se quedan quietos.
const POST = { pelicula: guardado.get("cv-taller-pelicula", false), glitch: { value: guardado.get("cv-taller-glitch", false) ? 1 : 0 },
  fuerzaTilt: 1 };
let post = null;
function crearPost() {
  const vs = `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false;
  const esc = new THREE.Scene(); esc.add(quad);
  const op = { depthBuffer: false };
  const p = { quad, esc, cam: new THREE.Camera(), fb: null, rtA: new THREE.WebGLRenderTarget(4, 4, op), rtB: new THREE.WebGLRenderTarget(4, 4, op),
    rtC: new THREE.WebGLRenderTarget(4, 4, op), rtD: new THREE.WebGLRenderTarget(4, 4, op), tam: new THREE.Vector2() };
  p.blur = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { tex: { value: null }, dir: { value: new THREE.Vector2() } }, vertexShader: vs,
    fragmentShader: `uniform sampler2D tex; uniform vec2 dir; varying vec2 vUv;
      void main() {
        vec4 s = texture2D(tex, vUv) * 0.227;
        s += (texture2D(tex, vUv + dir * 1.38) + texture2D(tex, vUv - dir * 1.38)) * 0.316;
        s += (texture2D(tex, vUv + dir * 3.23) + texture2D(tex, vUv - dir * 3.23)) * 0.07;
        gl_FragColor = s;
      }` });
  p.brillo = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { tex: { value: null } }, vertexShader: vs,
    fragmentShader: `uniform sampler2D tex; varying vec2 vUv;
      void main() { vec3 c = texture2D(tex, vUv).rgb; float l = dot(c, vec3(0.3, 0.59, 0.11));
        gl_FragColor = vec4(c * smoothstep(0.93, 1.0, l), 1.0); }` });
  // Filtro de pintura (Kuwahara de 4 cuadrantes, media resolución): cada pixel toma el color del cuadrante más parejo
  // de su vecindad, así las superficies se vuelven manchas de pincel y los bordes se conservan.
  p.rtP = new THREE.WebGLRenderTarget(4, 4, op);
  p.pintura = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { tex: { value: null }, px: { value: new THREE.Vector2() } }, vertexShader: vs,
    fragmentShader: `uniform sampler2D tex; uniform vec2 px; varying vec2 vUv;
      void main() {
        vec3 m[4]; vec3 s2[4];
        for (int k = 0; k < 4; k++) { m[k] = vec3(0.0); s2[k] = vec3(0.0); }
        for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
          vec3 c = texture2D(tex, vUv + vec2(float(i), float(j)) * px).rgb;
          if (i <= 0 && j <= 0) { m[0] += c; s2[0] += c * c; }
          if (i >= 0 && j <= 0) { m[1] += c; s2[1] += c * c; }
          if (i <= 0 && j >= 0) { m[2] += c; s2[2] += c * c; }
          if (i >= 0 && j >= 0) { m[3] += c; s2[3] += c * c; }
        }
        float mejor = 1e9; vec3 res = vec3(0.0);
        for (int k = 0; k < 4; k++) { vec3 mu = m[k] / 9.0, v = s2[k] / 9.0 - mu * mu; float sg = v.r + v.g + v.b;
          if (sg < mejor) { mejor = sg; res = mu; } }
        gl_FragColor = vec4(res, 1.0);
      }` });
  p.final = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false,
    uniforms: { nitida: { value: null }, borrosa: { value: null }, brillo: { value: null }, pintada: { value: null }, tilt: { value: 1 }, pintura: { value: 0 }, res: { value: new THREE.Vector2(1, 1) } }, vertexShader: vs,
    fragmentShader: `uniform sampler2D nitida, borrosa, brillo, pintada; uniform float tilt, pintura; uniform vec2 res; varying vec2 vUv;
      float hp(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main() {
        vec3 a = texture2D(nitida, vUv).rgb, b = texture2D(borrosa, vUv).rgb;
        if (pintura > 0.0) {
          a = mix(a, texture2D(pintada, vUv).rgb, pintura);
          vec2 g = floor(vUv * res / 2.0);                                     // grano de papel de acuarela
          a *= 1.0 - pintura * 0.05 * (hp(g) - 0.5) - pintura * 0.03 * (hp(floor(g / 7.0)) - 0.5);
        }
        float k = smoothstep(0.14, 0.46, abs(vUv.y - 0.52)) * tilt;          // franja enfocada en medio
        vec3 c = mix(a, b, k);
        c += texture2D(brillo, vUv).rgb * 0.35;                                // bloom
        float l = dot(c, vec3(0.3, 0.59, 0.11));
        c = mix(vec3(l), c, 1.12);                                             // un poco más de color
        c *= mix(vec3(0.93, 0.97, 1.07), vec3(1.05, 1.0, 0.93), smoothstep(0.15, 0.85, l));   // sombras frías, luces cálidas
        c = c + (c - 0.5) * 0.06;                                              // contraste suave
        gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
      }` });
  return p;
}
function pasada(m, destino) { post.quad.material = m; renderer.setRenderTarget(destino); renderer.render(post.esc, post.cam); }
function dibujarConPelicula() {
  post ??= crearPost();
  renderer.render(escena, camara);
  const tam = renderer.getDrawingBufferSize(new THREE.Vector2());
  if (!post.fb || !tam.equals(post.tam)) {
    post.tam.copy(tam); post.fb?.dispose();
    post.fb = new THREE.FramebufferTexture(tam.x, tam.y);
    post.rtA.setSize(tam.x >> 1, tam.y >> 1); post.rtB.setSize(tam.x >> 1, tam.y >> 1);
    post.rtC.setSize(tam.x >> 2, tam.y >> 2); post.rtD.setSize(tam.x >> 2, tam.y >> 2); post.rtP.setSize(tam.x >> 1, tam.y >> 1);
  }
  renderer.copyFramebufferToTexture(post.fb);
  const b = post.blur.uniforms;
  // Tilt-shift: desenfoque separable a media resolución.
  b.tex.value = post.fb; b.dir.value.set(1.6 / post.rtA.width, 0); pasada(post.blur, post.rtA);
  b.tex.value = post.rtA.texture; b.dir.value.set(0, 1.6 / post.rtA.height); pasada(post.blur, post.rtB);
  // Bloom: solo lo brillante, a un cuarto de resolución y bien difuminado.
  post.brillo.uniforms.tex.value = post.fb; pasada(post.brillo, post.rtC);
  b.tex.value = post.rtC.texture; b.dir.value.set(2.5 / post.rtC.width, 0); pasada(post.blur, post.rtD);
  b.tex.value = post.rtD.texture; b.dir.value.set(0, 2.5 / post.rtC.height); pasada(post.blur, post.rtC);
  if (GHIBLI.pintura > 0.01) {
    post.pintura.uniforms.tex.value = post.fb; post.pintura.uniforms.px.value.set(1 / tam.x * 2, 1 / tam.y * 2); pasada(post.pintura, post.rtP);
  }
  const f = post.final.uniforms;
  f.nitida.value = post.fb; f.borrosa.value = post.rtB.texture; f.brillo.value = post.rtC.texture; f.tilt.value = POST.fuerzaTilt;
  f.pintada.value = post.rtP.texture; f.pintura.value = GHIBLI.pintura; f.res.value.copy(tam);
  pasada(post.final, null);
}
// Vóxeles sueltos alrededor de la isla.
let voxeles = null;
function crearVoxeles() {
  const gmin = PUNTOS ? PUNTOS.garaje.min : [-5.2, 0, -2.7], gmax = PUNTOS ? PUNTOS.garaje.max : [5.06, 3, 2.5];
  const centro = new THREE.Vector2((gmin[0] + gmax[0]) / 2 + 1.5, (gmin[2] + gmax[2]) / 2 + 0.8);
  const n = 700, geo = new THREE.BoxGeometry(1, 1, 1), dato = new Float32Array(n * 4);
  const mat = new THREE.ShaderMaterial({
    uniforms: { t: ATMOS.t, glitch: POST.glitch },
    vertexShader: `attribute vec4 dato; uniform float t, glitch; varying vec3 vC; varying float vL;
      float h(float x) { return fract(sin(x * 91.17) * 43758.5); }
      void main() {
        vec3 base = instanceMatrix[3].xyz;
        float fase = dato.x, vel = dato.y, tam = dato.z, alto = dato.w;
        float ciclo = fract(t * vel + fase);
        float paso = floor(t * 7.0 + fase * 61.0), r = h(paso);
        float s = tam * smoothstep(1.0, 0.75, ciclo) * smoothstep(0.0, 0.08, ciclo) * step(r, 0.96) * glitch;
        vec3 p = base + vec3(0.0, ciclo * ciclo * alto, 0.0);
        if (r > 0.9) p.x += (h(paso + 3.0) - 0.5) * 0.5;                       // brinco de glitch
        p = floor(p / 0.06) * 0.06;                                           // se mueve «por píxeles»
        vL = normal.y > 0.5 ? 1.0 : (abs(normal.x) > 0.5 ? 0.84 : 0.7);
        vC = instanceColor;
        gl_Position = projectionMatrix * viewMatrix * vec4(p + position * s, 1.0);
      }`,
    fragmentShader: `varying vec3 vC; varying float vL; void main() { gl_FragColor = vec4(vC * vL, 1.0); }`,
  });
  const im = new THREE.InstancedMesh(geo, mat, n), m4 = new THREE.Matrix4(), col = new THREE.Color();
  const paleta = ["#73a85c", "#9cc266", "#c7cc73", "#a9d3ef", "#fff4d6", "#d9d3c4", "#3fbf8c"];
  for (let i = 0; i < n; i++) {
    const ang = Math.random() * Math.PI * 2, r = 0.8 + Math.pow(Math.random(), 1.6) * 0.5;
    const x = centro.x + Math.cos(ang) * 11.5 * r, z = centro.y + Math.sin(ang) * 8.0 * r;
    const tam = 0.12 + Math.random() * (r > 1.0 ? 0.32 : 0.2);
    const lejos = (r - 0.8) / 0.5;
    m4.makeTranslation(x, tam / 2 - 0.02, z); im.setMatrixAt(i, m4);
    const k = Math.random() < 0.05 ? 6 : lejos > 0.55 && Math.random() < 0.5 ? (Math.random() < 0.6 ? 3 : 4) : Math.floor(Math.random() * 3);
    im.setColorAt(i, col.set(paleta[k]));
    dato.set([Math.random(), 0.02 + Math.random() * 0.05, tam, 0.6 + lejos * 4.5], i * 4);
  }
  geo.setAttribute("dato", new THREE.InstancedBufferAttribute(dato, 4));
  im.frustumCulled = false; im.renderOrder = -40;
  return im;
}
// Vida en reposo: lámpara que se mece, plantas con brisa, hélice del diorama y agujas de los instrumentos.
// Cada objeto trae su pivote como origen (fuentes/escala.py). Se registran al cargar cada modelo.
const anim = { lamparas: [], plantas: [], helices: [], agujasCrono: [], agujasAlti: [] };
function ejeDeHelice(o) {
  // El eje de giro es la normal del disco de la hélice: la dirección de menor varianza de sus vértices.
  let malla = null; o.traverse((m) => { if (m.isMesh && !malla && m.name !== "contorno") malla = m; });
  if (!malla) return new V3(1, 0, 0);
  const pos = malla.geometry.attributes.position, p = new V3(), c = new V3();
  malla.updateMatrix();
  const pts = [];
  for (let i = 0; i < pos.count; i++) { p.fromBufferAttribute(pos, i).applyMatrix4(malla.matrix); pts.push(p.clone()); c.add(p); }
  c.divideScalar(pts.length);
  const C = new THREE.Matrix3().set(0, 0, 0, 0, 0, 0, 0, 0, 0), e = C.elements;
  for (const q of pts) { const d = q.clone().sub(c), a = [d.x, d.y, d.z]; for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) e[k * 3 + r] += a[r] * a[k]; }
  const potencia = (M, v) => { for (let i = 0; i < 40; i++) v.applyMatrix3(M).normalize(); return v; };
  const v1 = potencia(C, new V3(1, 0.3, 0.2));
  const l1 = v1.clone().applyMatrix3(C).dot(v1);
  const D = C.clone(), de = D.elements;
  for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) de[k * 3 + r] -= l1 * v1.getComponent(r) * v1.getComponent(k);
  const v2 = potencia(D, new V3(0.2, 1, 0.3));
  return new V3().crossVectors(v1, v2).normalize();
}
function registrarAnimables(raiz) {
  raiz.traverse((o) => {
    if (o.name === "lampara_colgante") { anim.lamparas.push(o); if (ATMOS.cielo) haloLampara(o); }
    else if (/^planta_\d+$/.test(o.name)) anim.plantas.push({ o, fase: Math.random() * 6 });
    else if (o.name === "helice") anim.helices.push({ o, eje: ejeDeHelice(o), q0: o.quaternion.clone() });
    else if (o.name === "cronometro_aguja") anim.agujasCrono.push(o);
    else if (o.name === "altimetro_aguja") anim.agujasAlti.push(o);
  });
}
const qGiro = new THREE.Quaternion();
function animar(t, dt) {
  if (reducir) return;
  // La lámpara se mece.
  // En la mesa sube un poco (no tapa el diorama desde arriba); frente al tablero se recoge del todo.
  const subir = zona === "herramientas" ? 2.6 : zona === "mesa" ? 0.55 : 0;
  for (const o of anim.lamparas) {
    o.userData.y0 ??= o.position.y; o.userData.sube = (o.userData.sube ?? 0) + (subir - (o.userData.sube ?? 0)) * Math.min(1, dt * 5);
    o.position.y = o.userData.y0 + o.userData.sube; o.visible = o.userData.sube < 2.3;
    o.rotation.x = 0.03 * Math.sin(t * 0.8); o.rotation.z = 0.02 * Math.sin(t * 0.63 + 1);
  }
  for (const { o, fase } of anim.plantas) { o.rotation.z = 0.05 * Math.sin(t * 1.3 + fase); o.rotation.x = 0.03 * Math.sin(t * 0.9 + fase); }
  for (const h of anim.helices) h.o.quaternion.copy(h.q0).multiply(qGiro.setFromAxisAngle(h.eje, t * 2.2));
  for (const o of anim.agujasCrono) o.rotation.z = -(t % 30) / 30 * Math.PI * 2;        // 30 s por vuelta, en sentido horario
  for (const o of anim.agujasAlti) o.rotation.z = 0.04 * Math.sin(t * 2.7) * Math.sin(t * 0.7); // tiembla un poco
}
// Viento (lote 2.10b): cada paquete con «viento» trae UNA malla (malla_viento) con atributos por vértice: _pivote,
// _peso (0 en la base, 1 en la punta), _pieza (índice en «viento», con su amplitud en metros) y _fase. Se mece en el
// shader: vaivén suave con ráfagas de vez en cuando, como en Ghibli. 0 draw calls extra. Con «reducir movimiento», quieto.
const VIENTO = { t: { value: 0 }, f: { value: reducir ? 0 : 1 } };
function prepararViento(raiz, info) {
  const malla = info?.malla_viento && raiz.getObjectByName(info.malla_viento);
  if (!malla) return;
  const amps = new Array(16).fill(0);
  for (const v of info.viento || []) if (v.pieza < 16) amps[v.pieza] = v.amplitud;
  malla.traverse((o) => {
    if (!o.isMesh || !o.geometry.attributes._peso) return;
    if (o.name === "contorno") { o.visible = false; o.userData.sinContorno = true; return; }   // el contorno no se mece: fuera
    const m = o.material, previo = m.onBeforeCompile;
    if (m.userData.viento) return;
    m.userData.viento = true;
    m.onBeforeCompile = (sh, r) => {
      previo?.call(m, sh, r);
      sh.uniforms.uVT = VIENTO.t; sh.uniforms.uVF = VIENTO.f; sh.uniforms.uAmps = { value: amps };
      sh.vertexShader = "attribute vec3 _pivote; attribute float _peso, _pieza, _fase;\nuniform float uVT, uVF, uAmps[16];\n" +
        sh.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
        {
          float amp = uAmps[int(_pieza + 0.5)];
          float ph = _fase * 6.2832 + dot(_pivote.xz, vec2(0.7, 0.4));
          float ola = 0.65 * sin(uVT * 1.35 + ph) + 0.25 * sin(uVT * 2.9 + ph * 1.7 + position.y * 1.3);
          float rafaga = 0.55 + 0.45 * smoothstep(0.55, 1.0, 0.5 + 0.5 * sin(uVT * 0.21 + _fase));
          vec3 d = vec3(1.0, 0.0, 0.35) * (amp * _peso * _peso * ola * rafaga * uVF);
          transformed += d; transformed.y -= length(d) * 0.3;
        }`);
    };
    m.customProgramCacheKey = () => (previo ? "detalle-viento" : "follaje-viento");   // el follaje no lleva detallar
    m.needsUpdate = true;
    o.frustumCulled = false;
  });
}
// Paquetes de detalle por zona (lote 2.8): zonas.json dice, por zona, qué archivo cargar y qué malla de lejos,
// lonas y plantas reemplaza. Se descarga al entrar a la zona y se libera al salir (como la mesa de detalle).
const paquetes = {};          // zona → { promesa, raiz }
let paqueteActivo = null;
function partesDeLejos(zonaId) {
  const info = PUNTOS?.paquetes?.[zonaId];
  if (!info || !g) return [];
  return [g.mob.getObjectByName(info.lejos), ...(info.lona || []).map((n) => g.lon.getObjectByName(n)),
    ...(info.plantas || []).map((n) => g.mob.getObjectByName(n))].filter(Boolean);
}
function cargarPaquete(zonaId) {
  const info = PUNTOS?.paquetes?.[zonaId];
  if (!info) return Promise.resolve(null);
  paquetes[zonaId] ??= {};
  const pq = paquetes[zonaId];
  if (!pq.promesa) {
    pq.promesa = Promise.all([cargador.loadAsync(MODELOS + info.archivo), texturas.loadAsync(MODELOS + info.luz)])
      .then(([gp, luz]) => {
        const raiz = gp.scene, nombre = raiz.children.find((c) => c.userData?.intensidad_luz !== undefined)?.name
          || "Detalle_" + zonaId;
        horneado(raiz, nombre, luz);
        registrarAnimables(raiz);
        prepararViento(raiz, info);
        raiz.visible = false;
        pq.raiz = raiz;
        return pq;
      })
      .catch(() => { pq.promesa = null; return null; });
  }
  return pq.promesa;
}
async function ponerPaquete(zonaId) {
  if (paqueteActivo === zonaId) return;
  if (paqueteActivo) {
    // Regresa la versión de lejos de la zona anterior y suelta la memoria del paquete.
    const anterior = paquetes[paqueteActivo];
    for (const o of partesDeLejos(paqueteActivo)) o.visible = true;
    if (anterior?.raiz) { anterior.raiz.visible = false; liberar(anterior.raiz); }
    paqueteActivo = null;
  }
  if (!PUNTOS?.paquetes?.[zonaId]) return;
  const pq = await cargarPaquete(zonaId);
  if (!pq || zona !== zonaId || paqueteActivo) return;
  paqueteActivo = zonaId;
  for (const o of partesDeLejos(zonaId)) o.visible = false;
  pq.raiz.visible = true;
}
function moverDiorama(a) { a.add(diorama); a.add(sello); ancla = a; }
async function ponerDetalle(si) {
  if (si === detActivo || !g) return;
  if (si) {
    const d = await cargarDetalle();
    if (!d || detActivo || !quiereDetalle()) return;
    detActivo = true; d.raiz.visible = true; g.rin.visible = false; moverDiorama(d.ancla);
  } else {
    detActivo = false; g.rin.visible = true; moverDiorama(g.rin.getObjectByName("ancla_diorama"));
    if (det) { det.raiz.visible = false; liberar(det.raiz); }
  }
}

// ---------- Cámara: tween, riel y zonas ----------
let tw = null, modo = "portada", zona = "panorama";
const qA = new THREE.Quaternion(), qB = new THREE.Quaternion();
// Gira la dirección de a hacia b una fracción e (interpolación esférica).
function mezclarDir(sal, a, b, e) { qA.setFromUnitVectors(a, b); qB.identity().slerp(qA, e); return sal.copy(a).applyQuaternion(qB); }
// Llegada con rebote (juice): el zoom se pasa un poquito y regresa (easeOutBack suave).
const conRebote = (k) => { const c = 1.25; return 1 + (c + 1) * (k - 1) ** 3 + c * (k - 1) ** 2; };
function irA(t, z, dur, cb, d = cam.dir, rebote = false) {
  if (!dur || dur <= 0 || reducir) { tw = null; cam.objetivo.copy(t); cam.zoom = z; cam.dir.copy(d); aplicarCam(); cb && cb(); return; }
  tw = { ft: cam.objetivo.clone(), fz: cam.zoom, fd: cam.dir.clone(), tt: t.clone(), tz: z, td: d.clone(), t0: performance.now(), dur, cb, rebote };
}
function pasoTween(ahora) {
  if (!tw) return;
  const k = Math.min(1, (ahora - tw.t0) / tw.dur), e = suave(k), ez = tw.rebote && !ligero ? conRebote(k) : e;
  cam.objetivo.lerpVectors(tw.ft, tw.tt, e);
  cam.zoom = Math.exp(Math.log(tw.fz) + (Math.log(tw.tz) - Math.log(tw.fz)) * ez);
  mezclarDir(cam.dir, tw.fd, tw.td, e);
  aplicarCam();
  if (k >= 1) { const cb = tw.cb; tw = null; cb && cb(); }
}
function marcarZona() {
  document.querySelectorAll("#zonas .chip").forEach((b) => b.setAttribute("aria-current", b.dataset.zona === zona));
  const b = document.querySelector(`#zonas [data-zona="${zona}"]`);
  if (b) b.scrollIntoView({ inline: "center", block: "nearest", behavior: reducir ? "auto" : "smooth" });
}
function ir(id, instantaneo) {
  if (modo !== "taller") return;
  sfx("clic"); zona = id; marcarZona(); $("#ficha").hidden = true; enfoque = null;
  const z = ZONAS[id]; irA(z.t, ajuste(z.w, z.h), instantaneo ? 0 : 850, null, z.d, true);
  ponerDetalle(id === "mesa");
  ponerHeroe(id === "herramientas");
  ponerPaquete(id);
}
function aplicarRiel(s) {
  s = clamp(s, 0, RIEL.length - 1);
  const i = Math.min(Math.floor(s), RIEL.length - 2), f = s - i;
  const A = ZONAS[RIEL[i]], B = ZONAS[RIEL[i + 1]], za = ajuste(A.w, A.h), zb = ajuste(B.w, B.h);
  cam.objetivo.lerpVectors(A.t, B.t, f);
  cam.zoom = Math.exp(Math.log(za) + (Math.log(zb) - Math.log(za)) * f);
  mezclarDir(cam.dir, A.d, B.d, f);
  aplicarCam();
}
$("#zonas").addEventListener("click", (e) => { const b = e.target.closest("[data-zona]"); if (b) ir(b.dataset.zona); });

// ---------- Portón: intro de primera visita ----------
let apertura = 1, intro = null;
function empezarIntro() {
  const z = ZONAS.entrada; zona = "entrada"; marcarZona();
  apertura = 0; ponerPorton(0);
  irA(z.t, ajuste(z.w, z.h) * 0.82, 0, null, z.d);
  if (ligero || reducir) { terminarIntro(); return; }
  intro = { t0: performance.now() + 450 }; setTimeout(() => sfx("porton"), 450);
}
function terminarIntro() {
  intro = null; apertura = 1; ponerPorton(1); guardado.set("cv-taller-intro", true);
  const z = ZONAS.entrada; irA(z.t, ajuste(z.w, z.h), 500, medirResolucion, z.d);
}

// ---------- Zambullida al diorama → lámina, y regreso ----------
function zambullir() {
  if (modo !== "taller") return;
  modo = "zambullida"; sfx("whoosh"); $("#ficha").hidden = true;
  sesion.set("cv-taller-zambullida", "1");
  const sale = () => velo(1, () => { location.href = LAMINA; });
  if (ligero || reducir) { sale(); return; }
  $("#saltar").hidden = false;
  irA(centroDiorama(), cam.zoom * 6.5, 850, sale);
}
function regresar() {
  if (sesion.get("cv-taller-zambullida") !== "1") return false;
  sesion.set("cv-taller-zambullida", null);
  guardado.set("cv-hecho-caida-libre", true); if (sello) sello.visible = true;
  zona = "mesa"; marcarZona(); modo = "regreso"; ponerDetalle(true);
  const z = ZONAS.mesa;
  irA(centroDiorama(), ajuste(z.w, z.h) * 6.5, 0, null, z.d);
  $("#velo").style.opacity = 1;
  requestAnimationFrame(() => velo(0));
  irA(z.t, ajuste(z.w, z.h), ligero || reducir ? 0 : 900, () => { modo = "taller"; aviso("Experimento completado: ya tiene su sello"); });
  return true;
}
$("#saltar").addEventListener("click", () => { tw = null; location.href = LAMINA; });
addEventListener("pageshow", (e) => {
  // Regreso con el botón «atrás» cuando el navegador conserva la página (bfcache).
  if (!e.persisted || !g) return;
  $("#saltar").hidden = true; modo = "taller";
  if (!regresar()) velo(0);
});

// ---------- Toques y deslizar ----------
const rayo = new THREE.Raycaster(), ndc = new THREE.Vector2();
let abajo = null, arrastre = null;
function idHerramienta(o) { for (let p = o; p; p = p.parent) if (FICHAS[p.name]) return p.name; return null; }
function esDe(o, raiz) { for (let p = o; p; p = p.parent) if (p === raiz) return true; return false; }
function zonaCercana(p) {
  let mejor = "mesa", d = 1e9;
  for (const k of RIEL) { const t = ZONAS[k].t, dd = (t.x - p.x) ** 2 + (t.z - p.z) ** 2; if (dd < d) { d = dd; mejor = k; } }
  return mejor;
}
function tocar(x, y) {
  ndc.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2);
  rayo.setFromCamera(ndc, camara);
  const hit = rayo.intersectObjects([heroeActivo ? heroe.raiz : g.her, diorama, g.lon, g.mob, detActivo ? det.raiz : g.rin]
    .concat(paqueteActivo && paquetes[paqueteActivo]?.raiz ? [paquetes[paqueteActivo].raiz] : []), true).find((h) => h.object.name !== "contorno");
  if (!hit) return;
  const o = hit.object, p = hit.point;
  const herr = idHerramienta(o);
  if (herr) { enfocar(herr); return; }
  const pm = PUNTOS ? PUNTOS.mesa : [1.8, 0.95, 0.2];
  if (esDe(o, diorama) || ((esDe(o, g.rin) || (detActivo && esDe(o, det.raiz))) && Math.hypot(p.x - pm[0], p.z - pm[2]) < 1.3 && p.y > pm[1] - 0.1)) {
    if (zona === "mesa") zambullir(); else ir("mesa");
    return;
  }
  const lonaNombre = (() => { for (let q = o; q; q = q.parent) if (/^(Lona_robotica|Lona_quimica|Manta_historia)$/.test(q.name)) return q.name; return null; })();
  if (lonaNombre) {
    const cual = { Lona_robotica: "Robótica", Lona_quimica: "Química", Manta_historia: "Historia" }[lonaNombre];
    if (cual === "Historia" && zona !== "biblioteca") ir("biblioteca");
    else if (cual !== "Historia" && zona !== "proximamente") ir("proximamente");
    aviso(`${cual}: próximamente en el taller`);
    return;
  }
  if (esDe(o, g.lon)) {
    const cerca = (a) => (a ? Math.hypot(p.x - a[0], p.z - a[2]) : 1e9);
    const cual = PUNTOS ? [["Historia", cerca(PUNTOS.historia)], ["Robótica", cerca(PUNTOS.proximamente.robotica)], ["Química", cerca(PUNTOS.proximamente.quimica)]]
      .sort((a, b) => a[1] - b[1])[0][0] : (p.y > 1.9 ? "Historia" : p.x > -4.4 ? "Robótica" : "Química");
    if (zona !== "biblioteca" && cual === "Historia") ir("biblioteca");
    else if (zona !== "proximamente" && cual !== "Historia") ir("proximamente");
    aviso(`${cual}: próximamente en el taller`);
    return;
  }
  const zc = PUNTOS && p.y > PUNTOS.biblioteca[1] - 0.6 && Math.hypot(p.x - PUNTOS.biblioteca[0], p.z - PUNTOS.biblioteca[2]) < 1.8 ? "biblioteca" : zonaCercana(p);
  const pc = PUNTOS ? PUNTOS.corcho : [4.65, 1.65, -2.95];
  if (zc === "entrada" && Math.hypot(p.x - pc[0], p.y - pc[1]) < 0.9 && p.z < pc[2] + 0.4 && zona === "entrada") {
    aviso(guardado.get("cv-hecho-caida-libre", false) ? "Corcho: 1 experimento completado" : "Corcho: aquí verás tu avance");
    return;
  }
  if (zc !== zona) ir(zc);
}
lienzo.addEventListener("pointerdown", (e) => {
  if (intro) { terminarIntro(); return; }
  if (modo !== "taller") return;
  abajo = { x: e.clientX, y: e.clientY };
  const i = RIEL.indexOf(zona);
  arrastre = { x0: e.clientX, s0: i < 0 ? 0 : i, s: i < 0 ? 0 : i, desdePan: i < 0, movio: false, lx: e.clientX, lt: performance.now(), v: 0 };
  try { lienzo.setPointerCapture(e.pointerId); } catch (err) { /* nada */ }
});
lienzo.addEventListener("pointermove", (e) => {
  if (!arrastre) return;
  const dx = e.clientX - arrastre.x0;
  if (!arrastre.movio && Math.abs(dx) < 10) return;
  if (!arrastre.movio) { arrastre.movio = true; tw = null; $("#ficha").hidden = true; }
  const ahora = performance.now(), ancho = innerWidth * 0.55;
  arrastre.s = clamp(arrastre.s0 - dx / ancho, 0, RIEL.length - 1);
  if (!arrastre.desdePan) aplicarRiel(arrastre.s);
  const dt = ahora - arrastre.lt;
  if (dt > 0) arrastre.v = 0.7 * arrastre.v + 0.3 * (-(e.clientX - arrastre.lx) / ancho / dt);
  arrastre.lx = e.clientX; arrastre.lt = ahora;
});
lienzo.addEventListener("pointercancel", () => { arrastre = null; abajo = null; });
lienzo.addEventListener("pointerup", (e) => {
  const a = arrastre; arrastre = null;
  if (a && a.movio) {
    abajo = null; $("#pista").classList.remove("si"); guardado.set("cv-taller-deslizo", true);
    if (a.desdePan) { ir("entrada"); return; }
    let i = Math.round(a.s + a.v * 180);
    if (i === a.s0 && Math.abs(a.s - a.s0) > 0.15) i = a.s0 + Math.sign(a.s - a.s0);
    ir(RIEL[clamp(i, 0, RIEL.length - 1)]);
    return;
  }
  if (!abajo || modo !== "taller" || tw) { abajo = null; return; }
  const d = Math.hypot(e.clientX - abajo.x, e.clientY - abajo.y); abajo = null;
  if (d < 9) tocar(e.clientX, e.clientY);
});

// ---------- Tamaño, resolución dinámica y medidor ----------
function tamano() {
  const w = innerWidth, h = innerHeight, a = w / h, mh = Math.max(6, 8.5 / a);
  renderer.setSize(w, h, false);
  camara.left = -mh * a; camara.right = mh * a; camara.top = mh; camara.bottom = -mh;
  if (!tw && (modo === "taller" || modo === "portada")) { const z = ZONAS[zona]; cam.objetivo.copy(z.t); cam.zoom = ajuste(z.w, z.h); cam.dir.copy(z.d); }
  aplicarCam();
  ajustarContorno(renderer, 1.5);
}
addEventListener("resize", tamano);
let muestra = null;
function medirResolucion() {
  // Escala de resolución dinámica: si el celular no sostiene 45 fps, baja la resolución por pasos y, al final,
  // activa el modo ligero. La decisión se recuerda en el dispositivo.
  muestra = { cuadros: 0, t0: performance.now() };
}
function revisarMuestra(ahora) {
  if (!muestra) return;
  muestra.cuadros++;
  if (ahora - muestra.t0 < 2000) return;
  const fps = muestra.cuadros * 1000 / (ahora - muestra.t0); muestra = null;
  if (fps >= 45) return;
  if (escalaRes > 1) {
    escalaRes = escalaRes > 1.5 ? 1.5 : 1; guardado.set("cv-taller-res", escalaRes);
    renderer.setPixelRatio(escalaRes); tamano(); medirResolucion();
  } else if (!ligero) { ponerLigero(true); aviso("Activé el modo ligero para que vaya fluido"); }
}

// ---------- Bucle ----------
let antes = performance.now(), opCer = 1, opPor = 1, verLonas = 1, opLon = 1, cuadros = 0, tMed = antes;
function bucle(ahora) {
  requestAnimationFrame(bucle);
  const dt = Math.min(0.05, (ahora - antes) / 1000); antes = ahora;
  if (!g) return;
  pasoTween(ahora);
  pasoBrincos(ahora);
  animar(ahora / 1000, dt);
  pasoAtmos(ahora / 1000, dt);
  VIENTO.t.value = ahora / 1000;
  if (polvo) { polvo.material.uniforms.t.value = ahora / 1000; polvo.material.uniforms.escala.value = renderer.getPixelRatio() * Math.min(2.5, Math.max(0.8, cam.zoom / 2)); polvo.visible = !ligero; }
  if (intro) {
    const k = clamp((ahora - intro.t0) / 2200, 0, 1);
    apertura = suave(k); ponerPorton(apertura);
    if (k >= 1) terminarIntro();
  }
  // Oclusión dinámica: las cerchas se ven en el panorama y se desvanecen al acercarse.
  const r = cam.zoom / ajuste(ZONAS.panorama.w, ZONAS.panorama.h);
  // Todo o nada (sin quedarse a medias, que se ve como fantasma): visibles solo en el panorama.
  const meta = modo === "zambullida" ? 0 : r < 1.6 ? 1 : 0;
  if (Math.abs(meta - opCer) > 0.001) {
    opCer += (meta - opCer) * Math.min(1, dt * 8);
    for (const m of matCerchas) { m.opacity = opCer; m.depthWrite = opCer > 0.99; }
    g.cer.visible = opCer > 0.02;
  }
  // Portón enrollable: abierto, los paneles se guardan en el cajón del tambor (no se dibuja el rollo).
  const metaPor = intro || apertura < 1 ? 1 : 0;
  if (Math.abs(metaPor - opPor) > 0.001) {
    opPor += (metaPor - opPor) * Math.min(1, dt * 8);
    for (const m of matPorton) { m.opacity = opPor; m.depthWrite = opPor > 0.99; }
    g.por.visible = opPor > 0.02;
  }
  if (opLon !== verLonas) {
    opLon = clamp(opLon + (verLonas ? dt : -dt) / 0.6, 0, 1);
    for (const m of matLonas) { m.opacity = opLon; m.depthWrite = opLon > 0.99; }
  }
  renderer.info.reset();
  if (POST.pelicula && !ligero) dibujarConPelicula(); else renderer.render(escena, camara);
  revisarMuestra(ahora);
  // Etiquetas solo en el panorama.
  const ver = modo === "taller" && zona === "panorama" && !tw;
  etiquetas.forEach((el, i) => {
    if (!ver) { el.hidden = true; return; }
    const p = new V3(...ETIQUETAS[i][1]).project(camara);
    el.hidden = false; el.style.left = ((p.x + 1) / 2 * innerWidth) + "px"; el.style.top = ((1 - p.y) / 2 * innerHeight) + "px";
  });
  if (prueba) {
    cuadros++;
    if (ahora - tMed > 500) {
      const fps = cuadros * 1000 / (ahora - tMed), ri = renderer.info.render;
      $("#medidor").textContent = `${fps.toFixed(0)} fps · ${ri.calls} dc · ${(ri.triangles / 1000).toFixed(1)} k tri · ${escalaRes}×`;
      cuadros = 0; tMed = ahora;
    }
  }
}

// ---------- Entrar ----------
async function entrar() {
  $("#entrar").disabled = true; $("#cargando").hidden = false;
  try { await cargarTodo(); } catch (err) {
    $("#cargando").textContent = "No se pudo abrir el taller. Revisa tu conexión y vuelve a intentar.";
    $("#entrar").disabled = false; return;
  }
  renderer.setPixelRatio(Math.min(escalaRes, resMax()));
  tamano();
  $("#portada").classList.add("fuera"); setTimeout(() => { $("#portada").hidden = true; }, 520);
  $("#zonas").hidden = false; if (prueba) $("#medidor").hidden = false;
  if (!guardado.get("cv-taller-deslizo", false)) $("#pista").classList.add("si");
  modo = "taller";
  if (regresar()) return;
  const h = location.hash.slice(1);
  if (!guardado.get("cv-taller-intro", false)) { empezarIntro(); return; }
  apertura = 1; ponerPorton(1);
  zona = ZONAS[h] ? h : "panorama"; marcarZona(); ir(zona, true); medirResolucion();
}
function ponerEstilo(v) {
  ESTILO.fuerza.value = v; guardado.set("cv-taller-estilo", v);
  for (const c of contornosTaller) c.visible = verContorno(c);
  $("#b-estilo").textContent = v ? "Estilo: ilustrado" : "Estilo: antes";
}
if (prueba) { $("#b-estilo").hidden = false; ponerEstilo(ESTILO.fuerza.value); }
$("#b-estilo").addEventListener("click", () => ponerEstilo(ESTILO.fuerza.value ? 0 : 1));
if (prueba) $("#b-atmos").hidden = false;
$("#b-atmos").addEventListener("click", () => ponerAtmos(!ATMOS.on));
function ponerPelicula(v) { POST.pelicula = v; guardado.set("cv-taller-pelicula", v); $("#b-pelicula").textContent = "Película: " + (v ? "sí" : "no"); $("#b-pelicula").setAttribute("aria-pressed", v); }
function ponerGlitch(v) { POST.glitch.value = v ? 1 : 0; guardado.set("cv-taller-glitch", v); ATMOS.cuadro = 0; $("#b-glitch").textContent = "Sin cargar: " + (v ? "sí" : "no"); $("#b-glitch").setAttribute("aria-pressed", v); }
if (prueba) { $("#b-pelicula").hidden = false; $("#b-glitch").hidden = false; ponerPelicula(POST.pelicula); ponerGlitch(POST.glitch.value > 0); }
$("#b-pelicula").addEventListener("click", () => ponerPelicula(!POST.pelicula));
$("#b-glitch").addEventListener("click", () => ponerGlitch(!(POST.glitch.value > 0)));
function ponerGhibli(v, inicio = false) {
  GHIBLI.on = v; GHIBLI.sombra.value = v ? 1 : 0; guardado.set("cv-taller-ghibli", v);
  if (!inicio) { ponerPincel(v); ponerNPR(v); }
  if (!inicio || v) { ponerAtmos(v); ponerPelicula(v); if (v) ponerGlitch(false); }
  for (const c of contornosTaller) c.visible = verContorno(c);
  $("#b-ghibli").textContent = "Ghibli: " + (v ? "sí" : "no"); $("#b-ghibli").setAttribute("aria-pressed", v);
}
if (prueba) { $("#b-ghibli").hidden = false; ponerGhibli(GHIBLI.on, true); }
$("#b-ghibli").addEventListener("click", () => ponerGhibli(!GHIBLI.on));
function ponerPincel(v) {
  GHIBLI.pincel.value = v ? 1 : 0; guardado.set("cv-taller-pincel", v);
  $("#b-pincel").textContent = "Pincel: " + (v ? "sí" : "no"); $("#b-pincel").setAttribute("aria-pressed", v);
}
if (prueba) { $("#b-pincel").hidden = false; ponerPincel(GHIBLI.pincel.value > 0); }
$("#b-pincel").addEventListener("click", () => ponerPincel(!(GHIBLI.pincel.value > 0)));
function ponerNPR(v) {
  GHIBLI.npr.value = v ? 1 : 0; guardado.set("cv-taller-npr", v); aplicarNPRHeroe();
  $("#b-npr").textContent = "Ilustrado: " + (v ? "sí" : "no"); $("#b-npr").setAttribute("aria-pressed", v);
}
if (prueba) { $("#b-npr").hidden = false; ponerNPR(GHIBLI.npr.value > 0); }
$("#b-npr").addEventListener("click", () => ponerNPR(!(GHIBLI.npr.value > 0)));
$("#entrar").addEventListener("click", entrar);
if (prueba) window.__taller = { camara, cam, ZONAS, ajuste, aplicarCam, V3, escena, THREE };
// Si vienes de regreso del experimento, no hay que volver a tocar «Entrar».
if (sesion.get("cv-taller-zambullida") === "1") entrar();
tamano();
requestAnimationFrame(bucle);
