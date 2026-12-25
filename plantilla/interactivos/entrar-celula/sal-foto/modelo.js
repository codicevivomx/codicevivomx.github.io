// El agua de cada célula, sin dibujo ni DOM: se prueba con node. La cuenta es la misma de «Célula vegetal» (osmosis.js).
// Los números son una ESCALA DE PRUEBA para que se vea en segundos: ni el tiempo ni la concentración son medidas.
import { crearCelula, pasoCelula } from "../../sub-celula-vegetal/comun/osmosis.js";
export const SAL = 0.76, LLAVE = 0.05, LADO = 1600;
const azar = (k, s) => { const x = Math.sin(k * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };

/** celulas: {id: {c, eje, t}} de celulas.json */
export function crearModelo(celulas) {
  const cels = Object.entries(celulas).map(([id, d]) => {
    const k = Number(id), a = azar(k, 1), b = azar(k, 2);
    return { k, d, cel: crearCelula(0.5 * (0.88 + 0.24 * a)), ritmo: 2.4 + 2.8 * b, llega: 0.4 + 3 * (d.c[0] / LADO) + 0.9 * azar(k, 3), ve: 1, vel: 0 };
  });
  const m = { cels, agua: "llave", t: 99, frente: 2 };
  m.echa = (agua) => { m.agua = agua; m.t = 0; };
  m.paso = (dt) => {
    m.t += dt; m.frente = (m.t - 0.4) / 3;                       // por dónde va el agua nueva, de izquierda a derecha
    for (const c of cels) {
      if (m.t >= c.llega) c.afuera = m.agua;
      pasoCelula(c.cel, c.afuera === "sal" ? SAL : LLAVE, dt * c.ritmo * (c.afuera === "sal" ? 1 : 0.55));
      const w = 3.2; c.vel += (w * w * (c.cel.V - c.ve) - 2 * w * c.vel) * dt; c.ve = Math.min(1, c.ve + c.vel * dt);     // lo que se ve arranca suave y termina con calma
      if (c.cel.V === 1 && c.ve > 0.9995) { c.ve = 1; c.vel = 0; }
    }
  };
  /** ¿ya casi no cambia nada? */
  m.quieto = () => m.t > 5 && cels.every((c) => Math.abs(c.vel) < 0.007);
  m.enFoto = () => cels.every((c) => c.ve === 1);
  return m;
}

/** los 16 números que necesita el dibujo para una célula que conserva `ve` de su área */
export function medidas(c, sal = new Float32Array(16)) {
  const T = c.d.t, n = T.length - 1, ar = Math.max(T[n][0], c.ve); let i = 0; while (i < n - 1 && T[i + 1][0] > ar) i++;
  const f = Math.min(1, Math.max(0, (T[i][0] - ar) / (T[i][0] - T[i + 1][0]))), e = (j) => T[i][j] + f * (T[i + 1][j] - T[i][j]), G = [T[0][1], T[0][2], T[0][3], T[0][4]];
  const E = [e(1), e(2), e(3), e(4)], O = G.map((g, j) => g + 0.45 * (E[j] - g));
  sal.set([0.8 * (i + f) / n, Math.min(1, (1 - ar) * 25), Math.min(1.7, ar ** -0.75), Math.min(1, (1 - ar) * 8), ...c.d.c, ...c.d.eje, ...E, ...O]);
  return sal;
}
