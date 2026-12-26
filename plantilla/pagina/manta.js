// Manta: una tela de verdad (nudos unidos por hilos) que cae sobre volúmenes simples, ondea y se deja jalar.
import * as THREE from "three";
import { uSolVista } from "../interactivos/kit/npr.js";
import { azar, ruido, suave } from "./ritmo.js";
import { NACE } from "./formas.js";

const PASO = 1 / 120, G = -9.8, HOLGURA = 0.012, JALON = 0.72, SOPLO = new Float64Array(25);
const VS = /* glsl */ `
varying vec3 vN, vV; varying vec2 vUv; varying float vAlto;
uniform float uGrosor, uAdelante;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vUv = uv; vAlto = (modelMatrix * vec4(position, 1.0)).y;
  mv.xyz += vN * uGrosor;
  gl_Position = projectionMatrix * mv;
  vec4 cerca = projectionMatrix * vec4(mv.xy, mv.z + uAdelante, 1.0); gl_Position.z = cerca.z / cerca.w * gl_Position.w;      // se dibuja donde está, pero gana a lo que la roza por debajo
}`;
const FS = /* glsl */ `
varying vec3 vN, vV; varying vec2 vUv; varying float vAlto;
uniform vec3 uColor, uSol, uTinta, uLuz; uniform float uGrosor; uniform vec2 uPiso, uLado;
void main() {
  float a = smoothstep(uPiso.x, uPiso.y, vAlto) * ${NACE("max(uLuz.r, uLuz.b)")};
  vec2 o = (vUv - 0.5) * uLado, k = abs(o) - uLado * 0.5 + 0.09;                // tela de esquinas redondas
  float orilla = 0.09 - length(max(k, 0.0)) - min(max(k.x, k.y), 0.0); if (orilla < 0.0) discard;
  if (uGrosor > 0.0) { gl_FragColor = vec4(uTinta * min(uLuz, vec3(1.0)), a); return; }
  vec3 n = normalize(vN); bool dentro = !gl_FrontFacing; if (dentro) n = -n;
  float l = dot(n, uSol) * 0.5 + 0.5;
  vec3 sombra = uColor * vec3(0.40, 0.46, 0.66), luz = min(uColor * 1.28 + 0.035, vec3(1.0));
  vec3 c = mix(mix(sombra, uColor, smoothstep(0.30, 0.44, l)), luz, smoothstep(0.66, 0.80, l));
  float pespunte = smoothstep(0.0022, 0.001, abs(orilla - 0.018)) * step(0.42, fract((abs(o.x) > abs(o.y) ? vUv.y : vUv.x) * 46.0));
  c = mix(c, c * 0.8, smoothstep(0.019, 0.017, orilla)); c = mix(c, luz * 1.15, pespunte * 0.7);
  float r = 1.0 - abs(dot(n, normalize(vV)));
  c += uColor * smoothstep(0.62, 0.85, r) * smoothstep(0.45, 0.7, l) * 0.3;
  if (dentro) c *= 0.5;
  gl_FragColor = vec4(c * uLuz, a);
  #include <colorspace_fragment>
}`;

/** alto: desde dónde cae. luz: la del cuarto. x: cuánto se corre a un lado, para que algo asome. cuerpos: [{ x, z, ax, az, alto, escala }] en metros: bloques parados en la columna; ax y az son medio ancho y medio fondo. vecinos: [{ x, z, r, y }] otras columnas. */
export function crearManta({ n = 26, lado, fondo = lado, color, x: corre = 0, cuerpos, vecinos = [], radio, giro = 0.35, piso, tinta, alto = 0, adelante = 0, luz = { value: new THREE.Color(1, 1, 1) } }) {
  const N = n * n, P = new Float32Array(N * 3), A = new Float32Array(N * 3), dx = lado / (n - 1), dz = fondo / (n - 1), hilos = [];
  const cg = Math.cos(giro), sg = Math.sin(giro);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const k = j * n + i, x = (i / (n - 1) - 0.5) * lado + corre, z = (j / (n - 1) - 0.5) * fondo;
    P.set([x * cg - z * sg, alto + 0.02 + 0.004 * ruido(i * 0.9 + j * 1.7), x * sg + z * cg], k * 3);
  }
  // los hilos van en tandas que no comparten nudos: así el procesador resuelve varios a la vez
  const tanda = (di, dj, i0, salto, largo, jala) => { for (let j = 0; j < n - dj; j++) for (let i = i0; i < n; i += salto) if (i + di >= 0 && i + di < n) hilos.push(j * n + i, (j + dj) * n + i + di, largo, jala); }, sesgo = Math.hypot(dx, dz);
  tanda(1, 0, 0, 2, dx, 1); tanda(1, 0, 1, 2, dx, 1); tanda(0, 1, 0, 1, dz, 1); const rectos = hilos.length / 4;
  // los sesgados se resuelven dos veces por paso y los que dan cuerpo, una, con la fuerza que sumarían las cuatro vueltas
  tanda(1, 1, 0, 1, sesgo, 0.51); tanda(-1, 1, 0, 1, sesgo, 0.51); const sesgados = hilos.length / 4; for (let i = 0; i < 4; i++) tanda(2, 0, i, 4, dx * 2, 0.22); tanda(0, 2, 0, 1, dz * 2, 0.22);
  A.set(P);
  const nh = hilos.length / 4, HA = new Uint16Array(nh), HB = new Uint16Array(nh), HL = new Float32Array(nh), HK = new Float32Array(nh);      // por hilo: sus dos puntas, su largo al cuadrado y qué tanto jala
  for (let h = 0; h < nh; h++) { HA[h] = hilos[h * 4] * 3; HB[h] = hilos[h * 4 + 1] * 3; HL[h] = hilos[h * 4 + 2] ** 2; HK[h] = hilos[h * 4 + 3]; }
  // se simula con pocos nudos y se dibuja con el doble, sobre una curva que pasa por todos: orillas y pliegues redondos
  const m = 2 * n - 1, D = new Float32Array(m * m * 3), nor = new Float32Array(m * m * 3), uv = new Float32Array(m * m * 2), idx = [];
  for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
    const k = j * m + i; uv.set([i / (m - 1), j / (m - 1)], k * 2);
    if (i < m - 1 && j < m - 1) idx.push(k, k + m, k + 1, k + 1, k + m, k + m + 1);
  }
  const gruesos = []; for (let j = 0; j < m - 1; j += 2) for (let i = 0; i < m - 1; i += 2) { const k = j * m + i, s = 2 * m; gruesos.push(k, k + s, k + 2, k + 2, k + s, k + s + 2); }      // de lejos bastan los nudos que se simulan
  const fino = new THREE.BufferAttribute(new Uint16Array(idx), 1), grueso = new THREE.BufferAttribute(new Uint16Array(gruesos), 1);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(D, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); geo.setIndex(fino);
  const uAdelante = { value: adelante }; const mat = (grosor, side) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, side, transparent: true,
    uniforms: { uColor: { value: new THREE.Color(color) }, uSol: uSolVista, uTinta: { value: new THREE.Color(tinta) }, uGrosor: { value: grosor }, uAdelante, uLuz: luz, uPiso: { value: new THREE.Vector2(...piso) }, uLado: { value: new THREE.Vector2(lado, fondo) } } });
  const malla = new THREE.Mesh(geo, mat(0, THREE.DoubleSide)), filo = new THREE.Mesh(geo, mat(0.0016, THREE.BackSide));
  malla.frustumCulled = filo.frustumCulled = false; malla.renderOrder = 2; filo.renderOrder = 1;
  const grupo = new THREE.Group(); grupo.add(filo, malla);

  const centro = Math.floor(n / 2), agarre = [];
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) agarre.push((centro + j) * n + centro + i);
  const orilla = [-2, -1, 0, 1, 2].map((i) => (n - 1) * n + centro + i);      // la orilla del frente: de ahí se levanta para asomarse
  let tiron = null, alza = null, resto = 0, reloj = 0, tope = -Infinity, calma = 0, duerme = false, sopla = false, brisa = null, bajo = 0;

  const antes = new Float32Array(N * 3);
  function paso(viento) {
    reloj += PASO; const frena = suave((calma - 0.4) / 1.6); if (frena > 0) antes.set(P);      // al asentarse, los nudos atorados entre dos bordes brincaban sin fin: se frenan poco a poco hasta quedar quietos
    const roce = tiron ? 0.06 : 0.55, aire = 0.986 - 0.1 * suave(calma / 1.5), corrido = reloj * 1.7, desde = Math.floor(-corrido) - 12;
    for (let i = 0; i < 25; i++) SOPLO[i] = azar(desde + i + viento.semilla * 57);      // el mismo ruido() de ritmo.js: toda la tela cae entre unos cuantos valores, se sacan una vez por paso
    for (let k = 0; k < N; k++) {
      const x = k * 3, y = x + 1, z = x + 2, q = P[x] * 5 - corrido + P[z] * 3, i = Math.floor(q), r = q - i, u = r * r * (3 - 2 * r), g = SOPLO[i - desde], ru = i - desde >= 0 && i - desde < 24 ? (g + (SOPLO[i - desde + 1] - g) * u) * 2 - 1 : ruido(q, viento.semilla);
      const f = viento.fuerza * (0.55 + 0.45 * ru) * suave((0.12 - P[y]) / 0.3 + 0.55);
      const vx = (P[x] - A[x]) * aire, vy = (P[y] - A[y]) * aire, vz = (P[z] - A[z]) * aire;
      A[x] = P[x]; A[y] = P[y]; A[z] = P[z];
      P[x] += vx + f * PASO * PASO; P[y] += vy + G * PASO * PASO; P[z] += vz + f * 0.35 * PASO * PASO;
    }
    if (tiron) {
      tiron.t += PASO;
      if (tiron.t < JALON) {                                    // la mano: jala tantito hacia abajo, luego arriba y a un lado
        const u = tiron.t / JALON, s = suave((u - 0.12) / 0.88);
        agarre.forEach((k, i) => {
          const o = tiron.de, x = k * 3;
          P[x] = o[i * 3] + tiron.lado * (0.1 * s + 0.3 * s * s); P[x + 1] = o[i * 3 + 1] - 0.02 * Math.sin(Math.min(u / 0.12, 1) * Math.PI) + 0.4 * s; P[x + 2] = o[i * 3 + 2] + tiron.tira * s;
        });
      }
    } else {
      if (alza) { alza.t += PASO; const s = suave(alza.t / 0.55) - suave((alza.t - 1.9) / 0.6); if (alza.t > 2.5) alza = null; else orilla.forEach((k, i) => { const x = k * 3, o = alza.de; P[x] = o[i * 3]; P[x + 1] = o[i * 3 + 1] + alza.sube * s; P[x + 2] = o[i * 3 + 2] + alza.sube * 0.35 * Math.sin(s * Math.PI / 2); }); }
      for (const k of agarre) { const x = k * 3; P[x] += (P0[x] - P[x]) * 0.3; P[x + 2] += (P0[x + 2] - P[x + 2]) * 0.3; } }     // costura: no se resbala con las horas
    for (let it = 0; it < 4; it++) for (let h = 0, m = it === 0 ? nh : it === 2 ? sesgados : rectos; h < m; h++) {
      const a = HA[h], b = HB[h], ax = P[a], ay = P[a + 1], az = P[a + 2], bx = P[b], by = P[b + 1], bz = P[b + 2];
      const dx = bx - ax, dy = by - ay, dz = bz - az, L = HL[h], e = HK[h] * (0.5 - L / (dx * dx + dy * dy + dz * dz + L)), ex = dx * e, ey = dy * e, ez = dz * e;
      P[a] = ax + ex; P[a + 1] = ay + ey; P[a + 2] = az + ez; P[b] = bx - ex; P[b + 1] = by - ey; P[b + 2] = bz - ez;
    }
    for (let k = 0; k < N; k++) {
      const x = k * 3, y = x + 1, z = x + 2; let toca = false;
      for (const B of cuerpos) {
        const s = B.escala; if (s < 0.05) continue;
        const r = 0.014 * s + HOLGURA, hx = B.ax * s, hz = B.az * s, alto = B.alto * s, qx = P[x] - B.x, qz = P[z] - B.z;
        if (P[y] < -0.02 || P[y] > alto + r) continue;
        const nx = Math.max(-hx, Math.min(hx, qx)), nz = Math.max(-hz, Math.min(hz, qz)), ex = qx - nx, ez = qz - nz, ey = Math.max(0, P[y] - alto), l2 = ex * ex + ey * ey + ez * ez;
        if (l2 >= r * r) continue;
        toca = true;
        if (ex * ex + ez * ez > 1e-12) { const m = r / Math.sqrt(l2); P[x] += ex * (m - 1); P[y] += ey * (m - 1); P[z] += ez * (m - 1); }
        else if (Math.abs(A[x] - B.x) <= hx + r && Math.abs(A[z] - B.z) <= hz + r) P[y] += (alto + r - P[y]) * 0.6;     // estaba encima: el bloque lo levanta
        else if (hx - Math.abs(qx) < hz - Math.abs(qz)) P[x] = B.x + Math.sign(qx) * (hx + r); else P[z] = B.z + Math.sign(qz) * (hz + r);     // venía de lado
      }
      for (const B of vecinos) { const ex = P[x] - B.x, ez = P[z] - B.z, l = Math.hypot(ex, ez), r = B.r + HOLGURA; if (P[y] < B.y && l < r && l > 1e-6) { P[x] = B.x + ex * r / l; P[z] = B.z + ez * r / l; toca = true; } }
      if (P[y] < tope) { P[y] = tope; toca = true; }
      const ro = Math.hypot(P[x], P[z]);
      if (P[y] < HOLGURA && ro < radio + HOLGURA) {
        toca = true;
        if (P[y] > -0.03 || ro < radio * 0.8) P[y] = HOLGURA; else { const m = (radio + HOLGURA) / ro; P[x] *= m; P[z] *= m; }
      }
      if (toca && !tiron) { P[x] += (A[x] - P[x]) * 0.75; P[z] += (A[z] - P[z]) * 0.75; }     // la tela se agarra de lo que toca
      if (toca) { A[x] += (P[x] - A[x]) * roce; A[y] += (P[y] - A[y]) * roce; A[z] += (P[z] - A[z]) * roce; }
    }
    if (frena > 0) for (let k = 0; k < N * 3; k++) P[k] += (antes[k] - P[k]) * frena;
  }
  const P0 = P.slice(); function despertar() { duerme = false; calma = 0; brisa = null; A.set(P); }
  // el punto de en medio de cuatro, a lo largo de una fila (de: dónde empieza, s: salto entre nudos, i: impar)
  function medio(de, s, i) {
    const a = de + (i - 1) * s, b = de + (i + 1) * s, z = de + Math.max(i - 3, 0) * s, c = de + Math.min(i + 3, m - 1) * s, k = de + i * s;
    for (let e = 0; e < 3; e++) D[k + e] = 0.5625 * (D[a + e] + D[b + e]) - 0.0625 * (D[z + e] + D[c + e]);
  }
  // soplo: { fuerza, fase }; la brisa solo mueve el dibujo de lo que cuelga, hacia afuera: al terminar, la tela está justo donde estaba
  function normales(soplo) {
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const k = (j * n + i) * 3, d = (j * m + i) * 6; D[d] = P[k]; D[d + 1] = P[k + 1]; D[d + 2] = P[k + 2];
      if (soplo) { const r = Math.hypot(P[k], P[k + 2]) || 1, u = soplo.fuerza * suave(-P[k + 1] / 0.14) * (0.5 + 0.5 * Math.sin(soplo.fase + P[k] * 9 + P[k + 1] * 7)); D[d] += P[k] / r * u; D[d + 2] += P[k + 2] / r * u; }
    }
    for (let j = 0; j < m; j += 2) for (let i = 1; i < m; i += 2) medio(j * m * 3, 3, i);
    for (let i = 0; i < m; i++) for (let j = 1; j < m; j += 2) medio(i * 3, m * 3, j);
    for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
      const k = (j * m + i) * 3, a = (j * m + Math.min(i + 1, m - 1)) * 3, b = (j * m + Math.max(i - 1, 0)) * 3, c = (Math.min(j + 1, m - 1) * m + i) * 3, e = (Math.max(j - 1, 0) * m + i) * 3;
      const ux = D[a] - D[b], uy = D[a + 1] - D[b + 1], uz = D[a + 2] - D[b + 2], wx = D[c] - D[e], wy = D[c + 1] - D[e + 1], wz = D[c + 2] - D[e + 2];
      const x = wy * uz - wz * uy, y = wz * ux - wx * uz, z = wx * uy - wy * ux, l = Math.hypot(x, y, z) || 1;
      nor[k] = x / l; nor[k + 1] = y / l; nor[k + 2] = z / l;
    }
    geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true;
  }
  return {
    grupo, cuerpos,
    set lejos(si) { const i = si ? grueso : fino; if (geo.index !== i) geo.setIndex(i); },
    set tope(y) { if (y !== tope && Math.max(y, tope) > bajo - 0.004) despertar(); tope = y; },                                  // la repisa del salón: la tela descansa ahí
    get puesta() { return !tiron; },
    get borde() { let x = -Infinity; for (let j = centro - 3; j <= centro + 3; j++) x = Math.max(x, P[(j * n + n - 1) * 3]); return x; },      // hasta dónde llega de ese lado, en medio

    get asoma() { return !!tiron && tiron.t > 0.2; },          // ya se levantó: se puede ver lo de abajo
    get alzada() { return !!alza; },
    /** Se levanta un poco del frente, se asoma lo de abajo y vuelve a caer. */
    asomar(sube) { if (alza || tiron) return; despertar(); alza = { t: 0, sube, de: orilla.flatMap((k) => [P[k * 3], P[k * 3 + 1], P[k * 3 + 2]]) }; },
    get lista() { return !!tiron && tiron.t > 2; },             // ya cayó: se puede quitar
    get dormida() { return duerme; },
    jalar(ladoX, tira = -0.1) { despertar(); uAdelante.value = Math.max(adelante, 0.045); if (!tiron) tiron = { t: 0, lado: ladoX, tira, de: agarre.flatMap((k) => [P[k * 3], P[k * 3 + 1], P[k * 3 + 2]]) }; },
    /** reposo: ya nadie la mueve. Se asienta, se queda quieta de verdad y solo de vez en cuando le llega una brisa. */
    cuadro(dt, viento, reposo = false) {
      if (!reposo) { if (duerme) despertar(); calma = 0; }
      if (duerme) {
        reloj += dt; brisa ??= { t: reloj + 14 + 22 * azar(viento.semilla + reloj), dura: 3 + 1.5 * azar(reloj) };
        const u = (reloj - brisa.t) / brisa.dura; if (u < 0) return; sopla = u < 1;
        normales(sopla ? { fuerza: 0.0055 * Math.sin(u * Math.PI) ** 2, fase: reloj * 2.1 } : null); if (!sopla) brisa = null; return;
      }
      if (reposo) { calma += dt; viento = { ...viento, fuerza: viento.fuerza * (1 - suave(calma / 1.5)) }; if (calma > 2.1) { duerme = true; A.set(P); resto = 0; bajo = Infinity; for (let k = 1; k < N * 3; k += 3) bajo = Math.min(bajo, P[k]); normales(); return; } }
      resto = Math.min(resto + dt, 0.05);
      if (resto < PASO) return; while (resto >= PASO) { resto -= PASO; paso(viento); }
      normales();
    },
  };
}
