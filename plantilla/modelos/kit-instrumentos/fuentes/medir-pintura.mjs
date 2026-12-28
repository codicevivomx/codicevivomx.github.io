// Pintura suave contra las imágenes de Diseño, y cuánto cuesta. Con turno:
//   CARRIL=C node …/turno.mjs captura-pintura "node plantilla/modelos/kit-instrumentos/fuentes/medir-pintura.mjs <carpeta de los PNG de Diseño> <salida>"
//   PIEZA=micro | balanza · QUE=color,tiempo · CALIDAD=ligera,alta · PINTURA=suave,hoy · GRANDE=1
// color: misma cámara y mismo estado que Diseño; compara cuadros de 5 × 5 px de todo el instrumento (0 a 255, el canal que más difiere).
// tiempo: ms por cuadro esperando a la tarjeta gráfica, alternando de página para que el calor no favorezca a nadie.
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
import { leerPNG } from "./blindaje.mjs";
const [DIS, SAL] = process.argv.slice(2).map((x) => resolve(x)), de = (/** @type {string} */ k, /** @type {string} */ d) => (process.env[k] || d).split(","), QUE = de("QUE", "color,tiempo"), CAL = de("CALIDAD", "ligera,alta"), PIN = de("PINTURA", "suave,hoy");
const GRANDE = !!process.env.GRANDE;      // 24 millones de pixeles: ahí solo pesa la cuenta por pixel. Sin GRANDE, el tamaño de un celular
const A = await arrancar({ raiz: process.env.RAIZ || fileURLToPath(new URL("../../../", import.meta.url)), salida: SAL, puerto: +(process.env.PUERTO || 8023), gpu: true });
/** dónde se mira cada parte en la imagen de Diseño (866 × 1744) */
const BAL = process.env.PIEZA === "balanza", PUNTOS = /** @type {Record<string, number[]>} */ (BAL ? { "platillo, centro": [330, 770], "platillo, orilla": [300, 836], poste: [470, 960], "base, arriba": [330, 985], "base, frente": [330, 1040], riel: [700, 978], "riel de abajo": [600, 1040], "brazo gris": [440, 866], "soporte": [330, 872], "tornillo del cero": [250, 865] } : { "ocular, aro": [650, 335], "ocular, cuello": [600, 400], "tubo, luz": [480, 510], "tubo, sombra": [540, 545], "cabeza, arriba": [270, 668], "cabeza, centro": [270, 750], "cabeza, abajo": [260, 825], "cabeza, costado": [420, 780], revolver: [300, 900], "objetivo 4×, abajo": [345, 1030], "objetivo 100×": [215, 965], brazo: [110, 980], "platina, arriba": [540, 1140], "platina, canto": [560, 1185], "tornillo grande": [120, 1240], "tornillo chico": [55, 1262], "base, arriba": [560, 1470], "base, canto claro": [600, 1540], "base, canto oscuro": [430, 1670], "base, izquierda": [120, 1560] });
const abrir = BAL ? (/** @type {string} */ cal, /** @type {string} */ pin) => { const q = `?captura=1&fuente&calidad=${cal}${pin === "hoy" ? "" : "&pintura=suave"}`; return A.abrir("interactivos/balanza/index.html" + q, { ancho: 433, alto: 872, listo: `location.search === ${JSON.stringify(q)} && !!window.__balanza?.L && !!__balanza.tla()?.raiz` }); } : (/** @type {string} */ cal, /** @type {string} */ pin) => { const q = `?captura=1&ojos=0&fuente&calidad=${cal}${pin === "hoy" ? "" : "&pintura=suave"}`; return A.abrir("interactivos/microscopio-demo/index.html" + q, { ancho: 433, alto: 872, listo: `location.search === ${JSON.stringify(q)} && !!window.__demo?.tres && !!__demo.tres().partes.micro_base && document.querySelector("[data-nivel].en-uso")?.dataset.nivel === ${JSON.stringify(cal)}` }); };
const TRES = BAL ? `(() => { if (window.__t) return window.__t; let r = __balanza.tla().raiz; while (r.parent) r = r.parent; const V = r.onBeforeRender; r.onBeforeRender = (renderer, escena, camara) => { window.__t ||= { renderer, escena, camara }; }; __balanza.sonda3d(); r.onBeforeRender = V; return window.__t; })()` : "__demo.tres()";
const PREPARA = BAL ? `(() => { const { camara: c, escena: e } = ${TRES}; e.getObjectByName("balanza_brazo").rotation.z = 0.45 / 57.2958; for (let n = __balanza.tla().raiz; n.parent; n = n.parent) for (const o of n.parent.children) if (o !== n) o.visible = false; window.__c = c.clone(); __c.fov = 62; __c.aspect = 866 / 1744; __c.clearViewOffset(); __c.position.set(-0.1, 0.46, 0.7); __c.lookAt(-0.085, 0.08, 0); __c.setViewOffset(866, 1744, 0, -0.02 * 1744, 866, 1744); __c.updateProjectionMatrix(); __c.updateMatrixWorld(); return 1; })()` : `(() => { const D = __demo; Object.assign(D.E, { luz: true, laminilla: true, lam: 0, rev: 0, platina: -0.002, micro: 0 }); D.cambio(); const { camara: c, renderer: r } = D.tres(); window.__c = c.clone(); __c.fov = 46; __c.aspect = 866 / 1744; __c.clearViewOffset(); __c.position.set(-0.42, 0.2, 0.36); __c.lookAt(0.018, 0.186, 0.016); __c.updateProjectionMatrix(); __c.updateMatrixWorld(); return 1; })()`;
const LIENZO = `(() => { const { renderer: r, escena, THREE } = ${TRES}, t = r.domElement, g = document.createElement("canvas"), pr = r.getPixelRatio(), w = t.width / pr, h = t.height / pr; r.setPixelRatio(2); r.setSize(433, 872, false); escena.updateMatrixWorld(true); r.render(escena, __c); g.width = 866; g.height = 1744; g.getContext("2d").drawImage(t, 0, 0); r.setPixelRatio(pr); r.setSize(w, h, false); return g.toDataURL(); })()`;
const medio = (/** @type {any} */ I, /** @type {number} */ x, /** @type {number} */ y) => { const s = [0, 0, 0, 255]; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const o = ((y + j) * I.ancho + x + i) * 4; for (let c = 0; c < 3; c++) s[c] += I.px[o + c] / 25; s[3] = Math.min(s[3], I.px[o + 3]); } return s; };
const aRGBA = (/** @type {Buffer} */ b) => { const { w, h, n, d } = leerPNG(b), px = new Uint8Array(w * h * 4).fill(255); for (let i = 0; i < w * h; i++) for (let c = 0; c < n; c++) px[i * 4 + c] = d[i * n + c]; return { px, ancho: w, alto: h }; };
try {
  if (QUE.includes("color")) {
    const D = aRGBA(readFileSync(join(DIS, "micro-solo-el-instrumento.png".replace(...(BAL ? [/.+/, "balanza-cero-sin-mano.png"] : ["", ""])))));
    for (const cal of CAL) for (const pin of PIN) {
      await abrir(cal, pin); await A.evalua(PREPARA); await A.w(900); await A.evalua(PREPARA);
      const b = Buffer.from((await A.evalua(LIENZO)).split(",")[1], "base64"); writeFileSync(join(SAL, `${BAL ? "balanza" : "micro"}-${pin}-${cal}.png`), b); const M = aRGBA(b);
      const dif = (/** @type {number} */ x, /** @type {number} */ y) => { const a = medio(D, x, y), c = medio(M, x, y); return { a, c, d: Math.max(...[0, 1, 2].map((i) => Math.abs(a[i] - c[i]))) }; };
      console.log(`\n${cal} · ${pin}`); for (const [n, [x, y]] of Object.entries(PUNTOS)) { const { a, c, d } = dif(x, y); console.log(`${d <= 8 ? "ok   " : "FALLA"} ${n.padEnd(20)} Diseño ${a.slice(0, 3).map(Math.round)} · kit ${c.slice(0, 3).map(Math.round)} · ${d.toFixed(1)}`); }
      const l = []; for (let y = 4; y < 1740; y += 6) for (let x = 4; x < 862; x += 6) { const r = dif(x, y); if (r.a[3] === 255 && r.c[3] === 255) l.push(r.d); } l.sort((a, b) => a - b); const en = (/** @type {number} */ p) => l[Math.floor((l.length - 1) * p)].toFixed(1);
      console.log(`todo el instrumento (${l.length} cuadros): mediana ${en(0.5)} · 75 % ${en(0.75)} · 90 % ${en(0.9)} · con 8 o menos: ${(100 * l.filter((d) => d <= 8).length / l.length).toFixed(0)} %`);
    }
  }
  if (QUE.includes("tiempo")) for (const cal of CAL) {
    const T = /** @type {Record<string, number[]>} */ ({}); for (let v = 0; v < 6; v++) for (const pin of v % 2 ? [...PIN].reverse() : PIN) {
      await abrir(cal, pin); await A.evalua(PREPARA); await A.w(700);
      const ms = await A.evalua(`(() => { const { renderer: r, escena } = ${TRES}, g = r.getContext(), px = new Uint8Array(4), l = [], pr = r.getPixelRatio(), t = r.domElement, w = t.width / pr, h = t.height / pr; r.setPixelRatio(${GRANDE ? 8 : 2}); r.setSize(433, 872, false); for (let i = 0; i < 60; i++) { const t0 = performance.now(); for (let k = 0; k < ${GRANDE ? 4 : 30}; k++) r.render(escena, __c); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); if (i > 14) l.push((performance.now() - t0) / ${GRANDE ? 4 : 30}); } r.setPixelRatio(pr); r.setSize(w, h, false); l.sort((a, b) => a - b); return l[l.length >> 1]; })()`);
      (T[pin] ||= []).push(ms);
    }
    const m = Object.fromEntries(Object.entries(T).map(([k, l]) => [k, l.sort((a, b) => a - b)[l.length >> 1]])); console.log(`\n${cal}: ms por cuadro a ${GRANDE ? "3464 × 6976" : "866 × 1744"}`, JSON.stringify(m), JSON.stringify(T), m.hoy ? `suave contra hoy: ${((m.suave / m.hoy - 1) * 100).toFixed(1)} %` : "");
  }
  const raros = A.consola.filter((x) => !/favicon/.test(x)); if (raros.length) console.log("consola:", raros.slice(0, 6).join("\n"));
} catch (e) { console.log("MAL", /** @type {any} */ (e).message, A.consola.slice(0, 6).join("\n")); process.exitCode = 1; } finally { A.cerrar(); }
process.exit(process.exitCode || 0);
