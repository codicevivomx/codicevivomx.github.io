// El ajolote de El canal (Ambystoma mexicanum), hecho por código: 24 cm, 13.3 de cuerpo y 10.8 de cola [PACE 2018, p. 38]; café
// oscuro con manchas, no rosa [PACE]. Una sola malla; se mueve en el sombreador: ondea la cola, late la garganta, levanta la
// cabeza (uAlza), la voltea hacia quien lo mira (uGira), da un paso (uPaso) y abre las branquias (uAbre). uLodo es cuánto lodo
// trae encima. No parpadea: no tiene párpados que se muevan. Mira hacia +x; el lodo donde se apoya está en z = PISO.
// Es igual en todas las calidades: lo que se quita en ligera es lo de alrededor.
import * as THREE from "three";
import { COMUN } from "./sombras.js";

const mezcla = (a, b, k) => a + (b - a) * k, suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** valores entre puntos conocidos, con curva suave @param {number[][]} t @param {number} x @param {number} k */
const tabla = (t, x, k) => { for (let i = 1; i < t.length; i++) if (x <= t[i][0]) return mezcla(t[i - 1][k], t[i][k], suave(t[i - 1][0], t[i][0], x)); return t[t.length - 1][k]; };
// de la nariz a la cola: distancia, medio ancho, alto hacia arriba, alto hacia abajo y altura del centro
const CUERPO = [[0, 0.02, 0.01, 0.01, 1], [0.1, 0.62, 0.22, 0.2, 1], [0.45, 1.25, 0.46, 0.42, 1.02], [1.3, 1.82, 0.76, 0.68, 1.06], [2.7, 2.2, 0.98, 0.84, 1.12], [3.8, 2.05, 1.06, 0.92, 1.18], [4.8, 1.36, 1.02, 0.95, 1.2], [6.5, 1.45, 1.2, 1.1, 1.3], [9.5, 1.6, 1.3, 1.15, 1.3], [12, 1.35, 1.25, 1.05, 1.25], [13.3, 1, 1.35, 0.95, 1.2], [15.5, 0.6, 1.75, 1.05, 1.25], [18.5, 0.36, 1.85, 1.1, 1.3], [21.5, 0.2, 1.35, 0.85, 1.2], [23.4, 0.09, 0.55, 0.4, 1.05], [24, 0.02, 0.05, 0.05, 1]];

/** altura del lodo bajo su panza, en su propia medida: se hunde un poco porque pesa */
export const PISO = 0.34;
export function crearAjolote(uniformes) {
  const pos = [], plega = [], dato = [], idx = [];      // dato: distancia desde la nariz, qué parte es (0 cuerpo, 1 branquia, 2 pata, 3 ojo), peso, extra
  const punto = (x, y, z, s, tipo, peso = 0, extra = 0, p = null) => { pos.push(x, y, z); plega.push(...(p ? [p[0] - x, p[1] - y, p[2] - z] : [0, 0, 0])); dato.push(s, tipo, peso, extra); return pos.length / 3 - 1; };
  const L = 24, cx = (s) => 5 - s;                       // el origen queda debajo del cuello
  { const N = 110, M = 36, base = pos.length / 3;
    for (let i = 0; i <= N; i++) { const s = L * Math.pow(i / N, 1.5), w = tabla(CUERPO, s, 1), hu = tabla(CUERPO, s, 2), hd = tabla(CUERPO, s, 3), z = tabla(CUERPO, s, 4), aleta = suave(11, 15.5, s);
      for (let j = 0; j <= M; j++) { const a = (j / M) * Math.PI * 2, c = Math.cos(a), q = Math.sin(a), n = s < 5 ? 0.78 : 0.9; let y = Math.sign(c) * Math.pow(Math.abs(c), n) * w, h = Math.sign(q) * Math.pow(Math.abs(q), n) * (q > 0 ? hu : hd);
        y *= mezcla(1, 0.25 + 0.75 * Math.pow(Math.abs(c), 1.5), aleta); let zz = z + h;
        for (const l of [1, -1]) { const e = Math.hypot(s - 1.75, y - l * 1.3, zz - 1.6), b = 0.17 * Math.exp(-Math.pow(e / 0.42, 2)); y += l * b * 0.7; zz += b; }      // el bulto de cada ojo
        const hunde = PISO - 0.12; if (zz < hunde + 0.2 && s > 1) { const k = suave(1, 3, s) * suave(16, 13, s), t = hunde + 0.2 - zz; zz = mezcla(zz, hunde + 0.2 * Math.exp(-t / 0.2), k); y *= 1 + 0.07 * k; }      // la panza se aplana contra el lodo
        punto(cx(s), y, zz, s, 0, 0, q); } }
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
  for (const [s, dedos, largo] of [[6.6, 4, 1], [12.2, 5, 1.15]]) for (const l of [1, -1]) { const ade = dedos === 4, h = V(cx(s), l * 0.7, 1.12), codo = V(cx(s) + (ade ? -0.95 : 0.75) * largo, l * 2.75 * largo, 1.42), pie = V(cx(s) + (ade ? 0.55 : -0.15) * largo, l * 3.3 * largo, PISO + 0.24), brazo = curva3(h, codo, pie), ex = ade && l > 0 ? 1 : 0;
    tubo(brazo, (k) => mezcla(0.62, 0.27, Math.pow(k, 0.7)) * (1 + 0.12 * Math.exp(-Math.pow((k - 0.52) * 7, 2))), s, 2, { N: 12, M: 10, extra: ex, peso: (k) => k });
    const mira = l * 0.42 + (ade ? 0 : l * 0.25), palma = pie.clone().add(V(Math.cos(mira) * 0.28, Math.sin(mira) * 0.28, -0.07)), desde = pos.length / 3; bola(palma, 0.46, 0.4, 0.17, mira, s);
    for (let d = 0; d < dedos; d++) { const t = d / (dedos - 1) - 0.5, a = mira + t * (ade ? 1.75 : 2.1), L2 = (ade ? 1.12 : 1.2) * (1 - 0.95 * t * t - 0.12 * Math.abs(t)), b0 = palma.clone().add(V(Math.cos(a) * 0.3, Math.sin(a) * 0.27, 0.02)), f = palma.clone().add(V(Math.cos(a) * (0.36 + L2), Math.sin(a) * (0.36 + L2), -0.1)), nudo = b0.clone().lerp(f, 0.45).add(V(0, 0, 0.17));
      tubo(curva3(b0, nudo, f), (k) => (mezcla(0.145, 0.085, k) + 0.016 * Math.exp(-Math.pow((k - 0.5) * 9, 2))) * Math.sqrt(Math.max(0.001, 1 - Math.pow(Math.max(0, k - 0.82) / 0.18, 2))), s, 2, { M: 7, N: 9, peso: () => 1 }); }
    for (let i = desde; i < pos.length / 3; i++) dato[i * 4 + 3] = ex; }
  // ojos chicos, sin párpados que se noten
  for (const l of [1, -1]) { const base = pos.length / 3, c = V(cx(1.75), l * 1.43, 1.74), r = 0.255, eje = V(0.66, l * 0.64, 0.38).normalize(), e1 = V(0, 0, 1).cross(eje).normalize(), e2 = eje.clone().cross(e1); for (let i = 0; i <= 14; i++) for (let j = 0; j <= 18; j++) { const a = (i / 14) * Math.PI, b = (j / 18) * 6.2832, n = eje.clone().multiplyScalar(Math.cos(a)).addScaledVector(e1, Math.sin(a) * Math.cos(b)).addScaledVector(e2, Math.sin(a) * Math.sin(b)); punto(c.x + n.x * r, c.y + n.y * r, c.z + n.z * r, 1.75, 3, i / 14, 0); }
    for (let i = 0; i < 14; i++) for (let j = 0; j < 18; j++) { const a = base + i * 19 + j, b = a + 19; idx.push(a, b, a + 1, a + 1, b, b + 1); } }

  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("aPlega", new THREE.Float32BufferAttribute(plega, 3)); g.setAttribute("aD", new THREE.Float32BufferAttribute(dato, 4)); g.setIndex(idx); g.computeVertexNormals();
  const u = { ...uniformes, uAlza: { value: 0 }, uAbre: { value: 0 }, uLodo: { value: 1 }, uCola: { value: 0 }, uTic: { value: 0 }, uGira: { value: 0 }, uPaso: { value: 0 } };
  const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: u,
    vertexShader: /* glsl */ `attribute vec3 aPlega; attribute vec4 aD; uniform float uT, uAlza, uAbre, uCola, uTic, uGira, uPaso; varying vec3 vP, vN, vL; varying vec4 vD;
void main() { vec3 p = position, n = normal; float s = aD.x; vD = aD;
  if (aD.y > .5 && aD.y < 1.5) { float ti = pow(max(0., sin(uT * 1.3 + aD.w * .35)), 18.) * uAbre, a = clamp(uAbre * 1.04 - ti * .35 * aD.z + uTic * .4, 0., 1.05); p += aPlega * (1. - a); float punta = clamp((aD.y - 1.3) / .15, 0., 1.), vive = .25 + .75 * uAbre;                                      // el tallo se mece y los filamentos ondean, cada uno a su tiempo
    p.y += (sin(uT * 1.7 + aD.w * 1.3 + aD.z * 3.) * .10 * aD.z + sin(uT * 2.9 + aD.w * 2.1 + aD.z * 9.) * .07 * punta) * vive; p.z += (cos(uT * 1.3 + aD.w + aD.z * 2.) * .09 * aD.z + cos(uT * 2.3 + aD.w * 1.7 + aD.z * 11.) * .06 * punta) * vive; }
  if (aD.y > 1.5 && aD.y < 2.5 && aD.w > .5) { float f = aD.z * aD.z; p.z += sin(uPaso * 3.1416) * .75 * f; p.x += uPaso * .8 * f; }                                    // un paso con la mano de adelante
  float c = smoothstep(9., 24., s); p.y += (sin(s * .30 - uT * 1.4) * .9 * (.25 + uCola) + (s - 12.) * .06) * c * c * 2.2; p.y += sin(s * .22 + .4) * .35;                 // la cola, apenas; el cuerpo, un poco curvo
  if (aD.y < .5 && s < 5.2) { float late = pow(.5 + .5 * sin(uT * 2.1), 1.6) * (.22 + .78 * uAbre); p.z -= late * .20 * smoothstep(1., 3., s) * smoothstep(5.2, 4., s) * max(0., -aD.w) * uAlza; p.y *= 1. + late * .035 * smoothstep(1.6, 3.2, s) * smoothstep(5.2, 4., s); }      // respira: la garganta late, aun escondido
  if (aD.y < .5) p.y *= 1. + .018 * sin(uT * .9) * smoothstep(6., 8., s) * smoothstep(12.5, 10., s);                                                                         // y el costado sube y baja
  float k = smoothstep(7.5, 4., s) * uAlza * .20, C = cos(k), S = sin(k); vec2 q = vec2(p.x + 2.2, p.z - .9); p.x = q.x * C - q.y * S - 2.2; p.z = q.x * S + q.y * C + .9; if (aD.y < 1.5 || aD.y > 2.5) { float g = smoothstep(7.6, 3., s) * uGira, cg = cos(g), sg = sin(g); vec2 r = vec2(p.x + 2.4, p.y); p.x = r.x * cg - r.y * sg - 2.4; p.y = r.x * sg + r.y * cg; n.xy = vec2(n.x * cg - n.y * sg, n.x * sg + n.y * cg); } n.xz = vec2(n.x * C - n.z * S, n.x * S + n.z * C);
  vL = position; vec4 w = modelMatrix * vec4(p, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * n); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: COMUN + /* glsl */ `uniform float uLodo, uAbre; varying vec3 vP, vN, vL; varying vec4 vD;
float grano(vec2 q) { return ruido(q * 9.) * .5 + ruido(q * 19. + 5.) * .32 + ruido(q * 37. + 11.) * .18; }
void main() { vec3 P = vP, N = normalize(vN), V = normalize(P - cameraPosition); if (dot(N, V) > 0.) N = -N; float s = vD.x, lejos = distance(P, cameraPosition), cerca = smoothstep(95., 24., lejos);
  // la piel se dibuja desde arriba y desde los lados, para que no se junte en la nariz
  float lomo = smoothstep(.25, .6, abs(N.z)); vec2 qa = vL.xy, qb = vec2(vL.x, vL.z * 1.2 + 20. * sign(vL.y)), q = mix(qb, qa, lomo);
  float m = mix(nube(qb * 1.35 + 3.), nube(qa * 1.35 + 3.), lomo), f = mix(nube(qb * 4.2), nube(qa * 4.2), lomo), g = mix(ruido(qb * 9.), ruido(qa * 9.), lomo), chica = mix(ruido(qb * 4.9 + 9.), ruido(qa * 4.9 + 9.), lomo);
  vec3 col = mix(vec3(.30, .245, .15), vec3(.43, .36, .215), f);
  float mancha = smoothstep(.475, .60, m + (g - .5) * .20 + (f - .5) * .10); col = mix(col, vec3(.080, .066, .050), mancha * .84);                     // manchas grandes, de orilla deshecha
  col = mix(col, vec3(.10, .082, .058), smoothstep(.70, .79, chica) * .62 * (1. - mancha)); col += vec3(.24, .215, .12) * smoothstep(.80, .93, mix(ruido(qb * 12.), ruido(qa * 12.), lomo)) * .32 * (.4 + .6 * mancha);      // pecas oscuras y puntitos claros
  col = mix(col, vec3(.44, .40, .30), smoothstep(-.15, -.85, vD.w) * .60 * step(vD.y, .5));                                                                                                  // la panza, más clara
  float brillo = .55, moja = 1., gr = grano(q), e = .028; vec2 dg = vec2(gr - grano(q + vec2(e, 0.)), gr - grano(q + vec2(0., e))); vec3 dn = mix(vec3(dg.x, 0., dg.y), vec3(dg, 0.), lomo);
  if (vD.y < .5) {
    float zb = .98 + .10 * smoothstep(.5, 3.2, s) + .15 * smoothstep(2.1, 3.0, s), dz = vL.z - zb, enBoca = smoothstep(3.15, 2.8, s) * smoothstep(.04, .3, s);
    col *= 1. + .20 * enBoca * smoothstep(.17, .06, abs(dz)); col = mix(col, vec3(.030, .022, .018), enBoca * smoothstep(.052, .018, abs(dz)) * .92); N.z += enBoca * sign(dz) * -.38 * smoothstep(.17, .03, abs(dz));      // la boca: una raya fina entre dos labios
    float surco = smoothstep(.80, 1., cos((s - 6.9) * 12.2 + (vL.z - 1.2) * .5)) * smoothstep(6.6, 7.2, s) * smoothstep(12.2, 11.6, s) * smoothstep(.92, .55, abs(vD.w)); col *= 1. - .30 * surco; N.x += surco * .22;                                      // los pliegues del costado
    col *= mix(1., .74, smoothstep(12., 16., s) * smoothstep(.4, .9, abs(vD.w))); float raya = smoothstep(.55, 1., sin(vL.z * 9. + vL.x * 2.6 + f * 5.)) * smoothstep(13., 16., s) * smoothstep(.35, .8, abs(vD.w)); col *= 1. - .16 * raya;      // la aleta, con sus radios
    float na = distance(vec3(vL.x, abs(vL.y), vL.z), vec3(4.72, .52, 1.27)); col *= 1. - .88 * smoothstep(.095, .055, na); col *= 1. + .16 * smoothstep(.17, .11, na) * smoothstep(.07, .11, na);                                       // las narinas
    float ce = distance(vec3(vL.x, abs(vL.y), vL.z), vec3(3.25, 1.43, 1.74)); col *= mix(.52, 1., smoothstep(.25, .40, ce));                                                                                                       // el hueco del ojo
    N = normalize(N + dn * 1.6 * cerca + (vec3(ruido(q * 5.), ruido(q * 5. + 4.), ruido(q * 5. + 8.)) - .5) * .13); }
  else if (vD.y < 1.5) { float fil = step(1.2, vD.y), t = clamp((vD.y - 1.3) / .15, 0., 1.); vec3 tallo = mix(col * .95, vec3(.23, .10, .075), .35 + .35 * vD.z), roja = mix(vec3(.17, .045, .048), vec3(.40, .105, .095), t * (.55 + .45 * g)); col = mix(tallo, roja, fil); brillo = mix(.4, .10, fil); moja = 1. - fil * .8;
    N = normalize(N + dn * 2. * cerca * (1. - fil)); col += vec3(.17, .035, .03) * uAbre * fil * t * .45; }
  else if (vD.y < 2.5) { col = mix(col, vec3(.40, .34, .23), .30 * vD.z * smoothstep(.2, .9, vD.z)); N = normalize(N + dn * 3. * cerca); }
  else { float r = vD.z, an = ruido(vec2(atan(vL.z - 1.74, vL.x - 3.25) * 9., 3.)); col = mix(vec3(.010), mix(vec3(.30, .22, .10), vec3(.66, .52, .24), an), smoothstep(.215, .235, r) * smoothstep(.37, .33, r)); col = mix(col, vec3(.075, .062, .045), smoothstep(.35, .42, r)); brillo = 2.6; }
  // el lodo que trae encima, y el que se le pega abajo, donde se apoya
  float t = uLodo, sucio = smoothstep(1. - t * 1.25, 1.12 - t * 1.05, nube(P.xy * .5) * .55 + .45 * smoothstep(-.3, .9, N.z)) * step(vD.y, 2.5), piso = vL.z - ${PISO.toFixed(2)}; sucio = max(sucio, smoothstep(.34, .02, piso + (g - .5) * .3) * .75 * step(vD.y, 2.5)); col = mix(col, lodo(vec3(P.xy + vec2(P.z, -P.z) * .9, P.z)) * .74, sucio * .95); brillo *= 1. - sucio * .85; moja *= 1. - sucio * .9;
  if (vD.y < .5 || (vD.y > 1.5 && vD.y < 2.5)) col *= mix(.40, 1., smoothstep(-.12, 1.0, piso + max(0., N.z) * .5));                                 // pegado al lodo casi no le llega luz
  vec3 base = col; col = alumbra(col, P, N, brillo * (.55 + .9 * gr));
  // piel húmeda: el brillo de arriba se rompe con el grano y la orilla se aclara
  vec3 R = reflect(V, N); float arriba = pow(max(0., dot(R, normalize(vec3(uSol.xy * .45, .9)))), vD.y > 2.5 ? 60. : 22.), orla = pow(1. - max(0., -dot(V, N)), 3.5); col += (vec3(.72, .86, .66) * arriba * (vD.y > 2.5 ? 1.1 : .46 * (.72 + .55 * gr)) + vec3(.16, .25, .21) * orla * .55) * moja * exp(P.z * .0045);
  if (vD.y > 2.5) { vec3 h = normalize(normalize(vec3(uSol.xy * .3, .95)) - V); col += vec3(1., .98, .90) * smoothstep(.985, .995, dot(N, h)) * .85; }                                                                         // la chispa del ojo
  if (vD.y > .5 && vD.y < 1.5) col += base * vec3(1.5, .5, .4) * uAbre * pow(max(0., dot(V, normalize(vec3(uSol.xy, .4)))) * .5 + .5, 2.) * .45; gl_FragColor = vec4(conAgua(col, P), 1.); }` });
  const malla = new THREE.Mesh(g, m); malla.frustumCulled = false; return { malla, u, triangulos: idx.length / 3 };
}
