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
// Candado de turno (orden de Gato, 24 dic 2026): en la PC compartida solo abre Chrome quien está formado con turno.mjs y tiene el
//   turno vivo; si no, dice con qué comando formarse y sale con 3. En GitHub y en la nube abre sin turno. No hay variable para
//   saltárselo, y no se agrega ninguna sin permiso de Gato. Un guion de sh toma su foto con foto-chrome.mjs, que pasa por aquí.
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, statfsSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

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

// ---- candado de turno. La PC compartida se reconoce por la carpeta donde turno.mjs lleva la fila, no por una variable
const PC_COMPARTIDA = "C:/Users/Gato/Documents", TURNOS = PC_COMPARTIDA + "/semaforo-pruebas-turnos", LATIDO_MS = 120e3;
const duerme = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
/** "" si puede abrir Chrome; si no, por qué. Los parámetros son para probar-candado-chrome.mjs; abrirChrome siempre la llama sin ellos.
 * @param {Record<string, string | undefined>} [env] @param {string} [turnos] @param {boolean} [compartida] @param {number} [vueltas] */
export function faltaTurno(env = process.env, turnos = TURNOS, compartida = existsSync(PC_COMPARTIDA), vueltas = 20) {
  if (!compartida) return "";
  if (env.TURNO_RANURA === undefined) return "se corrió directo, sin formarse";
  const carril = env.CARRIL || "A"; let visto = "";                        // turno.mjs hereda su CARRIL a la prueba
  for (let i = 0; i < vueltas; i++) {                                      // el registro se reescribe cada 2 s: si no se alcanza a leer, se vuelve a mirar
    if (i) duerme(250);
    try {
      for (const n of readdirSync(turnos)) {
        if (!n.endsWith(".json")) continue;
        let t = null; try { t = JSON.parse(readFileSync(join(turnos, n), "utf8")); } catch { visto = "no pude leer el registro de turnos"; continue; }
        if (String(t.ranura) !== env.TURNO_RANURA || t.carril !== carril) continue;
        if (!vive(t.pid)) { visto = `el turno del carril ${carril} ya terminó (su proceso, ${t.pid}, no existe)`; continue; }
        if (Date.now() - t.latido > LATIDO_MS) { visto = `el turno del carril ${carril} dejó de dar señales`; continue; }
        return "";
      }
    } catch { /* sin carpeta: nadie tiene turno */ }
  }
  return visto || `el carril ${carril} no tiene un turno vivo`;
}
/** El comando exacto para formarse con lo mismo que se quiso correr. @param {string[]} [argv] @param {string} [cwd] @param {string} [carril] */
export function comoFormarse(argv = process.argv, cwd = process.cwd(), carril = process.env.CARRIL || "TU_LETRA") {
  const corta = (/** @type {string} */ p) => { const r = relative(cwd, p).replace(/\\/g, "/"); return r.startsWith("..") || /^[A-Za-z]:/.test(r) ? resolve(p).replace(/\\/g, "/") : r; };
  const cita = (/** @type {string} */ a) => (/^[\w@%+=:,./-]+$/.test(a) ? a : `'${a.replace(/\\/g, "/")}'`);
  const turno = corta(join(dirname(fileURLToPath(import.meta.url)), "turno.mjs")), guion = argv[1] || "TU_PRUEBA.mjs";
  return `CARRIL=${carril} node ${turno} "${basename(guion).replace(/\.[cm]?js$/, "")}" "${["node", cita(argv[1] ? corta(guion) : guion), ...argv.slice(2).map(cita)].join(" ")}"`;
}

let primera = true;
export function abrirChrome(args, opciones = {}) {
  const falta = faltaTurno();
  if (falta) {
    console.error(`chrome-temporal: no abro Chrome: ${falta}. En esta PC toda prueba con Chrome se forma en la fila.\nCórrela así (en Git Bash, desde ${process.cwd().replace(/\\/g, "/")}):\n\n  ${comoFormarse()}\n\nSi llevaba variables (SOLO=…, SALIDA=…), van dentro de las comillas, antes de «node». La fila se ve con: node turno.mjs --estado`);
    process.exit(3);
  }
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
