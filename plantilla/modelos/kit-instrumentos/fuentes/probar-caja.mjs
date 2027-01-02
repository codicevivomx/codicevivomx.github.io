// Elegir la laminilla desde su caja (Gato, 1 ene): tocar la caja abre la lista de Muestras; se elige otra, se toma, se pone y se ve por el ocular. Con todas las del cajón. Con turno:
//   CARRIL=A node turno.mjs "probar-caja" "ANCHO=433 node plantilla/modelos/kit-instrumentos/fuentes/probar-caja.mjs"
//   ANCHO=360|433|1920 · QUE=toque|muestras (sin él, todo) · GRUPO=1|2|3|4 (tres muestras cada uno, cerca de un minuto; los que hagan falta) · ZURDO=1 · CALIDAD=ligera|alta|deluxe · FUENTE=1 (sin armar) · FOTOS=carpeta
import { mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const AQUI = dirname(fileURLToPath(import.meta.url)), ANCHO = +(process.env.ANCHO || 433), ALTO = { 360: 740, 433: 872, 1920: 1080 }[ANCHO] || 872, PC = ANCHO >= 900, QUE = process.env.QUE || "", FOTOS = resolve(process.env.FOTOS || join(AQUI, "capturas-caja")); mkdirSync(FOTOS, { recursive: true });
const A = await arrancar({ raiz: resolve(process.env.RAIZ || join(AQUI, "../../../interactivos")), salida: FOTOS, puerto: 8465, gpu: !process.env.SIN_GPU });
let mal = 0, van = 0; const ok = (b, t, d = "") => { van++; if (!b) mal++; console.log(`${b ? "  ok " : "  MAL"} ${t}${d !== "" ? ` · ${typeof d === "string" ? d : JSON.stringify(d)}` : ""}`); return b; };
const J = (e) => A.evalua(`JSON.stringify(${e})`).then((s) => JSON.parse(s ?? "null")), foto = async (n) => { await A.w(150); await A.foto(`caja-${ANCHO}-${n}.png`); };
const hasta = async (e, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await A.evalua(`!!(${e})`)) return true; await A.w(50); } return false; }, llega = () => hasta("!__demo.viajando() && __demo.modo() !== 'viaje' && !__demo.objetos().regresa()", 9000);
const ABIERTA = "document.querySelector('dialog[open].om-hoja') && document.querySelector('dialog[open] .om-rejilla')", CERRADA = "!document.querySelector('dialog[open]')", luz = (que) => hasta(`document.querySelector('.om-trazos > g:not([data-fuera])[data-senal="${que}"]')`, 4000);
const rejilla = async (sel) => { await A.w(450); return J(`(() => { const b = document.querySelector(${JSON.stringify(sel)}); if (!b) return null; b.scrollIntoView({ block: "center" }); const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`); };
// lo que es de la caja y de nadie más, punto por punto: el cuadro más grande que cabe y su centro
const zona = () => J(`(() => { const D = __demo, l = D.tres().renderer.domElement, p = 4, W = Math.floor(innerWidth / p), H = Math.floor(innerHeight / p), T = []; let m = 0, c = null, n = 0; const t = D.pantallaDe([0.12, 0.012, 0.17]);
  for (let y = 0; y < H; y++) { T.push(new Array(W).fill(0)); for (let x = 0; x < W; x++) { const X = x * p + 2, Y = y * p + 2; if (Math.hypot(X - t.x, Y - t.y) > 300 || document.elementFromPoint(X, Y) !== l || !D.enCajaLam(X, Y)) continue; n++; const v = T[y][x] = 1 + Math.min(x && y ? T[y - 1][x - 1] : 0, y ? T[y - 1][x] : 0, x ? T[y][x - 1] : 0); if (v > m) { m = v; c = [X - (v - 1) * p / 2, Y - (v - 1) * p / 2]; } } }
  let lam = 0; for (let y = 2; y < innerHeight; y += p) for (let x = 2; x < innerWidth; x += p) if (Math.hypot(x - t.x, y - t.y) < 300 && D.controlEn(x, y) === "laminilla") lam++;
  return { lado: m * p, centro: c, area: n * p * p, laminilla: lam * p * p }; })()`);
const abre = async (t) => { const z = await zona(); if (!z.centro) return ok(false, `${t}: la caja se puede tocar`, z); await A.toque(...z.centro, 700); return ok(await hasta(ABIERTA, 2500), `${t}: tocar la caja abre la lista`); };
const elige = async (id) => { const k = await A.evalua(`__demo.ojos().H.muestras().lista.findIndex((x) => x.clave === ${JSON.stringify(id)})`), c = await rejilla(`dialog[open] .om-rejilla > :nth-child(${k + 1})`); await A.toque(...c, 60); };
const MIRAR = "document.querySelector('.om-decide.principal')?.textContent.trim() === 'Mirar por el ocular'";
const lam = () => J("(() => { const o = __demo.objetos().llevado(); return o && __demo.pantallaDe([o.x, o.y, o.z]); })()"), meta = () => J("__demo.pantallaDe(__demo.metaLaminilla())");
/** dónde se toma la laminilla en la caja */
const orilla = () => J(`(() => { const D = __demo, P = []; for (let y = 40; y < innerHeight; y += 4) for (let x = 4; x < innerWidth; x += 4) if (D.controlEn(x, y) === "laminilla" && document.elementFromPoint(x, y) === D.tres().renderer.domElement) P.push([x, y]); if (!P.length) return null; const m = P.reduce((a, p) => [a[0] + p[0] / P.length, a[1] + p[1] / P.length], [0, 0]); return P.sort((a, b) => Math.hypot(a[0] - m[0], a[1] - m[1]) - Math.hypot(b[0] - m[0], b[1] - m[1]))[0]; })()`);
/** la toma con el dedo, la lleva y la deja con «Soltar» */
async function pone() {
  const c = await orilla(); if (!c) return false; await A.puntero("abajo", ...c); await A.w(60);
  for (let k = 0; k < 60; k++) { const a = await lam(), b = await meta(); if (a) { const dx = b.x - a.x, dy = b.y - a.y; if (k > 20 && Math.hypot(dx, dy) < 4) break; const v = PC ? 14 : 9; c[0] += Math.max(-v, Math.min(v, dx * 0.4)); c[1] += Math.max(-v, Math.min(v, dy * 0.4)); } else { c[0] -= 5; c[1] -= 5; } await A.puntero("mover", ...c); await A.w(40); }
  await A.puntero("arriba", ...c); if (!(await hasta("__demo.ojos().O.enCerca() === 'platina'", 4000))) return false; await A.w(900);
  await A.evalua("[...document.querySelectorAll('.om-decide')].find((b) => b.textContent.trim() === 'Soltar')?.click()"); return hasta("__demo.E.laminilla", 6000);
}
// cuadro por cuadro: dónde va la laminilla y cuándo cambia de muestra
const graba = () => A.evalua("(() => { const D = __demo, l = D.tres().partes.micro_laminilla, v = l.position.clone(), R = window.__viaje = [], t0 = performance.now(); (function f() { l.getWorldPosition(v); R.push([Math.round(performance.now() - t0), ...v.toArray().map((x) => +(x * 1000).toFixed(1)), D.E.muestra, D.E.lamEn, +D.E.pinza.toFixed(2)]); if (performance.now() - t0 < 1900) requestAnimationFrame(f); })(); return 1; })()");
const viaje = async () => { await hasta("__viaje.length && __viaje.at(-1)[0] > 1850", 3500); return J(`(() => { const R = __viaje, k = R.findIndex((r, i) => i && r[4] !== R[i - 1][4]), fin = R.at(-1), ll = R.findIndex((r) => Math.hypot(r[1] - fin[1], r[2] - fin[2], r[3] - fin[3]) < 1); let s = 0, en = 0; for (let i = 1; i < R.length; i++) { const d = Math.hypot(R[i][1] - R[i - 1][1], R[i][2] - R[i - 1][2], R[i][3] - R[i - 1][3]); if (d > s) { s = d; en = R[i][0]; } } const p = R[Math.max(k, 0)]; return { cambia_ms: p[0], falta_mm: Math.round(Math.hypot(p[1] - fin[1], p[2] - fin[2], p[3] - fin[3])), llega_ms: R[ll][0], mayor_paso_mm: +s.toFixed(1), en_ms: en, cuadros: R.length }; })()`); };
const abrePagina = async (mas = "") => { await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1&calidad=${process.env.CALIDAD || "alta"}${process.env.ZURDO ? "&zurdo=1" : ""}${process.env.FUENTE ? "&fuente" : ""}${mas}`, { ancho: ANCHO, alto: ALTO, movil: !PC, dpr: PC ? 1 : 2, listo: "!!window.__demo?.ojos?.()?.P.activa" }); await hasta("__demo.ojos().D.lista", 15000); await A.w(600); };
try {
  await abrePagina(); console.log(`— ${ANCHO}×${ALTO}${process.env.ZURDO ? " zurdo" : ""}`);
  if (QUE !== "muestras") {
    // en la primera práctica: la caja abre la lista, y al cerrarla sigue pidiendo la de cebolla
    await A.evalua("(__demo.E.luz = true, __demo.cambio(), __demo.ojos().irAPaso(2), 1)"); await llega(); await A.w(500);
    const z = await zona(); ok(z.lado >= 44, "en la práctica, la caja tiene 44 px o más para el dedo", z); ok(z.laminilla >= 44 * 20, "y la laminilla conserva su toque", z.laminilla);
    if (await abre("práctica")) { ok(await A.evalua("document.querySelector('dialog[open] h2').textContent") === "Muestras" && await A.evalua("document.querySelectorAll('dialog[open] .om-muestra img').length === __demo.ojos().H.muestras().lista.length"), "es la lista de siempre, con una miniatura por muestra"); await foto("lista"); await A.toque(...(await rejilla("dialog[open] .om-cierra")), 700); }
    ok(await hasta(CERRADA, 2000) && await A.evalua("(() => { const o = __demo.ojos(); return o.paso() === 'laminilla' && !o.P.explora && __demo.E.muestra === 'cebolla' && o.toca().id === 'laminilla'; })()"), "al cerrarla, la práctica sigue y pide la de cebolla", await A.evalua("__demo.ojos().paso()"));
    ok(await luz("laminilla"), "y la laminilla sigue señalada, aunque todavía se lea qué es la caja");
    if (await abre("práctica, la misma")) { await elige("cebolla"); ok(await hasta(CERRADA, 2000) && await A.evalua("__demo.ojos().paso() === 'laminilla' && __demo.E.lamEn === 'caja'"), "elegir la que ya está: se cierra y nada se mueve"); }
    await A.w(600); { const c = await orilla(); await A.toque(...c, 500); ok(await A.evalua("__demo.objetos().M.sostiene() === 'laminilla'") && await A.evalua(CERRADA), "tocar la laminilla la toma y no abre la lista"); }
    // con una en la mano
    { await llega(); const c = (await zona()).centro; if (c) await A.toque(...c, 700); console.log("  ver  con una en la mano, tocar la caja:", JSON.stringify({ toca: c, abre: !!(await A.evalua(`!!(${ABIERTA})`)), mano: await A.evalua("__demo.objetos().M.sostiene()") })); if (await A.evalua(`!!(${ABIERTA})`)) { await graba(); await elige("hoja"); ok(await hasta("__demo.E.muestra === 'hoja' && __demo.E.lamEn === 'caja'", 4000), "con una en la mano: regresa a su caja y sale la otra", await viaje()); } else await A.evalua("(__demo.objetos().soltar(false), 1)"); await llega(); }
    // teclado
    await A.evalua("(__demo.ojos().modo('libre'), document.querySelector('button[aria-label=\"Caja de laminillas\"]').focus(), 1)"); await llega(); ok(await luz("micro_caja_laminillas"), "con teclado, al llegar a la caja se ilumina"); await A.evalua("document.activeElement.click()"); ok(await hasta(ABIERTA, 2000), "y Enter la abre"); await A.w(500); await A.evalua("(document.querySelector('dialog[open]').close(), 1)"); await hasta(CERRADA);
    await abrePagina("&botones=1"); await A.evalua("(__demo.E.luz = true, __demo.cambio(), __demo.ojos().irAPaso(2), 1)"); await llega(); await A.w(700);
    for (const m of ["pasos", "libre"]) { if (m === "libre") { await A.evalua("(__demo.ojos().modo('libre'), 1)"); await llega(); await A.w(700); } ok(await hasta("(() => { const b = document.querySelector('.om-otro'); return b && !b.hidden && b.textContent === 'Ver otra muestra'; })()", 3000), `con «Mover con botones», ${m}: sale «Ver otra muestra»`); await foto(`botones-${m}`); const r = await rejilla(".om-otro"); await A.toque(...r, 700); ok(await hasta(ABIERTA, 2000), "y abre la lista"); await A.evalua("(document.querySelector('dialog[open]')?.close(), 1)"); await hasta(CERRADA); }
    await abrePagina();
  }
  // cualquier parte de la caja que no sea una laminilla abre la lista, no solo su mejor punto (2 ene); y arrastrar desde su frente la toma
  if (QUE !== "muestras") {
    await abrePagina(); await A.evalua("(__demo.E.luz = true, __demo.cambio(), __demo.ojos().modo('libre'), 1)"); const salio = [];
    for (let n = 0; n < 7; n++) { await llega(); await A.w(500); const P = await J("(() => { const l = __demo.tres().renderer.domElement, P = []; for (let y = 300; y < innerHeight; y += 7) for (let x = 100; x < innerWidth - 2; x += 7) if (document.elementFromPoint(x, y) === l && __demo.enCajaLam(x, y)) P.push([x, y]); return P; })()"), c = P[Math.floor((n + 0.5) * P.length / 7)]; await A.toque(...c, 300); const si = await hasta(ABIERTA, 1800); salio.push([...c, si]); await A.evalua("(document.querySelector('dialog[open]')?.close(), __demo.objetos().soltar(false), 1)"); await hasta(CERRADA); }
    ok(salio.every((s) => s[2]), "tocar cualquier parte de la caja abre la lista", salio); await abrePagina();
  }
  // explorar: la caja se nota; y con cada muestra, de la caja al ocular
  await A.evalua("(__demo.E.luz = true, __demo.cambio(), __demo.ojos().modo('libre'), 1)"); await llega(); ok(await luz("micro_caja_laminillas"), "al explorar, la caja se ilumina"); await A.w(500); await foto("explorar"); { const z = await zona(); ok(z.lado >= 44, "al explorar, la caja tiene 44 px o más", z); }
  if (QUE !== "toque") {
    const todas = await J("__demo.ojos().H.muestras().lista.map((x) => x.clave)"); const orden = [...todas.slice(1), todas[0]], g = +(process.env.GRUPO || 0); for (const id of g ? orden.slice(3 * g - 3, 3 * g) : orden) {
      if (!(await abre(id))) continue; await graba(); await elige(id); ok(await hasta(CERRADA, 2000), `${id}: la lista se cierra`); const v = await viaje();
      ok(await hasta(`__demo.E.muestra === ${JSON.stringify(id)} && __demo.E.lamEn === 'caja' && !__demo.E.laminilla`, 4000), `${id}: está en la caja`, v); await llega(); ok(await luz("laminilla"), `${id}: señalada con la luz`); ok(await A.evalua("document.querySelector('.om-velo').hasAttribute('data-fuera')"), `${id}: sin velo blanco, porque no hay frase`); if (id === "mejilla" || id === "sangre") { await A.w(400); await foto(`senalada-${id}`); }
      if (!ok(await pone(), `${id}: se toma y se pone`, await J("({ en: __demo.E.lamEn, mano: __demo.objetos().M.sostiene() })"))) continue;
      await A.evalua("(() => { const E = __demo.E; E.rev = E.revVis = 0; E.platina = -0.0001; E.micro = 0.0001; __demo.cambio(); return 1; })()"); await hasta(`!__demo.cambiando() && ${MIRAR}`, 5000); await llega(); await A.w(500); await A.toque(...(await rejilla(".om-decide.principal")), 300); ok(await hasta("__demo.modo() === 'ocular'", 8000) && await hasta("[...document.querySelectorAll('.om-decide')].some((b) => b.textContent === 'Guardar lo que veo')", 6000) && await A.evalua("__demo.E.muestra") === id, `${id}: se ve nítida por el ocular`); await A.w(900); await foto(`ocular-${id}`);
      await A.evalua("(__demo.cerrarOcular(), 1)"); await hasta("__demo.modo() === 'normal'", 7000); await llega(); await A.w(500);
    }
  }
  ok((await J("window.__errores || []")).length === 0, "sin errores en la página", await J("window.__errores || []"));
} catch (err) { mal++; console.log("  MAL se cortó:", err.message); }
console.log(`${van} revisadas · ${mal ? `${mal} MAL` : "TODO BIEN"}`); A.cerrar(); process.exit(mal ? 1 : 0);
