// Ocular del sub-simulador «Célula vegetal», compartido por las versiones C y B del look-dev (docs/look-dev-sub.md).
// Epidermis de cebolla morada viva, sin teñir, pintada a partir de fotos abiertas (fotos/creditos.json):
//   - células alargadas en hileras inclinadas, UNA sola capa, acomodadas como ladrillos: ninguna pared de punta queda
//     frente a la de la hilera vecina; las puntas son en cuña u oblicuas y con las esquinas matadas (seis lados), y
//     cada célula tiene su largo y su ancho;
//   - la vacuola llena la célula y su color cambia de célula a célula (magenta a violeta; unas casi sin color);
//   - pared gruesa de doble línea (dos líneas oscuras con luz en medio); núcleo casi sin color;
//   - con el protoplasto al 100 % el contenido llena la célula hasta la pared, también en las esquinas;
//   - plasmólisis: el protoplasto se despega, se redondea y se oscurece (el mismo pigmento en menos agua); queda
//     un espacio claro entre la pared y la membrana.
// Todo en micrómetros; la imagen sale invertida, como en el microscopio. Sin DOM propio: pinta en el contexto que le den.
// Tres niveles (ligera, alta, deluxe): cambia el dibujo, nunca la geometría ni lo que se toca.
import { crearCelula } from "./osmosis.js";

export const CAMPO_40X = 450;                       // µm de diámetro (ocular 10× de campo 18 con objetivo 40×)
const GIRO = (-22 * Math.PI) / 180;                 // las hileras van inclinadas, como en las fotos
const COS = Math.cos(GIRO), SIN = Math.sin(GIRO);
// de magenta a violeta (muestreados de las fotos de referencia); el peso dice qué tan seguido sale cada uno
const TONOS = [[186, 64, 170], [164, 72, 190], [139, 88, 206], [198, 84, 160], [172, 58, 150]];

function azar(semilla) {                            // mulberry32: mismo dibujo siempre
  let a = semilla >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let x = a; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
}

// Hileras de alto distinto (40 a 72 µm) y células de 85 a 330 µm de largo (las más, de 130 a 240). Las paredes de punta de una hilera nunca quedan frente a las de la vecina
// (acomodo escalonado). En cada unión de tres paredes la pared larga se jala hacia la pared de punta: eso mata las
// esquinas de la célula y le deja la punta de seis lados; algunas puntas van además dobladas en cuña. Cada célula guarda
// su polígono (en el marco de las hileras, sin el giro) y un anillo de 56 puntos parejos para encoger el protoplasto.
const PARED = 3.3;                                  // µm: medio grosor de la pared dibujada
export function crearCelulas(semilla = 20261222, n = 0.5) {
  const r = azar(semilla), celulas = [], M = 760;
  const filas = [];
  for (let y = -M; y < M;) { const alto = 40 + r() * 32; filas.push({ y, alto, fase: r() * 6.28, amp: 1.5 + r() * 2.5, cortes: [] }); y += alto; }
  const onda = (f, x) => f.y + f.amp * Math.sin(x / 95 + f.fase);
  for (let k = 0; k < filas.length - 1; k++) {
    const f = filas[k], antes = k ? filas[k - 1].cortes : [];
    let x = -M - r() * 260;
    while (x < M + 300) {
      for (let v = 0; v < 6 && antes.some((c) => Math.abs(c.x - x) < 34); v++) x += 20 + r() * 26;   // escalonado
      const q = r();
      f.cortes.push({ x, sesgo: (r() - 0.5) * 30, pico: r() < 0.6 ? (r() < 0.5 ? -1 : 1) * (5 + r() * 11) : 0, da: 3.5 + r() * 6, db: 3.5 + r() * 6, hombro: 9 + r() * 5 });
      x += q < 0.14 ? 85 + r() * 40 : q > 0.86 ? 250 + r() * 80 : 130 + r() * 110;
    }
  }
  // líneas largas: la k separa la hilera k − 1 (arriba) de la k; lleva un vértice por cada pared de punta que llega a ella
  const lineas = filas.map((f, k) => {
    const v = [];
    const pon = (c, lado) => {                       // lado +1: la pared de punta baja (es de la hilera k); −1: sube
      const x = c.x + lado * c.sesgo, d = lado > 0 ? c.da : c.db;
      const p = [x, onda(f, x) + lado * d];
      v.push([x - c.hombro, onda(f, x - c.hombro)], p, [x + c.hombro, onda(f, x + c.hombro)]);
      if (lado > 0) c.arriba = p; else c.abajo = p;
    };
    for (const c of f.cortes) pon(c, 1);
    if (k) for (const c of filas[k - 1].cortes) pon(c, -1);
    return v.sort((a, b) => a[0] - b[0]);
  });
  for (let k = 0; k < filas.length - 2; k++) {
    const f = filas[k], L0 = lineas[k], L1 = lineas[k + 1];
    for (let i = 0; i < f.cortes.length - 1; i++) {
      const a = f.cortes[i], b = f.cortes[i + 1];
      const medio = (c) => [(c.arriba[0] + c.abajo[0]) / 2 + c.pico, (c.arriba[1] + c.abajo[1]) / 2];
      const pts = [...L0.slice(L0.indexOf(a.arriba), L0.indexOf(b.arriba) + 1)];
      if (b.pico) pts.push(medio(b));
      pts.push(...L1.slice(L1.indexOf(a.abajo), L1.indexOf(b.abajo) + 1).reverse());
      if (a.pico) pts.push(medio(a));
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const palido = r() < 0.16;
      celulas.push({
        pts, anillo: anillo(pts, 56), cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, largo: x1 - x0, alto: y1 - y0,
        tono: TONOS[Math.floor(r() * TONOS.length)], fuerza: palido ? 0.05 + r() * 0.07 : 0.36 + r() * 0.36,
        nx: (r() - 0.5) * 0.6, lado: r() < 0.5 ? -1 : 1, nr: 8 + r() * 3.5, hacia: (r() - 0.5) * 0.5,
        motas: Array.from({ length: 9 }, () => [r() * 2 - 1, r() * 2 - 1, r()]),
        fis: crearCelula(n * (0.88 + 0.24 * r())),
      });
    }
  }
  // la del centro del campo (el punto 0,0 del mundo, ya con el giro quitado)
  const central = celulas.find((c) => dentro(c.pts, 0, 0)) || celulas[0];
  if (central.fuerza < 0.4) central.fuerza = 0.52;   // la que se mide lleva color: en una pálida la plasmólisis casi no se ve
  // Las células sin color son reales y se quedan, pero no pegadas a la que se mide (una mancha blanca junto al centro se
  // roba la mirada): la pálida que toque a la central cambia su color con una de color de la orilla del campo.
  const toca = (c) => c !== central && Math.abs(c.cy - central.cy) < (c.alto + central.alto) / 2 + 10 && Math.abs(c.cx - central.cx) < (c.largo + central.largo) / 2 + 10;
  const lejos = celulas.filter((c) => c.fuerza >= 0.3 && !toca(c) && c !== central && Math.hypot(c.cx, c.cy) > 170 && Math.hypot(c.cx, c.cy) < 260);
  for (const c of celulas.filter((k) => k.fuerza < 0.3 && toca(k))) {
    const o = lejos.shift(); if (!o) break;
    [c.tono, o.tono] = [o.tono, c.tono]; [c.fuerza, o.fuerza] = [o.fuerza, c.fuerza];
  }
  return { celulas, central };
}

// n puntos parejos a lo largo de la orilla de un polígono
function anillo(pts, n) {
  const m = pts.length, largos = pts.map((p, i) => Math.hypot(pts[(i + 1) % m][0] - p[0], pts[(i + 1) % m][1] - p[1]));
  const total = largos.reduce((a, b) => a + b, 0), out = [];
  let i = 0, ac = 0;
  for (let k = 0; k < n; k++) {
    const d = (total * k) / n;
    while (ac + largos[i] < d) { ac += largos[i]; i++; }
    const u = (d - ac) / (largos[i] || 1), p = pts[i], q = pts[(i + 1) % m];
    out.push([p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]);
  }
  return out;
}

function dentro(pts, x, y) {
  let d = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) d = !d;
  }
  return d;
}

// Protoplasto (membrana, citoplasma y vacuola). V = 1: es la célula entera, pegado a la pared por dentro (llena también
// las esquinas). Al perder agua se encoge hacia su centro, más a lo largo que a lo ancho, y se va redondeando.
export function protoplasto(c) {
  const V = c.fis.V, d = 1 - V;
  const sx = Math.pow(V, 0.62), sy = Math.pow(V, 0.3), k = Math.min(1, d * 1.7);
  const ox = c.cx + c.hacia * c.largo * (1 - sx) * 0.6, oy = c.cy;
  const a = (c.largo / 2) * sx * 0.96, b = (c.alto / 2) * sy * 0.94;
  const mx = 1 - (PARED * 0.8) / (c.largo / 2), my = 1 - (PARED * 0.8) / (c.alto / 2);   // por dentro de la pared
  const out = [];
  for (const [px, py] of c.anillo) {
    const dx = (px - c.cx) * sx * mx, dy = (py - c.cy) * sy * my;
    const ang = Math.atan2(dy / b, dx / a);
    out.push([ox + dx * (1 - k) + Math.cos(ang) * a * k, oy + dy * (1 - k) + Math.sin(ang) * b * k]);
  }
  return { pts: out, ox, oy, a, b };
}
export function nucleo(c, P) {
  return { x: P.ox + c.nx * P.a * 0.9, y: P.oy + c.lado * Math.max(0, P.b - c.nr - 7), r: c.nr };
}

function trazo(ctx, pts, suave) {                   // polígono; con «suave», esquinas redondeadas por los puntos medios
  ctx.beginPath();
  const n = pts.length;
  if (!suave) { ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < n; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); return; }
  const m = (i) => [(pts[i][0] + pts[(i + 1) % n][0]) / 2, (pts[i][1] + pts[(i + 1) % n][1]) / 2];
  const p0 = m(n - 1); ctx.moveTo(p0[0], p0[1]);
  for (let i = 0; i < n; i++) { const q = m(i); ctx.quadraticCurveTo(pts[i][0], pts[i][1], q[0], q[1]); }
  ctx.closePath();
}
const visible = (c, m) => c.cx - c.largo / 2 - 40 < m && c.cx + c.largo / 2 + 40 > -m && c.cy - c.alto < m && c.cy + c.alto > -m;

// Pinta el campo en un lienzo cuadrado de lado 2R (px del contexto ya escalados): círculo de luz con las células.
// campo: µm de diámetro; foco: 0‥1 (0.5 = enfocado); t: segundos (ciclosis de los granitos, solo alta y deluxe).
export function pintarCampo(ctx, { R, campo = CAMPO_40X, celulas, foco = 0.5, nivel = "alta", t = 0 }) {
  const s = (2 * R) / campo, m = campo / 2 * 1.5;
  ctx.save();
  ctx.beginPath(); ctx.arc(R, R, R, 0, 7); ctx.clip();
  // luz transmitida: blanca, más clara al centro. El morado de las células es de la cebolla (antocianinas), no de la interfaz
  if (nivel === "ligera") { ctx.fillStyle = "#F3F5F8"; ctx.fillRect(0, 0, 2 * R, 2 * R); }
  else {
    const g = ctx.createRadialGradient(R, R, 0, R, R, R);
    g.addColorStop(0, "#FCFDFE"); g.addColorStop(0.75, "#EEF1F5"); g.addColorStop(1, "#D3D9E1");
    ctx.fillStyle = g; ctx.fillRect(0, 0, 2 * R, 2 * R);
  }
  ctx.translate(R, R); ctx.scale(-s, -s); ctx.rotate(GIRO);                 // invertida y con las hileras inclinadas
  const px = 1 / s, lista = celulas.filter((c) => visible(c, m));
  ctx.lineJoin = "round";
  // 1) protoplastos
  for (const c of lista) {
    const P = protoplasto(c), V = c.fis.V, [r, g, b] = c.tono;
    const a = Math.min(0.94, c.fuerza / Math.pow(V, 1.25));                 // el mismo pigmento en menos agua: más oscuro
    trazo(ctx, P.pts, false);
    if (nivel === "ligera") ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
    else {
      const gr = ctx.createRadialGradient(P.ox, P.oy, 0, P.ox, P.oy, Math.max(P.a, 1));
      gr.addColorStop(0, `rgba(${r},${g},${b},${a})`);
      gr.addColorStop(0.72, `rgba(${r},${g},${b},${a * 0.93})`);
      gr.addColorStop(1, `rgba(${Math.min(255, r + 26)},${Math.min(255, g + 30)},${Math.min(255, b + 22)},${a * 0.8})`);
      ctx.fillStyle = gr;
    }
    ctx.fill();
    if (V < 0.985) {                                                        // la membrana se ve cuando se despega
      ctx.lineWidth = Math.max(0.9 * px, 0.7); ctx.strokeStyle = `rgba(${r * 0.45 | 0},${g * 0.35 | 0},${b * 0.5 | 0},${0.35 + 0.4 * Math.min(1, (1 - V) * 3)})`;
      ctx.stroke();
    }
  }
  // 2) paredes (una sola capa de células: no hay nada detrás). Gruesas y de doble línea, como en las fotos a 400×:
  // dos líneas oscuras con luz en medio. Las tres calidades las llevan; alta y deluxe suman un halo claro por fuera.
  const todas = () => { ctx.beginPath(); for (const c of lista) { const p = c.pts; ctx.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) ctx.lineTo(p[i][0], p[i][1]); ctx.closePath(); } ctx.stroke(); };
  if (nivel !== "ligera") { ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = Math.max(2 * PARED + 3.4, 4.6 * px); todas(); }
  ctx.strokeStyle = "rgb(66,58,84)"; ctx.lineWidth = Math.max(2 * PARED, 3 * px); todas();
  ctx.strokeStyle = "rgb(226,222,236)"; ctx.lineWidth = Math.max(2 * PARED * 0.42, 1.15 * px); todas();
  // 3) núcleo casi sin color y granitos del citoplasma
  for (const c of lista) {
    const P = protoplasto(c), N = nucleo(c, P);
    ctx.beginPath(); ctx.ellipse(N.x, N.y, N.r, N.r * 0.82, 0.3, 0, 7);
    ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fill();
    ctx.lineWidth = Math.max(0.8 * px, 0.6); ctx.strokeStyle = "rgba(60,48,78,.42)"; ctx.stroke();
    ctx.beginPath(); ctx.arc(N.x + N.r * 0.2, N.y - N.r * 0.1, N.r * 0.22, 0, 7); ctx.fillStyle = "rgba(60,48,78,.3)"; ctx.fill();
    if (nivel === "ligera") continue;
    for (let i = 0; i < c.motas.length; i++) {                               // granitos que circulan despacio (ciclosis)
      const [u, v, w] = c.motas[i], ang = u * 3.14 + t * (0.05 + w * 0.05) * (i % 2 ? 1 : -1);
      const rr = 0.55 + 0.4 * v;
      const gx = P.ox + Math.cos(ang) * P.a * rr * 0.92, gy = P.oy + Math.sin(ang) * P.b * rr * 0.86;
      ctx.beginPath(); ctx.arc(gx, gy, 0.7 + w * 0.9, 0, 7);
      ctx.fillStyle = w > 0.5 ? "rgba(255,255,255,.5)" : "rgba(50,30,70,.32)"; ctx.fill();
    }
  }
  ctx.restore();
  // 4) óptica: fuera de foco se pinta una copia reducida y ampliada (desenfoque barato que sirve en cualquier cel)
  ctx.save();
  ctx.beginPath(); ctx.arc(R, R, R, 0, 7); ctx.clip();
  if (nivel !== "ligera") {
    const g = ctx.createRadialGradient(R, R, R * 0.62, R, R, R);
    g.addColorStop(0, "rgba(16,22,34,0)"); g.addColorStop(1, "rgba(16,22,34,.3)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, 2 * R, 2 * R);
  }
  ctx.restore();
}

// Fuera de foco: cuánto se reduce la capa antes de ampliarla (1 = nítido).
export function reduccionPorFoco(foco) { return 1 + Math.min(1, Math.abs(foco - 0.5) * 2.4) * 7; }

// Qué parte de qué célula hay en un punto del campo. (x, y) en µm de la IMAGEN (ya sin invertir: el que llama pasa
// (cx − sx)/s, (cy − sy)/s). Regresa { texto, x, y } o null.
export function parteEn(celulas, x, y) {
  const qx = x * COS + y * SIN, qy = -x * SIN + y * COS;                    // quita el giro de las hileras
  const c = celulas.find((k) => Math.abs(qx - k.cx) < k.largo && Math.abs(qy - k.cy) < k.alto && dentro(k.pts, qx, qy));
  if (!c) return null;
  const P = protoplasto(c), N = nucleo(c, P), V = c.fis.V;
  const dP = distBorde(P.pts, qx, qy), dW = distBorde(c.pts, qx, qy), enP = dentro(P.pts, qx, qy);
  let texto;
  if (Math.hypot(qx - N.x, qy - N.y) < N.r + 1.5) texto = "Núcleo";
  else if (dW < PARED + 0.4) texto = V >= 0.985 ? "Pared celular, con la membrana pegada" : "Pared celular (de celulosa)";
  else if (!enP) texto = "Agua de fuera, entre la pared y la membrana";
  else if (dP < 2.2 && V < 0.985) texto = "Membrana";
  else if (dP < 4.5) texto = "Citoplasma";
  else texto = "Vacuola";
  return { texto, x, y, celula: c };
}
function distBorde(pts, x, y) {
  let d = Infinity;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [ax, ay] = pts[j], [bx, by] = pts[i], vx = bx - ax, vy = by - ay;
    const u = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy || 1)));
    d = Math.min(d, Math.hypot(x - ax - u * vx, y - ay - u * vy));
  }
  return d;
}
// Punto de la imagen (µm, como lo pide parteEn) de una parte de una célula: para las pruebas y para Guíame.
// Un punto justo fuera de la célula c, cruzando su pared por el lado que da al centro del campo, a «margen» µm de la
// pared: ahí va la etiqueta de la parte tocada en (x, y), para no taparla. Todo en µm de la imagen.
export function fueraDe(c, x, y, margen) {
  const qy = -x * SIN + y * COS, s = qy > 0 ? -1 : 1, d = Math.max(0, c.alto / 2 - s * (qy - c.cy)) + margen;
  return { x: x - s * d * SIN, y: y + s * d * COS };
}
export function puntoDe(c, parte) {
  const P = protoplasto(c), N = nucleo(c, P);
  const [qx, qy] = parte === "nucleo" ? [N.x, N.y] : parte === "pared" ? [(c.pts[0][0] + c.pts[1][0]) / 2, (c.pts[0][1] + c.pts[1][1]) / 2] : [P.ox - c.nx * P.a * 0.6, P.oy - c.lado * P.b * 0.25];
  return { x: qx * COS - qy * SIN, y: qx * SIN + qy * COS };
}
