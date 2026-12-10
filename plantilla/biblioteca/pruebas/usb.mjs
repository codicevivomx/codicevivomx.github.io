// usb.mjs — ¿El plan B del piloto funciona? Arma el paquete USB del microscopio (empaquetar-usb.mjs del carril A) en una
// carpeta temporal, levanta su servidor de Windows (servidor.ps1, PowerShell, sin instalar nada) y abre el microscopio en
// Chrome sin ventana y SIN INTERNET (todo lo que no sea localhost no resuelve). Revisa también que abrir index.html con
// doble clic (file://) no cargue el 3D y lo diga. Solo Windows; sin dependencias (Node ≥ 22).
//     node plantilla/biblioteca/pruebas/usb.mjs
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const fallas = [];
const revisa = (ok, texto) => { console.log((ok ? "  ok  " : "  FALLA  ") + texto); if (!ok) fallas.push(texto); };
const w = (ms) => new Promise((r) => setTimeout(r, ms));
const BASE = mkdtempSync(join(tmpdir(), "usb-b-")), PAQ = join(BASE, "microscopio-usb");
let srv, ch;
const fin = (n) => { try { ch?.kill(); } catch {} try { if (srv) execFileSync("taskkill", ["/pid", String(srv.pid), "/t", "/f"], { stdio: "ignore" }); } catch {}
  try { rmSync(BASE, { recursive: true, force: true }); } catch {} process.exit(n); };
setTimeout(() => { console.log("tiempo agotado"); fin(1); }, 240000);

console.log("paquete");
const salida = execFileSync(process.execPath, [join(REPO, "plantilla/modelos/microscopio/fuentes/empaquetar-usb.mjs"), PAQ], { encoding: "utf8" });
const kb = +(salida.match(/PESO_KB (\d+)/) || [])[1];
revisa(/EXTERNOS ninguno/.test(salida), "el paquete no pide nada de internet");
revisa(["Abrir microscopio (Windows).bat", "servidor.ps1", "LEEME.txt", "microscopio-demo/index.html", "kit"].every((f) => existsSync(join(PAQ, f))), "trae el .bat, el servidor, el LEEME, el microscopio y el kit");
revisa(kb > 0 && kb < 64 * 1024, `cabe en cualquier USB (${(kb / 1024).toFixed(1)} MB)`);

// el servidor como lo abre el .bat, pero sin abrir el navegador
srv = spawn("powershell", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", join(PAQ, "servidor.ps1"), "-SinAbrir"], { stdio: ["ignore", "pipe", "ignore"] });
let url = ""; srv.stdout.on("data", (d) => { const m = String(d).match(/http:\/\/localhost:\d+\/\S+/); if (m) url = m[0]; });
for (let i = 0; i < 80 && !url; i++) await w(250);
revisa(!!url, "el servidor de Windows arranca sin permisos de administrador: " + url);

const P = 9566;
ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", `--remote-debugging-port=${P}`, `--user-data-dir=${join(BASE, "chrome")}`,
  "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost", "about:blank"], { stdio: "ignore" });
let ws;
for (let i = 0; i < 40 && !ws; i++) { try { const l = await (await fetch(`http://127.0.0.1:${P}/json`)).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} await w(250); }
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(); let log = [], pedidas = [];
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === "Runtime.exceptionThrown") log.push("excepción: " + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).slice(0, 120));
  if (m.method === "Network.requestWillBeSent") pedidas.push(m.params.request.url);
  if (m.method === "Network.responseReceived" && m.params.response.status >= 400 && !/favicon\.ico$/.test(m.params.response.url)) log.push(m.params.response.status + " " + m.params.response.url); });
const cdp = (method, params = {}) => new Promise((r) => { const n = ++id; pend.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
const js = async (e) => (await cdp("Runtime.evaluate", { expression: e, returnByValue: true })).result.result?.value;
await cdp("Runtime.enable"); await cdp("Network.enable"); await cdp("Page.enable");
await cdp("Emulation.setDeviceMetricsOverride", { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });
await cdp("Page.addScriptToEvaluateOnNewDocument", { source: "document.addEventListener('microscopio-listo', () => { window.__listo = true; });" });

// abre, toca «Empezar» y espera a que el microscopio avise que está listo (tope 30 s)
async function abrir(u) {
  log = []; pedidas = [];
  await cdp("Page.navigate", { url: u });
  for (let i = 0; i < 120; i++) { if (await js("document.readyState === 'complete' && !!document.getElementById('empezar')")) break; await w(250); }
  await js("document.getElementById('empezar')?.click()");
  const t0 = Date.now();
  for (let i = 0; i < 120; i++) { if (await js("!!window.__listo")) return (Date.now() - t0) / 1000; await w(250); }
  return null;
}

console.log("sin internet, con el servidor del paquete");
const s = await abrir(url);
revisa(s !== null, `el microscopio 3D carga y queda listo (${s?.toFixed(1)} s tras «Empezar»)`);
revisa(pedidas.length > 10 && pedidas.every((u) => u.startsWith("http://localhost:") || u.startsWith("data:") || u.startsWith("blob:")), `todo sale del paquete (${pedidas.length} archivos, ninguno de internet)`);
revisa(log.length === 0, "sin archivos faltantes ni errores" + (log.length ? ": " + [...new Set(log)].slice(0, 5).join(" | ") : ""));
revisa(await js("!document.querySelector('.kit-aviso-error') || !document.querySelector('.kit-aviso-error').checkVisibility()"), "sin el aviso «Algo falló»");

console.log("doble clic en index.html (file://)");
const f = await abrir(pathToFileURL(join(PAQ, "microscopio-demo", "index.html")).href);
revisa(f === null, "con doble clic el 3D no carga (el navegador bloquea los módulos desde archivo)");
revisa(await js("/Abrir microscopio \\(Windows\\)\\.bat/.test(document.body.innerText)"), "y la página dice que se abra «Abrir microscopio (Windows).bat»");

console.log(fallas.length ? `\n${fallas.length} falla(s)` : "\nTodo bien");
fin(fallas.length ? 1 : 0);
