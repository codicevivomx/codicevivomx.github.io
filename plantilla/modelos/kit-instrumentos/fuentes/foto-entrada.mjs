// foto-entrada.mjs — la portada B y la imagen de carga del microscopio (microscopio-demo/entrada.js). Con turno:
//   node foto-entrada.mjs fotos [carpeta]     toma las cuatro: ocular-cel, ocular-pc, de-pie-cel y de-pie-pc (deluxe, luz apagada). Sin carpeta, las deja en la pieza
//   node foto-entrada.mjs prueba [carpeta]    toca «Entrar» de verdad a ANCHOS=360,433,1280,1920 y falla si la foto y el 3D no caen en el mismo lugar, si se pide una foto
//                                             que no toca, si algo de la portada no cabe o si entre la foto y la mesa se ve un cuadro vacío. Las capturas del cambio quedan en la carpeta
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const INTER = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), PIEZA = join(INTER, "microscopio-demo"), [QUE, CARPETA] = process.argv.slice(2), tmp = resolve(CARPETA || join(tmpdir(), "foto-entrada"));
if (!/^(fotos|prueba)$/.test(QUE || "")) { console.error("uso: node foto-entrada.mjs fotos|prueba [carpeta]"); process.exit(1); }
mkdirSync(tmp, { recursive: true });
const A = await arrancar({ raiz: INTER, salida: tmp, puerto: 8644, gpu: !process.env.SIN_GPU }); let mal = 0;
const ok = (/** @type {any} */ b, /** @type {string} */ t, /** @type {any} */ d = "") => { if (!b) mal++; console.log(`${b ? "  ok " : "  MAL"} ${t}${d === "" ? "" : ` · ${typeof d === "string" ? d : JSON.stringify(d)}`}`); };
const hasta = async (/** @type {string} */ e, ms = 25000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await A.evalua(`!!(${e})`).catch(() => false)) return true; await A.w(60); } return false; };
const toma = async (/** @type {string} */ n) => { const r = await A.cdp("Page.captureScreenshot", { format: "png" }), f = join(tmp, n); (await import("node:fs")).writeFileSync(f, Buffer.from(r.result.data, "base64")); return f; };
const SOLO = "(() => { let s = document.getElementById('solo'); if (!s) { s = document.createElement('style'); s.id = 'solo'; s.textContent = '#app > :not(#escena, #foto-entrada), html.con-ojos #portada, .cargando, #escena > :not(#lienzo, #mesa) { display: none !important; }'; document.head.append(s); } return 1; })()";
const POSE = `import("./entrada.js").then((m) => { __demo.ojos().O.poner(m.cuadroPortada()); __demo.cambio(); return 1; })`;      // la misma pose que usa la pieza
const LISTO = (/** @type {string} */ q) => `window.__demo?.ojos?.()?.P.activa && !document.getElementById("foto-entrada") && __tlahcuilo.nivel === "${q}" && !__tlahcuilo.cambiando`;
/** la imagen en grises, a `w` de ancho */
const gris = (/** @type {string} */ f, /** @type {number} */ w, /** @type {number} */ h) => execFileSync("ffmpeg", ["-loglevel", "error", "-i", f, "-vf", `scale=${w}:${h}:flags=area,format=gray`, "-f", "rawvideo", "-"], { maxBuffer: 1 << 28 });
/** cuánto hay que correr b para que caiga sobre a (px) y cuánto se distinguen ya encimadas (0 a 255) */
function encima(/** @type {Buffer} */ a, /** @type {Buffer} */ b, /** @type {number} */ w, /** @type {number} */ h, R = 8) {
  const dif = (/** @type {number} */ dx, /** @type {number} */ dy, paso = 3) => { let s = 0, n = 0; for (let y = R; y < h - R; y += paso) for (let x = R; x < w - R; x += paso) { s += Math.abs(a[y * w + x] - b[(y + dy) * w + x + dx]); n++; } return s / n; };
  let m = { dx: 0, dy: 0, d: dif(0, 0) }; for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) { const d = dif(dx, dy); if (d < m.d - 1e-9) m = { dx, dy, d }; } return { dx: m.dx, dy: m.dy, dif: +m.d.toFixed(2) };
}
if (QUE === "fotos") {
  for (const [id, ancho, alto, dpr] of /** @type {[string, number, number, number][]} */ ([["cel", 654, 872, 2], ["pc", 1920, 1080, 1]])) {
    await A.abrir("microscopio-demo/index.html?captura=1&ojos=1&calidad=deluxe", { ancho, alto, movil: dpr > 1, dpr, listo: LISTO("deluxe") }); await A.evalua(SOLO);
    for (const [n, c] of [["ocular", "portada"], ["de-pie", "llegas"]]) {
      await A.evalua(c === "portada" ? POSE : `(__demo.ojos().O.poner("${c}"), __demo.cambio(), 1)`); await A.w(900); const f = await toma(`${n}-${id}.png`), sale = join(CARPETA ? tmp : PIEZA, `${n}-${id}.webp`);
      if (existsSync(join(PIEZA, `${n}-${id}.webp`))) console.log(`${n}-${id}: contra la de la pieza`, JSON.stringify(encima(gris(join(PIEZA, `${n}-${id}.webp`), ancho, alto), gris(f, ancho, alto), ancho, alto)));
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", f, "-c:v", "libwebp", "-quality", "86", "-compression_level", "6", sale]); console.log(`${sale} · ${Math.round(statSync(sale).size / 1024)} KB`);
    }
  }
} else {
  let espia = false; const ALTO = /** @type {Record<number, number>} */ ({ 360: 740, 433: 905, 1280: 800, 1920: 1080 });
  for (const [ancho, bajo] of (process.env.ANCHOS || "360,360x640,433,1280,1920").split(",").map((q) => q.split("x").map(Number))) for (const directo of ancho === 433 || ancho === 1920 ? [false, true] : [false]) {
    const alto = bajo || ALTO[ancho] || 800, pc = ancho >= 900, nombre = `${directo ? "directo" : "portada"}-${ancho}${bajo ? `x${bajo}` : ""}`, pide = /** @type {string[]} */ ([]); console.log(`\n${nombre}`);
    A.escuchar((/** @type {any} */ m) => { if (m.method === "Network.requestWillBeSent" && /\.webp/.test(m.params.request.url)) pide.push(m.params.request.url.split("/").pop()); });
    // un espía anota cada cuadro: qué foto hay, si el 3D se ve y dónde está la cabeza
    if (!espia) await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: `window.__cuadros = []; (function v() { if (!document.documentElement) { requestAnimationFrame(v); return; } const f = document.getElementById("foto-entrada"), d = window.__demo, r = document.documentElement.classList; __cuadros.push([Math.round(performance.now()), f ? +getComputedStyle(f).opacity : 0, f?.querySelector("img")?.complete ? 1 : 0, r.contains("ojos-espera") ? 0 : 1, d?.ojos?.()?.O.actual || ""]); requestAnimationFrame(v); })();` }); espia = true;
    await A.abrir(`microscopio-demo/index.html?captura=${directo ? "1" : "frio"}&ojos=1&calidad=alta`, { ancho, alto, movil: !pc, dpr: pc ? 1 : 2, listo: directo ? "document.getElementById('foto-entrada')?.querySelector('img').complete" : "document.getElementById('foto-entrada')?.querySelector('img').complete && window.__demo && window.__avisosInstalados" });
    let foto = "";
    if (!directo) {
      await toma(`${nombre}-1.png`);
      const t = JSON.parse(await A.evalua(`JSON.stringify((() => { const l = [...document.querySelectorAll(".portada-texto > *")].filter((e) => e.getClientRects().length && e.tagName !== "DETAILS").map((e) => { const r = e.getBoundingClientRect(); return [e.id || e.className || e.tagName, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; }); return { l, hoja: document.querySelector("#portada").scrollHeight - innerHeight }; })())`));
      ok(t.l.length >= (bajo ? 3 : 4) && t.l.every((/** @type {any[]} */ r) => r[1] >= 0 && r[2] >= 0 && r[3] <= ancho && r[4] <= alto) && t.hoja <= 0, "la portada cabe completa", t);
      ok(t.l.every((/** @type {any[]} */ r, /** @type {number} */ i) => !i || r[2] >= t.l[i - 1][4]), "nada se encima");
      const fin = t.l.find((/** @type {any[]} */ r) => r[0] === "P")[4]; if (!pc) ok(fin <= alto * 0.245, "el texto acaba arriba del contacto de la foto", { acaba: fin, empieza: Math.round(alto * 0.2486) });
      await A.evalua(SOLO); await A.w(120); foto = await toma(`${nombre}-foto.png`); await A.evalua("(document.getElementById('solo').remove(), 1)"); await A.w(80);
      const b = t.l.find((/** @type {any[]} */ r) => r[0] === "empezar"); await A.toque((b[1] + b[3]) / 2, (b[2] + b[4]) / 2, 0);
      let k = 2; const t0 = Date.now(); while (Date.now() - t0 < 15000 && k < 40) { const fin = await A.evalua("!document.getElementById('foto-entrada')"); await toma(`${nombre}-${String(k++).padStart(2, "0")}.png`); if (fin && !(await A.evalua("__demo.viajando()"))) break; await A.w(60); }
    }
    ok(await hasta(`!document.getElementById("foto-entrada") && __demo.ojos().P.activa && !__demo.viajando()`), "llega a la mesa"); await A.w(700); await toma(`${nombre}-final.png`);
    const C = JSON.parse(await A.evalua("JSON.stringify(__cuadros)")), desde = C.findIndex((/** @type {any[]} */ c) => c[2]), vacios = C.slice(desde).filter((/** @type {any[]} */ c) => !c[3] && (!c[2] || c[1] < 0.99));
    ok(desde >= 0 && !vacios.length, "ni un cuadro sin foto antes de que el 3D esté listo", { cuadros: C.length - desde, vacios: vacios.length });
    const medio = C.filter((/** @type {any[]} */ c) => c[1] > 0.01 && c[1] < 0.99); ok(medio.every((/** @type {any[]} */ c) => c[3] && (directo || c[4] === "portada")), "la foto se va con la cabeza quieta en su misma pose", { cuadros: medio.length });
    const toca = `${directo ? "de-pie" : "ocular"}-${pc ? "pc" : "cel"}.webp`, fotos = [...new Set(pide.filter((u) => /^(ocular|de-pie|portada)/.test(u)))]; ok(fotos.length === 1 && fotos[0] === toca, `solo se pide ${toca}`, fotos);
    if (!directo) {
      ok(await A.evalua(`(() => { const u = __demo.ojos().U.nodo, b = [...u.querySelectorAll(".om-abajo button")].find((x) => x.getClientRects().length && x.textContent.trim()); return getComputedStyle(u).opacity === "1" && !!b && (() => { const r = b.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return b.contains(e); })(); })()`), "al llegar, el botón se puede tocar");
      await A.evalua(SOLO); await A.evalua(POSE); await A.w(700); const tres = await toma(`${nombre}-3d.png`), e = encima(gris(foto, ancho, alto), gris(tres, ancho, alto), ancho, alto);
      ok(Math.abs(e.dx) <= 1 && Math.abs(e.dy) <= 1 && e.dif < 3, "la foto y el 3D caen en el mismo lugar", e);
    }
  }
  const er = A.consola.filter((/** @type {string} */ x) => /^ERROR|^HTTP|mesa:/.test(x)); ok(!er.length, "sin errores", er[0]?.slice(0, 300) || "");
  ok(readFileSync(join(PIEZA, "portada.webp")).length > 1000, "la portada de antes sigue en su lugar");
}
A.cerrar(); console.log(mal ? `MAL ${mal}` : "TODO BIEN"); process.exit(mal ? 1 : 0);
