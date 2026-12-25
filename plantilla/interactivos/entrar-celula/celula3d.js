// La célula por dentro, en 3D (carril B, 23 dic 2026). Se levanta del contorno trazado en la foto, así que por arriba calza con
// ella. Unidades: micrómetros. La foto es el plano z = 0; la célula baja de ahí. La luz viene de abajo, como en el microscopio.
//
// La forma del protoplasto NO es una animación: `poner(V)` recibe el volumen que calcula osmosis.js y busca la forma que tiene
// ese volumen (tabla medida sobre la malla). Con V = 1 está pegada a la pared; con menos, se despega primero por las puntas.
import * as THREE from "three";
import { ABSORBE, PROFUNDO_UM } from "./datos.js";
import { TAM } from "./mezcla-agua.js";
import { GLSL_COMUN, GLSL_FLUJO, glslForma, FS } from "./sombreadores.js";

export const NU = 96, NV = 34;
export const NIVELES = { ligera: { granos: 420, hilos: 260, pasos: 4 }, alta: { granos: 1100, hilos: 620, pasos: 7 }, deluxe: { granos: 1900, hilos: 1000, pasos: 12 } };
const BORDE = 9, PARED = 1.7;                       // hasta dónde baja el corte de la pared y media pared (µm)
const mezcla = (a, b, k) => a + (b - a) * k, limita = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const suave = (a, b, x) => { const t = limita((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const azarDe = (r) => () => (r = (r * 16807) % 2147483647) / 2147483647;      // siempre sale igual

/** contorno cerrado → n puntos a la misma distancia, con curva suave */
function remuestrear(p, n) {
  const fino = [], m = p.length;
  for (let i = 0; i < m; i++) for (let k = 0; k < 12; k++) {
    const t = k / 12, a = p[(i + m - 1) % m], b = p[i], c = p[(i + 1) % m], d = p[(i + 2) % m];
    fino.push([0, 1].map((e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t * t * t)));
  }
  const L = [0];
  for (let i = 1; i <= fino.length; i++) { const a = fino[i - 1], b = fino[i % fino.length]; L.push(L[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
  const largo = L[fino.length], puntos = [];
  for (let i = 0, j = 0; i < n; i++) {
    const s = (largo * i) / n; while (L[j + 1] < s) j++;
    const a = fino[j], b = fino[(j + 1) % fino.length], t = (s - L[j]) / (L[j + 1] - L[j] || 1);
    puntos.push([mezcla(a[0], b[0], t), mezcla(a[1], b[1], t)]);
  }
  return { puntos, largo };
}
const antes = (p, i) => p[(i + p.length - 1) % p.length], sigue = (p, i) => p[(i + 1) % p.length];
function alisar(p, veces) {
  for (let v = 0; v < veces; v++) p = p.map((q, i) => { const a = antes(p, i), b = sigue(p, i); return [q[0] / 2 + (a[0] + b[0]) / 4, q[1] / 2 + (a[1] + b[1]) / 4]; });
  return p;
}
const normales = (p) => p.map((_, i) => { const a = antes(p, i), b = sigue(p, i), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; });
const centroDe = (p) => p.reduce((s, q) => [s[0] + q[0] / p.length, s[1] + q[1] / p.length], [0, 0]);
/** la línea de en medio de una célula larga: las tapas se cierran sobre ella (hacia el centro se encimarían: la célula es curva) */
function espinazo(p, eje) {
  const c = centroDe(p), U = (q) => (q[0] - c[0]) * eje.x + (q[1] - c[1]) * eje.y, W = (q) => -(q[0] - c[0]) * eje.y + (q[1] - c[1]) * eje.x, us = p.map(U), a = Math.min(...us), b = Math.max(...us), N = 24;
  const mid = Array.from({ length: N + 1 }, (_, k) => {
    const u = mezcla(a + 5, b - 5, k / N), v = []; for (let i = 0; i < p.length; i++) { const u0 = us[i], u1 = us[(i + 1) % p.length]; if (u0 > u !== u1 > u) v.push(mezcla(W(p[i]), W(sigue(p, i)), (u - u0) / (u1 - u0))); }
    return (Math.min(...v) + Math.max(...v)) / 2; });
  // una recta (mínimos cuadrados): así los dos lados de cada tapa se cierran sobre la misma línea y no queda rendija
  let sv = 0, su = 0, suu = 0, suv = 0; mid.forEach((v, k) => { const u = k / N - 0.5; sv += v; su += u; suu += u * u; suv += u * v; });
  const m = (suv - (su * sv) / (N + 1)) / (suu - (su * su) / (N + 1)), alto = sv / (N + 1);
  return p.map((q) => { const u = limita(U(q), a + 14, b - 14), v = alto + m * ((u - a - 5) / (b - a - 10) - 0.5); return [c[0] + eje.x * u - eje.y * v, c[1] + eje.y * u + eje.x * v]; });
}
/** el corte de la célula, del ecuador (0) al polo (1), a paso parejo: una superelipse. n = 2 es redonda; n = 6, una caja de orillas suaves */
function perfil(n, ancho, alto) {
  const M = 240, p = Array.from({ length: M + 1 }, (_, k) => { const f = (k / M) * (Math.PI / 2); return [Math.pow(Math.max(0, Math.cos(f)), 2 / n), Math.pow(Math.sin(f), 2 / n)]; }), L = [0];
  for (let k = 1; k <= M; k++) L.push(L[k - 1] + Math.hypot((p[k][0] - p[k - 1][0]) * ancho, (p[k][1] - p[k - 1][1]) * alto));
  return (s) => { const x = s * L[M]; let k = 1; while (k < M && L[k] < x) k++; const f = (x - L[k - 1]) / (L[k] - L[k - 1] || 1); return [mezcla(p[k - 1][0], p[k][0], f), mezcla(p[k - 1][1], p[k][1], f)]; };
}
/** el contorno con altura h: cada renglón se cierra hacia la línea de en medio. De abajo (j = 0) hacia arriba */
function levantar(p, c, h, n, zc) {
  const sal = new Float32Array(NU * NV * 3), f = perfil(n, 18, h / 2);
  for (let j = 0; j < NV; j++) { const s = (2 * j) / (NV - 1) - 1, [x, z] = f(Math.abs(s));
    for (let i = 0; i < NU; i++) sal.set([mezcla(c[i][0], p[i][0], x), mezcla(c[i][1], p[i][1], x), zc + (Math.sign(s) * z * h) / 2], (j * NU + i) * 3); }
  return sal;
}
const cuadrito = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0]), 3)); g.setIndex([0, 1, 2, 1, 3, 2]); return g; };

let ruido = null;
/** 256 × 256 números al azar (la cuenta de azar() en sombreadores.js); la tarjeta los mezcla sola */
function texturaRuido() {
  if (ruido) return ruido; const d = new Uint8Array(65536), f = (x) => x - Math.floor(x);
  for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { let a = f(x * 0.1031), b = f(y * 0.1031), c = a; const s = a * (b + 33.33) + b * (c + 33.33) + c * (a + 33.33); a += s; b += s; c += s; d[y * 256 + x] = f((a + b) * c) * 255; }
  ruido = new THREE.DataTexture(d, 256, 256, THREE.RedFormat, THREE.UnsignedByteType); ruido.wrapS = ruido.wrapT = THREE.RepeatWrapping; ruido.magFilter = ruido.minFilter = THREE.LinearFilter; ruido.needsUpdate = true; return ruido;
}
/** @param {{ contorno: number[][], color: number }} datos
 *  @param {{ nivel?: string, vecinas?: { color: number, dentro: (x: number, y: number) => boolean }[] }} [op] */
export function crearCelula3D(datos, { nivel = "alta", vecinas = [] } = {}) {
  const P = NIVELES[nivel], { puntos, largo } = remuestrear(datos.contorno, NU), n = normales(puntos);
  const cara = puntos.map((q, i) => [q[0] - n[i][0] * PARED, q[1] - n[i][1] * PARED]), c = centroDe(puntos), zc = -PROFUNDO_UM / 2 - 1;
  // el eje largo: hacia donde más se extienden los puntos
  let xx = 0, xy = 0, yy = 0;
  for (const q of puntos) { const a = q[0] - c[0], b = q[1] - c[1]; xx += a * a; xy += a * b; yy += b * b; }
  const ang = 0.5 * Math.atan2(2 * xy, xx - yy), eje = new THREE.Vector3(Math.cos(ang), Math.sin(ang), 0);
  if (eje.y < 0) eje.negate();
  const lado = new THREE.Vector3(-eje.y, eje.x, 0), centro = new THREE.Vector3(c[0], c[1], zc);
  const aLoLargo = (q) => (q[0] - c[0]) * eje.x + (q[1] - c[1]) * eje.y, aLoAncho = (q) => (q[0] - c[0]) * lado.x + (q[1] - c[1]) * lado.y;
  const ls = cara.map(aLoLargo), xMin = Math.min(...ls), xMax = Math.max(...ls), LARGO = xMax - xMin;

  const medio = espinazo(cara, eje), pegada = levantar(cara, medio, PROFUNDO_UM + 2, 6, zc);
  // el protoplasto encogido no tiene esquinas (plasmólisis convexa) y se encoge más a lo largo, como la célula de la foto
  const redonda = alisar(cara, 70).map((q) => { const u = aLoLargo(q) * 0.67, v = aLoAncho(q) * 0.8; return [c[0] + eje.x * u + lado.x * v, c[1] + eje.y * u + lado.y * v]; });
  // la misma línea de en medio, encogida: así los dos lados de la tapa siguen juntos en todos los tamaños
  const punta0 = Math.max(...medio.map((q) => Math.abs(aLoLargo(q)))), punta1 = Math.min(...[1, -1].map((s) => Math.max(...redonda.map((q) => s * aLoLargo(q))))) - 14;
  const medio2 = medio.map((q) => { const u = (aLoLargo(q) * punta1) / punta0, v = aLoAncho(q) * 0.8; return [c[0] + eje.x * u + lado.x * v, c[1] + eje.y * u + lado.y * v]; });
  const chica = levantar(redonda, medio2, PROFUNDO_UM * 0.78, 2.3, zc), tP = new Float32Array(NU * NV * 4), tC = new Float32Array(NU * NV * 4);
  let mayor = 0;
  for (let k = 0; k < NU * NV; k++) {
    const h = Math.abs(aLoLargo([pegada[k * 3], pegada[k * 3 + 1]]));              // primero se sueltan las puntas
    for (let e = 0; e < 3; e++) { tP[k * 4 + e] = pegada[k * 3 + e]; tC[k * 4 + e] = chica[k * 3 + e]; }
    tP[k * 4 + 3] = h; mayor = Math.max(mayor, h);
  }
  for (let k = 0; k < NU * NV; k++) tP[k * 4 + 3] /= mayor;
  const textura = (d, w = NU, h = NV) => { const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; return t; };

  // la misma cuenta que el sombreador: sirve para medir el volumen y para colgar el núcleo, los cordones y los letreros
  let T = 0;
  const pt = (i, j, t) => { const k = (Math.min(NV - 1, j) * NU + ((i % NU) + NU) % NU) * 4, m = suave(0, 1, t * 1.6 - (1 - tP[k + 3]) * 0.6); return [0, 1, 2].map((e) => mezcla(tP[k + e], tC[k + e], m)); };
  function sitio(u, v, t = T) {
    const g = (((u % 1) + 1) % 1) * NU, h = v * (NV - 1), i = Math.floor(g), j = Math.floor(h), f = g - i, k = h - j;
    const A = pt(i, j, t), B = pt(i + 1, j, t), C = pt(i, j + 1, t), D = pt(i + 1, j + 1, t);
    const [x, y, z] = [0, 1, 2].map((e) => mezcla(mezcla(A[e], B[e], f), mezcla(C[e], D[e], f), k));
    return new THREE.Vector3(x, y, z);
  }
  function volumen(t) {
    let s = 0; const o = [c[0], c[1], zc], r = (A) => A.map((x, e) => x - o[e]);
    const tetra = (A, B, C) => A[0] * (B[1] * C[2] - B[2] * C[1]) - A[1] * (B[0] * C[2] - B[2] * C[0]) + A[2] * (B[0] * C[1] - B[1] * C[0]);
    for (let j = 0; j < NV - 1; j++) for (let i = 0; i < NU; i++) { const A = r(pt(i, j, t)), B = r(pt(i + 1, j, t)), C = r(pt(i + 1, j + 1, t)), D = r(pt(i, j + 1, t)); s += tetra(A, B, C) + tetra(A, C, D); }
    return Math.abs(s) / 6;
  }
  // qué tan lejos queda la pared o la membrana de un punto, para que el ojo no las cruce. Una malla con la mitad de los puntos:
  // el vértice más cercano y, de los cuadros que lo rodean, el lugar más cercano. d > 0 es adentro; (x, y, z) apunta hacia adentro
  const NI = NU / 2, FILAS = [...Array.from({ length: NV / 2 }, (_, j) => j * 2), NV - 1], NJ = FILAS.length, mallaP = new Float32Array(NI * NJ * 3), mallaM = new Float32Array(NI * NJ * 3);
  function mallar(m, t) { for (let j = 0; j < NJ; j++) for (let i = 0; i < NI; i++) { const p = pt(i * 2, FILAS[j], t), k = (j * NI + i) * 3; m[k] = p[0]; m[k + 1] = p[1]; m[k + 2] = p[2]; } }
  mallar(mallaP, 0); mallar(mallaM, 0);
  const vA = new THREE.Vector3(), vB = new THREE.Vector3(), vC = new THREE.Vector3(), vP = new THREE.Vector3(), vQ = new THREE.Vector3(), nT = new THREE.Vector3(), nS = new THREE.Vector3(), tri = new THREE.Triangle();
  /** @param {THREE.Vector3} p @param {boolean} pared */
  function cerca(p, pared) {
    const m = pared ? mallaP : mallaM; let mejor = 1e9, kk = 0;
    for (let k = 0; k < NI * NJ; k++) { const x = m[k * 3] - p.x, y = m[k * 3 + 1] - p.y, z = m[k * 3 + 2] - p.z, d = x * x + y * y + z * z; if (d < mejor) { mejor = d; kk = k; } }
    const i0 = kk % NI, j0 = (kk - i0) / NI, saca = (v, i, j) => v.fromArray(m, (j * NI + ((i + NI) % NI)) * 3); mejor = 1e9; nS.set(0, 0, 0);
    for (let j = Math.max(0, j0 - 1); j <= Math.min(NJ - 2, j0); j++) for (let i = i0 - 1; i <= i0; i++) for (let w = 0; w < 2; w++) {
      saca(vA, i, j); if (w) { saca(vB, i + 1, j + 1); saca(vC, i, j + 1); } else { saca(vB, i + 1, j); saca(vC, i + 1, j + 1); }
      tri.set(vA, vB, vC); tri.getNormal(nT); if (nT.lengthSq() < 0.5) continue; tri.closestPointToPoint(p, vQ); const d = vQ.distanceToSquared(p);
      if (d < mejor - 1e-6) { mejor = d; vP.copy(vQ); nS.copy(nT); } else if (d < mejor + 1e-6) nS.add(nT);                     // en una arista cuentan las dos caras
    }
    const s = nS.dot(vQ.copy(p).sub(vP)) <= 0 ? 1 : -1, d = Math.sqrt(mejor) * s; if (mejor > 1e-4) vQ.copy(p).sub(vP).multiplyScalar(1 / d); else vQ.copy(nS).normalize().negate();
    return { d, x: vQ.x, y: vQ.y, z: vQ.z };
  }

  const V1 = volumen(0), tabla = Array.from({ length: 41 }, (_, k) => volumen(k / 40) / V1);
  const tDe = (V) => { for (let k = 1; k <= 40; k++) if (tabla[k] <= V) return limita((k - 1 + (tabla[k - 1] - V) / (tabla[k - 1] - tabla[k] || 1)) / 40); return 1; };

  // de qué color es la vecina que está detrás de cada pedazo de pared (clara o morada): se ve a través de ella
  const detras = new Float32Array(NU * 4), crudo = puntos.map((q, i) => { const x = q[0] + n[i][0] * 9, y = q[1] + n[i][1] * 9, v = vecinas.find((w) => w.dentro(x, y)); return Math.min(1, v ? v.color : 0.5); });
  const quien = puntos.map((q, i) => vecinas.findIndex((w) => w.dentro(q[0] + n[i][0] * 9, q[1] + n[i][1] * 9)));
  for (let i = 0; i < NU; i++) { detras[i * 4] = crudo[i] * 0.4 + (sigue(crudo, i) + antes(crudo, i)) * 0.3; detras[i * 4 + 1] = quien[i] !== sigue(quien, i) ? 1 : 0; detras[i * 4 + 3] = 1; }      // y dónde topa la pared entre dos vecinas

  const U = {
    tRuido: { value: texturaRuido() }, tPared: { value: textura(tP) }, tChica: { value: textura(tC) }, tDetras: { value: textura(detras, NU, 1) }, uT: { value: 0 }, uReloj: { value: 0 }, uConc: { value: 1 }, uColor: { value: datos.color },
    uTecho: { value: zc + PROFUNDO_UM / 2 }, uPiso: { value: zc - PROFUNDO_UM / 2 }, uAbsorbe: { value: new THREE.Vector3(...ABSORBE) }, uEjeX: { value: eje }, uEjeY: { value: lado }, uPasos: { value: P.pasos },
    uFlujo: { value: 0 }, uSal: { value: 0 }, uGota: { value: new THREE.Vector4(0, 0, 0, 0) }, uBano: { value: new THREE.Vector3(0, 0, 0) }, uGolpe: { value: new THREE.Vector2() }, uCae: { value: new THREE.Vector2() }, uTam: { value: new THREE.Vector2(...TAM) }, tMezcla: { value: null }, uLleno: { value: 0 }, uDeshace: { value: 0 }, uHueso: { value: LARGO / 2 - 20 }, uPx: { value: 0.002 }, uVuelta: { value: largo }, uFuera: { value: 0 }, uMedio: { value: centro }, uEjes: { value: new THREE.Vector3(1, 1, 1) },
  };
  let corte = null; const FORMA = glslForma(NU, NV), grupo = new THREE.Group(), caja = new THREE.Sphere(centro.clone(), LARGO);
  const agregar = (geo, o, orden) => {
    const m = new THREE.ShaderMaterial({ depthWrite: !o.transparent, ...o, uniforms: { ...U, ...(o.uniforms || {}) } });
    geo.boundingSphere = caja; const x = new THREE.Mesh(geo, m); x.frustumCulled = false; x.renderOrder = orden; grupo.add(x); return x;
  };

  // una malla de NU × NV que comparten la pared (quieta), el citoplasma y la vacuola: la forma sale de las texturas
  const reja = new THREE.BufferGeometry(); {
    const ij = [], idx = [];
    for (let j = 0; j < NV; j++) for (let i = 0; i <= NU; i++) ij.push(i, j, 0);
    for (let j = 0; j < NV - 1; j++) for (let i = 0; i < NU; i++) { const A = j * (NU + 1) + i, C = A + NU + 1; idx.push(A, A + 1, C + 1, A, C + 1, C); }
    reja.setAttribute("position", new THREE.BufferAttribute(new Float32Array(ij), 3)); reja.setIndex(idx);
  }
  // 1 · la pared: gruesa, de fibras cruzadas [Zhang 2016], iluminada desde abajo
  agregar(reja, { side: THREE.BackSide, vertexShader: FORMA + FS.paredV, fragmentShader: GLSL_COMUN + FS.paredF }, 0);

  // el corte de la pared: lo que se ve al entrar por arriba (gruesa, en láminas) y su cara hasta donde empieza la orilla redonda
  { const g = new THREE.BufferGeometry(), v = [], idx = [], filas = [[-1.6, -0.4], [PARED, -0.4], [PARED, -BORDE - 3]];
    filas.forEach(([d, z], f) => puntos.forEach((q, i) => v.push(q[0] - n[i][0] * d, q[1] - n[i][1] * d, z)) || f);
    for (let f = 0; f < 2; f++) for (let i = 0; i < NU; i++) { const a = f * NU + i, b = f * NU + ((i + 1) % NU); idx.push(a, b, b + NU, a, b + NU, a + NU); }
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(v), 3)); g.setAttribute("aL", new THREE.BufferAttribute(new Float32Array(filas.flatMap((_, f) => puntos.map(() => f))), 1)); g.setIndex(idx);
    corte = agregar(g, { side: THREE.DoubleSide, vertexShader: "attribute float aL; varying float vL; varying vec3 vP; void main() { vL = aL; vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }", fragmentShader: GLSL_COMUN + FS.corteF }, 0); }

  // 2 · los hilos que quedan entre la membrana y la pared al despegarse [Lang-Pauluzzi 2000]
  { const g = new THREE.InstancedBufferGeometry(), s = new Float32Array(P.hilos * 4), az = azarDe(7);
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, -1, 0.5, 0, 1, 0.5, 0, -1, 1, 0, 1, 1, 0]), 3)); g.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4]);
    for (let i = 0; i < P.hilos; i++) s.set([az(), 0.13 + az() * 0.74, az(), az()], i * 4);
    g.setAttribute("aS", new THREE.InstancedBufferAttribute(s, 4)); g.instanceCount = P.hilos;
    agregar(g, { transparent: true, side: THREE.DoubleSide, vertexShader: FORMA + FS.hiloV, fragmentShader: FS.hiloF }, 1); }

  // 3 · la membrana con el citoplasma: una capa delgada con granitos que corren en fila, por carriles y en los dos sentidos
  agregar(reja, { side: THREE.BackSide, transparent: true, vertexShader: FORMA + FS.capaV("0.05"), fragmentShader: GLSL_COMUN + GLSL_FLUJO + FS.membranaF }, 2);
  { const g = cuadrito(), s = new Float32Array(P.granos * 4), az = azarDe(99);
    for (let i = 0; i < P.granos; i++) { const carril = Math.floor(az() * 15); s.set([az(), 0.2 + (carril + az() * 0.35) * 0.041, ((((carril * 7919) % 13) / 13) - 0.4) * 9 * (0.7 + az() * 0.6), 0.35 + az() * az() * 0.95], i * 4); }
    g.setAttribute("aS", new THREE.InstancedBufferAttribute(s, 4)); g.instanceCount = P.granos;
    agregar(g, { transparent: true, vertexShader: FORMA + FS.granoV, fragmentShader: GLSL_COMUN + FS.granoF }, 3); }

  // 4 y 5 · la vacuola: el agua con pigmento entre el ojo y la orilla. Primero quita luz (multiplica) y luego da la suya (suma)
  // antes, solo la profundidad: donde la célula tiene un recodo, la orilla de más atrás no debe pintar otra vez
  agregar(reja, { side: THREE.BackSide, transparent: true, colorWrite: false, depthWrite: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, vertexShader: FORMA + FS.capaV("1.3"), fragmentShader: "void main() { gl_FragColor = vec4(0.); }" }, 3.5);
  agregar(reja, { side: THREE.BackSide, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.DstColorFactor, blendDst: THREE.ZeroFactor, vertexShader: FORMA + FS.capaV("1.3"), fragmentShader: GLSL_COMUN + FS.quitaF }, 4);
  agregar(reja, { side: THREE.BackSide, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, vertexShader: FORMA + FS.capaV("1.3"), fragmentShader: GLSL_COMUN + GLSL_FLUJO + FS.daF }, 5);

  // 6 · los cordones de citoplasma que cruzan la vacuola [Oparka 1990] y 7 · el núcleo, pegado a la orilla
  const R = 8, meta = xMin + LARGO * 0.47;                                          // núcleo de 16 µm: medido en la foto
  let iN = 0; cara.forEach((q, i) => { if (aLoAncho(q) > 0 && Math.abs(aLoLargo(q) - meta) < Math.abs(aLoLargo(cara[iN]) - meta)) iN = i; });
  if (aLoAncho(cara[iN]) <= 0) iN = cara.findIndex((q) => aLoAncho(q) > 0);
  const uN = iN / NU, vN = 0.42, EXTREMOS = [[0.16, 0.72], [0.31, 0.24], [0.52, 0.82], [0.68, 0.3], [0.86, 0.66], [0.44, 0.12]], NC = EXTREMOS.length;
  const tres = () => ({ value: EXTREMOS.map(() => new THREE.Vector3()) }), uA = tres(), uB = tres(), uM = tres(), cordones = { uA, uB, uM };
  { const S = 26, Q = 9, g = new THREE.InstancedBufferGeometry(), p = [], idx = [];
    for (let i = 0; i <= S; i++) for (let j = 0; j <= Q; j++) p.push(i / S, j / Q, 0);
    for (let i = 0; i < S; i++) for (let j = 0; j < Q; j++) { const A = i * (Q + 1) + j; idx.push(A, A + 1, A + Q + 2, A, A + Q + 2, A + Q + 1); }
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(p), 3)); g.setIndex(idx); g.setAttribute("aI", new THREE.InstancedBufferAttribute(new Float32Array(EXTREMOS.map((_, i) => i)), 1)); g.instanceCount = NC;
    agregar(g, { transparent: true, side: THREE.DoubleSide, uniforms: cordones, vertexShader: FS.cordon(NC) + FS.cordonV, fragmentShader: GLSL_COMUN + FS.cordonF }, 6); }
  { const g = cuadrito(), N = Math.round(P.granos / 9), s = new Float32Array(N * 4);
    for (let i = 0; i < N; i++) s.set([i % NC, (i * 0.618) % 1, (i % 3 ? 1 : -1) * (3 + (i % 5)), 0.4 + ((i * 7) % 10) / 14], i * 4);
    g.setAttribute("aS", new THREE.InstancedBufferAttribute(s, 4)); g.instanceCount = N;
    agregar(g, { transparent: true, uniforms: cordones, vertexShader: FS.cordon(NC) + FS.viajeroV, fragmentShader: GLSL_COMUN + FS.viajeroF }, 9); }
  const uC = { value: new THREE.Vector3() }, esfera = new THREE.SphereGeometry(1, 36, 24);
  const nucleo = agregar(esfera, { transparent: true, depthWrite: true, uniforms: { uC }, vertexShader: FS.bolaV, fragmentShader: GLSL_COMUN + FS.nucleoF }, 7);
  const funda = agregar(esfera, { transparent: true, vertexShader: FS.bolaV, fragmentShader: GLSL_COMUN + FS.fundaF }, 8);

  // la membrana vista desde afuera, cuando se encoge y deja al alumno en el hueco
  const deFuera = agregar(reja, { side: THREE.FrontSide, transparent: true, vertexShader: FORMA + FS.capaV("0.0"), fragmentShader: GLSL_COMUN + GLSL_FLUJO + FS.afueraF }, 9.5); deFuera.visible = false;

  // 8 · el agua que cruza la membrana: sale o entra según el signo de dV/dt (las gotitas son una señal, no moléculas)
  { const g = cuadrito(), N = Math.round(P.granos / 2.4), s = new Float32Array(N * 4), az = azarDe(5);
    for (let i = 0; i < N * 4; i++) s[i] = az();
    g.setAttribute("aS", new THREE.InstancedBufferAttribute(s, 4)); g.instanceCount = N;
    agregar(g, { transparent: true, vertexShader: FORMA + FS.aguaV, fragmentShader: FS.aguaF }, 10); }

  function colgar() {
    const p = sitio(uN, vN), q = centro.clone().sub(p).setZ(0).normalize();
    uC.value.copy(p).addScaledVector(q, R * 0.74 + 0.8);
    nucleo.position.copy(uC.value); nucleo.lookAt(uC.value.clone().add(q)); nucleo.scale.set(R, R, R * 0.76);      // un poco aplastado contra la orilla
    funda.position.copy(nucleo.position); funda.quaternion.copy(nucleo.quaternion); funda.scale.copy(nucleo.scale).multiplyScalar(1.17);
    EXTREMOS.forEach(([u, v], i) => {
      const b = sitio(u, v), a = i < 4 ? uC.value.clone().addScaledVector(b.clone().sub(uC.value).normalize(), R * 0.8) : sitio(EXTREMOS[i - 4][0] + 0.09, 0.45);
      uA.value[i].copy(a); uB.value[i].copy(b); uM.value[i].copy(a).add(b).multiplyScalar(0.5).lerp(centro, 0.32); uM.value[i].z += i % 2 ? 4 : -4;
    });
  }
  // dónde queda la punta del protoplasto del lado por el que se entra: ahí va el letrero de la vacuola
  let iP = 0; ls.forEach((l, i) => { if (l < ls[iP]) iP = i; }); const punta = () => { const p = sitio(iP / NU, 0.5); return (p.x - c[0]) * eje.x + (p.y - c[1]) * eje.y; };
  let ultimo = -1;
  /** la forma que tiene ese volumen (1 = llena) @param {number} V */
  function poner(V) {
    if (V === ultimo) return T; ultimo = V; T = tDe(V); mallar(mallaM, T); U.uT.value = T; U.uConc.value = 1 / V; colgar();
    const m = suave(0, 1, T); U.uEjes.value.set(mezcla(LARGO * 0.5, -aLoLargo(redonda[iP]), m) * 1.02, mezcla(21, 15.5, m), mezcla(PROFUNDO_UM / 2, PROFUNDO_UM * 0.39, m)); return T;
  }
  /** dónde quedó el ojo: adentro del protoplasto o en el hueco @param {boolean} f @param {boolean} arriba */
  function ojo(f, arriba) { U.uFuera.value = f && !arriba ? 1 : 0; deFuera.visible = f && !arriba; if (corte) corte.visible = arriba; }
  /** un punto sobre el eje largo @param {number} u @param {number} [z] */
  const enEje = (u, z = 0) => { const p = centro.clone().addScaledVector(eje, u); p.z += z; return p; };
  poner(1);
  return {
    techo: zc + PROFUNDO_UM / 2, grupo, U, centro, eje, ojo, enEje, cerca, punta, lado, LARGO, xMin, xMax, poner, sitio, tabla, volumen: V1, nucleo: uC.value, radioNucleo: R, contorno: puntos, anclaNucleo: [uN, vN], medios: uM.value,
    triangulos: () => grupo.children.reduce((s, m) => s + (/** @type {any} */ (m).geometry.index.count / 3) * (/** @type {any} */ (m).geometry.isInstancedBufferGeometry ? /** @type {any} */ (m).geometry.instanceCount : 1), 0),
    soltar() { for (const m of /** @type {any[]} */ (grupo.children)) { m.geometry.dispose(); m.material.dispose(); } U.tPared.value.dispose(); U.tChica.value.dispose(); U.tDetras.value.dispose(); },
  };
}
