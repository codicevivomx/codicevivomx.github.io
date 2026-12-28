// @ts-check
// Kit · la silueta de una parte del modelo, en px de la pantalla y como la escribe un <path>: es lo que U.contorno y enPantalla (kit/ojos-y-manos.js)
// piden para señalarla. Se dibuja aparte, en blanco y negro, con la misma cámara. Nació en microscopio-demo/interfaz.js (A); aquí la usan las piezas del molde.
//   silueta({ renderer, camara, lienzo, mallas: [{ malla, suya }] })      suya: es de la parte que se señala; las demás solo la tapan
import * as THREE from "three";

const claro = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, toneMapped: false }), negro = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide, toneMapped: false });

/** @param {{ renderer: any, camara: any, lienzo: HTMLElement, mallas: { malla: any, suya: boolean }[] }} o */
export function silueta({ renderer: R, camara, lienzo, mallas }) {
  const r = lienzo.getBoundingClientRect(); if (!r.width || !r.height || !mallas.some((x) => x.suya)) return "";
  const esc = r.width > 900 ? 1.5 : 0.75, w = Math.round(r.width / esc), h = Math.round(r.height / esc), T = new THREE.WebGLRenderTarget(w, h, { samples: 4 }), S = new THREE.Scene();
  for (const { malla: o, suya } of mallas) { const m = new THREE.Mesh(o.geometry, suya ? claro : negro); m.matrixAutoUpdate = false; m.matrix.copy(o.matrixWorld); m.frustumCulled = false; S.add(m); }
  const antes = R.getRenderTarget(), color = R.getClearColor(new THREE.Color()), alfa = R.getClearAlpha(), auto = R.autoClear, px = new Uint8Array(w * h * 4), cuenta = () => { let s = 0; for (let i = 0; i < px.length; i += 4) if (px[i] > 127) s++; return s; };
  const pinta = () => { R.setRenderTarget(T); R.setClearColor(0x000000, 1); R.autoClear = true; R.render(S, camara); R.readRenderTargetPixels(T, 0, 0, w, h, px); };
  // lo que se ve; si casi todo queda tapado, la parte entera
  for (const m of S.children) m.visible = /** @type {any} */ (m).material === claro; pinta(); const toda = cuenta(); let d = orillaDe(px, w, h, esc, r);
  for (const m of S.children) m.visible = true; pinta(); if (cuenta() > toda * 0.35) d = orillaDe(px, w, h, esc, r);
  R.setRenderTarget(antes); R.setClearColor(color, alfa); R.autoClear = auto; T.dispose(); return d;
}
/** La orilla de una mancha blanca, como la escribe un <path>. @param {Uint8Array} px RGBA, de abajo a arriba @param {number} w @param {number} h @param {number} esc px de pantalla por px de la imagen @param {{ left: number, top: number }} r */
export function orillaDe(px, w, h, esc, r) {
  const v = (/** @type {number} */ x, /** @type {number} */ y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : px[4 * ((h - 1 - y) * w + x)]), M = 127.5, W = w + 2;
  // cuadros que marchan: cada celda da uno o dos pedazos, siempre con lo blanco a la izquierda, y se encadenan por sus lados
  const T = 0, R = 1, B = 2, L = 3, CASO = [[], [[B, L]], [[R, B]], [[R, L]], [[T, R]], [[T, R], [B, L]], [[T, B]], [[T, L]], [[L, T]], [[B, T]], [[L, T], [R, B]], [[R, T]], [[L, R]], [[B, R]], [[L, B]], []];
  const llave = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ l) => (l === T ? 2 * (y * W + x) : l === B ? 2 * ((y + 1) * W + x) : l === L ? 2 * (y * W + x) + 1 : 2 * (y * W + x + 1) + 1);
  const sigue = new Map(), en = new Map(), pon = (/** @type {number} */ k, /** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ l) => {
    if (en.has(k)) return; const [x0, y0, x1, y1] = l === T ? [x, y, x + 1, y] : l === B ? [x, y + 1, x + 1, y + 1] : l === L ? [x, y, x, y + 1] : [x + 1, y, x + 1, y + 1], a = v(x0, y0), t = (M - a) / (v(x1, y1) - a); en.set(k, [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]); };
  for (let y = -1; y < h; y++) for (let x = -1; x < w; x++) {
    const c = (v(x, y) > M ? 8 : 0) | (v(x + 1, y) > M ? 4 : 0) | (v(x + 1, y + 1) > M ? 2 : 0) | (v(x, y + 1) > M ? 1 : 0);
    for (const [a, b] of CASO[c]) { const ka = llave(x + 1, y + 1, a), kb = llave(x + 1, y + 1, b); pon(ka, x, y, a); pon(kb, x, y, b); sigue.set(ka, kb); }
  }
  let d = "";
  for (const k0 of [...sigue.keys()]) {
    if (!sigue.has(k0)) continue; const l = []; for (let k = k0; sigue.has(k);) { l.push(en.get(k)); const s = sigue.get(k); sigue.delete(k); k = s; }
    const area = Math.abs(l.reduce((s, p, i) => { const q = l[(i + 1) % l.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2; if (l.length < 8 || area * esc * esc < 14) continue;      // motas
    d += "M" + adelgaza(l, 0.35 / esc).map(([x, y]) => `${(r.left + (x + 0.5) * esc).toFixed(1)} ${(r.top + (y + 0.5) * esc).toFixed(1)}`).join("L") + "Z";
  }
  return d;
}
/** quita los puntos que no cambian la línea (Douglas-Peucker) @param {number[][]} l @param {number} e */
function adelgaza(l, e) {
  const queda = new Uint8Array(l.length), pila = [[0, l.length - 1]]; queda[0] = queda[l.length - 1] = 1;
  while (pila.length) {
    const [a, b] = /** @type {number[]} */ (pila.pop()); let m = 0, c = 0; const [x0, y0] = l[a], dx = l[b][0] - x0, dy = l[b][1] - y0, n = Math.hypot(dx, dy);
    for (let i = a + 1; i < b; i++) { const s = n > 1e-6 ? Math.abs((l[i][0] - x0) * dy - (l[i][1] - y0) * dx) / n : Math.hypot(l[i][0] - x0, l[i][1] - y0); if (s > m) { m = s; c = i; } }
    if (m > e) { queda[c] = 1; pila.push([a, c], [c, b]); }
  }
  return l.filter((_, i) => queda[i]);
}
