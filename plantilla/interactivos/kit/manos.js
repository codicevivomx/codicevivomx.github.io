// Kit · la mano que se ve (de C hasta el 24 dic; en el kit desde la etapa 4 de Maitl: el archivo es de A y el estilo, de C).
// OTRO MODELO U OTRO ASPECTO, sin tocar las piezas: kit/datos/manos.json (formato en docs/manos.md). «elegida» manda en todas;
// ?mano=<id> la prueba en una sola visita. aspecto: "holograma" (los ESTILOS de abajo) o "propio" (los materiales del .glb).
// Si el modelo elegido no carga, sale la de siempre.
// Con Maitl:  const seguir = seguirMaitl(MANO, M, camara);  y seguir() en cada cuadro: toma de M.puntoMano() el lugar y la postura.
//
// La mano holograma (carril C, 15 dic; prototipo en el mechero y la piseta de la separación). Una mano 3D casi
// transparente: solo los bordes brillan en azul (fresnel), con líneas tenues de escáner que bajan. Al aparecer se dibuja
// de la muñeca a las puntas (0.25 s); al soltar se deshace en partículas azules que suben y se apagan. Acompaña al
// gesto del alumno (no lo hace por él): la página la pone en la pieza que se está moviendo y le dice qué tan bien va.
//
// Modelo: plantilla/modelos/manos/fuentes/mano.py → manos/mano.glb (25 KB): una mano con 7 poses (shape keys: pellizcar, recorrer, girar, apretar y, por objeto, aros de las pinzas de crisol, mango de la pinza de madera y cerillo)
// y, por pose, el punto de agarre (extras cv_<pose>, en el sistema de la mano: muñeca en el origen, dedos hacia +Y,
// palma hacia −Z, pulgar hacia +X). OJO: con esos ejes la malla es una mano IZQUIERDA (medido el 24 dic en mano.glb y mano2.glb). No se
// tocan las mallas: crearManos pone la derecha en espejo. Con el dorso a la vista y los dedos arriba, la derecha lleva el pulgar a la izquierda.
// Mano 2 (encargo «calidad de la mano»): modelos/manos/fuentes/mano2.py → manos/mano2.glb (74 KB, 6 500 vértices, uñas,
// nudillos y pliegues) con esqueleto de 16 huesos; sus poses van en los extras (poses.<pose>.<hueso> = giro en el sistema
// de la mano) y aquí se mezclan con los mismos pesos suavizados (transición suave). La página usa mano2.glb y, en calidad
// «ligera», la mano 1 (mano.glb, morphs). Holograma: borde fresnel sin pixelado, halo (la piel inflada 2.2 mm, de
// espaldas: brillo suave solo alrededor de la mano), interior degradado y escáner fino (≈1 px cada 6 mm, 6 mm/s).
// Visor de antes y después: manos/vista.html.
//
//   import { crearManos } from "../kit/manos.js";              // "../manos/manos.js" sigue sirviendo
//   const MANO = crearManos({ escena, renderer, cargador, url: "../manos/mano.glb", particulas: 120 });
//   MANO.cargar();                         // después del arranque (no pesa en el arranque); mostrar() también la carga
//   MANO.mostrar("pellizcar")              // aparece (o cambia de pose); peso 0…1 con MANO.pose(nombre, peso)
//   MANO.colocar(punto, quaternion)        // el punto de agarre de la pose queda en `punto` (mundo)
//   MANO.intensidad(0…1) · MANO.destello() (al lograrlo) · MANO.parpadeo() (algo se encontró)
//   MANO.orientar(camara, giro) → quaternion: llega de abajo a la derecha de la pantalla; giro (rad) la rota de frente
//   MANO.orientarDesde(camara, desde, giro) → quaternion: la muñeca hacia `desde` (mundo, del agarre a la muñeca) y el dorso
//                                          hacia quien mira; así la mano llega de un costado, nunca por encima de la flama (16 dic)
//   MANO.orientarEje(camara, eje, desde, dorso, lado) → quaternion: la mano acomodada a la pieza (posturas por objeto: aros, mango, cerillo)
//   MANO.peligro(ms) · la mano se pone roja `ms` (algo peligroso; el porqué lo dice el aviso de la página)
//   MANO.dedo(clientX, clientY | null)     // nunca tapa el punto donde está el dedo: ahí se vuelve transparente
//   MANO.hayQueVer([{ x, y, z, radio }], camara)      // la mano se hace transparente sola si tapa eso (kit/mano-clara.js); null la apaga.
//                                          // También una función, o una escala: { de: [x, y, z], a: [x, y, z], radio, lee: true }
//   MANO.abrir(0.01)                      // los dedos se abren 1 cm por lado sobre el eje de la postura (las pinzas que se abren). Solo con esqueleto
//   crearManos({ …, vestir })             // con aspecto "propio": vestir(malla, U) → el material de esa malla (la mano de los personajes, de C).
//                                          // En U: uVida, uAparece, uDedo, uHueco, uRojo y uClara (0 sólida · 1 transparente, ya suavizado)
//   MANO.soltar()                          // se deshace en partículas
//   MANO.demo({ pose, ms, cuadro(k) })     // la mano hace sola la acción una vez (Guíame); cuadro(k) la coloca, k 0…1
//   MANO.paso(dt) en el ciclo → true si hay que dibujar · MANO.encendida / MANO.encender(v) (interruptor de «Calidad»)
//   crearManos({ …, lado: "izq" })        // la mano izquierda (la malla tal cual). Sin lado es la derecha: la misma malla en espejo
//   MANO.ponerEstilo("suave" | "cristal" | "holograma") (se guarda con kit/ajustes.js, estiloMano; con «Preparar para proyector» la mano no sale)
//
// Ronda 2 (Gato, en su cel): la mano sigue al dedo con posición y giro suavizados (≈ 40 ms, colocar() da la meta);
// mide 19 cm como una mano adulta (el modelo ya está en metros: escala 1); el destello es un pulso lento, no un flash.
//
// Lo que nunca hace: tapar el dedo, cambiar el estado de la pieza, usar la fuerza del toque.
import * as THREE from "three";
import { leer, poner, alCambiar, manoVisible } from "./ajustes.js";   // estilo y «Preparar para proyector» del aparato (17 dic)
import CATALOGO from "./datos/manos.json" with { type: "json" };
import { crearClaridad, tapado } from "./mano-clara.js";

const MODELOS = /** @type {Record<string, any>} */ ({ ...CATALOGO.modelos }), BASE = CATALOGO.elegida;
/** Agrega un modelo de mano por código (una página de prueba). @param {string} id @param {any} datos como en kit/datos/manos.json */
export function registrarMano(id, datos) { MODELOS[id] = datos; }
/** La mano que toca usar: ?mano=<id> o la elegida del catálogo */
export function manoElegida() { let q = null; try { q = new URLSearchParams(location.search).get("mano"); } catch { /* sin página */ } return q && MODELOS[q] ? q : BASE; }
const rutaDe = (u, calidad) => { const r = typeof u === "string" ? u : u[calidad] || u.alta || Object.values(u)[0]; return /^(https?:|blob:|data:|\/)/.test(r) ? r : new URL(`../${r}`, import.meta.url).href; };

const CLAVE = "cv-manos";            // localStorage: "0" apagada
const leerEstilo = () => { const e = leer("estiloMano"); return ESTILOS[e] ? e : "holograma"; };   // ajustes.js sigue escribiendo cv-manos-estilo
// los tres estilos que Gato elige en «Controles alternativos → Calidad → Estilo de manos»
//   suave: blanco azulado muy claro, casi sin borde, brillo difuso, respira (opacidad sube y baja cada 3 s), sin escáner;
//          aparece y se va desvaneciéndose en 0.6 s (sin chispas)
//   cristal: vidrio esmerilado (mezcla normal, no aditiva) con borde fino, sin brillo fuerte; pocas chispas, lentas
//   holograma: el de la ronda 1 a la mitad de intensidad y con el escáner más lento
export const ESTILOS = {
  suave: { azul: "#cfe4ff", claro: "#ffffff", fresP: 0.9, fres: 0.35, base: 0.13, inter: 0, halo: 0.10, esc: 0, escV: 0, resp: 0.35, gan: 0.9, aditiva: true, dibuja: false, desvanece: 0.6, chispas: 0, chispasV: 1, chispasVida: 0.9 },
  cristal: { azul: "#dbe7ef", claro: "#ffffff", fresP: 5, fres: 0.55, base: 0.2, inter: 0, halo: 0, esc: 0, escV: 0, resp: 0, gan: 0.85, aditiva: false, dibuja: false, desvanece: 0.3, chispas: 12, chispasV: 0.35, chispasVida: 1.6 },
  // rediseño (propuestas para que Gato elija en manos/variantes.html): solo borde fresnel, sin pliegues (liso: el borde
  // se calcula con normales alisadas; solido: no se transparentan los dedos de atrás), se desvanecen antes de la muñeca
  // (muneca: de dónde a dónde, en metros desde la muñeca) y la intensidad depende de la cercanía (kmin: lo que queda lejos)
  contorno: { azul: "#1b78e6", claro: "#7fc0ff", fresP: 2.4, fres: 1.9, base: 0, inter: 0, halo: 0, esc: 0, escV: 0, resp: 0, gan: 1, aditiva: false, dibuja: false, desvanece: 0.3, chispas: 0, chispasV: 1, chispasVida: 0.9, liso: 1, solido: true, muneca: [0.0, 0.07], kmin: 0.12 },
  bruma: { azul: "#6fb2ff", claro: "#d9ecff", fresP: 1.2, fres: 0.85, base: 0.1, inter: 0, halo: 0.3, esc: 0, escV: 0, resp: 0, gan: 1, aditiva: false, dibuja: false, desvanece: 0.45, chispas: 0, chispasV: 1, chispasVida: 0.9, liso: 1, solido: true, muneca: [0.01, 0.1], kmin: 0.15 },
  vidrio: { azul: "#23408e", claro: "#9db8ff", fresP: 1.8, fres: 1.3, base: 0.09, inter: 0, halo: 0, esc: 0, escV: 0, resp: 0, gan: 1, aditiva: false, dibuja: false, desvanece: 0.3, chispas: 0, chispasV: 1, chispasVida: 0.9, liso: 1, solido: true, muneca: [0.0, 0.08], kmin: 0.18 },
  holograma: { azul: "#3fb6ff", claro: "#d6f3ff", fresP: 3, fres: 1.5, base: 0.02, inter: 0.12, halo: 0.25, esc: 0.9, escV: 6, resp: 0, gan: 0.5, aditiva: true, dibuja: true, desvanece: 0.25, chispas: 1, chispasV: 1, chispasVida: 0.9 },
};
const leerEncendida = () => { try { if (/[?&]manos=0\b/.test(location.search)) return false; return localStorage.getItem(CLAVE) !== "0"; } catch { return true; } };

const VERT = /* glsl */`
#include <common>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
varying vec3 vN; varying vec3 vPV; varying vec3 vLoc;
void main() {
  #include <beginnormal_vertex>
  #ifdef LISO
  objectNormal = normalize(mix(objectNormal, normalS, uLiso));   // sin pliegues: el borde sale de la forma grande
  #endif
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  vLoc = (uMano * vec4(transformed, 1.0)).xyz;
  vN = normalize(normalMatrix * objectNormal);
  vec4 mv = modelViewMatrix * vec4(transformed, 1.0);
  #ifdef HALO
  mv.xyz += vN * 0.0022;   // el halo: la piel inflada 2.2 mm (en metros del mundo)
  #endif
  vPV = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`.replace("#include <common>", "#include <common>\nuniform mat4 uMano;\n#ifdef LISO\nattribute vec3 normalS; uniform float uLiso;\n#endif");
const FRAG = /* glsl */`
uniform float uT, uInt, uAparece, uDestello, uVida, uParpadeo, uHueco, uFresP, uFres, uBase, uInter, uHalo, uEsc, uEscV, uResp, uGan, uKmin, uClara;
uniform vec2 uDedo, uMun; uniform vec3 uAzul, uClaro;
varying vec3 vN; varying vec3 vPV; varying vec3 vLoc;
void main() {
  float ndv = abs(dot(normalize(vN), normalize(-vPV)));
  #ifdef SIMPLE
  // mano 1 (calidad ligera): el shader de la ronda 2, más barato (sin interior, sin antialias del borde, escáner con seno)
  float f = pow(1.0 - ndv, uFresP), aa = 1.0, inter = 0.0;
  float esc = uEsc * smoothstep(0.9, 1.0, 0.5 + 0.5 * sin(vLoc.y * 260.0 + uT * uEscV * 0.25));
  #else
  float f = pow(1.0 - ndv, uFresP);
  // escáner: líneas finas (≈1 px, con antialias) cada 6 mm que bajan a uEscV mm/s; se apagan si quedarían más juntas que los pixeles
  float yl = vLoc.y * 160.0 + uT * uEscV * 0.16, ph = fract(yl), lw = max(fwidth(yl), 1e-4);
  float esc = uEsc * (1.0 - smoothstep(0.0, lw * 1.2, min(ph, 1.0 - ph))) * (1.0 - smoothstep(0.15, 0.4, lw));
  // borde sin pixelado: el último pixel de la silueta se desvanece (ancho según la densidad de pixeles, por fwidth)
  float aa = smoothstep(0.0, 0.06, ndv);   // (fwidth(ndv) apagaba los pliegues interiores)
  // interior: transparencia degradada (más hacia los bordes de cada dedo y hacia las puntas) que deja ver la forma
  float inter = uInter * (0.35 + 0.65 * smoothstep(-0.02, 0.17, vLoc.y)) * (0.25 + 0.75 * pow(1.0 - ndv, 0.7));
  #endif
  float resp = 1.0 - uResp * (0.5 + 0.5 * sin(uT * 2.0944));                            // respira: un ciclo cada 3 s
  float frente = uAparece * 0.30 - 0.07;                                              // se dibuja de la muñeca a las puntas
  float dib = smoothstep(frente, frente - 0.015, vLoc.y);
  float borde = smoothstep(0.012, 0.0, abs(vLoc.y - frente)) * (1.0 - step(0.999, uAparece));
  float k = (uKmin + (1.0 - uKmin) * uInt + uDestello) * mix(1.0, 0.25 + 0.75 * step(0.5, fract(uT * 14.0)), uParpadeo);
  #ifdef HALO
  float a = uHalo * pow(ndv, 2.5) * k * dib * uVida * uGan * resp;                      // brillo suave alrededor (cara de atrás de la cáscara)
  #else
  float a = (uBase + inter + uFres * f + 0.22 * esc + borde) * k * dib * uVida * uGan * resp * aa;
  #endif
  if (uMun.y > uMun.x) a *= smoothstep(uMun.x, uMun.y, vLoc.y + 0.07);            // se desvanece antes de la muñeca (la muñeca está en y = −0.07)
  a *= smoothstep(uHueco * 0.6, uHueco, distance(gl_FragCoord.xy, uDedo));         // nunca tapa el dedo
  a *= mix(1.0, 0.12 + 0.6 * smoothstep(0.55, 0.95, 1.0 - ndv), uClara);            // tapa lo que hay que ver: solo queda el contorno
  vec3 c = mix(uAzul, uClaro, clamp(f * 0.6 + uDestello + borde, 0.0, 1.0)) * (0.7 + 0.8 * uInt);
  gl_FragColor = vec4(min(c, vec3(1.0)), clamp(a, 0.0, 1.0));                         // aditiva: el alfa también suma (lienzo transparente)
}`;

export function crearManos({ escena, renderer, cargador, url, calidad = "alta", modelo = manoElegida(), particulas = 120, escala = 1, lado = "der", vestir = null } = /** @type {Record<string, any>} */ ({})) {
  // la de siempre usa el archivo que pide la página; otra mano, el de su ficha
  let D = MODELOS[modelo] || MODELOS.holograma, propio = D.aspecto === "propio";
  const urlDe = () => (D === MODELOS.holograma && url ? url : rutaDe(D.url, calidad));
  const U = {
    uT: { value: 0 }, uInt: { value: 0.5 }, uAparece: { value: 0 }, uDestello: { value: 0 }, uVida: { value: 1 }, uParpadeo: { value: 0 },
    uHueco: { value: 0 }, uFresP: { value: 2 }, uFres: { value: 0.9 }, uBase: { value: 0.03 }, uInter: { value: 0 }, uHalo: { value: 0 }, uEsc: { value: 1 }, uEscV: { value: 1.5 }, uResp: { value: 0 }, uGan: { value: 1 }, uKmin: { value: 0.45 }, uRojo: { value: 0 }, uClara: { value: 0 }, uLiso: { value: 0 }, uMun: { value: new THREE.Vector2(0, 0) }, uDedo: { value: new THREE.Vector2(-1e4, -1e4) }, uMano: { value: new THREE.Matrix4() },
    uAzul: { value: new THREE.Color("#3fb6ff") }, uClaro: { value: new THREE.Color("#d6f3ff") },
  };
  const mat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, side: THREE.FrontSide });
  const matH = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, side: THREE.BackSide, defines: { HALO: "" } });
  // «solido»: primero la mano escribe solo su profundidad; así el borde de un dedo no se ve a través de otro
  const matD = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: true, colorWrite: false, side: THREE.FrontSide });
  const raiz = new THREE.Group(); raiz.name = "mano_holograma"; raiz.visible = false; raiz.scale.set(lado === "izq" ? escala : -escala, escala, escala);   // la malla es una izquierda: la derecha va en espejo (three voltea las caras solo)
  const ESPEJO = lado === "izq" ? 1 : -1;                // lo que viene en el sistema de la malla y depende del lado (ejes de postura, el lado del pulgar) se refleja en x
  const M = { lista: false, visible: false, encendida: leerEncendida(), poseActual: null, modelo: () => Object.keys(MODELOS).find((k) => MODELOS[k] === D), cargar, mostrar, pose, colocar, intensidad,
    destello, parpadeo, dedo, hayQueVer, soltar, demo, cortarDemo, paso, encender, agarre, abrir, orientar, orientarDesde, orientarEje, peligro, raiz, enDemo: () => !!dem, estilo: leerEstilo(), ponerEstilo,
    puntoAgarre: () => (M.lista ? agarre().clone().multiply(raiz.scale).applyQuaternion(raiz.quaternion).add(raiz.position) : null),
    // para pruebas: lo que se ve de la mano; puntos(n): vértices de la piel en el mundo, en la pose actual (uno de cada n)
    puntos: (n = 25) => { if (!malla) return []; malla.updateMatrixWorld(true); const p = malla.geometry.attributes.position, l = [];
      for (let k = 0; k < p.count; k += n) l.push(malla.getVertexPosition(k, new THREE.Vector3()).applyMatrix4(malla.matrixWorld)); return l; },   // con huesos o con shape keys (18 dic: la mano 1 salía en su pose base)
    // para pruebas de las posturas: dónde quedó cada hueso (mano 2) y hacia dónde apuntan el pulgar, los dedos y el dorso
    huesos: () => ({ ...(esq ? Object.fromEntries(esq.huesos.map((h) => [h.nombre, h.b.getWorldPosition(new THREE.Vector3()).toArray().map((v) => +v.toFixed(4))])) : {}),
      ejes: [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((e) => new THREE.Vector3(...e).applyQuaternion(raiz.quaternion).toArray().map((v) => +v.toFixed(2))), eje: ejesPose[M.poseActual]?.toArray() }),
    estado: () => ({ lista: M.lista, visible: M.visible, encendida: M.encendida, pose: M.poseActual, peso: +(metas[M.poseActual] || 0).toFixed(2), fase, demo: !!dem, int: +U.uInt.value.toFixed(2),
      meta: metaInt, destello: +U.uDestello.value.toFixed(2), destellos, parpadeo: U.uParpadeo.value, chispas: chispas.visible, dedo: U.uDedo.value.toArray(), hueco: U.uHueco.value,
      pos: raiz.position.toArray(), estilo: M.estilo, lado, uVida: +U.uVida.value.toFixed(2), chispasN: nChispas,
      clara: +U.uClara.value.toFixed(2), tapa: +tapa.toFixed(2), largo: M.lista ? +largo().toFixed(3) : 0, peligro: tPeligro > 0, color: "#" + U.uAzul.value.getHexString() }) };
  let tPeligro = 0, ver = /** @type {any} */ (null), ojos = /** @type {any} */ (null), tapa = 0, lee = false, cadaT = 0; const claridad = crearClaridad();
  let malla = null, nodo = null, halo = null, fondo = null, esq = null, cargando = null, quiere = null, fase = "oculta", tFase = 0, metaInt = 0.5, tParpadeo = 0, dem = null, tDest = -1, pegar = true, nChispas = 0;
  const metaP = new THREE.Vector3(), metaQ = new THREE.Quaternion();
  // largo de la mano en el mundo (muñeca a la punta del medio): 19 cm en una mano adulta
  // (la malla viene cuantizada: se mide en el sistema de la mano, como el escáner, y se pasa a metros con la escala)
  const largo = () => {   // vértice por vértice en el sistema de la mano (la caja de una malla girada se infla)
    raiz.updateMatrixWorld(true); const m = new THREE.Matrix4().copy(raiz.matrixWorld).invert().multiply(malla.matrixWorld), p = malla.geometry.attributes.position, v = new THREE.Vector3();
    let y = 0; for (let k = 0; k < p.count; k++) y = Math.max(y, (malla.isSkinnedMesh ? malla.getVertexPosition(k, v) : v.fromBufferAttribute(p, k)).applyMatrix4(m).y);   // con esqueleto: en la pose actual
    return y * Math.abs(raiz.scale.y);
  };
  function ponerEstilo(nombre) {
    const e = ESTILOS[nombre] || ESTILOS.holograma; M.estilo = ESTILOS[nombre] ? nombre : "holograma";
    poner("estiloMano", M.estilo);
    U.uAzul.value.set(e.azul); U.uClaro.value.set(e.claro);
    U.uKmin.value = e.kmin ?? 0.45; U.uLiso.value = e.liso || 0; U.uMun.value.set(...(e.muneca || [0, 0]));
    if (fondo) fondo.visible = !!e.solido;
    for (const [u, k] of [["uFresP", "fresP"], ["uFres", "fres"], ["uBase", "base"], ["uInter", "inter"], ["uHalo", "halo"], ["uEsc", "esc"], ["uEscV", "escV"], ["uResp", "resp"], ["uGan", "gan"]]) U[u].value = e[k];
    mat.blending = matH.blending = e.aditiva ? THREE.AdditiveBlending : THREE.NormalBlending; mat.needsUpdate = matH.needsUpdate = true;
    if (halo) halo.visible = e.halo > 0;
    matP.color.set(e.aditiva ? "#7fd4ff" : "#eef6ff");
  }
  const agarres = {}, ejesPose = {}, pesos = {}, metas = {};

  function cargar() {
    if (cargando) return cargando;
    cargando = new Promise((ok) => { const otra = (err) => {
      if (D === MODELOS.holograma) { ok(false); return; }
      console.warn("manos: no cargó", M.modelo(), err || ""); D = MODELOS.holograma; propio = false; malla = nodo = null; cargador.load(urlDe(), lista, undefined, () => ok(false));      // sale la de siempre
    }, lista = (g) => {
      const suyas = []; g.scene.traverse((o) => { if (o.isMesh) { malla = o; suyas.push(o); } if (o.name === "mano") nodo = o; });
      if (!malla) { otra("sin malla"); return; }
      for (const [k, v] of Object.entries(D.puntos || {})) agarres[k] = new THREE.Vector3(...v);
      for (const [k, v] of Object.entries(D.ejes || {})) ejesPose[k] = new THREE.Vector3(...v);
      if (propio || D.escala || D.giro) {              // acomoda el modelo al sistema de la mano: muñeca en el origen, dedos a +Y, palma a −Z
        const s = new THREE.Group(); s.add(...g.scene.children.slice()); s.scale.setScalar(D.escala || 1); if (D.giro) s.rotation.set(...D.giro.map((x) => x * Math.PI / 180)); g.scene.add(s);
      }
      for (const [k, v] of Object.entries(nodo?.userData || {})) if (k.startsWith("cv_")) { const T = k.endsWith("_eje") ? ejesPose : agarres, n = k.slice(3).replace(/_eje$/, ""); if (!T[n]) T[n] = new THREE.Vector3(...v); }
      if (propio) for (const m of suyas) { const suyo = vestir ? vestir(m, U) : null; m.material = suyo || (Array.isArray(m.material) ? m.material.map(conVida) : conVida(m.material)); m.frustumCulled = false; m.renderOrder = 20; }
      else malla.material = mat; malla.frustumCulled = false; malla.renderOrder = 20;
      for (const n of Object.keys(malla.morphTargetDictionary || {})) { pesos[n] = 0; metas[n] = 0; }
      const poses = D.poses || nodo?.userData?.poses;
      if (malla.isSkinnedMesh && poses) esqueleto(g.scene, poses);
      else if (!propio) { mat.defines = { SIMPLE: "" }; mat.needsUpdate = true; }   // mano 1: shader barato
      if (propio) ponerLuz();
      raiz.add(g.scene); escena.add(raiz); escena.add(chispas);
      M.lista = true;
      if (quiere) { const q = quiere; quiere = null; mostrar(q.pose, q.peso); }
      ok(true);
    }; cargador.load(urlDe(), lista, undefined, otra); });
    return cargando;
  }
  // mano2 (esqueleto): cada pose da, por hueso, el giro q en el sistema de la mano (giro de la pose = q · giro de reposo);
  // aquí se mezclan con los mismos pesos suavizados que los morphs de la mano 1 → transición suave entre poses
  function esqueleto(escenaG, poses) {
    escenaG.updateMatrixWorld(true);   // todavía no cuelga de raiz: el mundo es el sistema de la mano
    const prof = (o) => { let d = 0; while (o.parent) { d++; o = o.parent; } return d; };
    /** @type {any[]} */ const huesos = [...malla.skeleton.bones].sort((a, b) => prof(a) - prof(b)).map((b) => ({ b, nombre: b.name, reposo: b.getWorldQuaternion(new THREE.Quaternion()),
      padreW: b.parent.getWorldQuaternion(new THREE.Quaternion()), w: new THREE.Quaternion(), padre: null }));
    for (const h of huesos) h.padre = huesos.find((o) => o.b === h.b.parent) || null;
    // para abrir(): de cada dedo, su raíz, hacia dónde apunta cada hueso (en el sistema del hueso) y su largo en metros
    const pos = (/** @type {any} */ o) => o.getWorldPosition(new THREE.Vector3());
    for (const h of huesos) { const m = /^(pulgar|indice|medio|anular|menique)(\d)/.exec(h.nombre); if (!m) continue; h.dedo = m[1]; h.raizDedo = huesos.find((o) => o.nombre.startsWith(m[1]) && /1/.test(o.nombre)) || h;
      const hijo = h.b.children.find((/** @type {any} */ q) => q.isBone); h.dir = hijo ? pos(hijo).sub(pos(h.b)).applyQuaternion(h.reposo.clone().invert()) : null; h.pos0 = pos(h.b); }
    for (const h of huesos) if (h.dedo && h.raizDedo === h) { const suyos = huesos.filter((o) => o.dedo === h.dedo && o.dir); h.largo = suyos.reduce((s, o) => s + o.dir.length(), 0) + (suyos.at(-1)?.dir.length() || 0) * 0.5; h.giroAbre = new THREE.Quaternion(); }
    const tabla = {};
    for (const [n, t] of Object.entries(poses)) { tabla[n] = {}; for (const [h, q] of Object.entries(t)) tabla[n][h] = new THREE.Quaternion(...q); pesos[n] = 0; metas[n] = 0; }
    esq = { huesos, tabla };
    if (propio) return;                                // sin halo ni borde: sus materiales mandan
    alisar(malla.geometry); for (const m of [mat, matH, matD]) { m.defines = { ...m.defines, LISO: "" }; m.needsUpdate = true; }
    halo = malla.clone(); halo.material = matH; halo.renderOrder = 19; halo.frustumCulled = false; halo.visible = ESTILOS[M.estilo].halo > 0;
    fondo = malla.clone(); fondo.material = matD; fondo.renderOrder = 18; fondo.frustumCulled = false; fondo.visible = !!ESTILOS[M.estilo].solido;
    malla.parent.add(halo, fondo);
  }
  // normales alisadas (atributo normalS): cada vértice promedia la de sus vecinos varias veces; se borran pliegues y arrugas
  function alisar(geo, pasadas = 14) {
    const n = geo.attributes.normal, N = n.count, ix = geo.index.array, a = new Float32Array(N * 3), b = new Float32Array(N * 3), v = new THREE.Vector3();
    for (let k = 0; k < N; k++) { v.fromBufferAttribute(n, k).normalize(); a[k * 3] = v.x; a[k * 3 + 1] = v.y; a[k * 3 + 2] = v.z; }
    for (let p = 0; p < pasadas; p++) {
      b.set(a);
      for (let t = 0; t < ix.length; t += 3) for (let i = 0; i < 3; i++) { const u = ix[t + i] * 3, w = ix[t + (i + 1) % 3] * 3; for (let c = 0; c < 3; c++) { b[u + c] += a[w + c]; b[w + c] += a[u + c]; } }
      for (let k = 0; k < N * 3; k += 3) { const l = Math.hypot(b[k], b[k + 1], b[k + 2]) || 1; a[k] = b[k] / l; a[k + 1] = b[k + 1] / l; a[k + 2] = b[k + 2] / l; }
    }
    geo.setAttribute("normalS", new THREE.BufferAttribute(a, 3));
  }
  // las escenas del kit no tienen luces (Tlahcuilo y npr.js pintan con su propio sol): sin una, los materiales normales de un
  // .glb salen negros (24 dic). Va con la escena, no con la mano, para que el sol no gire con la muñeca; si ya hay, no se toca
  function ponerLuz() {
    let hay = false; escena.traverse((o) => { if (o.isLight) hay = true; }); if (hay) return;
    const sol = new THREE.DirectionalLight(0xffffff, 2.2); sol.position.set(-0.6, 1, 0.7); escena.add(new THREE.HemisphereLight(0xffffff, 0x8593a6, 1.6), sol);
  }
  // un material del .glb que además aparece, se va, se pone rojo y nunca tapa el dedo, como la mano de siempre
  function conVida(m) {
    const c = m.clone(); c.transparent = true;
    if (D.color && c.color) { c.color.set(`#${D.color}`); if ("metalness" in c) { c.metalness = 0; c.roughness = 0.75; } }   // un .glb sin materiales llega como metal blanco
    // transparente: casi nada de frente y el contorno de los dedos, siempre
    const conNormal = m.isMeshStandardMaterial || m.isMeshPhongMaterial || m.isMeshLambertMaterial || m.isMeshToonMaterial;
    const claro = conNormal ? "  { float cv = 1.0 - abs(dot(normalize(normal), normalize(vViewPosition))); float bo = smoothstep(0.5, 0.92, cv); gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(gl_FragColor.rgb, vec3(0.86, 0.94, 1.0), bo * 0.7), uClara); gl_FragColor.a *= mix(1.0, 0.1 + 0.7 * bo, uClara); }\n" : "  gl_FragColor.a *= mix(1.0, 0.3, uClara);\n";
    c.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { uVida: U.uVida, uAparece: U.uAparece, uDedo: U.uDedo, uHueco: U.uHueco, uRojo: U.uRojo, uClara: U.uClara });
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uVida, uAparece, uHueco, uRojo, uClara; uniform vec2 uDedo;")
        .replace(/}\s*$/, "  gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.86, 0.12, 0.1), uRojo * 0.6);\n  gl_FragColor.a *= uVida * uAparece * (0.15 + 0.85 * smoothstep(uHueco * 0.6, uHueco, distance(gl_FragCoord.xy, uDedo)));\n" + claro + "}");
    };
    return c;
  }
  const qM = new THREE.Quaternion(), vAb = new THREE.Vector3(), vAc = new THREE.Vector3(), vBr = new THREE.Vector3(); let abreMeta = 0, abreAct = 0;
  // abrir(m): los dedos siguen a un objeto que se abre (las pinzas de crisol: cada aro se aleja m metros del centro, sobre el eje de la
  // postura cv_<pose>_eje). Solo la mano con esqueleto (mano2); la de ligera (mano.glb) no cambia. 0 la deja como la postura.
  function abrir(m = 0) { abreMeta = Math.max(0, Math.min(0.03, +m || 0)); }
  function posarEsqueleto() {
    for (const h of esq.huesos) {
      let x = 0, y = 0, z = 0, w = 0, suma = 0;
      for (const [n, t] of Object.entries(esq.tabla)) {
        const p = pesos[n], q = t[h.nombre]; if (!(p > 1e-4)) continue; suma += p;
        if (q) { x += p * q.x; y += p * q.y; z += p * q.z; w += p * q.w; } else w += p;
      }
      w += Math.max(0, 1 - suma);
      qM.set(x, y, z, w).normalize();
      h.w.copy(qM).multiply(h.reposo);
    }
    if (abreAct > 1e-5) {                                  // abrir(): el pulgar hacia un lado del eje de la postura y los otros cuatro hacia el otro
      const e = ejesPose[M.poseActual], medio = esq.huesos.find((o) => o.nombre.startsWith("medio")), pulgar = esq.huesos.find((o) => o.nombre.startsWith("pulgar"));
      if (e && medio && pulgar) for (const r of esq.huesos) {
        if (!r.dedo || r.raizDedo !== r || !r.dir) continue;
        const suyos = esq.huesos.filter((o) => o.raizDedo === r), lado = (vAb.copy(pulgar.pos0).sub(medio.pos0).dot(e) >= 0 ? 1 : -1) * (r.dedo === "pulgar" ? 1 : -1);
        vBr.set(0, 0, 0); for (const o of suyos) if (o.dir) vBr.add(vAb.copy(o.dir).applyQuaternion(o.w));   // de la raíz a la última falange, como quedó en la postura
        vAb.copy(r.dir).applyQuaternion(r.w).normalize(); vAc.copy(vAb).cross(e); const sen = vAc.length(); if (sen < 1e-3) continue;
        vAc.multiplyScalar(1 / sen); const brazo = Math.abs(vAb.copy(vAc).cross(vBr).dot(e));              // cuánto avanza la punta sobre el eje por radián
        if (brazo < 0.01) continue;
        r.giroAbre.setFromAxisAngle(vAc, lado * Math.min(0.6, abreAct * (pesos[M.poseActual] || 0) / brazo));
        for (const o of suyos) o.w.premultiply(r.giroAbre);
      }
    }
    for (const h of esq.huesos) h.b.quaternion.copy(h.padre ? h.padre.w : h.padreW).invert().multiply(h.w);
  }
  function pose(nombre, peso = 1) {
    nombre = D.posturas?.[nombre] || nombre;           // postura de Maitl (o pose de siempre) → pose de este modelo
    if (M.lista && !(nombre in metas)) nombre = { aros: "pellizcar", cerillo: "pellizcar", mango: "apretar" }[nombre] || nombre;   // un modelo viejo en caché sin las posturas por objeto
    M.poseActual = nombre;
    for (const n of Object.keys(metas)) metas[n] = n === nombre ? peso : 0;
  }
  function mostrar(nombre, peso = 1) {
    if (!M.encendida || !manoVisible()) return;
    if (!M.lista) { quiere = { pose: nombre, peso }; cargar(); return; }
    pose(nombre, peso);
    if (fase === "oculta" || fase === "deshace") {
      for (const n of Object.keys(metas)) pesos[n] = metas[n];           // aparece ya en su pose
      fase = "aparece"; tFase = 0; U.uAparece.value = 0; U.uVida.value = 1; U.uDestello.value = 0; tDest = -1; pegar = true;
    }
    raiz.visible = true; M.visible = true;
  }
  // el punto de agarre de la pose queda en `punto`; la mano gira con `q`
  const vA = new THREE.Vector3();
  function agarre(nombre = M.poseActual) { return agarres[nombre] || vA.set(0, 0.1, -0.05); }
  function colocar(punto, q) {
    if (!M.lista) return;
    if (q) metaQ.copy(q); else metaQ.copy(raiz.quaternion);
    metaP.copy(punto).sub(agarre().clone().multiply(raiz.scale).applyQuaternion(metaQ));
    if (pegar || dem) { raiz.quaternion.copy(metaQ); raiz.position.copy(metaP); pegar = false; }   // al aparecer (y en la demo) va directo
  }
  // la mano llega desde abajo y por su lado de la pantalla (la derecha por la derecha, la izquierda por la izquierda), con el dorso hacia
  // quien mira; `giro` (rad) la rota de frente (en la izquierda, en espejo)
  const qO = new THREE.Quaternion(), mO = new THREE.Matrix4(), eX = new THREE.Vector3(), eY = new THREE.Vector3(), eZ = new THREE.Vector3();
  function orientar(camara, giro = 0) {
    camara.updateMatrixWorld(); mO.extractRotation(camara.matrixWorld); mO.extractBasis(eX, eY, eZ);   // derecha, arriba, hacia quien mira
    const a = 0.6 + giro, y = eY.clone().multiplyScalar(Math.cos(a)).addScaledVector(eX, ESPEJO * Math.sin(a));
    const x = y.clone().cross(eZ);
    return qO.setFromRotationMatrix(mO.makeBasis(x, y, eZ));
  }
  function orientarDesde(camara, desde, giro = 0) {
    camara.updateMatrixWorld(); mO.extractRotation(camara.matrixWorld); mO.extractBasis(eX, eY, eZ);
    const y = desde.clone().normalize().negate();                        // los dedos: de la muñeca hacia el agarre
    const z = eZ.clone().addScaledVector(y, -eZ.dot(y));                 // el dorso, lo más hacia quien mira
    if (z.lengthSq() < 1e-6) z.set(0, 1, 0).addScaledVector(y, -y.y);
    z.normalize(); if (giro) z.applyAxisAngle(y, giro);
    return qO.setFromRotationMatrix(mO.makeBasis(y.clone().cross(z), y, z));
  }
  // una postura por objeto (18 dic): la mano se acomoda a la pieza, no a la cámara.
  // El eje de la postura (extras cv_<pose>_eje: de un aro al otro, el mango que cruza el puño, hacia dónde aprietan las
  // yemas) queda EXACTO sobre `eje` (mundo); la muñeca, lo más hacia `desde`; de los dos sentidos del eje se toma el que
  // deja el dorso más hacia `dorso`. Sin eje en el modelo (caché viejo), como orientarDesde.
  const mH = new THREE.Matrix4(), mW = new THREE.Matrix4(), ABAJO = new THREE.Vector3(0, -1, 0), qA = new THREE.Quaternion();
  const marco = (m, a, b) => { eX.copy(a).normalize(); eY.copy(b).addScaledVector(eX, -b.dot(eX)).normalize(); return m.makeBasis(eX, eY, eZ.crossVectors(eX, eY)); };
  // Con `lado` (el cerillo: el palito atravesado entre las yemas): el eje va fijo y lo que se prueba en los dos sentidos
  // es el lado del pulgar sobre `lado`.
  const LADO = new THREE.Vector3(ESPEJO, 0, 0), vB = new THREE.Vector3(), vEje = new THREE.Vector3();
  function orientarEje(camara, eje, desde, dorso, lado = null) {
    const e0 = ejesPose[M.poseActual]; if (!e0 || !desde) return orientarDesde(camara, desde || eje);
    const eh = vEje.set(e0.x * ESPEJO, e0.y, e0.z);      // el eje de la postura viene en el sistema de la malla: en la mano en espejo va reflejado
    marco(mH, eh, lado ? LADO : ABAJO).transpose();
    let mejor = -2;
    // con `lado` (el cerillo: eje = hacia dónde aprietan las yemas, lado = el palito) la muñeca sale de esos dos: se prueban
    // los cuatro sentidos y gana el que deja la muñeca hacia `desde`; entre los dos que quedan, el del dorso hacia `dorso`
    // (18 dic: solo con el dorso, que casi no cambia entre ellos, la mano brincaba de lado a media carrera)
    for (const s of [1, -1]) for (const se of lado ? [1, -1] : [s]) {
      qA.setFromRotationMatrix(marco(mW, vB.copy(eje).multiplyScalar(se), lado ? vA.copy(lado).multiplyScalar(s) : desde).multiply(mH));
      let k = eZ.set(0, 0, 1).applyQuaternion(qA).dot(dorso || eY.setFromMatrixColumn(camara.matrixWorld, 2));
      if (lado) k = k * 0.1 + eZ.copy(ABAJO).applyQuaternion(qA).dot(desde);
      if (k > mejor) { mejor = k; qO.copy(qA); }
    }
    return qO;
  }
  const ROJO = new THREE.Color("#ff3b30"), ROJO_CLARO = new THREE.Color("#ffd2cc");
  function peligro(ms = 1500) { tPeligro = ms / 1000; U.uAzul.value.copy(ROJO); U.uClaro.value.copy(ROJO_CLARO); U.uRojo.value = 1; }
  function intensidad(v) { metaInt = Math.min(1, Math.max(0, v)); }
  let destellos = 0;
  function destello() { tDest = 0; destellos++; }   // un pulso lento (0.9 s), no un flash
  function parpadeo(ms = 450) { tParpadeo = ms / 1000; }
  function dedo(x, y) {
    if (x == null) { U.uDedo.value.set(-1e4, -1e4); return; }
    const r = renderer.domElement.getBoundingClientRect(), k = renderer.domElement.width / (r.width || 1);
    U.uDedo.value.set((x - r.left) * k, (r.bottom - y) * k); U.uHueco.value = 36 * k;
  }
  // ---- lo que hay que ver en este paso: si la mano lo tapa, se hace transparente sola (kit/mano-clara.js decide)
  /** @param {any} lista cosas a la vista, una función que las da, o null para apagarla @param {any} [camara] */
  function hayQueVer(lista, camara) { ver = lista || null; if (camara) ojos = camara; if (ver && !ojos) console.warn("manos: hayQueVer pide la cámara la primera vez"); }
  const pA = new THREE.Vector3(), pB = new THREE.Vector3();
  // los dedos y la palma como cápsulas. Con esqueleto salen de los huesos; la mano 1, de sus vértices
  function partes() {
    const l = []; if (!malla) return l;
    if (!esq) { for (const p of M.puntos(60)) l.push({ a: p.toArray(), b: p.toArray(), r: 0.011 }); return l; }
    for (const h of esq.huesos) {
      h.b.getWorldPosition(pA); const hijos = h.b.children.filter((q) => q.isBone), ancho = /ante|brazo/i.test(h.nombre) ? 0.032 : /palma|mano|muñeca/i.test(h.nombre) ? 0.016 : 0.009;
      for (const q of hijos) { q.getWorldPosition(pB); l.push({ a: pA.toArray(), b: pB.toArray(), r: /ante|brazo/i.test(q.name) ? 0.032 : ancho }); }
      if (!hijos.length && h.b.parent?.isBone) { h.b.parent.getWorldPosition(pB); const a = pA.toArray(), b = pB.toArray(); l.push({ a, b: a.map((v, i) => v + (v - b[i]) * 0.9), r: 0.009 }); }        // la yema
    }
    return l;
  }
  function aclarar(dt) {
    let l = null; if (ver && ojos && M.visible && malla) { try { l = typeof ver === "function" ? ver() : ver; } catch (e) { console.warn("manos:", e); } }
    if (!Array.isArray(l) || !l.length) { tapa = 0; lee = false; }
    else if ((cadaT -= dt) <= 0) {                     // 20 veces por segundo basta: la curva la suaviza
      cadaT = 0.05; const ojo = pB.setFromMatrixPosition(ojos.matrixWorld).toArray(), P = partes(); tapa = 0; lee = false;
      for (const q of l) { const t = q ? tapado(ojo, q, P) : 0; if (q?.lee && t > 0) lee = true; if (t > tapa) tapa = t; }
    }
    U.uClara.value = claridad.paso(dt, tapa, { lee, peligro: tPeligro > 0 });
  }
  // ---- deshacerse en partículas azules que suben y se apagan
  const N = particulas, posP = new Float32Array(N * 3), velP = new Float32Array(N * 3);
  const geoP = new THREE.BufferGeometry(); geoP.setAttribute("position", new THREE.BufferAttribute(posP, 3));
  const matP = new THREE.PointsMaterial({ color: "#7fd4ff", size: 3, sizeAttenuation: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const chispas = new THREE.Points(geoP, matP); chispas.visible = false; chispas.frustumCulled = false; chispas.renderOrder = 21;
  let vidaP = 0, vidaP0 = 0.9;
  function soltar() {
    if (dem) dem = null;
    if (!M.visible || fase === "deshace") return;
    fase = "deshace"; tFase = 0;
    const e = ESTILOS[M.estilo]; nChispas = propio ? 0 : e.chispas === 1 ? N : Math.min(N, e.chispas);   // 1 = todas; si no, cuántas
    if (!nChispas) return;
    malla.updateMatrixWorld(true);
    const p = malla.geometry.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < N; i++) {
      if (i >= nChispas) { posP.set([0, -1e3, 0], i * 3); velP.set([0, 0, 0], i * 3); continue; }
      malla.getVertexPosition(Math.floor(Math.random() * p.count), v).applyMatrix4(malla.matrixWorld);
      posP.set([v.x, v.y, v.z], i * 3);
      const v0 = e.chispasV;
      velP.set([(Math.random() - 0.5) * 0.03 * v0, (0.04 + Math.random() * 0.06) * v0, (Math.random() - 0.5) * 0.03 * v0], i * 3);
    }
    geoP.attributes.position.needsUpdate = true; vidaP = vidaP0 = e.chispasVida; chispas.visible = true; matP.opacity = 1;
  }
  // ---- la mano hace sola la acción una vez (Guíame)
  function demo({ pose: p, ms = 1800, cuadro }) {
    if (!M.encendida || !manoVisible()) return;
    dem = { t: 0, ms, cuadro }; mostrar(p);
  }
  function cortarDemo() { if (dem) { dem = null; soltar(); } }
  function encender(v) {
    M.encendida = !!v; try { localStorage.setItem(CLAVE, v ? "1" : "0"); } catch { /* sin almacenamiento */ }
    if (!v) esconder();
  }
  function esconder() { dem = null; fase = "oculta"; raiz.visible = false; M.visible = false; chispas.visible = false; vidaP = 0; }
  function paso(dt) {
    let sucio = false;
    if (tPeligro > 0 && (tPeligro -= dt) <= 0) { sucio = true; const e = ESTILOS[M.estilo]; U.uAzul.value.set(e.azul); U.uClaro.value.set(e.claro); U.uRojo.value = 0; }
    if (vidaP > 0) {
      vidaP -= dt;
      for (let i = 0; i < N * 3; i += 3) { posP[i] += velP[i] * dt; posP[i + 1] += velP[i + 1] * dt; posP[i + 2] += velP[i + 2] * dt; velP[i + 1] += 0.02 * dt; }
      geoP.attributes.position.needsUpdate = true; matP.opacity = Math.max(0, vidaP / vidaP0);
      if (vidaP <= 0) chispas.visible = false;
      sucio = true;
    }
    aclarar(dt);
    if (!M.visible) return sucio;
    tFase += dt; U.uT.value += dt;
    if (dem) {
      dem.t += dt * 1000;
      const k = Math.min(1, dem.t / dem.ms);
      try { dem.cuadro(k); } catch (e) { console.warn("manos:", e); }
      if (k >= 1) { dem = null; soltar(); }
    }
    const e = ESTILOS[M.estilo], dur = e.desvanece;
    if (fase === "aparece") {
      if (e.dibuja) U.uAparece.value = Math.min(1, tFase / 0.25); else { U.uAparece.value = 1; U.uVida.value = Math.min(1, tFase / dur); }
      if (tFase >= (e.dibuja ? 0.25 : dur)) { fase = "activa"; U.uVida.value = 1; }
    }
    if (fase === "deshace") { U.uVida.value = Math.max(0, 1 - tFase / dur); if (tFase >= dur) { fase = "oculta"; raiz.visible = false; M.visible = false; } }
    // sigue al dedo: posición y giro hacia la meta de colocar(), sin saltos (≈ 40 ms)
    const s = 1 - Math.exp(-dt * 25);
    raiz.position.lerp(metaP, s); raiz.quaternion.slerp(metaQ, s);
    U.uInt.value += (metaInt - U.uInt.value) * Math.min(1, dt * 8);
    if (tDest >= 0) { tDest += dt; U.uDestello.value = tDest < 0.9 ? 0.35 * Math.sin(Math.PI * tDest / 0.9) : 0; if (tDest >= 0.9) tDest = -1; }
    tParpadeo = Math.max(0, tParpadeo - dt); U.uParpadeo.value = tParpadeo > 0 ? 1 : 0;
    if (malla) {
      const inf = malla.morphTargetInfluences, dic = malla.morphTargetDictionary;
      for (const n of Object.keys(metas)) { pesos[n] += (metas[n] - pesos[n]) * Math.min(1, dt * 12); if (inf && n in dic) inf[dic[n]] = pesos[n]; }
      abreAct += (abreMeta - abreAct) * Math.min(1, dt * 12); if (esq) posarEsqueleto();
      // el escáner y el frente que dibuja van en el sistema de la mano (no en el de la malla cuantizada)
      raiz.updateMatrixWorld(true);
      U.uMano.value.copy(raiz.matrixWorld).invert().multiply(malla.matrixWorld);
    }
    return true;
  }
  ponerEstilo(M.estilo);
  alCambiar(({ valor }) => { if (valor !== M.estilo) ponerEstilo(valor); }, "estiloMano");   // cambiado en otra pestaña o en los ajustes
  alCambiar(() => { if (!manoVisible()) esconder(); }, "modoClase");               // «Preparar para proyector»: la mano se va
  return M;
}

/** La mano que se ve sigue a la de Maitl: aparece al tomar algo, con la postura de su agarre, y se va al soltarlo.
 * @param {any} MANO de crearManos @param {any} maitl de crearMano @param {any} camara
 * @param {{ desvios?: () => any[] }} [o] los mismos desvíos: la muñeca llega siempre por fuera del aire caliente
 * @returns {() => void} se llama en cada cuadro, después de maitl.cuadro(dt) */
export function seguirMaitl(MANO, maitl, camara, { desvios = () => [] } = {}) {
  const punto = new THREE.Vector3(), desde = new THREE.Vector3(), eje = new THREE.Vector3(); let va = false;
  return () => {
    const p = maitl.puntoMano();
    if (!p) { if (va) { va = false; MANO.soltar(); } return; }
    va = true; punto.set(p.x, p.y, p.z); desde.set(...(p.desde || [0.55, -0.35, 0.83])).normalize();
    for (const c of desvios()) {
      const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz) || 1, k = Math.max(0, 1 - (d - c.radio) / 0.06);
      if (k > 0 && p.y > c.y - 0.05 && p.y < c.y + c.alto) { desde.x += dx / d * 1.5 * k; desde.z += dz / d * 1.5 * k; desde.normalize(); }
    }
    MANO.mostrar(p.postura); MANO.intensidad(p.rodea || p.aviso ? 1 : 0.6);
    MANO.colocar(punto, p.eje ? MANO.orientarEje(camara, eje.set(...p.eje), desde) : MANO.orientarDesde(camara, desde));
  };
}
