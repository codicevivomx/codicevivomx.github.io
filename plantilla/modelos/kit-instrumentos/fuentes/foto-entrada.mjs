// foto-entrada.mjs — la portada B y la imagen de carga del microscopio (microscopio-demo/entrada.js). Con turno:
//   node foto-entrada.mjs fotos [carpeta]     toma las cuatro: ocular-cel, ocular-pc, de-pie-cel y de-pie-pc (deluxe, luz apagada). Sin carpeta, las deja en la pieza. SOLO=ocular: nada más esas dos
//   node foto-entrada.mjs prueba [carpeta]    toca «Empezar» de verdad y falla si la foto y el 3D no caen en el mismo lugar, si se pide una foto que no toca, si algo de la portada no cabe,
//                                             si entre la foto y la mesa se ve un cuadro vacío, si sale otro «Empezar», si la caja del contacto se asoma en la portada o si quien llega
//                                             directo, con otra muestra, por su cuenta o con «Menos movimiento» no puede empezar. CASOS="433,433 directo,1920 deluxe" elige; las capturas quedan en la carpeta
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const INTER = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), PIEZA = join(INTER, "microscopio-demo"), DATOS = process.argv.slice(2), QUE = DATOS.find((x) => /^(fotos|prueba)$/.test(x)), CARPETA = DATOS.find((x) => x !== QUE), tmp = resolve(CARPETA || join(tmpdir(), "foto-entrada"));
if (!QUE) { console.error("uso: node foto-entrada.mjs fotos|prueba [carpeta]"); process.exit(1); }
mkdirSync(tmp, { recursive: true });
const A = await arrancar({ raiz: INTER, salida: tmp, puerto: 8644, gpu: !process.env.SIN_GPU }); let mal = 0;
const ok = (/** @type {any} */ b, /** @type {string} */ t, /** @type {any} */ d = "") => { if (!b) mal++; console.log(`${b ? "  ok " : "  MAL"} ${t}${d === "" ? "" : ` · ${typeof d === "string" ? d : JSON.stringify(d)}`}`); };
const hasta = async (/** @type {string} */ e, ms = 25000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await A.evalua(`!!(${e})`).catch(() => false)) return true; await A.w(60); } return false; };
const toma = async (/** @type {string} */ n) => { const r = await A.cdp("Page.captureScreenshot", { format: "png" }), f = join(tmp, n); (await import("node:fs")).writeFileSync(f, Buffer.from(r.result.data, "base64")); return f; };
const SOLO = "(() => { let s = document.getElementById('solo'); if (!s) { s = document.createElement('style'); s.id = 'solo'; s.textContent = '#app > :not(#escena, #foto-entrada), html.con-ojos #portada, .cargando, #escena > :not(#lienzo, #mesa) { display: none !important; }'; document.head.append(s); } return 1; })()";
const POSE = `import("./entrada.js").then((m) => { __demo.ojos().O.poner(m.cuadroPortada()); __demo.caja(0); return 1; })`;      // la misma pose que usa la pieza, sin la caja del contacto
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
    for (const [n, c] of [["ocular", "portada"], ["de-pie", "llegas"]].filter(([n]) => !process.env.SOLO || n === process.env.SOLO)) {
      await A.evalua(c === "portada" ? POSE : `(__demo.ojos().O.poner("${c}"), __demo.caja(1), 1)`); await A.w(900); const f = await toma(`${n}-${id}.png`), sale = join(CARPETA ? tmp : PIEZA, `${n}-${id}.webp`);
      if (existsSync(join(PIEZA, `${n}-${id}.webp`))) console.log(`${n}-${id}: contra la de la pieza`, JSON.stringify(encima(gris(join(PIEZA, `${n}-${id}.webp`), ancho, alto), gris(f, ancho, alto), ancho, alto)));
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", f, "-c:v", "libwebp", "-quality", "86", "-compression_level", "6", sale]); console.log(`${sale} · ${Math.round(statSync(sale).size / 1024)} KB`);
    }
  }
} else {
  const ALTO = /** @type {Record<number, number>} */ ({ 360: 740, 433: 905, 1280: 800, 1920: 1080 }), CASOS = (process.env.CASOS || "360,360x640,433,1280,1920,433 directo,1920 directo,433 muestra,433 quieto,1920 quieto,433 deluxe,1920 deluxe").split(",");
  const boton = (/** @type {string} */ re) => A.evalua(`JSON.stringify((() => { const b = [...document.querySelectorAll("button")].find((x) => x.getClientRects().length && ${re}.test(x.textContent.trim()) && getComputedStyle(x).visibility === "visible" && (() => { const r = x.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return x.contains(e); })()); if (!b) return null; const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })())`).then((/** @type {string} */ r) => JSON.parse(r));
  const pulsa = async (/** @type {string} */ re) => { const t = Date.now(); let b = null; while (!b && Date.now() - t < 6000) { b = await boton(re); if (!b) await A.w(100); } if (b) await A.toque(b[0], b[1], 250); return !!b; };
  const PASO = "(() => { const P = __demo.ojos().P; return P.modo + ' ' + P.paso; })()";
  // un espía anota cada cuadro: cuánto se ve la foto, si el 3D se ve, dónde está la cabeza, cuánto se ve la caja y cuánto la portada
  await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: `window.__cuadros = []; (function v() { if (!document.documentElement) { requestAnimationFrame(v); return; } const f = document.getElementById("foto-entrada"), d = window.__demo, r = document.documentElement.classList, p = document.getElementById("portada"); __cuadros.push([Math.round(performance.now()), f ? +getComputedStyle(f).opacity : 0, f?.querySelector("img")?.complete ? 1 : 0, r.contains("ojos-espera") ? 0 : 1, d?.ojos?.()?.O.actual || "", d?.caja ? +d.caja().toFixed(2) : 1, p && getComputedStyle(p).visibility === "visible" && getComputedStyle(p).display !== "none" ? +getComputedStyle(p).opacity : 0]); requestAnimationFrame(v); })();` });
  let pide = /** @type {string[]} */ ([]); A.escuchar((/** @type {any} */ m) => { if (m.method === "Network.requestWillBeSent" && /\.webp/.test(m.params.request.url)) pide.push(m.params.request.url.split("/").pop()); });
  for (const caso of CASOS) {
    const [talla, tipo = ""] = caso.trim().split(" "), [ancho, bajo] = talla.split("x").map(Number), directo = tipo === "directo", quieto = tipo === "quieto", muestra = tipo === "muestra";
    const alto = bajo || ALTO[ancho] || 800, pc = ancho >= 900, nombre = `${tipo || "portada"}-${talla}`; pide = []; console.log(`\n${nombre}`);
    await A.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: quieto ? "reduce" : "no-preference" }] });
    await A.abrir(`microscopio-demo/index.html?captura=${directo ? "1" : "frio"}&ojos=1&calidad=${tipo === "deluxe" ? "deluxe" : "alta"}${muestra ? "&muestra=mejilla" : ""}`, { ancho, alto, movil: !pc, dpr: pc ? 1 : 2, listo: directo ? "document.getElementById('foto-entrada')?.querySelector('img').complete" : "document.getElementById('foto-entrada')?.querySelector('img').complete && window.__demo && window.__avisosInstalados" });
    let foto = "";
    if (!directo) {
      await toma(`${nombre}-1.png`);
      const t = JSON.parse(await A.evalua(`JSON.stringify((() => { const e = [...document.querySelectorAll("#pregunta h1, #pregunta .renglon, #empezar")]; return { l: e.map((x) => { const r = x.getBoundingClientRect(); return [x.id || x.className || x.tagName, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; }), sale: e.some((x) => x.scrollWidth > x.clientWidth + 1), dice: document.querySelector(".portada-texto").innerText.replace(/\\s+/g, " ").trim(), botones: [...document.querySelectorAll("#portada :is(button, a, summary)")].filter((x) => x.getClientRects().length).length, hoja: document.querySelector("#portada").scrollHeight - innerHeight }; })())`));
      ok(t.l.length === 3 && !t.sale && t.l.every((/** @type {any[]} */ r) => r[1] >= 0 && r[2] >= 0 && r[3] <= ancho && r[4] <= alto) && t.hoja <= 0, "la portada cabe completa", t.l);
      ok(t.l.every((/** @type {any[]} */ r, /** @type {number} */ i) => !i || r[2] >= t.l[i - 1][4]), "nada se encima");
      ok(t.dice === `${muestra ? "¿Qué se ve en esta muestra?" : "¿De qué está hecha una cebolla?"} Vas a verla muy de cerca. Empezar` && t.botones === 1, "dice lo aprobado y trae un solo botón", t.dice);
      await A.evalua(SOLO); await A.w(120); foto = await toma(`${nombre}-foto.png`); await A.evalua("(document.getElementById('solo').remove(), 1)"); await A.w(80);
      const b = t.l[2]; for (let i = 0; i < 2; i++) await A.toque((b[1] + b[3]) / 2, (b[2] + b[4]) / 2, 0);      // dos toques seguidos: el segundo no hace nada
      await toma(`${nombre}-rueda-0.png`); ok(await A.evalua("document.getElementById('empezar').getAttribute('aria-busy') === 'true' || document.getElementById('portada').hidden"), "al tocar, el botón espera con su rueda"); await A.w(450); await toma(`${nombre}-rueda-1.png`);
      let k = 2; const t0 = Date.now(); while (Date.now() - t0 < 20000 && k < 60) { const sigue = await A.evalua("!!document.getElementById('foto-entrada') && !document.documentElement.classList.contains('ojos-llega')"); if (sigue) { await A.w(40); continue; } const fin = await A.evalua("!document.getElementById('foto-entrada')"); await toma(`${nombre}-${String(k++).padStart(2, "0")}.png`); if (fin && !(await A.evalua("__demo.viajando()"))) break; }
    } else await toma(`${nombre}-1.png`);
    ok(await hasta(`!document.getElementById("foto-entrada") && __demo.ojos().P.activa && !__demo.viajando()`), "llega a la mesa"); await A.w(700); await toma(`${nombre}-final.png`);
    const C = /** @type {any[][]} */ (JSON.parse(await A.evalua("JSON.stringify(__cuadros)"))), desde = C.findIndex((c) => c[2]), vacios = C.slice(desde).filter((c) => !c[3] && (!c[2] || c[1] < 0.99));
    ok(desde >= 0 && !vacios.length, "ni un cuadro sin foto antes de que el 3D esté listo", { cuadros: C.length - desde, vacios: vacios.length });
    const medio = C.filter((c) => c[1] > 0.01 && c[1] < 0.99); ok(medio.every((c) => c[3] && (directo || c[4] === (quieto ? "luz" : "portada"))), "la foto se va con la cabeza quieta en su misma pose", { cuadros: medio.length });
    const toca = `${directo ? "de-pie" : "ocular"}-${pc ? "pc" : "cel"}.webp`, fotos = [...new Set(pide.filter((u) => /^(ocular|de-pie|portada)/.test(u)))]; ok(fotos.length === 1 && fotos[0] === toca, `solo se pide ${toca}`, fotos);
    ok(await A.evalua("__demo.caja() === 1"), "en la mesa la caja del contacto está como siempre");
    if (directo) {
      ok(await A.evalua(PASO) === "pasos 0" && await boton("/^Empezar$/"), "quien entra directo ve la pregunta y su «Empezar»"); ok(await pulsa("/^Empezar$/") && await hasta(`${PASO} === "pasos 1"`, 4000), "y empieza en «Prende la luz»");
      await A.w(1200); await A.evalua("(document.querySelector('.om-esquina').click(), 1)"); await A.w(500);
      ok(await pulsa("/^Prácticas/") && await pulsa("/^Por mi cuenta/") && await hasta(`${PASO}.startsWith("libre")`, 4000), "«Por mi cuenta» se elige en el menú", await A.evalua(PASO)); await A.w(1300); await toma(`${nombre}-libre.png`);
      await A.evalua("(document.querySelector('.om-esquina').click(), 1)"); await A.w(500);
      ok(await pulsa("/^Prácticas/") && await pulsa("/^(Empezar|Seguir en el paso)/") && await hasta(`/^pasos [1-9]/.test(${PASO})`, 4000), "y de ahí se puede empezar la práctica", await A.evalua(PASO)); await A.w(1200); await toma(`${nombre}-empieza.png`);
    } else {
      const ya = C.filter((c) => c[4] === "portada" && c[3]); if (!quieto) { ok(ya.length && ya.every((c) => c[5] === 0), "en la portada no se ve la caja del contacto", { cuadros: ya.length }); const sube = C.map((c) => c[5]).slice(C.indexOf(ya.at(-1) || C[0])); ok(sube.every((q, i) => !i || q >= sube[i - 1]) && sube.filter((q) => q > 0 && q < 1).length >= (pc ? 4 : 2), "y aparece poco a poco, sin brincar", sube.filter((q) => q > 0 && q < 1).join(" ")); }
      ok(!C.some((c, i) => i && c[6] > 0.01 && c[3] && c[1] < 0.5 && c[6] > c[1] + 0.5), "el texto se va antes que la foto");
      ok(await A.evalua(PASO) === "pasos 1" && !(await boton("/^Empezar$/")), "ya está en «Prende la luz» y no sale otro «Empezar»", await A.evalua(PASO));
      ok(await A.evalua("!__demo.E.luz"), "con la luz todavía apagada");
      ok(await A.evalua(`(__demo.E.pendiente || __demo.E.muestra) === "${muestra ? "mejilla" : "cebolla"}" && !__demo.E.laminilla && __demo.E.lamEn === "caja"`), "la laminilla que toca espera en su caja", await A.evalua("[__demo.E.pendiente, __demo.E.muestra, __demo.E.lamEn].join(' ')"));
      await A.evalua(SOLO); await A.evalua(POSE); await A.w(700); const tres = await toma(`${nombre}-3d.png`), e = encima(gris(foto, ancho, alto), gris(tres, ancho, alto), ancho, alto);
      ok(Math.abs(e.dx) <= 1 && Math.abs(e.dy) <= 1 && e.dif < 3, "la foto y el 3D caen en el mismo lugar", e); await A.evalua("__demo.caja(1)");
    }
  }
  const er = A.consola.filter((/** @type {string} */ x) => /^ERROR|^HTTP|mesa:/.test(x)); ok(!er.length, "sin errores", er[0]?.slice(0, 300) || "");
  ok(readFileSync(join(PIEZA, "portada.webp")).length > 1000, "la portada de antes sigue en su lugar");
}
A.cerrar(); console.log(mal ? `MAL ${mal}` : "TODO BIEN"); process.exit(mal ? 1 : 0);
