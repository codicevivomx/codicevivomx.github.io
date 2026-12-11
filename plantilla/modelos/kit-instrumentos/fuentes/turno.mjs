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
import { spawn, execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
const args = process.argv.slice(2), medida = args[0] === "--medida"; if (medida) args.shift();
const [marca, comando] = args;
const w = (ms) => new Promise((r) => setTimeout(r, ms)), hora = () => new Date().toLocaleTimeString("es-MX", { hour12: false });
const SEMAFORO = process.env.SEMAFORO || "C:/Users/Gato/Documents/semaforo-pruebas.txt", CARRIL = process.env.CARRIL || "A";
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
for (const s of ["SIGINT", "SIGTERM"]) process.on(s, () => { soltar(); process.exit(130); });
function otros() {
  try {
    const s = execFileSync("powershell", ["-NoProfile", "-Command",
      "(Get-CimInstance Win32_Process -Filter \"name='node.exe'\" | Where-Object { $_.CommandLine -match 'captura|medir-arranque|probar-|auditar|foto\\.mjs' -and $_.CommandLine -notmatch 'turno\\.mjs' -and $_.CommandLine -notmatch '" + marca + "' } | ForEach-Object { ($_.CommandLine -split '[\\\\/ ]' | Where-Object { $_ -match '\\.mjs' } | Select-Object -First 1) }) -join ','"], { encoding: "utf8" });
    return s.trim();
  } catch { return "?"; }
}
for (let intento = 1; intento <= 40; intento++) {
  while (!semaforoLibre()) await w(10000);
  if (medida) tomar();                            // la medición tiene prioridad: se aparta el turno y se espera a que acaben los demás
  for (let libres = 0; libres < 2;) { if (otros() === "") libres++; else libres = 0; await w(5000); }
  await w(Math.random() * 12000);
  if (otros() !== "" || !semaforoLibre()) continue;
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
  soltar();
  console.log(`[${hora()}] fin: sale ${fin}; veces que vi a otro carril corriendo: ${choques}`);
  process.exit(fin);
}
soltar(); console.log("sin turno tras 40 intentos"); process.exit(3);
