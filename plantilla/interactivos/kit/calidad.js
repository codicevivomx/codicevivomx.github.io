// Calidad automática (estándar §16, regla de Gato del 9 dic): en un cel débil se baja lo que se VE, nunca lo que se HACE.
// Detecta el equipo (tarjeta de video, memoria, núcleos, ahorro de datos) y luego mira los primeros cuadros reales; si a
// media sesión caen los cuadros, baja un nivel sin recargar. El alumno no ve ningún selector: se fuerza solo por enlace,
// con ?calidad=ligera | media | alta (pruebas y soporte); forzada, ya no se mueve.
//
//   import { crearCalidad } from "../kit/calidad.js";
//   const Q = crearCalidad({ alCambiar: (p, Q) => { renderer.setPixelRatio(Q.dpr()); ajustar(); … } });   // antes del renderer
//   const renderer = new THREE.WebGLRenderer({ antialias: Q.p.antialias, alpha: true });
//   renderer.setPixelRatio(Q.dpr());               // al armarse la pieza lee el nivel; alCambiar solo llega si cambia
//   // en el ciclo, cada vez que de verdad se dibuja el 3D:  Q.cuadro(t)
//   Q.nivel → "ligera" | "media" | "alta" · Q.p → los parámetros del nivel (abajo) · Q.dpr(css) → px por px de CSS
//
// Qué se baja (Q.p): dpr (resolución del lienzo 3D), antialias (bordes suavizados: con GPU por software es lo que
// más cuesta; se decide al crear el renderer, así que una bajada a media sesión lo deja como estaba), contornoMin (las
// piezas de radio menor van sin contorno: cada contorno es otra llamada de dibujo; con el CPU lento es lo que pesa), dprCampo (lienzos 2D de oculares y lecturas), grano (papel pintado
// del 3D), sombras, lejos (a partir de qué distancia se esconden las piezas marcadas userData.cv_detalle), texturas (px
// máximos de lado), holgura y cuadros del mosaico (zoom de fotos: cuántos cuadros finos se piden a la vez; el zoom
// máximo sigue dando todo el detalle de la foto).
// Qué NUNCA se toca: perillas y controles, física, sonidos, Guíame, errores con consecuencia, zoom de fotos reales.
import { ajustarMosaico } from "./mosaico.js";
import { leer as leerAjuste } from "./ajustes.js";

export const NIVELES = ["ligera", "media", "alta"];
export const PARAMETROS = {
  ligera: { dpr: 1, antialias: false, contornoMin: 0.006, dprCampo: 1, grano: false, sombras: false, lejos: 0.6, texturas: 512, holgura: 2, cuadros: 24 },
  media: { dpr: 1.5, antialias: true, contornoMin: 0, dprCampo: 1.5, grano: true, sombras: false, lejos: 1.5, texturas: 1024, holgura: 1.5, cuadros: 80 },
  alta: { dpr: 2, antialias: true, contornoMin: 0, dprCampo: 2, grano: true, sombras: true, lejos: Infinity, texturas: 2048, holgura: 1.25, cuadros: 160 },
};
// cuadros reales: si la mediana de los últimos cuadros pasa de esto, se baja un nivel
const LENTO_MS = 1000 / 24, MUY_LENTO_MS = 1000 / 12, VENTANA = 45, PAUSA_MS = 250, ESPERA_TRAS_BAJAR = 3000;

// la tarjeta de video, como la reporta el navegador (vacío si no la dice)
export function tarjeta(gl) {
  try {
    const ext = gl?.getExtension("WEBGL_debug_renderer_info");
    return String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl?.getParameter(gl.RENDERER) || "");
  } catch { return ""; }
}
const SOFTWARE = /swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i;
// gamas bajas comunes en cel escolares (Mali 400/T6–T8, Adreno 3xx–5xx bajos, PowerVR viejas, Intel HD viejas)
const DEBIL = /mali-(4|t[6-8])|adreno \(tm\) (3\d\d|4[0-2]\d|50\d)|powervr (sgx|rogue ge8)|intel.*hd graphics( [2-5]\d{2,3})?\b/i;

// sin renderer todavía (la calidad decide el antialias): un contexto WebGL chico solo para leer la tarjeta, y se suelta
function contextoDePrueba() {
  try {
    const c = document.createElement("canvas"); c.width = c.height = 1;
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    if (gl) queueMicrotask(() => gl.getExtension("WEBGL_lose_context")?.loseContext());
    return gl;
  } catch { return null; }
}
// nivel de partida, sin cuadros todavía
export function detectar({ gl, nav = globalThis.navigator || {} } = /** @type {Record<string, any>} */ ({})) {
  const gpu = tarjeta(gl), mem = nav.deviceMemory, nucleos = nav.hardwareConcurrency || 4, ahorro = !!nav.connection?.saveData;
  let nivel = "alta", razon = "equipo con memoria y tarjeta suficientes";
  if (SOFTWARE.test(gpu)) { nivel = "ligera"; razon = `dibujo por software (${gpu})`; }
  else if (mem && mem <= 2) { nivel = "ligera"; razon = `memoria de ${mem} GB`; }
  else if (DEBIL.test(gpu)) { nivel = "ligera"; razon = `tarjeta de gama baja (${gpu})`; }
  else if ((mem && mem <= 4) || nucleos <= 4 || ahorro) { nivel = "media"; razon = ahorro ? "ahorro de datos" : mem && mem <= 4 ? `memoria de ${mem} GB` : `${nucleos} núcleos`; }
  return { nivel, razon, gpu, mem: mem ?? null, nucleos };
}

export function crearCalidad({ renderer, alCambiar, buscar = globalThis.location?.search || "" } = /** @type {Record<string, any>} */ ({})) {
  // el enlace manda; si no trae ?calidad=, la que se eligió en los ajustes del aparato (kit/ajustes.js; «auto» = detectar).
  // Se lee al abrir la práctica: cambiarla a media sesión aplica la próxima vez (el antialias se decide al crear el renderer).
  // «deluxe» (23 dic) lo guarda el selector de Tlahcuilo: la calidad no lo conoce y su base es alta. En el enlace sigue
  // como antes (lo atiende la pieza): aquí solo cuenta el guardado.
  const delEnlace = new URLSearchParams(buscar).get("calidad");
  const pedida = delEnlace || leerAjuste("calidad");
  const forzada = NIVELES.includes(pedida) ? pedida : !delEnlace && pedida === "deluxe" ? "alta" : null;
  const det = detectar({ gl: renderer?.getContext?.() || contextoDePrueba() });
  const Q = {
    nivel: forzada || det.nivel, forzada: !!forzada, deteccion: det,
    historia: [{ nivel: forzada || det.nivel, razon: forzada ? (new URLSearchParams(buscar).get("calidad") ? "?calidad= en el enlace" : "ajustes del aparato") : det.razon, t: 0 }],
    get p() { return PARAMETROS[Q.nivel]; },
    dpr(base = globalThis.devicePixelRatio || 1) { return Math.min(base, PARAMETROS[Q.nivel].dpr); },
    dprCampo(base = globalThis.devicePixelRatio || 1) { return Math.min(base, PARAMETROS[Q.nivel].dprCampo); },
    poner, bajar, cuadro, cps: 0,
  };
  let ultimo = 0, intervalos = [], tBajo = 0;
  // al crearse solo ajusta el kit (la pieza lee Q.dpr() y Q.p al armarse); alCambiar llega solo cuando el nivel cambia
  function aplicar(inicial = false) {
    const p = PARAMETROS[Q.nivel];
    ajustarMosaico({ holgura: p.holgura, cuadros: p.cuadros });
    if (!inicial) try { alCambiar?.(p, Q); } catch (err) { console.warn("calidad:", err); }
  }
  function poner(nivel, razon = "") {
    if (!NIVELES.includes(nivel) || nivel === Q.nivel) return false;
    Q.nivel = nivel; Q.historia.push({ nivel, razon, t: Math.round(performance.now()) });
    aplicar(); return true;
  }
  function bajar(razon = "cuadros lentos") {
    const i = NIVELES.indexOf(Q.nivel);
    return i > 0 ? poner(NIVELES[i - 1], razon) : false;
  }
  // Cambiar de nivel cambia el tamaño del lienzo, y eso lo borra. Las piezas llaman cuadro() después de pintar: hecho ahí mismo, ese
  // cuadro salía vacío (el salto que vio Gato en su celular; lo midió C el 24 dic). Se aplica entre un cuadro y el siguiente, que ya
  // pinta con el tamaño nuevo. Con requestAnimationFrame no basta: si la pieza pidió antes su cuadro, llegaría otra vez tarde.
  const entreCuadros = (/** @type {() => void} */ f) => { setTimeout(f, 0); };
  // un cuadro dibujado de verdad (no los del ciclo en reposo). Solo cuenta cuadros seguidos: una pausa no es lentitud.
  function cuadro(t = performance.now()) {
    const dt = t - ultimo; ultimo = t;
    if (!(dt > 0) || dt > PAUSA_MS) return;
    intervalos.push(dt);
    if (intervalos.length < VENTANA) return;
    const orden = [...intervalos].sort((a, b) => a - b), mediana = orden[orden.length >> 1];
    Q.cps = Math.round(1000 / mediana);
    intervalos = [];
    if (Q.forzada || t - tBajo < ESPERA_TRAS_BAJAR) return;
    if (mediana > MUY_LENTO_MS && Q.nivel !== "ligera") { tBajo = t; const cps = Q.cps; entreCuadros(() => poner("ligera", `${cps} cuadros por segundo`)); }
    else if (mediana > LENTO_MS) { tBajo = t; const cps = Q.cps; entreCuadros(() => bajar(`${cps} cuadros por segundo`)); }
  }
  aplicar(true);
  globalThis.__calidad = Q;                      // para las pruebas (medir-arranque.mjs)
  return Q;
}

// texturas más grandes que el tope del nivel: se copian a un lienzo más chico (una vez, al cargar el modelo)
export function limitarTexturas(raiz, max) {
  let n = 0;
  raiz?.traverse?.((o) => {
    for (const m of [].concat(o.material || [])) for (const k of ["map", "normalMap", "roughnessMap", "emissiveMap", "aoMap"]) {
      const tx = m[k], img = tx?.image;
      const w = img?.width || 0, h = img?.height || 0;
      if (!w || Math.max(w, h) <= max || tx.userData?.cvLimitada) continue;
      const s = max / Math.max(w, h), c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(w * s)); c.height = Math.max(1, Math.round(h * s));
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      tx.image = c; tx.userData = { ...tx.userData, cvLimitada: true }; tx.needsUpdate = true; n++;
    }
  });
  return n;
}

// contornos de las piezas chicas (radio < min, en m): fuera en calidad ligera (menos llamadas de dibujo). Devuelve cuántos.
export function contornosChicos(raiz, min) {
  let n = 0;
  raiz?.traverse?.((o) => {
    if (o.userData?.cvContornoJunto) { o.material.uniforms.uMinRadio.value = min > 0 ? min : 0; return; }   // npr.js juntar(): por vértice
    if (!o.userData?.cvContorno) return;
    const g = o.geometry; if (!g) return;
    if (!g.boundingSphere) g.computeBoundingSphere();
    const s = o.scale.clone(); o.getWorldScale(s);
    const r = g.boundingSphere.radius * Math.max(s.x, s.y, s.z);
    const ver = !(min > 0 && r < min);
    if (o.visible !== ver) { o.visible = ver; }
    if (!ver) n++;
  });
  return n;
}

// piezas de puro detalle (userData.cv_detalle o nombre con «_detalle»): de lejos no se dibujan
// (la lista se arma una vez; si el modelo no marca ninguna, no cuesta nada). Para marcar: extras «cv_detalle» en Blender.
export function detalleLejano(raiz, camara, lejos) {
  if (!raiz || !camara) return;
  if (!raiz.userData.cvDetalles || raiz.userData.cvDetallesN !== raiz.children.length) {
    const l = []; raiz.traverse((o) => { if (o.userData?.cv_detalle || /_detalle/.test(o.name)) l.push(o); });
    raiz.userData.cvDetalles = l; raiz.userData.cvDetallesN = raiz.children.length;
  }
  const pc = camara.position;
  for (const o of raiz.userData.cvDetalles) {
    o.userData.cvVisible ??= o.visible;
    o.visible = o.userData.cvVisible && (lejos === Infinity || o.getWorldPosition(o.userData.cvPos ||= o.position.clone()).distanceTo(pc) < lejos);
  }
}
