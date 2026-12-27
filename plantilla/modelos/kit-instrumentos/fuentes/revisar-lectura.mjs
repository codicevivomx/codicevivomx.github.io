// ¿Se lee? Mide en la IMAGEN FINAL los textos de la página, los de los dibujos (canvas 2D) y los números, rayas y letreros del modelo 3D.
//   node revisar-lectura.mjs probeta              una pieza (o varias; sin nombre, todas las que tienen contenido/lectura/<pieza>.json)
//   node revisar-lectura.mjs --prueba             demuestra que sirve: página de control, y la probeta con su escala corregida solo en memoria
//   node revisar-lectura.mjs probeta --sin-gpu    dibuja por software, como GitHub; --comparar: con tarjeta y sin ella, y dice qué cambia
//   env: TAMANOS=360,433,pc,proyector · RAIZ (otra copia del repo) · SALIDA (capturas) · PUERTO · CALIDAD=ligera|media|alta
// Cómo mide: congela la página y toma la pantalla con la marca y sin ella. Lo que cambia es la tinta que de verdad llega a los ojos, con su
// fondo de verdad (vidrio, agua, sombra, suavizado). De ahí sale el contraste; lo que debía verse y no cambió está tapado o es del color del fondo.
// La pieza no se modifica: qué debe leerse y en qué vista lo dice contenido/lectura/<pieza>.json (cómo se escribe: contenido/lectura/LEER.md).
// Sale con 1 si algo no se lee; con 3 si todo pasó pero sin tarjeta gráfica: el 3D queda SIN CONFIRMAR, no aprobado.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { arrancar } from "./probador.mjs";
import { leerPNG } from "./blindaje.mjs";

const REPO = resolve(import.meta.dirname, "../../../.."), RAIZ = resolve(process.env.RAIZ || REPO), SALIDA = process.env.SALIDA || join(tmpdir(), "lectura");
const args = process.argv.slice(2), op = (o) => args.includes(o), piezas = args.filter((a) => !a.startsWith("--"));
// letra: px de la letra más chica; raya: px de grueso; paso: px de una raya a la siguiente. Una cifra mide 0.73 de su letra.
// Propuesta: unos 16 minutos de arco por cifra, con el cel a 30 cm, la PC a 60 cm y el proyector visto a unas 5 veces el alto de la imagen.
const TAMANOS = {
  360: { ancho: 360, alto: 800, dpr: 3, movil: true, letra: 12, raya: 1, paso: 4 },
  433: { ancho: 433, alto: 872, dpr: 2.5, movil: true, letra: 12, raya: 1, paso: 4 },
  pc: { ancho: 1366, alto: 768, dpr: 1, movil: false, letra: 14, raya: 1, paso: 4 },
  proyector: { ancho: 1920, alto: 1080, dpr: 1, movil: false, letra: 24, raya: 2, paso: 6 },
};
// a la letra se le perdonan 0.2 px, por los redondeos del navegador
const CIFRA = 0.73, TEXTO = 4.5, TRAZO = 3, VISIBLE = 0.85;      // VISIBLE: fracción de la marca que debe verse; menos es que algo la tapa
const cuales = (process.env.TAMANOS || Object.keys(TAMANOS).join()).split(",");

// ---- lo que se mete en la página antes de que cargue: atrapa la escena, el dibujante y los textos de los canvas, y sabe congelar
const ESPIA = `(() => {
  const L = window.__lectura = { escenas: [], cuadro: [], nuevo: [], textos: new Map(), quieto: false, graba: false };
  // three marca sus objetos con this.isScene = true: el prototipo avisa y la marca queda igual que siempre
  for (const k of ["isScene", "isWebGLRenderer"]) Object.defineProperty(Object.prototype, k, { configurable: true, get() { return undefined; }, set(v) {
    Object.defineProperty(this, k, { value: v, writable: true, configurable: true, enumerable: true }); if (v !== true) return;
    if (k === "isScene") { L.escenas.push(this); return; }
    queueMicrotask(() => { const r = this, real = r.render; r.render = function (e, c) { if (!L.repite) L.nuevo.push([r, r.getRenderTarget(), e, c]); return real.call(r, e, c); }; }); } });
  const cierra = () => { if (L.nuevo.length) { L.cuadro = L.nuevo; L.nuevo = []; } };
  const raf = window.requestAnimationFrame.bind(window), espera = [];
  window.requestAnimationFrame = (f) => { if (L.quieto) { espera.push(f); return -1; } return raf((t) => { if (L.quieto) { espera.push(f); return; } cierra(); f(t); }); };
  L.congela = (si) => { L.quieto = si; if (si) cierra(); else for (const f of espera.splice(0)) raf(f); };
  L.dibuja = () => { L.repite = true; for (const [r, destino, e, c] of L.cuadro) { r.setRenderTarget(destino); r.render(e, c); } L.repite = false; };
  // textos de un canvas 2D: se guarda su tinta (puntos antes y después de escribirlo)
  const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }, lum = (d, i) => 0.2126 * lin(d[i]) + 0.7152 * lin(d[i + 1]) + 0.0722 * lin(d[i + 2]);
  const P = CanvasRenderingContext2D.prototype, escribe = P.fillText;
  P.fillText = function (t, x, y, ...z) {
    if (!L.graba || !this.canvas.isConnected || !/\\S/.test(t)) return escribe.call(this, t, x, y, ...z);
    const m = this.measureText(t), T = this.getTransform(), q = [[-m.actualBoundingBoxLeft, -m.actualBoundingBoxAscent], [m.actualBoundingBoxRight, -m.actualBoundingBoxAscent], [-m.actualBoundingBoxLeft, m.actualBoundingBoxDescent], [m.actualBoundingBoxRight, m.actualBoundingBoxDescent]].map(([a, b]) => T.transformPoint({ x: x + a, y: y + b }));
    const xs = q.map((p) => p.x), ys = q.map((p) => p.y), x0 = Math.max(0, Math.floor(Math.min(...xs)) - 1), y0 = Math.max(0, Math.floor(Math.min(...ys)) - 1), w = Math.min(this.canvas.width, Math.ceil(Math.max(...xs)) + 1) - x0, h = Math.min(this.canvas.height, Math.ceil(Math.max(...ys)) + 1) - y0;
    if (w < 1 || h < 1) return escribe.call(this, t, x, y, ...z);
    const A = this.getImageData(x0, y0, w, h).data; escribe.call(this, t, x, y, ...z); const B = this.getImageData(x0, y0, w, h).data, c = [];
    for (let i = 0; i < A.length; i += 4) if (Math.max(Math.abs(A[i] - B[i]), Math.abs(A[i + 1] - B[i + 1]), Math.abs(A[i + 2] - B[i + 2])) > 2) { const a = lum(A, i), b = lum(B, i); c.push((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)); }
    c.sort((a, b) => b - a);
    L.textos.set(this.canvas.id + "|" + t, { t: String(t), canvas: this.canvas, caja: [x0, y0, w, h], letra: parseFloat((this.font.match(/([\\d.]+)px/) || [0, 0])[1]) * Math.hypot(T.a, T.b), contraste: c.length ? c[Math.floor(c.length * 0.1)] : 1, cuando: performance.now() });
  };
  const nombre = (e) => e.id ? "#" + e.id : e.tagName.toLowerCase() + (typeof e.className === "string" && e.className ? "." + e.className.trim().split(/\\s+/)[0] : "");
  // ¿tiene algo opaco encima? Las capas transparentes no tapan
  const opaco = (e) => { const s = getComputedStyle(e), a = (s.backgroundColor.match(/[\\d.]+/g) || []).map(Number); return s.visibility !== "hidden" && +s.opacity > 0.3 && (/^(IMG|VIDEO)$/.test(e.tagName) || s.backgroundImage !== "none" || (a.length === 3 || a[3] > 0.3)); };
  const encima = (e, r) => { let n = 0, k = 0, quien = ""; for (const fx of [0.05, 0.27, 0.5, 0.73, 0.95]) for (const fy of [0.25, 0.5, 0.75]) { n++; for (const h of document.elementsFromPoint(r.left + r.width * fx, r.top + r.height * fy)) { if (h === e || h.contains(e) || e.contains(h)) break; if (opaco(h)) { k++; quien ||= nombre(h); break; } } } return { tapa: k / n, quien }; };
  const estilo = (t) => { const s = document.createElement("style"); s.textContent = t; return (si) => { if (si) document.documentElement.append(s); else s.remove(); }; };
  L.fijo = estilo("*,*::before,*::after{transition:none!important;animation-play-state:paused!important;pointer-events:auto!important;caret-color:transparent!important}");
  L.sinTexto = estilo("*,*::before,*::after,*::placeholder{-webkit-text-fill-color:transparent!important;text-shadow:none!important;text-decoration-color:transparent!important}svg text,svg tspan{fill:transparent!important;stroke:transparent!important}");
  L.soloLienzo = estilo("body *{visibility:hidden!important}canvas{visibility:visible!important}");
  const modal = () => [...document.querySelectorAll("dialog")].filter((d) => d.matches(":modal")).at(-1);
  L.dom = () => { const out = [], M = modal(), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) { const e = n.parentElement, t = n.textContent.replace(/\\s+/g, " ").trim(); if (!t || !e || /^(SCRIPT|STYLE|NOSCRIPT|OPTION|TITLE)$/.test(e.tagName) || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
      if (e.closest(":disabled,[aria-disabled=true]") || (M && !M.contains(e))) continue;                // apagado a propósito, o detrás de un aviso que ocupa la pantalla
      const g = document.createRange(); g.selectNodeContents(n); const rs = [...g.getClientRects()].filter((r) => r.width > 2 && r.height > 2); if (!rs.length) continue;
      // recortado por un contenedor: lo que falta deslizar, o el texto que es solo para el lector de pantalla
      const v = { l: 0, t: 0, r: innerWidth, b: innerHeight }, R = document.documentElement; let oculto = false, enX = R.scrollWidth > innerWidth + 1, enY = R.scrollHeight > innerHeight + 1;
      for (let p = e; p && p !== document.documentElement; p = p.parentElement) { const s = getComputedStyle(p), q = p.getBoundingClientRect(); if (/inset\\((50|100)%/.test(s.clipPath) || (s.clip !== "auto" && q.width < 3)) oculto = true;
        if (/(hidden|auto|scroll|clip)/.test(s.overflowX + s.overflowY) && s.display !== "inline") { v.l = Math.max(v.l, q.left); v.t = Math.max(v.t, q.top); v.r = Math.min(v.r, q.right); v.b = Math.min(v.b, q.bottom); } if (/(auto|scroll)/.test(s.overflowX) && p.scrollWidth > p.clientWidth + 1) enX = true; if (/(auto|scroll)/.test(s.overflowY) && p.scrollHeight > p.clientHeight + 1) enY = true; if (s.position === "fixed") break; }
      // cortado por la orilla de la pantalla y sin manera de deslizar: no se puede leer
      const sale = !oculto && rs.some((r) => r.right > 2 && r.left < innerWidth - 2 && r.bottom > 2 && r.top < innerHeight - 2 && ((!enX && (r.left < -2 || r.right > innerWidth + 2)) || (!enY && (r.top < -2 || r.bottom > innerHeight + 2))));
      const ve = rs.filter((r) => r.left >= v.l - 1 && r.right <= v.r + 1 && r.top >= v.t - 2 && r.bottom <= v.b + 2); if (!ve.length && sale) ve.push(...rs); if (oculto || !ve.length) continue;
      const q = e.getBoundingClientRect(), escala = e.offsetHeight && getComputedStyle(e).display !== "inline" && Math.abs(q.height - e.offsetHeight) > 0.5 ? q.height / e.offsetHeight : 1,      /* offsetHeight viene redondeado: medio punto no es que esté achicado (los títulos de la tabla del pH, de 24, daban 23.7) */
        peor = ve.map((r) => encima(e, r)).sort((a, b) => b.tapa - a.tapa)[0];
      out.push({ t: t.slice(0, 60), en: nombre(e), letra: parseFloat(getComputedStyle(e).fontSize) * escala, cajas: ve.map((r) => [r.left, r.top, r.width, r.height]), sale, ...peor }); }
    return out; };
  // solo lo del último dibujo de cada canvas: lo anterior ya se borró
  L.canvas = () => { const ult = new Map(), M = modal(); for (const x of L.textos.values()) ult.set(x.canvas, Math.max(ult.get(x.canvas) || 0, x.cuando));
    return [...L.textos.values()].filter((x) => x.canvas.isConnected && (!M || M.contains(x.canvas)) && x.canvas.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && x.cuando > ult.get(x.canvas) - 60).map((x) => { const q = x.canvas.getBoundingClientRect(), s = q.width / x.canvas.width, r = { left: q.left + x.caja[0] * s, top: q.top + x.caja[1] * s, width: x.caja[2] * s, height: x.caja[3] * s }; return { t: x.t, en: nombre(x.canvas), letra: x.letra * s, contraste: x.contraste, cajas: [[r.left, r.top, r.width, r.height]], ...encima(x.canvas, r) }; }).filter((x) => { const [l, t, w, h] = x.cajas[0]; return l >= -1 && t >= -1 && l + w <= innerWidth + 1 && t + h <= innerHeight + 1; }); };
  // ---- el modelo: las mallas de una marca, partidas en pedazos sueltos (cada cifra, cada raya) y proyectadas a la pantalla
  const raizDe = (o) => { while (o.parent) o = o.parent; return o; };
  L.mallas = (d) => { const out = []; for (const e of L.escenas) e.traverse((o) => { if (!o.isMesh) return; let si = false; for (let p = o; p; p = p.parent) if (p.name === d.nodo) si = true; if (si && (!d.material || o.material?.name === d.material)) out.push(o); }); return out; };
  L.marcas = (d) => { const ms = L.mallas(d).filter((m) => { for (let p = m; p; p = p.parent) if (!p.visible) return false; return true; }), uso = L.cuadro.filter((c) => ms.some((m) => raizDe(m) === c[2])).at(-1); if (!uso) return { mallas: 0 };
    const [r, , , cam] = uso, lz = r.domElement.getBoundingClientRect(), islas = [];
    cam.updateMatrixWorld(); const ojo = cam.matrixWorld.elements, E = cam.projectionMatrix.clone().multiply(cam.matrixWorldInverse).elements;
    for (const m of ms) { m.updateWorldMatrix(true, false); const g = m.geometry, p = g.attributes.position, no = g.attributes.normal, N = p.count, ix = g.index, T = ix ? ix.count : N, M = m.matrixWorld.elements, W = new Float64Array(N * 3), S = new Float64Array(N * 2);
      const padre = new Int32Array(N).map((_, i) => i), raiz = (i) => { while (padre[i] !== i) i = padre[i] = padre[padre[i]]; return i; }, llave = new Map(), tri = [], por = new Map();
      for (let i = 0; i < N; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = M[0] * x + M[4] * y + M[8] * z + M[12], b = M[1] * x + M[5] * y + M[9] * z + M[13], c = M[2] * x + M[6] * y + M[10] * z + M[14]; W.set([a, b, c], i * 3);
        const q = E[3] * a + E[7] * b + E[11] * c + E[15]; S.set([lz.left + (((E[0] * a + E[4] * b + E[8] * c + E[12]) / q + 1) / 2) * lz.width, lz.top + ((1 - (E[1] * a + E[5] * b + E[9] * c + E[13]) / q) / 2) * lz.height], i * 2);
        const k = [a, b, c].map((v) => Math.round(v * 2e5)).join(); if (llave.has(k)) padre[raiz(i)] = raiz(llave.get(k)); else llave.set(k, i); }
      for (let k = 0; k < T; k += 3) { const [a, b, c] = [0, 1, 2].map((j) => ix ? ix.getX(k + j) : k + j); padre[raiz(a)] = raiz(b); padre[raiz(b)] = raiz(c); tri.push([a, b, c]); }
      for (const f of tri) { const k = raiz(f[0]); let I = por.get(k); if (!I) { por.set(k, I = { t: [], w: [1e9, 1e9, 1e9, -1e9, -1e9, -1e9], s: [1e9, 1e9, -1e9, -1e9], frente: 0, n: 0 }); islas.push(I); }
        for (const i of f) { for (let e = 0; e < 3; e++) { I.w[e] = Math.min(I.w[e], W[i * 3 + e]); I.w[e + 3] = Math.max(I.w[e + 3], W[i * 3 + e]); } for (let e = 0; e < 2; e++) { I.s[e] = Math.min(I.s[e], S[i * 2 + e]); I.s[e + 2] = Math.max(I.s[e + 2], S[i * 2 + e]); } }
        if (no) { const i = f[0], x = no.getX(i), y = no.getY(i), z = no.getZ(i); I.n++; if ((M[0] * x + M[4] * y + M[8] * z) * (ojo[12] - W[i * 3]) + (M[1] * x + M[5] * y + M[9] * z) * (ojo[13] - W[i * 3 + 1]) + (M[2] * x + M[6] * y + M[10] * z) * (ojo[14] - W[i * 3 + 2]) > 0) I.frente++; }
        I.t.push(f.flatMap((i) => [Math.round(S[i * 2] * 100) / 100, Math.round(S[i * 2 + 1] * 100) / 100])); } }
    return { mallas: ms.length, lienzo: [lz.left, lz.top, lz.right, lz.bottom], islas: islas.map((I) => ({ t: I.t, w: I.w.map((v) => Math.round(v * 1e6) / 1e3), s: I.s, frente: I.n ? I.frente / I.n : 1 })) }; };
  L.apaga = (d, si) => { for (const m of L.mallas(d)) { if (si) { m.__v = m.visible; m.visible = false; } else m.visible = m.__v; } L.dibuja(); };
  L.enfrente = (d, si) => { for (const m of L.mallas(d)) { const t = m.material; if (si) { t.__l ||= [t.depthTest, t.transparent]; m.__o = m.renderOrder; t.depthTest = false; t.transparent = true; m.renderOrder = 9999; } else { if (t.__l) [t.depthTest, t.transparent] = t.__l; delete t.__l; m.renderOrder = m.__o; } } L.dibuja(); };
  L.tarjeta = () => { try { const g = document.createElement("canvas").getContext("webgl"), x = g.getExtension("WEBGL_debug_renderer_info"); return g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER); } catch { return "sin WebGL"; } };
})();`;

// ---- cuentas sobre las imágenes
const LIN = Array.from({ length: 256 }, (_, v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
const luz = ({ d, n, w }, x, y) => { const i = (y * w + x) * n; return 0.2126 * LIN[d[i]] + 0.7152 * LIN[d[i + 1]] + 0.0722 * LIN[d[i + 2]]; };
const razon = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const cambia = (A, B, x, y) => { const i = (y * A.w + x) * A.n, j = (y * B.w + x) * B.n; return Math.max(Math.abs(A.d[i] - B.d[j]), Math.abs(A.d[i + 1] - B.d[j + 1]), Math.abs(A.d[i + 2] - B.d[j + 2])) > 2; };
// tinta: el contraste de cada punto que cambió. Se toma el del trazo lleno (el 10 % o el 25 % más marcado), no el de la orilla suavizada
function tinta(A, B, puntos, parte) { const c = []; for (const [x, y] of puntos) if (x >= 0 && y >= 0 && x < A.w && y < A.h && cambia(A, B, x, y)) c.push(razon(luz(A, x, y), luz(B, x, y))); c.sort((p, q) => q - p); return { n: c.length, contraste: c.length ? c[Math.floor(c.length * parte)] : 1 }; }
const deCaja = ([x, y, w, h], dpr) => { const p = []; for (let j = Math.floor(y * dpr); j < Math.ceil((y + h) * dpr); j++) for (let i = Math.floor(x * dpr); i < Math.ceil((x + w) * dpr); i++) p.push([i, j]); return p; };
// los puntos que la marca debería pintar: sus triángulos, a la escala de la captura
function debidos(tris, dpr) { const s = new Set(), out = []; for (const t of tris) { const [ax, ay, bx, by, cx, cy] = t.map((v) => v * dpr), D = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy); if (Math.abs(D) < 1e-9) continue;
  for (let y = Math.floor(Math.min(ay, by, cy)); y <= Math.max(ay, by, cy); y++) for (let x = Math.floor(Math.min(ax, bx, cx)); x <= Math.max(ax, bx, cx); x++) { const px = x + 0.5, py = y + 0.5, u = ((by - cy) * (px - cx) + (cx - bx) * (py - cy)) / D, v = ((cy - ay) * (px - cx) + (ax - cx) * (py - cy)) / D; if (u < -1e-6 || v < -1e-6 || u + v > 1 + 1e-6) continue; const k = y * 1e5 + x; if (!s.has(k)) { s.add(k); out.push([x, y]); } } } return out; }
const red = (v, k = 1) => Math.round(v * 10 ** k) / 10 ** k;

// los pedazos que son letra (por su alto real); los que están juntos forman un número o un letrero
function letreros(d, M) {
  const alto = (I) => I.w[4] - I.w[1], [mn, mx] = d.alto_mm || [0, 1e9], [y0, y1] = d.entre_mm || [-1e9, 1e9];
  const g = M.islas.filter((I) => alto(I) >= mn && alto(I) <= mx && (I.w[1] + I.w[4]) / 2 >= y0 && (I.w[1] + I.w[4]) / 2 <= y1).map((I) => ({ ...I, cifra: Math.max(I.s[2] - I.s[0], I.s[3] - I.s[1]), grueso: Math.min(I.s[2] - I.s[0], I.s[3] - I.s[1]) }));
  const junto = (a, b) => Math.max(a.s[0], b.s[0]) - Math.min(a.s[2], b.s[2]) < Math.max(a.cifra, b.cifra) * 0.8 && Math.min(a.s[3], b.s[3]) - Math.max(a.s[1], b.s[1]) > Math.min(a.s[3] - a.s[1], b.s[3] - b.s[1]) * 0.3;
  if (d.tipo !== "rayas") for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) if (junto(g[i], g[j])) { const a = g[i], b = g[j]; g[i] = { t: a.t.concat(b.t), w: a.w.map((v, k) => (k < 3 ? Math.min : Math.max)(v, b.w[k])), s: a.s.map((v, k) => (k < 2 ? Math.min : Math.max)(v, b.s[k])), frente: Math.min(a.frente, b.frente), cifra: Math.max(a.cifra, b.cifra) }; g.splice(j, 1); j = i; }
  g.sort((a, b) => a.w[1] - b.w[1]);                                                        // de abajo hacia arriba, como en «textos»
  g.forEach((x, i) => { x.nombre = d.tipo === "rayas" ? `raya ${i + 1}` : d.textos?.length === g.length ? d.textos[i] : `letrero ${i + 1}`; });
  return g;
}

export async function medir({ A, T, vista = "", debe = [], quieta = 1200, foto }) {
  const { evalua, cdp, w } = A, dpr = T.dpr, js = async (x) => JSON.parse(await evalua(`JSON.stringify(${x} ?? null)`)), res = [];
  const haz = async (x, ms = 100) => { await evalua(`${x}, 1`); await w(ms); };
  const pantalla = async () => Buffer.from((await cdp("Page.captureScreenshot", { format: "png" })).result.data, "base64"), toma = async () => leerPNG(await pantalla());
  await haz("__lectura.graba = true, dispatchEvent(new Event('resize'))", quieta);
  await haz("__lectura.graba = false, __lectura.congela(true), __lectura.fijo(true), __lectura.dibuja()", 250);
  const Con = await toma(), Otra = await toma(); let ruido = 0; for (let i = 0; i < Con.d.length; i += Con.n) if (Math.abs(Con.d[i] - Otra.d[i]) > 2) ruido++;
  const dom = await js("__lectura.dom()"), canvas = await js("__lectura.canvas()");
  await haz("__lectura.sinTexto(true)"); const Sin = await toma(); await haz("__lectura.sinTexto(false)");
  const juzga = (x, tipo, contraste) => { const simbolo = !/[\p{L}\p{N}]/u.test(x.t), pide = simbolo ? TRAZO : TEXTO, por = [];
    if (x.sale) por.push("cortado por la orilla de la pantalla");
    if (x.tapa > 0.12) por.push(`tapado al ${Math.round(x.tapa * 100)} % por ${x.quien}`);
    if (contraste < pide - 0.05) por.push(`contraste ${red(contraste)} (pide ${pide})`);
    if (!simbolo && x.letra < T.letra - 0.2) por.push(`letra de ${red(x.letra)} px (pide ${T.letra})`);
    res.push({ vista, tipo, que: x.t, en: x.en, contraste: red(contraste, 2), px: red(x.letra), cajas: x.cajas, por, ok: !por.length }); };
  for (const x of dom) juzga(x, "texto", tinta(Con, Sin, x.cajas.flatMap((c) => deCaja(c, dpr)), 0.1).contraste);
  for (const x of canvas) juzga(x, "dibujo", x.contraste);
  for (const d of debe) {
    const D = JSON.stringify(d), M = await js(`__lectura.marcas(${D})`), raya = d.tipo === "rayas", base = { vista, tipo: raya ? "rayas 3D" : "3D", que: d.que, en: d.nodo, tres: true, cajas: [] };
    if (!M.mallas) { res.push({ ...base, por: [`no encuentro «${d.nodo}» a la vista`], ok: false }); continue; }
    await haz(`__lectura.apaga(${D}, true)`); const B = await toma(); await haz(`__lectura.apaga(${D}, false)`);
    // otra vez sin la interfaz encima, y con la marca al frente de todo: para decir quién la tapa
    await haz("__lectura.soloLienzo(true)"); const Lz = await toma(); await haz(`__lectura.apaga(${D}, true)`); const LzB = await toma(); await haz(`__lectura.apaga(${D}, false)`);
    await haz(`__lectura.enfrente(${D}, true)`); const Fr = await toma(); await haz(`__lectura.enfrente(${D}, false), __lectura.soloLienzo(false)`);
    const [l0, t0, l1, t1] = M.lienzo, pide = raya ? TRAZO : TEXTO, malas = []; let leidas = 0;
    const g = letreros(d, M).filter((x) => x.s[0] >= Math.max(0, l0) && x.s[1] >= Math.max(0, t0) && x.s[2] <= Math.min(T.ancho, l1) && x.s[3] <= Math.min(T.alto, t1));
    for (const x of g) { const P = debidos(x.t, dpr), n = Math.max(1, P.length), k = tinta(Con, B, P, 0.25), pct = (v) => `${Math.round(v * 100)} %`; x.visto = k.n / n; x.contraste = k.contraste; x.por = [];
      if (x.frente < 0.5) { x.lejos = true; x.por.push("no mira hacia la cámara"); }
      else if (x.visto < VISIBLE) { const sinUI = tinta(Lz, LzB, P, 0.25).n / n, alFrente = tinta(Fr, LzB, P, 0.25).n / n; x.tapada = sinUI - x.visto > 0.1;
        x.por.push(x.tapada ? `la interfaz tapa el ${pct(sinUI - x.visto)}` : alFrente - x.visto > 0.1 ? `otra parte del modelo tapa el ${pct(alFrente - x.visto)}` : `se pierde en el fondo: solo se distingue el ${pct(x.visto)}`); }
      if (!x.lejos && x.visto > 0.15 && x.contraste < pide - 0.05) x.por.push(`contraste ${red(x.contraste)} (pide ${pide})`);
      if (raya) { const otras = g.filter((y) => y !== x && Math.min(y.s[2], x.s[2]) > Math.max(y.s[0], x.s[0])).map((y) => Math.abs(y.s[1] + y.s[3] - x.s[1] - x.s[3]) / 2); x.paso = otras.length ? Math.min(...otras) : 99; x.px = x.grueso;
        if (x.px < T.raya - 0.05) x.por.push(`grueso de ${red(x.px, 2)} px (pide ${T.raya})`); if (x.paso < T.paso - 0.05) x.por.push(`a ${red(x.paso)} px de la siguiente (pide ${T.paso})`); }
      else { x.px = x.cifra; if (x.cifra < T.letra * CIFRA - 0.05) x.por.push(`cifra de ${red(x.cifra)} px (pide ${red(T.letra * CIFRA)})`); }
      if (!x.por.length) leidas++; else if (!x.lejos && !(x.tapada && x.visto < 0.15)) malas.push(x); }                  // tapada entera: no estorba si se leen las que la vista promete
    const min = d.cuantos ?? 1, med = (v) => { v.sort((a, b) => a - b); return v.length ? v[v.length >> 1] : 0; }, por = [], cuenta = {};
    if (leidas < min) por.push(`se leen ${leidas} de las ${min} que pide la vista`); if (malas.length) por.push(`${malas.length} a la vista no se leen bien`);
    for (const x of malas) for (const p of x.por) (cuenta[p.replace(/[\d.]+/g, "#")] ||= { n: 0, ej: p, de: x.nombre }).n++;
    for (const c of Object.values(cuenta).sort((a, b) => b.n - a.n).slice(0, 4)) por.push(`${c.n} × ${c.ej}, como «${c.de}»`);
    res.push({ ...base, contraste: red(med(g.filter((x) => !x.lejos && x.visto > 0.15).map((x) => x.contraste)), 2), px: red(med(g.map((x) => x.px)), 2), a_la_vista: g.length, leidas, por, ok: !por.length, letreros: g.map((x) => ({ que: x.nombre, contraste: red(x.contraste, 2), px: red(x.px, 2), visto: red(x.visto, 2), por: x.por, caja: [x.s[0], x.s[1], x.s[2] - x.s[0], x.s[3] - x.s[1]] })) });
  }
  if (foto) { const cajas = res.flatMap((r) => r.letreros ? r.letreros.map((x) => [...x.caja, !x.por.length]) : r.cajas.map((c) => [...c, r.ok]));
    writeFileSync(foto + ".png", await pantalla());
    await haz(`(() => { const c = document.createElement("div"); c.id = "__cajas"; c.style.cssText = "position:fixed;inset:0;z-index:2147483647"; for (const [x, y, w, h, si] of ${JSON.stringify(cajas)}) { const q = document.createElement("i"); q.style.cssText = "position:absolute;box-sizing:border-box;left:" + (x - 2) + "px;top:" + (y - 2) + "px;width:" + (w + 4) + "px;height:" + (h + 4) + "px;border:1.5px solid " + (si ? "#0a8f4a" : "#e0002d"); c.append(q); } ([...document.querySelectorAll("dialog")].filter((d) => d.matches(":modal")).at(-1) || document.body).append(c); })()`);
    writeFileSync(foto + "-cajas.png", await pantalla()); await haz(`document.getElementById("__cajas").remove()`, 0); }
  await haz("__lectura.fijo(false), __lectura.congela(false)");
  return { res, ruido };
}

// ---- una pieza: abre, entra y recorre las vistas que declara
async function pieza(A, id, D, { gpu, antes = "", etiqueta = "", solo } = {}) {
  const { evalua, w } = A, todo = [];
  for (const t of cuales) { const T = TAMANOS[t]; if (!T) throw new Error("no conozco el tamaño " + t);
    const espera = async (x, que) => { for (let k = 0; k < 200; k++) { if (await evalua(x).catch(() => false)) return; await w(200); } throw new Error(`a ${t} no llegó ${que}`); };
    const toca = async (s) => { for (const q of [s ?? []].flat()) { await espera(`!!document.querySelector(${JSON.stringify(q)})`, q); await evalua(`document.querySelector(${JSON.stringify(q)}).click(), 1`); await w(300); } };
    await A.abrir(`${D.ruta ?? `plantilla/interactivos/${id}/index.html`}?${[D.parametros ?? "captura=1", process.env.CALIDAD && `calidad=${process.env.CALIDAD}`].filter(Boolean).join("&")}`, { ...T, listo: `document.readyState === "complete"` });
    await toca(D.entrar);
    await espera(D.listo ?? `document.getElementById("cargando")?.hidden && __lectura.cuadro.length > 0`, "la escena"); await w(1500); if (antes) await evalua(antes);
    for (const [v, V] of Object.entries(D.vistas)) { if (solo && v !== solo) continue;
      await evalua("__lectura.textos.clear(), __lectura.graba = true, 1"); await toca(V.toca); if (V.haz) await evalua(V.haz + ", 1"); await w(V.espera ?? 2500);
      const nombre = `${id}-${v}-${t}${etiqueta}${gpu ? "" : "-sin-gpu"}`, { res, ruido } = await medir({ A, T, vista: v, debe: V.debe, foto: join(SALIDA, nombre) }), calidad = await evalua("globalThis.__calidad?.nivel ?? ''");
      if (ruido > 40) res.push({ vista: v, tipo: "medida", que: "la imagen no se quedó quieta", en: "", por: [`${ruido} puntos cambian solos: esta medida no es de fiar`], ok: false, cajas: [] });
      for (const r of res) todo.push({ ...r, tam: t, calidad, foto: nombre + "-cajas.png" }); } }
  return todo;
}
function informe(id, r, gpu, tarjeta) {
  console.log(`\n== ${id} · ${gpu ? "con tarjeta gráfica" : "SIN TARJETA GRÁFICA"} (${tarjeta})`);
  for (const t of cuales) for (const v of new Set(r.map((x) => x.vista))) { const g = r.filter((x) => x.tam === t && x.vista === v), planos = g.filter((x) => !x.tres), mal = planos.filter((x) => !x.ok); if (!g.length) continue;
    console.log(`-- ${t} · «${v}»${g[0].calidad ? ` · calidad ${g[0].calidad}` : ""} · textos: se leen ${planos.length - mal.length} de ${planos.length}`);
    for (const x of mal) console.log(`   NO SE LEE     ${x.tipo} «${x.que}» (${x.en}): ${x.por.join("; ")}`);
    for (const x of g.filter((y) => y.tres)) console.log(`   ${x.ok ? (gpu ? "se lee       " : "SIN CONFIRMAR") : "NO SE LEE    "} ${x.tipo} «${x.que}»: contraste ${x.contraste ?? "?"}, ${x.px ?? "?"} px, se leen ${x.leidas ?? 0} de ${x.a_la_vista ?? 0} a la vista${x.por.length ? " · " + x.por.join("; ") : ""}`); }
}
async function blanca(A, T) { await A.cdp("Emulation.setDeviceMetricsOverride", { width: T.ancho, height: T.alto, deviceScaleFactor: T.dpr, mobile: T.movil }); await A.cdp("Page.navigate", { url: "about:blank" }); await A.w(500); }
async function con(quiere, f) { const A = await arrancar({ raiz: RAIZ, puerto: +(process.env.PUERTO || 8005), salida: SALIDA, gpu: quiere }); try { await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: ESPIA }); await blanca(A, TAMANOS[360]); const tarjeta = await A.evalua("__lectura.tarjeta()"); return await f(A, !/swiftshader|software|llvmpipe|basic render|sin webgl/i.test(tarjeta), tarjeta); } finally { A.cerrar(); await A.w(800); } }
const declara = (id) => JSON.parse(readFileSync(join(REPO, "contenido/lectura", id + ".json"), "utf8"));

// ---- demuestra que sirve
async function prueba() {
  let mal = 0; const anota = (si, que, x = "") => { console.log(`${si ? "ok  " : "MAL "} ${que}${x ? " · " + x : ""}`); if (!si) mal++; };
  await con(!op("--sin-gpu"), async (A, gpu, tarjeta) => {
    // 1 · página de control: contrastes que se saben de antemano
    const p = (texto, estilo) => `<p style="margin:0 0 14px;font:600 16px Arial;${estilo}">${texto}</p>`;
    const html = `<!DOCTYPE html><meta charset=utf-8><body style="margin:20px;background:#fff">${p("Contraste de sobra", "color:#111")}${p("Contraste 5.74", "color:#666")}${p("Contraste 2.85", "color:#999")}${p("Letra de nueve", "color:#111;font-size:9px")}<div style="position:relative">${p("Debajo de un letrero", "color:#111")}<b style="position:absolute;left:0;top:-2px;width:90px;height:24px;background:#fff;pointer-events:none"></b></div>${p("Blanco sobre casi blanco", "color:#fff;background:#dfe6ee")}<div style="position:fixed;top:300px;right:-30px;font:600 16px Arial;color:#111;white-space:nowrap">Cortado por la orilla</div><button disabled>Apagado</button><canvas id="dib" width="600" height="160" style="width:300px;height:80px;display:block"></canvas>`;
    for (const t of ["360", "pc"]) { await blanca(A, TAMANOS[t]);
      await A.evalua(`document.head.innerHTML = "<meta name=viewport content='width=device-width'>", document.body.innerHTML = ${JSON.stringify(html)}, document.body.style.cssText = "margin:20px;background:#fff", addEventListener("resize", () => { const g = document.getElementById("dib").getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, 600, 160); g.font = "600 32px Arial"; g.fillStyle = "#111"; g.fillText("Dibujo bueno", 10, 50); g.fillStyle = "#aaa"; g.fillText("Dibujo pálido", 10, 120); }), 1`);
      const { res } = await medir({ A, T: TAMANOS[t], quieta: 500, foto: join(SALIDA, "control-" + t) }), de = (q) => res.find((x) => x.que === q) || { por: ["no lo encontró"] };
      for (const [q, pasa] of [["Contraste de sobra", true], ["Contraste 5.74", true], ["Contraste 2.85", false], ["Letra de nueve", false], ["Debajo de un letrero", false], ["Blanco sobre casi blanco", false], ["Cortado por la orilla", false], ["Dibujo bueno", true], ["Dibujo pálido", false]]) anota(de(q).ok === pasa, `${t} · «${q}» ${pasa ? "pasa" : "falla"}`, `contraste ${de(q).contraste}, ${de(q).px} px ${de(q).por.join("; ")}`);
      for (const c of [5.74, 2.85]) anota(Math.abs(de("Contraste " + c).contraste - c) < 0.2, `${t} · mide ${c} donde hay ${c}`, String(de("Contraste " + c).contraste));
      anota(!res.some((x) => x.que === "Apagado"), `${t} · un botón apagado no cuenta`); }
    // 2 · la probeta de hoy falla en sus números; la misma, con la escala oscura SOLO en la memoria de esta prueba, pasa
    const D = declara("probeta"), nums = (r) => r.filter((x) => x.que === "Números de la escala");
    const hoy = await pieza(A, "probeta", D, { gpu, solo: "escala" }); informe("probeta de hoy", hoy, gpu, tarjeta);
    const buena = await pieza(A, "probeta", D, { gpu, solo: "escala", etiqueta: "-buena", antes: `__lectura.mallas({ nodo: "probeta_escala" }).forEach((m) => (m.material.color || m.material.uniforms.uColor.value).set("#0b1a33")), 1` }); informe("probeta con la escala oscura (caso bueno, solo en esta prueba)", buena, gpu, tarjeta);
    writeFileSync(join(SALIDA, "prueba.json"), JSON.stringify({ tarjeta, hoy, buena }, null, 1)); console.log("");
    anota(nums(hoy).length === cuales.length && nums(buena).length === cuales.length, "se midió en todos los tamaños");
    for (const x of nums(hoy)) anota(!x.ok, `${x.tam} · los números de hoy FALLAN`, `contraste ${x.contraste}`);
    for (const x of nums(buena)) anota(x.ok, `${x.tam} · con tinta oscura PASAN`, `contraste ${x.contraste}, ${x.px} px ${x.por.join("; ")}`);
    if (!gpu) { mal ||= 3; console.log("SIN TARJETA GRÁFICA: lo del modelo 3D no cuenta como demostrado; repítela en una máquina con tarjeta."); }
  });
  console.log(mal ? "\nLA PRUEBA NO QUEDÓ DEMOSTRADA" : "\nTODO BIEN: distingue lo que se lee de lo que no"); return mal ? 1 : 0;
}

async function main() {
  mkdirSync(SALIDA, { recursive: true }); if (op("--prueba")) return prueba();
  const dir = join(REPO, "contenido/lectura"), ids = piezas.length ? piezas : readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)), falta = ids.filter((id) => !existsSync(join(dir, id + ".json")));
  if (falta.length) { console.error(`Falta contenido/lectura/${falta[0]}.json: ahí se escribe qué debe leerse y en qué vista (contenido/lectura/LEER.md).`); return 2; }
  const corre = (quiere) => con(quiere, async (A, gpu, tarjeta) => { const R = {}; for (const id of ids) { R[id] = await pieza(A, id, declara(id), { gpu }).catch((e) => [{ vista: "abrir", tam: cuales[0], tipo: "medida", que: "la revisión no terminó", en: id, por: [e.message], ok: false, cajas: [] }]); informe(id, R[id], gpu, tarjeta); } return { R, gpu, tarjeta }; });
  const uno = await corre(!op("--sin-gpu")); let otro = null;
  if (op("--comparar")) { process.env.CALIDAD ||= Object.values(uno.R).flat().find((x) => x.calidad)?.calidad || ""; otro = await corre(false); console.log("\n== qué cambia sin tarjeta gráfica (misma calidad)"); let n = 0;
    for (const id of ids) for (const a of uno.R[id]) { const b = otro.R[id].find((x) => x.tam === a.tam && x.vista === a.vista && x.que === a.que && x.en === a.en); if (b && b.ok !== a.ok) { n++; console.log(`   ${id} ${a.tam} «${a.vista}» ${a.que}: con tarjeta ${a.ok ? "se lee" : "NO se lee"} (${a.contraste}); sin ella ${b.ok ? "se lee" : "NO se lee"} (${b.contraste}). Vale lo medido con tarjeta.`); } }
    if (!n) console.log("   nada: el mismo resultado"); }
  writeFileSync(join(SALIDA, "lectura.json"), JSON.stringify({ uno, otro }, null, 1));
  const mal = Object.values(uno.R).flat().filter((x) => !x.ok).length; console.log(`\n${mal ? `NO SE LEEN: ${mal}` : uno.gpu ? "TODO SE LEE" : "SIN CONFIRMAR: sin tarjeta gráfica el 3D no se da por bueno"} · capturas en ${SALIDA}`);
  return mal ? 1 : uno.gpu ? 0 : 3;
}
if (process.argv[1] && resolve(process.argv[1]) === import.meta.filename) process.exit(await main());
