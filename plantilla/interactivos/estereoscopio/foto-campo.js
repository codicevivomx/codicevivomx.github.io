// La foto real de cada muestra como vista principal por los oculares (estándar §5: imagen real explorable, con
// licencia libre y crédito en fotos/creditos.json). Se recorre arrastrando y se acerca con el selector (20× / 40×);
// el desenfoque del estereoscópico se simula encima: la foto se guarda en varios tamaños (cada uno 1/√2 del anterior)
// y se dibuja con el que corresponde a lo borroso que toca (funciona en todos los navegadores, sin filtros).
//
// mm: ancho real de lo fotografiado (de la barra de escala del autor o del tamaño del objeto: ver creditos.json).
// repetir: más allá de la orilla la foto se continúa en espejo (semillas y penca siguen igual); sin repetir, lo
// fotografiado es un trozo sobre la placa (la hoja: 4.9 × 3 mm).
// la hormiga viene ya sin fondo (webp con transparencia): se ve sobre la placa que esté puesta.
// mosaico: carpeta del mosaico multirresolución (kit/mosaico.js): se baja la vista (≤ 1024 px) y, al acercarse, solo los
//          cuadros que se ven, hasta el detalle de la foto original.
// cuerpo: elipse (mm desde el centro de la foto) de lo que está más alto; lo demás queda `baja` mm más abajo, así a 40×
//         no todo enfoca a la vez.
import { holgura, mosaico } from "../kit/mosaico.js";
import { lienzoBlando } from "../kit/lienzo-seguro.js";

export const FOTOS = {
  hormiga: { mosaico: "fotos/mosaicos/hormiga", mm: 9.9, cuerpo: { x: -0.33, y: 0.04, rx: 4.0, ry: 1.4 }, baja: 1.05 },
  chia: { mosaico: "fotos/mosaicos/chia", mm: 23, repetir: true },
  hoja: { mosaico: "fotos/mosaicos/hoja", mm: 4.93 },                    // un trocito de hoja de 4.9 × 3 mm sobre la placa
  nopal: { mosaico: "fotos/mosaicos/nopal", mm: 60, repetir: true, inicio: { sx: 7.3, sy: -0.5 } },   // empieza sobre una areola
};
const NIVELES = 9;
const cache = new Map();          // id → { estado, base (lienzo con la foto o su mosaico en espejo), niveles[], pxmm, ancho, alto }

// todos los lienzos del campo son «blandos» (kit/lienzo-seguro.js): se pintan en el procesador, igual en todos los cel
const lienzo = lienzoBlando;

export function cargarFoto(id, alCargar) {
  const F = FOTOS[id];
  if (!F) return null;
  let e = cache.get(id);
  if (e) return e.estado === "lista" ? e : null;
  e = { estado: "cargando", F }; cache.set(id, e);
  const alListo = (img) => {
    const w = img.naturalWidth, h = img.naturalHeight;
    e.pxmm = w / F.mm; e.pxmmTodo = e.m.w / F.mm; e.ancho = F.mm; e.alto = h / e.pxmm;
    let base;
    if (F.repetir) {                                   // mosaico 2 × 2 en espejo: se repite sin costuras
      base = lienzo(2 * w, 2 * h);
      const g = base.getContext("2d");
      for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { g.setTransform(sx, 0, 0, sy, sx < 0 ? 2 * w : 0, sy < 0 ? 2 * h : 0); g.drawImage(img, 0, 0); }
    } else {
      base = lienzo(w, h); base.getContext("2d").drawImage(img, 0, 0);
    }
    e.niveles = [base];
    e.estado = "lista";
    alCargar?.();
  };
  // la vista llega primero (se vuelve la imagen base); cada cuadro que llega después solo vuelve a pintar
  e.m = mosaico(F.mosaico, () => { if (e.estado === "cargando") alListo(e.m.vista); else alCargar?.(); });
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
    // la foto en espejo se repite con drawImage (sin createPattern: un patrón con transformación no sale igual en todos
    // los cel, y si falla se pinta con el color anterior: negro). +0.5 px: sin rayas entre repeticiones
    const pw = c.width * z, ph = c.height * z;
    for (let i = Math.floor(-x0 / pw); x0 + i * pw < D; i++) for (let j = Math.floor(-y0 / ph); y0 + j * ph < D; j++) g.drawImage(c, x0 + i * pw, y0 + j * ph, pw + 0.5, ph + 0.5);
  } else g.drawImage(c, x0, y0, c.width * z, c.height * z);
  // más detalle que la vista: los cuadros del mosaico que caen en el campo (en espejo en las copias, si se repite)
  const zt = esc / e.pxmmTodo, nitidez = 1 / (1 + blur / 1.6);
  if (zt * nitidez * 2 ** e.m.info.vista.n <= holgura(zt * nitidez)) return;
  const wp = e.ancho * esc, hp = e.alto * esc, op = { z: zt, W: D, H: D, nitidez, sinVista: true };
  if (!e.F.repetir) { e.m.dibujar(g, { ...op, ox: x0, oy: y0 }); return; }
  for (let i = Math.floor(-x0 / wp); i <= Math.floor((D - x0) / wp); i++) for (let j = Math.floor(-y0 / hp); j <= Math.floor((D - y0) / hp); j++) {
    const fx = i & 1 ? -1 : 1, fy = j & 1 ? -1 : 1;
    e.m.dibujar(g, { ...op, ox: x0 + (fx < 0 ? i + 1 : i) * wp, oy: y0 + (fy < 0 ? j + 1 : j) * hp, fx, fy });
  }
}
// cuánto puede acercarse la foto (lupa) a este campo: hasta que un px del original ocupe un px de la pantalla
export function lupaMaxima(id, esc) {
  const e = cache.get(id);
  return e?.estado === "lista" ? Math.max(1, Math.min(12, e.pxmmTodo / esc)) : 1;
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
