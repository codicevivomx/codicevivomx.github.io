// Kit · la sal (carril C, 26 dic 2026): una sola para todas las piezas (la balanza y «La sal que ya no se ve»). La forma y los granos salen de
// aquí; los gramos los manda siempre Ollin. Pruebas: node plantilla/modelos/kit-instrumentos/fuentes/probar-sal.mjs
// MODELO: cada grano dibujado vale por muchos de verdad y mide unas tres veces más (0.9 mm; la sal de mesa anda por 0.3, verificar). La pieza lo dice.
// `datos`: x, y, z, lado por grano, en metros, con el piso en y = 0 y el centro en x = z = 0. Lado 0: no se dibuja.
//
// montoncito({ gramos, semilla, ladera, radio_max }) → { radio, alto(x, z), orilla(angulo), cima }: el bulto, con altura y orilla irregular
// granosDeMonton({ gramos, nivel, semilla, ladera, radio_max, piso }) → { datos, cuantos, monton }: con menos gramos se quitan granos; los demás solo bajan
// granosEnHueco({ gramos, hueco, nivel, semilla }) → { datos, cuantos, monton }: dentro de una cuchara de media esfera de radio `hueco`; y = 0 es su fondo
// granosRegados({ gramos, radio, nivel, semilla, piso }) → { datos, cuantos }: sueltos, juntos al centro y separados afuera
// crearGranosEnAgua({ nivel, radio, agua, gramos, semilla }) → { datos, cuantos, monton, agua, paso(ms, { echados, quedan, giro }) }
// granosQueCaen(vuelo, boca, piso, datos, { vale }) → cuántos
// crearSal({ nivel, gramos }) → { grupo, pinta(datos, cuantos, monton?, piso?), mojada(k), soltar() }: con `monton`, el bulto va debajo de los granos.
//   Una llamada de dibujo por los granos y otra por el bulto. Solo sube datos cuando se llama pinta(): quieta no cuesta.
import * as THREE from "three";
import { uSolVista, uAtenuar } from "./npr.js";

/** @typedef {"ligera" | "media" | "alta" | "deluxe"} Nivel */
/** @typedef {{ radio: number, cima: number, orilla: (a: number) => number, alto: (x: number, z: number) => number, llena?: boolean }} Monton */
export const SAL = { por_gramo: { ligera: 62, media: 62, alta: 150, deluxe: 250 }, tope: { ligera: 500, media: 500, alta: 1200, deluxe: 2000 }, lado: 0.0009,
  apretada: 1.2e6 };                                 // g/m³ de la sal suelta (verificar)
const TAU = Math.PI * 2, C = 0.18, K = Math.sqrt(1 + C * C), SALE = 1.17;      // C: qué tan redonda la punta; SALE: lo más que la orilla se sale del radio
const limita = (/** @type {number} */ v, /** @type {number} */ a, /** @type {number} */ b) => Math.min(b, Math.max(a, v));
const suave = (/** @type {number} */ x) => { const t = limita(x, 0, 1); return t * t * (3 - 2 * t); };
const hacia = (/** @type {number} */ v, /** @type {number} */ a, /** @type {number} */ ms, /** @type {number} */ tau) => v + (a - v) * (1 - Math.exp(-ms / tau));
/** @param {number} semilla */
function dados(semilla) { let s = semilla >>> 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/** de 1 en el centro a 0 en la orilla: ladera recta con la punta redonda */
const perfil = (/** @type {number} */ q) => (q >= 1 ? 0 : (K - Math.sqrt(q * q + C * C)) / (K - C));
const CUERPO = (() => { let v = 0; for (let i = 0; i < 400; i++) { const q = (i + 0.5) / 400; v += perfil(q) * q / 400; } return TAU * v; })();      // volumen con radio 1 y alto 1
/** @param {Nivel} nivel */
const nivelDe = (nivel) => (nivel in SAL.tope ? nivel : "ligera");

/** @param {{ gramos: number, semilla?: number, ladera?: number, radio_max?: number }} o   ladera en grados: 32 seca, 24 bajo el agua (verificar) */
export function montoncito({ gramos, semilla = 7, ladera = 32, radio_max = Infinity }) {
  const azar = dados(semilla * 31 + 5), f = Array.from({ length: 8 }, () => azar() * TAU), empina = Math.tan(ladera * Math.PI / 180) * (K - C);
  const vol = Math.max(0, gramos) / SAL.apretada, radio = Math.min(radio_max / SALE, Math.cbrt(vol / (CUERPO * empina))), cima = radio * empina;
  const orilla = (/** @type {number} */ a) => radio * (1 + 0.07 * Math.sin(2 * a + f[0]) + 0.05 * Math.sin(3 * a + f[1]) + 0.03 * Math.sin(7 * a + f[2]) + 0.02 * Math.sin(12 * a + f[3]));
  return { radio, cima, orilla,
    alto(/** @type {number} */ x, /** @type {number} */ z) {
      if (!radio) return 0;
      const u = x / radio, w = z / radio, q = Math.hypot(u, w) / (orilla(Math.atan2(z, x)) / radio); if (q >= 1) return 0;
      // la punta no queda al centro y la ladera trae derrumbes chicos; los dos se acaban en la orilla
      const qc = Math.hypot(u - 0.1 * Math.cos(f[4]) * (1 - q), w - 0.1 * Math.sin(f[4]) * (1 - q)) / (orilla(Math.atan2(z, x)) / radio);
      return cima * perfil(Math.max(qc, q * 0.6)) * (1 + (1 - q) * (0.09 * Math.sin(5 * u + f[5]) + 0.08 * Math.sin(6 * w + f[6]) + 0.05 * Math.sin(11 * (u + w) + f[7])));
    } };
}

const PLANO = () => 0;
/** @param {{ gramos: number, nivel?: Nivel, semilla?: number, ladera?: number, radio_max?: number, piso?: (x: number, z: number) => number }} o   piso: la altura de donde descansa (un vidrio de reloj) */
export function granosDeMonton({ gramos, nivel = "ligera", semilla = 7, ladera = 32, radio_max = Infinity, piso = PLANO }) {
  const n = nivelDe(nivel), porG = SAL.por_gramo[n], tope = SAL.tope[n], cuantos = Math.min(tope, Math.round(Math.max(0, gramos) * porG)), azar = dados(semilla), datos = new Float32Array(cuantos * 4);
  const monton = montoncito({ gramos, semilla, ladera, radio_max }), empina = Math.tan(ladera * Math.PI / 180) * (K - C), abre = Math.max(1, Math.cbrt(gramos * porG / tope));
  // cada grano llega cuando el montón medía r: ahí se queda, y al crecer o vaciarse solo sube o baja con la ladera
  for (let i = 0; i < cuantos; i++) {
    const r = Math.min(monton.radio, abre * Math.cbrt((i + 1) / porG / SAL.apretada / (CUERPO * empina))), a = azar() * TAU, tipo = azar(), u = azar(), lado = SAL.lado * (0.55 + 0.75 * azar() ** 1.6);
    const q = tipo < 0.42 ? 0.8 + 0.24 * u : tipo < 0.5 ? 1.02 + 0.28 * u * u : Math.sqrt(u) * 0.92;      // los de la orilla la dibujan; unos cuantos ruedan afuera
    const d = Math.min(r * q * (monton.orilla(a) / (monton.radio || 1)), radio_max), x = Math.cos(a) * d, z = Math.sin(a) * d;
    datos.set([x, piso(x, z) + monton.alto(x, z) + lado * 0.45, z, lado], i * 4);
  }
  return { datos, cuantos, monton };
}

/** La sal dentro de una media esfera: superficie casi plana, un poco más alta al centro, hasta la pared. Al quitar gramos baja y se cierra con la curva.
 * shortcut: no hace copete; si se pide más de lo que cabe, se queda al ras. Hacerlo cuando una pieza use cucharas colmadas.
 * @param {{ gramos: number, hueco: number, nivel?: Nivel, semilla?: number }} o */
export function granosEnHueco({ gramos, hueco, nivel = "ligera", semilla = 7 }) {
  const n = nivelDe(nivel), porG = SAL.por_gramo[n], cuantos = Math.min(SAL.tope[n], Math.round(Math.max(0, gramos) * porG)), azar = dados(semilla), datos = new Float32Array(cuantos * 4), rf = dados(semilla * 31 + 5), f = Array.from({ length: 4 }, () => rf() * TAU);
  const hondo = (/** @type {number} */ g) => { const v = g / SAL.apretada; let a = 0, b = hueco; for (let i = 0; i < 24; i++) { const h = (a + b) / 2; if (Math.PI * h * h * (hueco - h / 3) < v) a = h; else b = h; } return g > 0 ? (a + b) / 2 : 0; };
  const pared = (/** @type {number} */ y) => Math.sqrt(Math.max(0, y * (2 * hueco - y))), h = hondo(gramos), radio = pared(h), copa = 0.1 * radio;
  const borde = (/** @type {number} */ a) => Math.min(hueco, h - copa * (0.5 + 0.12 * Math.sin(2 * a + f[0]) + 0.1 * Math.sin(5 * a + f[1]))), orilla = (/** @type {number} */ a) => pared(borde(a));
  const alto = (/** @type {number} */ x, /** @type {number} */ z) => {
    if (!radio) return 0; const a = Math.atan2(z, x), q = Math.min(1, Math.hypot(x, z) / orilla(a)), k = 1 - q * q;
    return borde(a) * (1 - k) + (h + 0.5 * copa) * k + copa * 0.22 * k * q * (Math.sin(6 * x / radio + f[2]) + Math.sin(7 * z / radio + f[3]));
  };
  for (let i = 0; i < cuantos; i++) {      // cada grano llegó cuando la sal iba en ese nivel: al vaciarse solo baja
    const a = azar() * TAU, u = azar(), lado = SAL.lado * (0.55 + 0.75 * azar() ** 1.6), d = Math.max(0, Math.min(pared(hondo(Math.min(gramos, (i + 1) / porG))) * Math.sqrt(u), orilla(a) - lado * 0.8)), x = Math.cos(a) * d, z = Math.sin(a) * d;
    datos.set([x, alto(x, z) + lado * 0.3, z, lado], i * 4);
  }
  return { datos, cuantos, monton: { radio, cima: h + copa, orilla, alto, llena: true } };      // llena: el bulto llega entero a la pared y no echa sombra
}

/** @param {{ gramos: number, radio: number, nivel?: Nivel, semilla?: number, piso?: (x: number, z: number) => number }} o   radio: hasta dónde llega el más lejano */
export function granosRegados({ gramos, radio, nivel = "ligera", semilla = 7, piso = PLANO }) {
  const n = nivelDe(nivel), cuantos = Math.min(SAL.tope[n], Math.round(Math.max(0, gramos) * SAL.por_gramo[n])), azar = dados(semilla + 101), datos = new Float32Array(cuantos * 4), f = [azar() * TAU, azar() * TAU];
  for (let i = 0; i < cuantos; i++) {
    const a = azar() * TAU, lejos = Math.min(1, 0.3 * Math.sqrt(-2 * Math.log(1 - azar() * 0.996))), cola = 1 + 0.35 * Math.sin(a + f[0]) + 0.18 * Math.sin(3 * a + f[1]);      // cae más de un lado, nunca en círculo
    const d = Math.min(radio, radio * lejos * cola), lado = SAL.lado * (0.55 + 0.75 * azar() ** 1.6), x = Math.cos(a) * d, z = Math.sin(a) * d;
    datos.set([x, piso(x, z) + lado / 2, z, lado], i * 4);
  }
  return { datos, cuantos };
}

/** Los granos dentro del agua (de G): se levantan, giran, adelgazan hasta que no se ven y, si se deja de revolver, bajan otra vez al montón.
 * Todos adelgazan lo mismo por segundo: los chicos se acaban primero y nadie desaparece de golpe.
 * @param {{ nivel?: Nivel, radio: number, agua: number, gramos?: number, semilla?: number }} o   metros: radio de adentro del vaso y altura del agua; gramos: lo más que se echa */
export function crearGranosEnAgua({ nivel = "ligera", radio, agua, gramos = 8, semilla = 7 }) {
  const nv = nivelDe(nivel), n = Math.min(SAL.tope[nv], Math.round(gramos * SAL.por_gramo[nv])), azar = dados(semilla), LADO = SAL.lado, ORILLA = radio - LADO, TOPE_Y = agua - LADO;
  const G = Array.from({ length: n }, () => ({ d: 0.35 + 0.95 * azar(), a: azar() * TAU, r: Math.sqrt(azar()), lr: 0.2 + 0.75 * Math.sqrt(azar()), ly: 0.08 + 0.86 * azar(), sube: 0.55 + 0.45 * azar(), pesa: 180 + 260 * azar(), x: 0 }));
  const datos = new Float32Array(n * 4), PASOS = 96, D = 1.3, tabla = new Float64Array(PASOS + 1);
  let de = -1, giro = 0, cuantos = 0, bulto = 0, monton = montoncito({ gramos: 0, semilla, ladera: 24, radio_max: ORILLA });
  /** cuánto queda si todos adelgazaron q: tabla de los primeros m granos, rehecha solo cuando se echa más */
  const rehacer = (/** @type {number} */ m) => { de = m; for (let k = 0; k <= PASOS; k++) { const q = D * k / PASOS; let v = 0; for (let i = 0; i < m; i++) { const e = G[i].d - q; if (e > 0) v += e * e * e; } tabla[k] = v; } };
  const adelgazo = (/** @type {number} */ f) => {
    if (f >= 1 || !tabla[0]) return 0; if (f <= 0) return D;
    const v = f * tabla[0]; let a = 0, b = PASOS; while (b - a > 1) { const m = (a + b) >> 1; if (tabla[m] > v) a = m; else b = m; }
    const p = Math.cbrt(tabla[a]), q = Math.cbrt(tabla[b]); return D * (a + (p > q ? (p - Math.cbrt(v)) / (p - q) : 0)) / PASOS;
  };
  return {
    datos, get cuantos() { return cuantos; }, get monton() { return monton; }, /** rad/s del agua: sigue a la varilla y se frena sola */ get agua() { return giro; },
    /** @param {number} ms @param {{ echados: number, quedan: number, giro: number }} e   gramos que ya cayeron, gramos sin disolver, rad/s de la varilla con su signo */
    paso(ms, e) {
      const m = Math.round(n * limita(e.echados / gramos, 0, 1)); if (m !== de) rehacer(m);
      const q = adelgazo(e.echados > 0 ? limita(e.quedan / e.echados, 0, 1) : 0), sigue = Math.abs(e.giro) > Math.abs(giro);
      giro = hacia(giro, e.giro * 0.7, ms, sigue ? 350 : 900); if (!e.giro && Math.abs(giro) < 0.01) giro = 0;
      const alza = suave((Math.abs(giro) - 0.8) / 4.5); let arriba = 0; for (let i = 0; i < m; i++) arriba += suave(G[i].x);
      // el bulto es lo que sigue en el fondo: se vacía conforme los granos se levantan y vuelve cuando bajan
      const meta = Math.cbrt(Math.max(0, e.quedan * (1 - (m ? arriba / m : 0)))); bulto = Math.abs(meta - bulto) < 1e-3 ? meta : hacia(bulto, meta, ms, 40);      // crece y mengua en unos 100 ms, no de golpe
      monton = montoncito({ gramos: bulto ** 3, semilla, ladera: 24, radio_max: ORILLA }); cuantos = 0;
      for (let i = 0; i < n; i++) {
        const g = G[i], j = i * 4, lado = i < m ? Math.max(0, g.d - q) * LADO : 0; if (lado > 0) cuantos = i + 1;
        g.x = hacia(g.x, alza * g.sube, ms, alza * g.sube > g.x ? g.pesa * 1.4 : g.pesa * 2); const k = suave(g.x);
        g.a += giro * (0.25 + 0.75 * k) * (1.1 - 0.35 * g.lr) * suave(g.x * 6) * ms / 1000;      // solo giran los que el agua ya levantó
        const r0 = g.r * monton.orilla(g.a), rr = Math.min(ORILLA, r0 + (g.lr * ORILLA - r0) * k), x = Math.cos(g.a) * rr, z = Math.sin(g.a) * rr;
        datos[j] = x; datos[j + 1] = Math.min(TOPE_Y, (monton.alto(x, z) + lado / 2) * (1 - k) + g.ly * TOPE_Y * k); datos[j + 2] = z; datos[j + 3] = lado;
      }
      return cuantos;
    },
  };
}

/** Los granos que van cayendo: uno por cada `vale` gramos, sin amontonarse.
 * @param {{ g: number, k: number }[]} vuelo   de crearEchar().vuelo @param {{ x: number, y: number, z: number }} boca @param {number} piso @param {Float32Array} datos @param {{ vale: number, ancho?: number }} o @returns {number} cuántos */
export function granosQueCaen(vuelo, boca, piso, datos, { vale, ancho = 0.004 }) {
  let c = 0, junta = 0; const tope = datos.length / 4;
  for (const v of vuelo) { junta += v.g / vale; while (junta >= 1 && c < tope) {
    junta--; const a = c * 2.4, r = ancho * Math.sqrt(((c * 7) % 11) / 11) * (0.6 + 0.6 * v.k), j = c++ * 4;
    datos[j] = boca.x + Math.cos(a) * r; datos[j + 1] = boca.y - (boca.y - piso) * v.k * v.k; datos[j + 2] = boca.z + Math.sin(a) * r; datos[j + 3] = SAL.lado * (0.7 + 0.5 * ((c * 5 % 7) / 7));
  } }
  return c;
}

// ---------------------------------------------------------------- dibujo
// un grano: un cubito con su sombra de contacto pegada abajo, todo en la misma malla. Gira según su número: siempre igual
const VS_GRANO = /* glsl */ `attribute vec4 grano; attribute float turno, bajo; uniform vec3 uSol; uniform float uMojada; varying vec3 vC; varying float vA; varying vec2 vS;
void main() {
  float a = turno * 6.283, t = (fract(turno * 7.31) - 0.5) * 0.9, h = fract(turno * 13.7); mat2 g = mat2(cos(a), -sin(a), sin(a), cos(a)), l = mat2(cos(t), -sin(t), sin(t), cos(t));
  vec3 p = position, n = normal; vS = vec2(0.0); vA = 1.0;
  if (bajo > 0.5) { vS = p.xz; p.xz = p.xz * 2.3 + vec2(0.42, -0.46); p.y = -0.38; vA = (1.0 - uMojada); vC = vec3(0.05, 0.075, 0.13); }
  else { p *= vec3(1.0, 0.72 + 0.4 * h, 0.8 + 0.35 * fract(h * 5.0)); p.xy = l * p.xy; n.xy = l * n.xy; p.xz = g * p.xz; n.xz = g * n.xz;
    float s = dot(normalize(normalMatrix * n), uSol) * 0.5 + 0.5, luz = smoothstep(0.25, 0.92, s);
    vC = mix(vec3(0.36, 0.43, 0.56), vec3(0.93, 0.95, 0.98), luz) * (0.9 + 0.1 * h); vC = mix(vC, vC * vec3(0.72, 0.79, 0.86), uMojada); }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(grano.xyz + p * grano.w, 1.0); if (grano.w <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`;
// al señalar otra parte, la sal se apaga igual que lo demás (npr.js)
const ATENUA = "gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(mix(gl_FragColor.rgb, vec3(dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114))), 0.7), vec3(0.42), 0.4), uAtenuar);";
const FS_GRANO = /* glsl */ `uniform float uAtenuar; varying vec3 vC; varying float vA; varying vec2 vS;
void main() { float a = vA; if (dot(vS, vS) > 0.0) a *= 0.5 * smoothstep(0.5, 0.12, length(vS)); if (a < 0.01) discard; gl_FragColor = vec4(vC, a);
  ATENUA
  #include <colorspace_fragment>
}`.replace("ATENUA", ATENUA);
// el bulto: sal en sombra, entre grano y grano. Se desvanece en la orilla (sin raya) y sigue como sombra suave del lado contrario al sol
const VS_BULTO = /* glsl */ `attribute vec2 tono; uniform vec3 uSol; uniform float uMojada; varying vec4 vC; varying vec3 vP; varying float vSal;
void main() { vP = position; vSal = 1.0 - tono.y; float s = smoothstep(0.3, 0.95, dot(normalize(normalMatrix * normal), uSol) * 0.5 + 0.5);
  vec3 c = mix(vec3(0.40, 0.47, 0.60), vec3(0.80, 0.84, 0.90), s); vC = vec4(mix(mix(c, c * vec3(0.72, 0.79, 0.86), uMojada), vec3(0.05, 0.075, 0.13), tono.y), tono.x * mix(1.0, 1.0 - uMojada * 0.7, tono.y));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const FS_BULTO = /* glsl */ `uniform float uAtenuar; varying vec4 vC; varying vec3 vP; varying float vSal;
vec2 h(vec2 p) { return fract(sin(vec2(dot(p, vec2(41.3, 289.1)), dot(p, vec2(269.5, 83.3)))) * 43758.5); }
void main() {
  vec2 q = vP.xz / ${(SAL.lado * 0.85).toFixed(6)}, c0 = floor(q), suyo = c0; float d1 = 9.0, d2 = 9.0;      // cada punto es del grano más cercano: revueltos, nunca en cuadrícula
  for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec2 c = c0 + vec2(float(i), float(j)), r = abs(q - c - h(c)); float d = max(r.x, r.y) + 0.35 * min(r.x, r.y); if (d < d1) { d2 = d1; d1 = d; suyo = c; } else if (d < d2) d2 = d; }
  vec2 g = h(suyo + 17.0); float lejos = smoothstep(2.0, 0.7, max(fwidth(q.x), fwidth(q.y))), a = vC.a;
  if (vSal > 0.5) a = mix(a, smoothstep(0.0, 0.08, a - 0.12 - 0.76 * g.y), lejos);      // la orilla se acaba grano por grano
  if (a < 0.01) discard;
  gl_FragColor = vec4(vC.rgb * (1.0 + vSal * lejos * ((g.x - 0.5) * 0.36 - 0.24 * smoothstep(0.16, 0.0, d2 - d1))), a);
  ATENUA
  #include <colorspace_fragment>
}`.replace("ATENUA", ATENUA);
export const HACIA_SOMBRA = [0.67, -0.74];            // en la mesa, lejos del sol de las piezas: (-0.5, 0.78, 0.55)
const AROS = [0, 0.14, 0.28, 0.42, 0.55, 0.67, 0.78, 0.88, 0.95, 1], VUELTA = 48;      // aros del bulto; el último más dos de sombra
/** Los vértices del bulto: x, y, z y (opacidad, es sombra). Aparte para probarlo sin pantalla. @param {Monton} m @param {(x: number, z: number) => number} piso @param {Float32Array} P @param {Float32Array} T */
export function llenarBulto(m, piso, P, T) {
  let i = 0; const S = HACIA_SOMBRA;
  const pon = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ z, /** @type {number} */ a, /** @type {number} */ s) => { P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z; T[i * 2] = a; T[i * 2 + 1] = s; i++; };
  for (const q of AROS) for (let k = 0; k < VUELTA; k++) { const a = k / VUELTA * TAU, r = m.orilla(a) * q, x = Math.cos(a) * r, z = Math.sin(a) * r; pon(x, piso(x, z) + m.alto(x, z) + 0.0002, z, q >= 1 && !m.llena ? 0 : 1, 0); }
  for (const [q, op] of [[0.86, 0.5], [1.03, 0.42], [1.3, 0]]) for (let k = 0; k < VUELTA; k++) { const a = k / VUELTA * TAU, r = m.orilla(a) * q, l = q > 1 ? m.cima * (q > 1.1 ? 0.9 : 0.35) : 0, x = Math.cos(a) * r + S[0] * l, z = Math.sin(a) * r + S[1] * l; pon(x, piso(x, z) + 0.00015, z, m.llena ? 0 : op, 1); }
}
export const VERTICES = (AROS.length + 3) * VUELTA;
export function carasDelBulto() {
  /** @type {number[]} */ const I = []; const aro = (/** @type {number} */ a, /** @type {number} */ b) => { for (let k = 0; k < VUELTA; k++) { const s = (k + 1) % VUELTA; I.push(a * VUELTA + k, a * VUELTA + s, b * VUELTA + k, b * VUELTA + k, a * VUELTA + s, b * VUELTA + s); } };
  aro(AROS.length, AROS.length + 1); aro(AROS.length + 1, AROS.length + 2);      // la sombra primero: el bulto se pinta encima
  for (let a = 0; a < AROS.length - 1; a++) aro(a, a + 1); return I;
}

/** @param {{ nivel?: Nivel, gramos?: number }} o   gramos: lo más que habrá (reserva el lugar una sola vez) */
export function crearSal({ nivel = "ligera", gramos = 8 } = {}) {
  const n = nivelDe(nivel), tope = Math.max(1, Math.min(SAL.tope[n], Math.ceil(gramos * SAL.por_gramo[n]))), grupo = new THREE.Group(), uMojada = { value: 0 };
  const cubo = new THREE.BoxGeometry(1, 1, 1), piso = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), g = new THREE.InstancedBufferGeometry(), J = (/** @type {string} */ k) => new Float32Array([...piso.attributes[k].array, ...cubo.attributes[k].array]);
  g.setAttribute("position", new THREE.BufferAttribute(J("position"), 3)); g.setAttribute("normal", new THREE.BufferAttribute(J("normal"), 3)); g.setAttribute("bajo", new THREE.BufferAttribute(Float32Array.from({ length: 28 }, (_, i) => (i < 4 ? 1 : 0)), 1));
  g.setIndex([.../** @type {any} */ (piso.index).array, ...Array.from(/** @type {any} */ (cubo.index).array, (i) => i + 4)]); cubo.dispose(); piso.dispose();
  const azar = dados(99), lugar = new THREE.InstancedBufferAttribute(new Float32Array(tope * 4), 4).setUsage(THREE.DynamicDrawUsage); g.setAttribute("grano", lugar); g.setAttribute("turno", new THREE.InstancedBufferAttribute(Float32Array.from({ length: tope }, azar), 1)); g.instanceCount = 0;
  const granos = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: VS_GRANO, fragmentShader: FS_GRANO, uniforms: { uSol: uSolVista, uMojada, uAtenuar }, transparent: true })); granos.name = "sal_granos"; granos.renderOrder = 2; granos.raycast = () => {};
  const b = new THREE.BufferGeometry(), P = new THREE.BufferAttribute(new Float32Array(VERTICES * 3), 3), T = new THREE.BufferAttribute(new Float32Array(VERTICES * 2), 2); b.setAttribute("position", P); b.setAttribute("tono", T); b.setIndex(carasDelBulto());
  const bulto = new THREE.Mesh(b, new THREE.ShaderMaterial({ vertexShader: VS_BULTO, fragmentShader: FS_BULTO, uniforms: { uSol: uSolVista, uMojada, uAtenuar }, transparent: true })); bulto.name = "sal_bulto"; bulto.renderOrder = 1; bulto.visible = false;
  // en deluxe la tinta sale de la profundidad (tinta.js): sin escribirla, la sal queda sin contorno
  for (const x of [granos, bulto]) { x.material.depthWrite = n !== "deluxe"; x.geometry.boundingBox = new THREE.Box3(); x.geometry.boundingSphere = new THREE.Sphere(); grupo.add(x); }
  return {
    grupo,
    /** @param {Float32Array} datos @param {number} cuantos @param {Monton | null} [monton] @param {(x: number, z: number) => number} [suelo] */
    pinta(datos, cuantos, monton = null, suelo = PLANO) {
      const c = Math.min(cuantos, tope), caja = /** @type {any} */ (g.boundingBox).makeEmpty(), v = new THREE.Vector3(); lugar.array.set(datos.subarray(0, c * 4)); lugar.needsUpdate = true; g.instanceCount = c; granos.visible = c > 0;
      for (let i = 0; i < c; i++) if (datos[i * 4 + 3] > 0) caja.expandByPoint(v.set(datos[i * 4], datos[i * 4 + 1], datos[i * 4 + 2]));
      caja.min.y = Math.max(caja.min.y - SAL.lado / 2, 0); caja.getBoundingSphere(/** @type {any} */ (g.boundingSphere)); /** @type {any} */ (g.boundingSphere).radius += SAL.lado * 2;
      bulto.visible = !!monton && monton.radio > SAL.lado;
      if (bulto.visible && monton) { llenarBulto(monton, suelo, /** @type {any} */ (P.array), /** @type {Float32Array} */ (T.array)); P.needsUpdate = T.needsUpdate = true; b.computeVertexNormals(); const R = monton.radio * SALE, y = suelo(0, 0);
        /** @type {any} */ (b.boundingBox).set(v.set(-R, y, -R).clone(), v.set(R, y + monton.cima * 1.2, R).clone()); b.boundingSphere?.set(v.set(0, y, 0), R * 2.2); }
    },
    /** @param {number} k 0 seca, 1 mojada */
    mojada(k) { uMojada.value = limita(k, 0, 1); },
    soltar() { grupo.removeFromParent(); for (const x of [granos, bulto]) { x.geometry.dispose(); x.material.dispose(); } },
  };
}
