// Cajón de laminillas: muestras DIBUJADAS en canvas (no fotos), con datos de docs/microscopio-tutorial.md.
// Todo en micrómetros. El campo visual depende del objetivo (número de campo 18 mm del ocular 10× → 4×: 4.5 mm,
// 10×: 1.8 mm, 40×: 0.45 mm, 100×: 0.18 mm). Cada muestra ocupa un trozo de ~8 × 6 mm con orilla irregular (fuera de
// él solo hay vidrio). La imagen sale INVERTIDA, como en el microscopio: si la laminilla se mueve a la derecha, la
// imagen se va a la izquierda.
//   - cebolla: epidermis teñida con lugol — «ladrillos» en hileras, pared celular gruesa, núcleo café.
//   - mejilla: mucosa con azul de metileno — células planas irregulares, sueltas, núcleo azul, SIN pared celular.
//   - hoja: epidermis del envés, sin tinción — células onduladas tipo rompecabezas y estomas (dos células oclusivas).
//   - raíz (5.ª, 6 dic): FOTO real explorable (no dibujada): corte transversal de raíz de jitomate, ~0.4 mm; a 10× se ve
//     completo y a 40× se recorre. Sus datos de foto van en «foto» (µm por px) y el carro se limita a la foto.
// Como en una preparación real (5 dic): burbujas de aire (borde negro grueso, centro claro), células de tamaños
// variables, citoplasma granulado, una capa de células desenfocada detrás (10× y 40×), basura (motas, fibras,
// cristales, más en las orillas) y pliegues donde el tejido se dobló sobre sí mismo cerca de la orilla.

import { patron, textura } from "./texturas.js";
import { reportar, alFallarCarga } from "../kit/aviso-error.js";
import { lienzo } from "../kit/lienzo-seguro.js";

function azar(semilla) {          // mulberry32: mismo dibujo siempre
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const RX = 4000, RY = 3000;       // µm: semiejes del trozo de muestra
export const TEJIDO = { rx: RX, ry: RY };
function dentro(cx, cy, fase = 1.3) {   // orilla rasgada
  const ang = Math.atan2(cy / RY, cx / RX);
  const orilla = 1 + 0.10 * Math.sin(ang * 5 + fase) + 0.06 * Math.sin(ang * 11 + 0.4);
  return (cx / RX) ** 2 + (cy / RY) ** 2 < orilla * orilla;
}
function girado(x, y, giro) { return [x * Math.cos(giro) - y * Math.sin(giro), x * Math.sin(giro) + y * Math.cos(giro)]; }

// ---------------------------------------------------------------- epidermis de cebolla (lugol)
function crearCebolla(r) {
  const GIRO = (11 * Math.PI) / 180, celulas = [];
  for (let y = -RY * 1.3; y < RY * 1.3;) {
    const alto = 44 + r() * 40;
    let x = -RX * 1.3 - r() * 300;
    while (x < RX * 1.3) {
      const largo = 140 + r() * 240 * (r() < 0.12 ? 1.6 : 1);
      const cx = x + largo / 2, cy = y + alto / 2;
      if (dentro(cx, cy)) {
        const j = () => (r() - 0.5) * 9;    // esquinas un poco chuecas (como el tejido real)
        const [wx, wy] = girado(cx, cy, GIRO);
        celulas.push({
          pts: [[x + j(), y + j()], [x + largo + j(), y + j()], [x + largo + j(), y + alto + j()], [x + j(), y + alto + j()]],
          wx, wy, nx: x + largo * (0.25 + r() * 0.5), ny: y + alto * (0.3 + r() * 0.4),
          nr: 8 + r() * 3.5, tono: r(), gran: Array.from({ length: 5 }, () => [x + r() * largo, y + r() * alto, 0.8 + r() * 1.4]),
        });
      }
      x += largo;
    }
    y += alto;
  }
  return { giro: GIRO, celulas };
}
function pintarCebolla(ctx, s, vis, extra, lim) {
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#b0763a";
  ctx.lineWidth = Math.max(2.6, 0.7 / s);
  for (const c of vis) {
    ctx.beginPath();
    c.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = `hsl(${47 - c.tono * 5}, 92%, ${99 - c.tono * 23}%)`;   // lugol sobre luz blanca: de casi sin teñir a ámbar claro
    ctx.fill();
    ctx.stroke();
  }
  for (const c of vis) {                    // núcleo; nucléolo y granulitos solo con aumento alto
    ctx.beginPath();
    ctx.ellipse(c.nx, c.ny, c.nr * 1.25, c.nr, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#b06d2a";
    ctx.fill();
    if (s > 0.3) {
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = "#6e4318";
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(c.nx + c.nr * 0.25, c.ny - c.nr * 0.15, c.nr * 0.32, 0, Math.PI * 2);
      ctx.fillStyle = "#5a3412";
      ctx.fill();
      ctx.fillStyle = "rgba(150, 95, 40, .45)";
      for (const [gx, gy, gr] of c.gran) { ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill(); }
    }
  }
  if (lim < 520) detalleCebolla(ctx, s, vis);         // solo con 40× (lim = campo / 2 + 260), en cualquier calidad
}
// 40×: lo que en la foto real sí se ve y el dibujo no tenía: la pared doble (dos células pegadas con su lámina media
// clara), hebras de citoplasma del núcleo a la pared, citoplasma granuloso junto a la pared y cromatina en grumos
function detalleCebolla(ctx, s, vis) {
  ctx.lineJoin = "round"; ctx.lineCap = "round";
  ctx.beginPath();                                   // lámina media: línea clara al centro de la pared
  for (const c of vis) { c.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); }
  ctx.strokeStyle = "rgba(246, 226, 170, .85)"; ctx.lineWidth = 0.8; ctx.stroke();
  const hebras = new Path2D(), grano = new Path2D(), cromatina = new Path2D();
  for (const c of vis) {
    const x0 = Math.min(c.pts[0][0], c.pts[3][0]), x1 = Math.max(c.pts[1][0], c.pts[2][0]), y0 = Math.min(c.pts[0][1], c.pts[1][1]), y1 = Math.max(c.pts[2][1], c.pts[3][1]);
    for (let k = 0; k < 4; k++) {                    // hebras: del núcleo a la pared, un poco curvas
      const u = azarDe(c, 20 + k), arriba = k % 2 === 0, hx = x0 + (x1 - x0) * u, hy = arriba ? y0 + 2 : y1 - 2;
      hebras.moveTo(c.nx, c.ny); hebras.quadraticCurveTo((c.nx + hx) / 2 + (azarDe(c, 30 + k) - 0.5) * 30, (c.ny + hy) / 2, hx, hy);
    }
    for (let k = 0; k < 34; k++) {                   // grano: más denso junto a la pared (el centro es la vacuola, limpia)
      let u = azarDe(c, 40 + k), v = azarDe(c, 80 + k); const orilla = k % 3;
      if (orilla === 0) v = v * 0.16; else if (orilla === 1) v = 1 - v * 0.16;
      const gx = x0 + 3 + (x1 - x0 - 6) * u, gy = y0 + 3 + (y1 - y0 - 6) * v, gr = 0.45 + azarDe(c, 120 + k) * 0.75;
      grano.moveTo(gx + gr, gy); grano.arc(gx, gy, gr, 0, Math.PI * 2);
    }
    for (let k = 0; k < 9; k++) {                    // cromatina: grumos oscuros dentro del núcleo
      const a = azarDe(c, 160 + k) * Math.PI * 2, d = Math.sqrt(azarDe(c, 170 + k)) * c.nr * 0.85, gx = c.nx + Math.cos(a) * d * 1.25, gy = c.ny + Math.sin(a) * d, gr = 0.5 + azarDe(c, 180 + k) * 0.8;
      cromatina.moveTo(gx + gr, gy); cromatina.arc(gx, gy, gr, 0, Math.PI * 2);
    }
  }
  ctx.strokeStyle = "rgba(140, 92, 40, .32)"; ctx.lineWidth = 0.7; ctx.stroke(hebras);
  ctx.fillStyle = "rgba(128, 82, 34, .42)"; ctx.fill(grano);
  ctx.fillStyle = "rgba(70, 40, 14, .55)"; ctx.fill(cromatina);
}

// ---------------------------------------------------------------- epidermis de cebolla morada, sin teñir (Dibujo)
// El mismo tejido que la de lugol, con su color propio. El color va solo en la vacuola y sale de la misma ley que la célula
// abierta (entrar-celula/datos.js: ABSORBE y PROFUNDO_UM), para que la que se toca y la que se abre sean del mismo morado.
// El núcleo, como en la foto real (entrar-celula/fotos): casi no cambia el color de su lugar (ΔE de 1.2 a 5.5 en 8 células);
// se reconoce por sus granitos, claros y oscuros, y un aro tenue que no cierra. Sin relleno y sin nucléolo marcado. El aro no está cortado: se desvanece y vuelve.
const MORADA = { absorbe: [0.0040, 0.0135, 0.0030], um: 46, luz: [238, 238, 243], gris: [220, 220, 222] };
export function cuantoMorado(c) {        // 1 = una célula morada común; casi 0 = sin color. Por zonas, como en el tejido real
  if (c.morado === undefined) {
    const zona = 0.5 + 0.25 * Math.sin(c.wx / 310 + 1.1 * Math.sin(c.wy / 270)) + 0.25 * Math.sin(c.wy / 190 + 0.9 * Math.sin(c.wx / 420) + 2);
    const h = 0.6 * azarDe(c, 0) + 0.4 * zona;
    c.morado = h < 0.36 ? 0.06 + h * 0.2 : 0.5 + (h - 0.36) * 1.35;
  }
  return c.morado;
}
function crearMorada(r) {               // mismo acomodo que la de lugol, pero las vecinas comparten la misma pared: aquí se ven sus
  const base = crearCebolla(r), hileras = [];           // dos orillas y, con las esquinas sueltas de la de lugol, se encimarían
  for (const c of base.celulas) {                       // vienen por hilera, de izquierda a derecha
    const h = hileras.at(-1);
    if (!h || c.pts[0][0] < h.at(-1).pts[0][0]) hileras.push([c]); else h.push(c);
  }
  const media = (l) => l.reduce((q, v) => q + v, 0) / l.length;
  const arriba = hileras.map((h) => media(h.flatMap((c) => [c.pts[0][1], c.pts[1][1]]))), abajo = hileras.map((h) => media(h.flatMap((c) => [c.pts[2][1], c.pts[3][1]])));
  for (let i = 1; i < hileras.length; i++) if (Math.abs(arriba[i] - abajo[i - 1]) < 12) arriba[i] = abajo[i - 1] = (arriba[i] + abajo[i - 1]) / 2;
  const onda = (x, y) => y + 3 * Math.sin(x / 260 + y / 410) + 1.6 * Math.sin(x / 117 + y / 230);   // las hileras no van a regla
  hileras.forEach((h, i) => {
    h.forEach((c, j) => {
      const v = h[j + 1], P = c.pts;
      if (v && Math.abs(v.pts[0][0] - P[1][0]) < 12) for (const [m, n] of [[1, 0], [2, 3]]) P[m][0] = v.pts[n][0] = (P[m][0] + v.pts[n][0]) / 2;
    });
    for (const c of h) { c.pts = c.pts.map(([x], k) => [x, onda(x, k < 2 ? arriba[i] : abajo[i])]); acomodarNucleo(c); }
  });
  return base;
}
// El núcleo está en la capa delgada de citoplasma, junto a la pared: poco más de la mitad queda pegado a un lado largo o a una
// punta, como en la foto, y ninguno toca la pared ni se corta
function acomodarNucleo(c) {
  const [a, b, d, e] = c.pts, g = c.nr * 1.16 + 5.5, izq = Math.max(a[0], e[0]) + g, der = Math.min(b[0], d[0]) - g, h = azarDe(c, 600), lado = azarDe(c, 601) < 0.5, aire = azarDe(c, 602) * 2.5;
  c.nx = h > 0.52 && h < 0.66 ? (lado ? izq + aire : der - aire) : Math.max(izq, Math.min(der, c.nx));
  const en = (p, q) => p[1] + (q[1] - p[1]) * (c.nx - p[0]) / (q[0] - p[0]), arr = en(a, b) + g, aba = en(e, d) - g;
  c.ny = h <= 0.52 ? (lado ? arr + aire : aba - aire) : c.ny;
  c.ny = arr > aba ? (arr + aba) / 2 : Math.max(arr, Math.min(aba, c.ny));
}
function colorMorado(k, luz = MORADA.luz) { return MORADA.absorbe.map((a, i) => luz[i] * Math.exp(-a * MORADA.um * k)); }
function caminoRedondo(ctx, c, d) {      // la célula, metida d µm y con las esquinas redondas
  const P = c.pts, x = (P[0][0] + P[1][0] + P[2][0] + P[3][0]) / 4, y = (P[0][1] + P[1][1] + P[2][1] + P[3][1]) / 4;
  const R = Math.min(13, (P[3][1] - P[0][1]) * 0.24), Q = P.map(([a, b]) => [a + Math.sign(x - a) * d, b + Math.sign(y - b) * d]);
  ctx.moveTo((Q[3][0] + Q[0][0]) / 2, (Q[3][1] + Q[0][1]) / 2);
  Q.forEach((p, i) => ctx.arcTo(p[0], p[1], Q[(i + 1) % 4][0], Q[(i + 1) % 4][1], R));
  ctx.closePath();
}
// vacuola: su color y, encima, zonas suaves por pares, una más oscura y otra más clara en la misma medida: el promedio no cambia
function vacuolaMorada(ctx, c, d, fuerza, luz) {
  const k = cuantoMorado(c), base = colorMorado(k, luz), oscuro = colorMorado(k * 1.55 + 0.05, luz), P = c.pts, rgb = (v, a) => `rgba(${v.map(Math.round).join()}, ${a.toFixed(3)})`;
  const claro = base.map((v, i) => Math.min(255, 2 * v - oscuro[i])), x0 = (P[0][0] + P[3][0]) / 2, l = (P[1][0] + P[2][0]) / 2 - x0, y0 = (P[0][1] + P[1][1]) / 2, h = (P[2][1] + P[3][1]) / 2 - y0;
  ctx.beginPath(); caminoRedondo(ctx, c, d); ctx.fillStyle = rgb(base, 1); ctx.fill();
  const zonas = l > 210 ? 4 : 2, gira = azarDe(c, 700) < 0.5 ? 1 : 0;
  for (let j = 0; j < zonas; j++) {
    const r = l * (1.05 / zonas) * (0.85 + 0.5 * azarDe(c, 710 + (j >> 1))), x = x0 + l * (j + 0.5 + (azarDe(c, 720 + j) - 0.5) * 0.5) / zonas, y = y0 + h * (0.25 + 0.5 * azarDe(c, 730 + j));
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r), v = (j + gira) % 2 ? claro : oscuro;
    for (const [t, a] of [[0, 1], [0.25, 0.85], [0.5, 0.5], [0.75, 0.15], [1, 0]]) g.addColorStop(t, rgb(v, a * fuerza));
    ctx.save(); ctx.translate(x, y); ctx.scale(1, Math.min(1, h * 0.95 / r)); ctx.fillStyle = g; ctx.fill(); ctx.restore();   // el camino ya está hecho: solo se estira el degradado
  }
}
function paredMorada(ctx, vis, color) {  // el fondo de todo, para que no queden huecos en las esquinas
  ctx.lineJoin = "round"; ctx.lineCap = "round";
  ctx.beginPath();
  for (const c of vis) { c.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); }
  ctx.fillStyle = ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.fill(); ctx.stroke();
}
function pintarMorada(ctx, s, vis, extra, lim) {
  const cerca = lim < 520, medio = lim < 1300, orilla = medio ? 1.7 : 1.2;         // 40× y 100× · 10× · µm de pared de cada célula
  paredMorada(ctx, vis, medio ? "#dcd9e4" : "#a9a2b6");
  for (const c of vis) {
    ctx.beginPath(); caminoRedondo(ctx, c, orilla); ctx.fillStyle = "#ebeaf0"; ctx.fill();                     // citoplasma, claro, junto a la pared
    vacuolaMorada(ctx, c, medio ? 4 : 1.8, 0.45);
  }
  ctx.beginPath();                                     // las dos orillas oscuras de la pared, con la pared clara en medio (a 4×, una sola raya)
  for (const c of vis) caminoRedondo(ctx, c, medio ? orilla : 0);
  ctx.strokeStyle = medio ? "#6f687e" : "#978fa6"; ctx.lineWidth = Math.max(1.2, 0.7 / s); ctx.stroke();
  if (!medio) return;                                  // a 4× el núcleo sin teñir no se distingue
  if (cerca) detalleMorada(ctx, vis, 1);
  nucleosMorada(ctx, s, vis, cerca, 1);
}
// realista: la misma muestra con lo que enseña la foto: la luz más gris, zonas más marcadas, pared de grosor desigual con un
// borde de color muy leve (lo da la lente), gotitas con aro y la vacuola con la orilla difusa
function pintarMoradaR(ctx, s, vis, extra, lim) {
  const cerca = lim < 520, medio = lim < 1300;
  paredMorada(ctx, vis, medio ? "#cccbd0" : "#a39fab");
  for (const c of vis) {
    ctx.beginPath(); caminoRedondo(ctx, c, 1.2); ctx.fillStyle = "#d8d7db"; ctx.fill();
    const d = medio ? 3.4 + azarDe(c, 740) * 1.6 : 1.6;
    vacuolaMorada(ctx, c, d, 0.62, MORADA.gris);
    if (cerca) { ctx.strokeStyle = `rgba(${colorMorado(cuantoMorado(c), MORADA.gris).map(Math.round).join()}, .45)`; ctx.lineWidth = 1.6; ctx.stroke(); }   // orilla difusa
  }
  const orillas = new Path2D(), trozos = new Path2D();
  for (const c of vis) {
    caminoRedondo(orillas, c, medio ? 1.5 : 0);
    if (medio) for (let k = 0; k < 9; k++) {           // tramos donde la pared se ve más gruesa
      const i = k % 3 === 2 ? 1 : k % 2 * 2, p = c.pts[i], q = c.pts[(i + 1) % 4], t = 0.08 + azarDe(c, 750 + k) * 0.7, u = Math.min(0.92, t + 0.05 + azarDe(c, 760 + k) * 0.16), w = (i === 0 ? 1 : i === 2 ? -1 : 0) * 1.3, z = i === 1 ? -1.3 : 0;
      trozos.moveTo(p[0] + (q[0] - p[0]) * t + z, p[1] + (q[1] - p[1]) * t + w); trozos.lineTo(p[0] + (q[0] - p[0]) * u + z, p[1] + (q[1] - p[1]) * u + w);
    }
  }
  if (medio) {
    ctx.strokeStyle = "rgba(70, 58, 88, .13)"; ctx.lineWidth = 5; ctx.stroke(orillas);                          // sombra ancha
    if (cerca) for (const [d, color] of [[0.7, "rgba(40, 112, 150, .3)"], [-0.7, "rgba(188, 112, 62, .26)"]]) {   // borde de color
      ctx.save(); ctx.translate(d, d); ctx.strokeStyle = color; ctx.lineWidth = 1.1; ctx.stroke(orillas); ctx.restore();
    }
  }
  ctx.strokeStyle = medio ? "rgba(58, 52, 70, .66)" : "rgba(98, 88, 112, .7)"; ctx.lineWidth = Math.max(1.25, 0.7 / s); ctx.stroke(orillas);
  if (!medio) return;
  ctx.strokeStyle = "rgba(48, 42, 60, .3)"; ctx.lineWidth = 2; ctx.stroke(trozos);
  const grano = new Path2D();                          // grano fino del citoplasma que cubre la vacuola por arriba y por abajo
  for (const c of vis) caminoRedondo(grano, c, 3);
  const a0 = ctx.globalAlpha; ctx.globalAlpha = a0 * (cerca ? 0.2 : 0.12); ctx.fillStyle = patronGrano(ctx, "morada"); ctx.fill(grano); ctx.globalAlpha = a0;
  if (cerca) detalleMorada(ctx, vis, 1.5);
  nucleosMorada(ctx, s, vis, cerca, 1.15);
}
function detalleMorada(ctx, vis, f) {                  // 40×: cordones de citoplasma y granitos, casi todos junto a la pared
  const cordones = new Path2D(), grano = new Path2D(), gotas = new Path2D();
  for (const c of vis) {
    const x0 = Math.min(c.pts[0][0], c.pts[3][0]) + 4, x1 = Math.max(c.pts[1][0], c.pts[2][0]) - 4, y0 = Math.min(c.pts[0][1], c.pts[1][1]) + 4, y1 = Math.max(c.pts[2][1], c.pts[3][1]) - 4;
    for (let k = 0; k < 3; k++) {                      // del núcleo a la pared, casi rectos
      const lado = k === 2 ? 1 : k ? -1 : (azarDe(c, 20) < 0.5 ? -1 : 1), hy = lado > 0 ? y1 : y0;
      if (Math.abs(hy - c.ny) < c.nr * 1.7) continue;  // ese lado ya lo tiene pegado
      const hx = Math.max(x0 + 6, Math.min(x1 - 6, c.nx + (azarDe(c, 24 + k) - 0.5) * 220)), l = Math.hypot(hx - c.nx, hy - c.ny) || 1;
      const px = c.nx + (hx - c.nx) / l * c.nr * 1.15, py = c.ny + (hy - c.ny) / l * c.nr * 1.05;
      cordones.moveTo(px, py); cordones.quadraticCurveTo((px + hx) / 2, (py + hy) / 2 + (azarDe(c, 28 + k) - 0.5) * 9, hx, hy);
    }
    for (let k = 0; k < 44; k++) {
      const u = azarDe(c, 40 + k); let v = azarDe(c, 90 + k);
      if (k % 4 === 0) v *= 0.1; else if (k % 4 < 3) v = 1 - v * 0.1;
      const gx = x0 + (x1 - x0) * u, gy = y0 + (y1 - y0) * v, gr = 0.35 + azarDe(c, 140 + k) * 0.5;
      if (Math.hypot(gx - c.nx, gy - c.ny) < c.nr * 1.5) continue;
      grano.moveTo(gx + gr, gy); grano.arc(gx, gy, gr, 0, Math.PI * 2);
      if (f > 1 && k % 6 === 3) { gotas.moveTo(gx + gr * 3, gy); gotas.arc(gx, gy, gr * 3, 0, Math.PI * 2); }
    }
  }
  ctx.strokeStyle = `rgba(250, 247, 252, ${f > 1 ? 0.22 : 0.3})`; ctx.lineWidth = 0.8; ctx.stroke(cordones);
  ctx.fillStyle = `rgba(78, 62, 96, ${0.34 * f})`; ctx.fill(grano);
  if (f > 1) { ctx.fillStyle = "rgba(255, 250, 255, .2)"; ctx.fill(gotas); ctx.strokeStyle = "rgba(78, 62, 96, .3)"; ctx.lineWidth = 0.5; ctx.stroke(gotas); }
}
const TONOS_ARO = 6;
function nucleosMorada(ctx, s, vis, cerca, f) {
  const oscuros = new Path2D(), claros = new Path2D(), n = cerca ? 130 : 16, pasos = cerca ? 52 : 20;
  const aro = Array.from({ length: TONOS_ARO + 1 }, () => new Path2D()), brillo = Array.from({ length: TONOS_ARO + 1 }, () => new Path2D());
  for (const c of vis) {
    const rx = c.nr * 1.12, ry = c.nr, F = Array.from({ length: 7 }, (_, k) => azarDe(c, 510 + k) * Math.PI * 2), nota = azarDe(c, 530) * 0.5;
    for (let k = 0; k < n; k++) {                      // granitos: tantos claros como oscuros, así el color de su lugar casi no cambia
      const a = azarDe(c, 210 + k) * Math.PI * 2, d = Math.sqrt(azarDe(c, 310 + k)) * 0.92, gr = cerca ? 0.3 + azarDe(c, 410 + k) * 0.42 : 0.9 + azarDe(c, 410 + k) * 0.7;
      const gx = c.nx + Math.cos(a) * d * rx, gy = c.ny + Math.sin(a) * d * ry, l = k % 2 ? claros : oscuros;
      l.moveTo(gx + gr, gy); l.ellipse(gx, gy, gr * (k % 3 ? 1 : 1.9), gr, a, 0, Math.PI * 2);
    }
    // aro: una sola línea que tiembla, se desvanece y vuelve, con ondas distintas en cada núcleo
    const linea = (l, m, fase, baja) => {
      let antes = 0, px = 0, py = 0;
      for (let k = 0; k <= pasos; k++) {
        const a = k / pasos * Math.PI * 2, q = m * (1 + 0.035 * Math.sin(2 * a + F[3]) + 0.024 * Math.sin(5 * a + F[4]) + 0.014 * Math.sin(9 * a + F[5]));
        const x = c.nx + Math.cos(a) * rx * q, y = c.ny + Math.sin(a) * ry * q;
        const v = 0.2 + nota - baja + 0.42 * Math.sin(a + F[0] + fase) + 0.3 * Math.sin(2 * a + F[1]) + 0.16 * Math.sin(5 * a + F[2]), t = Math.round(Math.max(0, Math.min(1, v)) * TONOS_ARO);
        if (k && t) { if (t !== antes) l[t].moveTo(px, py); l[t].lineTo(x, y); }
        antes = k ? t : 0; px = x; py = y;
      }
    };
    linea(aro, 1, 0, 0);
    linea(brillo, 1.09, 0.5, 0.1);
  }
  const capa = ctx.lineCap; ctx.lineCap = "butt"; ctx.lineWidth = Math.max(0.75, 0.7 / s);
  for (let t = 1; t <= TONOS_ARO; t++) {
    ctx.strokeStyle = `rgba(252, 248, 254, ${(0.36 * t / TONOS_ARO).toFixed(3)})`; ctx.stroke(brillo[t]);
    ctx.strokeStyle = `rgba(74, 54, 94, ${((cerca ? 0.4 : 0.28) * f * t / TONOS_ARO).toFixed(3)})`; ctx.stroke(aro[t]);
  }
  ctx.lineCap = capa;
  ctx.fillStyle = `rgba(92, 38, 122, ${(cerca ? 0.27 : 0.2) * f})`; ctx.fill(oscuros);
  ctx.fillStyle = `rgba(250, 232, 255, ${(cerca ? 0.34 : 0.24) * f})`; ctx.fill(claros);
}
// morada, arriba: granitos del citoplasma que pasa por encima de la vacuola
function granosMorada(ctx, s, m, o) {
  if (o.fov > 2000) return;
  const g = new Path2D(), n = o.fov > 1000 ? 8 : 30;
  for (const c of m.celulas) {
    if (Math.abs(c.wx + o.dx) > o.lim || Math.abs(c.wy + o.dy) > o.lim) continue;
    const [a, b, d] = c.pts;
    for (let k = 0; k < n; k++) {
      const x = a[0] + 8 + (b[0] - a[0] - 16) * azarDe(c, 800 + k), y = a[1] + 8 + (d[1] - b[1] - 16) * azarDe(c, 840 + k), r = (o.fov > 1000 ? 1 : 0.5) + azarDe(c, 880 + k) * 0.6;
      g.moveTo(x + r, y); g.arc(x, y, r, 0, Math.PI * 2);
    }
  }
  ctx.save(); ctx.rotate(m.giro); ctx.fillStyle = "rgba(78, 62, 96, .4)"; ctx.fill(g); ctx.restore();
}

// realista: colores de una foto con lugol (pared ámbar, citoplasma amarillo), sin contorno de dibujo, núcleo difuso
function nucleoSuave(ctx, x, y, rx, ry, giro, color, alfa, s) {
  if (rx * s < 2.2) { ctx.globalAlpha = alfa * 0.8; ctx.fillStyle = `rgb(${color})`; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, giro, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1; return; }
  ctx.save(); ctx.translate(x, y); ctx.rotate(giro); ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx * 1.25);
  g.addColorStop(0, `rgba(${color}, ${alfa})`); g.addColorStop(0.62, `rgba(${color}, ${alfa * 0.8})`); g.addColorStop(1, `rgba(${color}, 0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx * 1.25, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
// textura real dentro de las células: el detalle de una foto (oscuro y claro con transparencia, texturas.js) sobre el
// color de cada célula. Cada
// célula cae en una de 5 variantes (giro, escala, corrimiento e intensidad distintos; atada a la célula: igual en
// baldosas vecinas) y cada variante se pinta de un trazo: 5 rellenos por baldosa, no uno por célula. Con poco aumento el
// detalle de la foto no se resolvería (sería menor que un píxel): no se deja bajar de ~¼ px por texel.
const VARIANTES = 5;
function frac(v) { return v - Math.floor(v); }
// A1 (realista): cada célula tiene una altura z; el tejido no es plano (ondula suave) y cada célula se sale un poco.
// Se reparten en 3 planos: 0 (el de la laminilla), 1 (arriba) y 2 (abajo). campo.js enfoca un plano y desenfoca los otros.
// Qué va en cada plano lo decide cada laminilla (capaDe y capas en MUESTRAS); los planos que existen y su altura, su
// módulo de datos (laminillas/<id>.js).
export const PLANOS = 3;
export function planoDe(c) {
  if (c.plano !== undefined) return c.plano;
  const x = c.wx ?? c.x ?? 0, y = c.wy ?? c.y ?? 0;
  const onda = Math.sin(x / 700 + 1.3) * Math.cos(y / 560 - 0.4) + 0.5 * Math.sin((x + y) / 330);
  const z = 0.55 * onda / 1.5 + 0.45 * (2 * frac(Math.sin(x * 12.9898 + y * 78.233 + 9 * 37.719) * 43758.5453) - 1);
  return (c.plano = z > 0.36 ? 1 : z < -0.36 ? 2 : 0);
}
function azarDe(c, k) { return frac(Math.sin(c.wx * 12.9898 + c.wy * 78.233 + k * 37.719) * 43758.5453); }
function lotes(s) { return s > 0.12 && Array.from({ length: VARIANTES }, () => new Path2D()); }
function aLote(l, c, camino) { if (l) l[Math.floor(azarDe(c, 1) * VARIANTES)].addPath(camino); }
function texturaLotes(ctx, s, id, l, alfa) {
  const p = l && patron(ctx, id);
  if (!p) return;
  const t = textura(id), base = Math.max(t.um, 0.25 / s), a0 = ctx.globalAlpha;   // dentro del pliegue se pinta con transparencia
  ctx.fillStyle = p;
  l.forEach((camino, k) => {
    p.setTransform(new DOMMatrix().translateSelf(k * 41.3, k * 17.9).rotateSelf(k * 72 + 23).scaleSelf(base * (0.8 + 0.11 * ((k * 3) % 5))));
    ctx.globalAlpha = a0 * alfa * (0.7 + 0.1 * ((k * 2) % 5));
    ctx.fill(camino);
  });
  ctx.globalAlpha = a0;
}
// núcleo real (recorte con orilla difusa): «frac» = parte del recorte que ocupa el núcleo; false si no está cargado
function nucleoFoto(ctx, s, id, x, y, largo, giro, frac, alfa) {
  const t = textura(id);
  if (!t || largo * s < 12) return false;                 // más chico no se distingue: el núcleo difuso de siempre
  const L = largo / frac, a0 = ctx.globalAlpha;
  ctx.globalAlpha = a0 * alfa;
  if (giro === null) ctx.drawImage(t.im, x - L / 2, y - L / 2, L, L);   // redondo: sin girar (más rápido)
  else { ctx.save(); ctx.translate(x, y); ctx.rotate(giro); ctx.drawImage(t.im, -L / 2, -L / 2, L, L); ctx.restore(); }
  ctx.globalAlpha = a0;
  return true;
}

function pintarCebollaR(ctx, s, vis) {
  ctx.lineJoin = "round";
  const w = Math.max(2.2, 0.8 / s), tex = s < 1 ? "cebolla-grano" : "cebolla-citoplasma";   // 10×: vetas de la foto a poco aumento
  const l = lotes(s);
  for (const c of vis) {
    const p = new Path2D();
    c.pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)));
    p.closePath();
    ctx.fillStyle = `hsl(${46 - c.tono * 5}, ${92}%, ${99 - c.tono * 23}%)`;   // lugol sobre luz blanca: de casi sin teñir a ámbar claro, según cuánto tomó cada célula
    ctx.fill(p);
    aLote(l, c, p);
  }
  texturaLotes(ctx, s, tex, l, 0.4);
  for (const [ancho, color] of [[w * 3.2, "rgba(186, 104, 31, .15)"], [w * 1.2, "rgba(179, 103, 31, .66)"]]) {   // pared: halo ancho y centro
    ctx.lineWidth = ancho; ctx.strokeStyle = color;
    ctx.beginPath();
    for (const c of vis) { c.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); }
    ctx.stroke();
  }
  const pp = s > 0.12 && patron(ctx, "cebolla-pared");
  if (pp) {                                      // pared con la textura real (puntitos y grosor desigual), atada a la muestra
    pp.setTransform(new DOMMatrix().scaleSelf(Math.max(textura("cebolla-pared").um, 0.25 / s)));
    const a0 = ctx.globalAlpha;
    ctx.globalAlpha = a0 * 0.6;
    ctx.lineWidth = w * 2.4; ctx.strokeStyle = pp; ctx.stroke();
    ctx.globalAlpha = a0;
  }
  for (const c of vis) {
    if (nucleoFoto(ctx, s, "cebolla-nucleo", c.nx, c.ny, c.nr * 2.2, null, 0.74, 0.92)) {
      if (s > 0.3) { ctx.fillStyle = "rgba(170, 100, 35, .3)"; for (const [gx, gy, gr] of c.gran) { ctx.beginPath(); ctx.arc(gx, gy, gr * 1.3, 0, Math.PI * 2); ctx.fill(); } }
      continue;
    }
    nucleoSuave(ctx, c.nx, c.ny, c.nr * 1.25, c.nr, 0, "160, 92, 26", 0.72, s);
    if (s > 0.3) {
      nucleoSuave(ctx, c.nx + c.nr * 0.25, c.ny - c.nr * 0.15, c.nr * 0.34, c.nr * 0.34, 0, "105, 50, 10", 0.7, s);
      ctx.fillStyle = "rgba(170, 100, 35, .3)";
      for (const [gx, gy, gr] of c.gran) { ctx.beginPath(); ctx.arc(gx, gy, gr * 1.3, 0, Math.PI * 2); ctx.fill(); }
    }
  }
}

// ---------------------------------------------------------------- mucosa de la mejilla (azul de metileno)
// Células escamosas planas de 50-80 µm, de contorno irregular (polígono suave), sueltas en grupitos o solas, que a
// veces se enciman; membrana delgada (sin pared celular) y núcleo pequeño, ovalado, azul oscuro. Algunos pliegues.
function crearMejilla(r) {
  const celulas = [];
  const grupos = 160;                 // muchos grupitos: siempre hay células cerca del centro del campo
  for (let g = 0; g < grupos; g++) {
    let gx, gy;
    do { gx = (r() * 2 - 1) * RX; gy = (r() * 2 - 1) * RY; } while (!dentro(gx, gy, 0.6));
    const n = 4 + Math.floor(r() * 30), radioG = 80 + r() * 260;
    for (let k = 0; k < n; k++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * radioG;
      const cx = gx + Math.cos(a) * d, cy = gy + Math.sin(a) * d;
      const R = 18 + r() * 28, lados = 9, giro = r() * Math.PI;
      const pts = Array.from({ length: lados }, (_, i) => {
        const t = giro + (i / lados) * Math.PI * 2, rr = R * (0.72 + r() * 0.42);
        return [cx + Math.cos(t) * rr * 1.08, cy + Math.sin(t) * rr * 0.9];
      });
      celulas.push({
        pts, wx: cx, wy: cy, nx: cx + (r() - 0.5) * R * 0.5, ny: cy + (r() - 0.5) * R * 0.5, nr: 4 + r() * 1.8, ng: r() * Math.PI,
        tono: r(), pliegue: r() < 0.35 ? [cx + (r() - 0.5) * R, cy + (r() - 0.5) * R, r() * Math.PI, R * (0.5 + r() * 0.5)] : null,
        gran: Array.from({ length: 6 }, () => [cx + (r() - 0.5) * R * 1.3, cy + (r() - 0.5) * R * 1.1, 0.5 + r() * 0.9]),
      });
    }
  }
  // bacterias de la boca: puntitos muy chicos sobre y entre las células (se distinguen solo con 40×)
  const bacterias = Array.from({ length: 2600 }, () => { let x, y; do { x = (r() * 2 - 1) * RX; y = (r() * 2 - 1) * RY; } while (!dentro(x, y, 0.6)); return [x, y]; });
  return { giro: 0, celulas, bacterias };
}
function curvaSuave(ctx, pts) {     // contorno suave por los puntos medios (sin esquinas); también en un Path2D
  const n = pts.length, m = (i) => [(pts[i % n][0] + pts[(i + 1) % n][0]) / 2, (pts[i % n][1] + pts[(i + 1) % n][1]) / 2];
  ctx.beginPath?.();
  ctx.moveTo(...m(0));
  for (let i = 1; i <= n; i++) ctx.quadraticCurveTo(pts[i % n][0], pts[i % n][1], ...m(i));
  ctx.closePath();
}
function pintarMejilla(ctx, s, vis, extra, lim, dx, dy) {
  ctx.lineJoin = "round";
  for (const c of vis) {
    curvaSuave(ctx, c.pts);
    ctx.fillStyle = `hsla(${206 + c.tono * 12}, ${55 + c.tono * 15}%, ${80 - c.tono * 8}%, .72)`;
    ctx.fill();
    ctx.strokeStyle = "rgba(40, 80, 150, .55)";           // membrana: delgada (no hay pared celular)
    ctx.lineWidth = Math.max(0.9, 0.5 / s);
    ctx.stroke();
    if (c.pliegue && s > 0.08) {
      const [px, py, a, L] = c.pliegue;
      ctx.beginPath();
      ctx.moveTo(px - Math.cos(a) * L / 2, py - Math.sin(a) * L / 2);
      ctx.quadraticCurveTo(px + Math.sin(a) * 4, py - Math.cos(a) * 4, px + Math.cos(a) * L / 2, py + Math.sin(a) * L / 2);
      ctx.strokeStyle = "rgba(40, 80, 150, .35)";
      ctx.stroke();
    }
  }
  for (const c of vis) {
    ctx.beginPath();
    ctx.ellipse(c.nx, c.ny, c.nr * 1.3, c.nr, c.ng, 0, Math.PI * 2);
    ctx.fillStyle = "#24427e";
    ctx.fill();
    if (s > 0.3) {
      ctx.fillStyle = "rgba(36, 66, 126, .35)";
      for (const [gx, gy, gr] of c.gran) { ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill(); }
    }
  }
  if (s > 0.3) {
    ctx.fillStyle = "rgba(25, 45, 100, .7)";
    for (const [x, y] of extra.bacterias) {
      if (Math.abs(x + dx) < lim && Math.abs(y + dy) < lim) { ctx.beginPath(); ctx.arc(x, y, 0.7, 0, Math.PI * 2); ctx.fill(); }
    }
  }
  if (lim < 520) detalleMejilla(ctx, s, vis);         // solo con 40×, en cualquier calidad
}
// 40×: en la foto real la célula no es lisa: citoplasma granuloso (más denso junto al núcleo), orillas dobladas que se
// ven más oscuras, y el núcleo con su membrana y un halo claro alrededor
function detalleMejilla(ctx, s, vis) {
  const grano = new Path2D(), dobleces = new Path2D(), halo = new Path2D(), nuc = new Path2D(), crom = new Path2D();
  for (const c of vis) {
    const n = c.pts.length, R = Math.hypot(c.pts[0][0] - c.wx, c.pts[0][1] - c.wy);
    for (let k = 0; k < 40; k++) {
      const a = azarDe(c, 20 + k) * Math.PI * 2, d = Math.pow(azarDe(c, 70 + k), 0.8) * R * 0.78, gx = (k < 14 ? c.nx : c.wx) + Math.cos(a) * d * (k < 14 ? 0.45 : 1), gy = (k < 14 ? c.ny : c.wy) + Math.sin(a) * d * (k < 14 ? 0.45 : 0.85), gr = 0.35 + azarDe(c, 120 + k) * 0.6;
      grano.moveTo(gx + gr, gy); grano.arc(gx, gy, gr, 0, Math.PI * 2);
    }
    const i0 = Math.floor(azarDe(c, 5) * n);         // orilla doblada: un tramo del contorno, repetido hacia adentro
    for (const adentro of [0.1, 0.2]) {
      for (let k = 0; k <= 3; k++) { const [px, py] = c.pts[(i0 + k) % n], x = px + (c.wx - px) * adentro, y = py + (c.wy - py) * adentro; if (k) dobleces.lineTo(x, y); else dobleces.moveTo(x, y); }
    }
    halo.moveTo(c.nx + c.nr * 1.9, c.ny); halo.ellipse(c.nx, c.ny, c.nr * 1.9, c.nr * 1.55, c.ng, 0, Math.PI * 2);
    nuc.moveTo(c.nx + c.nr * 1.3 * Math.cos(c.ng), c.ny + c.nr * 1.3 * Math.sin(c.ng)); nuc.ellipse(c.nx, c.ny, c.nr * 1.3, c.nr, c.ng, 0, Math.PI * 2);
    for (let k = 0; k < 5; k++) { const a = azarDe(c, 200 + k) * Math.PI * 2, d = azarDe(c, 210 + k) * c.nr * 0.7, gx = c.nx + Math.cos(a) * d, gy = c.ny + Math.sin(a) * d; crom.moveTo(gx + 0.6, gy); crom.arc(gx, gy, 0.6, 0, Math.PI * 2); }
  }
  ctx.fillStyle = "rgba(210, 228, 250, .28)"; ctx.fill(halo);
  ctx.fillStyle = "rgba(36, 66, 126, .3)"; ctx.fill(grano);
  ctx.lineJoin = "round"; ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(40, 80, 150, .3)"; ctx.lineWidth = 1.6; ctx.stroke(dobleces);
  ctx.strokeStyle = "rgba(14, 30, 78, .9)"; ctx.lineWidth = 0.7; ctx.stroke(nuc);
  ctx.fillStyle = "rgba(10, 22, 60, .8)"; ctx.fill(crom);
}

// realista: azul de metileno de foto: célula azul pálido translúcida (se oscurece donde se enciman), núcleo azul intenso
function pintarMejillaR(ctx, s, vis, extra, lim, dx, dy) {
  ctx.lineJoin = "round";
  const l = lotes(s);
  for (const c of vis) {
    const p = new Path2D();
    curvaSuave(p, c.pts);
    ctx.fillStyle = `hsla(${206 + c.tono * 8}, ${58 + c.tono * 16}%, ${75 - c.tono * 10}%, ${0.5 + c.tono * 0.22})`;   // azul de metileno (foto: #a4c5e0)
    ctx.globalCompositeOperation = "multiply";        // A5: donde se enciman dos células la tinción se suma
    ctx.fill(p);
    ctx.globalCompositeOperation = "source-over";
    aLote(l, c, p);
    ctx.lineWidth = Math.max(2.4, 1.6 / s); ctx.strokeStyle = "rgba(70, 120, 195, .13)"; ctx.stroke(p);
    ctx.lineWidth = Math.max(0.8, 0.45 / s); ctx.strokeStyle = "rgba(55, 105, 185, .38)"; ctx.stroke(p);
    if (c.pliegue && s > 0.08) {
      const [px, py, a, L] = c.pliegue;
      ctx.beginPath();
      ctx.moveTo(px - Math.cos(a) * L / 2, py - Math.sin(a) * L / 2);
      ctx.quadraticCurveTo(px + Math.sin(a) * 4, py - Math.cos(a) * 4, px + Math.cos(a) * L / 2, py + Math.sin(a) * L / 2);
      ctx.lineWidth = Math.max(1.6, 1 / s); ctx.strokeStyle = "rgba(55, 105, 185, .22)"; ctx.stroke();
    }
  }
  texturaLotes(ctx, s, "mejilla-citoplasma", l, 1);
  for (const c of vis) {
    // núcleo de la foto: su eje largo (vertical en el recorte) va a lo largo del óvalo
    if (!nucleoFoto(ctx, s, "mejilla-nucleo", c.nx, c.ny, c.nr * 3.1, c.ng + Math.PI / 2, 0.8, 0.95))
      nucleoSuave(ctx, c.nx, c.ny, c.nr * 1.3, c.nr, c.ng, "31, 98, 205", 0.88, s);   // foto: #1f6fd7
    if (s > 0.3) {
      ctx.fillStyle = "rgba(40, 90, 180, .25)";
      for (const [gx, gy, gr] of c.gran) { ctx.beginPath(); ctx.arc(gx, gy, gr * 1.2, 0, Math.PI * 2); ctx.fill(); }
    }
  }
  if (s > 0.3) {
    ctx.fillStyle = "rgba(30, 75, 165, .5)";
    for (const [x, y] of extra.bacterias) {
      if (Math.abs(x + dx) < lim && Math.abs(y + dy) < lim) { ctx.beginPath(); ctx.arc(x, y, 0.8, 0, Math.PI * 2); ctx.fill(); }
    }
  }
}

// ---------------------------------------------------------------- epidermis de hoja, envés (sin tinción)
// Malla de vértices con temblor (~48 µm): cada celda es una célula; sus paredes se dibujan onduladas (rompecabezas).
// En algunos vértices hay un estoma: dos células oclusivas en forma de frijol alrededor de un poro (ostiolo) y con
// cloroplastos (las demás células de la epidermis casi no tienen).
function crearHoja(r) {
  const P = 48, GIRO = (-23 * Math.PI) / 180;
  const nx = Math.ceil((RX * 2.6) / P), ny = Math.ceil((RY * 2.6) / P);
  const v = [];
  for (let j = 0; j <= ny; j++) {
    v.push([]);
    for (let i = 0; i <= nx; i++) v[j].push([-RX * 1.3 + i * P + (r() - 0.5) * P * 0.5, -RY * 1.3 + j * P + (r() - 0.5) * P * 0.5]);
  }
  const celulas = [], estomas = [];
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      const q = [v[j][i], v[j][i + 1], v[j + 1][i + 1], v[j + 1][i]];
      const ids = [j * (nx + 1) + i, j * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i];
      const cx = (q[0][0] + q[2][0]) / 2, cy = (q[0][1] + q[2][1]) / 2;
      if (!dentro(cx, cy, 2.1)) continue;
      const [wx, wy] = girado(cx, cy, GIRO);
      // cada pared con su propia onda (2-3 lóbulos), definida por sus dos vértices: idéntica desde las dos células vecinas
      const ondas = [0, 1, 2, 3].map((k) => {
        const a = Math.min(ids[k], ids[(k + 1) % 4]), b = Math.max(ids[k], ids[(k + 1) % 4]), sem = (a * 7349 + b * 9157) % 997;
        return { n: 2 + (sem % 2), a: 4 + (sem % 5), adelante: ids[k] < ids[(k + 1) % 4] };
      });
      celulas.push({ q, wx, wy, ondas, tono: r() });
      if (r() < 0.11) {
        const [ex, ey] = q[2];
        const [ewx, ewy] = girado(ex, ey, GIRO);
        estomas.push({ x: ex, y: ey, wx: ewx, wy: ewy, ang: r() * Math.PI, abierto: 0.25 + r() * 0.75, clo: Array.from({ length: 10 }, () => [r(), r()]) });
      }
    }
  }
  return { giro: GIRO, celulas, estomas };
}
function pared(ctx, a, b, onda, ondulada, pasos = 10) {
  if (!ondulada) { ctx.lineTo(b[0], b[1]); return; }
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  const sg = onda.adelante ? 1 : -1, nxp = (-dy / L) * sg, nyp = (dx / L) * sg;   // normal y parámetro en el sentido canónico de la pared
  for (let k = 1; k <= pasos; k++) {
    const t = k / pasos, tc = onda.adelante ? t : 1 - t, o = Math.sin(tc * Math.PI * onda.n) * onda.a;
    ctx.lineTo(a[0] + dx * t + nxp * o, a[1] + dy * t + nyp * o);
  }
}
function pintarHoja(ctx, s, vis, extra, lim, dx, dy) {
  const ondulada = s > 0.12;               // con 4× las ondas no se distinguen: paredes rectas (más rápido)
  ctx.lineJoin = "round";
  ctx.lineWidth = Math.max(1.6, 0.6 / s);
  ctx.strokeStyle = "rgba(92, 112, 72, .85)";
  for (const c of vis) {
    ctx.beginPath();
    ctx.moveTo(c.q[0][0], c.q[0][1]);
    for (let k = 0; k < 4; k++) pared(ctx, c.q[k], c.q[(k + 1) % 4], c.ondas[k], ondulada);
    ctx.closePath();
    ctx.fillStyle = `hsl(${78 + c.tono * 14}, ${22 + c.tono * 10}%, ${86 - c.tono * 5}%)`;
    ctx.fill();
    ctx.stroke();
  }
  const ver = extra.estomas.filter((e) => Math.abs(e.wx + dx) < lim && Math.abs(e.wy + dy) < lim);
  for (const e of ver) {                   // dos células oclusivas (frijoles) y el poro entre ellas
    ctx.save();
    ctx.translate(e.x, e.y);
    ctx.rotate(e.ang);
    const L = 15, A = 11, poro = 1.2 + 3.2 * e.abierto;
    for (const lado of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(0, lado * (A / 2 + poro / 2) * 0.9, L, A / 2 + 1.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = "hsl(98, 38%, 62%)";
      ctx.fill();
      ctx.strokeStyle = "rgba(60, 90, 45, .95)";
      ctx.lineWidth = Math.max(1.4, 0.6 / s);
      ctx.stroke();
      if (s > 0.3) {                       // cloroplastos
        ctx.fillStyle = "hsl(110, 45%, 38%)";
        for (const [u, w] of e.clo) {
          ctx.beginPath();
          ctx.arc((u - 0.5) * L * 1.3, lado * (A / 2 + poro / 2) * 0.9 + (w - 0.5) * A * 0.6, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.beginPath();                       // ostiolo (poro)
    ctx.ellipse(0, 0, L * 0.62, poro / 2, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(40, 52, 30, .85)";
    ctx.fill();
    ctx.restore();
  }
  return ver.length;
}

// realista: sin teñir, gris verdoso pálido con paredes suaves; las células oclusivas sí son verdes (cloroplastos)
function pintarHojaR(ctx, s, vis, extra, lim, dx, dy) {
  const ondulada = s > 0.12, pasos = s < 0.5 ? 6 : 10;      // un trazo por célula (un camino gigante es mucho más lento)
  ctx.lineJoin = "round";
  ctx.lineWidth = Math.max(1.5, 0.65 / s);
  ctx.strokeStyle = "rgba(74, 96, 90, .55)";                // foto: #526560
  const l = lotes(s), conTex = l && patron(ctx, "hoja-citoplasma"), caminos = [];
  for (const c of vis) {
    const p = new Path2D();
    p.moveTo(c.q[0][0], c.q[0][1]);
    for (let k = 0; k < 4; k++) pared(p, c.q[k], c.q[(k + 1) % 4], c.ondas[k], ondulada, pasos);
    p.closePath();
    ctx.fillStyle = `hsl(${135 + c.tono * 40}, ${9 + c.tono * 7}%, ${84 - c.tono * 7}%)`;   // sin teñir, gris verdoso frío (foto: #bac9c9 → #93a09f)
    ctx.fill(p);
    if (conTex) { aLote(l, c, p); caminos.push(p); } else ctx.stroke(p);
  }
  if (conTex) {                                              // textura y luego las paredes encima, una por célula
    texturaLotes(ctx, s, "hoja-citoplasma", l, 0.9);
    for (const p of caminos) ctx.stroke(p);
  }
  const ver = extra.estomas.filter((e) => Math.abs(e.wx + dx) < lim && Math.abs(e.wy + dy) < lim);
  for (const e of ver) {
    ctx.save();
    ctx.translate(e.x, e.y);
    ctx.rotate(e.ang);
    const L = 15, A = 11, poro = 1.2 + 3.2 * e.abierto;
    for (const lado of [-1, 1]) {
      const cy = lado * (A / 2 + poro / 2) * 0.9;
      ctx.beginPath();
      ctx.ellipse(0, cy, L, A / 2 + 1.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = "hsl(96, 30%, 66%)";
      ctx.fill();
      ctx.lineWidth = Math.max(2.4, 1.2 / s); ctx.strokeStyle = "rgba(62, 92, 52, .35)"; ctx.stroke();
      if (s > 0.3) for (const [u, v] of e.clo) nucleoSuave(ctx, (u - 0.5) * L * 1.3, cy + (v - 0.5) * A * 0.6, 1.7, 1.5, 0, "62, 105, 45", 0.75, s);
    }
    nucleoSuave(ctx, 0, 0, L * 0.62, Math.max(0.8, poro / 2), 0, "48, 60, 40", 0.8, s);
    ctx.restore();
  }
  return ver.length;
}

// ---------------------------------------------------------------- corte transversal de raíz de jitomate (azul de toluidina)
// Misma forma general que la foto (fotos/raiz): un disco de ~355 µm; de afuera hacia adentro: epidermis (una capa
// delgada), corteza (5 anillos de células grandes y redondeadas), endodermis (un anillo de células apretadas) y el
// cilindro vascular, corrido a la derecha, con células chicas y los vasos del xilema (dos grandes a los lados, uno
// arriba y varios chicos en medio). Coordenadas de la foto (µm desde su centro), negadas: la foto ya está invertida.
const RAIZ = {
  C: [10.5, 18.2], R: 177,                       // centro y radio del corte
  S: [29, 21], RS: 84,                           // cilindro vascular (estela)
  vasos: [[-21.7, 21.7, 21.5], [83.3, 21.7, 21.5], [25.5, -7, 19], [21, 32, 6.5], [38.5, 30.5, 6], [53, 34, 6.5], [39, 45, 5.5],
    [57, 45, 5], [20, 45, 5]],
  floema: [31, 73.5, 20],                        // célula grande granulosa abajo del centro (en la foto)
};
function crearRaiz(r) {
  const { C, R, S, RS } = RAIZ, celulas = [];
  const orillaR = (a) => R * (1 + 0.035 * Math.sin(a * 3 + 0.8) + 0.025 * Math.sin(a * 7 + 2.1));
  // punto a una «profundidad» t (0 = borde de la estela, 1 = borde del corte) en la dirección a
  const anillo = (a, t) => {
    const dx = Math.cos(a), dy = Math.sin(a);
    const ix = S[0] + dx * RS, iy = S[1] + dy * RS, ox = C[0] + dx * orillaR(a), oy = C[1] + dy * orillaR(a);
    return [ix + (ox - ix) * t, iy + (oy - iy) * t];
  };
  const agregar = (pts, tipo, tono) => {
    const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
    celulas.push({ tipo, plano: 0, pts: pts.map(([x, y]) => [-x, -y]), wx: -cx, wy: -cy, tono });
  };
  // anillos de la corteza (de adentro hacia afuera), la endodermis y la epidermis: [t0, t1, ancho de célula µm, tipo]
  const bandas = [[0, 0.07, 13, "endodermis"], [0.07, 0.22, 24, "corteza"], [0.22, 0.38, 30, "corteza"], [0.38, 0.55, 34, "corteza"],
    [0.55, 0.72, 36, "corteza"], [0.72, 0.92, 38, "corteza"], [0.92, 1, 12, "epidermis"]];
  for (const [t0, t1, ancho, tipo] of bandas) {
    const rm = RS + (R - RS) * (t0 + t1) / 2, n = Math.max(8, Math.round((2 * Math.PI * rm) / ancho)), a0 = r() * Math.PI * 2;
    const cortes = Array.from({ length: n }, (_, k) => a0 + ((k + 0.5 * (r() - 0.5)) / n) * Math.PI * 2);
    for (let k = 0; k < n; k++) {
      const aA = cortes[k], aB = k + 1 < n ? cortes[k + 1] : cortes[0] + Math.PI * 2;
      const tA = t0 + (r() - 0.5) * 0.02 * (tipo === "corteza"), tB = t1 + (r() - 0.5) * 0.03 * (tipo === "corteza");
      const am = (aA + aB) / 2;
      agregar([anillo(aA, tA), anillo(am, tA - 0.004), anillo(aB, tA), anillo(aB, (tA + tB) / 2), anillo(aB, tB), anillo(am, tB + 0.004),
        anillo(aA, tB), anillo(aA, (tA + tB) / 2)], tipo, r());
    }
  }
  // estela: células chicas en anillos alrededor de su centro, sin encimarse con los vasos
  const libre = (x, y, m) => RAIZ.vasos.concat([RAIZ.floema]).every(([vx, vy, vr]) => Math.hypot(x - vx, y - vy) > vr + m);
  for (let rr = 6; rr < RS - 4; rr += 8.5) {
    const n = Math.max(4, Math.round((2 * Math.PI * rr) / 9)), a0 = r() * Math.PI * 2;
    for (let k = 0; k < n; k++) {
      const a = a0 + (k / n) * Math.PI * 2, x = S[0] + Math.cos(a) * rr, y = S[1] + Math.sin(a) * rr;
      if (!libre(x, y, 4.5)) continue;
      const da = Math.PI / n, r0 = rr - 4.2, r1 = rr + 4.2;
      const p = (aa, ra) => [S[0] + Math.cos(aa) * ra, S[1] + Math.sin(aa) * ra];
      agregar([p(a - da, r0), p(a, r0), p(a + da, r0), p(a + da, rr), p(a + da, r1), p(a, r1), p(a - da, r1), p(a - da, rr)], "estela", r());
    }
  }
  for (const [x, y, rv] of RAIZ.vasos) celulas.push({ tipo: "vaso", x: -x, y: -y, rv, wx: -x, wy: -y, plano: 0, tono: r() });
  const [fx, fy, fr] = RAIZ.floema;
  celulas.push({ tipo: "floema", x: -fx, y: -fy, rv: fr, wx: -fx, wy: -fy, plano: 0, tono: r(), granos: Array.from({ length: 60 }, () => [r(), r()]) });
  return { giro: 0, celulas };
}
// contorno redondeado de una célula: hacia su centro (deja la pared entre vecinas)
function celulaRaiz(p, c, encoge) {
  const pts = c.pts.map(([x, y]) => [c.wx + (x - c.wx) * encoge, c.wy + (y - c.wy) * encoge]);
  curvaSuave(p, pts);
  return p;
}
function tejidoRaiz(ctx, fill) {          // el corte entero (fondo de las paredes)
  const { C, R } = RAIZ;
  ctx.beginPath();
  for (let k = 0; k <= 96; k++) {
    const a = (k / 96) * Math.PI * 2, rr = R * (1 + 0.035 * Math.sin(a * 3 + 0.8) + 0.025 * Math.sin(a * 7 + 2.1)) + 1.5;
    ctx.lineTo(-(C[0] + Math.cos(a) * rr), -(C[1] + Math.sin(a) * rr));
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}
const COLOR_RAIZ = {        // dibujo: colores de libro (cada tejido distinto); realista: tonos de la foto (toluidina)
  dibujo: { pared: "#3d4f8c", corteza: [190, 62, 84], endodermis: [205, 55, 70], epidermis: [176, 55, 76], estela: [196, 45, 80],
    vaso: "#fbfdff", floema: [200, 40, 72] },
  realista: { pared: "#1c2462", corteza: [184, 68, 70], endodermis: [188, 60, 62], epidermis: [182, 62, 66], estela: [186, 55, 66],
    vaso: "#f2fdff", floema: [180, 40, 62] },
};
function pintarRaizCon(ctx, s, vis, estilo) {
  if (!vis.length) return 0;                             // planos 1 y 2 (vacíos en la raíz): nada, ni el fondo del corte
  const K = COLOR_RAIZ[estilo], real = estilo === "realista";
  ctx.save();
  tejidoRaiz(ctx, K.pared);
  const encoge = real ? (s < 0.3 ? 0.93 : 0.91) : (s < 0.3 ? 0.9 : 0.86);   // realista: paredes más finas, como en la foto
  for (const c of vis) {
    if (c.tipo === "vaso" || c.tipo === "floema") continue;
    const [h, sa, l] = K[c.tipo], d = (c.tono - 0.5) * (real ? 10 : 6);
    ctx.fillStyle = `hsl(${h + d * 0.6}, ${sa}%, ${l + d}%)`;
    ctx.fill(celulaRaiz(new Path2D(), c, encoge));
  }
  for (const c of vis) {
    if (c.tipo !== "vaso" && c.tipo !== "floema") continue;
    ctx.beginPath(); ctx.arc(c.x, c.y, c.rv + 1.6, 0, Math.PI * 2); ctx.fillStyle = K.pared; ctx.fill();   // pared gruesa (lignina)
    if (c.tipo === "vaso") {
      const g = ctx.createRadialGradient(c.x - c.rv * 0.2, c.y - c.rv * 0.25, 0, c.x, c.y, c.rv);
      g.addColorStop(0, K.vaso); g.addColorStop(0.8, real ? "#d8f6fa" : "#eef7fb"); g.addColorStop(1, real ? "#7fd8e2" : "#cfe6f0");
      ctx.beginPath(); ctx.arc(c.x, c.y, c.rv, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
    } else {
      const [h, sa, l] = K.floema;
      ctx.beginPath(); ctx.arc(c.x, c.y, c.rv, 0, Math.PI * 2); ctx.fillStyle = `hsl(${h}, ${sa}%, ${l}%)`; ctx.fill();
      if (s > 0.3) {                                      // contenido granuloso
        ctx.fillStyle = real ? "rgba(30, 70, 70, .35)" : "rgba(40, 70, 110, .35)";
        for (const [u, v] of c.granos) { const a = u * Math.PI * 2, rr = Math.sqrt(v) * c.rv * 0.9; ctx.fillRect(c.x + Math.cos(a) * rr, c.y + Math.sin(a) * rr, 1.6, 1.6); }
      }
    }
  }
  if (!real && s > 0.25) {                               // dibujo: la endodermis marcada con su banda (Caspary)
    ctx.strokeStyle = "rgba(180, 60, 70, .7)"; ctx.lineWidth = Math.max(1.5, 0.8 / s);
    ctx.beginPath(); ctx.arc(-RAIZ.S[0], -RAIZ.S[1], RAIZ.RS + 6.5, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
  return vis.length;
}
function pintarRaiz(ctx, s, vis) { return pintarRaizCon(ctx, s, vis, "dibujo"); }
function pintarRaizR(ctx, s, vis) { return pintarRaizCon(ctx, s, vis, "realista"); }

// ---------------------------------------------------------------- diatomeas de río (frústulas limpias, sin tinción)
// Algas de una célula con una «caja» de vidrio (sílice) de dos mitades. Formas del río Menne (la foto): naviculoides
// (lanzadera con rafe al centro), cimbeloides (media luna), nitzschias (agujas), gonfonemas (maza) y céntricas (discos).
// Repartidas en el mismo cuadro que la foto (~580 µm), con un cúmulo de restos y frústulas arriba, como en la foto
// (coordenadas negadas respecto a la foto: la foto ya está invertida). Los restos van como «células» del plano 0.
const DIAT_LADO = 290;                          // µm: medio lado del cuadro
function crearDiatomeas(r) {
  const celulas = [];
  const tipos = [["navicula", 0.38], ["cymbella", 0.18], ["nitzschia", 0.18], ["gomphonema", 0.12], ["centrica", 0.14]];
  const elegir = () => { let u = r(); for (const [t, p] of tipos) { if ((u -= p) < 0) return t; } return "navicula"; };
  const poner = (x, y) => {
    const tipo = elegir(), L = tipo === "nitzschia" ? 35 + r() * 45 : tipo === "centrica" ? 9 + r() * 14 : 18 + r() * 30;
    const A = tipo === "nitzschia" ? 3.5 + r() * 2 : tipo === "centrica" ? L : L * (0.22 + r() * 0.12);
    celulas.push({ tipo, x, y, wx: x, wy: y, L, A, giro: r() * Math.PI, estria: 0.8 + r() * 0.5, tono: r(), plano: r() < 0.25 ? 1 + Math.floor(r() * 2) : 0 });
  };
  for (let k = 0; k < 34; k++) poner((r() * 2 - 1) * DIAT_LADO * 0.92, (r() * 2 - 1) * DIAT_LADO * 0.92);
  for (let k = 0; k < 9; k++) poner(10 + (r() - 0.5) * 120, 200 + (r() - 0.5) * 90);        // el cúmulo (como en la foto)
  for (let k = 0; k < 160; k++) {                // restos: arena fina y trozos de frústulas
    const cum = r() < 0.45, x = cum ? 10 + (r() - 0.5) * 150 : (r() * 2 - 1) * DIAT_LADO, y = cum ? 200 + (r() - 0.5) * 110 : (r() * 2 - 1) * DIAT_LADO;
    const R = 0.8 + r() ** 2 * (cum ? 7 : 4), n = 5;
    celulas.push({ tipo: "resto", x, y, wx: x, wy: y, plano: 0, R, pts: Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, rr = R * (0.5 + r() * 0.7); return [Math.cos(a) * rr, Math.sin(a) * rr]; }) });
  }
  return { giro: 0, celulas };
}
// contorno de la frústula en su marco (largo en x): lanzadera, media luna, aguja o maza
function contornoDiatomea(p, c) {
  const { L, A, tipo } = c, n = 28;
  if (tipo === "centrica") { p.arc(0, 0, L / 2, 0, Math.PI * 2); return; }
  for (let k = 0; k <= n * 2; k++) {
    const lado = k <= n ? 1 : -1, t = k <= n ? k / n : (k - n) / n, u = lado > 0 ? -1 + 2 * t : 1 - 2 * t;   // u: −1 … 1 a lo largo
    let ancho = Math.pow(Math.max(0, 1 - u * u), tipo === "nitzschia" ? 0.35 : 0.6) * A / 2;
    if (tipo === "gomphonema") ancho *= 0.55 + 0.45 * (1 + u) / 2 + 0.25 * Math.max(0, u - 0.6);          // maza: una punta más ancha
    let y = lado * ancho;
    if (tipo === "cymbella") y = lado > 0 ? -ancho * 0.25 + (1 - u * u) * A * 0.18 : ancho * 1.1 + (1 - u * u) * A * 0.18 - A * 0.05;   // media luna: lomo curvo
    const x = (u * L) / 2;
    if (k === 0) p.moveTo(x, y); else p.lineTo(x, y);
  }
  p.closePath();
}
function pintarDiatomeasCon(ctx, s, vis, extra, estilo) {
  const real = estilo === "realista";
  ctx.save();
  for (const b of vis) {                                   // restos: motas grises (antes que las frústulas)
    if (b.tipo !== "resto" || b.R * 2 * s < 0.8) continue;
    ctx.beginPath(); b.pts.forEach(([x, y], i) => (i ? ctx.lineTo(b.x + x, b.y + y) : ctx.moveTo(b.x + x, b.y + y))); ctx.closePath();
    ctx.fillStyle = real ? "rgba(120, 120, 118, .45)" : "rgba(130, 115, 90, .5)"; ctx.fill();
  }
  for (const c of vis) {
    if (c.tipo === "resto") continue;
    ctx.save();
    ctx.translate(c.x, c.y); ctx.rotate(c.giro);
    const p = new Path2D(); contornoDiatomea(p, c);
    if (real) {                                            // vidrio: casi transparente, filo oscuro y otro claro adentro
      ctx.fillStyle = "rgba(225, 225, 222, .55)"; ctx.fill(p);
      ctx.lineWidth = Math.max(1.1, 0.55 / s); ctx.strokeStyle = "rgba(70, 70, 70, .85)"; ctx.stroke(p);
      if (s > 0.35) { ctx.save(); ctx.clip(p); ctx.lineWidth = Math.max(1, 0.9 / s); ctx.strokeStyle = "rgba(255, 255, 255, .7)"; ctx.stroke(p); ctx.restore(); }
    } else {                                               // dibujo: frústula dorada (como viva) con su contorno marcado
      ctx.fillStyle = `hsl(${42 + c.tono * 10}, 60%, ${78 - c.tono * 8}%)`; ctx.fill(p);
      ctx.lineWidth = Math.max(1.4, 0.7 / s); ctx.strokeStyle = "rgba(110, 80, 30, .95)"; ctx.stroke(p);
    }
    if (s > 0.5) {                                         // 40× y 100×: estrías y rafe
      ctx.save(); ctx.clip(p);
      ctx.strokeStyle = real ? "rgba(60, 60, 60, .35)" : "rgba(120, 85, 35, .55)";
      ctx.lineWidth = Math.max(0.8, 0.35 / s);
      ctx.beginPath();
      if (c.tipo === "centrica") for (let k = 0; k < 28; k++) { const a = (k / 28) * Math.PI * 2; ctx.moveTo(Math.cos(a) * c.L * 0.2, Math.sin(a) * c.L * 0.2); ctx.lineTo(Math.cos(a) * c.L / 2, Math.sin(a) * c.L / 2); }
      else for (let x = -c.L / 2; x <= c.L / 2; x += c.estria) { ctx.moveTo(x, -c.A); ctx.lineTo(x, c.A); }
      ctx.stroke();
      if (c.tipo !== "centrica" && c.tipo !== "nitzschia") {   // rafe: la ranura del centro, con su nódulo
        ctx.strokeStyle = real ? "rgba(50, 50, 50, .6)" : "rgba(100, 70, 25, .9)"; ctx.lineWidth = Math.max(1, 0.5 / s);
        ctx.beginPath(); ctx.moveTo(-c.L * 0.42, c.tipo === "cymbella" ? c.A * 0.12 : 0); ctx.lineTo(c.L * 0.42, c.tipo === "cymbella" ? c.A * 0.12 : 0); ctx.stroke();
        ctx.fillStyle = ctx.strokeStyle; ctx.beginPath(); ctx.arc(0, c.tipo === "cymbella" ? c.A * 0.12 : 0, Math.max(0.9, c.A * 0.1), 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
  }
  ctx.restore();
  return vis.length;
}
function pintarDiatomeas(ctx, s, vis, extra) { return pintarDiatomeasCon(ctx, s, vis, extra, "dibujo"); }
function pintarDiatomeasR(ctx, s, vis, extra) { return pintarDiatomeasCon(ctx, s, vis, extra, "realista"); }

// ---------------------------------------------------------------- cajón: datos de cada muestra
// muestras con foto real: la imagen se carga una vez; al llegar sube versionFotos (campo.js rehace sus baldosas)
export let versionFotos = 0;
// Foto de la laminilla para un campo de `fov` µm. Tres formas (todas a escala real, en µm por pixel del original):
//   { src, um, w, h }                 una imagen entera (raíz)
//   { niveles: [{ src, um, w, h }] }  la misma imagen en varios tamaños (diatomeas)
//   { mosaico, um, tapiz, clave }     mosaico multirresolución (kit/mosaico.js): se bajan solo los cuadros que caen en el
//                                     campo; `tapiz`: más allá de la orilla la foto sigue en espejo (el tejido continúa) y se
//                                     recorta con la orilla del trozo de muestra; `clave`: su crédito en fotos/creditos.json
//   { niveles, topes: { 450: [x, y], … }, entradas: { 450: [x, y], … }, ve: { 450: … } }   la misma foto en varios objetivos, con su tope y su entrada; donde no trae tope, no hay foto (diatomeas)
//   «centro»: [x, y], µm: qué punto de la foto queda bajo el campo con el carro en 0 (si falta, el de en medio); «tope» y «entrada» se cuentan desde ahí
//   { porFov: { 4500: …, 1800: …, 450: … } }   una foto distinta por objetivo (a 100×, si no trae la suya, la de 40×; null: no hay)
//                                     `ve`: lo que se lee en «Foto» si no se ve lo mismo que en el dibujo (si falta, vale el `ve` de la muestra)
// null a propósito: con ese objetivo no hay foto que llene el campo. Si el objetivo no está en la lista (100×), se usa la de 40×
export function fotoDe(m, fov) { const f = m?.foto; if (f?.topes) return f.topes[fov] ? { ...f, clave: `${f.clave}-${fov}`, tope: f.topes[fov], entrada: f.entradas[fov], ve: f.ve?.[fov] } : null; return f?.porFov ? (fov in f.porFov ? f.porFov[fov] : f.porFov[450]) || null : f || null; }
let pMosaico = null, avisoFoto = 0;
function llegoFoto() {                       // varios cuadros llegan casi juntos: un solo aviso por cuadro de pantalla
  if (avisoFoto) return;
  avisoFoto = requestAnimationFrame(() => { avisoFoto = 0; versionFotos++; document.dispatchEvent(new Event("foto-lista")); });
}
function cargarFoto(f) {
  if (!f) return;
  if (f.mosaico) {                                          // el módulo del mosaico se baja con la primera foto
    if (f.M || f.pidiendo) return;
    f.pidiendo = true;
    (pMosaico ||= import("../kit/mosaico.js")).then(({ mosaico }) => { f.M = mosaico(f.mosaico, llegoFoto); })
      .catch((err) => { f.pidiendo = false; pMosaico = null; reportar(err, "foto de la laminilla"); });
    return;
  }
  if (f.niveles) { cargarFoto(f.niveles[0]); return; }      // por niveles: de entrada solo el más burdo (pocos KB)
  if (f.img || !f.src) return;                              // (el campo vacío no tiene archivo)
  f.img = new Image();
  f.img.decoding = "async";
  f.img.onload = () => { versionFotos++; document.dispatchEvent(new Event("foto-lista")); };   // demo.js vuelve a pintar
  f.img.onerror = alFallarCarga(`la foto ${String(f.src).split("/").pop()}`);
  f.img.src = f.src;
}
// foto por niveles (diatomeas): el más burdo que todavía da ~1 px de foto por px de pantalla; se descarga al pedirlo y,
// mientras llega, se usa el más fino que ya esté (al llegar sube versionFotos y campo.js rehace sus baldosas)
function nivelFoto(f, umPx) {
  if (!f.niveles || f.mosaico) { cargarFoto(f); return f; }               // la foto se baja al pedir la vista «Foto» (o un poco antes)
  const N = f.niveles, ideal = N.find((n) => n.um <= umPx * 1.4) || N[N.length - 1];
  cargarFoto(ideal);
  if (ideal.img.complete && ideal.img.naturalWidth) return ideal;
  return [...N].reverse().find((n) => n.img?.complete && n.img.naturalWidth) || ideal;
}
export const MUESTRAS = {
  cebolla: {
    nombre: "Epidermis de cebolla", corto: "Cebolla", tincion: "Lugol (yodo)", fondo: ["#ffffff", "#e6ebf1"], crear: crearCebolla, pintar: pintarCebolla,
    pintarR: pintarCebollaR, fondoR: "#ffffff",
    capaDe: (c, estilo) => (estilo === "realista" ? planoDe(c) : 0),   // Realista: el tejido ondula (A1); Dibujo: plano
    capas: { 1: granosArriba, 2: capaAtrasNitida },
    // foto en el campo (ronda 2): µm por pixel del original medido o estimado, con su evidencia en fotos/creditos.json («um»)
    // 28 dic (Gato): cada foto pasó al aumento siguiente, para que llene el campo sin repetirse en espejo. A 4× ninguna alcanza
    // (null: quedan Dibujo y Realista). «tope»: µm que se mueve a cada lado, [x, y], sin que salga el espejo. «entrada»: dónde
    // se entra, en µm desde el centro de la foto (x a la derecha, y hacia abajo), igual que el carro.
    foto: { fase: 1.3, porFov: {
      4500: null,
      1800: { mosaico: "fotos/mosaicos/cebolla-4x", um: 1, tapiz: true, clave: "cebolla-10x-rosa", tope: [440, 440], entrada: [125, -141] },     // al entrar, las dos manchas negras quedan fuera
      450: { mosaico: "fotos/mosaicos/cebolla-10x", um: 0.375, tapiz: true, clave: "cebolla-40x-hileras", tope: [385, 118], entrada: [0, 0] },
      180: { mosaico: "fotos/mosaicos/cebolla-40x-campo", um: 0.15, tapiz: true, clave: "cebolla-100x-campo", tope: [152, 46], entrada: [0, 0] },
    } },
    ve: ["Una capa delgada, como papel, con líneas finas.", "Células rectangulares tipo ladrillo, en hileras.", "Pared celular gruesa y núcleo café con nucléolo."],
  },
  mejilla: {
    nombre: "Mucosa de la mejilla", corto: "Mejilla", tincion: "Azul de metileno", fondo: ["#f5f7fb", "#e3e9f2"], crear: crearMejilla, pintar: pintarMejilla,
    pintarR: pintarMejillaR, fondoR: "#f9f4ea",
    capaDe: (c) => (c.plano ??= ((h) => (h < 0.2 ? 2 : h > 0.78 ? 1 : 0))(azarDe(c, 5))),   // por célula: encimadas (arriba) y de abajo en todo el tejido
    ve: ["Casi nada: puntitos azules sueltos. Sube a 10×.", "Células planas sueltas, como manchitas azules irregulares.",
      "Núcleo azul oscuro y membrana delgada: no tienen pared celular (compáralas con la cebolla)."],
  },
  hoja: {
    nombre: "Epidermis de hoja (envés)", corto: "Hoja", tincion: "Sin tinción", fondo: ["#f7f8ef", "#e6ead6"], crear: crearHoja, pintar: pintarHoja,
    pintarR: pintarHojaR, fondoR: "#f6f3e6",
    // 31 dic: a 40× entra la foto de 10× de la misma planta; la de antes (341 × 288 µm) no llena ese campo y se queda en 100×
    foto: { fase: 2.1, porFov: {
      180: { mosaico: "fotos/mosaicos/hoja-40x-campo", um: 0.1, tapiz: true, clave: "hoja-40x-campo", tope: [78, 52], entrada: [44, 8] },     // al entrar, el estoma al centro
      450: { mosaico: "fotos/mosaicos/hoja-4x", um: 0.6, tapiz: true, clave: "hoja-4x", centro: [-160, 275], tope: [260, 100], entrada: [120, 55] },     // al entrar, cuatro estomas completos; el recorrido se queda en la franja nítida: a la derecha y arriba, la foto original está borrosa
      1800: null,                            // ni a 10× ni a 4× hay foto que llene el campo: quedan Dibujo y Realista
      4500: null,
    } },
    capas: { 2: mesofilo },                  // debajo de la epidermis: el interior de la hoja con sus cloroplastos
    ve: ["Superficie verde pálido con una textura fina.", "Células onduladas tipo rompecabezas y estomas repartidos.",
      "Estoma: dos células oclusivas en forma de frijol, abiertas o cerradas."],
  },
  raiz: {
    nombre: "Corte de raíz de jitomate", corto: "Raíz", tincion: "Azul de toluidina", fondo: ["#ffffff", "#e9eeee"], fondoR: "#ffffff",
    crear: crearRaiz, pintar: pintarRaiz, pintarR: pintarRaizR, sinComunes: true,
    capas: { 2: raizOtroLado },              // el corte tiene grosor: abajo se adivinan las paredes del otro lado   // Dibujo y Realista generados; Foto: la real
    foto: { src: "fotos/raiz/raiz.webp", um: 0.35, w: 1184, h: 1141 },
    limite: { rx: 200, ry: 195 },             // µm: el centro del campo no sale de la foto
    ve: ["Un puntito azul redondo en medio del campo. Sube a 10×.", "El corte completo: anillos de células alrededor de un centro más oscuro.",
      "Epidermis, corteza, endodermis y, en el centro, los vasos grandes del xilema."],
    tejidos: [["Epidermis", "La capa de afuera: protege la raíz y absorbe agua."],
      ["Corteza", "Muchas células grandes y redondeadas: guardan reservas y dejan pasar el agua hacia adentro."],
      ["Endodermis", "Un anillo de células apretadas alrededor del centro: filtra lo que entra."],
      ["Xilema", "Los vasos grandes y claros del centro: suben el agua y las sales hacia el tallo."]],
    credito: { autor: "Marco D'Agostino (UCLouvain)", titulo: "Tomtato Root Cross-Section Images", licencia: "CC BY 4.0",
      licencia_url: "https://creativecommons.org/licenses/by/4.0/deed.es", enlace: "https://doi.org/10.5281/zenodo.20677866",
      cambios: "recorte sin la barra de escala, reducida a 0.35 µm por píxel y orillas fundidas al blanco" },
  },
  diatomeas: {
    nombre: "Diatomeas de río", corto: "Diatomeas", tincion: "Sin tinción (solo su «caja» de vidrio)", fondo: ["#fbfbf6", "#e8ebe4"], fondoR: "#eeeeec",
    crear: crearDiatomeas, pintar: pintarDiatomeas, pintarR: pintarDiatomeasR, sinComunes: true,
    capaDe: (c) => planoDe(c),               // cada diatomea quedó a su altura en el medio de montaje   // Dibujo y Realista generados; Foto: la real
    foto: { niveles: [[2, 291], [1, 581], [0.5, 1162], [0.25, 2325]].map(([um, w]) => ({ src: `fotos/diatomeas/diat-${um}.webp`, um, w, h: w })),
      ve: { 450: "diatomeas sueltas, sobre todo en forma de lanzadera: se reconocen por su contorno." },     // en la foto a 40× no se distinguen las estrías ni el rafe
      // 31 dic: a 40× y 100× el campo se detiene donde se acaba la foto (290 µm del centro), sin llegar a su orilla; a 4× y 10× no se distingue ninguna: sin foto
      clave: "diatomeas", topes: { 450: [65, 65], 180: [200, 200] }, entradas: { 450: [-5, -65], 180: [-5, -200] } },     // al entrar, el grupo de su miniatura: al centro a 100×; a 40×, arriba del centro, lo más que deja la orilla
    limite: { rx: 260, ry: 260 },              // µm: el centro del campo no sale de la foto (581 µm de lado)
    ve: ["Casi nada: puntitos y rayitas sueltos sobre el vidrio. Sube a 10×.", "Formas de lanzadera, agujas, medias lunas y discos: cada una es un alga de una sola célula.",
      "La «caja» de vidrio de cada diatomea, con sus estrías finísimas y la ranura del centro (rafe)."],
    tejidosEtiqueta: "Partes que se ven",
    tejidos: [["Frústula", "La «caja» de vidrio (sílice) de la célula: dos mitades que encajan como la tapa de una caja."],
      ["Estrías", "Hileras de poros diminutos; su dibujo sirve para reconocer cada especie."],
      ["Rafe", "La ranura a lo largo de algunas diatomeas: por ahí sueltan una baba con la que se deslizan."]],
    credito: { autor: "Michael Kloster, Andrea M. Burfeid-Castellanos y Bánk Beszteri", autorCorto: "Kloster et al.", titulo: "Slide scans of diatom preparations from river Menne", licencia: "CC BY 4.0",
      licencia_url: "https://creativecommons.org/licenses/by/4.0/deed.es", enlace: "https://doi.org/10.5281/zenodo.7078938",
      cambios: "recorte de 581 µm del escaneo M4, luz de fondo igualada (sin las franjas del escáner) y niveles de 0.25 a 2 µm por píxel en webp" },
  },
  // fase 2 (7 dic): cómo se dibujan, en celulas2.js (se baja al elegirlas: cargarDibujo)
  charco: {
    nombre: "Agua de charco", corto: "Charco", tincion: "Sin tinción (en vivo)", fondo: ["#f8f8ef", "#e6e8da"], fondoR: "#f1f0e8",
    dibujo2: true, sinComunes: true, unTrazo: true,      // sus algas son un solo trazo: con menos algas cambia su suavizado (y completa es barata)
    capaDe: (c) => c.plano,
    ve: ["Puntitos y unos hilos verdes sobre el agua. Sube a 10×.", "Paramecios como suelitas y algas en hilo, con su espiral verde.",
      "Cilios, núcleo y vacuolas del paramecio; el cloroplasto en espiral del alga."],
    tejidosEtiqueta: "Seres que se ven",
    tejidos: [["Paramecio", "Un ser de una sola célula que nada con miles de cilios y come bacterias."],
      ["Espirogira", "Un alga verde en hilo: células en fila, cada una con un cloroplasto en espiral."],
      ["Alga de una célula", "Bolitas verdes que nadan con dos flagelos y tienen una mancha roja (ojo)."]],
    fichaFotos: true,
  },
  sangre: {
    nombre: "Frotis de sangre", corto: "Sangre", tincion: "Giemsa", fondo: ["#fbf6f6", "#ece2e3"], fondoR: "#f6f1f2",
    // 31 dic (Gato): como en la cebolla, cada foto pasó al aumento siguiente para que llene el campo; a 4× y 10× ninguna alcanza
    foto: { fase: 0.4, porFov: {
      4500: null,
      1800: null,
      450: { mosaico: "fotos/mosaicos/sangre-10x", um: 0.38, tapiz: true, clave: "sangre-10x", tope: [392, 122], entrada: [-80, 0], sombra: 0.003, ve: "muchísimos glóbulos rojos y, entre ellos, unos pocos glóbulos blancos con núcleo morado." },     // al entrar, glóbulos blancos junto al centro; «sombra»: sus núcleos teñidos
      180: { mosaico: "fotos/mosaicos/sangre-40x-campo", um: 0.19, tapiz: true, clave: "sangre-40x-campo", tope: [217, 82], entrada: [-28, -20], sombra: 0.003, ve: "glóbulos rojos, algunos con el centro claro, y algún glóbulo blanco con núcleo morado." },     // al entrar, un glóbulo blanco casi al centro
    } },
    dibujo2: true, sinComunes: true,
    ve: ["Una mancha rosada, más oscura en un extremo. Sube a 10×.", "Muchísimos puntitos rosas (glóbulos rojos) y, de vez en cuando, uno morado.",
      "Glóbulos rojos con el centro claro y glóbulos blancos con núcleo morado."],
    tejidosEtiqueta: "Células que se ven",
    tejidos: [["Glóbulo rojo", "Disco hundido en medio, sin núcleo: lleva el oxígeno."],
      ["Glóbulo blanco", "Más grande y con núcleo morado: defiende al cuerpo."],
      ["Plaqueta", "Pedacito morado muy chico: ayuda a tapar las heridas."]],
    fichaFotos: true,
  },
  yogur: {
    nombre: "Bacterias del yogur", corto: "Yogur", tincion: "Azul de metileno", fondo: ["#f7f9fc", "#e4e9f1"], fondoR: "#f5f6f8",
    dibujo2: true, sinComunes: true,
    ve: ["Una mancha azul muy pálida. Sube a 10×.", "Grumos de proteína; las bacterias todavía no se distinguen.",
      "Puntitos y rayitas apenas visibles: las bacterias. Se ven bien a 100× con una gota de aceite de inmersión.",
      "Con el aceite: bastoncitos (bacilos), solos o en cadenita, y collares de bolitas (cocos), cada bacteria bien definida."],
    tejidosEtiqueta: "Bacterias que se ven",
    tejidos: [["Bacilo (Lactobacillus)", "Bastoncito de 2 a 7 µm, solo o en cadenitas."],
      ["Coco (Streptococcus)", "Bolita de menos de 1 µm, en cadenas como collar."]],
    fichaFotos: true,
  },
  // 8 dic: el nopal sale del cajón (no hay foto real de alta resolución con licencia libre); entra el maguey morado
  maguey: {
    nombre: "Epidermis de maguey morado", corto: "Maguey morado", tincion: "Sin tinción", fondo: ["#f7f0f6", "#ead9e8"], fondoR: "#f0ecef",
    // 31 dic: a 40× entra el molde de 10× (gris, sin el color); la foto de antes (302 × 302 µm) no llena ese campo y se queda en 100×
    foto: { fase: 0.9, porFov: {
      180: { mosaico: "fotos/mosaicos/maguey-40x", um: 0.19, tapiz: true, clave: "maguey-40x", tope: [60, 60], entrada: [5, -60] },     // al entrar, el estoma de arriba
      450: { mosaico: "fotos/mosaicos/maguey-10x", um: 0.2565, tapiz: true, clave: "maguey-10x", tope: [382, 98], entrada: [0, -20], sombra: 0.045, ve: "un molde de la superficie, sin el color de la hoja: los estomas se reconocen por su forma." },     // al entrar, tres estomas completos; «sombra»: lo casi negro es el relieve del molde, no una mancha
      1800: { mosaico: "fotos/mosaicos/maguey-4x", um: 1.5, tapiz: true, clave: "maguey-4x", tope: [1233, 521], entrada: [-900, -150], sombra: 0.04, ve: "estomas verdes repartidos entre células rojizas y moradas." },     // al entrar, la parte más nítida, con sus estomas verdes; «sombra»: los huecos oscuros entre células
      4500: null,                            // a 4× ninguna llena el campo: quedan Dibujo y Realista
    } },
    dibujo2: true, sinComunes: true, comunes: { burbujas: 10, basura: 140 },
    ve: ["Un mosaico morado con puntitos verdes repartidos (los estomas).", "Células grandes, unas más moradas que otras, y estomas verdes entre ellas.",
      "Las dos células oclusivas verdes del estoma, con sus cloroplastos, y las 4 células anexas que lo rodean."],
    tejidosEtiqueta: "Partes que se ven",
    tejidos: [["Estoma", "Poro entre dos células oclusivas verdes: por ahí entra el aire y sale el vapor de agua."],
      ["Células anexas", "Cuatro células que rodean al estoma: dos a los lados y dos en las puntas."],
      ["Vacuola morada", "Cada célula guarda en su vacuola un pigmento morado (antocianina)."],
      ["Rafidios", "Haces de agujas de cristal (oxalato de calcio) en la capa de abajo."]],
    fichaFotos: true,
  },
};
// Cebolla morada. Va fuera de la lista (no enumerable): no sale en el cajón hasta que Gato apruebe sus textos
// (docs/propuestas/textos-morada.md). Para verla: ?muestra=morada. Al aprobarse, pasa a MUESTRAS, junto a cebolla.
// «limpia»: una sola capa de células y sin el grano parejo encima (la vacuola es agua con color).
Object.defineProperty(MUESTRAS, "morada", { enumerable: false, value: {
  nombre: "Epidermis de cebolla morada", corto: "Cebolla morada", tincion: "Color natural", fondo: ["#f2f2f6", "#dcdde6"], crear: crearMorada, pintar: pintarMorada,
  pintarR: pintarMoradaR, fondoR: "#dddcdf", limpia: true, capas: { 1: granosMorada },
  ve: ["Hileras de células, unas moradas y otras casi sin color.", "La pared clara de cada célula y, en muchas, la vacuola morada.", "Pared, citoplasma claro, vacuola morada y un núcleo muy pálido, con granitos."],
} });
// ---------------------------------------------------------------- lo que tiene toda preparación real
// Burbujas, basura y pliegues (coordenadas del mundo, ya giradas; los pliegues también en el marco de la muestra).
const FASE = { cebolla: 1.3, morada: 1.3, mejilla: 0.6, hoja: 2.1 };
const GRANO = { cebolla: "110, 70, 30", morada: "96, 66, 120", mejilla: "40, 70, 130", hoja: "80, 100, 50" };
function orilla(ang, fase) { return 1 + 0.10 * Math.sin(ang * 5 + fase) + 0.06 * Math.sin(ang * 11 + 0.4); }
function crearComunes(r, id, giro) {
  const fase = FASE[id], aMundo = (x, y) => girado(x, y, giro);
  const enOrilla = (k) => { const a = r() * Math.PI * 2, f = orilla(a, fase) * k; return [RX * f * Math.cos(a), RY * f * Math.sin(a)]; };
  // burbujas de aire: pocas (una preparación bien hecha tiene algunas), casi todas chicas (8-450 µm de radio)
  const burbujas = Array.from({ length: 26 }, () => {
    const R = 8 * Math.pow(56, r() ** 2.6);
    const [x, y] = r() < 0.7 ? enOrilla(Math.sqrt(r()) * 0.95) : [(r() * 2 - 1) * RX * 1.2, (r() * 2 - 1) * RY * 1.2];
    const [wx, wy] = aMundo(x, y);
    return { wx, wy, R, ex: 1 + (R > 120 ? (r() - 0.5) * 0.12 : 0), g: r() * Math.PI };
  });
  // basura: motas, fibras y cristales; 60 % hacia la orilla del tejido (desde donde ya llega el carro)
  const basura = Array.from({ length: 520 }, () => {
    const [x, y] = r() < 0.6 ? enOrilla(0.6 + r() * 0.5) : [(r() * 2 - 1) * RX * 1.15, (r() * 2 - 1) * RY * 1.15];
    const [wx, wy] = aMundo(x, y), t = r();
    if (t < 0.55) {                       // mota: polígono irregular oscuro
      const R = 2 + r() ** 2 * 14, n = 6;
      return { tipo: "mota", wx, wy, R, pts: Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, rr = R * (0.55 + r() * 0.6); return [Math.cos(a) * rr, Math.sin(a) * rr]; }) };
    }
    if (t < 0.85) {                       // fibra: hebra curva y delgada
      const L = 40 + r() * 230, a = r() * Math.PI, c = (r() - 0.5) * L * 0.5;
      return { tipo: "fibra", wx, wy, R: L / 2, a, c, w: 1.4 + r() * 2.6 };
    }
    const R = 3 + r() * 8;                // cristal: astilla angulosa
    return { tipo: "cristal", wx, wy, R, pts: [[-R, -R * 0.3], [R * 0.2, -R * 0.8], [R, R * 0.1], [-R * 0.1, R * 0.7]].map(([u, v]) => [u * (0.8 + r() * 0.4), v * (0.8 + r() * 0.4)]) };
  });
  // pliegues: el tejido se dobló sobre sí mismo hacia la orilla (franja doble y una línea de doblez); al 60-70 % del
  // trozo, que es hasta donde el carro deja llevar el centro del campo (limitarCarro en demo.js)
  const pliegues = Array.from({ length: 4 }, () => {
    const a = r() * Math.PI * 2, f = orilla(a, fase) * (0.6 + r() * 0.1);
    const px = RX * f * Math.cos(a), py = RY * f * Math.sin(a);
    let nx = -Math.cos(a) / RX, ny = -Math.sin(a) / RY;   // hacia adentro (normal de la elipse)
    const nl = Math.hypot(nx, ny); nx /= nl; ny /= nl;
    const [wx, wy] = aMundo(px, py);
    return { px, py, nx, ny, ux: -ny, uy: nx, L: 600 + r() * 800, w: 90 + r() * 160, wx, wy };
  });
  return { burbujas, basura, pliegues };
}

// ---------------------------------------------------------------- planos de enfoque (capas)
// capa de una célula: 0 = en medio (con el fondo), 1 = arriba, 2 = abajo. Lo que no es célula y va en otro plano lo pinta
// m.capas[k](ctx, s, m, o), con el ctx ya movido al carro (sin el giro de la muestra).
export const CAPA = { medio: 0, arriba: 1, abajo: 2 };
export function capaDe(m, c, estilo) { return m.capaDe ? m.capaDe(c, estilo) : 0; }
// los planos que existen y su altura vienen del módulo de datos de la laminilla (demo.js los pone al cargarlo); al
// llegar sube versionPlanos (campo.js rehace sus baldosas, que se hicieron con todo en un plano)
export let versionPlanos = 0;
export function ponerPlanos(id, planos) {
  const M = MUESTRAS[id];
  if (!M || M.planos) return;
  M.planos = planos.map((p) => ({ ...p, capa: CAPA[p.id] }));
  if (hechas[id]) hechas[id].planos = M.planos;
  versionPlanos++;
}
const sinEx = new Map();                 // en los planos 1 y 2 no se repiten estomas ni bacterias (van en el plano 0)
function sinExtras(m) { let e = sinEx.get(m.id); if (!e) sinEx.set(m.id, (e = { ...m, estomas: [], bacterias: [] })); return e; }
// cebolla, arriba: los granos del citoplasma (en el plano 0 sin planos)
function granosArriba(ctx, s, m, o) {
  if (o.fov > 2000) return;
  ctx.save();
  ctx.rotate(m.giro);
  caminoTejido(ctx, FASE[m.id]);
  ctx.clip();
  ctx.globalAlpha = (o.fov > 1000 ? 0.45 : 0.75) * (o.estilo === "realista" ? 0.7 : 1);
  ctx.fillStyle = patronGrano(ctx, m.id);
  const [cx, cy] = girado(-o.dx, -o.dy, -m.giro);
  ctx.fillRect(cx - o.lim * 1.5, cy - o.lim * 1.5, o.lim * 3, o.lim * 3);
  ctx.restore();
}
// cebolla, abajo: otra capa de células, corrida y un poco girada (sin planos: capaAtras, ya borrosa)
export const ATRAS = { dx: 37, dy: -23, giro: 0.06 };
function capaAtrasNitida(ctx, s, m, o) {
  if (o.fov > 2000) return;
  const ox = o.dx + ATRAS.dx, oy = o.dy + ATRAS.dy, vis = m.celulas.filter((q) => Math.abs(q.wx + ox) < o.lim && Math.abs(q.wy + oy) < o.lim);
  ctx.save();
  ctx.translate(ATRAS.dx, ATRAS.dy);
  ctx.rotate(m.giro + ATRAS.giro);
  ctx.globalAlpha = 0.42;
  o.pinta(ctx, s, vis, sinExtras(m), o.lim, ox, oy);
  ctx.restore();
}
// hoja, abajo: el interior de la hoja (mesófilo): células redondas con sus cloroplastos verdes, en una malla fija a la
// muestra (µm del mundo); mesofiloEn(x, y) da su centro para las señales
const MESO = 34;
export function mesofiloEn(i, j) {
  const h = (k) => frac(Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453);
  return [(i + 0.2 + 0.6 * h(1)) * MESO, (j + 0.2 + 0.6 * h(2)) * MESO, h(3)];
}
function mesofilo(ctx, s, m, o) {
  if (o.fov > 2000) return;
  const real = o.estilo === "realista", fino = s > 0.5, x0 = Math.floor((-o.dx - o.lim) / MESO), x1 = Math.floor((-o.dx + o.lim) / MESO);
  const y0 = Math.floor((-o.dy - o.lim) / MESO), y1 = Math.floor((-o.dy + o.lim) / MESO);
  ctx.save();
  ctx.fillStyle = real ? "rgba(74, 112, 52, .62)" : "hsla(110, 45%, 38%, .8)";
  ctx.beginPath();
  for (let i = x0; i <= x1; i++) for (let j = y0; j <= y1; j++) {
    const [x, y, h] = mesofiloEn(i, j), [fx, fy] = girado(x, y, -m.giro);
    if (!dentro(fx, fy, 2.1)) continue;
    if (!fino) { ctx.moveTo(x + 9, y); ctx.arc(x, y, 9, 0, Math.PI * 2); continue; }   // 10×: cada célula, una mancha verde
    for (let k = 0; k < 8; k++) {                                                     // 40×: anillo de cloroplastos
      const a = (k / 8) * Math.PI * 2 + h * 6, cx = x + Math.cos(a) * 11, cy = y + Math.sin(a) * 11;
      ctx.moveTo(cx + 3, cy); ctx.ellipse(cx, cy, 3, 2, a, 0, Math.PI * 2);
    }
  }
  if (!fino) ctx.globalAlpha = 0.45;
  ctx.fill();
  ctx.restore();
}
// raíz, abajo: las paredes de las células del otro lado del corte (corridas un poco), solo el contorno
export const RAIZ_ATRAS = { dx: 7, dy: -6 };
function raizOtroLado(ctx, s, m, o) {
  const p = new Path2D();
  for (const c of m.celulas) if (c.pts && Math.abs(c.wx + o.dx) < o.lim && Math.abs(c.wy + o.dy) < o.lim) celulaRaiz(p, c, 0.9);
  ctx.save();
  ctx.translate(RAIZ_ATRAS.dx, RAIZ_ATRAS.dy);
  ctx.strokeStyle = o.estilo === "realista" ? "rgba(28, 36, 98, .35)" : "rgba(61, 79, 140, .4)";
  ctx.lineWidth = Math.max(1.2, 1.4 / s);
  ctx.stroke(p);
  ctx.restore();
}

// arranque ligero: la foto de una laminilla no se baja al elegirla; demo.js la adelanta al llegar a «Realista» (el
// siguiente toque del botón es «Foto»)
export function precargarFoto(id, fov) { const f = fotoDe(MUESTRAS[id], fov); if (f) cargarFoto(f); }
const hechas = {};
// laminillas de la fase 2: su dibujo (celulas2.js) se baja al elegirlas o al abrir el cajón; mientras llega, la muestra está
// vacía y al llegar sube versionPlanos (campo.js rehace sus baldosas) y se avisa como con las fotos (demo.js vuelve a pintar)
let pDibujo2 = null, comunes2 = null;
export function cargarDibujo(id) {
  if (id && !MUESTRAS[id]?.dibujo2) return Promise.resolve();
  return (pDibujo2 ||= import("./celulas2.js").then((mod) => {
    for (const [k, d] of Object.entries(mod.DIBUJO2)) if (MUESTRAS[k]) { Object.assign(MUESTRAS[k], d); delete hechas[k]; }
    comunes2 = mod.comunes2;
    versionPlanos++;
    document.dispatchEvent(new Event("foto-lista"));
  }).catch((err) => { pDibujo2 = null; reportar(err, "dibujo de la laminilla"); }));
}
export function muestra(id) {             // se genera una sola vez (misma semilla: siempre el mismo dibujo)
  if (!hechas[id]) {
    const M = MUESTRAS[id];
    if (M.dibujo2 && !M.crear) { cargarDibujo(id); return { id, ...M, giro: 0, celulas: [], pintar: () => 0, pintarR: () => 0 }; }
    const base = M.crear(azar({ cebolla: 7, morada: 7, mejilla: 21, hoja: 33 }[id] || 1));
    hechas[id] = { id, ...M, ...base, ...(M.comunes ? comunes2(id, M.comunes) : {}), ...(M.soloFoto || M.sinComunes ? {} : crearComunes(azar({ cebolla: 107, morada: 107, mejilla: 121, hoja: 133 }[id]), id, base.giro)) };
  }
  return hechas[id];
}

// textura de granitos del citoplasma (una por color de tinción), en µm: 96 px = 48 µm
const granos = {};
function patronGrano(ctx, id) {
  if (!granos[id]) {
    const c = lienzo(96), r = azar(5);
    const g = c.getContext("2d");
    for (let k = 0; k < 170; k++) {
      g.beginPath();
      g.arc(r() * 96, r() * 96, 0.5 + r() * 1.1, 0, Math.PI * 2);
      g.fillStyle = `rgba(${GRANO[id]}, ${(0.25 + r() * 0.5).toFixed(2)})`;
      g.fill();
    }
    granos[id] = c;
  }
  const p = ctx.createPattern(granos[id], "repeat");
  if (!p) return "rgba(0,0,0,0)";                    // sin patrón no se pinta grano (nunca con el color anterior)
  p.setTransform?.(new DOMMatrix().scale(0.5));
  return p;
}
function caminoTejido(ctx, fase) {
  ctx.beginPath();
  for (let k = 0; k <= 120; k++) {
    const a = (k / 120) * Math.PI * 2, f = orilla(a, fase);
    ctx.lineTo(RX * f * Math.cos(a), RY * f * Math.sin(a));
  }
  ctx.closePath();
}
function pintarBurbuja(ctx, b) {
  ctx.save();
  ctx.translate(b.wx, b.wy);
  ctx.rotate(b.g);
  ctx.scale(b.ex, 1 / b.ex);
  const R = b.R, g = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 1.06);
  g.addColorStop(0, "rgba(255, 255, 255, .55)");             // centro claro (la burbuja enfoca la luz)
  g.addColorStop(0.55, "rgba(255, 255, 255, .22)");
  g.addColorStop(0.68, "rgba(90, 90, 90, .3)");
  g.addColorStop(0.78, "rgba(22, 22, 24, .92)");             // borde negro grueso (refracción en la orilla)
  g.addColorStop(0.95, "rgba(14, 14, 16, .96)");
  g.addColorStop(1, "rgba(30, 30, 30, 0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, R * 1.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();                                           // reflejo pequeño
  ctx.arc(-R * 0.22, -R * 0.24, R * 0.1, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255, 255, 255, .7)";
  ctx.fill();
  ctx.restore();
}
function pintarBasura(ctx, s, b) {
  if (b.R * 2 * s < 0.8) return;             // más chica que un píxel: no se ve
  ctx.save();
  ctx.translate(b.wx, b.wy);
  if (b.tipo === "fibra") {
    ctx.rotate(b.a);
    ctx.beginPath();
    ctx.moveTo(-b.R, 0);
    ctx.quadraticCurveTo(0, b.c, b.R, 0);
    ctx.strokeStyle = "rgba(95, 85, 72, .55)";
    ctx.lineWidth = Math.max(b.w, 0.8 / s);
    ctx.lineCap = "round";
    ctx.stroke();
  } else {
    ctx.beginPath();
    b.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = b.tipo === "mota" ? "rgba(70, 56, 42, .8)" : "rgba(48, 50, 56, .55)";
    ctx.fill();
    if (b.tipo === "cristal" && s > 0.3) { ctx.strokeStyle = "rgba(255, 255, 255, .5)"; ctx.lineWidth = 0.8 / s; ctx.stroke(); }
  }
  ctx.restore();
}
// capa desenfocada: otra capa de células más abajo, dibujada en un lienzo chico y ampliada (se ve borrosa; sin filtros)
let lienzoAtras = null;
function capaAtras(ctx, D, m, s, dx, dy, fov, pinta = m.pintar) {
  const f = 6, d = Math.max(16, Math.round(D / f));
  if (!lienzoAtras) lienzoAtras = lienzo(16);
  if (lienzoAtras.width !== d) { lienzoAtras.width = d; lienzoAtras.height = d; }
  const c = lienzoAtras.getContext("2d");
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, d, d);
  const sc = s / f, ox = dx + 37, oy = dy - 23;           // corrida y un poco girada respecto a la de arriba
  c.translate(d / 2, d / 2);
  c.scale(-sc, -sc);
  c.translate(ox, oy);
  c.rotate(m.giro + 0.06);
  const lim = fov / 2 + 260, vis = m.celulas.filter((q) => Math.abs(q.wx + ox) < lim && Math.abs(q.wy + oy) < lim);
  pinta(c, sc, vis, m, lim, ox, oy);
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 0.3;
  ctx.globalCompositeOperation = "multiply";               // se ve a través de las células de arriba
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(lienzoAtras, 0, 0, D, D);
  ctx.restore();
}
// pliegue: el tejido se dobló sobre sí mismo; del lado de adentro de la línea de doblez queda una franja doble
// (más oscura, con las células de abajo reflejadas encima) de orilla curva, que se adelgaza en las puntas
function pintarPliegue(ctx, D, m, s, vis, p, lim, dx, dy, pinta = m.pintar) {
  const { px, py, nx, ny, ux, uy, L, w } = p;
  const A = [px - ux * L / 2, py - uy * L / 2], B = [px + ux * L / 2, py + uy * L / 2];
  ctx.save();
  ctx.beginPath();                              // franja doble: de la línea de doblez a una orilla curva
  ctx.moveTo(...A);
  ctx.lineTo(...B);
  ctx.bezierCurveTo(px + ux * L * 0.3 + nx * w * 1.2, py + uy * L * 0.3 + ny * w * 1.2,
    px - ux * L * 0.1 + nx * w * 0.8, py - uy * L * 0.1 + ny * w * 0.8, ...A);
  ctx.closePath();
  ctx.clip();
  const real = pinta === m.pintarR;
  ctx.fillStyle = `rgba(${GRANO[m.id]}, ${real ? 0.3 : 0.16})`;   // A5: el tejido doble se tiñe el doble
  if (real) ctx.globalCompositeOperation = "multiply";
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";
  const k = 2 * (px * nx + py * ny);           // reflejo por la línea de doblez
  ctx.transform(1 - 2 * nx * nx, -2 * nx * ny, -2 * nx * ny, 1 - 2 * ny * ny, k * nx, k * ny);
  ctx.globalAlpha = 0.5;
  pinta(ctx, s, vis, m, lim, dx, dy);
  ctx.restore();
  ctx.beginPath();                              // orilla de la franja doble: delgada
  ctx.moveTo(...B);
  ctx.bezierCurveTo(px + ux * L * 0.3 + nx * w * 1.2, py + uy * L * 0.3 + ny * w * 1.2,
    px - ux * L * 0.1 + nx * w * 0.8, py - uy * L * 0.1 + ny * w * 0.8, ...A);
  ctx.strokeStyle = `rgba(${GRANO[m.id]}, .45)`;
  ctx.lineWidth = Math.max(1.5, 0.8 / s);
  ctx.stroke();
  ctx.beginPath();                              // línea del doblez: oscura y gruesa, con un filo claro al lado
  ctx.moveTo(...A);
  ctx.lineTo(...B);
  ctx.lineCap = "round";
  ctx.strokeStyle = `rgba(${GRANO[m.id]}, .8)`;
  ctx.lineWidth = Math.max(5, 2.5 / s);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(A[0] - nx * 4, A[1] - ny * 4);
  ctx.lineTo(B[0] - nx * 4, B[1] - ny * 4);
  ctx.strokeStyle = "rgba(255, 255, 255, .45)";
  ctx.lineWidth = Math.max(2, 1 / s);
  ctx.stroke();
}

// Campo de diámetro D px para un campo visual de `fov` µm, con la laminilla desplazada (dx, dy) µm por el carro.
// Devuelve cuántas células (o estructuras) quedan cerca del campo: 0 = solo vidrio.
// células cerca del campo (la guía avisa «solo se ve vidrio» con 0)
export function contarVisibles(m, fov, dx = 0, dy = 0) {
  if (m.vacia) return 0;
  if (m.soloFoto) {                          // foto: ¿el campo toca la foto?
    const f = m.foto, w = f.w * f.um / 2, h = f.h * f.um / 2;
    return Math.abs(dx) < w + fov / 2 && Math.abs(dy) < h + fov / 2 ? 1 : 0;
  }
  const lim = fov / 2 + 260;
  let n = 0;
  for (const c of m.celulas) if (Math.abs(c.wx + dx) < lim && Math.abs(c.wy + dy) < lim) n++;
  return n;
}

// estilo "realista": mismos objetos con colores de foto y sin contornos de dibujo (el acabado fotográfico — desenfoque
// suave, grano, variaciones de enfoque e intensidad — lo pone campo.js al hornear cada baldosa)
function dibujarPlano(ctx, D, m, fov, dx, dy, plano, estilo) {
  const s = D / fov, lim = fov / 2 + 260, pinta = estilo === "realista" ? m.pintarR : m.pintar;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, D, D);
  ctx.translate(D / 2, D / 2);
  ctx.scale(-s, -s);
  ctx.translate(dx, dy);
  ctx.save();
  ctx.rotate(m.giro);
  const vis = m.celulas.filter((c) => Math.abs(c.wx + dx) < lim && Math.abs(c.wy + dy) < lim && capaDe(m, c, estilo) === plano);
  if (vis.length) pinta(ctx, s, vis, sinExtras(m), lim, dx, dy);
  ctx.restore();
  m.capas?.[plano]?.(ctx, s, m, { D, fov, dx, dy, lim, estilo, pinta });   // lo propio de ese plano (sin girar)
  ctx.restore();
  return vis.length;
}
// foto real: el centro de la foto bajo el centro del campo con el carro en 0; la foto ya es la imagen del microscopio
// (invertida), así que no se voltea otra vez
export function dibujarFoto(ctx, D, m, fov, dx = 0, dy = 0) {
  const s = D / fov, f = nivelFoto(fotoDe(m, fov), 1 / s);
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
  ctx.fillStyle = m.fondoR;
  ctx.fillRect(0, 0, D, D);
  if (!f) { ctx.restore(); return 1; }
  if (f.mosaico) {
    const M = f.M;
    if (M?.listo) {
      const z = f.um * s, wp = M.w * z, hp = M.h * z, [cx, cy] = f.centro || [0, 0], x0 = D / 2 - (dx + cx) * s - wp / 2, y0 = D / 2 - (dy + cy) * s - hp / 2;
      if (f.tapiz) {
        // el trozo de muestra tiene orilla (la misma del Dibujo): fuera de ella, solo vidrio
        ctx.translate(D / 2, D / 2); ctx.scale(-s, -s); ctx.translate(dx, dy); ctx.rotate(m.giro || 0);
        caminoTejido(ctx, f.fase ?? m.foto.fase ?? 1.3);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clip();
        // las copias se enciman 1.5 px: la orilla suavizada de una foto no deja ver el fondo en la costura
        const px = wp - 1.5, py = hp - 1.5;
        for (let i = Math.floor(-x0 / px); i <= Math.floor((D - x0) / px); i++) for (let j = Math.floor(-y0 / py); j <= Math.floor((D - y0) / py); j++) {
          const fx = i & 1 ? -1 : 1, fy = j & 1 ? -1 : 1;
          M.dibujar(ctx, { z, W: D, H: D, ox: x0 + i * px + (fx < 0 ? wp : 0), oy: y0 + j * py + (fy < 0 ? hp : 0), fx, fy });
        }
      } else M.dibujar(ctx, { z, ox: x0, oy: y0, W: D, H: D });
    }
  } else if (f.img?.complete && f.img.naturalWidth) {
    const W = f.w * f.um * s, H = f.h * f.um * s;
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
    ctx.drawImage(f.img, D / 2 - dx * s - W / 2, D / 2 - dy * s - H / 2, W, H);
  }
  ctx.restore();
  return 1;
}
// plano: null = todas las células; 0 = el plano de la laminilla con el fondo y todo lo demás; 1 o 2 = solo esas
// células, sobre transparente (campo.js las pone encima con su propio desenfoque)
export function dibujarCampo(ctx, D, m, fov, dx = 0, dy = 0, { fondoPlano = false, estilo = "dibujo", plano = null, franja = null } = {}) {
  if (m.soloFoto) return dibujarFoto(ctx, D, m, fov, dx, dy);
  if (plano > 0) return dibujarPlano(ctx, D, m, fov, dx, dy, plano, estilo);
  const s = D / fov;                        // px por µm
  const real = estilo === "realista", pinta = real ? m.pintarR : m.pintar;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (franja) { ctx.beginPath(); ctx.rect(0, franja[0], D, franja[1] - franja[0]); ctx.clip(); }      // solo esos renglones (campo.js la hace por partes): mismas células, mismo orden. El tercer dato, para la prueba: sin escoger las cercanas
  ctx.clearRect(0, 0, D, D);
  let fondo = real ? m.fondoR : m.fondo[0]; // baldosas (campo.js): fondo parejo; la caída de luz se pone al componer
  if (!fondoPlano && !real) {
    fondo = ctx.createRadialGradient(D / 2, D / 2, 0, D / 2, D / 2, D / 2);   // luz que atraviesa el vidrio
    fondo.addColorStop(0, m.fondo[0]);
    fondo.addColorStop(1, m.fondo[1]);
  }
  ctx.fillStyle = fondo;
  ctx.fillRect(0, 0, D, D);
  // imagen invertida: un punto p de la laminilla está en p + d; en pantalla sale en −(p + d)
  ctx.translate(D / 2, D / 2);
  ctx.scale(-s, -s);
  ctx.translate(dx, dy);
  const lim = fov / 2 + 260, cerca = (o, extra = 0) => Math.abs(o.wx + dx) < lim + extra && Math.abs(o.wy + dy) < lim + extra;
  ctx.save();
  ctx.rotate(m.giro);
  const vis = m.celulas.filter((c) => cerca(c) && (plano === null || capaDe(m, c, estilo) === plano));
  const alto = franja ? (franja[1] - franja[0]) / (2 * s) + 260 : 0, medio = franja ? (D - franja[0] - franja[1]) / (2 * s) : 0;
  pinta(ctx, s, franja && !franja[2] && !m.unTrazo ? vis.filter((c) => Math.abs(c.wy + dy - medio) < alto) : vis, m, lim, dx, dy);
  const cerca10 = fov <= 2000;                             // 10× y 40× (con 4× no se distingue y sería caro)
  // con planos (plano 0), la capa de abajo y los granos van en su propio plano si la laminilla los pone ahí
  if (cerca10 && !m.sinComunes && !m.limpia && !(plano === 0 && m.planos)) capaAtras(ctx, D, m, s, dx, dy, fov, pinta);   // otra capa abajo, fuera de foco
  if (cerca10 && FASE[m.id] !== undefined && !m.limpia && !(plano === 0 && m.capas?.[1] === granosArriba)) {   // citoplasma granulado (solo sobre el tejido)
    ctx.save();
    caminoTejido(ctx, FASE[m.id]);
    ctx.clip();
    ctx.globalAlpha = (fov > 1000 ? 0.3 : 0.55) * (real ? 0.7 : 1);
    ctx.fillStyle = patronGrano(ctx, m.id);
    const [cx, cy] = girado(-dx, -dy, -m.giro);           // centro del campo en el marco (girado) de la muestra
    ctx.fillRect(cx - lim * 1.5, cy - lim * 1.5, lim * 3, lim * 3);
    ctx.restore();
  }
  for (const p of m.pliegues || []) {
    if (!cerca(p, p.L)) continue;
    const r = p.L / 2 + p.w + 120;                       // con 4× el reflejo no se distingue: solo franja y doblez
    const junto = cerca10 ? vis.filter((c) => Math.abs(c.wx - p.wx) < r && Math.abs(c.wy - p.wy) < r) : [];
    pintarPliegue(ctx, D, m, s, junto, p, lim, dx, dy, pinta);
  }
  ctx.restore();
  for (const b of m.basura || []) if (cerca(b, b.R)) pintarBasura(ctx, s, b);
  for (const b of m.burbujas || []) if (cerca(b, b.R)) pintarBurbuja(ctx, b);
  ctx.restore();
  return vis.length;
}
