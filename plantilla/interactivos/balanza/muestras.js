// Muestras de la balanza: los objetos que se pesan, dibujados con el mismo render del taller (../kit/npr.js).
// La masa, el nombre y la fuente de cada una vienen del archivo de datos (resultado.muestras y resultado.recipiente);
// aquí solo va su forma. Medidas en metros. El grosor de las monedas (2 mm) y las formas son estimados: no pesan.
import * as THREE from "three";
import { materialNPR, contorno } from "../kit/npr.js";
import { crearSal, granosDeMonton, granosRegados, montoncito } from "../kit/sal.js";

const mat = (nombre, cv_tipo, cv_hex, cv_gris = 0) => materialNPR({ name: `muestra_${nombre}`, userData: { cv_tipo, cv_hex, cv_gris } });
const M = {
  oro: () => mat("oro", "toon", "D8B25C"), plata: () => mat("plata", "toon", "C9CBD0"), piedra: () => mat("piedra", "toon", "8D8A84"),
  porcelana: () => mat("porcelana", "toon", "F3F1EA"), brasa: () => mat("brasa", "coral", "D9694F"),
  vidrio: () => mat("vidrio", "vidrio", "D6EAF7"), agua: () => mat("agua", "toon", "9CC8E8"), tapa: () => mat("tapa", "toon", "2F6FB0"),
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
// shortcut: el montón se dibuja del tamaño que cabe entre las otras muestras (unos 10 g de sal suelta), aunque pese lo que
// dicen los datos; crecerlo cuando cambien sus lugares en la mesa o la masa de ejemplo.
const SAL_CABE = 0.0265, SAL_REGADA = 0.045;
function sal(nivel = "ligera", gramos = 25) {
  const g = new THREE.Group(), v = { t: 0, regada: 0, vidrio: 0 }, entero = montoncito({ gramos, radio_max: SAL_CABE }), dibuja = gramos * (entero.radio / montoncito({ gramos }).radio) ** 3;
  /** @type {any} */ let s = null, a = null, r = null, datos = new Float32Array(0);
  const pinta = () => {
    const piso = (x, z) => v.vidrio * altoVidrio(Math.min(VR.R, Math.hypot(x, z))), k = v.regada, alto = 1 - k;
    for (let i = 0; i < datos.length; i += 4) {
      const x = datos[i] = a.datos[i] + (r.datos[i] - a.datos[i]) * k, z = datos[i + 2] = a.datos[i + 2] + (r.datos[i + 2] - a.datos[i + 2]) * k;
      datos[i + 1] = a.datos[i + 1] * alto + r.datos[i + 1] * k + piso(x, z); datos[i + 3] = a.datos[i + 3] + (r.datos[i + 3] - a.datos[i + 3]) * k;
    }
    s.pinta(datos, a.cuantos, alto > 0 ? montoncito({ gramos: dibuja * alto ** 3, radio_max: SAL_CABE }) : null, piso);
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
function botella() {                                // botella de 1 L llena
  const g = new THREE.Group();
  g.add(malla(torno([[0, 0], [0.038, 0], [0.04, 0.004], [0.04, 0.17], [0.034, 0.2], [0.015, 0.226], [0.014, 0.24], [0, 0.24]], 36), M.agua()));
  const t = malla(new THREE.CylinderGeometry(0.0158, 0.0158, 0.016, 24), M.tapa());
  t.position.y = 0.246;
  g.add(t);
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
