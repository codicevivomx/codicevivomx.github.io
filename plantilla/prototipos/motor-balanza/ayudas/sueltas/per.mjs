// uso: node per.mjs raiz freno_ms
import { chromium } from "/opt/npm-tools/node_modules/playwright/index.mjs"; import http from "node:http"; import { readFile } from "node:fs/promises"; import { join, extname } from "node:path";
const [raiz, freno] = process.argv.slice(2), T = { ".js": "text/javascript", ".html": "text/html", ".css": "text/css", ".json": "application/json", ".woff2": "font/woff2", ".webp": "image/webp" };
const s = http.createServer(async (r, o) => { const p = decodeURIComponent(r.url.split("?")[0]).slice(4); try { const b = await readFile(join(raiz, p)); o.writeHead(200, { "content-type": T[extname(p)] ?? "application/octet-stream" }); o.end(b); } catch { o.writeHead(404); o.end(); } }).listen(0); await new Promise((r) => s.once("listening", r));
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"] }), c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true }), m = await c.newPage();
m.on("pageerror", (e) => console.log("ERROR", e.message));
await m.goto(`http://localhost:${s.address().port}/a/b/index.html?motor=nuevo&calidad=ligera&captura=1&limpia`); await m.waitForFunction(() => globalThis.__balanza?.listo ?? globalThis.__balanza, null, { timeout: 90000 }); await m.waitForTimeout(4000);
const cdp = await c.newCDPSession(m), dedo = (type, x, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y, id: 1 }] });
for (const sentido of [1, -1]) {
  await m.evaluate(() => { __balanza.E.cero = 1.5; const a = document.getElementById("aviso"); if (a) a.hidden = true; __balanza.irA("cero", true); }); await m.waitForTimeout(3500);
  const p = await m.evaluate(() => { const c = __balanza.pantallaControl("girar_cero"); return { x: c.x, y: c.y }; });
  if (+freno) await m.evaluate((f) => { globalThis.__fr = true; globalThis.__av = 0; addEventListener("pointermove", () => globalThis.__av++, true); const g = () => { if (!globalThis.__fr) return; const t = performance.now(); while (performance.now() - t < f); requestAnimationFrame(g); }; g(); }, +freno);
  const W = []; W.push(dedo("touchStart", p.x, p.y + 4)); const esp = (t) => new Promise((r) => setTimeout(r, t)); await esp(60);
  for (let k = 1; k <= 4; k++) { W.push(dedo("touchMove", p.x, p.y + 9 * k)); await esp(28); }
  for (let k = 1; k <= 20; k++) { const g = (90 + sentido * 200 * k / 20) * Math.PI / 180; W.push(dedo("touchMove", p.x + 36 * Math.cos(g), p.y + 36 * Math.sin(g))); await esp(16); }
  await Promise.all(W); await esp(1200); const r = await m.evaluate(() => { globalThis.__fr = false; return { aviso: document.getElementById("aviso")?.hidden ? "" : document.getElementById("aviso")?.textContent.slice(0, 60), cero: +__balanza.E.cero.toFixed(3), avisos: globalThis.__av }; }); console.log("sentido", sentido, JSON.stringify(r)); await dedo("touchEnd"); await m.waitForTimeout(500);
}
await b.close(); s.close();
