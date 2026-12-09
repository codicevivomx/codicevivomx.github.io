// SIN USO desde el 9 dic: la portada sale de Blender (ESTEREO_PORTADA en modelar.py, estándar §14). Se conserva por si hace falta una captura de la página.
// portada del estereoscópico con fondo transparente: abre la página con ?captura=portada y guarda el canvas (alfa) como webp
// (antes era una captura de pantalla con el fondo oscuro de la página; ahora el fondo es transparente, como las de comun_c.portada)
// uso: node plantilla/modelos/estereoscopio/fuentes/portada-estereo.mjs [repo] [salida.png]
//   y luego: ffmpeg -i salida.png -c:v libwebp -quality 82 -pix_fmt yuva420p plantilla/interactivos/estereoscopio/portada.webp
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdtempSync, readFile, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join } from "node:path";
const REPO = process.argv[2] || process.cwd(), SAL = process.argv[3] || "portada-estereo.png";
const SITIO = join(REPO, "plantilla", "interactivos");
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".glb": "model/gltf-binary", ".webp": "image/webp", ".json": "application/json", ".woff2": "font/woff2" };
const srv = createServer((q, r) => { const f = join(SITIO, decodeURIComponent(q.url.split("?")[0])); readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": T[extname(f)] || "application/octet-stream" }); r.end(d); }); }).listen(8014);
const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=9398", `--user-data-dir=${mkdtempSync(join(tmpdir(), "cdp-"))}`, "--hide-scrollbars", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "about:blank"], { stdio: "ignore" });
const w = (ms) => new Promise((r) => setTimeout(r, ms)); let ws;
for (let i = 0; i < 40 && !ws; i++) { try { const l = await (await fetch("http://127.0.0.1:9398/json")).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} await w(250); }
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map();
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (x) => { const r = (await cdp("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true })).result; return r.exceptionDetails ? "EXC " + (r.exceptionDetails.exception?.description || r.exceptionDetails.text) : r.result.value; };
await cdp("Runtime.enable"); await cdp("Page.enable");
await cdp("Emulation.setDeviceMetricsOverride", { width: +(process.env.ANCHO || 720), height: +(process.env.ALTO || 900), deviceScaleFactor: 1, mobile: false });
await cdp("Page.navigate", { url: "http://localhost:8014/estereoscopio/index.html?captura=portada" });
for (let i = 0; i < 60; i++) { if (await ev("!!window.__estereo && __estereo.listo()") === true) break; await w(400); }
await w(2500);
console.log("canvas", await ev("(() => { const c = document.querySelector('canvas'); return [c.width, c.height, c.clientWidth, c.clientHeight]; })()"));
const url = await ev("document.querySelector('canvas').toDataURL('image/png')");
writeFileSync(SAL, Buffer.from(url.split(",")[1], "base64"));
ch.kill(); srv.close(); process.exit(0);
