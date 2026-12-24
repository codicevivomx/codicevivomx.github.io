// pr-abierto.mjs — ¿la rama de este push tiene un PR abierto a main que ya va a correr TODAS las suites sobre este mismo commit?
// Lo usa el trabajo «plan» de .github/workflows/revisar.yml para no correr las suites dos veces (push y pull_request).
// Imprime una sola palabra:
//   <número>  hay PR abierto a main, su punta es este commit y se puede mezclar → las suites las corre el PR; el push, solo lo rápido
//   no        la rama no tiene PR abierto → el push sigue como siempre
//   duda      no se pudo saber (falló la consulta, o el PR choca con main y GitHub no corre sus pruebas) → el push corre TODO
// Nunca contesta un número si no está seguro: ante la duda, se corre de más, no de menos.
//   node pr-abierto.mjs            (usa GITHUB_REPOSITORY, GITHUB_REF_NAME, GITHUB_SHA y, si hay, GH_TOKEN)
//   node pr-abierto.mjs --probar   autoprueba de la regla, sin red
/** @param {any} lista PR abiertos de la rama hacia main @param {any} pr el primero, con «mergeable» @param {string} sha */
export function decide(lista, pr, sha) {
  if (!Array.isArray(lista)) return "duda";
  if (!lista.length) return "no";
  if (!pr || !pr.head || pr.state !== "open" || pr.base?.ref !== "main") return "duda";
  if (pr.head.sha !== sha) return "espera";            // el PR todavía no ve este commit
  if (pr.mergeable === true) return String(pr.number);
  return pr.mergeable === false ? "duda" : "espera";   // false: choca con main y GitHub no corre pull_request; null: aún lo calcula
}
if (process.argv.includes("--probar")) {
  const pr = (x) => ({ number: 7, state: "open", base: { ref: "main" }, head: { sha: "a" }, mergeable: true, ...x });
  const casos = [[decide(null, null, "a"), "duda"], [decide([], null, "a"), "no"], [decide([1], pr({}), "a"), "7"], [decide([1], pr({ mergeable: false }), "a"), "duda"],
    [decide([1], pr({ mergeable: null }), "a"), "espera"], [decide([1], pr({}), "b"), "espera"], [decide([1], pr({ state: "closed" }), "a"), "duda"], [decide([1], pr({ base: { ref: "otra" } }), "a"), "duda"], [decide([1], {}, "a"), "duda"]];
  const mal = casos.filter(([a, b]) => a !== b);
  console.log(mal.length ? "pr-abierto MAL: " + JSON.stringify(mal) : `pr-abierto bien: ${casos.length} casos`); process.exit(mal.length ? 1 : 0);
}
const { GITHUB_REPOSITORY: repo = "", GITHUB_REF_NAME: rama = "", GITHUB_SHA: sha = "", GH_TOKEN } = process.env;
const pide = async (/** @type {string} */ url) => { const r = await fetch(url, { headers: { accept: "application/vnd.github+json", ...(GH_TOKEN ? { authorization: "Bearer " + GH_TOKEN } : {}) } }); if (!r.ok) throw new Error(String(r.status)); return r.json(); };
let sale = "duda";
try {
  if (!repo || !rama || !sha) throw new Error("faltan datos");
  const lista = await pide(`https://api.github.com/repos/${repo}/pulls?state=open&base=main&head=${repo.split("/")[0]}:${encodeURIComponent(rama)}`);
  for (let i = 0; i < 8; i++) {                         // «mergeable» tarda unos segundos en calcularse tras un push
    sale = decide(lista, lista.length ? await pide(lista[0].url) : null, sha);
    if (sale !== "espera") break;
    await new Promise((r) => setTimeout(r, 5000));
  }
} catch { sale = "duda"; }
console.log(sale === "espera" ? "duda" : sale);
