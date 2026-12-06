// Ocular rápido (cel): la muestra se dibuja por baldosas, cada una UNA vez por (laminilla, aumento, lugar), y en cada
// cuadro solo se componen bitmaps:
//   · mover el carro = desplazar las baldosas con drawImage (sin volver a dibujar células);
//   · desenfoque = mezcla de 2 niveles precalculados de una pirámide (cada nivel a la mitad del anterior);
//   · brillo y contraste = capas de composición sobre el canvas (sin filtro CSS por cuadro).
// La muestra entera no cabe en un solo bitmap (a 40× serían ~14 000 × 10 700 px), por eso va en baldosas del tamaño del
// campo: a 4× caben todas en la caché; a 10× y 40× las que salen de la caché se dibujan otra vez al volver.
import { dibujarCampo, contarVisibles } from "./celulas.js";

const MAX_BALDOSAS = 16;          // ≈ 16 × D² × 4 B (con D = 600: 23 MB)
const NIVELES = 7;                // 0 nítido; n: 1/2ⁿ de resolución
const SIGMAS = [0, 1.9, 3.8, 7.6, 15.2, 30.4, 60.8];   // desenfoque equivalente (px) de cada nivel al ampliarlo (medido a ojo contra el filtro CSS)
const conFiltro = (() => { try { return "filter" in document.createElement("canvas").getContext("2d"); } catch { return false; } })();

function lienzo(w, h = w) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }

// pirámide de desenfoque: cada nivel es el anterior a la mitad (suavizado); ampliado, se ve desenfocado
function piramide(base, niveles = []) {
  niveles[0] = base;
  let w = base.width, h = base.height;
  for (let n = 1; n < NIVELES; n++) {
    w = Math.max(2, Math.ceil(w / 2)); h = Math.max(2, Math.ceil(h / 2));
    let c = niveles[n];
    if (!c || c.width !== w || c.height !== h) c = niveles[n] = lienzo(w, h);
    const g = c.getContext("2d");
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = "copy";
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
    if (conFiltro) g.filter = "blur(0.7px)";           // quita el escalonado al ampliar (Safari antiguo: solo reduce)
    g.drawImage(niveles[n - 1], 0, 0, w, h);
    if (conFiltro) g.filter = "none";
  }
  return niveles;
}

// dibuja la pirámide con un desenfoque de «sigma» px: mezcla los 2 niveles vecinos. src (opcional): el trozo de la
// imagen base que se dibuja { x, y, w, h } (en px del nivel 0)
function conDesenfoque(g, niveles, sigma, x, y, w, h, alfa = 1, src = null) {
  let n = 0;
  while (n + 1 < NIVELES && SIGMAS[n + 1] <= sigma) n++;
  const f = n + 1 < NIVELES ? (sigma - SIGMAS[n]) / (SIGMAS[n + 1] - SIGMAS[n]) : 0;
  const pon = (c) => {
    if (!src) return g.drawImage(c, x, y, w, h);
    const k = c.width / niveles[0].width;
    g.drawImage(c, src.x * k, src.y * k, src.w * k, src.h * k, x, y, w, h);
  };
  g.globalAlpha = alfa;
  pon(niveles[n]);
  if (f > 0.02) { g.globalAlpha = alfa * f; pon(niveles[n + 1]); }
  g.globalAlpha = 1;
}

// brillo b y contraste c, exactos como en CSS (brightness y luego contrast: out = (in·b − ½)·c + ½, recortado a 0‥1),
// con capas de composición: multiplicar (< 1 velo negro; > 1 sumarse a sí mismo), sumar gris y restar (invertir, sumar,
// invertir)
function multiplicar(g, D, k) {
  if (k < 0.999) { g.globalCompositeOperation = "source-over"; g.fillStyle = `rgba(0,0,0,${(1 - k).toFixed(4)})`; g.fillRect(0, 0, D, D); }
  while (k > 1.001) {
    const f = Math.min(k, 2);
    g.globalCompositeOperation = "lighter"; g.globalAlpha = f - 1;
    g.drawImage(g.canvas, 0, 0);
    g.globalAlpha = 1; k /= f;
  }
}
const gris = (v) => { const q = Math.round(Math.min(1, Math.abs(v)) * 255); return `rgb(${q},${q},${q})`; };
function sumar(g, D, v) {
  if (v > 0.002) { g.globalCompositeOperation = "lighter"; g.fillStyle = gris(v); g.fillRect(0, 0, D, D); }
  else if (v < -0.002) {
    g.globalCompositeOperation = "difference"; g.fillStyle = "#fff"; g.fillRect(0, 0, D, D);
    g.globalCompositeOperation = "lighter"; g.fillStyle = gris(v); g.fillRect(0, 0, D, D);
    g.globalCompositeOperation = "difference"; g.fillStyle = "#fff"; g.fillRect(0, 0, D, D);
  }
}
function brilloContraste(g, D, b, c) {
  g.globalAlpha = 1;
  multiplicar(g, D, b);
  if (c >= 1) { sumar(g, D, -0.5 * (c - 1) / c); multiplicar(g, D, c); }     // (y − h)·c, con h = ½(c − 1)/c
  else { multiplicar(g, D, c); sumar(g, D, 0.5 * (1 - c)); }                 // y·c + ½(1 − c)
  g.globalCompositeOperation = "source-over";
}

export class CampoRapido {
  constructor(visible) {
    this.c = visible;
    this.g = visible.getContext("2d");
    this.D = 0;
    this.baldosas = new Map();
    this.F = null; this.claveF = null;                  // campo compuesto con margen (para desenfocar sin orillas)
    this.nivelesF = []; this.piramideLista = false;
    this.fotos = new Map();                             // pirámide de cada foto real
    this.vinetas = new Map();
    this.dibujadas = 0;                                 // baldosas dibujadas (para las pruebas)
  }
  tamano(D) {
    if (D === this.D) return;
    this.D = D; this.c.width = this.c.height = D;
    this.P = Math.ceil(D / 10);                         // margen alrededor del campo
    this.baldosas.clear(); this.fotos.clear(); this.vinetas.clear();
    this.F = lienzo(D + 2 * this.P); this.claveF = null; this.nivelesF = [];
  }
  baldosa(m, fov, i, j) {
    const k = `${m.id}|${fov}|${i}|${j}`;
    let b = this.baldosas.get(k);
    if (b) { this.baldosas.delete(k); this.baldosas.set(k, b); return b; }       // la más usada al final (LRU)
    if (this.baldosas.size >= MAX_BALDOSAS) {                                   // se recicla el canvas más viejo
      const viejo = this.baldosas.keys().next().value;
      b = this.baldosas.get(viejo); this.baldosas.delete(viejo);
    } else b = lienzo(this.D);
    dibujarCampo(b.getContext("2d"), this.D, m, fov, i * fov, j * fov, { fondoPlano: true });
    this.dibujadas++;
    this.baldosas.set(k, b);
    return b;
  }
  componer(m, fov, dx, dy) {
    const D = this.D, P = this.P, W = D + 2 * P, s = D / fov;
    const bx = Math.round(-dx * s + P), by = Math.round(-dy * s + P);           // desplazamiento entero: sin costuras
    const clave = `${m.id}|${fov}|${bx}|${by}`;
    if (clave === this.claveF) return;
    this.claveF = clave; this.piramideLista = false;
    const g = this.F.getContext("2d");
    g.setTransform(1, 0, 0, 1, 0, 0);
    // la baldosa (i, j) cae en x = bx + i·D, y = by + j·D
    const i0 = Math.floor(-bx / D), i1 = Math.floor((W - 1 - bx) / D), j0 = Math.floor(-by / D), j1 = Math.floor((W - 1 - by) / D);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) g.drawImage(this.baldosa(m, fov, i, j), bx + i * D, by + j * D);
  }
  vineta(m) {                                          // la luz cae un poco hacia la orilla del campo
    let v = this.vinetas.get(m.id);
    if (v) return v;
    const D = this.D, a = m.fondo[0], b = m.fondo[1], ch = (h, i) => parseInt(h.slice(1 + 2 * i, 3 + 2 * i), 16);
    const r = [0, 1, 2].map((i) => Math.round(255 * ch(b, i) / ch(a, i)));
    v = lienzo(D);
    const g = v.getContext("2d"), gr = g.createRadialGradient(D / 2, D / 2, 0, D / 2, D / 2, D / 2);
    gr.addColorStop(0, "#fff"); gr.addColorStop(1, `rgb(${r.join(",")})`);
    g.fillStyle = gr; g.fillRect(0, 0, D, D);
    this.vinetas.set(m.id, v);
    return v;
  }
  // la foto entera, escalada UNA vez para que la ventana (lado «ventana» en px de la foto) llene el campo, con su
  // pirámide de desenfoque; cada cuadro solo se recorta la ventana (moverla no cuesta)
  piramideFoto(img, ventana) {
    const clave = img.src + "|" + ventana;
    let p = this.fotos.get(clave);
    if (p) return p;
    const k = Math.min(1, this.D / ventana);            // nunca más grande que la foto original
    const base = lienzo(Math.max(2, Math.round(img.naturalWidth * k)), Math.max(2, Math.round(img.naturalHeight * k))), g = base.getContext("2d");
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
    g.drawImage(img, 0, 0, base.width, base.height);
    p = { niveles: piramide(base, []), k };
    this.fotos.clear();                                 // basta la foto en uso
    this.fotos.set(clave, p);
    return p;
  }
  // o: { m, fov, dx, dy (µm), sigma (desenfoque, en «px de 300»), lavado (0‥1), b, c, foto: Image|null, alfaFoto,
  //      ventana: { lado, cx, cy } (px de la foto: lado de la ventana y su centro respecto al centro de la foto) }
  pintar(o) {
    const D = this.D, P = this.P, W = D + 2 * P, g = this.g;
    this.componer(o.m, o.fov, o.dx, o.dy);
    const sigma = o.sigma * D / 300;                   // mismo desenfoque que el filtro CSS de antes
    if (sigma > 0.4 && !this.piramideLista) { piramide(this.F, this.nivelesF); this.piramideLista = true; }
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = "source-over";
    if (sigma <= 0.4) g.drawImage(this.F, -P, -P);
    else conDesenfoque(g, this.nivelesF, sigma, -P, -P, W, W);
    g.globalCompositeOperation = "multiply";
    g.drawImage(this.vineta(o.m), 0, 0);
    g.globalCompositeOperation = "source-over";
    if (o.lavado > 0.002) { g.fillStyle = `rgba(246, 236, 207, ${o.lavado.toFixed(3)})`; g.fillRect(0, 0, D, D); }
    if (o.foto && o.alfaFoto > 0) {
      const v = o.ventana, p = this.piramideFoto(o.foto, v.lado), lado = v.lado * p.k;
      const src = { x: (o.foto.naturalWidth / 2 + v.cx) * p.k - lado / 2, y: (o.foto.naturalHeight / 2 + v.cy) * p.k - lado / 2, w: lado, h: lado };
      conDesenfoque(g, p.niveles, sigma, 0, 0, D, D, o.alfaFoto, src);
    }
    brilloContraste(g, D, o.b, o.c);
    return contarVisibles(o.m, o.fov, o.dx, o.dy);
  }
}
