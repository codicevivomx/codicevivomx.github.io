// La foto real de cada muestra como vista principal por los oculares (estándar §5: imagen real explorable, con
// licencia libre y crédito en fotos/creditos.json). Se recorre arrastrando y se acerca con el selector (20× / 40×);
// el desenfoque del estereoscópico se simula encima: la foto se guarda en varios tamaños (cada uno 1/√2 del anterior)
// y se dibuja con el que corresponde a lo borroso que toca (funciona en todos los navegadores, sin filtros).
//
// mm: ancho real de lo fotografiado (de la barra de escala del autor o del tamaño del objeto: ver creditos.json).
// repetir: más allá de la orilla la foto se continúa en espejo (semillas y penca siguen igual); sin repetir, lo
// fotografiado es un trozo sobre la placa (la hoja: 4.9 × 3 mm).
// recorte: quita el fondo gris de la foto de colección (la hormiga) para que se vea sobre la placa que esté puesta.
// cuerpo: elipse (mm desde el centro de la foto) de lo que está más alto; lo demás queda `baja` mm más abajo, así a 40×
//         no todo enfoca a la vez.
export const FOTOS = {
  hormiga: { src: "fotos/hormiga-campo.webp", mm: 7.76, recorte: true, cuerpo: { x: -0.25, y: -0.75, rx: 3.9, ry: 1.25 }, baja: 1.05 },
  chia: { src: "fotos/chia-campo.webp", mm: 23, repetir: true },
  hoja: { src: "fotos/hoja-campo.webp", mm: 4.93 },                    // un trocito de hoja de 4.9 × 3 mm sobre la placa
  nopal: { src: "fotos/nopal-campo.webp", mm: 60, repetir: true, inicio: { sx: 7.3, sy: -0.5 } },   // empieza sobre una areola
};
const NIVELES = 9;
const cache = new Map();          // id → { estado, base (lienzo con la foto o su mosaico en espejo), niveles[], pxmm, ancho, alto }

function lienzo(w, h) { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }

// fondo gris de la foto de colección → transparente (por saturación: la hormiga es café rojizo; el fondo, la etiqueta
// y la barra de escala son grises, blancos o negros)
function recortar(c) {
  const g = c.getContext("2d", { willReadFrequently: true }), im = g.getImageData(0, 0, c.width, c.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) {
    const mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2]);
    const sat = mx ? (mx - mn) / mx : 0, calido = d[i] - d[i + 2];
    const a = Math.min(1, Math.max(0, (sat - 0.14) / 0.14)) * Math.min(1, Math.max(0, (calido - 10) / 14));
    d[i + 3] = Math.round(255 * a);
  }
  g.putImageData(im, 0, 0);
}
export function cargarFoto(id, alCargar) {
  const F = FOTOS[id];
  if (!F) return null;
  let e = cache.get(id);
  if (e) return e.estado === "lista" ? e : null;
  e = { estado: "cargando", F }; cache.set(id, e);
  const img = new Image();
  img.decoding = "async";
  img.onload = () => {
    const w = img.naturalWidth, h = img.naturalHeight;
    e.pxmm = w / F.mm; e.ancho = F.mm; e.alto = h / e.pxmm;
    let base;
    if (F.repetir) {                                   // mosaico 2 × 2 en espejo: se repite sin costuras
      base = lienzo(2 * w, 2 * h);
      const g = base.getContext("2d");
      for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { g.setTransform(sx, 0, 0, sy, sx < 0 ? 2 * w : 0, sy < 0 ? 2 * h : 0); g.drawImage(img, 0, 0); }
    } else {
      base = lienzo(w, h); base.getContext("2d").drawImage(img, 0, 0);
      if (F.recorte) recortar(base);
    }
    e.niveles = [base];
    e.estado = "lista";
    alCargar?.();
  };
  img.onerror = () => { e.estado = "falla"; };
  img.src = F.src;
  return null;
}
function nivel(e, k) {
  k = Math.max(0, Math.min(NIVELES - 1, k));
  for (let i = e.niveles.length; i <= k; i++) {
    const a = e.niveles[i - 1], c = lienzo(a.width * Math.SQRT1_2, a.height * Math.SQRT1_2), g = c.getContext("2d");
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
    g.drawImage(a, 0, 0, c.width, c.height);
    e.niveles.push(c);
  }
  return e.niveles[k];
}
// cuánto puede recorrerse (mm desde el centro) sin salirse de la foto
export function limiteFoto(id, campo) {
  const e = cache.get(id);
  if (!e || e.estado !== "lista") return null;
  if (!e.F.repetir) return { x: e.ancho / 2, y: e.alto / 2 };
  return { x: Math.max(e.ancho / 2 - campo / 2, e.ancho * 0.35), y: Math.max(e.alto / 2 - campo / 2, e.alto * 0.35) };
}
// dibuja la foto en g (lienzo cuadrado de lado D px): esc = px por mm, (sx, sy) = mm que se movió la muestra,
// blur = lo borroso en px del campo. Devuelve false si la foto todavía no está.
function capa(g, e, D, esc, sx, sy, blur) {
  const porPx = esc / e.pxmm;                                        // px del campo por px de la foto
  const s = Math.min(1, porPx / (1 + blur / 1.6));                   // tamaño del nivel que da ese desenfoque
  const k = Math.round(-2 * Math.log2(s)), c = nivel(e, k), f = c.width / e.niveles[0].width;
  const z = porPx / f;                                               // px del campo por px del nivel
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "low";
  const x0 = D / 2 + sx * esc - (e.ancho / 2) * esc, y0 = D / 2 + sy * esc - (e.alto / 2) * esc;   // esquina de la foto en el campo
  if (e.F.repetir) {
    g.save();
    g.setTransform(z, 0, 0, z, x0, y0);
    g.fillStyle = g.createPattern(c, "repeat");
    g.fillRect(-x0 / z, -y0 / z, D / z, D / z);
    g.restore();
  } else g.drawImage(c, x0, y0, c.width * z, c.height * z);
}
const tmp = lienzo(8, 8), tmp2 = lienzo(8, 8);
// luz: "arriba" (lo que refleja), "silueta" (opaca a contraluz) o "trasluz" (delgada a contraluz) · fondo: color de la placa
export function pintarFoto(g, id, { D, esc, sx, sy, blur, luz, fondo, brillo = 1 }) {
  const e = cache.get(id);
  if (!e || e.estado !== "lista") return false;
  const F = e.F;
  if (tmp.width !== D) { tmp.width = tmp.height = D; tmp2.width = tmp2.height = D; }
  const t = tmp.getContext("2d");
  t.setTransform(1, 0, 0, 1, 0, 0); t.globalCompositeOperation = "source-over"; t.clearRect(0, 0, D, D);
  capa(t, e, D, esc, sx, sy, blur(F.cuerpo ? -F.baja : 0));
  if (F.cuerpo) {                                                    // lo alto (el cuerpo), con su propio enfoque, sobre lo bajo
    const u = tmp2.getContext("2d");
    u.setTransform(1, 0, 0, 1, 0, 0); u.globalCompositeOperation = "source-over"; u.clearRect(0, 0, D, D);
    capa(u, e, D, esc, sx, sy, blur(0));
    u.globalCompositeOperation = "destination-in";
    const cx = D / 2 + (sx + F.cuerpo.x) * esc, cy = D / 2 + (sy + F.cuerpo.y) * esc;
    u.setTransform(F.cuerpo.rx * esc, 0, 0, F.cuerpo.ry * esc, cx, cy);
    const gr = u.createRadialGradient(0, 0, 0.72, 0, 0, 1);
    gr.addColorStop(0, "#000"); gr.addColorStop(1, "rgba(0,0,0,0)");
    u.fillStyle = gr; u.beginPath(); u.arc(0, 0, 1, 0, Math.PI * 2); u.fill();
    u.setTransform(1, 0, 0, 1, 0, 0);
    t.globalCompositeOperation = "destination-out"; t.drawImage(tmp2, 0, 0);     // quita lo bajo donde va lo alto…
    t.globalCompositeOperation = "source-over"; t.drawImage(tmp2, 0, 0);          // …y pone lo alto
  }
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (luz === "arriba") {
    g.globalCompositeOperation = "source-over";
    g.fillStyle = fondo; g.fillRect(0, 0, D, D);
    g.drawImage(tmp, 0, 0);
    if (brillo < 1) { g.fillStyle = `rgba(0,0,0,${1 - brillo})`; g.fillRect(0, 0, D, D); }
  } else if (luz === "silueta") {                                    // la luz de abajo no pasa: sombra negra sobre el cristal iluminado
    t.globalCompositeOperation = "source-in"; t.fillStyle = "#050505"; t.fillRect(0, 0, D, D);
    g.fillStyle = fondo; g.fillRect(0, 0, D, D);
    g.drawImage(tmp, 0, 0);
  } else {                                                           // trasluz: la luz atraviesa lo delgado
    g.fillStyle = fondo; g.fillRect(0, 0, D, D);
    g.globalCompositeOperation = "multiply"; g.drawImage(tmp, 0, 0);
    g.globalCompositeOperation = "screen"; g.globalAlpha = 0.25; g.drawImage(tmp, 0, 0);
  }
  g.restore();
  return true;
}
export const fotoLista = (id) => cache.get(id)?.estado === "lista";
