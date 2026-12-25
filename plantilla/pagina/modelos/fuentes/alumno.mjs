// alumno.mjs — modela a los alumnos (cuerpo, manos, peinados y accesorios) con volumen.mjs, les pone esqueleto y escribe el .glb.
//     node plantilla/pagina/modelos/fuentes/alumno.mjs            → modelos/alumnos.glb (lo comprime exportar.sh)
//     PERSONAJES=1 node …/alumno.mjs <salida>                     → los mismos con meñique, bata, y el pelo suelto y recogido (interactivos/proto-personajes)
// Personajes propios: nadie real, sin escudo ni uniforme. De pie, viendo a +Z; la izquierda del personaje es +X. Mide 1 (la página lo escala).
// Cada vértice lleva en su color: r = qué parte es (la página le da el color) · g = luz que le llega (sombra de rincón).
import { writeFileSync } from "node:fs";
import { Worker, isMainThread, parentPort } from "node:worker_threads";
import { fileURLToPath } from "node:url";
import { esfera, elipsoide, tramo, mechon, caja, anillo, une, quita, comun, espejo, engorda, arruga, coloca, malla, limitar } from "./volumen.mjs";
//     PERSONAJES=1 ASPECTOS=1 node …/alumno.mjs <salida>          → además, más fino y con datos para la textura: color b = qué pieza de tela, a = qué tan a la punta del mechón; TEXCOORD_0 = hacia dónde corre el cabello
const COMPLETO = !!process.env.PERSONAJES, FINO = COMPLETO && !!process.env.ASPECTOS;
export const PARTE = { piel: 0, pelo: 1, ropa: 2, puno: 3, pantalon: 4, tenis: 5, suela: 6, cordon: 7, extra: 8 };
const { sin, cos, atan2, hypot, exp, PI } = Math;
const suma = (a, b, t = 1) => a.map((v, i) => v + b[i] * t), cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unidad = (a) => { const l = hypot(...a); return a.map((v) => v / l); };
const voltea = ([x, y, z]) => [-x, y, z];

// ---------------------------------------------------------------- esqueleto (en reposo todos los huesos van sin giro)
const HOMBRO = [0.094, 0.562, -0.004], DB = unidad([0.5, -0.866, 0]), DA = unidad([0.36, -0.9, 0.24]), CODO = suma(HOMBRO, DB, 0.132), MUNECA = suma(CODO, DA, 0.126);
const MY = DA, MX = unidad([-0.3 * 0, 0.258, 0.966]), MZ = cruz(MX, MY).map((v) => v), MX2 = cruz(MY, MZ);   // mano: Y hacia los dedos, X hacia el pulgar, Z el dorso
const uz = unidad(MZ), ux = unidad(MX2), GM = 1.24, enMano = ([x, y, z]) => suma(suma(suma(MUNECA, ux, x * GM), MY, y * GM), uz, z * GM);      // GM: manos grandes, que se lea lo que hacen
const DEDOS = COMPLETO ? [["ind", 0.0243, 0.0635, 0.13], ["med", 0.0081, 0.0685, 0.03], ["anu", -0.0081, 0.066, -0.06], ["men", -0.0236, 0.0575, -0.19]]
  : [["ind", 0.0215, 0.0645, 0.12], ["med", 0, 0.069, 0], ["anu", -0.0215, 0.063, -0.12]];          // nombre, x, dónde nace, cuánto se abre
const FAL = 0.0262, RD = COMPLETO ? 0.0098 : 0.0118;
const HUESOS = [["raiz", null, [0, 0.37, 0]], ["pecho", "raiz", [0, 0.455, 0]], ["cabeza", "pecho", [0, 0.615, 0]], ["copete", "cabeza", [0, 0.92, -0.03]]];
for (const [l, m] of [["i", (p) => p], ["d", voltea]]) {
  const h = (n, p, x) => HUESOS.push([n + "_" + l, p === "pecho" || p === "raiz" ? p : p + "_" + l, m(x)]);
  h("clavicula", "pecho", [0.03, 0.572, 0]); h("brazo", "clavicula", HOMBRO); h("antebrazo", "brazo", CODO); h("mano", "antebrazo", MUNECA);
  for (const [n, x, y, a] of DEDOS) { h(n + "1", "mano", enMano([x, y, 0])); h(n + "2", n + "1", enMano([x + a * FAL, y + FAL, 0])); }
  h("pul1", "mano", enMano([0.024, 0.02, -0.006])); h("pul2", "pul1", enMano([0.043, 0.043, -0.012]));
  h("muslo", "raiz", [0.052, 0.36, 0]); h("pierna", "muslo", [0.056, 0.212, 0.006]); h("pie", "pierna", [0.058, 0.066, -0.004]);
}
export const INDICE = Object.fromEntries(HUESOS.map(([n], i) => [n, i])), DE = Object.fromEntries(HUESOS.map(([n, , p]) => [n, p]));

// ---------------------------------------------------------------- el cuerpo
const CRANEO = une(0.07, elipsoide([0, 0.778, -0.006], [0.156, 0.148, 0.149]), elipsoide([0, 0.708, 0.014], [0.134, 0.082, 0.118]), esfera([0.058, 0.698, 0.072], 0.05), esfera([-0.058, 0.698, 0.072], 0.05), esfera([0, 0.66, 0.07], 0.036));
const oreja = une(0.008, quita(0.01, elipsoide([0.158, 0.738, -0.012], [0.02, 0.036, 0.026]), elipsoide([0.176, 0.74, -0.004], [0.012, 0.02, 0.013])), esfera([0.158, 0.712, -0.006], 0.012));
const cara = une(0.014, CRANEO, une(0.012, esfera([0, 0.722, 0.146], 0.015), esfera([0, 0.73, 0.142], 0.012)), oreja, espejo(oreja));
const cuello = tramo([0, 0.56, -0.004], [0, 0.66, 0], 0.046, 0.05);

const onda = (a, n, f = 0) => sin(a * n + f);
const manga = une(0.03, tramo(HOMBRO, CODO, 0.047, 0.042), tramo(CODO, suma(CODO, DA, 0.098), 0.041, 0.041), elipsoide(suma(CODO, DA, 0.096), [0.045, 0.034, 0.045]));
const torso = une(0.05, elipsoide([0, 0.528, -0.002], [0.106, 0.075, 0.08]), elipsoide([0, 0.448, 0.004], [0.113, 0.078, 0.094]), tramo([-0.07, 0.565, -0.002], [0.07, 0.565, -0.002], 0.034));
// pliegues: se juntan arriba del resorte de la cintura y en la parte de adentro del codo
// las mangas van aparte del torso: pegadas, al levantar el brazo jalaban el costado como membrana
const sudadera = arruga(torso, (x, y, z) => exp(-(((y - 0.412) / 0.02) ** 2)) * 0.004 * onda(atan2(z, x), 9, 1));
const mangas = arruga(manga, (x, y, z) => { const d = hypot(x - CODO[0], y - CODO[1], z), e = (y - MUNECA[1]) / 0.05; return 0.0028 * exp(-((d / 0.045) ** 2)) * onda(y, 150, x * 40) + 0.0024 * exp(-((e - 0.75) ** 2) * 4) * onda(y, 260, z * 60); });
const bolsa = comun(0.012, engorda(torso, 0.011), caja([0, 0.437, 0.1], [0.07, 0.036, 0.06], 0.02));
const capucha = une(0.022, anillo([0, 0.588, -0.02], [0.074, 0.07], 0.024, [0.34, 0, 0]), elipsoide([0, 0.558, -0.088], [0.07, 0.05, 0.034]), anillo([0, 0.57, 0.004], [0.07, 0.072], 0.02, [0.5, 0, 0]));
const cintura = anillo([0, 0.383, 0.003], [0.092, 0.075], 0.019, [0, 0, 0], 0.9), muneca = tramo(suma(MUNECA, DA, -0.012), suma(MUNECA, DA, 0.007), 0.0345, 0.0335);
const cordon = mechon([[0.026, 0.578, 0.082], [0.03, 0.55, 0.098], [0.031, 0.52, 0.102], [0.029, 0.498, 0.104]], [0.0052, 0.0052, 0.0052, 0.0058], 0.003), punta = tramo([0.029, 0.498, 0.104], [0.0288, 0.482, 0.1045], 0.0072, 0.0066);

const pernera = une(0.03, tramo([0.05, 0.355, 0], [0.056, 0.212, 0.005], 0.057, 0.046), tramo([0.056, 0.212, 0.005], [0.058, 0.098, -0.002], 0.045, 0.044));
const pantalon = arruga(une(0.02, elipsoide([0, 0.362, 0], [0.1, 0.046, 0.083]), pernera, espejo(pernera)), (x, y, z) => 0.0032 * exp(-(((y - 0.125) / 0.026) ** 2)) * sin(y * 210 + z * 40 + x * 30) + 0.0022 * exp(-(((y - 0.215) / 0.024) ** 2)) * sin(y * 190 - Math.abs(x) * 50));
const dobladillo = anillo([0.058, 0.09, -0.002], [0.039, 0.039], 0.0125, [0, 0, 0], 1);
const tenis = une(0.024, elipsoide([0.061, 0.046, 0.052], [0.042, 0.033, 0.05]), elipsoide([0.059, 0.048, -0.008], [0.036, 0.036, 0.04]), tramo([0.059, 0.05, 0], [0.058, 0.085, -0.004], 0.035, 0.033)), lengua = tramo([0.0595, 0.078, 0.034], [0.0595, 0.094, 0.026], 0.017, 0.015);
const suela = comun(0.008, engorda((x, y, z) => tenis(x, 0.046, z), 0.007), caja([0.06, 0.014, 0.02], [0.08, 0.014, 0.12], 0.009)), puntera = comun(0.004, engorda(tenis, 0.0035), esfera([0.062, 0.022, 0.104], 0.043));
const agujeta = (y, z, a) => tramo([0.043, y - a, z], [0.078, y + a, z - 0.002], 0.0048);
const agujetas = une(0.002, agujeta(0.0835, 0.047, 0.002), agujeta(0.077, 0.061, -0.002), agujeta(0.0935, 0.036, -0.002));

// la mano: palma, tres dedos y pulgar, en su propio espacio (X pulgar, Y dedos, Z dorso)
const dedo = ([, x, y, a]) => une(0.004, tramo([x * 0.9, y - 0.014, 0], [x, y, 0], RD * 0.98, RD), tramo([x, y, 0], [x + a * FAL, y + FAL, 0], RD, RD * 0.97), tramo([x + a * FAL, y + FAL, 0], [x + a * FAL * 2, y + FAL * 1.92, -0.001], RD * 0.97, RD * 0.98));
const palma = une(0.012, caja([0, 0.041, 0], [0.032, 0.028, 0.0155], 0.0145), elipsoide([0.017, 0.031, -0.008], [0.018, 0.024, 0.014]), tramo([0, -0.02, 0], [0, 0.022, 0], 0.021, 0.022));
const pulgar = une(0.006, tramo([0.012, 0.016, -0.005], [0.043, 0.043, -0.012], 0.0152, 0.0136), tramo([0.043, 0.043, -0.012], [0.0545, 0.0655, -0.0135], 0.0136, 0.0132));
const enSitio = (f) => coloca((x, y, z) => f(x / GM, y / GM, z / GM) * GM, ux, MY, uz, MUNECA);
const mano = enSitio(une(0.013, palma, pulgar)), dedos = DEDOS.map((d) => enSitio(dedo(d)));      // cada dedo es su propia pieza: entre uno y otro queda su línea de tinta

// ---------------------------------------------------------------- peinados
const casco = (e = 1) => elipsoide([0, 0.79, -0.014], [0.176 * e, 0.162 * e, 0.168 * e]);
const hebras = (n, h) => (x, y, z) => { const a = atan2(z + 0.02, x); return h * onda(a, n, 3 * y) * limitar((0.96 - y) * 9); };
const abre = (y = 0.7, r = [0.148, 0.128, 0.16], z = 0.165) => elipsoide([0, y, z], r);              // el hueco de la cara
const melena = (puntos, radios, k = 0.012) => mechon(puntos, radios, k);
// en fino, el cabello de encima no es un casco liso: son mechones que caen de la raya (o que van al chongo)
const sobre = (a, t, s = 1) => [s * 0.172 * cos(a) * sin(t), 0.79 + 0.157 * cos(a) * cos(t), -0.014 + 0.163 * sin(a)], pasosDe = (n, a, b, f) => Array.from({ length: n }, (_, i) => f(a + (b - a) * i / (n - 1)));
const cascoRaya = !FINO ? casco(0.985) : une(0.007, casco(0.955), comun(0.008, casco(0.985), (x) => Math.abs(x) - 0.011), ...[1, -1].flatMap((s) => [-1.2, -0.92, -0.62, -0.32, -0.03, 0.25, 0.52, 0.8].map((a, i) => melena(pasosDe(6, 0.02, 1.95, (t) => sobre(a + 0.05 * sin(t * 3 + i * 2 + s), t, s)), [0.006, 0.021, 0.027, 0.028, 0.026, 0.018], 0.008))));
const cascoChongo = !FINO ? casco() : une(0.007, casco(0.965), ...Array.from({ length: 19 }, (_, i) => { const a = i / 19 * 2 * PI; return melena(pasosDe(6, 0.24, 1.95, (t) => { const b = a + 0.07 * sin(t * 2.6 + i * 1.7); return [0.174 * sin(t) * cos(b), 0.79 + 0.16 * cos(t), -0.014 + 0.166 * sin(t) * sin(b)]; }), [0.009, 0.02, 0.028, 0.031, 0.029, 0.02], 0.008); }));
const PEINADOS = {
  // rizos: bolitas revueltas sobre la cabeza, más grandes arriba
  rizos: {
    partes: [[une(0.013, quita(0.02, casco(0.985), abre(0.695), elipsoide([0, 0.62, -0.05], [0.13, 0.09, 0.14])), ...Array.from({ length: 74 }, (_, i) => {
      const y = 1 - 1.24 * (i + 0.5) / 74, a = i * 2.39996, r = Math.sqrt(Math.max(0, 1 - y * y)), az = (k) => { const s = sin(i * 91.7 + k * 37.3) * 4375.5; return s - Math.floor(s); };
      return [[r * cos(a) * 0.172, 0.79 + y * 0.166, r * sin(a) * 0.164 - 0.014], 0.021 + 0.012 * az(1) + 0.008 * Math.max(0, y)];
    }).filter(([[x, y, z]]) => !(z > 0.045 && y < 0.845 - 0.2 * Math.abs(x)) && !(Math.abs(x) > 0.12 && z > -0.03 && y < 0.77) && y > 0.665).map(([p, r]) => esfera(p, r))), "cabeza", [[-0.23, 0.6, -0.22], [0.23, 1.03, 0.2]], 0.0115]],
  },
  // corto, rapado de los lados y parado de enfrente
  corto: {
    partes: [
      [arruga(quita(0.012, casco(0.945), abre(0.7, [0.15, 0.158, 0.165]), elipsoide([0, 0.6, -0.05], [0.16, 0.12, 0.16])), (x, y, z) => 0.0008 * sin(x * 300) * sin(y * 300)), "cabeza", [[-0.19, 0.62, -0.2], [0.19, 0.98, 0.19]], 0.012],
      ...[[-0.105, 0.2], [-0.055, 0.6], [0.0, 1], [0.055, 0.8], [0.102, 0.35]].map(([x, h], i) => [mechon([[x * 0.9, 0.9, -0.08], [x, 0.93 + 0.012 * h, -0.01], [x * 1.05 + 0.006, 0.9 + 0.03 * h, 0.078], [x * 1.1 + 0.022, 0.912 + 0.05 * h, 0.128 + 0.008 * (i % 2)], [x * 1.1 + 0.04, 0.945 + 0.055 * h, 0.13]], [0.03, 0.04, 0.036, 0.024, 0.003], 0.012), "cabeza", [[-0.18, 0.82, -0.14], [0.2, 1.04, 0.18]], 0.0105]),
      [une(0.012, ...[[-0.08, 0.92, -0.1], [0, 0.945, -0.1], [0.08, 0.92, -0.1], [-0.05, 0.89, -0.14], [0.05, 0.89, -0.14]].map(([x, y, z]) => mechon([[x, y, z + 0.03], [x * 1.1, y + 0.008, z - 0.01], [x * 1.2, y - 0.025, z - 0.045]], [0.03, 0.03, 0.004], 0.01))), "cabeza", [[-0.16, 0.8, -0.23], [0.16, 1.0, -0.03]], 0.0115],
    ],
  },
  // raya en medio y trenza atrás
  trenza: {
    partes: [
      [arruga(quita(0.022, cascoRaya, abre(0.682, [0.146, 0.136, 0.16]), elipsoide([0, 0.62, -0.02], [0.13, 0.085, 0.11])), (x, y, z) => (FINO ? 0 : hebras(15, 0.0022)(x, y, z)) - (FINO ? 0.004 : 0.006) * exp(-((x / (FINO ? 0.015 : 0.006)) ** 2)) * limitar((y - 0.86) * 20)), "cabeza", [[-0.225, 0.62, -0.225], [0.225, 1.0, 0.2]], 0.0105],
      ...[1, -1].map((s) => [mechon([[s * 0.012, 0.938, 0.05], [s * 0.062, 0.903, 0.12], [s * 0.128, 0.835, 0.108], [s * 0.163, 0.755, 0.05], [s * 0.158, 0.69, 0.012]], [0.012, 0.026, 0.026, 0.02, 0.004], 0.01), "cabeza", [[s > 0 ? -0.02 : -0.2, 0.67, -0.03], [s > 0 ? 0.2 : 0.02, 0.98, 0.17]], 0.0095]),
      ...Array.from({ length: 7 }, (_, i) => { const y = 0.7 - i * 0.034, s = i % 2 ? 1 : -1, r = 0.037 - 0.0022 * i; return [elipsoide([s * 0.011, y, -0.158 - 0.012 * Math.min(i, 3)], [r, 0.027, r * 0.86]), "cabeza", [[-0.07, 0.42, -0.26], [0.07, 0.75, -0.09]], 0.0115]; }),
      [mechon([[0, 0.452, -0.19], [0.006, 0.425, -0.195], [0, 0.385, -0.185]], [0.014, 0.024, 0.003], 0.008), "cabeza", [[-0.05, 0.36, -0.24], [0.05, 0.48, -0.14]], 0.0095],
    ],
    extra: [[anillo([0, 0.462, -0.192], [0.018, 0.018], 0.0095), "cabeza", [[-0.05, 0.43, -0.24], [0.05, 0.49, -0.14]], 0.0085]],
  },
  // chongo alto, fleco de lado y la frente despejada
  chongo: {
    partes: [
      [une(0.012, arruga(quita(0.026, cascoChongo, abre(0.7, [0.15, 0.142, 0.165]), elipsoide([0, 0.62, -0.05], [0.12, 0.085, 0.13])), hebras(17, 0.003)),
        mechon([[0.156, 0.79, 0.04], [0.165, 0.735, 0.036], [0.157, 0.68, 0.05]], [0.018, 0.013, 0.003], 0.006),
        mechon([[-0.156, 0.79, 0.036], [-0.165, 0.74, 0.032], [-0.158, 0.695, 0.044]], [0.016, 0.011, 0.003], 0.006)), "cabeza", [[-0.225, 0.62, -0.225], [0.225, 1.0, 0.2]], 0.0105],      // con ±0.2 la caja cortaba los mechones de atrás y se veía la piel
      // el fleco va en mechones sueltos: entre uno y otro queda su línea de tinta
      [mechon([[-0.075, 0.93, 0.045], [-0.01, 0.925, 0.112], [0.07, 0.888, 0.133], [0.135, 0.82, 0.108], [0.166, 0.735, 0.056]], [0.016, 0.031, 0.03, 0.022, 0.004], 0.012), "cabeza", [[-0.12, 0.71, -0.02], [0.2, 1.0, 0.2]], 0.0095],
      [mechon([[-0.07, 0.925, 0.06], [-0.035, 0.902, 0.128], [0.02, 0.872, 0.151], [0.085, 0.832, 0.146]], [0.014, 0.021, 0.018, 0.003], 0.01), "cabeza", [[-0.11, 0.8, 0], [0.12, 0.98, 0.2]], 0.009],
      [mechon([[-0.085, 0.925, 0.03], [-0.122, 0.885, 0.072], [-0.153, 0.82, 0.062], [-0.165, 0.75, 0.034]], [0.014, 0.024, 0.02, 0.003], 0.01), "cabeza", [[-0.21, 0.72, -0.02], [-0.04, 0.98, 0.15]], 0.0095],
      [arruga(une(0.012, elipsoide([0, 0.99, -0.034], [0.067, 0.056, 0.062]), mechon([[0.05, 1.01, -0.02], [0.03, 1.035, 0.02], [-0.03, 1.03, 0.022], [-0.055, 1.0, -0.02]], [0.012, 0.018, 0.018, 0.012], 0.01), mechon([[0.03, 1.03, -0.05], [0.075, 1.045, -0.05]], [0.012, 0.002], 0.005)), (x, y, z) => 0.0028 * sin(atan2(y - 0.99, x) * 7 + z * 60)), "copete", [[-0.1, 0.92, -0.12], [0.1, 1.08, 0.06]], 0.0115],
    ],
    extra: [[anillo([0, 0.942, -0.032], [0.04, 0.04], 0.0125), "copete", [[-0.08, 0.91, -0.1], [0.08, 0.97, 0.04]], 0.0095]],
  },
};

// ---------------------------------------------------------------- accesorios: [forma, parte, hueso, caja, paso]
const aro = (x, r, g, z) => (a, b, c) => { const d = hypot(hypot(a - x, b - 0.748) - r, c - z + 1.6 * (a * a)) - g; return d; };
const EXTRAS = {
  lentes: [[une(0.004, aro(0.0565, 0.043, 0.0052, 0.17), aro(-0.0565, 0.043, 0.0052, 0.17), tramo([-0.014, 0.755, 0.17], [0.014, 0.755, 0.17], 0.005)), "extra", "cabeza", [[-0.115, 0.69, 0.13], [0.115, 0.81, 0.185]], 0.0068],
    ...[1, -1].map((s) => [tramo([s * 0.1, 0.758, 0.152], [s * 0.164, 0.76, 0.01], 0.0045), "extra", "cabeza", [[s > 0 ? 0.08 : -0.18, 0.74, -0.01], [s > 0 ? 0.18 : -0.08, 0.78, 0.17]], 0.0062])],
  // lentes de seguridad puestos: marco de una pieza que sella contra la cara, y su banda por detrás. El cristal lo pinta la cara
  goggles: [[(x, y, z) => { const a = hypot(x - 0.053, y - 0.752) - 0.052, b = hypot(x + 0.053, y - 0.752) - 0.052, h = limitar(0.5 + (b - a) / 0.05), d = b + (a - b) * h - 0.025 * h * (1 - h), f = Math.abs(z - 0.153 + 1.7 * x * x) - 0.013; return hypot(d, Math.max(0, f)) - 0.0068; }, "extra", "cabeza", [[-0.125, 0.68, 0.1], [0.125, 0.825, 0.185]], 0.0066],
    [comun(0.003, engorda(casco(), 0.004), (x, y, z) => Math.abs(y - 0.756 - 0.03 * (z < 0 ? -z / 0.17 : 0)) - 0.0135, (x, y, z) => z - 0.115), "extra", "cabeza", [[-0.2, 0.72, -0.21], [0.2, 0.82, 0.13]], 0.0105]],
  // aparato para oír, detrás de la oreja
  audifono: [[une(0.004, mechon([[0.166, 0.772, -0.012], [0.176, 0.765, -0.032], [0.172, 0.735, -0.04]], [0.007, 0.0105, 0.0085], 0.004), mechon([[0.166, 0.772, -0.012], [0.174, 0.755, 0.004], [0.17, 0.737, 0]], [0.0036, 0.0036, 0.0075], 0.003)), "extra", "cabeza", [[0.14, 0.71, -0.06], [0.2, 0.8, 0.03]], 0.0056]],
};

// ---------------------------------------------------------------- para prepararse (solo con PERSONAJES=1)
if (COMPLETO) {
  const { chongo, trenza } = PEINADOS, lado = [1, -1], ancha = [[-0.24, 0.4, -0.27], [0.24, 0.98, 0.14]];
  PEINADOS.atado_chongo = { partes: [chongo.partes.pop()], extra: chongo.extra }; delete chongo.extra;
  PEINADOS.atado_trenza = { partes: trenza.partes.splice(3), extra: trenza.extra }; delete trenza.extra;
  // suelto: cae por la espalda y se abre en los hombros; dos mechones vienen al frente
  PEINADOS.suelto_chongo = { partes: [[arruga(une(0.022, ...[-0.12, -0.06, 0, 0.06, 0.12].map((x, i) => melena([[x * 0.7, 0.93, -0.09], [x * 1.15, 0.84, -0.165], [x * 1.3, 0.72, -0.18], [x * 1.42, 0.6, -0.175], [x * 1.5 + 0.012 * (i - 2), 0.485 + 0.012 * (i % 2), -0.15]], [0.045, 0.052, 0.05, 0.044, 0.006]))), (x, y, z) => 0.0032 * sin(x * 190 + 6 * y)), "cabeza", ancha, 0.0115],
    ...lado.map((s) => [melena([[s * 0.15, 0.83, -0.02], [s * 0.176, 0.74, 0.005], [s * 0.165, 0.64, 0.035], [s * 0.15, 0.55, 0.075], [s * 0.135, 0.49, 0.09]], [0.026, 0.03, 0.03, 0.024, 0.003]), "cabeza", [[s > 0 ? 0.06 : -0.24, 0.45, -0.08], [s > 0 ? 0.24 : -0.06, 0.9, 0.14]], 0.0105])] };
  PEINADOS.suelto_trenza = { partes: [[arruga(une(0.02, ...[-0.13, -0.078, -0.026, 0.026, 0.078, 0.13].map((x, i) => melena([[x * 0.6, 0.9, -0.11], [x * 1.1, 0.8, -0.17], [x * 1.25 + 0.012 * (i % 2 ? 1 : -1), 0.68, -0.18], [x * 1.3 - 0.012 * (i % 2 ? 1 : -1), 0.56, -0.18], [x * 1.4 + 0.01 * (i % 2 ? 1 : -1), 0.42, -0.155]], [0.04, 0.046, 0.046, 0.04, 0.005]))), (x, y, z) => 0.003 * sin(x * 170 + 26 * y)), "cabeza", [[-0.25, 0.36, -0.27], [0.25, 0.98, 0.0]], 0.0115],
    ...lado.map((s) => [melena(FINO ? [[s * 0.156, 0.745, 0.03], [s * 0.152, 0.682, 0.1], [s * 0.142, 0.615, 0.138], [s * 0.122, 0.55, 0.148], [s * 0.11, 0.488, 0.144]] : [[s * 0.158, 0.72, 0.012], [s * 0.172, 0.65, 0.02], [s * 0.15, 0.575, 0.06], [s * 0.15, 0.49, 0.092]], FINO ? [0.016, 0.021, 0.022, 0.019, 0.003] : [0.02, 0.026, 0.022, 0.003]), "cabeza", [[s > 0 ? 0.06 : -0.24, 0.44, -0.06], [s > 0 ? 0.24 : -0.06, 0.78, 0.18]], 0.0105])] };
  // rizos sobre la frente, que la banda se lleva hacia atrás
  PEINADOS.suelto_rizos = { partes: [[une(0.012, ...[[-0.105, 0.852, 0.108, 0.03], [-0.062, 0.838, 0.142, 0.031], [-0.018, 0.846, 0.153, 0.03], [0.03, 0.836, 0.151, 0.032], [0.076, 0.844, 0.136, 0.031], [0.115, 0.85, 0.1, 0.029], [-0.04, 0.872, 0.142, 0.032], [0.052, 0.874, 0.138, 0.033]].map(([x, y, z, q]) => esfera([x, y, z], q))), "cabeza", [[-0.16, 0.78, 0.04], [0.16, 0.93, 0.21]], 0.0105]] };
  PEINADOS.atado_rizos = { partes: [], extra: [[comun(0.004, engorda(casco(1.06), 0.012), (x, y, z) => Math.abs(y - 0.905 + 0.55 * Math.abs(z - 0.06) * (z < 0.06 ? 0.55 : -0.2)) - 0.017), "cabeza", [[-0.23, 0.74, -0.22], [0.23, 0.98, 0.2]], 0.0105]] };
  // la bata: abierta al frente, abajo hueca, con su manga hasta la muñeca
  const abierta = (x, y, z) => z < 0 ? 1 : Math.abs(x) - (0.017 + 0.1 * Math.max(0, 0.42 - y) + 0.42 * Math.max(0, y - 0.5)), falda = (g) => (x, y, z) => { const k = limitar((0.47 - y) / 0.26), a = 0.124 + 0.036 * k - g, b = 0.106 + 0.03 * k - g; return (hypot(x / a, (z - 0.002) / b) - 1) * b; };
  const fuera = une(0.03, engorda(torso, 0.018), comun(0.01, falda(0), (x, y) => Math.max(0.215 - y, y - 0.47))), dentro = une(0.03, engorda(torso, FINO ? -0.001 : 0.006), comun(0.004, falda(FINO ? 0.019 : 0.012), (x, y) => Math.max(0.2 - y, y - 0.47)));
  // en fino la tela entera se dobla (afuera y adentro juntos): si solo se arrugara la superficie, se adelgazaría hasta cortarse
  const doblada = (f) => !FINO ? f : (x, y, z) => { const a = atan2(z, x), s = 1 - (0.009 * limitar((0.46 - y) / 0.2) * sin(a * 8 + 1.1 * sin(y * 13)) + 0.0035 * exp(-(((y - 0.45) / 0.05) ** 2)) * sin(y * 120 + a * 4)) / 0.125; return f(x * s, y, z * s); };
  const bata = arruga(quita(0.006, doblada(fuera), doblada(dentro), abierta), (x, y, z) => 0.0022 * exp(-(((y - 0.27) / 0.06) ** 2)) * sin(atan2(z, x) * 11)), solapa = (x, y, z) => comun(0.003, engorda(torso, 0.026), caja([0.052 + 0.32 * (y - 0.53), y, 0.08], [0.02 * limitar((y - 0.445) / 0.08) + 0.001, 0.2, 0.09], 0.001))(x, y, z);
  const mangaBata = arruga(une(0.02, tramo(HOMBRO, CODO, 0.055, 0.05), tramo(CODO, suma(MUNECA, DA, 0.004), 0.049, 0.043)), (x, y, z) => { const d = hypot(x - CODO[0], y - CODO[1], z); return (FINO ? 0.0052 : 0.003) * exp(-((d / (FINO ? 0.062 : 0.045)) ** 2)) * onda(y, FINO ? 118 : 150, x * 40); });
  const frente = (x, y) => { let z = 0.2; while (z > 0.05 && doblada(fuera)(x, y, z) > 0) z -= 0.0005; return z; }, botones = une(0, ...[0.475, 0.42, 0.365].map((y) => elipsoide([-0.034, y, FINO ? frente(-0.034, y) + 0.002 : 0.104 + (0.475 - y) * 0.09], [0.0075, 0.0075, 0.005]))), bolsillo = comun(0.004, engorda(doblada(fuera), 0.006), caja([0.082, 0.345, 0.1], [0.032, 0.03, 0.07], 0.012));
  mangaBata.tela = 4; bolsillo.tela = 5; bata.tela = 6; botones.tela = 7;
  EXTRAS.bata = [[bata, "bata", ["raiz", "pecho", "muslo_i", "muslo_d"], [[-0.18, 0.19, -0.16], [0.18, 0.66, 0.16]], 0.0092], [comun(0.002, solapa, (x, y) => Math.max(0.44 - y, y - 0.6)), "bata", ["pecho"], [[0, 0.42, 0], [0.12, 0.62, 0.14]], FINO ? 0.0058 : 0.0072, "par"], [mangaBata, "bata", ["clavicula", "brazo", "antebrazo"], [[0.02, 0.27, -0.09], [0.3, 0.65, 0.13]], 0.0105, "par"], [bolsillo, "bata", ["raiz"], [[0.03, 0.3, 0.04], [0.13, 0.39, 0.16]], FINO ? 0.0060 : 0.0085, "par"], [botones, "pantalon", ["raiz", "pecho"], [[-0.05, 0.35, 0.08], [-0.02, 0.49, 0.13]], 0.0045]];
}

// ---------------------------------------------------------------- piezas: [forma, parte, huesos, caja, lado del cuadro]
const CUERPO = [
  [cara, "piel", ["cabeza"], [[-0.19, 0.59, -0.17], [0.19, 0.94, 0.175]], 0.0135],
  [cuello, "piel", ["pecho", "cabeza"], [[-0.06, 0.5, -0.06], [0.06, 0.72, 0.06]], 0.016],
  [sudadera, "ropa", ["raiz", "pecho", "clavicula_i", "clavicula_d"], [[-0.16, 0.34, -0.13], [0.16, 0.63, 0.13]], 0.0115],
  [mangas, "ropa", ["clavicula", "brazo", "antebrazo"], [[0.02, 0.27, -0.09], [0.29, 0.64, 0.12]], 0.0105, "par"],
  [bolsa, "ropa", ["raiz", "pecho"], [[-0.09, 0.38, 0.03], [0.09, 0.49, 0.13]], 0.0095],
  [capucha, "ropa", ["pecho"], [[-0.12, 0.49, -0.14], [0.12, 0.66, 0.12]], 0.011],
  [cintura, "puno", ["raiz"], [[-0.13, 0.35, -0.12], [0.13, 0.42, 0.12]], 0.0105],
  [muneca, "puno", ["antebrazo"], null, 0.0095, "par"],
  [cordon, "cordon", ["pecho"], [[0.01, 0.47, 0.06], [0.05, 0.6, 0.12]], 0.0048, "par"],
  [punta, "suela", ["pecho"], [[0.01, 0.46, 0.08], [0.05, 0.52, 0.125]], 0.005, "par"],
  [pantalon, "pantalon", ["raiz", "muslo_i", "pierna_i", "muslo_d", "pierna_d"], [[-0.13, 0.05, -0.11], [0.13, 0.42, 0.11]], 0.0125],
  [dobladillo, "puno2", ["pierna"], [[0, 0.06, -0.07], [0.12, 0.12, 0.07]], 0.0105, "par"],
  [tenis, "tenis", ["pie"], [[0, 0, -0.07], [0.12, 0.13, 0.12]], 0.0105, "par"],
  [lengua, "suela", ["pie"], [[0.03, 0.05, 0], [0.09, 0.12, 0.07]], 0.0095, "par"],
  [suela, "suela", ["pie"], [[0, -0.01, -0.07], [0.13, 0.04, 0.13]], 0.0095, "par"],
  [puntera, "suela", ["pie"], [[0, 0, 0.05], [0.12, 0.07, 0.13]], 0.0095, "par"],
  [agujetas, "suela", ["pie"], [[0.03, 0.06, 0.02], [0.09, 0.11, 0.08]], 0.0045, "par"],
  [mano, "piel", ["antebrazo", "mano", "pul1", "pul2"], null, 0.0066, "par"],
  ...DEDOS.map(([n], i) => [dedos[i], "piel", ["mano", n + "1", n + "2"], null, 0.0056, "par"]),
];
const PARTES = { ...PARTE, puno2: 9, bata: 10 };

// ---------------------------------------------------------------- pesos: qué tanto sigue cada vértice a cada hueso
const FIN = { raiz: [0, 0.4, 0], pecho: [0, 0.56, 0], cabeza: [0, 0.8, 0], copete: [0, 1, -0.03], clavicula: HOMBRO, brazo: CODO, antebrazo: MUNECA, mano: enMano([0, 0.05, 0]), pul1: DE.pul2_i, pul2: enMano([0.0545, 0.0655, -0.0135]), muslo: DE.pierna_i, pierna: DE.pie_i, pie: [0.06, 0.03, 0.05] };
for (const [n, x, y, a] of DEDOS) { FIN[n + "1"] = DE[n + "2_i"]; FIN[n + "2"] = enMano([x + a * FAL * 2, y + FAL * 2, 0]); }
const finDe = (h) => { const l = h.endsWith("_d"), b = h.replace(/_[id]$/, ""); return l ? voltea(FIN[b]) : FIN[b]; };
const RADIO = { raiz: 0.085, pecho: 0.085, clavicula: 0.035, brazo: 0.04, antebrazo: 0.036, mano: 0.03, muslo: 0.05, pierna: 0.045, cabeza: 0.06 };
function pesos(huesos, x, y, z) {
  if (huesos.length === 1) return [[INDICE[huesos[0]], 1]];
  if (huesos.length === 5 || huesos[2] === "muslo_i")                                    // una pierna no jala a la otra
    huesos = [huesos[0], ...huesos.slice(1).filter((h) => h.endsWith(x > 0 ? "_i" : "_d"))];
  const w = huesos.map((h) => { const r = RADIO[h.replace(/_[id]$/, "")] || RD * GM; const d = Math.max(0, tramo(DE[h], finDe(h), 0)(x, y, z)) / r; return [INDICE[h], 1 / (d + 0.12) ** 7]; }).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const s = w.reduce((a, b) => a + b[1], 0); return w.map(([i, v]) => [i, v / s]);
}

// ---------------------------------------------------------------- armado
mangas.tela = 1; bolsa.tela = 2; capucha.tela = 3;
/** Hacia dónde corre el cabello en un punto: ángulo alrededor de su mechón o de su rizo (así las hebras siguen la forma) y qué tan a la punta va. */
function hebra(f, x, y, z) {
  if (f.curvas) {
    let mejor = null; for (const C of f.curvas) for (let i = 1; i < C.P.length; i++) { const a = C.P[i - 1], b = C.P[i], d = b.map((v, e) => v - a[e]), t = limitar(((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2)), q = [x - a[0] - d[0] * t, y - a[1] - d[1] * t, z - a[2] - d[2] * t], l = hypot(...q) - C.R[i - 1] - (C.R[i] - C.R[i - 1]) * t; if (!mejor || l < mejor.l) mejor = { l, C, i, t, q }; }
    const { C, i, t, q } = mejor; if (!C.N) { C.N = []; let n = null; for (let k = 1; k < C.P.length; k++) { const d = unidad(C.P[k].map((v, e) => v - C.P[k - 1][e])); n ||= cruz(d, Math.abs(d[1]) < 0.8 ? [0, 1, 0] : [1, 0, 0]); n = unidad(n.map((v, e) => v - d[e] * (n[0] * d[0] + n[1] * d[1] + n[2] * d[2]))); C.N[k] = [n, cruz(d, n)]; } }
    const [n, m] = C.N[i], c = q[0] * n[0] + q[1] * n[1] + q[2] * n[2], s = q[0] * m[0] + q[1] * m[1] + q[2] * m[2], h = hypot(c, s) || 1; return [c / h, s / h, (i - 1 + t) / (C.P.length - 1)];
  }
  if (f.bolas) { let m = null; f.bolas.forEach((b, i) => { const l = hypot(x - b[0], y - b[1], z - b[2]) - b[3]; if (!m || l < m.l) m = { l, b, i }; }); const e = unidad([sin(m.i * 12.9), cos(m.i * 7.3), sin(m.i * 3.1 + 1)]), q = unidad([x - m.b[0], y - m.b[1], z - m.b[2]]), a = 2 * Math.acos(limitar(q[0] * e[0] + q[1] * e[1] + q[2] * e[2], -1, 1)); return [cos(a), sin(a), 0.5]; }
  const a = atan2(z + 0.014, y - 0.75); return [cos(a), sin(a), 0.5];
}
function pieza(M, [f, parte, huesos, c, paso, par], todo) {
  if (FINO) paso *= parte === "pelo" || parte === "piel" ? 0.72 : 0.8;
  for (const l of par ? ["i", "d"] : [""]) {
    const g = l === "d" ? espejo(f) : f, H = l ? huesos.map((h) => (h in INDICE ? h : `${h}_${l}`)) : huesos;
    let k = c || (() => { const a = suma(MUNECA, [-0.1, -0.2, -0.1]), b = suma(MUNECA, [0.16, 0.06, 0.15]); return [a, b]; })();
    if (l === "d") k = [[-k[1][0], k[0][1], k[0][2]], [-k[0][0], k[1][1], k[1][2]]];
    const m = malla(g, k, paso), b = M.p.length / 3;
    M.p.push(...m.p); M.n.push(...m.n); for (const i of m.i) M.i.push(b + i);
    for (let v = 0; v < m.p.length; v += 3) {
      const [x, y, z] = [m.p[v], m.p[v + 1], m.p[v + 2]], [nx, ny, nz] = [m.n[v], m.n[v + 1], m.n[v + 2]];
      const cerca = f === mangas ? dos(f) : todo; let ao = 0; for (const [h, w] of [[0.012, 0.3], [0.03, 0.35], [0.06, 0.35]]) ao += w * limitar(1 - cerca(x + nx * h, y + ny * h, z + nz * h) / h);
      const q0 = FINO && parte === "pelo" ? hebra(f, x, y, z) : null; if (FINO) M.t.push(q0 ? q0[0] : 0, q0 ? q0[1] : 0);
      M.c.push(PARTES[parte] * 16, Math.round(255 * (1 - limitar(ao))), FINO ? (f.tela || 0) * 16 : 0, q0 ? Math.round(255 * limitar(q0[2])) : 255);
      const w = pesos(H, x, y, z); while (w.length < 4) w.push([0, 0]);
      const q = w.map(([, p]) => Math.round(p * 255)); q[0] += 255 - q.reduce((a, s) => a + s, 0); M.j.push(...w.map(([i]) => i)); M.w.push(...q);
    }
  }
}
/** Donde se juntan dos mechones el dato brincaba de un punto al siguiente y se veían triángulos: aquí se reparte entre los vecinos y queda una unión suave. */
function peina(M) {
  const n = M.p.length / 3, pares = new Set(); for (let i = 0; i < M.i.length; i += 3) for (let k = 0; k < 3; k++) { const a = M.i[i + k], b = M.i[i + (k + 1) % 3]; pares.add(a < b ? a * n + b : b * n + a); }
  for (let v = 0; v < 8; v++) { const s = new Float64Array(n * 4); for (const e of pares) { const a = Math.floor(e / n), b = e % n; for (const [x, y] of [[a, b], [b, a]]) { s[4 * x] += M.t[2 * y]; s[4 * x + 1] += M.t[2 * y + 1]; s[4 * x + 2] += M.c[4 * y + 3]; s[4 * x + 3]++; } } for (let i = 0; i < n; i++) { const c = s[4 * i + 3]; if (!c) continue; M.t[2 * i] = (M.t[2 * i] + s[4 * i]) / (c + 1); M.t[2 * i + 1] = (M.t[2 * i + 1] + s[4 * i + 1]) / (c + 1); M.c[4 * i + 3] = (M.c[4 * i + 3] + s[4 * i + 2]) / (c + 1); } }
}
const nueva = () => ({ p: [], n: [], c: [], j: [], w: [], i: [], t: [] });
const dos = (f) => une(0, f, espejo(f));
const TODO = une(0, cara, cuello, sudadera, dos(mangas), bolsa, capucha, cintura, dos(muneca), pantalon, dos(dobladillo), dos(tenis), dos(suela), dos(mano), ...dedos.map(dos));

function escribir(ruta, mallas) {
  const trozos = [], vistas = [], acc = []; let n = 0;
  const mete = (arr, comp, tipo, objetivo, norma, conMin) => {
    const b = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength), k = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 }[tipo];
    vistas.push({ buffer: 0, byteOffset: n, byteLength: b.length, ...(objetivo ? { target: objetivo } : {}) });
    const a = { bufferView: vistas.length - 1, componentType: comp, count: arr.length / k, type: tipo, ...(norma ? { normalized: true } : {}) };
    if (conMin) { a.min = [9, 9, 9]; a.max = [-9, -9, -9]; for (let i = 0; i < arr.length; i++) { a.min[i % 3] = Math.min(a.min[i % 3], arr[i]); a.max[i % 3] = Math.max(a.max[i % 3], arr[i]); } }
    acc.push(a); trozos.push(b); n += b.length; const r = (4 - n % 4) % 4; if (r) { trozos.push(Buffer.alloc(r)); n += r; } return acc.length - 1;
  };
  const nodos = HUESOS.map(([nombre, padre, p]) => ({ name: nombre, translation: padre ? p.map((v, i) => v - DE[padre][i]) : p }));
  HUESOS.forEach(([, padre], i) => { if (padre) (nodos[INDICE[padre]].children ||= []).push(i); });
  const inv = new Float32Array(HUESOS.flatMap(([, , p]) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -p[0], -p[1], -p[2], 1])), ibm = mete(inv, 5126, "MAT4");
  const meshes = Object.entries(mallas).map(([nombre, M]) => ({ name: nombre, primitives: [{ material: 0, indices: mete(new Uint32Array(M.i), 5125, "SCALAR", 34963), attributes: {
    POSITION: mete(new Float32Array(M.p), 5126, "VEC3", 34962, false, true), NORMAL: mete(new Float32Array(M.n), 5126, "VEC3", 34962), COLOR_0: mete(new Uint8Array(M.c), 5121, "VEC4", 34962, true), ...(FINO ? { TEXCOORD_0: mete(new Float32Array(M.t), 5126, "VEC2", 34962) } : {}), JOINTS_0: mete(new Uint8Array(M.j), 5121, "VEC4", 34962), WEIGHTS_0: mete(new Uint8Array(M.w), 5121, "VEC4", 34962, true) } }] }));
  const base = nodos.length; meshes.forEach((m, i) => nodos.push({ name: m.name, mesh: i, skin: 0 }));
  const json = { asset: { version: "2.0", generator: "alumno.mjs" }, scene: 0, scenes: [{ nodes: [0, ...meshes.map((_, i) => base + i)] }], nodes: nodos, meshes, skins: [{ joints: HUESOS.map((_, i) => i), inverseBindMatrices: ibm, skeleton: 0 }], materials: [{ name: "alumno" }], accessors: acc, bufferViews: vistas, buffers: [{ byteLength: n }] };
  let j = Buffer.from(JSON.stringify(json)); j = Buffer.concat([j, Buffer.alloc((4 - j.length % 4) % 4, 32)]); const bin = Buffer.concat(trozos), cab = (a, b) => { const x = Buffer.alloc(8); x.writeUInt32LE(a, 0); x.writeUInt32LE(b, 4); return x; }, ini = Buffer.alloc(12);
  ini.writeUInt32LE(0x46546c67, 0); ini.writeUInt32LE(2, 4); ini.writeUInt32LE(28 + j.length + bin.length, 8);
  writeFileSync(ruta, Buffer.concat([ini, cab(j.length, 0x4e4f534a), j, cab(bin.length, 0x004e4942), bin]));
}

// cada pieza por separado, para repartirlas entre los hilos: [malla, pieza, contra qué se mide la sombra de rincón]
const TAREAS = [...CUERPO.map((p) => ["cuerpo", p, TODO])];
for (const [n, { partes, extra = [] }] of Object.entries(PEINADOS)) { const con = une(0, cara, ...partes.map((p) => p[0])); for (const [f, h, c, paso] of partes) TAREAS.push(["pelo_" + n, [f, "pelo", [h], c, paso], con]); for (const [f, h, c, paso] of extra) TAREAS.push(["pelo_" + n, [f, "extra", [h], c, paso], con]); }
for (const [n, partes] of Object.entries(EXTRAS)) for (const [f, parte, h, c, paso, par] of partes) TAREAS.push([n, [f, parte, [h].flat(), c, paso, par], par ? dos(f) : une(0, cara, f)]);

if (!isMainThread) {
  parentPort.on("message", (i) => { const M = nueva(); pieza(M, TAREAS[i][1], TAREAS[i][2]); parentPort.postMessage([i, M]); }).postMessage([-1]);
} else if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const salida = process.argv[2] || fileURLToPath(new URL("../alumnos.glb", import.meta.url)), mallas = {}, hechas = []; let sig = 0;
  await Promise.all(Array.from({ length: 6 }, () => new Promise((ok, mal) => {
    const w = new Worker(new URL(import.meta.url)); w.on("error", mal);
    w.on("message", ([i, M]) => { if (i >= 0) hechas[i] = M; if (sig < TAREAS.length) w.postMessage(sig++); else { w.terminate(); ok(); } });
  })));
  TAREAS.forEach(([n], i) => { const A = mallas[n] ||= nueva(), M = hechas[i], b = A.p.length / 3; for (const k of ["p", "n", "c", "j", "w", "t"]) for (const v of M[k]) A[k].push(v); for (const v of M.i) A.i.push(b + v); });
  if (FINO) for (const n in mallas) if (n.startsWith("pelo")) peina(mallas[n]);
  escribir(salida, mallas);
  for (const [n, m] of Object.entries(mallas)) console.log(n, m.i.length / 3, "triángulos");
}
