// La bata como prenda: cuelga del gancho, se lleva en la mano, le entra un brazo y luego el otro, y al final queda en el cuerpo.
// Cada punto de la tela sabe en qué parte está (espalda, frente izquierdo, frente derecho o manga) y aquí se decide a dónde va. Todo en el espacio del alumno.
// Una manga se pone como en la vida: su boca entra por la mano y corre por el brazo hasta el hombro («d» es cuánto le falta).
import * as THREE from "three";
import { suave, limitar, mezcla } from "../../pagina/ritmo.js";
import { normales, enReposo } from "./suelto.js";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion();
const HOMBRO = V(0.094, 0.562, -0.004), DB = V(0.5, -0.866, 0).normalize(), DA = V(0.36, -0.9, 0.24).normalize(), L1 = 0.132, L2 = 0.126, CODO = HOMBRO.clone().addScaledVector(DB, L1);
export const NUCA = V(0, 0.628, -0.052), DEDOS = 0.085, LARGO = L1 + L2 + DEDOS;
/** Los dos frentes se encuentran cuando se abrocha: lo mismo aquí que en la tarjeta de video (CIERRA). */
const ventana = (y) => suave((y - 0.32) / 0.045) * suave((0.55 - y) / 0.05);
export const CIERRA = "{ float cw = uCierra * smoothstep(.0, .04, position.z) * smoothstep(.11, .02, abs(position.x)) * smoothstep(.32, .365, position.y) * smoothstep(.55, .50, position.y); transformed.x -= sign(position.x) * .0215 * cw; transformed.z += (position.x > 0. ? .0045 : 0.) * cw * smoothstep(.05, .02, abs(position.x)); }";

/** En la silla la bata se sienta con él: atrás descansa en el asiento y a los lados no se mete en las ruedas. */
export const ASIENTO = "if (uAsiento > 0.) { transformed.y = max(transformed.y, uAsiento + (transformed.y - uAsiento) * .07); float ax = abs(transformed.x), k = smoothstep(.44, .36, transformed.y); transformed.x = sign(transformed.x) * mix(ax, min(ax, .118 + (ax - .118) * .22), k * step(.118, ax)); }";
function sienta(p, y0, k = 1) { p.y = mezcla(p.y, Math.max(p.y, y0 + (p.y - y0) * 0.07), k); const ax = Math.abs(p.x); if (ax > 0.118) p.x = Math.sign(p.x) * mezcla(ax, 0.118 + (ax - 0.118) * 0.22, k * suave((0.44 - p.y) / 0.08)); if (k < 1 && p.z < -0.112) p.z = mezcla(p.z, -0.112 + (p.z + 0.112) * 0.1, k * suave((0.52 - p.y) / 0.06)); return p; }

export function crearBata(al, malla, material) {
  const G = malla.geometry, P = G.attributes.position, K = G.attributes.color, J = G.attributes.skinIndex, W = G.attributes.skinWeight, n = P.count, g = new THREE.BufferGeometry(), sale = new Float32Array(n * 3);
  g.setAttribute("position", new THREE.BufferAttribute(sale, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute("color", K); if (G.attributes.uv) g.setAttribute("uv", G.attributes.uv); g.setAttribute("reposo", P); g.setIndex(G.index);
  // las normales van en Float32: en los 8 bits del modelo, al recalcularlas se redondean a cero y la tela sale gris
  const m = new THREE.Mesh(g, material); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; m.visible = false; m.userData.alumno = al; al.grupo.add(m);
  const huesos = malla.skeleton.bones.map((b) => b.name), R = enReposo(P);
  // cada punto, una vez: ¿manga o cuerpo?, por dónde va del brazo y en qué ángulo alrededor
  const manga = new Int8Array(n), dato = new Float32Array(n * 3), a = V(), b = V(), marcos = [DB, DA].map((e) => { const x = V().crossVectors(e, V(0, 0, 1)).normalize(); return [x, V().crossVectors(e, x)]; });
  function mide(x, y, z, esManga) { if (!esManga) return [Math.atan2(x, -(z - 0.002)), Math.hypot(x, z - 0.002), y]; a.set(Math.abs(x), y, z); const alto = b.copy(a).sub(CODO).dot(V().addVectors(DB, DA)) < 0, e = alto ? DB : DA, o = alto ? HOMBRO : CODO, t = a.sub(o).dot(e), [p, q] = marcos[alto ? 0 : 1]; a.addScaledVector(e, -t); return [alto ? t : t + L1, a.dot(p), a.dot(q)]; }
  for (let i = 0; i < n; i++) { const x = P.getX(i), es = Math.round(K.getZ(i) * 255 / 16) === 4; manga[i] = es ? (x > 0 ? 1 : -1) : 0; dato.set(mide(x, P.getY(i), P.getZ(i), es), 3 * i); }

  /** Cómo está ahora. pos y giro: dónde va la nuca de la bata mientras no está en el cuerpo · junta: qué tan recogida cuelga · abre: qué tan abiertos van los frentes · puesta y d: por lado · recarga: en la silla, cuánto va ya entre la espalda y el respaldo · baja: cuánto se le resbala el lado izquierdo por la espalda antes de meter ese brazo · toma: por mano, el punto de la tela que agarra (p, en reposo) y dónde están los dedos (a) · fin: 1 ya es la del cuerpo */
  const E = { pos: V(), giro: Q(), junta: 1, ancho: 1, abre: { i: 0, d: 0 }, puesta: { i: 0, d: 0 }, d: { i: 9, d: 9 }, entra: { i: 0, d: 0 }, cierra: 0, fin: 0, asiento: 0, recarga: 0, baja: 0, mece: V(), cola: V(), toma: { i: { k: 0, p: V(), a: V() }, d: { k: 0, p: V(), a: V() } } };
  const hueco = { i: V(), d: V() }, jala = { i: V(), d: V() }, tira = { i: V(), d: V() }, q1 = Q(), q2 = Q(), r = V(), s = V(), u = V(), w = V(), brazos = { i: {}, d: {} };
  const lado = (l) => (l === "i" ? 1 : -1);
  /** El brazo como un camino: a tantos centímetros del hombro, ¿qué punto es y hacia dónde queda «alrededor»? Más allá de la mano la manga cuelga. */
  function camino(l, t, ca, cb, sale) {
    const B = brazos[l], S = lado(l); let k; if (t <= L1 + 0.04) k = suave((t - L1 + 0.04) / 0.08); else k = 1;
    if (t <= L1) sale.lerpVectors(B.h, B.c, t / L1); else if (t <= L1 + L2) sale.lerpVectors(B.c, B.m, (t - L1) / L2); else { const x = t - L1 - L2; if (x <= DEDOS) sale.copy(B.m).addScaledVector(B.y, x); else { const c = x - DEDOS, f = suave(c / 0.05); sale.copy(B.m).addScaledVector(B.y, DEDOS + c * (1 - f) * 0.7); sale.y -= c * mezcla(0.2, 0.94, f); sale.addScaledVector(E.mece, c * 1.6); } }
    const vacia = suave((t - L1 - L2 - 0.03) / 0.07), e = 1 - 0.42 * vacia; r.copy(marcos[0][0]).multiplyScalar(ca).addScaledVector(marcos[0][1], cb); r.x *= S; s.copy(marcos[1][0]).multiplyScalar(ca).addScaledVector(marcos[1][1], cb); s.x *= S;
    r.lerp(s, k).applyQuaternion(k <= 0 ? B.qb : k >= 1 ? B.qa : q2.slerpQuaternions(B.qb, B.qa, k)); const largo = Math.hypot(ca, cb); if (r.lengthSq() > 1e-9) r.setLength(largo * e); return sale.add(r);
  }
  /** Un punto del cuerpo de la bata, antes de jalar las mangas. (an, ra, y): ángulo desde la espalda, radio y altura en reposo. */
  function libre(an, ra, y, x0, sale) {
    const z = an > 0 ? E.abre.i : E.abre.d, bajo = limitar((0.62 - y) / 0.4), ex = Math.max(0, Math.abs(an) - 0.8), an2 = an - Math.sign(an) * 0.62 * z * ex * ex / (ex + 0.35), ra2 = ra * (1 + 0.42 * z * suave((Math.abs(an) - 0.9) / 1.2) * (0.5 + 0.5 * bajo));
    let px = Math.sin(an2) * ra2, pz = -Math.cos(an2) * ra2; const j = E.junta; if (j > 0) { const pliegue = 0.012 * j * bajo * Math.sin(an * 7 + y * 6); px = px * (1 - 0.52 * j * (0.35 + 0.65 * bajo)) + Math.sin(an) * pliegue; pz = pz * (1 - 0.50 * j) - Math.cos(an) * pliegue; }
    sale.set(px, y, pz + 0.002).sub(NUCA); const c = Math.max(0, -sale.y); sale.x += E.mece.x * c * (0.6 + c); sale.z += E.mece.z * c * (0.6 + c); sale.y += (E.mece.x ** 2 + E.mece.z ** 2) * c * 0.3; sale.applyQuaternion(E.giro).add(E.pos); if (E.baja) { const f = E.baja * suave((x0 + 0.03) / 0.12); sale.x += 0.012 * f; sale.y -= 0.10 * f; sale.z -= 0.05 * f; } if (E.asiento && E.recarga) sienta(sale, E.asiento, E.recarga * 0.999); return sale;
  }
  /** Lo mismo que hace la tarjeta de video con el esqueleto. */
  function puesta(i, x, y, z, sale) {
    const cw = E.cierra * suave(z / 0.04) * suave((0.11 - Math.abs(x)) / 0.09) * ventana(y); if (cw > 0) { z += (x > 0 ? 0.0045 : 0) * cw * suave((0.05 - Math.abs(x)) / 0.03); x -= Math.sign(x) * 0.0215 * cw; } sale.set(0, 0, 0); let total = 0;
    for (let k = 0; k < 4; k++) { const p = i < 0 ? (k ? 0 : 1) : W.getComponent(i, k); if (!p) continue; const h = i < 0 ? "pecho" : huesos[J.getComponent(i, k)]; w.set(x, y, z).sub(al.reposo[h]).applyQuaternion(al.mundo[h]).add(al.donde[h]); sale.addScaledVector(w, p); total += p; }
    if (total) sale.multiplyScalar(1 / total); const c = limitar((0.56 - y) / 0.36); sale.addScaledVector(E.cola, c * c); return E.asiento && i >= 0 && !manga[i] ? sienta(sale, E.asiento) : sale;
  }
  function cuerpo(i, x, y, z, an, ra, sale, jalon = true, toma = true) {
    const k = mezcla(E.puesta.d, E.puesta.i, suave((x + 0.07) / 0.14)); if (k < 1) libre(an, ra, y, x, sale); if (k > 0) { puesta(i, x, y, z, u); const o = x > 0 ? E.abre.i : E.abre.d; if (o > 0) { libre0(an, ra, y, x, o); u.add(b); } if (k < 1) sale.lerp(u, k); else sale.copy(u); }
    if (jalon) for (const l of ["i", "d"]) { if (!E.entra[l]) continue; const dx = x - lado(l) * HOMBRO.x, dy = y - HOMBRO.y, dz = z - HOMBRO.z, d2 = dx * dx + dy * dy + dz * dz; if (d2 < 0.0253) sale.addScaledVector(jala[l], Math.exp(-d2 / 0.0055)); }      // más lejos jala menos del 1 %
    // la tela no entra al cuerpo: se recarga en él
    if (k < 1 && jalon) { const c = al.donde.pecho, h = al.donde.raiz, t = limitar((sale.y - h.y) / Math.max(0.05, c.y - h.y)), cx = mezcla(h.x, c.x, t), cz = mezcla(h.z, c.z, t); s.set(sale.x - cx, 0, sale.z - cz).applyQuaternion(q1); const arriba = sale.y - al.donde["clavicula_i"].y, A = arriba > 0 ? 0.105 * Math.max(0.35, 1 - arriba / 0.09) : 0.112, B2 = arriba > 0 ? 0.085 * Math.max(0.45, 1 - arriba / 0.11) : 0.095, f0 = Math.hypot(s.x / A, s.z / B2); r.set(E.pos.x - c.x, 0, E.pos.z - c.z).applyQuaternion(q1); const lr = Math.hypot(r.x, r.z) || 1, fz = Math.max(0, 0.7 - f0) * 0.09; s.x += r.x / lr * fz; s.z += r.z / lr * fz; const f = Math.hypot(s.x / A, s.z / B2); if (sale.y > 0.06 && f < 1.12 && arriba < 0.07) { s.multiplyScalar(1.12 / Math.max(f, 0.15)); s.y = 0; s.applyQuaternion(al.mundo.pecho); sale.x = mezcla(cx + s.x, sale.x, k); sale.z = mezcla(cz + s.z, sale.z, k); } if (sale.y < 0.012) sale.y = 0.012; }
    // lo que agarran los dedos se va con ellos, y la tela de alrededor un poco
    if (toma) for (const l of ["i", "d"]) { const T = E.toma[l]; if (!T.k || x * lado(l) < 0) continue; const f = suave((x * lado(l)) / 0.010) * Math.exp(-((x - T.p.x) ** 2 + (y - T.p.y) ** 2 + (z - T.p.z) ** 2) / 0.0016); if (f > 0.01) sale.addScaledVector(tira[l], f * T.k); }
    return sale;
  }
  // lo abierto, cuando ya está puesta: cuánto se separa ese frente del cuerpo
  function libre0(an, ra, y, x, o) { const bajo = limitar((0.62 - y) / 0.4), f = suave((Math.abs(an) - 1.1) / 1.2), an2 = an * (1 - 0.42 * o * f), ra2 = ra * (1 + 0.40 * o * f * (0.4 + 0.6 * bajo)); b.set(Math.sin(an2) * ra2 - Math.sin(an) * ra, 0, -Math.cos(an2) * ra2 + Math.cos(an) * ra).applyQuaternion(al.mundo.pecho); return b; }
  function prepara() {
    q1.copy(al.mundo.pecho).invert();
    for (const l of ["i", "d"]) { const B = brazos[l], S = lado(l); B.h = al.donde["brazo_" + l]; B.c = al.donde["antebrazo_" + l]; B.m = al.donde["mano_" + l]; B.qb = al.mundo["brazo_" + l]; B.qa = al.mundo["antebrazo_" + l]; B.y = (B.y || V()).copy(al.lados[l].da).applyQuaternion(al.mundo["mano_" + l]);
      const H = [S * HOMBRO.x, HOMBRO.y, HOMBRO.z]; cuerpo(-1, ...H, Math.atan2(H[0], -(H[2] - 0.002)), Math.hypot(H[0], H[2] - 0.002), hueco[l], false); if (E.entra[l]) { camino(l, E.d[l], 0, 0, w); jala[l].copy(w).sub(hueco[l]).multiplyScalar(E.entra[l]); if (E.puesta[l] >= 1 && E.d[l] <= 0) jala[l].set(0, 0, 0); } }
    for (const l of ["i", "d"]) { const T = E.toma[l]; if (T.k) { punto0(T.p.x, T.p.y, T.p.z, w); tira[l].copy(T.a).sub(w).clampLength(0, 0.05); } }
  }
  const punto0 = (x, y, z, fuera, toma = false) => cuerpo(-1, x, y, z, Math.atan2(x, -(z - 0.002)), Math.hypot(x, z - 0.002), fuera, true, toma);
  /** Dónde está ahora un punto de la bata que en reposo está en (x, y, z). Con esto las manos saben a dónde ir; con «toma», ya con lo que jalan los dedos. */
  function punto(x, y, z, fuera = V(), toma = false) { prepara(); return punto0(x, y, z, fuera, toma); }
  function cuadro() {
    prepara(); const p = V(), f = E.fin;
    for (let i = 0; i < n; i++) {
      const x = R[3 * i], y = R[3 * i + 1], z = R[3 * i + 2], S = manga[i]; if (f < 1) {
        if (S) { const l = S > 0 ? "i" : "d", t = dato[3 * i], ca = dato[3 * i + 1], cb = dato[3 * i + 2];
          if (E.entra[l] >= 1) camino(l, t + Math.max(0, E.d[l]), ca, cb, p);
          else { p.copy(hueco[l]); const c = Math.max(0, t), an = Math.atan2(cb, ca), ra = Math.hypot(ca, cb) * 0.62; s.set(S * Math.cos(an) * ra * 0.8, 0, Math.sin(an) * ra).applyQuaternion(E.giro); p.add(s); p.y -= c * 0.97 - Math.min(0, t); p.x += E.mece.x * c * (0.5 + 2.2 * c); p.z += E.mece.z * c * (0.5 + 2.2 * c); s.set(S * 0.012 * suave(c / 0.1), 0, 0).applyQuaternion(E.giro); p.add(s); if (E.asiento && E.recarga) sienta(p, E.asiento, E.recarga * 0.999); if (E.entra[l]) p.lerp(camino(l, t + Math.max(0, E.d[l]), ca, cb, a), E.entra[l]); } }
        else { cuerpo(i, x, y, z, dato[3 * i], dato[3 * i + 1], p); if (E.asiento && E.recarga) sienta(p, E.asiento, E.recarga * 0.999); }      // lo que jalan las mangas y las manos tampoco se sale por la rueda
      }
      if (f > 0) { puesta(i, x, y, z, a); if (f < 1) p.lerp(a, f); else p.copy(a); }
      sale[3 * i] = p.x; sale[3 * i + 1] = p.y; sale[3 * i + 2] = p.z;
    }
    normales(g);
  }
  return { malla: m, E, cuadro, punto, prepara, hueco, HOMBRO };
}
