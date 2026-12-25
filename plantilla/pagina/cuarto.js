// El cuarto del laboratorio, en tres planos. Plano con medidas y recorridos: docs/pagina/plan.md, 15.
//   fondo: pared, pizarrón, reloj, ventana, mueble con tarja y lo de seguridad · medio: el estante · cerca: la mesa
// Un metro = una unidad. Todo se junta en una malla por zona de luz (su contorno, otra): pocas llamadas de dibujo.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { uSolVista } from "../interactivos/kit/npr.js";
import { caja, palo, torno, bola, pinta, V, VS, FS } from "./formas.js";
import { ruido, suave, limitar } from "./ritmo.js";

export const PISO = -1.75, S = 1.45, MESA = PISO + 0.335 * S, REPISA = -0.3, ALTA = 0.758, MUEBLE = -0.85;
// uZ: cuánto está prendida cada lámpara (estante, izquierda, derecha, fondo)
const LUZ = /* glsl */ `uniform vec4 uZ; uniform vec3 uTono;
float bano(vec2 p, vec2 c, float r) { vec2 q = (p - c) / vec2(r, r * 1.25); return smoothstep(1.0, 0.25, length(q)); }`;
const VS_PLANO = /* glsl */ `varying vec3 vM; void main() { vec4 m = modelMatrix * vec4(position, 1.0); vM = m.xyz; gl_Position = projectionMatrix * viewMatrix * m; }`;
// La luz de la mañana está horneada en Blender (horno/laboratorio.py) y guardada en cinco imágenes propias. Aquí solo se junta:
//   frente: la pared con todo lo que cuelga de ella y el frente del mueble, vistos de frente · luz: cuánta luz le llega a cada superficie acostada
//   sol: dónde da el sol directo (arriba, en el frente; abajo, en las superficies). Va aparte para que la tarde lo pueda apagar.
export const FRENTE = [-4.3, -1.75, 8.6, 4.05];      // x, y, ancho y alto que cubre «frente»
//                       en el mundo: x, z, ancho, fondo · en la imagen: x, y, ancho, alto
export const SUPERFICIES = { piso: [[-4.3, -0.85, 8.6, 4.05], [0, 0, 1, 0.470703125]], alfeizar: [[0.77, -0.95, 0.9, 0.3], [0, 0.4765625, 0.28125, 0.09375]], mesa: [[-0.8875, 0.8725, 1.775, 0.935], [0, 0.578125, 0.5, 0.263671875]], repisa: [[-0.75, -0.45, 1.5, 0.95], [0.515625, 0.578125, 0.46875, 0.296875]], cubierta: [[0.8, -0.84, 2.3, 0.5], [0, 0.890625, 1, 0.09375]] };
const MAPAS = /* glsl */ `uniform sampler2D uFrente, uLuzMapa, uSolMapa; uniform vec3 uSol;
const vec4 FR = vec4(${FRENTE.map((n) => n.toFixed(4)).join(", ")});
vec2 deFrente(vec2 p) { return clamp(vec2((p.x - FR.x) / FR.z, 1.0 - (p.y - FR.y) / FR.w), 0.002, 0.998); }`;
const FS_PLANO = /* glsl */ `varying vec3 vM; ${LUZ} ${MAPAS} uniform vec3 uColor; uniform vec4 uMundo, uImagen; uniform float uEspejo, uLoseta;
float h2(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float grano(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), f.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + 1.0), f.x), f.y); }
void main() {
  vec2 u = uImagen.xy + clamp((vM.xz - uMundo.xy) / uMundo.zw, 0.006, 0.994) * uImagen.zw; vec3 luz = texture2D(uLuzMapa, u).rgb * 1.6; float s = texture2D(uSolMapa, vec2(u.x, (1.0 + 2.0 * u.y) / 3.0)).r;
  vec3 c = uColor * (0.955 + 0.09 * grano(vM.xz * 26.0));
  if (uLoseta > 0.0) { vec2 q = vec2(vM.x, vM.z) / uLoseta, j = abs(fract(q) - 0.5); float a = fwidth(q.y) + 0.004; c *= (0.965 + 0.07 * h2(floor(q))) * (1.0 - 0.26 * smoothstep(0.493 - a, 0.493 + a * 0.5, max(j.x, j.y))); }
  c *= luz * (1.0 + s * uSol);
  // lo pulido refleja la pared, ya borrosa: por eso se nota que es piso encerado y no cartulina
  vec3 d = normalize(vM - cameraPosition), r = vec3(d.x, -d.y, d.z); vec2 h = vM.xy + r.xy * ((-0.85 - vM.z) / min(r.z, -0.05)); float roce = pow(1.0 - r.y, 4.0);
  c = mix(c, texture2D(uFrente, deFrente(h), 5.0).rgb * (0.7 + 0.3 * luz), uEspejo * roce);
  float k = max(uZ.w, mix(uZ.y, uZ.z, smoothstep(-0.5, 0.5, vM.x)) * 0.92); if (uMundo.w < 0.96 && uMundo.y < 0.0) k = max(uZ.w, uMundo.x < 0.0 ? uZ.x : uZ.z);
  gl_FragColor = vec4(c * mix(0.012, 1.0, k) * uTono, 1.0);
  #include <colorspace_fragment>
  gl_FragColor *= smoothstep(0.013, 0.26, k);
}`;
const FS_PARED = /* glsl */ `varying vec3 vM; ${LUZ} ${MAPAS}
void main() {
  vec2 u = deFrente(vM.xy); vec3 c = texture2D(uFrente, u).rgb * (1.0 + texture2D(uSolMapa, vec2(u.x, u.y / 3.0)).r * uSol); c = mix(c, 1.0 - 0.3 * exp((0.7 - c) / 0.3), step(0.7, c));      // lo muy claro se frena antes de quemarse
  // cada lámpara baña su pedazo de pared; al final, el cuarto entero
  float b = max(max(bano(vM.xy, vec2(0.0, 0.25), 1.25) * uZ.x * 0.8, bano(vM.xy, vec2(-1.35, 0.1), 1.35) * uZ.y), bano(vM.xy, vec2(1.35, 0.0), 1.35) * uZ.z); b = max(b, uZ.w);
  gl_FragColor = vec4(c * mix(0.03, 1.0, b) * uTono, smoothstep(0.0, 0.18, b));
  #include <colorspace_fragment>
}`;
// la ventana da a un patio: cielo, árboles y patio son tres imágenes a distinta distancia. Cada una se recorre distinto con la cámara, como al asomarse
const FS_FUERA = /* glsl */ `varying vec3 vM; ${LUZ} uniform float uT, uTarde; uniform vec4 uHueco; uniform sampler2D uCielo, uArboles, uPatio;
vec2 capa(vec2 p, vec2 c, float k) { p = 0.14 + 0.72 * p - c * k; return vec2(p.x, 1.0 - p.y); }
void main() {
  vec2 p = (vM.xy - uHueco.xy) / uHueco.zw + 0.5, c = clamp(cameraPosition.xy - vec2(0.03, 0.9), -1.1, 1.1);
  vec3 o = texture2D(uCielo, capa(p, c, 0.105) + vec2(0.03 * sin(uT * 0.021), 0.0)).rgb; float l = dot(o, vec3(0.3, 0.5, 0.2));
  o = mix(o, mix(vec3(1.0, 0.36, 0.13), vec3(0.17, 0.11, 0.42), smoothstep(0.12, 0.95, p.y)) + (l - 0.45) * vec3(0.75, 0.3, 0.3), uTarde);
  vec2 q = capa(p, c, 0.06); q.x += (1.0 - q.y) * 0.004 * (sin(uT * 0.8 + q.y * 7.0) + 0.5 * sin(uT * 1.7 + q.x * 19.0)); vec4 a = texture2D(uArboles, q); o = mix(o, a.rgb * mix(vec3(1.0), vec3(0.42, 0.2, 0.3), uTarde), a.a);
  a = texture2D(uPatio, capa(p, c, 0.025)); o = mix(o, a.rgb * mix(vec3(1.0), vec3(0.5, 0.26, 0.34), uTarde), a.a);
  o += (0.05 * smoothstep(0.05, 0.0, abs(fract((p.x + p.y * 0.6) * 0.9 + c.x * 0.12) - 0.42) - 0.06)) * (1.0 - 0.7 * uTarde);      // el vidrio
  gl_FragColor = vec4(o * mix(0.02, 1.0, max(uZ.w, uZ.z * 0.35)), 1.0);
  #include <colorspace_fragment>
  gl_FragColor *= smoothstep(0.013, 0.26, max(uZ.w, uZ.z * 0.35));
}`;

// el contorno es la misma forma un poco más gorda. En una esquina de caja cada cara se iba por su lado y la línea se cortaba: aquí las tres salen juntas
const VS_FILO = VS.replace("vN * uGrosor", "normalMatrix * normal * uGrosor");
export function orilla(g) {
  const p = g.attributes.position, n = g.attributes.normal, juntos = new Map(), o = g.clone(), a = V(0, 0, 0), b = V(0, 0, 0);
  for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map((x) => Math.round(x * 5000)).join(); if (!juntos.has(k)) juntos.set(k, []); juntos.get(k).push(i); }
  for (const l of juntos.values()) {
    const caras = []; for (const i of l) { b.fromBufferAttribute(n, i).normalize(); if (!caras.some((q) => q.dot(b) > 0.99)) caras.push(b.clone()); }
    a.set(0, 0, 0); for (const q of caras) a.add(q); if (a.lengthSq() < 0.01) continue; a.normalize(); a.multiplyScalar(1 / Math.max(0.57, Math.min(...caras.map((q) => q.dot(a)))));
    for (const i of l) o.attributes.normal.setXYZ(i, a.x, a.y, a.z);
  }
  return o;
}

/** mapas: { frente, luz, sol, cielo, arboles, patio }, ya cargados. Sin ellos (pruebas en node) queda un gris parejo. */
export function crearCuarto({ tinta, mapas = {} }) {
  const grupo = new THREE.Group(), uZ = { value: new THREE.Vector4(0, 0, 0, 0) }, uTono = { value: new THREE.Color(1, 1, 1) }, uT = { value: 0 }, uTarde = { value: 0 }, uSol = { value: new THREE.Color() };
  const gris = new THREE.DataTexture(new Uint8Array([160, 160, 160, 255]), 1, 1); gris.needsUpdate = true; const mapa = (n) => ({ value: mapas[n] || gris }), luces = { uFrente: mapa("frente"), uLuzMapa: mapa("luz"), uSolMapa: mapa("sol"), uSol };
  const zonas = Object.fromEntries(["estante", "izq", "der", "fondo"].map((n) => { const luz = { value: new THREE.Color(0, 0, 0) }, mat = (g) => new THREE.ShaderMaterial({ vertexShader: g ? VS_FILO : VS, fragmentShader: FS, side: g ? THREE.BackSide : THREE.FrontSide, uniforms: { uSol: uSolVista, uLuz: luz, uTinta: tinta, uGrosor: { value: g } } }); const g = new THREE.Group(); g.visible = false; grupo.add(g); return [n, { grupo: g, luz, pintura: mat(0), filo: mat(0.0046), chico: mat(0.0034) }]; }));
  /** Junta formas ya pintadas en una sola malla con su contorno. filo: "filo" grueso, "chico" o null (sin tinta). */
  const arma = (padre, formas, zona = "fondo", filo = "chico") => { const g = mergeGeometries(formas), o = new THREE.Group(), Z = zonas[zona]; if (padre === grupo) padre = Z.grupo; if (filo) o.add(new THREE.Mesh(orilla(g), Z[filo])); o.add(new THREE.Mesh(g, Z.pintura)); padre.add(o); return o; };
  const plano = (g, fs, u, orden) => { const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: VS_PLANO, fragmentShader: fs, transparent: orden < 0 || orden > 50, depthWrite: orden >= 0 && orden < 50, uniforms: { uZ, uTono, uT, ...u } })); m.renderOrder = orden; grupo.add(m); return m; };
  const metal = "#b9c6d3", oscuro = "#6f8092", claro = "#dbe5ee", negro = "#2f3947", tubo = (x, z, y0, y1) => caja(x, (y0 + y1) / 2, z, 0.036, y1 - y0, 0.036, metal);

  const vx = 1.22, vy = 0.24, VW = 0.78, VH = 1.0, muro = new THREE.Shape([[-9, -1.8], [9, -1.8], [9, 7.2], [-9, 7.2]].map((p) => new THREE.Vector2(...p))); muro.holes.push(new THREE.Path([[-1, -1], [-1, 1], [1, 1], [1, -1]].map(([x, y]) => new THREE.Vector2(vx + x * VW / 2, vy + y * VH / 2))));
  plano(new THREE.ShapeGeometry(muro).translate(0, 0, -0.85), FS_PARED, luces, -50);
  /** Una superficie acostada con su luz horneada. espejo: cuánto refleja · loseta: de qué tamaño, si lleva */
  const superficie = (n, y, color, espejo, loseta = 0) => { const [m, i] = SUPERFICIES[n], g = n === "piso" ? new THREE.PlaneGeometry(18, 9).rotateX(-Math.PI / 2).translate(0, 0, 3.65) : new THREE.PlaneGeometry(m[2], m[3]).rotateX(-Math.PI / 2).translate(m[0] + m[2] / 2, 0, m[1] + m[3] / 2); return plano(g.translate(0, y, 0), FS_PLANO, { ...luces, uColor: { value: new THREE.Color(color) }, uMundo: { value: new THREE.Vector4(...m) }, uImagen: { value: new THREE.Vector4(...i) }, uEspejo: { value: espejo }, uLoseta: { value: loseta } }, n === "piso" ? 0 : 1); };
  superficie("piso", PISO, "#a9b9c9", 0.75, 0.62);

  // ---- el estante: las columnas del inicio salen de su repisa
  arma(grupo, [
    caja(0, REPISA - 0.022, 0.025, 1.5, 0.044, 0.95, "#cfdae4"), caja(0, REPISA - 0.055, 0.485, 1.5, 0.03, 0.02, "#19A394"), caja(0, -0.98, -0.1, 1.44, 0.034, 0.66, metal), caja(0, ALTA - 0.016, -0.26, 1.5, 0.032, 0.4, "#cfdae4"),
    ...[-0.72, 0.72].flatMap((x) => [tubo(x, -0.44, PISO, ALTA - 0.03), tubo(x, 0.42, PISO, REPISA - 0.04), caja(x, -1.5, -0.01, 0.026, 0.026, 0.84, oscuro), palo(V(x, 0.42, -0.42), V(x, ALTA - 0.04, -0.1), 0.01, oscuro, 5)]), caja(0, 0.24, -0.45, 1.42, 0.02, 0.02, oscuro),
    // abajo, frascos de reactivos con tapa y etiqueta
    ...[[-0.6, "#E8573F", 0.2], [-0.02, "#3D7DE0", 0.19], [0.1, "#dfe9f2", 0.13], [0.62, "#19A394", 0.17]].flatMap(([x, c, h]) => [torno([[0, 0], [0.052, 0], [0.056, 0.01], [0.056, h * 0.72], [0.03, h * 0.88], [0.03, h]], c, x, -0.962, 0.08, 9), torno([[0, h + 0.03], [0.034, h + 0.03], [0.036, h - 0.012], [0, h - 0.012]], "#39414e", x, -0.962, 0.08, 9), caja(x, -0.962 + h * 0.38, 0.137, 0.06, h * 0.3, 0.004, "#ffffff")]),
  ], "estante", "filo");
  superficie("repisa", REPISA + 0.0012, "#dfe8f0", 0.35);
  // arriba: molécula de metano, globo terráqueo y embudo en su soporte
  const alta = (x) => [x, ALTA, -0.24], [mx, my, mz] = alta(-0.14), tetra = [[0, 1, 0], [0.94, -0.33, 0], [-0.47, -0.33, 0.82], [-0.47, -0.33, -0.82]].map((p) => V(...p).multiplyScalar(0.082).add(V(mx, my + 0.105, mz)));
  const [sx, sy, sz] = alta(0.13);
  arma(grupo, [bola(mx, my + 0.105, mz, 0.042, negro, 9), ...tetra.flatMap((p) => [palo(V(mx, my + 0.105, mz), p, 0.008, oscuro, 5), bola(p.x, p.y, p.z, 0.027, "#f4f8fc", 7)]),
    caja(sx, sy + 0.007, sz, 0.15, 0.014, 0.1, oscuro), palo(V(sx - 0.055, sy, sz - 0.02), V(sx - 0.055, sy + 0.27, sz - 0.02), 0.006, metal, 6), pinta(new THREE.TorusGeometry(0.034, 0.005, 5, 14).rotateX(Math.PI / 2).translate(sx + 0.02, sy + 0.2, sz), oscuro), palo(V(sx - 0.055, sy + 0.2, sz - 0.02), V(sx - 0.012, sy + 0.2, sz - 0.004), 0.005, oscuro, 5), torno([[0.006, 0.1], [0.006, 0.165], [0.046, 0.235], [0.05, 0.235], [0.012, 0.162], [0.01, 0.1]], "#bfe0ee", sx + 0.02, sy, sz, 14), torno([[0, 0.004], [0.034, 0.004], [0.036, 0.07], [0.033, 0.07], [0.031, 0.03], [0, 0.03]], "#9fd3e6", sx + 0.02, sy + 0.012, sz, 14)], "estante");
  const globo = new THREE.Group(); globo.position.set(-0.5, ALTA + 0.155, -0.24); globo.rotation.z = -0.41; zonas.estante.grupo.add(globo); const mundo = arma(globo, [bola(0, 0, 0, 0.1, "#3f8fd6", 12), ...[[0.5, -1.7, 0.05], [0.1, -1.05, 0.045], [-0.35, -1.0, 0.034], [0.75, 0.3, 0.05], [0.1, 0.35, 0.05], [0.65, 1.3, 0.062], [0.3, 1.9, 0.036], [-0.42, 2.4, 0.03], [1.2, 0.9, 0.05]].map(([la, lo, r]) => { const g = new THREE.SphereGeometry(r, 7, 4).scale(1, 1, 0.28).translate(0, 0, 0.0985); g.rotateX(-la); g.rotateY(lo); return pinta(g, "#4bb58a"); })], "estante");
  arma(grupo, [torno([[0, 0], [0.062, 0], [0.06, 0.014], [0.012, 0.026], [0.01, 0.05], [0, 0.05]], oscuro, -0.5, ALTA, -0.24, 14), pinta(new THREE.TorusGeometry(0.112, 0.005, 4, 14, Math.PI).rotateZ(-Math.PI / 2 - 0.41).translate(-0.5, ALTA + 0.155, -0.24), metal)], "estante");

  // ---- la mesa: resina oscura, patas de metal; debajo, las mochilas de quienes trabajan
  const mochila = (x, z, g, c, c2) => { const f = [pinta(new THREE.CapsuleGeometry(0.105, 0.13, 2, 9).scale(1, 1, 0.72).translate(0, 0.165, 0), c), pinta(new THREE.CapsuleGeometry(0.062, 0.05, 2, 8).rotateZ(Math.PI / 2).scale(1, 1, 0.6).translate(0, 0.1, 0.072), c2), pinta(new THREE.TorusGeometry(0.032, 0.008, 5, 10, Math.PI).translate(0, 0.325, 0), negro)]; return f.map((q) => q.rotateY(g).translate(x, PISO, z)); };
  arma(grupo, [caja(0, MESA - 0.026, 1.34, 1.78, 0.052, 0.94, "#343b48"), ...[-0.8, 0.8].flatMap((x) => [0.94, 1.74].map((z) => caja(x, (PISO + MESA - 0.05) / 2, z, 0.045, MESA - 0.05 - PISO, 0.045, metal))), caja(0, PISO + 0.12, 0.94, 1.6, 0.026, 0.026, oscuro), ...mochila(-0.16, 1.5, 0.35, "#E8573F", "#b93f2d"), ...mochila(0.14, 1.42, -0.3, "#3f6fd0", "#2c4f9c")], "izq", "filo");
  superficie("mesa", MESA + 0.0012, "#4c5768", 0.7);
  // sobre la mesa, al centro: gradilla con tubos y dos muestras de mineral con su lupa
  const gx = 0.0, gz = 1.6, tubos = ["#e8628f", "#f0a63c", "#4fb8a0", "#5b8fe6"];
  const enseres = [arma(grupo, [caja(gx, MESA + 0.008, gz, 0.2, 0.014, 0.056, claro), caja(gx, MESA + 0.074, gz, 0.2, 0.01, 0.056, claro), ...[-1, 1].map((s) => caja(gx + s * 0.096, MESA + 0.042, gz, 0.01, 0.072, 0.056, claro)), ...tubos.flatMap((c, i) => { const x = gx - 0.066 + i * 0.044; return [torno([[0, 0], [0.01, 0.004], [0.0125, 0.014], [0.0125, 0.05 + 0.012 * (i % 3)], [0, 0.05 + 0.012 * (i % 3)]], c, x, MESA + 0.014, gz, 7), torno([[0.013, 0.05 + 0.012 * (i % 3)], [0.013, 0.118], [0.0155, 0.122], [0.012, 0.124], [0.011, 0.05]], "#cfe6f0", x, MESA + 0.014, gz, 7)]; })], "izq")];
  const cristal = (x, z, r, c, g) => pinta(new THREE.IcosahedronGeometry(r, 0).scale(0.8, 1.15, 0.75).rotateZ(g).translate(x, MESA + r * 0.75, z), c);
  enseres.push(arma(grupo, [cristal(0.27, 1.7, 0.03, "#9a7be0", 0.3), cristal(0.305, 1.68, 0.022, "#b79af0", -0.5), cristal(0.36, 1.71, 0.024, "#4fb8a0", 0.8), pinta(new THREE.TorusGeometry(0.036, 0.006, 6, 18).rotateX(Math.PI / 2).translate(-0.24, MESA + 0.012, 1.7), negro), pinta(new THREE.CylinderGeometry(0.034, 0.034, 0.004, 16).translate(-0.24, MESA + 0.012, 1.7), "#bfe0ee"), palo(V(-0.21, MESA + 0.012, 1.722), V(-0.14, MESA + 0.012, 1.765), 0.008, "#c22f45", 6)], "der"));

  // ---- la pared: pizarrón, reloj, batas, extintor, botiquín y letreros están en la imagen «frente». Aquí solo lo que se mueve o tiene fondo
  const reloj = new THREE.Group(); reloj.name = "reloj"; reloj.position.set(-1.2, 0.83, -0.845); zonas.izq.grupo.add(reloj);
  const mano = (w, h, c, z) => { const m = new THREE.Mesh(caja(0, h / 2 - 0.012, z, w, h, 0.004, c), zonas.izq.pintura); reloj.add(m); return m; }, manos = [mano(0.016, 0.07, negro, 0.022), mano(0.011, 0.098, negro, 0.026), mano(0.006, 0.102, "#d8323f", 0.03)];

  // ---- derecha: la ventana y su patio, el mueble con tarja y lavaojos, semillas que germinan, botiquín
  const claros = [["cielo", "uCielo"], ["arboles", "uArboles"], ["patio", "uPatio"]]; plano(new THREE.PlaneGeometry(VW + 0.24, VH + 0.24).translate(vx, vy, -1.0), FS_FUERA, { uTarde, uHueco: { value: new THREE.Vector4(vx, vy, VW, VH) }, ...Object.fromEntries(claros.map(([n, u]) => [u, mapa(n)])) }, 0);
  plano(new THREE.PlaneGeometry(2.3, MUEBLE - PISO).translate(1.95, (MUEBLE + PISO) / 2, -0.35), FS_PARED, luces, 0); superficie("cubierta", MUEBLE, "#465061", 0.7);
  // el marco y el alféizar también toman su luz de «frente»
  const b = "#ffffff"; plano(mergeGeometries([...[-1, 1].flatMap((s) => [caja(vx + s * (VW / 2 - 0.016), vy, -0.965, 0.032, VH, 0.03, b), caja(vx, vy + s * (VH / 2 - 0.016), -0.965, VW, 0.032, 0.03, b)]), caja(vx, vy, -0.965, 0.026, VH, 0.026, b), caja(vx, vy + 0.1, -0.965, VW, 0.026, 0.026, b), caja(vx, vy - VH / 2 - 0.004, -0.8, VW + 0.12, 0.036, 0.3, b)]), FS_PARED, luces, 0); superficie("alfeizar", vy - VH / 2 + 0.0148, "#eef4fa", 0.2);
  arma(grupo, [
    // el hueco de la ventana, con el grueso del muro, y su marco al fondo
    ...[-1, 1].map((s) => caja(vx + s * (VW / 2 + 0.01), vy, -0.925, 0.02, VH, 0.148, s < 0 ? "#c3d0dd" : "#eaf2f8")), caja(vx, vy + VH / 2 + 0.01, -0.925, VW, 0.02, 0.148, "#b4c3d2"), caja(0.815, (MUEBLE + PISO) / 2 - 0.004, -0.6, 0.03, MUEBLE - PISO - 0.008, 0.49, "#9fb0c1"),
    // tarja con su llave y, junto, el lavaojos
    caja(1.98, MUEBLE + 0.002, -0.58, 0.36, 0.008, 0.28, "#8c9cac"), caja(1.98, MUEBLE + 0.005, -0.58, 0.3, 0.008, 0.22, "#4a5666"), pinta(new THREE.TorusGeometry(0.055, 0.011, 6, 14, Math.PI).rotateY(Math.PI / 2).translate(1.98, MUEBLE + 0.2, -0.7), metal), palo(V(1.98, MUEBLE, -0.755), V(1.98, MUEBLE + 0.2, -0.755), 0.011, metal, 7), palo(V(1.98, MUEBLE + 0.2, -0.645), V(1.98, MUEBLE + 0.165, -0.645), 0.011, metal, 7),
    torno([[0, 0.12], [0.08, 0.14], [0.1, 0.165], [0.094, 0.168], [0.07, 0.15], [0, 0.135]], "#2f9e6f", 2.32, MUEBLE, -0.56, 14), palo(V(2.32, MUEBLE, -0.56), V(2.32, MUEBLE + 0.13, -0.56), 0.014, metal, 7), ...[-1, 1].map((s) => torno([[0, 0], [0.018, 0], [0.018, 0.035], [0, 0.04]], "#f2c230", 2.32 + s * 0.035, MUEBLE + 0.145, -0.56, 8)),
    // vasos de precipitados con las semillas, en el alféizar
    ...[-0.26, -0.1].map((x) => torno([[0, 0], [0.042, 0], [0.045, 0.05], [0.04, 0.05], [0, 0.05]], "#5c6a78", vx + x, vy - VH / 2 + 0.018, -0.74, 12)), torno([[0, 0], [0.056, 0], [0.076, 0.11], [0.083, 0.11], [0.083, 0.13], [0.066, 0.13], [0.064, 0.118], [0, 0.118]], "#3f6fd0", vx + 0.22, vy - VH / 2 + 0.018, -0.73, 14)], "der", null);
  const brote = (h, c = "#4bb58a") => [palo(V(0, 0, 0), V(0, h, 0), 0.005, c, 5), ...[1, -1].map((s) => pinta(new THREE.SphereGeometry(1, 7, 5).scale(0.026, 0.006, 0.013).rotateZ(s * 0.5).translate(s * 0.022, h + 0.008, 0), c))];
  const mecen = [[-0.275, 0.075], [-0.245, 0.05], [-0.115, 0.095], [-0.085, 0.062]].map(([x, h]) => { const o = arma(grupo, brote(h), "der", null); o.position.set(vx + x, vy - VH / 2 + 0.064, -0.74); return o; });
  const planta = arma(grupo, Array.from({ length: 9 }, (_, i) => { const g = new THREE.SphereGeometry(1, 7, 5).scale(0.028, 0.1, 0.01).translate(0, 0.1, 0); g.rotateX(0.25 + 0.17 * (i % 4)); g.rotateY(i * 2.4); return pinta(g, i % 3 ? "#2F9E6F" : "#48B97F"); }), "der", null); planta.position.set(vx + 0.22, vy - VH / 2 + 0.13, -0.73);

  const DIA = new THREE.Color(1.75, 1.66, 1.5), OCASO = new THREE.Color(1.6, 0.62, 0.3); let giro = 0, tardeAhora = 0; const blanco = new THREE.Color(1, 1, 1), frio = new THREE.Color(0.72, 0.84, 1.15), calido = new THREE.Color(1.04, 0.66, 0.68);      // rosa de tarde: más naranja volvía crema la pared
  return {
    grupo, zonas, arma, uZ, enseres,
    /** z: [estante, izquierda, derecha, fondo], de 0 a 1 · tarde: 0 a 1, el atardecer de la maqueta */
    prender(z, tarde) {
      uZ.value.set(...z); uTono.value.copy(blanco).lerp(calido, tarde * 0.85);
      ["estante", "izq", "der", "fondo"].forEach((n, i) => { const k = Math.max(z[i], z[3]), v = Math.max(0.012, k); zonas[n].grupo.visible = v > 0.013; zonas[n].luz.value.copy(frio).lerp(blanco, limitar(k * 1.2)).multiplyScalar(v).multiply(uTono.value); });
      tardeAhora = tarde; uTarde.value = tarde; uSol.value.copy(DIA).lerp(OCASO, tarde);
    },
    avanzar(dt, vida) {
      uT.value = vida; uSol.value.copy(DIA).lerp(OCASO, tardeAhora).multiplyScalar(0.9 + 0.1 * ruido(vida * 0.11, 51));      // pasa una nube: el sol baja apenas
      const d = new Date(), s = d.getSeconds() + d.getMilliseconds() / 1000, salto = Math.floor(s) + 1 - Math.exp(-(s % 1) * 9) * Math.cos((s % 1) * 34), m = d.getMinutes() + s / 60;
      manos[2].rotation.z = -(salto - 1) / 60 * Math.PI * 2; manos[1].rotation.z = -m / 60 * Math.PI * 2; manos[0].rotation.z = -(d.getHours() % 12 + m / 60) / 12 * Math.PI * 2;
      planta.rotation.z = 0.03 * ruido(vida * 0.4, 21); planta.rotation.x = 0.025 * ruido(vida * 0.33, 22); mecen.forEach((o, i) => { o.rotation.z = 0.07 * ruido(vida * 0.35 + i, 30 + i); });
      const u = vida % 47; giro += dt * 0.9 * suave((u - 30) / 2) * suave((40 - u) / 6); mundo.rotation.y = giro;      // de vez en cuando alguien le dio vuelta al globo
    },
  };
}
