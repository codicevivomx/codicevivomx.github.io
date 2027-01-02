// hacer-etiquetas.mjs — las letras a lápiz de las laminillas: lee la misma letra que usa armar-deluxe.py (Ink Free, 3 mm) y escribe microscopio-demo/etiquetas.js.
//   node plantilla/modelos/microscopio/fuentes/hacer-etiquetas.mjs [letra.ttf]      no abre Chrome ni Blender
// Solo van las letras que hacen falta (LETRAS). Si una laminilla nueva pide otra, se agrega aquí y se corre de nuevo; la página avisa si le falta una.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const AQUI = dirname(fileURLToPath(import.meta.url)), PIEZA = resolve(AQUI, "../../../interactivos/microscopio-demo");
const { ShapeUtils, Vector2 } = await import(pathToFileURL(join(PIEZA, "vendor/three.module.min.js")).href);
const LETRAS = [...new Set("CebollaHojaRaízDiatomeasCharcoSangreYogurMagueymorado")].sort();
const ANCHO_CEBOLLA = 5.75, PASOS = 2;      // mm que mide «Cebolla» en el modelo (microscopio-alta.glb) y tramos por curva, como en alta
const f = readFileSync(process.argv[2] || "C:/Windows/Fonts/Inkfree.ttf"), T = {};
for (let i = 0, n = f.readUInt16BE(4); i < n; i++) { const o = 12 + i * 16; T[f.toString("latin1", o, o + 4)] = f.readUInt32BE(o + 8); }
const largo = f.readInt16BE(T.head + 50), nH = f.readUInt16BE(T.hhea + 34);
const lugar = (/** @type {number} */ g) => largo ? f.readUInt32BE(T.loca + g * 4) : f.readUInt16BE(T.loca + g * 2) * 2;
const avance = (/** @type {number} */ g) => f.readUInt16BE(T.hmtx + Math.min(g, nH - 1) * 4);
function indice(/** @type {number} */ c) {      // cmap, formato 4
  for (let i = 0, n = f.readUInt16BE(T.cmap + 2); i < n; i++) {
    const s = T.cmap + f.readUInt32BE(T.cmap + 4 + i * 8 + 4); if (f.readUInt16BE(s) !== 4) continue;
    const k = f.readUInt16BE(s + 6) / 2;
    for (let j = 0; j < k; j++) { const fin = f.readUInt16BE(s + 14 + j * 2), ini = f.readUInt16BE(s + 16 + k * 2 + j * 2); if (c > fin || c < ini) continue;
      const d = f.readInt16BE(s + 16 + k * 4 + j * 2), pr = s + 16 + k * 6 + j * 2, r = f.readUInt16BE(pr); return r ? f.readUInt16BE(pr + r + (c - ini) * 2) : (c + d) & 0xffff; }
  }
  return 0;
}
/** @returns {number[][][]} los contornos de una letra, ya en puntos */
function contornos(/** @type {number} */ g) {
  const a = T.glyf + lugar(g); if (lugar(g) === lugar(g + 1)) return [];
  const n = f.readInt16BE(a); let p = a + 10;
  if (n < 0) { const r = []; for (let sigue = true; sigue;) { const b = f.readUInt16BE(p), h = f.readUInt16BE(p + 2); p += 4; let dx, dy; if (b & 1) { dx = f.readInt16BE(p); dy = f.readInt16BE(p + 2); p += 4; } else { dx = f.readInt8(p); dy = f.readInt8(p + 1); p += 2; }
      let m = [1, 0, 0, 1]; const q = () => { const v = f.readInt16BE(p) / 16384; p += 2; return v; }; if (b & 8) { const e = q(); m = [e, 0, 0, e]; } else if (b & 64) m = [q(), 0, 0, q()]; else if (b & 128) m = [q(), q(), q(), q()];
      for (const c of contornos(h)) r.push(c.map(([x, y]) => [x * m[0] + y * m[2] + dx, x * m[1] + y * m[3] + dy])); sigue = !!(b & 32); } return r; }
  const fines = Array.from({ length: n }, (_, i) => f.readUInt16BE(p + i * 2)), t = fines[n - 1] + 1; p += n * 2; p += 2 + f.readUInt16BE(p);
  const B = []; while (B.length < t) { const b = f[p++]; B.push(b); if (b & 8) for (let r = f[p++]; r > 0; r--) B.push(b); }
  const eje = (/** @type {number} */ corto, /** @type {number} */ igual) => { let v = 0; return B.map((b) => { if (b & corto) v += b & igual ? f[p++] : -f[p++]; else if (!(b & igual)) { v += f.readInt16BE(p); p += 2; } return v; }); }, X = eje(2, 16), Y = eje(4, 32);
  return fines.map((fin, i) => { const ini = i ? fines[i - 1] + 1 : 0, P = []; for (let k = ini; k <= fin; k++) P.push({ x: X[k], y: Y[k], en: !!(B[k] & 1) });
    const Q = []; P.forEach((a1, k) => { const b1 = P[(k + 1) % P.length]; Q.push(a1); if (!a1.en && !b1.en) Q.push({ x: (a1.x + b1.x) / 2, y: (a1.y + b1.y) / 2, en: true }); });
    while (!Q[0].en) Q.push(/** @type {any} */ (Q.shift()));
    const r = []; for (let k = 0; k < Q.length; k++) { const a1 = Q[k]; if (a1.en) { r.push([a1.x, a1.y]); continue; } const o = Q[k - 1], d = Q[(k + 1) % Q.length]; for (let s = 1; s < PASOS; s++) { const u = s / PASOS; r.push([o.x * (1 - u) ** 2 + 2 * a1.x * u * (1 - u) + d.x * u * u, o.y * (1 - u) ** 2 + 2 * a1.y * u * (1 - u) + d.y * u * u]); } }
    return r; });
}
const caja = (/** @type {string} */ t) => { let x = 0, a = Infinity, b = -Infinity, y0 = Infinity, y1 = -Infinity; for (const c of t) { const g = indice(/** @type {number} */ (c.codePointAt(0))); for (const k of contornos(g)) for (const [u, v] of k) { a = Math.min(a, x + u); b = Math.max(b, x + u); y0 = Math.min(y0, v); y1 = Math.max(y1, v); } x += avance(g); } return [b - a, y1 - y0]; };
const E = (ANCHO_CEBOLLA * 100) / caja("Cebolla")[0], R = (/** @type {number} */ v) => Math.round(v * E);      // centésimas de milímetro
const sal = {}; let tri = 0;
for (const l of LETRAS) {
  const g = indice(/** @type {number} */ (l.codePointAt(0))); if (!g) throw new Error("la letra no trae «" + l + "»");
  const C = contornos(g).map((c) => c.map(([x, y]) => new Vector2(R(x), R(y))).filter((p, i, a) => !p.equals(a[(i + 1) % a.length]))).filter((c) => c.length > 2);
  const area = (/** @type {any[]} */ c) => ShapeUtils.area(c), dentro = (/** @type {any} */ p, /** @type {any[]} */ c) => { let s = false; for (let i = 0, j = c.length - 1; i < c.length; j = i++) if (c[i].y > p.y !== c[j].y > p.y && p.x < ((c[j].x - c[i].x) * (p.y - c[i].y)) / (c[j].y - c[i].y) + c[i].x) s = !s; return s; };
  const mayor = C.reduce((a, c) => (Math.abs(area(c)) > Math.abs(area(a)) ? c : a)), signo = Math.sign(area(mayor)), P = [], I = [];
  for (const c of C.filter((k) => Math.sign(area(k)) === signo)) {
    const h = C.filter((k) => Math.sign(area(k)) !== signo && dentro(k[0], c)), todo = [c, ...h].flat(), base = P.length / 2;
    for (const t of ShapeUtils.triangulateShape(c, h)) { const [a, b, d] = t.map((/** @type {number} */ i) => todo[i]); I.push(...((b.x - a.x) * (d.y - a.y) - (b.y - a.y) * (d.x - a.x) > 0 ? t : [t[0], t[2], t[1]]).map((/** @type {number} */ i) => i + base)); }
    for (const v of todo) P.push(v.x, v.y);
  }
  tri += I.length / 3; sal[l] = [R(avance(g)), P, I];
}
console.log("«Cebolla» alto", (caja("Cebolla")[1] * E / 100).toFixed(2), "mm ·", LETRAS.length, "letras ·", tri, "triángulos");
writeFileSync(join(PIEZA, "etiquetas.js"), `// Lo escrito a lápiz en el esmerilado de las laminillas que el modelo no trae (trae «Cebolla lugol» y «Mejilla azul de metileno»).
// LETRAS lo escribe modelos/microscopio/fuentes/hacer-etiquetas.mjs con la misma letra y el mismo tamaño que el modelo: no se edita a mano.
// Cada letra: [avance, puntos x,y, triángulos], en centésimas de milímetro.
/** @type {Record<string, [number, number[], number[]]>} */
const LETRAS = ${JSON.stringify(sal).replace(/\],"/g, '],\n  "').replace(/^\{/, "{\n  ").replace(/\}$/, "\n}")};
const X = 27.75, RENGLON = 4.2;      // mm: el centro del esmerilado y el salto de renglón (armar-deluxe.py, capa_lapiz)

/** Los triángulos de la etiqueta, centrada en el esmerilado: x a lo largo de la laminilla, z hacia quien mira (en metros, con el centro del vidrio en 0).
 *  @param {string[]} renglones @returns {{ puntos: number[], indices: number[], faltan: string }} */
export function escribeEtiqueta(renglones) {
  const puntos = [], indices = []; let faltan = "";
  renglones.forEach((t, k) => {
    const L = [...t].map((c) => { if (!LETRAS[c]) faltan += c; return LETRAS[c]; }).filter(Boolean); let x = 0, x0 = Infinity, x1 = -Infinity;
    for (const [av, P] of L) { for (let i = 0; i < P.length; i += 2) { x0 = Math.min(x0, x + P[i]); x1 = Math.max(x1, x + P[i]); } x += av; }
    x = -(x0 + x1) / 2; const y = ((renglones.length - 1) / 2 - k) * RENGLON - ALTO / 2;
    for (const [av, P, I] of L) { const b = puntos.length / 3; for (let i = 0; i < P.length; i += 2) puntos.push((X + (x + P[i]) / 100) / 1000, 0, -(y + P[i + 1] / 100) / 1000); for (const i of I) indices.push(i + b); x += av; }
  });
  return { puntos, indices, faltan };
}
const ALTO = ${(R(caja("H")[1]) / 100).toFixed(2)};      // mm: lo que mide una mayúscula
`);
