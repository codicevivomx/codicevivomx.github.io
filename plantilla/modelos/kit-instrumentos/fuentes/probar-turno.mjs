// turno.mjs: rechaza una marca que no reconoce lo que pide correr, y el que llegó primero pasa primero (cola justa).
// En node, sin Chrome, con un semáforo y una cola de prueba en la carpeta temporal (no toca los de verdad).
// Ojo: turno.mjs espera a que no haya suites de otro carril corriendo; si las hay, esta prueba espera con él.
// uso: node probar-turno.mjs   (~40 s)
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const TURNO = join(dirname(fileURLToPath(import.meta.url)), "turno.mjs");
const DIR = mkdtempSync(join(tmpdir(), "probar-turno-")), SEM = join(DIR, "semaforo.txt"), COLA = join(DIR, "semaforo-cola"), BITACORA = join(DIR, "orden.txt");
let mal = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const w = (ms) => new Promise((r) => setTimeout(r, ms));
const env = (carril) => ({ ...process.env, SEMAFORO: SEM, CARRIL: carril, TURNO_PAUSA_MS: "500" });
const MARCA = "probar-turno";                    // reconoce a esta misma prueba: turno no la toma por otro carril
const anota = (letra) => `node -e "require('fs').appendFileSync(process.argv[1], '${letra}')" "${BITACORA.replace(/\\/g, "/")}"`;
try {
  console.log("== la marca se revisa antes de esperar");
  writeFileSync(SEM, "X · 00:00\n");               // semáforo tomado: si turno no rechazara, se quedaría esperando
  const casos = [
    ["separacion sin guia", "SOLO=arranque node plantilla/modelos/separacion/fuentes/captura-separacion.mjs", /no coincide[\s\S]*Usa esta marca: "captura-separacion"/, "una descripción en vez de una expresión (el caso de C)"],
    ["captura-balanza", "node a/captura-balanza.mjs && node a/captura-ph.mjs; node b/probar-kit.mjs", /captura-ph\.mjs[\s\S]*probar-kit\.mjs[\s\S]*Usa esta marca: "captura-balanza\|captura-ph\|probar-kit"/, "una marca que solo reconoce una de tres suites: dice cuáles faltan"],
    ["arranque", "SOLO=arranque node m/captura-demo.mjs", /no coincide/, "una marca que solo coincide con una variable de entorno"],
    ["captura-(", "node m/captura-demo.mjs", /no es una expresión regular válida/, "una marca que no es expresión regular"],
    ["captura-demo", undefined, /faltan datos[\s\S]*uso:/, "sin comando"],
  ];
  for (const [marca, comando, espera, nombre] of casos) {
    const t0 = Date.now(), r = spawnSync(process.execPath, [TURNO, marca, ...(comando === undefined ? [] : [comando])], { env: env("C"), encoding: "utf8" });
    ok(r.status === 2 && espera.test(r.stderr) && Date.now() - t0 < 5000, `${nombre}: sale 2 con el motivo, sin esperar`);
  }
  ok(readFileSync(SEM, "utf8").startsWith("X ·") && (!existsSync(COLA) || readdirSync(COLA).length === 0), "al rechazar no toca el semáforo ni se forma en la cola");
  const bien = spawnSync(process.execPath, [TURNO, "CAPTURA-(balanza|ph)|probar-kit", "node a/captura-balanza.mjs && node a/captura-ph.mjs; X=1 node b/probar-kit.mjs --rapido"], { env: env("C"), encoding: "utf8", timeout: 1500 });
  ok(bien.status !== 2 && !/no coincide/.test(bien.stderr || ""), "una marca que reconoce las tres suites pasa la revisión (y se queda esperando el semáforo)");

  console.log("== cola justa: el que llegó primero pasa primero");
  // una ficha vieja de un proceso que ya no existe no debe estorbar
  mkdirSync(COLA, { recursive: true }); writeFileSync(join(COLA, `000000000000001-Z-999999.txt`), "Z · fantasma\n");
  const salidas = {}, hijos = [];
  const forma = (carril) => { const h = spawn(process.execPath, [TURNO, MARCA, anota(carril)], { env: env(carril) }); salidas[carril] = ""; h.stdout.on("data", (d) => { salidas[carril] += d; }); h.stderr.on("data", (d) => { salidas[carril] += d; }); hijos.push(new Promise((r) => h.on("exit", (c) => r(c)))); };
  forma("B"); await w(1500); forma("C"); await w(1500); forma("A"); await w(2500);
  const fichas = readdirSync(COLA).filter((n) => !/-Z-/.test(n)).sort().map((n) => n.split("-")[1]).join("");
  ok(fichas === "BCA", `los tres esperan formados en orden de llegada (${fichas})`);
  ok(!existsSync(BITACORA), "con el semáforo tomado nadie corre");
  ok(/hago fila: antes que yo llegó B/.test(salidas.C) && /antes que yo llegó B, C/.test(salidas.A), "cada uno dice a quién espera");
  writeFileSync(join(DIR, "pc-ocupada.txt"), "Gato · prueba\n");   // Gato usa la PC: aunque se libere el semáforo, nadie arranca
  writeFileSync(SEM, ""); await w(3000);
  ok(!existsSync(BITACORA) && /la PC está ocupada/.test(salidas.B), "con pc-ocupada.txt nadie arranca aunque el semáforo esté libre");
  rmSync(join(DIR, "pc-ocupada.txt"));             // Gato la suelta
  const codigos = await Promise.all(hijos);
  const orden = existsSync(BITACORA) ? readFileSync(BITACORA, "utf8") : "";
  ok(orden === "BCA", `pasan en el orden en que llegaron: ${orden || "(nadie)"}`);
  ok(codigos.every((c) => c === 0), `los tres terminan bien (${codigos.join(", ")})`);
  ok(readFileSync(SEM, "utf8").trim() === "" && readdirSync(COLA).length === 0, "al final el semáforo queda vacío y la cola también (la ficha fantasma se limpió)");
  ok(/duró \d+\.\d min/.test(salidas.A), "al terminar dice cuánto duró");
} finally { try { rmSync(DIR, { recursive: true, force: true }); } catch { /* otro proceso la tiene abierta */ } }
console.log(mal ? `FALLARON ${mal}` : "TODO BIEN");
process.exit(mal ? 1 : 0);
