// Lo que cambia de forma o va en la mano cerca de la cabeza: los lentes con su correa, la banda y el cabello que se junta.
// Todo en el espacio del alumno. Mientras se mueve, cada punto se calcula aquí; al terminar queda la pieza de siempre, pegada a la cabeza.
import * as THREE from "three";
import { suave, limitar, mezcla } from "../../pagina/ritmo.js";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion(), lado = (l) => (l === "i" ? 1 : -1);

/** Lo mismo que computeVertexNormals de three, directo sobre los arreglos: cinco veces más rápido, y se hace en cada cuadro. */
export function normales(g) {
  const p = g.attributes.position.array, s = g.attributes.normal.array, ix = g.index.array; s.fill(0);
  for (let k = 0; k < ix.length; k += 3) {
    const a = 3 * ix[k], b = 3 * ix[k + 1], c = 3 * ix[k + 2], bx = p[b], by = p[b + 1], bz = p[b + 2], ux = p[c] - bx, uy = p[c + 1] - by, uz = p[c + 2] - bz, vx = p[a] - bx, vy = p[a + 1] - by, vz = p[a + 2] - bz, x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    s[a] += x; s[a + 1] += y; s[a + 2] += z; s[b] += x; s[b + 1] += y; s[b + 2] += z; s[c] += x; s[c + 1] += y; s[c + 2] += z;
  }
  for (let i = 0; i < s.length; i += 3) { const l = Math.sqrt(s[i] * s[i] + s[i + 1] * s[i + 1] + s[i + 2] * s[i + 2]) || 1; s[i] /= l; s[i + 1] /= l; s[i + 2] /= l; }
  g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
}
/** Los puntos de reposo, ya en números sueltos: leerlos del modelo comprimido cuesta en cada cuadro. */
export const enReposo = (P) => Float32Array.from({ length: P.count * 3 }, (_, i) => P.getComponent(Math.floor(i / 3), i % 3));

/** Una copia de la malla que se mueve punto por punto. mueve(i, x, y, z, sale) dice a dónde va cada uno. */
function libre(al, malla, material, mueve, sobra = null, P = malla.geometry.attributes.position) {
  const G = malla.geometry, n = P.count, g = new THREE.BufferGeometry(), sale = new Float32Array(n * 3), p = V();
  g.setAttribute("position", new THREE.BufferAttribute(sale, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute("color", G.attributes.color); if (G.attributes.uv) g.setAttribute("uv", G.attributes.uv); g.setAttribute("reposo", P); if (sobra) { const I = G.index, q = []; for (let k = 0; k < I.count; k += 3) { const a = I.getX(k), b = I.getX(k + 1), c = I.getX(k + 2); if (!sobra(a, b, c)) q.push(a, b, c); } g.setIndex(q); } else g.setIndex(G.index);
  const m = new THREE.Mesh(g, material); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; m.visible = false; m.userData.alumno = al; al.grupo.add(m);
  const R = enReposo(P); return { malla: m, P, n, cuadro() { for (let i = 0; i < n; i++) { mueve(i, R[3 * i], R[3 * i + 1], R[3 * i + 2], p); sale[3 * i] = p.x; sale[3 * i + 1] = p.y; sale[3 * i + 2] = p.z; } normales(g); } };
}
/** De la pose de reposo a donde está ese hueso ahora. */
export const conHueso = (al, h, p) => p.sub(al.reposo[h]).applyQuaternion(al.mundo[h]).add(al.donde[h]);

/** Un aro que se pone por atrás de la cabeza: el frente se apoya en «C» y lo demás gira alrededor de él.
 *  pos y giro: dónde va el frente · alza: cuánto está levantado lo de atrás · largo: cuánto se estira · junta: qué tan angosto cuelga · toma: lo que jala cada mano */
export function crearAro(al, malla, material, C, fondo, { e = 1, hasta = 0.136, crece = 1, ancla = null } = {}) {
  // el modelo es un disco macizo (adentro está la cabeza): suelta, solo queda la correa, con su orilla pareja
  const P0 = malla.geometry.attributes.position, P = new THREE.BufferAttribute(new Float32Array(P0.count * 3), 3), hondo = (x, y, z) => Math.hypot(x / 0.176, (y - 0.79) / 0.162, (z + 0.014) / 0.168) / e, dentro = new Uint8Array(P0.count), lisa = new Float32Array(P0.count * 3);
  for (let i = 0; i < P0.count; i++) { let x = P0.getX(i), y = P0.getY(i), z = P0.getZ(i); const f = hondo(x, y, z); if (z < hasta && f < 0.955) { dentro[i] = f < 0.93 ? 1 : 0; const b = ((y - 0.79) / 0.162 / e) ** 2, h = Math.hypot(x / 0.176, (z + 0.014) / 0.168) / e, k = Math.sqrt(Math.max(0, 0.955 ** 2 - b)) / Math.max(h, 0.02);      // 3: caería enfrente, sobre los cristales
      x *= k; z = -0.014 + (z + 0.014) * k; if (z > hasta) dentro[i] = 3; } lisa.set([x, y, z], 3 * i); if (ancla) { x = ancla.x + (x - ancla.x) * crece; y = ancla.y + (y - ancla.y) * crece; z = ancla.z + (z - ancla.z) * crece; } P.setXYZ(i, x, y, z); }
  const E = { pos: V(), giro: Q(), alza: 0, largo: 1, junta: 0, toma: { i: { k: 0, p: V(), a: V() }, d: { k: 0, p: V(), a: V() } } }, tira = { i: V(), d: V() }, w = V();
  function forma(x, y, z, s) { const d = Math.max(0, C.z - z), b = y - C.y, t = E.alza * suave(d / 0.05), l = d * E.largo, c = Math.cos(t), n = Math.sin(t); return s.set(x * (1 - E.junta * suave(d / fondo)), b * c + l * n, Math.max(0, z - C.z) - l * c + b * n).applyQuaternion(E.giro).add(E.pos); }
  function jala(x, y, z, s) { for (const l of ["i", "d"]) { const T = E.toma[l]; if (!T.k || x * lado(l) <= 0) continue; const f = Math.exp(-((x - T.p.x) ** 2 + (y - T.p.y) ** 2 + (z - T.p.z) ** 2) / 0.004) * T.k; if (f > 0.01) s.addScaledVector(tira[l], f); } return s; }
  const L = libre(al, malla, material, (i, x, y, z, s) => jala(x, y, z, forma(x, y, z, s)), (a, b, c) => { const n = dentro[a] + dentro[b] + dentro[c], medio = (e, i, j) => (lisa[3 * i + e] + lisa[3 * j + e]) / 2, cruza = (i, j) => { const x = medio(0, i, j), y = medio(1, i, j), z = medio(2, i, j); return (z < hasta && hondo(x, y, z) < 0.90) || (!ancla && z > 0 && Math.hypot(Math.abs(x) - 0.053, y - 0.752) < 0.040); }; return n >= 3 || cruza(a, b) || cruza(b, c) || cruza(c, a); }, P);      // lo que cruza la orilla se pliega contra ella; lo que cruzaría el aro o el hueco de un cristal, se quita
  return { ...L, E, C, forma, punto: (x, y, z, s = V()) => forma(x, y, z, s),
    enCabeza(k = 1, corre = null) { w.copy(C); if (corre) w.add(corre); conHueso(al, "cabeza", w); if (k >= 1) { E.pos.copy(w); E.giro.copy(al.mundo.cabeza); } else { E.pos.lerp(w, k); E.giro.slerp(al.mundo.cabeza, k); } },
    cuadro() { for (const l of ["i", "d"]) { const T = E.toma[l]; if (T.k) tira[l].copy(T.a).sub(forma(T.p.x, T.p.y, T.p.z, w)).clampLength(0, 0.03); } L.cuadro(); } };
}

/** Los dos cristales de los lentes, para cuando todavía no están en la cara. */
export function crearCristal() {
  const g = new THREE.BufferGeometry(), p = [], ix = []; for (const s of [1, -1]) { const o = p.length / 3; p.push(s * 0.053, 0.752, 0.150 - 1.7 * 0.053 ** 2); for (let i = 0; i < 28; i++) { const a = i / 28 * 2 * Math.PI, x = s * 0.053 + 0.049 * Math.cos(a); p.push(x, 0.752 + 0.049 * Math.sin(a), 0.150 - 1.7 * x * x); ix.push(o, o + 1 + i, o + 1 + (i + 1) % 28); } }
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: "#cfeeff", transparent: true, opacity: 0.22, roughness: 0.06, metalness: 0, side: THREE.DoubleSide, depthWrite: false })); m.visible = false; m.frustumCulled = false; return m;
}

// ---------------------------------------------------------------- el cabello largo
const CEN = V(0, 0.79, -0.014), RAD = V(0.180, 0.168, 0.172), S0 = 0.36;
/** cual: "chongo" (se junta arriba y se enrolla) o "trenza" (se junta de lado, se trenza al frente y se avienta a la espalda) */
export function crearMelena(al, suelta, atada, material, cual) {
  const chongo = cual === "chongo", FIN = chongo ? 0.478 : 0.415, LARGO = chongo ? 0.21 : 0.345, E = { junta: 0, frente: 0, vuelta: 0, trenza: 0, encoge: 0, sube: 0 };
  const K = V(), a = V(), b = V(), c = V(), T = V(), O = V(), N = V(), d0 = V(), dK = V(), w = V(), VUELTAS = 2 * Math.PI * 1.5, RHO = 0.037;
  /** El chongo: su nudo va por la cabeza, de atrás (sube 0) hasta arriba (sube 1). n: hacia afuera; e2: el otro lado de la vuelta */
  const n = V(), e2 = V(), nudoCh = (sale) => { const al0 = mezcla(1.50, 0.117, E.sube), r = mezcla(1.0, 0.9, E.sube); n.set(0, Math.cos(al0), -Math.sin(al0)); e2.set(0, Math.sin(al0), Math.cos(al0)); return sale.set(0, CEN.y + n.y * RAD.y * r, CEN.z + n.z * RAD.z * r); };
  const nudo = (sale) => (chongo ? nudoCh(sale) : sale.set(0.105 * E.frente, 0.712 - 0.02 * E.frente, mezcla(-0.152, -0.075, E.frente)));
  /** Por dónde va la cola: u de 0 (el nudo) a 1 (la punta). */
  function cola(u, s) {
    if (chongo) { const v = E.vuelta, e = Math.min(u, v), an = Math.PI + VUELTAS * e, r = RHO * (1 - 0.35 * E.encoge) + 0.004 * e; nudo(s); s.x += r * Math.sin(an); s.addScaledVector(e2, r * Math.cos(an)).addScaledVector(n, 0.010 + 0.034 * e); const q = (u - e) * LARGO; if (q > 0) { const m = Math.min(q, 0.065), k = q - m, cs = Math.cos(an), sn = -Math.sin(an); s.x += cs * (m + k * 0.40); s.addScaledVector(e2, 0.3 * sn * (m + k * 0.40)).addScaledVector(n, 0.12 * m + 0.10 * k); s.y -= m * 0.55 + k * 0.85; } return s; }
    // atrás cae derecha; al frente da la vuelta por el cuello y baja sobre el pecho. Al pasar, va por el aire: nunca atraviesa el cuerpo
    const f = E.frente, k0 = mezcla(Math.PI, 2.19, f), an = mezcla(Math.PI, mezcla(k0, 0.62, suave(u / 0.55)), f), sube = Math.sin(Math.PI * f), r = mezcla(0.142 + 0.036 * suave(u * 2.4), mezcla(0.128, 0.148, suave(u / 0.5)), f) + 0.10 * sube * u, y = mezcla(0.712 - LARGO * u, 0.692 - 0.09 * suave(u / 0.5) - 0.20 * Math.max(0, u - 0.35) * 1.15, f) + 0.17 * sube * u;
    return s.set(Math.sin(an) * r, y, Math.cos(an) * r - 0.010);
  }
  /** El marco de la cola en u: hacia un lado (N) y hacia afuera (O). */
  function marco(u, centro) { cola(u, centro); cola(Math.min(1, u + 0.03), a); cola(Math.max(0, u - 0.03), b); T.copy(a).sub(b).normalize(); if (chongo) O.copy(n); else O.set(centro.x, 0, centro.z + 0.010); if (O.lengthSq() < 1e-8) O.set(0, 0, 1); O.normalize(); N.crossVectors(T, O).normalize(); O.crossVectors(N, T).normalize(); }
  const pone = (u, s) => { const k = suave(u / 0.4) * E.frente; w.copy(s); conHueso(al, "cabeza", s); if (k > 0) s.lerp(conHueso(al, "pecho", w), k); return s; };
  const P = suelta.geometry.attributes.position, N0 = P.count, dato = new Float32Array(N0 * 3), zMed = (y) => mezcla(-0.10, -0.178, suave((0.92 - y) / 0.14));
  for (let i = 0; i < N0; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), fr = z > -0.07 && Math.abs(x) > 0.09; const cx = limitar(x / 0.20, -1, 1) * 0.92, cz = fr ? limitar((z - 0.03) / 0.10, -1, 1) * 0.5 : limitar((z - zMed(y)) / 0.05, -1, 1), l = Math.hypot(cx, cz); dato.set([limitar((0.885 - y) / (0.885 - FIN)), cx / Math.max(1, l), cz / Math.max(1, l)], 3 * i); }
  const S = libre(al, suelta, material, (i, x, y, z, sale) => {
    const s = dato[3 * i], cx = dato[3 * i + 1], cz = dato[3 * i + 2], j = suave(E.junta * 1.25 - 0.25 * s); if (j <= 0) return conHueso(al, "cabeza", sale.set(x, y, z));
    // pegado a la cabeza, de su raíz al nudo
    d0.set((x - CEN.x) / RAD.x, (y - CEN.y) / RAD.y, (z - CEN.z) / RAD.z); const r0 = d0.length() || 1; d0.divideScalar(r0); nudo(K); dK.set((K.x - CEN.x) / RAD.x, (K.y - CEN.y) / RAD.y, (K.z - CEN.z) / RAD.z).normalize(); const f = suave(limitar(s / S0)); c.lerpVectors(d0, dK, f); if (c.lengthSq() < 0.02) c.y += 0.2; c.normalize(); const alto = mezcla(Math.min(r0, 1.12), 0.985 + 0.045 * (0.5 + 0.5 * cz), Math.min(1, s * 5)); sale.set(CEN.x + c.x * RAD.x * alto, CEN.y + c.y * RAD.y * alto, CEN.z + c.z * RAD.z * alto);
    const u0 = limitar((s - S0) / (1 - S0)), u = u0 < 0.5 ? u0 * 1.86 : 0.93 + (u0 - 0.5) * 0.14, q = suave(      // las puntas de los mechones, juntas al final: si no, la cola acaba en hilitos
      (s - S0 + 0.05) / 0.10); if (q > 0) { marco(u, c); const dentro = chongo ? 1 - 0.3 * E.encoge : 1 - 0.55 * suave((E.trenza * 1.15 - u) / 0.12), r = (chongo ? 0.026 * (1 - 0.45 * u ** 2) : 0.034 * (1 - 0.62 * u ** 3)) * dentro; c.addScaledVector(N, cx * r).addScaledVector(O, cz * r); sale.lerp(c, q); }
    pone(u, sale); if (j < 1) {      // rodea la cabeza por fuera y siempre por su lado: en línea recta, los mechones de enfrente cruzaban la quijada
      conHueso(al, "cabeza", c.set(x, y, z)); conHueso(al, "cabeza", w.set(0, y, 0)); const x0 = c.x - w.x, z0 = c.z - w.z, x1 = sale.x - w.x, z1 = sale.z - w.z, a0 = Math.atan2(x0, z0), g0 = Math.atan2(x1, z1) - a0, g1 = Math.atan2(Math.sin(g0), Math.cos(g0)), giro = x < 0 && g1 > 1.25 ? g1 - 2 * Math.PI : x >= 0 && g1 < -1.9 ? g1 + 2 * Math.PI : g1, an = a0 + giro * j, r = mezcla(Math.hypot(x0, z0), Math.hypot(x1, z1), j) + 0.04 * Math.sin(Math.PI * j) * Math.min(1, Math.abs(giro));
      const k = suave((s - 0.08) / 0.2); sale.lerp(c, 1 - j); sale.x = mezcla(sale.x, w.x + Math.sin(an) * r, k); sale.z = mezcla(sale.z, w.z + Math.cos(an) * r, k); } return sale;
  });
  // la trenza ya hecha se destapa de arriba a abajo, sobre la misma cola
  const A = chongo ? libre(al, atada, material, (i, x, y, z, sale) => { nudo(sale); const g = mezcla(0.55, 1, E.encoge), b = (z + 0.032) * g; sale.x += x * g; sale.addScaledVector(n, (y - 0.940) * g).addScaledVector(e2, b); conHueso(al, "cabeza", sale); }) : libre(al, atada, material, (i, x, y, z, sale) => { const u = limitar((0.727 - y) / 0.345), eje = -0.152 - 0.036 * suave(u * 2.4), ya = suave((E.trenza * 1.15 - u) / 0.12); marco(u, sale); const e = ya * (1 + 0.12 * Math.sin(Math.PI * ya)); sale.addScaledVector(N, x * e).addScaledVector(O, (eje - z) * e); sale.addScaledVector(T, ((0.727 - y) - u * 0.345) * ya); pone(u, sale); });
  return { E, S, A, cola: (u, s = V()) => { cola(u, s); return pone(u, s); }, nudo: (s = V(), x = 0, arriba = 0, afuera = 0) => { nudo(s); s.x += x; if (chongo) s.addScaledVector(e2, arriba).addScaledVector(n, afuera); return conHueso(al, "cabeza", s); }, eje: (s) => { nudo(a); return s.copy(chongo ? n : T).applyQuaternion(al.mundo.cabeza); }, cuadro() { S.cuadro(); if (A?.malla.visible) A.cuadro(); } };
}
/** La liga: un aro de tela que empieza en la muñeca. */
export function crearLiga(color) { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.2, 10, 30).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color, roughness: 0.75 })); m.castShadow = true; m.visible = false; m.frustumCulled = false; return m; }
