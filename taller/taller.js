// Taller Códice Vivo — página del garaje-taller (Fase 2, lote 2.4).
// Diseño: claude/diseno-taller.md · Tubería de los modelos: plantilla/modelos/taller/ver.html (lotes 2.1-2.3).
// Zonas con botones y deslizar (riel con snap), intro del portón (primera visita), oclusión dinámica de cerchas,
// herramientas tocables con ficha, lonas «próximamente», zambullida al diorama → lámina de caída libre y regreso,
// detalle de la mesa y herramientas héroe al acercarse (LOD), texturas de detalle, sonido silenciado al inicio, modo ligero y escala de resolución dinámica. ?prueba muestra fps/draw calls.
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
    o.material = new THREE.MeshBasicMaterial({ map: texturaPaleta(mapa), lightMap: lm, transparent: transparente,
      lightMapIntensity: intensidad * Math.PI });
    detallar(o.material); mats.push(o.material);
    if (contorno && !/piso_detalle/i.test(o.name + " " + (o.parent?.name || ""))) { const c = agregarContorno(o); c.visible = ESTILO.fuerza.value > 0.5; contornosTaller.push(c); }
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
function detallar(m) {
  if (!m.map || !txDetalle || !m.map.image) return;
  texTipo ??= tipoDePaleta(m.map.image);
  const [txMadera, txConcreto, txMetal] = txDetalle;
  for (const t of txDetalle) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; }
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { tTipo: { value: texTipo }, tMadera: { value: txMadera }, tConcreto: { value: txConcreto }, tMetal: { value: txMetal }, uEstilo: ESTILO.fuerza });
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vPosW; varying vec3 vNorW;")
      .replace("#include <fog_vertex>", "#include <fog_vertex>\nvPosW = (modelMatrix * vec4(transformed, 1.0)).xyz; vNorW = normalize(mat3(modelMatrix) * normal);");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vPosW; varying vec3 vNorW;
uniform sampler2D tTipo, tMadera, tConcreto, tMetal; uniform float uEstilo;
float triplanar(sampler2D t, vec3 p, vec3 w) { return texture2D(t, p.zy).r * w.x + texture2D(t, p.xz).r * w.y + texture2D(t, p.xy).r * w.z; }`)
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
  reflectedLight.indirectDiffuse = Lc * (ls / max(l, 1e-3)) * mix(vec3(1.0), tinte, uEstilo);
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
    heroePromesa = Promise.all([cargador.loadAsync(MODELOS + "herramientas-heroe.glb"), texturas.loadAsync(MODELOS + "entorno.webp")])
      .then(([gh, ent]) => {
        ent.mapping = THREE.EquirectangularReflectionMapping; ent.colorSpace = THREE.SRGBColorSpace;
        const pmrem = new THREE.PMREMGenerator(renderer);
        const env = pmrem.fromEquirectangular(ent).texture; pmrem.dispose(); ent.dispose();
        gh.scene.traverse((o) => {
          if (!o.isMesh) return;
          o.material.envMap = env;
          if (o.material.name !== "vidrio" && !o.name.startsWith("contorno")) { const c = agregarContorno(o); c.visible = ESTILO.fuerza.value > 0.5; contornosTaller.push(c); }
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
  if (zona !== "herramientas") { zona = "herramientas"; marcarZona(); ponerDetalle(false); }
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
    if (o.name === "lampara_colgante") anim.lamparas.push(o);
    else if (/^planta_\d+$/.test(o.name)) anim.plantas.push({ o, fase: Math.random() * 6 });
    else if (o.name === "helice") anim.helices.push({ o, eje: ejeDeHelice(o), q0: o.quaternion.clone() });
    else if (o.name === "cronometro_aguja") anim.agujasCrono.push(o);
    else if (o.name === "altimetro_aguja") anim.agujasAlti.push(o);
  });
}
const qGiro = new THREE.Quaternion();
function animar(t) {
  if (reducir) return;
  // La lámpara se mece.
  // En la mesa sube un poco (no tapa el diorama desde arriba); frente al tablero se recoge del todo.
  const subir = zona === "herramientas" ? 2.6 : zona === "mesa" ? 0.55 : 0;
  for (const o of anim.lamparas) {
    o.userData.y0 ??= o.position.y; o.userData.sube = (o.userData.sube ?? 0) + (subir - (o.userData.sube ?? 0)) * 0.08;
    o.position.y = o.userData.y0 + o.userData.sube; o.visible = o.userData.sube < 2.3;
    o.rotation.x = 0.03 * Math.sin(t * 0.8); o.rotation.z = 0.02 * Math.sin(t * 0.63 + 1);
  }
  for (const { o, fase } of anim.plantas) { o.rotation.z = 0.05 * Math.sin(t * 1.3 + fase); o.rotation.x = 0.03 * Math.sin(t * 0.9 + fase); }
  for (const h of anim.helices) h.o.quaternion.copy(h.q0).multiply(qGiro.setFromAxisAngle(h.eje, t * 2.2));
  for (const o of anim.agujasCrono) o.rotation.z = -(t % 30) / 30 * Math.PI * 2;        // 30 s por vuelta, en sentido horario
  for (const o of anim.agujasAlti) o.rotation.z = 0.04 * Math.sin(t * 2.7) * Math.sin(t * 0.7); // tiembla un poco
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
  const hit = rayo.intersectObjects([heroeActivo ? heroe.raiz : g.her, diorama, g.lon, g.mob, detActivo ? det.raiz : g.rin], true).find((h) => h.object.name !== "contorno");
  if (!hit) return;
  const o = hit.object, p = hit.point;
  const herr = idHerramienta(o);
  if (herr) { enfocar(herr); return; }
  const pm = PUNTOS ? PUNTOS.mesa : [1.8, 0.95, 0.2];
  if (esDe(o, diorama) || ((esDe(o, g.rin) || (detActivo && esDe(o, det.raiz))) && Math.hypot(p.x - pm[0], p.z - pm[2]) < 1.3 && p.y > pm[1] - 0.1)) {
    if (zona === "mesa") zambullir(); else ir("mesa");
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
  animar(ahora / 1000);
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
  renderer.render(escena, camara);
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
  for (const c of contornosTaller) c.visible = v > 0.5;
  $("#b-estilo").textContent = v ? "Estilo: ilustrado" : "Estilo: antes";
}
if (prueba) { $("#b-estilo").hidden = false; ponerEstilo(ESTILO.fuerza.value); }
$("#b-estilo").addEventListener("click", () => ponerEstilo(ESTILO.fuerza.value ? 0 : 1));
$("#entrar").addEventListener("click", entrar);
if (prueba) window.__taller = { camara, cam, ZONAS, ajuste, aplicarCam, V3 };
// Si vienes de regreso del experimento, no hay que volver a tocar «Entrar».
if (sesion.get("cv-taller-zambullida") === "1") entrar();
tamano();
requestAnimationFrame(bucle);
