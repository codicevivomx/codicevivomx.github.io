// Resumen de las suites en GitHub (.github/workflows/revisar.yml, trabajo «resumen»).
//   node resumen-github.mjs <carpeta con resultado-*.json> [trabajos esperados separados por coma]
// Escribe la tabla en la página de la corrida (GITHUB_STEP_SUMMARY) y una anotación por suite con fallas, que es lo que
// lee «npm run github» sin claves. Sale 1 si hay una falla que no está en fallas-conocidas.json y salió las dos veces (la suite se repite una vez) o si faltó un trabajo.
import { appendFileSync, existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";

const dir = process.argv[2] || ".", esperados = (process.argv[3] || "").split(",").filter(Boolean);
const trabajos = existsSync(dir) ? readdirSync(dir).filter((f) => /^resultado-.*\.json$/.test(f)).map((f) => JSON.parse(readFileSync(join(dir, f), "utf8"))) : [];
const faltan = esperados.filter((n) => !trabajos.some((t) => t.trabajo === n));
const limpio = (x) => String(x).replace(/[\r\n|]+/g, " ").replace(/</g, "&lt;");
let bien = 0, nuevas = 0, conocidas = 0, largo = 0;
const filas = [], avisos = [], inestables = [];
for (const t of trabajos.sort((a, b) => a.trabajo.localeCompare(b.trabajo))) for (const r of t.res) {
  const suite = basename(r.suite) + (r.tanda ? ` · tanda ${r.tanda}` : ""), n = r.fallas.filter((f) => !f.conocida), c = r.fallas.filter((f) => f.conocida);
  for (const f of c) if (f.inestable) inestables.push(`${suite}: ${limpio(f.nombre)}`);
  bien += r.bien; nuevas += n.length; conocidas += c.length; largo = Math.max(largo, r.min);
  filas.push(`| ${n.length ? "❌" : c.length ? "⚠️" : "✅"} | ${suite}${r.repetida ? " (repetida)" : ""} | ${r.bien} | ${r.fallas.length} | ${r.min} | ${limpio(r.fallas.map((f) => f.nombre + (f.conocida ? ` (${f.conocida})` : "")).join(" · ")) || "—"} |`);
  if (n.length) avisos.push(`::error title=${suite}::${n.length} mal: ${limpio(n.map((f) => f.nombre).join(" · ")).slice(0, 3000)}`);
  if (c.length) avisos.push(`::warning title=${suite} (no ponen en rojo)::${limpio(c.map((f) => `${f.nombre} (${f.conocida})`).join(" · ")).slice(0, 3000)}`);
}
for (const n of faltan) { filas.push(`| ❌ | ${n} | — | — | — | el trabajo no dejó resultado (se cayó, se canceló o pasó de su tiempo) |`); avisos.push(`::error title=${n}::el trabajo no dejó resultado (se cayó, se canceló o pasó de su tiempo)`); }
const rojo = nuevas > 0 || faltan.length > 0;
const total = `${filas.length} suites · ${bien} bien · ${nuevas} mal · ${conocidas} conocidas o de rendimiento · la más larga, ${largo} min`;
// la primera línea: ¿hay fallas NUEVAS respecto de main? (main = lo anotado en fallas-conocidas.json)
const texto = [`## ${rojo ? `❌ ${nuevas + faltan.length} ${nuevas + faltan.length === 1 ? "falla NUEVA" : "fallas NUEVAS"} respecto de main` : conocidas ? `⚠️ Sin fallas nuevas respecto de main (${conocidas - inestables.length} ya conocidas${inestables.length ? `, ${inestables.length} inestables` : ""})` : "✅ Todo bien: ninguna falla"}`, "", total, "",
  ...(inestables.length ? [`**Inestables (fallaron una vez de dos al repetir la suite; no ponen en rojo):**`, ...inestables.map((x) => `- ${x}`), ""] : []),
  "| | suite | bien | mal | min | fallas |", "|---|---|---|---|---|---|", ...filas, "",
  "**Lo que GitHub no revisa y se queda en la PC:** la máquina de GitHub no tiene tarjeta de video (dibuja con SwiftShader) y es más lenta que un celular, así que aquí **no vale ninguna medida de rendimiento** (cuadros por segundo, tiempos de carga, CPU ×6) y tampoco corren las hojas de render, Blender, las capturas para revisar a ojo ni nada que pida `gpu: true`. Eso se corre en la PC, por turno, y solo lo que tocaste.",
  "", "Consultar desde la PC, sin claves: `npm run github`"].join("\n");
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, texto + "\n");
console.log(texto);
if (inestables.length) avisos.push(`::warning title=inestables::${inestables.join(" · ").slice(0, 3000)}`);
console.log(`::notice title=resumen::${rojo ? `${nuevas + faltan.length} fallas NUEVAS respecto de main` : conocidas ? "sin fallas nuevas respecto de main" : "todo bien"} · ${total}`);
for (const a of avisos) console.log(a);
process.exit(rojo ? 1 : 0);
