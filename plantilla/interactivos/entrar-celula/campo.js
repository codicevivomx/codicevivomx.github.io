// El campo del microscopio: la foto real, con enfoque. Lo usan las dos escenas (el lente del ocular y el plano de la foto) con
// el mismo código, para que al pasar de una a otra no cambie ni un pixel: por eso no se ve ningún corte.
import * as THREE from "three";
import { FOTO, celulas } from "./datos.js";

/** @param {THREE.Texture} foto */
export function crearCampo(foto) {
  foto.colorSpace = THREE.NoColorSpace; foto.generateMipmaps = true; foto.minFilter = THREE.LinearMipmapLinearFilter; foto.magFilter = THREE.LinearFilter;
  foto.wrapS = foto.wrapT = THREE.ClampToEdgeWrapping; foto.anisotropy = 4;
  const lado = foto.image?.width || 1024;
  return {
    uFoto: { value: foto }, uBorroso: { value: 9 }, uRadio: { value: FOTO.radioUm }, uMedia: { value: FOTO.radioUm * FOTO.orilla }, uPorUm: { value: lado / (2 * FOTO.radioUm * FOTO.orilla) },
  };
}
export const GLSL_CAMPO = /* glsl */ `
uniform sampler2D uFoto; uniform float uBorroso, uRadio, uMedia, uPorUm;
vec3 campo(vec2 um) {                                                        // um: micrómetros en la muestra
  float r = length(um); vec2 uv = um / (2. * uMedia) + .5; vec3 c;
  if (uBorroso < .25) c = texture2D(uFoto, uv).rgb;
  else { c = vec3(0.); float lod = max(0., log2(uBorroso * uPorUm * .55)); for (int i = 0; i < 16; i++) { float a = float(i) * 2.39996, k = sqrt((float(i) + .5) / 16.) * uBorroso; c += textureLod(uFoto, uv + vec2(cos(a), sin(a)) * k / (2. * uMedia), lod).rgb; } c /= 16.; }
  float orilla = 1. - smoothstep(uRadio - 1.2, uRadio + .6, r);               // el diafragma del ocular corta el campo
  return c * orilla * mix(1., .86, smoothstep(.72, 1., r / uRadio));
}`;

/** el plano de la foto (z = 0) y el recorte de la célula que se abre */
export function crearPlano(U) {
  const lienzo = document.createElement("canvas"); lienzo.width = lienzo.height = 512;
  const mascara = new THREE.CanvasTexture(lienzo); mascara.colorSpace = THREE.NoColorSpace; mascara.generateMipmaps = false; mascara.minFilter = THREE.LinearFilter;
  const extra = { uMascara: { value: mascara }, uCaja: { value: new THREE.Vector4(0, 0, 1, 1) }, uAbre: { value: 0 }, uLejos: { value: 0 } };
  const L = FOTO.radioUm * 14;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(L, L), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...U, ...extra },
    vertexShader: "varying vec2 vUm; void main() { vUm = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: GLSL_CAMPO + /* glsl */ `uniform sampler2D uMascara; uniform vec4 uCaja; uniform float uAbre, uLejos; varying vec2 vUm;
      void main() { vec2 q = (vUm - uCaja.xy) / uCaja.zw; float d = all(greaterThan(q, vec2(0.))) && all(lessThan(q, vec2(1.))) ? texture2D(uMascara, q).r : 0.;
        gl_FragColor = vec4(campo(vUm) * mix(1., .55, uLejos), 1. - d * uAbre); }`,
  }));
  m.renderOrder = 20; m.frustumCulled = false;
  /** recorta la célula: se dibuja su contorno con la orilla suave @param {string} id */
  function recortar(id) {
    const c = celulas[id].contorno, xs = c.map((p) => p[0]), ys = c.map((p) => p[1]), pad = 6;
    const x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad, w = Math.max(...xs) - x0 + pad, h = Math.max(...ys) - y0 + pad, g = /** @type {CanvasRenderingContext2D} */ (lienzo.getContext("2d"));
    g.fillStyle = "#000"; g.fillRect(0, 0, 512, 512); g.beginPath();
    c.forEach((p, i) => { const x = ((p[0] - x0) / w) * 512, y = (1 - (p[1] - y0) / h) * 512; if (i) g.lineTo(x, y); else g.moveTo(x, y); });
    g.closePath(); g.fillStyle = "#fff"; g.fill();
    extra.uCaja.value.set(x0, y0, w, h); mascara.needsUpdate = true;
  }
  return { malla: m, recortar, ...extra };
}
