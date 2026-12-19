// Ollin · PROTOTIPO · criterio pasa o no pasa. ESCRITO ANTES DE MEDIR (commit aparte, anterior al de los resultados).
// Ver LEEME.md. El tope de costo es el de docs/motor.md §11.3 y se aplica a la medida con CPU ×6.
export const CRITERIO = {
  p95_us_mesa_a: 20,          // µs por paso, percentil 95, mesa de la separación, CPU ×6
  p95_us_mesa_b: 100,         // µs por paso, percentil 95, laboratorio libre (50 cuerpos), CPU ×6
  max_us_bloque: 40,          // ningún bloque de 500 pasos promedia más del doble del tope (aquí se vería una pausa de memoria)
  auditoria_pct: 10,          // los invariantes «del cel» (auditoría de libros cada 20 pasos) cuestan ≤ 10 % del paso
  conservacion: 1e-9,         // energía y masa, relativo, en cada una de las 100 revisiones de los 100 000 pasos
};
const f = (x, d = 2) => typeof x === "number" ? (Math.abs(x) >= 0.01 || x === 0 ? x.toFixed(d) : x.toExponential(2)) : String(x);
export function veredicto(r, { x6 = true } = {}) {
  const p = r.pruebas, c = r.costo, filas = [], fila = (medida, valor, criterio, pasa) => filas.push({ medida, valor, criterio, pasa });
  fila("Cuentas a mano (5)", p.cuentas.filter((x) => x.pasa).length + " de " + p.cuentas.length, "todas", p.cuentas.every((x) => x.pasa));
  fila("Energía en 100 000 pasos (peor revisión, relativo)", f(p.conservacion.energia.peor_relativo), "≤ 1e-9", p.conservacion.energia.peor_relativo <= CRITERIO.conservacion);
  fila("Masa en 100 000 pasos (peor revisión, relativo)", f(p.conservacion.masa.peor_relativo), "≤ 1e-9", p.conservacion.masa.peor_relativo <= CRITERIO.conservacion);
  fila("Energía sin suma compensada (relativo)", f(p.conservacion.sin_compensar.energia_relativo), "se anota", null);
  fila("Misma huella con 1 y con 200 pasos por cuadro, cuadros irregulares y guardar-cargar", p.determinismo.huella, "idéntica", p.determinismo.igual);
  fila("Huella con Math.exp en vez de la exponencial propia", p.determinismo_con_Math_exp, "se anota", null);
  fila("Math.exp distinta de la propia (de 200 001 puntos)", p.exponencial.distintos_de_Math_exp, "se anota", null);
  fila("Cuarentena sin romper vecinos (4 casos)", p.cuarentena.filter((x) => x.pasa).length + " de " + p.cuarentena.length, "todos", p.cuarentena.every((x) => x.pasa));
  const tope = x6 ? "≤ " : "(tope con CPU ×6) ≤ ";
  fila("µs por paso, mesa (a): mediana · p95 · máximo", [c.a.mediana_us, c.a.p95_us, c.a.max_us].map((x) => f(x)).join(" · "), tope + CRITERIO.p95_us_mesa_a + " en p95", c.a.p95_us <= CRITERIO.p95_us_mesa_a);
  fila("Bloque de 500 pasos más lento, mesa (a)", f(c.a.max_us) + " µs por paso", tope + CRITERIO.max_us_bloque + " µs por paso", c.a.max_us <= CRITERIO.max_us_bloque);
  const aud = 100 * (c.a.mediana_us - c.a_sin_auditoria.mediana_us) / c.a.mediana_us;
  fila("Auditoría de libros cada 20 pasos", f(aud, 1) + " % del paso", "≤ " + CRITERIO.auditoria_pct + " %", aud <= CRITERIO.auditoria_pct);
  fila("Doble búfer (transacción)", f(c.a.mediana_us - c.a_sin_transaccion.mediana_us) + " µs por paso", "entra al total", null);
  fila("Suma compensada en los libros", f(c.a.mediana_us - c.a_sin_compensar.mediana_us) + " µs por paso", "entra al total", null);
  fila("Depuración (auditar cada paso), mediana", f(c.a_depuracion.mediana_us) + " µs", "se anota", null);
  if (c.b) fila("µs por paso, mesa (b): mediana · p95 · máximo", [c.b.mediana_us, c.b.p95_us, c.b.max_us].map((x) => f(x)).join(" · "), tope + CRITERIO.p95_us_mesa_b + " en p95", c.b.p95_us <= CRITERIO.p95_us_mesa_b);
  return { pasa: filas.every((x) => x.pasa !== false), filas };
}
