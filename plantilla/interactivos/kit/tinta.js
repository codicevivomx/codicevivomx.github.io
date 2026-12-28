// Tinta: la pasada de tinta en pantalla del nivel deluxe de Tlahcuilo (docs/tlahcuilo.md §2 y §3).
// La escena se dibuja a una textura con su profundidad y una segunda pasada pinta la tinta donde la profundidad se
// quiebra: silueta gruesa (un objeto delante de otro), arista fina (dos caras que se doblan), línea que adelgaza con la
// distancia (su grosor está en metros) y un pulso de mano leve, fijo al objeto (no hierve de un cuadro a otro).
// No usa normales ni una segunda pasada de geometría: todo sale de la profundidad, que en pantalla es recta sobre una
// cara plana; donde deja de serlo hay un borde. Dueño: Tlahcuilo (kit/tlahcuilo.js); las piezas no la llaman.
import * as THREE from "three";
import { suave } from "./pintura-suave.js";

const VS = /* glsl */ `
varying vec2 vUvLienzo;
void main() { vUvLienzo = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const FS = /* glsl */ `
uniform sampler2D tColor, tProf;
uniform vec2 uPx;                 // 1 / tamaño de la textura
uniform vec3 uTinta;
uniform float uCerca, uLejos, uOrto, uAltoMundo, uGrosor, uTope, uMin, uPulso, uArista, uSinMoleteado;
uniform vec2 uAristaLejos, uPulsoLejos;      // metros por pixel entre los que la arista (y el pulso) se apagan al alejarse
uniform mat4 uInvProy, uVistaMundo;
uniform float uFina;              // 2: la escena viene al doble y cada pixel promedia 4 (pantallas de un punto por pixel); 1: como siempre
varying vec2 vUvLienzo;
vec2 vUv;                         // dónde se está leyendo: el centro de uno de esos puntos
float azar(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float ruido(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(azar(i), azar(i + vec3(1, 0, 0)), f.x), mix(azar(i + vec3(0, 1, 0)), azar(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(azar(i + vec3(0, 0, 1)), azar(i + vec3(1, 0, 1)), f.x), mix(azar(i + vec3(0, 1, 1)), azar(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float prof(vec2 uv) { return texture2D(tProf, uv).x; }
// distancia a la cámara (positiva) y cuánto cambia por unidad de profundidad guardada
float zDe(float d) { return uOrto > 0.5 ? mix(uCerca, uLejos, d) : uCerca * uLejos / (uLejos - d * (uLejos - uCerca)); }
float pendiente(float z) { return uOrto > 0.5 ? uLejos - uCerca : z * z * (uLejos - uCerca) / (uCerca * uLejos); }
// qué tanto se quiebra la profundidad a lo largo de una dirección, a r pixeles: 0 sobre una cara plana
// a pixeles enteros: a medio pixel, un lado se redondea distinto del otro y un plano visto de canto parece tener bordes (puntos sueltos)
float quiebre(float dc, vec2 dir, float r) { dir = floor(dir * r + 0.5) / r; return abs(prof(vUv + dir * r * uPx) + prof(vUv - dir * r * uPx) - 2.0 * dc); }
vec4 entintar() {
  vec4 c = texture2D(tColor, vUv);
  float dc = prof(vUv), alto = 1.0 / uPx.y, tope = max(uMin, 0.5 * uTope * alto);
  // el grosor lo decide lo más cercano de la zona: la línea mide lo mismo por dentro y por fuera de la silueta
  float dMin = min(dc, min(min(prof(vUv + vec2(tope, 0.0) * uPx), prof(vUv - vec2(tope, 0.0) * uPx)), min(prof(vUv + vec2(0.0, tope) * uPx), prof(vUv - vec2(0.0, tope) * uPx))));
  float zCerca = zDe(dMin), pxMundo = (uOrto > 0.5 ? uAltoMundo : uAltoMundo * zCerca) / alto;      // metros por pixel a esa distancia
  // pulso de mano: el grosor tiembla con la posición en el mundo (fijo al objeto)
  vec4 pv = uInvProy * vec4(vUv * 2.0 - 1.0, dMin * 2.0 - 1.0, 1.0); vec3 pm = (uVistaMundo * vec4(pv.xyz / pv.w, 1.0)).xyz;
  // de lejos el pulso mide menos que un pixel y solo deja la orilla dentada: se apaga con la distancia
  float pulso = 1.0 + uPulso * (1.0 - smoothstep(uPulsoLejos.x, uPulsoLejos.y, pxMundo)) * (ruido(pm * 260.0) * 0.6 + ruido(pm * 90.0) * 0.4 - 0.5) * 0.35;
  // uGrosor y uTope son el ancho de la línea; el radio de búsqueda es la mitad
  float rs = clamp(0.5 * uGrosor / pxMundo, uMin, tope) * pulso, ra = max(uMin, rs * 0.5);
  float aMundo = pendiente(zDe(dc));
  // silueta (radio completo, cuatro direcciones) y arista (medio radio, dos direcciones)
  const float D = 0.7071;
  float qs = max(max(quiebre(dc, vec2(1.0, 0.0), rs), quiebre(dc, vec2(0.0, 1.0), rs)), max(quiebre(dc, vec2(D, D), rs), quiebre(dc, vec2(D, -D), rs)));
  float qa = max(quiebre(dc, vec2(1.0, 0.0), ra), quiebre(dc, vec2(0.0, 1.0), ra));
  float ks = qs * aMundo / (rs * pxMundo), ka = qa * aMundo / (ra * pxMundo);       // sin unidades: cuánto se dobla la superficie
  float arista = uArista * (1.0 - smoothstep(uAristaLejos.x, uAristaLejos.y, pxMundo));
  float t = clamp(max(smoothstep(1.4, 2.6, ks), smoothstep(0.75, 1.25, ka) * arista), 0.0, 1.0);
  // el moleteado llega marcado en el alfa (kit/npr.js): su relieve no lleva tinta propia (la silueta la pone lo de junto)
  float moleteado = step(0.9, c.a) * (1.0 - step(0.995, c.a));
  t *= 1.0 - moleteado * uSinMoleteado;
  float a = c.a > 0.9 ? 1.0 : c.a;
  return linearToOutputTexel(vec4(c.rgb * (1.0 - t) + uTinta * t, a * (1.0 - t) + t));      // ya como se ve: así promedia el lienzo
}
void main() {
  vUv = vUvLienzo;
  #ifdef HONDO
  gl_FragDepth = prof(vUv);      // la profundidad pasa al lienzo: la mano se dibuja después y lo que la tapa la sigue tapando
  #endif
  if (uFina < 1.5) { gl_FragColor = entintar(); return; }
  vec4 s = vec4(0.0);
  for (int i = 0; i < 4; i++) { vUv = vUvLienzo + (vec2(mod(float(i), 2.0), floor(float(i) * 0.5)) - 0.5) * uPx; s += entintar(); }
  gl_FragColor = s * 0.25;
}`;

// ---- La tinta de deluxe se elige AQUÍ, en una sola línea (23 dic). Las variantes son las de la hoja que vio Gato
// (docs/fidelidad/tinta-variantes/): grosor de la silueta en metros, fuerza de las aristas interiores (0–1), pulso de
// mano (0–1), y entre qué metros por pixel se apagan las aristas y el pulso al alejarse. «antes» es la del 22 dic.
const LEJOS = { sinMoleteado: true, aristaLejos: [0.0001, 0.00025], pulsoLejos: [0.00008, 0.0002] };
/** @type {Record<string, Record<string, any>>} */
export const TINTAS = {
  antes: {},
  a: { ...LEJOS, grosor: 0.0006, arista: 0.375, pulso: 0.4 },
  b: { ...LEJOS, grosor: 0.00045, arista: 0.375, pulso: 0.4 },
  c: { ...LEJOS, grosor: 0.00045, arista: 0.25, pulso: 0 },
};
export const TINTA_DELUXE = "c";      // ← cambia esta letra (antes | a | b | c) y corre «npm run armar»

/**
 * @param {any} renderer · @param {{ tinta: { value: any }, grosor?: number, tope?: number, pulso?: boolean | number, muestras?: number,
 *   arista?: number, aristaLejos?: number[], pulsoLejos?: number[], sinMoleteado?: boolean, fina?: boolean }} op
 *   fina: false apaga el doble detalle en pantallas de un punto por pixel (para comparar)
 *   arista: fuerza de las aristas interiores (0–1) · aristaLejos y pulsoLejos: [desde, hasta] en metros por pixel · sinMoleteado: el relieve moleteado sin tinta
 *   tinta: el color compartido de Tlahcuilo · grosor: de la silueta, en metros · tope: fracción del alto de la vista
 */
export function crearTinta(renderer, op) {
  const tam = new THREE.Vector2();
  /** @type {any} */
  let rt = null;
  const material = new THREE.ShaderMaterial({
    vertexShader: VS, fragmentShader: FS, depthTest: false, depthWrite: false, blending: THREE.NoBlending, defines: suave() ? { HONDO: 1 } : {},
    uniforms: { tColor: { value: null }, tProf: { value: null }, uPx: { value: new THREE.Vector2() }, uTinta: op.tinta,
      uCerca: { value: 0.01 }, uLejos: { value: 100 }, uOrto: { value: 0 }, uAltoMundo: { value: 1 },
      uGrosor: { value: op.grosor ?? 0.0009 }, uTope: { value: op.tope ?? 0.0034 }, uMin: { value: 0.75 }, uPulso: { value: op.pulso === false ? 0 : typeof op.pulso === "number" ? op.pulso : 1 },
      uArista: { value: op.arista ?? 0.75 }, uAristaLejos: { value: new THREE.Vector2(...(op.aristaLejos ?? [1e3, 2e3])) }, uPulsoLejos: { value: new THREE.Vector2(...(op.pulsoLejos ?? [1e3, 2e3])) },
      uSinMoleteado: { value: op.sinMoleteado ? 1 : 0 }, uFina: { value: 1 },
      uInvProy: { value: new THREE.Matrix4() }, uVistaMundo: { value: new THREE.Matrix4() } },
  });
  const lienzo = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material), camPlana = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  lienzo.frustumCulled = false;
  // En PC y proyector (un punto por pixel) la tinta se decidía con una sola profundidad por pixel y la línea salía dentada o a puntos.
  // Ahí la escena se dibuja al doble y se promedia, como ya pasa en un celular. Si la calidad automática bajó la nitidez, no: sería gastar lo que quiso ahorrar.
  const TOPE_FINA = 9e6;            // pixeles: 1920 × 1080 al doble cabe; 4K no lo necesita
  const escala = (w, h) => (op.fina !== false && typeof devicePixelRatio === "number" && devicePixelRatio < 1.5 && renderer.getPixelRatio() >= Math.min(1, devicePixelRatio) - 0.01 && w * h * 4 <= TOPE_FINA ? 2 : 1);
  function textura(w, h, fina) {
    if (rt && rt.width === w && rt.height === h) return rt;
    rt?.dispose();
    rt = new THREE.WebGLRenderTarget(w, h, { samples: fina ? 0 : op.muestras ?? 4, depthTexture: new THREE.DepthTexture(w, h, THREE.FloatType), colorSpace: THREE.SRGBColorSpace }); rt.texture.name = "pantalla";      // de aquí sale la imagen final: lo lee vidrioSobreVacio (kit/npr.js)
    return rt;
  }
  return {
    material,
    /** Dibuja la escena con su tinta en el lienzo del renderer. Con «lado» (px): solo en el cuadro que ya puso quien llama, respetando su recorte. */
    dibujar(escena, camara, lado = 0) {
      renderer.getDrawingBufferSize(tam); if (lado) tam.set(lado, lado);
      // con la pintura suave la mano va después de la tinta, con su contorno azul: la tinta le ponía raya negra y picos en los dedos
      const manos = !lado && suave() ? escena.children.filter((/** @type {any} */ o) => o.name === "mano_holograma" && o.visible) : [], luces = suave() ? (escena.userData.trasTinta || []).filter((/** @type {any} */ o) => o.visible) : [], pasa = manos.length + luces.length > 0;      // luces: lo translúcido que brilla (el rayo); con la tinta salía blanco y con picos
      const tras = manos.length ? (escena.userData.trasManos || []).filter((/** @type {any} */ o) => o.visible) : [];      // lo que la mano sí tapa del todo (el cable): va después de ella, y su profundidad lo recorta
      material.depthTest = !!lado || pasa; material.depthWrite = pasa; material.depthFunc = pasa ? THREE.AlwaysDepth : THREE.LessEqualDepth;
      const k = escala(tam.x, tam.y), t = textura(Math.max(1, tam.x * k), Math.max(1, tam.y * k), k > 1), u = material.uniforms, antes = renderer.getRenderTarget();
      const luego = [...luces, ...manos, ...tras]; for (const m of luego) m.visible = false;
      renderer.setRenderTarget(t); renderer.clear(); renderer.render(escena, camara);
      for (const m of luego) m.visible = true;
      u.tColor.value = t.texture; u.tProf.value = t.depthTexture; u.uPx.value.set(1 / t.width, 1 / t.height); u.uFina.value = k;
      u.uCerca.value = camara.near; u.uLejos.value = camara.far; u.uOrto.value = camara.isOrthographicCamera ? 1 : 0;
      u.uAltoMundo.value = camara.isOrthographicCamera ? (camara.top - camara.bottom) / camara.zoom : 2 * Math.tan(camara.fov * Math.PI / 360) / camara.zoom;
      u.uInvProy.value.copy(camara.projectionMatrixInverse); u.uVistaMundo.value.copy(camara.matrixWorld);
      renderer.setRenderTarget(antes); renderer.render(lienzo, camPlana);
      if (pasa) { const limpia = renderer.autoClear; renderer.autoClear = false; for (const m of luego) renderer.render(m, camara); renderer.autoClear = limpia; }
    },
    soltar() { rt?.dispose(); rt = null; material.dispose(); lienzo.geometry.dispose(); },
  };
}

// El cono de luz bajo la platina (deluxe): un cono dibujado con rayas, del foco de la base al condensador. No es una luz:
// no ilumina nada, es tinta clara. Su fuerza la pone Tlahcuilo con el estado real de la pieza (interruptor y perilla).
const VS_CONO = /* glsl */ `
uniform vec3 uDe, uA; uniform float uRDe, uRA;
varying float vK; varying float vAng; varying vec3 vN; varying vec3 vV;
void main() {
  vK = position.y + 0.5; vAng = atan(position.z, position.x);
  vec3 p = mix(uDe, uA, vK) + vec3(position.x, 0.0, position.z) * mix(uRDe, uRA, vK);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vN = normalize(normalMatrix * vec3(position.x, 0.0, position.z)); vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;
const FS_CONO = /* glsl */ `
uniform vec3 uColor; uniform float uFuerza, uRayas;
varying float vK; varying float vAng; varying vec3 vN; varying vec3 vV;
void main() {
  float f = fract(vAng * uRayas / 6.2831853), ancho = fwidth(vAng * uRayas / 6.2831853) + 0.02;
  float raya = smoothstep(0.5 - ancho, 0.5 + ancho, f) * (1.0 - smoothstep(1.0 - ancho, 1.0, f)) + (1.0 - smoothstep(0.0, ancho, f)) * 0.0;
  float centro = abs(dot(normalize(vN), normalize(vV)));                   // de frente se ve más que de canto
  float a = uFuerza * (0.16 + 0.34 * raya) * (0.45 + 0.55 * centro) * mix(1.0, 0.55, vK);
  gl_FragColor = vec4(uColor, a);
  #include <colorspace_fragment>
}`;
/** @param {string} hex color del LED del modelo · @param {{ rayas?: number }} [op] */
export function conoDeLuz(hex, op = {}) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 48, 1, true), new THREE.ShaderMaterial({
    vertexShader: VS_CONO, fragmentShader: FS_CONO, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uDe: { value: new THREE.Vector3() }, uA: { value: new THREE.Vector3(0, 1, 0) }, uRDe: { value: 1 }, uRA: { value: 1 },
      uColor: { value: new THREE.Color("#" + hex) }, uFuerza: { value: 0 }, uRayas: { value: op.rayas ?? 14 } },
  }));
  m.frustumCulled = false; m.renderOrder = -2; m.userData.cvLuz = true;      // antes que el vidrio y las muestras: la luz pasa por ellos y se tiñe m.name = "cv_cono_luz";
  return m;
}
