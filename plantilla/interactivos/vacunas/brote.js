// Modelo simplificado de un brote en el patio de la escuela (bio-9). Sin DOM: lo usan la página y las pruebas.
// Cada persona camina al azar; si una enferma pasa cerca de una que puede contagiarse, la contagia con cierta
// probabilidad; después de unos días se recupera y ya no contagia. Las vacunadas casi nunca se contagian
// (EFICACIA), y hay bebés que todavía no pueden vacunarse. NO es una predicción real: las cifras son ilustrativas.
// Todo sale de una semilla: la misma corrida con la misma vacunación da lo mismo (las pruebas lo necesitan).

export const MODELO = {
  personas: 150,          // en el patio
  bebes: 6,               // no pueden vacunarse (menores de un año): nunca se vacunan
  ancho: 1, alto: 0.72,   // el patio, en unidades del dibujo
  radio: 0.034,           // qué tan cerca hay que pasar para contagiar
  prob: 0.16,             // probabilidad de contagio por paso, de cerca
  enfermo_pasos: 150,     // cuánto tiempo contagia (pasos)
  velocidad: 0.0055,
  eficacia: 0.97,         // de cada 100 vacunados, cuántos quedan protegidos (ilustrativo; verificar con la fuente)
  max_pasos: 2400,
};

// generador con semilla (mulberry32)
export function azar(semilla) {
  let a = semilla >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// estado: «s» puede contagiarse · «e» enfermo · «r» recuperado · «v» vacunado y protegido
export function crearBrote({ vacunados_pct = 0, semilla = 7, m = MODELO } = {}) {
  const r = azar(semilla * 7919 + 13);
  const gente = [];
  for (let i = 0; i < m.personas; i++) {
    const a = r() * Math.PI * 2;
    gente.push({ x: r() * m.ancho, y: r() * m.alto, vx: Math.cos(a) * m.velocidad, vy: Math.sin(a) * m.velocidad,
      bebe: i >= m.personas - m.bebes, vacunado: false, estado: "s", t: 0, dia: -1 });
  }
  // los vacunados: entre los que no son bebés, siempre los mismos primeros de un orden revuelto con la semilla
  // (subir la vacunación agrega gente; no cambia a los que ya estaban)
  const r2 = azar(semilla * 31 + 5), orden = gente.map((_, i) => i).filter((i) => !gente[i].bebe && i !== 0);
  for (let i = orden.length - 1; i > 0; i--) { const j = Math.floor(r2() * (i + 1)); [orden[i], orden[j]] = [orden[j], orden[i]]; }
  const nVac = Math.round((vacunados_pct / 100) * (m.personas - m.bebes));
  const protege = orden.map(() => r2() < m.eficacia);
  for (let k = 0; k < Math.min(nVac, orden.length); k++) { const p = gente[orden[k]]; p.vacunado = true; if (protege[k]) p.estado = "v"; }
  gente[0].estado = "e"; gente[0].dia = 0;            // el primero que llega enfermo (no vacunado)
  const b = { gente, paso: 0, termino: false, m, r, vacunados_pct };
  return b;
}

export function avanzar(b, n = 1) {
  const { gente, m, r } = b;
  for (let k = 0; k < n && !b.termino; k++) {
    b.paso++;
    for (const p of gente) {
      if (r() < 0.04) { const a = r() * Math.PI * 2; p.vx = Math.cos(a) * m.velocidad; p.vy = Math.sin(a) * m.velocidad; }
      const v = p.bebe ? 0.35 : 1;                   // los bebés casi no se mueven (van en brazos)
      p.x += p.vx * v; p.y += p.vy * v;
      if (p.x < 0) { p.x = -p.x; p.vx = Math.abs(p.vx); } if (p.x > m.ancho) { p.x = 2 * m.ancho - p.x; p.vx = -Math.abs(p.vx); }
      if (p.y < 0) { p.y = -p.y; p.vy = Math.abs(p.vy); } if (p.y > m.alto) { p.y = 2 * m.alto - p.y; p.vy = -Math.abs(p.vy); }
    }
    const r2 = m.radio * m.radio;
    for (const e of gente) {
      if (e.estado !== "e") continue;
      for (const s of gente) {
        if (s.estado !== "s") continue;
        const dx = s.x - e.x, dy = s.y - e.y;
        if (dx * dx + dy * dy < r2 && r() < m.prob) { s.estado = "nuevo"; s.dia = b.paso; }
      }
    }
    let hay = false;
    for (const p of gente) {
      if (p.estado === "nuevo") { p.estado = "e"; p.t = 0; }
      if (p.estado === "e") { p.t++; if (p.t > m.enfermo_pasos) p.estado = "r"; else hay = true; }
    }
    if (!hay || b.paso >= m.max_pasos) b.termino = true;
  }
  return b;
}

export function cuenta(b) {
  const g = b.gente, n = g.length;
  const enfermaron = g.filter((p) => p.estado === "e" || p.estado === "r").length;
  return {
    enfermos_ahora: g.filter((p) => p.estado === "e").length,
    enfermaron, pct: Math.round((enfermaron / n) * 100),
    bebes_enfermos: g.filter((p) => p.bebe && (p.estado === "e" || p.estado === "r")).length,
    vacunados: g.filter((p) => p.vacunado).length,
    vacunados_enfermos: g.filter((p) => p.vacunado && (p.estado === "e" || p.estado === "r")).length,
    paso: b.paso, termino: b.termino,
  };
}

// corrida completa (para pruebas y para «adelantar»)
export function correr(vacunados_pct, semilla = 7) { const b = crearBrote({ vacunados_pct, semilla }); while (!b.termino) avanzar(b, 50); return cuenta(b); }
