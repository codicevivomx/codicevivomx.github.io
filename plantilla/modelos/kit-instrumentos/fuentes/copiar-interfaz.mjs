// copiar-interfaz.mjs — «npm run interfaz»: trae al kit la interfaz de F (plantilla/interfaz, «Tinta y vidrio»).
//   npm run interfaz              rehace kit/interfaz/
//   npm run interfaz -- --revisar solo dice si está al día (lo corre también «npm run revisar:versiones»)
// Por qué una copia y no un enlace a ../../interfaz: las piezas se sirven solas desde plantilla/interactivos (pruebas y copia
// para USB), y ahí no hay nada arriba de esa carpeta. F es quien edita plantilla/interfaz; kit/interfaz no se edita a mano.
// La hoja lleva además las mismas variables en :root, sacadas de la de F, para las páginas que todavía no ponen class="ax".
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "..");
const F = join(RAIZ, "plantilla", "interfaz"), LETRA = join(RAIZ, "plantilla", "pagina", "fuentes", "inter-latin.woff2");
const KIT = join(RAIZ, "plantilla", "interactivos", "kit", "interfaz");
const sinCR = (t) => t.replace(/\r\n/g, "\n");

/** @returns {Record<string, string | Buffer>} */
export function interfazDelKit() {
  const f = sinCR(readFileSync(join(F, "fundamentos.css"), "utf8")), version = /INTERFAZ DE AMOXTLI (\d+\.\d+\.\d+)/.exec(f)?.[1];
  const cuerpo = /\n\.ax \{([\s\S]*?)\n\}/.exec(f)?.[1];
  if (!version || !cuerpo) throw new Error("plantilla/interfaz/fundamentos.css cambió de forma: no encuentro la versión o el bloque .ax");
  const variables = cuerpo.replace(/\/\*[\s\S]*?\*\//g, "").split(";").map((d) => d.trim()).filter((d) => d.startsWith("--")).join("; ");
  const nota = `/* Copia de plantilla/interfaz ${version} (de F). No se edita aquí: la escribe «npm run interfaz». */\n`;
  const letra = "../pagina/fuentes/inter-latin.woff2";
  if (!f.includes(letra)) throw new Error("fundamentos.css ya no enlaza la letra donde siempre");
  return {
    "fundamentos.css": `${nota}/* las mismas variables para las páginas que aún no ponen class="ax" en <body> */\n:root { ${variables}; }\n\n${f.replace(letra, "inter-latin.woff2")}`,
    "piezas.css": nota + sinCR(readFileSync(join(F, "piezas.css"), "utf8")),
    "inter-latin.woff2": readFileSync(LETRA),
    "OFL-inter.txt": sinCR(readFileSync(join(dirname(LETRA), "OFL-inter.txt"), "utf8")),
  };
}
/** lo que no coincide con la carpeta de F */
export function interfazAtrasada() {
  return Object.entries(interfazDelKit()).filter(([n, v]) => {
    try { const a = readFileSync(join(KIT, n)); return typeof v === "string" ? sinCR(a.toString("utf8")) !== v : !a.equals(v); } catch { return true; }
  }).map(([n]) => n);
}
if (process.argv[1] && fileURLToPath(import.meta.url) === join(process.argv[1])) {
  const mal = interfazAtrasada();
  if (process.argv.includes("--revisar")) { console.log(mal.length ? `kit/interfaz no está al día: ${mal.join(", ")} (npm run interfaz)` : "kit/interfaz al día"); process.exit(mal.length ? 1 : 0); }
  mkdirSync(KIT, { recursive: true });
  for (const [n, v] of Object.entries(interfazDelKit())) writeFileSync(join(KIT, n), v);
  console.log(mal.length ? `kit/interfaz: rehechos ${mal.join(", ")}` : "kit/interfaz ya estaba al día");
}
