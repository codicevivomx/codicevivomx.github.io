// El cuarto del laboratorio, en tres planos. Plano con medidas y recorridos: docs/pagina/plan.md, 15.
//   fondo: pared, pizarrón, reloj, ventana, mueble con tarja y lo de seguridad · medio: la mesa · cerca: dos formas desenfocadas que enmarcan
// Un metro = una unidad. Todo se junta en una malla por zona de luz (su contorno, otra): pocas llamadas de dibujo.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { uSolVista } from "../interactivos/kit/npr.js";
import { caja, palo, torno, bola, pinta, V, VS, FS } from "./formas.js";
import { ruido, suave, limitar } from "./ritmo.js";

export const PISO = -1.75, S = 1.45, MESA = PISO + 0.335 * S, CERCA = 3.1, REPISA = -0.3, ALTA = 0.758, MUEBLE = -0.85;
// uZ: cuánto está prendida cada lámpara (estante, izquierda, derecha, fondo)
const LUZ = /* glsl */ `uniform vec4 uZ; uniform vec3 uTono;
float bano(vec2 p, vec2 c, float r) { vec2 q = (p - c) / vec2(r, r * 1.25); return smoothstep(1.0, 0.25, length(q)); }`;
const VS_PLANO = /* glsl */ `varying vec3 vM; varying vec2 vU; void main() { vec4 m = modelMatrix * vec4(position, 1.0); vM = m.xyz; vU = uv; gl_Position = projectionMatrix * viewMatrix * m; }`;
const FS_PLANO = /* glsl */ `varying vec3 vM; ${LUZ} uniform vec3 uColor, uSol; uniform vec4 uManchas[9]; uniform float uBrillo;
void main() {
  float s = 1.0; for (int i = 0; i < 9; i++) { vec4 m = uManchas[i]; float d = length((vM.xz - m.xy) / vec2(m.z, m.z * 0.8)); s *= 1.0 - m.w * (1.0 - smoothstep(0.35, 1.0, d)); }
  float k = max(uZ.w, mix(uZ.y, uZ.z, smoothstep(-0.5, 0.5, vM.x)) * 0.92);
  vec3 c = uColor * s + uBrillo * smoothstep(0.012, 0.0, abs(fract((vM.x * 0.55 + vM.z * 0.9) * 0.8 + 0.12) - 0.5) - 0.07) * vec3(0.05, 0.06, 0.08);
  if (uBrillo < 0.5) { vec2 j = abs(fract(vec2(vM.x, vM.z) / 0.62) - 0.5); c *= 1.0 - 0.10 * smoothstep(0.488, 0.494, max(j.x, j.y));      // loseta y la luz que entra por la ventana
    vec2 q = vec2(vM.x - 0.95 + (vM.z - 0.2) * 0.34, vM.z - 0.35) / vec2(0.42, 0.75); vec2 h = abs(fract((q * 0.5 + 0.5) * vec2(2.0, 2.0)) - 0.5); c = mix(c, c * (1.0 + uSol * 0.75), step(max(abs(q.x), abs(q.y)), 1.0) * smoothstep(0.47, 0.45, max(h.x, h.y)) * uZ.w * s); }
  gl_FragColor = vec4(c * mix(0.012, 1.0, k) * uTono, 1.0);
  #include <colorspace_fragment>
}`;
const FS_PARED = /* glsl */ `varying vec3 vM; ${LUZ}
void main() {
  float y = vM.y; vec3 c = mix(vec3(0.50, 0.60, 0.70), vec3(0.66, 0.75, 0.83), smoothstep(-1.7, 0.9, y));
  vec2 az = abs(fract(vec2(vM.x, y + 0.02) / 0.16) - 0.5); float junta = smoothstep(0.478, 0.488, max(az.x, az.y));
  if (y < -0.72) c = mix(mix(vec3(0.33, 0.49, 0.58), vec3(0.42, 0.58, 0.66), smoothstep(-1.7, -0.72, y)), vec3(0.30, 0.43, 0.52), junta * 0.7);
  c = mix(c, vec3(0.78, 0.86, 0.92), smoothstep(0.022, 0.018, abs(y + 0.71)));
  // cada lámpara baña su pedazo de pared; al final, el cuarto entero
  float b = max(max(bano(vM.xy, vec2(0.0, 0.25), 1.25) * uZ.x * 0.8, bano(vM.xy, vec2(-1.35, 0.1), 1.35) * uZ.y), bano(vM.xy, vec2(1.35, 0.0), 1.35) * uZ.z); b = max(b, uZ.w);
  gl_FragColor = vec4(c * mix(0.03, 1.0, b) * uTono, smoothstep(0.0, 0.18, b));
  #include <colorspace_fragment>
}`;
// la ventana: un cielo del color de la hora, nubes que pasan, el sol o la luna, y unas hojas que se mecen afuera
const FS_CIELO = /* glsl */ `varying vec2 vU; ${LUZ} uniform float uT, uAlto; uniform vec3 uArriba, uAbajo, uAstro;
float bola(vec2 p, vec2 c, float r) { return smoothstep(r, r - 0.02, length(p - c)); }
void main() {
  vec2 p = vec2(vU.x * 0.78, vU.y); vec3 c = mix(uAbajo, uArriba, smoothstep(0.05, 0.95, vU.y));
  c = mix(c, uAstro, bola(p, vec2(0.52, uAlto), 0.075)); c += uAstro * 0.22 * smoothstep(0.42, 0.0, length(p - vec2(0.52, uAlto)));
  for (int i = 0; i < 2; i++) { float f = float(i), x = fract(uT * (0.006 + 0.003 * f) + 0.45 * f) * 1.5 - 0.35, h = 0.62 + 0.2 * f; float n = max(max(bola(p, vec2(x, h), 0.07), bola(p, vec2(x + 0.08, h + 0.03), 0.09)), max(bola(p, vec2(x + 0.17, h), 0.065), step(abs(p.x - x - 0.085), 0.1) * step(abs(p.y - h + 0.035), 0.03))); c = mix(c, mix(uAbajo, vec3(1.0), 0.55), n * 0.75); }
  float hojas = 0.0; for (int i = 0; i < 8; i++) { float f = float(i); vec2 o = vec2(0.06 + 0.1 * mod(f, 3.0) + 0.012 * sin(uT * (0.5 + 0.06 * f) + f), 0.05 + 0.055 * f) - p; float a = f * 1.9 + 0.12 * sin(uT * 0.6 + f); o = mat2(cos(a), -sin(a), sin(a), cos(a)) * o; hojas = max(hojas, 1.0 - smoothstep(0.92, 1.0, length(o / vec2(0.13, 0.042)))); }
  c = mix(c, uAbajo * vec3(0.10, 0.30, 0.22), hojas);
  gl_FragColor = vec4(c * mix(0.02, 1.0, max(uZ.w, uZ.z * 0.35)), 1.0);
  #include <colorspace_fragment>
}`;
// de cerca: formas grandes y suaves, ya desenfocadas en su dibujo (no se desenfoca la pantalla)
const FS_CERCA = /* glsl */ `varying vec2 vU; ${LUZ} uniform vec3 uColor, uAgua; uniform float uTipo, uT;
void main() {
  vec2 p = vU * 2.0 - 1.0; float a = 0.0; vec3 c = uColor;
  if (uTipo < 0.5) { for (int i = 0; i < 6; i++) { float f = float(i), g = 0.5 + f * 0.36 + 0.03 * sin(uT * 0.5 + f); vec2 q = p - vec2(0.95, 0.95); q = mat2(cos(g), sin(g), -sin(g), cos(g)) * q; q.x += 0.75; a = max(a, 1.0 - smoothstep(0.45, 1.05, length(q / vec2(0.8, 0.2)))); } }
  else { float w = mix(0.62, 0.17, smoothstep(-0.35, 0.45, p.y)); a = (1.0 - smoothstep(w - 0.12, w + 0.12, abs(p.x))) * smoothstep(-0.98, -0.72, p.y) * smoothstep(0.98, 0.8, p.y); float n = smoothstep(-0.12, -0.28, p.y); c = mix(uColor, uAgua, n * 0.85); a *= mix(0.42, 0.8, n); }
  gl_FragColor = vec4(c * uTono, a * smoothstep(0.5, 1.0, uZ.w));
  #include <colorspace_fragment>
}`;



/** El cielo de cada hora: arriba, abajo, astro, qué tan alto va, cuánto alumbra y de qué color entra. Con la hora del aparato. */
export function hora(h) {
  const T = [[0, "#101a33", "#22345a", "#e8eefc", 0.74, "#26344f"], [5.2, "#1b2a4d", "#5a5f86", "#e8eefc", 0.3, "#4a5272"], [6.8, "#6f9fd0", "#ffc9a0", "#ffe9b8", 0.3, "#ffd0a0"], [9, "#5fa8e6", "#cfe9fa", "#fff6d8", 0.6, "#fff0d2"], [15, "#4f9fe4", "#c8e6fa", "#fff6d8", 0.78, "#fff2d8"], [18, "#5b7fc4", "#ffb27a", "#ffd58a", 0.34, "#ffb070"], [19.4, "#2a3566", "#b0647a", "#ffb48a", 0.14, "#a0607a"], [20.6, "#101a33", "#22345a", "#e8eefc", 0.74, "#26344f"], [24, "#101a33", "#22345a", "#e8eefc", 0.74, "#26344f"]];
  const i = Math.max(0, T.findIndex((t) => t[0] > h) - 1), a = T[i], b = T[i + 1], k = (h - a[0]) / (b[0] - a[0]), m = (n) => new THREE.Color(a[n]).lerp(new THREE.Color(b[n]), k); return { arriba: m(1), abajo: m(2), astro: m(3), alto: a[4] + (b[4] - a[4]) * k, sol: m(5) };
}
const TARDE = { arriba: new THREE.Color("#5c4a9a"), abajo: new THREE.Color("#ff8f4a"), astro: new THREE.Color("#fff0b0"), alto: 0.3, sol: new THREE.Color("#ff8a3c") };

/** Dibujo de gis: una célula vegetal, trazada a mano por alguien. Sin documento (pruebas en node) queda el pizarrón limpio. */
function gis() {
  if (typeof document === "undefined") return null; const c = document.createElement("canvas"); c.width = 512; c.height = 384; const g = c.getContext("2d"); g.fillStyle = "#22343c"; g.fillRect(0, 0, 512, 384); g.lineCap = g.lineJoin = "round";
  g.globalAlpha = 0.1; g.strokeStyle = "#cfe0ea"; g.lineWidth = 26; for (const [x, y] of [[70, 300], [300, 60], [380, 330]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 60, y - 26, x + 110, y + 8); g.stroke(); } g.globalAlpha = 0.95;      // lo que quedó de otro día
  const traza = (pts, color, w = 5, cierra = true) => { g.strokeStyle = color; g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], i) => { const X = x + 2.6 * ruido(i * 1.7, x), Y = y + 2.6 * ruido(i * 1.3, y); if (i) g.lineTo(X, Y); else g.moveTo(X, Y); }); if (cierra) g.closePath(); g.stroke(); }, ovalo = (x, y, a, b, r = 0, n = 26) => Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2, u = Math.cos(t) * a, v = Math.sin(t) * b; return [x + u * Math.cos(r) - v * Math.sin(r), y + u * Math.sin(r) + v * Math.cos(r)]; });
  traza([[62, 110], [150, 70], [262, 64], [350, 92], [372, 190], [340, 292], [226, 318], [104, 296], [58, 214]], "#eef5fa", 7); traza([[78, 120], [156, 86], [260, 80], [338, 104], [356, 190], [328, 278], [224, 302], [114, 282], [74, 210]], "#8fd8a8", 4);
  traza(ovalo(232, 190, 74, 58), "#8fc4f2", 4); traza(ovalo(124, 170, 30, 28), "#f6c7de", 5); traza(ovalo(124, 170, 9, 8, 0, 9), "#f6c7de", 5); for (const [x, y, r] of [[176, 104, 0.2], [286, 108, 0.5], [316, 234, -1], [176, 268, 0.1], [104, 238, 0.9]]) { traza(ovalo(x, y, 19, 11, r, 12), "#8fd8a8", 4); traza([[x - 8, y], [x + 8, y]], "#8fd8a8", 3, false); }
  for (const [x, y, X, Y, a] of [[146, 152, 412, 60, 74], [300, 184, 412, 170, 58], [330, 236, 412, 282, 80]]) { traza([[x, y], [X - 12, Y]], "#eef5fa", 2.6, false); traza([[X, Y - 7], [X + a, Y - 7]], "#eef5fa", 4.5, false); traza([[X, Y + 9], [X + a * 0.62, Y + 9]], "#eef5fa", 4.5, false); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export function crearCuarto({ tinta, pies }) {
  const grupo = new THREE.Group(), uZ = { value: new THREE.Vector4(0, 0, 0, 0) }, uTono = { value: new THREE.Color(1, 1, 1) }, uT = { value: 0 }, uSolPiso = { value: new THREE.Color(1, 1, 1) };
  const zonas = Object.fromEntries(["estante", "izq", "der", "fondo"].map((n) => { const luz = { value: new THREE.Color(0, 0, 0) }, mat = (g) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, side: g ? THREE.BackSide : THREE.FrontSide, uniforms: { uSol: uSolVista, uLuz: luz, uTinta: tinta, uGrosor: { value: g } } }); const g = new THREE.Group(); g.visible = false; grupo.add(g); return [n, { grupo: g, luz, pintura: mat(0), filo: mat(0.0042), chico: mat(0.003) }]; }));
  /** Junta formas ya pintadas en una sola malla con su contorno. filo: "filo" grueso, "chico" o null (sin tinta). */
  const arma = (padre, formas, zona = "fondo", filo = "chico") => { const g = mergeGeometries(formas), o = new THREE.Group(), Z = zonas[zona]; if (padre === grupo) padre = Z.grupo; if (filo) o.add(new THREE.Mesh(g, Z[filo])); o.add(new THREE.Mesh(g, Z.pintura)); padre.add(o); return o; };
  const plano = (g, fs, u, orden) => { const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: VS_PLANO, fragmentShader: fs, transparent: orden < 0 || orden > 50, depthWrite: orden >= 0 && orden < 50, uniforms: { uZ, uTono, uT, ...u } })); m.renderOrder = orden; grupo.add(m); return m; };
  const manchas = (l) => ({ value: Array.from({ length: 9 }, (_, i) => new THREE.Vector4(...(l[i] || [9, 9, 1, 0]))) });
  const metal = "#b9c6d3", oscuro = "#6f8092", claro = "#dbe5ee", negro = "#2f3947", tubo = (x, z, y0, y1) => caja(x, (y0 + y1) / 2, z, 0.036, y1 - y0, 0.036, metal);

  plano(new THREE.PlaneGeometry(18, 9).translate(0, 2.7, -0.85), FS_PARED, {}, -50);
  plano(new THREE.PlaneGeometry(18, 9).rotateX(-Math.PI / 2).translate(0, PISO, 3.65), FS_PLANO, { uSol: uSolPiso, uColor: { value: new THREE.Color("#9fb0c0") }, uBrillo: { value: 0 }, uManchas: manchas([...pies, [0, 1.33, 1.25, 0.34], [0, -0.1, 1.1, 0.3], [1.75, -0.5, 1.1, 0.4], [-1.62, -0.42, 0.34, 0.4]]) }, 0);

  // ---- el estante: las columnas del inicio salen de su repisa
  arma(grupo, [
    caja(0, REPISA - 0.022, 0.025, 1.5, 0.044, 0.95, "#cfdae4"), caja(0, REPISA - 0.055, 0.485, 1.5, 0.03, 0.02, "#19A394"), caja(0, -0.98, -0.1, 1.44, 0.034, 0.66, metal), caja(0, ALTA - 0.016, -0.26, 1.5, 0.032, 0.4, "#cfdae4"),
    ...[-0.72, 0.72].flatMap((x) => [tubo(x, -0.44, PISO, ALTA - 0.03), tubo(x, 0.42, PISO, REPISA - 0.04), caja(x, -1.5, -0.01, 0.026, 0.026, 0.84, oscuro), palo(V(x, 0.42, -0.42), V(x, ALTA - 0.04, -0.1), 0.01, oscuro, 5)]), caja(0, 0.24, -0.45, 1.42, 0.02, 0.02, oscuro),
    // abajo, frascos de reactivos con tapa y etiqueta
    ...[[-0.6, "#E8573F", 0.2], [-0.02, "#3D7DE0", 0.19], [0.1, "#dfe9f2", 0.13], [0.62, "#19A394", 0.17]].flatMap(([x, c, h]) => [torno([[0, 0], [0.052, 0], [0.056, 0.01], [0.056, h * 0.72], [0.03, h * 0.88], [0.03, h]], c, x, -0.962, 0.08, 9), torno([[0, h + 0.03], [0.034, h + 0.03], [0.036, h - 0.012], [0, h - 0.012]], "#39414e", x, -0.962, 0.08, 9), caja(x, -0.962 + h * 0.38, 0.137, 0.06, h * 0.3, 0.004, "#ffffff")]),
  ], "estante", "filo");
  // arriba: molécula de metano, globo terráqueo y embudo en su soporte
  const alta = (x) => [x, ALTA, -0.24], [mx, my, mz] = alta(-0.14), tetra = [[0, 1, 0], [0.94, -0.33, 0], [-0.47, -0.33, 0.82], [-0.47, -0.33, -0.82]].map((p) => V(...p).multiplyScalar(0.082).add(V(mx, my + 0.105, mz)));
  const [sx, sy, sz] = alta(0.13);
  arma(grupo, [bola(mx, my + 0.105, mz, 0.042, negro, 9), ...tetra.flatMap((p) => [palo(V(mx, my + 0.105, mz), p, 0.008, oscuro, 5), bola(p.x, p.y, p.z, 0.027, "#f4f8fc", 7)]),
    caja(sx, sy + 0.007, sz, 0.15, 0.014, 0.1, oscuro), palo(V(sx - 0.055, sy, sz - 0.02), V(sx - 0.055, sy + 0.27, sz - 0.02), 0.006, metal, 6), pinta(new THREE.TorusGeometry(0.034, 0.005, 5, 14).rotateX(Math.PI / 2).translate(sx + 0.02, sy + 0.2, sz), oscuro), palo(V(sx - 0.055, sy + 0.2, sz - 0.02), V(sx - 0.012, sy + 0.2, sz - 0.004), 0.005, oscuro, 5), torno([[0.006, 0.1], [0.006, 0.165], [0.046, 0.235], [0.05, 0.235], [0.012, 0.162], [0.01, 0.1]], "#bfe0ee", sx + 0.02, sy, sz, 14), torno([[0, 0.004], [0.034, 0.004], [0.036, 0.07], [0.033, 0.07], [0.031, 0.03], [0, 0.03]], "#9fd3e6", sx + 0.02, sy + 0.012, sz, 14)], "estante");
  const globo = new THREE.Group(); globo.position.set(-0.5, ALTA + 0.155, -0.24); globo.rotation.z = -0.41; zonas.estante.grupo.add(globo); const mundo = arma(globo, [bola(0, 0, 0, 0.1, "#3f8fd6", 14), ...[[0.5, -1.7, 0.05], [0.1, -1.05, 0.045], [-0.35, -1.0, 0.034], [0.75, 0.3, 0.05], [0.1, 0.35, 0.05], [0.65, 1.3, 0.062], [0.3, 1.9, 0.036], [-0.42, 2.4, 0.03], [1.2, 0.9, 0.05]].map(([la, lo, r]) => { const g = new THREE.SphereGeometry(r, 7, 4).scale(1, 1, 0.28).translate(0, 0, 0.0985); g.rotateX(-la); g.rotateY(lo); return pinta(g, "#4bb58a"); })], "estante");
  arma(grupo, [torno([[0, 0], [0.062, 0], [0.06, 0.014], [0.012, 0.026], [0.01, 0.05], [0, 0.05]], oscuro, -0.5, ALTA, -0.24, 14), pinta(new THREE.TorusGeometry(0.112, 0.005, 4, 14, Math.PI).rotateZ(-Math.PI / 2 - 0.41).translate(-0.5, ALTA + 0.155, -0.24), metal)], "estante");

  // ---- la mesa: resina oscura, patas de metal; debajo, las mochilas de quienes trabajan
  const mochila = (x, z, g, c, c2) => { const f = [pinta(new THREE.CapsuleGeometry(0.105, 0.13, 2, 9).scale(1, 1, 0.72).translate(0, 0.165, 0), c), pinta(new THREE.CapsuleGeometry(0.062, 0.05, 2, 8).rotateZ(Math.PI / 2).scale(1, 1, 0.6).translate(0, 0.1, 0.072), c2), pinta(new THREE.TorusGeometry(0.032, 0.008, 5, 10, Math.PI).translate(0, 0.325, 0), negro), ...[1, -1].map((s) => pinta(new THREE.TorusGeometry(0.09, 0.013, 4, 10, Math.PI).rotateY(Math.PI / 2).rotateX(-Math.PI / 2).translate(s * 0.05, 0.17, -0.07), c2))]; return f.map((q) => q.rotateY(g).translate(x, PISO, z)); };
  arma(grupo, [caja(0, MESA - 0.026, 1.34, 1.78, 0.052, 0.94, "#343b48"), ...[-0.8, 0.8].flatMap((x) => [0.94, 1.74].map((z) => caja(x, (PISO + MESA - 0.05) / 2, z, 0.045, MESA - 0.05 - PISO, 0.045, metal))), caja(0, PISO + 0.12, 0.94, 1.6, 0.026, 0.026, oscuro), ...mochila(-0.16, 1.5, 0.35, "#E8573F", "#b93f2d"), ...mochila(0.14, 1.42, -0.3, "#3f6fd0", "#2c4f9c")], "izq", "filo");
  plano(new THREE.PlaneGeometry(1.775, 0.935).rotateX(-Math.PI / 2).translate(0, MESA + 0.0012, 1.34), FS_PLANO, { uSol: uSolPiso, uColor: { value: new THREE.Color("#343b48") }, uBrillo: { value: 1 }, uManchas: manchas([[-0.55, 1.54, 0.24, 0.55], [0.34, 1.08, 0.36, 0.5], [0.6, 1.62, 0.2, 0.4], [-0.32, 1.08, 0.12, 0.3], [0.02, 1.62, 0.2, 0.4]]) }, 1);
  // sobre la mesa, al centro: gradilla con tubos y dos muestras de mineral con su lupa
  const gx = 0.0, gz = 1.6, tubos = ["#e8628f", "#f0a63c", "#4fb8a0", "#5b8fe6"];
  arma(grupo, [caja(gx, MESA + 0.008, gz, 0.2, 0.014, 0.056, claro), caja(gx, MESA + 0.074, gz, 0.2, 0.01, 0.056, claro), ...[-1, 1].map((s) => caja(gx + s * 0.096, MESA + 0.042, gz, 0.01, 0.072, 0.056, claro)), ...tubos.flatMap((c, i) => { const x = gx - 0.066 + i * 0.044; return [torno([[0, 0], [0.01, 0.004], [0.0125, 0.014], [0.0125, 0.05 + 0.012 * (i % 3)], [0, 0.05 + 0.012 * (i % 3)]], c, x, MESA + 0.014, gz, 7), torno([[0.013, 0.05 + 0.012 * (i % 3)], [0.013, 0.118], [0.0155, 0.122], [0.012, 0.124], [0.011, 0.05]], "#cfe6f0", x, MESA + 0.014, gz, 7)]; })], "izq");
  const cristal = (x, z, r, c, g) => pinta(new THREE.IcosahedronGeometry(r, 0).scale(0.8, 1.15, 0.75).rotateZ(g).translate(x, MESA + r * 0.75, z), c);
  arma(grupo, [cristal(0.27, 1.7, 0.03, "#9a7be0", 0.3), cristal(0.305, 1.68, 0.022, "#b79af0", -0.5), cristal(0.36, 1.71, 0.024, "#4fb8a0", 0.8), pinta(new THREE.TorusGeometry(0.036, 0.006, 6, 18).rotateX(Math.PI / 2).translate(-0.24, MESA + 0.012, 1.7), negro), pinta(new THREE.CylinderGeometry(0.034, 0.034, 0.004, 16).translate(-0.24, MESA + 0.012, 1.7), "#bfe0ee"), palo(V(-0.21, MESA + 0.012, 1.722), V(-0.14, MESA + 0.012, 1.765), 0.008, "#c22f45", 6)], "der");

  // Lo pegado a la pared va sin tinta: se ve más lejos que la mesa, y son 4 000 triángulos menos.
  // ---- izquierda: pizarrón con su dibujo, reloj de verdad, batas colgadas y extintor
  const px = -1.2, py = 0.3; arma(grupo, [...[[px, py + 0.315, 0.86, 0.03], [px, py - 0.315, 0.86, 0.03], [px - 0.415, py, 0.03, 0.62], [px + 0.415, py, 0.03, 0.62]].map(([x, y, w, h]) => caja(x, y, -0.825, w, h, 0.035, metal)), caja(px, py - 0.335, -0.79, 0.5, 0.014, 0.07, metal), ...[["#f4f8fc", -0.1], ["#8fd8a8", -0.03], ["#f6c7de", 0.03]].map(([c, x]) => palo(V(px + x, py - 0.322, -0.78), V(px + x + 0.045, py - 0.322, -0.775), 0.006, c, 5)), caja(px + 0.17, py - 0.31, -0.785, 0.09, 0.032, 0.04, "#39414e")], "izq", null);
  const t = gis(), pizarra = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.61).translate(px, py, -0.835), new THREE.MeshBasicMaterial({ map: t, color: t ? "#ffffff" : "#22343c" })); zonas.izq.grupo.add(pizarra);
  const bata = (x, c) => [torno([[0.02, 0.62], [0.075, 0.585], [0.088, 0.44], [0.098, 0.2], [0.115, 0], [0.09, 0.005]], c, 0, 0, 0, 10).scale(1, 1, 0.5).translate(x, -0.92, -0.76), ...[1, -1].map((s) => palo(V(x + s * 0.07, -0.36, -0.75), V(x + s * 0.112, -0.72, -0.73), 0.028, c, 7)), caja(x, -0.62, -0.698, 0.006, 0.5, 0.006, "#aebccb"), caja(x + 0.045, -0.5, -0.706, 0.05, 0.05, 0.006, "#cfdae4"), palo(V(x, -0.3, -0.84), V(x, -0.27, -0.74), 0.012, oscuro, 6)];
  arma(grupo, [caja(-2.02, -0.29, -0.835, 0.62, 0.06, 0.02, metal), ...bata(-2.16, "#f4f8fc"), ...bata(-1.89, "#e6eef6"), torno([[0, 0], [0.062, 0], [0.066, 0.02], [0.066, 0.33], [0.03, 0.385], [0.022, 0.41], [0, 0.41]], "#d8323f", -1.66, -1.42, -0.77, 14), caja(-1.66, -0.99, -0.76, 0.03, 0.035, 0.09, negro), pinta(new THREE.TorusGeometry(0.075, 0.009, 5, 14, Math.PI).rotateZ(-Math.PI / 2).translate(-1.655, -1.075, -0.74), negro), caja(-1.66, -1.25, -0.703, 0.07, 0.1, 0.006, "#f4f8fc"), caja(-1.66, -0.83, -0.842, 0.14, 0.14, 0.01, "#d8323f"), torno([[0, 0], [0.02, 0], [0.02, 0.07], [0, 0.078]], "#f4f8fc", -1.66, -0.868, -0.834, 8)], "izq", null);
  const reloj = arma(grupo, [pinta(new THREE.CylinderGeometry(0.14, 0.14, 0.03, 22).rotateX(Math.PI / 2), negro), pinta(new THREE.CylinderGeometry(0.119, 0.119, 0.036, 22).rotateX(Math.PI / 2), "#f4f8fc"), ...[0, 1, 2, 3].map((i) => caja(Math.sin(i * Math.PI / 2) * 0.1, Math.cos(i * Math.PI / 2) * 0.1, 0.02, 0.012, 0.012, 0.004, negro))], "izq", null); reloj.position.set(-1.2, 0.83, -0.82);
  const mano = (w, h, c, z) => { const m = new THREE.Mesh(caja(0, h / 2 - 0.012, z, w, h, 0.004, c), zonas.izq.pintura); reloj.add(m); return m; }, manos = [mano(0.016, 0.07, negro, 0.022), mano(0.011, 0.098, negro, 0.026), mano(0.006, 0.102, "#d8323f", 0.03)];

  // ---- derecha: ventana, mueble con tarja y lavaojos, semillas que germinan, botiquín
  const vx = 1.22, vy = 0.24, VW = 0.78, VH = 1.0, cielo = { uArriba: { value: new THREE.Color() }, uAbajo: { value: new THREE.Color() }, uAstro: { value: new THREE.Color() }, uAlto: { value: 0.6 } }; plano(new THREE.PlaneGeometry(VW, VH).translate(vx, vy, -0.842), FS_CIELO, cielo, 0);
  arma(grupo, [caja(vx, vy + VH / 2, -0.82, VW + 0.06, 0.045, 0.05, "#f4f8fc"), ...[-1, 1].map((s) => caja(vx + s * VW / 2, vy, -0.82, 0.045, VH, 0.05, "#f4f8fc")), caja(vx, vy, -0.825, 0.024, VH, 0.03, "#f4f8fc"), caja(vx, vy + 0.1, -0.825, VW, 0.024, 0.03, "#f4f8fc"), caja(vx, vy - VH / 2, -0.76, VW + 0.14, 0.036, 0.19, "#f4f8fc"),
    // el mueble
    caja(1.95, (MUEBLE - 0.04 + PISO + 0.08) / 2, -0.6, 2.24, MUEBLE - 0.04 - PISO - 0.08, 0.44, "#c4d2df"), caja(1.95, PISO + 0.04, -0.62, 2.2, 0.08, 0.4, negro), caja(1.95, MUEBLE - 0.02, -0.59, 2.3, 0.04, 0.5, "#3b4452"), ...[0, 1, 2, 3].flatMap((i) => { const x = 1.1 + i * 0.55; return [caja(x, -1.27, -0.374, 0.5, 0.66, 0.012, claro), caja(x + 0.17, -1.03, -0.36, 0.09, 0.016, 0.018, oscuro)]; }),
    // tarja con su llave y, junto, el lavaojos
    caja(1.98, MUEBLE + 0.002, -0.58, 0.36, 0.008, 0.28, "#8c9cac"), caja(1.98, MUEBLE + 0.005, -0.58, 0.3, 0.008, 0.22, "#4a5666"), pinta(new THREE.TorusGeometry(0.055, 0.011, 6, 14, Math.PI).rotateY(Math.PI / 2).translate(1.98, MUEBLE + 0.2, -0.7), metal), palo(V(1.98, MUEBLE, -0.755), V(1.98, MUEBLE + 0.2, -0.755), 0.011, metal, 7), palo(V(1.98, MUEBLE + 0.2, -0.645), V(1.98, MUEBLE + 0.165, -0.645), 0.011, metal, 7),
    torno([[0, 0.12], [0.08, 0.14], [0.1, 0.165], [0.094, 0.168], [0.07, 0.15], [0, 0.135]], "#2f9e6f", 2.32, MUEBLE, -0.56, 14), palo(V(2.32, MUEBLE, -0.56), V(2.32, MUEBLE + 0.13, -0.56), 0.014, metal, 7), ...[-1, 1].map((s) => torno([[0, 0], [0.018, 0], [0.018, 0.035], [0, 0.04]], "#f2c230", 2.32 + s * 0.035, MUEBLE + 0.145, -0.56, 8)), caja(2.32, -0.42, -0.842, 0.17, 0.17, 0.01, "#2f9e6f"), caja(2.32, -0.42, -0.834, 0.09, 0.03, 0.006, "#f4f8fc"), caja(2.32, -0.42, -0.834, 0.03, 0.09, 0.006, "#f4f8fc"),
    // botiquín. La cruz es verde, la señal de primeros auxilios: la roja sobre blanco es un emblema protegido
    caja(1.92, 0.1, -0.79, 0.34, 0.3, 0.1, "#f4f8fc"), caja(1.92, 0.1, -0.736, 0.13, 0.042, 0.008, "#2f9e6f"), caja(1.92, 0.1, -0.736, 0.042, 0.13, 0.008, "#2f9e6f"),
    // vasos de precipitados con las semillas, en el alféizar
    ...[-0.26, -0.1].map((x) => torno([[0, 0], [0.042, 0], [0.045, 0.05], [0.04, 0.05], [0, 0.05]], "#5c6a78", vx + x, vy - VH / 2 + 0.018, -0.74, 12)), torno([[0, 0], [0.056, 0], [0.076, 0.11], [0.083, 0.11], [0.083, 0.13], [0.066, 0.13], [0.064, 0.118], [0, 0.118]], "#3f6fd0", vx + 0.22, vy - VH / 2 + 0.018, -0.73, 14)], "der", null);
  const brote = (h, c = "#4bb58a") => [palo(V(0, 0, 0), V(0, h, 0), 0.005, c, 5), ...[1, -1].map((s) => pinta(new THREE.SphereGeometry(1, 7, 5).scale(0.026, 0.006, 0.013).rotateZ(s * 0.5).translate(s * 0.022, h + 0.008, 0), c))];
  const mecen = [[-0.275, 0.075], [-0.245, 0.05], [-0.115, 0.095], [-0.085, 0.062]].map(([x, h]) => { const o = arma(grupo, brote(h), "der", null); o.position.set(vx + x, vy - VH / 2 + 0.064, -0.74); return o; });
  const planta = arma(grupo, Array.from({ length: 9 }, (_, i) => { const g = new THREE.SphereGeometry(1, 7, 5).scale(0.028, 0.1, 0.01).translate(0, 0.1, 0); g.rotateX(0.25 + 0.17 * (i % 4)); g.rotateY(i * 2.4); return pinta(g, i % 3 ? "#2F9E6F" : "#48B97F"); }), "der", null); planta.position.set(vx + 0.22, vy - VH / 2 + 0.13, -0.73);

  // ---- cerca: unas hojas arriba y un matraz abajo, grandes y suaves. Enmarcan; no tapan a nadie
  const cerca = [plano(new THREE.PlaneGeometry(0.95, 0.95), FS_CERCA, { uTipo: { value: 0 }, uColor: { value: new THREE.Color("#2c7f5e") }, uAgua: { value: new THREE.Color() } }, 60), plano(new THREE.PlaneGeometry(0.62, 0.8), FS_CERCA, { uTipo: { value: 1 }, uColor: { value: new THREE.Color("#c8dcea") }, uAgua: { value: new THREE.Color("#3f8fd6") } }, 61)]; for (const m of cerca) m.material.depthTest = false;

  let reciente = -9, H = hora(12), giro = 0; const blanco = new THREE.Color(1, 1, 1), frio = new THREE.Color(0.72, 0.84, 1.15), t1 = new THREE.Color(), calido = new THREE.Color(1.04, 0.66, 0.68);      // rosa de tarde: más naranja volvía crema la pared
  return {
    grupo, zonas, arma, uZ, cerca,
    /** z: [estante, izquierda, derecha, fondo], de 0 a 1 · tarde: 0 a 1, el atardecer de la maqueta */
    prender(z, tarde) {
      uZ.value.set(...z); uTono.value.copy(blanco).lerp(calido, tarde * 0.85);
      ["estante", "izq", "der", "fondo"].forEach((n, i) => { const k = Math.max(z[i], z[3]), v = Math.max(0.012, k); zonas[n].grupo.visible = v > 0.013; zonas[n].luz.value.copy(frio).lerp(blanco, limitar(k * 1.2)).multiplyScalar(v).multiply(uTono.value); });
      pizarra.material.color.set(t ? "#ffffff" : "#22343c").multiplyScalar(Math.max(z[1], z[3], 0.012)).multiply(uTono.value);
      for (const k of ["arriba", "abajo", "astro"]) cielo["u" + k[0].toUpperCase() + k.slice(1)].value.copy(H[k]).lerp(TARDE[k], tarde); cielo.uAlto.value = H.alto + (TARDE.alto - H.alto) * tarde; uSolPiso.value.copy(t1.copy(H.sol).lerp(TARDE.sol, tarde));
    },
    /** Dónde van las formas de cerca: en las orillas de lo que se ve. x0, x1, y0, y1: la orilla de la escena a la distancia CERCA. */
    enmarcar(x0, x1, y0, y1) { cerca[0].position.set(x1 - 0.2, y1 - 0.12, CERCA); cerca[1].position.set(x0 + 0.08, y0 + 0.3, CERCA); },
    avanzar(dt, vida) {
      uT.value = vida; if (vida - reciente > 20) { reciente = vida; const d = new Date(); H = hora(d.getHours() + d.getMinutes() / 60); }
      const d = new Date(), s = d.getSeconds() + d.getMilliseconds() / 1000, salto = Math.floor(s) + 1 - Math.exp(-(s % 1) * 9) * Math.cos((s % 1) * 34), m = d.getMinutes() + s / 60;
      manos[2].rotation.z = -(salto - 1) / 60 * Math.PI * 2; manos[1].rotation.z = -m / 60 * Math.PI * 2; manos[0].rotation.z = -(d.getHours() % 12 + m / 60) / 12 * Math.PI * 2;
      planta.rotation.z = 0.03 * ruido(vida * 0.4, 21); planta.rotation.x = 0.025 * ruido(vida * 0.33, 22); mecen.forEach((o, i) => { o.rotation.z = 0.07 * ruido(vida * 0.35 + i, 30 + i); });
      const u = vida % 47; giro += dt * 0.9 * suave((u - 30) / 2) * suave((40 - u) / 6); mundo.rotation.y = giro;      // de vez en cuando alguien le dio vuelta al globo
    },
  };
}
