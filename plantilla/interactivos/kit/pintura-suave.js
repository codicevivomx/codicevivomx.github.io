// La pintura suave (receta de Diseño, 27 dic): la luz del laboratorio cae sobre el instrumento sin escalones. APAGADA mientras Gato no la apruebe.
// Se prende por pieza en su niveles.json, o para probar con ?pintura=suave en la dirección:
//   "pintura": { "suave": true, "mesa": "observar", "en": [4.95, 0.8035, 6.02], "exposicion": 0.8, "cede": 1.4 }
// Para comparar, ?pintura=antes la apaga aunque la pieza la traiga prendida.
// Sin decir nada, la mesa de la balanza con exposición 1: con la del microscopio lo blanco salía gris (la piseta).
// mesa: con qué luces se pinta (MESAS) · en: dónde está el origen de la pieza en el laboratorio de Diseño, en metros · exposicion: 0.8 microscopio, 1 balanza.
// cede: cuánto baja lo más claro para que una base blanca no salga quemada (receta de Motor, 28 dic). Solo el microscopio, 1.4; sin decirlo es 0 y el programa queda igual que antes.
// No toca lo que está por debajo de 0.55 ni las manos de los personajes, que llevan su propia pintura.
// Lo caro va por vértice y en el pixel solo el ángulo con las tres lámparas (kit/npr.js, SUAVE): la pintura de siempre ni se compila. Una pintura por página.
import * as THREE from "three";

/** @typedef {{ de: number[], a?: number[], color: number[], alcance: number, cae: number, cono?: [number, number] }} Foco a y cono: solo si alumbra hacia un lado (cosenos de afuera y de adentro) */
/** pareja: la luz de cielo en 9 números por canal: 1, y, z, x, xy, yz, zz, xz, x²−y² (de la normal en el mundo) */
/** @type {{ pareja: number[][], focos: Foco[] }} */
const OBSERVAR = {
    pareja: [[0.5163, 0.5694, 0.6419], [0.4082, 0.4138, 0.4266], [0.0693, 0.0699, 0.0718], [-0.0421, -0.039, -0.035], [-0.0141, -0.0122, -0.0097], [0.0692, 0.07, 0.0724], [-0.067, -0.0653, -0.0648], [-0.0088, -0.0078, -0.0069], [-0.0585, -0.0595, -0.0637]],
    focos: [
      { de: [4.85, 3.1, 6.25], a: [4.85, 0.8, 6], color: [7.5, 7.04025, 6.291], alcance: 5, cae: 1.2, cono: [0.8678, 0.9986] },
      { de: [4.1, 2.29, 5.98], a: [4.1, 0.8, 6.06], color: [3.9582, 3.4911, 3.25395], alcance: 4.2, cae: 1.1, cono: [0.8776, 0.9972] },
      { de: [5.42, 2.29, 5.98], a: [5.42, 0.8, 6.06], color: [3.9582, 3.4911, 3.25395], alcance: 4.2, cae: 1.1, cono: [0.8776, 0.9972] },
      { de: [4.95, 0.8635, 6.05], color: [0.044815, 0.046935, 0.05], alcance: 0.3, cae: 1.5 },
      { de: [4.4, 2.06, 5.15], color: [0.8, 0.6084, 0.31328], alcance: 1.8, cae: 1.6 },
    ],
};
/** La mesa de la balanza: las mismas tres lámparas, 3.95 m a la derecha (ahí no llegan la luz del rayo ni la lámpara de al lado) */
const PESAR = { pareja: OBSERVAR.pareja, focos: OBSERVAR.focos.slice(0, 3).map((f) => ({ ...f, de: [f.de[0] + 3.95, f.de[1], f.de[2]], a: f.a && [f.a[0] + 3.95, f.a[1], f.a[2]] })) };
export const MESAS = { observar: OBSERVAR, pesar: PESAR };
export const TINTA_SUAVE = "#0F1626";

const n1 = (/** @type {number} */ x) => { const t = String(+x.toFixed(6)); return /[.e]/.test(t) ? t : t + ".0"; }, v3 = (/** @type {number[]} */ v) => `vec3(${v.map(n1).join(", ")})`;
/** Las luces van escritas en el programa, no como uniforms: mandarlas a cada material en cada cuadro costaba 34 % más a tamaño de celular */
function escribir(/** @type {{ pareja: number[][], focos: Foco[] }} */ M, /** @type {number[]} */ en, /** @type {number} */ exposicion, /** @type {number} */ cede) {
  const [c0, y, z, x, xy, yz, zz, xz, x2y2] = M.pareja.map(v3), G = M.focos.slice(0, 3), CH = M.focos.slice(3), color = (/** @type {Foco} */ f) => v3(f.color.map((c) => c / Math.PI));
  const eje = (/** @type {Foco} */ f) => { const d = (f.a || []).map((a, k) => a - f.de[k]), l = Math.hypot(...d); return v3(d.map((k) => k / l)); };
  // la fuerza, entre la distancia: así l no se normaliza otra vez
  const fuerza = (/** @type {Foco} */ f) => `l = ${v3(f.de)} - vPM; r = length(l); q = r * ${n1(1 / f.alcance)}; q = clamp(1.0 - q * q * q * q, 0.0, 1.0); q = pow(r, ${n1(-f.cae - 1)}) * q * q${f.cono ? ` * smoothstep(${n1(f.cono[0])}, ${n1(f.cono[1])}, dot(-l, ${eje(f)}) / r)` : ""};`;
  const pareja = `vec3 luzPareja(vec3 n) { return ${c0} + ${y} * n.y + ${z} * n.z + ${x} * n.x + ${xy} * (n.x * n.y) + ${yz} * (n.y * n.z) + ${zz} * (n.z * n.z) + ${xz} * (n.x * n.z) + ${x2y2} * (n.x * n.x - n.y * n.y); }`;
  const trozos = /** @type {Record<string, string>} */ (THREE.ShaderChunk);
  // En el vértice, lo que cambia despacio: la fuerza de las tres lámparas grandes (vFoco) y, completas, la de cielo y las chicas (vLuz)
  trozos.suave_vertice = `varying vec3 vLuz, vFoco, vPM, vNM;
${pareja}
void ponerLuz(vec3 P, vec3 n) {
  vPM = P + ${v3(en)}; vNM = n; vLuz = luzPareja(n); vec3 l; float r, q;
  ${G.map((f, k) => `${fuerza(f)} vFoco[${k}] = q;`).join("\n  ")}
  ${CH.map((f) => `${fuerza(f)} vLuz += ${color(f)} * (q * max(dot(n, l), 0.0));`).join("\n  ")}
}`;
  // En el pixel, solo el ángulo con cada lámpara: por vértice, las caras grandes de la cabeza y de la base salían 20 puntos más claras
  trozos.suave_pixel = `#define EXPOSICION ${n1(exposicion)}${cede > 0 ? `
#define CEDE ${n1(cede)}` : ""}
varying vec3 vLuz, vFoco, vPM, vNM;
${pareja}
vec3 luzSuave(vec3 n) {
  if (!gl_FrontFacing) return luzPareja(-n);      // lo visto por atrás solo recibe la de cielo
  vec3 k = vFoco * max(vec3(${G.map((f) => `dot(n, ${v3(f.de)})`).join(", ")}) - dot(n, vPM), 0.0);
  return vLuz + ${G.map((f, k) => `${color(f)} * k[${k}]`).join(" + ")};
}`;
}
Object.assign(THREE.ShaderChunk, { suave_vertice: "", suave_pixel: "" });

const enlace = new URLSearchParams(globalThis.location?.search || "").get("pintura"), pide = enlace === "suave";
let si = false;
/** ¿está prendida en esta página? */
export const suave = () => si;
/** Lo llama Tlahcuilo con lo que dice la pieza, antes de pintar. Sin «suave: true» ni ?pintura=suave no hace nada; con ?pintura=antes, tampoco aunque la pieza la traiga @param {{ suave?: boolean, mesa?: string, en?: number[], exposicion?: number, cede?: number }} [o] */
export function ponerSuave({ suave: prende = false, mesa = "pesar", en = [8.9, 0.8, 6.1], exposicion = 1, cede = 0 } = {}) {
  if (enlace === "antes" || (!pide && !prende)) return false;
  const M = MESAS[/** @type {keyof typeof MESAS} */ (mesa)]; if (!M) throw new Error(`pintura suave: no hay mesa «${mesa}»`);
  si = true; escribir(M, en, exposicion, cede); return true;
}
if (pide) ponerSuave();      // lo que la pieza pinta antes de crear Tlahcuilo también sale así

/** De luz a color: exposición, hombro para que lo blanco no se queme y saturación 1.12. Sale en lineal: el kit lo pasa a sRGB */
export const GLSL_FINAL = /* glsl */ `
vec3 finalSuave(vec3 c, float expo) {
  c *= expo; float alto = max(c.r, max(c.g, c.b)), vivo = smoothstep(0.35, 0.65, 1.0 - min(c.r, min(c.g, c.b)) / max(alto, 1e-4));
#ifdef CEDE
  vec4 q = vec4(c, alto), d = max(q - 0.55, 0.0); q = min(q, 0.55) + d / (1.0 + CEDE * d);      // cede solo lo más claro; lo de color vivo, entero
  c = mix(q.rgb, c * (q.a / max(alto, 1e-4)), vivo); alto = q.a;
#endif
  // lo de color vivo se frena entero, no canal por canal: así las monedas y el latón salían amarillo limón
  vec4 x = max(vec4(c, alto) - 0.72, 0.0) / 0.28, h = min(vec4(c, alto), 0.72) + 0.28 - 0.28 / (1.0 + x * (1.0 + x * (0.5 + x * 0.1667)));      // 1 − 0.28·e^−x, sin exp: difiere menos de 1 de 255
  c = mix(h.rgb, c * (h.a / max(alto, 1e-4)), vivo);
  return max(mix(vec3(dot(c, vec3(0.25, 0.62, 0.13))), c, 1.12), 0.0);
}`;
