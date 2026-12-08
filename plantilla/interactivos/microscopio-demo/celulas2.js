// Laminillas de la fase 2 (7 dic): agua de charco, frotis de sangre, yogur, epidermis de nopal y (8 dic) de maguey morado: cómo se dibujan. Sus datos
// del cajón (nombre, fichas) están en MUESTRAS (celulas.js); este módulo se baja solo al elegir una de ellas o al abrir el
// cajón (cargarDibujo en celulas.js), no en el arranque. Todo en µm, con el
// mismo trozo de muestra (elipse de 8 × 6 mm) y la imagen invertida (giro 0: la imagen es el mundo negado).
//   - charco: gota en vivo, sin tinción. Paramecios (Paramecium caudatum, 180-260 µm), algas en hilo (espirogira:
//     35-50 µm de ancho, células 2-4 veces más largas, cloroplasto en espiral), algas de una célula (tipo Chlamydomonas,
//     8-12 µm, con su mancha ocular roja) y restos. Tres alturas: hay paramecios nadando más arriba y algas en el fondo.
//   - sangre: frotis con Giemsa. Glóbulos rojos de 7.5 µm (disco hundido: centro claro, sin núcleo), un glóbulo blanco
//     por cada ~600 rojos (neutrófilos 60 %, linfocitos 30 %, monocitos, eosinófilos) y plaquetas de 2-3 µm. El frotis es
//     grueso en un extremo (x < 0, glóbulos encimados) y delgado hacia la punta (x > 0). Arriba: precipitado del colorante.
//   - yogur: frotis con azul de metileno. Bacilos (Lactobacillus bulgaricus, 0.6 × 2-7 µm) y cadenas de cocos
//     (Streptococcus thermophilus, 0.8 µm), grumos de proteína (caseína); arriba, glóbulos de grasa. Las bacterias son
//     de 1 µm: a 40× (s ≈ 2 px/µm) son puntitos y rayitas apenas visibles; a 10× no se distinguen.
//   - nopal: epidermis de Opuntia, sin tinción. Células chicas (~22 µm) de pared ondulada y estomas (~25 por mm², como en la
//     foto de Amada44) rodeados de 3 anillos de células anexas; abajo, la hipodermis con drusas (cristales de oxalato
//     de calcio).
// Sangre, yogur y nopal tienen cientos de miles de células: van en «baldosas» de 100 µm (una «célula» del cajón por
// baldosa), cuyo contenido se genera la primera vez que se ven (semilla fija por baldosa: siempre el mismo dibujo).

function azar(semilla) {          // mulberry32
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function h3(i, j, k) { let h = Math.imul(i | 0, 374761393) + Math.imul(j | 0, 668265263) + Math.imul(k | 0, 1274126177); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
const RX = 4000, RY = 3000, PI2 = Math.PI * 2;
function orilla(ang, fase) { return 1 + 0.10 * Math.sin(ang * 5 + fase) + 0.06 * Math.sin(ang * 11 + 0.4); }
function dentro(x, y, fase) { const a = Math.atan2(y / RY, x / RX), o = orilla(a, fase); return (x / RX) ** 2 + (y / RY) ** 2 < o * o; }
function caminoMuestra(ctx, fase) {
  ctx.beginPath();
  for (let k = 0; k <= 120; k++) { const a = (k / 120) * PI2, f = orilla(a, fase); ctx.lineTo(RX * f * Math.cos(a), RY * f * Math.sin(a)); }
  ctx.closePath();
}
function curvaSuave(ctx, pts, ox = 0, oy = 0) {
  const n = pts.length, m = (i) => [ox + (pts[i % n][0] + pts[(i + 1) % n][0]) / 2, oy + (pts[i % n][1] + pts[(i + 1) % n][1]) / 2];
  ctx.moveTo(...m(0));
  for (let i = 1; i <= n; i++) ctx.quadraticCurveTo(ox + pts[i % n][0], oy + pts[i % n][1], ...m(i));
  ctx.closePath();
}
function poligono(r, R, n = 6) { return Array.from({ length: n }, (_, i) => { const a = (i / n) * PI2, rr = R * (0.55 + r() * 0.6); return [Math.cos(a) * rr, Math.sin(a) * rr]; }); }
function burbujas(r, fase, n) {   // como en celulas.js: pocas, casi todas chicas, más hacia la orilla
  return Array.from({ length: n }, () => {
    const R = 8 * Math.pow(30, r() ** 2.6), a = r() * PI2, f = orilla(a, fase) * Math.sqrt(r()) * 0.95;
    return { wx: RX * f * Math.cos(a), wy: RY * f * Math.sin(a), R, ex: 1, g: r() * Math.PI };
  });
}
function basura(r, fase, n) {
  return Array.from({ length: n }, () => {
    let x, y; do { x = (r() * 2 - 1) * RX; y = (r() * 2 - 1) * RY; } while (!dentro(x, y, fase));
    if (r() < 0.7) { const R = 2 + r() ** 2 * 10; return { tipo: "mota", wx: x, wy: y, R, pts: poligono(r, R) }; }
    const L = 40 + r() * 200; return { tipo: "fibra", wx: x, wy: y, R: L / 2, a: r() * Math.PI, c: (r() - 0.5) * L * 0.5, w: 1.4 + r() * 2.2 };
  });
}

// ---------------------------------------------------------------- baldosas (sangre, yogur, nopal)
export const BALDOSA = 100;       // µm
function crearBaldosas(fase) {
  const celulas = [], T = BALDOSA;
  for (let i = Math.floor(-RX * 1.2 / T); i <= RX * 1.2 / T; i++) for (let j = Math.floor(-RY * 1.2 / T); j <= RY * 1.2 / T; j++) {
    const wx = (i + 0.5) * T, wy = (j + 0.5) * T;
    if (dentro(wx, wy, fase)) celulas.push({ i, j, wx, wy, plano: 0 });
  }
  return celulas;
}
// contenido de una baldosa (se genera una vez)
function de(m, t) { return (t.c ||= m.generar(m, t)); }
function cercanas(m, dx, dy, lim) { return m.celulas.filter((t) => Math.abs(t.wx + dx) < lim && Math.abs(t.wy + dy) < lim); }

// ---------------------------------------------------------------- frotis de sangre (Giemsa)
const FASE_S = 0.4;
const densidad = (x) => Math.max(0.4, Math.min(1.35, 1.35 - 0.95 * (x + RX) / (2 * RX)));   // grueso (x < 0) → punta delgada
const BLANCOS = { neutrofilo: 6, linfocito: 4.6, monocito: 8.5, eosinofilo: 6.5 };      // radio, µm
// fijos cerca del centro (con el carro centrado, a 40× siempre hay un glóbulo blanco que señalar)
const FIJOS_S = [{ x: -38, y: 24, tipo: "neutrofilo" }, { x: 95, y: -70, tipo: "linfocito" }];
function blanco(r, x, y, tipo) {
  const R = BLANCOS[tipo], g = r() * PI2, lobulos = [];
  if (tipo === "neutrofilo") { const n = 3 + Math.floor(r() * 2); for (let k = 0; k < n; k++) { const a = g + (k / n) * 4.2; lobulos.push([Math.cos(a) * R * 0.42, Math.sin(a) * R * 0.42, R * 0.3]); } }
  else if (tipo === "eosinofilo") { lobulos.push([Math.cos(g) * R * 0.35, Math.sin(g) * R * 0.35, R * 0.36], [-Math.cos(g) * R * 0.35, -Math.sin(g) * R * 0.35, R * 0.36]); }
  else if (tipo === "linfocito") lobulos.push([Math.cos(g) * R * 0.08, Math.sin(g) * R * 0.08, R * 0.8]);
  else for (let k = -2; k <= 2; k++) { const a = g + k * 0.55; lobulos.push([Math.cos(a) * R * 0.38, Math.sin(a) * R * 0.38, R * 0.33]); }   // monocito: núcleo de riñón
  return { x, y, R, tipo, lobulos, gran: tipo === "eosinofilo" || tipo === "neutrofilo" ? Array.from({ length: 26 }, () => { const a = r() * PI2, d = Math.sqrt(r()) * R * 0.85; return [Math.cos(a) * d, Math.sin(a) * d]; }) : [] };
}
function blancosDe(t) {            // barato (sin los rojos): sirve también a 4×
  if (t.b) return t.b;
  const r = azar(h3(t.i, t.j, 71) * 4294967296), x0 = t.i * BALDOSA, y0 = t.j * BALDOSA, out = [];
  if (r() < 0.2 * densidad(t.wx)) {
    const u = r(), tipo = u < 0.6 ? "neutrofilo" : u < 0.9 ? "linfocito" : u < 0.97 ? "monocito" : "eosinofilo";
    out.push(blanco(r, x0 + 10 + r() * 80, y0 + 10 + r() * 80, tipo));
  }
  for (const f of FIJOS_S) if (f.x >= x0 && f.x < x0 + BALDOSA && f.y >= y0 && f.y < y0 + BALDOSA) out.push(blanco(r, f.x, f.y, f.tipo));
  return (t.b = out);
}
function generarSangre(m, t) {
  const r = azar(h3(t.i, t.j, 7) * 4294967296), x0 = t.i * BALDOSA, y0 = t.j * BALDOSA, d = densidad(t.wx);
  const g = 8.1 / Math.sqrt(d), n = Math.ceil(BALDOSA / g), bl = blancosDe(t), rojos = [];
  for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) {
    if (r() < 0.13) continue;                                       // huecos entre glóbulos
    const x = x0 + (a + 0.5) * g + (r() - 0.5) * g * 0.6, y = y0 + (b + 0.5) * g + (r() - 0.5) * g * 0.6;
    if (x >= x0 + BALDOSA || y >= y0 + BALDOSA) continue;
    if (bl.some((w) => Math.hypot(x - w.x, y - w.y) < w.R + 2.5)) continue;
    rojos.push(x, y, 3.75 * (0.92 + 0.16 * r()), r());
  }
  const plaquetas = [];
  for (let k = Math.round(7 * d); k > 0; k--) plaquetas.push(x0 + r() * BALDOSA, y0 + r() * BALDOSA, 0.9 + r() * 0.6);
  const colorante = [];                                             // arriba: precipitado del colorante (puntitos sueltos)
  for (let k = 2 + Math.floor(r() * 4); k > 0; k--) colorante.push(x0 + r() * BALDOSA, y0 + r() * BALDOSA, 0.4 + r() ** 2 * 1.4);
  return { rojos: new Float32Array(rojos), blancos: bl, plaquetas, colorante };
}
function crearSangre() { return { giro: 0, celulas: crearBaldosas(FASE_S), generar: generarSangre }; }
const COL_S = {
  dibujo: { rojo: "rgba(222, 92, 96, .82)", borde: "rgba(150, 38, 48, .7)", claro: "rgba(250, 205, 200, .9)", cito: "#dcd2f2", citoB: "rgba(110, 80, 160, .7)",
    nucleo: "#5a2d91", eos: "#e0703a", neu: "rgba(200, 150, 190, .7)", plaq: "#7a4fa0", frotis: "220, 110, 120" },
  realista: { rojo: "rgba(196, 128, 138, .72)", borde: "rgba(150, 85, 98, .5)", claro: "rgba(246, 226, 229, .55)", cito: "rgba(206, 190, 222, .85)", citoB: "rgba(150, 120, 175, .35)",
    nucleo: "rgba(88, 48, 136, .92)", eos: "rgba(214, 112, 80, .8)", neu: "rgba(190, 150, 185, .5)", plaq: "rgba(120, 80, 160, .85)", frotis: "200, 140, 150" },
};
function pintarSangreCon(ctx, s, vis, m, estilo) {
  const K = COL_S[estilo];
  if (s < 0.25) {                                    // 4×: la mancha del frotis (los glóbulos son de ~1 px) y los blancos como puntos
    const g = ctx.createLinearGradient(-RX, 0, RX, 0);
    g.addColorStop(0, `rgba(${K.frotis}, .7)`); g.addColorStop(0.55, `rgba(${K.frotis}, .45)`); g.addColorStop(1, `rgba(${K.frotis}, .18)`);
    caminoMuestra(ctx, FASE_S); ctx.fillStyle = g; ctx.fill();
    ctx.fillStyle = K.nucleo; ctx.beginPath();
    for (const t of vis) for (const w of blancosDe(t)) { ctx.moveTo(w.x + w.R * 0.7, w.y); ctx.arc(w.x, w.y, w.R * 0.7, 0, PI2); }
    ctx.fill();
    return vis.length;
  }
  const fino = s > 0.9;                              // 40×: centro claro, bordes y plaquetas
  ctx.beginPath();
  for (const t of vis) { const R = de(m, t).rojos; for (let k = 0; k < R.length; k += 4) { ctx.moveTo(R[k] + R[k + 2], R[k + 1]); ctx.arc(R[k], R[k + 1], R[k + 2], 0, PI2); } }
  ctx.fillStyle = K.rojo; ctx.fill();
  if (fino) {
    ctx.lineWidth = Math.max(0.45, 0.6 / s); ctx.strokeStyle = K.borde; ctx.stroke();
    ctx.beginPath();
    for (const t of vis) { const R = t.c.rojos; for (let k = 0; k < R.length; k += 4) { const rc = R[k + 2] * (0.36 + 0.14 * R[k + 3]); ctx.moveTo(R[k] + rc, R[k + 1]); ctx.arc(R[k], R[k + 1], rc, 0, PI2); } }
    ctx.fillStyle = K.claro; ctx.fill();
  }
  for (const t of vis) for (const w of t.c.blancos) {
    ctx.beginPath(); ctx.arc(w.x, w.y, w.R, 0, PI2); ctx.fillStyle = K.cito; ctx.fill();
    if (fino) { ctx.lineWidth = Math.max(0.5, 0.6 / s); ctx.strokeStyle = K.citoB; ctx.stroke(); }
    if (fino && w.gran.length) { ctx.fillStyle = w.tipo === "eosinofilo" ? K.eos : K.neu; ctx.beginPath(); for (const [u, v] of w.gran) { ctx.moveTo(w.x + u + 0.5, w.y + v); ctx.arc(w.x + u, w.y + v, w.tipo === "eosinofilo" ? 0.55 : 0.3, 0, PI2); } ctx.fill(); }
    ctx.beginPath();
    if (!fino) { ctx.arc(w.x, w.y, w.R * 0.72, 0, PI2); ctx.fillStyle = K.nucleo; ctx.fill(); continue; }   // 10×: un punto morado (los lóbulos no se distinguen)
    for (const [u, v, rr] of w.lobulos) { ctx.moveTo(w.x + u + rr, w.y + v); ctx.arc(w.x + u, w.y + v, rr, 0, PI2); }
    if (w.tipo === "neutrofilo" && fino) { ctx.lineWidth = w.R * 0.12; ctx.strokeStyle = K.nucleo; ctx.stroke(); }   // los lóbulos unidos por hilitos
    ctx.fillStyle = K.nucleo; ctx.fill();
  }
  if (fino) {
    ctx.beginPath();
    for (const t of vis) { const P = t.c.plaquetas; for (let k = 0; k < P.length; k += 3) { ctx.moveTo(P[k] + P[k + 2], P[k + 1]); ctx.arc(P[k], P[k + 1], P[k + 2], 0, PI2); } }
    ctx.fillStyle = K.plaq; ctx.fill();
  }
  return vis.length;
}
function pintarSangre(ctx, s, vis, extra) { return pintarSangreCon(ctx, s, vis, extra, "dibujo"); }
function pintarSangreR(ctx, s, vis, extra) { return pintarSangreCon(ctx, s, vis, extra, "realista"); }
function coloranteArriba(ctx, s, m, o) {           // plano de arriba: puntitos de colorante sobre el frotis
  ctx.fillStyle = o.estilo === "realista" ? "rgba(70, 40, 110, .8)" : "#3d2370";
  ctx.beginPath();
  for (const t of cercanas(m, o.dx, o.dy, o.lim)) { const C = de(m, t).colorante; for (let k = 0; k < C.length; k += 3) { const r = Math.max(C[k + 2], 0.7 / s); ctx.moveTo(C[k] + r, C[k + 1]); ctx.arc(C[k], C[k + 1], r, 0, PI2); } }
  ctx.fill();
}

// ---------------------------------------------------------------- yogur (azul de metileno)
const FASE_Y = 0.9;
function generarYogur(m, t) {
  const r = azar(h3(t.i, t.j, 13) * 4294967296), x0 = t.i * BALDOSA, y0 = t.j * BALDOSA;
  const dens = 0.55 + 0.45 * Math.sin(t.wx / 900 + 1.1) * Math.cos(t.wy / 700 - 0.3);
  const bacilos = [], cocos = [], grumos = [], grasa = [];
  for (let k = Math.round(26 * dens); k > 0; k--) {                // bacilos: solos o en cadenitas de 2-3
    let x = x0 + r() * BALDOSA, y = y0 + r() * BALDOSA, a = r() * Math.PI;
    for (let n = 1 + Math.floor(r() * r() * 3); n > 0; n--) {
      const L = 2 + r() * 5; bacilos.push(x, y, a, L);
      x += Math.cos(a) * (L + 0.4); y += Math.sin(a) * (L + 0.4); a += (r() - 0.5) * 0.7;
    }
  }
  for (let k = Math.round(18 * dens); k > 0; k--) {                // cocos en cadenas de 2-14, un poco curvas
    let x = x0 + r() * BALDOSA, y = y0 + r() * BALDOSA, a = r() * PI2;
    for (let n = 2 + Math.floor(r() * r() * 13); n > 0; n--) { cocos.push(x, y); x += Math.cos(a) * 0.85; y += Math.sin(a) * 0.85; a += (r() - 0.5) * 0.5; }
  }
  if (r() < 0.75) { const R = 4 + r() ** 1.5 * 18; grumos.push({ x: x0 + r() * BALDOSA, y: y0 + r() * BALDOSA, R, pts: poligono(r, R, 8) }); }
  for (let k = 3 + Math.floor(r() * 6); k > 0; k--) grasa.push(x0 + r() * BALDOSA, y0 + r() * BALDOSA, 1 + r() ** 1.5 * 5);   // la leche tiene mucha grasa en gotitas
  return { bacilos, cocos, grumos, grasa };
}
function crearYogur() { return { giro: 0, celulas: crearBaldosas(FASE_Y), generar: generarYogur }; }
function pintarYogurCon(ctx, s, vis, m, estilo) {
  const real = estilo === "realista";
  caminoMuestra(ctx, FASE_Y); ctx.fillStyle = real ? "rgba(150, 175, 215, .16)" : "rgba(140, 170, 220, .18)"; ctx.fill();   // la capa de leche teñida
  if (s < 0.25) return vis.length;
  ctx.beginPath();
  for (const t of vis) for (const g of de(m, t).grumos) curvaSuave(ctx, g.pts, g.x, g.y);
  ctx.fillStyle = real ? "rgba(120, 150, 205, .32)" : "rgba(110, 145, 210, .38)"; ctx.fill();
  if (s < 0.8) return vis.length;                    // a 10× las bacterias (1 µm) son menores que un píxel
  const color = real ? "rgba(36, 66, 150, .85)" : "#1f4fa8";
  ctx.strokeStyle = color; ctx.lineCap = "round"; ctx.lineWidth = Math.max(0.65, 0.9 / s);
  ctx.beginPath();
  for (const t of vis) { const B = t.c.bacilos; for (let k = 0; k < B.length; k += 4) { const c = Math.cos(B[k + 2]) * B[k + 3], d = Math.sin(B[k + 2]) * B[k + 3]; ctx.moveTo(B[k], B[k + 1]); ctx.lineTo(B[k] + c, B[k + 1] + d); } }
  ctx.stroke();
  ctx.fillStyle = color; ctx.beginPath();
  const rc = Math.max(0.4, 0.55 / s);
  for (const t of vis) { const C = t.c.cocos; for (let k = 0; k < C.length; k += 2) { ctx.moveTo(C[k] + rc, C[k + 1]); ctx.arc(C[k], C[k + 1], rc, 0, PI2); } }
  ctx.fill();
  return vis.length;
}
function pintarYogur(ctx, s, vis, extra) { return pintarYogurCon(ctx, s, vis, extra, "dibujo"); }
function pintarYogurR(ctx, s, vis, extra) { return pintarYogurCon(ctx, s, vis, extra, "realista"); }
function grasaArriba(ctx, s, m, o) {                // glóbulos de grasa: flotan; anillo oscuro y centro brillante
  const real = o.estilo === "realista", p = new Path2D();
  for (const t of cercanas(m, o.dx, o.dy, o.lim)) { const G = de(m, t).grasa; for (let k = 0; k < G.length; k += 3) { p.moveTo(G[k] + G[k + 2], G[k + 1]); p.arc(G[k], G[k + 1], G[k + 2], 0, PI2); } }
  ctx.fillStyle = real ? "rgba(255, 255, 250, .6)" : "rgba(255, 246, 200, .95)"; ctx.fill(p);
  ctx.lineWidth = Math.max(1, 1.6 / s); ctx.strokeStyle = real ? "rgba(60, 64, 80, .75)" : "rgba(160, 120, 30, .95)"; ctx.stroke(p);
}

// ---------------------------------------------------------------- epidermis de nopal (sin tinción)
const FASE_N = 2.6, PN = 22, GE = 200;           // célula de la epidermis ~22 µm; un estoma por cuadro de 200 µm (25 por mm²)
const ANILLOS = [21, 33, 46];                     // radio exterior de cada anillo de células anexas (µm); a lo largo del estoma ×1.12
const RING = 1.12, R_EST = ANILLOS[2] * RING + 4;
const verticeN = (i, j) => [i * PN + (h3(i, j, 1) - 0.5) * PN * 0.55, j * PN + (h3(i, j, 2) - 0.5) * PN * 0.55];
const ESTOMA_FIJO = { x: 22, y: -14 };
function crearNopal() {
  const celulas = crearBaldosas(FASE_N), porBaldosa = new Map(), estomas = [];
  const poner = (e) => { estomas.push(e); const k = `${Math.floor(e.x / BALDOSA)},${Math.floor(e.y / BALDOSA)}`; (porBaldosa.get(k) || porBaldosa.set(k, []).get(k)).push(e); };
  for (let i = Math.floor(-RX / GE) - 1; i <= RX / GE; i++) for (let j = Math.floor(-RY / GE) - 1; j <= RY / GE; j++) {
    const x = (i + 0.22 + 0.56 * h3(i, j, 31)) * GE, y = (j + 0.22 + 0.56 * h3(i, j, 32)) * GE;
    if (!dentro(x, y, FASE_N) || Math.hypot(x - ESTOMA_FIJO.x, y - ESTOMA_FIJO.y) < 170) continue;
    poner({ x, y, ang: h3(i, j, 33) * Math.PI, abierto: 0.2 + 0.7 * h3(i, j, 34), cortes: [h3(i, j, 35), h3(i, j, 36), h3(i, j, 37)] });
  }
  poner({ ...ESTOMA_FIJO, ang: 0.5, abierto: 0.6, cortes: [0.1, 0.5, 0.8] });
  return { giro: 0, celulas, generar: generarNopal, estomasN: estomas, porBaldosa };
}
function estomasCerca(m, i, j) { const out = []; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) out.push(...(m.porBaldosa.get(`${i + a},${j + b}`) || [])); return out; }
function generarNopal(m, t) {
  const x0 = t.i * BALDOSA, y0 = t.j * BALDOSA, cerca = estomasCerca(m, t.i, t.j), celdas = [];
  for (let i = Math.floor(x0 / PN); i < Math.ceil((x0 + BALDOSA) / PN); i++) for (let j = Math.floor(y0 / PN); j < Math.ceil((y0 + BALDOSA) / PN); j++) {
    const cx = (i + 0.5) * PN, cy = (j + 0.5) * PN;
    if (cx < x0 || cx >= x0 + BALDOSA || cy < y0 || cy >= y0 + BALDOSA) continue;
    if (cerca.some((e) => Math.hypot(cx - e.x, cy - e.y) < R_EST + 6)) continue;      // ahí van los anillos del estoma
    celdas.push([i, j, h3(i, j, 9)]);
  }
  const drusas = [];                                  // hipodermis (abajo): una drusa por cuadro de 70 µm, con probabilidad
  for (let i = Math.floor(x0 / 70); i < Math.ceil((x0 + BALDOSA) / 70); i++) for (let j = Math.floor(y0 / 70); j < Math.ceil((y0 + BALDOSA) / 70); j++) {
    const x = (i + 0.15 + 0.7 * h3(i, j, 41)) * 70, y = (j + 0.15 + 0.7 * h3(i, j, 42)) * 70;
    if (x < x0 || x >= x0 + BALDOSA || y < y0 || y >= y0 + BALDOSA || h3(i, j, 43) > 0.6) continue;
    drusas.push({ x, y, R: 6 + 7 * h3(i, j, 44), n: 9 + Math.floor(h3(i, j, 45) * 6), g: h3(i, j, 46) * PI2 });
  }
  return { celdas, estomas: m.porBaldosa.get(`${t.i},${t.j}`) || [], drusas };
}
function paredN(ctx, a, b, ia, ib, ondulada) {      // pared ondulada idéntica desde las dos células (por sus vértices)
  if (!ondulada) { ctx.lineTo(b[0], b[1]); return; }
  const adelante = ia < ib, sem = h3(Math.min(ia, ib), Math.max(ia, ib), 5), n = 2 + Math.floor(sem * 2), amp = 1.2 + sem * 1.4;
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), sg = adelante ? 1 : -1, nx = (-dy / L) * sg, ny = (dx / L) * sg;
  for (let k = 1; k <= 6; k++) { const t = k / 6, tc = adelante ? t : 1 - t, o = Math.sin(tc * Math.PI * n) * amp; ctx.lineTo(a[0] + dx * t + nx * o, a[1] + dy * t + ny * o); }
}
function celdaN(ctx, i, j, ondulada) {
  const q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], id = ([a, b]) => a * 100003 + b, v = q.map(([a, b]) => verticeN(a, b));
  ctx.moveTo(v[0][0], v[0][1]);
  for (let k = 0; k < 4; k++) paredN(ctx, v[k], v[(k + 1) % 4], id(q[k]), id(q[(k + 1) % 4]), ondulada);
  ctx.closePath();
}
const COL_N = {
  dibujo: { base: "hsl(88, 34%, 85%)", base2: "hsl(92, 30%, 80%)", pared: "rgba(84, 108, 64, .9)", anexa: "hsl(84, 30%, 82%)", ocl: "hsl(100, 38%, 64%)", oclB: "rgba(60, 90, 45, .95)",
    clo: "hsl(110, 45%, 38%)", poro: "rgba(40, 52, 30, .9)", fondo4: "rgba(150, 175, 120, .35)" },
  realista: { base: "hsl(60, 6%, 84%)", base2: "hsl(60, 5%, 79%)", pared: "rgba(70, 72, 66, .6)", anexa: "hsl(60, 5%, 82%)", ocl: "hsl(80, 12%, 70%)", oclB: "rgba(60, 64, 56, .55)",
    clo: "rgba(80, 105, 60, .75)", poro: "rgba(45, 48, 42, .85)", fondo4: "rgba(150, 150, 140, .3)" },
};
function pintarEstomaN(ctx, e, s, K, fino) {
  ctx.save(); ctx.translate(e.x, e.y); ctx.rotate(e.ang);
  for (let k = 2; k >= 0; k--) {                     // anillos de células anexas, de afuera hacia adentro
    ctx.beginPath(); ctx.ellipse(0, 0, ANILLOS[k] * RING, ANILLOS[k], 0, 0, PI2);
    ctx.fillStyle = k % 2 ? K.anexa : K.base; ctx.fill();
    ctx.lineWidth = Math.max(0.8, (fino ? 0.7 : 1) / s); ctx.strokeStyle = K.pared; ctx.stroke();
    if (fino) {                                       // divisiones entre las células de cada anillo
      const n = 5 + 2 * k, r0 = k ? ANILLOS[k - 1] : 12, r1 = ANILLOS[k];
      ctx.beginPath();
      for (let c = 0; c < n; c++) { const a = (c + e.cortes[k]) / n * PI2; ctx.moveTo(Math.cos(a) * r0 * RING, Math.sin(a) * r0); ctx.lineTo(Math.cos(a) * r1 * RING, Math.sin(a) * r1); }
      ctx.stroke();
    }
  }
  const poro = 0.8 + 2.4 * e.abierto;               // dos células oclusivas (frijoles) y el ostiolo
  for (const lado of [-1, 1]) {
    ctx.beginPath(); ctx.ellipse(0, lado * (4 + poro / 2), 15, 4.6, 0, 0, PI2);
    ctx.fillStyle = K.ocl; ctx.fill(); ctx.lineWidth = Math.max(0.8, 0.6 / s); ctx.strokeStyle = K.oclB; ctx.stroke();
    if (fino && s > 1) { ctx.fillStyle = K.clo; ctx.beginPath(); for (let c = 0; c < 6; c++) { const u = -10 + c * 4, v = lado * (4 + poro / 2) + ((c * 7) % 3 - 1) * 1.2; ctx.moveTo(u + 1.1, v); ctx.arc(u, v, 1.1, 0, PI2); } ctx.fill(); }
  }
  ctx.beginPath(); ctx.ellipse(0, 0, 10, Math.max(0.5, poro / 2), 0, 0, PI2); ctx.fillStyle = K.poro; ctx.fill();
  ctx.restore();
}
function pintarNopalCon(ctx, s, vis, m, estilo) {
  const K = COL_N[estilo];
  caminoMuestra(ctx, FASE_N); ctx.fillStyle = K.base; ctx.fill();
  if (s < 0.3) {                                     // 4×: las células son de ~4 px; se ven los estomas como anillitos
    ctx.beginPath();
    if (vis.length) for (const e of m.estomasN) { ctx.moveTo(e.x + ANILLOS[2] * RING, e.y); ctx.ellipse(e.x, e.y, ANILLOS[2] * RING, ANILLOS[2], e.ang, 0, PI2); }
    ctx.lineWidth = Math.max(1, 0.9 / s); ctx.strokeStyle = K.pared; ctx.stroke();
    ctx.fillStyle = K.fondo4; ctx.fill();
    return vis.length;
  }
  const ondulada = s > 0.9, p = new Path2D(), p2 = new Path2D();
  for (const t of vis) for (const [i, j, h] of de(m, t).celdas) celdaN(h < 0.5 ? p : p2, i, j, ondulada);
  ctx.fillStyle = K.base2; ctx.fill(p2);
  ctx.lineJoin = "round"; ctx.lineWidth = Math.max(0.9, 0.8 / s); ctx.strokeStyle = K.pared; ctx.stroke(p); ctx.stroke(p2);
  for (const t of vis) for (const e of t.c.estomas) pintarEstomaN(ctx, e, s, K, s > 0.9);
  return vis.length;
}
function pintarNopal(ctx, s, vis, extra) { return pintarNopalCon(ctx, s, vis, extra, "dibujo"); }
function pintarNopalR(ctx, s, vis, extra) { return pintarNopalCon(ctx, s, vis, extra, "realista"); }
function hipodermis(ctx, s, m, o) {                 // abajo: células grandes de la hipodermis y sus drusas
  const real = o.estilo === "realista", ts = cercanas(m, o.dx, o.dy, o.lim);
  ctx.lineWidth = Math.max(1, 1.2 / s); ctx.strokeStyle = real ? "rgba(80, 82, 74, .3)" : "rgba(90, 120, 70, .4)";
  ctx.beginPath();
  for (const t of ts) for (let i = Math.floor(t.i * BALDOSA / 40); i < (t.i + 1) * BALDOSA / 40; i++) for (let j = Math.floor(t.j * BALDOSA / 40); j < (t.j + 1) * BALDOSA / 40; j++) {
    const x = (i + 0.5 + (h3(i, j, 51) - 0.5) * 0.4) * 40, y = (j + 0.5 + (h3(i, j, 52) - 0.5) * 0.4) * 40, R = 17 + 4 * h3(i, j, 53);
    ctx.moveTo(x + R, y); ctx.ellipse(x, y, R, R * 0.9, h3(i, j, 54) * 3, 0, PI2);
  }
  ctx.stroke();
  for (const t of ts) for (const d of de(m, t).drusas) {   // drusa: cristal en estrella, con puntas y facetas claras
    ctx.beginPath();
    for (let k = 0; k <= d.n * 2; k++) { const a = d.g + (k / (d.n * 2)) * PI2, rr = k % 2 ? d.R * 0.55 : d.R; ctx.lineTo(d.x + Math.cos(a) * rr, d.y + Math.sin(a) * rr); }
    ctx.closePath();
    ctx.fillStyle = real ? "rgba(70, 70, 72, .75)" : "#9a9cab"; ctx.fill();
    ctx.lineWidth = Math.max(0.6, 0.7 / s); ctx.strokeStyle = real ? "rgba(30, 30, 32, .8)" : "#4d4f60"; ctx.stroke();
    if (s > 0.9) { ctx.beginPath(); ctx.arc(d.x - d.R * 0.15, d.y - d.R * 0.15, d.R * 0.3, 0, PI2); ctx.fillStyle = "rgba(255, 255, 255, .55)"; ctx.fill(); }
  }
}

// ---------------------------------------------------------------- epidermis de maguey morado (sin tinción)
// Tradescantia spathacea (maguey morado, nativo de México), envés de la hoja. Como en la foto de Commons: células
// grandes (~75 µm) de pared recta y delgada, cada una con su vacuola teñida de morado por la antocianina (unas más
// oscuras que otras), y estomas con dos células oclusivas verdes (con cloroplastos) rodeadas por 4 células anexas
// (2 a los lados y 2 en las puntas: tetracítico), uno por cada cuadro de ~260 µm. Abajo, células del mesófilo con
// cloroplastos y haces de rafidios (agujas de oxalato de calcio).
const FASE_M = 0.9, PM = 75, GM = 260;
const verticeM = (i, j) => [i * PM + (h3(i, j, 61) - 0.5) * PM * 0.5 + (j & 1) * PM * 0.5, j * PM * 0.87 + (h3(i, j, 62) - 0.5) * PM * 0.4];
const R_ESTM = 50;                                   // radio del complejo del estoma (oclusivas + 4 anexas), µm
const ESTOMA_FIJO_M = { x: 30, y: -20 };
function crearMaguey() {
  const celulas = crearBaldosas(FASE_M), porBaldosa = new Map(), estomas = [];
  const poner = (e) => { estomas.push(e); const k = `${Math.floor(e.x / BALDOSA)},${Math.floor(e.y / BALDOSA)}`; (porBaldosa.get(k) || porBaldosa.set(k, []).get(k)).push(e); };
  for (let i = Math.floor(-RX / GM) - 1; i <= RX / GM; i++) for (let j = Math.floor(-RY / GM) - 1; j <= RY / GM; j++) {
    const x = (i + 0.25 + 0.5 * h3(i, j, 63)) * GM, y = (j + 0.25 + 0.5 * h3(i, j, 64)) * GM;
    if (!dentro(x, y, FASE_M) || Math.hypot(x - ESTOMA_FIJO_M.x, y - ESTOMA_FIJO_M.y) < 200) continue;
    poner({ x, y, ang: (h3(i, j, 65) - 0.5) * 0.7, abierto: 0.25 + 0.6 * h3(i, j, 66) });
  }
  poner({ ...ESTOMA_FIJO_M, ang: 0.15, abierto: 0.6 });
  return { giro: 0, celulas, generar: generarMaguey, estomasM: estomas, porBaldosa };
}
function generarMaguey(m, t) {
  const x0 = t.i * BALDOSA, y0 = t.j * BALDOSA, cerca = estomasCerca(m, t.i, t.j), celdas = [];
  for (let i = Math.floor(x0 / PM) - 1; i <= Math.ceil((x0 + BALDOSA) / PM); i++) for (let j = Math.floor(y0 / (PM * 0.87)) - 1; j <= Math.ceil((y0 + BALDOSA) / (PM * 0.87)); j++) {
    const [ax, ay] = verticeM(i, j), [bx, by] = verticeM(i + 1, j + 1), cx = (ax + bx) / 2, cy = (ay + by) / 2;
    if (cx < x0 || cx >= x0 + BALDOSA || cy < y0 || cy >= y0 + BALDOSA) continue;
    if (cerca.some((e) => Math.hypot(cx - e.x, cy - e.y) < R_ESTM + 18)) continue;   // ahí va el complejo del estoma
    celdas.push([i, j, h3(i, j, 67)]);
  }
  const rafidios = [];                                // abajo: un haz de rafidios por cuadro de 120 µm, con probabilidad
  for (let i = Math.floor(x0 / 120); i < Math.ceil((x0 + BALDOSA) / 120); i++) for (let j = Math.floor(y0 / 120); j < Math.ceil((y0 + BALDOSA) / 120); j++) {
    const x = (i + 0.2 + 0.6 * h3(i, j, 71)) * 120, y = (j + 0.2 + 0.6 * h3(i, j, 72)) * 120;
    if (x < x0 || x >= x0 + BALDOSA || y < y0 || y >= y0 + BALDOSA || h3(i, j, 73) > 0.45) continue;
    rafidios.push({ x, y, L: 40 + 30 * h3(i, j, 74), a: h3(i, j, 75) * Math.PI, n: 9 + Math.floor(h3(i, j, 76) * 8) });
  }
  return { celdas, estomas: m.porBaldosa.get(`${t.i},${t.j}`) || [], rafidios };
}
function celdaM(ctx, i, j) {                          // cuadrilátero deformado (las paredes coinciden con las vecinas)
  const v = [verticeM(i, j), verticeM(i + 1, j), verticeM(i + 1, j + 1), verticeM(i, j + 1)];
  ctx.moveTo(v[0][0], v[0][1]); for (let k = 1; k < 4; k++) ctx.lineTo(v[k][0], v[k][1]); ctx.closePath();
}
const COL_M = {
  dibujo: { base: "hsl(300, 30%, 88%)", tonos: ["hsl(305, 42%, 78%)", "hsl(318, 46%, 72%)", "hsl(290, 30%, 82%)", "hsl(330, 40%, 76%)"], pared: "rgba(120, 100, 70, .85)",
    anexa: "hsl(60, 25%, 88%)", ocl: "hsl(95, 45%, 62%)", oclB: "rgba(60, 100, 40, .95)", clo: "hsl(105, 55%, 36%)", poro: "rgba(40, 45, 30, .9)", fondo4: "rgba(190, 120, 180, .35)" },
  realista: { base: "hsl(300, 12%, 86%)", tonos: ["hsl(300, 18%, 80%)", "hsl(320, 22%, 76%)", "hsl(290, 12%, 83%)", "hsl(335, 20%, 78%)"], pared: "rgba(190, 180, 150, .9)",
    anexa: "hsl(60, 12%, 87%)", ocl: "hsl(85, 30%, 70%)", oclB: "rgba(90, 100, 70, .7)", clo: "rgba(90, 140, 50, .85)", poro: "rgba(50, 50, 45, .85)", fondo4: "rgba(180, 140, 175, .3)" },
};
function pintarEstomaM(ctx, e, s, K, fino) {
  ctx.save(); ctx.translate(e.x, e.y); ctx.rotate(e.ang);
  // 4 células anexas: 2 a los lados (largas) y 2 en las puntas, dentro de una elipse de 50 × 40 µm
  const A = R_ESTM, B = R_ESTM * 0.8;
  ctx.beginPath(); ctx.ellipse(0, 0, A, B, 0, 0, PI2); ctx.fillStyle = K.anexa; ctx.fill();
  ctx.lineWidth = Math.max(0.8, 0.9 / s); ctx.strokeStyle = K.pared; ctx.stroke();
  if (fino) {
    ctx.beginPath();
    for (const sx of [-1, 1]) { ctx.moveTo(sx * 24, -B * 0.98); ctx.quadraticCurveTo(sx * 30, 0, sx * 24, B * 0.98); }   // límites de las anexas de las puntas
    ctx.moveTo(-24, -15); ctx.quadraticCurveTo(0, -24, 24, -15); ctx.moveTo(-24, 15); ctx.quadraticCurveTo(0, 24, 24, 15);   // de las de los lados
    ctx.stroke();
  }
  const poro = 0.8 + 3 * e.abierto;                  // dos células oclusivas (frijoles verdes) y el ostiolo
  for (const lado of [-1, 1]) {
    ctx.beginPath(); ctx.ellipse(0, lado * (5 + poro / 2), 19, 6, 0, 0, PI2);
    ctx.fillStyle = K.ocl; ctx.fill(); ctx.lineWidth = Math.max(0.8, 0.6 / s); ctx.strokeStyle = K.oclB; ctx.stroke();
    if (s > 0.6) { ctx.fillStyle = K.clo; ctx.beginPath(); for (let c = 0; c < 9; c++) { const u = -15 + c * 3.7, v = lado * (5 + poro / 2) + ((c * 7) % 3 - 1) * 1.8; ctx.moveTo(u + 1.5, v); ctx.arc(u, v, 1.5, 0, PI2); } ctx.fill(); }
  }
  ctx.beginPath(); ctx.ellipse(0, 0, 13, Math.max(0.5, poro / 2), 0, 0, PI2); ctx.fillStyle = K.poro; ctx.fill();
  ctx.restore();
}
function pintarMagueyCon(ctx, s, vis, m, estilo) {
  const K = COL_M[estilo];
  caminoMuestra(ctx, FASE_M); ctx.fillStyle = K.base; ctx.fill();
  if (s < 0.3) {                                     // 4×: un mosaico morado; los estomas, puntitos verdes
    ctx.save(); caminoMuestra(ctx, FASE_M); ctx.clip();
    const p = K.tonos.map(() => new Path2D());
    for (const t of vis) for (const [i, j, h] of de(m, t).celdas) celdaM(p[Math.floor(h * 4)], i, j);
    p.forEach((q, k) => { ctx.fillStyle = K.tonos[k]; ctx.fill(q); });
    ctx.fillStyle = K.ocl;
    ctx.beginPath(); for (const e of m.estomasM) { ctx.moveTo(e.x + 20, e.y); ctx.ellipse(e.x, e.y, 20, 13, e.ang, 0, PI2); } ctx.fill();
    ctx.restore();
    return vis.length;
  }
  const p = K.tonos.map(() => new Path2D()), todas = new Path2D();
  for (const t of vis) for (const [i, j, h] of de(m, t).celdas) { celdaM(p[Math.floor(h * 4)], i, j); celdaM(todas, i, j); }
  p.forEach((q, k) => { ctx.fillStyle = K.tonos[k]; ctx.fill(q); });
  ctx.lineJoin = "round"; ctx.lineWidth = Math.max(1, 2.2 / Math.max(1, s) + 0.6 / s); ctx.strokeStyle = K.pared; ctx.stroke(todas);
  for (const t of vis) for (const e of t.c.estomas) pintarEstomaM(ctx, e, s, K, s > 0.6);
  return vis.length;
}
function pintarMaguey(ctx, s, vis, extra) { return pintarMagueyCon(ctx, s, vis, extra, "dibujo"); }
function pintarMagueyR(ctx, s, vis, extra) { return pintarMagueyCon(ctx, s, vis, extra, "realista"); }
function mesofilo(ctx, s, m, o) {                    // abajo: células del mesófilo (con cloroplastos) y haces de rafidios
  const real = o.estilo === "realista", ts = cercanas(m, o.dx, o.dy, o.lim);
  ctx.lineWidth = Math.max(1, 1.1 / s); ctx.strokeStyle = real ? "rgba(90, 110, 70, .3)" : "rgba(80, 130, 60, .45)";
  ctx.fillStyle = real ? "rgba(90, 140, 60, .35)" : "rgba(70, 150, 60, .5)";
  const cl = new Path2D();
  ctx.beginPath();
  for (const t of ts) for (let i = Math.floor(t.i * BALDOSA / 45); i < (t.i + 1) * BALDOSA / 45; i++) for (let j = Math.floor(t.j * BALDOSA / 45); j < (t.j + 1) * BALDOSA / 45; j++) {
    const x = (i + 0.5 + (h3(i, j, 81) - 0.5) * 0.4) * 45, y = (j + 0.5 + (h3(i, j, 82) - 0.5) * 0.4) * 45, R = 19 + 4 * h3(i, j, 83);
    ctx.moveTo(x + R, y); ctx.ellipse(x, y, R, R * 0.85, h3(i, j, 84) * 3, 0, PI2);
    if (s > 0.6) for (let c = 0; c < 7; c++) { const a = (c / 7) * PI2 + h3(i, j, 85), q = R * 0.78; cl.moveTo(x + Math.cos(a) * q + 2.2, y + Math.sin(a) * q); cl.arc(x + Math.cos(a) * q, y + Math.sin(a) * q, 2.2, 0, PI2); }
  }
  ctx.stroke(); ctx.fill(cl);
  ctx.lineCap = "round";
  for (const t of ts) for (const d of de(m, t).rafidios) {   // haz de agujas paralelas
    ctx.beginPath();
    const ux = Math.cos(d.a), uy = Math.sin(d.a);
    for (let k = 0; k < d.n; k++) { const o2 = (k - d.n / 2) * 1.1, dl = (h3(k, d.n, 87) - 0.5) * 8; ctx.moveTo(d.x - ux * d.L / 2 - uy * o2 + ux * dl, d.y - uy * d.L / 2 + ux * o2 + uy * dl); ctx.lineTo(d.x + ux * d.L / 2 - uy * o2 + ux * dl, d.y + uy * d.L / 2 + ux * o2 + uy * dl); }
    ctx.lineWidth = Math.max(0.5, 0.6 / s); ctx.strokeStyle = real ? "rgba(60, 60, 64, .75)" : "#7c7f90"; ctx.stroke();
  }
}

// ---------------------------------------------------------------- agua de charco (en vivo, sin tinción)
const FASE_C = 1.9;
// cerca del centro (carro centrado): un paramecio en medio, otro más arriba, un hilo de espirogira y algas en el fondo
function paramecio(r, x, y, plano, L = 180 + r() * 80) {
  return { tipo: "paramecio", x, y, wx: x, wy: y, L, A: L * (0.26 + r() * 0.05), giro: r() * PI2, plano,
    vac: Array.from({ length: 9 + Math.floor(r() * 7) }, () => [(r() - 0.5) * 0.7, (r() - 0.5) * 0.55, 0.012 + r() * 0.014]), tono: r() };
}
function crearCharco(r) {
  const celulas = [], enMuestra = () => { let x, y; do { x = (r() * 2 - 1) * RX; y = (r() * 2 - 1) * RY; } while (!dentro(x, y, FASE_C)); return [x, y]; };
  const planoP = () => { const u = r(); return u < 0.25 ? 1 : u < 0.8 ? 0 : 2; };
  for (let k = 0; k < 40; k++) { const [x, y] = enMuestra(); celulas.push(paramecio(r, x, y, planoP())); }
  celulas.push({ ...paramecio(r, 20, 30, 0, 230), giro: 0.35 }, { ...paramecio(r, -150, -120, 1, 200), giro: 2.4 }, { ...paramecio(r, 260, 650, 0, 210), giro: 1.2 });
  // espirogira: hilos de células en fila; cada célula es una «célula» del cajón (con las normales compartidas en las uniones)
  const hilo = (x, y, th, largo) => {
    const w = 35 + r() * 15;
    let pa = [x, y], na = [-Math.sin(th), Math.cos(th)], recorrido = 0;
    while (recorrido < largo) {
      const Lc = w * (2 + r() * 2), th2 = th + (r() - 0.5) * 0.12, pb = [pa[0] + Math.cos(th) * Lc, pa[1] + Math.sin(th) * Lc];
      const nb = [-Math.sin((th + th2) / 2), Math.cos((th + th2) / 2)];
      if (dentro(pb[0], pb[1], FASE_C) || dentro(pa[0], pa[1], FASE_C))
        celulas.push({ tipo: "espiro", a: pa, b: pb, na, nb, w, vueltas: Lc / (w * (0.4 + r() * 0.2)), fase: r(), wx: (pa[0] + pb[0]) / 2, wy: (pa[1] + pb[1]) / 2, plano: 0 });
      pa = pb; na = nb; th = th2; recorrido += Lc;
    }
  };
  for (let k = 0; k < 9; k++) { const [x, y] = enMuestra(); hilo(x, y, r() * PI2, 1200 + r() * 2800); }
  hilo(-900, 170, -0.08, 1800);                      // uno que pasa justo abajo del centro
  for (let k = 0; k < 1600; k++) {                   // algas de una célula: casi todas asentadas en el fondo
    const [x, y] = k < 40 ? [(r() - 0.5) * 420, (r() - 0.5) * 420] : enMuestra();
    celulas.push({ tipo: "alga", x, y, wx: x, wy: y, R: 4 + r() * 2, giro: r() * PI2, plano: r() < 0.65 ? 2 : 0 });
  }
  for (let k = 0; k < 450; k++) {                    // restos (materia orgánica y arena fina)
    const [x, y] = k < 15 ? [(r() - 0.5) * 400, (r() - 0.5) * 400] : enMuestra(), R = 3 + r() ** 2 * 22;
    celulas.push({ tipo: "resto", x, y, wx: x, wy: y, R, pts: poligono(r, R, 7), plano: r() < 0.7 ? 2 : 0 });
  }
  return { giro: 0, celulas, burbujas: burbujas(r, FASE_C, 14), basura: basura(r, FASE_C, 120) };
}
// contorno del paramecio en su marco (largo en x, la punta delantera en +x): suela de zapato con el surco oral
function contornoParamecio(p, c) {
  const n = 30;
  for (let k = 0; k <= n * 2; k++) {
    const arriba = k <= n, t = arriba ? k / n : (k - n) / n, u = arriba ? -1 + 2 * t : 1 - 2 * t;
    let w = Math.pow(Math.max(0, 1 - u * u), 0.55) * c.A / 2 * (1 - 0.18 * u);       // atrás más ancho, adelante más delgado
    if (!arriba && u > -0.15 && u < 0.6) w *= 1 - 0.13 * Math.sin(((u + 0.15) / 0.75) * Math.PI);   // la muesca del surco oral
    const x = (u * c.L) / 2, y = (arriba ? -1 : 1) * w;
    if (k === 0) p.moveTo(x, y); else p.lineTo(x, y);
  }
  p.closePath();
}
const COL_C = {
  dibujo: { cuerpo: "#f3e6c4", borde: "rgba(120, 90, 40, .9)", cilio: "rgba(120, 90, 40, .55)", macro: "#b8a0c8", vc: "rgba(190, 225, 245, .95)", vcB: "rgba(70, 120, 160, .8)",
    vac: "rgba(150, 110, 60, .7)", surco: "rgba(120, 90, 40, .7)", alga: "#4f9a3a", algaB: "rgba(40, 90, 30, .9)", ojo: "#d6402e", resto: "rgba(140, 110, 70, .7)",
    espiro: "rgba(228, 242, 214, .9)", espiroB: "rgba(70, 110, 50, .9)", clor: "#3f8f2f", pire: "#2a6a20" },
  realista: { cuerpo: "rgba(200, 196, 178, .55)", borde: "rgba(95, 92, 80, .6)", cilio: "rgba(110, 105, 95, .3)", macro: "rgba(140, 132, 115, .35)", vc: "rgba(245, 248, 248, .7)", vcB: "rgba(110, 115, 115, .4)",
    vac: "rgba(105, 95, 75, .55)", surco: "rgba(95, 92, 80, .45)", alga: "rgba(70, 130, 50, .85)", algaB: "rgba(40, 80, 30, .5)", ojo: "rgba(190, 70, 50, .85)", resto: "rgba(110, 95, 70, .55)",
    espiro: "rgba(222, 236, 214, .4)", espiroB: "rgba(80, 100, 70, .5)", clor: "rgba(62, 140, 45, .8)", pire: "rgba(40, 95, 30, .8)" },
};
function pintarCharcoCon(ctx, s, vis, estilo) {
  const K = COL_C[estilo];
  ctx.lineJoin = "round"; ctx.lineCap = "round";
  ctx.beginPath();
  for (const c of vis) if (c.tipo === "resto" && c.R * s > 0.6) curvaSuave(ctx, c.pts, c.x, c.y);
  ctx.fillStyle = K.resto; ctx.fill();
  ctx.beginPath();                                   // algas de una célula
  for (const c of vis) if (c.tipo === "alga") { ctx.moveTo(c.x + c.R * 1.2 * Math.cos(c.giro), c.y + c.R * 1.2 * Math.sin(c.giro)); ctx.ellipse(c.x, c.y, c.R * 1.2, c.R, c.giro, 0, PI2); }
  ctx.fillStyle = K.alga; ctx.fill();
  if (s > 1) {
    ctx.lineWidth = Math.max(0.5, 0.5 / s); ctx.strokeStyle = K.algaB; ctx.stroke();
    ctx.beginPath();
    for (const c of vis) if (c.tipo === "alga") { const ex = c.x + Math.cos(c.giro) * c.R * 0.7, ey = c.y + Math.sin(c.giro) * c.R * 0.7; ctx.moveTo(ex + 0.9, ey); ctx.arc(ex, ey, 0.9, 0, PI2); }
    ctx.fillStyle = K.ojo; ctx.fill();               // mancha ocular
    ctx.beginPath();                                 // dos flagelos
    for (const c of vis) if (c.tipo === "alga") for (const l of [-0.5, 0.5]) { const a = c.giro + l, x0 = c.x + Math.cos(c.giro) * c.R * 1.2, y0 = c.y + Math.sin(c.giro) * c.R * 1.2; ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 + Math.cos(a) * 7, y0 + Math.sin(a) * 7, x0 + Math.cos(a + l) * 12, y0 + Math.sin(a + l) * 12); }
    ctx.lineWidth = Math.max(0.35, 0.35 / s); ctx.strokeStyle = K.algaB; ctx.stroke();
  }
  for (const c of vis) {                             // espirogira
    if (c.tipo !== "espiro") continue;
    const h = c.w / 2, q = [[c.a[0] + c.na[0] * h, c.a[1] + c.na[1] * h], [c.b[0] + c.nb[0] * h, c.b[1] + c.nb[1] * h], [c.b[0] - c.nb[0] * h, c.b[1] - c.nb[1] * h], [c.a[0] - c.na[0] * h, c.a[1] - c.na[1] * h]];
    ctx.beginPath(); q.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
    if (s < 0.3) { ctx.fillStyle = K.clor; ctx.globalAlpha = 0.7; ctx.fill(); ctx.globalAlpha = 1; continue; }   // 4×: un hilo verde
    ctx.fillStyle = K.espiro; ctx.fill();
    // cloroplasto en espiral: una cinta enrollada junto a la pared; la vuelta de enfrente se ve oscura y la de atrás,
    // más clara, cruzada al revés (por eso se ven bandas diagonales en X); con pirenoides (bolitas) sobre la cinta
    const N = Math.ceil(16 * c.vueltas), punto = (t) => {
      const x = c.a[0] + (c.b[0] - c.a[0]) * t, y = c.a[1] + (c.b[1] - c.a[1]) * t, nx = c.na[0] + (c.nb[0] - c.na[0]) * t, ny = c.na[1] + (c.nb[1] - c.na[1]) * t;
      const f = (t * c.vueltas + c.fase) * PI2, o = Math.sin(f) * h * 0.8;
      return [x + nx * o, y + ny * o, Math.cos(f) > 0];
    };
    for (const frente of [false, true]) {
      ctx.beginPath();
      let dentroTramo = false;
      for (let k = 0; k <= N; k++) {
        const [x, y, f] = punto(k / N);
        if (f === frente) { if (dentroTramo) ctx.lineTo(x, y); else ctx.moveTo(x, y); dentroTramo = true; } else dentroTramo = false;
      }
      ctx.lineWidth = c.w * (frente ? 0.2 : 0.14); ctx.strokeStyle = K.clor; ctx.globalAlpha = frente ? 1 : 0.38; ctx.stroke();
    }
    ctx.globalAlpha = 1;
    if (s > 1) {
      ctx.beginPath();
      for (let k = 0.5; k < c.vueltas * 2; k++) { const [x, y, f] = punto(k / (c.vueltas * 2)); if (f) { ctx.moveTo(x + c.w * 0.07, y); ctx.arc(x, y, c.w * 0.07, 0, PI2); } }
      ctx.fillStyle = K.pire; ctx.fill();
    }
    ctx.lineWidth = Math.max(0.9, 0.8 / s); ctx.strokeStyle = K.espiroB;
    ctx.beginPath(); ctx.moveTo(...q[0]); ctx.lineTo(...q[1]); ctx.moveTo(...q[2]); ctx.lineTo(...q[3]); ctx.moveTo(...q[3]); ctx.lineTo(...q[0]); ctx.stroke();   // paredes (y la de unión)
  }
  for (const c of vis) {                             // paramecios
    if (c.tipo !== "paramecio") continue;
    ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.giro);
    const p = new Path2D(); contornoParamecio(p, c);
    ctx.fillStyle = K.cuerpo; ctx.fill(p);
    if (s > 1) {                                     // cilios: pelitos cortos por toda la orilla
      ctx.beginPath();
      for (let k = 0; k < 90; k++) {
        const u = -0.98 + (k % 45) / 45 * 1.96, lado = k < 45 ? -1 : 1, w = Math.pow(Math.max(0, 1 - u * u), 0.55) * c.A / 2 * (1 - 0.18 * u);
        ctx.moveTo((u * c.L) / 2, lado * w); ctx.lineTo((u * c.L) / 2 - 1.5, lado * (w + 4.5));
      }
      ctx.lineWidth = Math.max(0.4, 0.4 / s); ctx.strokeStyle = K.cilio; ctx.stroke();
    }
    ctx.lineWidth = Math.max(1, 0.8 / s); ctx.strokeStyle = K.borde; ctx.stroke(p);
    if (s >= 0.3) {
      const L = c.L, A = c.A;
      ctx.beginPath(); ctx.ellipse(-L * 0.02, -A * 0.04, L * 0.12, A * 0.2, 0.1, 0, PI2); ctx.fillStyle = K.macro; ctx.fill();   // macronúcleo
      ctx.beginPath(); for (const [u, v, rr] of c.vac) { const x = u * L / 2, y = v * A / 2, R = rr * L; ctx.moveTo(x + R, y); ctx.arc(x, y, R, 0, PI2); }
      ctx.fillStyle = K.vac; ctx.fill();             // vacuolas de alimento
      ctx.beginPath(); ctx.moveTo(L * 0.45, A * 0.05); ctx.quadraticCurveTo(L * 0.2, A * 0.32, -L * 0.05, A * 0.14);   // surco oral
      ctx.lineWidth = Math.max(1, 0.9 / s); ctx.strokeStyle = K.surco; ctx.stroke();
      for (const u of [-0.3, 0.3]) {                 // vacuolas contráctiles con sus canales en estrella
        const x = u * L, y = -A * 0.18, R = A * 0.09;
        if (s > 1) { ctx.beginPath(); for (let k = 0; k < 7; k++) { const a = (k / 7) * PI2; ctx.moveTo(x + Math.cos(a) * R, y + Math.sin(a) * R); ctx.lineTo(x + Math.cos(a) * R * 2.6, y + Math.sin(a) * R * 2.6); } ctx.lineWidth = Math.max(0.6, 0.6 / s); ctx.strokeStyle = K.vcB; ctx.stroke(); }
        ctx.beginPath(); ctx.arc(x, y, R, 0, PI2); ctx.fillStyle = K.vc; ctx.fill(); ctx.lineWidth = Math.max(0.6, 0.6 / s); ctx.strokeStyle = K.vcB; ctx.stroke();
      }
    }
    ctx.restore();
  }
  return vis.length;
}
function pintarCharco(ctx, s, vis) { return pintarCharcoCon(ctx, s, vis, "dibujo"); }
function pintarCharcoR(ctx, s, vis) { return pintarCharcoCon(ctx, s, vis, "realista"); }

// ---------------------------------------------------------------- Señalar: puntos de cada regla (µm de imagen = mundo negado)
const neg = ([x, y]) => [-x, -y];
const enMarco = (c, u, v) => [c.x + u * Math.cos(c.giro) - v * Math.sin(c.giro), c.y + u * Math.sin(c.giro) + v * Math.cos(c.giro)];
export function candidatos2(regla, m, k, cx, cy, radio) {
  const out = [], cerca = (x, y) => Math.abs(-x - cx) < radio && Math.abs(-y - cy) < radio;
  const orgs = (tipo) => (m.celulas || []).filter((c) => c.tipo === tipo && c.plano === k && cerca(c.wx, c.wy));
  const ts = () => (m.generar ? m.celulas.filter((t) => Math.abs(-t.wx - cx) < radio + BALDOSA && Math.abs(-t.wy - cy) < radio + BALDOSA) : []);
  switch (regla) {
    // charco
    case "paramecio": for (const c of orgs("paramecio")) out.push(neg(enMarco(c, c.L * 0.3, c.A * 0.12))); break;
    case "cilios": for (const c of orgs("paramecio")) out.push(neg(enMarco(c, -c.L * 0.22, -c.A * 0.5))); break;
    case "macronucleo": for (const c of orgs("paramecio")) out.push(neg(enMarco(c, -c.L * 0.02, -c.A * 0.04))); break;
    case "vacuola-contractil": for (const c of orgs("paramecio")) out.push(neg(enMarco(c, -c.L * 0.3, -c.A * 0.18))); break;
    case "surco-oral": for (const c of orgs("paramecio")) out.push(neg(enMarco(c, c.L * 0.2, c.A * 0.26))); break;
    case "vacuola-alimento": for (const c of orgs("paramecio")) { const [u, v] = c.vac[0]; out.push(neg(enMarco(c, u * c.L / 2, v * c.A / 2))); } break;
    case "espirogira": for (const c of orgs("espiro")) out.push([-c.wx, -c.wy]); break;
    case "cloroplasto-espiral": for (const c of orgs("espiro")) { const t = 0.5, o = Math.sin((t * c.vueltas + c.fase) * PI2) * c.w * 0.36; out.push([-(c.wx + c.na[0] * o), -(c.wy + c.na[1] * o)]); } break;
    case "pared-alga": for (const c of orgs("espiro")) out.push([-(c.a[0] + c.na[0] * c.w * 0.3), -(c.a[1] + c.na[1] * c.w * 0.3)]); break;
    case "alga": for (const c of orgs("alga")) out.push([-c.x, -c.y]); break;
    case "restos-charco": for (const c of orgs("resto")) if (c.R > 8) out.push([-c.x, -c.y]); break;
    // sangre
    case "globulo-rojo": for (const t of ts()) { const R = de(m, t).rojos; for (let q = 0; q < R.length; q += 4) if (cerca(R[q], R[q + 1])) out.push([-(R[q] + R[q + 2] * 0.7), -R[q + 1]]); } break;
    case "centro-claro": for (const t of ts()) { const R = de(m, t).rojos; for (let q = 0; q < R.length; q += 4) if (cerca(R[q], R[q + 1])) out.push([-R[q], -R[q + 1]]); } break;
    case "globulo-blanco": for (const t of ts()) for (const w of blancosDe(t)) if (cerca(w.x, w.y)) out.push([-(w.x + w.R * 0.8), -(w.y - w.R * 0.3)]); break;
    case "nucleo-blanco": for (const t of ts()) for (const w of blancosDe(t)) if (cerca(w.x, w.y)) { const [u, v] = w.lobulos[0]; out.push([-(w.x + u), -(w.y + v)]); } break;
    case "plaqueta": for (const t of ts()) { const P = de(m, t).plaquetas; for (let q = 0; q < P.length; q += 3) if (cerca(P[q], P[q + 1])) out.push([-P[q], -P[q + 1]]); } break;
    case "colorante": for (const t of ts()) { const C = de(m, t).colorante; for (let q = 0; q < C.length; q += 3) if (C[q + 2] > 0.9 && cerca(C[q], C[q + 1])) out.push([-C[q], -C[q + 1]]); } break;
    case "frotis": if ((m.celulas || []).some((t) => Math.hypot(-t.wx - cx, -t.wy - cy) < radio * 0.3)) out.push([cx + radio * 0.12, cy - radio * 0.1]); break;
    // yogur
    case "bacilo": for (const t of ts()) { const B = de(m, t).bacilos; for (let q = 0; q < B.length; q += 4) if (cerca(B[q], B[q + 1])) out.push([-(B[q] + Math.cos(B[q + 2]) * B[q + 3] / 2), -(B[q + 1] + Math.sin(B[q + 2]) * B[q + 3] / 2)]); } break;
    case "cocos": for (const t of ts()) { const C = de(m, t).cocos; for (let q = 0; q < C.length; q += 2) if (cerca(C[q], C[q + 1])) out.push([-C[q], -C[q + 1]]); } break;
    case "caseina": for (const t of ts()) for (const g of de(m, t).grumos) if (g.R > 7 && cerca(g.x, g.y)) out.push([-g.x, -g.y]); break;
    case "grasa": for (const t of ts()) { const G = de(m, t).grasa; for (let q = 0; q < G.length; q += 3) if (G[q + 2] > 1.5 && cerca(G[q], G[q + 1])) out.push({ u: [-G[q], -G[q + 1]] }); } break;
    // nopal
    case "estoma-n": for (const e of m.estomasN || []) if (cerca(e.x, e.y)) out.push([-e.x, -e.y]); break;
    case "anexas": for (const e of m.estomasN || []) if (cerca(e.x, e.y)) { const a = e.ang + 1.9, r = (ANILLOS[1] + ANILLOS[2]) / 2; out.push([-(e.x + Math.cos(a) * r), -(e.y + Math.sin(a) * r * 0.95)]); } break;
    case "oclusiva-n": for (const e of m.estomasN || []) if (cerca(e.x, e.y)) { const v = 4 + (0.8 + 2.4 * e.abierto) / 2, a = e.ang; out.push([-(e.x + 6 * Math.cos(a) - v * Math.sin(a)), -(e.y + 6 * Math.sin(a) + v * Math.cos(a))]); } break;
    case "celula-n": for (const t of ts()) for (const [i, j] of de(m, t).celdas) { const x = (i + 0.5) * PN, y = (j + 0.5) * PN; if (cerca(x, y)) out.push([-x, -y]); } break;
    case "pared-n": for (const t of ts()) for (const [i, j] of de(m, t).celdas) { const [x, y] = verticeN(i + 1, j); const [x2, y2] = verticeN(i + 1, j + 1); if (cerca(x, y)) out.push([-(x + x2) / 2, -(y + y2) / 2]); } break;
    case "drusa": for (const t of ts()) for (const d of de(m, t).drusas) if (cerca(d.x, d.y)) out.push([-d.x, -d.y]); break;
    // maguey morado
    case "estoma-m": for (const e of m.estomasM || []) if (cerca(e.x, e.y)) out.push([-e.x, -e.y]); break;
    case "anexa-m": for (const e of m.estomasM || []) if (cerca(e.x, e.y)) { const a = e.ang, r = R_ESTM * 0.62; out.push([-(e.x - Math.sin(a) * r), -(e.y + Math.cos(a) * r)]); } break;
    case "oclusiva-m": for (const e of m.estomasM || []) if (cerca(e.x, e.y)) { const v = 5 + (0.8 + 3 * e.abierto) / 2, a = e.ang; out.push([-(e.x + 8 * Math.cos(a) - v * Math.sin(a)), -(e.y + 8 * Math.sin(a) + v * Math.cos(a))]); } break;
    case "vacuola-m": for (const t of ts()) for (const [i, j, h] of de(m, t).celdas) if (h > 0.25 && h < 0.5) { const [ax, ay] = verticeM(i, j), [bx, by] = verticeM(i + 1, j + 1), x = (ax + bx) / 2, y = (ay + by) / 2; if (cerca(x, y)) out.push([-x, -y]); } break;
    case "pared-m": for (const t of ts()) for (const [i, j] of de(m, t).celdas) { const [x, y] = verticeM(i + 1, j), [x2, y2] = verticeM(i + 1, j + 1); if (cerca((x + x2) / 2, (y + y2) / 2)) out.push([-(x + x2) / 2, -(y + y2) / 2]); } break;
    case "rafidio": for (const t of ts()) for (const d of de(m, t).rafidios) if (cerca(d.x, d.y)) out.push([-d.x, -d.y]); break;
  }
  return out;
}

// ---------------------------------------------------------------- lo que celulas.js agrega a cada muestra al cargar este módulo
export const DIBUJO2 = {
  charco: { crear: crearCharco, pintar: pintarCharco, pintarR: pintarCharcoR },
  sangre: { crear: crearSangre, pintar: pintarSangre, pintarR: pintarSangreR, capas: { 1: coloranteArriba } },
  yogur: { crear: crearYogur, pintar: pintarYogur, pintarR: pintarYogurR, capas: { 1: grasaArriba } },
  nopal: { crear: crearNopal, pintar: pintarNopal, pintarR: pintarNopalR, capas: { 2: hipodermis } },
  maguey: { crear: crearMaguey, pintar: pintarMaguey, pintarR: pintarMagueyR, capas: { 2: mesofilo } },
};
// burbujas y basura de la preparación (nopal: montaje en agua). Sangre y yogur van secos y sin cubreobjetos: sin burbujas.
export function comunes2(id, c) {      // c: { burbujas, basura } (cuántas), de MUESTRAS
  const r = azar(900 + id.length), fase = { nopal: FASE_N, maguey: FASE_M }[id] ?? 0;
  return { burbujas: burbujas(r, fase, c.burbujas), basura: basura(r, fase, c.basura) };
}
