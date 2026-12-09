// blindaje.mjs — revisor para las suites (estándar, «Blindaje en celular»): en cada paso del flujo principal comprueba
// que nada quedó en negro ni vacío y que no salió ningún aviso de error en pantalla.
//   · el campo 2D (ocular, lectura de cerca): CAPTURA de pantalla de su centro (lo que de verdad se ve, con todo y CSS):
//     no puede ser casi negro ni de un solo color; solo cuando el instrumento dice que debe verse (hay luz…);
//   · la vista 3D: sonda del lienzo WebGL recién dibujado (gancho `sonda3d` del instrumento): no puede ser plana;
//   · avisos: window.__avisosError debe seguir vacío.
// Uso (con el cdp y el evalua de la suite):
//   const R = crearRevisor({ cdp, evalua, gancho: "__balanza", campos: ["#campo"] });
//   await R.revisar("paso «cargar»"); …; const r = R.resumen();   // { revisiones, campos, vistas, fallas: [] }
import { inflateSync } from "node:zlib";

// PNG de 8 bits (RGB o RGBA, sin entrelazar: lo que da Chrome) → { w, h, n (canales), d (Buffer) }
export function leerPNG(buf) {
  let p = 8, w = 0, h = 0, tipo = 0;
  const partes = [];
  while (p < buf.length) {
    const L = buf.readUInt32BE(p), t = buf.toString("latin1", p + 4, p + 8), d = buf.subarray(p + 8, p + 8 + L);
    if (t === "IHDR") { w = d.readUInt32BE(0); h = d.readUInt32BE(4); tipo = d[9]; if (d[8] !== 8 || d[12] !== 0) throw new Error("PNG no soportado"); }
    else if (t === "IDAT") partes.push(d);
    p += 12 + L;
  }
  const n = tipo === 6 ? 4 : tipo === 2 ? 3 : 0;
  if (!n) throw new Error("PNG no soportado (tipo " + tipo + ")");
  const crudo = inflateSync(Buffer.concat(partes)), fila = w * n, d = Buffer.alloc(fila * h);
  for (let y = 0; y < h; y++) {
    const f = crudo[y * (fila + 1)], o = y * (fila + 1) + 1, q = y * fila;
    for (let x = 0; x < fila; x++) {
      const a = x >= n ? d[q + x - n] : 0, b = y ? d[q + x - fila] : 0, c = x >= n && y ? d[q + x - fila - n] : 0;
      let v = crudo[o + x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const pp = a + b - c, pa = Math.abs(pp - a), pb = Math.abs(pp - b), pc = Math.abs(pp - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      d[q + x] = v & 255;
    }
  }
  return { w, h, n, d };
}
// brillo (0‥255) de una imagen: media, mínimo y máximo
export function brillo({ w, h, n, d }) {
  let s = 0, min = 255, max = 0;
  for (let i = 0; i < w * h; i++) { const v = (d[i * n] + d[i * n + 1] + d[i * n + 2]) / 3; s += v; if (v < min) min = v; if (v > max) max = v; }
  return { media: +(s / (w * h)).toFixed(1), min: Math.round(min), max: Math.round(max) };
}

export function crearRevisor({ cdp, evalua, gancho, campos = ["#campo"], zona = 0.6 }) {
  const fallas = [];
  let revisiones = 0, nCampos = 0, nVistas = 0;
  // captura del centro de un elemento (zona = fracción de su lado), reducida a ~96 px de ancho
  async function capturaDe(sel) {
    const r = JSON.parse(await evalua(`JSON.stringify((() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; const b = e.getBoundingClientRect(), s = getComputedStyle(e);
      const cx = b.left + b.width / 2, cy = b.top + b.height / 2, arriba = document.elementFromPoint(cx, cy);
      return { x: b.left, y: b.top, w: b.width, h: b.height, visible: b.width > 2 && b.height > 2 && s.visibility !== "hidden" && s.display !== "none" && cx > 0 && cx < innerWidth && cy > 0 && cy < innerHeight, encima: arriba === e || e.contains(arriba) ? null : (arriba?.id || arriba?.className || arriba?.tagName) }; })())`));
    if (!r || !r.visible) return null;
    const lado = Math.min(r.w, r.h) * zona, clip = { x: r.x + (r.w - lado) / 2, y: r.y + (r.h - lado) / 2, width: lado, height: lado, scale: Math.min(1, 96 / lado) };
    const cap = await cdp("Page.captureScreenshot", { format: "png", clip });
    return { ...brillo(leerPNG(Buffer.from(cap.result.data, "base64"))), encima: r.encima };
  }
  return {
    capturaDe,
    async revisar(etiqueta, { campo = true } = {}) {
      revisiones++;
      const avisos = JSON.parse(await evalua("JSON.stringify(window.__avisosError || [])"));
      if (avisos.length) fallas.push({ en: etiqueta, avisos });
      const v = JSON.parse(await evalua(`JSON.stringify(${gancho}.sonda3d?.() ?? null)`));
      if (v) { nVistas++; if (v.plano) fallas.push({ en: etiqueta, vista3d: "vacía", ...v }); }
      if (campo) for (const [i, sel] of campos.entries()) {
        if (!(await evalua(`!!${gancho}.campoDebe?.(${campos.length > 1 ? i : ""})`))) continue;
        const b = await capturaDe(sel);
        if (!b) continue;
        nCampos++;
        if (b.max <= 14) fallas.push({ en: etiqueta, campo: sel, negro: true, ...b });
        else if (b.max - b.min <= 4) fallas.push({ en: etiqueta, campo: sel, vacio: true, ...b });
      }
      return fallas.length === 0;
    },
    resumen: () => ({ revisiones, campos: nCampos, vistas: nVistas, fallas }),
  };
}
