// El lugar de «El canal»: la orilla de una chinampa al amanecer y el fondo del canal, en una sola escena. Todo por código.
// Medidas en centímetros: canal de 5 m de ancho y 1.5 m de hondo [FAO]; ahuejotes de 9 a 12 m; garza de 1 m [ADW].
import * as THREE from "three";
import { AROS, COMUN, FS, SOL, texturaRuido } from "./sombras.js";
import { crearAjolote, PISO } from "./ajolote.js";
import { crearFondo, ruido2 } from "./fondo.js";
import { crearOrilla } from "./orilla.js";
import { crearPeces } from "./peces.js";
import { crearPlantas } from "./plantas.js";
import { crearAcabado, ESTILOS } from "./estilos.js";

const mezcla = (a, b, k) => a + (b - a) * k, suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const ORILLA = -112;                                       // la chinampa desde donde se mira
/** qué tan adentro del agua queda un punto (cm desde la orilla más cercana); negativo en tierra */
const borde = (y) => 250 + 14 * Math.sin(y * 0.011) + 8 * Math.sin(y * 0.031 + 1);
const adentro = (x, y) => Math.min(borde(y) - Math.abs(x), y - ORILLA + 7 * Math.sin(x * 0.03));
const arruga = (x, y) => Math.sin(x * 0.05 + 1.3) * Math.sin(y * 0.043) * 2.2 + Math.sin(x * 0.13 + y * 0.09) * 0.8;
/** el fondo liso, sin lomas: con él se repartieron las plantas */
const sueloBase = (x, y) => { const t = adentro(x, y), o = arruga(x, y); return t > 0 ? -150 * suave(-14, 128, t) + o * suave(0, 60, t) + 1.2 : 4 + 26 * suave(0, 34, -t) + o; };
/** altura del suelo @param {number} x @param {number} y */
export function suelo(x, y) {
  const t0 = adentro(x, y), t = t0 + (ruido2(x / 23 + 5, y / 23) * 8 + ruido2(x / 8, y / 8 + 3) * 3.5) * suave(60, 20, Math.abs(t0)), o = arruga(x, y);
  if (t <= 0) return 4 + 26 * suave(0, 34, -t) + o + (ruido2(x / 13, y / 13 + 9) * 1.8 + ruido2(x / 41, y / 37) * 4) * suave(6, 60, -t);
  // el lodo no es parejo: lomas y hoyos; donde está echado el ajolote se aplanó, con un borde que él mismo empujó
  const c = Math.cos(AJOLOTE.rumbo), s = Math.sin(AJOLOTE.rumbo), X = x - AJOLOTE.x, Y = y - AJOLOTE.y, l = Math.hypot((X * c + Y * s + 5.5) / 15, (Y * c - X * s) / 7.6), plano = 1 - suave(0.95, 1.75, l), borde = 0.34 * Math.exp(-Math.pow((l - 1.5) / 0.42, 2));
  const lomas = (ruido2(x / 21, y / 17) * 2.3 + ruido2(x / 9.5 + 7, y / 8.5) * 1.05) * suave(20, 90, t) * (0.22 + 0.78 * suave(1.5, 4.2, l));
  return -150 * suave(-14, 128, t) + (o * suave(0, 60, t) + lomas) * (1 - plano) + borde * suave(20, 90, t) + 1.2;
}
// quién está dónde. El ajolote queda a la vista desde que se llega, entre palos del mismo largo y del mismo color
export const AJOLOTE = { x: 15, y: 196, rumbo: Math.PI + 0.42 }, PALOS = [[-30, 176, 0.35, 30, 2.5], [47, 214, -0.5, 26, 2.1], [2, 236, 0.15, 44, 3], [-62, 226, 1.1, 38, 2.6], [84, 176, 0.9, 32, 2.4], [-20, 128, 2.6, 21, 1.6]];

export function crearEscena(nivel, estilo = "vivo") {
  const poco = nivel === "ligera", S = new THREE.Scene(), mundo = new THREE.Group(); S.add(mundo); let semilla = 7; const az = (a = 0, b = 1) => { semilla = (semilla * 16807) % 2147483647; return a + (b - a) * (semilla / 2147483647); }; let otra = 4021; const az2 = (a = 0, b = 1) => { otra = (otra * 16807) % 2147483647; return a + (b - a) * (otra / 2147483647); };      // dos azares: el segundo es para el detalle, así lo que ya estaba no cambia de lugar
  const U = { tRuido: { value: texturaRuido() }, uT: { value: 0 }, uEspejo: { value: 1 }, uFaro: { value: 0 }, uQuieta: { value: 0 }, uPose: { value: new THREE.Vector2() }, uSol: { value: SOL }, uMira: { value: new THREE.Vector3(0, 1, 0) }, uAlto: { value: 900 }, uPx: { value: new THREE.Vector2(1, 1) }, uOnda: { value: new THREE.Vector3(0, 0, 9) }, tEspejo: { value: null }, uAros: { value: Array.from({ length: AROS }, () => new THREE.Vector3(9e4, 9e4, 0)) }, uEstilo: { value: Math.max(0, ESTILOS.indexOf(estilo)) } }, ACABA = crearAcabado(estilo, U.tRuido.value);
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
  { const xs = [], ys = [], n0 = poco ? 70 : 128, ny0 = poco ? 88 : 168; for (let i = 0; i <= n0; i++) { const k = (i / n0) * 2 - 1; xs.push(Math.sign(k) * (Math.abs(k) * 210 + Math.pow(Math.abs(k), 5) * 2400)); } for (let i = 0; i <= ny0; i++) { const k = i / ny0; ys.push(-330 + k * 700 + Math.pow(k, 5) * 3600); }
    for (let d = -16; d <= 16; d += 2) { xs.push(AJOLOTE.x + 5 + d + 0.013); ys.push(AJOLOTE.y + 2 + d + 0.013); } xs.sort((a, b) => a - b); ys.sort((a, b) => a - b); const n = xs.length - 1, ny = ys.length - 1;      // más fino donde está echado: el lodo le llega a la panza y a los dedos en todas las calidades
    const P = [], T = [], I = []; for (const y of ys) for (const x of xs) { P.push(x, y, suelo(x, y)); T.push(0, 0); } for (let i = 0; i < ny; i++) for (let j = 0; j < n; j++) { const q = i * (n + 1) + j, w = q + n + 1; I.push(q, q + 1, w, q + 1, w + 1, w); } pon(armar({ P, T, I }), mat(FS.simpleV, FS.suelo, { uAcostado: { value: new THREE.Vector4(AJOLOTE.x, AJOLOTE.y, Math.cos(AJOLOTE.rumbo), Math.sin(AJOLOTE.rumbo)) } })); }
  const agua = pon(new THREE.PlaneGeometry(11000, 11000), mat(FS.aguaV, FS.agua, {}, { ...DOS, transparent: true, depthWrite: false }), S); agua.renderOrder = 5;

  // palos: estacas de la orilla y troncos de los ahuejotes; los hundidos, en fondo.js
  const madera = nueva(), copas = [], hundido = /** @type {any[]} */ ([]), seco = /** @type {any[]} */ ([]);      // lo que solo se ve de un lado del agua: del otro ni se dibuja
  for (let i = 0; i < 13; i++) { const x = -190 + i * 31 + az(-7, 7), y = ORILLA + 7 + az(-3, 3) - 7 * Math.sin(x * 0.03), h = az(7, 20); if (Math.abs(x) < 26) continue; tubo([[x, y, -40], [x + az(-2, 2), y, -10], [x + az(-3, 3), y + az(-2, 2), h]], (k) => mezcla(3.6, 2.7, k) * (k > 0.98 ? 0.6 : 1), 6, 7, madera); }
  const arboles = [], arbol = (x, y, h) => { const z = suelo(x, y) - 6, r = h * 0.014, dx = az(-20, 20), dy = az(-14, 14), en = (k) => [x + dx * k * k, y + dy * k * k, z + h * k]; arboles.push({ x, y, z, r, h, dx, dy }); const sem = x * 0.013 + y * 0.007;      // la copa no es pareja: tiene bultos, huecos y una punta despeinada
    const n = poco ? 62 : 104; for (let i = 0; i < n; i++) { const k = 0.15 + 0.85 * Math.pow((i + az()) / n, 0.9), a = az(0, 6.283), an = h * 0.085 * Math.sin(Math.PI * Math.pow(Math.min(1, (k - 0.08) / 0.92), 0.72)) * az(0.35, 1.1) + 6, q = en(k), t = h * az(0.065, 0.12) * (1.15 - 0.4 * k), gi = [az(-0.7, 0.7), az(-0.35, 0.35)], bulto = 0.98 + 0.62 * ruido2(k * 7 + sem, Math.cos(a) * 1.4 + sem) + 0.25 * ruido2(k * 19 + sem, Math.sin(a) * 2.5); if (ruido2(k * 11 + sem * 3, Math.cos(a - 1) * 1.7) < -0.5) continue;
      copas.push([q[0] + Math.cos(a) * an * bulto, q[1] + Math.sin(a) * an * bulto, q[2] + t * 0.1, t * (0.8 + 0.3 * bulto), ...gi, Math.cos(a) * 0.32]); if (!poco && y < 700) for (let j = 0; j < 2; j++) { const b = a + az2(-0.7, 0.7), l = an * bulto * az2(0.9, 1.3); copas.push([q[0] + Math.cos(b) * l, q[1] + Math.sin(b) * l, q[2] + t * az2(-0.4, 0.6), t * az2(0.38, 0.62), az2(-1, 1), az2(-0.5, 0.5), Math.cos(b) * 0.45]); } } };
  for (let i = 0; i < 9; i++) for (const l of [-1, 1]) { if (l > 0 && (i === 3 || i === 6)) continue; arbol(l * (292 + az(0, 46)), 470 + i * 330 + az(-80, 80) + (l > 0 ? 130 : 0), az(880, 1230)); }
  arbol(-322, 60, 1010); arbol(334, 150, 1080);
  pon(armar(madera), mat(FS.simpleV, FS.tronco));
  // copas: tarjetas con hojas de sauce, dibujadas una vez
  { const C = document.createElement("canvas"); C.width = C.height = poco ? 256 : 512; const x = /** @type {CanvasRenderingContext2D} */ (C.getContext("2d")); x.scale(C.width / 256, C.width / 256); x.lineCap = "round";
    for (let r = 0; r < 7; r++) { const bx = 128 + az(-16, 16), a = -Math.PI / 2 + (r - 3) * 0.2 + az(-0.06, 0.06), l = az(160, 225) * (1 - Math.abs(r - 3) * 0.09); x.strokeStyle = "rgb(60,0,0)"; x.lineWidth = 3; x.beginPath(); x.moveTo(bx, 250); x.lineTo(bx + Math.cos(a) * l, 250 + Math.sin(a) * l); x.stroke();
      for (let i = 3; i < 24; i++) { const k = i / 24, px = bx + Math.cos(a) * l * k, py = 250 + Math.sin(a) * l * k, s = i % 2 ? 1 : -1, b = a + s * az(0.35, 0.8), hl = az(24, 40) * (1.1 - 0.4 * k); x.fillStyle = `rgb(${Math.round(az(70, 250))},0,0)`; x.save(); x.translate(px, py); x.rotate(b); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(hl * 0.4, -4.4, hl, 0); x.quadraticCurveTo(hl * 0.4, 4.4, 0, 0); x.fill(); x.strokeStyle = "rgba(255,120,0,.55)"; x.lineWidth = 0.7; x.beginPath(); x.moveTo(1, 0); x.lineTo(hl * 0.92, 0); x.stroke(); x.restore(); } }
    const t = new THREE.CanvasTexture(C); t.anisotropy = 4; const m = pon(new THREE.PlaneGeometry(1, 1), mat(FS.variosV, FS.hojas, { tHojas: { value: t } }, DOS), mundo, copas.length), M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    seco.push(m); copas.forEach(([px, py, pz, s, yaw, pit, roll], i) => { e.set(Math.PI / 2 + pit, 0, 0); q.setFromEuler(e); q.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), roll)).premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), yaw)); M.compose(new THREE.Vector3(px, py, pz + s * 0.4), q, new THREE.Vector3(s * 0.95, s * 1.25, 1)); m.setMatrixAt(i, M); }); }

  let OR = /** @type {any} */ (null);
  // hojas largas: tule y pasto en la orilla, milpa atrás y plantas bajo el agua
  { const N = 6, P = [], I = [], L = [], F = []; for (let i = 0; i <= N; i++) P.push(-1, i / N, 0, 1, i / N, 0); for (let i = 0; i < N; i++) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const hoja = (x, y, alto, curva, ancho, blando, z = suelo(x, y) - 1.5) => { L.push(x, y, z, az(0, 6.283)); F.push(alto, curva, ancho, blando); }, q = poco ? 0.6 : 1;
    for (let i = 0; i < 130 * q; i++) { const l = az() < 0.5 ? -1 : 1, x = l * (34 + Math.pow(az(), 0.7) * 170); if (x > -128 && x < 6) continue; hoja(x, ORILLA - az(-6, 40), az(12, 34), az(0.3, 0.9), az(0.35, 0.7), 0.25); }          // pasto a los pies
    for (const [cx, cy, n] of [[-205, 372, 34], [-222, 180, 26], [214, 250, 32], [-96, ORILLA + 12, 15], [104, ORILLA + 10, 18], [218, 620, 26], [-214, 760, 26]]) for (let i = 0; i < n * q; i++) hoja(cx + az(-22, 22), cy + az(-46, 46) * (Math.abs(cx) > 150 ? 1 : 0.2), az(90, 175) * (cy < 0 ? 0.5 : 1), az(0.05, 0.42), az(0.7, 1.2), 0.18);                                       // tule
    for (let i = 0; i < 200 * q; i++) { const l = az() < 0.5 ? -1 : 1, s = Math.floor(az(0, 60)); hoja(l * (400 + (s % 6) * 62 + az(-8, 8)), 330 + Math.floor(s / 6) * 120 + az(-8, 8), az(110, 210), az(0.5, 1.3), az(3, 5), 0.2); const c = 400 + (s % 6) * 62, f = 330 + Math.floor(s / 6) * 120, n = L.length, k = az2(0.12, 0.8); L[n - 4] = l * c + az2(-1.5, 1.5); L[n - 3] = f + az2(-1.5, 1.5); L[n - 2] = suelo(l * c, f) + 150 * k; F[n - 4] *= 0.62 - 0.22 * k; F[n - 3] += 0.35; }   // milpa: cada hoja sale de su caña, a distinta altura
    for (const l of [-1, 1]) for (let s = 0; s < 60; s++) { const x = l * (400 + (s % 6) * 62), y = 330 + Math.floor(s / 6) * 120; L.push(x, y, suelo(x, y) - 2, az2(0, 6.283)); F.push(az2(150, 195), 0.04, 1.5, 0.2); }
    for (const [cx, cy, n, h] of [[-78, 205, 26, 70], [98, 236, 30, 86], [-112, 120, 20, 60], [118, 118, 20, 70], [-40, 300, 26, 92], [64, 330, 24, 80], [10, 372, 22, 70], [-150, 250, 22, 60], [150, 30, 18, 50], [-90, -10, 16, 46]]) for (let i = 0; i < n * q; i++) hoja(cx + az(-20, 20), cy + az(-18, 18), h * az(0.45, 1.1), az(0.05, 0.5), az(0.5, 1.05), 1);      // plantas que se mecen
    for (let i = 0; i < 90 * q; i++) { const x = az(-120, 120), y = az(90, 330); if (Math.hypot(x - AJOLOTE.x, y - AJOLOTE.y) < 24) continue; hoja(x, y, az(2, 9), az(0.6, 1.4), az(0.25, 0.6), 0.6); { const n = F.length; F[n - 4] = Math.max(5, F[n - 4]); F[n - 2] *= 0.8; } if (PALOS.some(([a, b, g, l, r]) => { const X = x - a, Y = y - b, c = Math.cos(g), n = Math.sin(g); return Math.hypot(Math.max(0, Math.abs(X * c + Y * n) - l / 2), Y * c - X * n) < r + 10; })) { L.length -= 4; F.length -= 4; } }      // las que caen junto a un tronco lo atravesarían                               // hojitas en el fondo
    { const c = Math.cos(AJOLOTE.rumbo), n = Math.sin(AJOLOTE.rumbo);
      hundido.push(...crearFondo({ mat, pon, az: az2, poco, suelo, palos: PALOS, hebra: (x, y, alto, curva, ancho, blando, z) => { L.push(x, y, z, az2(0, 6.283)); F.push(alto, curva, ancho, blando); }, libre: (x, y, r) => { const X = x - AJOLOTE.x, Y = y - AJOLOTE.y; { const k = Math.min(1, Math.max(0, (194 - y) / 110)); if (y < 206 && Math.hypot(x - 9 * (1 - k), y - Math.min(194, y)) < r + 9 - 5 * k && k < 0.55) return false; }      // entre su cara y quien llega no hay nada
        return Math.hypot((X * c + Y * n + 5.5) / (13 + r), (Y * c - X * n) / (5 + r)) > 1; } })); }
    { let e = 77; const r = (a = 0, b = 1) => { e = (e * 16807) % 2147483647; return a + (b - a) * (e / 2147483647); };      // el campo: matas de pasto de distinta altura, en manchones; con su propio azar, para no mover lo demás
      for (let i = 0; i < 330 * q; i++) { const l = r() < 0.5 ? -1 : 1, x = l * (282 + Math.pow(r(), 1.5) * 520), y = -60 + Math.pow(r(), 1.3) * 980, m = Math.sin(x * 0.019 + 2) * Math.sin(y * 0.013 + l) > -0.15 ? 1 : 0.45, h = r(16, 46) * m, n = 5 + Math.floor(r(0, 5)); for (let j = 0; j < n; j++) { const X = x + r(-11, 11), Y = y + r(-9, 9); L.push(X, Y, suelo(X, Y) - 1.5, r(0, 6.283)); F.push(h * r(0.55, 1.15), r(0.25, 1.05), r(0.55, 1.15) * (1 + y / 900), 0.22); } } }
    OR = crearOrilla({ mat, pon, az: az2, poco, suelo, arboles, orilla: ORILLA, borde, ojo: [-62, -150], hebra: (x, y, alto, curva, ancho, blando, z) => { L.push(x, y, z, az2(0, 6.283)); F.push(alto, curva, ancho, blando); } }); seco.push(...OR.seco); mundo.add(OR.garza);
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.setAttribute("aLugar", new THREE.InstancedBufferAttribute(new Float32Array(L), 4)); g.setAttribute("aForma", new THREE.InstancedBufferAttribute(new Float32Array(F), 4)); g.instanceCount = L.length / 4; pon(g, mat(FS.tiraV, FS.tira, {}, DOS)); }

  const PL = crearPlantas({ mat, pon: (g, m, p, n) => pon(g, m, p, n), az, az2, poco, suelo, sueloBase, orilla: ORILLA }); hundido.push(...PL.hundidas); seco.push(...PL.flota); mundo.add(PL.flota[PL.flota.length - 1]);
  // dónde algo atraviesa la superficie: ahí el agua hace ondas, y desde abajo se ve qué sigue arriba (z: 1 flor, 0 tallo o pata)
  { const v = U.uAros.value, L = [...OR.patas.map((p) => [p[0], p[1], 2]), ...PL.flores.map((p) => [...p, 1]), ...PL.tules.map((p) => [...p, 0])].sort((a, b) => b[2] - a[2] || Math.hypot(a[0] + 40, a[1] - 60) - Math.hypot(b[0] + 40, b[1] - 60)).slice(0, v.length); L.forEach((p, i) => v[i].set(p[0], p[1], p[2] === 1 ? 1 : 0)); }

  // mexclapiques, cerca de la superficie
  for (let i = 0; i < 9 * 5; i++) az(); const PZ = crearPeces({ mat, pon: (g, m, p, n) => pon(g, m, mundo, n), az: az2, poco }), cardumen = new THREE.Vector3(-16, 186, -84), pv = new THREE.Vector3(); let susto = 0; const deQue = new THREE.Vector3();

  // lo que flota, las burbujas y el lodo
  const puntos = (n, caja, v, f, mas, o) => { const P = [], A = []; for (let i = 0; i < n; i++) { const p = caja(i); P.push(p[0], p[1], p[2]); A.push(az(0, 6.283), az(0.4, 1.2), p[3], p[4] ?? 0); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("aM", new THREE.Float32BufferAttribute(A, 4)); const m = new THREE.Points(g, mat(v, f, mas, { transparent: true, depthWrite: false, ...o })); m.frustumCulled = false; S.add(m); return m; };
  const motas = puntos(poco ? 260 : 620, () => { const b = az() < 0.16; return [az(-130, 130), az(20, 330), az(-146, -4), b ? az(0.16, 0.26) : az(0.05, 0.15), b ? 1 : 0]; }, FS.motaV, FS.mota, {}, { blending: THREE.AdditiveBlending }); motas.renderOrder = 8;
  // lo que pasa junto al lente: pocas y desenfocadas; la caja va con el ojo, así siempre hay algo cerca y se siente el agua
  const rozan = puntos(poco ? 46 : 130, () => [az2(-34, 34), az2(-34, 34), az2(-26, 26), Math.pow(az2(), 2) * 0.16 + 0.05, az2() < 0.22 ? 1 : 0], FS.rozaV, FS.roza, {}, { blending: THREE.AdditiveBlending }); rozan.renderOrder = 8;
  const uBur = { uSalta: { value: 0 }, uDonde: { value: new THREE.Vector3(0, 0, -20) } }, uPol = { uSalta: { value: 0 }, uDonde: { value: new THREE.Vector3() } };
  const burbujas = puntos(poco ? 70 : 190, () => [az(-19, 19), az(3, 36), az(-14, 8), Math.pow(az(), 3.4) * 1.5 + 0.16, az()], FS.burbujaV, FS.burbuja, uBur, {}); burbujas.renderOrder = 9;
  const polvo = puntos(poco ? 60 : 130, () => { const s = az(-15, 8), c = Math.cos(AJOLOTE.rumbo), n = Math.sin(AJOLOTE.rumbo), l = az(-3, 3); if (az2() < 0.16) { const x = az2(-3.4, -2), y = az2(3.2, 4.4); return [c * x - n * y, n * x + c * y, az2(0, 0.3), 0, az2()]; } const x = -11 + s * 0.45, y = l * 0.7 - 1.6; return [c * x - n * y, n * x + c * y, az(0, 1.2), 1, az()]; }, FS.polvoV, FS.polvo, uPol, {}); polvo.renderOrder = 7; uPol.uDonde.value.set(AJOLOTE.x, AJOLOTE.y, suelo(AJOLOTE.x, AJOLOTE.y));

  const ajo = crearAjolote(U); { const g = new THREE.Group(); g.position.set(AJOLOTE.x, AJOLOTE.y, suelo(AJOLOTE.x, AJOLOTE.y) - PISO); g.rotation.z = AJOLOTE.rumbo; g.add(ajo.malla); mundo.add(g); tri += ajo.triangulos; }

  // al cruzar, el lente va mitad afuera y mitad adentro: se pinta la orilla arriba de la raya y el agua abajo
  const LENTE = 4.8, uRaya = { uLinea: { value: 0 }, uLado: { value: 0 } }, tapa = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat(FS.rayaV, FS.raya, uRaya, { colorWrite: false, depthFunc: THREE.AlwaysDepth })), orla = new THREE.Mesh(tapa.geometry, mat(FS.rayaV, FS.raya, uRaya, { transparent: true, depthTest: false, depthWrite: false })), hoja = new THREE.Scene(); tapa.frustumCulled = orla.frustumCulled = false; hoja.add(tapa, orla);
  const NACE = new THREE.Vector3(-5, 48, -12), VIVE = cardumen.clone(), GOTA = { t: -1, linea: 0 }; let iba = 0;
  let espejo = null;
  return {
    S, U, lente: GOTA, ajolote: ajo.u, uBur, uPol, cardumen, triangulos: () => Math.round(tri),
    donde: { ajolote: new THREE.Vector3(AJOLOTE.x, AJOLOTE.y, suelo(AJOLOTE.x, AJOLOTE.y) + 1.4), palos: PALOS.map(([x, y]) => new THREE.Vector3(x, y, suelo(x, y) + 1.5)) },
    /** algo los espanta desde ese punto @param {THREE.Vector3} p @param {number} [k] */
    asusta(p, k = 1) { deQue.copy(p).sub(cardumen).clampLength(0, 34).add(cardumen); susto = Math.min(1, Math.max(susto, k)); }, susto: () => susto,
    /** @param {number} w @param {number} h píxeles de verdad */
    medir(w, h, alto) { const k = poco ? 0.34 : 0.5; if (espejo) espejo.dispose(); espejo = new THREE.WebGLRenderTarget(Math.round(w * k), Math.round(h * k), { samples: poco ? 0 : 2 }); U.tEspejo.value = espejo.texture; U.uPx.value.set(1 / w, 1 / h); U.uAlto.value = alto; ACABA.medir(w, h, w / innerWidth, poco); },
    /** @param {number} t @param {THREE.Vector3} ojo @param {number} viaje de 0 a 1: los peces pasan por la luz y se van al fondo, y la vista los sigue */
    anima(t, dt, ojo, viaje, calma = false) {
      U.uT.value = t; U.uPose.value.set(ajo.u.uAlza.value, ajo.u.uGira.value); domo.position.set(ojo.x, ojo.y, 0);
      if (viaje < 1) cardumen.lerpVectors(NACE, VIVE, THREE.MathUtils.smootherstep(viaje, 0.70, 0.98)); else if (iba < 1) { cardumen.copy(VIVE); if (iba < 0.97) PZ.junta(); } if (viaje < 0.6) { if (iba >= 0.6) susto = 0; PZ.junta(); } iba = viaje;
      const huye = viaje < 1 ? 0 : Math.max(0, 1 - cardumen.distanceTo(ojo) / 52); if (huye > 0.12 && susto < 0.15) this.asusta(ojo, 0.55 + huye * 0.6);
      if (susto > 0) { pv.copy(cardumen).sub(deQue).setZ(0); if (pv.lengthSq() < 1) pv.set(0.3, 1, 0); cardumen.addScaledVector(pv.normalize(), susto * dt * (calma ? 14 : 42)); cardumen.x = Math.min(110, Math.max(-110, cardumen.x)); cardumen.y = Math.min(300, Math.max(60, cardumen.y)); susto = Math.max(0, susto - dt * 0.6); }
      else if (viaje === 1) cardumen.lerp(pv.set(VIVE.x + Math.sin(t * 0.09) * 26, VIVE.y + Math.sin(t * 0.07 + 1) * 18, VIVE.z + Math.sin(t * 0.11) * 5), 1 - Math.exp(-dt * 0.12));      // se pasea y, si lo asustaron, regresa
      PZ.anima(t, dt, cardumen, susto, deQue, calma);
    },
    pinta(R, cam) { GOTA.linea = cam.position.z >= LENTE ? -1 : cam.position.z <= -LENTE ? 2 : 0.5 - 0.56 * cam.position.z / LENTE; ACABA.pinta(R, cam, U.uT.value, () => this.pintaCruda(R, cam), GOTA); },
    compila(R, cam) { return ACABA.compila(R, cam, [S, hoja]); },
    pintaCruda(R, cam) {
      const z = cam.position.z; if (Math.abs(z) >= LENTE) { this.vista(R, cam); return; }
      const parte = (lado, alto) => { tapa.visible = true; orla.visible = false; uRaya.uLado.value = lado; R.render(hoja, cam); cam.position.z = alto; this.vista(R, cam); };
      uRaya.uLinea.value = 0.5 - 0.56 * z / LENTE; R.autoClear = false; R.clear(); parte(-1, Math.max(z, 0.9)); R.clearDepth(); parte(1, Math.min(z, -0.9));
      tapa.visible = false; orla.visible = true; uRaya.uLado.value = 0; R.render(hoja, cam); cam.position.z = z; R.autoClear = true;
    },
    vista(R, cam) {
      const abajo = cam.position.z < 0; for (const x of seco) x.visible = !abajo; motas.visible = cam.position.z < 6; rozan.visible = abajo; burbujas.visible = uBur.uSalta.value > 0 && uBur.uSalta.value < 3.4; polvo.visible = uPol.uSalta.value > 0 && uPol.uSalta.value < 11;
      if (!abajo) { const v = [motas.visible, burbujas.visible, polvo.visible]; for (const x of hundido) x.visible = false; agua.visible = ajo.malla.visible = motas.visible = burbujas.visible = polvo.visible = false; const hoja0 = R.getRenderTarget(); mundo.scale.z = -1; U.uEspejo.value = -1; R.setRenderTarget(espejo); R.clear(); R.render(S, cam); R.setRenderTarget(hoja0); mundo.scale.z = 1; U.uEspejo.value = 1; agua.visible = ajo.malla.visible = true; for (const x of hundido) x.visible = true; [motas.visible, burbujas.visible, polvo.visible] = v; }
      R.render(S, cam);
    },
    soltar() { S.traverse((x) => { const m = /** @type {any} */ (x); m.geometry?.dispose(); m.material?.dispose(); }); espejo?.dispose(); ACABA.soltar(); tapa.geometry.dispose(); tapa.material.dispose(); orla.material.dispose(); U.tRuido.value.dispose(); },
  };
}
