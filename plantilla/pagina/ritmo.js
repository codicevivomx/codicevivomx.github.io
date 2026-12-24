// Ritmo: cuándo y cuánto se mueve cada cosa. Solo cuentas, sin dibujo: se prueba en node (pruebas/probar-ritmo.mjs).
// Todo es función del tiempo: la misma t da siempre la misma pose. Así la pausa es exacta y las tiras se repiten.
export const TAU = Math.PI * 2;
export const limitar = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const suave = (x) => { x = limitar(x); return x * x * (3 - 2 * x); };
export const mezcla = (a, b, t) => a + (b - a) * t;
export const azar = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

/** Ruido suave de 1 dimensión, de -1 a 1: no se repite. */
export function ruido(x, semilla = 0) {
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return mezcla(azar(i + semilla * 57), azar(i + 1 + semilla * 57), u) * 2 - 1;
}

/** Resorte que se suelta en x = 1 y busca el 0. omega en rad/s, z = amortiguamiento (menor que 1). */
export function resorte(t, omega, z) {
  if (t <= 0) return { x: 1, v: 0 };
  const wd = omega * Math.sqrt(1 - z * z), e = Math.exp(-z * omega * t), k = z / Math.sqrt(1 - z * z);
  return { x: e * (Math.cos(wd * t) + k * Math.sin(wd * t)), v: -e * (omega / Math.sqrt(1 - z * z)) * Math.sin(wd * t) };
}

// La masa (0 ligera, 1 pesada) decide todos los tiempos del pop.
export function caracter(masa) {
  return {
    anticipa: mezcla(0.16, 0.26, masa),     // segundos de globo tenso antes de estallar
    omega: mezcla(25, 12.5, masa),          // rapidez del inflado
    z: mezcla(0.27, 0.5, masa),             // lo pesado casi no se pasa
    globo: mezcla(0.72, 0.6, masa),         // tamaño del globo antes de estallar
  };
}

/** La pose de una pieza t segundos después de que asoma su globo. */
export function pose(t, masa) {
  if (t <= 0) return { visible: false, escala: 0.001, estira: 0, bola: 1, inflado: 0, lejos: 1, giro: 0 };
  const c = caracter(masa);
  if (t < c.anticipa) {
    const u = t / c.anticipa, sale = 1 - Math.pow(1 - limitar(u / 0.55), 3), aprieta = suave((u - 0.5) / 0.5);
    return {
      visible: true, globo: true, bola: 1, lejos: 1, inflado: 0,
      escala: c.globo * (sale - 0.2 * aprieta),
      estira: -0.22 * aprieta + 0.035 * aprieta * Math.sin(t * 150),      // se aplasta y tiembla: está por tronar
      giro: 0,
    };
  }
  const s = t - c.anticipa, e0 = c.globo * 0.8,                       // nace del tamaño que tenía el globo: no queda hueco
     r = resorte(s, c.omega, c.z), w = resorte(s, c.omega * 0.72, c.z * 0.8);
  const pico = Math.PI / (c.omega * Math.sqrt(1 - c.z * c.z)), forma = limitar(s / (pico * 1.15));
  return {
    visible: true,
    escala: 1 - (1 - e0) * r.x,
    estira: limitar(-r.v / c.omega, -1, 1) * 0.3 * (1 - 0.35 * masa) - 0.22 * Math.exp(-s * 40),
    bola: 1 - forma * forma * (3 - 2 * forma),
    inflado: -r.x * (1 - 0.4 * masa),                                     // más de 0 cuando se pasa de aire
    lejos: w.x,                                                           // llega a su lugar un poco después de inflarse
    giro: -w.v / c.omega * (1 - masa),
  };
}

/** La obra: cada etapa sube de adentro de la anterior, se pasa apenas y se asienta. Sin globo: es piedra. De 0 a 1 (y un poquito más). */
export const asienta = (t, masa) => { const d = mezcla(0.2, 0.3, masa), u = limitar(t / d); return u < 1 ? 1.045 * u * u * (3 - 2 * u) : 1 + 0.045 * Math.exp(-(t - d) * 16) * Math.cos((t - d) * 34); };

/** Cuánto se comprime todo el instrumento s segundos después de que cae una pieza. */
export const golpe = (s, masa) => s <= 0 ? 0 : (0.008 + 0.05 * masa * masa) * Math.exp(-s * 7.5) * Math.sin(s * 24);

/** Respuesta a un toque: se agacha, salta y cae. y en metros; estira conserva el volumen. */
export function brinco(s) {
  if (s <= 0 || s > 1.6) return { y: 0, estira: 0 };
  if (s < 0.11) return { y: 0, estira: -0.13 * Math.sin((s / 0.11) * Math.PI / 2) };
  const a = s - 0.11, D = 0.3;
  if (a < D) { const u = a / D; return { y: 0.05 * 4 * u * (1 - u), estira: mezcla(-0.13, 0.09, suave(u / 0.3)) * (1 - 0.6 * suave((u - 0.3) / 0.7)) }; }
  const b = a - D;
  return { y: 0, estira: 0.036 * Math.exp(-b * 60) - 0.12 * Math.exp(-b * 8) * Math.sin(b * 27) };
}

// Solistas: después de la entrada solo un instrumento hace un gesto a la vez. El orden y el momento salen del número de
// turno, revueltos: no hay un ciclo que se repita.
export const TURNO = 3.7;
const crudo = (k, n) => Math.floor(azar(k * 1.37 + 3) * n);
export function solista(t, n) {
  if (t < 0) return { quien: -1, s: -1, turno: -1 };
  const k = Math.floor(t / TURNO);
  let q = crudo(k, n);
  if (k > 0 && q === crudo(k - 1, n)) q = (q + 1 + Math.floor(azar(k + 0.5) * (n - 1))) % n;
  return { quien: q, s: t - k * TURNO - 0.2 - azar(k + 91) * 1.1, turno: k };
}

/** Un giro de un cuarto de vuelta con anticipación y un rebote al encajar (0 → 1 en 0.7 s). */
export function encaje(s) {
  if (s <= 0) return 0;
  if (s < 0.14) return -0.1 * suave(s / 0.14);
  const r = resorte(s - 0.14, 15, 0.42);
  return 1 - 1.1 * r.x;
}
