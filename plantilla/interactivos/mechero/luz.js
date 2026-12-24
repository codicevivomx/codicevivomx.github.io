// La luz del mechero (24 dic, etapa 1 de la pieza modelo): el laboratorio está en penumbra y lo que ilumina es la flama.
// Aquí vive todo lo que depende de esa luz: el material de las piezas (metal que refleja la flama, la ventana y la mesa; hule,
// madera, cartón y plástico), la mesa de resina oscura con su sombra y su reflejo, y el laboratorio desenfocado del fondo.
//
//   const LUZ = crearLuz({ escena, renderer });
//   LUZ.vestir(raiz)            pasa los materiales del kit (kit/npr.js) a los de aquí; se llama al colgar mallas nuevas
//   LUZ.materialNPR(m)          el materialNPR del kit, ya vestido (para lo que crean la página y las prácticas)
//   LUZ.cuadro({ boca, brillo, cerillo, camara, alto, dt, t })   en cada cuadro que se dibuja; brillo viene de MQ.brillo() (quemador.js)
//
// Sin contornos de tinta: en penumbra las orillas las dibujan los reflejos, y cada casco era otra copia de la geometría.
// Para no gastar cuadros: una sola luz calculada por pixel, la sombra se vuelve a dibujar solo si algo se movió, y el resplandor
// de la flama se suma dentro de la mesa y del fondo (no es otra capa transparente encima).
import * as THREE from "three";
import { materialNPR as npr, uAtenuar } from "../kit/npr.js";
import { movimientoReducido } from "../kit/ajustes.js";

const CAPA = 3;                                        // lo que hace sombra (la 1 es del temblor y la 2 de kit/sombra.js)
const SOMBRA_PX = 512, SOMBRA_M = 0.42, SOMBRA_C = new THREE.Vector2(0.05, -0.05);   // la sombra: textura, medio lado y centro (m)
const LUZ_ALTO = 0.045;                                // m sobre la boca: de dónde sale la sombra

// de qué está hecho cada color del modelo: [metal, rugosidad, deja pasar luz, veta]
const HECHO = {
  "9B9B98": [1, 0.26, 0, 0], D6D2C8: [1, 0.2, 0, 0], B9B8B3: [1, 0.22, 0, 0], CBCCCA: [1, 0.3, 0, 0], C9A227: [1, 0.2, 0, 0],   // acero, zinc, collarín niquelado, tubo de aluminio, latón
  "8E9196": [1, 0.3, 0, 0], B9BCC2: [1, 0.25, 0, 0], "8D949E": [1, 0.34, 0, 0],   // nicromo, resorte, soporte del alambre
  D2A662: [0, 0.38, 0.75, 0], D9694F: [0, 0.3, 0.1, 0], "2B2D33": [0, 0.5, 0, 0],   // manguera de látex, palanca de plástico, negro mate
  F2E3B3: [0, 0.95, 0.12, 0.3], FFFAEE: [0, 0.95, 0.12, 0.2], E3C48E: [0, 0.8, 0.1, 1], C89B62: [0, 0.75, 0, 1], B5523B: [0, 0.95, 0, 0.4],   // cartón, madera y cabeza del cerillo
};
const hechoDe = (hex, metal) => HECHO[hex] || [metal ? 1 : 0, metal ? 0.28 : 0.6, 0, 0];

// ---------------------------------------------------------------- la luz (compartida por piezas, mesa y fondo)
const U = {
  uFl: { value: new THREE.Vector3(0, 0.137, 0) }, uFlA: { value: 0.1 }, uFlC: { value: new THREE.Vector3() },     // boca (m), alto de lo que brilla (m), luz de la flama
  uCe: { value: new THREE.Vector3(0, -9, 0) }, uCeC: { value: new THREE.Vector3() },                              // el cerillo encendido
  uAmb: { value: new THREE.Vector3() }, uVen: { value: new THREE.Vector3() },                                     // la penumbra y la ventana
  uAtenuar, uPx: { value: 0 },                                                                                    // m que mide 3/4 de pixel a 1 m de la cámara
};
const LUZ_GLSL = /* glsl */`
uniform vec3 uFl, uFlC, uCe, uCeC, uAmb, uVen; uniform float uFlA, uAtenuar;
const vec3 RESINA = vec3(0.032, 0.041, 0.058);
// la luz que llega a p por la cara n: cae con la distancia; "orilla" la deja dar vuelta un poco, porque la flama no es un punto
vec3 deLlama(vec3 p, vec3 n, float orilla) {
  vec3 L = uFl + vec3(0.0, uFlA * 0.45, 0.0) - p, M = uCe - p; float d = dot(L, L) + 0.0006, e = dot(M, M) + 0.0003;
  vec3 c = uFlC * (max(dot(n, L) / sqrt(d) + orilla, 0.0) / (1.0 + orilla) * 0.0049 / d);
  if (uCeC.x > 0.0) c += uCeC * (max(dot(n, M) / sqrt(e) + orilla, 0.0) / (1.0 + orilla) * 0.0049 / e);
  return c;
}
// qué tan cerca pasa de la flama el rayo que sale de p hacia r (0 lejos, 1 encima)
float pasa(vec3 p, vec3 r, float ru) {
  vec2 a = uFl.xz - p.xz; float t = dot(a, r.xz) / max(dot(r.xz, r.xz), 0.02);
  if (t <= 0.0) return 0.0;
  float y = p.y + r.y * t, dx = length(a - r.xz * t), dy = max(max(uFl.y + 0.01 - y, y - uFl.y - uFlA), 0.0);
  float ang = max(length(vec2(dx, dy)) - 0.006, 0.0) / max(t, 0.03);
  return 1.0 / (1.0 + ang * ang / (ru * ru));
}
// el cuarto que se refleja: techo oscuro, la ventana con su cruceta y, hacia abajo, la mesa iluminada
vec3 cuarto(vec3 p, vec3 r, float ru) {
  vec3 c = uAmb * mix(0.22, 0.75, smoothstep(-0.3, 0.9, r.y));
  const vec3 W = vec3(-0.707, 0.354, 0.612), WX = vec3(0.655, 0.0, 0.756);
  float w = dot(r, W);
  if (w > 0.05) {
    vec2 q = vec2(dot(r, WX), dot(r, cross(WX, W))) / w; float s = 0.05 + ru * 0.5;
    vec2 k = smoothstep(vec2(0.34, 0.52) + s, vec2(0.34, 0.52) - s, abs(q)), m = smoothstep(0.0, s * 0.8, abs(q));
    c += uVen * k.x * k.y * (0.35 + 0.65 * m.x * m.y);
  }
  if (r.y < 0.0) {
    vec3 e = vec3(r.x, -r.y, r.z); float we = dot(e, W);                       // la ventana, vista otra vez en el brillo de la mesa: es la raya azul de los tubos
    if (we > 0.05) { vec2 q = vec2(dot(e, WX), dot(e, cross(WX, W))) / we; float s = 0.09 + ru * 0.6; vec2 k = smoothstep(vec2(0.34, 0.6) + s, vec2(0.34, 0.6) - s, abs(q)); c += uVen * k.x * k.y * 0.5; }
    float t = p.y / max(-r.y, 0.02); vec3 q = p + r * min(t, 1.0); q.y = 0.0;
    c = c * 0.75 + RESINA * 2.6 * deLlama(q, vec3(0.0, 1.0, 0.0), 0.0) * smoothstep(0.0, 0.12, -r.y);
  }
  return c;
}
vec3 aPantalla(vec3 x) { x = max(x, 0.0); return clamp(x * (2.51 * x + 0.03) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
vec3 grano() { return vec3((fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0); }   // sin esto, lo oscuro se ve en franjas
float quinta(float x) { float y = x * x; return y * y * x; }
#ifdef APARTE
vec3 aSRGB(vec3 x) { vec3 a = sqrt(x), b = sqrt(a); return max(0.585122381 * a + 0.783140355 * b - 0.368262736 * sqrt(b), 0.0); }   // la curva sRGB con raíces, sin pow
#endif
vec3 atenuado(vec3 c, float k) { float g = dot(c, vec3(0.299, 0.587, 0.114)); return mix(c, vec3(g) * 0.45 + 0.02, k); }`;

// ---------------------------------------------------------------- las piezas
const VS = /* glsl */`
varying vec3 vN, vP, vO; uniform float uPx, uDelgado;
#ifdef JUNTO
attribute vec3 aColor; attribute vec4 aSup, aMas; varying vec3 vColor; varying vec4 vSup; varying float vMol;
#endif
#include <morphtarget_pars_vertex>
void main() {
  vec3 transformed = position, objectNormal = normal;
  #include <morphtarget_vertex>
  #include <morphnormal_vertex>
  #ifdef JUNTO
  vColor = aColor; vSup = aSup; vMol = aMas.y;
  #endif
  vec4 w = modelMatrix * vec4(transformed, 1.0);
  vP = w.xyz; vO = transformed; vN = mat3(modelMatrix) * objectNormal;
  if (uDelgado > 0.0) w.xyz += normalize(vN) * max(uPx * distance(cameraPosition, vP) - uDelgado, 0.0);   // un alambre de lejos: nunca menos de pixel y medio, o se ve cortado
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
const FS = /* glsl */`
${LUZ_GLSL}
varying vec3 vN, vP, vO;
#ifdef JUNTO
varying vec3 vColor; varying vec4 vSup; varying float vMol; uniform float uElegida;
#define COLOR vColor
#define SUP vSup
#define MOL vMol
#define ATENUAR (uAtenuar * (1.0 - uElegida))
#else
uniform vec3 uColor; uniform vec4 uSup; uniform float uMol;
#define COLOR uColor
#define SUP uSup
#define MOL uMol
#define ATENUAR uAtenuar
#endif
uniform float uOpacidad;
void main() {
  vec3 n = normalize(vN), v = normalize(cameraPosition - vP); if (dot(n, v) < 0.0) n = -n;
  float m = SUP.x, ru = SUP.y;
  if (MOL > 0.5) {                                                 // moleteado: rayitas a lo largo que giran con el collarín
    float a = atan(vO.z, vO.x) * 40.0; vec3 g = normalize(cross(vec3(0.0, 1.0, 0.0), n) + 1e-4);
    n = normalize(n + g * cos(a) * 0.5 * clamp(1.3 - fwidth(a) * 0.5, 0.0, 1.0));
  }
  float nv = max(dot(n, v), 0.0), piso = 0.45 + 0.55 * smoothstep(0.0, 0.014, vP.y);
  vec3 alb = COLOR;
  if (SUP.w > 0.0) alb *= 1.0 - SUP.w * 0.28 * (0.5 + 0.5 * sin(vO.x * 900.0 + sin(vO.z * 2600.0) * 1.4 + sin(vO.x * 170.0) * 3.0)) * clamp(1.4 - length(fwidth(vO)) * 1500.0, 0.0, 1.0);   // la veta
  // lo que ilumina: la flama, la luz que rebota de la mesa alrededor del mechero, y la penumbra
  vec2 lejos = vP.xz - uFl.xz; float reb = 0.03 / (1.0 + dot(lejos, lejos) * 45.0) * (0.55 - 0.45 * n.y);
  vec3 luz = deLlama(vP, n, 0.12) + uFlC * reb + uAmb * (0.62 + 0.38 * n.y);
  if (SUP.z > 0.0) luz += SUP.z * (deLlama(vP, -n, 0.9) * 0.8 + deLlama(vP, n, 0.9) * 0.35);      // el hule y el cartón se encienden por dentro
  vec3 F0 = mix(vec3(0.04), alb, m), F = F0 + (1.0 - F0) * quinta(1.0 - nv) * (1.0 - ru * 0.75);
  vec3 r = reflect(-v, n);
  vec3 esp = cuarto(vP, r, ru) + uFlC * 0.55 * pasa(vP, r, 0.03 + ru * 0.45) * mix(1.0, 1.0 - ru, 0.6);
  vec3 c = (alb * (1.0 - m) * luz + F * esp + alb * m * luz * 0.24) * piso;
  float a = uOpacidad;
  if (a < 1.0) a = clamp(a * 0.55 + max(F.x * 1.6, dot(F * esp, vec3(0.6))), 0.0, 1.0);            // el vidrio: casi solo sus reflejos
  gl_FragColor = vec4(aPantalla(atenuado(c, ATENUAR)), a);
  #include <colorspace_fragment>
  gl_FragColor.rgb += grano();
}`;

// ---------------------------------------------------------------- la mesa y el fondo
const VS_P = "varying vec3 vP; varying vec2 vUv; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }";
// el resplandor: la flama se riega un poco en el aire y en el ojo (se suma aquí, sin otra capa encima)
const RESPLANDOR = /* glsl */`
vec3 resplandor(vec3 p) {                                           // lo que se ve al pasar cerca de una línea que brilla, de la boca a la punta
  vec3 d = normalize(p - cameraPosition); vec2 a = uFl.xz - cameraPosition.xz; float t = dot(a, d.xz) / max(dot(d.xz, d.xz), 0.02);
  if (t <= 0.0) return vec3(0.0);
  float y = cameraPosition.y + d.y * t - uFl.y, r = sqrt(dot(a - d.xz * t, a - d.xz * t) + 0.00028);
  float g = atan(uFlA * 0.68 * r, r * r - (uFlA * 0.8 - y) * (y - uFlA * 0.12)) / r * 0.0055;      // suma de los dos arcotangentes, en uno
  return uFlC * (0.05 * g * g + 0.0035 * g);
}`;
// APARTE: la mesa y la pared pintadas en su propia imagen, a la mitad de puntos (ver `ahorrar`)
const SALIDA = /* glsl */`gl_FragColor = vec4(aPantalla(atenuado(c + resplandor(vP), uAtenuar * 0.6)), 1.0);
  #ifdef APARTE
  gl_FragColor.rgb = aSRGB(gl_FragColor.rgb);
  #else
  #include <colorspace_fragment>
  #endif
  gl_FragColor.rgb += grano();`;
const FS_MESA = /* glsl */`
${LUZ_GLSL}${RESPLANDOR}
varying vec3 vP; uniform sampler2D uSombra; uniform vec3 uSom;
void main() {
  vec3 v = normalize(cameraPosition - vP); vec2 q = vP.xz - uFl.xz; float lejos = length(q);
  vec2 uv = (vP.xz - uSom.xy) / (2.0 * uSom.z) + 0.5;
  vec4 s = texture2D(uSombra, uv, clamp(0.6 + lejos * 9.0, 0.6, 3.4)); float ao = texture2D(uSombra, uv, 3.6).g;
  float dentro = step(max(abs(uv.x - 0.5), abs(uv.y - 0.5)), 0.495);
  vec3 up = vec3(0.0, 1.0, 0.0), luz = deLlama(vP, up, 0.0) * (1.0 - 0.9 * s.r * dentro) + uAmb;
  luz *= 1.0 - 0.6 * ao * dentro;
  // la resina refleja: el cuarto, la flama estirada y el propio mechero parado sobre ella
  vec3 r = vec3(-v.x, v.y, -v.z); float F = 0.05 + 0.95 * quinta(1.0 - v.y);
  vec3 esp = cuarto(vP, r, 0.12);
  float t = -dot(q, r.xz) / max(dot(r.xz, r.xz), 0.001), y = r.y * t, dx = length(q + r.xz * t);
  float tubo = t > 0.0 ? (1.0 - smoothstep(0.0055, 0.0075 + t * 0.03, dx)) * smoothstep(uFl.y + 0.014, uFl.y - 0.006, y) : 0.0;
  float brillo = pasa(vP, r, 0.04 + 0.03 * t);
  esp = mix(esp, uFlC * 0.02 + uAmb * 0.8, tubo) + uFlC * 0.85 * brillo * brillo * (1.0 - tubo);
  vec3 c = RESINA * luz * 0.95 + esp * F * (1.0 - 0.75 * ao * dentro);
  c = mix(c, uAmb * 0.11, smoothstep(0.4, 2.0, lejos));                // a lo lejos la mesa se pierde en lo oscuro
  ${SALIDA}
}`;
const FS_FONDO = /* glsl */`
${LUZ_GLSL}${RESPLANDOR}
varying vec3 vP; varying vec2 vUv; uniform sampler2D uLab;
void main() {
  vec3 lab = texture2D(uLab, vUv).rgb; lab *= lab * (lab * 0.305 + 0.695); lab = mix(vec3(dot(lab, vec3(0.3, 0.55, 0.15))), lab, 0.4);
  vec3 c = lab * (uAmb * 5.5 + uFlC * 0.012) * mix(0.3, 1.0, smoothstep(-0.1, 0.9, vP.y));   // la pared: la penumbra, y un poco de la luz de la flama
  ${SALIDA}
}`;

/** @param {{ escena: any, renderer: any }} o */
export function crearLuz({ escena, renderer }) {
  // ---- los materiales
  const planos = new Map();
  const uSup = (m) => ({ value: new THREE.Vector4(...hechoDe(m.userData.hex, m.uniforms?.uMetal?.value > 0.5)) });
  function convertir(m) {
    if (!m?.isShaderMaterial || !m.uniforms.uSol || m.userData.luz) return m;
    m.userData.luz = true; m.vertexShader = VS; m.fragmentShader = FS;
    Object.assign(m.uniforms, U, { uDelgado: { value: m.userData.delgado || 0 } }, m.defines?.JUNTO ? {} : { uSup: uSup(m), uMol: { value: m.userData.moleteado ? 1 : 0 } });
    m.needsUpdate = true;
    return m;
  }
  // los grabados planos eran de un color fijo: en lo oscuro parecerían encendidos
  function plano(m, geo) {
    if (planos.has(m)) return planos.get(m);
    const junto = !!m.vertexColors;
    const n = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, side: m.side, defines: junto ? { JUNTO: 1 } : {},
      uniforms: { ...U, uDelgado: { value: 0 }, uOpacidad: { value: 1 }, ...(junto ? { uElegida: { value: 0 } } : { uColor: { value: m.color }, uSup: { value: new THREE.Vector4(0, 0.9, 0, 0) }, uMol: { value: 0 } }) } });
    n.name = m.name; n.userData = { ...m.userData, luz: true };
    if (junto) { geo.setAttribute("aColor", geo.attributes.color); pintarSup(geo, () => [0, 0.9, 0, 0]); }
    planos.set(m, n); return n;
  }
  const c0 = new THREE.Color();
  function pintarSup(geo, de) {                         // de qué está hecho cada vértice de una malla juntada
    const C = geo.attributes.aColor, S = geo.attributes.aSombra, n = C.count, sup = new Uint8Array(n * 4); let antes = "", h = [0, 0, 0, 0];
    for (let i = 0; i < n; i++) {
      const k = `${C.getX(i)},${C.getY(i)},${C.getZ(i)}`;
      if (k !== antes) { antes = k; c0.setRGB(C.getX(i), C.getY(i), C.getZ(i)); h = de(c0.getHexString().toUpperCase(), !!S && S.getW(i) > 0.5).map((x) => Math.round(x * 255)); }
      sup.set(h, i * 4);
    }
    geo.setAttribute("aSup", new THREE.BufferAttribute(sup, 4, true));
    if (!geo.attributes.aMas) geo.setAttribute("aMas", new THREE.BufferAttribute(new Uint8Array(n * 4), 4, true));
  }
  const sombrean = new Set();
  function vestir(raiz) {
    raiz?.traverse((o) => {
      if (!o.isMesh || o.userData.cvContorno || !o.material?.visible) return;
      const m = o.material, tipo = m.userData?.tipo;
      if (m.isMeshBasicMaterial && (o.name === "cv_junta_plano" || tipo === "plano") && !m.map && !m.transparent) o.material = plano(m, o.geometry);
      else if (m.isShaderMaterial && m.uniforms.uSol) { convertir(m); if (m.defines?.JUNTO && !o.geometry.attributes.aSup) pintarSup(o.geometry, hechoDe); }
      else return;
      if (!m.transparent) { o.layers.enable(CAPA); sombrean.add(o); }
    });
  }

  // ---- la sombra: r, lo que tapa la flama (proyectado sobre la mesa); g, lo que está apoyado (visto desde arriba)
  const rt = new THREE.WebGLRenderTarget(SOMBRA_PX, SOMBRA_PX, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, depthBuffer: false });
  const uL = { value: new THREE.Vector3() }, uSom = { value: new THREE.Vector3(SOMBRA_C.x, SOMBRA_C.y, SOMBRA_M) };
  const deSombra = (canal, tope, vert) => new THREE.ShaderMaterial({ side: THREE.DoubleSide, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
    uniforms: { uL, uSom }, vertexShader: `uniform vec3 uL, uSom; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vec2 q; ${vert} gl_Position = modelMatrix[3].y > ${tope} ? vec4(2.0, 2.0, 0.0, 1.0) : vec4((q - uSom.xy) / uSom.z, 0.0, 1.0); }`,   // lo que está más arriba no cuenta
    fragmentShader: `void main() { gl_FragColor = vec4(${canal}, 1.0); }` });
  const matProy = deSombra("1.0, 0.0, 0.0", "uL.y", "q = uL.xz + (w.xz - uL.xz) * uL.y / max(uL.y - w.y, 0.012);");
  const matAlto = deSombra("0.0, 1.0, 0.0", "0.05", "q = w.xz;");
  const camS = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); camS.layers.set(CAPA);
  let huella = NaN, tSombra = -1e9, debe = false;
  function sombra() {
    let h = 0, i = 1;
    for (const o of sombrean) { let ve = true; for (let p = o; p && ve; p = p.parent) ve = p.visible; const e = o.matrixWorld.elements; i++; h += ve ? (e[12] * 3.1 + e[13] * 7.7 + e[14] * 5.3 + e[0] + e[2] * 1.7 + e[5] * 2.3 + e[8] * 1.3 + 0.37) * (1 + (i % 17)) : i; }
    debe = Math.abs(h - huella) >= 1e-7; if (!debe) return;
    const ya = performance.now(); if (telon.visible && ya - tSombra < 80) return;      // en un equipo modesto la sombra va a 12 por segundo, y la última siempre llega
    tSombra = ya; debe = false; huella = h; uL.value.copy(U.uFl.value); uL.value.y += LUZ_ALTO;
    const antes = renderer.getRenderTarget(), auto = renderer.autoClear, a0 = renderer.getClearAlpha(), om = escena.overrideMaterial;
    renderer.autoClear = false; renderer.setClearAlpha(0); renderer.setRenderTarget(rt); renderer.clear();
    for (const m of [matProy, matAlto]) { escena.overrideMaterial = m; renderer.render(escena, camS); }
    escena.overrideMaterial = om; renderer.setRenderTarget(antes); renderer.autoClear = auto; renderer.setClearAlpha(a0);
    vista.sombras++;
  }

  // ---- la mesa y el laboratorio
  const mesa = new THREE.Mesh(new THREE.CircleGeometry(2.39, 96).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ vertexShader: VS_P, fragmentShader: FS_MESA, uniforms: { ...U, uSombra: { value: rt.texture }, uSom } }));
  mesa.position.y = -0.0001; mesa.name = "mesa"; mesa.raycast = () => {}; mesa.renderOrder = -1; escena.add(mesa);
  // laboratorio.webp: la pared del laboratorio de la portada (plantilla/pagina, carril F), oscurecida y fuera de foco. Da la vuelta
  // cuatro veces en espejo, para que haya cuarto hacia donde se gire la cámara
  const lab = new THREE.TextureLoader().load("laboratorio.webp", () => vista.alCargar?.()); lab.wrapS = THREE.MirroredRepeatWrapping; lab.wrapT = THREE.ClampToEdgeWrapping;
  const fondo = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 3.6, 48, 1, true), new THREE.ShaderMaterial({ vertexShader: VS_P.replace("vUv = uv;", "vUv = vec2(uv.x * 4.0 + 1.247, (position.y + 0.9) / 1.77);"), fragmentShader: FS_FONDO, side: THREE.BackSide, depthWrite: false, uniforms: { ...U, uLab: { value: lab } } }));
  fondo.position.y = 0.3; fondo.name = "laboratorio"; fondo.raycast = () => {}; fondo.renderOrder = -2; fondo.frustumCulled = false;
  escena.add(fondo);

  // ---- equipos modestos: la mesa y la pared, que llenan la pantalla y son suaves, se pintan aparte a la mitad de puntos por lado y se
  // ponen de fondo. Los objetos, la flama y los textos siguen a todos sus puntos. Es la cuarta parte del trabajo en casi toda la pantalla
  const atras = new THREE.Scene(), rtA = new THREE.WebGLRenderTarget(2, 2, { depthBuffer: false }), uTam = { value: new THREE.Vector2(1, 1) };
  for (const o of [fondo, mesa]) { const { vertexShader, fragmentShader, side, uniforms } = o.material, m = new THREE.ShaderMaterial({ vertexShader, fragmentShader, side, uniforms, defines: { APARTE: 1 }, depthTest: false, depthWrite: false }), c = new THREE.Mesh(o.geometry, m); c.position.copy(o.position); c.renderOrder = o.renderOrder; c.frustumCulled = false; atras.add(c); }
  const telon = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { uAtras: { value: rtA.texture }, uTam, uLineal: { value: 0 } },
    vertexShader: "void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }", fragmentShader: "uniform sampler2D uAtras; uniform vec2 uTam; uniform float uLineal; void main() { vec3 c = texture2D(uAtras, gl_FragCoord.xy / uTam).rgb; if (uLineal > 0.5) c *= c * (c * 0.305306 + 0.682171) + 0.012523; gl_FragColor = vec4(c, 1.0); }" }));
  telon.onBeforeRender = () => { const rt = renderer.getRenderTarget(); telon.material.uniforms.uLineal.value = rt && !rt.isXRRenderTarget && rt.texture.colorSpace === THREE.SRGBColorSpace ? 1 : 0; };      // como en flama.js
  telon.name = "telon"; telon.raycast = () => {}; telon.renderOrder = -3; telon.frustumCulled = false; telon.visible = false; escena.add(telon);
  function ahorrar(si) { telon.visible = !!si; mesa.visible = fondo.visible = !si; }
  function pintarAtras(camara) {
    const { width: w, height: h } = renderer.domElement, a = Math.ceil(w / 2), b = Math.ceil(h / 2); if (rtA.width !== a || rtA.height !== b) rtA.setSize(a, b);
    uTam.value.set(w, h); const antes = renderer.getRenderTarget(), auto = renderer.autoClear; renderer.autoClear = true; renderer.setRenderTarget(rtA); renderer.render(atras, camara); renderer.setRenderTarget(antes); renderer.autoClear = auto;
  }

  // ---- cada cuadro
  const AMB = new THREE.Vector3(0.7, 0.84, 1.14), AMARILLA = new THREE.Vector3(1, 0.47, 0.13), AZUL = new THREE.Vector3(0.2, 0.42, 1);
  let ojo = 1;                                          // el ojo se acostumbra: con menos flama se ve más la penumbra
  function cuadro({ boca, brillo, cerillo, camara, alto: px, dt = 0.016, t = 0 }) {
    U.uPx.value = 1.5 * Math.tan(THREE.MathUtils.degToRad(camara.fov) / 2) / px;
    const { amarilla, azul, alto } = brillo, quieto = movimientoReducido();
    // la misma respiración que dibuja la flama (flama.js), y su vaivén mueve de lugar la luz
    const viva = quieto ? 0 : amarilla, f = 1 + viva * (0.07 * Math.sin(t * 9.1) * Math.sin(t * 5.3 + 1.1) + 0.05 * Math.sin(t * 23.7) * Math.sin(t * 7.9)) * 1.6;
    U.uFl.value.copy(boca); U.uFl.value.x += viva * 0.0035 * Math.sin(t * 8.3); U.uFl.value.z += viva * 0.0025 * Math.sin(t * 6.1 + 1.3);
    U.uFlA.value = Math.max(0.01, alto * 0.86);
    U.uFlC.value.copy(AMARILLA).multiplyScalar(13 * amarilla * f * (0.35 + 0.65 * alto / 0.15)).addScaledVector(AZUL, 3.4 * azul);
    const c = cerillo?.prendido ? 2.6 * (quieto ? 1 : 0.9 + 0.1 * Math.sin(t * 17) * Math.sin(t * 11.3)) : 0;
    U.uCeC.value.copy(AMARILLA).multiplyScalar(c); if (c) U.uCe.value.copy(cerillo.cabeza).setY(cerillo.cabeza.y + 0.012);
    const meta = 1 - Math.min(1, amarilla + 0.45 * azul + 0.3 * Math.min(1, c));
    ojo += (meta - ojo) * (1 - Math.exp(-dt / 0.7));
    U.uAmb.value.copy(AMB).multiplyScalar(0.1 + 0.17 * ojo); U.uVen.value.copy(AMB).multiplyScalar(0.7 + 0.8 * ojo);
    escena.updateMatrixWorld(); sombra(); if (telon.visible) pintarAtras(camara);
    return debe || Math.abs(meta - ojo) > 0.01;
  }
  const vista = { vestir, materialNPR: (m, perfil) => convertir(npr(m, perfil)), cuadro, ahorrar, mesa, fondo, U, sombras: 0, alCargar: null };
  return vista;
}
