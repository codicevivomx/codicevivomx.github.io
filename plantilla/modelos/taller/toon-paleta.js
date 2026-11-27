// Toon de 2 tonos para mallas con UN material de paleta (el diorama del taller): el mismo sombreado de
// plantilla/interactivos/caida-libre/taller/toon.js (tinte frío en la cara sin luz + tramado de grabado),
// pero el color sale de paleta.png por el UV «paleta» en vez de un uniforme por material.
// Así todo el diorama son 2 llamadas de dibujo (toon + contorno). El contorno es el de toon.js.
import * as THREE from "three";
import { TRAMA, agregarContorno } from "../../interactivos/caida-libre/taller/toon.js";

const tinte = (() => {
  const a = new THREE.Color(0xc9ccd3), b = new THREE.Color(0xf4f4f1);
  return new THREE.Vector3(a.r / b.r, a.g / b.g, a.b / b.b);
})();
const LUZ = new THREE.Vector3(-0.6, 1, 0.45).normalize();   // misma luz de toon.js
const UMBRAL = 0.12;

const vert = /* glsl */`
  #include <common>
  #include <fog_pars_vertex>
  uniform mat3 uvTransform;   // KHR_texture_transform de gltfpack (UV cuantizado)
  varying vec3 vNormal; varying vec2 vUv;
  void main() {
    vUv = (uvTransform * vec3(uv, 1.0)).xy;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }`;
const frag = /* glsl */`
  uniform sampler2D paleta; uniform vec3 tinte; uniform vec3 luz; uniform float umbral;
  uniform float pasoTrama; uniform float fuerzaTrama;
  varying vec3 vNormal; varying vec2 vUv;
  #include <fog_pars_fragment>
  void main() {
    vec3 color = texture2D(paleta, vUv).rgb;
    float l = step(umbral, dot(normalize(vNormal), luz));
    float raya = 1.0 - step(0.22, fract((gl_FragCoord.x + gl_FragCoord.y) / pasoTrama));
    vec3 sombra = color * tinte * (1.0 - fuerzaTrama * raya);
    gl_FragColor = vec4(mix(sombra, color, l), 1.0);
    #include <colorspace_fragment>
    #include <fog_fragment>
  }`;

// Celdas nítidas: sin filtrado ni mipmaps (cada celda de 16 px es un color plano).
export function texturaPaleta(tex) {
  tex.magFilter = tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

export function materialToonPaleta(paleta, nombre = "toon_paleta") {
  const m = new THREE.ShaderMaterial({
    name: nombre, vertexShader: vert, fragmentShader: frag, fog: true,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
      paleta: { value: null }, uvTransform: { value: new THREE.Matrix3() }, tinte: { value: tinte }, luz: { value: LUZ }, umbral: { value: UMBRAL } }]),
  });
  m.uniforms.paleta.value = texturaPaleta(paleta);
  paleta.updateMatrix();
  m.uniforms.uvTransform.value.copy(paleta.matrix);
  m.uniforms.pasoTrama = TRAMA.paso; m.uniforms.fuerzaTrama = TRAMA.fuerza;
  return m;
}

// Diorama: «Diorama» lleva contorno; «Detalle» (interior, paneles, costuras…) no.
export function estilizarDiorama(raiz) {
  let tris = 0;
  raiz.traverse((o) => {
    if (!o.isMesh || o.name === "contorno") return;
    const paleta = o.material.map;
    o.material = materialToonPaleta(paleta);
    tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
    if (!/detalle/i.test(o.name + " " + (o.parent?.name || ""))) agregarContorno(o);
  });
  return Math.round(tris);
}
