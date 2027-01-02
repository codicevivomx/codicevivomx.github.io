// La luz de la parte que se ve no se pierde nunca: las 25 partes, con el dedo (girar, acercar y cambiar con las flechas), y Ponte a prueba (2 ene 2027). Con turno:
//   ANCHO=360|433|1920 · MIDE=1 (solo cuadros por segundo girando, con el procesador 6 veces más lento) · SIN_GPU=1 · FOTOS=carpeta · PARTES=2,7 (solo esas)
//   RAIZ=carpeta de interactivos de otra copia: el antes. Ahí no hay luz en 3D y se cuenta solo el contorno
import { mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const AQUI = dirname(fileURLToPath(import.meta.url)), ANCHO = +(process.env.ANCHO || 360), ALTO = /** @type {Record<number, number>} */ ({ 360: 740, 433: 872, 1920: 1080 })[ANCHO] || 872, PC = ANCHO >= 900, FOTOS = resolve(process.env.FOTOS || join(AQUI, "capturas-ojos")); mkdirSync(FOTOS, { recursive: true });
const DIFICILES = ["micro_cremallera", "micro_diafragma_palanca", "micro_interruptor", "micro_tornillo_macro", "micro_tornillo_micro"];
const A = await arrancar({ raiz: resolve(process.env.RAIZ || join(AQUI, "../../../interactivos")), salida: FOTOS, puerto: 8466, gpu: !process.env.SIN_GPU });
let mal = 0; const ok = (/** @type {any} */ b, /** @type {string} */ t, /** @type {any} */ d = "") => { if (!b) mal++; console.log(`${b ? "  ok " : "  MAL"} ${t}${d !== "" ? ` · ${JSON.stringify(d)}` : ""}`); };
const J = (/** @type {string} */ e) => A.evalua(`JSON.stringify(${e})`).then((/** @type {string} */ s) => JSON.parse(s ?? "null")), hasta = async (/** @type {string} */ e, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await A.evalua(`!!(${e})`)) return true; await A.w(50); } return false; };
const toca = async (/** @type {string} */ sel, k = 0) => { const q = await J(`(() => { const r = document.querySelectorAll(${JSON.stringify(sel)})[${k}].getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`); await A.toque(q[0], q[1], 30); };
const CONTORNO = "document.querySelector('.om-trazos > g:not([data-fuera]):has(.om-luz-azul)')", LLENO = `(() => { const V = window.__vigia; if (V?.sola > 20) return true; const g = ${CONTORNO}; return !!g && +getComputedStyle(g).opacity === 1; })()`;
// cada cuadro: cuántos píxeles cambió de verdad la luz en 3D y cuánto se ve el contorno
const VIGIA = `(() => {
  const H = __demo.ojos().H, O = __demo.ojos().O, c = document.createElement("canvas"), x = c.getContext("2d", { willReadFrequently: true }), L = document.querySelector("#lienzo canvas") || document.querySelector("canvas"); c.width = 180; c.height = Math.round(180 * L.height / L.width);
  const lee = () => { x.clearRect(0, 0, c.width, c.height); x.drawImage(L, 0, 0, c.width, c.height); return x.getImageData(0, 0, c.width, c.height).data; }, V = window.__vigia = { cuadros: 0, sin: 0, peor: 0, px: 0, fuera: 0, sola: 0, mide: false };
  let racha = 0, con = 0, puesta = null;
  const cuenta = (luz) => { const d = luz.dibuja; luz.dibuja = (t) => { const quieta = !t && __demo.ojos().vistaQuieta() && !__demo.viajando(); if (!V.mide && !quieta) { V.sola = 0; return d(t); } const a = lee(); d(t); const b = lee(); con = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 24) con++; V.sola = quieta && con >= 6 ? V.sola + 1 : 0; }; };
  // ¿algún punto de la parte cae en la pantalla? (la caja que la encierra puede asomarse sin que se vea nada)
  const asoma = () => H.mallasDe(H.parte()).some((o) => { const p = o.geometry.attributes.position, v = o.position.clone(); for (let i = 0; i < p.count; i += 3) { const q = __demo.pantallaDe(v.set(p.getX(i), p.getY(i), p.getZ(i)).applyMatrix4(o.matrixWorld).toArray()); if (q.x > 4 && q.y > 4 && q.x < innerWidth - 4 && q.y < innerHeight - 4) return true; } return false; });
  const ve = () => { requestAnimationFrame(ve); const l = H.luz?.(); if (l && l !== puesta) { puesta = l; cuenta(l); } if (!V.mide || !H.parte()) return; const g = ${CONTORNO}, o = g ? +getComputedStyle(g).opacity : 0; V.cuadros++; if (l?.fuera()) { V.fuera++; con = 0; return; } if (o < .9 && con < 6 && !asoma()) { V.fuera++; con = 0; return; } if (o < .9 && con < 6) { V.sin++; V.peor = Math.max(V.peor, ++racha); } else racha = 0; con = 0; };
  ve(); V.empieza = () => { Object.assign(V, { cuadros: 0, sin: 0, peor: 0, fuera: 0, mide: true }); racha = 0; con = 99; }; V.para = () => { V.mide = false; return { cuadros: V.cuadros, sin: V.sin, peor: V.peor, fuera: V.fuera }; }; return 1; })()`;
/** el dedo baja en un lugar vacío y gira; «foto» se toma a medio camino, con el dedo puesto */
async function gira(/** @type {number} */ dx, /** @type {number} */ dy, foto = "") {
  const x = PC ? ANCHO - 40 : dx > 0 ? 14 : ANCHO - 14, y = ALTO * 0.56, n = 10; if (PC) dx = -Math.abs(dx); await A.puntero("abajo", x, y);
  for (let k = 1; k <= n; k++) { await A.puntero("mover", x + dx * k / n, y + dy * k / n); await A.w(16); if (foto && k === 7) { await A.foto(`${ANCHO}-${foto}.png`); } }
  await A.puntero("arriba", x + dx, y + dy);
}
async function acerca(/** @type {number} */ cuanto) {
  if (PC) { for (let k = 0; k < 4; k++) { await A.cdp("Input.dispatchMouseEvent", { type: "mouseWheel", x: ANCHO - 60, y: ALTO * 0.5, deltaX: 0, deltaY: cuanto > 1 ? -120 : 120 }); await A.w(30); } return; }
  const y = ALTO * 0.56, m = ANCHO / 2, p = (/** @type {number} */ d) => [{ x: m - d / 2, y, id: 0 }, { x: m + d / 2, y, id: 1 }], d0 = cuanto > 1 ? 200 : 200 * 1.5;
  await A.cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: p(d0) }); for (let k = 1; k <= 8; k++) { await A.cdp("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: p(d0 * cuanto ** (k / 8)) }); await A.w(16); } await A.cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
}
/** quieta la vista, el relevo: la misma imagen con la luz en 3D, a la mitad y con el contorno */
async function relevo() {
  const saca = async (/** @type {number} */ o) => { await A.evalua(`(() => { const g = ${CONTORNO}; g.style.transition = "none"; g.style.opacity = "${o}"; __demo.cambio?.(); return 1; })()`); await A.w(70); return (await A.cdp("Page.captureScreenshot", { format: "png" })).result.data; };
  const f = [await saca(1), await saca(0), await saca(0.5)]; await A.evalua(`(() => { const g = ${CONTORNO}; g.style.opacity = ""; g.style.transition = ""; return 1; })()`);
  return A.evalua(`(async () => { const L = []; for (const s of ${JSON.stringify(f)}) { const i = new Image(); i.src = "data:image/png;base64," + s; await i.decode(); const c = document.createElement("canvas"); c.width = i.width >> 1; c.height = i.height >> 1; const x = c.getContext("2d"); x.drawImage(i, 0, 0, c.width, c.height); L.push(x.getImageData(0, 0, c.width, c.height).data); }
    return [1, 2].map((k) => { let n = 0, s = 0; for (let i = 0; i < L[0].length; i += 4) { const d = Math.max(...[0, 1, 2].map((j) => Math.abs(L[0][i + j] - L[k][i + j]))); if (d > 4) { n++; s += d; } } return n ? Math.round(s / n) : 0; }); })()`);
}
try {
  await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1&calidad=${process.env.CALIDAD || "alta"}`, { ancho: ANCHO, alto: ALTO, movil: !PC, dpr: PC ? 1 : 2, listo: "!!window.__demo?.ojos?.()?.P.activa" });
  await hasta("__demo.ojos().D.lista", 20000); await A.w(600); await A.evalua(VIGIA); console.log(`— ${ANCHO}×${ALTO}${process.env.RAIZ ? " · otra copia" : ""}`);
  const ir = async (/** @type {number} */ k) => { await A.evalua(`__demo.ojos().H.partes(${k})`); await hasta("!__demo.viajando()"); await hasta(LLENO, 4000); };
  if (process.env.MIDE) {
    await ir(3); await A.cdp("Emulation.setCPUThrottlingRate", { rate: 6 }); await A.w(500); const L = [];
    for (let v = 0; v < 5; v++) {
      await A.evalua("(() => { const T = window.__t = []; let a = 0; const f = (t) => { if (a) T.push(t - a); a = t; if (window.__t === T) requestAnimationFrame(f); }; requestAnimationFrame(f); return 1; })()");
      const x = PC ? ANCHO - 40 : 14, y = ALTO * 0.56, t0 = Date.now(); await A.puntero("abajo", x, y); while (Date.now() - t0 < 4000) { const s = (Date.now() - t0) / 1000; await A.puntero("mover", x + (PC ? -1 : 1) * 120 * Math.abs(Math.sin(s)), y); await A.w(12); } await A.puntero("arriba", x, y);
      const T = (await J("window.__t")).slice(3); await A.evalua("window.__t = null"); T.sort((/** @type {number} */ a, /** @type {number} */ b) => a - b); L.push({ cps: +(1000 * T.length / T.reduce((/** @type {number} */ a, /** @type {number} */ b) => a + b, 0)).toFixed(1), p95: Math.round(T[Math.floor(T.length * 0.95)]) }); await A.w(1500);
    }
    L.sort((a, b) => a.cps - b.cps); console.log(`  girando, procesador ×6: ${L[2].cps} cuadros por segundo (de ${L[0].cps} a ${L[4].cps}); el 95 % de los cuadros, en ${L[2].p95} ms o menos`);
  } else {
    const total = await A.evalua("__demo.recorrido().total"), cuales = process.env.PARTES ? process.env.PARTES.split(",").map(Number) : [...Array(total).keys()], perdida = /** @type {any[]} */ ([]), brinco = /** @type {any[]} */ ([]), nueva = /** @type {any[]} */ ([]), sale = /** @type {any[]} */ ([]); let cuadros = 0;
    await ir((cuales[0] + total - 1) % total);
    for (const k of cuales) {
      if (process.env.PARTES) await ir((k + total - 1) % total); await A.evalua("__vigia.empieza()");
      await toca(".om-conocer button", 2); await A.w(120); const n = await A.evalua("__demo.ojos().H.parte()"), difícil = DIFICILES.includes(n); if (difícil) await A.foto(`${ANCHO}-${n}-viaje.png`); await hasta("!__demo.viajando()"); const viaje = await J("__vigia.para()"); cuadros += viaje.cuadros; if (viaje.sin) nueva.push([n, viaje]);
      if (!(await hasta(LLENO, 4000))) perdida.push([n, "quieta, sin contorno"]); else if (difícil) { await A.w(300); await A.foto(`${ANCHO}-${n}-quieta.png`); };
      if (!process.env.RAIZ && (difícil || k % 4 === 0) && await A.evalua(`!!${CONTORNO}`)) { const d = await relevo(); if (Math.max(...d) > 20) brinco.push([n, d]); }
      for (const [que, f] of /** @type {[string, () => Promise<any>][]} */ ([["girar", () => gira(150, 40, difícil ? `${n}-girando` : "")], ["regresar", () => gira(-230, -60, difícil ? `${n}-girando-2` : "")], ["acercar", () => acerca(1.5)], ["alejar", () => acerca(1 / 1.5)]])) {
        await A.evalua("__vigia.empieza()"); await f(); await A.w(250); const v = await J("__vigia.para()"); cuadros += v.cuadros; if (v.sin) perdida.push([n, que, v]);
        if (v.fuera && await A.evalua("!!__demo.ojos().H.luz?.().fuera()")) { await A.w(350); const b = await A.evalua("(() => { const b = document.querySelector('.om-decide'); return b.textContent.includes('Ver todo') && +getComputedStyle(b.parentElement).opacity > .5; })()"); if (!b) sale.push([n, que, "sin botón"]); }
      }
      if (await A.evalua("!!__demo.ojos().H.luz?.().fuera()")) { await toca(".om-decide"); await hasta("!__demo.viajando()"); await A.w(300); }
      if (!(await hasta(LLENO, 6000))) perdida.push([n, "después de mover, sin contorno"]);
    }
    ok(!nueva.length, "al cambiar con las flechas, la nueva se ilumina desde que empieza el viaje", nueva.length ? { partes: nueva.length, nueva: nueva.slice(0, 6) } : ""); ok(!perdida.length, `${cuales.length} partes: girar, regresar, acercar y alejar sin perder la luz`, perdida.length ? { veces: perdida.length, perdida: perdida.slice(0, 8) } : { cuadros });
    if (!process.env.RAIZ) {
      ok(!brinco.length, "del 3D al contorno no hay brinco", brinco); ok(!sale.length, "si se sale de la pantalla, sale «Ver todo»", sale);
      for (const q of [0, 2, 21, 5]) { await ir(q); for (let i = 0; i < 6 && !(await A.evalua("__demo.ojos().H.luz().fuera()")); i++) { await acerca(1.6); await A.w(300); } if (await A.evalua("__demo.ojos().H.luz().fuera()")) break; } const f = await A.evalua("__demo.ojos().H.luz().fuera()"); await A.w(500); if (f) { await A.foto(`${ANCHO}-fuera.png`); ok((await A.evalua("document.querySelector('.om-decide').textContent")).includes("Ver todo"), "muy de cerca la parte se sale y hay con qué regresar"); await toca(".om-decide"); await A.w(300); ok(await hasta(LLENO, 5000) && await A.evalua("!document.querySelector('.om-conocer').hasAttribute('data-fuera')"), "«Ver todo» la regresa, con su luz y sus flechas"); } else console.log("  (ni de cerca se salió de la pantalla)");
      // Ponte a prueba
      await A.evalua("__demo.ojos().H.quita(); __demo.ojos().H.prueba()"); await hasta("!__demo.viajando()"); await A.w(500); const antes = [], luego = [];
      for (let i = 0; i < 5; i++) {
        if (await A.evalua(`__demo.ojos().H.luz().puesta() || !!${CONTORNO}`)) antes.push(i); await gira(90, 20); await A.w(300); if (await A.evalua(`__demo.ojos().H.luz().puesta() || !!${CONTORNO}`)) antes.push(i);
        await A.evalua("__vigia.empieza()"); await toca(".om-respuestas button", 0); await hasta("!__demo.viajando()"); await gira(120, 30, i === 1 ? "prueba-girando" : ""); await A.w(300); const v = await J("__vigia.para()"); if (v.sin) luego.push([i, v]); if (!(await hasta(LLENO, 5000))) luego.push([i, "sin contorno"]);
        await toca(".om-decide"); await A.w(900);
      }
      ok(!antes.length, "Ponte a prueba: antes de contestar no se ilumina nada", antes); ok(!luego.length, "y al enseñar la respuesta la luz se queda, también girando", luego);
    }
  }
  const e = A.consola.filter((/** @type {string} */ x) => /ERROR|error|THREE/.test(x)); ok(!e.length, "consola limpia", e.slice(0, 3));
} catch (err) { mal++; console.log("  MAL", err); } finally { A.cerrar(); }
console.log(mal ? `${mal} fallas` : "todo bien"); process.exit(mal ? 1 : 0);
