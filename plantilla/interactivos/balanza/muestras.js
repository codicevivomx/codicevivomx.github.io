// Muestras de la balanza: los objetos que se pesan, dibujados con el mismo render del taller (../kit/npr.js).
// La masa, el nombre y la fuente de cada una vienen del archivo de datos (resultado.muestras y resultado.recipiente);
// aquí solo va su forma. Medidas en metros. El grosor de las monedas (2 mm) y las formas son estimados: no pesan.
import * as THREE from "three";
import { materialNPR, contorno, uSolVista, uAtenuar } from "../kit/npr.js";
import { crearSal, granosDeMonton, granosRegados, montoncito } from "../kit/sal.js";

const mat = (nombre, cv_tipo, cv_hex, cv_gris = 0) => materialNPR({ name: `muestra_${nombre}`, userData: { cv_tipo, cv_hex, cv_gris } });
const M = {
  oro: () => mat("oro", "toon", "D8B25C"), plata: () => mat("plata", "toon", "C9CBD0"), piedra: () => mat("piedra", "toon", "8D8A84"),
  porcelana: () => mat("porcelana", "toon", "F3F1EA"), brasa: () => mat("brasa", "coral", "D9694F"),
  vidrio: () => mat("vidrio", "vidrio", "D6EAF7"),
};
function malla(geo, material, borde = 0.0006) {
  const m = new THREE.Mesh(geo, material);
  if (borde && material.userData.tipo !== "vidrio") contorno(m, borde);
  return m;
}
const torno = (puntos, seg = 40) => new THREE.LatheGeometry(puntos.map(([r, y]) => new THREE.Vector2(r, y)), seg);

// moneda bimetálica: centro y anillo (familia C: $10 centro plateado y anillo dorado; $1, $2 y $5 al revés)
function moneda(d_mm, centro, anillo) {
  const g = new THREE.Group(), r = d_mm / 2000, h = 0.002;
  const a = malla(torno([[r * 0.62, 0], [r, 0], [r, h], [r * 0.62, h]]), M[anillo]());
  const c = malla(new THREE.CylinderGeometry(r * 0.62, r * 0.62, h * 1.12, 32), M[centro](), 0);
  c.position.y = h / 2;
  g.add(a, c);
  return g;
}
function piedra() {
  const geo = new THREE.IcosahedronGeometry(0.02, 1), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {               // un canto rodado: aplastado y un poco irregular (siempre igual)
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.12 * Math.sin(x * 310 + y * 170) + 0.08 * Math.cos(z * 260);
    p.setXYZ(i, x * 1.25 * k, y * 0.62 * k, z * 0.95 * k);
  }
  geo.computeVertexNormals();
  const m = malla(geo, M.piedra());
  m.position.y = 0.0125;
  const g = new THREE.Group(); g.add(m);
  return g;
}
// vidrio de reloj de 75 mm: casquete de flecha 8 mm; alto de su cara a la distancia r del centro
const VR = { R: 0.0375, f: 0.008 };
VR.rc = (VR.R * VR.R + VR.f * VR.f) / (2 * VR.f);
const altoVidrio = (r) => VR.rc - Math.sqrt(VR.rc * VR.rc - r * r);
// la sal del kit (kit/sal.js): el mismo montón en la mesa y dentro del vidrio, y regada si cayó directo en el platillo.
// Se dibuja con los gramos que dicen los datos; SAL_CABE es lo que hay entre las otras muestras (10 g justos): con más, saldría más chico de lo que pesa.
const SAL_CABE = 0.028, SAL_REGADA = 0.045;
function sal(nivel = "ligera", gramos = 10) {
  const g = new THREE.Group(), v = { t: 0, regada: 0, vidrio: 0 };
  /** @type {any} */ let s = null, a = null, r = null, datos = new Float32Array(0);
  const pinta = () => {
    const piso = (x, z) => v.vidrio * altoVidrio(Math.min(VR.R, Math.hypot(x, z))), k = v.regada, alto = 1 - k;
    for (let i = 0; i < datos.length; i += 4) {
      const x = datos[i] = a.datos[i] + (r.datos[i] - a.datos[i]) * k, z = datos[i + 2] = a.datos[i + 2] + (r.datos[i + 2] - a.datos[i + 2]) * k;
      datos[i + 1] = a.datos[i + 1] * alto + r.datos[i + 1] * k + piso(x, z); datos[i + 3] = a.datos[i + 3] + (r.datos[i + 3] - a.datos[i + 3]) * k;
    }
    s.pinta(datos, a.cuantos, alto > 0 ? montoncito({ gramos: gramos * alto ** 3, radio_max: SAL_CABE }) : null, piso);
  };
  g.userData.sal = {
    nivel(n) {
      s?.soltar(); s = crearSal({ nivel: n, gramos }); a = granosDeMonton({ gramos, nivel: n, radio_max: SAL_CABE }); r = granosRegados({ gramos, nivel: n, radio: SAL_REGADA }); datos = new Float32Array(a.datos.length);
      const [granos, bulto] = s.grupo.children; granos.renderOrder = 4; bulto.renderOrder = 3;      // después del vidrio de reloj, que va abajo
      granos.raycast = (rc, hits) => {      // regada no tiene bulto: se toca donde están sus granos
        if (bulto.visible) return; const p = rc.ray.clone().applyMatrix4(granos.matrixWorld.clone().invert()).intersectBox(granos.geometry.boundingBox, new THREE.Vector3());
        if (p) { p.applyMatrix4(granos.matrixWorld); hits.push({ distance: rc.ray.origin.distanceTo(p), point: p, object: granos }); }
      };
      g.add(s.grupo); pinta();
    },
    /** se acomoda sin brincar: regada y vidrio, sí o no. @returns {boolean} si sigue moviéndose */
    paso(ms, regada, vidrio) {
      const va = (x, meta, tarda) => (meta > x ? Math.min(meta, x + ms / tarda) : Math.max(meta, x - ms / tarda)), k = va(v.t, +regada, 420), d = va(v.vidrio, +vidrio, 160);
      if (k === v.t && d === v.vidrio) return false;
      v.t = k; v.regada = 1 - (1 - k) ** 2; v.vidrio = d; pinta(); return true;      // cae, se abre de prisa y se frena
    },
  };
  g.userData.sal.nivel(nivel);
  return g;
}
/** Los granos que se quedan en el platillo al levantar la sal regada: los mismos, en su mismo sitio. */
export function salQueQueda(nivel, gramos) {
  const g = new THREE.Group(); /** @type {any} */ let s = null, r = null, queda = 0;
  const pinta = () => s.pinta(r.datos, Math.round(r.cuantos * 0.35 * queda));
  g.userData.nivel = (n) => { s?.soltar(); s = crearSal({ nivel: n, gramos }); r = granosRegados({ gramos, nivel: n, radio: SAL_REGADA }); g.add(s.grupo); pinta(); };
  /** queda: 0–1. @returns {boolean} si sigue moviéndose */
  g.userData.paso = (ms, meta) => { if (meta === queda) return false; queda = meta > queda ? meta : Math.max(meta, queda - ms / 350); pinta(); return true; };
  g.userData.nivel(nivel); return g;
}
function crisol() {                                 // crisol de porcelana recién calentado: el fondo todavía al rojo
  const g = new THREE.Group();
  g.add(malla(torno([[0.011, 0], [0.012, 0.001], [0.019, 0.03], [0.0195, 0.031], [0.0175, 0.031], [0.0105, 0.004], [0, 0.0035]], 32), M.porcelana()));
  const f = malla(new THREE.CylinderGeometry(0.0118, 0.0105, 0.004, 28), M.brasa(), 0);
  f.position.y = 0.0055;
  g.add(f);
  return g;
}
// Botella de 1 L llena. Forma y medidas de una comercial de PET transparente con ficha pública: 80 mm de diámetro, 259 mm de alto, 35 g,
// boca PCO 1810 (petainer.com, «1L Water Bottle · 28mm PCO 1810 Straight»). Los canales, el hombro y los 8 lóbulos de la base se midieron en la foto
// de esa ficha. Tapa de 30.2 × 18.8 mm (berryglobal.com, 28mm Compact Flip PCO 1810). ESTIMADOS, sin fuente: las estrías de la tapa, el grosor de la
// pared y la rosca, que con la tapa puesta no se ve y no se dibuja. [radio, alto] en mm; el cuello acaba donde lo cubre la tapa.
// La tercera marca, 1: renglón que en ligera se quita (no cambia a la vista)
const BOTELLA = [[0, 7], [9, 6, 1], [18, 2.2], [26, 0], [31, 0.8], [34.6, 3.1], [37.2, 6.7], [39.1, 11.6], [40, 18], [40, 34.5], [38.9, 36], [38.9, 37], [40, 38.5], [40, 194.5], [38.9, 196], [38.9, 197], [40, 198.5], [40, 203],
  [39, 207], [36.4, 210.5], [17, 228.5], [14.2, 231.5], [13.3, 235, 1], [13.3, 238], [16.5, 238.6], [16.5, 240], [12.7, 240.6]];
const TAPA = [[14.9, 241.4], [14.9, 244.2, 1], [13.8, 244.6], [15.1, 245.3], [15.1, 257.6], [14.8, 259], [13.6, 260], [0, 260]];
const LOBULOS = 8, PARED = 0.5;
const subeBase = (r, y) => (y < 18 && r > 9 ? 3.2 * Math.sin(Math.PI * Math.min(1, (r - 9) / 31)) * (1 - y / 18) : 0);      // cuánto se levanta, en promedio, el fondo entre dos lóbulos
/** Superficie de revolución sin costura; sube(r, y, ángulo): mm que se levanta ese punto. Todo en mm; sale en metros. */
function girar(perfil, seg, sube = (_r, _y, _t) => 0) {
  const pos = [], cara = [];
  perfil.forEach(([r, y], i) => {
    for (let j = 0; j < seg; j++) {
      const t = j / seg * Math.PI * 2, a = i * seg + j, b = i * seg + (j + 1) % seg;
      pos.push(r * Math.sin(t) / 1000, (y + sube(r, y, t)) / 1000, r * Math.cos(t) / 1000);
      if (i + 1 < perfil.length) { if (r > 0) cara.push(a, b, a + seg); if (perfil[i + 1][0] > 0) cara.push(b, b + seg, a + seg); }
    }
  });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(cara); g.computeVertexNormals();
  return g;
}
/** Hasta dónde llega el agua: el alto (mm) en que el interior de la botella junta esos mililitros. @param {number} ml */
export function nivelDeAgua(ml) {
  let v = 0;
  for (let i = 4; i < BOTELLA.length; i++) {
    const [r0, y0] = BOTELLA[i - 1], [r1, y1] = BOTELLA[i], n = 40;
    if (i === 4) for (let r = 0; r < r0; r += 0.5) { let k = 1; while (BOTELLA[k][0] < r) k++; const [a, h] = BOTELLA[k - 1], [b, j] = BOTELLA[k], y = h + (j - h) * (r - a) / (b - a); v -= 2 * Math.PI * r * 0.5 * (y + subeBase(r, y)) / 1000; }      // el fondo levantado quita lugar
    for (let k = 0; k < n; k++) {
      const r = r0 + (r1 - r0) * (k + 0.5) / n - 0.3, y = y0 + (y1 - y0) * (k + 1) / n;
      v += Math.PI * r * r * (y1 - y0) / n / 1000; if (v >= ml) return y;
    }
  }
  return 0;
}
// Plástico y agua: transparentes de verdad (se ve lo de atrás), con la orilla más densa y el reflejo de dos ventanas. Ninguno usa los tres tonos del
// taller, que en algo transparente se leen como plastilina. La luz viene del mismo sol que lo demás. El agua es la misma malla del envase, metida lo que
// mide la pared y cortada en su nivel; las estrías de la tapa van en el material.
const VS_CLARO = "uniform float uMete; varying vec3 vN, vV, vP; void main() { vP = position * 1000.0; vec4 p = modelViewMatrix * vec4(position - normal * uMete, 1.0); vN = normalMatrix * normal; vV = -p.xyz; gl_Position = projectionMatrix * p; }";
const FS_CLARO = /* glsl */ `
uniform vec3 uCentro, uOrilla, uSol; uniform vec2 uAlfa; uniform float uBrillo, uFoco, uAtenuar, uNivel; varying vec3 vN, vV, vP;
#ifdef ESTRIAS
uniform mat3 normalMatrix;
#endif
void main() {
  if (vP.y > uNivel) discard;
  vec3 n = normalize(vN), v = normalize(vV);
  float surco = 0.0;
  #ifdef ESTRIAS
  vec2 d = normalize(vP.xz); float t = atan(d.x, d.y) * 60.0;      // 60 estrías; de lejos, cuando ya no caben en los pixeles, se apagan
  float hay = smoothstep(245.8, 246.6, vP.y) * (1.0 - smoothstep(257.2, 257.8, vP.y)) * (1.0 - smoothstep(1.2, 2.6, 60.0 * length(fwidth(d))));
  surco = hay * (0.5 - 0.5 * cos(t)); n = normalize(n + normalMatrix * vec3(d.y, 0.0, -d.x) * sin(t) * 0.22 * hay);
  #endif
  if (dot(n, v) < 0.0) n = -n;      // no con gl_FrontFacing: three lo voltea en las caras de atrás
  float f = min(dot(n, v), 1.0), canto = pow(1.0 - f, 2.2), l = dot(n, uSol) * 0.5 + 0.5;
  vec3 c = mix(uCentro, uOrilla, canto) * mix(0.86, 1.06, smoothstep(0.2, 0.8, l)) * (1.0 - 0.3 * surco);
  #ifdef ESTRIAS
  c *= 1.0 - 0.65 * (1.0 - smoothstep(0.25, 0.55, abs(vP.y - 244.7))) - 0.16 * step(259.5, vP.y) * (1.0 - smoothstep(10.7, 11.0, length(vP.xz)));      // la ranura del anillo de seguridad y el centro hundido
  #endif
  float a = mix(uAlfa.x, uAlfa.y, canto);
  float foco = uFoco * smoothstep(0.12, 0.45, n.x) * (1.0 - smoothstep(0.5, 0.86, n.x));      // el agua junta la luz del lado contrario al sol
  c = mix(c, vec3(0.93, 0.985, 1.0), foco); a *= 1.0 - 0.35 * foco;
  float ventana = smoothstep(-0.70, -0.64, n.x) * (1.0 - smoothstep(-0.47, -0.41, n.x)) + 0.55 * smoothstep(0.70, 0.74, n.x) * (1.0 - smoothstep(0.80, 0.84, n.x));
  float b = uBrillo * ventana * (1.0 - smoothstep(0.55, 0.85, abs(n.y))) * 0.75;
  c = mix(c, vec3(1.0), b); a = max(a, b);
  c = mix(c, mix(vec3(dot(c, vec3(0.299, 0.587, 0.114))), vec3(0.42), 0.4), uAtenuar * 0.8);
  gl_FragColor = vec4(c, a);
  #include <colorspace_fragment>
}`;
/** @param {string} centro @param {string} orilla @param {number[]} alfa de frente y en la orilla @param {{ brillo?: number, foco?: number, lado?: any, tapa?: boolean, mete?: number, nivel?: number }} [op] mete y nivel, en mm */
function claro(centro, orilla, alfa, { brillo = 0, foco = 0, lado = THREE.FrontSide, tapa = false, mete = 0, nivel = 1e3 } = {}) {
  const m = new THREE.ShaderMaterial({ vertexShader: VS_CLARO, fragmentShader: FS_CLARO, transparent: true, depthWrite: tapa, side: lado, defines: tapa ? { ESTRIAS: 1 } : {}, uniforms: {
    uCentro: { value: new THREE.Color(centro) }, uOrilla: { value: new THREE.Color(orilla) }, uAlfa: { value: new THREE.Vector2(...alfa) },
    uBrillo: { value: brillo }, uFoco: { value: foco }, uMete: { value: mete / 1000 }, uNivel: { value: nivel }, uSol: uSolVista, uAtenuar } });
  m.userData.tipo = "vidrio"; return m;
}
// La profundidad del envase, sin color: de ella sale su contorno. En deluxe la tinta se dibuja donde la profundidad se quiebra y marcaba cada cara del
// cilindro como una rayita: ahí (uPlano), del anillo de la boca para abajo, se guarda la de una lámina lisa que toca el frente del envase y se mete con el hombro, y solo queda la silueta.
const VS_FONDO = `uniform float uPlano; void main() {
  vec4 p = modelViewMatrix * vec4(position, 1.0); vec3 eje = normalize(modelViewMatrix[1].xyz), n = vec3(0.0, 0.0, 1.0) - eje * eje.z;
  if (uPlano > 0.5 && position.y < 0.2383 && length(n) > 0.3) { n = normalize(n); p.xyz *= dot(modelViewMatrix[3].xyz + n * mix(0.04, 0.010, smoothstep(0.2105, 0.231, position.y)), n) / dot(p.xyz, n); }
  gl_Position = projectionMatrix * p; }`;
function botella(nivel = "ligera") {
  const g = new THREE.Group(), fina = nivel !== "ligera", seg = fina ? 64 : 48, sube = nivelDeAgua(1000);
  const pon = (geo, material, orden, toca = false) => { const m = new THREE.Mesh(geo, material); m.renderOrder = orden; if (!toca) m.raycast = () => {}; g.add(m); return m; };
  const cuerpo = girar(BOTELLA.filter((p) => fina || !p[2]), seg, (r, y, t) => subeBase(r, y) * (1 - Math.cos(LOBULOS * t)));
  // la cara del agua, con la orilla que sube un poco al tocar el plástico
  const k = BOTELLA.findIndex(([, y], i) => i > 3 && y > sube), [r0, y0] = BOTELLA[k - 1], [r1, y1] = BOTELLA[k], rn = r0 + (r1 - r0) * (sube - y0) / (y1 - y0) - PARED;
  const cara = girar([[rn, sube + 0.9], [rn - 1.6, sube], [0, sube]], seg);
  if (fina) pon(cuerpo, claro("#DCE6EE", "#7F93A6", [0.10, 0.55], { lado: THREE.BackSide }), 5);      // la pared de atrás, en el cuello y el hombro
  pon(cara, claro("#E3F4FC", "#8FC3E2", [0.80, 0.95], { lado: THREE.DoubleSide }), 6);
  pon(cuerpo, claro("#B5DDF3", "#3F8FC4", [0.46, 0.86], { foco: 0.8, mete: PARED, nivel: sube }), 7);
  const pared = pon(cuerpo, claro("#EEF4F8", "#6F8598", [0.05, 0.62], { brillo: 1 }), 9, true);
  // el contorno de lo transparente: primero su profundidad y luego el casco, que así solo asoma por fuera (como el vidrio de kit/tlahcuilo.js)
  const mudo = new THREE.ShaderMaterial({ vertexShader: VS_FONDO, fragmentShader: "void main() { gl_FragColor = vec4(0.0); }", colorWrite: false, transparent: true, uniforms: { uPlano: { value: 0 } } }); mudo.userData.tipo = "vidrio";
  const fondo = pon(cuerpo, mudo, 10), casco = contorno(pared, 0.0006); casco.material.transparent = true; casco.renderOrder = 11;
  fondo.onBeforeRender = () => { mudo.uniforms.uPlano.value = casco.visible ? 0 : 1; mudo.uniformsNeedUpdate = true; };      // en deluxe la página esconde los cascos
  const tapa = pon(girar(TAPA.filter((p) => fina || !p[2]), seg), claro("#387ECB", "#275493", [1, 1], { brillo: 0.35, tapa: true }), 12, true), orilla = contorno(tapa, 0.0005);
  orilla.material.transparent = true; orilla.renderOrder = 13;
  return g;
}
function vidrioDeReloj() {                          // vidrio de reloj de 75 mm: casquete delgado
  const { R, f } = VR, pts = [];
  for (let k = 0; k <= 14; k++) { const r = R * k / 14; pts.push([r, altoVidrio(r)]); }
  const g = new THREE.Group(), m = new THREE.Mesh(torno(pts, 40), M.vidrio());
  m.renderOrder = 2;
  const orilla = new THREE.Mesh(new THREE.TorusGeometry(R - 0.0007, 0.0007, 6, 48), M.plata());
  orilla.rotation.x = Math.PI / 2; orilla.position.y = f;
  g.add(m, orilla);
  g.userData.fondo = 0.0003;                        // holgura sobre la cara del vidrio, donde descansa la muestra
  return g;
}

// id → { hacer(), casa: [x, z] sobre la mesa (casaCel: en pantalla vertical, más juntas), alto (para apilar), corto }
export const FORMAS = {
  vidrio_reloj: { hacer: vidrioDeReloj, casa: [-0.215, 0.165], casaCel: [-0.165, 0.165], corto: "Vidrio de reloj" },
  sal: { hacer: sal, casa: [-0.15, 0.17], casaCel: [-0.105, 0.17], corto: "Sal" },
  moneda_10: { hacer: () => moneda(28, "plata", "oro"), casa: [-0.092, 0.172], casaCel: [-0.055, 0.172], corto: "$10" },
  moneda_5: { hacer: () => moneda(25.5, "oro", "plata"), casa: [-0.052, 0.172], casaCel: [-0.02, 0.172], corto: "$5" },
  moneda_2: { hacer: () => moneda(23, "oro", "plata"), casa: [-0.016, 0.172], casaCel: [0.012, 0.172], corto: "$2" },
  moneda_1: { hacer: () => moneda(21, "oro", "plata"), casa: [0.016, 0.172], casaCel: [0.042, 0.172], corto: "$1" },
  moneda_50c: { hacer: () => moneda(17, "plata", "plata"), casa: [0.044, 0.172], casaCel: [0.068, 0.172], corto: "50¢" },
  piedra: { hacer: piedra, casa: [0.092, 0.168], casaCel: [-0.04, 0.262], corto: "Piedra" },
  crisol_caliente: { hacer: crisol, casa: [0.15, 0.168], casaCel: [0.06, 0.262], corto: "Crisol caliente" },
  botella_1l: { hacer: botella, casa: [0.31, -0.12], casaCel: [0.3, -0.12], corto: "Botella de 1 L" },
};

// mancha de polvo sobre el platillo (se ve cuando no está limpio); `fuerte`: sal regada
export function texturaMancha() {
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d");
  let s = 7;
  const azar = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 150; k++) {
    const a = azar() * Math.PI * 2, r = Math.sqrt(azar()) * 50;
    g.fillStyle = `rgba(120,112,98,${0.25 + azar() * 0.3})`;
    g.beginPath(); g.arc(64 + r * Math.cos(a), 64 + r * Math.sin(a), 0.7 + azar() * 1.2, 0, Math.PI * 2); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
