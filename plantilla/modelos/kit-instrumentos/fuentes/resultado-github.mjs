// «npm run github»: el resultado de la revisión de GitHub para tu último push, sin claves (el repo es público).
//   npm run github             la rama en la que estás
//   npm run github -- main     otra rama
//   npm run github -- --corrida 235         una corrida anterior de la rama (de las últimas 15)
//   npm run github -- --detalle agarre      además, el detalle de las fallas de ese trabajo (y el pulso de la máquina, si la suite lo mide)
// Lee la API pública de GitHub: da para unas 20 consultas por hora entre todos los carriles de la PC. No la pongas en un ciclo.
import { execFileSync } from "node:child_process";
const git = (...a) => execFileSync("git", a, { encoding: "utf8" }).trim();
const repo = (git("remote", "get-url", "origin").match(/github\.com[:/]([^/]+\/[^/]+?)(\.git)?$/) || [])[1];
const arg = process.argv.slice(2), iD = arg.indexOf("--detalle"), detalle = iD < 0 ? "" : arg.splice(iD, 2)[1] || "";
const iC = arg.indexOf("--corrida"), corrida = iC < 0 ? 0 : +arg.splice(iC, 2)[1] || 0;
const rama = arg[0] || git("rev-parse", "--abbrev-ref", "HEAD");
if (!repo) { console.error("no encuentro el repo de GitHub en «origin»"); process.exit(2); }
const api = async (ruta) => {
  const r = await fetch(`https://api.github.com/repos/${repo}/${ruta}`, { headers: { Accept: "application/vnd.github+json", "User-Agent": "revisar-resultado" } });
  if (r.status === 403 || r.status === 429) throw new Error("GitHub ya no deja consultar sin clave por esta hora (límite de 60 consultas). Espera un rato o abre la pestaña Actions.");
  if (!r.ok) throw new Error(`GitHub respondió ${r.status} en ${ruta}`);
  return r.json();
};
try {
  const corridas = (await api(`actions/workflows/revisar.yml/runs?branch=${encodeURIComponent(rama)}&per_page=15`)).workflow_runs;
  if (!corridas.length) { console.log(`«${rama}» no tiene corridas en GitHub: ¿ya hiciste push?`); process.exit(2); }
  let local = ""; try { local = git("rev-parse", "--verify", "--quiet", `origin/${rama}`); } catch {}       // lo último que subiste (según tu último fetch o push)
  const c = (corrida && corridas.find((x) => x.run_number === corrida)) || corridas.find((x) => x.head_sha === local) || corridas[0];
  if (local && !corrida && c.head_sha !== local) console.log(`OJO: lo último que subiste (${local.slice(0, 7)}) todavía no tiene corrida; esta es la de ${c.head_sha.slice(0, 7)}.`);
  const min = (a, b) => ((new Date(b || Date.now()) - new Date(a)) / 60000).toFixed(0);
  const ESTADO = { success: "BIEN", failure: "MAL", cancelled: "cancelada (la reemplazó un push más nuevo o alguien la detuvo)", skipped: "no tocaba" };
  console.log(`revisar #${c.run_number} · ${rama} · ${c.head_sha.slice(0, 7)} · ${c.status === "completed" ? ESTADO[c.conclusion] || c.conclusion : `todavía corriendo (lleva ${min(c.run_started_at)} min)`}${c.status === "completed" ? ` · ${min(c.run_started_at, c.updated_at)} min` : ""}`);
  console.log(c.html_url);
  const trabajos = (await api(`actions/runs/${c.id}/jobs?per_page=100`)).jobs;
  for (const t of trabajos) if (t.conclusion !== "success" && t.conclusion !== "skipped") console.log(`  ${t.status === "completed" ? ESTADO[t.conclusion] || t.conclusion : t.status === "in_progress" ? "corriendo" : "en espera"} · ${t.name}`);
  const res = trabajos.find((t) => t.name === "resumen");
  if (res && res.status === "completed") for (const a of await api(`check-runs/${res.id}/annotations?per_page=50`)) if (a.title) console.log(`  ${a.annotation_level === "failure" ? "MAL " : a.annotation_level === "warning" ? "OJO " : "    "}${a.title}: ${a.message}`);
  if (detalle) { const t = trabajos.find((x) => x.name === detalle); if (!t) console.log(`no hay trabajo «${detalle}» en esta corrida`); else for (const a of await api(`check-runs/${t.id}/annotations?per_page=50`)) if (/^detalle/.test(a.title || "")) console.log(`\n${a.title}\n${a.message}`); }
  process.exit(c.status !== "completed" ? 3 : c.conclusion === "success" ? 0 : 1);
} catch (e) { console.error(e.message); process.exit(2); }
