// Kit · Tlahcuilo: agua que dobla lo que se ve a través de ella (24 dic; sale de agua.js, el dibujo de E para la probeta, llevado a cualquier
// pieza 3D). Por cada punto se sigue un rayo: entra, se desvía con la ley de Snell (1.333), busca con qué topa adentro y sale desviado. Por eso
// lo que está dentro se ve más ancho y lo de atrás, volteado. La superficie se mece con los golpes, sube junto al vidrio y por abajo es espejo.
//
//   const F = crearFondo({ renderer, escena, camara });
//   const A = crearAgua({ fondo: F, radio: 0.0129, nivel: 0.10 });       // metros, por dentro del recipiente
//   nodoDelVaso.add(A.nodo);                                             // su origen es el centro del piso del recipiente, con y hacia arriba
//   A.nivel(m) · A.golpe({ fuerza, donde }) (el aviso de Maitl, tal cual) · A.color("#4fb4f0", 0.5) tiñe; A.color(null) vuelve al agua
// Sin color es agua, con los mismos números de color, brillo, menisco y ola que kit/agua-recipiente.js (la otra puerta, sin three).
//   en cada cuadro:  A.paso(dt); F.capturar(); renderer.render(escena, camara);
//
// Es para recipientes redondos y derechos (probeta, vaso, tubo). Al inclinar o verter sigue siendo kit/liquido.js.
// El vidrio lo pone la pieza, con renderOrder mayor que el del agua (2). Los índices no se le muestran al alumno (verificar: falta su cita).
import * as THREE from "three";
import { GLSL_FONDO } from "./fondo.js";
import { movimientoReducido } from "./ajustes.js";
const VERT = /* glsl */`varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
const FRAG = GLSL_FONDO + /* glsl */`
varying vec3 vP;
uniform mat4 uVer; uniform vec3 uOjo, uAbs, uCuerpo, uSup, uOla, uLuz, uArriba, uAbajo; uniform float uR, uY, uT, uAtras; uniform int uPasos;
// los mismos números que kit/agua-recipiente.js (allá en cm, aquí en metros): absorción por metro, la luz que el agua guarda y el tono de la superficie
vec3 absorbe(float l) { return exp(-l * uAbs); }
vec3 tono(vec3 c) { return c / (1. + .35 * c); }
const float N = 1.333;
float fres(float c) { float r = (N - 1.) / (N + 1.); r *= r; return r + (1. - r) * pow(clamp(1. - c, 0., 1.), 5.); }
float alto(vec2 q) { float r = min(length(q) / uR, 1.); return uY + .0010 * exp(-(1. - r) * uR / .0013) + dot(uOla.xy, q) / uR + uOla.z * cos(3.83 * r); }
vec3 normalY(vec2 q) { vec2 e = vec2(uR * .02, 0.); return normalize(vec3(alto(q - e.xy) - alto(q + e.xy), 2. * e.x, alto(q - e.yx) - alto(q + e.yx))); }
// el cuarto que no salió en la captura: dos tonos y una ventana de luz
vec3 cuarto(vec3 d) { float v = smoothstep(.86, .97, dot(d, uLuz)); return mix(uAbajo, uArriba, smoothstep(-.4, .8, d.y)) + vec3(.80, .92, 1.) * v * .9; }
float red(vec3 p) { vec3 q = vec3(p.xz * 1.7 + p.y * vec2(.35, .2), uT * .35 + p.y * .15); float a = abs(ruido(q * 1.6) - .5), b = abs(ruido(q * 2.7 + 9.) - .5); return pow(1. - min(1., (a + b) * 2.1), 3.); }
vec3 pantalla(vec3 p) { vec4 c = uVer * vec4(p, 1.); return vec3(c.xy / c.w * .5 + .5, c.w); }
// por el rayo, hasta l: lo primero con que topa de lo que ya está dibujado. Regresa a qué distancia (o -1)
// cubre: cuánto tapa. La profundidad de la captura no se puede suavizar (va punto por punto), así que la orilla de un objeto saldría a
// escalones: se miran los cuatro puntos de alrededor y, según cuántos son del objeto, tapa a medias. Lo que no tapa sigue de largo
float orillaDe(vec2 uv, float z, float tol) { vec2 q = uv / uPunto - .5, f = fract(q), b = (floor(q) + .5) * uPunto;
  // en el canto de un objeto su profundidad cambia mucho de un punto al vecino: la tolerancia crece con esa cuesta, o el canto sale a puntitos
  vec4 h = vec4(hondo(b), hondo(b + vec2(uPunto.x, 0.)), hondo(b + vec2(0., uPunto.y)), hondo(b + uPunto)); float m = min(min(h.x, h.y), min(h.z, h.w));
  vec4 sube = (h - m) * step(h - m, vec4(uR * .2)), i = step(abs(h - z), vec4(tol + max(max(sube.x, sube.y), max(sube.z, sube.w))));
  return smoothstep(.2, .8, mix(mix(i.x, i.y, f.x), mix(i.z, i.w, f.x), f.y)); }
float topa(vec3 o, vec3 d, float l, int pasos, float grueso, out vec3 c, out float cubre) {
  // solo cuenta pasar de «delante» a «detrás» y quedar justo en la superficie. Lo que pasa por detrás de una orilla no la toca: sin esto,
  // la piedra se embarraba a los lados
  float a = 0.; c = vec3(0.); cubre = 0.; vec3 s0 = pantalla(o); bool libre = hondo(s0.xy) >= s0.z - grueso;
  float paso = l / float(pasos), t = 0., falta = hondo(s0.xy) - s0.z;
  for (int i = 0; i < 64; i++) { if (float(i) > float(pasos) * 1.8 || t >= l) break; t = min(l, t + (falta > 0. ? clamp(falta * .5, paso * .22, paso) : paso)); vec3 s = pantalla(o + d * t); if (s.x < 0. || s.x > 1. || s.y < 0. || s.y > 1.) return -1.;      // cerca de algo, pasos cortos
    falta = hondo(s.xy) - s.z; bool tras = falta < 0.; if (tras && libre) {
      float b = t; for (int j = 0; j < 5; j++) { float m = .5 * (a + b); vec3 q = pantalla(o + d * m); if (hondo(q.xy) < q.z) b = m; else a = m; }
      s = pantalla(o + d * b); cubre = orillaDe(s.xy, s.z, 1.5 * (grueso + l / float(pasos) * .12)); if (cubre > 0.) { vec4 k = texture2D(uFondo, s.xy); if (k.a <= .5) return -1.; c = k.rgb / k.a; cubre *= smoothstep(.5, .95, k.a); if (cubre <= 0.) return -1.; return b; } }
    libre = !tras; a = t; }
  return -1.;
}
vec3 afuera(vec3 p, vec3 d) { vec3 c; float cu; if (topa(p + d * uR * .05, d, uAtras, 16, uR * .06, c, cu) > 0. && cu > .5) return c; vec3 s = pantalla(p + d * uAtras); if (s.z <= 0.) return cuarto(d);
  vec4 k = texture2D(uFondo, clamp(s.xy, .002, .998)); float dentro = step(0., s.x) * step(s.x, 1.) * step(0., s.y) * step(s.y, 1.) * step(s.z, hondo(clamp(s.xy, .002, .998)) + uR); return mix(cuarto(d), k.rgb, k.a * dentro); }
float pared(vec3 o, vec3 d) { float a = dot(d.xz, d.xz), b = dot(o.xz, d.xz), c = dot(o.xz, o.xz) - uR * uR, h = max(b * b - a * c, 0.); return a < 1e-9 ? 1e3 : (-b + sqrt(h)) / a; }
void main() {
  vec3 o = vP, d = normalize(vP - uOjo), suma = vec3(0.), paso = vec3(1.), n; float r0 = length(o.xz);
  if (o.y > alto(o.xz) + 1e-6) {                                                  // entra por el aire de arriba: baja hasta la superficie
    if (d.y > -1e-4) discard; float t = (uY - o.y) / d.y; for (int i = 0; i < 3; i++) { vec2 q = o.xz + d.xz * t; t = (alto(q * min(1., uR / max(length(q), 1e-9))) - o.y) / d.y; }
    o += d * max(t, 0.); if (length(o.xz) > uR) discard; n = normalY(o.xz); vec3 s = pantalla(o); if (hondo(s.xy) < s.z) discard;      // hay algo entre los ojos y la superficie: ya está dibujado
  } else n = r0 > uR * .98 ? normalize(vec3(o.x, 0., o.z)) : o.y < uY * .5 ? vec3(0., -1., 0.) : normalY(o.xz);
  float F = fres(dot(-d, n)); suma += tono(F * cuarto(reflect(d, n))); paso *= 1. - F; bool porArriba = n.y > .5 && o.y > uY * .5;
  if (porArriba) suma += tono(uSup * (.35 + .65 * smoothstep(.35, 1., length(o.xz) / uR)) * (1. - .8 * abs(d.y)));
  d = refract(d, n, 1. / N);
  float orilla = exp(-abs(vP.y - uY - uR * .05) / (uR * .06)) * step(uR * .97, r0), recorre = 0.; bool fin = false;
  for (int v = 0; v < 3; v++) {
    o += d * uR * .002; float tp = pared(o, d), ty = d.y < 0. ? -o.y / d.y : 1e3, ts = d.y > 1e-4 ? (uY - o.y) / d.y : 1e3; if (d.y > 1e-4) for (int i = 0; i < 2; i++) { vec2 q = o.xz + d.xz * ts; ts = (alto(q * min(1., uR / max(length(q), 1e-9))) - o.y) / d.y; }
    float t = min(tp, min(ty, max(ts, 0.))); vec3 c; float cu; float h = v < 2 ? topa(o, d, t, uPasos, uR * .04, c, cu) : -1.;
    if (h > 0.) { recorre += h; vec3 p = o + d * h; c *= 1. + 1.1 * red(p / uR) * (.4 + .6 * exp(-(uY - p.y) / (uR * 6.))); suma += paso * cu * c * absorbe(recorre); paso *= 1. - cu; if (cu > .995) { fin = true; break; } o = p + d * uR * .02; continue; }      // orilla: lo que no tapa sigue de largo
    recorre += t; o += d * t;
    if (t == ts) { suma += paso * absorbe(recorre) * tono(uSup * (.35 + .65 * smoothstep(.35, 1., length(o.xz) / uR)) * (1. - .8 * abs(d.y))) * .6; n = -normalY(o.xz); vec3 s = refract(d, n, N); if (s == vec3(0.)) { d = reflect(d, n); continue; } float f2 = fres(dot(-s, -n) < 0. ? dot(s, -n) : 1.); suma += paso * absorbe(recorre) * afuera(o, s) * (1. - f2); fin = true; break; }
    if (t == ty) { suma += paso * absorbe(recorre) * afuera(o - d * uR * .1, d); fin = true; break; }
    n = -normalize(vec3(o.x, 0., o.z)); vec3 s = refract(d, n, N); if (s == vec3(0.)) { d = reflect(d, n); continue; }
    suma += paso * absorbe(recorre) * afuera(o, s); fin = true; break;
  }
  if (!fin) suma += paso * cuarto(d) * absorbe(recorre);
  float hondoY = max(uY - vP.y, 0.) * 100.; vec3 q = vP / uR;
  suma += tono(uCuerpo * (1. - exp(-.55 * recorre * 100.)) * (.42 + 1.15 * exp(-.42 * hondoY)) * (.86 + .55 * red(vec3(q.x * .8, q.y * .35, q.z * .8))));       // la luz que el agua guarda, con su red
  suma += tono(mix(uSup * 2., vec3(1.), .5) * orilla * .45);                               // la raya del agua contra el vidrio
  gl_FragColor = vec4(suma + (azar(gl_FragCoord.xy) - .5) / 255., 1.);
  #include <colorspace_fragment>
}`;
const PASOS = { ligera: 10, media: 14, alta: 22, deluxe: 32 }, G = 9.81;
export function crearAgua({ fondo, radio = 0.02, nivel = 0.05, color = null, turbia = 0.5, luz = [-0.62, 0.42, 0.66], arriba = "#1b3352", abajo = "#070d18", calidad = "alta", atras = 0.25 } = /** @type {Record<string, any>} */ ({})) {
  if (!fondo) throw new Error("agua: falta el fondo (crearFondo de kit/fondo.js)"); if (!(radio > 0)) throw new Error("agua: el radio debe ser mayor que cero, en metros");
  const U = { ...fondo.U, uVer: { value: new THREE.Matrix4() }, uOjo: { value: new THREE.Vector3() }, uAbs: { value: new THREE.Vector3(9, 2.2, 1) }, uCuerpo: { value: new THREE.Vector3(0.010, 0.078, 0.125) }, uSup: { value: new THREE.Vector3(0.16, 0.40, 0.52) }, uOla: { value: new THREE.Vector3() }, uLuz: { value: new THREE.Vector3(...luz).normalize() }, uArriba: { value: new THREE.Color(arriba) }, uAbajo: { value: new THREE.Color(abajo) },
    uR: { value: radio }, uY: { value: nivel }, uT: { value: 0 }, uAtras: { value: atras }, uPasos: { value: PASOS[calidad] ?? 22 } };
  const geo = new THREE.CylinderGeometry(radio, radio, 1, 56, 1), mat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: true }), malla = new THREE.Mesh(geo, mat); geo.translate(0, 0.5, 0);
  // la malla mide 1 de alto y el dibujo trabaja en metros: el alto se pone en los vértices, no en la escala
  const p = geo.attributes.position, base = Float32Array.from(p.array), ALZA = radio * 0.3; let puesto = -1; malla.name = "agua"; malla.renderOrder = 2; malla.frustumCulled = false; fondo.sin(malla);
  const ponAlto = (y) => { if (Math.abs(y - puesto) < 1e-7) return; puesto = y; for (let i = 0; i < p.count; i++) p.setY(i, base[i * 3 + 1] * (y + ALZA)); p.needsUpdate = true; malla.visible = y > 1e-5; }; ponAlto(nivel);
  // el vaivén: dos inclinaciones y una ola redonda, con la rapidez que da la gravedad a ese radio (ω² = g·κ, κ = 1.84/r y 3.83/r)
  const om = [Math.sqrt(G * 1.84 / radio), Math.sqrt(G * 1.84 / radio), Math.sqrt(G * 3.83 / radio)], AM = [3.4, 3.4, 4.6], o = [0, 0, 0], v = [0, 0, 0], tope = 0.0016; let meta = nivel;
  // sin color es agua, con los números de kit/agua-recipiente.js. Con color (un líquido teñido), la absorción y la luz guardada salen de él
  const kc = new THREE.Color(), tinta = (/** @type {any} */ c, /** @type {number} */ tu) => { if (c === null || c === undefined) { U.uAbs.value.set(9, 2.2, 1); U.uCuerpo.value.set(0.010, 0.078, 0.125); U.uSup.value.set(0.16, 0.40, 0.52); return; }
    kc.set(c); U.uAbs.value.set(1 - kc.r, 1 - kc.g, 1 - kc.b).multiplyScalar(tu / radio); U.uCuerpo.value.set(kc.r * kc.r, kc.g * kc.g, kc.b * kc.b).multiplyScalar(0.45); U.uSup.value.set(kc.r, kc.g, kc.b).multiplyScalar(0.6); }; tinta(color, turbia);
  malla.onBeforeRender = (_r, _e, cam) => { U.uVer.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).multiply(malla.matrixWorld); U.uOjo.value.setFromMatrixPosition(cam.matrixWorld).applyMatrix4(inv.copy(malla.matrixWorld).invert()); }; const inv = new THREE.Matrix4();
  const A = { nodo: malla, U, get alturaAhora() { return U.uY.value; }, quieta: () => Math.max(...o.map(Math.abs), ...v.map((q, i) => Math.abs(q) / om[i])) < radio * 5e-4 && Math.abs(meta - U.uY.value) < 1e-6,
    nivel(m) { if (Number.isFinite(m)) meta = Math.max(0, m); }, color(c, t) { if (t >= 0) turbia = t; tinta(c, turbia); }, calidad(c) { U.uPasos.value = PASOS[c] ?? 22; },
    /** algo la tocó: con el aviso de contacto de Maitl, o { fuerza } @param {{ fuerza?: number, que?: string, donde?: { x: number, z: number } }} c */
    golpe({ fuerza = 0.5, que = "", donde } = {}) { if (movimientoReducido()) return; const f = Math.min(1, Math.max(0, fuerza)); let x = 1, z = 1; if (donde) { const q = malla.worldToLocal(new THREE.Vector3(donde.x, 0, donde.z)), l = Math.max(Math.hypot(q.x, q.z), radio * 0.2); x = q.x / l; z = q.z / l; }
      // m/s a toda fuerza, como en la probeta: al entrar 3.2 cm/s de lado, 1.8 al fondo y −6.2 el anillo; al salir, −1.2 el anillo; lo demás (un toque), 1.2 y −1.6
      const [lado, hondo, anillo] = que === "sale_agua" ? [0, 0, -0.012] : que === "entra_agua" || que === "" ? [0.032, 0.018, -0.062] : [0.012, 0.012, -0.016]; v[0] += f * lado * x; v[1] += f * hondo * z; v[2] += f * anillo; },
    mece(ax, az = 0) { if (movimientoReducido()) return; v[0] -= ax * radio * 0.02; v[1] -= az * radio * 0.02; },                                        // el vaso se movió: aceleración en m/s²
    paso(dt) {
      if (!(dt > 0)) return false; dt = Math.min(dt, 0.1); const n = Math.ceil(dt * 480), h = dt / n; if (!movimientoReducido()) U.uT.value += dt;
      for (let k = 0; k < n; k++) for (let i = 0; i < 3; i++) { v[i] += (-om[i] * om[i] * o[i] - 2 * AM[i] * v[i]) * h; o[i] += v[i] * h; if (Math.abs(o[i]) > tope) { o[i] = Math.sign(o[i]) * tope; v[i] *= -0.2; } }
      U.uOla.value.set(o[0], o[1], o[2]); U.uY.value += (meta - U.uY.value) * (1 - Math.exp(-dt * 30)); if (Math.abs(meta - U.uY.value) < 1e-6) U.uY.value = meta; ponAlto(U.uY.value); return !A.quieta();
    }, quitar() { fondo.con(malla); malla.removeFromParent(); geo.dispose(); mat.dispose(); } };
  return A;
}
