// turno.mjs [--medida|--exclusivo] [--integracion] <marca> <comando de sh> — semáforo de DOS carriles (24 dic 2026, carril D).
//   node turno.mjs --estado        quién corre, quién espera y desde cuándo
//   marca: expresión regular que distingue MIS procesos de node (p. ej. "medir-arranque|captura-estereo").
//
// Qué pide turno: lo que abre Chrome o Blender. Las pruebas de node sin Chrome ni Blender NO piden turno ni bloquean a nadie.
// HOY CORRE UN SOLO TURNO NORMAL (TURNO_MAX=1 por defecto): con dos a la vez, probar-agarre falló 3 de 16 en la prueba de carga del
//   24 dic (sola pasa 16 de 16). El segundo turno está hecho y probado: se enciende con TURNO_MAX=2 cuando la carga lo permita.
// Turno normal (pruebas funcionales y capturas): hasta TURNO_MAX a la vez, si alcanzan memoria y procesador (TURNO_MEM_GB libres,
//   4 por defecto; procesador por debajo de TURNO_CPU %, 65 por defecto; medido en esta PC de 32 GB y 16 hilos). Tope: 15 min.
// Turno exclusivo (--medida, --exclusivo, o un comando con blender / medir- / cuadros por segundo): corre solo. Tope: 30 min.
//   Al formarse ya no entran pruebas nuevas: espera a que acaben las que corren y pasa.
// Al pasar del tope, turno termina SOLO sus procesos hijos, lo dice, sale con 4 y deja el renglón en el registro.
// Registro vivo: carpeta «semaforo-pruebas-turnos», un archivo por turno con carril, PID, hora y latido. Si el PID ya no existe
//   el turno se libera en la siguiente vuelta (5 s). A un proceso vivo nunca se le quita el turno por edad.
// Cola: carpeta «semaforo-pruebas-cola», una ficha por chat (CARRIL=A…G). Orden de llegada; --integracion (o
//   PRIORIDAD=integracion) y lo exclusivo pasan antes, pero nadie es rebasado más de dos veces.
// Segundo turno: recibe PUERTO y TURNO_DESFASE distintos (probador.mjs los respeta) y no entra si otro turno corre la misma
//   marca; el perfil de Chrome ya es único (chrome-temporal.mjs) y la carpeta de salida es la del carril.
// pc-ocupada.txt (junto al semáforo) y menos de 20 GB libres en el disco: nadie arranca.
// Convive con el turno.mjs anterior: sus fichas se respetan (pasan solas, como exclusivas) y mientras tenga el semáforo nadie
//   entra; mientras corre un turno nuevo, «semaforo-pruebas.txt» dice «v2 · …» y la versión vieja espera.
// Al terminar anota un renglón en «semaforo-pruebas-registro.txt»: carril, marca, duración y cómo salió.
import { spawn, execFileSync } from "node:child_process";
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmdirSync, statSync, statfsSync, unlinkSync, writeFileSync } from "node:fs";
import { cpus, freemem, tmpdir } from "node:os";
import { dirname, join } from "node:path";
const args = process.argv.slice(2), tiene = (f) => { const i = args.indexOf(f); if (i < 0) return false; args.splice(i, 1); return true; };
const estado = tiene("--estado"), medida = tiene("--medida"), pideExclusivo = tiene("--exclusivo");
const integracion = tiene("--integracion") || /^integraci[oó]n$/i.test(process.env.PRIORIDAD || "");
const [marca, comando] = args;
const SUITE = "captura|medir-arranque|probar-|auditar|foto\\.mjs";   // los guiones que la marca debe reconocer
const SEMAFORO = process.env.SEMAFORO || "C:/Users/Gato/Documents/semaforo-pruebas.txt", CARRIL = process.env.CARRIL || "A";
const BASE = SEMAFORO.replace(/\.txt$/i, ""), COLA = process.env.COLA || BASE + "-cola", TURNOS = BASE + "-turnos", REGISTRO = BASE + "-registro.txt";
const PC_OCUPADA = process.env.PC_OCUPADA || join(dirname(SEMAFORO), "pc-ocupada.txt");
const PAUSA = +(process.env.TURNO_PAUSA_MS || 5000), MAX = +(process.env.TURNO_MAX || 1);
const MEM_GB = +(process.env.TURNO_MEM_GB ?? 4), CPU_MAX = +(process.env.TURNO_CPU ?? 65), DISCO_GB = +(process.env.TURNO_DISCO_GB ?? 20);
const w = (ms) => new Promise((r) => setTimeout(r, ms)), hora = (t = Date.now()) => new Date(t).toLocaleTimeString("es-MX", { hour12: false });
const hace = (t) => { const s = Math.round((Date.now() - t) / 1000); return s < 90 ? s + " s" : Math.round(s / 60) + " min"; };
const vivo = (pid) => { try { process.kill(pid, 0); return true; } catch (err) { return /** @type {any} */ (err).code === "EPERM"; } };
const lee = (f) => { try { return readFileSync(f, "utf8"); } catch { return ""; } };
const pcOcupada = () => { try { return existsSync(PC_OCUPADA); } catch { return false; } };
const discoGB = () => { try { const s = statfsSync(tmpdir()); return (s.bavail * s.bsize) / 1e9; } catch { return Infinity; } };
async function cpuPct() { const m = () => cpus().reduce((a, c) => { const t = Object.values(c.times).reduce((x, y) => x + y, 0); return [a[0] + t - c.times.idle, a[1] + t]; }, [0, 0]); const a = m(); await w(1200); const b = m(); return b[1] > a[1] ? Math.round(100 * (b[0] - a[0]) / (b[1] - a[1])) : 0; }

// ---- el registro de turnos que corren y la cola de los que esperan
/** @returns {any[]} */
function leerTurnos() {
  const r = [];
  try { for (const n of readdirSync(TURNOS)) { if (!n.endsWith(".json")) continue;
    let t = null; for (let i = 0; i < 5 && !t; i++) { try { t = JSON.parse(lee(join(TURNOS, n))); } catch { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 40); } }   // a medio escribir: se vuelve a leer
    if (!t) { try { if (Date.now() - statSync(join(TURNOS, n)).mtimeMs > 10000) unlinkSync(join(TURNOS, n)); } catch {} continue; }
    if (!vivo(t.pid)) { try { unlinkSync(join(TURNOS, n)); } catch {} anotar(`${t.carril} · ${t.marca} · su proceso (${t.pid}) ya no existe: turno liberado`); continue; }
    r.push(t); } } catch { /* sin carpeta: nadie corre */ }
  return r.sort((a, b) => a.hora - b.hora);
}
/** @returns {any[]} */
function leerCola() {
  const r = [];
  try { for (const n of readdirSync(COLA).sort()) {
    const m = n.match(/^(\d+)-(\w+)-(\d+)\.txt$/); if (!m) continue;
    if (!vivo(+m[3])) { try { unlinkSync(join(COLA, n)); } catch {} continue; }
    const txt = lee(join(COLA, n)); let meta = null; try { meta = JSON.parse(txt.split("\n")[1] || ""); } catch { /* ficha de la versión vieja */ }
    r.push({ llegada: +m[1], carril: m[2], pid: +m[3], texto: txt.split("\n")[0], vieja: !meta, exclusivo: !meta || !!meta.exclusivo, prio: !!meta && (meta.exclusivo || meta.integracion), saltos: meta ? meta.saltos || 0 : 2, marca: meta?.marca || "" });
  } } catch { /* sin cola */ }
  // orden de llegada; lo exclusivo y la integración rebasan a quien no haya sido rebasado ya dos veces (a la versión vieja, nunca)
  r.sort((a, b) => a.llegada - b.llegada || a.pid - b.pid);
  const o = [];
  for (const e of r) { let i = o.length; if (e.prio) while (i > 0 && !o[i - 1].prio && o[i - 1].saltos < 2) i--; o.splice(i, 0, e); }
  return o;
}
// la versión vieja: su texto en el semáforo no lleva «v2». Vive si queda un turno.mjs viejo con su comando corriendo (o apartando medida)
let sinDueno = 0;
function viejoVivo(turnos, cola) {
  const s = lee(SEMAFORO).trim(); if (!s || s.startsWith("v2 ")) return "";
  try {
    const sal = execFileSync("powershell", ["-NoProfile", "-Command", "Get-CimInstance Win32_Process | Where-Object { $_.Name -eq 'node.exe' -or $_.Name -eq 'sh.exe' -or $_.Name -eq 'bash.exe' } | ForEach-Object { \"$($_.ProcessId)|$($_.ParentProcessId)|$($_.Name)|$($_.CommandLine -match 'turno\\.mjs')\" }"], { encoding: "utf8" });
    const ps = sal.trim().split(/\r?\n/).map((l) => l.split("|")), nuevos = new Set([process.pid, ...turnos.map((t) => t.pid), ...cola.filter((c) => !c.vieja).map((c) => c.pid)]);
    // el dueño viejo conserva su ficha en ESTA cola mientras corre; con --medida aparta sin ficha (ahí se mira cualquier turno viejo)
    const viejos = ps.filter((p) => p[3] === "True" && !nuevos.has(+p[0])).map((p) => +p[0]), enCola = cola.filter((c) => c.vieja && s.startsWith(c.carril + " ·")).map((c) => c.pid);
    const conHijo = enCola.some((v) => ps.some((p) => +p[1] === v)), apartando = /medici/.test(s) && viejos.some((v) => !cola.some((c) => c.pid === v));
    if (conHijo || apartando) { sinDueno = 0; return s; }
  } catch { return s; }                           // sin poder mirar los procesos, se respeta
  if (++sinDueno < 2) return s;                   // dos vueltas seguidas sin dueño: no se le quita a uno que apenas lo tomó
  if (lee(SEMAFORO).trim() === s) { try { writeFileSync(SEMAFORO, ""); } catch {} anotar(`semáforo de la versión vieja («${s}») sin proceso vivo: liberado`); }
  return "";
}
const anotar = (t) => { try { appendFileSync(REGISTRO, `${new Date().toLocaleDateString("sv")} ${hora()} · ${t}\n`); } catch {} };
function pintarSemaforo() {                       // lo que lee la versión vieja: no vacío = ocupado
  const t = leerTurnos(), s = lee(SEMAFORO).trim();
  if (s && !s.startsWith("v2 ")) return;
  try { writeFileSync(SEMAFORO, t.length ? `v2 · ${t.map((x) => x.carril + (x.exclusivo ? " (exclusivo)" : "")).join(", ")} · desde ${hora(t[0].hora).slice(0, 5)}\n` : ""); } catch {}
}
async function candado(f) {                       // una decisión a la vez
  mkdirSync(TURNOS, { recursive: true }); const c = join(TURNOS, ".candado");
  for (let i = 0; ; i++) { try { mkdirSync(c); break; } catch { try { if (Date.now() - statSync(c).mtimeMs > 15000) rmdirSync(c); } catch {} await w(60 + Math.random() * 120); } }
  try { return await f(); } finally { try { rmdirSync(c); } catch {} }
}

if (estado) {
  const t = leerTurnos(), c = leerCola(), v = viejoVivo(t, c);
  console.log(`turnos — ${hora()}`);
  console.log(t.length ? "CORREN" : "CORREN: nadie" + (v ? "" : " (libre)"));
  for (const x of t) console.log(`  ${x.carril} · ${x.exclusivo ? "exclusivo" : "normal"} · desde ${hora(x.hora)} (hace ${hace(x.hora)}, tope ${x.tope_min} min) · latido hace ${hace(x.latido)} · pid ${x.pid} · ${x.marca}`);
  if (v) console.log(`  versión vieja de turno.mjs: «${v}»`);
  console.log(c.length ? "ESPERAN (en el orden en que pasarán)" : "ESPERAN: nadie");
  for (const x of c) console.log(`  ${x.carril} · ${x.vieja ? "versión vieja" : x.exclusivo ? "exclusivo" : x.prio ? "integración" : "normal"} · llegó ${hora(x.llegada)} (hace ${hace(x.llegada)})${x.saltos && !x.vieja ? ` · rebasado ${x.saltos}` : ""} · pid ${x.pid} · ${x.marca || x.texto}`);
  console.log(`PC: ${pcOcupada() ? "OCUPADA (pc-ocupada.txt) · " : ""}${(freemem() / 2 ** 30).toFixed(1)} GB de memoria libres (segundo turno desde ${MEM_GB}) · procesador ${await cpuPct()} % (segundo turno hasta ${CPU_MAX}) · disco ${discoGB().toFixed(0)} GB libres (mínimo ${DISCO_GB})`);
  process.exit(0);
}
if (!marca || !comando || args.length !== 2) {
  console.error("turno.mjs: faltan datos.\n  uso: node turno.mjs [--medida|--exclusivo] [--integracion] \"<marca>\" \"<comando de sh>\"   ·   node turno.mjs --estado\n  ejemplo: node turno.mjs \"captura-balanza\" \"node plantilla/modelos/balanza/fuentes/captura-balanza.mjs\"");
  process.exit(2);
}
{
  let re = null; try { re = new RegExp(marca, "i"); } catch (err) { console.error(`turno.mjs: la marca «${marca}» no es una expresión regular válida (${err.message}).`); process.exit(2); }
  // cada tramo del comando que corre un guion de prueba debe quedar reconocido por la marca
  const tramos = comando.split(/&&|\|\||[;|\n]/).map((t) => t.trim()).filter((t) => new RegExp(`(${SUITE})[\\w.-]*`).test(t) && /\.mjs\b/.test(t));
  const ajenos = tramos.filter((t) => !re.test(t.replace(/^(\w+=\S*\s+)+/, "")));   // las variables de entorno no salen en la línea de comando
  if (ajenos.length) {
    const nombres = [...new Set(tramos.flatMap((t) => t.split(/[\s'"\\/]+/).filter((p) => /\.mjs$/.test(p) && new RegExp(SUITE).test(p)).map((p) => p.replace(/\.mjs$/, ""))))];
    console.error(`turno.mjs: la marca «${marca}» no coincide con lo que pides correr:\n${ajenos.map((t) => "    " + t).join("\n")}\n` +
      "  La marca es una expresión regular que debe reconocer la línea de comando de TUS procesos de node. Si no los\n" +
      "  reconoce, turno los toma por suites de otro carril, cede el turno y vuelve a esperar sin fin.\n" +
      `  Usa esta marca: "${nombres.join("|")}"`);
    process.exit(2);
  }
}
const exclusivo = medida || pideExclusivo || /blender|medir-|cuadros por segundo|\bcps\b/i.test(comando);
const TOPE_MIN = +(process.env.TURNO_TOPE_MIN || (exclusivo ? 30 : 15));
const llegada = Date.now(), mio = join(TURNOS, `${CARRIL}-${process.pid}.json`);
let ficha = null, saltos = 0, hijo = null, registro = null; const vistos = new Set(), prole = new Set();
const escribirFicha = () => { if (ficha) try { writeFileSync(ficha, `${CARRIL} · llegó ${hora(llegada)} · ${marca}\n${JSON.stringify({ exclusivo, integracion, saltos, marca })}\n`); } catch {} };
// el registro se cambia de un golpe (archivo aparte y renombrar): quien lo lea nunca lo ve a medias
const guardar = () => { writeFileSync(mio + ".tmp", JSON.stringify(registro)); renameSync(mio + ".tmp", mio); };
const dejarCola = () => { if (ficha) { try { unlinkSync(ficha); } catch {} ficha = null; } };
const dejarTurno = () => { if (registro) { registro = null; try { unlinkSync(mio); } catch {} pintarSemaforo(); } };
// los procesos que cuelgan de mi comando (se van juntando: el sh de MSYS no siempre cae con el árbol)
function juntarProle() {
  if (!hijo) return;
  try {
    const ps = execFileSync("powershell", ["-NoProfile", "-Command", "Get-CimInstance Win32_Process | ForEach-Object { \"$($_.ProcessId)|$($_.ParentProcessId)\" }"], { encoding: "utf8" }).trim().split(/\r?\n/).map((l) => l.split("|").map(Number));
    prole.add(hijo.pid); for (let n = -1; n !== prole.size;) { n = prole.size; for (const [p, pp] of ps) if (prole.has(pp) && p !== process.pid) prole.add(p); }
  } catch { /* se intenta en la siguiente vuelta */ }
}
function matarProle() {
  juntarProle();
  if (hijo) try { execFileSync("taskkill", ["/PID", String(hijo.pid), "/T", "/F"], { stdio: "ignore" }); } catch {}
  for (const p of prole) if (vivo(p)) try { execFileSync("taskkill", ["/PID", String(p), "/T", "/F"], { stdio: "ignore" }); } catch {}
}
process.on("exit", () => { dejarCola(); dejarTurno(); });
for (const s of ["SIGINT", "SIGTERM", "SIGBREAK", "SIGHUP"]) process.on(s, () => { matarProle(); process.exit(130); });

// una ficha por chat
{
  mkdirSync(COLA, { recursive: true });
  const otro = [...leerTurnos(), ...leerCola()].find((x) => x.carril === CARRIL && x.pid !== process.pid);
  if (otro) { console.error(`turno.mjs: el carril ${CARRIL} ya tiene una ficha (pid ${otro.pid}, ${otro.marca || otro.texto}). Una ficha por chat: espera a que termine, o junta las dos pruebas en un solo comando.`); process.exit(2); }
  ficha = join(COLA, `${String(llegada).padStart(15, "0")}-${CARRIL}-${process.pid}.txt`); escribirFicha();
}
// ¿puedo entrar? Devuelve "" o el motivo de la espera
async function motivo(turnos, cola) {
  if (pcOcupada()) return `la PC está ocupada (${PC_OCUPADA}): espero`;
  if (discoGB() < DISCO_GB) return `quedan ${discoGB().toFixed(1)} GB libres en el disco (mínimo ${DISCO_GB}): espero`;
  const v = viejoVivo(turnos, cola); if (v) return `el semáforo lo tiene la versión vieja de turno.mjs («${v}»): espero`;
  const i = cola.findIndex((c) => c.pid === process.pid), antes = i < 0 ? [] : cola.slice(0, i), fila = [...new Set(antes.map((c) => c.carril))].join(", ");
  if (exclusivo) return antes.length ? `hago fila: antes que yo va ${fila}` : turnos.length ? `turno exclusivo: espero a que acaben los que corren (${turnos.map((t) => t.carril).join(", ")})` : "";
  if (turnos.some((t) => t.exclusivo)) return `corre un turno exclusivo (${turnos.find((t) => t.exclusivo).carril}): espero`;
  if (antes.some((c) => c.exclusivo)) return `hay un turno exclusivo formado (${antes.find((c) => c.exclusivo).carril}): no entran pruebas nuevas`;
  if (turnos.length + antes.length >= MAX) return antes.length ? `hago fila: antes que yo va ${fila}` : `ya corren ${turnos.length} (${turnos.map((t) => t.carril).join(", ")}): espero`;
  if (turnos.some((t) => t.marca === marca)) return "otro turno corre la misma marca (compartirían puerto y carpeta): espero";
  if (turnos.length) {                            // el segundo turno solo entra si la PC aguanta
    const gb = freemem() / 2 ** 30; if (gb < MEM_GB) return `segundo turno: quedan ${gb.toFixed(1)} GB de memoria libres (mínimo ${MEM_GB}): espero`;
    const c = await cpuPct(); if (c > CPU_MAX) return `segundo turno: el procesador va al ${c} % (máximo ${CPU_MAX}): espero`;
  }
  return "";
}
let dicho = "", ranura = 0;
for (;;) {
  const m = await candado(async () => {
    const turnos = leerTurnos(), cola = leerCola();
    for (const t of turnos) if (t.prio && t.llegada > llegada && !vistos.has(t.pid)) { vistos.add(t.pid); saltos++; escribirFicha(); }   // me rebasaron
    const r = await motivo(turnos, cola); if (r) return r;
    ranura = turnos.some((t) => t.ranura === 0) ? 1 : 0;
    registro = { carril: CARRIL, pid: process.pid, hora: Date.now(), latido: Date.now(), llegada, exclusivo, prio: exclusivo || integracion, marca, ranura, tope_min: TOPE_MIN };
    guardar(); dejarCola(); pintarSemaforo(); return "";
  });
  if (!m) break;
  if (m !== dicho) { dicho = m; console.log(`[${hora()}] ${m}`); }
  await w(PAUSA);
}
console.log(`[${hora()}] arranca: turno ${exclusivo ? "exclusivo" : "normal"}${ranura ? " (segundo)" : ""}, tope ${TOPE_MIN} min`);
// el segundo turno no comparte puerto con el primero (probador.mjs suma TURNO_DESFASE; las suites con PUERTO lo leen del entorno)
const env = { ...process.env, TURNO_RANURA: String(ranura), ...(ranura ? { PUERTO: process.env.PUERTO || "8600", TURNO_DESFASE: "400" } : {}) };
const t0 = Date.now(); let fin = null, cortado = false;
hijo = spawn("sh", ["-c", comando], { stdio: "inherit", env }); hijo.on("exit", (c) => { fin = c ?? 1; });
for (let n = 0; fin === null; n++) {
  await w(Math.min(2000, PAUSA));
  if (fin !== null) break;
  try { registro.latido = Date.now(); guardar(); } catch {}
  if (n % 10 === 5) juntarProle();
  if (Date.now() - t0 > TOPE_MIN * 60000) {
    cortado = true; console.log(`[${hora()}] TOPE: pasó de ${TOPE_MIN} min. Termino mis procesos y suelto el turno. Parte la corrida en tandas más cortas.`);
    matarProle(); for (let i = 0; fin === null && i < 20; i++) await w(250); if (fin === null) fin = 4;
  }
}
const min = ((Date.now() - t0) / 60000).toFixed(1);
anotar(`${CARRIL} · ${exclusivo ? "exclusivo" : "normal"} · ${marca} · ${min} min · ${cortado ? `CORTADO por el tope de ${TOPE_MIN} min` : "sale " + fin}`);
dejarTurno();
console.log(`[${hora()}] fin: ${cortado ? "cortado por el tope" : "sale " + fin}; duró ${min} min`);
process.exit(cortado ? 4 : fin);
