// Página de prueba de Maitl (kit/maitl.js): la cápsula y el tubo se llevan a la flama y se dejan en el azulejo y en la
// gradilla. No es una pieza: los modelos son figuras simples hechas aquí, lo que se prueba es el agarre.
// Ganchos de prueba en window.__maitl (los usa kit-instrumentos/fuentes/probar-maitl.mjs).
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { crearCamara, quitarInercia } from "../kit/camara.js";
import { crearMano } from "../kit/maitl.js";
import { materialNPR, contorno, uSolVista, uTiempo } from "../kit/npr.js";
import { instalarAvisos } from "../kit/aviso-error.js";
import { leerTacto, MATERIALES } from "../kit/tacto.js";
import datosTacto from "./tacto.json" with { type: "json" };

// tacto real, etapa 1 (docs/maitl-tacto.md): peso, forma y material de cada cosa son datos (tacto.json)
const TACTO = leerTacto(datosTacto);

instalarAvisos("maitl");
const $ = (id) => document.getElementById(id);
const mat = (name, hex, tipo = "toon") => materialNPR({ name, userData: { cv_tipo: tipo, cv_hex: hex } });
const malla = (geo, m, nombre) => { const x = new THREE.Mesh(geo, m); if (nombre) x.name = nombre; return x; };
const conContorno = (m, g = 0.0007) => { contorno(m, g); return m; };

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
renderer.setClearColor(0x000000, 0);
const escena = new THREE.Scene(), camara = new THREE.PerspectiveCamera(30, 1, 0.005, 10);
const SOL = new THREE.Vector3(-0.5, 0.78, 0.55).normalize();
$("lienzo").appendChild(renderer.domElement);

// ---------------------------------------------------------------- la mesa (m; x a la derecha, z hacia el alumno)
const MESA = { x: [-0.22, 0.22], z: [-0.2, 0.22] };
const BOCA = 0.145, FLAMA_Y = 0.185;                 // la boca del mechero y la altura a la que se calienta (valores de la prueba)
const AZULEJO = { id: "azulejo", x: 0.13, y: 0.007, z: 0.07, radio: 0.05 };
const GRADILLA = { id: "gradilla", x: -0.13, y: 0.012, z: 0.07, radio: 0.022 };
const INICIO = Object.fromEntries(TACTO.inventario.map((r) => [r.id, r.casa]));     // cada cosa empieza en su casa
const tocables = [];
{
  const tabla = malla(new THREE.BoxGeometry(MESA.x[1] - MESA.x[0] + 0.08, 0.02, MESA.z[1] - MESA.z[0] + 0.08), mat("maitl_mesa", "C9CFD8"), "mesa");
  tabla.position.set(0, -0.01, 0.01); escena.add(tabla); tocables.push(tabla);
  // mechero: base, tubo, collarín y flama (cono azul con su cono interior)
  const mechero = new THREE.Group(); mechero.name = "mechero";
  const base = conContorno(malla(new THREE.CylinderGeometry(0.036, 0.042, 0.016, 32).translate(0, 0.008, 0), mat("maitl_base", "4A4D55")));
  const tubo = conContorno(malla(new THREE.CylinderGeometry(0.0065, 0.0065, BOCA - 0.016, 20).translate(0, 0.016 + (BOCA - 0.016) / 2, 0), mat("maitl_laton", "B8A46A")));
  const collarin = conContorno(malla(new THREE.CylinderGeometry(0.0095, 0.0095, 0.018, 20).translate(0, 0.034, 0), mat("maitl_collarin", "8E8F94")));
  const flama = malla(new THREE.ConeGeometry(0.011, 0.075, 20).translate(0, BOCA + 0.0375, 0), new THREE.MeshBasicMaterial({ color: 0x4f8fe8, transparent: true, opacity: 0.45, depthWrite: false }));
  const dardo = malla(new THREE.ConeGeometry(0.0055, 0.032, 16).translate(0, BOCA + 0.016, 0), new THREE.MeshBasicMaterial({ color: 0x9fd6ff, transparent: true, opacity: 0.8, depthWrite: false }));
  collarin.name = "collarin"; flama.name = "flama"; flama.raycast = dardo.raycast = () => {};
  mechero.add(base, tubo, collarin, flama, dardo); escena.add(mechero); tocables.push(base, tubo, collarin);
  const azulejo = conContorno(malla(new THREE.BoxGeometry(0.11, AZULEJO.y, 0.11).translate(0, AZULEJO.y / 2, 0), mat("maitl_azulejo", "FFFAEE")), 0.0008);
  azulejo.name = "azulejo"; azulejo.position.set(AZULEJO.x, 0, AZULEJO.z); escena.add(azulejo); tocables.push(azulejo);
  const gradilla = new THREE.Group(); gradilla.name = "gradilla";
  const madera = mat("maitl_madera", "B98A55");
  const pie = conContorno(malla(new THREE.BoxGeometry(0.13, GRADILLA.y, 0.05).translate(0, GRADILLA.y / 2, 0), madera));
  const arriba = conContorno(malla(new THREE.BoxGeometry(0.13, 0.008, 0.05).translate(0, 0.07, 0), madera));
  const hoyo = malla(new THREE.CylinderGeometry(0.0115, 0.0115, 0.0085, 20).translate(0, 0.07, 0), mat("maitl_hoyo", "2B2D33"));
  const postes = [-0.058, 0.058].map((x) => conContorno(malla(new THREE.BoxGeometry(0.008, 0.07, 0.04).translate(x, 0.035, 0), madera)));
  gradilla.add(pie, arriba, hoyo, ...postes); gradilla.position.set(GRADILLA.x, 0, GRADILLA.z); escena.add(gradilla); tocables.push(pie, arriba, ...postes);
}
// la cápsula de porcelana (con sus pinzas, que salen al tomarla) y el tubo de ensayo (con su pinza de madera)
const capsula = new THREE.Group(); capsula.name = "capsula";
const tazon = conContorno(malla(new THREE.LatheGeometry([[0.012, 0], [0.02, 0.002], [0.03, 0.012], [0.035, 0.024], [0.033, 0.024], [0.028, 0.013], [0.019, 0.005], [0, 0.004]].map(([x, y]) => new THREE.Vector2(x, y)), 36), mat("maitl_porcelana", "FFFAEE")));
const brasa = malla(new THREE.CircleGeometry(0.03, 32).rotateX(-Math.PI / 2).translate(0, 0.0235, 0), new THREE.MeshBasicMaterial({ color: 0xff6a2a, transparent: true, opacity: 0, depthWrite: false }));
brasa.raycast = () => {};
const pinzas = new THREE.Group(); pinzas.visible = false;
for (const s of [-1, 1]) pinzas.add(malla(new THREE.BoxGeometry(0.11, 0.003, 0.004).translate(0.085, 0.03, s * 0.004), mat("maitl_acero", "6F7178")));
pinzas.traverse((m) => { m.raycast = () => {}; });
capsula.add(tazon, brasa, pinzas); capsula.position.set(...INICIO.capsula); escena.add(capsula);
const tubo = new THREE.Group(); tubo.name = "tubo";
const vidrio = malla(new THREE.CylinderGeometry(0.0085, 0.0085, 0.14, 20, 1, true).translate(0, 0.0785, 0), mat("maitl_vidrio", "DCEBF2", "vidrio"));
const fondo = malla(new THREE.SphereGeometry(0.0085, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2).translate(0, 0.0085, 0), mat("maitl_vidrio", "DCEBF2", "vidrio"));
const agua = malla(new THREE.CylinderGeometry(0.0072, 0.0072, 0.04, 16).translate(0, 0.03, 0), new THREE.MeshBasicMaterial({ color: 0x6eb2e8, transparent: true, opacity: 0.6, depthWrite: false }));
const pinza = conContorno(malla(new THREE.BoxGeometry(0.075, 0.012, 0.012).translate(0.04, 0.118, 0), mat("maitl_madera", "B98A55")));
const cuerpo = malla(new THREE.CylinderGeometry(0.011, 0.011, 0.15, 10).translate(0, 0.075, 0), new THREE.MeshBasicMaterial({ visible: false }));   // para tocarlo: el vidrio es delgado
agua.raycast = () => {};
tubo.add(vidrio, fondo, agua, pinza, cuerpo); tubo.position.set(...INICIO.tubo); escena.add(tubo);
// la pesa de 1 kg: para sentir el peso junto a la cápsula (85 g) y el tubo (25 g)
const pesa = new THREE.Group(); pesa.name = "pesa";
{
  const laton = mat("maitl_laton_pesa", "B8A46A", "metal");
  pesa.add(conContorno(malla(new THREE.CylinderGeometry(0.025, 0.025, 0.045, 32).translate(0, 0.0225, 0), laton)),
    conContorno(malla(new THREE.CylinderGeometry(0.008, 0.012, 0.007, 20).translate(0, 0.0485, 0), laton)), conContorno(malla(new THREE.CylinderGeometry(0.013, 0.013, 0.008, 20).translate(0, 0.056, 0), laton)));
}
pesa.position.set(...INICIO.pesa); escena.add(pesa);
const NODOS = { capsula, tubo, pesa };
escena.updateMatrixWorld(true);

// ---------------------------------------------------------------- cámara
const VISTAS = {
  completa: { p: [0, 0.6, 1.0], t: [0, 0.15, 0.02] }, lado: { p: [0, 0.24, 1.1], t: [0, 0.16, 0] },
  arriba: { p: [0, 1.25, 0.2], t: [0, 0.05, 0.14] }, atras: { p: [0.35, 0.62, -0.95], t: [0, 0.15, 0] },
};
const controles = new OrbitControls(camara, renderer.domElement);
Object.assign(controles, { enableDamping: true, enablePan: false, minDistance: 0.25, maxDistance: 2.2, maxPolarAngle: 1.52, rotateSpeed: 0.8 });
let vista = "completa";
function ajustarDistancia(v) {                        // en vertical la mesa no cabe a lo ancho: la cámara se aleja lo que haga falta
  const P = VISTAS[v], p = new THREE.Vector3(...P.p), t = new THREE.Vector3(...P.t);
  const hfov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(camara.fov) / 2) * camara.aspect), d = Math.max(p.distanceTo(t), 0.3 / Math.tan(hfov / 2));
  return { p: t.clone().add(p.sub(t).normalize().multiplyScalar(Math.min(d, 2.1))), t };
}
function ponerCamara(v) {
  // v: el nombre de una vista, o una pose suelta { p, t } (las pruebas miran desde donde quieren)
  const P = typeof v === "string" ? ajustarDistancia(v) : { p: new THREE.Vector3(...v.p), t: new THREE.Vector3(...v.t) };
  if (typeof v === "string") vista = v;
  camara.position.copy(P.p); controles.target.copy(P.t); camara.lookAt(P.t); quitarInercia(controles);
  for (const b of document.querySelectorAll("#vistas button")) b.setAttribute("aria-pressed", String(b.dataset.vista === v));
}
function ajustar() {
  const el = $("lienzo"), w = el.clientWidth || innerWidth, h = el.clientHeight || innerHeight;
  renderer.setSize(w, h, false); renderer.domElement.style.width = `${w}px`; renderer.domElement.style.height = `${h}px`;
  camara.aspect = w / h; camara.updateProjectionMatrix();
}
ajustar();
let movida = false;
controles.addEventListener("start", () => { movida = true; });
new ResizeObserver(() => { ajustar(); CAM.limites(); if (!movida) ponerCamara(vista); }).observe($("lienzo"));
const CAM = crearCamara({ camara, controles, lienzo: renderer.domElement, mallas: () => tocables, volver: () => { movida = false; ponerCamara("completa"); },
  lejos: () => { const P = ajustarDistancia("completa"); return P.p.distanceTo(P.t); }, libre: (ev) => !M?.objetoEn(ev.clientX, ev.clientY) });
ponerCamara("completa");
$("vistas").addEventListener("click", (ev) => { const b = ev.target.closest("button"); if (b) { movida = false; ponerCamara(b.dataset.vista); } });

// ---------------------------------------------------------------- la mano
const E = { calor: { capsula: 0, tubo: 0 }, hecha: { capsula: false, tubo: false }, rotas: 0, golpes: [], avisos: [], caidas: 0, puestas: [], aire: 0, controles: [] };
// el collarín del mechero: un control fijo (se agarra sin cargarlo; se suelta solo si el dedo se aleja)
const COLLARIN = { id: "collarin", x: 0, y: 0.034, z: 0, radio: 0.018 };
const NOMBRE = { capsula: "la cápsula", tubo: "el tubo", pesa: "la pesa de 1 kg" };
const caliente = (id) => E.calor[id] >= 1;
const TEXTO = {
  muy_abajo: "Muy abajo: ahí chocas con el mechero. Súbelo con la flecha.",
  aqui_no: (id) => (id === "capsula" ? (caliente(id) ? "Aquí no: la cápsula caliente va en el azulejo." : "Aquí no se deja la cápsula.") : id === "pesa" ? "Aquí no se deja la pesa." : "Aquí no: el tubo va en su gradilla."),
  mano_ocupada: "Ya tienes algo en la mano. Déjalo primero.",
};
let pistaFija = null;
function pista(texto, aviso = false, ms = 0) { const p = $("pista"); p.textContent = texto; p.classList.toggle("aviso", aviso); pistaFija = ms ? performance.now() + ms : null; }
const M = crearMano({
  camara, lienzo: renderer.domElement, controles, escena, contenedor: $("escena"), camaraKit: CAM, alternativos: $("mandos"),
  tacto: TACTO,
  objetos: [{ id: "capsula", nodo: capsula, base: tazon }, { id: "tubo", nodo: tubo, base: cuerpo }, { id: "pesa", nodo: pesa }],
  fijos: () => [COLLARIN],
  alTomarControl: (c) => { E.controles.push(["toma", c.id]); pista("Desliza de lado para girar el collarín."); },
  alMoverControl: (c, d) => { E.aire = Math.min(1, Math.max(0, E.aire + d.dx / 120)); escena.getObjectByName("collarin").rotation.y = E.aire * Math.PI; },
  alSoltarControl: (c, m) => { E.controles.push(["suelta", c.id, m]); pista(m === "alejado" ? "Soltaste el collarín: el dedo se alejó." : "Toca la cápsula o el tubo para tomarlo."); },
  // choques: lo fijo declara su forma como dato, en tacto.json («fijos»). La gradilla no: el tubo se guarda DENTRO de ella
  mesa: { y: 0, acepta: (o) => o.id === "pesa" || (o.id === "capsula" && !caliente("capsula")) }, limites: { x: MESA.x, z: MESA.z, yMax: 0.34 },
  superficies: () => [{ id: "mechero", x: 0, y: BOCA, z: 0, radio: 0.014, acepta: () => false }, { id: "base_mechero", x: 0, y: 0.016, z: 0, radio: 0.042, acepta: () => false },
    { ...AZULEJO, acepta: (o) => o.id !== "tubo", centra: false }, { ...GRADILLA, acepta: (o) => o.id === "tubo" }],
  zonas: () => [{ id: "flama", x: 0, y: FLAMA_Y, z: 0, radio: 0.024, tol: 0.016, cerca: 0.021 },   // cerca: sin caer en «muy abajo»
    { id: "azulejo", x: AZULEJO.x, y: AZULEJO.y, z: AZULEJO.z, radio: 0.045, tol: 0.012, acepta: (o) => o.id === "capsula" && E.calor.capsula > 0 },
    { id: "gradilla", x: GRADILLA.x, y: GRADILLA.y, z: GRADILLA.z, radio: GRADILLA.radio, tol: 0.012, acepta: (o) => o.id === "tubo" && E.calor.tubo > 0 }],
  plano: () => FLAMA_Y,
  condicion: (o, e) => (e.alineada === "flama" && o.y < FLAMA_Y - 0.022 ? "muy_abajo" : null),
  alTomar: (o) => { if (o.id === "capsula") pinzas.visible = true; pista(o.id === "pesa" ? "Pesa 1 kg: tarda en arrancar y en frenar. Compárala con la cápsula." : "Un dedo lo mueve. Dos dedos mueven la cámara. La flecha junto al objeto lo sube y lo baja."); },
  alPoner: (o, s) => {
    if (o.id === "capsula") pinzas.visible = false;
    E.puestas.push([o.id, s?.id ?? "mesa"]);
    if (o.id !== "pesa" && caliente(o.id) && s?.id === (o.id === "capsula" ? "azulejo" : "gradilla")) { E.hecha[o.id] = true; pista(`Listo: ${NOMBRE[o.id]} quedó en su lugar.`, false, 2500); }
    else pista(`Dejaste ${NOMBRE[o.id]}.`, false, 1500);
    tareas();
  },
  alSoltar: (o) => { if (o.id === "capsula") pinzas.visible = false; },
  alCaer: (o, d) => {
    // lo soltado se queda donde cae (decisión 3 de Gato): nada se repone ni regresa solo. El golpe se mide con la
    // rapidez de contacto y la tabla de materiales; aquí solo se cuenta y se avisa
    E.caidas++; E.golpes.push([o.id, +d.rapidez.toFixed(3)]);
    const mt = MATERIALES[TACTO.objetos[o.id].material];
    if (mt.golpe_aviso_m_s !== null && d.rapidez >= mt.golpe_aviso_m_s) { E.rotas++; pista(`Se cayó ${NOMBRE[o.id]} y se golpeó. Se queda donde cayó: recógela.`, true, 3000); }
    else if (!d.valida) { pista(TEXTO.aqui_no(o.id), true, 2500); }
    else pista(`Se cayó ${NOMBRE[o.id]}. Se queda donde cayó.`, false, 2000);
    tareas();
  },
  alAvisar: (o, m) => { E.avisos.push(m); pista(TEXTO[m] || m, true); },
  alCorregir: () => pista("Bien, corregido."),
  alNegar: (o, m) => { E.avisos.push(m); pista(typeof TEXTO[m] === "function" ? TEXTO[m](o.id) : TEXTO[m] || m, true, 2500); },
  alEntrar: (o, z) => { if (z.id === "flama") pista("Ahí: el aro brilla. Sostenlo unos segundos."); },
});
// «Empezar de nuevo» es lo único que acomoda todo de golpe (decisión 2 de Gato): por eso lleva su motivo
function reponer(id) { const n = NODOS[id]; n.position.set(...INICIO[id]); n.rotation.set(0, 0, 0); n.updateMatrixWorld(true); M.sincronizar(id, { motivo: "reinicio" }); }
for (const id of Object.keys(NODOS)) M.sincronizar(id, { motivo: "reinicio" });      // cada cosa, apoyada en su casa
function tareas() {
  for (const id of ["capsula", "tubo"]) { const li = $(`t-${id}`); li.classList.toggle("hecha", E.hecha[id]); li.classList.toggle("medio", !E.hecha[id] && caliente(id)); }
}
function textoQuieto() {
  const m = M.nucleo.mano;
  if (!m) return E.hecha.capsula && E.hecha.tubo ? "Terminaste las dos. Puedes repetirlas." : "Toca la cápsula o el tubo para tomarlo.";
  if (m.id === "pesa") return m.aviso ? TEXTO[m.aviso] || m.aviso : "Pesa 1 kg: muévela y siente cómo tarda. Bájala con la flecha para dejarla.";
  if (m.aviso) return TEXTO[m.aviso] || m.aviso;
  if (m.zona === "flama") return caliente(m.id) ? `Ya está caliente. Llévalo ${m.id === "capsula" ? "al azulejo" : "a la gradilla"} y bájalo con la flecha.` : `Calentando: ${Math.ceil((1 - E.calor[m.id]) * 4)} s`;
  if (m.alineada === "flama") return "Está sobre la flama. Afina la altura con la flecha hasta que el aro brille.";
  if (m.alineada) return "Está encima. Bájalo con la flecha hasta que toque.";
  return caliente(m.id) ? `Llévalo ${m.id === "capsula" ? "al azulejo" : "a la gradilla"}. Para soltarlo en el aire: doble toque sobre él o «Soltar».` : "Llévalo a la flama: sigue la sombra y la línea. Un dedo lo mueve, dos mueven la cámara.";
}

// ---------------------------------------------------------------- cuadro
let tAnt = 0;
function cuadro(t) {
  requestAnimationFrame(cuadro);
  const dt = Math.min(100, t - (tAnt || t)) / 1000; tAnt = t;
  CAM.revisar(t); controles.update();
  M.cuadro(dt);
  const m = M.nucleo.mano;
  if (m?.zona === "flama" && m.id !== "pesa" && !m.aviso && E.calor[m.id] < 1) { E.calor[m.id] = Math.min(1, E.calor[m.id] + dt / 4); if (caliente(m.id)) tareas(); }
  brasa.material.opacity = 0.55 * E.calor.capsula; agua.material.color.setHex(E.calor.tubo >= 1 ? 0xe88a6e : 0x6eb2e8);
  if (!pistaFija || t > pistaFija) { const tx = textoQuieto(), p = $("pista"); pistaFija = null; if (p.textContent !== tx) { p.textContent = tx; } p.classList.toggle("aviso", !!m?.aviso); }
  const est = m ? `En la mano: ${NOMBRE[m.id]}` : "Mano libre"; if ($("estado").textContent !== est) $("estado").textContent = est;
  uTiempo.value = t / 1000; camara.updateMatrixWorld();
  uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
  renderer.render(escena, camara);
  cuadros++;
}
let cuadros = 0;
requestAnimationFrame(cuadro);

window.__maitl = {
  M, E, CAM, listo: () => cuadros > 3, cuadros: () => cuadros,
  cam: () => [...camara.position.toArray(), ...controles.target.toArray()].map((v) => +v.toFixed(5)),
  ponerCam: (v) => { movida = typeof v !== "string"; ponerCamara(v); return true; },
  giro: (id) => NODOS[id].rotation.z, tacto: TACTO, revisar: () => M.nucleo.revisar(), teletransportes: () => M.nucleo.teletransportes,
  pantallaDe: (p) => M.pantallaDe(p), zona: (id) => ({ flama: [0, FLAMA_Y, 0], azulejo: [AZULEJO.x, AZULEJO.y, AZULEJO.z], gradilla: [GRADILLA.x, GRADILLA.y, GRADILLA.z] })[id],
  // el control fijo y cuánto mide en pantalla (su radio llevado al lado derecho de la cámara)
  fijo: () => { const c = M.pantallaDe([COLLARIN.x, COLLARIN.y, COLLARIN.z]), d = new THREE.Vector3().setFromMatrixColumn(camara.matrixWorld, 0).multiplyScalar(COLLARIN.radio), b = M.pantallaDe([COLLARIN.x + d.x, COLLARIN.y + d.y, COLLARIN.z + d.z]); return { ...COLLARIN, px: c, r: Math.hypot(b.x - c.x, b.y - c.y) }; },
  reiniciar() { M.cancelar(); E.aire = 0; E.controles.length = 0; escena.getObjectByName("collarin").rotation.y = 0; for (const id of ["capsula", "tubo"]) { E.calor[id] = 0; E.hecha[id] = false; } for (const id of Object.keys(NODOS)) reponer(id); E.golpes.length = 0; E.avisos.length = 0; E.puestas.length = 0; E.rotas = 0; E.caidas = 0; pinzas.visible = false; tareas(); return true; },
};
