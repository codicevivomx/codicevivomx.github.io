// El brazo de la balanza, con la gravedad como dato. Es la misma ecuación de Ollin (kit/ollin/mecanica.js: I θ″ + b θ′ + κ θ = g·r·(carga − pesas)) con sus mismos
// números y su misma función de paso. Ollin trae la gravedad fija; aquí entra de fuera, y eso es lo único que habría que agregarle.
//   · el ángulo donde se detiene no depende de g: la Luna jala menos a la moneda y también a las pesas. Por eso marca lo mismo
//   · lo que sí cambia es el vaivén: con menos gravedad, la aguja va más despacio
import { transicion } from "../../../interactivos/kit/ollin/mecanica.js";
import CAL from "../../../interactivos/kit/ollin/datos/calibracion-mecanica.json" with { type: "json" };

const C = CAL.mecanica.balanza, GR = Math.PI / 180, DT = 1 / 240, SENS = C.sensibilidad_grados_g * GR * 1e3, TOPE = C.tope_grados * GR;      // rad por kg
export const TIERRA = 9.80665;
/** masas de balanza.json (las compara pruebas/fisica.mjs): no se cambian aquí */
export const MUESTRAS = {
  moneda_10: { nombre: "Moneda de $10", la: "la moneda de $10", masa: 10.329, lee: 10.3 },
  moneda_5: { nombre: "Moneda de $5", la: "la moneda de $5", masa: 7.07, lee: 7.1 },
  piedra: { nombre: "Piedra", la: "la piedra", masa: 86.4, lee: 86.4 },
};
export function crearBrazo(g = TIERRA) {
  let x = 0, v = 0, resta = 0, racha = 1e9; const P = new Float64Array(4);
  const B = {
    g, carga: 0, pesas: 0, get angulo() { return x; }, get falta() { return B.carga - B.pesas; }, get periodo() { return 2 * Math.PI / Math.sqrt(B.g * C.brazo_platillo_m / SENS / (C.inercia_kg_m2 + C.brazo_platillo_m ** 2 * B.carga * 1e-3)); },
    quieto: true, tope: 0, get enCero() { return B.quieto && !B.tope && Math.abs(x) <= C.en_cero_g * 1e-3 * SENS; },
    /** el brinco de algo que cae en el platillo, en grados por segundo */
    golpe(q) { v += q * GR; racha = 0; B.quieto = false; }, mueve() { racha = 0; B.quieto = false; },
    /** ms que pasaron. Regresa true si el brazo se movió. choque: con qué rapidez llegó a su tope */
    paso(ms) {
      const x0 = x; B.choque = 0; resta += Math.min(ms, 60) / 1000; const xeq = (B.carga - B.pesas) * 1e-3 * SENS, k = B.g * C.brazo_platillo_m / SENS, M = C.inercia_kg_m2 + C.brazo_platillo_m ** 2 * B.carga * 1e-3, w2 = k / M, tol = C.quieto_g * 1e-3 * SENS; transicion(w2, C.freno_N_m_s / M, DT, P);
      while (resta >= DT) { resta -= DT; const y = x - xeq, va = v; x = xeq + P[0] * y + P[1] * v; v = P[2] * y + P[3] * v; let t = 0; if (x > TOPE) { x = TOPE; v = 0; t = 1; } else if (x < -TOPE) { x = -TOPE; v = 0; t = -1; } if (t && t !== B.tope) B.choque = Math.abs(va) / GR; B.tope = t; if (t || (Math.abs(x - xeq) <= tol && Math.abs(v) <= tol * Math.sqrt(w2))) racha++; else racha = 0; }
      B.quieto = racha * DT >= CAL.mecanica.quieto_s; if (B.quieto && !B.tope) { x = xeq; v = 0; } return Math.abs(x - x0) > 1e-7;
    }, choque: 0,
  };
  return B;
}
