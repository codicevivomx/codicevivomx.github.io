// miniaturas.mjs — Genera las miniaturas propias de la Biblioteca (plantilla/biblioteca/miniaturas/*.webp) en Chrome sin
// ventana (CDP, sin dependencias; Node ≥ 22). Carril B: puerto 8002.
//   · herramientas: recortes de plantilla/modelos/taller/herramientas-heroe.png (tres paneles)
//   · retos: captura de la portada de cada reto
//     node plantilla/biblioteca/pruebas/miniaturas.mjs
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const SALIDA = join(REPO, "plantilla", "biblioteca", "miniaturas");
const PUERTO = +(process.env.PUERTO || 8002);
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".json": "application/json",
  ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png", ".mp4": "video/mp4" };
const srv = createServer((q, r) => {
  const f = join(REPO, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"));
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 120000);
const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), "cdp-b-"))}`, "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
const w = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 40 && !ws; i++) {
  try { const l = await (await fetch(`http://127.0.0.1:${PUERTO + 1336}/json`)).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {}
  await w(250);
}
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map();
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const cdp = (method, params = {}) => new Promise((r) => { const n = ++id; pend.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
const js = async (expr) => (await cdp("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true })).result.result.value;
await cdp("Page.enable");
const base = `http://localhost:${PUERTO}/`;
const guarda = (nombre, b64) => { const d = Buffer.from(b64, "base64"); writeFileSync(join(SALIDA, nombre + ".webp"), d); console.log(nombre + ".webp", Math.round(d.length / 1024) + " KB"); };

// herramientas: tres paneles del tablero (cronómetro, computadora, altímetro), completos y centrados en 480 × 360 sobre su propio fondo desenfocado
await cdp("Page.navigate", { url: base + "plantilla/biblioteca/" }); await w(800);
const RECORTES = { cronometro: [0, 150, 534, 680], "computadora-de-salto": [556, 240, 500, 640], altimetro: [1080, 230, 522, 660] };
for (const [nombre, [x, y, an, al]] of Object.entries(RECORTES)) {
  guarda(nombre, await js(`(async () => { const i = new Image(); i.src = "${base}plantilla/modelos/taller/herramientas-heroe.png"; await i.decode();
    const c = document.createElement("canvas"); c.width = 480; c.height = 360; const g = c.getContext("2d"); g.filter = "blur(18px)"; g.drawImage(i, ${x}, ${y}, ${an}, ${al}, -40, -40, 560, 440); g.filter = "none";
    const a = 360 * ${an} / ${al}; g.drawImage(i, ${x}, ${y}, ${an}, ${al}, (480 - a) / 2, 0, a, 360);
    return c.toDataURL("image/webp", 0.82).split(",")[1]; })()`));
}
// color del papel de las figuras SVG (para el fondo del marco de la miniatura)
console.log("papel de las figuras:", await js(`(async () => { const i = new Image(); i.src = "${base}contenido/fisica/img/ondas.svg"; await i.decode();
  const c = document.createElement("canvas"); c.width = 8; c.height = 8; const g = c.getContext("2d"); g.drawImage(i, 0, 0, 16, 16, 0, 0, 8, 8);
  return [...g.getImageData(1, 1, 1, 1).data].join(","); })()`));

// retos: portada de cada uno a 800 × 600 → 480 × 360
await cdp("Emulation.setDeviceMetricsOverride", { width: 800, height: 600, deviceScaleFactor: 0.6, mobile: false });
for (const reto of ["esquiador", "catapulta"]) {
  await cdp("Page.navigate", { url: base + `retos/${reto}/` }); await w(3500);
  const caja = await js(`(() => { const e = document.querySelector("[data-juego] svg, [data-juego] canvas, [data-juego]"); if (!e) return null; e.scrollIntoView({ block: "center" }); const r = e.getBoundingClientRect(); return { x: r.x, y: r.y + scrollY, w: r.width, h: r.height, t: e.tagName + "." + e.className }; })()`);
  console.log(reto, JSON.stringify(caja));
  let clip;
  if (caja && caja.w > 200) { const al = Math.min(caja.h, caja.w * 0.75), an = al / 0.75; clip = { x: caja.x + (caja.w - an) / 2, y: caja.y, width: an, height: al, scale: 480 / an / 0.6 }; }
  const r = await cdp("Page.captureScreenshot", { format: "webp", quality: 82, captureBeyondViewport: true, clip });
  guarda("reto-" + reto, r.result.data);
}
ch.kill(); srv.close(); process.exit(0);
