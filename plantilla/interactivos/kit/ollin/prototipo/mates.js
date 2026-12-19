// Ollin · prototipo · funciones matemáticas propias (cambio 4 de la revisión, riesgo R3).
// La norma de JavaScript deja libre la aproximación de Math.exp; + − × ÷ y Math.sqrt sí están fijadas bit a bit
// (IEEE 754, sin fusionar multiplicación y suma). Esta exponencial usa solo esas operaciones.
//
// expPropia es una transcripción del algoritmo de e_exp.c de FreeBSD/fdlibm:
//   Copyright (C) 2004 by Sun Microsystems, Inc. All rights reserved.
//   Permission to use, copy, modify, and distribute this software is freely granted,
//   provided that this notice is preserved.
const LN2_ALTO = 6.93147180369123816490e-01, LN2_BAJO = 1.90821492927058770002e-10, INV_LN2 = 1.44269504088896338700e+00;
const P1 = 1.66666666666666019037e-01, P2 = -2.77777777770155933842e-03, P3 = 6.61375632143793436117e-05,
  P4 = -1.65339022054652515390e-06, P5 = 4.13813679705723846039e-08;
// 2^k exacto para k de −1022 a 1023, hecho con multiplicaciones por 2 (exactas)
const DOS = new Float64Array(2046);
{ let p = 1; for (let k = 0; k <= 1023; k++) { DOS[k + 1022] = p; p *= 2; } p = 1; for (let k = 0; k >= -1022; k--) { DOS[k + 1022] = p; p *= 0.5; } }

export function expPropia(x) {
  if (x !== x) return x;
  if (x > 709.782712893384) return Infinity;
  if (x < -708.3964185322641) return 0;          // el prototipo no necesita subnormales
  let k = 0, alto = x, bajo = 0;
  if (x > 0.34657359027997264 || x < -0.34657359027997264) {      // |x| > ln(2)/2
    k = (INV_LN2 * x + (x < 0 ? -0.5 : 0.5)) | 0;
    alto = x - k * LN2_ALTO; bajo = k * LN2_BAJO;
  }
  const r = alto - bajo, t = r * r;
  const c = r - t * (P1 + t * (P2 + t * (P3 + t * (P4 + t * P5))));
  const y = 1 - ((bajo - (r * c) / (2 - c)) - alto);
  return k === 0 ? y : y * DOS[k + 1022];
}

// La misma, sin que ningún decimal cruce la llamada: lee a[i] y deja ahí el resultado (así no reserva memoria en el paso)
export function expEn(a, i) { a[i] = expPropia(a[i]); }
export function expNativaEn(a, i) { a[i] = Math.exp(a[i]); }

// Huella: FNV-1a de 32 bits, dos veces con semillas distintas, sobre los bytes de un Float64Array. 16 dígitos hex.
export function huellaBytes(u8, h1 = 0x811c9dc5, h2 = 0x01000193) {
  for (let i = 0; i < u8.length; i++) { const b = u8[i]; h1 = Math.imul(h1 ^ b, 0x01000193); h2 = Math.imul(h2 ^ b, 0x85ebca6b) + 0x9e3779b9 | 0; }
  return [h1 >>> 0, h2 >>> 0];
}
export const hex8 = (n) => (n >>> 0).toString(16).padStart(8, "0");
export function huellaF64(f) { const [a, b] = huellaBytes(new Uint8Array(f.buffer, f.byteOffset, f.byteLength)); return hex8(a) + hex8(b); }
