// La maqueta completa en 3D, en mosaicos de 500 m con tres niveles (prueba-3d/RECORRIDO.md; fuentes/mosaicos.py).
// Sin pintar: cada vértice trae el color plano de su tipo. Cada mosaico carga el nivel que le toca por su distancia a
// la cámara: «medio» hasta 1.5 km (1 km en «ligera») y «lejos» más allá. «Cerca» solo existe junto a las paradas y va en
// nodos de 125 m: cada nodo se cambia a cerca cuando la cámara está a menos de RADIO (según kit/calidad.js: 250 m en
// «alta», 180 en «media», 110 en «ligera», la versión Lite), y lo demás del mosaico sigue en «medio».
// Carga anticipada: al llegar a una parada se piden los mosaicos cercanos de la siguiente y de la otra, para que el
// vuelo no dé tirones; lo cercano solo se suelta cuando ya no lo pide ninguna de esas paradas.
// Recorrido por las 11 paradas de datos.json → viaje. «?medir» hace el recorrido completo una vez y deja la medida en
// <html data-fps> (cuadros por segundo, tirones, triángulos y llamadas de dibujo visibles, lo descargado, el nivel).
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { crearCalidad } from "../../../plantilla/interactivos/kit/calidad.js";

const $ = (id) => document.getElementById(id), estado = $("estado"), lectura = $("lectura");
const MEDIR = new URLSearchParams(location.search).has("medir");
const aTres = ([x, y, z]) => new THREE.Vector3(x, z, -y);   // maqueta (X este, Y norte, Z arriba) → three (Y arriba)

const lienzo = $("lienzo");
const RADIO = { ligera: 110, media: 180, alta: 250 }, MEDIO = { ligera: 1000, media: 1500, alta: 1500 };
const Q = crearCalidad({ alCambiar: () => { pinta.setPixelRatio(Q.dpr()); tamano(); } });
const pinta = new THREE.WebGLRenderer({ canvas: lienzo, antialias: Q.p.antialias, powerPreference: "high-performance" });
pinta.setPixelRatio(Q.dpr());
pinta.outputColorSpace = THREE.LinearSRGBColorSpace;   // los colores por vértice ya vienen en sRGB (los de color.png)
const escena = new THREE.Scene();
// el relieve (sierras y volcanes; INEGI y SRTM) va en su propia escena y pasada, con una cámara que llega a 160 km: así el plano
// cercano de la ciudad no pierde precisión. Sin niebla: la bruma de lejanía ya viene en su color (mosaicos.py).
const escenaFondo = new THREE.Scene(); escenaFondo.background = new THREE.Color(0xdee4e8);
escenaFondo.add(new THREE.HemisphereLight(0xffffff, 0x8a7458, 1.9));
{ const s = new THREE.DirectionalLight(0xffffff, 1.3); s.position.set(-0.5, 0.8, 0.35); escenaFondo.add(s); }
const materialRelieve = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, fog: false });
const camFondo = new THREE.PerspectiveCamera(50, 16 / 9, 400, 160000);
pinta.autoClear = false; pinta.info.autoReset = false;
escena.fog = new THREE.Fog(0xdee4e8, 1500, 9000);
escena.add(new THREE.HemisphereLight(0xffffff, 0x8a7458, 1.9));
// luces más fuertes: con las de antes el Lambert de r187 salía casi negro (revisión de A, D8)
const sol = new THREE.DirectionalLight(0xffffff, 1.3); sol.position.set(-0.5, 0.8, 0.35); escena.add(sol);
const material = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide });
const camara = new THREE.PerspectiveCamera(50, 16 / 9, 0.5, 20000);
const orbita = new OrbitControls(camara, lienzo);
orbita.enableDamping = true; orbita.maxPolarAngle = Math.PI * 0.495; orbita.minDistance = 10; orbita.maxDistance = 20000;

MeshoptDecoder.useWorkers?.(2);   // descomprimir fuera del hilo principal: menos tirones al cargar
const cargador = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const cargar = (f) => new Promise((ok, mal) => cargador.load("ciudad/" + f, (g) => {
  const nodos = {};
  g.scene.traverse((o) => {
    // gltfpack deja el nombre en el nodo padre y three llama «mesh_N» a la malla: el nombre es el del padre
    if (o.isMesh) { o.material = material; nodos[(o.parent && o.parent !== g.scene && o.parent.name) || o.name] = o; }
    o.matrixAutoUpdate = false; o.updateMatrix();
  });
  g.scene.updateMatrixWorld(true);
  ok(Object.keys(nodos).length > 1 ? agrupar(nodos) : Object.assign(g.scene, { userData: { nodos } }));
}, undefined, mal));

// los nodos de 125 m de un archivo en un BatchedMesh: una sola llamada de dibujo (multi-draw), y cada nodo se prende o
// se apaga por su cuenta (setVisibleAt) y se descarta solo si queda fuera de la vista (perObjectFrustumCulled)
function agrupar(nodos) {
  const mallas = Object.entries(nodos);
  let nv = 0, ni = 0;
  for (const [, m] of mallas) { nv += m.geometry.attributes.position.count; ni += m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count; }
  const b = new THREE.BatchedMesh(mallas.length, nv, ni, material);
  b.perObjectFrustumCulled = true; b.sortObjects = false;
  const g = new THREE.Group(), interruptores = {};
  for (const [nom, m] of mallas) {
    const id = b.addInstance(b.addGeometry(m.geometry)); b.setMatrixAt(id, m.matrixWorld); m.geometry.dispose();
    interruptores[nom] = { set visible(v) { b.setVisibleAt(id, v); } };
  }
  g.add(b); g.userData.nodos = interruptores; return g;
}

let IND, MOS = [], PASOS = [], cargando = 0, reservadas = new Set([0, 1]);
const RC = () => RADIO[Q.nivel], RM = () => MEDIO[Q.nivel], L = () => IND.lado_m, S = () => IND.sub_m;
function distRect(x0, y0, lado) {   // de la cámara a un cuadro, en metros de la maqueta (con la altura)
  const x = camara.position.x, y = -camara.position.z, h = camara.position.y;
  return Math.hypot(Math.max(x0 - x, 0, x - (x0 + lado)), Math.max(y0 - y, 0, y - (y0 + lado)), h);
}
const distancia = (m) => distRect(m.ix * L(), m.iy * L(), L());
const base = (m, d) => (d < RM() && m.niveles.medio) ? "medio" : (m.niveles.lejos ? "lejos" : "medio");
const reservado = (m) => (m.paradas || []).some((i) => reservadas.has(i));
const COMP = {};   // archivos compartidos (lejos.glb; medio.glb de los mosaicos sin parada): un nodo por mosaico
const nodo = (m, nv) => { const n = m.niveles[nv]; return n?.nodo ? COMP[n.archivo]?.userData.nodos[n.nodo] : null; };
function pedir(m, nv) {
  if (!m.niveles[nv] || m.niveles[nv].nodo || m.obj[nv] || m.pide[nv] || cargando >= 8) return;
  m.pide[nv] = true; cargando++;
  cargar(m.niveles[nv].archivo).then((o) => { m.obj[nv] = o; o.visible = false; escena.add(o); }).catch((e) => console.error(e)).finally(() => { cargando--; m.pide[nv] = false; });
}
function precargar(i) {   // los mosaicos cercanos de la parada i (cerca y medio), antes de llegar
  for (const m of MOS) if ((m.paradas || []).includes(i)) { pedir(m, "medio"); pedir(m, "cerca"); }
}
function reservar(...is) { reservadas = new Set(is.filter((i) => i >= 0 && i < PASOS.length)); for (const i of reservadas) precargar(i); }
function actualizar() {
  let falta = 0, nCerca = 0; const faltan = [];
  for (const m of MOS) {
    const d = distancia(m), b = base(m, d), quiereCerca = !!m.niveles.cerca && d < RC();
    pedir(m, b); if (quiereCerca) { pedir(m, "medio"); pedir(m, "cerca"); }
    const nl = nodo(m, "lejos"), nmc = nodo(m, "medio");
    const propio = b === "medio" && !nmc && m.obj.medio;               // medio en archivo propio (mosaicos con parada)
    const lejosVisible = b === "lejos" || (b === "medio" && !nmc && !m.obj.medio);   // mientras llega el medio propio
    if (nl) nl.visible = lejosVisible;
    if (nmc) nmc.visible = b === "medio";
    if (m.obj.medio) m.obj.medio.visible = !!propio;
    if (m.obj.cerca) m.obj.cerca.visible = false;
    m.actual = lejosVisible ? "lejos" : "medio";
    if (b === "medio" && m.niveles.medio && !nmc && !m.obj.medio) { falta++; faltan.push(`${m.ix},${m.iy} medio`); }   // (hay mosaicos que solo tienen «cerca»)
    if (propio && quiereCerca && m.obj.cerca) {   // nodo por nodo: cerca los de menos de RC; medio el resto
      const nc = m.obj.cerca.userData.nodos, nm = m.obj.medio.userData.nodos; let alguno = false;
      for (const [nom, o] of Object.entries(nc)) {
        if (nom === "suelo") continue;
        const [, sx, sy] = nom.split("_").map(Number), cerca = distRect(sx * S(), sy * S(), S()) < RC();
        o.visible = cerca; if (nm[nom]) nm[nom].visible = !cerca; alguno ||= cerca; if (cerca) nCerca++;
      }
      for (const [nom, o] of Object.entries(nm)) if (nom !== "suelo" && !nc[nom]) o.visible = true;
      if (nc.suelo) nc.suelo.visible = alguno; if (nm.suelo) nm.suelo.visible = !alguno;
      m.obj.cerca.visible = alguno; m.obj.medio.visible = true; m.actual = alguno ? "cerca" : "medio";
    } else if (propio) {
      for (const o of Object.values(m.obj.medio.userData.nodos)) o.visible = true;
    }
    if (quiereCerca && !m.obj.cerca) { falta++; faltan.push(`${m.ix},${m.iy} cerca`); }
    if (m.obj.cerca && !quiereCerca && d > RC() * 2 + L() && !reservado(m)) {   // lo de cerca se suelta al alejarse
      escena.remove(m.obj.cerca); m.obj.cerca.traverse((o) => o.geometry?.dispose()); delete m.obj.cerca;
    }
  }
  nodosCerca = nCerca;
  document.documentElement.dataset.cargando = String(cargando + falta); globalThis.__faltan = faltan;   // para las pruebas
}
let nodosCerca = 0;

function ponerCamara(c) {
  camara.position.copy(aTres(c.pos)); camara.up.set(0, 1, 0); camara.lookAt(aTres(c.mira));
  camara.fov = THREE.MathUtils.radToDeg(2 * Math.atan(18 / c.lente_mm / camara.aspect)); camara.updateProjectionMatrix();
  orbita.target.copy(aTres(c.mira));
}

// recorrido: de parada en parada, con un arco de altura según la distancia, y una pausa en cada una
let modo = "orbita", tramo = null;
const suave = (t) => t * t * (3 - 2 * t);
function siguienteTramo(i) {
  reservar(i + 1, i + 2);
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
  pinta.info.reset(); pinta.clear();
  camFondo.position.copy(camara.position); camFondo.quaternion.copy(camara.quaternion);
  if (camFondo.fov !== camara.fov || camFondo.aspect !== camara.aspect) { camFondo.fov = camara.fov; camFondo.aspect = camara.aspect; camFondo.updateProjectionMatrix(); }
  pinta.render(escenaFondo, camFondo); pinta.clearDepth();
  pinta.render(escena, camara); Q.cuadro(ahora);
  const r = pinta.info.render;
  if (medida && ultimo) { medida.dt.push(ahora - ultimo); medida.tris = Math.max(medida.tris, r.triangles); medida.llamadas = Math.max(medida.llamadas, r.calls); }
  ultimo = ahora;
  lectura.textContent = `${r.triangles.toLocaleString("es-MX")} triángulos · ${r.calls} llamadas · ${nodosCerca} cuadros de 125 m cerca, ${MOS.filter((m) => m.actual === "medio").length} mosaicos medio, ${MOS.filter((m) => m.actual === "lejos").length} lejos · calidad ${Q.nivel}`;
}
function terminarMedida() {
  const dt = medida.dt.slice(5).sort((a, b) => a - b), media = dt.reduce((a, b) => a + b, 0) / dt.length;
  const p99 = dt[Math.floor(dt.length * 0.99)] || media;
  const bytes = performance.getEntriesByType("resource").filter((e) => e.name.includes("/ciudad/")).reduce((a, e) => a + (e.encodedBodySize || e.transferSize || 0), 0);
  document.documentElement.dataset.fps = JSON.stringify({ calidad: Q.nivel, radio_cerca_m: RC(), fps_media: Math.round(1000 / media), fps_1pct: Math.round(1000 / p99),
    tirones_50ms: dt.filter((x) => x > 50).length, cuadro_max_ms: Math.round(dt[dt.length - 1]), cuadros: dt.length, segundos: Math.round((performance.now() - medida.t0) / 1000),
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
    for (const f of ind.compartidos || []) { COMP[f] = await cargar(f); escena.add(COMP[f]); for (const n of Object.values(COMP[f].userData.nodos)) n.visible = false; }
    if (ind.relieve) { const rel = await cargar(ind.relieve.archivo); rel.traverse((o) => { if (o.isMesh) o.material = materialRelieve; }); escenaFondo.add(rel); }
    const fila = $("paradas");
    PASOS.forEach((p, i) => {
      const b = document.createElement("button"); b.type = "button"; b.dataset.parada = p.id; b.textContent = `${i + 1} · ${p.id}`;
      b.addEventListener("click", () => { modo = "orbita"; marcar(); reservar(i, i + 1); ponerCamara(p.camara); }); fila.append(b);
    });
    ponerCamara(PASOS[0].camara); reservar(0, 1);
    requestAnimationFrame(cuadro);
    for (let i = 0; i < 600; i++) { actualizar(); if (document.documentElement.dataset.cargando === "0") break; await new Promise((r) => setTimeout(r, 100)); }
    estado.hidden = true; document.documentElement.dataset.listo = "1";
    if (MEDIR) { medida = { dt: [], tris: 0, llamadas: 0, t0: performance.now() }; modo = "recorrido"; siguienteTramo(0); marcar(); }
  } catch (e) { estado.textContent = "No se pudo cargar: " + e.message; console.error(e); }
})();
