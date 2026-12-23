// Ocular del sub-simulador «Paramecio»: agua de charco viva, sin teñir, en campo claro, pintada con código a partir de
// fotos y un diagrama abiertos (fotos/creditos.json) y de las partes con fuente de docs/sub-simuladores.md §3:
//   - cuerpo en huso: redondo adelante y con punta roma atrás, gris translúcido y granuloso, con su película;
//   - cilios en todo el contorno, que baten en ola; más largos en la punta de atrás;
//   - surco oral del frente a la mitad del cuerpo, hasta el citostoma;
//   - dos vacuolas contráctiles en estrella (canales que juntan el agua), una adelante y otra atrás;
//   - macronúcleo grande y un micronúcleo pegado a él, al centro;
//   - vacuolas de alimento (con levadura teñida) que dan la vuelta por el cuerpo y salen por el poro anal.
// Todo en micrómetros de la muestra; la imagen sale invertida, como en el microscopio. Sin DOM propio.
// Tres niveles (ligera, alta, deluxe): cambia el dibujo, nunca la geometría ni lo que se toca.
import { PARAM, PARTES, medioAncho, lugarAlimento, azar } from "./paramecio.js";

export const CAMPO_40X = 450;                       // µm de diámetro (ocular 10× de campo 18 con objetivo 40×)
const CILIO = 11, CILIO_COLA = 19;                   // µm — verificar (no se halló la medida en fuente abierta)
const CANALES = 7;                                  // canales por vacuola, como en el diagrama — verificar

// contorno del cuerpo en su marco (x a lo largo, hacia adelante; y a lo ancho), n puntos por lado
function contorno(L, W, n = 22) {
  const der = [], izq = [];
  for (let i = 0; i <= n; i++) {
    const s = i / n, x = (s - 0.5) * L, w = medioAncho(s) * W / 2;
    const hund = 0.16 * Math.exp(-(((s - 0.72) / 0.17) ** 2));       // del lado del surco oral el cuerpo se hunde un poco (forma de pantufla)
    der.push([x, w * (1 - hund)]); izq.push([x, -w]);
  }
  return [...der, ...izq.reverse().slice(1, -1)];
}
const FORMAS = new Map();
const forma = (L) => { const k = Math.round(L); if (!FORMAS.has(k)) FORMAS.set(k, contorno(k, k * PARAM.ancho / PARAM.largo)); return FORMAS.get(k); };
const lugar = (L, W, { u, w }) => { const s = u + 0.5; return [u * L, w * medioAncho(s) * W / 2]; };

// Lo que hay en el agua además de los paramecios: restos, alguitas y un filamento de alga (fijos en la muestra).
export function crearFondo(semilla = 20261231) {
  const r = azar(semilla), cosas = [];
  for (let i = 0; i < 70; i++) {
    const x = (r() * 2 - 1) * 1900, y = (r() * 2 - 1) * 1400, q = r();
    if (q < 0.45) cosas.push({ t: "resto", x, y, r: 10 + r() * 26, bultos: Array.from({ length: 6 }, () => [r() * 2 - 1, r() * 2 - 1, 0.35 + r() * 0.5]), tono: r() });
    else if (q < 0.9) cosas.push({ t: "alga", x, y, r: 4 + r() * 5 });
    else cosas.push({ t: "hilo", x, y, r: 420, ang: r() * 3.14, largo: 500 + r() * 500, ancho: 16 + r() * 8 });
  }
  cosas.push({ t: "resto", x: 150, y: -120, r: 30, bultos: Array.from({ length: 6 }, () => [r() * 2 - 1, r() * 2 - 1, 0.4 + r() * 0.5]), tono: 0.4 });
  return cosas;
}

function pintarFondo(ctx, cosas, o, m, nivel) {
  for (const c of cosas) {
    if (Math.abs(c.x - o.x) > m + c.r || Math.abs(c.y - o.y) > m + c.r) continue;
    if (c.t === "resto") {
      for (const [bx, by, br] of c.bultos) {
        ctx.beginPath(); ctx.arc(c.x + bx * c.r * 0.7, c.y + by * c.r * 0.7, br * c.r * 0.6, 0, 7);
        ctx.fillStyle = c.tono < 0.5 ? "rgba(122,108,70,.38)" : "rgba(92,112,62,.36)"; ctx.fill();
      }
    } else if (c.t === "alga") {
      ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, 7); ctx.fillStyle = "rgba(96,150,62,.72)"; ctx.fill();
      if (nivel !== "ligera") { ctx.lineWidth = 0.9; ctx.strokeStyle = "rgba(52,84,40,.6)"; ctx.stroke(); }
    } else {
      const dx = Math.cos(c.ang), dy = Math.sin(c.ang), n = Math.round(c.largo / 52);
      ctx.lineWidth = c.ancho; ctx.lineCap = "butt"; ctx.strokeStyle = "rgba(128,172,84,.5)";
      ctx.beginPath(); ctx.moveTo(c.x - dx * c.largo / 2, c.y - dy * c.largo / 2); ctx.lineTo(c.x + dx * c.largo / 2, c.y + dy * c.largo / 2); ctx.stroke();
      ctx.lineWidth = 1.1; ctx.strokeStyle = "rgba(52,84,40,.55)"; ctx.beginPath();
      for (const lado of [-1, 1]) { ctx.moveTo(c.x - dx * c.largo / 2 - dy * lado * c.ancho / 2, c.y - dy * c.largo / 2 + dx * lado * c.ancho / 2); ctx.lineTo(c.x + dx * c.largo / 2 - dy * lado * c.ancho / 2, c.y + dy * c.largo / 2 + dx * lado * c.ancho / 2); }
      for (let i = 0; i <= n; i++) { const u = (i / n - 0.5) * c.largo; ctx.moveTo(c.x + dx * u - dy * c.ancho / 2, c.y + dy * u + dx * c.ancho / 2); ctx.lineTo(c.x + dx * u + dy * c.ancho / 2, c.y + dy * u - dx * c.ancho / 2); }
      ctx.stroke();
    }
  }
}

function pintarParamecio(ctx, p, nivel, t, px) {
  const L = p.largo, W = L * PARAM.ancho / PARAM.largo, pts = forma(L), n = pts.length;
  ctx.save();
  ctx.translate(p.x, p.y); ctx.rotate(p.ang);
  const cara = Math.sin(p.giro);                          // gira sobre su eje: el surco oral pasa de un lado al otro
  ctx.scale(1, cara >= 0 ? 1 : -1);
  const asoma = 0.35 + 0.65 * Math.abs(cara);             // de canto el surco casi no se ve
  // cilios: rayitas en todo el contorno, que baten en ola (en ligera, quietas y menos)
  const paso = nivel === "ligera" ? 2 : 1, tt = nivel === "ligera" ? 0 : t;
  ctx.beginPath();
  for (let i = 0; i < n; i += paso) for (let k = 0; k < (nivel === "ligera" ? 1 : 2); k++) {
    const a = pts[i], b = pts[(i + 1) % n], u = k / 2, x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u;
    let nx = b[1] - a[1], ny = -(b[0] - a[0]); const d = Math.hypot(nx, ny) || 1; nx /= d; ny /= d;
    const cola = Math.max(0, 1 - (x + L / 2) / (L * 0.09)), largo = CILIO + (CILIO_COLA - CILIO) * cola;
    const bate = 0.75 * Math.sin((i + u) * 0.9 - tt * 14);   // la ola corre a lo largo del cuerpo
    const cx = nx * Math.cos(bate) - ny * Math.sin(bate) - 0.35, cy = nx * Math.sin(bate) + ny * Math.cos(bate);   // echados hacia atrás
    ctx.moveTo(x, y); ctx.lineTo(x + cx * largo, y + cy * largo);
  }
  ctx.lineWidth = Math.max(1.1, 1.35 * px); ctx.strokeStyle = "rgba(44,48,42,.86)"; ctx.stroke();   // un poco más gruesos que 1 px de pantalla: a campo completo se perdían
  // cuerpo
  const cuerpo = () => { ctx.beginPath(); const m = (i) => [(pts[i][0] + pts[(i + 1) % n][0]) / 2, (pts[i][1] + pts[(i + 1) % n][1]) / 2]; const p0 = m(n - 1); ctx.moveTo(p0[0], p0[1]); for (let i = 0; i < n; i++) { const q = m(i); ctx.quadraticCurveTo(pts[i][0], pts[i][1], q[0], q[1]); } ctx.closePath(); };
  cuerpo();
  if (nivel === "ligera") ctx.fillStyle = "rgba(196,199,186,.82)";
  else { const g = ctx.createLinearGradient(0, -W / 2, 0, W / 2); g.addColorStop(0, "rgba(160,164,152,.86)"); g.addColorStop(0.3, "rgba(206,209,197,.74)"); g.addColorStop(0.7, "rgba(212,214,203,.72)"); g.addColorStop(1, "rgba(154,158,146,.88)"); ctx.fillStyle = g; }
  ctx.fill();
  ctx.save(); cuerpo(); ctx.clip();
  // granitos del citoplasma (alta y deluxe)
  if (nivel !== "ligera") {
    const r = azar(Math.round(L * 7));
    for (let i = 0; i < 90; i++) {
      const s = 0.06 + r() * 0.88, x = (s - 0.5) * L, y = (r() * 2 - 1) * medioAncho(s) * W / 2 * 0.9, w = r();
      ctx.beginPath(); ctx.arc(x + 1.5 * Math.sin(t * 0.4 + i), y, 0.8 + w * 1.3, 0, 7); ctx.fillStyle = w > 0.55 ? "rgba(255,255,255,.5)" : "rgba(64,66,58,.34)"; ctx.fill();
    }
  }
  // surco oral: del frente a la mitad, hasta el citostoma
  const A = lugar(L, W, PARTES.surcoDesde), C = lugar(L, W, PARTES.citostoma);
  // un canal que baja en diagonal: orillas oscuras y luz en medio; al final, el embudo de la boca (citostoma)
  const canal = () => { ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.quadraticCurveTo(L * 0.2, W * 0.34, C[0] + 4, C[1] - W * 0.04); };
  ctx.lineCap = "round";
  canal(); ctx.lineWidth = W * 0.2; ctx.strokeStyle = `rgba(72,76,66,${0.5 * asoma})`; ctx.stroke();
  canal(); ctx.lineWidth = W * 0.13; ctx.strokeStyle = `rgba(226,229,216,${0.6 * asoma})`; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(C[0] + 5, C[1] - W * 0.1); ctx.lineTo(C[0] - 12, C[1] - W * 0.2); ctx.lineTo(C[0] + 2, C[1] + W * 0.08); ctx.closePath();
  ctx.fillStyle = `rgba(60,62,54,${0.6 * asoma})`; ctx.fill();
  // núcleos
  const M = lugar(L, W, PARTES.macro), mi = lugar(L, W, PARTES.micro);
  ctx.beginPath(); ctx.ellipse(M[0], M[1], PARTES.macro.a * L, PARTES.macro.b * W / 2, 0.25, 0, 7);
  ctx.fillStyle = "rgba(108,106,112,.42)"; ctx.fill(); ctx.lineWidth = Math.max(0.9, 1.1 * px); ctx.strokeStyle = "rgba(60,58,62,.62)"; ctx.stroke();
  ctx.beginPath(); ctx.arc(mi[0], mi[1], PARTES.micro.r, 0, 7); ctx.fillStyle = "rgba(70,64,58,.6)"; ctx.fill();
  // vacuolas de alimento, con su levadura teñida
  for (const a of p.alimento) {
    const g = lugarAlimento(a.q), [x, y] = lugar(L, W, g), rr = a.r * g.s;
    ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.fillStyle = "rgba(226,104,128,.55)"; ctx.fill();
    ctx.lineWidth = Math.max(0.7, 0.9 * px); ctx.strokeStyle = "rgba(120,40,62,.6)"; ctx.stroke();
    if (nivel !== "ligera") for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(x + Math.cos(a.giro + k * 2.1) * rr * 0.42, y + Math.sin(a.giro + k * 2.1) * rr * 0.42, rr * 0.3, 0, 7); ctx.fillStyle = "rgba(196,48,84,.75)"; ctx.fill(); }
  }
  // vacuolas contráctiles: los canales se hinchan mientras juntan agua y se la pasan a la vacuola, que crece y se vacía
  for (const [k, P] of [[0, PARTES.vacAdelante], [1, PARTES.vacAtras]]) {
    const v = p.vac[k], [x, y] = lugar(L, W, P);
    const lleno = v.sistole > 0 ? v.lleno * v.sistole : v.lleno, rv = PARAM.radioVacuola * Math.sqrt(Math.max(0, lleno));
    const canal = v.sistole > 0 ? 1 : 0.35 + 0.65 * Math.max(0, 1 - lleno * 1.6);       // gordos al empezar, delgados cuando ya pasaron el agua
    ctx.beginPath();
    for (let c = 0; c < CANALES; c++) {
      const a = (c / CANALES) * 6.283 + k, r0 = PARAM.radioVacuola + 1.5, r1 = r0 + 13, an = 0.2 * canal;
      ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0);
      ctx.quadraticCurveTo(x + Math.cos(a + an) * (r0 + 6), y + Math.sin(a + an) * (r0 + 6), x + Math.cos(a) * r1, y + Math.sin(a) * r1);
      ctx.quadraticCurveTo(x + Math.cos(a - an) * (r0 + 6), y + Math.sin(a - an) * (r0 + 6), x + Math.cos(a) * r0, y + Math.sin(a) * r0);
    }
    ctx.fillStyle = "rgba(246,250,252,.86)"; ctx.fill(); ctx.lineWidth = Math.max(0.6, 0.8 * px); ctx.strokeStyle = "rgba(70,84,92,.55)"; ctx.stroke();
    if (rv > 0.6) { ctx.beginPath(); ctx.arc(x, y, rv, 0, 7); ctx.fillStyle = "rgba(250,253,255,.95)"; ctx.fill(); ctx.lineWidth = Math.max(0.8, px); ctx.strokeStyle = "rgba(60,76,86,.7)"; ctx.stroke(); }
  }
  ctx.restore();
  // película (el contorno), encima
  if (nivel !== "ligera") { cuerpo(); ctx.lineWidth = Math.max(3.4, 4 * px); ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.stroke(); }   // la orilla brilla, como en la foto
  cuerpo(); ctx.lineWidth = Math.max(1.4, 1.6 * px); ctx.strokeStyle = "rgba(48,52,46,.88)"; ctx.stroke();
  ctx.restore();
}

// Pinta el campo en un lienzo cuadrado de lado 2R. o: punto de la muestra (µm) bajo el objetivo (lo mueve el carro).
export function pintarCampo(ctx, { R, campo = CAMPO_40X, o, paramecios, fondo, levadura = 0, flujo = 0, nivel = "alta", t = 0 }) {
  const s = (2 * R) / campo, m = campo / 2;
  ctx.save();
  ctx.beginPath(); ctx.arc(R, R, R, 0, 7); ctx.clip();
  if (nivel === "ligera") { ctx.fillStyle = "#EEF1E8"; ctx.fillRect(0, 0, 2 * R, 2 * R); }
  else { const g = ctx.createRadialGradient(R, R, 0, R, R, R); g.addColorStop(0, "#F8FAF3"); g.addColorStop(0.75, "#ECF0E4"); g.addColorStop(1, "#D2D8C8"); ctx.fillStyle = g; ctx.fillRect(0, 0, 2 * R, 2 * R); }
  ctx.translate(R, R); ctx.scale(-s, -s); ctx.translate(-o.x, -o.y);      // invertida; el carro mueve la muestra
  const px = 1 / s;
  ctx.lineJoin = "round"; ctx.lineCap = "round";
  pintarFondo(ctx, fondo, o, m, nivel);
  if (levadura > 0.02) {                                                 // levadura teñida que trae el agua: bolitas rosadas
    const N = Math.round(34 * Math.min(1, levadura));
    for (let i = 0; i < N; i++) {
      const bx = ((i * 197.3 + t * flujo * 0.25) % 620 + 620) % 620 - 310, by = ((i * 131.7) % 560) - 280 + 6 * Math.sin(t * 0.7 + i);
      ctx.beginPath(); ctx.ellipse(o.x + bx, o.y + by, 3.4, 2.7, i, 0, 7); ctx.fillStyle = "rgba(214,72,104,.78)"; ctx.fill();
    }
  }
  for (const p of paramecios) if (Math.abs(p.x - o.x) < m + p.largo && Math.abs(p.y - o.y) < m + p.largo) pintarParamecio(ctx, p, nivel, t, px);
  ctx.restore();
  ctx.save();
  ctx.beginPath(); ctx.arc(R, R, R, 0, 7); ctx.clip();
  if (nivel !== "ligera") { const g = ctx.createRadialGradient(R, R, R * 0.62, R, R, R); g.addColorStop(0, "rgba(30,40,20,0)"); g.addColorStop(1, "rgba(30,40,20,.3)"); ctx.fillStyle = g; ctx.fillRect(0, 0, 2 * R, 2 * R); }
  ctx.restore();
}
export function reduccionPorFoco(foco) { return 1 + Math.min(1, Math.abs(foco - 0.5) * 2.4) * 7; }

// punto de la muestra (µm) → marco del cuerpo de p (ya con el volteo del giro)
export function alCuerpo(p, x, y) {
  const dx = x - p.x, dy = y - p.y, c = Math.cos(p.ang), s = Math.sin(p.ang);
  return [dx * c + dy * s, (-dx * s + dy * c) * (Math.sin(p.giro) >= 0 ? 1 : -1)];
}
export function delCuerpo(p, bx, by) {
  const y = by * (Math.sin(p.giro) >= 0 ? 1 : -1), c = Math.cos(p.ang), s = Math.sin(p.ang);
  return { x: p.x + bx * c - y * s, y: p.y + bx * s + y * c };
}
// Qué parte de qué paramecio hay en un punto de la muestra (µm). Regresa { texto, paramecio } o null.
export function parteEn(paramecios, x, y) {
  for (const p of paramecios) {
    const L = p.largo, W = L * PARAM.ancho / PARAM.largo, [bx, by] = alCuerpo(p, x, y), s = bx / L + 0.5;
    if (s < -0.1 || s > 1.08) continue;
    const w = medioAncho(Math.max(0.001, Math.min(0.999, s))) * W / 2, fuera = Math.abs(by) - w;
    if (fuera > CILIO + 4 || (s < 0 && Math.abs(by) > 8) || (s > 1 && Math.abs(by) > 8)) continue;
    const cerca = (P, r) => { const [qx, qy] = lugar(L, W, P); return Math.hypot(bx - qx, by - qy) < r; };
    let texto;
    if (fuera > 1.5 || s <= 0 || s >= 1) texto = "Cilios";
    else if (cerca(PARTES.vacAdelante, 13) || cerca(PARTES.vacAtras, 13)) texto = "Vacuola contráctil";
    else if (p.alimento.some((a) => cerca(lugarAlimento(a.q), a.r + 3))) texto = "Vacuola de alimento";
    else if (cerca(PARTES.micro, 5.5)) texto = "Micronúcleo";
    else if (Math.hypot((bx - lugar(L, W, PARTES.macro)[0]) / (PARTES.macro.a * L + 2), (by - lugar(L, W, PARTES.macro)[1]) / (PARTES.macro.b * W / 2 + 2)) < 1) texto = "Macronúcleo";
    else if (fuera > -3) texto = "Película";
    else if (s > 0.42 && s < 0.95 && by > w * 0.12) texto = "Surco oral";
    else texto = "Citoplasma";
    return { texto, paramecio: p };
  }
  return null;
}
// Punto de la muestra (µm) de una parte de un paramecio: para las pruebas y para Guíame.
export function puntoDe(p, parte) {
  const L = p.largo, W = L * PARAM.ancho / PARAM.largo;
  const P = parte === "vacuola" ? PARTES.vacAdelante : parte === "macro" ? PARTES.macro : parte === "surco" ? { u: 0.2, w: 0.5 } : { u: -0.4, w: 0 };
  const [bx, by] = lugar(L, W, P);
  return delCuerpo(p, bx, by);
}
