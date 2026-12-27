// hacer-vidrios.mjs — el vaso y el gotero de «Pon 37 mililitros», como vidrio de verdad: se sigue un rayo por punto (Snell, vidrio 1.50, agua 1.333)
// en el mismo cuarto que kit/agua-recipiente.js, con sus dos lámparas. Sale una imagen con transparencia, vacía y otra llena de agua; la pieza las
// gira y las recorta, así que en el celular no cuestan más que una foto. Sin Chrome ni turno. Necesita ffmpeg.
//   node hacer-vidrios.mjs [carpeta de prueba]      sin carpeta, escribe en plantilla/interactivos/probeta-modelo/
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const SAL = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), "../../../interactivos/probeta-modelo");
const H = Math.hypot, lim = (v, a, b) => Math.min(b, Math.max(a, v)), ss = (a, b, x) => { const t = lim((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
const franja = (x, a, b, s) => ss(a - s, a + s, x) * (1 - ss(b - s, b + s, x));
// el cuarto: igual que CUARTO en kit/agua-recipiente.js. y viene en cm desde el piso de la probeta
function pared(x, y) {
  const v = ss(-6, 30, y), g = Math.exp(-(x * x + (y - 13) ** 2) * .01), i = .95 * franja(x, -10.2, -7.4, .55) * ss(-3, 4, y) * (1 - ss(27, 34, y)), d = .8 * franja(x, 8.6, 9.9, .4) * ss(2, 8, y) * (1 - ss(22, 29, y));
  return [mix(.006, .012, v) + .012 * g + .62 * i + d, mix(.012, .026, v) + .04 * g + .86 * i + .62 * d, mix(.024, .052, v) + .07 * g + i + .32 * d];
}
function cuarto(o, d) {
  const t = (-15 - o[2]) / Math.min(d[2], -.12), c = pared(o[0] + d[0] * t, o[1] + d[1] * t).map((v) => v * .8), iz = ss(.55, .75, -d[0]) * ss(-.5, .1, d[1] + .25) * (1 - ss(.35, .7, Math.abs(d[1]))), de = ss(.8, .9, d[0]) * (1 - ss(.25, .5, Math.abs(d[1]))), a = ss(.3, 1, d[1]), m = ss(-.34, -.06, d[2]);
  const l = [.008 + .62 * .75 * iz + .45 * de + .05 * a, .016 + .86 * .75 * iz + .66 * .45 * de + .08 * a, .03 + .75 * iz + .38 * .45 * de + .12 * a]; return c.map((v, i) => mix(v, l[i], m));
}
const FONDO = [.0052, .0125, .0225];                               // lo que hay atrás: la mesa y la pared oscuras
const tono = (c) => c.map((v) => { v = v / (1 + v * .35); return lim(v, 0, 1) ** (1 / 2.2); });

/** sigue un rayo por la cosa: vidrio(p) y hueco(p) son distancias (menos que cero, adentro); agua: hasta qué altura del hueco hay agua */
function mira(o, d, { vidrio, hueco, agua, alto }) {
  const suma = [0, 0, 0], paso = [1, 1, 1]; let largo = 0, tocado = false;
  const es = (p) => (vidrio(p) < 0 ? 1.5 : hueco(p) < 0 && p[1] < agua ? 1.333 : 1), borde = (p) => { const a = Math.abs(vidrio(p)); return hueco(p) < .05 ? Math.min(a, Math.abs(p[1] - agua)) : a; };
  const grad = (f, p) => { const e = 1e-3, n = [0, 1, 2].map((i) => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f(a) - f(b); }), l = H(...n) || 1; return n.map((v) => v / l); };
  for (let cruce = 0; cruce < 14; cruce++) {
    let t = cruce ? .004 : 0, p = o, si = false; for (let i = 0; i < 140; i++) { p = [o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t]; const h = borde(p); if (h < 4e-4) { si = true; break; } t += Math.max(h * .8, 4e-4); if (t > 90) break; }
    if (!si) break; tocado = true;
    const antes = es([p[0] - d[0] * .003, p[1] - d[1] * .003, p[2] - d[2] * .003]), luego = es([p[0] + d[0] * .003, p[1] + d[1] * .003, p[2] + d[2] * .003]); if (antes === 1.333) { largo += t; const k = [.09, .022, .01]; for (let i = 0; i < 3; i++) paso[i] *= Math.exp(-t * k[i]); }
    if (antes === luego) { o = [p[0] + d[0] * .004, p[1] + d[1] * .004, p[2] + d[2] * .004]; continue; }
    const esAgua = Math.abs(vidrio(p)) > 2e-3; let n = esAgua ? [0, 1, 0] : grad(vidrio, p), c = -(n[0] * d[0] + n[1] * d[1] + n[2] * d[2]); if (c < 0) { n = n.map((v) => -v); c = -c; }
    const r = n.map((v, i) => d[i] + 2 * c * v), q = antes / luego, k = 1 - q * q * (1 - c * c); let F = ((antes - luego) / (antes + luego)) ** 2; F += (1 - F) * (1 - (k < 0 ? 0 : Math.min(c, Math.sqrt(k)))) ** 5;
    if (k < 0) { d = r; o = p.map((v, i) => v + n[i] * .004); continue; }
    const e = cuarto([p[0], p[1] + alto, p[2]], r); for (let i = 0; i < 3; i++) { suma[i] += paso[i] * F * e[i]; paso[i] *= (1 - F) * (antes === 1.5 || luego === 1.5 ? [.985, .996, .992][i] : 1); }
    if (esAgua) { const luz = [.16, .4, .52]; for (let i = 0; i < 3; i++) suma[i] += paso[i] * luz[i] * .8; }
    d = d.map((v, i) => q * v + (q * c - Math.sqrt(k)) * n[i]); o = p.map((v, i) => v - n[i] * .004);
  }
  if (!tocado) return null;
  if (largo) { const b = (1 - Math.exp(-largo * .55)) * .95; suma[0] += .01 * b; suma[1] += .078 * b; suma[2] += .125 * b; }
  const e = cuarto([o[0], o[1] + alto, o[2]], d), atras = .75 * (1 - ss(-.42, -.06, d[2])); return suma.map((v, i) => v + paso[i] * (e[i] + FONDO[i] * atras));
}

/** ventana en cm [x0, x1, y0, y1]; ppc: puntos por cm; ojo: cuánto más arriba que el centro de la ventana está quien mira */
function pinta(nombre, cosa, { ventana, ppc, ojo, calidad }) {
  const [x0, x1, y0, y1] = ventana, W = Math.round((x1 - x0) * ppc), A = Math.round((y1 - y0) * ppc), px = Buffer.alloc(W * A * 4), my = (y0 + y1) / 2, fondo = tono(FONDO), S = 2;
  for (let j = 0; j < A; j++) for (let i = 0; i < W; i++) {
    const c = [0, 0, 0]; for (let a = 0; a < S; a++) for (let b = 0; b < S; b++) { const x = x0 + (i + (a + .5) / S) / ppc, y = y1 - (j + (b + .5) / S) / ppc, o = [0, my + ojo, 70], v = [x, y - o[1], -70], l = H(...v), d = v.map((q) => q / l), t = 64 / -d[2], r = mira([d[0] * t, o[1] + d[1] * t, 6], d, cosa), q = r ? tono(r) : fondo; for (let n = 0; n < 3; n++) c[n] += q[n] / (S * S); }
    let al = 0; for (let n = 0; n < 3; n++) al = Math.max(al, c[n] >= fondo[n] ? (c[n] - fondo[n]) / (1 - fondo[n]) : (fondo[n] - c[n]) / fondo[n]);      // la menor opacidad que, sobre ese fondo, da justo este color
    const k = (j * W + i) * 4; if (al > .004) for (let n = 0; n < 3; n++) px[k + n] = Math.round(255 * lim((c[n] - (1 - al) * fondo[n]) / al, 0, 1)); px[k + 3] = Math.round(255 * lim(al, 0, 1));
  }
  const f = join(SAL, nombre + ".webp"); execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${W}x${A}`, "-i", "-", "-c:v", "libwebp", "-quality", String(calidad), "-compression_level", "6", f], { input: px }); console.log(nombre, `${W} × ${A}`);
}

// ---- el vaso: de precipitados, 4.6 cm de ancho y 6.6 de alto, con su labio doblado y su pico a la izquierda. El origen es el centro del fondo
const VASO = { r: 2.3, h: 6.6, pared: .11, fondo: .16 }, capsula = (r, y, R, a, b, e) => { const q = [r - (R - e), Math.max(a + e - y, y - b)]; return y < a + e ? H(Math.max(q[0], 0), Math.max(q[1], 0)) + Math.min(Math.max(q[0], q[1]), 0) - e : Math.max(r - R, y - b); };
const abre = (p) => { const w = lim((p[1] - VASO.h) / 1.1 + 1, 0, 1), s = w * w * (3 - 2 * w), l = H(p[0], p[2]) || 1e-4; return s * s * (.07 + .42 * Math.exp(-13 * (1 + p[0] / l))); };
const labio = (p) => H(H(p[0], p[2]) - abre(p) - VASO.r + .02, p[1] - VASO.h + .06) - .1;
const vaso = { alto: 17.6, vidrio: (p) => { const r = H(p[0], p[2]) - abre(p); return .8 * Math.min(Math.max(capsula(r, p[1], VASO.r, 0, VASO.h, .4), -capsula(r, p[1], VASO.r - VASO.pared, VASO.fondo, 99, .32)), labio(p)); }, hueco: (p) => .8 * capsula(H(p[0], p[2]) - abre(p), p[1], VASO.r - VASO.pared, VASO.fondo, 99, .32) };
const vv = { ventana: [-3, 2.7, -.35, 7.25], ppc: 92, ojo: 10, calidad: 80 };
// ---- el gotero: un tubo de vidrio de 5.6 mm que se cierra en punta. El origen es la punta
const perfil = (y) => (y < .85 ? mix(.085, .28, ss(-.15, .85, y)) : .28);
const gotero = { alto: 8, vidrio: (p) => { const r = H(p[0], p[2]), R = perfil(p[1]); return .75 * Math.max(r - R, -(r - Math.max(R - .045, .03)), -p[1]); }, hueco: (p) => .75 * Math.max(H(p[0], p[2]) - Math.max(perfil(p[1]) - .045, .03), -p[1] + .01) };
const vg = { ventana: [-.36, .36, -.08, 6.4], ppc: 210, ojo: 0, calidad: 78 };
pinta("vaso", { ...vaso, agua: -9 }, vv); pinta("vaso-agua", { ...vaso, agua: 6.45 }, vv); pinta("gotero", { ...gotero, agua: -9 }, vg); pinta("gotero-agua", { ...gotero, agua: 99 }, vg);
