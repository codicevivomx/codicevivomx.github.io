// Lienzos 2D que se pintan igual en todos los celulares (estándar §13, «Blindaje en celular»).
//
// Por qué: en Chrome de Android un lienzo 2D se pinta con la tarjeta de video, y ahí los modos de mezcla que leen lo ya
// pintado («lighten», «multiply», «difference», «soft-light»…) dependen del controlador de cada cel: el 8 dic el campo
// del estereoscópico salió negro en un Android y en ninguna PC. Un lienzo «blando» (pedido con willReadFrequently) se
// pinta en el procesador, igual en todos lados. En Safari de iOS todos los lienzos ya se pintan así.
//
//   lienzoBlando(w, h)            → lienzo que SIEMPRE se pinta en el procesador (para campos chicos: ≤ ~1000 px de lado)
//   contexto2d(lienzo, blando)    → su contexto; blando = true lo fuerza; sin decirlo, lo decide el modo seguro
//   seguro.activo                 → modo seguro: lo prende el vigía al ver un campo negro (queda guardado en el equipo),
//                                   o la dirección con ?seguro=1 (y ?seguro=0 lo apaga)
//   medir(lienzo, zona)           → { media, max } de brillo (0‥255) del centro del lienzo (zona = fracción del lado)
//   vigilarNegro({ … })           → función que se llama después de pintar: si el campo debía verse y quedó negro,
//                                   avisa en pantalla una vez y llama alFallar (que prende el modo seguro y repinta)
//   soltar(lienzo)                → devuelve su memoria ya (en iOS la memoria de lienzos es poca y no se libera sola)
//   LADO_MAX                      → lado máximo de un lienzo (iOS no pinta más de 4096 × 4096 px)
import { reportar } from "./aviso-error.js";

const CLAVE = "codice-lienzo-seguro";
export const LADO_MAX = 4096;
const guardado = () => { try { return localStorage.getItem(CLAVE) === "1"; } catch { return false; } };
const q = new URLSearchParams(location.search).get("seguro");
if (q === "0") { try { localStorage.removeItem(CLAVE); } catch { /* sin almacenamiento */ } }
export const seguro = { activo: q === "1" || (q !== "0" && guardado()), porVigia: false };
export function prenderSeguro() {
  seguro.activo = true; seguro.porVigia = true;
  try { localStorage.setItem(CLAVE, "1"); } catch { /* sin almacenamiento */ }
}

export function contexto2d(lienzo, blando = seguro.activo) {
  return lienzo.getContext("2d", blando ? { willReadFrequently: true } : undefined);
}
const lado = (v) => Math.max(1, Math.min(LADO_MAX, Math.round(v)));
// lienzo según el modo (rápido normalmente; blando en modo seguro)
export function lienzo(w, h = w) { const c = document.createElement("canvas"); c.width = lado(w); c.height = lado(h); contexto2d(c); return c; }
export function lienzoBlando(w, h = w) { const c = document.createElement("canvas"); c.width = lado(w); c.height = lado(h); contexto2d(c, true); return c; }
export function soltar(c) { if (c) { c.width = 0; c.height = 0; } }

// brillo del centro: se copia a un lienzo blando de 16 × 16 y se lee ahí (no cambia cómo se pinta el lienzo medido)
let sonda = null;
export function medir(c, zona = 0.6) {
  try {
    if (!c || !c.width || !c.height) return null;
    sonda ||= lienzoBlando(16, 16);
    const g = contexto2d(sonda, true), L = Math.min(c.width, c.height) * zona;
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
    g.imageSmoothingEnabled = true;
    g.fillStyle = "#000"; g.fillRect(0, 0, 16, 16);             // lo transparente (lienzo vacío) cuenta como negro
    g.drawImage(c, (c.width - L) / 2, (c.height - L) / 2, L, L, 0, 0, 16, 16);
    const d = g.getImageData(0, 0, 16, 16).data;
    let s = 0, max = 0, min = 255;
    for (let i = 0; i < d.length; i += 4) { const v = (d[i] + d[i + 1] + d[i + 2]) / 3; s += v; if (v > max) max = v; if (v < min) min = v; }
    return { media: s / 256, max, min };
  } catch { return null; }
}
// «negro»: ningún punto del centro pasa de casi negro (un campo con luz, aunque la muestra sea oscura, tiene fondo o brillos)
export const esNegro = (m, tope = 14) => !!m && m.max <= tope;

// nombre: qué campo es · lienzo: () → el lienzo visible · debeVerse: () → true si en este momento debe verse algo (hay luz…)
// detalle: () → texto corto del estado, para la captura · alFallar: (veces) → qué hacer (prender modo seguro y repintar)
export function vigilarNegro({ nombre, lienzo: cual, debeVerse, detalle, alFallar, espera = 450 }) {
  let t = 0, fallas = 0, debiaAlPintar = true;
  const v = { fallas: 0, ultima: null };
  const revisar = () => {
    t = 0;
    let debe = false;
    try { debe = !!debeVerse(); } catch { return; }
    if (!debe || !debiaAlPintar) return;      // si al pintar no debía verse (luz apagada…), lo pintado es viejo: se espera al siguiente pintado
    const c = cual(), m = medir(c);
    v.ultima = m;
    if (!esNegro(m)) return;
    v.fallas = ++fallas;
    if (fallas > 2) return;                                     // primera vez: modo seguro; segunda: sigue negro; ya no insiste
    let d = ""; try { d = detalle?.() || ""; } catch { /* sin detalle */ }
    reportar(`${nombre} quedó en negro${fallas > 1 ? " también en modo seguro" : ""}${d ? ` (${d})` : ""}`, fallas > 1 ? "campo, 2.ª vez" : "campo");
    try { alFallar?.(fallas); } catch (err) { reportar(err, "modo seguro"); }
  };
  const tras = () => { clearTimeout(t); try { debiaAlPintar = !!debeVerse(); } catch { debiaAlPintar = false; } t = setTimeout(revisar, espera); };
  tras.ahora = () => { debiaAlPintar = true; revisar(); }; tras.estado = v;
  tras.debe = () => { try { return !!debeVerse(); } catch { return false; } };   // (pruebas)
  return tras;
}

// ¿sirve ctx.filter de verdad? (Safari anterior a 18 no lo tiene; no basta con que exista la propiedad)
let _filtro = null;
export function conFiltro() {
  if (_filtro !== null) return _filtro;
  try {
    const c = lienzoBlando(24, 24), g = contexto2d(c, true);
    if (!("filter" in g)) return (_filtro = false);
    g.filter = "blur(4px)"; g.fillStyle = "#fff"; g.fillRect(10, 10, 4, 4); g.filter = "none";
    const d = g.getImageData(6, 12, 1, 1).data;                 // a 4 px del cuadro: solo hay algo si el desenfoque funcionó
    _filtro = d[3] > 0;
  } catch { _filtro = false; }
  return _filtro;
}

// Vista 3D (WebGL): ¿salió algo? Se llama justo después de renderer.render(), en el mismo cuadro (ahí todavía se puede
// leer el lienzo). «Vacía» = todo del mismo color o transparente. Lee 12 renglones y 12 columnas de 1 px (puntos
// sueltos se saltan un instrumento chico o guardado; el lienzo entero es demasiado) y revisa solo tres veces (a los 2, 6 y 20 s); avisa una sola vez,
// cuando dos revisiones seguidas salen vacías.
//   const vista = vigilarVista3d({ nombre: "la vista 3D de la balanza", lienzo: () => renderer.domElement, debeVerse: () => modeloListo });
//   … renderer.render(escena, camara); vista(t);
export function vigilarVista3d({ nombre, lienzo: cual, debeVerse = () => true, detalle }) {
  let ultimo = 0, n = 0, seguidas = 0, avisado = false;
  const v = { revisiones: 0, planas: 0, ultima: null };
  const f = (t = performance.now(), forzar = false) => {
    if (!ultimo) ultimo = t;                                    // el reloj empieza en el primer cuadro
    if (avisado || (!forzar && (n >= 3 || t - ultimo < [2000, 4000, 14000][n]))) return v;
    ultimo = t;
    try {
      if (!debeVerse()) return v;
      const c = cual();
      if (!c || !c.width || c.getBoundingClientRect().width < 2) return v;
      const gl = c.getContext("webgl2") || c.getContext("webgl");
      if (!gl || gl.isContextLost()) return v;
      const lo = [255, 255, 255, 255], hi = [0, 0, 0, 0], W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, px = new Uint8Array(Math.max(W, H) * 4);
      const ve = (n) => { for (let i = 0; i < n * 4; i++) { const k = i & 3; if (px[i] < lo[k]) lo[k] = px[i]; if (px[i] > hi[k]) hi[k] = px[i]; } };
      for (let i = 0; i < 12; i++) {
        gl.readPixels(0, Math.floor(H * (i + 0.5) / 12), W, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); ve(W);
        gl.readPixels(Math.floor(W * (i + 0.5) / 12), 0, 1, H, gl.RGBA, gl.UNSIGNED_BYTE, px); ve(H);
      }
      const plano = hi.every((h, k) => h - lo[k] <= 4);
      n++; v.revisiones = n; v.ultima = { plano, alfa: hi[3] };
      if (!plano) { seguidas = 0; return v; }
      v.planas++;
      if (++seguidas >= 2) {
        avisado = true;
        let x = ""; try { x = detalle?.() || ""; } catch { /* sin detalle */ }
        reportar(`${nombre} quedó vacía${x ? ` (${x})` : ""}`, "3D");
      }
    } catch { /* no se pudo leer: no se avisa */ }
    return v;
  };
  f.estado = v;
  return f;
}
