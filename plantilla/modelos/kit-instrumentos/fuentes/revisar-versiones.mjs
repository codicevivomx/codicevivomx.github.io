// revisar-versiones.mjs — «npm run revisar:versiones» (sin navegador): cada motor de A dice su versión en su puerta y su
// registro de cambios la trae en la primera fila, con las filas de la más nueva a la más vieja.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as V from "../../../interactivos/kit/versiones.js";
import { interfazAtrasada } from "./copiar-interfaz.mjs";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", ".."), KIT = join(RAIZ, "plantilla", "interactivos", "kit");
const MOTORES = { MAITL: ["maitl.js", "maitl-controles.js"], TLAHCUILO: ["tlahcuilo.js"], CAQUIZTLI: ["caquiztli.js"] };
const mal = [], num = (v) => v.split(".").reduce((a, x) => a * 1000 + +x, 0);
for (const [m, puertas] of Object.entries(MOTORES)) {
  const doc = `docs/${m.toLowerCase()}-cambios.md`, filas = [...readFileSync(join(RAIZ, doc), "utf8").matchAll(/^\| [^|]+ \| (\d+\.\d+\.\d+) \|/gm)].map((x) => x[1]);
  if (!/^\d+\.\d+\.\d+$/.test(V[m] || "")) mal.push(`${m}: «${V[m]}» no es una versión`);
  if (filas[0] !== V[m]) mal.push(`${m}: versiones.js dice ${V[m]} y la primera fila de ${doc}, ${filas[0]}`);
  if (filas.some((f, i) => i && num(f) >= num(filas[i - 1]))) mal.push(`${doc}: las filas no van de la más nueva a la más vieja (${filas.join(", ")})`);
  for (const p of puertas) if (!readFileSync(join(KIT, p), "utf8").includes(`export { ${m} as VERSION }`)) mal.push(`kit/${p}: no reexporta su VERSION`);
  console.log(`${m} ${V[m]} · ${filas.length} versiones en ${doc}`);
}
// la interfaz de F que usa el kit (kit/interfaz) es copia fiel de plantilla/interfaz
const vieja = interfazAtrasada();
if (vieja.length) mal.push(`kit/interfaz no está al día: ${vieja.join(", ")} (npm run interfaz)`); else console.log("kit/interfaz al día");
console.log(mal.length ? "FALLA\n  " + mal.join("\n  ") : "TODO BIEN");
process.exit(mal.length ? 1 : 0);
