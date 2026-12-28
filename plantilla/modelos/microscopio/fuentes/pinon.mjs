// El piñón de la platina y los dientes de su cremallera, por código (sin Blender): un engrane de 12 dientes que entra en ella y rueda con ella.
//     node plantilla/modelos/microscopio/fuentes/pinon.mjs            revisa: cuánto se encima y cuánto juego queda en una vuelta entera
//     node plantilla/modelos/microscopio/fuentes/pinon.mjs --poner    los pone en los cuatro niveles (interactivos/microscopio-demo y modelos/microscopio)
// De dónde sale: la cremallera ya modelada tiene un diente cada 0.8333 mm y la página gira el piñón una vuelta cada 10 mm (demo.js). 10 / 0.8333 = 12 dientes; radio de paso, 10 / 2π = 1.59 mm.
// La cremallera traía dientes de 1.6 mm de hondo, dos veces su paso: ahí no rueda ningún engrane. Conserva su lugar, su largo y sus 53 dientes; lo hondo baja a lo normal para ese paso (módulo 0.265, flancos a 20°).
// La forma de cada diente del piñón la talla la propia cremallera: se rueda el disco junto a ella y se quita lo que se encima.
// El dibujo de Diseño traía 12 dientes y 2.4 mm de radio: con ese radio avanzaría unos 13 mm por vuelta, no 10. Aquí mide 1.9 mm.
// ESQUEMA: es un piñón que funciona, no el plano del de un microscopio en particular. Lo parecido que hay con fuente: un Powell & Lealand de 1865, 12 dientes y 5.1 mm de diámetro (model-engineer.co.uk/?p=730627).
import { fileURLToPath } from "node:url";
import { cargar, THREE } from "../../manos/fuentes/mano-en-node.mjs";
import { readFileSync, writeFileSync } from "node:fs";
import { compactar } from "../../kit-instrumentos/fuentes/compactar-glb.mjs";
import { ponerMalla } from "../../kit-instrumentos/fuentes/cambiar-malla.mjs";

export const DIENTES = 12, VUELTA = 10, PASO = VUELTA / DIENTES, RP = VUELTA / (2 * Math.PI);      // mm
const EJE = [75, -76], LARGO = 4.5, FLECHA = [1.2, 9.8], JUEGO = 0.015, PUNTA = 0.05;      // [y, z] del eje · medio largo del engrane · flecha: radio y medio largo (los de antes) · aire a cada lado del diente y en el fondo
// la cremallera: [distancia al eje, medio ancho del diente] en la cresta y en el fondo. Módulo = paso / π; cresta a un módulo de la línea de paso y fondo a 1.25
const MOD = PASO / Math.PI, T20 = Math.tan(20 * Math.PI / 180), CRESTA = [RP - MOD, PASO / 4 - MOD * T20], FONDO = [RP + 1.25 * MOD, PASO / 4 + 1.25 * MOD * T20], ANTES = [0.81, 2.40], CENTRO = 66.537;      // CENTRO: altura del primer diente
const { sin, cos, PI, abs, hypot, min, max, atan2 } = Math, G = 2 * PI / DIENTES;

/** ¿el punto (u a lo largo, w hacia la cremallera) está dentro de ella? `aire` la engorda */
const dentro = (u, w, aire = 0) => { const v = abs(u - PASO * Math.round(u / PASO)); if (w >= FONDO[0] - (aire ? PUNTA : 0)) return true; const t = (w - CRESTA[0] + (aire ? PUNTA : 0)) / (FONDO[0] - CRESTA[0]); return t >= 0 && v <= CRESTA[1] + (FONDO[1] - CRESTA[1]) * min(1, t) + aire; };
/** radio del engrane en cada ángulo: el mayor que la cremallera deja al rodar. En fase: con el giro en 0, un diente de la cremallera apunta al eje */
function perfil(n = 72) {
  const R = Array(n).fill(0); for (let i = 0; i < n; i++) { const a = i / n * G; let r0 = 2.5; for (let f = -1.25; f <= 1.25; f += 0.004) { const b = a + f - G * Math.round(a / G); for (const k of [-1, 0, 1]) { const c = b + k * G; if (abs(c) > 1.3) continue; for (let r = 0.7; r < r0; r += 0.004) if (dentro(r * sin(c) - RP * f, r * cos(c), JUEGO)) { r0 = r - 0.004; break; } } } R[i] = r0; } return R;
}
/** menos puntos sin que la orilla se mueva más de `t` */
function adelgaza(p, t) { if (p.length < 3) return p; const [a, b] = [p[0], p.at(-1)], l = hypot(b[0] - a[0], b[1] - a[1]) || 1; let m = 0, k = 0; p.forEach((q, i) => { const d = abs((b[0] - a[0]) * (a[1] - q[1]) - (a[0] - q[0]) * (b[1] - a[1])) / l; if (d > m) { m = d; k = i; } }); return m <= t ? [a, b] : [...adelgaza(p.slice(0, k + 1), t).slice(0, -1), ...adelgaza(p.slice(k), t)]; }

/** el contorno completo, en [y, z] desde el eje (mm), ya en la fase del modelo */
export function contorno() {
  const R = perfil(), fase = ((EJE[0] - CENTRO) / PASO) % 1;      // el eje no cae justo en un diente de la cremallera
  const uno = adelgaza([...R, R[0]].map((r, i) => [r * sin(i / R.length * G), r * cos(i / R.length * G)]), 0.012).slice(0, -1).map(([u, w]) => [hypot(u, w), atan2(u, w)]);
  return Array.from({ length: DIENTES }, (_, k) => uno.map(([r, a]) => { const b = a + k * G - fase * G; return [r * sin(b), -r * cos(b)]; })).flat();
}
/** la malla, en metros y en el sistema de micro_pinon (x: el eje). Caras planas: los dientes van con orilla viva */
export function malla(C = contorno()) {
  const p = [], n = [], i = [], cara = (v, N) => { const b = p.length / 3, m = v[0].map((_, e) => { const [q, r, s] = v; const A = r.map((x, j) => x - q[j]), B = s.map((x, j) => x - q[j]); return A[(e + 1) % 3] * B[(e + 2) % 3] - A[(e + 2) % 3] * B[(e + 1) % 3]; }), giro = m[0] * N[0] + m[1] * N[1] + m[2] * N[2] < 0; for (const q of v) { p.push(...q.map((x) => x / 1000)); n.push(...N); } for (let k = 1; k + 1 < v.length; k++) i.push(b, b + (giro ? k + 1 : k), b + (giro ? k : k + 1)); };
  const sale = (a, b) => { const l = hypot(b[0] - a[0], b[1] - a[1]) || 1, m = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l], s = m[0] * (a[0] + b[0]) + m[1] * (a[1] + b[1]) < 0 ? -1 : 1; return [0, m[0] * s, m[1] * s]; };
  const alma = min(...C.map((q) => hypot(...q)));
  C.forEach((a, k) => { const b = C[(k + 1) % C.length]; cara([[-LARGO, ...a], [LARGO, ...a], [LARGO, ...b], [-LARGO, ...b]], sale(a, b)); });
  // tapas: del contorno al centro
  for (const s of [-1, 1]) C.forEach((a, k) => cara([[s * LARGO, 0, 0], [s * LARGO, ...a], [s * LARGO, ...C[(k + 1) % C.length]]], [s, 0, 0]));
  const F = Array.from({ length: 16 }, (_, k) => [FLECHA[0] * sin(k * PI / 8), FLECHA[0] * cos(k * PI / 8)]);
  for (const s of [-1, 1]) { F.forEach((a, k) => { const b = F[(k + 1) % 16]; cara([[s * LARGO, ...a], [s * FLECHA[1], ...a], [s * FLECHA[1], ...b], [s * LARGO, ...b]], sale(a, b)); }); cara(F.map((a) => [s * FLECHA[1], ...a]), [s, 0, 0]); }
  return { p, n, i, alma };
}

/** la cremallera del modelo con sus dientes a la medida, en el sistema de su nodo (m). Si ya los tiene, los deja igual */
async function cremallera(nivel) {
  const N = (await cargar(`interactivos/microscopio-demo/microscopio-${nivel}.glb`)).getObjectByName("micro_cremallera"), p = [], n = [], i = [], altos = [], v = new THREE.Vector3(), u = new THREE.Vector3(), w = new THREE.Vector3(), en = N.getWorldPosition(new THREE.Vector3());
  N.traverse((m) => { if (!m.isMesh) return; const P = m.geometry.attributes.position, Q = m.geometry.attributes.normal, I = m.geometry.index, R = new THREE.Matrix3().getNormalMatrix(m.matrixWorld);
    for (let k = 0; k < I.count; k += 3) {
      const q = [0, 1, 2].map((e) => { v.fromBufferAttribute(P, I.getX(k + e)).applyMatrix4(m.matrixWorld).multiplyScalar(1000); const z = EJE[1] - v.z, diente = Math.round((v.y - CENTRO) / PASO), cual = abs(z - ANTES[0]) < 0.03 ? CRESTA : abs(z - ANTES[1]) < 0.03 ? FONDO : null;
        if (cual) { const d = v.y - CENTRO - diente * PASO; if (diente >= 0 && diente < 53 && abs(d) > 0.03 && (cual === CRESTA || abs(abs(d) - 0.337) < 0.06)) v.y = CENTRO + diente * PASO + Math.sign(d) * cual[1]; v.z = EJE[1] - cual[0]; }
        if (abs(EJE[1] - v.z - CRESTA[0]) < 0.03) altos.push(+v.y.toFixed(2)); return v.toArray(); });
      u.fromArray(q[1]).sub(v.fromArray(q[0])); w.fromArray(q[2]).sub(v).cross(u).negate(); if (w.lengthSq() < 1e-12) continue; w.normalize();      // triángulo aplastado: no se guarda
      const liso = q.every((c) => c[2] < EJE[1] - 0.5); for (let e = 0; e < 3; e++) { i.push(p.length / 3); p.push(q[e][0] / 1000 - en.x, q[e][1] / 1000 - en.y, q[e][2] / 1000 - en.z); n.push(...(liso ? w : v.fromBufferAttribute(Q, I.getX(k + e)).applyMatrix3(R).normalize()).toArray()); }
    } });
  return { p, n, i, altos };
}
/** contra la cremallera de verdad (su malla), en una vuelta: lo más que se encima y lo más que se separa, en mm */
async function revisar(C) {
  const { altos } = await cremallera("alta"), L = []; for (const y of altos.sort((a, b) => a - b)) if (!L.length || y - L.at(-1) > 0.05) L.push(y); const t0 = []; for (let k = 0; k + 1 < L.length; k += 2) t0.push((L[k] + L[k + 1]) / 2);
  let encima = 0, juego = 0;
  const paso = (t0.at(-1) - t0[0]) / (t0.length - 1);
  for (let g = 0; g < 360; g++) {
    const f = g / 360 * 2 * PI, sube = VUELTA * g / 360; let cerca = 9;
    C.forEach((a, k) => { const b = C[(k + 1) % C.length]; for (const e of [0, 0.5]) { const q = [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e], Y = q[0] * cos(f) - q[1] * sin(f), Z = q[0] * sin(f) + q[1] * cos(f), w = -Z, u = EJE[0] + Y - CENTRO - sube; if (w < 0.3) continue; if (dentro(u, w)) { const v = abs(u - PASO * Math.round(u / PASO)); encima = max(encima, CRESTA[1] + (FONDO[1] - CRESTA[1]) * min(1, max(0, (w - CRESTA[0]) / (FONDO[0] - CRESTA[0]))) - v, w - FONDO[0]); } if (w > CRESTA[0]) { const v = abs(u - PASO * Math.round(u / PASO)); cerca = min(cerca, v - CRESTA[1] - (FONDO[1] - CRESTA[1]) * min(1, (w - CRESTA[0]) / (FONDO[0] - CRESTA[0]))); } } });
    juego = max(juego, cerca);
  }
  return { paso, dientes: t0.length, encima, juego };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const C = contorno(), M = malla(C), r = await revisar(C), alto = max(...C.map((q) => hypot(...q)));
  console.log(`cremallera: ${r.dientes} dientes, uno cada ${r.paso.toFixed(4)} mm · piñón: ${DIENTES} dientes, radio ${alto.toFixed(2)} mm por fuera, ${RP.toFixed(2)} de paso y ${M.alma.toFixed(2)} en el fondo · ${M.i.length / 3} triángulos`);
  console.log(`en una vuelta: se encima ${r.encima.toFixed(3)} mm a lo más y el diente más cercano queda a ${r.juego.toFixed(3)} mm a lo más`);
  const mal = abs(r.paso - PASO) > 0.002 || r.encima > 0.01 || r.juego > 0.06; console.log(mal ? "MAL" : "ok"); if (mal) process.exit(1);
  const R = {}; if (process.argv.includes("--poner")) for (const de of ["interactivos/microscopio-demo", "modelos/microscopio"]) for (const n of ["alta", "ligera", "deluxe", "detalle"]) { const f = new URL(`../../../${de}/microscopio-${n}.glb`, import.meta.url), K = R[n] ||= await cremallera(n); console.log(await ponerMalla(f, "micro_cremallera", K)); console.log(await ponerMalla(f, "micro_pinon", { p: M.p, n: M.n, i: M.i })); if (n === "ligera" || n === "alta") writeFileSync(f, await compactar(readFileSync(f)));      /* sin esto se pasan de su tope */ }
}
