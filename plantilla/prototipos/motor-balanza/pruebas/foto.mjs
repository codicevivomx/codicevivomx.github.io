// node pruebas/foto.mjs salida.png "pieza=farol&motor=hoy" [ancho alto dpr] · varias: pares salida consulta separados por «--»
import { chromium } from "/opt/npm-tools/node_modules/playwright/index.mjs";
import http from "node:http"; import { readFile } from "node:fs/promises"; import { join, extname } from "node:path"; import { fileURLToPath } from "node:url";
const raiz = join(fileURLToPath(import.meta.url), "../../../../.."), tipos = { ".js": "text/javascript", ".mjs": "text/javascript", ".html": "text/html", ".json": "application/json", ".css": "text/css", ".webp": "image/webp", ".glb": "model/gltf-binary", ".woff2": "font/woff2" };
const s = http.createServer(async (q, r) => { try { const p = decodeURIComponent(q.url.split("?")[0]), b = await readFile(join(raiz, p)); r.writeHead(200, { "content-type": tipos[extname(p)] || "application/octet-stream" }); r.end(b); } catch { r.writeHead(404); r.end(); } }).listen(0);
const puerto = s.address().port, a = process.argv.slice(2), W = +(process.env.W || 433), H = +(process.env.H || 872), D = +(process.env.D || 1);
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"] });
const c = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: D });
for (let i = 0; i < a.length; i += 2) { const p = await c.newPage(), err = []; p.on("pageerror", (e) => err.push(String(e).slice(0, 600))); p.on("console", (m) => { if (["error", "warning"].includes(m.type()) && !/GPU stall|404/.test(m.text())) err.push(m.text().slice(0, 1800)); });
  await p.goto(`http://localhost:${puerto}/plantilla/prototipos/motor-balanza/${a[i + 1].includes(".html") ? a[i + 1] : "prueba.html?" + a[i + 1]}`); const ok = await p.waitForFunction(() => window.__listo, null, { timeout: 280000 }).then((x) => x.jsonValue(), (e) => String(e).slice(0, 100)); if (ok.ms) await p.screenshot({ path: a[i], timeout: 60000 }); console.log(a[i], JSON.stringify(ok), err.slice(0, 3).join("\n")); await p.close(); }
await b.close(); s.close();
