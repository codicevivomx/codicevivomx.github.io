// cabello.mjs — los peinados finos de los alumnos: muchos mechones delgados que salen de su raíz y acaban en punta. Lo usa alumno.mjs con ASPECTOS=1.
// Cada mechón es su propio tubo aplanado: nada se funde con el de al lado, así que no quedan pedazos raros entre dos puntas.
// Todo en el espacio del alumno (mide 1; el centro de la cabeza está en [0, 0.79, -0.014]).
import { elipsoide, mechon, une, quita, anillo, arruga, limitar } from "./volumen.mjs";
const { sin, cos, atan2, hypot, PI, max, min } = Math;
const resta = (a, b) => a.map((v, i) => v - b[i]), punto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unidad = (a) => { const l = hypot(...a) || 1; return a.map((v) => v / l); }, mezcla = (a, b, t) => a + (b - a) * t, suave = (t) => { t = limitar(t); return t * t * (3 - 2 * t); };
const az = (n) => { const s = sin(n * 91.7 + 3.1) * 43758.5; return s - Math.floor(s); }, C = [0, 0.79, -0.014], R = [0.172, 0.157, 0.163];
const pasosDe = (n, a, b, f) => Array.from({ length: n }, (_, i) => f(n < 2 ? a : a + (b - a) * i / (n - 1), i));
let turno = 0;

/** Un mechón: por dónde va, qué tan ancho es en cada punto (acaba en punta) y qué tan aplanado contra la cabeza. */
export function mecha(puntos, anchos, { plano = 0.55, lados = 8, largos = 14 } = {}) {
  const f = mechon(puntos, anchos.map((a) => a * 0.8), 0.003, 4), n = puntos.length, en = (L, i) => L[max(0, min(n - 1, i))];
  const curva = (t) => { const s = t * (n - 1), i = min(n - 2, Math.floor(s)), u = s - i, [a, b, c, d] = [en(puntos, i - 1), en(puntos, i), en(puntos, i + 1), en(puntos, i + 2)]; return [0, 1, 2].map((e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * u + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * u * u + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * u ** 3)); };
  const ancho = (t) => { const s = t * (n - 1), i = min(n - 2, Math.floor(s)), u = s - i; return mezcla(anchos[i], anchos[i + 1], u * u * (3 - 2 * u) * 0.5 + u * 0.5); };
  return Object.assign(f, { tubos: [{ curva, ancho, plano, lados, largos, tono: az(++turno) }] });
}
/** Varios mechones juntos, sin fundirse. */
export const haz = (...m) => Object.assign(une(0, ...m), { tubos: m.flatMap((x) => x.tubos) });
/** Un mechón grande repartido en «n» delgados que van juntos y se abren hacia la punta: eso le quita lo macizo. */
export function abanico(puntos, anchos, n, { abre = 0.5, plano = 0.55, desigual = 0.12, ...resto } = {}) {
  const lado = unidad(cruz(unidad(resta(puntos.at(-1), puntos[0])), unidad(resta(puntos[Math.floor(puntos.length / 2)], [0, min(0.79, puntos[Math.floor(puntos.length / 2)][1]), -0.014]))));
  return haz(...pasosDe(n, -1, 1, (k, i) => { k = n < 2 ? 0 : k; const q = az(i * 7.3 + turno), corto = 1 - desigual * (0.3 * Math.abs(k) + 0.7 * q);
    const P = puntos.map((_, j) => { const t = j / (puntos.length - 1) * corto * (puntos.length - 1), a = min(puntos.length - 2, Math.floor(t)), u = t - a, p = puntos[a].map((v, e) => mezcla(v, puntos[a + 1][e], u)), w = mezcla(anchos[a], anchos[a + 1], u) + 0.004, s = j / (puntos.length - 1), d = k * (w * 0.62 + abre * 0.03 * s * s) + 0.0025 * sin(s * 5 + q * 20) * s, fuera = unidad(resta(p, [0, min(0.79, p[1]), -0.014])), z = (0.004 * (1 - k * k) + 0.003 * (q - 0.5)) * (1 - 0.4 * s); return p.map((v, e) => v + lado[e] * d + fuera[e] * z); });
    return mecha(P, anchos.map((w, j) => { const s = j / (anchos.length - 1); return w * (n < 2 ? 1 : 1.25 / Math.sqrt(n)) * (s > 0.98 ? 0.04 : 1 - 0.35 * s); }), { plano, ...resto }); }));
}

// ---------------------------------------------------------------- la cabeza
const casco = (e = 1) => elipsoide([0, 0.79, -0.014], [0.176 * e, 0.162 * e, 0.168 * e]), abre = (y = 0.7, r = [0.148, 0.128, 0.16], z = 0.165) => elipsoide([0, y, z], r);
const base = (e, hueco, nuca, rumbo) => Object.assign(quita(0.02, casco(e), hueco, nuca), { rumbo });      // lo que se ve entre un mechón y otro
const sobre = (d, e) => { const u = unidad(d); return [0, 1, 2].map((i) => C[i] + u[i] * (R[i] + 0.006) * e); };
/** Un mechón que va por la cabeza de una dirección a otra, rodeando por el lado «hacia». */
const recorre = (d0, d1, hacia, e = 1, n = 7, hunde = 0) => pasosDe(n, 0, 1, (t) => sobre([0, 1, 2].map((i) => mezcla(d0[i], d1[i], t) + hacia[i] * sin(PI * t)), e + 0.014 * sin(PI * t) - hunde * (1 - t) ** 6));      // «hunde»: la raíz nace debajo de la capa de abajo; si no, de perfil la raya se ve como peine
const CAJA = [[-0.225, 0.62, -0.225], [0.225, 1.0, 0.2]], LADOS = [1, -1];

/** La banda de los rizos: una cinta acostada sobre la cabeza, hecha vuelta por vuelta. Cortada de un volumen, su orilla salía dentada. */
function banda(e = 1.115, alto = 0.021, grueso = 0.009, V = 96, L = 14) {
  const p = [], n = [], i = [], S = [0.176 * e, 0.162 * e, 0.168 * e], lomo = (x) => Math.sign(x) * Math.abs(x) ** 0.7;
  for (let v = 0; v < V; v++) {
    const a = v / V * 2 * PI; let y = 0.9, r, z;
    for (let k = 0; k < 8; k++) { r = Math.sqrt(1 - ((y - 0.79) / S[1]) ** 2); z = -0.014 + S[2] * r * sin(a); y = 0.905 + 0.0275 * suave((z - 0.02) / 0.1) - 0.24 * max(0, 0.05 - z); }
    const x = S[0] * r * cos(a), fuera = unidad([x / S[0] ** 2, (y - 0.79) / S[1] ** 2, (z + 0.014) / S[2] ** 2]), sube = unidad(cruz(fuera, unidad([-S[0] * sin(a), 0, S[2] * cos(a)]))).map((q, _, s) => q * Math.sign(s[1]));
    for (let l = 0; l < L; l++) { const b = l / L * 2 * PI, u = lomo(cos(b)), w = lomo(sin(b)); [x, y, z].forEach((c, k) => p.push(c + fuera[k] * grueso * u + sube[k] * alto * w)); n.push(...unidad([0, 1, 2].map((k) => fuera[k] * cos(b) / grueso + sube[k] * sin(b) / alto))); const m = (v + 1) % V * L, c = v * L, d = (l + 1) % L; i.push(c + l, c + d, m + l, c + d, m + d, m + l); }
  }
  return Object.assign(elipsoide([0, 0.79, -0.014], S), { hecha: { p, n, i } });
}

export function peinados({ copete }) {
  const P = {};
  const caraT = abre(0.682, [0.146, 0.136, 0.16]), caraC = abre(0.7, [0.15, 0.142, 0.165]);

  // ---- trenza: raya en medio; cada lado cae y se va hacia la nuca
  P.trenza = { partes: [
    [base(0.955, caraT, elipsoide([0, 0.62, -0.02], [0.13, 0.085, 0.11]), "x"), "cabeza", CAJA, 0.021],
    [haz(...LADOS.flatMap((s) => pasosDe(23, 0.98, -1.25, (a, i) => { const atras = (0.98 - a) / 2.23, q = az(i * 3.7 + s); return mecha(recorre([s * 0.015, cos(a), sin(a)], [s * mezcla(0.62, 0.16, atras), mezcla(-0.34, -0.42, atras) - 0.10 * q, mezcla(-0.42, -0.95, atras)], [s * mezcla(1.15, 0.5, atras), 0.10, mezcla(0.05, -0.25, atras)], 1 + 0.018 * (q - 0.4), 7, 0.075), [0.006, 0.013, 0.016, 0.017, 0.015, 0.009, 0.0008], { plano: 0.42 }); }))), "cabeza"],
    [haz(...LADOS.map((s) => abanico([[s * 0.010, 0.930, 0.044], [s * 0.056, 0.903, 0.106], [s * 0.126, 0.842, 0.112], [s * 0.165, 0.762, 0.066], [s * 0.163, 0.690, 0.056]], [0.006, 0.020, 0.023, 0.015, 0.001], 5, { abre: 0.35 }))), "cabeza"],
  ], extra: [] };
  // ---- chongo: todo sube desde la orilla del cabello hasta el nudo
  const nucaC = elipsoide([0, 0.62, -0.05], [0.12, 0.085, 0.13]);
  P.chongo = { partes: [
    [base(0.965, caraC, nucaC, "y"), "cabeza", CAJA, 0.021],
    [haz(...Array.from({ length: 40 }, (_, i) => { const b = (i + 0.5) / 40 * 2 * PI, q = az(i * 5.1), en = (t) => { const g = b + 0.10 * sin(t * 2.2 + q * 6); return [0.171 * sin(t) * cos(g), 0.79 + 0.160 * cos(t), -0.014 + 0.163 * sin(t) * sin(g)]; }; let t0 = 1.98 - 0.10 * q; while (t0 > 0.7 && (caraC(...en(t0)) < 0.006 || nucaC(...en(t0)) < 0.004)) t0 -= 0.02; return mecha(pasosDe(6, t0, 0.05, en), [0.003, 0.013, 0.019, 0.021, 0.017, 0.007], { plano: 0.42 }); })), "cabeza"],
    [haz(...LADOS.map((s) => abanico([[s * 0.157, 0.80, 0.042], [s * 0.168, 0.738, 0.040], [s * 0.160, 0.668, 0.054]], [0.011, 0.010, 0.003], 2, { abre: 0.25 }))), "cabeza"],
    // el fleco, de lado
    [haz(abanico([[-0.075, 0.936, 0.045], [-0.010, 0.932, 0.114], [0.070, 0.894, 0.137], [0.137, 0.822, 0.112], [0.170, 0.725, 0.062]], [0.012, 0.026, 0.026, 0.019, 0.004], 5, { abre: 0.4 }), abanico([[-0.070, 0.930, 0.060], [-0.035, 0.908, 0.130], [0.020, 0.878, 0.154], [0.088, 0.834, 0.149]], [0.010, 0.017, 0.015, 0.003], 3, { abre: 0.35 }), abanico([[-0.085, 0.930, 0.030], [-0.124, 0.888, 0.076], [-0.157, 0.820, 0.068], [-0.169, 0.735, 0.040]], [0.012, 0.020, 0.016, 0.003], 4, { abre: 0.35 })), "cabeza"],
  ], extra: [] };
  // ---- corto: rapado a los lados y parado de enfrente
  P.corto = { partes: [
    [Object.assign(quita(0.012, casco(0.945), abre(0.7, [0.15, 0.158, 0.165]), elipsoide([0, 0.6, -0.05], [0.16, 0.12, 0.16])), { rumbo: "y" }), "cabeza", [[-0.19, 0.62, -0.2], [0.19, 0.98, 0.19]], 0.016],
    [haz(...pasosDe(11, -0.118, 0.112, (x, i) => { const h = 1 - ((x - 0.005) / 0.135) ** 2, q = az(i * 2.9); return abanico([[x * 0.9, 0.900, -0.085], [x, 0.938 + 0.014 * h, -0.012], [x * 1.05 + 0.006, 0.914 + 0.034 * h, 0.074], [x * 1.1 + 0.018, 0.922 + 0.050 * h, 0.122 + 0.012 * q], [x * 1.12 + 0.036, 0.952 + 0.060 * h + 0.010 * q, 0.130 + 0.010 * q]], [0.012, 0.021, 0.021, 0.014, 0.002], 2, { abre: 0.45, plano: 0.75, desigual: 0.2 }); })), "cabeza"],
    [haz(...pasosDe(22, 0, 21, (i) => { const f = Math.floor(i / 8), x = ((i % 8) - 3.5) / 3.5 * (0.105 - 0.014 * f), z = [-0.055, -0.095, -0.13][f], y = [0.936, 0.915, 0.872][f] - 0.6 * x * x / 0.12, q = az(i * 4.3); return mecha([[x, y - 0.006, z + 0.022], [x * 1.08, y + 0.010, z - 0.008], [x * 1.18 + 0.008 * (q - 0.5), y - 0.012, z - 0.044]], [0.010, 0.017, 0.001], { plano: 0.7, largos: 12 }); })), "cabeza"],
  ] };
  // ---- rizos: cada uno es una vuelta y media que sale de la cabeza
  const rizo = ([x, y, z], r, k) => { const n = unidad([(x - C[0]) / R[0], (y - C[1]) / R[1], (z - C[2]) / R[2]]), a = unidad(cruz(n, Math.abs(n[1]) < 0.8 ? [0, 1, 0] : [1, 0, 0])), b = cruz(n, a), giro = az(k) * 6.28, s = az(k + 0.5) > 0.5 ? 1 : -1; return haz(...[0, 1].map((e2) => mecha(pasosDe(13, 0, 1, (t) => { const g = giro + e2 * 0.9 + s * t * (9.2 + 1.6 * e2), q = r * mezcla(0.92 - 0.30 * e2, 0.14, t ** 1.1), h = r * (mezcla(-0.55, 0.70, t) + 0.26 * e2); return [x, y, z].map((v, e) => v + a[e] * q * cos(g) + b[e] * q * sin(g) + n[e] * h); }), pasosDe(13, 0, 1, (t) => r * mezcla(0.27, 0.02, t ** 3)), { plano: 0.9, lados: 5, largos: 23 }))); };
  P.rizos = { partes: [
    [Object.assign(quita(0.02, casco(0.975), abre(0.695), elipsoide([0, 0.62, -0.05], [0.13, 0.09, 0.14])), { rumbo: "y" }), "cabeza", CAJA, 0.021],
    [haz(...Array.from({ length: 124 }, (_, i) => { const y = 1 - 1.24 * (i + 0.5) / 124, a = i * 2.39996, r = Math.sqrt(max(0, 1 - y * y)); return [[r * cos(a) * 0.174, 0.79 + y * 0.168, r * sin(a) * 0.166 - 0.014], 0.022 + 0.008 * az(i + 1) + 0.005 * max(0, y)]; }).filter(([[x, y, z]]) => !(z > 0.045 && y < 0.845 - 0.2 * Math.abs(x)) && !(Math.abs(x) > 0.12 && z > -0.03 && y < 0.77) && y > 0.665).map(([p, r], k) => rizo(p, r, k))), "cabeza"],
  ] };

  // ---- lo que se suelta y se recoge
  /** la espalda: dos cortinas de mechones que rodean el cuello; la de atrás tapa los huecos de la de afuera */
  const espalda = (n, X, puntosDe, w) => haz(...[0, 1].flatMap((capa) => pasosDe(n - capa * 4, -X, X, (x, i) => { const q = az(i * 2.3 + capa * 17), P = puntosDe(x, q).map(([a, b, c], j) => [a * (1 - 0.05 * capa), b + (j ? 0 : -0.01 * capa), c + 0.016 * capa + 0.07 * (1 - 0.17 * j) * (a / 0.19) ** 2]); return mecha(P, w.map((v) => v * (0.9 + 0.25 * q)), { plano: 0.5, largos: 16 }); })));
  P.suelto_chongo = { partes: [
    [espalda(22, 0.125, (x, q) => [[x * 0.12, 0.938, -0.040], [x * 0.78, 0.932 - 1.3 * x * x, -0.128], [x * 1.14, 0.84, -0.190], [x * 1.32, 0.72, -0.196], [x * 1.33, 0.60, -0.189 + 0.006 * q], [x * 1.30 + 0.014 * (q - 0.5), 0.482 + 0.045 * q, -0.176]], [0.004, 0.015, 0.018, 0.018, 0.012, 0.0006]), "cabeza"],
    [haz(...LADOS.map((s) => abanico([[s * 0.150, 0.83, -0.02], [s * 0.178, 0.74, 0.008], [s * 0.167, 0.64, 0.040], [s * 0.152, 0.55, 0.080], [s * 0.137, 0.482, 0.096]], [0.018, 0.024, 0.024, 0.018, 0.003], 5, { abre: 0.5 }))), "cabeza"]] };
  P.suelto_trenza = { partes: [
    [espalda(22, 0.130, (x, q) => [[x * 0.12, 0.938, -0.040], [x * 0.78, 0.932 - 1.3 * x * x, -0.130], [x * 1.12, 0.82, -0.194], [x * 1.25 + 0.006 * sin(q * 9), 0.69, -0.198], [x * 1.22 - 0.006 * sin(q * 9), 0.56, -0.192], [x * 1.16 + 0.014 * (q - 0.5), 0.418 + 0.055 * q, -0.176]], [0.004, 0.015, 0.018, 0.018, 0.012, 0.0006]), "cabeza"],
    [haz(...LADOS.map((s) => abanico([[s * 0.146, 0.832, 0.066], [s * 0.172, 0.738, 0.066], [s * 0.158, 0.640, 0.122], [s * 0.131, 0.555, 0.150], [s * 0.113, 0.470, 0.148]], [0.005, 0.021, 0.020, 0.012, 0.0015], 5, { abre: 0.45 }))), "cabeza"]] };
  P.suelto_rizos = { partes: [[haz(...[[-0.105, 0.852, 0.108, 0.03], [-0.062, 0.838, 0.142, 0.031], [-0.018, 0.846, 0.153, 0.03], [0.03, 0.836, 0.151, 0.032], [0.076, 0.844, 0.136, 0.031], [0.115, 0.85, 0.1, 0.029], [-0.04, 0.872, 0.142, 0.032], [0.052, 0.874, 0.138, 0.033], [0.005, 0.868, 0.150, 0.030]].map(([x, y, z, r], k) => rizo([x, y, z], r, k + 200))), "cabeza"]] };
  // la trenza: tres cabos que se cruzan, su liga y la punta
  const eje = (u) => [0, 0.727 - 0.345 * u, -0.152 - 0.036 * suave(u * 2.4)], cabo = (k) => mecha(pasosDe(26, 0, 0.775, (u) => { const [x, y, z] = eje(u), f = 2 * PI * (u * 3.1 + k / 3), g = suave(u / 0.05) * (1 - 0.30 * u) * (1 - 0.55 * suave((u - 0.70) / 0.075)); return [x + 0.0215 * g * sin(f), y, z + 0.0115 * g * sin(2 * f)]; }), pasosDe(26, 0, 1, (t) => 0.0205 * (1 - 0.28 * t) * (1 - 0.45 * suave((t - 0.9) / 0.1))), { plano: 0.78, largos: 54 });
  P.atado_trenza = { partes: [[haz(cabo(0), cabo(1), cabo(2), ...pasosDe(7, 0, 6, (i) => { const a = i / 7 * 2 * PI, q = az(i + 60); return mecha([[0.005 * cos(a), 0.462, -0.188 + 0.005 * sin(a)], [0.014 * cos(a), 0.432, -0.190 + 0.012 * sin(a)], [0.010 * cos(a) + 0.004, 0.384 + 0.018 * q, -0.184 + 0.009 * sin(a)]], [0.006, 0.0095, 0.0008], { plano: 0.7, largos: 12 }); })), "cabeza"]], extra: [[anillo([0, 0.462, -0.188], [0.0135, 0.0135], 0.0068), "cabeza", [[-0.05, 0.43, -0.24], [0.05, 0.49, -0.14]], 0.0062]] };
  // el chongo: tres mechones que se enrollan alrededor de su centro
  const vuelta = (k) => mecha(pasosDe(22, 0, 1, (t) => { const g = k * 2 * PI / 3 + t * 5.4, h = mezcla(-0.030, 0.040, suave(t)), r = 0.052 * Math.sqrt(max(0.02, 1 - (h / 0.056) ** 2)); return [r * cos(g), 0.99 + h, -0.034 + r * 0.95 * sin(g)]; }), pasosDe(22, 0, 1, (t) => 0.021 * (0.35 + 0.65 * suave(t / 0.2)) * (1 - 0.85 * suave((t - 0.75) / 0.25))), { plano: 0.72, largos: 40 });
  P.atado_chongo = { partes: [[Object.assign(elipsoide([0, 0.988, -0.034], [0.056, 0.047, 0.053]), { rumbo: "y" }), copete, [[-0.1, 0.92, -0.12], [0.1, 1.08, 0.06]], 0.0115], [haz(vuelta(0), vuelta(1), vuelta(2), mecha([[0.03, 1.018, -0.05], [0.058, 1.036, -0.060], [0.084, 1.030, -0.052]], [0.008, 0.006, 0.0008], { largos: 10 })), copete]],
    extra: [[anillo([0, 0.942, -0.032], [0.04, 0.04], 0.0125), copete, [[-0.08, 0.91, -0.1], [0.08, 0.97, 0.04]], 0.0095]] };
  P.atado_rizos = { partes: [], extra: [[banda(), "cabeza"]] };
  return P;
}

/** La malla de los mechones: { p, n, i, dato } · dato: [cos, sen] del ángulo alrededor del mechón, qué tan a la punta (0 a 1) y su tono (0 a 1). */
export function trenzaMalla(tubos) {
  const p = [], n = [], ix = [], dato = [];
  for (const { curva, ancho, plano, lados, largos, tono } of tubos) {
    const b = p.length / 3, m = largos; let S0 = null;
    for (let j = 0; j <= m; j++) {
      const t = j / m, c = curva(t), T = unidad(resta(curva(min(1, t + 0.01)), curva(max(0, t - 0.01)))), f = resta(c, [0, min(0.79, c[1]), -0.014]), O0 = resta(f, T.map((v) => v * punto(f, T))); let S = unidad(cruz(T, unidad(O0))); if (hypot(...O0) < 0.02 && S0) S = unidad(resta(S0, T.map((v) => v * punto(S0, T)))); if (S0) { if (punto(S, S0) < 0) S = S.map((v) => -v); S = unidad(S.map((v, e) => v * 0.5 + S0[e] * 0.5)); S = unidad(resta(S, T.map((v) => v * punto(S, T)))); } S0 = S; const O = cruz(S, T), w = ancho(t), dw = (ancho(min(1, t + 0.02)) - ancho(max(0, t - 0.02))) / (hypot(...resta(curva(min(1, t + 0.02)), curva(max(0, t - 0.02)))) || 1);
      for (let k = 0; k < lados; k++) { const a = k / lados * 2 * PI, x = cos(a), y = sin(a), N = unidad([0, 1, 2].map((e) => S[e] * x * plano + O[e] * y - T[e] * dw * plano)); p.push(...c.map((v, e) => v + S[e] * x * w + O[e] * y * w * plano)); n.push(...N); dato.push(x, y, t, tono); }
      if (j) for (let k = 0; k < lados; k++) { const k2 = (k + 1) % lados, A = b + (j - 1) * lados + k, B = b + (j - 1) * lados + k2, D = b + j * lados + k, E = b + j * lados + k2; ix.push(A, B, D, B, E, D); }
    }
  }
  // que miren hacia afuera, sin importar hacia dónde corre el mechón
  for (let i = 0; i < ix.length; i += 3) { const [a, b, c] = [ix[i], ix[i + 1], ix[i + 2]].map((v) => [p[3 * v], p[3 * v + 1], p[3 * v + 2]]), q = cruz(resta(b, a), resta(c, a)), v = ix[i]; if (q[0] * n[3 * v] + q[1] * n[3 * v + 1] + q[2] * n[3 * v + 2] < 0) [ix[i + 1], ix[i + 2]] = [ix[i + 2], ix[i + 1]]; }
  return { p, n, i: ix, dato };
}
/** Hacia dónde corre el cabello corto pegado a la cabeza: rumbo «x», de la raya a los lados; «y», de la orilla a la coronilla. */
export const corre = (rumbo, x, y, z) => { const a = rumbo === "x" ? atan2(z + 0.014, y - 0.75) : atan2(z + 0.02, x); return [cos(a), sin(a), 0.4]; };
