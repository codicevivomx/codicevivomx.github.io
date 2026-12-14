// Muestras del estereoscópico: objetos enteros dibujados a escala (mm), vistos desde arriba. Cada muestra tiene capas a
// distintas alturas (la profundidad de foco del estereoscópico es de 2 mm a 20× y 0.8 mm a 40×: a 40× no enfoca todo a
// la vez) y dos acabados por capa:
//   «refleja»  — con la luz de arriba (incidente): colores, brillos y sombras de la superficie;
//   «trasluz» — con la luz de abajo (transmitida): lo opaco se ve negro (silueta) y lo delgado deja pasar luz verde.
// ctx llega en mm, con el origen en el centro de la muestra (x a la derecha, y hacia abajo).

function azar(semilla) {                      // mulberry32: siempre el mismo dibujo
  let a = semilla >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const TAU = Math.PI * 2;

// ---------------------------------------------------------------- hormiga obrera (especie sin identificar, foto del USGS): cabeza y tórax naranjas, gáster gris oscuro, ≈ 8 mm
const HORMIGA = (() => {
  const r = azar(11);
  // patas: [x, y del origen en el tórax, ángulos de fémur, tibia y tarso, largos (mm)] (lado derecho; el izquierdo, espejo)
  const patas = [
    { o: [0.28, -1.15], a: [-0.55, -1.05, -1.35], l: [1.05, 1.0, 0.95] },
    { o: [0.3, -0.55], a: [0.15, 0.55, 0.75], l: [1.15, 1.1, 1.0] },
    { o: [0.28, 0.0], a: [0.75, 1.15, 1.35], l: [1.35, 1.35, 1.2] },
  ];
  const pelos = Array.from({ length: 70 }, () => {
    const enGaster = r() < 0.6, a = r() * TAU, k = Math.sqrt(r());
    return enGaster ? [Math.cos(a) * 0.85 * k, 2.1 + Math.sin(a) * 1.1 * k, a] : [Math.cos(a) * 0.55 * k, -2.25 + Math.sin(a) * 0.55 * k, a];
  });
  return { patas, pelos };
})();

function pataH(ctx, p, s, grosor) {
  let [x, y] = [p.o[0] * s, p.o[1]];
  ctx.beginPath(); ctx.moveTo(x, y);
  p.a.forEach((a, i) => { x += Math.cos(a) * p.l[i] * s; y += Math.sin(a) * p.l[i]; ctx.lineTo(x, y); });
  ctx.lineWidth = grosor; ctx.stroke();
  return [x, y];
}
function antenaH(ctx, s) {               // geniculada: escapo largo y funículo doblado, con maza al final
  ctx.beginPath();
  ctx.moveTo(0.22 * s, -2.75); ctx.lineTo(0.95 * s, -3.35); ctx.quadraticCurveTo(1.0 * s, -3.75, 0.7 * s, -4.3);
  ctx.lineWidth = 0.11; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0.66 * s, -4.36, 0.09, 0.16, 0.4 * s, 0, TAU); ctx.fill();
}
function hormiga(ctx, modo, capa) {
  ctx.lineCap = ctx.lineJoin = "round";
  const silueta = modo === "trasluz";
  if (capa === 0) {                                           // patas y antenas: a ras de la placa
    ctx.strokeStyle = ctx.fillStyle = silueta ? "#000" : "#4a3128";
    for (const s of [1, -1]) {
      for (const p of HORMIGA.patas) pataH(ctx, p, s, 0.13);
      antenaH(ctx, s);
    }
    if (!silueta) {                                           // brillo en las patas (la luz de arriba)
      ctx.strokeStyle = "rgba(230,200,190,.35)";
      for (const s of [1, -1]) for (const p of HORMIGA.patas) pataH(ctx, p, s, 0.035);
    }
    return;
  }
  // cuerpo: cabeza, tórax (mesosoma), pecíolo y pospecíolo (la «cintura») y gáster, ≈ 1.6 mm de alto
  const parte = (fn, c1, c2, cx, cy, rr) => {
    ctx.beginPath(); fn();
    if (silueta) { ctx.fillStyle = "#000"; ctx.fill(); return; }
    const g = ctx.createRadialGradient(cx - rr * 0.35, cy - rr * 0.4, rr * 0.1, cx, cy, rr * 1.15);
    g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fill();
  };
  parte(() => ctx.ellipse(0, 2.15, 0.92, 1.18, 0, 0, TAU), "#6c6870", "#1f1c22", 0, 2.15, 1.1);            // gáster
  parte(() => ctx.ellipse(0, 0.95, 0.3, 0.26, 0, 0, TAU), "#c0722a", "#6a3510", 0, 0.95, 0.3);           // pospecíolo
  parte(() => ctx.ellipse(0, 0.55, 0.22, 0.24, 0, 0, TAU), "#c0722a", "#6a3510", 0, 0.55, 0.25);         // pecíolo
  parte(() => {                                                                                       // tórax
    ctx.moveTo(0, -1.55); ctx.bezierCurveTo(0.5, -1.5, 0.48, -0.75, 0.33, -0.45); ctx.bezierCurveTo(0.26, -0.1, 0.32, 0.2, 0.18, 0.38);
    ctx.lineTo(-0.18, 0.38); ctx.bezierCurveTo(-0.32, 0.2, -0.26, -0.1, -0.33, -0.45); ctx.bezierCurveTo(-0.48, -0.75, -0.5, -1.5, 0, -1.55);
  }, "#f7c04a", "#c27a18", 0, -0.6, 0.9);
  parte(() => {                                                                                       // cabeza (cuadrada) con mandíbulas
    ctx.moveTo(-0.62, -1.75); ctx.quadraticCurveTo(-0.72, -2.4, -0.55, -2.85); ctx.lineTo(0.55, -2.85);
    ctx.quadraticCurveTo(0.72, -2.4, 0.62, -1.75); ctx.quadraticCurveTo(0, -1.55, -0.62, -1.75);
  }, "#f59a3a", "#b0501a", 0, -2.3, 0.75);
  ctx.strokeStyle = ctx.fillStyle = silueta ? "#000" : "#5a2a12";
  for (const s of [1, -1]) {                                                                          // mandíbulas
    ctx.beginPath(); ctx.moveTo(0.42 * s, -2.82); ctx.quadraticCurveTo(0.45 * s, -3.15, 0.08 * s, -3.18); ctx.lineWidth = 0.12; ctx.stroke();
  }
  if (silueta) {                                                                                      // a trasluz se ven los pelos del borde
    ctx.strokeStyle = "#000"; ctx.lineWidth = 0.025;
    for (const [x, y, a] of HORMIGA.pelos) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 0.22, y + Math.sin(a) * 0.22); ctx.stroke(); }
    return;
  }
  ctx.fillStyle = "#1b0d08";                                                                          // ojos compuestos
  for (const s of [1, -1]) { ctx.beginPath(); ctx.ellipse(0.6 * s, -2.25, 0.11, 0.17, 0, 0, TAU); ctx.fill(); }
  ctx.fillStyle = "rgba(255,255,255,.6)";
  for (const s of [1, -1]) { ctx.beginPath(); ctx.arc(0.58 * s, -2.31, 0.035, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = "rgba(60,20,8,.55)"; ctx.lineWidth = 0.02;                                         // rugosidad de la cabeza y el tórax
  for (let k = -5; k <= 5; k++) { ctx.beginPath(); ctx.moveTo(k * 0.1, -2.75); ctx.quadraticCurveTo(k * 0.12, -2.25, k * 0.09, -1.8); ctx.stroke(); }
  for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * 0.09, -1.45); ctx.lineTo(k * 0.07, -0.5); ctx.stroke(); }
  ctx.strokeStyle = "rgba(255,225,190,.55)"; ctx.lineWidth = 0.022;                                    // pelos claros
  for (const [x, y, a] of HORMIGA.pelos) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 0.18, y + Math.sin(a) * 0.18); ctx.stroke(); }
  ctx.fillStyle = "rgba(255,240,220,.5)";                                                              // brillo de la luz de arriba
  ctx.beginPath(); ctx.ellipse(-0.3, 1.75, 0.22, 0.4, -0.3, 0, TAU); ctx.fill();
}

// ---------------------------------------------------------------- hoja: orilla del envés con pelos (tricomas) y nervaduras
const HOJA = (() => {
  const r = azar(23), venas = [], pelos = [];
  for (let k = -7; k <= 7; k++) {                  // nervaduras secundarias desde la central (y = 2 mm), hacia la orilla
    const x0 = k * 1.6 + r() * 0.4;
    venas.push([[x0, 2], [x0 + 1.4, -0.5 + r() * 0.4], [x0 + 2.2, -3 + r()]]);
  }
  for (let i = 0; i < 260; i++) {                  // pelos: más en las nervaduras y en la orilla
    const x = (r() - 0.5) * 26, y = -4.2 + r() * 10, a = -Math.PI / 2 + (r() - 0.5) * 1.6, l = 0.5 + r() * 1.1;
    pelos.push([x, y, a, l]);
  }
  return { venas, pelos };
})();
const orillaHoja = (x) => -4.4 + Math.sin(x * 0.9) * 0.35 + Math.sin(x * 2.3) * 0.12;     // borde dentado suave
function caminoHoja(ctx) {
  ctx.beginPath(); ctx.moveTo(-14, 14);
  for (let x = -14; x <= 14; x += 0.25) ctx.lineTo(x, orillaHoja(x));
  ctx.lineTo(14, 14); ctx.closePath();
}
function hoja(ctx, modo, capa) {
  const luz = modo === "trasluz";
  if (capa === 0) {                                // lámina, ≈ 0.2 mm de grueso
    caminoHoja(ctx);
    ctx.fillStyle = luz ? "#9fd45e" : "#4a7f2a"; ctx.fill();
    ctx.save(); caminoHoja(ctx); ctx.clip();
    if (!luz) {                                    // textura de la superficie: celdas poco marcadas
      ctx.fillStyle = "rgba(255,255,255,.05)";
      for (let i = 0; i < 400; i++) { const x = ((i * 37) % 280) / 10 - 14, y = ((i * 53) % 190) / 10 - 4.5; ctx.beginPath(); ctx.arc(x, y, 0.15, 0, TAU); ctx.fill(); }
    }
    ctx.strokeStyle = luz ? "rgba(40,80,20,.75)" : "rgba(170,210,110,.6)";      // nervaduras: claras por arriba, oscuras a trasluz
    ctx.lineWidth = 0.55; ctx.beginPath(); ctx.moveTo(-14, 2.2); ctx.quadraticCurveTo(0, 1.7, 14, 2.3); ctx.stroke();
    ctx.lineWidth = 0.22;
    for (const v of HOJA.venas) { ctx.beginPath(); ctx.moveTo(...v[0]); ctx.quadraticCurveTo(...v[1], ...v[2]); ctx.stroke(); }
    ctx.lineWidth = 0.06;                          // red fina de nervaduras (aréolas)
    for (let x = -14; x < 14; x += 0.9) for (let y = -4; y < 9; y += 0.9) {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 0.9, y + 0.15); ctx.lineTo(x + 0.75, y + 0.9); ctx.stroke();
    }
    ctx.restore();
    return;
  }
  // pelos: salen de la lámina hacia arriba (≈ 0.5 mm): los de la orilla se ven contra el fondo
  ctx.lineCap = "round";
  for (const [x, y, a, l] of HOJA.pelos) {
    const y0 = Math.max(y, orillaHoja(x) + 0.05);
    ctx.strokeStyle = luz ? "rgba(30,50,20,.8)" : "rgba(236,242,224,.85)";
    ctx.lineWidth = 0.05;
    ctx.beginPath(); ctx.moveTo(x, y0); ctx.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + 0.15, y0 + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y0 + Math.sin(a) * l); ctx.stroke();
  }
}

// ---------------------------------------------------------------- semillas de chía (Salvia hispanica): ≈ 2 × 1.3 mm, jaspeadas
const CHIA = (() => {
  const r = azar(37), semillas = [];
  const fijas = [[0, 0, 0.4], [2.6, -1.2, 1.9], [-2.4, 0.9, 2.6], [1.0, 2.5, 1.1], [-1.2, -2.6, 0.2]];   // la del centro, para enfocar
  for (const [x, y, a] of fijas) semillas.push({ x, y, a, l: 1.9 + r() * 0.2, w: 1.25 + r() * 0.12 });
  while (semillas.length < 26) {
    const x = (r() - 0.5) * 16, y = (r() - 0.5) * 12;
    if (semillas.some((s) => Math.hypot(s.x - x, s.y - y) < 2.3)) continue;
    semillas.push({ x, y, a: r() * TAU, l: 1.85 + r() * 0.3, w: 1.2 + r() * 0.15 });
  }
  for (const s of semillas) {                      // manchas del jaspeado: café oscuro, gris y blanco
    s.manchas = Array.from({ length: 16 }, () => [(r() - 0.5) * s.l, (r() - 0.5) * s.w, 0.08 + r() * 0.28, 0.05 + r() * 0.12, r() * TAU,
      r() < 0.45 ? "#2a211b" : r() < 0.6 ? "#d9d2c4" : "#5b5047"]);
  }
  return semillas;
})();
function chia(ctx, modo) {
  for (const s of CHIA) {
    ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.a);
    if (modo === "trasluz") { ctx.beginPath(); ctx.ellipse(0, 0, s.l / 2, s.w / 2, 0, 0, TAU); ctx.fillStyle = "#000"; ctx.fill(); ctx.restore(); continue; }
    ctx.beginPath(); ctx.ellipse(0.12, 0.16, s.l / 2, s.w / 2, 0, 0, TAU); ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.fill();   // sombra en la placa
    ctx.beginPath(); ctx.ellipse(0, 0, s.l / 2, s.w / 2, 0, 0, TAU);
    ctx.fillStyle = "#7c7066"; ctx.fill();
    ctx.save(); ctx.clip();
    for (const [x, y, rx, ry, a, c] of s.manchas) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, a, 0, TAU); ctx.fillStyle = c; ctx.fill(); }
    const g = ctx.createRadialGradient(-s.l * 0.18, -s.w * 0.2, 0.05, 0, 0, s.l / 2);
    g.addColorStop(0, "rgba(255,255,255,.38)"); g.addColorStop(0.5, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(0,0,0,.35)");
    ctx.fillStyle = g; ctx.fillRect(-s.l, -s.w, s.l * 2, s.w * 2);
    ctx.restore();
    ctx.beginPath(); ctx.ellipse(s.l / 2 - 0.12, 0, 0.09, 0.14, 0, 0, TAU); ctx.fillStyle = "#e8e0cf"; ctx.fill();   // hilo (donde se unía a la planta)
    ctx.restore();
  }
}

// ---------------------------------------------------------------- espina de nopal (Opuntia): trozo de penca de 3 mm con su areola
// La areola es un cojincito de fieltro café; de ella salen una espina larga (≈ 9 mm) y un manojo de gloquidios: espinitas de
// 1 a 3 mm, muy finas, con ganchitos hacia atrás (a 40× se ven), que se sueltan y se quedan en la piel. Alrededor, la piel
// verde con puntitos (estomas). Capa 0: la piel (3.0 mm); capa 1: areola, gloquidios y espina (3.9 mm).
const NOPAL = (() => {
  const r = azar(53), areolas = [[0, 0, 1.25], [-6.2, 5.4, 1.1], [6.6, -5.0, 1.15]], glo = [], puntos = [];
  for (const [ax, ay, ar] of areolas) {
    const n = ax === 0 ? 46 : 30;
    for (let k = 0; k < n; k++) {
      const a = r() * TAU, d = Math.sqrt(r()) * ar * 0.8, l = 0.9 + r() * 2.1;
      glo.push({ x: ax + Math.cos(a) * d, y: ay + Math.sin(a) * d, a: a + (r() - 0.5) * 0.9, l, w: 0.035 + r() * 0.025, c: r() < 0.5 ? "#d8c27a" : "#c9a95c" });
    }
  }
  for (let k = 0; k < 900; k++) puntos.push([(r() - 0.5) * 26, (r() - 0.5) * 22, 0.05 + r() * 0.05]);
  return { areolas, glo, puntos, espina: { x: 0.2, y: -0.1, a: -0.62, l: 9.2, w: 0.28 } };
})();
function gloquidio(ctx, g, ganchos) {
  const ex = g.x + Math.cos(g.a) * g.l, ey = g.y + Math.sin(g.a) * g.l;
  ctx.strokeStyle = g.c; ctx.lineWidth = g.w;
  ctx.beginPath(); ctx.moveTo(g.x, g.y); ctx.lineTo(ex, ey); ctx.stroke();
  if (!ganchos) return;
  ctx.lineWidth = g.w * 0.45;                                    // ganchitos hacia atrás (hacia la areola), a lo largo de la punta
  for (let t = 0.45; t < 0.98; t += 0.09) {
    const px = g.x + Math.cos(g.a) * g.l * t, py = g.y + Math.sin(g.a) * g.l * t, lado = (t * 100) % 2 < 1 ? 1 : -1;
    const ga = g.a + Math.PI - lado * 0.5;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(ga) * 0.07, py + Math.sin(ga) * 0.07); ctx.stroke();
  }
}
function nopal(ctx, modo, capa) {
  const W = 13, H = 11;                                          // el trozo de penca (opaco: 3 mm de grueso)
  if (modo === "trasluz") { if (capa === 0) { ctx.fillStyle = "#000"; ctx.fillRect(-W, -H, W * 2, H * 2); } else { ctx.strokeStyle = "#000"; for (const g of NOPAL.glo) gloquidio(ctx, { ...g, c: "#000" }, false); } return; }
  ctx.lineCap = "round";
  if (capa === 0) {
    const g = ctx.createLinearGradient(-W, -H, W, H);
    g.addColorStop(0, "#7fa14e"); g.addColorStop(1, "#5d8338");
    ctx.fillStyle = g; ctx.fillRect(-W, -H, W * 2, H * 2);
    ctx.fillStyle = "rgba(225,235,200,.55)";                    // estomas y ceras: puntitos claros
    for (const [x, y, rr] of NOPAL.puntos) { ctx.beginPath(); ctx.arc(x, y, rr, 0, TAU); ctx.fill(); }
    for (const [ax, ay, ar] of NOPAL.areolas) {                  // la piel se hunde un poco alrededor de cada areola
      const h = ctx.createRadialGradient(ax, ay, ar * 0.8, ax, ay, ar * 2.2);
      h.addColorStop(0, "rgba(40,60,20,.35)"); h.addColorStop(1, "rgba(40,60,20,0)");
      ctx.fillStyle = h; ctx.beginPath(); ctx.arc(ax, ay, ar * 2.2, 0, TAU); ctx.fill();
    }
    return;
  }
  for (const [ax, ay, ar] of NOPAL.areolas) {                    // la areola: fieltro café con pelusa
    ctx.beginPath(); ctx.arc(ax + 0.12, ay + 0.14, ar, 0, TAU); ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.fill();
    const f = ctx.createRadialGradient(ax - ar * 0.3, ay - ar * 0.3, 0.1, ax, ay, ar);
    f.addColorStop(0, "#d9b98a"); f.addColorStop(1, "#9c7748");
    ctx.beginPath(); ctx.arc(ax, ay, ar, 0, TAU); ctx.fillStyle = f; ctx.fill();
  }
  for (const g of NOPAL.glo) gloquidio(ctx, g, true);
  const e = NOPAL.espina, ex = e.x + Math.cos(e.a) * e.l, ey = e.y + Math.sin(e.a) * e.l, nx = -Math.sin(e.a), ny = Math.cos(e.a);
  ctx.beginPath(); ctx.moveTo(e.x + nx * e.w + 0.25, e.y + ny * e.w + 0.3); ctx.lineTo(ex + 0.25, ey + 0.3); ctx.lineTo(e.x - nx * e.w + 0.25, e.y - ny * e.w + 0.3);
  ctx.fillStyle = "rgba(0,0,0,.2)"; ctx.fill();                  // sombra de la espina
  ctx.beginPath(); ctx.moveTo(e.x + nx * e.w, e.y + ny * e.w); ctx.lineTo(ex, ey); ctx.lineTo(e.x - nx * e.w, e.y - ny * e.w); ctx.closePath();
  const ge = ctx.createLinearGradient(e.x + nx * e.w, e.y + ny * e.w, e.x - nx * e.w, e.y - ny * e.w);
  ge.addColorStop(0, "#f4efe0"); ge.addColorStop(1, "#b9b19a");
  ctx.fillStyle = ge; ctx.fill();
}

// ---------------------------------------------------------------- muestras que son solo foto real (13 dic)
// Mientras llega la foto (y si no llegara) se ve una mancha suave con la forma y el color de la muestra: nada de
// detalles inventados. `deFoto`: el dibujito de la placa en el 3D también sale de la foto (estereo.js).
function mancha(color, rx, ry) {
  return (ctx, modo) => {
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, modo === "trasluz" ? "rgba(0,0,0,.85)" : color); g.addColorStop(0.7, modo === "trasluz" ? "rgba(0,0,0,.7)" : color); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.save(); ctx.scale(rx, ry); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1, 0, TAU); ctx.fill(); ctx.restore();
  };
}

// ---------------------------------------------------------------- catálogo
// capas: altura (mm sobre la placa) de lo que enfoca cada capa · alto: lo más alto (el objetivo choca si baja más)
// limite: hasta dónde se puede correr la muestra con la mano (mm) · opaca: con la luz de abajo se ve negra
export const MUESTRAS = {
  hormiga: { nombre: "Hormiga obrera", corto: "Hormiga", opaca: true, alto: 1.6, limite: 4.5, capas: [0.3, 1.35], pintar: hormiga,
    ve: ["Toda la hormiga: cabeza, tórax, cintura y gáster, con sus 6 patas y las antenas dobladas (acodadas).", "La cabeza o el gáster: ojos compuestos, mandíbulas, pelos finos; las patas quedan fuera de foco."],
    luz: "arriba", placa: "blanca" },
  hoja: { nombre: "Hoja con pelos en estrella (envés)", corto: "Hoja", opaca: false, alto: 0.6, limite: 8, capas: [0.12, 0.55], pintar: hoja,
    ve: ["Una nervadura de la hoja y, sobre ella, muchos pelitos claros.", "Los pelos uno por uno: tienen forma de estrella, con varias puntas que salen del mismo lugar."],
    luz: "abajo", placa: "cristal" },
  chia: { nombre: "Semillas de chía", corto: "Chía", opaca: true, alto: 0.9, limite: 6, capas: [0.85], pintar: chia,
    ve: ["Varias semillas ovaladas, jaspeadas de café, gris y blanco.", "Una semilla: el jaspeado y el puntito claro de un extremo (el hilo)."],
    luz: "arriba", placa: "blanca" },
  nopal: { nombre: "Penca de nopal (areolas)", corto: "Nopal", opaca: true, alto: 3.9, limite: 7, capas: [3.0, 3.9], pintar: nopal,
    ve: ["La piel verde de la penca con sus areolas: cojincitos cafés de donde salen las espinas amarillas.", "Una areola de cerca: el cojín café afelpado y las espinas finas que salen hacia todos lados."],
    luz: "arriba", placa: "blanca" },
  // ronda 2: solo foto real (biodiversidad y clasificación). Alturas estimadas por el tamaño del ejemplar.
  abeja: { nombre: "Abeja de las calabazas", corto: "Abeja", opaca: true, alto: 4.2, limite: 9, capas: [1.2, 3.6], pintar: mancha("#c9a04a", 6.5, 4), deFoto: true,
    ve: ["Parte de la abeja: es más grande que el campo; recórrela para ver cabeza, tórax peludo, alas y abdomen rayado.", "Los pelos ramificados donde se pega el polen, los ojos compuestos o las venas de las alas."],
    luz: "arriba", placa: "blanca" },
  catarina: { nombre: "Catarina manchada", corto: "Catarina", opaca: true, alto: 2.8, limite: 3, capas: [1.1, 2.6], pintar: mancha("#d8624a", 2.2, 2.8), deFoto: true,
    ve: ["La catarina entera: dos alas duras (élitros) rosadas con manchas negras que se juntan en una línea al centro.", "Los puntitos hundidos de los élitros y su brillo; las orillas quedan fuera de foco porque es abombada."],
    luz: "arriba", placa: "blanca" },
  escarabajo: { nombre: "Escarabajo de dos manchas", corto: "Escarabajo", opaca: true, alto: 1.8, limite: 3.5, capas: [0.5, 1.6], pintar: mancha("#3f5f8f", 3, 1.6), deFoto: true,
    ve: ["El escarabajo entero: cuenta sus 6 patas y sus 2 antenas; los élitros son azules.", "Los pelitos y puntos de los élitros, las uñas de las patas o los segmentos de una antena."],
    luz: "arriba", placa: "blanca" },
  pluma: { nombre: "Pluma de paloma", corto: "Pluma", opaca: false, alto: 0.5, limite: 6, capas: [0.3], pintar: mancha("#d9d9d4", 6, 4), deFoto: true,
    ve: ["El raquis (el eje) y, saliendo de él, las barbas, todas paralelas.", "Las bárbulas: los pelitos que enganchan una barba con la otra, como un cierre."],
    luz: "arriba", placa: "negra" },
  musgo: { nombre: "Musgo y liquen", corto: "Musgo", opaca: true, alto: 5, limite: 5, capas: [2.5], pintar: mancha("#9fb04a", 5, 3), deFoto: true,
    ve: ["Dos seres vivos distintos: el musgo, de hojitas puntiagudas, y el liquen, que se ramifica como coral.", "Las hojitas del musgo una por una, o las ramitas del liquen con su superficie harinosa."],
    luz: "arriba", placa: "negra" },
};

// dibuja la capa k de la muestra (ctx ya en mm, con el origen en el centro de la muestra)
export function pintarCapa(ctx, id, modo, k) {
  const m = MUESTRAS[id];
  if (id === "hormiga" || id === "hoja" || id === "nopal") m.pintar(ctx, modo, k);
  else m.pintar(ctx, modo);
}
