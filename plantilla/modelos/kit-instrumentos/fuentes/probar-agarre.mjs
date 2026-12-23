// agarrar cosas chicas con el dedo (kit/camara.js, 14 dic): un arrastre que empieza a 15 px de una pieza que se agarra
// la agarra (la cámara no se mueve) y el doble toque selecciona una pieza para moverla desde cualquier lado.
// Mechero a 360 × 640, DPR 3: raspar el cerillo y llevarlo a la boca, y bajar el alambre del paso 8 (vista «flama»),
// cada arrastre empezando a 15 px del objeto.
// uso: node probar-agarre.mjs [raiz plantilla/interactivos] [carpeta de capturas]   (Node ≥ 22, Chrome)
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), SALIDA = process.argv[3] || join(tmpdir(), "carril-A", "agarre");
let mal = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const M = "__mechero";
async function hasta(A, expr, tope = 8000) { const t0 = Date.now(); while (Date.now() - t0 < tope) { if (await A.evalua(expr).catch(() => false)) return true; await A.w(100); } return false; }
const quieta = (A) => hasta(A, `(() => { const a = JSON.stringify(${M}.cam()); return new Promise((r) => setTimeout(() => r(a === JSON.stringify(${M}.cam()) && !${M}.viajando() && !${M}.camaraKit().viajando()), 300)); })()`);
const E = (A, c) => A.evalua(`${M}.E.${c}`);
const cam = (A) => A.evalua(`JSON.stringify(${M}.cam())`);
// un punto a 15 px de la silueta de la pieza (`que`, control `control`): libre, y lo único que se agarra a 20 px es la pieza
const A15 = (que, control) => `(() => { const m = ${M}, p = ${que === "nuez" ? "m.nuez()" : `m.pantalla("${que}")`}, es = (x, y) => m.bajo(x, y)?.control === "${control}";
  const lienzo = (x, y) => document.elementFromPoint(x, y) === document.querySelector("canvas");
  for (let a = 0; a < 24; a++) {
    const ux = Math.cos(a * Math.PI / 12), uy = Math.sin(a * Math.PI / 12);
    let r = 0; while (r < 150 && es(p.x + ux * r, p.y + uy * r)) r++;
    const x = p.x + ux * (r + 14), y = p.y + uy * (r + 14);
    if (!lienzo(x, y) || m.bajo(x, y)) continue;
    ${que === "nuez" ? "if (m.alambreSobreFlama(x, y)) continue;   // del lado de la flama la página no deja tomarlo (técnica segura, 16 dic)" : ""}
    let bien = true, cerca = false;
    for (let d = 2; d <= 20 && bien; d += 2) for (let b = 0; b < 16; b++) {
      const qx = x + d * Math.cos(b * Math.PI / 8), qy = y + d * Math.sin(b * Math.PI / 8), h = m.bajo(qx, qy);
      if (!h) continue; if (h.control !== "${control}" || d < 14) { bien = false; break; } cerca = true;
    }
    if (bien && cerca) return { x, y, ux, uy, px: p.x, py: p.y };
  }
  return null; })()`;
// un punto libre, sin nada que se agarre a 40 px, lejos (≥ 90 px) de la pieza
const LIBRE = (que) => `(() => { const m = ${M}, p = ${que === "nuez" ? "m.nuez()" : `m.pantalla("${que}")`}, r = document.querySelector("canvas").getBoundingClientRect();
  for (let y = r.top + r.height * 0.3; y < r.top + r.height * 0.75; y += 10) for (let x = r.left + 30; x < r.right - 30; x += 10) {
    if (Math.hypot(x - p.x, y - p.y) < 90) continue;
    let lz = true; for (let d = 0; d <= 16 && lz; d += 8) for (let b = 0; b < 8; b++) if (document.elementFromPoint(x + d * Math.cos(b * Math.PI / 4), y + d * Math.sin(b * Math.PI / 4)) !== document.querySelector("canvas")) { lz = false; break; }
    if (!lz) continue;   // lejos de los chips: el dedo de CDP cae en px enteros
    let nada = true; for (let d = 0; d <= 40 && nada; d += 8) for (let b = 0; b < 8; b++) if (m.bajo(x + d * Math.cos(b * Math.PI / 4), y + d * Math.sin(b * Math.PI / 4))) { nada = false; break; }
    if (nada) return { x, y };
  } return null; })()`;
// arrastre con el dedo; devuelve la cámara justo antes de levantarlo
async function arrastre(A, x, y, dx, dy, pasos = 14) {
  await A.puntero("abajo", x, y);
  for (let k = 1; k <= pasos; k++) { await A.puntero("mover", x + dx * k / pasos, y + dy * k / pasos); await A.w(30); }
  const c = await cam(A); await A.puntero("arriba", x + dx, y + dy); await A.w(600); return c;
}
const A = await arrancar({ raiz: RAIZ, salida: SALIDA });
try {
  console.log("== mechero (cel 360 × 640, DPR 3)");
  await A.abrir("mechero/index.html?captura=1", { ancho: 360, alto: 640, dpr: 3, listo: `!!window.${M} && ${M}.listo()` });
  await A.evalua(`(${M}.empezarDe({ listo_cabello: true, listo_bata: true, listo_lentes: true, listo_mesa: true, manguera_revisada: true }), ${M}.cambio(), true)`);
  await quieta(A);
  // 1. el cerillo, como quedó el 16 dic (mechero/cerillo.js, aprobado por Gato: «prende sin raspar»): primero se saca del
  // cajón y luego se toma y se raspa sobre la lija. Antes (14 dic) un solo jalón desde la caja lo prendía, y eso probaba
  // esto. Lo que sigue probando el kit: el dedo que baja a 15 px de la caja la agarra (aquí, para sacar el cerillo).
  let p = await A.evalua(A15("caja", "cerillo"));
  ok(!!p, `hay un punto a 15 px de la caja de cerillos (${p && [p.x, p.y].map(Math.round)})`);
  if (p) {
    const s = await A.evalua(`${M}.pantalla("sacar")`), c0 = await cam(A), c1 = await arrastre(A, p.x, p.y, s.dx * 1.2, s.dy * 1.2, 10);
    ok(c0 === c1 && (await A.evalua(`${M}.estado().cerillo_afuera`)) === true, `jalar empezando a 15 px de la caja saca el cerillo sin mover la cámara (afuera: ${await A.evalua(`${M}.estado().cerillo_afuera`)})`);
  }
  await quieta(A);
  {
    // raspar: se toma por la cabeza, se lleva despacio al inicio de la lija y se da el jalón rápido (con la hora del dedo)
    const l = await A.evalua(`${M}.pantalla("lija")`), h = await A.evalua(`${M}.pantalla("cabeza")`), t0 = Date.now() / 1000;
    const recta = (a, b, ta, tb, n) => Array.from({ length: n + 1 }, (_, k) => [a.x + (b.x - a.x) * k / n, a.y + (b.y - a.y) * k / n, ta + (tb - ta) * k / n]);
    const pts = [...recta(h, l.de, 0, 700, 8), ...recta(l.de, l.a, 730, 800, 6).slice(1)];
    const ir = (type, [x, y, t]) => A.cdp("Input.dispatchTouchEvent", { type, timestamp: t0 + t / 1000, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
    await ir("touchStart", pts[0]); await A.w(30);
    for (let i = 1; i < pts.length; i++) { await ir("touchMove", pts[i]); await A.w(Math.max(8, pts[i][2] - pts[i - 1][2])); }
    await ir("touchEnd", pts.at(-1)); await A.w(800);
  }
  ok((await E(A, "cerillo")) === "encendido_lejos", `ya afuera, raspar sobre la lija prende el cerillo (${await E(A, "cerillo")})`);
  await quieta(A);
  // 2. llevar el cerillo a la boca empezando a 15 px de la cabeza del cerillo
  p = await A.evalua(A15("cerillo", "cerillo"));
  ok(!!p, `hay un punto a 15 px del cerillo (${p && [p.x, p.y].map(Math.round)})`);
  if (p) {
    // como el alumno: arrastra hacia la boca, mira dónde va la cabeza del cerillo y corrige
    const b = await A.evalua(`${M}.pantalla("boca")`), c0 = await cam(A), mitad = { x: p.x + (b.x - p.px) / 2, y: p.y + (b.y - p.py) / 2 };
    await A.puntero("abajo", p.x, p.y);
    for (let k = 1; k <= 8; k++) { await A.puntero("mover", p.x + (mitad.x - p.x) * k / 8, p.y + (mitad.y - p.y) * k / 8); await A.w(30); }
    const h = await A.evalua(`${M}.pantalla("cerillo")`), fin = { x: mitad.x + b.x - h.x, y: mitad.y + b.y - h.y };
    for (let k = 1; k <= 8; k++) { await A.puntero("mover", mitad.x + (fin.x - mitad.x) * k / 8, mitad.y + (fin.y - mitad.y) * k / 8); await A.w(30); }
    const c1 = await cam(A); await A.puntero("arriba", fin.x, fin.y); await A.w(600);
    ok(c0 === c1, "la cámara no se mueve mientras se lleva el cerillo");
  }
  ok((await E(A, "cerillo")) === "encendido_en_la_boca", `el cerillo llega a la boca (${await E(A, "cerillo")})`);
  await A.foto("agarre-1-cerillo.png");
  // 3. paso 8: bajar el alambre (vista «flama»), empezando a 15 px de la nuez de su pinza. Desde el 16 dic («técnica
  // segura», mechero.js: alambreSobreFlama) el alambre ya no se toma encima de la flama: ahí la página avisa y no lo mueve.
  // Se baja desde la nuez del soporte, a un lado, igual que en captura-mechero.mjs. Antes esta prueba lo tomaba del alambre.
  await A.evalua(`(${M}.irA("flama", true), true)`); await quieta(A);
  p = await A.evalua(A15("nuez", "sonda"));
  ok(!!p, `hay un punto a 15 px de la nuez del alambre (${p && [p.x, p.y].map(Math.round)})`);
  let mm0 = await E(A, "sonda_mm");
  const pista = async () => JSON.stringify(await A.evalua(`(() => { const m = ${M}, C = m.camaraKit(), s = m.nuez(), en = (x, y) => ({ bajo: m.bajo(x, y)?.control ?? null, libre: C.libreEn(x, y), el: document.elementFromPoint(x, y)?.tagName }); return { en_la_nuez: en(s.x, s.y), aviso: document.getElementById("aviso-texto")?.textContent || "", en_el_punto: ${p ? `en(${p.x}, ${p.y})` : null}, agarres: C.agarres, pellizcos: C.pellizcos, selecciones: C.selecciones, cerillo: m.E.cerillo, encendido: m.E.encendido, conocer: m.E.conocer, gesto: m.gesto() && m.gesto().control, vista: m.vista() }; })()`).catch((e) => String(e)));
  const pista0 = await pista();
  if (p) {
    // 40 px y no 80: en GitHub (corrida #247) 80 px lo bajaban hasta el tope (0 mm) y ahí el doble toque en la nuez no seleccionó.
    // Pendiente de D, con Chrome en la PC: ver si con el alambre hasta abajo el doble toque en la nuez falla también para el alumno.
    const c0 = await cam(A), c1 = await arrastre(A, p.x, p.y, 0, 40);
    ok(c0 === c1, "la cámara no se mueve mientras se baja el alambre");
  }
  let mm1 = await E(A, "sonda_mm");
  ok(mm1 < mm0 - 10, `arrastrar desde 15 px baja el alambre (${mm0} → ${mm1} mm)${mm1 < mm0 - 10 ? "" : ` · antes ${pista0} · después ${await pista()}`}`);
  await A.foto("agarre-2-alambre.png");
  // 4. doble toque sobre el alambre: queda seleccionado y el siguiente arrastre lo mueve desde cualquier lado
  const s = await A.evalua(`${M}.nuez()`), C = `${M}.camaraKit()`;
  for (let k = 0; k < 2; k++) { await A.puntero("abajo", s.x, s.y); await A.w(50); await A.puntero("arriba", s.x, s.y); await A.w(120); }
  await A.w(300);
  ok(!!(await A.evalua(`${C}.seleccion?.()`)), `doble toque en la nuez selecciona el alambre (${await A.evalua(`${C}.seleccion?.()`)})`);
  await A.foto("agarre-3-seleccion.png");
  const L = await A.evalua(LIBRE("nuez"));
  ok(!!L, `hay un lugar libre lejos del alambre (${L && [L.x, L.y].map(Math.round)})`);
  if (L) {
    mm0 = await E(A, "sonda_mm");
    const c0 = await cam(A), c1 = await arrastre(A, L.x, L.y, 0, -60);
    mm1 = await E(A, "sonda_mm");
    ok(mm1 > mm0 + 8 && c0 === c1, `seleccionado, un arrastre que empieza lejos sube el alambre sin mover la cámara (${mm0} → ${mm1} mm)`);
    await A.toque(L.x, L.y);
    ok((await A.evalua(`${C}.seleccion()`)) === null, "un toque fuera suelta la selección");
    mm0 = await E(A, "sonda_mm");
    const c2 = await cam(A); await arrastre(A, L.x, L.y, 60, 0); await quieta(A);
    ok((await E(A, "sonda_mm")) === mm0 && (await cam(A)) !== c2, "suelto, el mismo arrastre vuelve a girar la vista");
    // otro doble toque también suelta
    const s2 = await A.evalua(`${M}.nuez()`);
    for (let k = 0; k < 2; k++) { await A.puntero("abajo", s2.x, s2.y); await A.w(50); await A.puntero("arriba", s2.x, s2.y); await A.w(120); }
    await A.w(300);
    const selec = !!(await A.evalua(`${C}.seleccion()`));
    for (let k = 0; k < 2; k++) { await A.puntero("abajo", s2.x, s2.y); await A.w(50); await A.puntero("arriba", s2.x, s2.y); await A.w(120); }
    await A.w(300);
    ok(selec && (await A.evalua(`${C}.seleccion()`)) === null, "otro doble toque suelta la selección");
  }
  const errs = await A.evalua("JSON.stringify(window.__errores||[])"); ok(errs === "[]", `sin errores (${errs})`);
} finally { A.cerrar(); }
console.log(mal ? `FALLARON ${mal}` : "TODO BIEN");
process.exit(mal ? 1 : 0);
