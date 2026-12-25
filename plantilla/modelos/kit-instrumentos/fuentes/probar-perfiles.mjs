// node probar-perfiles.mjs — regresión del perfil temporal de Chrome (chrome-temporal.mjs, lecciones 15).
// Abre Chrome: en la PC compartida se corre con turno.mjs (el candado lo revisa probar-candado-chrome.mjs, sin Chrome).
// Corre mini suites que abren Chrome con el ayudante: una termina bien, una truena con una excepción, una se corta a la
// mitad (taskkill /F al node, sin aviso) y una que no debe correr por falta de disco. Comprueba que no queda ningún
// cdp-* de ellas ni su Chrome vivo, que un cdp-* de hace 3 h se borra al empezar y que ningún script abre Chrome por
// su cuenta. Cada mini suite imprime su perfil; solo se revisan esos (otros carriles pueden tener suites corriendo).
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, utimesSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { abrirChrome } from "./chrome-temporal.mjs";

const w = (ms) => new Promise((r) => setTimeout(r, ms));
const modo = process.argv[2];
if (modo) {                                           // mini suite
  const puerto = 9700 + Math.floor(Math.random() * 200);
  const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${puerto}`, "about:blank"]);
  console.log("PERFIL", ch.spawnargs.find((a) => a.startsWith("--user-data-dir=")).slice(16), "PID", ch.pid);
  for (let i = 0; i < 60; i++) { try { await fetch(`http://127.0.0.1:${puerto}/json/version`); break; } catch {} await w(250); }
  console.log("LISTO");
  if (modo === "falla") throw new Error("falla a propósito");
  if (modo === "corte") await w(600000);             // aquí la matan
  ch.kill(); process.exit(0);
}

const fallas = [];
const revisa = (ok, t) => { console.log((ok ? "  ok  " : "  FALLA  ") + t); if (!ok) fallas.push(t); };
const vivo = (pid) => { try { process.kill(pid, 0); return true; } catch { return false; } };
function correr(m, env = {}) {
  return new Promise((r) => {
    const p = spawn(process.execPath, [fileURLToPath(import.meta.url), m], { env: { ...process.env, ...env }, stdio: ["ignore", "pipe", "pipe"] });
    let out = "";
    p.stdout.on("data", (d) => { out += d; if (m === "corte" && out.includes("LISTO")) execFileSync("taskkill", ["/PID", String(p.pid), "/F"], { stdio: "ignore" }); });
    p.stderr.on("data", (d) => (out += d));
    p.on("exit", (code) => { const x = out.match(/PERFIL (\S+) PID (\d+)/); r({ code, out, perfil: x?.[1], pid: +x?.[2] }); });
  });
}
async function limpio(nombre, r, espera = 20000) {   // el guardián revisa cada segundo; Chrome suelta archivos tarde
  for (let t = 0; t < espera && (existsSync(r.perfil) || vivo(r.pid)); t += 500) await w(500);
  revisa(!!r.perfil && !existsSync(r.perfil), `${nombre}: no queda su perfil (${r.perfil})`);
  revisa(!vivo(r.pid), `${nombre}: su Chrome ya no está vivo`);
}

// 1. ningún script abre Chrome por su cuenta (un solo dueño)
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
// empaquetar-usb.mjs no es una prueba: escribe el lanzador que abre la pieza en la PC del maestro
const sueltos = [], DUENOS = ["chrome-temporal.mjs", "probar-perfiles.mjs", "probar-candado-chrome.mjs", "empaquetar-usb.mjs"];
(function rec(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (n === "node_modules" || n === "vendor" || n === "armado") continue;
    if (statSync(p).isDirectory()) rec(p);
    else if (/\.(mjs|cjs|js|sh)$/.test(n) && !DUENOS.includes(n) && /--user-data-dir|chrome\.exe|\$\{?CHROME\b/.test(readFileSync(p, "utf8"))) sueltos.push(p);
  }
})(RAIZ);
revisa(!sueltos.length, "nadie abre Chrome por su cuenta" + (sueltos.length ? ": " + sueltos.join(", ") : ""));

// 2. un cdp-* de hace 3 h se borra al empezar; la suite que termina bien no deja nada
const viejo = join(tmpdir(), "cdp-prueba-viejo"); mkdirSync(join(viejo, "Default"), { recursive: true });
const hace3h = new Date(Date.now() - 3 * 3600e3); utimesSync(viejo, hace3h, hace3h);
const bien = await correr("bien");
revisa(bien.code === 0, "la suite que termina bien sale con 0");
revisa(!existsSync(viejo), "al empezar borró el cdp-* de hace 3 h");
await limpio("termina bien", bien, 5000);

// 3. la que truena (excepción sin atrapar)
const falla = await correr("falla");
revisa(falla.code !== 0, "la suite que truena sale con error");
await limpio("truena", falla, 5000);

// 4. la que se corta a la mitad (node muerto con taskkill /F: no corre ningún «exit»)
const corte = await correr("corte");
revisa(corte.out.includes("LISTO") && corte.code !== 0, "la suite se cortó a la mitad");
await limpio("se corta", corte);

// 5. sin disco no corre ni abre Chrome
const lleno = await correr("bien", { MIN_LIBRE_GB: "1000000" });
revisa(lleno.code === 3 && /la suite no corre: quedan [\d.]+ GB libres/.test(lleno.out) && !lleno.perfil, "con poco disco no corre y dice por qué");

console.log(fallas.length ? `\n${fallas.length} FALLAS` : "\nTODO BIEN");
process.exit(fallas.length ? 1 : 0);
