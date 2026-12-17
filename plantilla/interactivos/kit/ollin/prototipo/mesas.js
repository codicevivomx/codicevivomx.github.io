// Ollin · PROTOTIPO · mesas de medición. TODOS los números son «de prueba»: sirven para medir costo, conservación y
// determinismo, no son datos de ninguna pieza (los reales salen de la ficha de cada modelo y de calibracion.json).
// h del aire = 8 W/(m²·K) y emisividad 0.9 («verificar», como en docs/revision-ollin.md E5). SI: kg, K, J, W, m².
import { AC_FLAMA, AC_CONTACTO, AC_VERTER } from "./termico.js";
const H = 8, EM = 0.9;
const cuerpo = (id, masa_kg, c, area_m2, T_K = 295.15) => ({ id, C: masa_kg * c, G_aire: H * area_m2, eA: EM * area_m2, T_K });
const liquido = (id, contenedor, agua_kg, C_solidos, area_m2, T_K = 295.15) =>
  ({ id, liquido: true, contenedor, agua_kg, C: C_solidos, G_aire: H * area_m2, eA: EM * area_m2, kA: 2e-6, T_K });
// presión y humedad no tienen valor por omisión (F6, F7): la mesa las da siempre
const AMBIENTE = { temperatura_K: 295.15, presion_bar: 1.01325, humedad: 0.4 };

// (a) La mesa de la separación: 12 cuerpos, 20 contactos, 1 flama
export function mesaSeparacion() {
  return {
    ambiente: AMBIENTE,
    cuerpos: [
      cuerpo("mesa", 5, 1700, 0.5), cuerpo("canon", 0.06, 380, 0.004), cuerpo("tripie", 0.3, 452, 0.02), cuerpo("tela", 0.04, 500, 0.02),
      cuerpo("capsula", 0.085, 800, 0.006), liquido("capsula_liquido", "capsula", 0.050, 0.010 * 864, 0.003),
      cuerpo("vaso", 0.1, 840, 0.015), liquido("vaso_liquido", "vaso", 0.100, 0, 0.003),
      cuerpo("agitador", 0.01, 840, 0.002), cuerpo("embudo", 0.06, 840, 0.012), cuerpo("papel", 0.001, 1300, 0.01), cuerpo("termometro", 0.012, 840, 0.0015),
    ],
    contactos: [
      ["mesa", "canon", 0.5], ["mesa", "tripie", 0.3], ["mesa", "vaso", 0.8], ["tripie", "tela", 1.5], ["tela", "capsula", 2],
      ["capsula", "capsula_liquido", 6], ["termometro", "capsula_liquido", 0.5], ["termometro", "capsula", 0.05], ["vaso", "vaso_liquido", 5],
      ["agitador", "vaso_liquido", 0.6], ["agitador", "vaso", 0.05], ["embudo", "vaso", 0.2], ["embudo", "papel", 0.5], ["papel", "vaso_liquido", 0.02],
      ["tripie", "capsula", 0.1], ["embudo", "vaso_liquido", 0.1], ["canon", "tripie", 0.05], ["agitador", "embudo", 0.02], ["papel", "agitador", 0.01],
      ["canon", "tela", 0.02],
    ],
  };
}
// práctica larga para la mesa (a): 100 000 pasos = 5000 s de mundo. Calienta, hierve, seca, enfría, vierte, levanta y repite.
export function bitacoraSeparacion() {
  const CAP = 4, CAPL = 5, VASOL = 7, CANON = 1, TELA_CAPSULA = 4;
  return [
    { paso: 20, tipo: AC_FLAMA, a: CAP, b: 0, v: 250 }, { paso: 20, tipo: AC_FLAMA, a: CANON, b: 0, v: 5 },
    { paso: 14000, tipo: AC_FLAMA, a: CAP, b: 0, v: 0 }, { paso: 14000, tipo: AC_FLAMA, a: CANON, b: 0, v: 0 },
    { paso: 20000, tipo: AC_VERTER, a: VASOL, b: CAPL, v: 0.030 },
    { paso: 24000, tipo: AC_FLAMA, a: CAP, b: 0, v: 250 },
    { paso: 30000, tipo: AC_CONTACTO, a: TELA_CAPSULA, b: 0, v: 0 }, { paso: 30100, tipo: AC_CONTACTO, a: TELA_CAPSULA, b: 0, v: 2 },
    { paso: 40000, tipo: AC_FLAMA, a: CAP, b: 0, v: 0 },
    { paso: 55000, tipo: AC_VERTER, a: VASOL, b: CAPL, v: 0.040 },
    { paso: 60000, tipo: AC_FLAMA, a: CAP, b: 0, v: 120 }, { paso: 90000, tipo: AC_FLAMA, a: CAP, b: 0, v: 0 },
  ];
}

// (b) Laboratorio libre: 50 cuerpos, 100 contactos, 2 flamas. Generada con un contador fijo (sin azar del sistema).
export function mesaLibre() {
  let s = 12345; const az = () => { s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff; return s / 0x80000000; };
  const cuerpos = [], contactos = [], hay = new Set();
  for (let i = 0; i < 40; i++) cuerpos.push(cuerpo("c" + i, 0.01 + 0.3 * az(), 400 + 900 * az(), 0.002 + 0.02 * az()));
  for (let i = 0; i < 10; i++) { cuerpos.push(liquido("l" + i, "c" + i, 0.02 + 0.1 * az(), 0, 0.003)); contactos.push(["c" + i, "l" + i, 5]); hay.add(i + "-" + (40 + i)); }
  while (contactos.length < 100) {
    const a = (az() * 50) | 0, b = (az() * 50) | 0, k = Math.min(a, b) + "-" + Math.max(a, b);
    if (a === b || hay.has(k)) continue; hay.add(k); contactos.push([cuerpos[a].id, cuerpos[b].id, 0.02 + 2 * az()]);
  }
  return { ambiente: AMBIENTE, cuerpos, contactos };
}
export const bitacoraLibre = () => [
  { paso: 20, tipo: AC_FLAMA, a: 0, b: 0, v: 250 }, { paso: 20, tipo: AC_FLAMA, a: 1, b: 0, v: 250 },
  { paso: 30000, tipo: AC_FLAMA, a: 0, b: 0, v: 0 }, { paso: 60000, tipo: AC_FLAMA, a: 1, b: 0, v: 0 },
];
