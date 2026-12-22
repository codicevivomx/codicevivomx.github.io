// Qué suites tocan según lo que cambió (integración continua, .github/workflows/revisar.yml; docs/arquitectura.md).
//   node suites-cambiadas.mjs --base <commit>      lista las suites de los archivos cambiados desde <commit>
//   node suites-cambiadas.mjs --todas              todas (los PR a main)
//   … --correr                                     además las corre una tras otra y falla si alguna falla
// Una pieza cambió (su página o su modelo) → su suite. Cambió el kit, three o el probador → las suites del kit.
// En la PC de Gato se corre con turno.mjs (semáforo); en GitHub no hace falta: la máquina es solo para esto.
import { execFileSync, spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "..");
const M = (m, f) => `plantilla/modelos/${m}/fuentes/${f}`, K = (f) => M("kit-instrumentos", f);
// pieza (carpeta de interactivos/) → su suite
const SUITES = {
  balanza: M("balanza", "captura-balanza.mjs"), clasifica: M("clasifica", "captura-clasifica.mjs"),
  dinamometro: M("dinamometro", "captura-dinamometro.mjs"), estereoscopio: M("estereoscopio", "captura-estereo.mjs"),
  mechero: M("mechero", "captura-mechero.mjs"), "microscopio-demo": M("microscopio", "captura-demo.mjs"),
  "prensa-jeringas": M("prensa-jeringas", "captura-prensa.mjs"), probeta: M("probeta", "captura-probeta.mjs"),
  separacion: M("separacion", "captura-separacion.mjs"), termometro: M("termometro", "captura-termometro.mjs"),
  ph: M("tiras-ph", "captura-ph.mjs"), vacunas: M("vacunas", "captura-vacunas.mjs"),
};
const MODELO = { microscopio: "microscopio-demo", "tiras-ph": "ph" };       // carpeta de modelos/ → pieza, cuando no se llaman igual
const OLLIN = K("probar-ollin.mjs"), OLLIN_PAGINA = K("probar-ollin-pagina.mjs"), CALOR = K("probar-referencias-calor.mjs");                                         // el motor: en node, sin Chrome
const KIT = [K("probar-kit.mjs"), K("probar-camara.mjs"), K("probar-navegacion.mjs"), K("probar-agarre.mjs"), K("probar-alternativos.mjs")];

// 22 dic 2026 (carril D): suites que pasan de 30 min se corren en tandas, cada una con su Chrome nuevo (env TANDA=1..n)
const TANDAS = { [SUITES.mechero]: 2, [SUITES.separacion]: 2 };
const args = process.argv.slice(2), todas = args.includes("--todas"), correr = args.includes("--correr");
const base = args[args.indexOf("--base") + 1];
const OLLIN_D = [K("probar-ollin-fuerzas.mjs"), K("probar-ollin-optica.mjs"), K("probar-ollin-materia.mjs"), K("probar-ollin-paginas-d.mjs")];        // 21 dic, carril D: mecánica y óptica (node) y sus dos páginas de prueba (Chrome)
function suitesDe(archivos) {
  const s = new Set();
  for (const a of archivos) {
    let m;
    if (/^plantilla\/interactivos\/(kit|microscopio-demo\/vendor)\//.test(a) || /^plantilla\/modelos\/kit-instrumentos\/fuentes\/(probador|probar-)/.test(a)) KIT.forEach((x) => s.add(x));
    if (/^plantilla\/interactivos\/(kit\/)?ollin\//.test(a)) { s.add(OLLIN); s.add(CALOR); s.add(OLLIN_PAGINA); OLLIN_D.forEach((x) => s.add(x)); }
    if ((m = a.match(/^plantilla\/interactivos\/([^/]+)\//)) && SUITES[m[1]]) s.add(SUITES[m[1]]);
    if ((m = a.match(/^plantilla\/modelos\/([^/]+)\//)) && SUITES[MODELO[m[1]] || m[1]]) s.add(SUITES[MODELO[m[1]] || m[1]]);
    if ((m = a.match(/^plantilla\/modelos\/kit-instrumentos\/fuentes\/(probar-[\w-]+\.mjs)$/))) s.add(K(m[1]));
  }
  return [...s];
}
// autoprueba: una pieza, su modelo, el kit, y un cambio solo de docs (nada)
{
  const t = suitesDe(["plantilla/interactivos/mechero/mechero.js", "plantilla/modelos/tiras-ph/fuentes/x.py", "docs/plan.md"]);
  if (t.length !== 2 || !t.includes(SUITES.mechero) || !t.includes(SUITES.ph)) throw new Error("suitesDe: " + t);
  if (!suitesDe(["plantilla/interactivos/kit/camara.js"]).includes(K("probar-navegacion.mjs")) || suitesDe(["docs/plan.md"]).length) throw new Error("suitesDe: kit/docs");
}

let lista;
if (todas) lista = [OLLIN, CALOR, OLLIN_PAGINA, ...OLLIN_D, ...KIT, ...Object.values(SUITES)];
else {
  if (!base) { console.error("falta --base <commit> o --todas"); process.exit(2); }
  const cambios = execFileSync("git", ["diff", "--name-only", `${base}...HEAD`], { cwd: RAIZ, encoding: "utf8" }).split(/\r?\n/).filter(Boolean);
  lista = suitesDe(cambios);
  console.log(`${cambios.length} archivos cambiados desde ${base.slice(0, 8)}`);
}
console.log(lista.length ? `suites (${lista.length}):\n  ${lista.join("\n  ")}` : "ninguna suite que correr");
if (correr) {
  const mal = [];
  for (const s of lista) for (let t = 1; t <= (TANDAS[s] || 1); t++) {
    const tanda = TANDAS[s] ? ` · tanda ${t} de ${TANDAS[s]}` : "";
    console.log(`\n=== ${s}${tanda}`);
    const r = spawnSync(process.execPath, [join(RAIZ, s)], { cwd: join(RAIZ, dirname(s)), stdio: "inherit", timeout: 40 * 60000, env: TANDAS[s] ? { ...process.env, TANDA: String(t) } : process.env });
    if (r.status !== 0) mal.push(`${s}${tanda} (${r.status ?? r.signal})`);
  }
  console.log(mal.length ? `\nFALLARON ${mal.length}:\n  ${mal.join("\n  ")}` : "\nTODAS BIEN");
  process.exit(mal.length ? 1 : 0);
}
