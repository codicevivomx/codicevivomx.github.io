// Los mexclapiques de El canal (Girardinichthys viviparus): peces chicos, de hasta 6.5 cm [GOODEIDOS], cerca de la superficie.
// Nadan como grupo: cada uno tiene su lugar en el cardumen, guarda distancia con los demás y se asusta cuando alguien se acerca.
// Cuerpo comprimido, aletas de arriba y de abajo muy atrás y cola redonda. Mira hacia +x.
import * as THREE from "three";

const CUERPO = [[2.05, 0.03, 0.03, 0.02], [1.9, 0.2, 0.16, 0.13], [1.45, 0.44, 0.38, 0.25], [0.85, 0.6, 0.62, 0.33], [0.2, 0.64, 0.72, 0.33], [-0.5, 0.52, 0.56, 0.26], [-1.1, 0.34, 0.33, 0.17], [-1.7, 0.25, 0.25, 0.09], [-1.95, 0.25, 0.25, 0.03]];      // x, alto hacia arriba, hacia abajo, medio grueso
const V = /* glsl */ `attribute vec4 aNado; varying vec3 vP, vN, vL; varying vec2 vU; varying float vT;
void main() { vL = position; vU = uv; vT = aNado.z; vec3 p = position; float k = smoothstep(1.6, -2.9, p.x), a = aNado.y * k * k, f = p.x * 1.25 + aNado.x; p.y += sin(f) * a;      // la onda corre de la cabeza a la cola
  if (uv.x > 1.5 && uv.x < 2.5) p.y += sin(aNado.x * .6 + p.x * 3.) * .10 * uv.y; if (uv.x > 2.5) p.y += sign(p.y) * uv.y * (.22 + .16 * sin(aNado.x * .8 + aNado.z * 9.));
  vec3 n = normalize(normal + vec3(-cos(f) * a * .9 * sign(normal.y), 0., 0.)); mat3 g = mat3(instanceMatrix); vec4 w = modelMatrix * instanceMatrix * vec4(p, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * g * n); gl_Position = projectionMatrix * viewMatrix * w; }`;
const F = /* glsl */ `varying vec3 vP, vN, vL; varying vec2 vU; varying float vT;
void main() { vec3 P = deLado(vP), N = normalize(vN), V = normalize(P - cameraPosition); if (dot(N, V) > 0.) N = -N; float cerca = smoothstep(150., 45., distance(P, cameraPosition)), al = clamp((vL.z + .65) / 1.3, 0., 1.);
  vec3 col = mix(vec3(.80, .80, .62), mix(vec3(.50, .50, .27), vec3(.38, .36, .20), vT), smoothstep(.25, .85, al)); float esc = 0., brillo = .5;
  if (vU.x < 1.5) {
    vec2 q = vL.xz * vec2(6.2, 7.4); q.x += .5 * mod(floor(q.y), 2.); vec2 c = fract(q) - vec2(.42, .5); esc = smoothstep(.62, .38, length(c * vec2(1., .92))) * smoothstep(1.05, .7, vL.x) * cerca;      // escamas en hileras alternadas
    float barra = smoothstep(.25, .8, sin(vL.x * 6.3 + vT * 9. + ruido(vL.xz * 3. + vT * 20.) * 1.6)) * smoothstep(1.1, .5, vL.x) * smoothstep(.12, .4, al) * smoothstep(1., .75, al); col = mix(col, vec3(.17, .16, .11), barra * (.25 + .4 * vT)); col *= mix(1., .72 + .42 * esc, cerca);
    float ag = smoothstep(.05, .015, abs(length((vL.xz - vec2(1.12, -.02)) * vec2(1., .72)) - .36)) * step(vL.x, 1.12); col *= 1. - .35 * ag;      // el opérculo
    col *= 1. - .6 * smoothstep(.035, .012, abs(vL.z + .03 - (2.05 - vL.x) * .12)) * smoothstep(1.72, 1.80, vL.x);      // la boca
    float o = length(vL.xz - vec2(1.52, .13)); if (abs(vL.y) > .05) { col = mix(col, vec3(.86, .72, .34), smoothstep(.175, .155, o)); col = mix(col, vec3(.012), smoothstep(.108, .092, o)); }
    vec3 R = reflect(V, normalize(N + vec3(c.x, 0., c.y) * .35 * cerca)); float plata = pow(max(0., dot(R, normalize(vec3(uSol.xy * .5, .8)))), 5.); col = alumbra(col, P, N, brillo) + (vec3(.90, 1., .80) * plata * (.35 + .75 * esc) + vec3(.10, .13, .09)) * exp(P.z * .004);
    if (abs(vL.y) > .05) col += vec3(1.) * smoothstep(.040, .018, length(vL.xz - vec2(1.56, .18))) * .8; }
  else { float r = vU.x > 2.5 ? vL.x * .4 + vL.z : vU.x > 1.9 && vL.x < -1.8 ? atan(vL.z, -vL.x - 1.) * 1.9 : vL.x * .9 + abs(vL.z) * .45, ra = smoothstep(.2, .9, abs(sin(r * 15.))); if (vU.y > .93 - .12 * ruido(vec2(r * 9., vT * 30.))) discard;      // las aletas dejan pasar la luz y tienen radios
    col = mix(vec3(.62, .62, .38), vec3(.30, .29, .17), .55 * ra + .3 * smoothstep(.5, .95, vU.y)); col = alumbra(col, P, N, .2) + col * vec3(.30, .38, .26) * exp(P.z * .004); }
  gl_FragColor = vec4(conAgua(col, P), 1.); }`;

/** @param {any} o */
export function crearPeces({ mat, pon, az, poco }) {
  const P = [], T = [], I = [], N = poco ? 12 : 20, M = poco ? 8 : 14; let x0 = CUERPO[0][0], x1 = CUERPO[CUERPO.length - 1][0];
  const en = (x) => { let i = 1; while (i < CUERPO.length - 1 && x < CUERPO[i][0]) i++; const a = CUERPO[i - 1], b = CUERPO[i], t = Math.min(1, Math.max(0, (a[0] - x) / (a[0] - b[0]))), s = t * t * (3 - 2 * t); return [1, 2, 3].map((k) => a[k] + (b[k] - a[k]) * s); };
  for (let i = 0; i <= N; i++) { const x = x0 + (x1 - x0) * (i / N < 0.25 ? (i / N) * 0.8 : 0.2 + (i / N - 0.25) * (0.8 / 0.75)), [u, d, g] = en(x); for (let j = 0; j <= M; j++) { const a = (j / M) * 6.28319, c = Math.cos(a), s = Math.sin(a); P.push(x, Math.sign(c) * Math.pow(Math.abs(c), 1.15) * g, s * (s > 0 ? u : d)); T.push(j / M, i / N); } }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const q = i * (M + 1) + j, w = q + M + 1; I.push(q, w, q + 1, q + 1, w, w + 1); }
  /** una aleta: una orilla pegada al cuerpo y otra libre @param {number[][]} pega @param {number[][]} libre @param {number} tipo */
  const aleta = (pega, libre, tipo) => { const b = P.length / 3, n = pega.length; for (let i = 0; i < n; i++) for (const [q, v] of [[pega[i], 0], [libre[i], 1]]) { P.push(...q); T.push(tipo, v); } for (let i = 0; i < n - 1; i++) { const a = b + i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } };
  const hilera = (n, f) => Array.from({ length: n }, (_, i) => f(i / (n - 1)));
  aleta(hilera(7, (k) => [-0.35 - k * 0.95, 0, 0.5 - k * 0.2]), hilera(7, (k) => [-0.45 - k * 1.3, 0, 0.62 + 0.62 * Math.pow(Math.sin(0.5 + k * 2.1), 0.8) - k * 0.2]), 2);
  aleta(hilera(7, (k) => [-0.45 - k * 0.85, 0, -0.52 + k * 0.22]), hilera(7, (k) => [-0.55 - k * 1.2, 0, -0.62 - 0.55 * Math.pow(Math.sin(0.5 + k * 2.1), 0.8) + k * 0.2]), 2);
  aleta(hilera(9, (k) => [-1.85, 0, 0.24 - k * 0.48]), hilera(9, (k) => { const a = (0.5 - k) * 1.9; return [-1.8 - Math.cos(a) * 1.05, 0, Math.sin(a) * 0.82]; }), 2);
  for (const l of [1, -1]) aleta(hilera(4, (k) => [0.82 - k * 0.12, l * 0.3, -0.05 - k * 0.24]), hilera(4, (k) => [0.05 + k * 0.14, l * 0.42, 0.02 - k * 0.56]), 3);
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(T, 2)); g.setIndex(I); g.computeVertexNormals();
  const CUANTOS = poco ? 10 : 17, nado = new THREE.InstancedBufferAttribute(new Float32Array(CUANTOS * 4), 4); nado.setUsage(THREE.DynamicDrawUsage); g.setAttribute("aNado", nado);
  const malla = pon(g, mat(V, F, {}, { side: THREE.DoubleSide }), undefined, CUANTOS);
  const lista = Array.from({ length: CUANTOS }, (_, i) => { const a = i * 2.39996, r = 6.5 * Math.sqrt(i + 0.6); return { p: new THREE.Vector3(), v: new THREE.Vector3(1, 0, 0), l: [Math.cos(a) * r * 1.35 + az(-3, 3), Math.sin(a) * r * 0.75 + az(-3, 3), az(-8, 8)], f: az(0, 6.283), t: az(0.4, 1), s: az(0.72, 1.12), tono: az(0, 1), fase: az(0, 6), sale: az(0, 0.35), mira: 0 }; });
  const o = new THREE.Vector3(), w = new THREE.Vector3(), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(); const antes = new THREE.Vector3(), va0 = new THREE.Vector3(); let nace = false, rumbo = 0.4;
  return {
    cuantos: CUANTOS, donde: lista.map((x) => x.p),
    /** @param {number} t @param {number} dt @param {THREE.Vector3} centro @param {number} susto de 0 a 1 @param {THREE.Vector3} deQue de dónde viene el susto @param {boolean} calma */
    anima(t, dt, centro, susto, deQue, calma) {
      rumbo += Math.sin(t * 0.13) * dt * 0.22 + dt * 0.10; const C = Math.cos(rumbo), D = Math.sin(rumbo), llevan = nace && dt > 0 ? va0.lerp(w.copy(centro).sub(antes).divideScalar(dt).clampLength(0, 90), 1 - Math.exp(-dt * 6)).length() : va0.set(0, 0, 0).length(), tope = (calma ? 9 : 13 + 58 * susto) + llevan * 1.3; antes.copy(centro);
      for (let i = 0; i < CUANTOS; i++) { const x = lista[i], ola = t * 0.4 * x.t + x.f, abre = 1 + 0.18 * Math.sin(t * 0.33) + susto * 0.7, lx = (x.l[0] + Math.sin(ola) * 4.5) * abre, ly = (x.l[1] + Math.cos(ola * 0.8) * 4) * abre;
        o.set(centro.x + lx * C - ly * D, centro.y + lx * D + ly * C, Math.min(-5, centro.z + x.l[2] + Math.sin(ola * 1.3) * 2.2)); if (!nace) { x.p.copy(o); x.v.set(C, D, 0).multiplyScalar(4); }
        o.sub(x.p).multiplyScalar(1.1); o.x += C * 3.5; o.y += D * 3.5; o.add(va0);
        for (let j = 0; j < CUANTOS; j++) if (j !== i) { w.copy(x.p).sub(lista[j].p); const l = w.length(); if (l < 7 && l > 1e-3) o.addScaledVector(w, ((7 - l) / l) * 1.6); }
        if (susto > 0.02) { w.copy(x.p).sub(deQue); const l = w.length() || 1; w.z *= 0.35; o.addScaledVector(w, (susto * 60 * Math.exp(-l / 55)) / l); }
        const l = o.length(); if (l > tope) o.multiplyScalar(tope / l); x.v.lerp(o, 1 - Math.exp(-dt * (susto > 0.3 ? 7 - x.sale * 9 : 2.2))); x.p.addScaledVector(x.v, dt); if (x.p.z > -4) x.p.z = -4;
        const va = Math.hypot(x.v.x, x.v.y), hacia = Math.atan2(x.v.y, x.v.x); if (!nace) x.mira = hacia; let g0 = Math.atan2(Math.sin(hacia - x.mira), Math.cos(hacia - x.mira)); const gira = Math.max(-1, Math.min(1, g0)); if (va > 0.6) x.mira += g0 * (1 - Math.exp(-dt * (4 + 6 * susto)));
        x.fase += dt * (4.5 + va * 0.62); e.set(gira * -0.28, -Math.atan2(x.v.z, va + 4) * 0.7, x.mira, "ZYX"); q.setFromEuler(e); m.compose(x.p, q, s.setScalar(x.s)); malla.setMatrixAt(i, m); nado.setXYZW(i, x.fase % 6283.185, 0.10 + Math.min(0.30, va * 0.011), x.tono, 0); }
      nace = true; malla.instanceMatrix.needsUpdate = true; nado.needsUpdate = true;
    },
    /** vuelve a formarlos de una vez, para cuando la vista brinca */
    junta() { nace = false; },
  };
}
