// Ocular rápido (cel): la muestra se dibuja por baldosas, cada una UNA vez por (laminilla, aumento, lugar), y en cada
// cuadro solo se componen bitmaps:
//   · mover el carro = desplazar las baldosas con drawImage (sin volver a dibujar células);
//   · desenfoque = mezcla de 2 niveles precalculados de una pirámide (cada nivel a la mitad del anterior);
//   · brillo y contraste = capas de composición sobre el canvas (sin filtro CSS por cuadro);
//   · «Dibujo ↔ Realista» = mezcla de las baldosas de los dos estilos. Las realistas se hornean con el acabado de foto
//     (desenfoque suave, zonas un poco fuera de foco, intensidad desigual y grano), todo atado a la muestra: sin costuras.
// La muestra entera no cabe en un solo bitmap (a 40× serían ~14 000 × 10 700 px), por eso va en baldosas del tamaño del
// campo: a 4× caben todas en la caché; a 10× y 40× las que salen de la caché se dibujan otra vez al volver.
import { dibujarCampo, dibujarFoto, contarVisibles, versionFotos, versionPlanos } from "./celulas.js";
// Planos de enfoque (Dibujo y Realista, 10× a 40×): hasta 3 por laminilla (0 = en medio, con el fondo; 1 = arriba y
// 2 = abajo, transparentes y aparte, con su propia caché). Qué hay en cada uno y su altura (z, en «tolerancias de foco»
// del objetivo; + = más arriba en la muestra) vienen de la laminilla (MUESTRAS y laminillas/<id>.js). Cada plano se
// desenfoca según su distancia al foco: girar el micro enfoca uno y desenfoca los otros, sin cortes. Un plano se compone
// a resolución completa solo cuando está cerca del foco (nítido de verdad); borroso, a media resolución (cuesta ¼).
// Encima, en Realista: halos de borde (claro arriba del foco, oscuro abajo) y el polvo del ocular.
const MAX_PLANOS = 20;            // baldosas de los planos 1 y 2, a resolución completa (vista de los dos planos + vecinas de uno)
const conPlanos = (fov) => fov <= 1800;
const capasDe = (m, fov) => (conPlanos(fov) && m.planos && m.celulas?.length ? m.planos.filter((p) => p.capa > 0) : []);
const activas = (m, fov) => capasDe(m, fov).length > 0;
import { version as versionTexturas, pedir as pedirTexturas, listasDe as texturasListas, ocio as ocioPermitido } from "./texturas.js";

const MAX_BALDOSAS = 24;          // ≈ 24 × D² × 4 B (con D = 600: 35 MB): las de la vista (≤ 9) y las vecinas a medio campo (≤ 16 en total)
const PARTE_MS = 16;              // hasta cuánto puede durar un pedazo para hacerlo sin esperar a que la muestra se quede quieta
const FRANJAS = 6;                // una baldosa se hace en estas partes cuando no corre prisa
const ocioso = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 400 }) : (f) => setTimeout(f, 60);
const NIVELES = 7;                // 0 nítido; n: 1/2ⁿ de resolución
const SIGMAS = [0, 1.9, 3.8, 7.6, 15.2, 30.4, 60.8];   // desenfoque equivalente (px) de cada nivel al ampliarlo (medido a ojo contra el filtro CSS)
const SIGMAS_P = [...SIGMAS.slice(1), 121.6];            // pirámide que empieza a media resolución (planos 1 y 2)
import { lienzo as lienzoKit, contexto2d, conFiltro as probarFiltro, soltar } from "../kit/lienzo-seguro.js";
// ¿sirve ctx.filter? Se prueba de verdad (Safari anterior a 18 no lo tiene); sin él: reducir y ampliar
const conFiltro = probarFiltro();

// Blindaje en cel (estándar, «Blindaje en celular»): los lienzos salen del kit. Normalmente se pintan con la tarjeta de
// video (rápido); en «modo seguro» (kit/lienzo-seguro.js: lo prende el vigía si el campo sale negro, o ?seguro=1) se
// pintan en el procesador, donde las mezclas («multiply», «difference», «soft-light»…) salen igual en todos los cel.
function lienzo(w, h = w) { return lienzoKit(w, h); }

// desenfoque de un lienzo entero (con filtro; sin él, reducir y ampliar)
function desenfocar(dst, src, sigma) {
  const g = dst.getContext("2d");
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "copy"; g.globalAlpha = 1;
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
  if (conFiltro) { g.filter = `blur(${sigma.toFixed(2)}px)`; g.drawImage(src, 0, 0, dst.width, dst.height); g.filter = "none"; return; }
  const k = Math.max(1, sigma * 1.4), t = lienzo(Math.max(2, Math.round(src.width / k)), Math.max(2, Math.round(src.height / k)));
  t.getContext("2d").drawImage(src, 0, 0, t.width, t.height);
  g.drawImage(t, 0, 0, dst.width, dst.height);
}
// manchas suaves fijas a la muestra (µm del mundo): la misma mancha cae igual en baldosas vecinas
function hash(a, b, c) { let h = Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(c, 2147483647); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function manchas(g, W, s, fov, dx, dy, semilla, pinta) {
  const c = fov * 0.42, mitad = W / (2 * s);                 // una mancha por celda de ~0.4 campos
  const x0 = Math.floor((-dx - mitad) / c) - 1, x1 = Math.floor((-dx + mitad) / c) + 1;
  const y0 = Math.floor((-dy - mitad) / c) - 1, y1 = Math.floor((-dy + mitad) / c) + 1;
  for (let i = x0; i <= x1; i++) for (let j = y0; j <= y1; j++) {
    const px = (i + hash(i, j, semilla)) * c, py = (j + hash(j, i, semilla + 1)) * c, r = c * (0.55 + 0.6 * hash(i, j, semilla + 2));
    pinta(W / 2 - (px + dx) * s, W / 2 - (py + dy) * s, r * s, hash(i, j, semilla + 3));
  }
}
const ruidos = new Map();                                    // grano de cámara: un ruido D×D que se repite por baldosa
function ruido(D) {
  let c = ruidos.get(D);
  if (c) return c;
  c = lienzo(D); const g = c.getContext("2d"), im = g.createImageData(D, D), d = im.data;
  let a = 12345;
  for (let i = 0; i < d.length; i += 4) {
    a = (Math.imul(a, 1664525) + 1013904223) >>> 0; const u = a / 4294967296;
    a = (Math.imul(a, 1664525) + 1013904223) >>> 0; const v = (u + a / 4294967296) / 2;   // triangular: más cerca del gris
    const q = Math.round(128 + (v - 0.5) * 120);
    d[i] = d[i + 1] = d[i + 2] = q; d[i + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  ruidos.set(D, c);
  return c;
}

// pirámide de desenfoque: cada nivel es el anterior a la mitad (suavizado); ampliado, se ve desenfocado
function piramide(base, niveles = [], suavizar = true) {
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
    if (conFiltro && suavizar) g.filter = "blur(0.7px)";   // quita el escalonado al ampliar (Safari antiguo: solo reduce)
    g.drawImage(niveles[n - 1], 0, 0, w, h);
    if (conFiltro && suavizar) g.filter = "none";
  }
  return niveles;
}

// dibuja la pirámide con un desenfoque de «sigma» px: mezcla los 2 niveles vecinos
function conDesenfoque(g, niveles, sigma, x, y, w, h, alfa = 1, sig = SIGMAS) {
  let n = 0;
  while (n + 1 < NIVELES && sig[n + 1] <= sigma) n++;
  const f = n + 1 < NIVELES ? Math.max(0, (sigma - sig[n]) / (sig[n + 1] - sig[n])) : 0;
  const pon = (c) => g.drawImage(c, x, y, w, h);
  g.globalAlpha = alfa;
  pon(niveles[n]);
  if (f > 0.02) { g.globalAlpha = alfa * f; pon(niveles[n + 1]); }
  g.globalAlpha = 1;
}

// lo mismo para una capa TRANSPARENTE (planos 1 y 2): encimar los dos niveles sumaría su opacidad (la capa se veía más
// fuerte justo antes de cambiar de nivel y «brincaba»); aquí se mezclan de verdad en un lienzo aparte (n·(1−f) + (n+1)·f,
// con «lighter»: interpolación exacta) y luego se pone encima. a y b: los dos lienzos; f: cuánto del segundo
const mezclas = new Map();
function ponerMezcla(g, a, b, f, x, y, w, h) {
  if (f < 0.02 || !b) { g.drawImage(a, x, y, w, h); return; }
  if (f > 0.98) { g.drawImage(b, x, y, w, h); return; }
  const k = `${a.width}x${a.height}`;
  let t = mezclas.get(k);
  if (!t) mezclas.set(k, (t = lienzo(a.width, a.height)));
  const gt = t.getContext("2d");
  gt.setTransform(1, 0, 0, 1, 0, 0); gt.globalCompositeOperation = "copy"; gt.globalAlpha = 1 - f; gt.drawImage(a, 0, 0);
  gt.globalCompositeOperation = "lighter"; gt.globalAlpha = f; gt.imageSmoothingEnabled = true; gt.drawImage(b, 0, 0, t.width, t.height);
  gt.globalCompositeOperation = "source-over"; gt.globalAlpha = 1;
  g.drawImage(t, x, y, w, h);
}
function capaConDesenfoque(g, niveles, sigma, x, y, w, h, sig) {
  let n = 0;
  while (n + 1 < NIVELES && sig[n + 1] <= sigma) n++;
  const f = n + 1 < NIVELES ? Math.max(0, Math.min(1, (sigma - sig[n]) / (sig[n + 1] - sig[n]))) : 0;
  ponerMezcla(g, niveles[n], niveles[n + 1], f, x, y, w, h);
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
  if (c < 1 && b > 1) b = 1 + (b - 1) * (1 - 1.7 * (1 - c));                 // abierto y con mucha luz: deslumbra, pero las células no se borran
  multiplicar(g, D, b);
  if (c >= 1) { sumar(g, D, -0.5 * (c - 1) / c); multiplicar(g, D, c); }     // (y − h)·c, con h = ½(c − 1)/c
  else { multiplicar(g, D, c); sumar(g, D, Math.min(1, b) * (1 - c)); }      // diafragma muy abierto: se lava hacia lo claro de su luz, no hacia el gris (antes, y·c + ½(1 − c), abrirlo oscurecía el campo)
  g.globalCompositeOperation = "source-over";
}

export class CampoRapido {
  /** ¿la página está en medio de algo (un viaje, un dedo)? Entonces las vecinas esperan. Lo pone la página */
  static ocupada = () => false;
  constructor(visible) {
    this.c = visible;
    this.gv = contexto2d(visible);                      // (en modo seguro desde el arranque ya es blando)
    this.g = this.gv;
    this.sal = null;                                    // modo seguro a media sesión: se pinta aquí y se copia al visible
    this.D = 0;
    this.baldosas = new Map();
    this.F = null; this.claveF = null;                  // campo compuesto con margen (para desenfocar sin orillas)
    this.nivelesF = []; this.piramideLista = false;
    this.vinetas = new Map();
    this.tmp = [];                                      // lienzos de trabajo para hornear baldosas realistas
    this.dibujadas = 0;                                 // baldosas dibujadas (para las pruebas)
    this.texturas = versionTexturas;
    this.fotos = versionFotos;
    this.vPlanos = versionPlanos;
    this.planos = new Map();                            // baldosas de los planos 1 y 2 (LRU aparte)
    this.Fp = [null, null, null]; this.FpM = [null, null, null]; this.nivelesP = [null, [], []];
    this.capaHecha = [null, {}, {}];                    // por plano: ya compuesto { full, mitad, piramide } para este campo
    this.capas = [];
  }
  tamano(D) {
    if (D === this.D) return;
    this.D = D; this.c.width = this.c.height = D;
    // lo anterior devuelve su memoria ya (en iOS la memoria de lienzos es poca y no se libera sola)
    for (const c of [...this.baldosas.values(), ...this.planos.values(), ...this.vinetas.values(), ...this.tmp, this.F, ...this.nivelesF, ...this.Fp, ...this.FpM,
      ...this.nivelesP.flat(), ...(this.bordes || []), this.polvoC, this._mancha, this.sal]) soltar(c);
    this._mancha = null;
    if (this.blando) { this.sal = lienzo(D); this.g = contexto2d(this.sal); }
    this.max = D > 760 ? 14 : MAX_BALDOSAS;             // campo grande («ojo en el ocular»): menos baldosas, misma memoria
    this.P = Math.ceil(D / 10);                         // margen alrededor del campo
    this.obra = null; this.baldosas.clear(); this.vinetas.clear(); this.tmp = []; this.planos.clear();
    this.F = lienzo(D + 2 * this.P); this.claveF = null; this.nivelesF = [];
    const Wm = Math.ceil((D + 2 * this.P) / 2);         // planos 1 y 2: completo (cerca del foco) y a la mitad (borroso)
    this.Fp = [null, lienzo(D + 2 * this.P), lienzo(D + 2 * this.P)]; this.FpM = [null, lienzo(Wm), lienzo(Wm)]; this.nivelesP = [null, [], []];
    this.capaHecha = [null, {}, {}];
    this.bordes = null; this.polvoC = null;
  }
  // modo seguro a media sesión: el lienzo visible ya tiene su contexto (no se puede cambiar), así que todo se arma en
  // lienzos blandos y al visible solo llega una copia (drawImage simple). Al recargar, el visible también es blando.
  asegurar() { if (this.blando) return; this.blando = true; const D = this.D; this.D = 0; if (D) this.tamano(D); this.claveF = null; }
  lienzoTmp(n, w) { let c = this.tmp[n]; if (!c || c.width !== w) c = this.tmp[n] = lienzo(w); return c; }
  baldosa(m, fov, i, j, estilo = "dibujo") {
    const k = `${m.id}|${fov}|${i}|${j}|${estilo}`;
    if (this.obra?.k === k && this.obra.D === this.D) while (!this.porPartes(m, fov, i, j, estilo));      // ya iba por partes: se termina, no se empieza otra vez
    let b = this.baldosas.get(k);
    if (b) { this.baldosas.delete(k); this.baldosas.set(k, b); return b; }       // la más usada al final (LRU)
    if (this.baldosas.size >= this.max) {                                       // se recicla el canvas más viejo
      const viejo = this.baldosas.keys().next().value;
      b = this.baldosas.get(viejo); this.baldosas.delete(viejo);
    } else b = lienzo(this.D);
    if (estilo === "foto") dibujarFoto(b.getContext("2d"), this.D, m, fov, i * fov, j * fov);
    else if (estilo === "realista") this.hornearRealista(b, m, fov, i * fov, j * fov);
    else dibujarCampo(b.getContext("2d"), this.D, m, fov, i * fov, j * fov, { fondoPlano: true, plano: activas(m, fov) ? 0 : null });
    this.obra = null; this.dibujadas++;      // (los lienzos de trabajo se comparten: la que iba por partes vuelve a empezar)
    this.baldosas.set(k, b);
    return b;
  }
  /** La misma baldosa, por franjas: cada llamada hace una y dice si ya quedó completa. Una de la hoja cuesta ~130 ms en la PC y más de medio segundo en un
   * celular sencillo; de un jalón, en la mesa, se sentía (1 ene) */
  porPartes(m, fov, i, j, estilo, todas = false) {
    const t = performance.now(), ya = this.unaParte(m, fov, i, j, estilo, todas); this.msParte = Math.max(performance.now() - t, (this.msParte ?? 99) * 0.8); return ya;
  }
  unaParte(m, fov, i, j, estilo, todas) {
    const k = `${m.id}|${fov}|${i}|${j}|${estilo}`, D = this.D; if (this.baldosas.has(k)) return true;
    if (estilo === "foto" || m.soloFoto) { this.baldosa(m, fov, i, j, estilo); return true; }
    const q = estilo === "realista" ? Math.ceil(D * 0.05) : 0, W = D + 2 * q;
    if (this.obra?.k !== k || this.obra.D !== D) this.obra = { k, D, n: 0, c: q ? this.lienzoTmp(0, W) : lienzo(D) };
    const O = this.obra, y = (n) => Math.round(W * n / FRANJAS);
    if (O.n < FRANJAS) { dibujarCampo(O.c.getContext("2d"), W, m, fov * W / D, i * fov, j * fov, { fondoPlano: true, estilo, plano: activas(m, fov) ? 0 : null, franja: [y(O.n), y(O.n + 1), todas] }); O.n++; if (q || O.n < FRANJAS) return false; }
    let b = O.c; if (q) { b = lienzo(D); this.hornearRealista(b, m, fov, i * fov, j * fov, true); }
    this.obra = null; if (this.baldosas.size >= this.max) { const viejo = this.baldosas.keys().next().value; soltar(this.baldosas.get(viejo)); this.baldosas.delete(viejo); }
    this.dibujadas++; this.precargadas = (this.precargadas || 0) + 1; this.baldosas.set(k, b); return true;
  }
  // baldosa realista: se pinta con margen (para que el desenfoque no deje orillas), se desenfoca suave, se mezcla con una
  // copia más borrosa donde caen las manchas de «fuera de foco», se le da intensidad desigual y al final el grano
  hornearRealista(b, m, fov, dx, dy, pintada = false) {
    const D = this.D, q = Math.ceil(D * 0.05), W = D + 2 * q, s = D / fov, u = D / 600;
    const A = this.lienzoTmp(0, W), B = this.lienzoTmp(1, W), C = this.lienzoTmp(2, Math.ceil(W / 2)), M = this.lienzoTmp(3, W);
    if (!pintada) dibujarCampo(A.getContext("2d"), W, m, fov * W / D, dx, dy, { fondoPlano: true, estilo: "realista", plano: activas(m, fov) ? 0 : null });
    desenfocar(B, A, 0.7 * u);                                       // bordes y núcleos suaves (no hay contorno nítido)
    desenfocar(C, A, 1.4 * u);                                       // mitad de resolución: ampliado, ≈ 3 px de desenfoque
    const gm = M.getContext("2d");                                   // dónde está un poco fuera de foco
    gm.setTransform(1, 0, 0, 1, 0, 0); gm.globalCompositeOperation = "copy"; gm.fillStyle = "rgba(0,0,0,0)"; gm.fillRect(0, 0, W, W);
    gm.globalCompositeOperation = "source-over";
    manchas(gm, W, s, fov, dx, dy, 11, (x, y, r, h) => {
      if (h < 0.45) return;
      const gr = gm.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, `rgba(0,0,0,${(0.35 + 0.5 * h).toFixed(2)})`); gr.addColorStop(1, "rgba(0,0,0,0)");
      gm.fillStyle = gr; gm.fillRect(x - r, y - r, 2 * r, 2 * r);
    });
    const gc = C.getContext("2d");
    gc.globalCompositeOperation = "destination-in"; gc.drawImage(M, 0, 0, C.width, C.height); gc.globalCompositeOperation = "source-over";
    const gb = B.getContext("2d");
    gb.globalCompositeOperation = "source-over"; gb.drawImage(C, 0, 0, W, W);
    gb.globalCompositeOperation = "multiply";                        // intensidad desigual: tinción y grosor no son parejos
    manchas(gb, W, s, fov, dx, dy, 23, (x, y, r, h) => {
      const gr = gb.createRadialGradient(x, y, 0, x, y, r), k = 0.04 + 0.08 * h;
      gr.addColorStop(0, `rgba(205, 190, 165, ${k.toFixed(3)})`); gr.addColorStop(1, "rgba(205, 190, 165, 0)");
      gb.fillStyle = gr; gb.fillRect(x - r, y - r, 2 * r, 2 * r);
    });
    gb.globalCompositeOperation = "source-over";
    const g = b.getContext("2d");
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "copy"; g.globalAlpha = 1;
    g.drawImage(B, -q, -q);
    g.globalCompositeOperation = "soft-light"; g.globalAlpha = 0.32;  // grano de la cámara
    g.drawImage(ruido(D), 0, 0);
    g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
  }
  // baldosa de un plano (1 o 2), transparente, a resolución completa: Dibujo tal cual; Realista suave y con grano
  baldosaPlano(m, fov, i, j, k, estilo = "realista") {
    const c = `${m.id}|${fov}|${i}|${j}|p${k}|${estilo}`;
    let b = this.planos.get(c);
    if (b) { this.planos.delete(c); this.planos.set(c, b); return b; }
    if (this.planos.size >= MAX_PLANOS) { const v = this.planos.keys().next().value; b = this.planos.get(v); this.planos.delete(v); }
    else b = lienzo(this.D);
    const D = this.D;
    if (estilo === "realista") {
      const A = this.lienzoTmp(4, D);
      dibujarCampo(A.getContext("2d"), D, m, fov, i * fov, j * fov, { estilo, plano: k });
      desenfocar(b, A, 0.7 * D / 600);                               // igual de suave que el plano 0
      const g = b.getContext("2d");
      g.globalCompositeOperation = "source-atop"; g.globalAlpha = 0.07;  // un poco de grano, solo sobre las células
      g.drawImage(ruido(D), 0, 0);
      g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
    } else dibujarCampo(b.getContext("2d"), D, m, fov, i * fov, j * fov, { estilo, plano: k });
    this.dibujadasP = (this.dibujadasP || 0) + 1;
    this.planos.set(c, b);
    return b;
  }
  // compone el plano k del campo actual: completo (cerca del foco) o a la mitad (borroso); una vez por campo compuesto
  capa(k, completo) {
    const h = this.capaHecha[k], cual = completo ? "full" : "mitad";
    if (h[cual]) return completo ? this.Fp[k] : this.FpM[k];
    h[cual] = true;
    const { m, fov, bx, by, i0, i1, j0, j1, r } = this.cv, D = this.D, f = completo ? 1 : 0.5;
    const L = completo ? this.Fp[k] : this.FpM[k], gp = L.getContext("2d");
    gp.setTransform(1, 0, 0, 1, 0, 0); gp.globalCompositeOperation = "copy"; gp.fillStyle = "rgba(0,0,0,0)"; gp.fillRect(0, 0, L.width, L.height);
    gp.globalCompositeOperation = "source-over";
    const poner = (estilo, a) => {
      gp.globalAlpha = a;
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) gp.drawImage(this.baldosaPlano(m, fov, i, j, k, estilo), (bx + i * D) * f, (by + j * D) * f, D * f, D * f);
    };
    if (r < 1) poner("dibujo", r > 0 ? 1 - r : 1);      // mezclando Dibujo ↔ Realista: los dos, cada uno con su parte
    if (r > 0) poner("realista", r);
    gp.globalAlpha = 1;
    return L;
  }
  alDia() {
    if (this.texturas !== versionTexturas) {            // llegaron las texturas reales: las baldosas realistas se rehacen
      this.texturas = versionTexturas; this.obra = null;
      for (const k of [...this.baldosas.keys()]) if (k.endsWith("|realista")) this.baldosas.delete(k);
      for (const k of [...this.planos.keys()]) if (k.endsWith("|realista")) this.planos.delete(k);
      this.claveF = null;
    }
    if (this.vPlanos !== versionPlanos) {               // llegaron los planos de una laminilla: todo se rehace por planos
      this.vPlanos = versionPlanos; this.obra = null;
      this.baldosas.clear(); this.planos.clear(); this.claveF = null;
    }
    if (this.fotos !== versionFotos) {                  // llegó una foto: sus baldosas (hechas sin ella) se rehacen
      this.fotos = versionFotos; this.obra = null;
      for (const k of [...this.baldosas.keys()]) if (k.endsWith("|foto")) this.baldosas.delete(k);
      this.claveF = null;
    }
  }
  // qué baldosas (i, j) tocan el campo; la (i, j) cae en x = bx + i·D, y = by + j·D
  rango(fov, dx, dy) {
    const D = this.D, P = this.P, W = D + 2 * P, s = D / fov;
    const bx = Math.round(-dx * s + P), by = Math.round(-dy * s + P);           // desplazamiento entero: sin costuras
    return { bx, by, i0: Math.floor(-bx / D), i1: Math.floor((W - 1 - bx) / D), j0: Math.floor(-by / D), j1: Math.floor((W - 1 - by) / D) };
  }
  /** Hace UNA de las imágenes que va a pedir `pintar(o)` y dice si la hizo; con todas hechas, regresa falso. La mesa la llama en ratos libres con la
   * laminilla ya puesta: así, al asomarse al ocular no queda nada por dibujar (Gato, 1 ene: en un celular sencillo la entrada se trababa medio segundo) */
  adelantar({ m, fov, dx, dy, real = 0, foto = false }) {
    this.alDia(); this.tUrge = performance.now();      // mientras tanto las vecinas de la muestra anterior esperan: las dos usan la misma obra, y en un aparato lento cada una le tiraba lo hecho a la otra y ninguna acababa (1 ene)
    const { i0, i1, j0, j1 } = this.rango(fov, dx, dy), r = Math.round(real * 100) / 100, estilos = foto ? ["foto"] : [...(r < 1 ? ["dibujo"] : []), ...(r > 0 ? ["realista"] : [])], ks = foto ? [] : capasDe(m, fov).map((p) => p.capa);
    for (const e of estilos) for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      if (!this.baldosas.has(`${m.id}|${fov}|${i}|${j}|${e}`)) { this.porPartes(m, fov, i, j, e); return true; }
      for (const k of ks) if (!this.planos.has(`${m.id}|${fov}|${i}|${j}|p${k}|${e}`)) { this.baldosaPlano(m, fov, i, j, k, e); return true; }
    }
    this.tUrge = 0; return false;
  }
  componer(m, fov, dx, dy, real = 0, foto = false) {
    const D = this.D, P = this.P, W = D + 2 * P, { bx, by, i0, i1, j0, j1 } = this.rango(fov, dx, dy);
    const r = Math.round(real * 100) / 100;
    this.alDia();
    const clave = `${m.id}|${fov}|${bx}|${by}|${foto ? "foto" : r}`;
    if (clave === this.claveF) return;
    if (this.ultimo && this.ultimo[2] === fov) { const x = this.ultimo[0] - bx, y = this.ultimo[1] - by, n = Math.hypot(x, y); if (n) this.hacia = [x / n, y / n]; } this.ultimo = [bx, by, fov];
    this.claveF = clave; this.piramideLista = false; this.capaHecha = [null, {}, {}]; this.bordesListos = false;
    this.tMov = performance.now();                      // la precarga espera a que el campo se quede quieto
    const g = this.F.getContext("2d");
    g.setTransform(1, 0, 0, 1, 0, 0);
    const M = D / 2;                                    // vecinas: las que entran si el carro se mueve medio campo
    this.vista = { m, fov, i0, i1, j0, j1, estilo: foto ? "foto" : r === 0 ? "dibujo" : r === 1 ? "realista" : null,
      a0: Math.floor((-bx - M) / D), a1: Math.floor((W - 1 - bx + M) / D), b0: Math.floor((-by - M) / D), b1: Math.floor((W - 1 - by + M) / D) };
    this.precargar();
    const capa = (estilo, alfa) => {
      g.globalAlpha = alfa;
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) g.drawImage(this.baldosa(m, fov, i, j, estilo), bx + i * D, by + j * D);
      g.globalAlpha = 1;
    };
    if (foto) { this.capas = []; capa("foto", 1); return; }
    if (r < 1) capa("dibujo", 1);
    if (r > 0) capa("realista", r);
    this.capas = capasDe(m, fov);                             // planos 1 y 2: se componen al pintar (capa), según el foco
    this.cv = { m, fov, bx, by, i0, i1, j0, j1, r };
  }
  // en ratos libres, hornea una por una las baldosas vecinas de las que se ven: al mover el carro ya están listas
  precargar() {
    if (this.esperando) return;
    this.esperando = true;
    ocioso(() => {
      this.esperando = false;
      const quieto = performance.now() - (this.tMov || 0);
      // moviéndose también, si sus pedazos son chicos: a 40× un recorrido largo acababa las vecinas y cada nueva se hacía completa con el dedo puesto (1 ene)
      if ((quieto < 400 && !(this.msParte < PARTE_MS)) || CampoRapido.ocupada() || (this.tUrge && performance.now() - this.tUrge < 1500)) { this.esperando = true; setTimeout(() => { this.esperando = false; this.precargar(); }, Math.max(150, 420 - quieto)); return; }   // hornear (~0.1 s) a media marcha daría tirones
      const v = this.vista;
      if (!v || !v.estilo) return;                            // mezclando los dos estilos no caben
      if ((v.a1 - v.a0 + 1) * (v.b1 - v.b0 + 1) > this.max - 2) return;
      const lista = []; for (let i = v.a0; i <= v.a1; i++) for (let j = v.b0; j <= v.b1; j++) lista.push([i, j]);
      const hacia = this.hacia || [0, 0], empezada = `${v.m.id}|${v.fov}|`, orden = ([i, j]) => (this.obra?.k === `${empezada}${i}|${j}|${v.estilo}` ? -99 : -(i * hacia[0] + j * hacia[1])); lista.sort((p, q) => orden(p) - orden(q));      // la empezada se termina; luego, hacia donde se mueve
      for (const [i, j] of lista) {
        if (this.baldosas.has(`${v.m.id}|${v.fov}|${i}|${j}|${v.estilo}`)) continue;
        if (!this.porPartes(v.m, v.fov, i, j, v.estilo)) { this.precargar(); return; }
        // las de la vista vuelven al final de la cola (que la precarga no las saque de la caché)
        for (let a = v.i0; a <= v.i1; a++) for (let b = v.j0; b <= v.j1; b++) this.baldosa(v.m, v.fov, a, b, v.estilo);
        this.precargar();                                     // una por rato libre
        return;
      }
      // planos 1 y 2 de la vista y las vecinas (si caben todas en su caché)
      const ks = capasDe(v.m, v.fov).map((p) => p.capa);
      if (v.estilo !== "foto" && ks.length && (v.a1 - v.a0 + 1) * (v.b1 - v.b0 + 1) * ks.length <= MAX_PLANOS) {
        for (let i = v.a0; i <= v.a1; i++) for (let j = v.b0; j <= v.b1; j++) for (const k of ks) {
          if (this.planos.has(`${v.m.id}|${v.fov}|${i}|${j}|p${k}|${v.estilo}`)) continue;
          this.baldosaPlano(v.m, v.fov, i, j, k, v.estilo);
          for (let a = v.i0; a <= v.i1; a++) for (let b = v.j0; b <= v.j1; b++) for (const q of ks) this.baldosaPlano(v.m, v.fov, a, b, q, v.estilo);
          this.precargar();
          return;
        }
      }
      // luego, las de la vista en el otro estilo (el primer cambio Dibujo ↔ Realista no se traba), si caben todas
      if (v.estilo === "foto") return;
      const otro = v.estilo === "dibujo" ? "realista" : "dibujo", nv = (v.i1 - v.i0 + 1) * (v.j1 - v.j0 + 1);
      if (otro === "realista" && !texturasListas(v.m.id)) {   // primero sus texturas (rato libre); al llegar se vuelve a pintar y sigue
        if (ocioPermitido && v.m.id !== "vacia") pedirTexturas(v.m.id);
        return;
      }
      if ((v.a1 - v.a0 + 1) * (v.b1 - v.b0 + 1) + nv > this.max - 2) return;
      for (let i = v.i0; i <= v.i1; i++) for (let j = v.j0; j <= v.j1; j++) {
        if (this.baldosas.has(`${v.m.id}|${v.fov}|${i}|${j}|${otro}`)) continue;
        this.porPartes(v.m, v.fov, i, j, otro);
        this.precargar();
        return;
      }
    });
  }
  // cuántas baldosas le faltan a la precarga (pruebas: esperar a que termine)
  pendientes() {
    const v = this.vista;
    if (!v || !v.estilo) return 0;
    const N = (v.a1 - v.a0 + 1) * (v.b1 - v.b0 + 1), nv = (v.i1 - v.i0 + 1) * (v.j1 - v.j0 + 1);
    if (N > this.max - 2) return 0;
    const falta = (i, j, e) => !this.baldosas.has(`${v.m.id}|${v.fov}|${i}|${j}|${e}`);
    let n = 0;
    for (let i = v.a0; i <= v.a1; i++) for (let j = v.b0; j <= v.b1; j++) n += falta(i, j, v.estilo);
    const otro = v.estilo === "dibujo" ? "realista" : "dibujo";
    if (v.estilo !== "foto" && N + nv <= this.max - 2) for (let i = v.i0; i <= v.i1; i++) for (let j = v.j0; j <= v.j1; j++) n += falta(i, j, otro);
    return n;
  }
  // A4: halos de borde. Cerca del foco cada orilla tiene un halo: claro si la platina quedó arriba del foco y oscuro si
  // quedó abajo (se invierte al pasar por el foco). Bordes = |nítido − desenfocado|, calculado una vez por campo compuesto.
  halos(g, foco, real) {
    const f = Math.abs(foco), k = Math.min(1, f / 1.2) * Math.max(0, Math.min(1, (7 - f) / 5)) * real;
    if (k < 0.03) return;
    const D = this.D, P = this.P, W = D + 2 * P;
    if (!this.bordesListos) {
      if (!this.piramideLista) { piramide(this.F, this.nivelesF); this.piramideLista = true; }
      this.bordes ||= [lienzo(W), lienzo(W)];
      const [cl, os] = this.bordes, gc = cl.getContext("2d"), go = os.getContext("2d");
      gc.setTransform(1, 0, 0, 1, 0, 0); gc.globalCompositeOperation = "copy"; gc.globalAlpha = 1;
      gc.imageSmoothingEnabled = true; gc.drawImage(this.nivelesF[3], 0, 0, W, W);
      gc.globalCompositeOperation = "difference"; gc.drawImage(this.F, 0, 0);        // orillas claras sobre negro
      gc.globalCompositeOperation = "lighter"; gc.drawImage(cl, 0, 0); gc.drawImage(cl, 0, 0);   // ×4: las orillas tenues también se ven
      gc.globalCompositeOperation = "source-over";
      go.setTransform(1, 0, 0, 1, 0, 0); go.globalCompositeOperation = "copy"; go.fillStyle = "#fff"; go.fillRect(0, 0, W, W);
      go.globalCompositeOperation = "difference"; go.drawImage(cl, 0, 0);            // orillas oscuras sobre blanco
      go.globalCompositeOperation = "source-over";
      this.bordesListos = true;
    }
    const [cl, os] = this.bordes;
    g.globalCompositeOperation = foco > 0 ? "lighter" : "multiply";
    g.globalAlpha = Math.min(1, k * (foco > 0 ? 0.55 : 1));
    g.drawImage(foco > 0 ? cl : os, -P - D * 0.004, -P - D * 0.004, W + D * 0.008, W + D * 0.008);   // un poco más ancho: el halo sale de la orilla
    g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
  }
  // A3: polvo en el lente del ocular: motas desenfocadas fijas (aros suaves y puntos), iguales en todas las muestras
  polvo() {
    if (this.polvoC?.width === this.D) return this.polvoC;
    const D = this.D, c = this.polvoC = lienzo(D), g = c.getContext("2d");
    let a = 9001; const azar = () => ((a = (Math.imul(a, 1664525) + 1013904223) >>> 0) / 4294967296);
    for (let n = 0; n < 13; n++) {
      const x = D * (0.12 + 0.76 * azar()), y = D * (0.12 + 0.76 * azar()), r = D * (0.006 + 0.022 * azar() ** 2);
      if (azar() < 0.45) {                           // aro de difracción (mota muy fuera de foco)
        g.strokeStyle = `rgba(70, 60, 45, ${(0.10 + 0.08 * azar()).toFixed(3)})`; g.lineWidth = r * 0.35;
        g.beginPath(); g.arc(x, y, r * 1.6, 0, Math.PI * 2); g.stroke();
      } else {
        const gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, `rgba(60, 50, 35, ${(0.28 + 0.2 * azar()).toFixed(3)})`); gr.addColorStop(1, "rgba(60, 50, 35, 0)");
        g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
      }
    }
    return c;
  }
  // huella de dedo en la lente del ocular: una zona grande lechosa y desenfocada, con arcos tenues de la huella
  manchaDedo() {
    if (this._mancha?.width === this.D) return this._mancha;
    const D = this.D, c = this._mancha = lienzo(D), g = c.getContext("2d");
    const x = D * 0.58, y = D * 0.42, r = D * 0.36;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, "rgba(238, 232, 214, .62)"); gr.addColorStop(0.6, "rgba(238, 232, 214, .38)"); gr.addColorStop(1, "rgba(238, 232, 214, 0)");
    g.fillStyle = gr; g.fillRect(0, 0, D, D);
    if (conFiltro) g.filter = `blur(${(D / 160).toFixed(1)}px)`;
    g.strokeStyle = "rgba(255, 252, 240, .35)"; g.lineWidth = D / 90;
    for (let k = 0; k < 7; k++) { g.beginPath(); g.ellipse(x, y + k * D * 0.012, r * (0.25 + k * 0.08), r * (0.18 + k * 0.06), -0.4, 0.3, 2.6); g.stroke(); }
    g.filter = "none";
    return c;
  }
  vineta(m, real = false) {                            // la luz cae un poco hacia la orilla del campo
    const k = m.id + (real ? "|r" : "");
    let v = this.vinetas.get(k);
    if (v) return v;
    const D = this.D, a = m.fondo[0], b = m.fondo[1], ch = (h, i) => parseInt(h.slice(1 + 2 * i, 3 + 2 * i), 16);
    const r = [0, 1, 2].map((i) => Math.round(255 * ch(b, i) / ch(a, i)));
    v = lienzo(D);
    const g = v.getContext("2d"), gr = g.createRadialGradient(D / 2, D / 2, 0, D / 2, D / 2, D / 2);
    gr.addColorStop(0, "#fff");
    if (real) { gr.addColorStop(0.6, "#fafcfe"); gr.addColorStop(1, "#d0d7e0"); }   // LED blanco: cae más en la orilla, sin teñir
    else gr.addColorStop(1, `rgb(${r.join(",")})`);
    g.fillStyle = gr; g.fillRect(0, 0, D, D);
    this.vinetas.set(k, v);
    return v;
  }
  // o: { m, fov, dx, dy (µm), sigma (desenfoque, en «px de 300»), lavado (0‥1), b, c, real (0 dibujo ‥ 1 realista) }
  pintar(o) {
    const D = this.D, P = this.P, W = D + 2 * P, g = this.g;
    const real = o.real || 0;
    this.tMov = performance.now();                      // enfocar, la luz o el carro: la precarga espera a que se quede quieto
    this.componer(o.m, o.fov, o.dx, o.dy, real, !!o.foto);
    const planos = this.capas.length > 0 && o.foco !== undefined;
    // con planos, cada uno se desenfoca según su distancia al foco (o.foco: en tolerancias, con signo; foco < 0 = platina
    // más abajo = se enfoca más arriba en la muestra); la profundidad de campo (o.dof) depende del diafragma
    const sigmaDe = (z) => planos ? Math.min(Math.abs(o.foco + z) * (o.dof ?? 1), 30) * D / 300 : o.sigma * D / 300;
    const sigma = sigmaDe(0);                           // mismo desenfoque que el filtro CSS de antes
    if (sigma > 0.4 && !this.piramideLista) { piramide(this.F, this.nivelesF); this.piramideLista = true; }
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = "source-over";
    if (sigma <= 0.4) g.drawImage(this.F, -P, -P);
    else conDesenfoque(g, this.nivelesF, sigma, -P, -P, W, W);
    if (planos) for (const p of this.capas) {
      const k = p.capa, sk = sigmaDe(p.z);
      if (sk <= SIGMAS[1] / 2) { g.drawImage(this.capa(k, true), -P, -P); continue; }   // en foco: completo, nítido
      const L = this.capa(k, false);                                                    // borroso: a la mitad ≈ nivel 1
      if (sk < SIGMAS[1]) { ponerMezcla(g, this.capa(k, true), L, sk / SIGMAS[1] * 2 - 1, -P, -P, W, W); continue; }   // de nítido a borroso, sin brinco
      if (!this.capaHecha[k].piramide) { piramide(L, this.nivelesP[k], false); this.capaHecha[k].piramide = true; }
      capaConDesenfoque(g, this.nivelesP[k], sk, -P, -P, W, W, SIGMAS_P);
    }
    if (real > 0 && o.foco !== undefined) this.halos(g, o.foco, real);
    g.globalCompositeOperation = "multiply";
    if (o.foto) g.drawImage(this.vineta(o.m, true), 0, 0);
    else {
      if (real < 1) { g.globalAlpha = 1 - real; g.drawImage(this.vineta(o.m), 0, 0); }
      if (real > 0) { g.globalAlpha = real; g.drawImage(this.vineta(o.m, true), 0, 0); }
    }
    g.globalAlpha = 1;
    g.globalCompositeOperation = "source-over";
    if (o.lavado > 0.002) { g.fillStyle = `rgba(250, 252, 255, ${o.lavado.toFixed(3)})`; g.fillRect(0, 0, D, D); }
    if (o.polvo && real > 0) { g.globalAlpha = real; g.drawImage(this.polvo(), 0, 0); g.globalAlpha = 1; }   // A3: no se mueve con el carro
    if (o.mancha) g.drawImage(this.manchaDedo(), 0, 0);   // huella del dedo en la lente: no se mueve con el carro
    brilloContraste(g, D, o.b, o.c);
    if (this.sal) { const v = this.gv; v.setTransform(1, 0, 0, 1, 0, 0); v.globalCompositeOperation = "source-over"; v.globalAlpha = 1; v.drawImage(this.sal, 0, 0); }
    return contarVisibles(o.m, o.fov, o.dx, o.dy);
  }
}
