// Kit · Maitl: el freno del agua (24 dic, encargo de Gato para la probeta de E). Solo números: sin 3D ni DOM (corre igual en node).
// Lo usan kit/maitl-hilo.js (algo que cuelga de un hilo) y kit/maitl-nucleo.js (lo que va en la mano: `aguas`).
//
// Qué pasa de verdad: al entrar, el agua frena con la rapidez al cuadrado, hay que mover también agua (pesa como si trajera más
// masa) y el objeto pesa menos. Dentro de un tubo angosto frena mucho más, porque el agua tiene que pasar por la rendija.
// Qué se exagera: `exagera` (3) acorta el frenado para que se sienta en el dedo. Es tacto, no una medida: ningún número que lea el
// alumno sale de aquí; el volumen y el nivel los da Ollin.
//
//   const A = crearFreno({ masa_g: 24, volumen_ml: 9, radio_m: 0.0108, tubo_m: 0.0129 });
//   A.frena(v, u, dt) → la velocidad después de dt con la fracción `u` (0–1) bajo el agua
//   A.peso(u) → con qué fracción de la gravedad cae ahí (1: en el aire) · A.carga(u) → cuánto pesa ahí, de su peso en el aire · A.largo_m → metros en que pierde ⅔ de su rapidez, ya exagerado
const fin = (v) => typeof v === "number" && Number.isFinite(v), limitar = (v, a, b) => Math.min(b, Math.max(a, v));
export const RHO = 1000, CD = 0.47;                       // kg/m³ del agua · arrastre de una esfera (verificar: falta su cita en contenido/)
/** @param {{ masa_g?: number, volumen_ml?: number, radio_m?: number, tubo_m?: number, exagera?: number }} o */
export function crearFreno({ masa_g = 50, volumen_ml, radio_m = 0.012, tubo_m, exagera = 3 } = {}) {
  for (const [k, v] of Object.entries({ masa_g, radio_m, exagera })) if (!fin(v) || !(v > 0)) throw new Error(`Maitl: el freno del agua pide ${k} mayor que cero (llegó ${v})`);
  const m = masa_g / 1000, V = fin(volumen_ml) ? volumen_ml * 1e-6 : 4 / 3 * Math.PI * radio_m ** 3, desaloja = RHO * V;
  const tapa = fin(tubo_m) && tubo_m > 0 ? limitar(radio_m / tubo_m, 0, 0.9) ** 2 : 0;                 // cuánto del tubo tapa
  const largo_m = limitar(2 * (m + desaloja / 2) / (RHO * CD * Math.PI * radio_m ** 2) * (1 - tapa) ** 2 / exagera, 0.004, 1);
  return { largo_m, flota: desaloja >= m,
    // resuelto exacto para el arrastre al cuadrado: nunca voltea la velocidad, a ningún ritmo de cuadros
    frena: (v, u, dt) => v / (1 + Math.abs(v) * limitar(u, 0, 1) * dt / largo_m),
    // lo que jala hacia abajo, en fracción de la gravedad (con el agua que mueve). Lo que flota no se hunde solo: eso es de Ollin
    peso: (u) => { const k = limitar(u, 0, 1); return Math.max(0, m - desaloja * k) / (m + desaloja / 2 * k); },
    // lo que carga el hilo, en fracción de su peso en el aire, si además acelera `a` (m/s²)
    carga: (u, a = 0) => { const k = limitar(u, 0, 1); return (m - desaloja * k + (m + desaloja / 2 * k) * a / 9.81) / m; } };
}
/** Fracción bajo el agua de algo de `alto` metros con su base en `y`. @param {number} y @param {number} alto @param {number} nivel */
export const sumergido = (y, alto, nivel) => (fin(nivel) && alto > 0 ? limitar((nivel - y) / alto, 0, 1) : 0);
