// Formas sencillas ya pintadas: con esto se arman el cuarto del laboratorio y la maqueta de la portada.
import * as THREE from "three";

export const V = (...a) => new THREE.Vector3(...a);
export const caja = (x, y, z, w, h, d, c) => pinta(new THREE.BoxGeometry(w, h, d).translate(x, y, z), c);
export const palo = (a, b, r, c, n = 6) => { const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r, r, d.length(), n); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize())); g.translate(...a.clone().add(b).multiplyScalar(0.5).toArray()); return pinta(g, c); };
export const torno = (puntos, c, x = 0, y = 0, z = 0, n = 16) => pinta(new THREE.LatheGeometry(puntos.map((p) => new THREE.Vector2(...p)), n).translate(x, y, z), c);
export const bola = (x, y, z, r, c, n = 10) => pinta(new THREE.SphereGeometry(r, n, Math.round(n * 0.7)).translate(x, y, z), c);
export function pinta(g, color) { const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); g.setAttribute("color", new THREE.BufferAttribute(a, 3)); g.deleteAttribute("uv"); if (!g.index) g.setIndex([...Array(n).keys()]); return g; }

export const VS = /* glsl */ `attribute vec3 color; uniform float uGrosor; varying vec3 vN, vV, vC;
void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vC = color; mv.xyz += vN * uGrosor; gl_Position = projectionMatrix * mv; }`;
/** Cuánto se ve algo según su luz, de 0 a 1: sin luz no hay nada, así que nada entra como silueta negra. Va después de colorspace_fragment. */
export const NACE = (luz) => `smoothstep(0.12, 0.62, sqrt(${luz}))`;
export const FS = /* glsl */ `varying vec3 vN, vV, vC; uniform vec3 uSol, uLuz, uTinta; uniform float uGrosor;
void main() {
  if (uGrosor > 0.0) { gl_FragColor = vec4(uTinta * min(uLuz * 1.5, vec3(1.0)), 1.0);
    #include <colorspace_fragment>
    gl_FragColor *= ${NACE("max(uLuz.r, uLuz.b)")}; return; }
  vec3 n = normalize(vN); float l = dot(n, uSol) * 0.5 + 0.5, r = 1.0 - max(dot(n, normalize(vV)), 0.0);
  vec3 c = mix(vC * vec3(0.56, 0.6, 0.76), vC, smoothstep(0.32, 0.38, l)); c = mix(c, min(vC * 1.16 + 0.02, vec3(1.0)), smoothstep(0.68, 0.74, l));
  c += 0.12 * smoothstep(0.7, 0.8, r) * smoothstep(0.5, 0.7, l);
  gl_FragColor = vec4(c * uLuz, 1.0);
  #include <colorspace_fragment>
  gl_FragColor *= ${NACE("max(uLuz.r, uLuz.b)")};
}`;
