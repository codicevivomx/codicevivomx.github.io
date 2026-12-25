// probar-candado-chrome.mjs — el candado de turno de abrirChrome (chrome-temporal.mjs). Nunca abre Chrome: la parte de verdad usa un
// Chrome que no existe, así que si el candado fallara la prueba truena en vez de estorbarle a quien tiene el turno.
// uso: node probar-candado-chrome.mjs
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { comoFormarse, faltaTurno } from "./chrome-temporal.mjs";
const K = dirname(fileURLToPath(import.meta.url)), REPO = join(K, "..", "..", "..", ".."), DIR = mkdtempSync(join(tmpdir(), "candado-"));
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const pon = (/** @type {any} */ t) => { for (const n of readdirSync(DIR)) rmSync(join(DIR, n)); if (t) writeFileSync(join(DIR, "x.json"), typeof t === "string" ? t : JSON.stringify(t)); };
const turno = (o = {}) => ({ carril: "D", pid: process.pid, latido: Date.now(), ranura: 0, ...o }), con = { TURNO_RANURA: "0", CARRIL: "D" };
const ve = (env, dir = DIR, compartida = true) => faltaTurno(env, dir, compartida, 2);
const muerto = spawnSync(process.execPath, ["-e", "0"]).pid;

console.log("1. Quién pasa");
pon(turno()); ok(ve(con) === "", "formado y con el turno vivo: abre");
pon(turno({ ranura: 1 })); ok(ve({ ...con, TURNO_RANURA: "1" }) === "", "segundo turno: abre");
pon(turno({ carril: "A" })); ok(ve({ TURNO_RANURA: "0" }) === "", "sin CARRIL, turno.mjs lo cuenta como A: abre");
ok(ve({}, DIR, false) === "" && ve(con, join(DIR, "no-hay"), false) === "", "fuera de la PC compartida abre sin turno");
console.log("2. Quién no pasa");
pon(turno()); ok(/sin formarse/.test(ve({ CARRIL: "D" })), "directo, aunque su chat tenga otro turno corriendo: " + ve({ CARRIL: "D" }));
pon(turno({ pid: muerto })); ok(/ya terminó/.test(ve(con)), "su turno murió: " + ve(con));
pon(turno({ latido: Date.now() - 600e3 })); ok(/señales/.test(ve(con)), "turno sin latido: " + ve(con));
pon(turno({ carril: "C" })); ok(/no tiene un turno vivo/.test(ve(con)), "el turno es de otro chat: " + ve(con));
pon(null); ok(ve(con) !== "" && ve(con, join(DIR, "no-hay")) !== "", "nadie tiene turno");
pon("{a medias"); ok(/no pude leer/.test(ve(con)), "registro ilegible: no abre");
console.log("3. El comando que propone");
{
  const c = comoFormarse(["node", join(REPO, "plantilla", "modelos", "x", "captura-x.mjs"), "C:\\salida con espacio", "360"], REPO, "D");
  ok(c === `CARRIL=D node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "captura-x" "node plantilla/modelos/x/captura-x.mjs 'C:/salida con espacio' 360"`, c);
}
console.log("4. De verdad, sin turno");
if (existsSync("C:/Users/Gato/Documents")) {
  const g = join(DIR, "probar-directa.mjs"), env = { ...process.env, CHROME: join(DIR, "no-hay-chrome.exe"), SEMAFORO: join(DIR, "otra-fila.txt"), CI: "true" }; delete env.TURNO_RANURA;
  writeFileSync(g, `import { abrirChrome } from ${JSON.stringify(pathToFileURL(join(K, "chrome-temporal.mjs")).href)}; abrirChrome(["about:blank"]); console.log("ABRIÓ");`);
  const r = spawnSync(process.execPath, [g, "360"], { encoding: "utf8", env, cwd: REPO }), t = r.stdout + r.stderr;
  ok(r.status === 3 && !/ABRIÓ|ENOENT/.test(t) && /turno\.mjs "probar-directa" "node .*probar-directa\.mjs 360"/.test(t), "directa: no abre, sale con 3 y da el comando; CI=true y otra fila no lo saltan");
  console.log(t.trim().replace(/^/gm, "      "));
} else console.log("  (aquí no aplica: no es la PC compartida)");
const fuente = readFileSync(join(K, "chrome-temporal.mjs"), "utf8");
ok(!/process\.env\.(?!CHROME\b|MIN_LIBRE_GB\b|CARRIL\b)\w+/.test(fuente) && /const falta = faltaTurno\(\);/.test(fuente), "sin variable para saltárselo");
rmSync(DIR, { recursive: true, force: true }); console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
