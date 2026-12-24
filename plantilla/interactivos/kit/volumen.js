// Kit · Tlahcuilo: volúmenes que la cámara puede atravesar (24 dic; salen de «Dentro de la flama», de C): flama, vapor, humo. No son una
// calcomanía: se suma la luz a lo largo de la mirada, desde los ojos si ya se está adentro. Lo sólido de la escena los tapa donde debe.
//
//   const F = crearFondo({ renderer, escena, camara });                  // la misma captura que usa el agua (kit/fondo.js)
//   const V = crearVolumen({ fondo: F, ...FLAMA, escala: 0.0065 });      // escala: metros que mide 1 en la receta (la flama: el radio del tubo)
//   V.nodo.position.set(0, 0.15, 0); escena.add(V.nodo);
//   en cada cuadro:  V.paso(dt); F.capturar(); renderer.render(escena, camara);
//   V.u.uAlto.value = 3 cambia la receta en vivo · V.fuerza(0…1) aparece y se va · V.ojo() → dónde está la cámara, en medidas de la receta
//   V.adentro() → 0…1 qué tan adentro está (para apagar el sonido de afuera), si la receta dice `dentro(p)`
//
// Una receta: { caja: [[x0, y0, z0], [x1, y1, z1]], u: { uAlto: 2 }, glsl, dentro?, ojos? }. `ojos(p)`: 0…1, cuánto se cierran los ojos al
// estar en p (adentro de algo que brilla todo se vería blanco parejo; con los ojos adaptados se distingue). En `glsl` hay una de estas, o las dos:
//   float pared(vec3 p)  distancia a una pared delgada que brilla (negativa adentro) y  vec3 colorPared(vec3 p)  su luz, con  const float GRUESO
//        Se integra exacta entre un paso y el siguiente: por eso bastan pocos pasos y no se ven anillos.
//   vec4 medio(vec3 p)   rgb: luz por unidad · a: cuánto tapa por unidad (0: solo suma luz, como el fuego)
// Y `#define CON_PARED` / `#define CON_MEDIO` según cuáles traiga. Hay uT (segundos) y ruido(vec3).
import * as THREE from "three";
import { GLSL_FONDO } from "./fondo.js";
import { movimientoReducido } from "./ajustes.js";
const VERT = /* glsl */`varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
const CUERPO = /* glsl */`
varying vec3 vP; uniform vec3 uOjo, uC0, uC1, uFrente; uniform vec2 uPant; uniform float uFuerza, uPasos, uOjos;
#ifdef CON_PARED
// el tope de 9 es obligatorio: varias tarjetas sacan tanh con exp() y arriba de 88 da «no es un número», una mancha blanca (C)
float capa(float a, float b, float g, float l) { float q = b - a; return abs(q) < 1e-3 ? exp(-a * a / (g * g)) * l : l * g * .886 * (tanh(clamp(1.16 * b / g, -9., 9.)) - tanh(clamp(1.16 * a / g, -9., 9.))) / q; }
#endif
void main() {
  vec3 o = uOjo, d = normalize(vP - uOjo), iv = 1. / (d + vec3(equal(d, vec3(0.))) * 1e-6), a = (uC0 - o) * iv, b = (uC1 - o) * iv, m0 = min(a, b), m1 = max(a, b);
  float t0 = max(max(m0.x, max(m0.y, m0.z)), 0.), t1 = min(m1.x, min(m1.y, m1.z)); t1 = min(t1, hondo(gl_FragCoord.xy / uPant) / max(dot(d, uFrente), 1e-4)); if (t1 <= t0) discard;      // uFrente ya trae la escala: a esa distancia está lo sólido
  vec3 luz = vec3(0.); float pasa = 1., t = t0, dt = (t1 - t0) / uPasos;
  #ifdef CON_PARED
  float d0 = pared(o + d * t);
  for (int i = 0; i < 90; i++) { if (float(i) >= uPasos * 1.6 || t >= t1 || pasa < .02) break; float l = min(clamp(abs(d0) * .7 + GRUESO, GRUESO * .8, max(dt * 2., GRUESO)), t1 - t); t += l; vec3 p = o + d * t; float d1 = pared(p); luz += pasa * colorPared(p) * capa(d0, d1, GRUESO, l); d0 = d1;
    #ifdef CON_MEDIO
    vec4 m = medio(p); luz += pasa * m.rgb * l; pasa *= exp(-m.a * l);
    #endif
  }
  #else
  t += dt * azar(gl_FragCoord.xy);                       // sin esto se ven rebanadas; es fijo, así no hierve
  for (int i = 0; i < 90; i++) { if (float(i) >= uPasos || t >= t1 || pasa < .02) break; vec4 m = medio(o + d * t); float k = exp(-m.a * dt); luz += pasa * m.rgb * dt; pasa *= k; t += dt; }
  #endif
  luz = 1. - exp(-luz * uFuerza * uOjos * 1.25); gl_FragColor = vec4(luz, (1. - pasa) * uFuerza);
  #include <colorspace_fragment>
}`;
const PASOS = { ligera: 22, media: 30, alta: 44, deluxe: 60 };
export function crearVolumen({ fondo, caja, u = {}, glsl, dentro = null, ojos = null, escala = 1, calidad = "alta" } = /** @type {Record<string, any>} */ ({})) {
  if (!fondo) throw new Error("volumen: falta el fondo (crearFondo de kit/fondo.js)"); if (!/\b(pared|medio)\s*\(/.test(glsl || "")) throw new Error("volumen: la receta pide pared(vec3) o medio(vec3) en su glsl");
  const [c0, c1] = caja.map((c) => new THREE.Vector3(...c)), propios = Object.fromEntries(Object.entries(u).map(([k, v]) => [k, { value: Array.isArray(v) ? new THREE.Vector3(...v) : typeof v === "string" ? new THREE.Color(v) : v }]));
  const U = { ...fondo.U, uT: { value: 0 }, uOjo: { value: new THREE.Vector3() }, uC0: { value: c0 }, uC1: { value: c1 }, uFrente: { value: new THREE.Vector3() }, uPant: { value: new THREE.Vector2(1, 1) }, uFuerza: { value: 1 }, uOjos: { value: 1 }, uPasos: { value: PASOS[calidad] ?? 44 }, ...propios };
  const geo = new THREE.BoxGeometry(...c1.clone().sub(c0).toArray()).translate(...c0.clone().add(c1).multiplyScalar(0.5).toArray());
  // solo las caras de atrás: así también se dibuja con la cámara adentro. Lo que tapa se decide con la captura, no con la profundidad
  const declara = Object.entries(propios).map(([k, q]) => `uniform ${typeof q.value === "number" ? "float" : "vec3"} ${k};`).join(" ");
  const mat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: `${GLSL_FONDO}\nuniform float uT; ${declara}\n${glsl}\n${CUERPO}`, side: THREE.BackSide, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, premultipliedAlpha: true });
  const malla = new THREE.Mesh(geo, mat), inv = new THREE.Matrix4(), v = new THREE.Vector3(); malla.name = "volumen"; malla.scale.setScalar(escala); malla.renderOrder = 6; malla.frustumCulled = false; fondo.sin(malla); let meta = 1;
  malla.onBeforeRender = (r, _e, cam) => {
    inv.copy(malla.matrixWorld).invert(); U.uOjo.value.setFromMatrixPosition(cam.matrixWorld).applyMatrix4(inv); r.getDrawingBufferSize(U.uPant.value);
    const e = cam.matrixWorld.elements, m = malla.matrixWorld.elements; v.set(-e[8], -e[9], -e[10]).normalize(); U.uFrente.value.set(m[0] * v.x + m[1] * v.y + m[2] * v.z, m[4] * v.x + m[5] * v.y + m[6] * v.z, m[8] * v.x + m[9] * v.y + m[10] * v.z);      // cuánto se aleja de los ojos, en metros, cada unidad de la receta
  };
  const V = { nodo: malla, u: propios, U, fuerza(k) { meta = Math.min(1, Math.max(0, k)); }, calidad(c) { U.uPasos.value = PASOS[c] ?? 44; },
    ojo() { malla.updateWorldMatrix(true, false); return v.setFromMatrixPosition(fondo.camara.matrixWorld).applyMatrix4(inv.copy(malla.matrixWorld).invert()).toArray(); }, adentro: () => (dentro ? Math.min(1, Math.max(0, dentro(V.ojo(), propios))) : 0),
    paso(dt) { if (!(dt > 0)) return false; dt = Math.min(dt, 0.1); U.uT.value = (U.uT.value + dt * (movimientoReducido() ? 0.25 : 1)) % 1000; const f = U.uFuerza; f.value += (meta - f.value) * (1 - Math.exp(-dt * 6)); if (Math.abs(meta - f.value) < 1e-3) f.value = meta; malla.visible = f.value > 2e-3;
      if (ojos && malla.visible) { const q = Math.min(1, Math.max(0.02, ojos(V.ojo(), propios))), e = U.uOjos; e.value += (q - e.value) * (1 - Math.exp(-dt * 7)); } return malla.visible; },
    quitar() { fondo.con(malla); malla.removeFromParent(); geo.dispose(); mat.dispose(); } };
  return V;
}

// ---- recetas listas
const conoR = (/** @type {number} */ y, /** @type {number} */ alto) => 1 - y / alto;
/** La flama azul del mechero, de C: la pared del cono (ahí arde), el gas frío adentro y la envoltura. 1 = el radio del tubo; uAlto: el alto del cono */
export const FLAMA = { caja: [[-1.9, -0.05, -1.9], [1.9, 8, 1.9]], u: { uAlto: 2.6 },
  dentro: (p, u) => { const r = Math.hypot(p[0], p[2]), k = conoR(p[1], u.uAlto.value); return p[1] < 0 || k <= 0 ? 0 : (k - r) / 0.25; },
  ojos: (p, u) => { const H = 1.2 + 1.8 * u.uAlto.value, s = Math.min(1, Math.max(0, p[1] / H)), e = (1.35 * Math.sqrt(1 - s * s) + 0.9 - Math.hypot(p[0], p[2])) / 1.6; return 1 - 0.80 * Math.min(1, Math.max(0, e)); },
  glsl: /* glsl */`
#define CON_PARED
#define CON_MEDIO
const float GRUESO = .055;
float cuad(float x) { return x * x; }                    // pow() de un número negativo no está definido: en varias tarjetas da una mancha
float pared(vec3 p) { float k = 1. / uAlto, r = sqrt(dot(p.xz, p.xz) + .012); return (r + k * (p.y + .05 * sin(uT * 9. + p.y * 2.)) - 1.) / sqrt(1. + k * k); }
float baseP(float y) { return smoothstep(-.03, .10, y); }
vec3 colorPared(vec3 p) { float s = clamp(p.y / uAlto, 0., 1.), v = .55 + .9 * ruido(vec3(normalize(p.xz + 1e-5) * 3.2, p.y * 1.5 - uT * 5.));      // vetas que suben con el gas return mix(vec3(.10, .52, 1.), vec3(.42, .92, 1.), s) * baseP(p.y) * (1.9 + 5.2 * s * s) * v; }
vec4 medio(vec3 p) { float H = 1.2 + 1.8 * uAlto, s = clamp(p.y / H, 0., 1.), c = pared(p); vec2 q = p.xz + vec2(sin(p.y * 1.3 - uT * 7.), cos(p.y * 1.1 - uT * 6.)) * .14 * s * s;
  float r = (1.03 + .62 * smoothstep(-.06, .3, s)) * pow(max(1. - s * s * (.35 + .65 * s), 0.), .62), e = length(q) - r * (1. + .05 * sin(p.y * 3. - uT * 11. + p.x * 2.) * s);
  vec3 l = vec3(.10, .42, .95) * exp(-cuad((c - .05) / .17)) * baseP(p.y) * (.17 + .5 * clamp(p.y / uAlto, 0., 1.));
  l += mix(vec3(.10, .20, 1.), vec3(.32, .20, .95), smoothstep(.2, .9, s)) * exp(-cuad((e + .16) / .20)) * smoothstep(-.02, .1, s) * smoothstep(1., .45, s) * .52; if (c > 0. && e < 0.) l += vec3(.05, .10, .42) * .30 * smoothstep(1., .3, s); return vec4(l * step(0., p.y), 0.); }` };
/** Vapor (o humo, con otro color): sube, se abre y se deshace. 1 = el radio de donde sale; uDenso: cuánto hay */
export const VAPOR = { caja: [[-3, 0, -3], [3, 10, 3]], u: { uDenso: 1, uTono: "#dbe9f7" }, dentro: (p) => (p[1] < 0 || p[1] > 10 ? 0 : 1.2 - Math.hypot(p[0], p[2]) / (1 + p[1] * 0.18)),
  glsl: /* glsl */`
#define CON_MEDIO
vec4 medio(vec3 p) { float s = clamp(p.y / 10., 0., 1.), a = 1. + p.y * .18; vec2 q = p.xz + vec2(sin(p.y * .7 - uT * 1.1), cos(p.y * .6 - uT * .9)) * s * 1.1; float r = length(q) / a; if (r > 1.35) return vec4(0.);
  vec3 w = vec3(q.x, p.y - uT * 2.4, q.y); float n = ruido(w * .9) * .6 + ruido(w * 2.1 + 5.) * .3 + ruido(w * 4.3 + 9.) * .1, k = smoothstep(.34, .72, n + .22 * (1. - r)) * smoothstep(1.35, .35, r) * smoothstep(0., .08, s) * smoothstep(1., .35, s) * uDenso; float luz = .62 + .38 * smoothstep(1., -1., q.x / a); return vec4(uTono * luz * k * .55, k * .60); }` };
