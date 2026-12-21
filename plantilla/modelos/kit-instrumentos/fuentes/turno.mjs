// turno.mjs [--medida] <marca> <comando de sh> — corre el comando cuando ningún otro carril tiene suites corriendo.
//   marca: expresión regular que distingue MIS procesos de node (p. ej. "medir-arranque|captura-estereo").
//   Si otro carril arranca en los primeros 45 s (los dos esperábamos lo mismo) se cede el turno y se vuelve a esperar,
//   con una espera al azar para no volver a chocar. Con --medida se cede siempre que aparezca otro (la medida no valdría).
//
// Semáforo de pruebas (docs/lecciones.md, 13): C:\Users\Gato\Documents\semaforo-pruebas.txt (o la variable SEMAFORO).
//   Antes de correr espera a que esté libre (vacío, inexistente, con más de 45 min o ya tomado por este carril), escribe
//   «A · HH:MM» (con --medida: «A · medición pendiente (HH:MM)», que los demás carriles respetan) y lo vacía al terminar,
//   también si el comando falla. CARRIL=B|C para usarlo desde otro carril. Además sigue vigilando que no haya suites
//   de otro carril corriendo (por si alguien no revisó el semáforo).
//     node turno.mjs --medida "medir-arranque" "CORRIDAS=3 node medir-arranque.mjs"
//
// La marca se revisa antes de esperar (16 dic): si no reconoce los guiones de prueba que pide correr el comando, turno
//   termina con error (sale 2) y dice qué marca usar. Antes esperaba sin fin: tomaba sus propios procesos por los de
//   otro carril y cedía el turno una y otra vez.
// Cola justa (16 dic): el que llegó primero pasa primero. Cada turno que espera deja una ficha en la carpeta
//   «semaforo-pruebas-cola» (junto al semáforo; o la variable COLA) con su hora de llegada, y solo toma el semáforo
//   cuando nadie que siga esperando llegó antes. Ceder el turno no pierde el lugar. La ficha de un proceso que ya no
//   existe no cuenta. Con --medida no se hace fila (la medición tiene prioridad). Los carriles con un turno.mjs
//   anterior no ven la cola: hay que traer este archivo a cada rama.
// Al terminar dice cuánto duró; si pasó de 30 min lo avisa (regla de Gato: tandas de 30 min como máximo).
// PC ocupada (20 dic, encargo del coordinador): si existe «pc-ocupada.txt» junto al semáforo (o la variable PC_OCUPADA),
//   ningún turno arranca, tampoco una medición: Gato está usando la PC. Lo que ya corre termina su tanda. Quitar el
//   archivo libera la cola en el orden de llegada. Sirve vacío o con una nota («Gato · juego hasta las 22:00»).
import { spawn, execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
const args = process.argv.slice(2), medida = args[0] === "--medida"; if (medida) args.shift();
const [marca, comando] = args;
const SUITE = "captura|medir-arranque|probar-|auditar|foto\\.mjs";   // lo que cuenta como suite corriendo (de cualquier carril)
if (!marca || !comando || args.length !== 2) {
  console.error("turno.mjs: faltan datos.\n  uso: node turno.mjs [--medida] \"<marca>\" \"<comando de sh>\"\n  ejemplo: node turno.mjs \"captura-balanza\" \"node plantilla/modelos/balanza/fuentes/captura-balanza.mjs\"");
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
const w = (ms) => new Promise((r) => setTimeout(r, ms)), hora = () => new Date().toLocaleTimeString("es-MX", { hour12: false });
const SEMAFORO = process.env.SEMAFORO || "C:/Users/Gato/Documents/semaforo-pruebas.txt", CARRIL = process.env.CARRIL || "A";
const PC_OCUPADA = process.env.PC_OCUPADA || join(dirname(SEMAFORO), "pc-ocupada.txt");
const pcOcupada = () => { try { return existsSync(PC_OCUPADA); } catch { return false; } };
const hhmm = () => new Date().toLocaleTimeString("es-MX", { hour12: false, hour: "2-digit", minute: "2-digit" });
function semaforoLibre() {                        // libre, o ya es mío (p. ej. «A · medición pendiente» puesto a mano)
  try {
    if (!existsSync(SEMAFORO)) return true;
    const s = readFileSync(SEMAFORO, "utf8").trim();
    return !s || s.startsWith(CARRIL + " ·") || Date.now() - statSync(SEMAFORO).mtimeMs > 45 * 60000;
  } catch { return true; }
}
const tomar = () => { try { writeFileSync(SEMAFORO, medida ? `${CARRIL} · medición pendiente (${hhmm()})\n` : `${CARRIL} · ${hhmm()}\n`); } catch {} };
const soltar = () => { try { if (existsSync(SEMAFORO) && readFileSync(SEMAFORO, "utf8").trim().startsWith(CARRIL + " ·")) writeFileSync(SEMAFORO, ""); } catch {} };
// ---- la cola: una ficha por turno que espera, «<llegada en ms>-<carril>-<pid>.txt»
const COLA = process.env.COLA || SEMAFORO.replace(/\.txt$/i, "") + "-cola", llegada = Date.now();
let ficha = null;
function formar() {
  if (medida) return;
  try { mkdirSync(COLA, { recursive: true }); ficha = join(COLA, `${String(llegada).padStart(15, "0")}-${CARRIL}-${process.pid}.txt`); writeFileSync(ficha, `${CARRIL} · llegó ${hora()} · ${marca}\n`); } catch { ficha = null; }
}
const dejarCola = () => { if (ficha) { try { unlinkSync(ficha); } catch {} ficha = null; } };
const vivo = (pid) => { try { process.kill(pid, 0); return true; } catch (err) { return /** @type {any} */ (err).code === "EPERM"; } };
// los carriles que llegaron antes que yo y siguen esperando
function delante() {
  if (medida || !ficha) return [];
  try {
    const antes = [];
    for (const n of readdirSync(COLA).sort()) {
      const m = n.match(/^(\d+)-(\w+)-(\d+)\.txt$/); if (!m || +m[3] === process.pid) continue;
      if (!vivo(+m[3])) { try { unlinkSync(join(COLA, n)); } catch {} continue; }
      if (+m[1] < llegada || (+m[1] === llegada && +m[3] < process.pid)) antes.push(m[2]);
    }
    return antes;
  } catch { return []; }
}
process.on("exit", dejarCola);
for (const s of ["SIGINT", "SIGTERM"]) process.on(s, () => { soltar(); dejarCola(); process.exit(130); });
function otros() {
  try {
    const s = execFileSync("powershell", ["-NoProfile", "-Command",
      "(Get-CimInstance Win32_Process -Filter \"name='node.exe'\" | Where-Object { $_.CommandLine -match '" + SUITE + "' -and $_.CommandLine -notmatch 'turno\\.mjs' -and $_.CommandLine -notmatch '" + marca + "' } | ForEach-Object { ($_.CommandLine -split '[\\\\/ ]' | Where-Object { $_ -match '\\.mjs' } | Select-Object -First 1) }) -join ','"], { encoding: "utf8" });
    return s.trim();
  } catch { return "?"; }
}
const PAUSA = +(process.env.TURNO_PAUSA_MS || 10000);   // cada cuánto se vuelve a mirar (las pruebas de turno.mjs la acortan)
formar();
let dicho = "";
for (let intento = 1; intento <= 40; intento++) {
  for (;;) {
    const d = delante();
    const ocupada = pcOcupada();
    if (semaforoLibre() && !d.length && !ocupada) break;
    const aviso = ocupada ? `la PC está ocupada (${PC_OCUPADA}): espero` : d.length ? `hago fila: antes que yo llegó ${[...new Set(d)].join(", ")}` : "el semáforo está tomado: espero";
    if (aviso !== dicho) { dicho = aviso; console.log(`[${hora()}] ${aviso}`); }
    await w(PAUSA);
  }
  if (medida) tomar();                            // la medición tiene prioridad: se aparta el turno y se espera a que acaben los demás
  for (let libres = 0; libres < 2;) { if (otros() === "") libres++; else libres = 0; await w(PAUSA / 2); }
  await w(Math.random() * PAUSA * 1.2);
  if (otros() !== "" || !semaforoLibre() || delante().length || pcOcupada()) continue;
  tomar();
  console.log(`[${hora()}] libre: arranca (intento ${intento})`);
  const t0 = Date.now(), h = spawn("sh", ["-c", comando], { stdio: "inherit" });
  let fin = null, cedido = false, choques = 0; h.on("exit", (c) => { fin = c ?? 1; });
  while (fin === null) {
    await w(8000);
    if (fin !== null) break;
    const o = otros();
    if (o && o !== "?") {
      choques++;
      if (medida || Date.now() - t0 < 45000) {
        console.log(`[${hora()}] otro carril corre (${o}): cedo el turno`);
        cedido = true;
        try { execFileSync("taskkill", ["/PID", String(h.pid), "/T", "/F"], { stdio: "ignore" }); } catch {}
        // mis node de la marca (hijos del sh de MSYS no siempre caen con el árbol)
        try { execFileSync("powershell", ["-NoProfile", "-Command", "Get-CimInstance Win32_Process -Filter \"name='node.exe'\" | Where-Object { $_.CommandLine -match '" + marca + "' -and $_.CommandLine -notmatch 'turno\\.mjs' } | ForEach-Object { taskkill /PID $_.ProcessId /T /F | Out-Null }"], { stdio: "ignore" }); } catch {}
        while (fin === null) await w(500);
      }
    }
  }
  if (cedido) { if (!medida) soltar(); await w(3000 + Math.random() * 20000); continue; }
  soltar(); dejarCola();
  const min = (Date.now() - t0) / 60000;
  console.log(`[${hora()}] fin: sale ${fin}; duró ${min.toFixed(1)} min; veces que vi a otro carril corriendo: ${choques}`);
  if (min > 30) console.log(`    AVISO: pasó de 30 min con el semáforo. Parte esta corrida en tandas de 30 min como máximo.`);
  process.exit(fin);
}
soltar(); dejarCola(); console.log("sin turno tras 40 intentos"); process.exit(3);
