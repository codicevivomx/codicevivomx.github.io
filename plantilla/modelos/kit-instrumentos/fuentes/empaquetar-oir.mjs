// empaquetar-oir.mjs <salida.html> — la página para oír los sonidos de la probeta en un solo archivo, para abrirla con doble clic o en el
// celular sin servidor. Va fuera del repositorio (lleva los audios adentro). Necesita esbuild, que ya usa armar.mjs.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { GRUPOS } from "../../../interactivos/kit/sonidos/objetos.js";
const INTER = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), P = join(INTER, "oir-probeta"), salida = process.argv[2];
if (!salida) { console.error("uso: node empaquetar-oir.mjs <salida.html>"); process.exit(1); }
const js = (await build({ entryPoints: [join(P, "oir.js")], bundle: true, minify: true, format: "esm", write: false, external: [] })).outputFiles[0].text;
const viejos = [...readFileSync(join(P, "oir.js"), "utf8").matchAll(/viejo: (?:SALA \+ )?"([^"]+)"/g)].map((m) => (m[1].includes("/") ? m[1] : "sala-sonidos/candidatos/" + m[1]));
const nuevos = Object.values(GRUPOS).flatMap((g) => g.tomas.map((t) => "kit/sonidos/objetos/" + t));
const datos = Object.fromEntries([...new Set([...viejos, ...nuevos])].map((n) => [n + ".mp3", readFileSync(join(INTER, n + ".mp3")).toString("base64")]));
const fuente = readFileSync(join(INTER, "microscopio-demo", "fuentes", "instrument-sans.woff2")).toString("base64");
const css = readFileSync(join(P, "oir.css"), "utf8").replace(/url\("[^"]+woff2"\)/, () => `url("data:font/woff2;base64,${fuente}")`);
// lo que el código pide por red sale de aquí; lo demás (sonidos de otras piezas) no hace falta y se contesta «no hay»
const antes = `<script>{const D=${JSON.stringify(datos)};window.fetch=async u=>{u=decodeURI(String(u));const k=Object.keys(D).find(k=>u.endsWith(k.split("/").pop()));if(!k)return new Response("",{status:404});return new Response(Uint8Array.from(atob(D[k]),c=>c.charCodeAt(0)))}}</script>`;
const html = readFileSync(join(P, "index.html"), "utf8").replace('<link rel="stylesheet" href="oir.css">', () => `<style>${css}</style>`).replace('<script type="module" src="oir.js"></script>', () => `${antes}<script type="module">${js.replace(/<\/script/g, "<\\/script")}</script>`);
writeFileSync(salida, html); console.log(`${salida}: ${(html.length / 1024).toFixed(0)} KB, ${Object.keys(datos).length} sonidos`);
