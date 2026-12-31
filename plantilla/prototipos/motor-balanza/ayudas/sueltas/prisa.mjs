// tocar con prisa en cada momento de la visita: la capa clara nunca se queda puesta
import { chromium } from "/opt/npm-tools/node_modules/playwright/index.mjs"; import http from "node:http"; import { readFile } from "node:fs/promises"; import { join, extname } from "node:path";
const raiz = process.argv[2], T = { ".js": "text/javascript", ".html": "text/html", ".css": "text/css", ".json": "application/json", ".woff2": "font/woff2", ".webp": "image/webp", ".glb": "model/gltf-binary" };
const s = http.createServer(async (r, o) => { const p = decodeURIComponent(r.url.split("?")[0]).slice(4); try { const b = await readFile(join(raiz, p)); o.writeHead(200, { "content-type": T[extname(p)] || "application/octet-stream" }); o.end(b); } catch { o.writeHead(404); o.end(); } }).listen(0);
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"] }); let mal = 0;
const abre = async (cal) => { const m = await (await b.newContext({ viewport: { width: 433, height: 872 }, isMobile: true, hasTouch: true })).newPage(); m.setDefaultTimeout(60000); m.on("pageerror", (e) => { mal++; console.log("ERROR", e.message); }); await m.goto(`http://localhost:${s.address().port}/a/b/index.html?nivel=${cal}&calidad=${cal}&limpia`); await m.waitForFunction(() => document.getElementById("portada")?.hidden && globalThis.__lab?.esc); return m; };
const fin = async (m, t, fase) => { await m.waitForTimeout(6000); const r = await m.evaluate(() => [document.getElementById("lab-claro").hidden, __lab.fase, __lab.activo, __pesar.vista, document.getElementById("c-tit").textContent]); const ok = r[0] && (!fase || fase.includes(r[1])); if (!ok) mal++; console.log(ok ? "  bien" : "  MAL ", t, JSON.stringify(r)); await m.context().close(); };
const espera = (m, f) => m.waitForFunction((f) => __lab.fase === f, f, { polling: 20 }), clic = (m, q) => m.evaluate((q) => { const x = document.querySelector(q); x?.click(); return !!x; }, q);
for (const cal of ["ligera", "alta"]) {
  { const m = await abre(cal); await clic(m, "[data-mesa=pesar]"); await espera(m, "llegada"); await clic(m, "#cara .pie .principal"); await fin(m, cal + ": «Pesar algo» en cuanto sale", ["trae"]); }
  { const m = await abre(cal); await clic(m, "[data-mesa=pesar]"); await m.waitForTimeout(300); await clic(m, "#cara .pie .boton"); await espera(m, "llegada"); await clic(m, "#cara .pie .principal"); await fin(m, cal + ": Saltar y «Pesar algo»", ["trae"]); }
  { const m = await abre(cal); await clic(m, "[data-mesa=pesar]"); await clic(m, "#lab-rapido"); await fin(m, cal + ": Pesar y Rápido, seguidos"); }
  { const m = await abre(cal); await clic(m, "#lab-rapido"); await clic(m, "#lab-rapido"); await clic(m, "[data-mesa=pesar]"); await fin(m, cal + ": Rápido dos veces y Pesar"); }
  { const m = await abre(cal); await clic(m, "#lab-rapido"); await espera(m, "trabaja"); await m.evaluate(() => { void __lab.vuelve(); void __lab.vuelve(); }); await fin(m, cal + ": volver al laboratorio dos veces", ["cuarto"]); }
  { const m = await abre(cal); await clic(m, "[data-mesa=pesar]"); await espera(m, "llegada"); await m.evaluate(() => void __lab.vuelve()); await fin(m, cal + ": volver en cuanto llega", ["cuarto"]); }
}
console.log(mal ? "FALLAS " + mal : "TODO BIEN"); await b.close(); s.close();
