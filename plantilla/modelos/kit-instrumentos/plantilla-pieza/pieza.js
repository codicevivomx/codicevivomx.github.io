// __NOMBRE__ · pieza mínima conectada a los seis motores. La escribió «npm run pieza:nueva -- __ID__»; la receta de cada
// motor está en docs/receta-conectar-pieza.md. ES UN EJEMPLO PARA CAMBIAR: la perilla y el dinamómetro están para que
// todo abra conectado desde el primer día.
//
// La regla: la pieza DECLARA datos y dice qué hizo la mano; el motor decide qué pasa, cómo se ve, cómo suena y qué se guarda.
//   Tlahcuilo  dibuja el modelo en tres niveles        niveles.json
//   Maitl      siente la perilla                       tacto.json
//   Ollin      dice qué pasa (aquí: un dinamómetro)    la mesa, abajo: M.dinamometro(...)
//   Caquiztli  suena                                   kit/sonidos/eventos.js («__ID__/…»)
//   Tlamatini  misterio y predicción dentro de Guíame  "guia" y "tlamatini" en __ID__.json
//   Amatl      el cuaderno y la colección              "coleccion" en __ID__.json
// El estado vive en E y lo cambia UN solo lugar: alCambiar de Maitl. Lo que marca el aparato solo se LEE de Ollin (M.ver).
// Aquí no va ningún número del fenómeno, ningún nombre de .glb o de audio, ningún reloj que decida cuándo pasa algo y
// ningún «if» por nivel de dibujo. Ganchos para la prueba: window.__pieza.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { instalarAvisos, proteger, reportar } from "../kit/aviso-error.js";
import { crearAjustes } from "../kit/ajustes-pantalla.js";
import { crearCalidad } from "../kit/calidad.js";
import { uSolVista } from "../kit/npr.js";
import { crearTlahcuilo } from "../kit/tlahcuilo.js";
import { leerTacto } from "../kit/tacto.js";
import { crearControles, limitarVibracion, VIBRA } from "../kit/maitl-controles.js";
import { vibrar } from "../kit/sonido.js";
import { crearMundo } from "../kit/ollin/nucleo.js";
import { mecanica } from "../kit/ollin/mecanica.js";
import calibracion from "../kit/ollin/datos/calibracion-mecanica.json" with { type: "json" };
import { crearSonido } from "../kit/caquiztli.js";
import { compilar } from "../kit/condicion.js";
import { leerDatos } from "../kit/datos.js";
import { crearGuiame, crearTlamatini } from "../kit/guiame.js";
import { crearCuaderno } from "../kit/cuaderno.js";
import manifiesto from "./niveles.json" with { type: "json" };
import datosTacto from "./tacto.json" with { type: "json" };
import DATOS from "./__ID__.json" with { type: "json" };

instalarAvisos("__ID__");                          // blindaje (docs/lecciones.md, regla 5): lo que truene se ve en pantalla
const $ = (id) => /** @type {any} */ (document.getElementById(id));
const CONTROL = "perilla_N", MUNDO = "dinamometro";
const L = leerDatos(DATOS), TACTO = leerTacto(datosTacto);
const E = { ...L.inicial };                        // el estado de la práctica: nunca se guarda en el modelo
const RANGO = TACTO.controles[CONTROL].max - TACTO.controles[CONTROL].min;
const lienzo = $("lienzo");
let sucio = true;                                  // hay que volver a dibujar
let pasoMano = -1;                                 // el paso de Ollin en que la mano movió algo por última vez
/** @type {{ id: number, x: number } | null} */ let dedo = null;
/** @type {any} */ let TLA = null;
/** @type {any} */ let G = null;

// ---------------------------------------------------------------- 1 · Tlahcuilo: el dibujo
const CAL = crearCalidad({ alCambiar: (_p, Q) => { renderer.setPixelRatio(Q.dpr()); medir(); TLA?.alCambiarCalidad(Q.nivel, Q.historia.at(-1)?.razon || "calidad"); } });
const renderer = new THREE.WebGLRenderer({ antialias: CAL.p.antialias, alpha: true });
renderer.setPixelRatio(CAL.dpr()); renderer.setClearColor(0x000000, 0);
const escena = new THREE.Scene(), camara = new THREE.PerspectiveCamera(30, 1, 0.005, 10);
const SOL = new THREE.Vector3(-0.5, 0.78, 0.55).normalize();          // como el laboratorio: arriba, adelante e izquierda
// shortcut: cámara fija, sin órbita ni zoom; cuando la pieza lo pida, usa crearCamara de kit/camara.js (revisar:duenos, C1)
// la pose de la cámara se escribe solo aquí (revisar:duenos, C2)
function ponerCamara() {
  camara.position.fromArray(DATOS.modelo.camara.desde); camara.lookAt(new THREE.Vector3().fromArray(DATOS.modelo.camara.mira)); camara.updateMatrixWorld();
}
ponerCamara();
lienzo.appendChild(renderer.domElement);
TLA = crearTlahcuilo({
  manifiesto, renderer, escena, camara, calidad: CAL, pedirCuadro: () => { sucio = true; },
  // los paquetes reales de Blender vienen comprimidos con meshopt: por eso el decodificador, aunque los de ejemplo no lo usen
  leer: (datos) => new Promise((ok, mal) => new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parse(datos, "", (g) => ok(g.scene), mal)),
  ocupado: () => !!dedo,                                               // no cambia de nivel con un dedo abajo
  cuerpoDe: (o) => { for (; o; o = o.parent) if (TLA.nodos[o.name] === o) return o; return null; },   // cada nodo del esqueleto se mueve aparte
  alCambiar() { marcarNivel(); sucio = true; },                        // el estado está en E: el cuadro siguiente lo aplica al modelo nuevo
});
const PERILLA = TLA.nodos[DATOS.modelo.nodo_control];                  // por nombre del esqueleto, nunca por índice
const NOMBRES = { ligera: "Ligera", alta: "Alta", deluxe: "Deluxe" };
function marcarNivel() {
  for (const b of /** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll("#nivel-sel button"))) {
    b.setAttribute("aria-pressed", String(b.dataset.nivel === TLA.eleccion));
    b.classList.toggle("en-uso", b.dataset.nivel === TLA.nivel);
  }
  $("nivel-estado").textContent = TLA.esperando ? `Cargando ${NOMBRES[TLA.esperando].toLowerCase()}…` : NOMBRES[TLA.nivel] || "";
}
function medir() {
  const w = lienzo.clientWidth, h = lienzo.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false); camara.aspect = w / h; camara.updateProjectionMatrix(); sucio = true;
}

// ---------------------------------------------------------------- 2 · Maitl: la mano y el control
const vibra = limitarVibracion(vibrar);
const CT = crearControles(TACTO.controles, {
  alCambiar(id, v) {                                                   // EL ÚNICO lugar donde cambia el estado
    const antes = E[id]; E[id] = v;
    M.dinamometro(MUNDO, { jalon_N: E[CONTROL] });                     // se le dice a Ollin qué hizo la mano, y nada más
    pasoMano = M.paso;
    S.mueve("perilla.gira", v - antes, RANGO);
    sucio = true;
  },
  alTope() { S.suena("perilla.tope"); vibra(VIBRA.tope); },            // UN aviso por llegada: lo cuenta Maitl
});
// el gesto: arrastrar de lado sobre el dibujo gira la perilla (todo el ancho = todo el recorrido)
// shortcut: un solo control, así que no se pregunta qué se tocó; con dos o más, rayo contra las mallas y cuerpoDe
lienzo.addEventListener("pointerdown", proteger((/** @type {PointerEvent} */ e) => {
  if (dedo) return;
  dedo = { id: e.pointerId, x: e.clientX }; try { lienzo.setPointerCapture(e.pointerId); } catch { /* sin captura: igual sirve */ }
  CT.tomar(CONTROL);
}, "tomar la perilla"));
lienzo.addEventListener("pointermove", proteger((/** @type {PointerEvent} */ e) => {
  if (dedo?.id !== e.pointerId) return;
  CT.empujar(CONTROL, (e.clientX - dedo.x) / (lienzo.clientWidth || 1) * RANGO); dedo.x = e.clientX;
}, "girar la perilla"));
const soltar = () => { if (dedo) { dedo = null; CT.soltar(CONTROL); } };
for (const t of ["pointerup", "pointercancel"]) lienzo.addEventListener(t, proteger((/** @type {any} */ e) => { if (dedo?.id === e.pointerId) soltar(); }, "soltar la perilla"));
addEventListener("blur", soltar);                                      // un «pointerup» que no llega no deja el dedo pegado
// «Controles alternativos» y reinicio mueven EL MISMO valor, por el mismo camino
const PASO = RANGO / DATOS.modelo.pasos_alternativos;

// ---------------------------------------------------------------- 3 · Ollin: lo que pasa
// La mesa: un dinamómetro. La calibración de mecánica es DE PRUEBA (kit/ollin/datos/calibracion-mecanica.json).
const M = crearMundo({ modulos: [mecanica], calibracion, semilla: 1 });
M.dinamometro(MUNDO, {});
M.cuando("ollin_falla", (/** @type {any} */ e) => { reportar(new Error(`«${e.id || "un módulo"}» dejó de simularse`), "Ollin"); });
/** el estado que ven Guíame, Tlamatini y la colección: E + lo que Ollin dice + lo que Maitl dice */
function estado() {
  // «quieto» solo vale cuando Ollin ya dio un paso con lo último que hizo la mano: hasta entonces M.ver trae el de antes
  const v = M.ver(MUNDO);
  return { ...E, lectura_N: v.lectura_N, quieto: v.quieto && M.paso > pasoMano, en_tope: CT.estado(CONTROL).tope > 0 };
}

// ---------------------------------------------------------------- 4 · Caquiztli: el sonido
const S = crearSonido({ pieza: "__ID__", paso: () => (G?.G.activa ? L.guiame[G.G.paso]?.titulo ?? "¡Listo!" : null) });

// ---------------------------------------------------------------- 5 y 6 · Tlamatini (con Guíame) y Amatl
const decir = (/** @type {string} */ t) => { $("aviso").textContent = t; };
const A = crearAjustes({ boton: $("barra") });
const C = crearCuaderno({ pieza: "__ID__", nombre: DATOS.nombre, boton: $("barra"), aviso: decir, coleccion: DATOS.coleccion });
// cada descubrimiento dice en los datos cuándo se encuentra («cuando», contra el estado)
const HALLAZGOS = DATOS.coleccion.map((/** @type {any} */ h) => ({ id: h.id, f: compilar(h.cuando), visto: false }));
const newtons = (/** @type {number} */ x) => `${(Math.round(x * 100) / 100 + 0).toFixed(2)} N`;      // «+ 0»: nunca «-0.00»
const T = crearTlamatini(L.datos.tlamatini, { derivar: L.derivar, cambio: () => cambio(true),
  alGuardar: (/** @type {any} */ r) => C.guardar({ tipo: "medicion", titulo: r.pregunta, datos: [["Predijiste", r.predijiste], ["Pasó", r.paso ?? "no se alcanzó a ver"]] }) });
L.guiame = T.conPasos(L.guiame);                                       // con predicciones los pasos cambian de número: usa su id
G = crearGuiame({ pasos: L.guiame, sesion: null, listo: "Resolviste el misterio: quieto, el resorte jala igual que tú.", arranque: L.inicial,
  aplicar: (/** @type {any} */ a) => { CT.poner(CONTROL, a[CONTROL], { motivo: "reinicio" }); } });
G.llenarLista();

let firma = "";
/** algo pudo cambiar: se vuelve a leer el estado y se le avisa a quien lo mira (solo si de verdad cambió) */
function cambio(forzar = false) {
  const s = estado(), f = `${s[CONTROL]}|${newtons(s.lectura_N)}|${s.quieto}|${s.en_tope}`;
  if (!forzar && f === firma) return;
  firma = f;
  $("lectura").textContent = `Ollin marca ${newtons(s.lectura_N)}${s.quieto ? "" : " · el indicador oscila"} · calibración de prueba`;
  G.evaluar(s);
  for (const h of HALLAZGOS) if (!h.visto && h.f?.(s)) { h.visto = true; C.hallazgo(h.id, { datos: [["Marcó", newtons(s.lectura_N)]] }); }
}
function guiar(/** @type {boolean} */ v) { $("pasos").hidden = !v; $("b-guia").setAttribute("aria-pressed", String(v)); G.reiniciar(v); cambio(true); }
const misterio = () => T.misterio({ alInvestigar: () => guiar(true) });

const BOTONES = {
  "b-menos": () => { CT.poner(CONTROL, CT.valor(CONTROL) - PASO); },
  "b-mas": () => { CT.poner(CONTROL, CT.valor(CONTROL) + PASO); },
  "b-reiniciar": () => { CT.poner(CONTROL, L.inicial[CONTROL], { motivo: "reinicio" }); if (G.G.activa) G.reiniciar(true); decir("De nuevo, con la perilla suelta."); cambio(true); },
  "b-misterio": misterio,
  "b-guia": () => guiar(!G.G.activa),
  "b-anotar": () => C.guardar({ tipo: "medicion", titulo: "Lo que marca el dinamómetro", datos: [["Marca", newtons(estado().lectura_N)]] }),
};
for (const [id, f] of Object.entries(BOTONES)) $(id).addEventListener("click", proteger(f, id));
$("nivel-sel").addEventListener("click", proteger((/** @type {any} */ e) => {
  const b = e.target.closest("button[data-nivel]");
  if (b) { TLA.elegir(b.dataset.nivel).then(marcarNivel, marcarNivel); marcarNivel(); }
}, "elegir el nivel"));
new ResizeObserver(proteger(medir, "medir")).observe(lienzo);

// ---------------------------------------------------------------- el ciclo: el tiempo solo se le pasa a los motores
let antes = 0;
const cuadro = proteger((/** @type {number} */ t) => {
  const ms = antes ? t - antes : 0; antes = t;
  CT.paso(ms / 1000);
  M.cuadro(ms);
  cambio();
  if (TLA.cuadro(t)) { sucio = true; if (!TLA.cambiando) marcarNivel(); }
  if (!sucio) return;
  sucio = false;
  PERILLA.rotation.y = -(E[CONTROL] / RANGO) * DATOS.modelo.vuelta_grados * Math.PI / 180;      // el estado, al esqueleto
  uSolVista.value.copy(SOL).transformDirection(camara.matrixWorldInverse);
  TLA.dibujar();
  CAL.cuadro(t);
}, "dibujar");
const ciclo = (/** @type {number} */ t) => { requestAnimationFrame(ciclo); cuadro(t); };

/** @type {any} */ (window).__pieza = { estado, M, CT, TLA, S, G, T, C, A, L, CAL, tacto: TACTO };
medir();
TLA.empezar().then(() => { $("cargando").hidden = true; marcarNivel(); cambio(true); requestAnimationFrame(ciclo); misterio(); },
  (/** @type {any} */ err) => { $("cargando").hidden = true; reportar(err, "cargar el modelo"); });
