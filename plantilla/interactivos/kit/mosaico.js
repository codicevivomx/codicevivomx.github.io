// Foto real en mosaico multirresolución (estándar §5, «Zoom de verdad»): como un mapa, se baja primero «vista.webp»
// (≤ 1024 px) y luego solo los cuadros de 512 px que caen en pantalla, del nivel que hace falta para lo que se ve.
// Se arma con plantilla/modelos/kit-instrumentos/fuentes/hacer-mosaico.mjs (info.json + vista.webp + <nivel>/<col>-<fila>.webp).
//
//   const m = mosaico("fotos/mosaicos/hormiga", () => repintar());
//   m.listo → true cuando ya está la vista; m.w, m.h = tamaño de la foto completa (px del original)
//   m.dibujar(g, { z, ox, oy, W, H, fx, fy, nitidez })
//       z: px de pantalla por px del original · (ox, oy): dónde cae el px (0, 0) del original · W×H: lo visible
//       fx, fy = −1 para dibujarla en espejo (la copia se refleja alrededor de ox / oy) · nitidez ≤ 1 pide un nivel
//       más chico (para desenfocar: lo borroso no necesita los cuadros finos) · sinVista: solo los cuadros (quien
//       llama ya pintó la vista a su manera)
//   kbMosaicos() → KB bajados de mosaicos en esta página (para las pruebas)
// un px del nivel puede verse hasta 1.25 veces más grande antes de pedir el nivel siguiente (casi no se nota y baja la mitad)
import { reportar } from "./aviso-error.js";
export let HOLGURA = 1.25;
let MAX_CUADROS = 160;                        // cuadros en memoria (≈ 160 × 1 MB decodificado); se sueltan los más viejos
// calidad automática (kit/calidad.js): en un cel débil, más holgura (niveles más chicos a media distancia) y menos cuadros a
// la vez. El zoom máximo sigue llegando al nivel 0 (todo el detalle de la foto): lo que se baja es lo que se ve de paso.
// la holgura de la calidad solo vale de lejos: cerca del tamaño real de la foto (z ≥ 0.5) siempre la estricta, así el
// zoom de la foto real llega a su detalle completo en cualquier calidad
export const holgura = (z) => (z >= 0.5 ? 1.25 : HOLGURA);
export function ajustarMosaico({ holgura = 1.25, cuadros = 160 } = {}) { HOLGURA = Math.max(1, holgura); MAX_CUADROS = Math.max(8, cuadros | 0); }
const cuadros = new Map();                    // ruta → { img, listo, uso }
let reloj = 0;

function cuadro(ruta, alListo) {
  let c = cuadros.get(ruta);
  if (!c) {
    c = { img: new Image(), listo: false, uso: 0 };
    c.img.decoding = "async";
    c.img.onload = () => { c.listo = true; alListo?.(); };
    c.img.onerror = () => { c.falla = true; reportar(`no cargó un cuadro de la foto (${ruta.split("/").slice(-3, -2)[0] || "mosaico"})`, "carga"); };
    c.img.src = ruta;
    cuadros.set(ruta, c);
    if (cuadros.size > MAX_CUADROS) {           // suelta los que llevan más tiempo sin dibujarse
      const viejos = [...cuadros.entries()].sort((a, b) => a[1].uso - b[1].uso).slice(0, cuadros.size - MAX_CUADROS);
      for (const [k, v] of viejos) { if (v.uso < reloj) { v.img.onerror = null; v.img.src = ""; cuadros.delete(k); } }
    }
  }
  c.uso = reloj;
  return c;
}

export function mosaico(dir, alCambio) {
  const m = { dir, listo: false, info: null, vista: null, w: 0, h: 0 }, nombre = dir.split("/").pop();
  fetch(`${dir}/info.json`).then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); }).then((info) => {
    m.info = info; m.w = info.w; m.h = info.h;
    const v = new Image();
    v.decoding = "async";
    v.onload = () => { m.vista = v; m.listo = true; alCambio?.(); };
    v.onerror = () => { m.falla = true; reportar(`no cargó la foto (${nombre})`, "carga"); };
    v.src = `${dir}/vista.webp`;
  }).catch((err) => { m.falla = true; reportar(`no cargó la foto (${nombre}): ${err?.message || err}`, "carga"); });
  // nivel que hace falta: el más chico cuyos px no se ven agrandados (un px del nivel ocupa ≤ 1 px de pantalla);
  // si ni el nivel 0 alcanza, el 0 (es todo el detalle que tiene la foto)
  m.nivel = (z) => {
    const { niveles } = m.info;
    for (let i = niveles.length - 1; i >= 0; i--) if (z * 2 ** niveles[i].n <= holgura(z)) return niveles[i];
    return niveles[0] || null;
  };
  m.dibujar = (g, { z, ox, oy, W, H, fx = 1, fy = 1, nitidez = 1, sinVista = false }) => {
    if (!m.listo) return false;
    reloj++;
    const zz = z * nitidez;                                   // con menos nitidez basta un nivel más chico
    // la vista siempre (de fondo mientras llegan los cuadros)
    const sv = 2 ** m.info.vista.n;
    g.save();
    g.translate(ox, oy); g.scale(fx, fy);
    if (!sinVista) g.drawImage(m.vista, 0, 0, m.vista.width * sv * z, m.vista.height * sv * z);
    if (zz * sv <= holgura(zz)) { g.restore(); return true; }    // la vista ya da todo el detalle que cabe
    const L = m.nivel(zz);
    if (!L) { g.restore(); return true; }
    const s = 2 ** L.n, t = m.info.tam;                       // px del original por px del nivel; lado del cuadro
    // rango visible en px del original (con el espejo, el rango se voltea)
    const a = [(0 - ox) / (fx * z), (W - ox) / (fx * z)], b = [(0 - oy) / (fy * z), (H - oy) / (fy * z)];
    const x0 = Math.max(0, Math.min(...a)), x1 = Math.min(m.w, Math.max(...a)), y0 = Math.max(0, Math.min(...b)), y1 = Math.min(m.h, Math.max(...b));
    if (x1 <= x0 || y1 <= y0) { g.restore(); return true; }
    const c0 = Math.floor(x0 / s / t), c1 = Math.min(L.cols - 1, Math.floor(x1 / s / t)), f0 = Math.floor(y0 / s / t), f1 = Math.min(L.filas - 1, Math.floor(y1 / s / t));
    for (let c = c0; c <= c1; c++) for (let f = f0; f <= f1; f++) {
      const q = cuadro(`${dir}/${L.n}/${c}-${f}.webp`, alCambio);
      if (!q.listo) continue;
      const px = c * t * s * z, py = f * t * s * z;
      g.drawImage(q.img, px, py, q.img.naturalWidth * s * z + 0.5, q.img.naturalHeight * s * z + 0.5);   // +0.5: sin rayas entre cuadros
    }
    g.restore();
    return true;
  };
  return m;
}

export function kbMosaicos() {
  return Math.round(performance.getEntriesByType("resource").filter((e) => e.name.includes("/mosaicos/"))
    .reduce((s, /** @type {any} */ e) => s + (e.transferSize || e.encodedBodySize || 0), 0) / 1024);
}
