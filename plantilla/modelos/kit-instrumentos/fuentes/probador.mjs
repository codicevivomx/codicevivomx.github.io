// probador rápido: servidor + Chrome sin ventana (CDP). uso: import { arrancar } from "./probador.mjs"
import { createServer } from "node:http";
import { gzipSync } from "node:zlib";
import { mkdirSync, readFile, writeFileSync } from "node:fs";
import { extname, join } from "node:path";
import { abrirChrome } from "./chrome-temporal.mjs";
import { rutaServida } from "./ruta-servida.mjs";
// comprimir: el texto (html, js, css, json, svg) sale con gzip si el navegador lo acepta, como en GitHub Pages. Solo lo
// pide quien mide la carga; las suites siguen como siempre.
export async function arrancar({ raiz, puerto = 8011, salida, gpu = false, comprimir = false, sinFijar = [] }) {
  puerto += +(process.env.TURNO_DESFASE || 0);                 // turno.mjs: el segundo turno no comparte puerto con el primero
  const TEXTO = /\.(html|js|mjs|css|json|svg)$/, gz = new Map();
  mkdirSync(salida, { recursive: true });
  const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".glb": "model/gltf-binary", ".webp": "image/webp", ".json": "application/json", ".woff2": "font/woff2", ".mp3": "audio/mpeg", ".ogg": "audio/ogg", ".m4a": "audio/mp4", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg" };
  const srv = createServer((q, r) => {
    if (q.url === "/favicon.ico") { r.writeHead(204); r.end(); return; }      // lo pide Chrome solo: no es de la página
    const f = rutaServida(raiz, q.url);
    readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } const tipo = { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" };
      if (comprimir && TEXTO.test(f) && /\bgzip\b/.test(String(q.headers["accept-encoding"] || ""))) {
        if (!gz.has(f)) gz.set(f, gzipSync(d));
        r.writeHead(200, { ...tipo, "Content-Encoding": "gzip", Vary: "Accept-Encoding" }); r.end(gz.get(f)); return;
      }
      r.writeHead(200, tipo); r.end(d); });
  }).listen(puerto);
  const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${puerto + 1336}`,
    "--hide-scrollbars", ...(gpu ? [] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]), "--autoplay-policy=no-user-gesture-required", "about:blank"]);
  const w = (ms) => new Promise((r) => setTimeout(r, ms));
  let ws;
  for (let i = 0; i < 240 && !ws; i++) {            // hasta 60 s: en la máquina de GitHub Chrome a veces tarda más de 10 s en abrir (corrida #235)
    try { const l = await (await fetch(`http://127.0.0.1:${puerto + 1336}/json`)).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {}
    await w(250);
  }
  if (!ws) { ch.kill(); srv.close(); throw new Error("Chrome no abrió su puerto de control en 60 s"); }
  if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
  let id = 0; const pend = new Map(); const consola = []; /** @type {any} */ let oyente = null;
  ws.addEventListener("message", (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
    if (m.method) oyente?.(m);
    if (m.method === "Runtime.exceptionThrown") consola.push("ERROR " + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
    if (m.method === "Runtime.consoleAPICalled" && m.params.type !== "log") consola.push(m.params.type + ": " + m.params.args.map((a) => a.value ?? a.description).join(" "));
    if (m.method === "Network.loadingFailed" && !m.params.canceled) consola.push("RED " + m.params.errorText);
    if (m.method === "Network.responseReceived" && m.params.response.status >= 400) consola.push("HTTP " + m.params.response.status + " " + m.params.response.url);
  });
  const manda = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  // Los dedos se levantan uno por uno, como lo hace una persona. Ojo: tras un gesto de dos dedos, si la prueba cambia de
  // página en el mismo Chrome, ya solo llega clic de ratón. Pasa hasta en páginas vacías (24 dic, probar-toque-repetido.mjs): abre otro Chrome.
  let dedos = /** @type {any[]} */ ([]);
  const cdp = async (method, params = {}) => {
    if (method === "Input.dispatchTouchEvent" && !sinFijar.includes("dedos")) {
      if (params.type === "touchEnd" && !params.touchPoints?.length) while (dedos.length > 1) { dedos = dedos.slice(0, -1); await manda(method, { ...params, touchPoints: dedos }); }
      dedos = params.type === "touchCancel" ? [] : params.touchPoints || [];
    }
    return manda(method, params);
  };
  const evalua = async (expr) => { const r = (await cdp("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result; if (r.exceptionDetails) throw new Error(expr.slice(0, 80) + " → " + (r.exceptionDetails.exception?.description || r.exceptionDetails.text)); return r.result.value; };
  await cdp("Runtime.enable"); await cdp("Page.enable"); await cdp("Network.enable");
  // la máquina de GitHub pide «reducir movimiento» y la PC no: aquí se fija una vez, con animaciones, y todas prueban lo mismo en los dos lados.
  // La suite que revisa la página quieta lo pide ella (Emulation.setEmulatedMedia con «reduce») y al terminar regresa a «no-preference».
  // «sinFijar»: solo para probar-toques-navegar.mjs, que busca qué ajuste («media», «dedos») le quita el dedo a la página.
  if (!sinFijar.includes("media")) await cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
  let MOVIL = true;
  const A = { w, cdp, evalua, consola, /** oír lo que Chrome avisa, p. ej. los cuadros de un video */ escuchar(f) { oyente = f; },
    async foto(a) { const r = await cdp("Page.captureScreenshot", { format: "png" }); writeFileSync(join(salida, a), Buffer.from(r.result.data, "base64")); console.log("captura", join(salida, a)); },
    async abrir(url, { ancho = 412, alto = 915, movil = true, listo = "true", dpr } = {}) {
      MOVIL = movil;
      await cdp("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: dpr || (movil ? 2 : 1), mobile: movil });
      await cdp("Emulation.setTouchEmulationEnabled", { enabled: movil, maxTouchPoints: movil ? 5 : 1 });
      await cdp("Page.navigate", { url: `http://localhost:${puerto}/${url}` });
      for (let i = 0; i < 80; i++) { if (await evalua(listo).catch(() => false)) break; await w(400); }
      await w(1200);
    },
    async puntero(tipo, x, y) {
      if (MOVIL) await cdp("Input.dispatchTouchEvent", { type: { abajo: "touchStart", mover: "touchMove", arriba: "touchEnd" }[tipo], touchPoints: tipo === "arriba" ? [] : [{ x, y }] });
      else await cdp("Input.dispatchMouseEvent", { type: { abajo: "mousePressed", mover: "mouseMoved", arriba: "mouseReleased" }[tipo], x, y, button: "left", buttons: tipo === "arriba" ? 0 : 1, clickCount: 1 });
    },
    async toque(x, y, espera = 500) { await A.puntero("abajo", x, y); await w(50); await A.puntero("arriba", x, y); await w(espera); },
    async arrastrar(x, y, dx, dy, pasos = 12, t = 30) { await A.puntero("abajo", x, y); for (let k = 1; k <= pasos; k++) { await A.puntero("mover", x + (dx * k) / pasos, y + (dy * k) / pasos); await w(t); } await A.puntero("arriba", x + dx, y + dy); await w(600); },
    async pellizco(x, y, d0, d1, pasos = 10) {     // dos dedos: d0 → d1 px de separación
      const pts = (d) => [{ x: x - d / 2, y, id: 0 }, { x: x + d / 2, y, id: 1 }];
      await cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: pts(d0) });
      for (let k = 1; k <= pasos; k++) { await cdp("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: pts(d0 + (d1 - d0) * k / pasos) }); await w(25); }
      await cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await w(600);
    },
    cerrar() { ch.kill(); srv.close(); },
  };
  return A;
}
