// foto-chrome.mjs <banderas de Chrome…> <dirección> — una foto con Chrome sin ventana (--headless=new --screenshot=…), para los guiones
// de sh. Abre con abrirChrome: pide turno, va callado y borra su perfil. Sale con lo que salga Chrome.
//   node foto-chrome.mjs --headless=new --window-size=1600,1000 --screenshot=C:/…/foto.png http://localhost:8765/…
import { abrirChrome } from "./chrome-temporal.mjs";
const args = process.argv.slice(2);
if (!args.some((a) => a.startsWith("--screenshot="))) { console.error("foto-chrome.mjs: falta --screenshot=<archivo>"); process.exit(2); }
abrirChrome(args).on("exit", (c) => process.exit(c ?? 1));
