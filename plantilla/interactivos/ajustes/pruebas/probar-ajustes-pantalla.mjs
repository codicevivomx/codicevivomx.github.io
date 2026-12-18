// Uso (con el semáforo, desde la raíz del repo):
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-ajustes-pantalla" "node plantilla/interactivos/ajustes/pruebas/probar-ajustes-pantalla.mjs <raíz servida> <carpeta de capturas> <repo>"
// <raíz servida>: el repo, una vez fusionado el kit de A (ollin/lugares.js); hasta entonces, una copia de su rama con
// estos archivos encima (git archive origin/demo/microscopio plantilla/interactivos/kit | tar -x -C <raíz>).
// Prueba de la pantalla de Ajustes (kit/ajustes-pantalla.js) sobre una copia de la rama de A. Uso: node … <raíz servida> <salida> <repo B>
import { createServer } from "node:http";
import { readFile, writeFileSync } from "node:fs";
import { extname, join } from "node:path";
import { pathToFileURL } from "node:url";
const [RAIZ, SAL, REPO] = process.argv.slice(2);
const { abrirChrome } = await import(pathToFileURL(join(REPO, "plantilla/modelos/kit-instrumentos/fuentes/chrome-temporal.mjs")));
const PUERTO = 8051, T = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".woff2": "font/woff2" };
const srv = createServer((q, r) => { const f = join(RAIZ, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"));
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": T[extname(f)] || "application/octet-stream" }); r.end(d); }); }).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 150000);
const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${PUERTO + 1000}`, "about:blank"]);
const w = (ms) => new Promise((r) => setTimeout(r, ms));
let ws; for (let i = 0; i < 60 && !ws; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PUERTO + 1000}/json`)).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} await w(250); }
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(), consola = [];
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === "Runtime.exceptionThrown") consola.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(m.params.type)) consola.push(m.params.type + ": " + m.params.args.map((a) => a.value ?? a.description).join(" ")); });
const cdp = (method, params = {}) => new Promise((r) => { const n = ++id; pend.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
const js = async (x) => { const r = await cdp("Runtime.evaluate", { expression: x, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw new Error(x.slice(0, 80) + " → " + (r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text)); return r.result.result.value; };
await cdp("Runtime.enable"); await cdp("Page.enable");
const fallas = [], ok = (c, m) => { if (!c) fallas.push(m); };
const tecla = (key) => js(`document.dispatchEvent(new KeyboardEvent("keydown",{key:${JSON.stringify(key)},bubbles:true}))`);
const URL_ = `http://localhost:${PUERTO}/plantilla/interactivos/ajustes/`;
async function ir(W, H, q = "", antes = "") {
  await cdp("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: W < 600 });
  await cdp("Page.navigate", { url: "about:blank" }); await w(100);
  await cdp("Page.navigate", { url: URL_ + q }); await w(700);
  if (antes) { await js(antes); await cdp("Page.reload"); await w(700); }
  await js("new Promise(r=>{const t=()=>document.documentElement.dataset.listo?r():setTimeout(t,50);t()})"); await w(400);
}
const foto = async (n) => { const f = await cdp("Page.captureScreenshot", { format: "png" }); writeFileSync(join(SAL, `ajp-${n}.png`), Buffer.from(f.result.data, "base64")); };
const medida = () => js(`(()=>{const p=document.querySelector(".cv-aj"),pr=p.getBoundingClientRect();const fuera=[...p.querySelectorAll("button,select,input,.cv-aj-valor")].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>pr.right+1||r.left<pr.left-1)}).map(e=>e.textContent.trim().slice(0,20));
  const chicos=[...p.querySelectorAll("button,select,summary,a")].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height<43.5}).map(e=>e.textContent.trim().slice(0,20));
  return {abierto:!p.hidden, ancho:Math.round(pr.width), alto:Math.round(pr.height), letra:getComputedStyle(p.querySelector(".cv-aj-nombre")).fontSize, fuera, chicos, renglones:[...p.querySelectorAll(".cv-aj-renglon")].filter(e=>e.checkVisibility()).map(e=>e.querySelector(".cv-aj-nombre").textContent)}})()`);
const guardado = () => js(`JSON.parse(localStorage.getItem("codice-ajustes")||"{}")`);

// 1. cel: abre solo, pestañas, letra grande, ciudad, avanzadas
await ir(390, 844, "", "localStorage.clear()");
let m = await medida(); console.log("cel", JSON.stringify(m));
ok(m.abierto, "cel: no abrió"); ok(!m.fuera.length, "cel: fuera del panel " + m.fuera); ok(!m.chicos.length, "cel: botones de menos de 44 px " + m.chicos);
ok(m.renglones.join() === "Letra,Contraste,Colores,Movimiento", "cel: renglones de «Ver» " + m.renglones);
await foto("cel");
await js(`document.querySelector('[data-k=letraGrande] .cv-aj-renglon').click(); document.querySelector('[data-k=letraGrande] [data-v=true]').click()`); await w(150);
ok(await js(`document.documentElement.dataset.letraGrande === "si"`), "letra grande no llegó a <html>");
ok((await guardado()).letraGrande === true, "letra grande no se guardó");
await js(`document.querySelector('.cv-aj-pestanas [data-g=laboratorio]').click()`); await w(150);
m = await medida(); ok(m.renglones.join() === "¿Dónde estás?", "cel: renglones de «Laboratorio» " + m.renglones);
const nLug = await js(`document.querySelectorAll('[data-k=ciudad] option').length`); ok(nLug > 10, "pocos lugares en la lista: " + nLug + " (¿cargó ollin/lugares.js?)");
await js(`(()=>{document.querySelector('[data-k=ciudad] .cv-aj-renglon').click();const s=document.querySelector('[data-k=ciudad] select');const o=[...s.options].find(o=>/Toluca/.test(o.text));s.value=o.value;s.dispatchEvent(new Event("change",{bubbles:true}))})()`); await w(150);
const ciu = (await guardado()).ciudad; ok(typeof ciu === "string" && /toluca/i.test(ciu), "la ciudad no se guardó: " + ciu);
ok(/Toluca/.test(await js(`document.querySelector('[data-k=ciudad] .cv-aj-valor').textContent`)), "no muestra la ciudad recordada");
await js(`document.querySelector('.cv-aj-avanzadas summary').click()`); await w(100);
await js(`document.querySelector('[data-k=calidad] .cv-aj-renglon').click(); document.querySelector('[data-k=calidad] [data-v=ligera]').click()`); await w(150);
ok((await guardado()).calidad === "ligera", "calidad forzada no se guardó");
await foto("cel-laboratorio");
// recordado al recargar (solo en el aparato)
await cdp("Page.reload"); await w(900);
ok(await js(`document.documentElement.dataset.letraGrande === "si"`), "letra grande no sobrevivió a recargar");
ok(/Toluca/.test(await js(`(document.querySelector('.cv-aj-pestanas [data-g=laboratorio]').click(), document.querySelector('[data-k=ciudad] .cv-aj-valor').textContent)`)), "la ciudad no sobrevivió a recargar");

// 2. computadora: panel lateral, todo a la vista; teclado: Esc, «,», flechas
await ir(1440, 900, "?autor", "localStorage.clear()");
m = await medida(); console.log("pc", JSON.stringify(m));
ok(m.ancho <= 450 && m.alto >= 880, "pc: no es panel lateral " + m.ancho + "×" + m.alto);
ok(m.renglones.includes("Vetos"), "pc: con ?autor no salen los vetos");
ok(!m.renglones.includes("Calidad"), "pc: calidad no está escondida en Avanzadas");
ok(!m.fuera.length, "pc: fuera del panel " + m.fuera);
await foto("pc");
await tecla("Escape"); await w(300); ok(await js(`document.querySelector(".cv-aj").hidden`), "Esc no cerró");
await tecla(","); await w(300); ok(!(await js(`document.querySelector(".cv-aj").hidden`)), "«,» no abrió");
await js(`document.querySelector('[data-k=reducirMovimiento] .cv-aj-renglon').focus()`);
await tecla("ArrowRight"); await w(100); ok((await guardado()).reducirMovimiento === "si", "→ no cambió el movimiento: " + (await guardado()).reducirMovimiento);
ok(await js(`document.documentElement.dataset.movimientoReducido === "si"`), "movimiento reducido no llegó a <html>");
await tecla("ArrowDown"); ok(/Estilo de mano/.test(await js(`document.activeElement.textContent`)), "↓ no pasó al siguiente renglón: " + await js(`document.activeElement.textContent`));
await tecla("ArrowRight"); await w(100); const estilo = (await guardado()).estiloMano; ok(estilo && estilo !== "holograma", "→ no cambió el estilo de mano");

// colores (clave de A): → cambia a rojo-verde, llega a <html> y cambia el color de aviso
const bienAntes = await js(`getComputedStyle(document.documentElement).getPropertyValue("--cv-bien").trim()`);
await js(`document.querySelector('[data-k=colores] .cv-aj-renglon').focus()`);
await tecla("ArrowRight"); await w(100);
ok((await guardado()).colores === "rojo-verde", "→ no cambió los colores: " + (await guardado()).colores);
ok(await js(`document.documentElement.dataset.colores === "rojo-verde"`), "colores no llegó a <html>");
const bienDespues = await js(`getComputedStyle(document.documentElement).getPropertyValue("--cv-bien").trim()`);
ok(bienAntes && bienDespues && bienAntes !== bienDespues, "--cv-bien no cambió con rojo-verde: " + bienAntes + " → " + bienDespues);
console.log("colores", bienAntes, "→", bienDespues);
// 3. «Preparar para proyector» y modo clase (1920): panel al centro y letra grande
await ir(1920, 1080, "", "localStorage.clear()");
await js(`document.querySelector('.cv-aj-preparar').click()`); await w(400);
let g = await guardado(); ok(g.modoClase === true && g.letraGrande === true && g.altoContraste === true, "preparar no aplicó el paquete " + JSON.stringify(g));
const quitaMano = await js(`document.documentElement.dataset.modoClase === "si"`); ok(quitaMano, "preparar no quitó la mano (modo clase)");
m = await medida(); console.log("proyector", JSON.stringify(m), "quita la mano:", quitaMano);
ok(parseFloat(m.letra) >= 26, "proyector: letra de " + m.letra);
ok(m.ancho < 1400 && m.ancho > 1000, "proyector: el panel no está al centro " + m.ancho);
await foto("proyector");
await js(`document.querySelector('.cv-aj-preparar').click()`); await w(300);
g = await guardado(); ok(!g.modoClase && !g.letraGrande && !g.altoContraste, "deshacer no regresó " + JSON.stringify(g));
await js(`document.querySelector('.cv-aj-restablecer').click()`); await w(200);
console.log(JSON.stringify({ quitaMano, fallas, consola }, null, 1));
ch.kill?.(); srv.close(); process.exit(fallas.length || consola.some((c) => !/sin almacenamiento/.test(c)) ? 1 : 0);
