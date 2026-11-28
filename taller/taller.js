// Taller Códice Vivo — página del garaje-taller (Fase 2, lote 2.4).
// Diseño: claude/diseno-taller.md · Tubería de los modelos: plantilla/modelos/taller/ver.html (lotes 2.1-2.3).
// Zonas con botones y deslizar (riel con snap), intro del portón (primera visita), oclusión dinámica de cerchas,
// herramientas tocables con ficha, lonas «próximamente», zambullida al diorama → lámina de caída libre y regreso,
// detalle de la mesa al acercarse (LOD), sonido silenciado al inicio, modo ligero y escala de resolución dinámica. ?prueba muestra fps/draw calls.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { ajustarContorno } from "../plantilla/interactivos/caida-libre/taller/toon.js";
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
// la mesa desde arriba (28°: así la lámpara colgante no tapa el diorama; mesa derecha en pantalla) y lo que está en la pared, de frente.
const dirDe = (x, y, z) => new V3(x, y, z).normalize();
const CENITAL = dirDe(0, Math.cos(THREE.MathUtils.degToRad(28)), Math.sin(THREE.MathUtils.degToRad(28)));
const ZONAS = {
  panorama: { n: "Panorama", t: new V3(0, 1.0, 0), w: 15.5, h: 10.5, d: DIR },
  entrada: { n: "Entrada", t: new V3(4.6, 1.4, 0.4), w: 5.6, h: 4.4, d: DIR },
  mesa: { n: "Mesa", t: new V3(1.8, 0.95, 0.2), w: 2.5, h: 1.9, d: CENITAL },
  herramientas: { n: "Herramientas", t: new V3(0, 1.45, -2.75), w: 3.2, h: 2.3, d: dirDe(0, 0.32, 1) },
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
const FICHAS = {
  cronometro: { t: "Cronómetro de bolsillo", d: [["Mide", "tiempo"], ["Rango", "30 s por vuelta"], ["Resolución", "0.01 s"],
    ["Error", "± 0.2 s (tu reacción)"]], n: "Lo usas en «El salto» para medir cuánto tarda la caída." },
  velocimetro: { t: "Velocímetro de aguja", d: [["Mide", "rapidez"], ["Rango", "0–80 m/s (0–288 km/h)"], ["Resolución", "1 m/s"]],
    n: "Lo usas en «El salto»: mira cómo la aguja sube 10 m/s cada segundo." },
  altimetro: { t: "Altímetro de muñeca", d: [["Mide", "altura"], ["Rango", "0–5 000 m"], ["Resolución", "10 m"]],
    n: "Lo usas en «El salto»: con 10 m de resolución no ves los primeros 5 m." },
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
$("#ficha-cerrar").addEventListener("click", () => { $("#ficha").hidden = true; });
function velo(v, cb) { $("#velo").style.opacity = v; setTimeout(() => cb && cb(), reducir ? 0 : 320); }

// ---------- Carga de modelos (al tocar «Entrar») ----------
const cargador = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const texturas = new THREE.TextureLoader();
let g = null;               // escenas cargadas
let matCerchas = [], matLonas = [], matPorton = [], paneles = [], diorama = null, sello = null, ancla = null;
// Horneado: color de paleta × luz. gltfpack guarda la corrección de UV cuantizado (KHR_texture_transform)
// solo en la paleta: el lightmap usa esa misma (ver plantilla/modelos/taller/ver.html).
function horneado(raiz, nombre, luz, transparente = false) {
  const intensidad = raiz.getObjectByName(nombre)?.userData.intensidad_luz ?? 1;
  const mats = [];
  raiz.traverse((o) => {
    if (!o.isMesh) return;
    const mapa = o.material.map, lm = luz.clone();
    lm.flipY = false; lm.colorSpace = THREE.SRGBColorSpace; lm.channel = 1;
    lm.offset.copy(mapa.offset); lm.repeat.copy(mapa.repeat); lm.rotation = mapa.rotation; lm.center.copy(mapa.center);
    lm.needsUpdate = true;
    o.material = new THREE.MeshBasicMaterial({ map: texturaPaleta(mapa), lightMap: lm, transparent: transparente,
      lightMapIntensity: intensidad * Math.PI });
    mats.push(o.material);
  });
  escena.add(raiz);
  return mats;
}
async function cargarTodo() {
  const lista = ["garaje-cascaron.glb", "cerchas.glb", "porton.glb", "rincon-mesa.glb", "diorama-caida-libre.glb",
    "mobiliario.glb", "lonas.glb", "herramientas-tablero.glb", "garaje-luz.webp", "rincon-mesa-luz.webp",
    "mobiliario-luz.webp", "lonas-luz.webp", "herramientas-luz.webp"];
  let hechos = 0;
  const marca = (p) => p.then((r) => { hechos++; $("#avance").textContent = Math.round(hechos / lista.length * 100); return r; });
  const r = await Promise.all(lista.map((n) => marca(n.endsWith(".glb") ? cargador.loadAsync(MODELOS + n) : texturas.loadAsync(MODELOS + n))));
  const [casc, cer, por, rin, dio, mob, lon, her, lGar, lRin, lMob, lLon, lHer] = r;
  g = { casc: casc.scene, cer: cer.scene, por: por.scene, rin: rin.scene, mob: mob.scene, lon: lon.scene, her: her.scene };
  horneado(g.casc, "Cascaron", lGar);
  matCerchas = horneado(g.cer, "Cerchas", lGar, true);
  horneado(g.rin, "Rincon", lRin);
  horneado(g.mob, "Mobiliario", lMob);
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
  diorama = dio.scene; estilizarDiorama(diorama);
  ancla = g.rin.getObjectByName("ancla_diorama"); ancla.add(diorama);
  sello = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.012, 6, 48), new THREE.MeshBasicMaterial({ color: 0x3fbf8c }));
  sello.rotation.x = Math.PI / 2; sello.position.y = 0.08; sello.visible = guardado.get("cv-hecho-caida-libre", false);
  ancla.add(sello);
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
function irA(t, z, dur, cb, d = cam.dir) {
  if (!dur || dur <= 0 || reducir) { tw = null; cam.objetivo.copy(t); cam.zoom = z; cam.dir.copy(d); aplicarCam(); cb && cb(); return; }
  tw = { ft: cam.objetivo.clone(), fz: cam.zoom, fd: cam.dir.clone(), tt: t.clone(), tz: z, td: d.clone(), t0: performance.now(), dur, cb };
}
function pasoTween(ahora) {
  if (!tw) return;
  const k = Math.min(1, (ahora - tw.t0) / tw.dur), e = suave(k);
  cam.objetivo.lerpVectors(tw.ft, tw.tt, e);
  cam.zoom = Math.exp(Math.log(tw.fz) + (Math.log(tw.tz) - Math.log(tw.fz)) * e);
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
  sfx("clic"); zona = id; marcarZona(); $("#ficha").hidden = true;
  const z = ZONAS[id]; irA(z.t, ajuste(z.w, z.h), instantaneo ? 0 : 800, null, z.d);
  ponerDetalle(id === "mesa");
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
  const hit = rayo.intersectObjects([g.her, diorama, g.lon, g.mob, detActivo ? det.raiz : g.rin], true).find((h) => h.object.name !== "contorno");
  if (!hit) return;
  const o = hit.object, p = hit.point;
  const herr = idHerramienta(o);
  if (herr) { if (zona !== "herramientas") ir("herramientas"); abrirFicha(herr); return; }
  if (esDe(o, diorama) || ((esDe(o, g.rin) || (detActivo && esDe(o, det.raiz))) && Math.hypot(p.x - 1.8, p.z - 0.2) < 1.1 && p.y > 0.85)) {
    if (zona === "mesa") zambullir(); else ir("mesa");
    return;
  }
  if (esDe(o, g.lon)) {
    const cual = p.y > 1.9 ? "Historia" : p.x > -4.4 ? "Robótica" : "Química";
    if (zona !== "biblioteca" && cual === "Historia") ir("biblioteca");
    else if (zona !== "proximamente" && cual !== "Historia") ir("proximamente");
    aviso(`${cual}: próximamente en el taller`);
    return;
  }
  const zc = p.y > 1.95 && p.x < -3.5 ? "biblioteca" : zonaCercana(p);
  if (zc === "entrada" && p.x > 3.9 && p.z < -2.4 && zona === "entrada") {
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
$("#entrar").addEventListener("click", entrar);
if (prueba) window.__taller = { camara, cam, ZONAS, ajuste, aplicarCam, V3 };
// Si vienes de regreso del experimento, no hay que volver a tocar «Entrar».
if (sesion.get("cv-taller-zambullida") === "1") entrar();
tamano();
requestAnimationFrame(bucle);
