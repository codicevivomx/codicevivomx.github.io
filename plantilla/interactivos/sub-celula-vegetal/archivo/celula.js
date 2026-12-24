// Sub-simulador «Célula vegetal» (prototipo, carril B, 20 dic 2026). Diseño: docs/sub-simuladores.md §1.
// Arriba, el ocular a 40× (campo de 450 µm, imagen invertida como en el microscopio) con células de epidermis de cebolla
// morada viva; abajo, la laminilla en la mesa, el gotero, los dos frascos y el papel filtro. El agua con sal se pone con
// el gotero en la orilla izquierda del cubreobjetos y corre solo si un papel filtro jala de la orilla derecha: cuando
// llega a las células del ocular, la membrana se despega de la pared (plasmólisis). Con agua de la llave regresa.
// Gestos (lección 14):
//   - gotero: un dedo lo toma del bulbo y lo lleva; soltarlo sobre un frasco lo carga. Dejarlo quieto (sin soltar) es
//     apretar el bulbo: cae una gota cada 0.6 s mientras sigas quieto. Donde caiga, ahí queda (orilla, vidrio o mesa).
//   - papel filtro: un dedo arrastra una tira de la pila hasta tocar la orilla derecha. Empapado ya no jala: se quita
//     arrastrándolo fuera y se toma otra de la pila.
//   - micrométrico: arrastre vertical sobre la perilla (derecha del ocular): arriba = plano de arriba.
//   - tocar una parte de la célula del ocular dice su nombre.
// Tres niveles (ligera, alta, deluxe): cambia el dibujo, nunca lo que se hace (docs/tlahcuilo.md).
import { instalarAvisos, proteger, reportar } from "../../kit/aviso-error.js";
import { contexto2d } from "../../kit/lienzo-seguro.js";
import { PARAM, crearCelula, pasoCelula, crearPorta, echarGota, pasoPorta, concentracionEn, frente } from "../comun/osmosis.js";

instalarAvisos("sub-celula-vegetal");

const TINTA = "#3A2716", TINTA_SUAVE = "#7A6248", PAPEL = "#EFE3C8", LUZ = "#F8F1DE";
const $ = (id) => /** @type {any} */ (document.getElementById(id));
// lienzos «blandos» (se pintan en el procesador): es dibujo 2D chico y así no depende de la tarjeta de video del cel
// (kit/lienzo-seguro.js); ?blando=0 los regresa a la tarjeta de video, para comparar
const BLANDO = new URLSearchParams(location.search).get("blando") !== "0";
const lienzoEl = $("lienzo"), principal = contexto2d(lienzoEl, BLANDO);
let ctx = principal;                         // se cambia a la capa del ocular mientras se repinta (ver pintarCapa)
const q = new URLSearchParams(location.search);

// ---------------------------------------------------------------- estado
const NIVELES = ["ligera", "alta", "deluxe"];
// sin elegir: alta, o ligera en un equipo débil (4 núcleos o menos, o 4 GB o menos), que con alta baja de 30 cuadros
const debil = (navigator.hardwareConcurrency || 8) <= 4 || (/** @type {any} */ (navigator).deviceMemory || 8) <= 4;
let calidad = q.get("calidad") || (() => { try { return localStorage.getItem("cv-sub-calidad"); } catch { return null; } })() || (debil ? "ligera" : "alta");
if (!NIVELES.includes(calidad)) calidad = "alta";
$("calidad").value = calidad;

const porta = crearPorta();
const MIRA_MM = PARAM.anchoMm / 2;           // el objetivo mira el centro del cubreobjetos
let foco = 0.5;                              // 0 = plano de arriba, 1 = de abajo; el núcleo está a 0.5
let entrada = 0;                             // 0 → 1: la vista llega de 10× a 40× (nada aparece de la nada)
let flujo = 0, t = 0, listo = false;
const tocadas = new Set();
let etiqueta = null;                         // { texto, x, y (µm), hasta }
const manchas = [];                          // gotas que cayeron fuera de la orilla: { x, y } en px de la mesa
const usados = [];                           // papeles empapados que se quitaron
const caidas = [];                           // gotas cayendo: { x, y, vy, destino }
const gotero = { x: 0, y: 0, tipo: "sal", gotas: 10, enFrasco: "sal", apretando: false, desde: 0, ultima: 0 };
const papel = { x: 0, y: 0, enPila: true };
let arrastre = null;

function azar(semilla) {                     // mulberry32: mismo dibujo siempre
  let a = semilla >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let x = a; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
}

// ---------------------------------------------------------------- células (µm; origen = centro del campo)
// tamaños del dibujo del microscopio (celulas.js, crearCebolla): 140–380 × 44–84 µm, núcleo de radio 8–11.5 µm
const celulas = [];
{
  const r = azar(20261220);
  for (let y = -1000; y < 1000;) {
    const alto = 44 + r() * 40;
    for (let x = -1150 - r() * 300; x < 1150;) {
      const largo = 140 + r() * 240 * (r() < 0.12 ? 1.6 : 1);
      const j = () => (r() - 0.5) * 6;
      celulas.push({
        x, y, w: largo, h: alto, esq: [j(), j(), j(), j(), j(), j(), j(), j()],
        nx: 0.25 + r() * 0.5, lado: r() < 0.5 ? -1 : 1, nr: 8 + r() * 3.5, giro: r() * 6.28,
        hacia: r() < 0.5 ? -1 : 1, gran: Array.from({ length: 12 }, () => r()),
        fis: crearCelula(PARAM.n * (0.88 + 0.24 * r())),
      });
      x += largo;
    }
    y += alto;
  }
}
const central = celulas.find((c) => c.x <= 0 && c.x + c.w > 0 && c.y <= 0 && c.y + c.h > 0) || celulas[0];

// ---------------------------------------------------------------- medidas de la pantalla (px CSS)
let W = 0, H = 0, dpr = 1, L = null;
function medir() {
  const r = lienzoEl.getBoundingClientRect();
  W = Math.max(1, r.width); H = Math.max(1, r.height);
  dpr = Math.min(window.devicePixelRatio || 1, calidad === "ligera" ? 1 : calidad === "alta" ? 2 : 3);
  lienzoEl.width = Math.round(W * dpr); lienzoEl.height = Math.round(H * dpr);
  const ocH = H * 0.56, R = Math.min(W * 0.44, ocH * 0.46);
  const s = (W * 0.92) / 75;                                     // portaobjetos de 75 × 25 mm (verificar), px por mm
  const portaX = W * 0.04, portaY = ocH + 14, portaH = 25 * s;
  const cubX = portaX + (75 - PARAM.anchoMm) / 2 * s, cubY = portaY + (25 - PARAM.anchoMm) / 2 * s;
  const filaY = Math.min(H - 40, portaY + portaH + (H - portaY - portaH) / 2 + 8);
  L = {
    ocH, R, cx: W / 2, cy: ocH / 2,
    perilla: { x: W - 30, y: ocH - 30, r: 22 },
    s, portaX, portaY, portaH, cubX, cubY, cubL: PARAM.anchoMm * s,
    frascos: { sal: { x: W * 0.12, y: filaY }, llave: { x: W * 0.3, y: filaY } },
    pila: { x: W * 0.72, y: filaY + 6 },
    usados: { x: W * 0.88, y: filaY + 6 },
  };
  if (gotero.enFrasco) ponerEnFrasco(gotero.enFrasco);
  if (papel.enPila) { papel.x = L.pila.x - 22; papel.y = L.pila.y; }
}
// el gotero se guarda por su punta; el bulbo está 62 px arriba
const BULBO = 62;
function ponerEnFrasco(cual) { const f = L.frascos[cual]; gotero.x = f.x; gotero.y = f.y + 10; gotero.enFrasco = cual; }
const orillaIzq = () => ({ x: L.cubX, y: L.cubY + L.cubL / 2 });
const orillaDer = () => ({ x: L.cubX + L.cubL, y: L.cubY + L.cubL / 2 });
function goteroEnOrilla() {
  const o = orillaIzq();
  return Math.abs(gotero.x - o.x) < 3 * L.s + 8 && gotero.y > L.cubY - 6 && gotero.y < L.cubY + L.cubL + 6;
}
function papelTocando() {
  const o = orillaDer();
  return !papel.enPila && Math.abs(papel.x - o.x) < 2.5 * L.s + 6 && papel.y > L.cubY - 4 && papel.y < L.cubY + L.cubL + 4;
}

// ---------------------------------------------------------------- física (cada cuadro)
function paso(dt) {
  t += dt;
  entrada = Math.min(1, entrada + dt / 1.6);
  porta.papel.puesto = papelTocando();
  flujo = pasoPorta(porta, dt);
  for (const c of celulas) {
    if (Math.abs(c.x) > 700 || Math.abs(c.y) > 500) continue;   // solo las que se pueden ver
    pasoCelula(c.fis, concentracionEn(porta, MIRA_MM + (c.x + c.w / 2) / 1000), dt);
  }
  // apretar: el gotero quieto mientras se sostiene
  if (arrastre?.que === "gotero" && !enFrasco(gotero.x, gotero.y)) {     // dentro de un frasco, apretar no tira nada
    const real = reloj(), quieto = real - arrastre.movio > 0.35;      // tiempo del dedo (real), no el simulado
    if (quieto && !gotero.apretando) { gotero.apretando = true; gotero.ultima = real - 1; }
    if (!quieto) gotero.apretando = false;
    if (gotero.apretando && real - gotero.ultima >= 0.6) { gotero.ultima = real; soltarGota(); }
  } else gotero.apretando = false;
  for (let i = caidas.length - 1; i >= 0; i--) {
    const g = caidas[i]; g.vy += 1400 * dt; g.y += g.vy * dt;
    if (g.y >= g.hasta) {
      caidas.splice(i, 1);
      if (g.orilla) echarGota(porta, g.c); else manchas.push({ x: g.x, y: g.hasta, r: 4 + Math.random() * 2 });
      if (manchas.length > 30) manchas.shift();
    }
  }
}
function reloj() { return performance.now() / 1000; }
function soltarGota() {
  if (gotero.gotas <= 0) { decir("El gotero está vacío: suéltalo en un frasco para cargarlo."); return; }
  gotero.gotas--;
  const orilla = goteroEnOrilla();
  caidas.push({ x: gotero.x, y: gotero.y, vy: 0, hasta: gotero.y + 12, orilla, c: gotero.tipo === "sal" ? PARAM.cSal : PARAM.cLlave });
}

// ---------------------------------------------------------------- dibujo
// azulejos que se hacen una vez: grano de papel y fibras de celulosa (45°, separadas 7 y 9 µm: el azulejo de 63 empata)
let grano = null, fibras = null;
function azulejoGrano() {
  if (grano) return grano;
  const c = document.createElement("canvas"); c.width = c.height = 96;
  const g = c.getContext("2d"), r = azar(7);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(58,39,22,${0.025 + r() * 0.05})`; g.fillRect(r() * 96, r() * 96, 1, 1); }
  return (grano = c);
}
function azulejoFibras() {
  if (fibras) return fibras;
  const c = document.createElement("canvas"); c.width = c.height = 63;
  const g = c.getContext("2d"); g.strokeStyle = TINTA; g.lineWidth = 0.6; g.beginPath();
  for (let k = -63; k <= 126; k += 7) { g.moveTo(k, 0); g.lineTo(k - 63, 63); }
  for (let k = -63; k <= 126; k += 9) { g.moveTo(k, 0); g.lineTo(k + 63, 63); }
  g.stroke();
  return (fibras = c);
}
const patronGrano = () => ctx.createPattern(azulejoGrano(), "repeat");
let fondoPuesto = "";
function ponerFondo() {                                // el papel va de fondo del lienzo (CSS): no se repinta en cada cuadro
  const quiere = calidad === "ligera" ? "liso" : "grano";
  if (quiere === fondoPuesto) return;
  fondoPuesto = quiere;
  lienzoEl.style.backgroundColor = PAPEL;
  lienzoEl.style.backgroundImage = quiere === "grano" ? `url(${azulejoGrano().toDataURL()})` : "none";
}
const borroso = (plano) => Math.min(1, Math.abs(foco - plano) * 3);
function conFoco(b, fn) {
  ctx.save();
  ctx.globalAlpha *= 1 - 0.6 * b;
  if (calidad === "deluxe" && b > 0.05) { ctx.shadowBlur = b * 10; ctx.shadowColor = "rgba(58,39,22,.35)"; }
  fn(b); ctx.restore();
}
function rectRedondo(x, y, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
// protoplasto de una célula (µm, coordenadas del mundo): se encoge más a lo largo que a lo ancho y se redondea
function protoplasto(c) {
  const V = c.fis.V, P = 2.2, wi = c.w - 2 * P, hi = c.h - 2 * P;
  const sx = Math.pow(V, 0.62), sy = Math.pow(V, 0.23), pw = wi * sx, ph = hi * sy;
  const x = c.x + P + (wi - pw) / 2 + c.hacia * (wi - pw) * 0.3, y = c.y + P + (hi - ph) / 2;
  return { x, y, w: pw, h: ph, r: Math.min(pw, ph) / 2 * Math.min(1, Math.sqrt(1 - V) * 1.6) + 1.5 };
}
function nucleo(c, p) {
  const nr = c.nr, x = p.x + Math.max(nr + 2, Math.min(p.w - nr - 2, p.w * c.nx)), y = c.lado < 0 ? p.y + nr + 1.2 : p.y + p.h - nr - 1.2;
  return { x, y, r: nr };
}

function dibujarOcular() {
  const { cx, cy, R } = L;
  const campo = 450 / (entrada < 1 ? Math.pow(4, 1 - easeInOut(entrada)) : 1);   // de 1800 µm (10×) a 450 µm (40×)
  const s = (2 * R) / campo;
  // aro del ocular y la capa de células (se repinta solo si algo cambió: foco, volúmenes, nivel, tamaño)
  ctx.beginPath(); ctx.arc(cx, cy, R + 7, 0, 7); ctx.fillStyle = TINTA; ctx.fill();
  // lo que cambia de golpe (foco, nivel, acercamiento) repinta ya; lo que cambia poco a poco (volúmenes, ciclosis), a
  // lo más 12 veces por segundo: el peor celular no repinta 40 células en cada cuadro (lección 4)
  const fija = `${campo.toFixed(1)}|${foco.toFixed(3)}|${calidad}|${L.R}|${dpr}`, lenta = firmaLenta(campo);
  if (!capa || fija !== firmaCapa || ((lenta !== firmaLentaCapa || peorCaso) && reloj() - capaHecha > 1 / 12)) {
    pintarCapa(campo, s); firmaCapa = fija; firmaLentaCapa = lenta; capaHecha = reloj();
  }
  ctx.drawImage(capa, cx - R, cy - R, 2 * R, 2 * R);
  // motas que arrastra el agua (se ven correr cuando el papel jala); imagen invertida: x = cx − x·s, y = cy − y·s
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
  ctx.translate(cx, cy); ctx.scale(-s, -s);
  ctx.fillStyle = "rgba(58,39,22,.45)";
  const v = flujo * PARAM.tiraMm * 1000;             // µm/s
  for (let i = 0; i < 26; i++) {
    const base = ((i * 97.3) % 900) - 450, y = ((i * 61.7) % 440) - 220;
    const x = ((base + t * (v + 6 * Math.sin(i)) + 450) % 900 + 900) % 900 - 450;
    const lar = Math.min(60, v * 0.03 + 2);
    ctx.fillRect(x - lar, y, lar, 2.2);
  }
  ctx.restore();
  dibujarEtiquetaYPerilla(s);
}
let capa = null, firmaCapa = "", firmaLentaCapa = "", capaHecha = 0;
function firmaLenta(campo) {
  let sv = 0;
  for (const c of celulas) if (visible(c, campo)) sv += c.fis.V;
  const gran = calidad === "ligera" ? 0 : Math.floor(t * 5);       // los granitos de la ciclosis avanzan 5 veces por segundo
  return `${sv.toFixed(3)}|${gran}`;
}
function pintarCapa(campo, s) {
  const R = L.R, lado = Math.max(1, Math.ceil(2 * R * dpr));
  if (!capa || capa.width !== lado) { capa = document.createElement("canvas"); capa.width = capa.height = lado; }
  const g = contexto2d(capa, BLANDO); ctx = g;
  try {
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, 2 * R, 2 * R);
    g.save();
    g.beginPath(); g.arc(R, R, R, 0, 7); g.clip();
    g.fillStyle = LUZ; g.fillRect(0, 0, 2 * R, 2 * R);
    g.translate(R, R); g.scale(-s, -s);
    dibujarCelulas(campo, s);
    g.restore();
    if (calidad !== "ligera") {
      g.save(); g.beginPath(); g.arc(R, R, R, 0, 7); g.clip(); g.fillStyle = patronGrano(); g.fillRect(0, 0, 2 * R, 2 * R);
      const v = g.createRadialGradient(R, R, R * 0.6, R, R, R); v.addColorStop(0, "rgba(58,39,22,0)"); v.addColorStop(1, "rgba(58,39,22,.28)");
      g.fillStyle = v; g.fillRect(0, 0, 2 * R, 2 * R); g.restore();
    }
  } finally { ctx = principal; }
}
function dibujarCelulas(campo, s) {
  if (calidad === "deluxe") {                         // la capa de células de abajo, desenfocada
    ctx.save(); ctx.globalAlpha = 0.18; ctx.translate(37, 23);
    ctx.strokeStyle = TINTA; ctx.lineWidth = 6 / s;
    for (const c of celulas) if (visible(c, campo)) { ctx.strokeRect(c.x, c.y, c.w, c.h); }
    ctx.restore();
  }
  for (const c of celulas) if (visible(c, campo)) dibujarCelula(c, s);
}
function dibujarEtiquetaYPerilla(s) {
  const { cx, cy } = L;
  // etiqueta de la parte tocada
  if (etiqueta && reloj() < etiqueta.hasta) {
    const px = cx - etiqueta.x * s, py = cy - etiqueta.y * s;
    const tx = Math.max(8, Math.min(W - 8, px + (px < cx ? 30 : -30))), ty = py - 34;
    ctx.save(); ctx.strokeStyle = TINTA; ctx.fillStyle = TINTA; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(tx, ty + 6); ctx.stroke();
    ctx.beginPath(); ctx.arc(px, py, 3, 0, 7); ctx.fill();
    ctx.font = "600 14px system-ui, sans-serif"; ctx.textAlign = px < cx ? "left" : "right";
    const m = ctx.measureText(etiqueta.texto).width, bx = ctx.textAlign === "left" ? tx - 4 : tx - m - 4;
    ctx.fillStyle = "rgba(248,241,222,.92)"; ctx.fillRect(Math.max(2, Math.min(W - m - 10, bx)), ty - 14, m + 8, 20);
    ctx.fillStyle = TINTA; ctx.textAlign = "left"; ctx.fillText(etiqueta.texto, Math.max(6, Math.min(W - m - 6, bx + 4)), ty + 1);
    ctx.restore();
  }
  // micrométrico
  const p = L.perilla;
  ctx.save(); ctx.translate(p.x, p.y);
  ctx.beginPath(); ctx.arc(0, 0, p.r, 0, 7); ctx.fillStyle = "#D8C49A"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = TINTA; ctx.stroke();
  ctx.rotate(foco * Math.PI * 4);
  for (let i = 0; i < 16; i++) { ctx.rotate(Math.PI / 8); ctx.beginPath(); ctx.moveTo(p.r - 6, 0); ctx.lineTo(p.r - 1, 0); ctx.stroke(); }
  ctx.restore();
  ctx.fillStyle = TINTA_SUAVE; ctx.font = "11px system-ui, sans-serif"; ctx.textAlign = "center";
  ctx.fillText("micrométrico", p.x - 6, p.y - p.r - 6);
}
const easeInOut = (x) => x * x * (3 - 2 * x);
function visible(c, campo) { const m = campo / 2 + 20; return c.x < m && c.x + c.w > -m && c.y < m && c.y + c.h > -m; }

function dibujarCelula(c, s) {
  const px = 1 / s, V = c.fis.V, P = protoplasto(c), N = nucleo(c, P);
  // pared (siempre nítida: es vertical y se ve en todos los planos)
  const e = c.esq;
  ctx.beginPath();
  ctx.moveTo(c.x + e[0], c.y + e[1]); ctx.lineTo(c.x + c.w + e[2], c.y + e[3]);
  ctx.lineTo(c.x + c.w + e[4], c.y + c.h + e[5]); ctx.lineTo(c.x + e[6], c.y + c.h + e[7]); ctx.closePath();
  ctx.lineJoin = "round"; ctx.strokeStyle = TINTA; ctx.globalAlpha = 0.85; ctx.lineWidth = Math.max(1.3 * px, 2.4);
  ctx.stroke();
  if (calidad !== "ligera") { ctx.globalAlpha = 0.25; ctx.lineWidth = Math.max(3.2 * px, 5); ctx.stroke(); }
  ctx.globalAlpha = 1;
  // protoplasto: citoplasma (ribete claro) y vacuola morada, más oscura mientras más pierde agua
  conFoco(borroso(0.5), () => {
    rectRedondo(P.x, P.y, P.w, P.h, P.r);
    ctx.fillStyle = "rgba(226,210,170,.9)"; ctx.fill();
    ctx.lineWidth = Math.max(0.8 * px, 0.7); ctx.strokeStyle = "rgba(58,39,22,.7)"; ctx.stroke();   // membrana
    const a = Math.min(0.85, 0.3 / V);
    const vx = P.x + 2.4, vy = P.y + 2.4, vw = P.w - 4.8, vh = P.h - 4.8;
    rectRedondo(vx, vy, vw, vh, Math.max(0, P.r - 2.4));
    if (calidad === "ligera") ctx.fillStyle = `rgba(140,62,128,${a})`;
    else {
      const g = ctx.createRadialGradient(vx + vw / 2, vy + vh / 2, 0, vx + vw / 2, vy + vh / 2, Math.max(vw, vh) / 1.6);
      g.addColorStop(0, `rgba(170,92,150,${a * 0.75})`); g.addColorStop(0.7, `rgba(140,62,128,${a})`); g.addColorStop(1, `rgba(110,45,105,${Math.min(0.95, a * 1.2)})`);
      ctx.fillStyle = g;
    }
    ctx.fill();
    if (calidad !== "ligera") {                       // granitos del citoplasma que circulan (ciclosis)
      ctx.fillStyle = "rgba(58,39,22,.55)";
      const per = 2 * (P.w + P.h) - 6;
      for (let i = 0; i < c.gran.length; i++) {
        const u = ((c.gran[i] + t * 0.012 * (i % 2 ? 1 : 0.8)) % 1) * per;
        const [gx, gy] = enBorde(P, u, 1.2);
        ctx.beginPath(); ctx.arc(gx, gy, 0.9, 0, 7); ctx.fill();
      }
    }
  });
  conFoco(borroso(0.5), () => {                     // núcleo con su nucléolo
    ctx.beginPath(); ctx.ellipse(N.x, N.y, N.r, N.r * 0.8, c.giro, 0, 7);
    ctx.fillStyle = calidad === "ligera" ? "rgba(196,170,120,.95)" : "rgba(206,180,128,.95)"; ctx.fill();
    ctx.lineWidth = Math.max(0.9 * px, 1); ctx.strokeStyle = TINTA; ctx.stroke();
    ctx.beginPath(); ctx.arc(N.x + N.r * 0.2, N.y - N.r * 0.1, N.r * 0.28, 0, 7); ctx.fillStyle = "rgba(58,39,22,.7)"; ctx.fill();
  });
  const bf = 1 - Math.min(1, Math.abs(foco - 0.2) * 4);                       // plano de arriba: fibras de celulosa de la pared
  if (bf > 0.05) {
    ctx.save(); ctx.globalAlpha = bf * 0.5; ctx.fillStyle = ctx.createPattern(azulejoFibras(), "repeat");
    ctx.fillRect(c.x, c.y, c.w, c.h); ctx.restore();
  }
}
function enBorde(P, u, d) {
  const w = P.w - 2 * d, h = P.h - 2 * d, x = P.x + d, y = P.y + d;
  if (u < w) return [x + u, y]; u -= w;
  if (u < h) return [x + w, y + u]; u -= h;
  if (u < w) return [x + w - u, y + h]; u -= w;
  return [x, y + h - Math.min(h, u)];
}

// lo fijo de la mesa (laminilla, frascos, pila de papel y letreros) se pinta una vez por tamaño en su capa
let mesaCapa = null, firmaMesa = "";
function pintarMesaFija() {
  const k = `${W}|${H}|${dpr}`;
  if (mesaCapa && k === firmaMesa) return;
  firmaMesa = k;
  mesaCapa = mesaCapa || document.createElement("canvas");
  mesaCapa.width = Math.round(W * dpr); mesaCapa.height = Math.round(H * dpr);
  const g = contexto2d(mesaCapa, BLANDO); ctx = g;
  try {
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.strokeStyle = TINTA; g.lineWidth = 1; g.beginPath(); g.moveTo(0, L.ocH + 2); g.lineTo(W, L.ocH + 2); g.stroke();
    dibujarMesaFija();
  } finally { ctx = principal; }
}
function dibujarMesaFija() {
  const { s, portaX, portaY, portaH, cubX, cubY, cubL } = L;
  ctx.save();
  // portaobjetos y cubreobjetos
  ctx.fillStyle = "rgba(190,214,214,.35)"; ctx.strokeStyle = TINTA; ctx.lineWidth = 1.5;
  rectRedondo(portaX, portaY, 75 * s, portaH, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "rgba(58,39,22,.08)"; ctx.fillRect(portaX + 2, portaY + 2, 16 * s, portaH - 4);   // la orilla esmerilada
  ctx.fillStyle = "rgba(170,200,205,.35)"; ctx.fillRect(cubX, cubY, cubL, cubL); ctx.strokeRect(cubX, cubY, cubL, cubL);
  // dónde mira el objetivo
  const mx = cubX + MIRA_MM * s, my = cubY + cubL / 2;
  ctx.beginPath(); ctx.arc(mx, my, 6, 0, 7); ctx.lineWidth = 1.5; ctx.strokeStyle = TINTA; ctx.stroke();
  ctx.fillStyle = TINTA_SUAVE; ctx.font = "11px system-ui, sans-serif"; ctx.textAlign = "center";
  ctx.fillText("aquí mira el objetivo", mx, portaY - 3);
  // frascos
  for (const [k, fr] of Object.entries(L.frascos)) {
    ctx.fillStyle = k === "sal" ? "rgba(220,226,230,.9)" : "rgba(196,222,232,.9)"; ctx.strokeStyle = TINTA; ctx.lineWidth = 1.5;
    rectRedondo(fr.x - 17, fr.y - 4, 34, 36, 6); ctx.fill(); ctx.stroke();
    ctx.fillRect(fr.x - 8, fr.y - 12, 16, 9); ctx.strokeRect(fr.x - 8, fr.y - 12, 16, 9);
    ctx.fillStyle = TINTA; ctx.font = "600 10px system-ui, sans-serif"; ctx.textAlign = "center";
    ctx.fillText(k === "sal" ? "agua con sal" : "agua de llave", fr.x, fr.y + 45);
  }
  for (let i = 0; i < 3; i++) tira(L.pila.x - 22, L.pila.y + 6 + i * 3, 0);
  ctx.fillStyle = TINTA_SUAVE; ctx.font = "10px system-ui, sans-serif"; ctx.textAlign = "center";
  ctx.fillText("papel filtro", L.pila.x, L.pila.y + 34);
  ctx.restore();
}
function dibujarMesa() {
  const { s, cubX, cubY, cubL } = L, my = cubY + cubL / 2;
  ctx.save();
  // el agua con sal bajo el cubreobjetos: no se ve; la marcamos con una línea punteada
  const f = frente(porta);
  if (f > 0.3 && f < PARAM.anchoMm) {
    ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = "#9B3D2A"; ctx.beginPath();
    ctx.moveTo(cubX + f * s, cubY + 2); ctx.lineTo(cubX + f * s, cubY + cubL - 2); ctx.stroke(); ctx.restore();
  }
  ctx.font = "11px system-ui, sans-serif"; ctx.textAlign = "center";
  if (f > 0.3 && f < PARAM.anchoMm) { ctx.fillStyle = "#9B3D2A"; ctx.fillText("agua con sal (no se ve)", Math.min(W - 60, cubX + f * s), cubY + cubL + 12); }
  // gota juntada en la orilla izquierda
  if (porta.charco > 0.05) {
    const r = Math.min(4 * s, 2.2 + Math.sqrt(porta.charco) * 2.2);
    ctx.beginPath(); ctx.ellipse(cubX - r * 0.35, my, r, r * 1.5, 0, 0, 7);
    ctx.fillStyle = "rgba(150,190,200,.55)"; ctx.fill(); ctx.strokeStyle = "rgba(58,39,22,.6)"; ctx.lineWidth = 1; ctx.stroke();
  }
  for (const m of manchas) { ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, 7); ctx.fillStyle = "rgba(150,190,200,.45)"; ctx.fill(); }
  // papeles usados y el que se usa
  for (let i = 0; i < Math.min(4, usados.length); i++) tira(L.usados.x - 22, L.usados.y + 6 + i * 4, 1);
  ctx.fillStyle = TINTA_SUAVE; ctx.font = "10px system-ui, sans-serif"; ctx.textAlign = "center";
  if (usados.length) ctx.fillText("usados", L.usados.x, L.usados.y + 34);
  tira(papel.x, papel.y, porta.papel.mojado);
  // gotas cayendo y gotero
  for (const g of caidas) { ctx.beginPath(); ctx.ellipse(g.x, g.y, 2.5, 3.5, 0, 0, 7); ctx.fillStyle = "rgba(120,170,190,.9)"; ctx.fill(); }
  dibujarGotero();
  ctx.restore();
}
function tira(x, y, mojado) {                         // x, y = punta izquierda (la que toca el agua)
  ctx.fillStyle = "#FBF7EE"; ctx.strokeStyle = TINTA; ctx.lineWidth = 1.2;
  ctx.fillRect(x, y - 6, 46, 12); ctx.strokeRect(x, y - 6, 46, 12);
  if (mojado > 0) { ctx.fillStyle = "rgba(120,150,170,.45)"; ctx.fillRect(x, y - 6, 46 * Math.min(1, mojado), 12); }
}
function dibujarGotero() {
  const { x, y } = gotero, ap = gotero.apretando ? 0.7 : 1;
  ctx.save(); ctx.strokeStyle = TINTA; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(x - 3, y - 44); ctx.lineTo(x - 1.2, y); ctx.lineTo(x + 1.2, y); ctx.lineTo(x + 3, y - 44); ctx.closePath();
  ctx.fillStyle = "rgba(210,228,232,.85)"; ctx.fill(); ctx.stroke();
  const nivel = (gotero.gotas / 10) * 30;
  if (nivel > 0) { ctx.fillStyle = gotero.tipo === "sal" ? "rgba(150,170,185,.9)" : "rgba(120,170,200,.9)"; ctx.fillRect(x - 2.2, y - 4 - nivel, 4.4, nivel); }
  ctx.beginPath(); ctx.ellipse(x, y - BULBO + 8, 9 * ap + 2, 14, 0, 0, 7); ctx.fillStyle = "#B4532F"; ctx.fill(); ctx.stroke();
  ctx.restore();
}

// si nada cambió desde el cuadro anterior no se repinta (el celular descansa); peorCaso (pruebas) repinta todo siempre
let firmaCuadro = "", peorCaso = false;
function cuadroCambio() {
  const e = etiqueta && reloj() < etiqueta.hasta ? etiqueta.texto : "";
  const k = [W, H, dpr, calidad, foco, entrada, gotero.x, gotero.y, gotero.gotas, gotero.apretando, papel.x, papel.y, porta.papel.mojado.toFixed(3),
    porta.charco.toFixed(2), frente(porta), caidas.length ? t : 0, manchas.length, usados.length, flujo > 0 ? t : 0, e, firmaLenta(450)].join("|");
  if (k === firmaCuadro && !peorCaso) return false;
  firmaCuadro = k; return true;
}
function pintar() {
  if (!cuadroCambio()) return;
  ponerFondo(); pintarMesaFija();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, lienzoEl.width, lienzoEl.height);
  ctx.drawImage(mesaCapa, 0, 0);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  dibujarOcular();
  dibujarMesa();
}

// ---------------------------------------------------------------- textos
let dicho = null, dichoHasta = 0;
function decir(txt) { dicho = txt; dichoHasta = reloj() + 4; }
function pista() {
  if (dicho && reloj() < dichoHasta) return dicho;
  const cel = central.fis, cFuera = concentracionEn(porta, MIRA_MM);
  if (entrada < 1) return "Acercándose de 10× a 40×…";
  if (cel.recuperada) return "La vacuola volvió a llenar la célula y la empuja contra la pared. Guarda la página en tu cuaderno.";
  if (cel.despegada && cFuera > 0.6) return "Plasmólisis: la membrana se despegó de la pared y la pared no se encogió. Ahora pon agua de la llave por la misma orilla.";
  if (porta.papel.puesto && porta.papel.mojado >= 1) return "El papel ya está empapado y no jala: arrástralo fuera y toma otro de la pila.";
  if (flujo > 0) return "El papel jala: el agua corre bajo el cubreobjetos. Mira el ocular.";
  if (porta.charco > 0 && !porta.papel.puesto) return "El agua no pasa si no jalas del otro lado: arrastra una tira de papel filtro a la orilla derecha del cubreobjetos.";
  if (cel.despegada && porta.charco <= 0) return "Para regresarle el agua: carga el gotero con agua de la llave y repite gota y papel.";
  if (gotero.gotas > 0 && gotero.tipo === "sal") return "Toma el gotero del bulbo, llévalo a la orilla izquierda del cubreobjetos y déjalo quieto: así lo aprietas y cae una gota.";
  return "Carga el gotero: tómalo del bulbo y suéltalo dentro de un frasco.";
}
let ultimaPista = "", ultimaLectura = "";
function textos() {
  const p = pista();
  if (p !== ultimaPista) { $("pista").textContent = p; ultimaPista = p; }
  const cFuera = concentracionEn(porta, MIRA_MM), V = central.fis.V;
  const l = `Junto a la célula: ${cFuera > 0.6 ? "agua con sal" : cFuera > 0.2 ? "agua con un poco de sal" : "agua de la llave"} · protoplasto: ${Math.round(V * 100)} % del espacio de la pared (simulado) · gotero: ${gotero.gotas} gotas de ${gotero.tipo === "sal" ? "agua con sal" : "agua de la llave"}`;
  if (l !== ultimaLectura) { $("lectura").textContent = l; ultimaLectura = l; }
}

// ---------------------------------------------------------------- tocar
function puntoMundo(sx, sy) {
  const s = (2 * L.R) / 450;
  return { x: (L.cx - sx) / s, y: (L.cy - sy) / s };
}
function parteEn(sx, sy) {
  const dx = sx - L.cx, dy = sy - L.cy;
  if (dx * dx + dy * dy > L.R * L.R) return null;
  const { x, y } = puntoMundo(sx, sy);
  const c = celulas.find((k) => x >= k.x && x < k.x + k.w && y >= k.y && y < k.y + k.h);
  if (!c) return null;
  const P = protoplasto(c), N = nucleo(c, P), V = c.fis.V;
  const dPared = Math.min(x - c.x, c.x + c.w - x, y - c.y, c.y + c.h - y);
  let texto;
  if (Math.hypot(x - N.x, y - N.y) < N.r + 1.5) texto = "Núcleo";
  else if (x < P.x || x > P.x + P.w || y < P.y || y > P.y + P.h) texto = dPared < 3.5 ? "Pared celular (de celulosa)" : "Agua de fuera, entre la pared y la membrana";
  else {
    const dP = Math.min(x - P.x, P.x + P.w - x, y - P.y, P.y + P.h - y);
    if (V >= 0.98 && dPared < 3.5) texto = "Pared celular, con la membrana pegada";
    else if (dP < 1.4) texto = "Membrana";
    else if (dP < 3) texto = "Citoplasma";
    else texto = "Vacuola";
  }
  return { texto, x, y };
}
function enGotero(x, y) { return Math.abs(x - gotero.x) < 18 && y > gotero.y - BULBO - 12 && y < gotero.y + 6; }
function enPapel(x, y) { return x > papel.x - 6 && x < papel.x + 52 && Math.abs(y - papel.y) < 14; }
function enPerilla(x, y) { const p = L.perilla; return Math.hypot(x - p.x, y - p.y) < p.r + 14; }
function enFrasco(x, y) { for (const [k, f] of Object.entries(L.frascos)) if (Math.abs(x - f.x) < 24 && y > f.y - 30 && y < f.y + 40) return k; return null; }

lienzoEl.addEventListener("pointerdown", proteger((e) => {
  if (arrastre) return;
  const r = lienzoEl.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  let que = null;
  if (enPerilla(x, y)) que = "perilla";
  else if (enGotero(x, y)) que = "gotero";
  else if (enPapel(x, y)) que = "papel";
  else que = "toque";
  arrastre = { que, id: e.pointerId, x0: x, y0: y, ox: 0, oy: 0, movio: reloj(), f0: foco };
  if (que === "gotero") { arrastre.ox = gotero.x - x; arrastre.oy = gotero.y - y; gotero.enFrasco = null; }
  if (que === "papel") { arrastre.ox = papel.x - x; arrastre.oy = papel.y - y; papel.enPila = false; }
  try { lienzoEl.setPointerCapture(e.pointerId); } catch { /* sin captura */ }
  e.preventDefault();
}, "tocar"));
lienzoEl.addEventListener("pointermove", proteger((e) => {
  const a = arrastre; if (!a || e.pointerId !== a.id) return;
  const r = lienzoEl.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  if (a.que === "perilla") foco = Math.max(0, Math.min(1, a.f0 + (y - a.y0) / 260));   // hacia arriba = plano de arriba
  if (a.que === "gotero") {
    const nx = Math.max(10, Math.min(W - 10, x + a.ox)), ny = Math.max(BULBO + 10, Math.min(H - 4, y + a.oy));
    if (Math.hypot(nx - gotero.x, ny - gotero.y) > 1.5) a.movio = reloj();   // un temblor del dedo no cuenta como mover
    gotero.x = nx; gotero.y = ny;
  }
  if (a.que === "papel") { papel.x = Math.max(4, Math.min(W - 50, x + a.ox)); papel.y = Math.max(L.ocH + 10, Math.min(H - 8, y + a.oy)); }
}, "arrastrar"));
function soltar(e) {
  const a = arrastre; if (!a || e.pointerId !== a.id) return;
  arrastre = null;
  const r = lienzoEl.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  if (a.que === "gotero") {
    const f = enFrasco(gotero.x, gotero.y);
    if (f) { ponerEnFrasco(f); gotero.tipo = f; gotero.gotas = 10; decir(f === "sal" ? "Gotero cargado con agua con sal." : "Gotero cargado con agua de la llave."); }
  }
  if (a.que === "papel" && !papelTocando()) {
    if (porta.papel.mojado > 0) { usados.push(1); porta.papel.mojado = 0; }
    papel.enPila = true; papel.x = L.pila.x - 22; papel.y = L.pila.y;
  }
  if (a.que === "toque" && Math.hypot(x - a.x0, y - a.y0) < 10 && entrada >= 1) {
    const p = parteEn(x, y);
    if (p) { etiqueta = { ...p, hasta: reloj() + 4 }; tocadas.add(p.texto); }
  }
}
lienzoEl.addEventListener("pointerup", proteger(soltar, "soltar"));
lienzoEl.addEventListener("pointercancel", proteger(soltar, "soltar"));

// ---------------------------------------------------------------- controles alternativos (los mismos efectos)
const ALT = {
  "cargar-sal": () => { ponerEnFrasco("sal"); gotero.tipo = "sal"; gotero.gotas = 10; },
  "cargar-llave": () => { ponerEnFrasco("llave"); gotero.tipo = "llave"; gotero.gotas = 10; },
  "gota": () => { const o = orillaIzq(); gotero.enFrasco = null; gotero.x = o.x; gotero.y = o.y - 30; soltarGota(); },
  "papel": () => {
    if (porta.papel.puesto) { if (porta.papel.mojado > 0) usados.push(1); porta.papel.mojado = 0; papel.enPila = true; papel.x = L.pila.x - 22; papel.y = L.pila.y; }
    else { const o = orillaDer(); papel.enPila = false; papel.x = o.x; papel.y = o.y; }
  },
  "foco-arriba": () => { foco = Math.max(0, foco - 0.1); },
  "foco-abajo": () => { foco = Math.min(1, foco + 0.1); },
};
for (const b of document.querySelectorAll("[data-hacer]")) b.addEventListener("click", proteger(() => ALT[/** @type {HTMLElement} */ (b).dataset.hacer]?.(), "control alternativo"));

$("calidad").addEventListener("change", proteger(() => {
  calidad = $("calidad").value; firmaCapa = "";
  try { localStorage.setItem("cv-sub-calidad", calidad); } catch { /* sin almacenamiento */ }
  medir();
}, "calidad"));

// ---------------------------------------------------------------- cuaderno (localStorage «cv-cuaderno», mientras A hace kit/cuaderno.js)
function leerCuaderno() { try { return JSON.parse(localStorage.getItem("cv-cuaderno") || "[]"); } catch { return []; } }
function mostrarCuaderno() {
  const cont = $("paginas"); cont.textContent = "";
  const pags = leerCuaderno();
  if (!pags.length) { const p = document.createElement("p"); p.className = "suave"; p.textContent = "Todavía no guardas ninguna página."; cont.append(p); }
  for (const g of pags.slice().reverse()) {
    const d = document.createElement("div"); d.className = "pagina";
    const img = document.createElement("img"); img.src = g.dibujo; img.alt = "Tu dibujo de la célula";
    const p = document.createElement("p");
    p.textContent = `${g.titulo} · ${new Date(g.fecha).toLocaleString("es-MX")}. Partes que tocaste: ${g.partes.length ? g.partes.join(", ") : "ninguna"}. ${g.plasmolisis ? `Plasmólisis: sí (el protoplasto bajó a ${g.minimo} %).` : "Plasmólisis: todavía no."} ${g.recuperada ? "Le regresaste el agua: sí." : ""}`;
    d.append(img, p); cont.append(d);
  }
  $("cuaderno").showModal();
}
function guardarPagina() {
  const c = document.createElement("canvas"); c.width = c.height = 192;
  const g = c.getContext("2d"), k = dpr, R = L.R;
  g.fillStyle = PAPEL; g.fillRect(0, 0, 192, 192);
  g.drawImage(lienzoEl, (L.cx - R) * k, (L.cy - R) * k, 2 * R * k, 2 * R * k, 0, 0, 192, 192);
  const pags = leerCuaderno();
  pags.push({ pieza: "sub-celula-vegetal", titulo: "Célula de cebolla", fecha: Date.now(), dibujo: c.toDataURL("image/jpeg", 0.7),
    partes: [...tocadas], plasmolisis: central.fis.despegada, recuperada: central.fis.recuperada, minimo: Math.round(central.fis.minV * 100), gotas: porta.gotas });
  try { localStorage.setItem("cv-cuaderno", JSON.stringify(pags.slice(-12))); } catch (err) { reportar(err, "guardar en el cuaderno"); }
  mostrarCuaderno();
}
$("b-cuaderno").addEventListener("click", proteger(mostrarCuaderno, "cuaderno"));
$("b-guardar").addEventListener("click", proteger(guardarPagina, "guardar"));
$("b-cerrar").addEventListener("click", () => $("cuaderno").close());

// ---------------------------------------------------------------- ciclo
let antes = performance.now();
const cuadro = proteger((ahora) => {
  const dt = Math.min(0.05, Math.max(0, (ahora - antes) / 1000)); antes = ahora;
  paso(dt); pintar(); textos();
  requestAnimationFrame(cuadro);
}, "cuadro");
new ResizeObserver(proteger(medir, "medir")).observe(lienzoEl);
medir();
requestAnimationFrame(cuadro);
listo = true;

// gancho para las pruebas (pruebas/probar-sub-celula.mjs): estado y dónde tocar, en px CSS de la página
window.__sub = {
  listo: () => listo && entrada >= 1,
  peorCaso: (si) => { peorCaso = !!si; },
  // ms por vez de cada parte del dibujo (diagnóstico de rendimiento)
  tiempos: (n = 20) => {
    const campo = 450, s = (2 * L.R) / campo, med = (fn) => { const t0 = performance.now(); for (let i = 0; i < n; i++) fn(); return (performance.now() - t0) / n; };
    return { capa: med(() => pintarCapa(campo, s)), cuadro: med(() => { firmaCuadro = ""; pintar(); }), mesa: med(() => { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); dibujarMesa(); }),
      firma: med(() => firmaLenta(450)), fisica: med(() => paso(0)), lado: capa && capa.width, lienzo: [lienzoEl.width, lienzoEl.height] };
  },             // repinta cada cuadro y la capa del ocular 12 veces por segundo
  estado: () => ({ V: central.fis.V, despegada: central.fis.despegada, recuperada: central.fis.recuperada, minV: central.fis.minV,
    gotas: porta.gotas, charco: porta.charco, papel: { ...porta.papel }, frente: frente(porta), cFuera: concentracionEn(porta, MIRA_MM),
    foco, calidad, tocadas: [...tocadas], gotero: { tipo: gotero.tipo, cargadas: gotero.gotas } }),
  puntos: () => {
    const oi = orillaIzq(), od = orillaDer(), P = protoplasto(central), N = nucleo(central, P), s = (2 * L.R) / 450;
    const pant = (x, y) => ({ x: L.cx - x * s, y: L.cy - y * s });
    const r = lienzoEl.getBoundingClientRect(), pg = (o) => o && typeof o.x === "number" ? { ...o, x: o.x + r.left, y: o.y + r.top } : o;
    const sal = {
      bulbo: { x: gotero.x, y: gotero.y - BULBO + 8 }, alBulbo: { dx: 0, dy: -BULBO + 8 },
      frascoSal: L.frascos.sal, frascoLlave: L.frascos.llave, orillaIzq: oi, orillaDer: od,
      papel: { x: papel.x + 20, y: papel.y }, alPapel: { dx: 20, dy: 0 }, perilla: L.perilla,
      nucleo: pant(N.x, N.y), vacuola: pant(P.x + P.w / 2 + (N.x > P.x + P.w / 2 ? -P.w / 4 : P.w / 4), P.y + P.h / 2),
    };
    for (const k of Object.keys(sal)) sal[k] = pg(sal[k]);
    return sal;
  },
};
