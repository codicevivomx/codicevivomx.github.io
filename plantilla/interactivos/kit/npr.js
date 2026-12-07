// Render ilustrado (NPR) del taller, hecho en three.js para la demo: 3 tonos con sombra de color, metal pintado en
// bandas con brillo dibujado, luz de borde, contorno de color (casco invertido) y grabados planos. Los materiales del
// .glb traen extras {cv_tipo, cv_hex, cv_gris} (exportar-microscopio.py).
import * as THREE from "three";

const VS = /* glsl */ `
varying vec3 vN; varying vec3 vV;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;
const FS = /* glsl */ `
uniform vec3 uColor, uSol, uSombra; uniform float uLuz, uMetal, uGris, uOpacidad, uAtenuar;
varying vec3 vN; varying vec3 vV;
void main() {
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 v = normalize(vV);
  float l = dot(n, uSol) * 0.5 + 0.5;
  vec3 c;
  if (uMetal > 0.5) {               // metal pintado: casi sin medio tono, brillo blanco dibujado y banda oscura
    float g = uGris;
    vec3 s = vec3(g * 0.30, g * 0.32, g * 0.44), m = vec3(g, g, g * 1.04), h = min(vec3(1.0), vec3(g * 1.6, g * 1.6, g * 1.58));
    c = mix(mix(s, m, smoothstep(0.36, 0.40, l)), h, smoothstep(0.74, 0.78, l));
    float e = max(dot(reflect(-uSol, n), v), 0.0);
    float alto = smoothstep(0.955, 0.965, e), cerca = smoothstep(0.86, 0.875, e);
    c = mix(c, vec3(0.008, 0.008, 0.014), cerca * (1.0 - alto));
    c = mix(c, vec3(1.0), alto);
  } else {                          // toon: sombra de color (más azul), luz cálida
    vec3 s = uColor * uSombra;
    vec3 h = min(uColor * uLuz * vec3(1.03, 1.0, 0.93), vec3(1.0));
    c = mix(mix(s, uColor, smoothstep(0.26, 0.31, l)), h, smoothstep(0.63, 0.68, l));
  }
  float rasante = 1.0 - max(dot(n, v), 0.0);                       // luz de borde del lado del sol
  c = mix(c, min(c * 1.25 + vec3(0.08, 0.05, 0.0), vec3(1.0)), smoothstep(0.62, 0.7, rasante) * smoothstep(0.55, 0.65, l) * 0.55);
  // atenuado (modo «Conocer»: todo menos la parte elegida): menos saturación y contraste, sin transparencia
  float gris = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(c, mix(mix(c, vec3(gris), 0.7), vec3(0.42), 0.4), uAtenuar);
  gl_FragColor = vec4(c, uOpacidad);
  #include <colorspace_fragment>
}`;
const VS_CONTORNO = /* glsl */ `
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * uGrosor;
  gl_Position = projectionMatrix * mv;
}`;
const FS_CONTORNO = /* glsl */ `
uniform vec3 uColor;
void main() { gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`;

// llama y luz (kit v2): emisivas, aditivas, sin sombra; la llama ondula con uTiempo (la página lo avanza cada cuadro)
const VS_LUZ = /* glsl */ `
uniform float uTiempo, uOndula;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  vec3 p = position;
  float a = max(p.y, 0.0) * uOndula;                               // más arriba, más se mueve
  p.x += sin(uTiempo * 9.0 + p.y * 160.0) * a * 0.06;
  p.z += cos(uTiempo * 7.0 + p.y * 130.0) * a * 0.05;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vY = p.y;
  gl_Position = projectionMatrix * mv;
}`;
const FS_LUZ = /* glsl */ `
uniform vec3 uColor; uniform float uOpacidad;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  float c = abs(dot(normalize(vN), normalize(vV)));                // el centro brilla más que el borde
  gl_FragColor = vec4(uColor * (0.55 + 0.65 * c), uOpacidad * (0.35 + 0.65 * c));
  #include <colorspace_fragment>
}`;
export const uTiempo = { value: 0 };
export const uSolVista = { value: new THREE.Vector3() };     // dirección del sol en espacio de vista (cada cuadro)
export const uAtenuar = { value: 0 };                         // 0: normal · 1: atenuado (compartido por todos los materiales)
const cache = new Map();
export const LED_ON = new THREE.Color("#fff3c4"), LED_OFF = new THREE.Color("#c9c2ae");
export const materiales = { led: null };

function oscuro(hex) {
  const c = new THREE.Color("#" + hex), h = {};
  c.getHSL(h, THREE.SRGBColorSpace);
  return new THREE.Color().setHSL(h.h, Math.min(1, h.s * 0.9 + 0.08), h.l * 0.24, THREE.SRGBColorSpace);
}

export function materialNPR(m) {
  const x = m.userData || {};
  const tipo = x.cv_tipo || "toon", hex = x.cv_hex || "888888";
  if (cache.has(m.name)) return cache.get(m.name);
  let nuevo;
  if (tipo === "flama" || tipo === "luz") {
    nuevo = new THREE.ShaderMaterial({
      vertexShader: VS_LUZ, fragmentShader: FS_LUZ, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uColor: { value: new THREE.Color("#" + hex) }, uOpacidad: { value: x.cv_opacidad ?? (tipo === "flama" ? 0.8 : 0.9) },
        uTiempo, uOndula: { value: tipo === "flama" ? 1 : 0 } },
    });
  } else if (tipo === "plano" || tipo === "led") {
    nuevo = new THREE.MeshBasicMaterial({ color: "#" + hex });
    if (tipo === "led") { materiales.led = nuevo; nuevo.color.copy(LED_OFF); }
  } else {
    const negro = hex === "2B2D33", crema = hex === "FFF4D6";
    nuevo = new THREE.ShaderMaterial({
      vertexShader: VS, fragmentShader: FS,
      uniforms: {
        uColor: { value: new THREE.Color("#" + hex) }, uSol: uSolVista,
        uSombra: { value: new THREE.Vector3(...(tipo === "coral" ? [0.78, 0.78, 0.78] : crema ? [0.7, 0.66, 0.74] : negro ? [0.62, 0.64, 0.82] : [0.5, 0.53, 0.72])) },
        uLuz: { value: negro ? 1.45 : crema ? 1.0 : 1.12 }, uMetal: { value: tipo === "metal" ? 1 : 0 }, uGris: { value: x.cv_gris || 0 },
        // liquido: translúcido mientras la página no lo pase a crearLiquido (liquido.js, que lo recorta al nivel)
        uOpacidad: { value: tipo === "vidrio" ? 0.32 : tipo === "liquido" ? x.cv_opacidad ?? 0.55 : 1 }, uAtenuar,
      },
      transparent: tipo === "vidrio" || tipo === "liquido", depthWrite: tipo !== "vidrio" && tipo !== "liquido", side: THREE.DoubleSide,
    });
  }
  if (tipo === "liquido") nuevo.userData.renderOrder = -1;
  nuevo.userData.tipo = tipo;
  nuevo.userData.hex = hex;
  cache.set(m.name, nuevo);
  return nuevo;
}

// casco invertido con el color oscuro de la pieza (solo lo tocable); no participa en el raycast
// material: opcional (p. ej. el realce coral de la guía, que comparte uniforms para pulsar)
export function contorno(malla, grosor, material = null) {
  const hull = new THREE.Mesh(malla.geometry, material || new THREE.ShaderMaterial({
    vertexShader: VS_CONTORNO, fragmentShader: FS_CONTORNO, side: THREE.BackSide,
    uniforms: { uGrosor: { value: grosor }, uColor: { value: oscuro(malla.material.userData.hex) } },
  }));
  hull.raycast = () => {};
  malla.add(hull);
  return hull;
}

export function materialRealce(color = "#a8323e") {   // contorno grueso de color para resaltar un control
  return new THREE.ShaderMaterial({
    vertexShader: VS_CONTORNO, fragmentShader: FS_CONTORNO, side: THREE.BackSide, depthWrite: false,
    uniforms: { uGrosor: { value: 0.0018 }, uColor: { value: new THREE.Color(color) } },
  });
}

export function halo() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, "rgba(255,255,255,1)");
  r.addColorStop(0.35, "rgba(255,240,190,.55)");
  r.addColorStop(1, "rgba(255,240,190,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
