// Dueño único de «abrir Chrome para una suite» (docs/arquitectura.md, lecciones 15). Uso:
//   import { abrirChrome } from ".../kit-instrumentos/fuentes/chrome-temporal.mjs";
//   const ch = abrirChrome(["--headless=new", "--remote-debugging-port=9337", ..., "about:blank"]);  // sin --user-data-dir
// Devuelve el proceso de Chrome (ch.kill() sigue sirviendo). El perfil temporal (%TEMP%/cdp-*, ~200 MB) se borra siempre:
//   - al salir el proceso: fin normal, process.exit, excepción sin atrapar, Ctrl+C, cerrar la consola;
//   - si a node lo matan de golpe (taskkill /F, tiempo agotado del lanzador): un guardián aparte ve que el proceso murió,
//     mata a Chrome y borra el perfil;
//   - lo que aun así quede (corte de luz, o Chrome que no soltó sus archivos a tiempo) lo borra la siguiente suite: al
//     abrir Chrome se borran los cdp-* de más de 30 min que ningún Chrome vivo esté usando, y los scoped_dir<pid>_* de
//     más de 30 min cuyo proceso ya no existe (los deja Chrome cuando lo matan de golpe). Lo que no se pueda borrar se
//     avisa con su nombre. 23 dic 2026: con la regla anterior (2 h, solo cdp-*, sin avisar) se juntaron 126 carpetas y
//     el disco bajó de 20 GB: ninguna suite corría en la PC.
// Antes de abrir Chrome revisa el disco: con menos de 20 GB libres la suite no corre y dice por qué.
import { execFileSync, spawn } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync, statSync, statfsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const VIEJO_MS = 30 * 60e3, MUY_VIEJO_MS = 2 * 3600e3, MIN_LIBRE_GB = +(process.env.MIN_LIBRE_GB || 20);   // variable: la prueba del aviso y la integración continua
const abiertos = [];

// los perfiles cdp-* que algún Chrome vivo tiene abiertos; null si no se pudo preguntar (entonces solo se borra lo de más de 2 h)
function perfilesVivos() {
  try {
    const s = execFileSync("powershell", ["-NoProfile", "-Command", "Get-CimInstance Win32_Process -Filter \"Name='chrome.exe'\" | ForEach-Object { $_.CommandLine }"],
      { encoding: "utf8", timeout: 20000, stdio: ["ignore", "pipe", "ignore"] });
    return new Set(s.match(/cdp-[\w-]+/g) || []);
  } catch { return null; }
}
const vive = (pid) => { try { process.kill(pid, 0); return true; } catch (e) { return /** @type {any} */ (e).code === "EPERM"; } };
// borra los perfiles viejos sin proceso vivo. Devuelve cuántos borró; en `avisos` (si se pasa) deja los que no pudo
export function limpiarViejos(dir = tmpdir(), viejo = VIEJO_MS, avisos = []) {
  let n = 0, vivos;
  for (const d of readdirSync(dir)) {
    const cdp = d.startsWith("cdp-"), sc = d.match(/^scoped_dir(\d+)_/);
    if (!cdp && !sc) continue;
    const p = join(dir, d);
    try {
      const edad = Date.now() - statSync(p).mtimeMs;
      if (edad <= viejo) continue;
      if (sc && vive(+sc[1])) continue;                                   // su Chrome (el de las suites o el de Gato) sigue abierto
      if (cdp) { if (vivos === undefined) vivos = perfilesVivos(); if (vivos ? vivos.has(d) : edad <= Math.max(viejo, MUY_VIEJO_MS)) continue; }
      rmSync(p, { recursive: true, force: true, maxRetries: 5 }); n++;
    } catch (e) { avisos.push(`${d} (${/** @type {any} */ (e).code || /** @type {any} */ (e).message})`); }
  }
  return n;
}

export function libreGB(dir = tmpdir()) { const s = statfsSync(dir); return (s.bavail * s.bsize) / 1e9; }

function matar(pid) { try { execFileSync("taskkill", ["/PID", String(pid), "/T", "/F"], { stdio: "ignore" }); } catch {} }
function cerrarTodo() {
  for (const { ch, perfil } of abiertos.splice(0)) {
    if (ch.exitCode === null) matar(ch.pid);
    // Chrome suelta los archivos tarde. Si no se pudo, se avisa y sigue con los demás: lo borra la siguiente suite
    try { rmSync(perfil, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch (e) { console.error(`chrome-temporal: no pude borrar el perfil ${perfil} (${/** @type {any} */ (e).code || e}); lo borrará la siguiente suite`); }
  }
}

let primera = true;
export function abrirChrome(args, opciones = {}) {
  if (primera) {
    primera = false;
    const avisos = [], borrados = limpiarViejos(tmpdir(), VIEJO_MS, avisos);
    if (borrados) console.log(`chrome-temporal: borré ${borrados} carpetas temporales de Chrome (cdp-* y scoped_dir*) de más de 30 min sin proceso vivo`);
    if (avisos.length) console.error(`chrome-temporal: NO pude borrar ${avisos.length} carpetas temporales viejas: ${avisos.slice(0, 8).join(", ")}${avisos.length > 8 ? "…" : ""}`);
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
