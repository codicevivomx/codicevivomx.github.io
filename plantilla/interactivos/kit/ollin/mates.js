// Kit · Ollin · funciones matemáticas propias (docs/motor.md §3).
// La norma de JavaScript deja libre la aproximación de Math.exp, Math.log y Math.pow; + − × ÷ y Math.sqrt sí están
// fijadas bit a bit (IEEE 754, sin fusionar multiplicación y suma). Aquí todo sale de esas operaciones: el mismo
// estado, bit a bit, en cualquier navegador. Medido: con Math.exp, Chrome termina la práctica en otro estado (§11.3).
//
// expPropia y lnPropia son transcripciones de e_exp.c y e_log.c de FreeBSD/fdlibm (lnPropia, en la forma de musl):
//   Copyright (C) 1993, 2004 by Sun Microsystems, Inc. All rights reserved.
//   Permission to use, copy, modify, and distribute this software is freely granted,
//   provided that this notice is preserved.
// potenciaPropia NO es e_pow.c: es exp(y × ln x) (y multiplicaciones exactas si y es un entero chico). Su error es de
// unas unidades en el último dígito, no media: alcanza para el motor y es igual en todos los aparatos.
//
// Regla del núcleo (§11.3, propuesta 6): dentro del paso ningún decimal cruza una llamada. Por eso hay versiones «En»,
// que leen a[i] y dejan ahí el resultado.
const LN2_ALTO = 6.93147180369123816490e-01, LN2_BAJO = 1.90821492927058770002e-10, INV_LN2 = 1.44269504088896338700e+00;
const P1 = 1.66666666666666019037e-01, P2 = -2.77777777770155933842e-03, P3 = 6.61375632143793436117e-05,
  P4 = -1.65339022054652515390e-06, P5 = 4.13813679705723846039e-08;
const LG1 = 6.666666666666735130e-01, LG2 = 3.999999999940941908e-01, LG3 = 2.857142874366239149e-01, LG4 = 2.222219843214978396e-01,
  LG5 = 1.818357216161805012e-01, LG6 = 1.531383769920937332e-01, LG7 = 1.479819860511658591e-01;
// 2^k exacto para k de −1022 a 1023, hecho con multiplicaciones por 2 (exactas)
const DOS = new Float64Array(2046);
{ let p = 1; for (let k = 0; k <= 1023; k++) { DOS[k + 1022] = p; p *= 2; } p = 1; for (let k = 0; k >= -1022; k--) { DOS[k + 1022] = p; p *= 0.5; } }
const VISTA = new DataView(new ArrayBuffer(8));      // los bits de un número, sin depender del orden de bytes del aparato

/** e^x. @param {number} x @returns {number} */
export function expPropia(x) {
  if (x !== x) return x;
  if (x > 709.782712893384) return Infinity;
  if (x < -708.3964185322641) return 0;          // el motor no necesita subnormales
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

/** Logaritmo natural. @param {number} x @returns {number} */
export function lnPropia(x) {
  if (x !== x || x < 0) return NaN;
  if (x === 0) return -Infinity;
  if (x === Infinity) return x;
  let k = 0;
  if (x < 2.2250738585072014e-308) { x *= 18014398509481984; k = -54; }       // subnormal: × 2^54 (exacto)
  VISTA.setFloat64(0, x);
  let alto = VISTA.getUint32(0);
  alto += 0x3ff00000 - 0x3fe6a09e;                                             // x = 2^k × (1 + f), con √2/2 ≤ 1 + f < √2
  k += (alto >>> 20) - 0x3ff;
  VISTA.setUint32(0, (alto & 0x000fffff) + 0x3fe6a09e);
  const f = VISTA.getFloat64(0) - 1, mitad = 0.5 * f * f, s = f / (2 + f), z = s * s, w = z * z;
  const t1 = w * (LG2 + w * (LG4 + w * LG6)), t2 = z * (LG1 + w * (LG3 + w * (LG5 + w * LG7))), R = t2 + t1;
  return s * (mitad + R) + k * LN2_BAJO - mitad + f + k * LN2_ALTO;
}

/** x^y para x > 0 (o y entero). @param {number} x @param {number} y @returns {number} */
export function potenciaPropia(x, y) {
  if (y === 0) return 1;
  if (y === (y | 0) && y >= -64 && y <= 64) {                                  // entero chico: multiplicaciones
    let r = 1, b = x, n = y < 0 ? -y : y;
    while (n) { if (n & 1) r *= b; b *= b; n >>>= 1; }
    return y < 0 ? 1 / r : r;
  }
  if (x !== x || y !== y || x < 0) return NaN;
  if (x === 0) return y > 0 ? 0 : Infinity;
  return expPropia(y * lnPropia(x));
}

/** @param {Float64Array} a @param {number} i */
export function expEn(a, i) { a[i] = expPropia(a[i]); }
/** @param {Float64Array} a @param {number} i */
export function lnEn(a, i) { a[i] = lnPropia(a[i]); }
/** a[i] = a[i]^a[i + 1]. @param {Float64Array} a @param {number} i */
export function potenciaEn(a, i) { a[i] = potenciaPropia(a[i], a[i + 1]); }

// Huella: FNV-1a de 32 bits, dos veces con semillas distintas, sobre bytes. 16 dígitos hexadecimales.
/** @param {Uint8Array} u8 @param {number} [h1] @param {number} [h2] @returns {[number, number]} */
export function huellaBytes(u8, h1 = 0x811c9dc5, h2 = 0x01000193) {
  for (let i = 0; i < u8.length; i++) { const b = u8[i]; h1 = Math.imul(h1 ^ b, 0x01000193); h2 = Math.imul(h2 ^ b, 0x85ebca6b) + 0x9e3779b9 | 0; }
  return [h1 >>> 0, h2 >>> 0];
}
/** @param {number} n @returns {string} */
export const hex8 = (n) => (n >>> 0).toString(16).padStart(8, "0");
