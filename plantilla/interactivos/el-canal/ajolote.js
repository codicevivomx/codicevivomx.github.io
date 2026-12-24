// El ajolote de El canal (Ambystoma mexicanum), hecho por código: 24 cm, 13.3 de cuerpo y 10.8 de cola [PACE 2018, p. 38]; café
// oscuro con manchas, no rosa [PACE]. Una sola malla; se mueve en el sombreador: ondea la cola, late la garganta, levanta la
// cabeza (uAlza) y abre las branquias (uAbre). uLodo es cuánto lodo trae encima. Mira hacia +x; el suelo es z = 0.
import * as THREE from "three";
import { COMUN } from "./sombras.js";

const mezcla = (a, b, k) => a + (b - a) * k, suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** valores entre puntos conocidos, con curva suave @param {number[][]} t @param {number} x @param {number} k */
const tabla = (t, x, k) => { for (let i = 1; i < t.length; i++) if (x <= t[i][0]) return mezcla(t[i - 1][k], t[i][k], suave(t[i - 1][0], t[i][0], x)); return t[t.length - 1][k]; };
// de la nariz a la cola: distancia, medio ancho, alto hacia arriba, alto hacia abajo y altura del centro
const CUERPO = [[0, 0.02, 0.01, 0.01, 1], [0.1, 0.62, 0.22, 0.2, 1], [0.45, 1.25, 0.46, 0.42, 1.02], [1.3, 1.82, 0.76, 0.68, 1.06], [2.7, 2.2, 0.98, 0.84, 1.12], [3.8, 2.05, 1.06, 0.92, 1.18], [4.8, 1.36, 1.02, 0.95, 1.2], [6.5, 1.45, 1.2, 1.1, 1.3], [9.5, 1.6, 1.3, 1.15, 1.3], [12, 1.35, 1.25, 1.05, 1.25], [13.3, 1, 1.35, 0.95, 1.2], [15.5, 0.6, 1.75, 1.05, 1.25], [18.5, 0.36, 1.85, 1.1, 1.3], [21.5, 0.2, 1.35, 0.85, 1.2], [23.4, 0.09, 0.55, 0.4, 1.05], [24, 0.02, 0.05, 0.05, 1]];

export function crearAjolote(uniformes) {
  const pos = [], plega = [], dato = [], idx = [];      // dato: distancia desde la nariz, qué parte es (0 cuerpo, 1 branquia, 2 pata, 3 ojo), peso, extra
  const punto = (x, y, z, s, tipo, peso = 0, extra = 0, p = null) => { pos.push(x, y, z); plega.push(...(p ? [p[0] - x, p[1] - y, p[2] - z] : [0, 0, 0])); dato.push(s, tipo, peso, extra); return pos.length / 3 - 1; };
  const L = 24, cx = (s) => 5 - s;                       // el origen queda debajo del cuello
  { const N = 72, M = 24, base = pos.length / 3;
    for (let i = 0; i <= N; i++) { const s = L * Math.pow(i / N, 1.5), w = tabla(CUERPO, s, 1), hu = tabla(CUERPO, s, 2), hd = tabla(CUERPO, s, 3), z = tabla(CUERPO, s, 4), aleta = suave(11, 15.5, s);
      for (let j = 0; j <= M; j++) { const a = (j / M) * Math.PI * 2, c = Math.cos(a), q = Math.sin(a), n = s < 5 ? 0.78 : 0.9; let y = Math.sign(c) * Math.pow(Math.abs(c), n) * w, h = Math.sign(q) * Math.pow(Math.abs(q), n) * (q > 0 ? hu : hd);
        y *= mezcla(1, 0.25 + 0.75 * Math.pow(Math.abs(c), 1.5), aleta); punto(cx(s), y, z + h, s, 0, 0, q); } }
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = base + i * (M + 1) + j, b = a + M + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); } }
  /** un tubo que se adelgaza por una curva; q es la misma curva plegada */
  function tubo(curva, radio, s, tipo, { M = 6, N = 8, q = null, extra = 0, peso = null } = {}) {
    const base = pos.length / 3, u = new THREE.Vector3(0.93, 0.1, 0.35); for (let i = 0; i <= N; i++) { const k = i / N, c = curva(k), d = curva(Math.min(1, k + 0.02)).clone().sub(curva(Math.max(0, k - 0.02))).normalize(); u.addScaledVector(d, -u.dot(d)).normalize(); const v = d.clone().cross(u), r = radio(k);
      for (let j = 0; j <= M; j++) { const a = (j / M) * 6.2832, o = u.clone().multiplyScalar(Math.cos(a) * r).addScaledVector(v, Math.sin(a) * r), x = c.clone().add(o), y = q ? q(k).clone().add(o) : null; punto(x.x, x.y, x.z, s, tipo, peso ? peso(k) : k, extra, y ? y.toArray() : null); } }
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = base + i * (M + 1) + j, b = a + M + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); } }
  const V = (x, y, z) => new THREE.Vector3(x, y, z), curva3 = (a, b, c) => (k) => a.clone().multiplyScalar((1 - k) * (1 - k)).addScaledVector(b, 2 * k * (1 - k)).addScaledVector(c, k * k);
  // seis branquias: tres por lado, cada una un tallo con hebras. Plegadas van pegadas al cuello
  for (const l of [1, -1]) for (let g = 0; g < 3; g++) {
    const b = V(cx(4.35 + g * 0.28), l * (1.5 - g * 0.18), 1.35 + g * 0.42), largo = [2.5, 2.9, 2.7][g], ang = [0.15, 0.62, 1.12][g], fin = b.clone().add(V(-0.45 * largo, l * Math.cos(ang) * largo * 0.86, Math.sin(ang) * largo * 0.9)), med = b.clone().lerp(fin, 0.5).add(V(0.35, l * 0.25, 0.45));
    const pf = b.clone().add(V(-largo * 0.92, l * 0.42, -0.25 + g * 0.3)), pm = b.clone().lerp(pf, 0.5).add(V(0, l * 0.3, 0.1)), abierta = curva3(b, med, fin), plegada = curva3(b, pm, pf);
    tubo(abierta, (k) => mezcla(0.24, 0.045, k), 4.5, 1, { q: plegada, extra: g + (l > 0 ? 0 : 3) });
    for (let i = 3; i < 30; i++) for (const lado of [-1, 1]) { const k = i / 30, c = abierta(k), d = abierta(k + 0.03).sub(c).normalize(), pc = plegada(k), pd = plegada(k + 0.03).sub(pc).normalize(), r = Math.sin(Math.PI * Math.min(1, k * 0.86 + 0.14)) * 0.74 * (0.82 + 0.3 * Math.abs(Math.sin(i * 7.7 + g))), az = Math.sin(i * 12.9 + g * 7) * 0.45;
      const abre = (e, t, f) => { const n = V(-1, 0, 0.15).addScaledVector(e, 0.2).normalize(), u = e.clone().cross(n).normalize(); return t.clone().addScaledVector(u, lado * r * f).addScaledVector(e, r * 0.55 * f).addScaledVector(n, (0.25 + az) * r * f); };
      const P0 = abre(d, c, 0.08), P1 = abre(d, c, 1), Q0 = abre(pd, pc, 0.05), Q1 = abre(pd, pc, 0.45), a = 0.055, base = pos.length / 3, W = d.clone().multiplyScalar(a);
      punto(...P0.clone().sub(W).toArray(), 4.5, 1.4, k, g + (l > 0 ? 0 : 3), Q0.clone().sub(W).toArray()); punto(...P0.clone().add(W).toArray(), 4.5, 1.4, k, g + (l > 0 ? 0 : 3), Q0.clone().add(W).toArray()); punto(...P1.toArray(), 4.5, 1.4, k + 0.35, g + (l > 0 ? 0 : 3), Q1.toArray()); idx.push(base, base + 1, base + 2); }
  }
  // patas: cuatro dedos adelante, cinco atrás
  for (const [s, dedos, largo] of [[6.6, 4, 1], [12.2, 5, 1.15]]) for (const l of [1, -1]) { const h = V(cx(s), l * 0.55, 1.1), codo = V(cx(s) + (dedos === 4 ? -0.9 : 0.7) * largo, l * 2.7 * largo, 1.25), pie = V(cx(s) + (dedos === 4 ? 0.7 : -0.1) * largo, l * 3.35 * largo, 0.22), c = curva3(h, codo, pie);
    tubo(c, (k) => mezcla(0.56, 0.3, k), s, 2, { N: 9, M: 9 }); for (let d = 0; d < dedos; d++) { const a = (d / (dedos - 1) - 0.5) * 1.7 + (l > 0 ? 0.55 : -0.55), f = pie.clone().add(V(Math.cos(a) * 1.15, Math.sin(a) * 1.15, -0.14)); tubo(curva3(pie, pie.clone().lerp(f, 0.5).add(V(0, 0, 0.16)), f), (k) => mezcla(0.17, 0.07, k), s, 2, { M: 6, N: 4 }); } }
  // ojos chicos, sin párpados que se noten
  for (const l of [1, -1]) { const base = pos.length / 3, c = V(cx(1.75), l * 1.36, 1.66), r = 0.25, eje = V(0.5, l * 0.8, 0.33).normalize(), e1 = V(0, 0, 1).cross(eje).normalize(), e2 = eje.clone().cross(e1); for (let i = 0; i <= 8; i++) for (let j = 0; j <= 12; j++) { const a = (i / 8) * Math.PI, b = (j / 12) * 6.2832, n = eje.clone().multiplyScalar(Math.cos(a)).addScaledVector(e1, Math.sin(a) * Math.cos(b)).addScaledVector(e2, Math.sin(a) * Math.sin(b)); punto(c.x + n.x * r, c.y + n.y * r, c.z + n.z * r, 1.75, 3, i / 8, 0); }
    for (let i = 0; i < 8; i++) for (let j = 0; j < 12; j++) { const a = base + i * 13 + j, b = a + 13; idx.push(a, b, a + 1, a + 1, b, b + 1); } }

  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("aPlega", new THREE.Float32BufferAttribute(plega, 3)); g.setAttribute("aD", new THREE.Float32BufferAttribute(dato, 4)); g.setIndex(idx); g.computeVertexNormals();
  const u = { ...uniformes, uAlza: { value: 0 }, uAbre: { value: 0 }, uLodo: { value: 1 }, uCola: { value: 0 }, uTic: { value: 0 } };
  const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: u,
    vertexShader: /* glsl */ `attribute vec3 aPlega; attribute vec4 aD; uniform float uT, uAlza, uAbre, uCola, uTic; varying vec3 vP, vN, vL; varying vec4 vD;
void main() { vec3 p = position, n = normal; float s = aD.x; vD = aD;
  if (aD.y > .5 && aD.y < 1.5) { float ti = pow(max(0., sin(uT * 1.3 + aD.w * .35)), 18.) * uAbre, a = clamp(uAbre * 1.04 - ti * .35 * aD.z + uTic * .4, 0., 1.05); p += aPlega * (1. - a); p.y += sin(uT * 1.7 + aD.w * 1.3 + aD.z * 3.) * .10 * aD.z * uAbre; p.z += cos(uT * 1.3 + aD.w + aD.z * 2.) * .09 * aD.z * uAbre; }
  float c = smoothstep(9., 24., s); p.y += (sin(s * .30 - uT * 1.4) * .9 * (.25 + uCola) + (s - 12.) * .06) * c * c * 2.2; p.y += sin(s * .22 + .4) * .35;                 // la cola, apenas; el cuerpo, un poco curvo
  if (aD.y < .5 && aD.w < 0. && s < 4.6) p.z -= (.5 + .5 * sin(uT * 2.1)) * .22 * uAbre * smoothstep(1., 3., s) * -aD.w;                                                   // la garganta late
  float k = smoothstep(7.5, 4., s) * uAlza * .20, C = cos(k), S = sin(k); vec2 q = vec2(p.x + 2.2, p.z - .9); p.x = q.x * C - q.y * S - 2.2; p.z = q.x * S + q.y * C + .9; n.xz = vec2(n.x * C - n.z * S, n.x * S + n.z * C);
  vL = position; vec4 w = modelMatrix * vec4(p, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * n); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: COMUN + /* glsl */ `uniform float uLodo, uAbre; varying vec3 vP, vN, vL; varying vec4 vD;
void main() { vec3 P = vP, N = normalize(vN), V = normalize(P - cameraPosition); if (dot(N, V) > 0.) N = -N; float s = vD.x; float lomo = smoothstep(.25, .6, abs(N.z)); vec2 qa = vL.xy, qb = vec2(vL.x, vL.z * 1.2 + 20. * sign(vL.y));      // la piel se dibuja desde arriba y desde los lados, para que no se junte en la nariz
  float m = mix(nube(qb * 1.5 + 3.), nube(qa * 1.5 + 3.), lomo), f = mix(nube(qb * 4.2), nube(qa * 4.2), lomo), g = mix(ruido(qb * 9.), ruido(qa * 9.), lomo); vec3 col = mix(vec3(.33, .27, .16), vec3(.44, .37, .22), f); col = mix(col, vec3(.085, .072, .055), smoothstep(.44, .66, m) * .80); col += vec3(.20, .19, .11) * smoothstep(.80, .90, g) * .8; col = mix(col, vec3(.45, .41, .30), smoothstep(.1, -.9, vD.w) * .55 * step(vD.y, .5));
  float brillo = .22;
  if (vD.y < .5) { col *= 1. - .75 * smoothstep(.10, .02, abs(vL.z - (.98 + .10 * smoothstep(.5, 3.2, s)))) * smoothstep(3.5, 2.9, s) * smoothstep(.1, .5, s); col *= mix(1., .72, smoothstep(12., 16., s) * smoothstep(.4, .9, abs(vD.w)));      // la boca, ancha
    col *= 1. - .85 * smoothstep(.12, .07, distance(vec3(vL.x, abs(vL.y), vL.z), vec3(4.72, .52, 1.27)));                                               // las narinas
    vec2 q = mix(qb, qa, lomo); N = normalize(N + (vec3(ruido(q * 7.), ruido(q * 7. + 4.), ruido(q * 7. + 8.)) - .5) * .16); }
  else if (vD.y < 1.5) { col = vD.y < 1.2 ? mix(vec3(.17, .13, .08), vec3(.26, .09, .07), vD.z) : mix(vec3(.16, .06, .055), vec3(.37, .11, .10), vD.z); brillo = .12; col += vec3(.17, .035, .03) * uAbre * smoothstep(.3, 1.2, vD.z) * .5; }
  else if (vD.y > 2.5) { float r = vD.z; col = mix(vec3(.012), vec3(.50, .40, .20), smoothstep(.235, .25, r) * smoothstep(.32, .29, r)); if (r > .32) col = vec3(.13, .11, .075); brillo = 2.4; }
  float t = uLodo, sucio = smoothstep(1. - t * 1.25, 1.12 - t * 1.05, nube(P.xy * .5) * .55 + .45 * smoothstep(-.3, .9, N.z)); col = mix(col, lodo(vec3(P.xy + vec2(P.z, -P.z) * .9, P.z)) * .74, sucio * .95); brillo *= 1. - sucio * .85;
  col = alumbra(col, P, N, brillo); if (vD.y > .5 && vD.y < 1.5) col += vec3(.20, .04, .025) * uAbre * .2; gl_FragColor = vec4(conAgua(col, P), 1.); }` });
  const malla = new THREE.Mesh(g, m); malla.frustumCulled = false; return { malla, u, triangulos: idx.length / 3 };
}
