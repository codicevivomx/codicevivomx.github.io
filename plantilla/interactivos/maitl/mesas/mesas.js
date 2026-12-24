// Mesas de ejemplo de Maitl: una por etapa (docs/maitl-tacto.md §9). ?mesa=huecos | agarres | encajes. Aquí no hay modelos: cada cosa se
// dibuja con la forma que declara en su .json, así lo que se ve es exactamente lo que choca. Cópiala para empezar una pieza.
// Ganchos de prueba en window.__mesas (los usa kit-instrumentos/fuentes/probar-maitl-mesas.mjs).
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { crearCamara, quitarInercia } from "../../kit/camara.js";
import { crearMano } from "../../kit/maitl.js";
import { materialNPR, contorno, uSolVista, uTiempo } from "../../kit/npr.js";
import { instalarAvisos } from "../../kit/aviso-error.js";
import { leerTacto } from "../../kit/tacto.js";
import { mallasDe } from "./figuras.js";
import huecos from "./huecos.json" with { type: "json" };
import agarres from "./agarres.json" with { type: "json" };
import encajes from "./encajes.json" with { type: "json" };
import { crear as crearAgarres } from "./agarres.js";
import { crear as crearEncajes } from "./encajes.js";

instalarAvisos("maitl-mesas");
const $ = (id) => document.getElementById(id);
const MESAS = {
  huecos: { datos: huecos, titulo: "Huecos y objetos acostados",
    nombres: { vaso: "el vaso", canica: "la canica", cubo: "el cubo", termometro: "el termómetro", tubo: "el tubo", botella: "la botella" },
    tareas: [["meter", "Mete la canica en el vaso y mueve el vaso"], ["parado", "Para el termómetro dentro del vaso"], ["gradilla", "Saca el tubo de su gradilla y déjalo en la mesa"], ["fuera", "Suelta algo fuera de la mesa: regresa a su lugar"]] },
  agarres: { datos: agarres, extra: crearAgarres, titulo: "Agarres y herramientas",
    nombres: { pinzas: "las pinzas de crisol", pinza_tubo: "la pinza de madera", capsula: "la cápsula", tubo: "el tubo" },
    tareas: [["pinzas", "Toma las pinzas y toca la cápsula caliente"], ["flama", "Llévala a la flama"], ["azulejo", "Déjala en el azulejo a enfriar"], ["rodear", "Pasa la mano por arriba de la flama"]] },
  encajes: { datos: encajes, extra: crearEncajes, titulo: "Encajes",
    nombres: { tubo: "el tubo", tubo_dos: "el otro tubo", pesa: "la pesa", capsula: "la cápsula", tapa: "la tapa" },
    tareas: [["tubo", "Saca un tubo y regrésalo a su hoyo"], ["pesa", "Cuelga la pesa del gancho"], ["capsula", "Pon la cápsula en el aro"], ["tapa", "Afloja la tapa girándola con el dedo"]] },
};
const pedida = new URLSearchParams(location.search).get("mesa"), cual = pedida in MESAS ? pedida : "huecos", MESA = MESAS[cual];
const T = leerTacto(MESA.datos), NOMBRE = MESA.nombres;
$("titulo").textContent = MESA.titulo;
for (const [id, texto] of MESA.tareas) { const li = document.createElement("li"); li.id = `t-${id}`; li.textContent = texto; $("tareas").appendChild(li); }
const hecha = (id) => $(`t-${id}`)?.classList.add("hecha");

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setClearColor(0x000000, 0);
$("lienzo").appendChild(renderer.domElement);
const escena = new THREE.Scene(), camara = new THREE.PerspectiveCamera(30, 1, 0.005, 10), SOL = new THREE.Vector3(-0.5, 0.78, 0.55).normalize();

// ---------------------------------------------------------------- la mesa, desde los datos
const COLOR = { vidrio: ["B9D3EE", "vidrio"], porcelana: ["F4F7FB"], metal: ["8E98A8", "metal"], madera: ["7D8CA6"], papel: ["FFFFFF"], plastico: ["5A70FF"], hule: ["2B2F38"], piedra: ["9AA6B6"] };
const material = (m) => materialNPR({ name: `mesas_${m}`, userData: { cv_tipo: COLOR[m]?.[1] || "toon", cv_hex: COLOR[m]?.[0] || "8593A6" } });
const tocables = [], NODOS = {};
function figura(id, forma, mat) {
  const g = new THREE.Group(); g.name = id;
  for (const x of mallasDe(forma, material(mat))) { if (mat !== "vidrio") contorno(x, 0.0007); g.add(x); }
  return g;
}
{
  const { x, z } = T.mesa, tabla = new THREE.Mesh(new THREE.BoxGeometry(x[1] - x[0], 0.016, z[1] - z[0]), material("mesa_tablero"));
  tabla.name = "mesa"; tabla.position.set((x[0] + x[1]) / 2, -0.008, (z[0] + z[1]) / 2); contorno(tabla, 0.0008); escena.add(tabla); tocables.push(tabla);
  for (const f of T.fijos) { const g = figura(f.id, f.forma, f.material); g.position.set(...f.en); escena.add(g); tocables.push(g); }
  for (const o of Object.values(T.objetos)) { const g = figura(o.id, o.forma, o.material); g.position.set(...o.casa); escena.add(g); NODOS[o.id] = g; }
}
escena.updateMatrixWorld(true);
for (const id of Object.keys(MESAS)) if (id !== cual) { const a = document.createElement("a"); a.href = `?mesa=${id}`; a.textContent = id[0].toUpperCase() + id.slice(1); a.title = MESAS[id].titulo; $("otras").appendChild(a); }

// ---------------------------------------------------------------- cámara
const VISTAS = { completa: { p: [0, 0.62, 0.86], t: [0, 0.05, 0.01] }, lado: { p: [0, 0.2, 1.0], t: [0, 0.08, 0] }, arriba: { p: [0, 1.1, 0.12], t: [0, 0, 0.01] } };
const controles = new OrbitControls(camara, renderer.domElement);
Object.assign(controles, { enableDamping: true, enablePan: false, minDistance: 0.25, maxDistance: 2.2, maxPolarAngle: 1.52, rotateSpeed: 0.8 });
let vista = "completa", movida = false;
function ponerCamara(v) {
  const P = VISTAS[v], t = new THREE.Vector3(...P.t), p = new THREE.Vector3(...P.p).sub(t), h = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(camara.fov) / 2) * camara.aspect);
  vista = v; p.setLength(Math.min(2.1, Math.max(p.length(), 0.25 / Math.tan(h / 2))));
  if (camara.aspect < 1 && v !== "arriba") t.y += 0.07;          // en cel, la lista de tareas tapaba lo más alto de la mesa
  p.add(t); camara.position.copy(p); controles.target.copy(t); camara.lookAt(t); quitarInercia(controles);
  for (const b of document.querySelectorAll("#vistas button[data-vista]")) b.setAttribute("aria-pressed", String(b.dataset.vista === v));
}
function ajustar() { const el = $("lienzo"), w = el.clientWidth || innerWidth, h = el.clientHeight || innerHeight; renderer.setSize(w, h, false); Object.assign(renderer.domElement.style, { width: `${w}px`, height: `${h}px` }); camara.aspect = w / h; camara.updateProjectionMatrix(); }
ajustar();
controles.addEventListener("start", () => { movida = true; });
const CAM = crearCamara({ camara, controles, lienzo: renderer.domElement, mallas: () => tocables, volver: () => { movida = false; ponerCamara("completa"); }, lejos: () => 2.1, libre: (ev) => !M?.objetoEn(ev.clientX, ev.clientY) });
new ResizeObserver(() => { ajustar(); CAM.limites(); if (!movida) ponerCamara(vista); }).observe($("lienzo"));
ponerCamara("completa");
$("vistas").addEventListener("click", (ev) => { const b = ev.target.closest("button[data-vista]"); if (b) { movida = false; ponerCamara(b.dataset.vista); } });

// ---------------------------------------------------------------- la mano: todo lo demás sale de los datos
let hastaCuando = 0;
function pista(texto, aviso = false, ms = 2500) { $("pista").textContent = texto; $("pista").classList.toggle("aviso", aviso); hastaCuando = performance.now() + ms; }
const X = MESA.extra?.({ escena, renderer, camara, NODOS, pista, hecha }) || null;          // lo propio de esta mesa
const EV = [], anota = (...e) => { EV.push(e); if (EV.length > 200) EV.shift(); };
const M = crearMano({
  camara, lienzo: renderer.domElement, controles, escena, contenedor: $("escena"), camaraKit: CAM, alternativos: $("mandos"), tacto: T, ...X?.opciones,
  objetos: Object.entries(NODOS).map(([id, nodo]) => ({ id, nodo })),
  // la mano pasa un poco de la orilla de la mesa: lo que se suelta ahí se cae y regresa a su lugar
  limites: { x: [T.mesa.x[0] - 0.05, T.mesa.x[1] + 0.05], z: [T.mesa.z[0] - 0.05, T.mesa.z[1] + 0.05], yMax: 0.32 }, plano: () => 0.2,
  alTomar: (o, d) => { anota("tomar", o.id, d?.con ?? "mano"); pista(T.objetos[o.id].herramienta ? "Ahora toca lo que quieres tomar con ella." : "Un dedo lo mueve y dos mueven la cámara. La flecha lo sube y lo baja."); X?.evento("tomar", o, d?.con); },
  alPoner: (o, s) => { anota("poner", o.id, s?.id ?? "mesa"); quedo(o, s); },
  alCaer: (o, d) => { anota("caer", o.id, d.sup?.id ?? "mesa"); quedo(o, d.sup); },
  alNegar: (o, m) => { anota("negar", o.id, m); if (m === "aqui_no") pista(`Aquí no se deja ${NOMBRE[o.id]}.`, true); X?.evento("negar", o, m); },
  alRodear: (o, d) => { anota("rodear", o.id, d.id); X?.evento("rodear", o, d.id); }, alTocarMal: (o, z) => { anota("mal", o.id, z); X?.evento("mal", o, z); },
  alEntrar: (o, z) => { anota("entrar", o.id, z.id); X?.evento("entrar", o, z.id); }, alSalir: (o, z) => anota("salir", o.id, z), alApretar: (h, o) => anota("apretar", h.id, o?.id ?? null),
  alEncajar: (o, e, d) => { anota("encajar", o.id, e.id); if (!d.inicio) X?.evento("encajar", o, e); }, alSalirEncaje: (o, e) => anota("desencajar", o.id, e.id), alRosca: (o, d) => { if (d.tope) anota("rosca", o.id, d.tope); X?.evento("rosca", o, d); },
  alSalirse: (o) => { anota("salirse", o.id); hecha("fuera"); pista(`Se cayó ${NOMBRE[o.id]} de la mesa. Regresa a su lugar.`, true); },
});
const MANO = X?.conectar(M) || null;
function quedo(o, s) {
  if (o.id === "canica" && s?.id === "vaso") hecha("meter");
  if (o.id === "termometro" && s?.id === "vaso") hecha("parado");
  if (o.id === "tubo" && !s) hecha("gradilla");
  if (o.encaje) return;                                       // de eso ya avisa su encaje
  pista(s ? `Quedó en ${NOMBRE[s.id] || `la ${s.id}`}.` : `Dejaste ${NOMBRE[o.id]} en la mesa.`, false, 1500);
  X?.evento("quedo", o, s?.id ?? "mesa");
}
function reponer() {
  M.cancelar(); X?.reiniciar();
  for (const r of T.inventario) { NODOS[r.id].position.set(...r.casa); NODOS[r.id].updateMatrixWorld(true); M.sincronizar(r.id, { motivo: "reinicio" }); }
  for (const li of $("tareas").children) li.classList.remove("hecha");
  return true;
}
reponer();
$("b-nuevo").addEventListener("click", () => { reponer(); pista("Mesa como al principio.", false, 1500); });

let tAnt = 0, cuadros = 0;
function cuadro(t) {
  requestAnimationFrame(cuadro);
  const dt = Math.min(100, t - (tAnt || t)) / 1000; tAnt = t;
  CAM.revisar(t); controles.update(); M.cuadro(dt); X?.cuadro(dt);
  const m = M.nucleo.mano, est = m ? `En la mano: ${NOMBRE[m.id]}${m.con ? `, con ${NOMBRE[m.con]}` : ""}` : "Mano libre"; if ($("estado").textContent !== est) $("estado").textContent = est;
  if (hastaCuando && t > hastaCuando) { hastaCuando = 0; $("pista").classList.remove("aviso"); $("pista").textContent = m ? "Bájalo con la flecha para dejarlo, o usa «Soltar»." : "Toca un objeto para tomarlo."; }
  uTiempo.value = t / 1000; camara.updateMatrixWorld(); uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
  renderer.render(escena, camara); cuadros++;
}
requestAnimationFrame(cuadro);

window.__mesas = { M, T, EV, MANO, X, cual, CAM, NODOS, listo: () => cuadros > 3, reiniciar: reponer, ponerCam: (v) => { movida = false; ponerCamara(v); return true; }, revisar: () => M.nucleo.revisar(),
  cam: () => [...camara.position.toArray(), ...controles.target.toArray()].map((v) => +v.toFixed(5)), pantallaDe: (p) => M.pantallaDe(p), hechas: () => [...document.querySelectorAll("#tareas .hecha")].map((l) => l.id.slice(2)) };
