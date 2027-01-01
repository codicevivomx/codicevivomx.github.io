// Miniaturas de Muestras: una por laminilla y por modo (Dibujo, Realista, Foto), sacadas del lienzo del ocular del microscopio.
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "hacer-miniaturas" "node plantilla/modelos/microscopio/fuentes/hacer-miniaturas.mjs"
//   SONDEO=<carpeta>   no toca el sitio: guarda ahí las pruebas de PRUEBAS='[["hoja", 3, [x, y], [x, y] de la foto], …]', para escoger
//   SOLO=morada,hoja   solo esas laminillas
// La luz se pone en 0.77, que con el diafragma a la mitad deja el brillo en 1: los colores salen sin aclarar ni oscurecer.
// Abre la página de verdad (?fuente), pone la laminilla en foco, con la lente limpia, y guarda el campo completo reducido a
// 320 px. El círculo lo recorta la página (border-radius). Si una laminilla no tiene foto en el ocular, no se hace archivo.
import { createServer } from "node:http";
import { mkdirSync, readFile, readFileSync, writeFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { abrirChrome } from "../../kit-instrumentos/fuentes/chrome-temporal.mjs";
import { rutaServida } from "../../kit-instrumentos/fuentes/ruta-servida.mjs";

const PLANTILLA = join(dirname(fileURLToPath(import.meta.url)), "../../.."), SALE = process.env.SONDEO || join(PLANTILLA, "interactivos/microscopio-demo/miniaturas");
const LADO = 320, CALIDAD = 0.82, PUERTO = 8078, CDP = 9478;
// k: objetivo (1 = 10×, 2 = 40×, 3 = 100×). en: µm del carro para Dibujo y Realista (sin él, donde la página centra la muestra).
/** @type {Record<string, { k: number, en?: number[], enFoto?: number[] }>} */
const TOMAS = {
  cebolla: { k: 2, en: [900, -300] },                                  // donde entra el alumno: sin la burbuja al centro
  morada: { k: 2, en: [60.7, 352.1] },                                 // la vista que aprobó Gato (célula 907)
  mejilla: { k: 3, en: [47, 157] },
  hoja: { k: 3, en: [-25, -15], enFoto: [44, 8] },                     // en la foto, el estoma al centro; a 40× se ve repetida en espejo
  raiz: { k: 2 },
  diatomeas: { k: 3, en: [-5, -200], enFoto: [-5, -200] },             // el montoncito: al centro de la laminilla casi no hay nada
  charco: { k: 2, en: [-15, -20] },
  sangre: { k: 3, en: [37, -25], enFoto: [-28, 0] },                   // con un glóbulo blanco
  yogur: { k: 3 },
  maguey: { k: 3, en: [-31, 20], enFoto: [5, -61] },                   // y = -61: lo más arriba que se puede sin que la foto se repita
};
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const w = (ms) => new Promise((r) => setTimeout(r, ms));
const srv = createServer((q, r) => readFile(rutaServida(PLANTILLA, q.url), (e, d) => { r.writeHead(e ? 404 : 200, { "Content-Type": TIPOS[extname(q.url.split("?")[0])] || "application/octet-stream" }); r.end(e ? "" : d); })).listen(PUERTO);
const chrome = abrirChrome(["--headless=new", `--remote-debugging-port=${CDP}`, "--hide-scrollbars", "about:blank"]);
try {
  let ws;
  for (let i = 0; i < 80 && !ws; i++) { try { const p = (await (await fetch(`http://127.0.0.1:${CDP}/json`)).json()).find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch { /* todavía no abre */ } await w(200); }
  if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
  let n = 0; const espera = new Map();
  ws.addEventListener("message", (e) => { const d = JSON.parse(e.data); espera.get(d.id)?.(d); espera.delete(d.id); if (d.method === "Runtime.exceptionThrown") { console.log("ERROR de la página", d.params.exceptionDetails.exception?.description?.slice(0, 300)); process.exitCode = 1; } });
  const cdp = (method, params = {}) => new Promise((r) => { espera.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })); });
  const ev = async (x) => { const r = (await cdp("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true })).result; if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description); return r.result.value; };
  const hasta = async (x, que, tope = 40000) => { const t = Date.now(); while (!(await ev(x).catch(() => false))) { if (Date.now() - t > tope) throw Error("no llegó: " + que); await w(150); } };
  // quieto: el campo sale igual durante segundo y medio (ya llegaron las texturas y todos los cuadros de la foto)
  const quieto = async () => { let a = "", t = Date.now(); const t0 = t; while (Date.now() - t < 1500) { if (Date.now() - t0 > 40000) throw Error("el campo no se queda quieto"); const b = await ev('document.getElementById("campo").toDataURL("image/webp",.8)'); if (b !== a) { a = b; t = Date.now(); } await w(250); } };
  await cdp("Runtime.enable"); await cdp("Page.enable"); await cdp("Network.enable"); await cdp("Network.setCacheDisabled", { cacheDisabled: true });
  await cdp("Emulation.setDeviceMetricsOverride", { width: 433, height: 936, deviceScaleFactor: 3, mobile: true });
  mkdirSync(SALE, { recursive: true });
  /** @type {Record<string, any>} */
  const hechas = {};
  const solo = process.env.SOLO?.split(",");
  const lista = process.env.SONDEO ? JSON.parse(process.env.PRUEBAS).map(([id, k, en, enFoto], i) => [id, { k, en, enFoto }, `-${i}`]) : Object.entries(TOMAS).filter(([id]) => !solo || solo.includes(id)).map(([id, T]) => [id, T, ""]);
  for (const [id, T, cual] of lista) {
    const k = T.k;
    await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/interactivos/microscopio-demo/index.html?fuente&captura=ocular&k=${k}&m=${id}&calidad=alta` });
    await w(300);
    await hasta(`!!window.__demo && __demo.modo() === "ocular" && __demo.E.muestra === "${id}" && document.getElementById("campo").clientWidth > 0 && !!__demo.laminilla()`, `${id} en el ocular`);
    for (const modo of ["dibujo", "realista", "foto"]) {
      if (modo === "foto") {
        if (!(await ev(`import("./celulas.js").then((C) => !!C.fotoDe(C.MUESTRAS["${id}"], ${[4500, 1800, 450, 180][k]}))`))) { console.log(id, k, "sin foto en el ocular"); if (hechas[id]) hechas[id].foto = null; continue; }
        await ev('document.getElementById("o-estilo").click()');        // el mismo botón del alumno: de Realista pasa a Foto
        await hasta('document.getElementById("o-estilo-txt").textContent === "Foto"', "modo Foto");
      } else await ev(`__demo.ponerEstilo(${modo === "realista" ? 1 : 0})`);
      await w(400);                                                     // la foto con tope acomoda el carro en el siguiente cuadro
      const en = modo === "foto" ? T.enFoto : T.en;
      await ev(`(() => { const d = __demo, E = d.E; E.intensidad = 0.77; E.platina = 0; E.micro = 0; E.polvo = false; E.aceite = ${k === 3}; ${en ? `E.carroX = ${en[0]}e-6; E.carroY = ${en[1]}e-6;` : ""} d.cambio(); })()`);
      await quieto();
      const r = JSON.parse(await ev(`(() => { let c = document.getElementById("campo"); const D = c.width;
        const a = (l) => { const o = document.createElement("canvas"); o.width = o.height = l; const g = o.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(c, 0, 0, l, l); return o; };
        if (c.width > ${LADO * 2}) c = a(${LADO * 2}); c = a(${LADO});
        return JSON.stringify({ D, x: __demo.E.carroX * 1e6, y: __demo.E.carroY * 1e6, blur: __demo.blur(), dice: document.getElementById("o-estilo-txt").textContent, u: c.toDataURL("image/webp", ${CALIDAD}) }); })()`));
      const d = Buffer.from(r.u.split(",")[1], "base64");
      writeFileSync(join(SALE, `${id}-${modo}${cual}.webp`), d);
      hechas[id] = { ...hechas[id], aumento: [4, 10, 40, 100][k] + "×", [modo]: `${id}-${modo}.webp` };
      if (modo === "foto") hechas[id].credito = JSON.parse(await ev(`import("./celulas.js").then(async (C) => { const M = C.MUESTRAS["${id}"], f = C.fotoDe(M, ${[4500, 1800, 450, 180][k]}), c = f.clave ? (await (await fetch("fotos/creditos.json")).json()).fotos[f.clave] : M.credito; return JSON.stringify({ autor: c.autor, licencia: c.licencia, enlace: c.enlace || c.fuente || c.url || "" }); })`));
      console.log(id, [4, 10, 40, 100][k] + "×", modo, `«${r.dice}»`, (d.length / 1024).toFixed(1) + " KB", `campo ${r.D} px, carro ${r.x.toFixed(0)}, ${r.y.toFixed(0)}, desenfoque ${r.blur.toFixed(2)}`);
    }
  }
  // la lista que lee la página; con SOLO se queda lo demás como estaba
  if (!process.env.SONDEO) {
    const f = join(SALE, "miniaturas.json"); let antes = {};
    try { antes = JSON.parse(readFileSync(f, "utf8")).laminillas; } catch { /* la primera vez no existe */ }
    writeFileSync(f, JSON.stringify({ que: "Miniaturas de Muestras, hechas con hacer-miniaturas.mjs del lienzo del ocular. foto: null = esa laminilla no tiene foto en el ocular; se usa la de Realista.", lado: LADO, laminillas: { ...antes, ...hechas } }, null, 2) + "\n");
  }
} catch (e) { console.error(e); process.exitCode = 1; } finally { chrome.kill(); srv.close(); await w(500); process.exit(process.exitCode || 0); }
