// El lugar de «El canal»: la orilla de una chinampa al amanecer y el fondo del canal, en una sola escena. Todo por código.
// Medidas en centímetros: canal de 5 m de ancho y 1.5 m de hondo [FAO]; ahuejotes de 9 a 12 m; garza de 1 m [ADW].
import * as THREE from "three";
import { COMUN, FS, SOL, texturaRuido } from "./sombras.js";
import { crearAjolote } from "./ajolote.js";
import { crearPlantas } from "./plantas.js";
import { crearAcabado, ESTILOS } from "./estilos.js";

const mezcla = (a, b, k) => a + (b - a) * k, suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const ORILLA = -112;                                       // la chinampa desde donde se mira
/** qué tan adentro del agua queda un punto (cm desde la orilla más cercana); negativo en tierra */
const adentro = (x, y) => { const b = 250 + 14 * Math.sin(y * 0.011) + 8 * Math.sin(y * 0.031 + 1); return Math.min(b - Math.abs(x), y - ORILLA + 7 * Math.sin(x * 0.03)); };
/** altura del suelo @param {number} x @param {number} y */
export function suelo(x, y) {
  const t = adentro(x, y), o = Math.sin(x * 0.05 + 1.3) * Math.sin(y * 0.043) * 2.2 + Math.sin(x * 0.13 + y * 0.09) * 0.8;
  return t > 0 ? -150 * suave(-14, 128, t) + o * suave(0, 60, t) + 1.2 : 4 + 26 * suave(0, 34, -t) + o;
}
// quién está dónde. El ajolote queda a la vista desde que se llega, entre palos del mismo largo y del mismo color
export const AJOLOTE = { x: 15, y: 196, rumbo: Math.PI + 0.42 }, PALOS = [[-30, 176, 0.35, 30, 2.5], [47, 214, -0.5, 26, 2.1], [2, 236, 0.15, 44, 3], [-62, 226, 1.1, 38, 2.6], [84, 176, 0.9, 32, 2.4], [-20, 128, 2.6, 21, 1.6]];

export function crearEscena(nivel, estilo = "vivo") {
  const poco = nivel === "ligera", S = new THREE.Scene(), mundo = new THREE.Group(); S.add(mundo); let semilla = 7; const az = (a = 0, b = 1) => { semilla = (semilla * 16807) % 2147483647; return a + (b - a) * (semilla / 2147483647); };
  const U = { tRuido: { value: texturaRuido() }, uT: { value: 0 }, uEspejo: { value: 1 }, uFaro: { value: 0 }, uSol: { value: SOL }, uMira: { value: new THREE.Vector3(0, 1, 0) }, uAlto: { value: 900 }, uPx: { value: new THREE.Vector2(1, 1) }, uOnda: { value: new THREE.Vector3(0, 0, 9) }, tEspejo: { value: null }, uEstilo: { value: Math.max(0, ESTILOS.indexOf(estilo)) } }, ACABA = crearAcabado(estilo, U.tRuido.value);
  const mat = (v, f, mas = {}, o = {}) => new THREE.ShaderMaterial({ uniforms: { ...U, ...mas }, vertexShader: v, fragmentShader: COMUN + f, ...o }), DOS = { side: THREE.DoubleSide }; let tri = 0;
  const pon = (g, m, padre = mundo, n = 1) => { const x = n > 1 ? new THREE.InstancedMesh(g, m, n) : new THREE.Mesh(g, m); x.frustumCulled = false; padre.add(x); tri += ((g.index ? g.index.count : g.attributes.position.count) / 3) * n * (g.instanceCount && g.instanceCount !== Infinity ? g.instanceCount : 1); return x; };

  /** un tubo de grueso variable por una lista de puntos @param {number[][]} pts @param {(k: number) => number | number[]} radio */
  function tubo(pts, radio, N, M, junta = null) {
    const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), P = [], T = [], I = [], a = new THREE.Vector3(), t = new THREE.Vector3(), u = new THREE.Vector3(0, 0, 1), v = new THREE.Vector3(); c.getTangent(0, t); if (Math.abs(t.z) > 0.9) u.set(1, 0, 0);
    for (let i = 0; i <= N; i++) { const k = i / N; c.getPoint(k, a); c.getTangent(k, t); u.addScaledVector(t, -u.dot(t)).normalize(); v.crossVectors(t, u); const r = radio(k), ru = Array.isArray(r) ? r[0] : r, rv = Array.isArray(r) ? r[1] : r; for (let j = 0; j <= M; j++) { const g = (j / M) * 6.28319, x = Math.cos(g) * ru, y = Math.sin(g) * rv; P.push(a.x + u.x * x + v.x * y, a.y + u.y * x + v.y * y, a.z + u.z * x + v.z * y); T.push(j / M, k); } }
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const q = i * (M + 1) + j, w = q + M + 1; I.push(q, q + 1, w, q + 1, w + 1, w); }
    if (junta) { const b = junta.P.length / 3; for (const x of P) junta.P.push(x); for (const x of T) junta.T.push(x); for (const x of I) junta.I.push(x + b); return junta; } return armar({ P, T, I });
  }
  function armar({ P, T, I }) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(T, 2)); g.setIndex(I); g.computeVertexNormals(); return g; }
  const nueva = () => ({ P: [], T: [], I: [] });

  // cielo, suelo y agua
  const domo = pon(new THREE.SphereGeometry(5200, 24, 16), mat(FS.simpleV, FS.domo, {}, { side: THREE.BackSide, depthWrite: false })); domo.renderOrder = -5;
  { const xs = [], ys = [], n = poco ? 54 : 76; for (let i = 0; i <= n; i++) { const k = (i / n) * 2 - 1; xs.push(Math.sign(k) * (Math.abs(k) * 210 + Math.pow(Math.abs(k), 5) * 2400)); } for (let i = 0; i <= n; i++) { const k = i / n; ys.push(-330 + k * 700 + Math.pow(k, 5) * 3600); }
    const P = [], T = [], I = []; for (const y of ys) for (const x of xs) { P.push(x, y, suelo(x, y)); T.push(0, 0); } for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const q = i * (n + 1) + j, w = q + n + 1; I.push(q, q + 1, w, q + 1, w + 1, w); } pon(armar({ P, T, I }), mat(FS.simpleV, FS.suelo, { uAcostado: { value: new THREE.Vector4(AJOLOTE.x, AJOLOTE.y, Math.cos(AJOLOTE.rumbo), Math.sin(AJOLOTE.rumbo)) } })); }
  const agua = pon(new THREE.PlaneGeometry(11000, 11000), mat(FS.aguaV, FS.agua, {}, { ...DOS, transparent: true, depthWrite: false }), S); agua.renderOrder = 5;

  // palos: estacas de la orilla, troncos de los ahuejotes y los hundidos
  const madera = nueva(), copas = [];
  for (let i = 0; i < 13; i++) { const x = -190 + i * 31 + az(-7, 7), y = ORILLA + 7 + az(-3, 3) - 7 * Math.sin(x * 0.03), h = az(7, 20); if (Math.abs(x) < 26) continue; tubo([[x, y, -40], [x + az(-2, 2), y, -10], [x + az(-3, 3), y + az(-2, 2), h]], (k) => mezcla(3.6, 2.7, k) * (k > 0.98 ? 0.6 : 1), 6, 7, madera); }
  const arbol = (x, y, h) => { const z = suelo(x, y) - 6, r = h * 0.014, dx = az(-20, 20), dy = az(-14, 14), en = (k) => [x + dx * k * k, y + dy * k * k, z + h * k]; tubo([en(0), en(0.12), en(0.4), en(0.75), en(0.96)], (k) => r * (1 + 0.9 * Math.pow(1 - k, 9)) * (1 - 0.86 * k), 7, 7, madera);
    const n = poco ? 62 : 104; for (let i = 0; i < n; i++) { const k = 0.15 + 0.85 * Math.pow((i + az()) / n, 0.9), a = az(0, 6.283), an = h * 0.085 * Math.sin(Math.PI * Math.pow(Math.min(1, (k - 0.08) / 0.92), 0.72)) * az(0.35, 1.1) + 6, q = en(k), t = h * az(0.065, 0.12) * (1.15 - 0.4 * k); copas.push([q[0] + Math.cos(a) * an, q[1] + Math.sin(a) * an, q[2] + t * 0.1, t, az(-0.7, 0.7), az(-0.35, 0.35), Math.cos(a) * 0.32]); } };
  for (let i = 0; i < 9; i++) for (const l of [-1, 1]) { if (l > 0 && (i === 3 || i === 6)) continue; arbol(l * (292 + az(0, 46)), 470 + i * 330 + az(-80, 80) + (l > 0 ? 130 : 0), az(880, 1230)); }
  arbol(-322, 60, 1010); arbol(334, 150, 1080);
  for (const [x, y, a, L, r] of PALOS) { const c = Math.cos(a), s = Math.sin(a), en = (k, d = 0) => { const px = x + c * L * (k - 0.5) - s * d, py = y + s * L * (k - 0.5) + c * d; return [px, py, suelo(px, py) + r * 0.62]; }; tubo([en(0), en(0.3, 1.2), en(0.62, -0.8), en(1, 0.9)], (k) => r * (0.72 + 0.34 * Math.sin(k * 2.7 + 0.4)) * (k < 0.001 || k > 0.999 ? 0.02 : k < 0.05 || k > 0.95 ? 0.86 : 1 + 0.07 * Math.sin(k * 31 + x)), 22, 10, madera); if (L > 30) { const o = en(0.62); tubo([o, [o[0] - s * 5, o[1] + c * 5, o[2] + 5], [o[0] - s * 8 + c * 3, o[1] + c * 8 + s * 3, o[2] + 12]], (k) => r * 0.34 * (1 - 0.8 * k), 5, 6, madera); } }
  pon(armar(madera), mat(FS.simpleV, FS.tronco));
  // copas: tarjetas con hojas de sauce, dibujadas una vez
  { const C = document.createElement("canvas"); C.width = C.height = 256; const x = /** @type {CanvasRenderingContext2D} */ (C.getContext("2d")); x.lineCap = "round";
    for (let r = 0; r < 7; r++) { const bx = 128 + az(-16, 16), a = -Math.PI / 2 + (r - 3) * 0.2 + az(-0.06, 0.06), l = az(160, 225) * (1 - Math.abs(r - 3) * 0.09); x.strokeStyle = "rgb(60,0,0)"; x.lineWidth = 3; x.beginPath(); x.moveTo(bx, 250); x.lineTo(bx + Math.cos(a) * l, 250 + Math.sin(a) * l); x.stroke();
      for (let i = 3; i < 24; i++) { const k = i / 24, px = bx + Math.cos(a) * l * k, py = 250 + Math.sin(a) * l * k, s = i % 2 ? 1 : -1, b = a + s * az(0.35, 0.8), hl = az(24, 40) * (1.1 - 0.4 * k); x.fillStyle = `rgb(${Math.round(az(70, 250))},0,0)`; x.save(); x.translate(px, py); x.rotate(b); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(hl * 0.4, -4.4, hl, 0); x.quadraticCurveTo(hl * 0.4, 4.4, 0, 0); x.fill(); x.restore(); } }
    const t = new THREE.CanvasTexture(C); t.anisotropy = 4; const m = pon(new THREE.PlaneGeometry(1, 1), mat(FS.variosV, FS.hojas, { tHojas: { value: t } }, DOS), mundo, copas.length), M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    copas.forEach(([px, py, pz, s, yaw, pit, roll], i) => { e.set(Math.PI / 2 + pit, 0, 0); q.setFromEuler(e); q.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), roll)).premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), yaw)); M.compose(new THREE.Vector3(px, py, pz + s * 0.4), q, new THREE.Vector3(s * 0.95, s * 1.25, 1)); m.setMatrixAt(i, M); }); }

  // hojas largas: tule y pasto en la orilla, milpa atrás y plantas bajo el agua
  { const N = 6, P = [], I = [], L = [], F = []; for (let i = 0; i <= N; i++) P.push(-1, i / N, 0, 1, i / N, 0); for (let i = 0; i < N; i++) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const hoja = (x, y, alto, curva, ancho, blando, z = suelo(x, y) - 1.5) => { L.push(x, y, z, az(0, 6.283)); F.push(alto, curva, ancho, blando); }, q = poco ? 0.6 : 1;
    for (let i = 0; i < 130 * q; i++) { const l = az() < 0.5 ? -1 : 1, x = l * (34 + Math.pow(az(), 0.7) * 170); if (x > -128 && x < 6) continue; hoja(x, ORILLA - az(-6, 40), az(12, 34), az(0.3, 0.9), az(0.35, 0.7), 0.25); }          // pasto a los pies
    for (const [cx, cy, n] of [[-205, 372, 34], [-222, 180, 26], [214, 250, 32], [-96, ORILLA + 12, 15], [104, ORILLA + 10, 18], [218, 620, 26], [-214, 760, 26]]) for (let i = 0; i < n * q; i++) hoja(cx + az(-22, 22), cy + az(-46, 46) * (Math.abs(cx) > 150 ? 1 : 0.2), az(90, 175) * (cy < 0 ? 0.5 : 1), az(0.05, 0.42), az(0.7, 1.2), 0.18);                                       // tule
    for (let i = 0; i < 200 * q; i++) { const l = az() < 0.5 ? -1 : 1, s = Math.floor(az(0, 60)); hoja(l * (400 + (s % 6) * 62 + az(-8, 8)), 330 + Math.floor(s / 6) * 120 + az(-8, 8), az(110, 210), az(0.5, 1.3), az(3, 5), 0.2); }                              // milpa
    for (const [cx, cy, n, h] of [[-78, 205, 26, 70], [98, 236, 30, 86], [-112, 120, 20, 60], [118, 118, 20, 70], [-40, 300, 26, 92], [64, 330, 24, 80], [10, 372, 22, 70], [-150, 250, 22, 60], [150, 30, 18, 50], [-90, -10, 16, 46]]) for (let i = 0; i < n * q; i++) hoja(cx + az(-20, 20), cy + az(-18, 18), h * az(0.45, 1.1), az(0.05, 0.5), az(0.5, 1.05), 1);      // plantas que se mecen
    for (let i = 0; i < 90 * q; i++) { const x = az(-120, 120), y = az(90, 330); if (Math.hypot(x - AJOLOTE.x, y - AJOLOTE.y) < 24) continue; hoja(x, y, az(2, 9), az(0.6, 1.4), az(0.25, 0.6), 0.6); }                               // hojitas en el fondo
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.setAttribute("aLugar", new THREE.InstancedBufferAttribute(new Float32Array(L), 4)); g.setAttribute("aForma", new THREE.InstancedBufferAttribute(new Float32Array(F), 4)); g.instanceCount = L.length / 4; pon(g, mat(FS.tiraV, FS.tira, {}, DOS)); }

  crearPlantas({ mat, pon: (g, m, p, n) => pon(g, m, p, n), az, poco, suelo, orilla: ORILLA });

  // la garza blanca, de pie en lo bajito y quieta
  { const g = new THREE.Group(), x = -207, y = 318; g.position.set(x, y, suelo(x, y)); g.rotation.z = -0.55; g.scale.setScalar(1.04); mundo.add(g); const b = nueva(), n = nueva(), p = nueva();
    tubo([[-27, 0, 41], [-16, 0, 48], [0, 0, 55], [10, 0, 59], [15, 0, 61]], (k) => { const r = Math.sin(Math.PI * Math.pow(k, 0.8) * 0.93 + 0.12); return [Math.max(0.3, 7.6 * r), Math.max(0.3, 6.4 * r)]; }, 14, 12, b); tubo([[12, 0, 60], [18, 0, 63], [16, 0, 71], [10, 0, 77], [11, 0, 86], [16, 0, 91], [20, 0, 91.5]], (k) => mezcla(3.4, 1.35, Math.min(1, k * 1.5)) * (k > 0.86 ? 1 + 0.45 * Math.sin(((k - 0.86) / 0.14) * 2.6) : 1), 26, 9, b);
    for (let i = 0; i < 6; i++) tubo([[-8, (i - 2.5) * 1.6, 52], [-20, (i - 2.5) * 1.5, 45], [-33 - i % 3, (i - 2.5) * 1.1, 36 - (i % 2) * 2]], (k) => 1.5 * (1 - k) + 0.12, 6, 5, b);
    tubo([[20, 0, 91.4], [25, 0, 90.9], [32, 0, 90]], (k) => [1.05 * (1 - k) + 0.08, 0.7 * (1 - k) + 0.08], 6, 7, p); for (const l of [-1, 1]) { tubo([[-1 + l * 3, l * 2.4, 50], [-3 + l * 3, l * 2.6, 26], [0 + l * 3, l * 2.6, 0]], (k) => 0.75 - 0.2 * k + 0.35 * Math.exp(-Math.pow((k - 0.5) * 14, 2)), 9, 6, n); }
    const m = (c) => mat(FS.simpleV, FS.liso, { uColor: { value: new THREE.Color().setRGB(...c, THREE.LinearSRGBColorSpace) } }); pon(armar(b), m([0.98, 0.95, 0.93]), g); pon(armar(p), m([0.95, 0.66, 0.16]), g); pon(armar(n), m([0.09, 0.09, 0.10]), g); }

  // mexclapiques, cerca de la superficie
  const PECES = 9; let cuerpo = tubo([[1.9, 0, 0], [1.2, 0, 0.04], [0, 0, 0], [-1.2, 0, 0], [-2, 0, 0]], (k) => [Math.max(0.03, 0.62 * Math.sin(Math.PI * Math.pow(k, 0.62) * 0.94 + 0.05)), Math.max(0.02, 0.36 * Math.sin(Math.PI * Math.pow(k, 0.55) * 0.96 + 0.04))], 10, 8); { const g = cuerpo, P = [...g.attributes.position.array], T = [...g.attributes.uv.array], I = [...g.index.array], b = P.length / 3; for (const v of [[-1.75, 0, 0], [-2.9, 0, 0.62], [-2.65, 0, 0], [-2.9, 0, -0.62], [0, 0, 0.55], [-0.9, 0, 0.95], [-1.1, 0, 0.3]]) { P.push(...v); T.push(0, 0); } I.push(b, b + 1, b + 2, b, b + 2, b + 3, b + 4, b + 5, b + 6); g.dispose(); cuerpo = armar({ P, T, I }); }
  const peces = pon(cuerpo, mat(FS.variosV, FS.liso, { uColor: { value: new THREE.Color().setRGB(0.74, 0.73, 0.50, THREE.LinearSRGBColorSpace) } }, DOS), mundo, PECES), pez = Array.from({ length: PECES }, (_, i) => ({ a: az(0, 6), r: az(0.7, 1.4), z: az(-9, 9), f: az(0, 6), s: az(0.75, 1.15), d: i * 0.42 })); const cardumen = new THREE.Vector3(-16, 186, -84), mm = new THREE.Matrix4(), qq = new THREE.Quaternion(), eu = new THREE.Euler(), pv = new THREE.Vector3(), sv = new THREE.Vector3();

  // lo que flota, las burbujas y el lodo
  const puntos = (n, caja, v, f, mas, o) => { const P = [], A = []; for (let i = 0; i < n; i++) { const p = caja(i); P.push(p[0], p[1], p[2]); A.push(az(0, 6.283), az(0.4, 1.2), p[3], p[4] ?? 0); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("aM", new THREE.Float32BufferAttribute(A, 4)); const m = new THREE.Points(g, mat(v, f, mas, { transparent: true, depthWrite: false, ...o })); m.frustumCulled = false; S.add(m); return m; };
  const motas = puntos(poco ? 260 : 620, () => { const b = az() < 0.16; return [az(-130, 130), az(20, 330), az(-146, -4), b ? az(0.16, 0.26) : az(0.05, 0.15), b ? 1 : 0]; }, FS.motaV, FS.mota, {}, { blending: THREE.AdditiveBlending }); motas.renderOrder = 8;
  const uBur = { uSalta: { value: 0 }, uDonde: { value: new THREE.Vector3(0, 0, -20) } }, uPol = { uSalta: { value: 0 }, uDonde: { value: new THREE.Vector3() } };
  const burbujas = puntos(poco ? 50 : 90, () => [az(-16, 16), az(4, 34), az(-14, 6), Math.pow(az(), 3) * 1.5 + 0.2, az()], FS.burbujaV, FS.burbuja, uBur, {}); burbujas.renderOrder = 9;
  const polvo = puntos(poco ? 50 : 96, () => { const s = az(-15, 8), c = Math.cos(AJOLOTE.rumbo), n = Math.sin(AJOLOTE.rumbo), l = az(-3, 3); return [c * s - n * l, n * s + c * l, az(0, 1.6), 1, az()]; }, FS.polvoV, FS.polvo, uPol, {}); polvo.renderOrder = 7; uPol.uDonde.value.set(AJOLOTE.x, AJOLOTE.y, suelo(AJOLOTE.x, AJOLOTE.y));

  const ajo = crearAjolote(U); { const g = new THREE.Group(); g.position.set(AJOLOTE.x, AJOLOTE.y, suelo(AJOLOTE.x, AJOLOTE.y) - 0.5); g.rotation.z = AJOLOTE.rumbo; g.add(ajo.malla); mundo.add(g); tri += ajo.triangulos; }

  // al cruzar, el lente va mitad afuera y mitad adentro: se pinta la orilla arriba de la raya y el agua abajo
  const LENTE = 4.8, uRaya = { uLinea: { value: 0 }, uLado: { value: 0 } }, tapa = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat(FS.rayaV, FS.raya, uRaya, { colorWrite: false, depthFunc: THREE.AlwaysDepth })), orla = new THREE.Mesh(tapa.geometry, mat(FS.rayaV, FS.raya, uRaya, { transparent: true, depthTest: false, depthWrite: false })), hoja = new THREE.Scene(); tapa.frustumCulled = orla.frustumCulled = false; hoja.add(tapa, orla);
  const NACE = new THREE.Vector3(-5, 48, -12), VIVE = cardumen.clone(), antes = cardumen.clone(), va = new THREE.Vector3(); let iba = 0;
  let espejo = null;
  return {
    S, U, ajolote: ajo.u, uBur, uPol, cardumen, triangulos: () => Math.round(tri),
    donde: { ajolote: new THREE.Vector3(AJOLOTE.x, AJOLOTE.y, suelo(AJOLOTE.x, AJOLOTE.y) + 1.4), palos: PALOS.map(([x, y]) => new THREE.Vector3(x, y, suelo(x, y) + 1.5)) },
    /** @param {number} w @param {number} h píxeles de verdad */
    medir(w, h, alto) { const k = poco ? 0.34 : 0.5; if (espejo) espejo.dispose(); espejo = new THREE.WebGLRenderTarget(Math.round(w * k), Math.round(h * k), { samples: poco ? 0 : 2 }); U.tEspejo.value = espejo.texture; U.uPx.value.set(1 / w, 1 / h); U.uAlto.value = alto; ACABA.medir(w, h, w / innerWidth, poco); },
    /** @param {number} t @param {THREE.Vector3} ojo @param {number} viaje de 0 a 1: los peces pasan por la luz y se van al fondo, y la vista los sigue */
    anima(t, dt, ojo, viaje) {
      U.uT.value = t; domo.position.set(ojo.x, ojo.y, 0);
      if (viaje < 1) cardumen.lerpVectors(NACE, VIVE, THREE.MathUtils.smootherstep(viaje, 0.70, 0.98)); else if (iba < 1) cardumen.copy(VIVE); iba = viaje;
      const huye = viaje < 1 ? 0 : Math.max(0, 1 - cardumen.distanceTo(ojo) / 46); if (huye > 0) { pv.copy(cardumen).sub(ojo).setZ(0).normalize(); cardumen.addScaledVector(pv, huye * dt * 70); cardumen.x = Math.min(120, Math.max(-120, cardumen.x)); cardumen.y = Math.min(300, Math.max(60, cardumen.y)); }
      va.lerp(pv.copy(cardumen).sub(antes).divideScalar(Math.max(dt, 0.016)).clampLength(0, 90), 0.2); antes.copy(cardumen);
      pez.forEach((p, i) => { const g = t * 0.16 + p.d * 0.5, x = Math.cos(g) * 30 * p.r, y = Math.sin(g) * 17 * p.r, rumbo = Math.atan2(Math.cos(g) * 2.7 + va.y, -Math.sin(g) * 4.8 + va.x); pv.set(cardumen.x + x, cardumen.y + y, Math.min(-5, cardumen.z + p.z + Math.sin(t * 0.5 + p.f) * 2)); eu.set(0, Math.sin(t * 0.4 + p.f) * 0.12, rumbo + Math.sin(t * 9 + p.f) * 0.13); qq.setFromEuler(eu); mm.compose(pv, qq, sv.setScalar(p.s)); peces.setMatrixAt(i, mm); }); peces.instanceMatrix.needsUpdate = true;
    },
    pinta(R, cam) { ACABA.pinta(R, cam, U.uT.value, () => this.pintaCruda(R, cam)); },
    pintaCruda(R, cam) {
      const z = cam.position.z; if (Math.abs(z) >= LENTE) { this.vista(R, cam); return; }
      const parte = (lado, alto) => { tapa.visible = true; orla.visible = false; uRaya.uLado.value = lado; R.render(hoja, cam); cam.position.z = alto; this.vista(R, cam); };
      uRaya.uLinea.value = 0.5 - 0.56 * z / LENTE; R.autoClear = false; R.clear(); parte(-1, Math.max(z, 0.9)); R.clearDepth(); parte(1, Math.min(z, -0.9));
      tapa.visible = false; orla.visible = true; uRaya.uLado.value = 0; R.render(hoja, cam); cam.position.z = z; R.autoClear = true;
    },
    vista(R, cam) {
      const abajo = cam.position.z < 0; motas.visible = cam.position.z < 6; burbujas.visible = uBur.uSalta.value > 0 && uBur.uSalta.value < 3.4; polvo.visible = uPol.uSalta.value > 0 && uPol.uSalta.value < 11;
      if (!abajo) { const v = [motas.visible, burbujas.visible, polvo.visible]; agua.visible = ajo.malla.visible = motas.visible = burbujas.visible = polvo.visible = false; const hoja0 = R.getRenderTarget(); mundo.scale.z = -1; U.uEspejo.value = -1; R.setRenderTarget(espejo); R.clear(); R.render(S, cam); R.setRenderTarget(hoja0); mundo.scale.z = 1; U.uEspejo.value = 1; agua.visible = ajo.malla.visible = true; [motas.visible, burbujas.visible, polvo.visible] = v; }
      R.render(S, cam);
    },
    soltar() { S.traverse((x) => { const m = /** @type {any} */ (x); m.geometry?.dispose(); m.material?.dispose(); }); espejo?.dispose(); ACABA.soltar(); tapa.geometry.dispose(); tapa.material.dispose(); orla.material.dispose(); U.tRuido.value.dispose(); },
  };
}
