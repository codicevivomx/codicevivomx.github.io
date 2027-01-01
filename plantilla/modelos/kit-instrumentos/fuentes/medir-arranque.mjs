// medir-arranque.mjs — presupuesto de rendimiento (estándar §16) de las 11 piezas en las tres calidades del kit.
// En Chrome sin ventana con GPU por software (SwiftShader), CPU ×6, cel de 390 × 844 @3:
//   · arranque: de abrir la página (caché vacía, 3G simulada 1.6 Mb/s y 562 ms, gzip como GitHub Pages) a que la pieza
//     avisa «<x>-listo», tocando «Empezar» en cuanto aparece;
//   · cuadros por segundo al girar: 3 s arrastrando el lienzo 3D (eventos de puntero), cuadros 3D dibujados de verdad;
//   · por cuadro: llamadas de dibujo y triángulos del lienzo 3D (contornos incluidos), del peor cuadro del giro;
//   · GLB que baja la página (KB) y textura más grande que sube al lienzo 3D (px).
// Sale con código 1 si una pieza se sale del presupuesto.
//   node medir-arranque.mjs [pieza …]   env: CALIDADES=ligera,media,alta · ESCRIBIR=1 (tabla en docs/rendimiento.md)
//     PUERTO (8011) · CPU (6) · SIN_RED=1 (sin 3G, para medir solo el dibujo)
//     H2=1 (servidor HTTP/2, como GitHub Pages y Shopify: los archivos no hacen cola de 6 en 6; necesita openssl, que
//       viene con Git, para un certificado de un solo uso en la carpeta temporal; por defecto HTTP/1.1, el caso peor)
//     CORRIDAS=3 (cada pieza y calidad se mide 3 veces; cuenta la mediana) · CASCADA=1 (cada archivo: cuándo se pidió y cuándo llegó)
// Antes de correrla: ningún otro carril con suites corriendo (lección 3); las medidas con la PC ocupada no valen.
import { execFileSync } from "node:child_process";
import { createServer } from "node:http";
import { createSecureServer } from "node:http2";
import { readFile, mkdtempSync, writeFileSync, readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { tmpdir } from "node:os";
import { join, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import "./armado-al-dia.mjs";
import { abrirChrome } from "./chrome-temporal.mjs";
import { rutaServida } from "./ruta-servida.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url)), RAIZ = join(AQUI, "..", "..", "..", "interactivos"), REPO = join(AQUI, "..", "..", "..", "..");
export const PRESUPUESTO = { arranque_ms: 5000, cps_ligera: 30, glb_kb: 300, textura_px: 1024, triangulos: 120000, llamadas: 200 };
const PIEZAS = {
  microscopio: { dir: "microscopio-demo", evento: "microscopio-listo", carril: "A" },
  estereoscopio: { dir: "estereoscopio", evento: "estereo-listo", carril: "A" },
  balanza: { dir: "balanza", evento: "balanza-listo", carril: "C" },
  termometro: { dir: "termometro", evento: "termometro-listo", carril: "C" },
  probeta: { dir: "probeta", evento: "probeta-listo", carril: "C" },
  ph: { dir: "ph", evento: "ph-listo", carril: "C" },
  dinamometro: { dir: "dinamometro", evento: "dinamometro-listo", carril: "C" },
  mechero: { dir: "mechero", evento: "mechero-listo", carril: "C" },
  separacion: { dir: "separacion", evento: "separacion-listo", carril: "C" },
  clasifica: { dir: "clasifica", evento: "clasifica-listo", carril: "C", sin3d: true },
  vacunas: { dir: "vacunas", evento: "vacunas-listo", carril: "C", sin3d: true },
};
const elegidas = process.argv.slice(2).filter((p) => PIEZAS[p]);
const LISTA = elegidas.length ? elegidas : Object.keys(PIEZAS);
const CALIDADES = (process.env.CALIDADES || "ligera,media,alta").split(",");
const PUERTO = +(process.env.PUERTO || 8011), CPU = +(process.env.CPU || 6);

// ---- servidor (gzip en texto y .glb, como GitHub Pages) y Chrome por software
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json", ".glb": "model/gltf-binary", ".woff2": "font/woff2", ".mp3": "audio/mpeg", ".ogg": "audio/ogg", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg" };
const H2 = !!process.env.H2;
const atender = (q, r) => {
  const f = rutaServida(RAIZ, q.url);
  readFile(f, (e, d) => {
    if (e) { r.writeHead(404); r.end(); return; }
    const gz = /\.(html|js|css|json|svg|glb)$/.test(f);      // también los .glb: el sitio publicado los manda con gzip (comprobado el 24 dic)
    r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream", ...(gz ? { "Content-Encoding": "gzip" } : {}) });
    r.end(gz ? gzipSync(d) : d);
  });
};
let srv;
if (H2) {                                         // certificado de un solo uso (localhost, 2 días) en la carpeta temporal: nunca entra al repo
  const d = mkdtempSync(join(tmpdir(), "h2-")), k = join(d, "llave.pem"), c = join(d, "cert.pem");
  const arg = ["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-keyout", k, "-out", c, "-days", "2", "-subj", "/CN=localhost", "-addext", "subjectAltName=DNS:localhost"];
  let hecho = false;
  for (const o of [process.env.OPENSSL, "openssl", "C:/Program Files/Git/mingw64/bin/openssl.exe", "C:/Program Files/Git/usr/bin/openssl.exe"].filter(Boolean)) {
    try { execFileSync(o, arg, { stdio: "ignore", env: { ...process.env, MSYS_NO_PATHCONV: "1", MSYS2_ARG_CONV_EXCL: "*" } }); hecho = true; break; } catch {}
  }
  if (!hecho) { console.error("H2=1 necesita openssl (viene con Git): no se encontró"); process.exit(2); }
  srv = createSecureServer({ key: readFileSync(k), cert: readFileSync(c), allowHTTP1: true }, atender).listen(PUERTO);
} else srv = createServer(atender).listen(PUERTO);
const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`,
  "--hide-scrollbars", "--use-angle=swiftshader", "--enable-unsafe-swiftshader",
  "--autoplay-policy=no-user-gesture-required", ...(H2 ? ["--ignore-certificate-errors"] : []), "about:blank"]);
const w = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 60 && !ws; i++) {
  try { const l = await (await fetch(`http://127.0.0.1:${PUERTO + 1336}/json`)).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {}
  await w(250);
}
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(); let red = []; const errores = [], inicio = new Map();
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === "Network.requestWillBeSent") inicio.set(m.params.requestId, m.params.timestamp);
  if (m.method === "Network.responseReceived") red.push({ id: m.params.requestId, url: m.params.response.url, status: m.params.response.status, t0: inicio.get(m.params.requestId) });
  if (m.method === "Network.loadingFinished") { const r = red.find((x) => x.id === m.params.requestId); if (r) { r.kb = m.params.encodedDataLength / 1024; r.t1 = m.params.timestamp; } }
  if (m.method === "Runtime.exceptionThrown") errores.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
});
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (x) => (await cdp("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true })).result?.result?.value;
await cdp("Runtime.enable"); await cdp("Page.enable"); await cdp("Network.enable");
await cdp("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 3, mobile: true });
await cdp("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
await cdp("Network.setCacheDisabled", { cacheDisabled: true });

// ---- contador de WebGL en la página: llamadas y triángulos por cuadro y por lienzo, textura más grande
await cdp("Page.addScriptToEvaluateOnNewDocument", { source: `(() => {
  const G = window.__gl = { tex: new Map(), cuadros: [], grabando: false, lienzos: new Set() };
  let actual = new Map();
  const marca = (gl, n, modo) => { const c = gl.canvas; G.lienzos.add(c); let s = actual.get(c); if (!s) actual.set(c, s = { llamadas: 0, triangulos: 0 }); s.llamadas++; if (modo === 4) s.triangulos += n / 3; else if (modo === 5 || modo === 6) s.triangulos += Math.max(0, n - 2); };
  const tex = (gl, w, h) => { const c = gl.canvas; G.tex.set(c, Math.max(G.tex.get(c) || 0, w || 0, h || 0)); };
  for (const P of [window.WebGL2RenderingContext?.prototype, window.WebGLRenderingContext?.prototype].filter(Boolean)) {
    const dE = P.drawElements, dA = P.drawArrays, dEI = P.drawElementsInstanced, dAI = P.drawArraysInstanced, t2 = P.texImage2D, ts = P.texStorage2D;
    P.drawElements = function (m, n, t, o) { marca(this, n, m); return dE.call(this, m, n, t, o); };
    P.drawArrays = function (m, f, n) { marca(this, n, m); return dA.call(this, m, f, n); };
    if (dEI) P.drawElementsInstanced = function (m, n, t, o, k) { marca(this, n * k, m); return dEI.call(this, m, n, t, o, k); };
    if (dAI) P.drawArraysInstanced = function (m, f, n, k) { marca(this, n * k, m); return dAI.call(this, m, f, n, k); };
    P.texImage2D = function (...a) { const s = a.length >= 8 ? null : a[5]; tex(this, s ? (s.naturalWidth || s.videoWidth || s.width) : a[3], s ? (s.naturalHeight || s.videoHeight || s.height) : a[4]); return t2.apply(this, a); };
    if (ts) P.texStorage2D = function (...a) { tex(this, a[3], a[4]); return ts.apply(this, a); };
  }
  // cada cuadro: lo que dibujó el cuadro anterior en cada lienzo (este rAF corre antes que el del instrumento)
  const tick = () => { if (G.grabando && actual.size) G.cuadros.push([...actual].map(([c, s]) => ({ lienzo: c.width * c.height, ...s }))); actual = new Map(); requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
})();` });

async function medir(nombre, calidad) {
  const P = PIEZAS[nombre];
  red = []; errores.length = 0;
  await cdp("Emulation.setCPUThrottlingRate", { rate: CPU });
  await cdp("Network.emulateNetworkConditions", process.env.SIN_RED ? { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 }
    : { offline: false, latency: 562.5, downloadThroughput: 1.6e6 / 8 * 0.9, uploadThroughput: 0.75e6 / 8 * 0.9 });
  await cdp("Page.addScriptToEvaluateOnNewDocument", { source: `document.addEventListener("${P.evento}", () => { window.__listoEn ??= performance.now(); });` });
  await cdp("Page.navigate", { url: `${H2 ? "https" : "http"}://localhost:${PUERTO}/${P.dir}/index.html?calidad=${calidad}` });
  // «Empezar» en cuanto se puede tocar; luego, el aviso de listo (tope 40 s)
  let listo = 0, tocado = false;
  for (let i = 0; i < 400 && !listo; i++) {
    await w(100);
    // con 3G el botón se ve antes de que llegue el JS que lo atiende: se toca de nuevo mientras siga a la vista
    if (i % 5 === 0) tocado = !!(await ev(`(() => { const b = document.getElementById("empezar"); if (b && !b.disabled && b.offsetParent) { b.click(); return true; } return false; })()`).catch(() => false)) || tocado;
    listo = (await ev("window.__listoEn || 0").catch(() => 0)) || 0;
    if (process.env.DEPURAR && i % 10 === 0) console.log("  …", i, "tocado", tocado, "red", red.filter((x) => x.kb).length, "/", red.length, await ev("document.readyState + ' ' + (document.getElementById('empezar')?.offsetParent ? 'boton' : 'sin boton')").catch((e) => e.message));
  }
  const r = { pieza: nombre, carril: P.carril, calidad, arranque_ms: listo ? Math.round(listo) : null };
  r.glb_kb = Math.round(red.filter((x) => /\.glb(\?|$)/.test(x.url) && x.kb).reduce((s, x) => s + x.kb, 0));
  r.kb_total = Math.round(red.filter((x) => x.kb).reduce((s, x) => s + x.kb, 0));
  r.calidad_real = await ev("window.__calidad?.nivel || null");
  r.juntas = await ev("window.__juntas ? window.__juntas.antes + ' → ' + window.__juntas.despues + ' (' + window.__juntas.ms + ' ms)' : null") || undefined;   // kit/npr.js juntar()
  r.pedidos = red.length;
  {                                               // la portada: cuándo acabó de llegar su imagen (lo primero que ve el alumno)
    const base = Math.min(...red.map((x) => x.t0 || Infinity)), po = red.find((x) => /(portada|ocular-(cel|pc)|de-pie-(cel|pc))\.(webp|png|jpg|svg)/.test(x.url) && x.t1);
    r.portada_ms = po ? Math.round((po.t1 - base) * 1000) : null;
  }
  if (process.env.CASCADA) {                      // cada archivo: cuándo se pidió, cuándo acabó de llegar (ms desde el primero) y cuánto pesa
    const base = Math.min(...red.map((x) => x.t0 || Infinity));
    for (const x of [...red].sort((a, b) => (a.t0 || 0) - (b.t0 || 0))) console.log("   ", String(Math.round((x.t0 - base) * 1000)).padStart(6), "→", String(x.t1 ? Math.round((x.t1 - base) * 1000) : "…").padStart(6), String(Math.round(x.kb || 0)).padStart(5), "KB ", x.url.split("/").slice(3).join("/"));
  }
  // giro: sin red (ya cargó), 3 s arrastrando el lienzo 3D
  await w(1500);
  r.cps = null; r.llamadas = null; r.triangulos = null; r.textura_px = null;
  if (!P.sin3d) {
    // giro con toques reales de CDP (un dedo que arrastra 3 s sobre el lienzo 3D, abajo a la izquierda, donde casi siempre
    // hay mesa y no un control); la página cuenta los cuadros 3D dibujados mientras tanto
    const q = JSON.parse(await ev(`JSON.stringify((() => { const gl = [...__gl.lienzos].filter((c) => c.isConnected && c.getBoundingClientRect().width > 0).sort((a, b) => b.width * b.height - a.width * a.height)[0];
      if (!gl) return { sin: true }; window.__gl3d = gl; const b = gl.getBoundingClientRect(); return { x: b.left + b.width * 0.18, y: b.top + b.height * 0.72, w: b.width }; })())`));
    if (!q.sin) {
      // la bienvenida (primera visita) tapa el lienzo: se salta como lo haría el alumno
      if (await ev("(() => { const b = document.getElementById('bienvenida-saltar'); if (b && b.offsetParent) { b.click(); return true; } return false; })()")) await w(800);
      if (await ev("(() => { const b = document.querySelector('#misterio button[value=explorar]'); b?.click(); return !!b; })()")) await w(400);      // y el misterio, donde lo hay
      await ev("__gl.cuadros = []; __gl.grabando = true; window.__t0giro = performance.now(); true");
      await cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: q.x, y: q.y }] });
      const t0 = Date.now();
      for (let k = 1; Date.now() - t0 < 3000; k++) {
        const t = Date.now() - t0;
        await cdp("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: q.x + Math.sin(t / 500) * q.w * 0.25, y: q.y + Math.sin(t / 700) * 20 }] });
        await w(40);
      }
      await cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      const g = JSON.parse(await ev(`JSON.stringify((() => { __gl.grabando = false; const gl = window.__gl3d, area = gl.width * gl.height, ms = performance.now() - __t0giro;
        const mios = __gl.cuadros.map((c) => c.find((s) => s.lienzo === area)).filter(Boolean);
        const otros = __gl.cuadros.map((c) => c.filter((s) => s.lienzo !== area)).filter((c) => c.length);
        return { otros: otros.length, otrosLlamadas: Math.max(0, ...otros.map((c) => c.reduce((a, s) => a + s.llamadas, 0))), dibujados: mios.length, ms, llamadas: Math.max(0, ...mios.map((s) => s.llamadas)), triangulos: Math.round(Math.max(0, ...mios.map((s) => s.triangulos))), textura: __gl.tex.get(gl) || 0, lienzo: [gl.width, gl.height] }; })())`));
      Object.assign(r, { cps: Math.round(g.dibujados / (g.ms / 1000)), otros_lienzos: g.otros ? `${g.otros} cuadros, ${g.otrosLlamadas} llamadas` : undefined, llamadas: g.llamadas, triangulos: g.triangulos, textura_px: g.textura, lienzo: g.lienzo.join("×") });
      r.calidad_tras_girar = await ev("window.__calidad?.nivel || null");
    }
  }
  r.errores = errores.length;
  if (errores.length) r.error = errores[0].split("\n")[0].slice(0, 160);
  juzgar(r, P, calidad);
  console.log((r.fuera.length ? "FUERA " : "ok    ") + JSON.stringify(r));
  return r;
}
function juzgar(r, P, calidad) {                  // presupuesto
  const B = PRESUPUESTO, f = [];
  if (!r.arranque_ms || r.arranque_ms >= B.arranque_ms) f.push(`arranque ${r.arranque_ms ?? "sin listo"} ms`);
  if (calidad === "ligera" && !P.sin3d && (r.cps ?? 0) < B.cps_ligera) f.push(`${r.cps} cps al girar`);
  if (r.glb_kb >= B.glb_kb) f.push(`GLB ${r.glb_kb} KB`);
  if ((r.textura_px || 0) > B.textura_px) f.push(`textura ${r.textura_px} px`);
  if ((r.triangulos || 0) > B.triangulos) f.push(`${r.triangulos} triángulos`);
  if ((r.llamadas || 0) > B.llamadas) f.push(`${r.llamadas} llamadas`);
  if (r.errores) f.push(`${r.errores} errores`);
  r.fuera = f;
}

const R = [];
try {
  const N = Math.max(1, +(process.env.CORRIDAS || 1)), mediana = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
  for (const p of LISTA) for (const c of CALIDADES) {
    const rs = []; for (let k = 0; k < N; k++) rs.push(await medir(p, c));
    if (N === 1) { R.push(rs[0]); continue; }
    // varias corridas: cuenta la mediana del arranque y la de los cuadros por segundo; lo demás, de la corrida mediana
    const ms = rs.map((x) => x.arranque_ms ?? 1e9), r = { ...rs.find((x) => (x.arranque_ms ?? 1e9) === mediana(ms)) };
    r.corridas = rs.map((x) => x.arranque_ms);
    if (r.cps != null) r.cps = mediana(rs.map((x) => x.cps ?? 0));
    r.errores = Math.max(...rs.map((x) => x.errores));
    juzgar(r, PIEZAS[p], c);
    console.log("mediana " + JSON.stringify(r));
    R.push(r);
  }
} finally { ws.close(); ch.kill(); srv.close(); }

if (process.env.ESCRIBIR) {
  const f = join(REPO, "docs", "rendimiento.md"), previo = (() => { try { return readFileSync(f, "utf8"); } catch { return ""; } })();
  const fila = (r) => `| ${r.pieza} | ${r.carril} | ${r.calidad}${r.calidad_real && r.calidad_real !== r.calidad ? ` (${r.calidad_real})` : ""} | ${r.arranque_ms != null ? (r.arranque_ms / 1000).toFixed(1) + " s" : "—"}${r.corridas ? ` (${r.corridas.map((x) => x != null ? (x / 1000).toFixed(1) : "—").join(" · ")})` : ""} | ${r.portada_ms != null ? (r.portada_ms / 1000).toFixed(1) + " s" : "—"} | ${r.pedidos} | ${r.kb_total} | ${r.glb_kb} | ${r.cps ?? "—"} | ${r.llamadas ?? "—"} | ${r.triangulos?.toLocaleString("es-MX") ?? "—"} | ${r.textura_px ?? "—"} | ${r.fuera.length ? "**" + r.fuera.join(", ") + "**" : "ok"} |`;
  const tabla = ["| Pieza | Carril | Calidad | Arranque | Portada | Pedidos | KB bajados | GLB KB | Cuadros/s al girar | Llamadas | Triángulos | Textura px | Presupuesto |", "|---|---|---|---|---|---|---|---|---|---|---|---|---|", ...R.map(fila)].join("\n");
  const marca = ["<!-- tabla de medir-arranque.mjs -->", "<!-- fin de la tabla -->"];
  const bloque = `${marca[0]}\nMedido el ${new Date().toLocaleDateString("es-MX", { day: "numeric", month: "short", year: "numeric" })} a las ${new Date().toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" })} · CPU ×${CPU} · GPU por software · 390 × 844 @3 · ${process.env.SIN_RED ? "sin red simulada" : "3G simulada"} · ${H2 ? "HTTP/2" : "HTTP/1.1"}\n\n${tabla}\n${marca[1]}`;
  const nuevo = previo.includes(marca[0]) ? previo.replace(new RegExp(`${marca[0]}[\\s\\S]*?${marca[1]}`), bloque) : `${previo}\n${bloque}\n`;
  writeFileSync(f, nuevo); console.log("tabla en", f);
}
const fuera = R.filter((r) => r.fuera.length);
console.log(fuera.length ? `FUERA DEL PRESUPUESTO: ${fuera.length} de ${R.length}` : `todo dentro del presupuesto (${R.length})`);
process.exit(fuera.length ? 1 : 0);
