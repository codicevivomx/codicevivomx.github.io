// Dueño único de «abrir Chrome para una suite» (docs/arquitectura.md, lecciones 15). Uso:
//   import { abrirChrome } from ".../kit-instrumentos/fuentes/chrome-temporal.mjs";
//   const ch = abrirChrome(["--headless=new", "--remote-debugging-port=9337", ..., "about:blank"]);  // sin --user-data-dir
// Devuelve el proceso de Chrome (ch.kill() sigue sirviendo). El perfil temporal (%TEMP%/cdp-*, ~200 MB) se borra siempre:
//   - al salir el proceso: fin normal, process.exit, excepción sin atrapar, Ctrl+C, cerrar la consola;
//   - si a node lo matan de golpe (taskkill /F, tiempo agotado del lanzador): un guardián aparte ve que el proceso murió,
//     mata a Chrome y borra el perfil;
//   - lo que aun así quede (corte de luz) lo borra la siguiente suite: al abrir Chrome se borran los cdp-* de más de 2 h.
// Antes de abrir Chrome revisa el disco: con menos de 20 GB libres la suite no corre y dice por qué.
import { execFileSync, spawn } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync, statSync, statfsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const VIEJO_MS = 2 * 3600e3, MIN_LIBRE_GB = +(process.env.MIN_LIBRE_GB || 20);   // variable: la prueba del aviso y la integración continua
const abiertos = [];

export function limpiarViejos(dir = tmpdir(), viejo = VIEJO_MS) {
  let n = 0;
  for (const d of readdirSync(dir)) {
    if (!d.startsWith("cdp-")) continue;
    const p = join(dir, d);
    try { if (Date.now() - statSync(p).mtimeMs > viejo) { rmSync(p, { recursive: true, force: true, maxRetries: 5 }); n++; } } catch {}
  }
  return n;
}

export function libreGB(dir = tmpdir()) { const s = statfsSync(dir); return (s.bavail * s.bsize) / 1e9; }

function matar(pid) { try { execFileSync("taskkill", ["/PID", String(pid), "/T", "/F"], { stdio: "ignore" }); } catch {} }
function cerrarTodo() {
  for (const { ch, perfil } of abiertos.splice(0)) {
    if (ch.exitCode === null) matar(ch.pid);
    rmSync(perfil, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });   // Chrome suelta los archivos tarde
  }
}

let primera = true;
export function abrirChrome(args, opciones = {}) {
  if (primera) {
    primera = false;
    const borrados = limpiarViejos();
    if (borrados) console.log(`chrome-temporal: borré ${borrados} perfiles cdp-* de más de 2 h`);
    const gb = libreGB();
    if (gb < MIN_LIBRE_GB) {
      console.error(`chrome-temporal: la suite no corre: quedan ${gb.toFixed(1)} GB libres en el disco de %TEMP% (mínimo ${MIN_LIBRE_GB}). Libera espacio y vuelve a correrla.`);
      process.exit(3);
    }
    process.on("exit", cerrarTodo);
    for (const s of ["SIGINT", "SIGTERM", "SIGHUP", "SIGBREAK"]) process.on(s, () => process.exit(130));
  }
  const perfil = mkdtempSync(join(tmpdir(), "cdp-"));
  const ch = spawn(CHROME, [`--user-data-dir=${perfil}`, "--mute-audio", ...args], { stdio: "ignore", ...opciones });
  abiertos.push({ ch, perfil });
  // guardián: si node muere sin pasar por «exit», mata a Chrome y borra el perfil (si el perfil ya no está, la salida
  // normal ya limpió y no mata nada: el pid de Chrome pudo reusarse)
  spawn(process.execPath, ["-e", `const [p,c,d]=process.argv.slice(1);const vivo=(x)=>{try{process.kill(+x,0);return true}catch{return false}};
const t=setInterval(()=>{if(vivo(p))return;clearInterval(t);if(!require("fs").existsSync(d))return;try{require("child_process").execFileSync("taskkill",["/PID",c,"/T","/F"],{stdio:"ignore"})}catch{}
try{require("fs").rmSync(d,{recursive:true,force:true,maxRetries:20,retryDelay:250})}catch{}},1000);`, String(process.pid), String(ch.pid), perfil],
  { detached: true, stdio: "ignore", windowsHide: true }).unref();
  return ch;
}
