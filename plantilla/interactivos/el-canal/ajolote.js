// El ajolote de El canal (Ambystoma mexicanum), hecho por código: 24 cm, 13.3 de cuerpo y 10.8 de cola [PACE 2018, p. 38]; café
// oscuro con manchas, no rosa [PACE]. Una sola malla; se mueve en el sombreador: ondea la cola, late la garganta, levanta la
// cabeza (uAlza), la voltea hacia quien lo mira (uGira), da un paso (uPaso) y abre las branquias (uAbre). uLodo es cuánto lodo
// trae encima. No parpadea: no tiene párpados que se muevan. Mira hacia +x; el lodo donde se apoya está en z = PISO.
// Es igual en todas las calidades: lo que se quita en ligera es lo de alrededor.
import * as THREE from "three";
import { COMUN, LOMO as CURVA } from "./sombras.js";

const mezcla = (a, b, k) => a + (b - a) * k, suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** altura del lodo bajo su panza, en su propia medida: se hunde un poco porque pesa */
export const PISO = 0.34;
/** dónde van sus ojos: distancia desde la nariz, a los lados y altura */
const OJO = { s: 1.72, y: 1.32, z: 1.80 };
/** valores entre puntos conocidos, con curva suave que no se pasa ni hace escalones (cúbica monótona) @param {number[][]} t @param {number} k */
const curva = (t, k) => { const n = t.length, d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((t[i + 1][k] - t[i][k]) / (t[i + 1][0] - t[i][0])); for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]));
  return (x) => { let i = 0; while (i < n - 2 && x > t[i + 1][0]) i++; const h = t[i + 1][0] - t[i][0], q = Math.min(1, Math.max(0, (x - t[i][0]) / h)), q2 = q * q, q3 = q2 * q; return (2 * q3 - 3 * q2 + 1) * t[i][k] + (q3 - 2 * q2 + q) * h * m[i] + (3 * q2 - 2 * q3) * t[i + 1][k] + (q3 - q2) * h * m[i + 1]; }; };
// de la nariz a la cola: distancia, medio ancho, altura del lomo y altura de la panza. Con las medidas de [PACE, p. 38]: cabeza de
// 4.3 de largo y 3.8 de ancho; cola de 2.6 de alto
const CUERPO = [[0, 0.004, 1.01, 1.00], [0.03, 0.42, 1.26, 0.78], [0.10, 0.74, 1.43, 0.66], [0.25, 1.05, 1.58, 0.54], [0.55, 1.33, 1.74, 0.45], [1.05, 1.52, 1.92, 0.39], [1.75, 1.66, 2.12, 0.35], [2.6, 1.82, 2.32, 0.33], [3.3, 1.89, 2.42, 0.32], [4, 1.62, 2.32, 0.33], [4.7, 1.26, 2.16, 0.33], [5.5, 1.24, 2.20, 0.30], [6.8, 1.42, 2.44, 0.26], [9.5, 1.58, 2.60, 0.22], [12, 1.38, 2.48, 0.25], [13.3, 1.00, 2.46, 0.30], [15.5, 0.62, 2.78, 0.36], [18.2, 0.38, 2.94, 0.38], [21, 0.21, 2.52, 0.52], [23, 0.10, 1.78, 0.82], [24, 0.02, 1.25, 1.20]];
const ANCHO = curva(CUERPO, 1), LOMO = curva(CUERPO, 2), PANZA = curva(CUERPO, 3), bulto = (d, r) => Math.exp(-(d * d) / (r * r));
/** la raya de la boca: sale del hocico, sigue la forma y sube un poco en la comisura */
const boca = (s) => 0.95 - 0.10 * suave(0.1, 1.1, s) + 0.24 * suave(1.7, 2.9, s);
/** un punto de la piel: s, distancia desde la nariz; a, ángulo alrededor (0 el costado izquierdo, π/2 el lomo) */
function piel(s, a) {
  const c = Math.cos(a), q = Math.sin(a), w = ANCHO(s), up = LOMO(s), ab = PANZA(s), cab = suave(5, 3.6, s), zw = mezcla(ab, up, mezcla(0.5, 0.36, cab)), aleta = suave(10.5, 15.5, s), n = mezcla(0.9, 0.80, cab);
  let y = Math.sign(c) * Math.pow(Math.abs(c), n) * w, z = zw + (q > 0 ? (up - zw) * Math.pow(q, mezcla(0.9, 0.96, cab)) : -(zw - ab) * Math.pow(-q, 0.82)); y *= mezcla(1, 0.25 + 0.75 * Math.pow(Math.abs(c), 1.5), aleta);
  const l = Math.sign(y) || 1, Y = Math.abs(y); let fuera = 0, sube = 0;
  if (s < 6) { sube += 0.07 * bulto(Math.hypot((s - 3.1) * 0.8, Y - 0.78), 0.62) * Math.max(0, q) - 0.045 * bulto(Y, 0.34) * suave(1.4, 2.6, s) * suave(4.8, 3.8, s) * Math.max(0, q);      // los dos músculos detrás de los ojos y el surco de en medio
    fuera += 0.12 * bulto(Math.hypot(s - 3.15, (z - 1.15) * 1.2), 0.75) - 0.09 * bulto(Math.hypot((s - 0.95) * 0.9, z - 1.50), 0.36) * 0.8 - 0.13 * bulto(Math.hypot((s - 4.35) * 1.6, z - 1.5), 0.7);                                                    // mejilla, lado del hocico y el quiebre del cuello
    const e = Math.hypot(s - OJO.s, Y - OJO.y, z - OJO.z); fuera += 0.10 * bulto(e, 0.40); sube += 0.12 * bulto(e, 0.40);                                      // el ojo va dentro de un montecito
    const dz = z - boca(s), b = suave(0.02, 0.2, s) * suave(3.15, 2.75, s); fuera += b * (dz > 0 ? 0.055 * bulto(dz - 0.10, 0.10) : -0.075 * bulto(dz + 0.06, 0.13)) - b * 0.05 * bulto(dz, 0.05); }      // el labio de arriba tapa un poco al de abajo
  y += l * fuera; z += sube;
  const hunde = PISO - 0.10; if (z < hunde + 0.22) { const k = suave(1.2, 3, s) * suave(16, 13, s), t = hunde + 0.22 - z; z = mezcla(z, hunde + 0.22 * Math.exp(-t / 0.22), k); y *= 1 + 0.08 * k; }      // la panza se aplana contra el lodo
  return [5 - s, y, z];
}
export function crearAjolote(uniformes) {
  const globo = new THREE.Vector3(), pos = [], plega = [], dato = [], idx = [];      // dato: distancia desde la nariz, qué parte es (0 cuerpo, 1 branquia, 2 pata, 3 ojo), peso, extra
  const punto = (x, y, z, s, tipo, peso = 0, extra = 0, p = null) => { pos.push(x, y, z); plega.push(...(p ? [p[0] - x, p[1] - y, p[2] - z] : [0, 0, 0])); dato.push(s, tipo, peso, extra); return pos.length / 3 - 1; };
  const cose = /** @type {number[][]} */ ([]), L = 24, cx = (s) => 5 - s;                       // el origen queda debajo del cuello
  { const N = 132, M = 64, base = pos.length / 3;
    for (let i = 0; i <= N; i++) { const s = L * Math.pow(i / N, 1.62); for (let j = 0; j <= M; j++) { const a = (j / M) * Math.PI * 2, p = piel(s, a); punto(p[0], p[1], p[2], s, 0, 0, Math.sin(a)); } }
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = base + i * (M + 1) + j, b = a + M + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); } cose.push([base, N, M]); }
  /** un tubo que se adelgaza por una curva; q es la misma curva plegada */
  function tubo(curva, radio, s, tipo, { M = 6, N = 8, q = null, extra = 0, peso = null } = {}) {
    const base = pos.length / 3, u = new THREE.Vector3(0.93, 0.1, 0.35); for (let i = 0; i <= N; i++) { const k = i / N, c = curva(k), d = curva(Math.min(1, k + 0.02)).clone().sub(curva(Math.max(0, k - 0.02))).normalize(); u.addScaledVector(d, -u.dot(d)).normalize(); const v = d.clone().cross(u), r = radio(k);
      for (let j = 0; j <= M; j++) { const a = (j / M) * 6.2832, o = u.clone().multiplyScalar(Math.cos(a) * r).addScaledVector(v, Math.sin(a) * r), x = c.clone().add(o), y = q ? q(k).clone().add(o) : null; punto(x.x, x.y, x.z, s, tipo, peso ? peso(k) : k, extra, y ? y.toArray() : null); } }
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = base + i * (M + 1) + j, b = a + M + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); } }
  const V = (x, y, z) => new THREE.Vector3(x, y, z), curva3 = (a, b, c) => (k) => a.clone().multiplyScalar((1 - k) * (1 - k)).addScaledVector(b, 2 * k * (1 - k)).addScaledVector(c, k * k);
  // seis branquias: tres por lado, cada una un tallo con hebras. Plegadas van pegadas al cuello
  for (const l of [1, -1]) for (let g = 0; g < 3; g++) {
    const b = V(cx(4.05 + g * 0.24), l * (1.40 - g * 0.20), 1.22 + g * 0.42), largo = [2.5, 2.9, 2.7][g], ang = [0.15, 0.62, 1.12][g], fin = b.clone().add(V(-0.62 * largo, l * Math.cos(ang) * largo * 0.80, Math.sin(ang) * largo * 0.9)), med = b.clone().lerp(fin, 0.5).add(V(0.35, l * 0.25, 0.45));
    const pf = b.clone().add(V(-largo * 0.92, l * 0.42, -0.25 + g * 0.3)), pm = b.clone().lerp(pf, 0.5).add(V(0, l * 0.3, 0.1)), abierta = curva3(b, med, fin), plegada = curva3(b, pm, pf);
    const ex = g + (l > 0 ? 0 : 3); tubo(abierta, (k) => mezcla(0.27, 0.05, Math.pow(k, 0.8)), 4.5, 1, { q: plegada, extra: ex, N: 14, M: 8 });
    // filamentos: tiras finas y curvas, en cuatro hileras por el canto de atrás del tallo; más largos a la mitad
    const n = 46; for (let i = 4; i < n; i++) for (const lado of [-1, 1]) for (const hilera of [0, 1]) { const k = (i + 0.5 * hilera) / n, c = abierta(k), e = abierta(Math.min(1, k + 0.03)).sub(abierta(k - 0.03)).normalize(), pc = plegada(k), pe = plegada(Math.min(1, k + 0.03)).sub(plegada(k - 0.03)).normalize(), azar = Math.sin(i * 12.9898 + g * 78.2 + lado * 3 + hilera * 37) * 43758.5453, h = azar - Math.floor(azar);
      const r = Math.pow(Math.sin(Math.PI * Math.min(1, k * 0.84 + 0.15)), 0.8) * (hilera ? 0.62 : 0.86) * (0.78 + 0.44 * h), sale = hilera ? 0.75 : 0.22;
      const en = (o, t, f, w) => { const nn = V(-1, 0, 0.15).addScaledVector(o, 0.2).normalize(), u = o.clone().cross(nn).normalize(); return t.clone().addScaledVector(u, lado * r * f * (1 - 0.16 * f)).addScaledVector(o, r * (0.30 * f + 0.42 * f * f) + w).addScaledVector(nn, r * f * (sale + (h - 0.5) * 0.5)); };
      const base = pos.length / 3, w = 0.034; for (const [f, ww] of [[0.05, w], [0.5, w * 0.8]]) for (const m of [-ww, ww]) punto(...en(e, c, f, m).toArray(), 4.5, 1.3 + 0.15 * f, k, ex, en(pe, pc, f * 0.45, m).toArray()); punto(...en(e, c, 1, 0).toArray(), 4.5, 1.45, k, ex, en(pe, pc, 0.45, 0).toArray());
      idx.push(base, base + 1, base + 2, base + 1, base + 3, base + 2, base + 2, base + 3, base + 4); }
  }
  // patas: cuatro dedos adelante, cinco atrás. Brazo, codo, muñeca, palma y dedos largos que se apoyan en la punta
  const bola = (c, rx, ry, rz, giro, s) => { const base = pos.length / 3, A = 7, B = 12, C = Math.cos(giro), D = Math.sin(giro); for (let i = 0; i <= A; i++) for (let j = 0; j <= B; j++) { const a = (i / A) * Math.PI, b = (j / B) * 6.2832, x = Math.sin(a) * Math.cos(b) * rx, y = Math.sin(a) * Math.sin(b) * ry; punto(c.x + x * C - y * D, c.y + x * D + y * C, c.z + Math.cos(a) * rz, s, 2, 1, 0); } for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) { const a = base + i * (B + 1) + j, b = a + B + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); } };
  for (const [s, dedos, largo] of [[6.6, 4, 1], [12.2, 5, 1.15]]) for (const l of [1, -1]) { const ade = dedos === 4, h = V(cx(s), l * 0.7, 1.12), codo = V(cx(s) + (ade ? -0.95 : 0.75) * largo, l * 2.75 * largo, 1.42), pie = V(cx(s) + (ade ? 0.55 : -0.15) * largo, l * 3.3 * largo, PISO + 0.16), brazo = curva3(h, codo, pie), ex = ade && l > 0 ? 1 : 0;
    tubo(brazo, (k) => mezcla(0.62, 0.27, Math.pow(k, 0.7)) * (1 + 0.12 * Math.exp(-Math.pow((k - 0.52) * 7, 2))), s, 2, { N: 12, M: 10, extra: ex, peso: (k) => k });
    const mira = l * 0.42 + (ade ? 0 : l * 0.25), palma = pie.clone().add(V(Math.cos(mira) * 0.28, Math.sin(mira) * 0.28, -0.06)), desde = pos.length / 3; bola(palma, 0.46, 0.4, 0.17, mira, s); bola(pie, 0.275, 0.272, 0.272, mira, s);      // la muñeca cierra el brazo
    for (let d = 0; d < dedos; d++) { const t = d / (dedos - 1) - 0.5, a = mira + t * (ade ? 1.75 : 2.1), L2 = (ade ? 1.12 : 1.2) * (1 - 0.95 * t * t - 0.12 * Math.abs(t)), b0 = palma.clone().add(V(Math.cos(a) * 0.3, Math.sin(a) * 0.27, 0.02)), f = palma.clone().add(V(Math.cos(a) * (0.36 + L2), Math.sin(a) * (0.36 + L2), -0.1)), nudo = b0.clone().lerp(f, 0.45).add(V(0, 0, 0.17));
      tubo(curva3(b0, nudo, f), (k) => (mezcla(0.145, 0.085, k) + 0.016 * Math.exp(-Math.pow((k - 0.5) * 9, 2))) * Math.sqrt(Math.max(0.001, 1 - Math.pow(Math.max(0, k - 0.82) / 0.18, 2))), s, 2, { M: 7, N: 9, peso: (k) => 1 + 0.5 * k }); }
    for (let i = desde; i < pos.length / 3; i++) dato[i * 4 + 3] = ex; }
  // ojos chicos y redondos, metidos en la piel: solo asoma una parte de la bolita
  for (const l of [1, -1]) { const h = 1e-3, A = Math.atan2(1, 1) * 0.80, S0 = OJO.s, P0 = piel(S0, A), a = V(...piel(S0 + h, A)).sub(V(...P0)), b = V(...piel(S0, A + h)).sub(V(...P0)), eje = b.cross(a).normalize(); if (eje.y < 0) eje.negate(); eje.y *= l; const r = 0.215, c = V(P0[0], P0[1] * l, P0[2]).addScaledVector(eje, -0.152), e1 = V(0, 0, 1).cross(eje).normalize(), e2 = eje.clone().cross(e1), base = pos.length / 3;
    for (let i = 0; i <= 16; i++) for (let j = 0; j <= 24; j++) { const a2 = (i / 16) * Math.PI * 0.62, b2 = (j / 24) * 6.2832, n = eje.clone().multiplyScalar(Math.cos(a2)).addScaledVector(e1, Math.sin(a2) * Math.cos(b2)).addScaledVector(e2, Math.sin(a2) * Math.sin(b2)); punto(c.x + n.x * r, c.y + n.y * r, c.z + n.z * r, 1.75, 3, (i / 16) * 0.62, j / 24); }
    for (let i = 0; i < 16; i++) for (let j = 0; j < 24; j++) { const q = base + i * 25 + j, w = q + 25; idx.push(q, w, q + 1, q + 1, w, w + 1); } if (l > 0) globo.copy(c); }

  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("aPlega", new THREE.Float32BufferAttribute(plega, 3)); g.setAttribute("aD", new THREE.Float32BufferAttribute(dato, 4)); g.setIndex(idx); g.computeVertexNormals();
  { const n = g.attributes.normal; for (const [b, N, M] of cose) for (let i = 0; i <= N; i++) { const p = b + i * (M + 1), q = p + M, x = n.getX(p) + n.getX(q), y = n.getY(p) + n.getY(q), z = n.getZ(p) + n.getZ(q), l = Math.hypot(x, y, z) || 1; n.setXYZ(p, x / l, y / l, z / l); n.setXYZ(q, x / l, y / l, z / l); } }      // sin costura en el costado
  const u = { ...uniformes, uAlza: { value: 0 }, uAbre: { value: 0 }, uLodo: { value: 1 }, uCola: { value: 0 }, uTic: { value: 0 }, uGira: { value: 0 }, uPaso: { value: 0 } };
  const NARIZ = piel(0.24, 0.72), num = (/** @type {any} */ v) => { const a = Array.isArray(v) ? v : v.toArray(); return `vec3(${a[0].toFixed(3)}, ${Math.abs(a[1]).toFixed(3)}, ${a[2].toFixed(3)})`; };
  const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: u,
    vertexShader: CURVA + /* glsl */ `attribute vec3 aPlega; attribute vec4 aD; uniform float uT, uAlza, uAbre, uCola, uTic, uGira, uPaso; varying vec3 vP, vN, vL, vX; varying vec4 vD;
void main() { vec3 p = position, n = normal; float s = aD.x; vD = aD;
  if (aD.y > .5 && aD.y < 1.5) { float ti = pow(max(0., sin(uT * 1.3 + aD.w * .35)), 18.) * uAbre, a = clamp(uAbre * 1.04 - ti * .35 * aD.z + uTic * .4, 0., 1.05); p += aPlega * (1. - a); float punta = clamp((aD.y - 1.3) / .15, 0., 1.), vive = .25 + .75 * uAbre;                                      // el tallo se mece y los filamentos ondean, cada uno a su tiempo
    p.y += (sin(uT * 1.7 + aD.w * 1.3 + aD.z * 3.) * .10 * aD.z + sin(uT * 2.9 + aD.w * 2.1 + aD.z * 9.) * .07 * punta) * vive; p.z += (cos(uT * 1.3 + aD.w + aD.z * 2.) * .09 * aD.z + cos(uT * 2.3 + aD.w * 1.7 + aD.z * 11.) * .06 * punta) * vive; }
  if (aD.y > 1.5 && aD.y < 2.5 && aD.w > .5) { float f = min(1., aD.z); f *= f; p.z += sin(uPaso * 3.1416) * .75 * f; p.x += uPaso * .8 * f; }                                    // un paso con la mano de adelante
  float c = smoothstep(9., 24., s); p.y += lomoY(s) + sin(s * .30 - uT * 1.4) * (.30 + 1.5 * uCola) * c * c;                 // el cuerpo, un poco curvo; la cola se mece apenas
  if (aD.y < .5 && s < 5.2) { float late = pow(.5 + .5 * sin(uT * 2.1), 1.6) * (.22 + .78 * uAbre); p.z -= late * .20 * smoothstep(1., 3., s) * smoothstep(5.2, 4., s) * max(0., -aD.w) * uAlza; p.y *= 1. + late * .035 * smoothstep(1.6, 3.2, s) * smoothstep(5.2, 4., s); }      // respira: la garganta late, aun escondido
  if (aD.y < .5) p.y += sign(position.y) * .045 * sin(uT * 1.05) * smoothstep(6., 8., s) * smoothstep(12.5, 10., s) * (1. - abs(aD.w));                                                                         // y el costado sube y baja
  // la cabeza se levanta apenas (la barba sigue junto al lodo) y voltea desde el cuello
  float k = smoothstep(7.2, 4.2, s) * uAlza * .018, C = cos(k), S = sin(k); if (aD.y < 1.5 || aD.y > 2.5) { vec2 q = vec2(p.x + 1.6, p.z - .5); p.x = q.x * C - q.y * S - 1.6; p.z = q.x * S + q.y * C + .5; n.xz = vec2(n.x * C - n.z * S, n.x * S + n.z * C); float g = smoothstep(7.4, 4., s) * uGira, cg = cos(g), sg = sin(g); vec2 r = vec2(p.x + 1.8, p.y); p.x = r.x * cg - r.y * sg - 1.8; p.y = r.x * sg + r.y * cg; n.xy = vec2(n.x * cg - n.y * sg, n.x * sg + n.y * cg); }
  vL = position; vec4 w = modelMatrix * vec4(p, 1.); vP = w.xyz; vX = normalize(mat3(modelMatrix)[0]); vN = normalize(mat3(modelMatrix) * n); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: COMUN + /* glsl */ `uniform float uLodo, uAbre; varying vec3 vP, vN, vL, vX; varying vec4 vD;
float grano(vec2 q) { return ruido(q * 9.) * .5 + ruido(q * 19. + 5.) * .32 + ruido(q * 37. + 11.) * .18; }
// el dibujo de la piel en un plano: manchas, tono, orilla, pecas y puntitos claros
void dibujo(vec2 q, float peso, inout vec4 a, inout float b) { if (peso > .002) { a += peso * vec4(nube(q * 1.35 + 3.), nube(q * 4.2), ruido(q * 9.), ruido(q * 4.9 + 9.)); b += peso * ruido(q * 12.); } }
void main() { vec3 P = vP, N = normalize(vN), V = normalize(P - cameraPosition); if (dot(N, V) > 0.) N = -N; float s = vD.x, lejos = distance(P, cameraPosition), cerca = smoothstep(95., 24., lejos);
  // la piel se dibuja desde arriba, desde los lados y desde el frente, para que no se corte ni se estire en la nariz
  float lomo = smoothstep(.25, .6, abs(N.z)); float frente = smoothstep(.50, .80, abs(dot(N, vX))) * smoothstep(2.6, 3.6, vL.x); lomo *= 1. - frente; vec2 qa = vL.xy, qb = vec2(vL.x, vL.z * 1.2 + 20. * sign(vL.y)), qc = vec2(vL.y, vL.z * 1.2 + 40.), q = frente > .5 ? qc : lomo > .5 ? qa : qb;
  vec4 d4 = vec4(0.); float claros = 0.; dibujo(qa, lomo, d4, claros); dibujo(qc, frente, d4, claros); dibujo(qb, 1. - lomo - frente, d4, claros); float m = d4.x, f = d4.y, g = d4.z, chica = d4.w;
  vec3 col = mix(vec3(.150, .112, .080), vec3(.245, .186, .134), f);
  float mancha = smoothstep(.475, .60, m - .085 * frente + (g - .5) * .20 + (f - .5) * .10); col = mix(col, vec3(.060, .050, .042), mancha * .86);                     // manchas grandes, de orilla deshecha
  col = mix(col, vec3(.10, .082, .058), smoothstep(.70, .79, chica) * .62 * (1. - mancha)); col += vec3(.20, .178, .135) * smoothstep(.80, .93, claros) * .32 * (.4 + .6 * mancha);      // pecas oscuras y puntitos claros
  col = mix(col, vec3(.45, .41, .33), smoothstep(-.10, -.75, vD.w) * .72 * step(vD.y, .5));                                                                                                  // la panza, más clara
  float brillo = .55, moja = 1., gr = grano(q), e = .028; vec2 dg = vec2(gr - grano(q + vec2(e, 0.)), gr - grano(q + vec2(0., e))); vec3 dn = mix(vec3(dg.x, 0., dg.y), vec3(dg, 0.), step(.5, lomo));
  if (vD.y < .5) {
    float zb = .95 - .10 * smoothstep(.1, 1.1, s) + .24 * smoothstep(1.7, 2.9, s), dz = vL.z - zb, enBoca = smoothstep(3.0, 2.6, s) * smoothstep(.0, .12, s);
    col *= 1. + .16 * enBoca * smoothstep(.20, .07, abs(dz)); col = mix(col, vec3(.045, .034, .026), enBoca * smoothstep(.045, .012, abs(dz)) * .88); N.z += enBoca * sign(dz) * -.30 * smoothstep(.20, .03, abs(dz));      // la boca: una raya fina que sigue la forma, entre dos labios
    float surco = smoothstep(.80, 1., cos((s - 6.9) * 13.04 + (vL.z - 1.2) * .5)) * smoothstep(6.6, 7.2, s) * smoothstep(12.2, 11.6, s) * smoothstep(.92, .55, abs(vD.w)); col *= 1. - .30 * surco; N.x += surco * .22;                                      // los once pliegues del costado [PACE, p. 38]
    col *= mix(1., .92, smoothstep(12., 16., s) * smoothstep(.4, .9, abs(vD.w))); float raya = smoothstep(.55, 1., sin(vL.z * 9. + vL.x * 2.6 + f * 5.)) * smoothstep(13., 16., s) * smoothstep(.35, .8, abs(vD.w)); col *= 1. - .16 * raya;      // la aleta, con sus radios
    float na = distance(vec3(vL.x, abs(vL.y), vL.z), ${num(NARIZ)}); col *= 1. - .85 * smoothstep(.075, .040, na); col *= 1. + .14 * smoothstep(.15, .09, na) * smoothstep(.06, .09, na);                                       // las narinas
    float ce = distance(vec3(vL.x, abs(vL.y), vL.z), ${num(globo)}); col *= mix(.50, 1., smoothstep(.20, .30, ce)) * (1. + .22 * smoothstep(.27, .33, ce) * smoothstep(.46, .36, ce));                                                                                                       // el borde de piel que abraza al ojo
    N = normalize(N + dn * mix(.45, 1.1, lomo) * (1. - .7 * frente) * cerca + (vec3(ruido(q * 5.), ruido(q * 5. + 4.), ruido(q * 5. + 8.)) - .5) * .13); }
  else if (vD.y < 1.5) { float fil = step(1.2, vD.y), t = clamp((vD.y - 1.3) / .15, 0., 1.); float hebra; vec3 roja; vec3 tallo = mix(col * .95, vec3(.165, .074, .060), .35 + .35 * vD.z); hebra = ruido(vec2(vD.z * 44., vD.w * 7.3 + 2.)); roja = mix(vec3(.105, .026, .032), mix(vec3(.27, .062, .060), vec3(.33, .125, .105), hebra), t * (.35 + .65 * hebra)) * mix(.40, .80, smoothstep(.05, .75, vD.z)) * (.72 + .5 * g); col = mix(tallo, roja, fil); brillo = mix(.4, .10, fil); moja = 1. - fil * .8;
    N = normalize(N + dn * 2. * cerca * (1. - fil)); col += vec3(.10, .026, .024) * uAbre * fil * t * (.2 + .5 * hebra) * smoothstep(.1, .8, vD.z); }
  else if (vD.y < 2.5) { float mano = min(1., vD.z); col = mix(col, vec3(.40, .34, .23), .30 * mano * smoothstep(.2, .9, mano)); col = mix(col, vec3(.62, .54, .36), smoothstep(1.28, 1.46, vD.z) * .85);      // las puntas de los dedos, crema [PACE, p. 38]
     N = normalize(N + dn * 3. * cerca); }
  else { float r = vD.z * 1.12, an = .35 + .4 * ruido(vec2(vD.w * 17., 3.)); col = mix(vec3(.008), vec3(.055, .040, .024) * (.8 + .5 * an), smoothstep(.135, .165, r)); col = mix(col, mix(vec3(.16, .115, .060), vec3(.34, .255, .13), an), smoothstep(.122, .165, r) * smoothstep(.225, .165, r) * (.45 + .45 * an) * smoothstep(.15, .60, -dot(N, V))); col = mix(col, vec3(.075, .060, .044), smoothstep(.22, .30, r)); brillo = .9; }      // pupila redonda; el aro dorado es delgado, disparejo y se pierde en el iris y de canto
  // el lodo que trae encima, y el que se le pega abajo, donde se apoya
  float t = uLodo, sucio = smoothstep(1. - t * 1.25, 1.12 - t * 1.05, nube(P.xy * .5) * .55 + .45 * smoothstep(-.3, .9, N.z)) * step(vD.y, 2.5), piso = vL.z - ${PISO.toFixed(2)}; sucio = max(sucio, smoothstep(.34, .02, piso + (g - .5) * .3) * .75 * step(vD.y, 2.5)); col = mix(col, lodo(vec3(P.xy + vec2(P.z, -P.z) * .9, P.z)) * mix(.74, .40, uAbre), sucio * .95); brillo *= 1. - sucio * .85; moja *= 1. - sucio * .9;
  if (vD.y < .5 || (vD.y > 1.5 && vD.y < 2.5)) col *= mix(.40, 1., smoothstep(-.12, 1.0, piso + max(0., N.z) * .5));                                 // pegado al lodo casi no le llega luz
  vec3 base = col; bool cuerpo = vD.y < .5; vec3 Nl = cuerpo ? normalize(vN + (N - normalize(vN)) * .06) : N; if (dot(Nl, V) > 0.) Nl = -Nl; col = alumbra(col, P, cuerpo ? normalize(mix(normalize(vN), N, .45)) : N, cuerpo ? 0. : brillo * (.55 + .9 * gr)); if (vD.y < 2.5) { float lu = dot(col, vec3(.30, .59, .11)), tope = cuerpo ? .23 : vD.y > 1.5 ? .15 : .20; col *= (min(lu, tope) + max(0., lu - tope) * .38) / max(lu, 1e-3); } if (vD.y < .5 || (vD.y > 1.5 && vD.y < 2.5)) col = mix(col, dot(col, vec3(.30, .59, .11)) * vec3(1.20, .97, .72), .55 * (1. - sucio)); if (cuerpo) col += vec3(.95, .97, .90) * smoothstep(.74, .975, dot(V, uMira)) * uFaro / (1. + lejos * lejos * .00012) * pow(max(0., dot(reflect(V, Nl), -V)), 12.) * .085 * moja; col += base * vec3(1.12, 1.10, 1.02) * uAbre * smoothstep(6.5, 3.6, s) * (.25 + .75 * max(0., -dot(N, V))) * .55;      // cuando te mira, lo más claro es su cara
 
  // piel húmeda: el brillo de arriba se rompe con el grano y la orilla se aclara
  vec3 R = reflect(V, Nl); float arriba = pow(max(0., dot(R, normalize(vec3(uSol.xy * .45, .9)))), vD.y > 2.5 ? 60. : 22.), orla = pow(1. - max(0., -dot(V, N)), 3.5); col += (vec3(.72, .86, .66) * arriba * (vD.y > 2.5 ? .45 : vD.y < .5 ? .24 : .30 * (.72 + .55 * gr)) + vec3(.16, .25, .21) * orla * .55) * moja * exp(P.z * .0045);
  if (vD.y > 2.5) { vec3 h = normalize(normalize(vec3(uSol.xy * .3, .95)) - V); col += vec3(1., .98, .90) * smoothstep(.968, .985, dot(N, h)) * .95; }                                                                         // la chispa del ojo
  if (vD.y > .5 && vD.y < 1.5) col += base * vec3(1.0, .45, .38) * uAbre * pow(max(0., dot(V, normalize(vec3(uSol.xy, .4)))) * .5 + .5, 2.) * .45; gl_FragColor = vec4(conAgua(col, P), 1.); }` });
  const malla = new THREE.Mesh(g, m); malla.frustumCulled = false; return { malla, u, triangulos: idx.length / 3 };
}
