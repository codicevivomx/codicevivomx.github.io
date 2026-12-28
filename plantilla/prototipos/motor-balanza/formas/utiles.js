// Formas por código para la prueba del motor. Todo sólido es CERRADO: así el corte (motor/pintura.js y formas/cortar.js) sabe qué es adentro.
// Un modelo no conoce al motor: dice qué parte es, de qué material y a qué nodo pertenece. Lo pintan igual «hoy» (kit/) y «mejorado» (motor/).
import * as THREE from "three";

const V2 = (a) => new THREE.Vector2(a[0], a[1]);

/** Normales que respetan las orillas: dos caras comparten normal solo si se doblan menos que «grados». Devuelve geometría con índice. */
export function conOrillas(geo, grados = 34) {
  const g = geo.index ? geo.toNonIndexed() : geo, P = g.attributes.position, n = P.count, cos = Math.cos(grados * Math.PI / 180);
  const caras = new Float32Array(n), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), N = [];
  const clave = (i) => `${Math.round(P.getX(i) * 4e5)},${Math.round(P.getY(i) * 4e5)},${Math.round(P.getZ(i) * 4e5)}`, en = new Map(), claves = [];
  for (let t = 0; t < n; t += 3) {
    a.fromBufferAttribute(P, t); b.fromBufferAttribute(P, t + 1).sub(a); c.fromBufferAttribute(P, t + 2).sub(a);
    const m = b.clone().cross(c), area = m.length(); N.push({ m, u: area > 1e-14 ? m.clone().multiplyScalar(1 / area) : null });
    for (let k = 0; k < 3; k++) { const q = clave(t + k); claves.push(q); if (!en.has(q)) en.set(q, []); en.get(q).push(t / 3); }
  }
  const pos = [], nor = [], liso = [], idx = [], ya = new Map();
  for (let i = 0; i < n; i++) {
    const f = N[(i / 3) | 0]; if (!f.u) { idx.push(-1); continue; }
    a.set(0, 0, 0); b.set(0, 0, 0);
    for (const t of en.get(claves[i])) { const o = N[t]; if (!o.u) continue; b.add(o.u); if (o.u.dot(f.u) > cos) a.add(o.m); }
    a.normalize(); b.normalize();
    const q = `${claves[i]}|${Math.round(a.x * 60)},${Math.round(a.y * 60)},${Math.round(a.z * 60)}`;
    let j = ya.get(q);
    if (j == null) { j = pos.length / 3; ya.set(q, j); pos.push(P.getX(i), P.getY(i), P.getZ(i)); nor.push(a.x, a.y, a.z); liso.push(b.x, b.y, b.z); }
    idx.push(j);
  }
  const I = []; for (let t = 0; t < idx.length; t += 3) if (idx[t] >= 0 && idx[t + 1] >= 0 && idx[t + 2] >= 0 && idx[t] !== idx[t + 1] && idx[t + 1] !== idx[t + 2] && idx[t] !== idx[t + 2]) I.push(idx[t], idx[t + 1], idx[t + 2]);
  const r = new THREE.BufferGeometry();
  r.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); r.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  r.setAttribute("aLiso", new THREE.Float32BufferAttribute(liso, 3)); r.setIndex(I);      // aLiso: normal sin orillas, para que el contorno no se abra en las esquinas
  void caras; return r;
}

/** Redondea las esquinas de un perfil. r: radio, o lista por punto. cerrado: el último se une con el primero */
export function redondea(puntos, r = 0.001, pasos = 3, cerrado = false) {
  const n = puntos.length, R = (i) => (Array.isArray(r) ? r[i] ?? 0 : r), sale = [];
  for (let i = 0; i < n; i++) {
    const p = puntos[i], a = puntos[(i - 1 + n) % n], b = puntos[(i + 1) % n], rad = R(i);
    if (rad <= 0 || (!cerrado && (i === 0 || i === n - 1)) || pasos < 1) { sale.push(p.slice()); continue; }
    const ua = [a[0] - p[0], a[1] - p[1]], ub = [b[0] - p[0], b[1] - p[1]], la = Math.hypot(...ua), lb = Math.hypot(...ub);
    if (la < 1e-7 || lb < 1e-7) { sale.push(p.slice()); continue; }
    const d = Math.min(rad, la * 0.48, lb * 0.48), A = [p[0] + ua[0] / la * d, p[1] + ua[1] / la * d], B = [p[0] + ub[0] / lb * d, p[1] + ub[1] / lb * d];
    for (let k = 0; k <= pasos; k++) { const t = k / pasos, s = 1 - t; sale.push([s * s * A[0] + 2 * s * t * p[0] + t * t * B[0], s * s * A[1] + 2 * s * t * p[1] + t * t * B[1]]); }
  }
  return sale;
}

/** Torneado cerrado. perfil: puntos [r, y] del contorno del sólido, en orden (r ≥ 0). Si no toca el eje, se cierra solo (un anillo). eje «y» o «x» */
export function torno(perfil, seg = 40, { eje = "y", grados = 30, arco = Math.PI * 2 } = {}) {
  const enEje = perfil[0][0] < 1e-6 && perfil[perfil.length - 1][0] < 1e-6, p = enEje ? perfil : [...perfil, perfil[0]];
  let area = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; area += a[0] * b[1] - b[0] * a[1]; }
  const q = area < 0 ? p.slice().reverse() : p;      // de abajo hacia arriba por fuera: así las caras miran hacia fuera
  const pos = [], idx = [], m = q.length, lleno = arco > 6.28;
  for (let s = 0; s <= seg; s++) { const a = (s % (lleno ? seg : 1e9)) / seg * arco, c = Math.cos(a), z = Math.sin(a); for (const [r, y] of q) pos.push(r * c, y, r * z); }
  for (let s = 0; s < seg; s++) for (let i = 0; i < m - 1; i++) { const a = s * m + i, b = a + 1, c = a + m, d = c + 1; idx.push(a, b, d, a, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const r = conOrillas(g, grados);
  // la coordenada del torneado (para las rayitas del cepillado): a lo largo del perfil
  const P = r.attributes.position, T = new Float32Array(P.count); for (let i = 0; i < P.count; i++) T[i] = P.getY(i) + Math.hypot(P.getX(i), P.getZ(i)); r.setAttribute("aTorno", new THREE.Float32BufferAttribute(T, 1));
  if (eje === "x") r.rotateZ(-Math.PI / 2), giraLiso(r, new THREE.Matrix4().makeRotationZ(-Math.PI / 2));
  return r;
}
function giraLiso(g, m) { g.attributes.aLiso?.applyNormalMatrix(new THREE.Matrix3().getNormalMatrix(m)); }
/** aplica una matriz a posición, normales y normal lisa */
export function mueve(g, m) { g = g.clone(); g.applyMatrix4(m); giraLiso(g, m); if (m.determinant() < 0) { const I = g.index.array; for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } } return g; }

/** Caja con orillas redondas */
export function caja(w, h, d, r = 0.0015, pasos = 3) {
  if (pasos < 1) return conOrillas(new THREE.BoxGeometry(w, h, d), 20);
  r = Math.min(r, w / 2 * 0.98, h / 2 * 0.98, d / 2 * 0.98);
  const s = pasos * 2 + 1, g = new THREE.BoxGeometry(1, 1, 1, s, s, s), P = g.attributes.position, v = new THREE.Vector3(), c = new THREE.Vector3(), mitad = [w / 2, h / 2, d / 2];
  for (let i = 0; i < P.count; i++) {
    v.fromBufferAttribute(P, i); const e = [];
    for (let k = 0; k < 3; k++) { const x = v.getComponent(k) * 2, j = Math.round((x + 1) / 2 * s), lado = j <= pasos ? -1 : 1, a = lado < 0 ? j / pasos : (s - j) / pasos; e.push(lado * mitad[k] * 1); c.setComponent(k, lado * (mitad[k] - r)); v.setComponent(k, lado * (1 - a)); }
    // esquina: del cubito de pasos a la esfera, repartido por ángulo
    const t = [v.x, v.y, v.z].map((x) => Math.tan(x * Math.PI / 4)), l = Math.hypot(...t) || 1, m = Math.max(...t.map(Math.abs));
    void e; const k = m > 1e-9 ? r / l : 0;
    P.setXYZ(i, c.x + t[0] * k, c.y + t[1] * k, c.z + t[2] * k);
  }
  return conOrillas(g, 50);
}

/** Placa: figura 2D [x, y] con grueso en z, con bisel. agujeros: listas de puntos */
export function placa(puntos, grueso, { bisel = 0.0006, pasos = 2, agujeros = [], grados = 38, curvas = 6 } = {}) {
  const f = new THREE.Shape(puntos.map(V2)); for (const a of agujeros) f.holes.push(new THREE.Path(a.map(V2)));
  const b = Math.min(bisel, grueso * 0.45), g = new THREE.ExtrudeGeometry(f, { depth: grueso - 2 * b, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: pasos, curveSegments: curvas });
  g.translate(0, 0, -(grueso - 2 * b) / 2); return conOrillas(g, grados);
}
export const circulo = (r, n = 24, cx = 0, cy = 0) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos(i / n * Math.PI * 2), cy + r * Math.sin(i / n * Math.PI * 2)]);

/** Engrane con dientes y rayos; eje z */
export function engrane(radio, dientes, grueso, { hondo = radio * 0.16, eje = radio * 0.16, rayos = 0, bisel = 0.0003 } = {}) {
  const p = [], n = dientes, r0 = radio - hondo;
  for (let i = 0; i < n; i++) for (const [t, r] of [[0.02, r0], [0.24, r0], [0.36, radio], [0.64, radio], [0.76, r0]]) { const a = (i + t) / n * Math.PI * 2; p.push([r * Math.cos(a), r * Math.sin(a)]); }
  const agujeros = [circulo(eje, 14)];
  if (rayos) { const ra = eje * 2.1, rb = r0 * 0.8, gr = 0.2; if (rb > ra * 1.15) for (let k = 0; k < rayos; k++) { const a0 = (k + gr / 2) / rayos * Math.PI * 2, a1 = (k + 1 - gr / 2) / rayos * Math.PI * 2, q = []; for (let j = 0; j <= 6; j++) { const a = a0 + (a1 - a0) * j / 6; q.push([rb * Math.cos(a), rb * Math.sin(a)]); } for (let j = 6; j >= 0; j--) { const a = a0 + (a1 - a0) * j / 6; q.push([ra * Math.cos(a), ra * Math.sin(a)]); } agujeros.push(q); } }
  return placa(p, grueso, { bisel, pasos: 1, agujeros, grados: 28 });
}

/** Tubo macizo a lo largo de puntos 3D (curva suave), con tapas */
export function tubo(puntos, radio, seg = 60, lados = 10, cerrado = false) {
  const c = new THREE.CatmullRomCurve3(puntos.map((p) => new THREE.Vector3(...p)), cerrado, "centripetal");
  const g = new THREE.TubeGeometry(c, seg, radio, lados, cerrado);
  if (cerrado) return conOrillas(g, 60);
  const P = Array.from(g.attributes.position.array), I = Array.from(g.index.array), pone = (k, alReves) => { const q = c.getPointAt(k), j = P.length / 3, b = k ? seg * (lados + 1) : 0; P.push(q.x, q.y, q.z); for (let i = 0; i < lados; i++) alReves ? I.push(j, b + i + 1, b + i) : I.push(j, b + i, b + i + 1); };
  pone(0, false); pone(1, true);
  const h = new THREE.BufferGeometry(); h.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); h.setIndex(I); return conOrillas(h, 60);
}
/** Resorte o bobina a lo largo de x: de x0 a x1 */
export const resorte = (radio, x0, x1, vueltas, alambre, porVuelta = 22, lados = 8) => tubo(Array.from({ length: Math.round(vueltas * 12) + 1 }, (_, i, a = i / Math.round(vueltas * 12)) => [x0 + (x1 - x0) * a, radio * Math.cos(a * vueltas * Math.PI * 2), radio * Math.sin(a * vueltas * Math.PI * 2)]), alambre, Math.round(vueltas * porVuelta), lados);
/** Espiral plana (cuerda de reloj), eje z */
export const espiral = (r0, r1, vueltas, alambre, seg = 160) => tubo(Array.from({ length: Math.round(vueltas * 14) + 1 }, (_, i, a = i / Math.round(vueltas * 14)) => [(r0 + (r1 - r0) * a) * Math.cos(a * vueltas * Math.PI * 2), (r0 + (r1 - r0) * a) * Math.sin(a * vueltas * Math.PI * 2), 0]), alambre, seg, 6);

/** Tornillo de cabeza redonda con ranura; mira hacia +z */
export function tornillo(r, detalle = 1) {
  const n = Math.max(10, Math.round(18 * detalle)), cab = torno([[0, 0], [r, 0], [r, r * 0.35], [r * 0.82, r * 0.62], [r * 0.4, r * 0.78], [0, r * 0.8]], n, { grados: 40 }); cab.rotateX(Math.PI / 2); cab.attributes.aLiso.applyNormalMatrix(new THREE.Matrix3().getNormalMatrix(new THREE.Matrix4().makeRotationX(Math.PI / 2)));
  const ran = caja(r * 1.5, r * 0.24, r * 0.3, r * 0.04, 1); ran.translate(0, 0, r * 0.7);
  return { cabeza: cab, ranura: ran };
}

/** Relieve de celdas sobre un cilindro: dibujo = renglones de texto, «#» sobresale. Se repite «veces» alrededor. Solo emite las caras que se ven */
export function relieve(dibujo, veces, R, y0, alto, sale, { hondo = 0.0004, eje = "y" } = {}) {
  const F = dibujo.length, C = dibujo[0].length, N = C * veces, hay = (f, c) => f >= 0 && f < F && dibujo[f][((c % C) + C) % C] === "#", P = [], I = [];
  const p = (c, f, r) => { const a = c / N * Math.PI * 2; return [r * Math.cos(a), y0 + alto * (1 - f / F), -r * Math.sin(a)]; }, r0 = R - hondo, r1 = R + sale;
  const cara = (a, b, c, d) => { const j = P.length / 3; P.push(...a, ...b, ...c, ...d); I.push(j, j + 1, j + 2, j, j + 2, j + 3); };
  for (let f = 0; f < F; f++) for (let c = 0; c < N; c++) if (hay(f, c)) {
    cara(p(c, f + 1, r1), p(c + 1, f + 1, r1), p(c + 1, f, r1), p(c, f, r1)); cara(p(c + 1, f + 1, r0), p(c, f + 1, r0), p(c, f, r0), p(c + 1, f, r0));
    if (!hay(f - 1, c)) cara(p(c, f, r1), p(c + 1, f, r1), p(c + 1, f, r0), p(c, f, r0)); if (!hay(f + 1, c)) cara(p(c, f + 1, r0), p(c + 1, f + 1, r0), p(c + 1, f + 1, r1), p(c, f + 1, r1));
    if (!hay(f, c - 1)) cara(p(c, f + 1, r0), p(c, f + 1, r1), p(c, f, r1), p(c, f, r0)); if (!hay(f, c + 1)) cara(p(c + 1, f + 1, r1), p(c + 1, f + 1, r0), p(c + 1, f, r0), p(c + 1, f, r1));
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); return conOrillas(g, 25);
}

/** Cuarzo: prisma de seis lados con punta, en su tamaño normal (radio 1, alto 1, de y 0 a 1). Todos los cristales usan ESTA forma con otra escala: así el
 * trazado de luz por dentro solo necesita sus 14 caras */
export function cuarzo() {
  const L = 6, h = 0.70, lados = [1, 0.94, 1.03, 0.97, 1.05, 0.93], planos = [], ang = (i) => (i + 0.5) / L * Math.PI * 2;
  // planos n·p = d
  for (let i = 0; i < L; i++) planos.push([Math.cos(ang(i)), 0, Math.sin(ang(i)), 0.866 * lados[i]]);
  const sube = [1, 0.92, 1.08, 0.96, 1.05, 0.9];
  for (let i = 0; i < L; i++) { const k = 0.32 * sube[i], n = new THREE.Vector3(Math.cos(ang(i)), 1 / 0.3 * 0.866 * k * 0.95, Math.sin(ang(i))).normalize(); planos.push([n.x, n.y, n.z, n.x * Math.cos(ang(i)) * 0.866 * lados[i] + n.z * Math.sin(ang(i)) * 0.866 * lados[i] + n.y * (h + 0.05 * ((i * 7) % 5 - 2) / 2)]); }
  planos.push([0, -1, 0, 0]); planos.push([0, 1, 0, 0.985]);
  return { geo: deCaras(planos), planos };
}
/** El sólido convexo que dejan estos planos (n·p ≤ d) */
export function deCaras(planos) {
  const P = [], I = [], v = new THREE.Vector3();
  planos.forEach(([a, b, c, d], k) => {
    const n = new THREE.Vector3(a, b, c), u = Math.abs(n.y) < 0.9 ? new THREE.Vector3(0, 1, 0).cross(n).normalize() : new THREE.Vector3(1, 0, 0).cross(n).normalize(), w = n.clone().cross(u), o = n.clone().multiplyScalar(d);
    let pol = [[-9, -9], [9, -9], [9, 9], [-9, 9]].map(([x, y]) => o.clone().addScaledVector(u, x).addScaledVector(w, y));
    planos.forEach(([e, f, g, h], j) => { if (j === k || !pol.length) return; const s = pol.map((q) => q.x * e + q.y * f + q.z * g - h), sale = []; for (let i = 0; i < pol.length; i++) { const z = (i + 1) % pol.length; if (s[i] <= 1e-9) sale.push(pol[i]); if ((s[i] <= 1e-9) !== (s[z] <= 1e-9)) sale.push(pol[i].clone().lerp(pol[z], s[i] / (s[i] - s[z]))); } pol = sale; });
    if (pol.length < 3) return; const j = P.length / 3; for (const q of pol) P.push(q.x, q.y, q.z); for (let i = 1; i < pol.length - 1; i++) I.push(j, j + i, j + i + 1);
  });
  void v; const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); return conOrillas(g, 3);
}
export function esfera(r, detalle = 24) { const g = new THREE.SphereGeometry(r, detalle, Math.round(detalle * 0.6)); return conOrillas(g, 80); }
export function toroide(R, r, seg = 48, lados = 10) { const g = new THREE.TorusGeometry(R, r, lados, seg); return conOrillas(g, 80); }

const EU = new THREE.Euler(), QU = new THREE.Quaternion();
/** matriz: posición, giro en grados, escala */
export const M4 = (pos = [0, 0, 0], giro = [0, 0, 0], esc = 1) => new THREE.Matrix4().compose(new THREE.Vector3(...pos), QU.setFromEuler(EU.set(giro[0] * Math.PI / 180, giro[1] * Math.PI / 180, giro[2] * Math.PI / 180, "YXZ")).clone(), Array.isArray(esc) ? new THREE.Vector3(...esc) : new THREE.Vector3(esc, esc, esc));

/** El modelo: nodos con nombre, y en cada nodo sus partes {geo, mat, corta, id}. Nada de three.Material aquí */
export class Modelo {
  constructor(nombre) { this.nombre = nombre; this.nodos = new Map(); this.id = 1; this.nodo("raiz"); }
  nodo(nombre, padre = null, pos = [0, 0, 0], giro = [0, 0, 0]) {
    const self = this, n = { nombre, padre: nombre === "raiz" ? null : padre || "raiz", pos, giro, partes: [],
      /** corta: se abre con el corte · capa: lo transparente, de adentro (1) hacia afuera (2, 3) · m: matriz o {pos, giro, esc} */
      pon(geo, mat, { m = null, pos: p, giro: g, esc, corta = false, capa = 0, tinta = 1, id, ...mas } = {}) {
        const M = m || (p || g || esc ? M4(p, g, esc) : null); if (M) geo = mueve(geo, M);
        const x = { geo, mat, corta, capa, tinta, id: id ?? self.id++, ...mas }; n.partes.push(x); return n;
      } };
    this.nodos.set(nombre, n); return n;
  }
  triangulos() { let t = 0; for (const n of this.nodos.values()) for (const p of n.partes) t += p.geo.index.count / 3; return Math.round(t); }
}
