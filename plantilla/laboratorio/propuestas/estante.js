// PROPUESTA A · EL ESTANTE. Un mueble por materia; cada tema listo, en su hueco encendido y con su escena viva; lo que se construye, abajo y bajo una manta.
// En PC se ven los cuatro muebles de un vistazo; en el celular, uno por pantalla. Medidas en «anchos de mueble»: 1 = un mueble; K lo pasa a metros.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { crearTaller, crearEscena, crearTapado } from "../escenas.js";
import { crearTemplo } from "../../pagina/templo.js";
import { caja, bola, pinta } from "../../pagina/formas.js";
import { suave } from "../../pagina/ritmo.js";

const K = 0.5, Z = -1.6, AIRE = 0.045, ALTO = 1.71, HONDO = 0.34, TINTA = { value: new THREE.Color("#0b0e14") };
const COLOR = { biologia: ["#0f7f86", "#0b4f60", "#25b0a0"], fisica: ["#2b5fd0", "#1c3c8c", "#5b8ff5"], quimica: ["#7a3fd0", "#472483", "#b07af5"], historia: ["#ff7350", "#1784a8", "#ff8a5c"] };
//            huecos listos: x0, x1, y0, y1, alto del labio donde va la pregunta
const HUECOS = { biologia: [[0.03, 0.97, 1.24, 1.67, 0.13], [0.03, 0.49, 0.7, 1.1, 0.19], [0.51, 0.97, 0.7, 1.1, 0.19]], fisica: [[0.03, 0.49, 0.7, 1.67, 0.19], [0.51, 0.97, 1.3, 1.67, 0.19], [0.51, 0.97, 0.7, 1.1, 0.19]], quimica: [[0.03, 0.97, 1.24, 1.67, 0.13], [0.03, 0.32, 0.7, 1.1, 0.19], [0.34, 0.63, 0.7, 1.1, 0.19], [0.65, 0.97, 0.7, 1.1, 0.19]], historia: [[0.03, 1.17, 0.19, 1.67, 0.14]] };
const ANCHO = { historia: 1.2 }, FILAS = [[0.245, 0.415], [0.05, 0.22]], NOTA = 0.458;

const VS = /* glsl */ `attribute vec3 color; attribute vec4 aCaja; attribute vec2 aCara; varying vec3 vC, vP; varying vec4 vCaja; varying vec2 vCara;
void main() { vC = color; vP = position; vCaja = aCaja; vCara = aCara; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
// el interior de cada hueco: una lámpara arriba baña el fondo en tres tonos, como todo el dibujo. aCara.x: 0 fondo, 1 costado, 2 piso, 3 techo · aCara.y: su turno para prenderse
const FS = /* glsl */ `varying vec3 vC, vP; varying vec4 vCaja; varying vec2 vCara; uniform float uU;
void main() {
  vec2 p = (vP.xy - vCaja.xy) / vCaja.zw; float hondo = clamp(-vP.z / ${HONDO.toFixed(2)}, 0.0, 1.0), l;
  if (vCara.x < 0.5) { float r = length((p - vec2(0.0, 0.18)) * vec2(0.86, 0.8)); l = 0.42 + 0.26 * smoothstep(1.02, 0.94, r) + 0.34 * smoothstep(0.62, 0.55, r); }
  else if (vCara.x < 1.5) l = 0.3 + 0.14 * p.y + 0.12 * hondo;
  else if (vCara.x < 2.5) l = 0.5 + 0.4 * smoothstep(0.95, 0.4, abs(p.x));
  else l = 0.24 + 1.6 * smoothstep(0.1, 0.03, abs(hondo - 0.24)) * smoothstep(0.86, 0.8, abs(p.x));
  float luz = smoothstep(0.0, 0.16, uU - 0.34 - vCara.y * 0.5); luz *= 1.0 + 0.5 * exp(-pow((uU - 0.5 - vCara.y * 0.5) * 9.0, 2.0));
  gl_FragColor = vec4(vC * l * mix(0.05, 1.0, luz), 1.0);
  #include <colorspace_fragment>
}`;
const turnoDe = (u, o) => { const x = Math.min(1, Math.max(0, (u - 0.34 - o * 0.5) / 0.16)); return x * x * (3 - 2 * x); };
const redondo = (P, x0, x1, y0, y1, r) => { P.moveTo(x0 + r, y0); P.lineTo(x1 - r, y0); P.quadraticCurveTo(x1, y0, x1, y0 + r); P.lineTo(x1, y1 - r); P.quadraticCurveTo(x1, y1, x1 - r, y1); P.lineTo(x0 + r, y1); P.quadraticCurveTo(x0, y1, x0, y1 - r); P.lineTo(x0, y0 + r); P.quadraticCurveTo(x0, y0, x0 + r, y0); return P; };

export async function crear({ E, D }) {
  const todo = new THREE.Group(); E.add(todo); todo.position.z = Z; const lugares = [], titulos = [], notas = [], muebles = [], uU = { value: 0 }, marco = crearTaller({ tinta: TINTA }), dentro = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { uU } }), anchos = D.materias.map((m) => ANCHO[m.id] || 1), total = anchos.reduce((a, b) => a + b) + AIRE * (anchos.length - 1); let x = -total / 2;
  D.materias.forEach((M, i) => {
    const w = anchos[i], g = new THREE.Group(), [fondo, piso, claro] = COLOR[M.id], N = { p: [], c: [], k: [], q: [] }; g.scale.setScalar(K); g.position.x = x * K; todo.add(g); muebles.push({ grupo: g, x: (x + w / 2) * K, w }); titulos.push([(x + w / 2) * K, (ALTO + 0.085 - ALTO / 2) * K, Z]); const X0 = x; x += w + AIRE;
    const cara = (a, b, c, d, col, tipo, H, o) => { const q = new THREE.Color(col); for (const v of [a, b, c, a, c, d]) { N.p.push(...v); N.c.push(q.r, q.g, q.b); N.k.push((H[0] + H[1]) / 2, (H[2] + H[3]) / 2, (H[1] - H[0]) / 2, (H[3] - H[2]) / 2); N.q.push(tipo, o); } };
    const hueco = (H, o, f, p, h = HONDO) => { const [a, b, c, d] = H; cara([a, c, -h], [b, c, -h], [b, d, -h], [a, d, -h], f, 0, H, o); cara([a, c, 0], [a, c, -h], [a, d, -h], [a, d, 0], f, 1, H, o); cara([b, c, -h], [b, c, 0], [b, d, 0], [b, d, -h], f, 1, H, o); cara([a, c, 0], [b, c, 0], [b, c, -h], [a, c, -h], p, 2, H, o); cara([a, d, -h], [b, d, -h], [b, d, 0], [a, d, 0], f, 3, H, o); };
    const s = redondo(new THREE.Shape(), 0, w, 0, ALTO, 0.035), listos = M.temas.filter((t) => t.listo), tapados = M.temas.filter((t) => !t.listo), agujero = (H) => s.holes.push(redondo(new THREE.Path(), ...H.slice(0, 4), 0.018));
    const pon = (t, H, cosa, taller, orden, mas) => { const L = { tema: t, materia: i, H, cosa, taller, orden, caja: [[H[0], H[2] - (H[4] || 0)], [H[1], H[3]]].flatMap(([u, v]) => [[(X0 + u) * K, (v - ALTO / 2) * K, Z]]), ...mas }; g.add(cosa.grupo); lugares.push(L); return L; };
    listos.forEach((t, j) => {
      const H = HUECOS[M.id][j], [a, b, c, d, labio] = H, T = crearTaller({ tinta: TINTA }), e = crearEscena(t.escena, T), o = (i * 0.17 + j * 0.13) % 1, hist = M.id === "historia", h = hist ? 0.95 : HONDO; hueco(H, o, fondo, piso, h); agujero(H);
      const lado = Math.min((b - a) / (e.ancho === 2 ? 2 : t.escena === "flama" ? 0.7 : t.escena === "piedra" ? 0.52 : t.escena === "luna" ? 0.98 : 1.02), (d - c) / 1.04) * (t.escena === "piedra" ? 0.88 : e.ancho === 2 ? 1 : 0.94); e.grupo.scale.setScalar(hist ? 0.56 : lado); e.grupo.position.set((a + b) / 2 - (t.escena === "hervir" ? 0.04 : t.escena === "flama" ? 0.045 : 0), c + (hist ? 0.17 : 0), hist ? -0.42 : -0.12); if (hist) { e.grupo.rotation.x = 0.3; paisaje(T, g, H); } if (t.escena === "luna") T.pieza(g, noche(H));
      pon(t, H, e, T, o, { grande: e.ancho === 2, labio: labio / (d - c + labio), anchoReal: b - a });
    });
    const n = tapados.length; if (n) notas.push([[(x - AIRE - w / 2) * K, (NOTA - ALTO / 2) * K, Z], `${n} en construcción`, i]); const arriba = Math.ceil(n / 2); tapados.forEach((t, j) => {
      const f = j < arriba ? 0 : 1, m = f ? n - arriba : arriba, k = f ? j - arriba : j, paso = 0.95 / m, H = [0.025 + paso * k + 0.008, 0.025 + paso * (k + 1) - 0.008, ...FILAS[f]], T = crearTaller({ tinta: TINTA }), o = 0.55 + 0.05 * ((i + k) % 5); hueco(H, o, "#4a5a70", "#3a475a"); agujero(H);
      const alto = 0.075 + 0.022 * ((j * 7 + i * 3) % 3), c = crearTapado(T, { color: t.corto === "El canal de Xochimilco" ? "#ff5fa2" : claro, ancho: 0.125 + 0.02 * ((j * 5 + i) % 3), alto, semilla: j * 2.3 + i, asoma: t.corto === "El canal de Xochimilco" ? proa() : [] }); c.grupo.position.set((H[0] + H[1]) / 2, H[2], -0.09); c.grupo.rotation.y = 0.3 * Math.sin(j * 3 + i); pon(t, H, c, T, o, {});
    });
    const q = new THREE.BufferGeometry(); for (const [k, v, t] of [["position", N.p, 3], ["color", N.c, 3], ["aCaja", N.k, 4], ["aCara", N.q, 2]]) q.setAttribute(k, new THREE.Float32BufferAttribute(v, t)); g.add(new THREE.Mesh(q, dentro));
    const frente = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.005, bevelSegments: 1, curveSegments: 5 }).translate(0, 0, -0.012), col = new THREE.Color("#2b3646"); frente.setAttribute("color", new THREE.Float32BufferAttribute(Array.from({ length: frente.attributes.position.count }, () => col.toArray()).flat(), 3));
    // costados, tapa y espalda: sin ellos, por la rendija entre dos muebles se veía el interior del vecino
    const h = M.id === "historia" ? 0.95 : HONDO; marco.pieza(g, [frente, ...[0.012, w - 0.012].map((q) => caja(q, ALTO / 2, -h / 2 - 0.02, 0.02, ALTO - 0.03, h, "#2b3646")), caja(w / 2, ALTO - 0.018, -h / 2 - 0.02, w - 0.02, 0.02, h, "#2b3646"), caja(w / 2, ALTO + 0.012, -0.1, w + 0.014, 0.026, 0.3, claro), caja(w / 2, -0.02, -0.1, w - 0.04, 0.05, 0.24, "#1a212c")]);
  });
  /** Al fondo del valle, los dos volcanes que de verdad se ven desde ahí: el Iztaccíhuatl, largo como quien duerme, y a su derecha el Popocatépetl. */
  function paisaje(T, g, [a, b, c]) {
    const w = b - a, capa = (P, z, col) => pinta(new THREE.ExtrudeGeometry(new THREE.Shape(P.map(([x, y]) => new THREE.Vector2(a + x * w, c + y))), { depth: 0.02, bevelEnabled: false }).translate(0, 0, z), col);
    T.pieza(g, [capa([[0.005, 0], [0.995, 0], [0.995, 0.52], [0.9, 0.7], [0.83, 0.9], [0.805, 0.915], [0.775, 0.9], [0.7, 0.68], [0.62, 0.55], [0.55, 0.62], [0.49, 0.7], [0.44, 0.69], [0.38, 0.75], [0.33, 0.8], [0.28, 0.74], [0.22, 0.76], [0.17, 0.72], [0.1, 0.58], [0.005, 0.48]], -0.92, "#5a3f9e"),
      capa([[0.725, 0.753], [0.775, 0.9], [0.805, 0.915], [0.83, 0.9], [0.872, 0.78], [0.845, 0.8], [0.825, 0.755], [0.8, 0.8], [0.775, 0.745], [0.755, 0.79]], -0.895, "#fff1f4"),
      capa([[0.14, 0.655], [0.17, 0.72], [0.22, 0.76], [0.28, 0.74], [0.33, 0.8], [0.38, 0.75], [0.44, 0.69], [0.49, 0.7], [0.52, 0.66], [0.47, 0.665], [0.42, 0.64], [0.37, 0.69], [0.32, 0.72], [0.28, 0.68], [0.22, 0.7], [0.18, 0.66]], -0.895, "#fff1f4"),
      capa([[0.005, 0], [0.995, 0], [0.995, 0.34], [0.86, 0.42], [0.7, 0.36], [0.5, 0.41], [0.3, 0.35], [0.14, 0.41], [0.005, 0.36]], -0.86, "#432f80")]);
  }
  /** Arriba de las pesas, la Luna y sus estrellas: es ahí donde pesarías menos. */
  function noche([a, , , d]) { return [bola(a + 0.31, d - 0.15, -0.26, 0.075, "#dfe7f2", 18), ...[[0.27, 0.12, 0.02], [0.34, 0.17, 0.014], [0.33, 0.105, 0.011]].map(([x, y, r]) => bola(a + x, d - y, -0.26 + Math.sqrt(Math.max(0, 0.0056 - (x - 0.31) ** 2 - (y - 0.15) ** 2)), r, "#aebccd", 8)), ...[[0.07, 0.08], [0.15, 0.2], [0.1, 0.32], [0.23, 0.29], [0.4, 0.3], [0.2, 0.07], [0.42, 0.06]].map(([x, y], i) => bola(a + x, d - y, -0.3, 0.006 + 0.003 * (i % 2), "#ffffff", 6))]; }
  /** De la manta rosa se asoma la proa de una trajinera. */
  function proa() { return [caja(0.075, 0.018, 0.02, 0.09, 0.02, 0.05, "#ffd23e"), caja(0.115, 0.03, 0.02, 0.03, 0.02, 0.05, "#22b58c")]; }
  const cargador = new GLTFLoader(); cargador.setMeshoptDecoder(MeshoptDecoder); const h = lugares.find((L) => L.tema.escena === "templo"); if (h) { let modelo = null; try { modelo = (await cargador.loadAsync(new URL("../../pagina/modelos/templo.glb", import.meta.url).href)).scene; } catch (e) { console.error(e); } h.cosa.vive.poner(crearTemplo({ ancho: 0.78, tinta: TINTA, modelo })); }

  return {
    lugares, titulos, notas, letra: 0.048, inicio: () => 0, elegir: false,
    vista({ tema, materia, ancha, corta }) {
      if (tema) { const L = lugares.find((l) => l.tema === tema), [a, b] = L.caja; return { x: (a[0] + b[0]) / 2, y: ((L.H[2] + L.H[3]) / 2 - ALTO / 2) * K, z: Z - 0.05, w: (b[0] - a[0]) * 1.16, h: (L.H[3] - L.H[2]) * K * 1.16, el: 0.07, az: 0.1 }; }
      if (ancha) return { x: 0, y: 0.055 * K, z: Z, w: (total + 0.06) * K, h: (ALTO + 0.2) * K, el: 0.07 };
      const m = muebles[materia]; if (corta && m.w === 1) return { x: m.x, y: ((NOTA - 0.03 + ALTO + 0.05) / 2 - ALTO / 2) * K, z: Z, w: 1.05 * K, h: (ALTO + 0.08 - NOTA) * K, el: 0.07 };      // pantalla baja: las preguntas a buen tamaño y las mantas quedan bajo las pestañas
      return { x: m.x, y: 0, z: Z, w: (m.w + 0.05) * K, h: (ALTO + 0.08) * K, el: 0.07 };
    },
    arriba: () => undefined, pestanas: (ancha) => !ancha, conRotulo: (i, m, ancha) => ancha, seVe: () => true, dibuja: (L, m, ancha) => ancha || Math.abs(L.materia - m) < 2,
    avanzar({ u, ancha, materia }) { uU.value = u; const q = suave(u / 0.6); todo.visible = u > 0; todo.position.y = -(1 - q) * 0.95 - ALTO / 2 * K; marco.luz.value.setScalar(0.4 + 0.6 * q); for (const L of lugares) L.taller.luz.value.setScalar(0.06 + 0.94 * turnoDe(u, L.orden)); muebles.forEach((m, i) => { m.grupo.visible = ancha || Math.abs(i - materia) < 2; }); },
  };
}
