// Ósmosis de la célula vegetal y el agua bajo el cubreobjetos (sub-simulador «Célula vegetal», carril B, 20 dic 2026).
// Diseño y fuentes: docs/sub-simuladores.md §1. Sin dibujo ni DOM: se puede probar con node.
//
// Célula: V = volumen del protoplasto (membrana + citoplasma + vacuola) entre el de la pared (1 = pegado a la pared).
//   dV/dt = k (n/V − c_fuera)      el agua va hacia donde hay más solutos ([B] §5.2)
//   V ≤ 1: la pared no deja crecer más (turgencia, [B] §5.2); si V < 1 la membrana se despega (plasmólisis).
// Porta: el agua bajo el cubreobjetos, en tiras de 0.5 mm de la orilla izquierda (la de la gota) a la derecha (la del
// papel filtro). Solo corre si hay gota a la izquierda Y papel seco a la derecha (el papel jala); sin papel solo se
// difunde, muy lento.
// Todos los números de abajo son una ESCALA DE PRUEBA (verificar): concentraciones relativas, tiempos para que la
// plasmólisis se vea en ~10 s, volumen de la gota y lo que bebe un papel.

import osm from "../../kit/ollin/datos/osmosis.json" with { type: "json" };
import lam from "../../kit/ollin/datos/laminilla.json" with { type: "json" };

export const PARAM = {
  k: 0.09,          // rapidez del agua por la membrana (1/s) — verificar
  n: osm.cuerpos.cebolla.solutos.valor,   // solutos de la vacuola (relativo; cada célula varía ±12 %): de los datos de Ollin
  cLlave: lam.liquidos.llave.solutos,     // agua de la llave (relativo): de los datos de Ollin
  cSal: 1.2,        // agua con sal (relativo) — verificar
  vMin: 0.25,       // el protoplasto no se encoge más que esto
  anchoMm: 22,      // cubreobjetos de 22 mm — verificar con el material de la escuela
  tiraMm: 0.5,
  flujo: 2,         // tiras por segundo mientras el papel jala — verificar
  gota: 7,          // una gota llena 7 tiras — verificar
  capacidadPapel: 70, // lo que bebe una tira de papel antes de mojarse toda — verificar
  difusion: 0.02,   // tiras²/s
};

export const N_TIRAS = Math.round(PARAM.anchoMm / PARAM.tiraMm);

export function crearCelula(n = PARAM.n) { return { V: 1, n, minV: 1, despegada: false, recuperada: false }; }

export function pasoCelula(cel, cFuera, dt) {
  const dV = PARAM.k * (cel.n / cel.V - cFuera) * dt;
  cel.V = Math.min(1, Math.max(PARAM.vMin, cel.V + dV));
  cel.minV = Math.min(cel.minV, cel.V);
  if (cel.V < 0.9) cel.despegada = true;                 // plasmólisis que ya se ve
  if (cel.despegada && cel.V >= 0.999) cel.recuperada = true;
  return cel;
}

export function crearPorta() {
  return { c: new Float32Array(N_TIRAS).fill(PARAM.cLlave), charco: 0, cCharco: PARAM.cLlave, papel: { puesto: false, mojado: 0 }, gotas: 0 };
}

// una gota en la orilla izquierda: se mezcla con lo que ya había ahí
export function echarGota(p, c) {
  const v = PARAM.gota;
  p.cCharco = (p.cCharco * p.charco + c * v) / (p.charco + v);
  p.charco += v; p.gotas++;
}

// avanza el agua; regresa el flujo (tiras por segundo) para que el dibujo mueva las motas
export function pasoPorta(p, dt) {
  const c = p.c, N = c.length;
  let q = 0;
  if (p.papel.puesto && p.papel.mojado < 1 && p.charco > 0) q = PARAM.flujo;
  if (q > 0) {
    const f = Math.min(1, q * dt), v = q * dt;
    for (let i = N - 1; i > 0; i--) c[i] += f * (c[i - 1] - c[i]);
    c[0] += f * (p.cCharco - c[0]);
    p.charco = Math.max(0, p.charco - v);
    p.papel.mojado = Math.min(1, p.papel.mojado + v / PARAM.capacidadPapel);
  }
  const D = PARAM.difusion * dt;                       // difusión lenta (siempre)
  if (D > 0) {
    const prev = Float32Array.from(c);
    for (let i = 0; i < N; i++) c[i] += D * ((prev[i - 1] ?? prev[i]) - 2 * prev[i] + (prev[i + 1] ?? prev[i]));
  }
  return q;
}

// concentración en un punto del cubreobjetos (mm desde la orilla izquierda)
export function concentracionEn(p, mm) {
  const x = Math.max(0, Math.min(N_TIRAS - 1, mm / PARAM.tiraMm - 0.5)), i = Math.floor(x), t = x - i;
  return p.c[i] * (1 - t) + (p.c[Math.min(N_TIRAS - 1, i + 1)]) * t;
}

// hasta dónde llegó el agua con sal (mm): la última tira con más de la mitad de la sal
export function frente(p) {
  const medio = (PARAM.cSal + PARAM.cLlave) / 2;
  let f = -1;
  for (let i = 0; i < p.c.length; i++) if (p.c[i] > medio) f = i;
  return f < 0 ? 0 : (f + 1) * PARAM.tiraMm;
}
