// Maitl (kit/maitl.js) con dedos de verdad: regresión de cada punto del encargo y prueba del «mono», en la página de
// prueba interactivos/maitl/ a 360 × 640 con DPR 3 (toques por CDP, multitoque). La lógica sola: probar-maitl-nucleo.mjs.
// uso: node probar-maitl.mjs [raiz plantilla/interactivos] [carpeta de capturas]   (Node ≥ 22, Chrome)
//      MONO=6000 SEMILLA=7 node probar-maitl.mjs      (gestos del mono y su semilla)
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), SALIDA = process.argv[3] || join(tmpdir(), "carril-A", "maitl");
const MONO = +(process.env.MONO || 6000), SEMILLA = +(process.env.SEMILLA || 20261215);
let mal = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const P = "__maitl";
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8031 });
const ev = (e) => A.evalua(e), est = () => ev(`${P}.M.estado()`);
const obj = async (id) => (await est()).objetos.find((o) => o.id === id);
async function hasta(expr, tope = 8000) { const t0 = Date.now(); while (Date.now() - t0 < tope) { if (await ev(expr).catch(() => false)) return true; await A.w(60); } return false; }
// quieto: ningún gesto abierto y nada cambia entre dos cuadros separados 200 ms (posiciones, mano y cámara)
const foto = `JSON.stringify([${P}.M.estado().objetos, ${P}.M.estado().mano, ${P}.cam()])`;
const quieto = () => hasta(`(() => { if (${P}.M.gesto()) return false; const a = ${foto}; return new Promise((r) => setTimeout(() => r(a === ${foto}), 200)); })()`);
const toca = (type, pts) => A.cdp("Input.dispatchTouchEvent", { type, touchPoints: pts.map((p, i) => ({ x: Math.round(p.x), y: Math.round(p.y), id: p.id ?? i })) });
async function toque(p, ms = 50) { await toca("touchStart", [p]); await A.w(ms); await toca("touchEnd", []); }
async function arrastre(a, b, pasos = 10, soltar = true) {
  await toca("touchStart", [a]);
  for (let k = 1; k <= pasos; k++) { await toca("touchMove", [{ x: a.x + (b.x - a.x) * k / pasos, y: a.y + (b.y - a.y) * k / pasos }]); await A.w(16); }
  if (soltar) await toca("touchEnd", []);
}
const pantalla = (id) => ev(`${P}.M.pantalla("${id}")`);
const reiniciar = async (vista = "completa") => { await ev(`(${P}.reiniciar(), ${P}.ponerCam(${JSON.stringify(vista)}), true)`); await quieto(); };
async function tomar(id) { await toque(await pantalla(id)); await hasta(`${P}.M.sostiene() === "${id}"`, 2000); await quieto(); }
// un punto del lienzo sin nada encima (ni botones ni textos) desde el que cabe un arrastre de (dx, dy)
const libre = (dx, dy) => ev(`(() => { const c = document.querySelector("canvas"), r = c.getBoundingClientRect(), es = (x, y) => document.elementFromPoint(x, y) === c;
  for (const fy of [0.62, 0.7, 0.5, 0.78, 0.42, 0.56]) for (const fx of [0.5, 0.35, 0.65, 0.2, 0.8]) {
    const x = r.left + r.width * fx, y = r.top + r.height * fy;
    if (es(x, y) && es(x + ${dx}, y + ${dy}) && es(x + ${dx} / 2, y + ${dy} / 2) && x + ${dx} > 20 && x + ${dx} < r.right - 70 && y + ${dy} > r.top + 150 && y + ${dy} < r.bottom - 150) return { x, y };
  } return null; })()`);
// como el alumno: lleva lo que tiene en la mano hasta (x, z) de la mesa arrastrando desde un lugar libre, mira y corrige
async function llevar(x, z, tol = 0.004, vueltas = 4) {
  for (let k = 0; k < vueltas; k++) {
    // el dedo baja en un lugar libre; lo que recorra sobre el plano de trabajo es lo que se mueve el objeto
    const e = await ev(`(() => { const n = ${P}.M.nucleo, o = n.objeto(n.mano.id); return Math.hypot(o.x - ${x}, o.z - ${z}); })()`);
    if (e <= tol) return true;
    let hecho = false;
    for (const [fx, fy] of [[0.5, 0.62], [0.35, 0.7], [0.6, 0.5], [0.3, 0.55], [0.5, 0.75], [0.65, 0.68], [0.4, 0.45]]) {
      const d = await ev(`(() => { const m = ${P}.M, n = m.nucleo, o = n.objeto(n.mano.id), c = document.querySelector("canvas"), r = c.getBoundingClientRect(), s = { x: r.left + r.width * ${fx}, y: r.top + r.height * ${fy} };
        const q = m.enPlano(s.x, s.y); if (!q) return null;
        const b = m.pantallaDe([q[0] + ${x} - o.x, n.mano.meta, q[1] + ${z} - o.z]); if (!b) return null;
        const l = Math.hypot(b.x - s.x, b.y - s.y) || 1, f = { x: b.x + (b.x - s.x) / l * 4, y: b.y + (b.y - s.y) / l * 4 };   // 4 px: lo que el dedo anda antes de mandar
        const es = (p) => document.elementFromPoint(p.x, p.y) === c;
        const fr = m.elementos.flecha.getBoundingClientRect(); if (s.x > fr.left - 6 && s.x < fr.right + 6 && s.y > fr.top - 6 && s.y < fr.bottom + 6) return null;   // ahí está la flecha: ese dedo sería de la altura
        return es(s) && es(f) && es({ x: (s.x + f.x) / 2, y: (s.y + f.y) / 2 }) ? { s, f } : null; })()`);
      if (!d) continue;
      await arrastre(d.s, d.f, 12); await quieto(); hecho = true; break;
    }
    if (!hecho) return false;
  }
  const o = await ev(`(() => { const n = ${P}.M.nucleo, o = n.objeto(n.mano.id); return Math.hypot(o.x - ${x}, o.z - ${z}); })()`);
  return o <= tol * 2.5;
}
// la flecha pegada al objeto: dónde está y si el dedo la alcanza (ningún control de la página cae encima: el dedo llega al lienzo)
const flecha = () => ev(`(() => { const q = ${P}.M.elementos.flecha, r = q.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  return { ver: !q.hidden && getComputedStyle(q).visibility !== "hidden", x, y, w: r.width, h: r.height, izq: r.left, der: r.right, arr: r.top, aba: r.bottom, libre: document.elementFromPoint(x, y) === document.querySelector("canvas") }; })()`);
// como el alumno: arrastra la flecha hasta que el objeto queda a la altura h (m); mira y corrige. Lo que el objeto se
// mueve en pantalla es lo que anda el dedo
async function altura(h, tol = 0.002, vueltas = 4) {
  for (let k = 0; k < vueltas; k++) {
    const d = await ev(`(() => { const m = ${P}.M, n = m.nucleo; if (!n.mano) return null; const o = n.objeto(n.mano.id), a = m.pantallaDe([o.x, o.y, o.z]), b = m.pantallaDe([o.x, ${h}, o.z]); return { y: o.y, dy: b.y - a.y }; })()`);
    if (!d || Math.abs(d.y - h) <= tol) return true;
    const fl = await flecha(); if (!fl.ver) return false;
    const dy = Math.max(6 - fl.y, Math.min(634 - fl.y, d.dy));
    await arrastre({ x: fl.x, y: fl.y }, { x: fl.x, y: fl.y + dy }, 10); await quieto();
  }
  return Math.abs((await ev(`(() => { const n = ${P}.M.nucleo; return n.mano ? n.objeto(n.mano.id).y : ${h}; })()`)) - h) <= tol * 2.5;
}
// bajar con la flecha hasta tocar lo que hay debajo (y un poco más, como quien lo asienta)
async function bajar(vueltas = 4) {
  for (let k = 0; k < vueltas; k++) {
    const d = await ev(`(() => { const m = ${P}.M, n = m.nucleo; if (!n.mano) return null; const o = n.objeto(n.mano.id), piso = n.apoyo(n.mano.tx, n.mano.tz).y, a = m.pantallaDe([o.x, o.y, o.z]), b = m.pantallaDe([o.x, piso, o.z]); return { h: o.y - piso, dy: b.y - a.y }; })()`);
    if (!d) return true;
    const fl = await flecha(); if (!fl.ver) return false;
    const dy = Math.min(634 - fl.y, Math.max(8, d.dy) + 14);
    await arrastre({ x: fl.x, y: fl.y }, { x: fl.x, y: fl.y + dy }, 10); await A.w(350);
    if (d.h < 1e-4) break;
  }
  await quieto(); return true;
}

try {
  await A.abrir("maitl/index.html", { ancho: 360, alto: 640, dpr: 3, listo: `!!window.${P} && ${P}.listo()` });
  await quieto();
  const AZULEJO = await ev(`${P}.zona("azulejo")`), GRADILLA = await ev(`${P}.zona("gradilla")`);
  await A.foto("maitl-0-inicio.png");

  console.log("== 1 · agarre pegado");
  await tomar("tubo");
  ok((await est()).mano?.id === "tubo", "un toque sobre el tubo lo toma");
  await A.w(1500);
  ok((await est()).mano?.id === "tubo", "sin dedo en la pantalla, sigue en la mano");
  let o0 = await obj("tubo"), s = await libre(70, 0);
  await arrastre(s, { x: s.x + 70, y: s.y }); await quieto();
  let o1 = await obj("tubo");
  ok(o1.x > o0.x + 0.02 && (await est()).mano?.id === "tubo", `un dedo en un lugar libre lo mueve y al levantarlo sigue en la mano (x ${o0.x.toFixed(3)} → ${o1.x.toFixed(3)})`);
  let p = await pantalla("tubo");
  await toque(p); await A.w(120); await toque(p); await hasta(`!${P}.M.sostiene()`, 2000); await quieto();
  ok(!(await est()).mano && (await ev(`${P}.E.caidas`)) === 1, "doble toque sobre el objeto lo suelta (y cae)");
  await reiniciar();
  p = await pantalla("capsula");
  await arrastre(p, { x: p.x - 50, y: p.y - 40 }); await quieto();
  ok((await est()).mano?.id === "capsula", "arrastrar la cápsula desde la mesa la toma y se queda en la mano");
  const b = await ev(`(() => { const q = ${P}.M.elementos.boton, r = q.getBoundingClientRect(), v = document.querySelector("#vistas button").getBoundingClientRect(); return { ver: !q.hidden, alto: r.height, ancho: r.width, x: r.left + r.width / 2, y: r.top + r.height / 2, clase: q.className, vista: v.height }; })()`);
  ok(b.ver && b.clase.includes("boton") && b.alto >= 48 && b.alto >= b.vista, `con algo en la mano aparece «Soltar», del tamaño de los botones del kit (${b.ancho.toFixed(0)} × ${b.alto.toFixed(0)} px; los de vistas miden ${b.vista.toFixed(0)} de alto)`);
  await A.foto("maitl-1-en-la-mano.png");
  await toque(b); await hasta(`!${P}.M.sostiene()`, 2000); await quieto();
  ok(!(await est()).mano && !(await est()).boton, "«Soltar» la suelta y el botón se esconde");
  await reiniciar();
  await tomar("capsula");
  ok(await llevar(AZULEJO[0], AZULEJO[2]), "la cápsula llega sobre el azulejo arrastrando");
  await bajar(); await hasta(`!${P}.M.sostiene()`, 3000);
  ok(!(await est()).mano && JSON.stringify(await ev(`${P}.E.puestas`)).includes('["capsula","azulejo"]'), "bajarla con la flecha hasta el azulejo la deja ahí (superficie válida)");

  console.log("== 2 · dos dedos mueven la cámara sin soltar");
  await reiniciar(); await tomar("tubo");
  let c0 = await ev(`JSON.stringify(${P}.cam())`); o0 = await obj("tubo");
  const dos = (x, y, d) => [{ x: x - d / 2, y, id: 0 }, { x: x + d / 2, y, id: 1 }];
  await toca("touchStart", [{ x: 150, y: 420, id: 0 }]); await A.w(30); await toca("touchStart", dos(180, 420, 60));
  for (let k = 1; k <= 10; k++) { await toca("touchMove", dos(180 + 7 * k, 420 + 2 * k, 60)); await A.w(16); }
  let c1 = await ev(`JSON.stringify(${P}.cam())`);
  ok(c1 !== c0, "dos dedos que se deslizan giran la cámara");
  for (let k = 1; k <= 10; k++) { await toca("touchMove", dos(250, 440, 60 + 8 * k)); await A.w(16); }
  const d0 = Math.hypot(...JSON.parse(c1).slice(0, 3).map((v, i) => v - JSON.parse(c1)[i + 3])), c2 = JSON.parse(await ev(`JSON.stringify(${P}.cam())`)), d1 = Math.hypot(...c2.slice(0, 3).map((v, i) => v - c2[i + 3]));
  ok(d1 < d0 * 0.9, `separarlos acerca (${d0.toFixed(2)} → ${d1.toFixed(2)} m)`);
  await toca("touchEnd", [{ x: 210, y: 440, id: 0 }]);
  for (let k = 1; k <= 6; k++) { await toca("touchMove", [{ x: 210 + 10 * k, y: 440, id: 0 }]); await A.w(16); }
  await toca("touchEnd", []); await quieto();
  o1 = await obj("tubo");
  ok((await est()).mano?.id === "tubo" && Math.hypot(o1.x - o0.x, o1.z - o0.z) < 1e-6, "el tubo sigue en la mano y no se movió, ni con el dedo que quedó al final");
  await A.foto("maitl-2-camara.png");

  console.log("== 3 · el mismo gesto en la mesa hace lo mismo desde cualquier ángulo");
  const VISTAS = { "ver todo": "completa", "de arriba": "arriba", "de atrás": "atras", "en diagonal": { p: [0.85, 0.6, 0.55], t: [0, 0.08, 0] }, "en diagonal por la izquierda": { p: [-1.25, 0.85, -1.05], t: [0, 0.1, 0] } };
  for (const [nombre, v] of Object.entries(VISTAS)) {
    await reiniciar(v); await tomar("tubo");
    // un solo trazo, sin corregir: el dedo baja en un lugar libre y recorre sobre la mesa lo que mide el camino gradilla → flama
    await llevar(0, 0, 0, 1);
    const o = await obj("tubo"), e = Math.hypot(o.x, o.z), m = (await est()).mano;
    ok(m?.id === "tubo" && e < 0.012 && m.alineada === "flama", `${nombre}: el tubo llega a la flama (un solo trazo; queda a ${(e * 1000).toFixed(1)} mm del centro)`);
  }
  await reiniciar("lado"); await tomar("tubo");
  o0 = await obj("tubo"); s = await libre(60, 0); await arrastre(s, { x: s.x + 60, y: s.y }); await quieto(); o1 = await obj("tubo");
  ok(o1.x > o0.x + 0.02 && Math.abs(o1.y - o0.y) < 1e-6 && (await est()).mano?.id === "tubo", `de lado (casi al ras): arrastrar a la derecha lo lleva a la derecha, sin cambiar de altura ni soltarse (${((o1.x - o0.x) * 100).toFixed(1)} cm)`);

  console.log("== 4 · sombra, línea y aro");
  await reiniciar(); await tomar("tubo");
  let e = await est(); o1 = await obj("tubo");
  ok(e.sombra && Math.abs(e.sombra[0] - o1.x) < 1e-6 && Math.abs(e.sombra[2] - o1.z) < 1e-6 && e.sombra[1] < 0.02, "la sombra está justo debajo del tubo, sobre lo que hay abajo");
  ok(e.aros.flama === "tenue", "lejos de la flama el aro se ve tenue");
  await altura(0.3); ok(await llevar(0, 0), "llega sobre la flama (alto)");
  e = await est(); o1 = await obj("tubo");
  ok(e.aros.flama === "alineada" && e.mano.zona === null, "encima pero a otra altura: el aro cambia a ámbar, todavía no brilla");
  ok(Math.abs(o1.y - 0.206) < 1e-3 && e.mano.acomodos === 1, `altura de tarea: venía a 30 cm y al llegar sobre la flama bajó solo hasta cerca (${(o1.y * 100).toFixed(1)} cm; la flama pide 18.5 ± 1.6)`);
  const fa = await ev(`${P}.M.elementos.flecha.className`);
  ok(/\bbaja\b/.test(fa), "la punta de abajo de la flecha se pinta ámbar: falta bajar");
  await A.foto("maitl-4a-alineado.png");
  await altura(0.185);
  e = await est(); o1 = await obj("tubo");
  ok(e.aros.flama === "dentro" && e.mano.zona === "flama", `a la altura de la flama el aro brilla (y ${o1.y.toFixed(3)} m)`);
  ok(Math.hypot(o1.x, o1.z) < 0.01 && e.mano.id === "tubo", "el aro no jaló el tubo ni lo soltó: sigue donde lo puso la mano");
  await A.foto("maitl-4b-dentro.png");
  await hasta(`${P}.E.calor.tubo >= 1`, 7000);
  ok((await ev(`${P}.E.calor.tubo`)) >= 1, "sostenido en la zona se calienta (la tarea sigue pidiendo el movimiento)");

  console.log("== 5 · altura aparte");
  await reiniciar(); await tomar("capsula");
  o0 = await obj("capsula");
  ok(Math.abs(o0.y - 0.185) < 1e-3 && (await est()).flecha, `al tomarla sube sola al plano de trabajo de la tarea (${(o0.y * 100).toFixed(1)} cm) y aparece la flecha`);
  let fl = await flecha();
  const sil = await ev(`(() => { const n = ${P}.M.nucleo.objeto("capsula"), r = 0.035, ps = [[-r, 0, -r], [r, 0, -r], [-r, 0, r], [r, 0, r], [-r, 0.024, -r], [r, 0.024, -r], [-r, 0.024, r], [r, 0.024, r]].map((d) => ${P}.M.pantallaDe([n.x + d[0], n.y + d[1], n.z + d[2]]));
    return { x0: Math.min(...ps.map((q) => q.x)), x1: Math.max(...ps.map((q) => q.x)), y0: Math.min(...ps.map((q) => q.y)), y1: Math.max(...ps.map((q) => q.y)) }; })()`);
  const hueco = Math.min(Math.abs(fl.izq - sil.x1), Math.abs(sil.x0 - fl.der));
  ok(fl.ver && hueco <= 8 && fl.y > sil.y0 - 34 && fl.y < sil.y1 + 34, `la flecha está pegada a la cápsula (a ${hueco.toFixed(0)} px de su orilla, a su altura)`);
  ok(fl.w >= 44 && fl.h >= 44 && fl.libre, `se alcanza con el dedo (${fl.w.toFixed(0)} × ${fl.h.toFixed(0)} px, nada la tapa)`);
  const per = await ev(`(() => { const q = ${P}.M.elementos.perilla, r = q.getBoundingClientRect(), d = document.getElementById("alternativos"); return { dentro: d.contains(q), abierto: d.open, w: r.width, h: r.height, otras: document.querySelectorAll(".maitl-altura").length }; })()`);
  ok(per.dentro && !per.abierto && per.w === 0 && per.h === 0 && per.otras === 1, "la perilla «Altura» ya no está en pantalla: vive solo dentro de «Controles alternativos» (cerrados)");
  // el objeto va con el dedo: lo que sube en pantalla es lo que anduvo el dedo
  let pa = await pantalla("capsula");
  await arrastre({ x: fl.x, y: fl.y }, { x: fl.x + 3, y: fl.y - 60 }, 12); await quieto();
  o1 = await obj("capsula"); let pb = await pantalla("capsula");
  ok(o1.y > o0.y + 0.03 && Math.hypot(o1.x - o0.x, o1.z - o0.z) < 1e-6, `arrastrar la flecha hacia arriba la sube sin moverla en planta (${(o0.y * 100).toFixed(1)} → ${(o1.y * 100).toFixed(1)} cm)`);
  ok(Math.abs((pa.y - pb.y) - 60) < 8, `va pegada al dedo: el dedo subió 60 px y la cápsula ${(pa.y - pb.y).toFixed(0)} px`);
  const fl2 = await flecha();
  ok(Math.abs((fl.y - fl2.y) - (pa.y - pb.y)) < 4, "la flecha subió con ella");
  ok(await altura(0.3), "con la flecha llega a la altura que se quiere (30 cm)"); o1 = await obj("capsula");
  // dos dedos durante el gesto de altura: son de la cámara, y no se suelta
  fl = await flecha(); c0 = await ev(`JSON.stringify(${P}.cam())`);
  await toca("touchStart", [{ x: fl.x, y: fl.y, id: 0 }]); await A.w(30); await toca("touchStart", [{ x: fl.x, y: fl.y, id: 0 }, { x: 120, y: 430, id: 1 }]);
  for (let k = 1; k <= 8; k++) { await toca("touchMove", [{ x: fl.x + 6 * k, y: fl.y, id: 0 }, { x: 120 + 6 * k, y: 430, id: 1 }]); await A.w(16); }
  await toca("touchEnd", []); await quieto();
  ok((await ev(`JSON.stringify(${P}.cam())`)) !== c0 && (await est()).mano?.id === "capsula" && Math.abs((await obj("capsula")).y - o1.y) < 1e-6, "un segundo dedo durante el gesto de altura mueve la cámara: no se suelta ni cambia de altura");
  for (const v of ["lado", "arriba", "atras"]) {
    await ev(`${P}.ponerCam("${v}")`); await quieto();
    const y0 = (await obj("capsula")).y; fl = await flecha();
    await arrastre({ x: fl.x, y: fl.y }, { x: fl.x, y: fl.y + 30 }, 8); await quieto();
    const y1 = (await obj("capsula")).y;
    ok(fl.ver && fl.libre && y1 < y0 - 0.01 && y1 > y0 - 0.2, `vista «${v}»: la flecha se alcanza y arrastrarla 30 px hacia abajo la baja (${((y0 - y1) * 100).toFixed(1)} cm)`);
  }
  await A.foto("maitl-5-flecha.png");
  await ev(`${P}.ponerCam("completa")`); await quieto();
  await altura(0.3); o1 = await obj("capsula");
  s = await libre(50, 30); await arrastre(s, { x: s.x + 50, y: s.y + 30 }); await quieto();
  const o2 = await obj("capsula");
  ok(Math.abs(o2.y - o1.y) < 1e-6 && Math.hypot(o2.x - o1.x, o2.z - o1.z) > 0.01, "mover con un dedo no cambia la altura");
  // altura de tarea con una superficie: la cápsula caliente baja sola hasta cerca del azulejo; el último tramo es del alumno
  await ev(`(${P}.E.calor.capsula = 1, true)`);
  ok(await llevar(AZULEJO[0], AZULEJO[2]), "la cápsula caliente llega sobre el azulejo");
  e = await est(); o1 = await obj("capsula");
  ok(e.mano?.id === "capsula" && o1.y > AZULEJO[1] + 0.012 && o1.y < AZULEJO[1] + 0.03, `al llegar bajó sola hasta cerca del azulejo (${(o1.y * 100).toFixed(1)} cm) y sigue en la mano: no se puso sola`);
  await bajar(); await hasta(`!${P}.M.sostiene()`, 3000);
  ok(!(await est()).mano && (await ev(`${P}.E.hecha.capsula`)), "el último tramo, con la flecha: queda puesta");
  // la perilla, en «Controles alternativos»
  await reiniciar(); await tomar("tubo");
  const sm = await ev(`(() => { const r = document.querySelector("#alternativos summary").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, h: r.height }; })()`);
  await toque(sm); await hasta(`document.getElementById("alternativos").open`, 2000);
  const pr = await ev(`(() => { const r = ${P}.M.elementos.riel.getBoundingClientRect(); return { w: r.width, h: r.height, x: r.left + r.width / 2, arr: r.top + 26, aba: r.bottom - 26, ver: document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === ${P}.M.elementos.riel || ${P}.M.elementos.riel.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)) }; })()`);
  ok(pr.w >= 44 && pr.h >= 120 && pr.ver && (await est()).mano?.id === "tubo", `al abrir «Controles alternativos» ahí está la perilla (${pr.w.toFixed(0)} × ${pr.h.toFixed(0)} px) y el tubo sigue en la mano`);
  o0 = await obj("tubo");
  await arrastre({ x: pr.x, y: (pr.arr + pr.aba) / 2 }, { x: pr.x, y: pr.arr + 4 }, 8); await quieto(); o1 = await obj("tubo");
  ok(o1.y > 0.3 && (await est()).mano?.id === "tubo", `la perilla sigue sirviendo: lo sube (${(o0.y * 100).toFixed(1)} → ${(o1.y * 100).toFixed(1)} cm)`);
  await A.foto("maitl-5b-alternativos.png");
  await toque(sm); await hasta(`!document.getElementById("alternativos").open`, 2000);

  console.log("== 6 · condición rota: avisa y espera");
  await reiniciar(); await tomar("tubo"); await altura(0.3); await llevar(0, 0);
  const v0 = await ev(`(window.__vibraciones || []).length`);
  await altura(0.15);
  e = await est(); o0 = await obj("tubo");
  ok(e.mano?.id === "tubo" && e.mano.aviso === "muy_abajo", "muy abajo sobre el mechero: el tubo sigue en la mano y la mano avisa");
  ok((await ev(`(window.__vibraciones || []).length`)) > v0 && (await ev(`document.getElementById("pista").classList.contains("aviso")`)), "el cel vibra y el texto dice qué pasa");
  const giros = []; for (let k = 0; k < 40; k++) {   // tiembla en ráfagas (medio segundo sí, uno no): se mira un ciclo entero
    giros.push(await ev(`${P}.M.nucleo && document.querySelector("canvas") && ${P}.giro("tubo")`)); await A.w(45); }
  ok(giros.some((g) => Math.abs(g) > 0.005), "el tubo tiembla en la mano");
  await A.foto("maitl-6-aviso.png");
  await A.w(2500); o1 = await obj("tubo"); e = await est();
  ok(e.mano?.id === "tubo" && Math.hypot(o1.x - o0.x, o1.y - o0.y, o1.z - o0.z) < 1e-6 && e.mano.aviso === "muy_abajo", "espera: 2.5 s después sigue ahí, ni se soltó ni volvió a su lugar");
  await altura(0.185); e = await est();
  ok(e.mano?.id === "tubo" && e.mano.aviso === null && e.mano.zona === "flama", "al subirlo (corregir con el mismo gesto) se quita el aviso y queda en la flama");
  await llevar(0.1, 0.12); await bajar(); await A.w(400); e = await est();
  ok(e.mano?.id === "tubo" && (await ev(`${P}.E.avisos.includes("aqui_no")`)), "bajarlo hasta la mesa (el tubo no va ahí): avisa y no lo suelta");
  ok(await llevar(GRADILLA[0], GRADILLA[2]), "llega sobre la gradilla"); await bajar(); await hasta(`!${P}.M.sostiene()`, 3000);
  ok(!(await est()).mano && (await obj("tubo")).sobre === "gradilla", "en la gradilla sí se deja");

  // ---------------------------------------------------------------- el mono
  let sem = SEMILLA >>> 0;
  const azar = () => { sem = (sem + 0x6D2B79F5) >>> 0; let t = sem; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const entre = (a, b) => a + (b - a) * azar();
  const revisa = () => ev(`new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(1)))).then(() => { const m = ${P}.M, e = m.estado(); return { mano: e.mano?.id ?? null, mal: m.nucleo.revisar(), boton: e.boton, flecha: e.flecha, sueltas: m.nucleo.sueltas, puestas: m.nucleo.puestas, errores: (window.__errores || []).length, cuadros: ${P}.cuadros(),
    nan: e.objetos.some((o) => ![o.x, o.y, o.z].every(Number.isFinite)) || !${P}.cam().every(Number.isFinite) }; })`);
  console.log(`== 7a · mono con el tubo en la mano: ${MONO / 2} gestos de uno, dos y tres dedos que no son de soltar (semilla ${SEMILLA})`);
  await reiniciar(); await tomar("tubo");
  // dónde no debe caer: «Soltar» y «Controles alternativos»; todo lo demás se vale, también la flecha. Con la flecha el
  // mono puede bajarlo hasta su gradilla: eso es ponerlo (válido), no soltarse solo; se vuelve a tomar y sigue
  const veda = await ev(`[${P}.M.elementos.boton, document.querySelector("#alternativos summary")].map((q) => { const r = q.getBoundingClientRect(); return [r.left - 6, r.top - 6, r.right + 6, r.bottom + 6]; })`);
  const vedado = (p) => veda.some(([x0, y0, x1, y1]) => p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1);
  const punto = () => { for (;;) { const q = { x: entre(2, 358), y: entre(2, 638) }; if (!vedado(q)) return q; } };
  let solas = 0, rotos = [], n = 0, c00 = await revisa(), puestasMono = 0, enFlecha = 0;
  while (n < MONO / 2 && solas === 0 && rotos.length < 3) {
    const dedos = azar() < 0.55 ? 1 : azar() < 0.8 ? 2 : 3, pts = Array.from({ length: dedos }, (_, i) => ({ ...punto(), id: i }));
    // uno de cada seis gestos empieza justo en la flecha
    if (azar() < 0.17) { const q = await flecha(); if (q.ver && !vedado(q)) { pts[0].x = q.x; pts[0].y = q.y; enFlecha++; } }
    // los dedos bajan uno por uno o juntos
    if (azar() < 0.5) await toca("touchStart", pts); else for (let i = 1; i <= dedos; i++) await toca("touchStart", pts.slice(0, i));
    const pasos = 2 + Math.floor(azar() * 6);
    for (let k = 0; k < pasos; k++) {
      // cada dedo se mueve por lo menos 14 px (un toque quieto podría ser medio doble toque, que sí suelta)
      for (const q of pts) { let r; do { const a = entre(0, 6.283), l = entre(14, 160); r = { x: Math.min(358, Math.max(2, q.x + Math.cos(a) * l)), y: Math.min(638, Math.max(2, q.y + Math.sin(a) * l)) }; } while (vedado(r) || Math.hypot(r.x - q.x, r.y - q.y) < 12); q.x = r.x; q.y = r.y; }
      await toca("touchMove", pts);
    }
    const fin = azar();
    if (fin < 0.1) await toca("touchCancel", []); else if (fin < 0.4 && dedos > 1) { await toca("touchEnd", pts.slice(1)); await toca("touchEnd", []); } else await toca("touchEnd", []);
    n += 2 + pasos;
    if (azar() < 0.15) await A.w(entre(0, 40));
    const r = await revisa();
    if (r.mano !== "tubo") {
      if (r.sueltas === c00.sueltas && r.puestas > c00.puestas + puestasMono && (await obj("tubo")).sobre === "gradilla") { puestasMono = r.puestas - c00.puestas; await tomar("tubo"); continue; }
      solas++;
    }
    if (r.mal.length || r.nan || r.errores || !r.boton || !r.flecha) rotos.push(JSON.stringify(r));
  }
  await A.w(300); const c01 = await revisa();
  ok(solas === 0, `en ${n} eventos de dedo nada se soltó solo: el tubo sigue en la mano (${enFlecha} gestos empezaron en la flecha; ${puestasMono} veces lo bajó hasta su gradilla, que sí es dejarlo)`);
  ok(rotos.length === 0, `nada tronó ni quedó en un estado imposible${rotos.length ? ": " + rotos[0] : ""}`);
  ok(c01.cuadros > c00.cuadros + 5, "la página sigue dibujando");
  await A.foto("maitl-7a-mono.png");

  console.log(`== 7b · mono suelto: ${MONO / 2} eventos al azar en toda la pantalla (botones, perilla, toques, dobles toques, dedos que se cancelan)`);
  await reiniciar();
  n = 0; rotos = []; let tomas = 0, antes = null;
  while (n < MONO / 2 && rotos.length < 3) {
    const tipo = azar();
    if (tipo < 0.3) { const cual = ["tubo", "capsula", "pesa"][Math.floor(azar() * 3)]; let q = azar() < 0.5 ? await pantalla(cual) : { x: entre(2, 358), y: entre(2, 638) };
      if (!q) q = { x: entre(2, 358), y: entre(2, 638) };   // el objeto quedó detrás de la cámara (el mono la acercó y lo subió): no hay dónde tocarlo
      const veces = azar() < 0.4 ? 2 : 1; for (let i = 0; i < veces; i++) { await toca("touchStart", [q]); await toca("touchEnd", []); n += 2; } }
    else {
      const dedos = azar() < 0.6 ? 1 : azar() < 0.8 ? 2 : 3, pts = Array.from({ length: dedos }, (_, i) => ({ x: entre(2, 358), y: entre(2, 638), id: i }));
      await toca("touchStart", pts); const pasos = 1 + Math.floor(azar() * 6);
      for (let k = 0; k < pasos; k++) { for (const q of pts) { q.x = Math.min(358, Math.max(2, q.x + entre(-120, 120))); q.y = Math.min(638, Math.max(2, q.y + entre(-120, 120))); } await toca("touchMove", pts); }
      await toca(azar() < 0.1 ? "touchCancel" : "touchEnd", []); n += 2 + pasos;
    }
    if (azar() < 0.2) await A.w(entre(0, 60));
    const r = await revisa();
    if (r.mano && r.mano !== antes) tomas++; antes = r.mano;
    if (r.mal.length || r.nan || r.errores || r.boton !== !!r.mano || r.flecha !== !!r.mano) rotos.push(JSON.stringify(r));
  }
  await A.w(300); const fin = await revisa();
  ok(rotos.length === 0, `en ${n} eventos nada tronó: posiciones válidas, sin errores, y «Soltar» y la flecha se ven solo con algo en la mano${rotos.length ? ": " + rotos[0] : ""}`);
  ok(tomas >= Math.min(5, MONO / 400), `el mono sí tomó cosas (${tomas} veces; rotas al soltarlas en el aire: ${await ev(`${P}.E.rotas`)})`);
  ok(fin.cuadros > c01.cuadros + 5, "la página sigue dibujando");
  // tacto real, etapa 1: el mono no hizo aparecer ni desaparecer nada, y nada se movió sin la mano
  const inv = JSON.parse(await ev(`JSON.stringify({ t: ${P}.teletransportes(), ids: ${P}.M.estado().objetos.map((o) => o.id), mal: ${P}.revisar() })`));
  ok(inv.ids.join() === "capsula,tubo,pesa" && inv.mal.length === 0, `inventario conservado después del mono: ${inv.ids.join(", ")}${inv.mal.length ? " · " + inv.mal[0] : ""}`);
  ok(inv.t.length === 0, `cero teletransportes en los dos monos${inv.t.length ? ": " + JSON.stringify(inv.t[0]) : ""}`);

  console.log("== 8 · tacto real, etapa 1: lo soltado se queda donde cae; el peso sale de tacto.json");
  await reiniciar();
  ok((await ev(`${P}.revisar().length`)) === 0 && (await ev(`${P}.teletransportes().length`)) === 0, "«Empezar de nuevo» acomoda todo de golpe y no cuenta como teletransporte");
  await tomar("pesa"); await ev(`(${P}.M.llevar(-0.05, 0.14), true)`); await quieto();
  const antesP = await obj("pesa"); await ev(`(${P}.M.soltar(), true)`); await hasta(`${P}.M.estado().objetos.find((o) => o.id === "pesa").estado === "quieto"`, 4000); await A.w(1500);
  const cayo = await obj("pesa"), golpe = JSON.parse(await ev(`JSON.stringify(${P}.E.golpes)`)).at(-1);
  ok(cayo.estado === "quieto" && cayo.sobre === "mesa" && Math.abs(cayo.x - antesP.x) < 1e-6 && Math.abs(cayo.z - antesP.z) < 1e-6 && Math.abs(cayo.x - 0.15) > 0.1, `la pesa soltada en el aire cae derecho y se queda ahí (x ${cayo.x.toFixed(3)}, z ${cayo.z.toFixed(3)}), no regresa a su lugar`);
  ok(golpe?.[0] === "pesa" && Math.abs(golpe[1] - Math.sqrt(2 * 9.81 * antesP.y)) < 0.01, `la página supo con qué rapidez tocó: ${golpe?.[1]} m/s desde ${(antesP.y * 100).toFixed(1)} cm`);
  { const q = await pantalla("pesa"); console.log("DIAG antes", JSON.stringify(q), await ev(`JSON.stringify({ g: ${P}.M.gesto(), s: ${P}.M.sostiene(), c: ${P}.cam(), o: ${P}.M.estado().objetos.map((o) => [o.id, o.estado, +o.x.toFixed(3), +o.y.toFixed(3), +o.z.toFixed(3)]), en: (() => { const p = ${P}.M.pantalla("pesa"), o = ${P}.M.objetoEn(p.x, p.y), e = document.elementFromPoint(p.x, p.y); return [o && (o.id || String(o)), e && e.tagName + "." + e.className]; })() })`));
  await A.foto("diag8.png"); await ev(`(window.__ev = [], ["pointerdown","pointerup","pointercancel","touchcancel"].forEach((n) => addEventListener(n, (e) => __ev.push([n, Math.round(performance.now()), Math.round(e.clientX || 0), Math.round(e.clientY || 0), e.target.tagName]), true)), true)`);
  await toque(q); for (let i = 0; i < 12; i++) { console.log("DIAG", i, await ev(`JSON.stringify([${P}.M.sostiene(), ${P}.M.gesto(), ${P}.E.avisos.slice(-2), document.getElementById("pista").textContent])`)); await A.w(120); }
  console.log("DIAG ev", await ev("JSON.stringify(__ev)")); await A.foto("diag8b.png"); }
  ok((await est()).mano?.id === "pesa", "y se vuelve a tomar de donde quedó");
  // peso: en el mismo recorrido, la pesa de 1 kg va más atrás de la mano que el tubo de 25 g (se mide en el núcleo, sin depender de los cuadros de la página)
  const atras = async (id) => JSON.parse(await ev(`(() => { const N = ${P}.M.nucleo; ${P}.M.cancelar(); ${P}.reiniciar(); N.tomar("${id}"); for (let i = 0; i < 240; i++) N.paso(1 / 120); const o = N.objeto("${id}"), x0 = o.x; N.llevar(x0 - Math.sign(x0) * 0.1, o.z); for (let i = 0; i < 6; i++) N.paso(1 / 120); const r = Math.abs(o.x - x0); ${P}.M.cancelar(); ${P}.reiniciar(); return JSON.stringify(r); })()`));
  const aPesa = await atras("pesa"), aTubo = await atras("tubo");
  ok(aPesa < aTubo * 0.7 && aTubo > 0.04, `a los 50 ms de mover la mano 10 cm, el tubo ya avanzó ${(aTubo * 100).toFixed(1)} cm y la pesa ${(aPesa * 100).toFixed(1)} cm: pesa`);
  ok((await ev(`${P}.tacto.objetos.pesa.masa_g`)) === 1000 && (await ev(`${P}.revisar().length`)) === 0, "los pesos salen de tacto.json y la mesa queda limpia");
  // después del mono todo sigue sirviendo
  await reiniciar(); await tomar("capsula");
  ok((await est()).mano?.id === "capsula", "después del mono se puede seguir usando: tomar la cápsula funciona");
  const errs = await ev("JSON.stringify(window.__errores||[])"); ok(errs === "[]", `sin errores (${errs})`);
  const cons = A.consola.filter((l) => !/favicon/.test(l)); ok(cons.length === 0, `consola limpia${cons.length ? ": " + cons.slice(0, 3).join(" | ") : ""}`);
} finally { A.cerrar(); }
console.log(mal ? `FALLARON ${mal}` : "TODO BIEN");
process.exit(mal ? 1 : 0);
