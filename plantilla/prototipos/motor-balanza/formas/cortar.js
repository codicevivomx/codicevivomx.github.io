// Corte fijo de un sólido cerrado, con su cara rayada: sirve al motor de hoy sin tocarlo (kit/npr.js no sabe recortar).
// No es en vivo: rehace la geometría. El motor mejorado corta en la tarjeta gráfica, a cualquier altura y sin rehacer nada (motor/pintura.js).
import * as THREE from "three";

/** @returns {{ geo, tapa, rayas } | null} geo: lo que queda (n·p ≤ c) · tapa: la cara del corte · rayas: el rayado, un pelo encima */
export function cortar(geo, n, c, { paso = 0.0021, ancho = 0.00042, angulo = 45, alza = 0.00006 } = {}) {
  const P = geo.attributes.position, N = geo.attributes.normal, I = geo.index.array, v = [0, 1, 2].map(() => new THREE.Vector3()), m = [0, 1, 2].map(() => new THREE.Vector3());
  const pos = [], nor = [], seg = [], nn = n.clone().normalize();
  let toca = false;
  for (let t = 0; t < I.length; t += 3) {
    const s = [0, 1, 2].map((k) => { v[k].fromBufferAttribute(P, I[t + k]); m[k].fromBufferAttribute(N, I[t + k]); const x = v[k].dot(nn) - c; return Math.abs(x) < 1e-9 ? -1e-9 : x; });
    const pol = [], corte = [];
    for (let k = 0; k < 3; k++) { const j = (k + 1) % 3; if (s[k] <= 0) pol.push([v[k].clone(), m[k].clone()]); if ((s[k] <= 0) !== (s[j] <= 0)) { const f = s[k] / (s[k] - s[j]), q = [v[k].clone().lerp(v[j], f), m[k].clone().lerp(m[j], f).normalize()]; pol.push(q); corte.push([q[0], s[k] <= 0]); } }
    for (let k = 1; k < pol.length - 1; k++) for (const [a, b] of [pol[0], pol[k], pol[k + 1]]) { pos.push(a.x, a.y, a.z); nor.push(b.x, b.y, b.z); }
    if (corte.length === 2) { toca = true; const [a, b] = corte[0][1] ? [corte[0][0], corte[1][0]] : [corte[1][0], corte[0][0]]; seg.push([b, a]); }      // sentido: la tapa mira hacia +n
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(Array.from({ length: pos.length / 3 }, (_, i) => i));
  if (!toca) return { geo: g, tapa: null, rayas: null };
  // del 3D al plano
  const u = (Math.abs(nn.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0)).cross(nn).normalize(), w = nn.clone().cross(u), o = nn.clone().multiplyScalar(c);
  const S = seg.map(([a, b]) => [[a.dot(u), a.dot(w)], [b.dot(u), b.dot(w)]]).filter(([a, b]) => Math.hypot(a[0] - b[0], a[1] - b[1]) > 1e-8);
  const al = (x, y, z = 0) => o.clone().addScaledVector(u, x).addScaledVector(w, y).addScaledVector(nn, z);
  // lazos
  const k = (p) => `${Math.round(p[0] * 2e5)},${Math.round(p[1] * 2e5)}`, desde = new Map(); for (const s of S) { const q = k(s[0]); if (!desde.has(q)) desde.set(q, []); desde.get(q).push(s); }
  const lazos = [], ya = new Set();
  for (const s0 of S) { if (ya.has(s0)) continue; const L = []; let s = s0; while (s && !ya.has(s)) { ya.add(s); L.push(s[0]); s = (desde.get(k(s[1])) || []).find((x) => !ya.has(x)); } if (L.length > 2) lazos.push(L.map((p) => new THREE.Vector2(...p))); }
  const fuera = lazos.filter((L) => THREE.ShapeUtils.area(L) > 0), huecos = lazos.filter((L) => THREE.ShapeUtils.area(L) < 0), dentro = (p, L) => { let d = false; for (let i = 0, j = L.length - 1; i < L.length; j = i++) if ((L[i].y > p.y) !== (L[j].y > p.y) && p.x < (L[j].x - L[i].x) * (p.y - L[i].y) / (L[j].y - L[i].y) + L[i].x) d = !d; return d; };
  const tp = []; for (const F of fuera) { const H = huecos.filter((h) => dentro(h[0], F)), todo = [...F, ...H.flat()]; for (const [a, b, d] of THREE.ShapeUtils.triangulateShape(F, H)) for (const i of [a, b, d]) { const q = al(todo[i].x, todo[i].y); tp.push(q.x, q.y, q.z); } }
  const plano = (A) => { const x = new THREE.BufferGeometry(); x.setAttribute("position", new THREE.Float32BufferAttribute(A, 3)); x.setAttribute("normal", new THREE.Float32BufferAttribute(Array.from({ length: A.length }, (_, i) => nn.getComponent(i % 3)), 3)); x.setIndex(Array.from({ length: A.length / 3 }, (_, i) => i)); return x; };
  // rayado: rectas paralelas contra los segmentos, de dos en dos
  const an = angulo * Math.PI / 180, dx = Math.cos(an), dy = Math.sin(an), ra = []; let a0 = 1e9, a1 = -1e9; const G = S.map(([a, b]) => { const f = (p) => [p[0] * dx + p[1] * dy, -p[0] * dy + p[1] * dx], x = f(a), y = f(b); a0 = Math.min(a0, x[1], y[1]); a1 = Math.max(a1, x[1], y[1]); return [x, y]; });
  for (let q = Math.ceil(a0 / paso) * paso; q < a1; q += paso) { const X = []; for (const [a, b] of G) if ((a[1] > q) !== (b[1] > q)) X.push(a[0] + (b[0] - a[0]) * (q - a[1]) / (b[1] - a[1])); X.sort((p, r) => p - r); for (let i = 0; i + 1 < X.length; i += 2) { const e = (x, y) => al(x * dx - y * dy, x * dy + y * dx, alza), h = ancho / 2, A = e(X[i], q - h), B = e(X[i + 1], q - h), C = e(X[i + 1], q + h), D = e(X[i], q + h); for (const p of [A, B, C, A, C, D]) ra.push(p.x, p.y, p.z); } }
  return { geo: g, tapa: tp.length ? plano(tp) : null, rayas: ra.length ? plano(ra) : null };
}
