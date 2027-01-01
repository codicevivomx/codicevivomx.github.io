// Qué suites tocan según lo que cambió (integración continua, .github/workflows/revisar.yml; docs/arquitectura.md).
//   node suites-cambiadas.mjs --base <commit>      lista las suites de los archivos cambiados desde <commit>
//   node suites-cambiadas.mjs --todas              todas (los PR a main)
//   … --correr                                     además las corre una tras otra y falla si alguna falla
//   … --matriz                                     escribe los trabajos para la matriz de GitHub (uno por suite o tanda)
//   node suites-cambiadas.mjs --trabajo <nombre> --correr      corre un solo trabajo de la matriz
// Al correr cuenta «ok» y «MAL/FALLA» de cada suite y deja resultado-<trabajo>.json (env RESULTADOS = carpeta) para el
// resumen (resumen-github.mjs). Una falla que esté en fallas-conocidas.json y no haya vencido no pone en rojo. Con cualquier otra la suite se repite una vez:
// si falla igual, rojo; si no, amarillo «inestable» con su nombre a la vista.
// Una pieza cambió (su página o su modelo) → su suite. Cambió el kit, three o el probador → las suites del kit.
// En la PC de Gato se corre con turno.mjs (semáforo); en GitHub no hace falta: la máquina es solo para esto.
import { execFileSync, spawn } from "node:child_process";
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { delMolde } from "./revisar-piezas.mjs";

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
const KIT = [K("probar-kit.mjs"), K("probar-camara.mjs"), K("probar-navegacion.mjs"), K("probar-agarre.mjs"), K("probar-alternativos.mjs"), K("probar-amatl.mjs"), K("probar-por-que.mjs"), K("probar-pagina-larga.mjs"), K("probar-panel.mjs"), K("probar-encontrada.mjs"), K("probar-encontrar.mjs"), K("probar-sin-reloj.mjs")];

// 23 dic 2026 (pedidos de B y de F): suites que viven junto a su página y no en modelos/. Reciben la carpeta de capturas como primer
// argumento. Las de tres anchos (360, 390 y 412) van una tanda por ancho, para no frenar cada subida; todas con SIN_MEDIR=1 (en la
// máquina de GitHub no se mide rendimiento). Una suite que todavía no llegó a la rama (la página de F) no se lista: entra sola al llegar.
const I = (p, f) => `plantilla/interactivos/${p}/pruebas/${f}`, ANCHOS = [360, 390, 412];
const FUERA = [
  { suite: I("unidad-lo-vivo-de-cerca", "probar-motores.mjs"), nombre: "unidad-motores", cuando: /^plantilla\/interactivos\/unidad-lo-vivo-de-cerca\// },
  { suite: I("unidad-lo-vivo-de-cerca", "probar-unidad.mjs"), cuando: /^plantilla\/interactivos\/unidad-lo-vivo-de-cerca\//, anchos: true },
  // la célula que se usa es c/ (pedido 14 de B); probar-sub-celula.mjs es la del prototipo viejo y ya no se corre aquí
  { suite: I("sub-celula-vegetal", "probar-look-dev.mjs"), nombre: "celula", args: ["c"], cuando: /^plantilla\/interactivos\/sub-celula-vegetal\//, anchos: true },
  { suite: I("sub-celula-vegetal", "probar-motores.mjs"), nombre: "celula-motores", cuando: /^plantilla\/interactivos\/sub-celula-vegetal\// },
  // las del microscopio que pide A; la de los seis motores entra sola cuando llegue su rama
  { suite: "plantilla/modelos/microscopio/fuentes/probar-enlace-unidad.mjs", nombre: "micro-enlace", cuando: /^plantilla\/(interactivos\/microscopio-demo|modelos\/microscopio)\// },
  { suite: "plantilla/modelos/microscopio/fuentes/probar-microscopio-seis.mjs", nombre: "micro-seis", cuando: /^plantilla\/(interactivos\/microscopio-demo|modelos\/microscopio)\// },
  // 24 dic, pedidos de A: revólver y objetos del microscopio, los botones de todas las piezas, el ejemplo de Tlahcuilo y las versiones de los motores
  { suite: "plantilla/modelos/microscopio/fuentes/probar-revolver-ocular.mjs", nombre: "micro-revolver", cuando: /^plantilla\/(interactivos\/(microscopio-demo|kit)|modelos\/microscopio)\// },
  { suite: "plantilla/modelos/microscopio/fuentes/probar-objetos-microscopio.mjs", nombre: "micro-objetos", cuando: /^plantilla\/(interactivos\/(microscopio-demo|kit)|modelos\/microscopio)\// },
  { suite: K("probar-botones-piezas.mjs"), nombre: "botones-piezas", cuando: /^plantilla\/interactivos\/(kit\/|[^/]+\/(index\.html|[^/]+\.css)$)/ },
  { suite: K("probar-ejemplo-tlahcuilo.mjs"), nombre: "tlahcuilo-ejemplo", cuando: /^plantilla\/interactivos\/(tlahcuilo|kit)\// },
  { suite: K("revisar-versiones.mjs"), node: true, cuando: /^(plantilla\/interactivos\/kit\/|docs\/[\w-]+-cambios\.md$)/ },
  // 24 dic, D: «Mi cuaderno» abre con un solo toque aunque la lista se esté deslizando
  { suite: K("probar-cuaderno-toques.mjs"), nombre: "cuaderno-toques", cuando: /^plantilla\/interactivos\/(clasifica\/|kit\/(toque-firme|cuaderno)\.js$)/ },
  { suite: K("probar-toque-firme.mjs"), nombre: "toque-firme", cuando: /^plantilla\/interactivos\/(clasifica\/|vacunas\/|unidad-lo-vivo-de-cerca\/|sub-celula-vegetal\/comun\/|kit\/toque-firme\.js$)/ },
  // 24 dic, pedidos 11 y 13 de C: la mano del mechero y sus cuentas de gas y de tubo (estas dos, en node)
  { suite: K("probar-maitl-intencion.mjs"), nombre: "maitl-intencion", cuando: /^plantilla\/interactivos\/(mechero\/(tacto\.json|mandos\.js)$|kit\/maitl)/ },
  { suite: "plantilla/modelos/mechero/fuentes/probar-gas.mjs", node: true, cuando: /^plantilla\/interactivos\/(mechero\/(quemador|valores)\.js|kit\/ollin\/(termico\.js|datos\/calibracion\.json))$/ },
  { suite: "plantilla/modelos/mechero/fuentes/probar-tubo.mjs", node: true, cuando: /^plantilla\/interactivos\/(mechero\/(tubo|quemador)\.js|kit\/ollin\/(termico\.js|datos\/calibracion\.json))$/ },
  { suite: I("sub-paramecio", "probar-paramecio.mjs"), cuando: /^plantilla\/interactivos\/sub-paramecio\//, anchos: true },
  { suite: "plantilla/pagina/pruebas/probar-pagina.mjs", nombre: "f-pagina", cuando: /^plantilla\/pagina\// },
  { suite: "plantilla/pagina/pruebas/probar-salon.mjs", nombre: "f-salon", cuando: /^plantilla\/pagina\// },
  { suite: "plantilla/pagina/pruebas/probar-ritmo.mjs", node: true, cuando: /^plantilla\/pagina\// },
  { suite: "plantilla/interfaz/pruebas/probar-interfaz.mjs", nombre: "f-interfaz", cuando: /^plantilla\/interfaz\// },
  { suite: "plantilla/interfaz/pruebas/probar-contraste.mjs", node: true, cuando: /^plantilla\/interfaz\// },
  // las piezas hechas con el molde (docs/molde.md): cada una trae su prueba y aquí entra sola
  ...delMolde(join(RAIZ, "plantilla", "interactivos")).map((id) => ({ suite: K(`probar-${id}.mjs`), nombre: `pieza-${id}`, cuando: new RegExp(`^plantilla/interactivos/(${id}/|kit/pieza[./])`) })),
  { suite: K("probar-pieza-nueva.mjs"), node: true, cuando: /^plantilla\/(modelos\/kit-instrumentos\/(plantilla-pieza\/|fuentes\/(pieza-nueva|molde-contrato|conectores|revisar-piezas|probar-pieza-nueva)\.mjs$)|interactivos\/kit\/(pieza[./]|contrato\.js$))/ },
  { suite: K("probar-comodidad.mjs"), node: true, cuando: /^(docs\/aprobadas-por-gato\.json$|plantilla\/(modelos\/kit-instrumentos\/fuentes\/(comodidad\/|(revisar|probar)-comodidad\.mjs$)|interactivos\/kit\/(pieza[./]|contrato\.js$)))/ },
  { suite: K("probar-maitl-dedo.mjs"), node: true, cuando: /^plantilla\/(modelos\/kit-instrumentos\/fuentes\/probar-maitl-dedo\.mjs$|interactivos\/(kit\/(maitl-dedo|contrato)\.js$|microscopio-demo\/(comodidad|tacto)\.json$))/ },
  { suite: K("probar-momento.mjs"), node: true, cuando: /^plantilla\/(modelos\/kit-instrumentos\/fuentes\/probar-momento\.mjs$|interactivos\/kit\/(pieza[./]|ollin\/(nucleo|fluidos)\.js$))/ },
  { suite: K("probar-practica.mjs"), node: true, cuando: /^plantilla\/(modelos\/kit-instrumentos\/fuentes\/probar-practica\.mjs$|interactivos\/kit\/pieza[./])/ },
  { suite: K("probar-liquido.mjs"), node: true, cuando: /^plantilla\/(modelos\/kit-instrumentos\/fuentes\/probar-liquido\.mjs$|interactivos\/kit\/liquido\.js$)/ },
  { suite: K("probar-cuadro-vacio.mjs"), nombre: "cuadro-vacio", cuando: /^plantilla\/(modelos\/kit-instrumentos\/fuentes\/(probar-cuadro-vacio|vigia-cuadros)\.mjs$|interactivos\/kit\/calidad\.js$)/ },
  { suite: K("probar-minijuego.mjs"), nombre: "minijuego", cuando: /^plantilla\/(modelos\/kit-instrumentos\/fuentes\/probar-minijuego\.mjs$|interactivos\/kit\/(minijuego\.(js|css)|pieza\.js)$)/ },
  { suite: K("probar-molde.mjs"), nombre: "molde", cuando: /^plantilla\/(modelos\/kit-instrumentos\/(plantilla-pieza\/|fuentes\/(pieza-nueva|probar-molde|molde-pruebas|letra-grande)\.mjs$)|interactivos\/kit\/pieza[./])/ },
  // 1 ene, unión final: la portada, explorar durante un paso, «Foto» en el ocular y las diez laminillas en sus tres modos
  { suite: K("foto-entrada.mjs"), nombre: "micro-entrada", args: ["prueba"], cuando: /^plantilla\/(interactivos\/(microscopio-demo|kit)|modelos\/microscopio)\// },
  { suite: K("probar-explorar.mjs"), nombre: "micro-explorar", cuando: /^plantilla\/(interactivos\/(microscopio-demo|kit)|modelos\/microscopio)\// },
  { suite: K("probar-fotos-ocular.mjs"), nombre: "micro-fotos-ocular", cuando: /^plantilla\/(interactivos\/(microscopio-demo|kit)|modelos\/microscopio)\// },
  { suite: K("probar-muestras.mjs"), nombre: "micro-muestras", cuando: /^plantilla\/(interactivos\/(microscopio-demo|kit)|modelos\/microscopio)\// },
].filter((x) => existsSync(join(RAIZ, x.suite)));
// 22 dic 2026 (carril D): suites que pasan de 30 min se corren en tandas, cada una con su Chrome nuevo (env TANDA=1..n)
const TANDAS = { [SUITES.mechero]: 2, [SUITES.separacion]: 2, [SUITES["microscopio-demo"]]: 4, ...Object.fromEntries(FUERA.filter((x) => x.anchos).map((x) => [x.suite, ANCHOS.length])) };          // la del microscopio ya traía sus 4 tandas (16 dic)
const args = process.argv.slice(2), todas = args.includes("--todas"), correr = args.includes("--correr");
const base = args[args.indexOf("--base") + 1];
const OLLIN_D = [K("probar-ollin-fuerzas.mjs"), K("probar-ollin-fluidos.mjs"), K("probar-ollin-osmosis.mjs"), K("probar-ollin-laminilla.mjs"), K("probar-ollin-optica.mjs"), K("probar-ollin-materia.mjs"), K("probar-ollin-paginas-d.mjs")];        // 21 dic, carril D: mecánica y óptica (node) y sus dos páginas de prueba (Chrome)
const TODAS = () => [OLLIN, CALOR, OLLIN_PAGINA, ...OLLIN_D, ...KIT, ...Object.values(SUITES), ...FUERA.map((x) => x.suite)];
const NODE = [OLLIN, CALOR, K("probar-ollin-fuerzas.mjs"), K("probar-ollin-fluidos.mjs"), K("probar-ollin-osmosis.mjs"), K("probar-ollin-laminilla.mjs"), K("probar-ollin-optica.mjs"), K("probar-ollin-materia.mjs"), K("probar-encontrada.mjs"), K("probar-encontrar.mjs"), K("probar-sin-reloj.mjs"), ...FUERA.filter((x) => x.node).map((x) => x.suite)];      // sin Chrome y de segundos: van juntas en un trabajo
function suitesDe(archivos) {
  const s = new Set();
  for (const a of archivos) {
    let m;
    if (/^\.github\/workflows\/revisar\.yml$|\/fuentes\/(suites-cambiadas|resumen-github|chrome-temporal)\.mjs$|\/fuentes\/fallas-conocidas\.json$|^package(-lock)?\.json$/.test(a)) return TODAS();   // cambió cómo se prueba: todo
    if (/^plantilla\/interactivos\/(kit|microscopio-demo\/vendor)\//.test(a) || /^plantilla\/modelos\/kit-instrumentos\/fuentes\/(probador|probar-)/.test(a)) KIT.forEach((x) => s.add(x));
    if (/^plantilla\/interactivos\/(kit\/)?ollin\//.test(a)) { s.add(OLLIN); s.add(CALOR); s.add(OLLIN_PAGINA); OLLIN_D.forEach((x) => s.add(x)); }
    if ((m = a.match(/^plantilla\/interactivos\/([^/]+)\//)) && SUITES[m[1]]) s.add(SUITES[m[1]]);
    for (const x of FUERA) if (x.cuando.test(a)) s.add(x.suite);
    if ((m = a.match(/^plantilla\/modelos\/([^/]+)\//)) && SUITES[MODELO[m[1]] || m[1]]) s.add(SUITES[MODELO[m[1]] || m[1]]);
    if ((m = a.match(/^plantilla\/modelos\/kit-instrumentos\/fuentes\/(probar-[\w-]+\.mjs)$/))) s.add(K(m[1]));
  }
  // una prueba del kit que cambió pero no está registrada no tiene trabajo en la matriz: se dice, no se manda a correr
  return [...s].filter((x) => TODAS().includes(x) || (console.log("sin registrar (GitHub no la corre): " + x), false));
}
// autoprueba: una pieza, su modelo, el kit, y un cambio solo de docs (nada)
{
  const t = suitesDe(["plantilla/interactivos/mechero/mechero.js", "plantilla/modelos/tiras-ph/fuentes/x.py", "docs/plan.md"]);
  if (t.length !== 2 || !t.includes(SUITES.mechero) || !t.includes(SUITES.ph)) throw new Error("suitesDe: " + t);
  const u = suitesDe(["plantilla/interactivos/unidad-lo-vivo-de-cerca/unidad.js"]);
  if (existsSync(join(RAIZ, I("unidad-lo-vivo-de-cerca", "probar-unidad.mjs"))) && (u.length !== 3 || u.filter((x) => x.includes("unidad-lo-vivo-de-cerca/pruebas/")).length !== 2)) throw new Error("suitesDe: la unidad: " + u);
  if (!suitesDe(["plantilla/interactivos/kit/camara.js"]).includes(K("probar-navegacion.mjs")) || suitesDe(["docs/plan.md"]).length) throw new Error("suitesDe: kit/docs");
}

let lista;
const uno = args.includes("--trabajo") ? args[args.indexOf("--trabajo") + 1] : "";
if (todas || uno) lista = TODAS();
else {
  if (!base) { console.error("falta --base <commit> o --todas"); process.exit(2); }
  const cambios = execFileSync("git", ["diff", "--name-only", `${base}...HEAD`], { cwd: RAIZ, encoding: "utf8" }).split(/\r?\n/).filter(Boolean);
  lista = suitesDe(cambios);
  console.log(`${cambios.length} archivos cambiados desde ${base.slice(0, 8)}`);
}
// los trabajos de la matriz: las de node juntas, cada suite de Chrome sola y las largas por tanda
const nombreDe = (x) => FUERA.find((y) => y.suite === x)?.nombre || basename(x, ".mjs").replace(/^(captura|probar)-/, "");
function trabajosDe(suites) {
  const t = [], node = suites.filter((x) => NODE.includes(x));
  if (node.length) t.push({ nombre: "ollin-node", pasos: node.map((suite) => ({ suite, tanda: 0 })) });
  for (const suite of suites) if (!NODE.includes(suite)) {
    if (TANDAS[suite]) for (let k = 1; k <= TANDAS[suite]; k++) t.push({ nombre: `${nombreDe(suite)}-${k}`, pasos: [{ suite, tanda: k }] });
    else t.push({ nombre: nombreDe(suite), pasos: [{ suite, tanda: 0 }] });
  }
  return t;
}
{ // autoprueba: nombres únicos, tandas, y un cambio al flujo corre todo
  const tr = trabajosDe(TODAS()).map((x) => x.nombre);
  if (!["ollin-node", "mechero-1", "mechero-2", "separacion-2", "navegacion"].every((n) => tr.includes(n)) || new Set(tr).size !== tr.length) throw new Error("trabajosDe: " + tr);
  if (suitesDe([".github/workflows/revisar.yml"]).length !== TODAS().length) throw new Error("suitesDe: el flujo");
}
let trabajos = trabajosDe(lista);
if (uno) { trabajos = trabajosDe(TODAS()).filter((t) => t.nombre === uno); if (!trabajos.length) { console.error("no hay trabajo «" + uno + "»"); process.exit(2); } }
else console.log(lista.length ? `suites (${lista.length}):\n  ${lista.join("\n  ")}` : "ninguna suite que correr");
if (args.includes("--matriz")) {
  const m = JSON.stringify({ trabajo: trabajos.map((t) => t.nombre) });
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `matriz=${m}\nhay=${trabajos.length ? "si" : "no"}\n`);
  console.log("matriz: " + m);
}

// una falla conocida: misma suite, el texto aparece en el nombre de la falla y la fecha límite no ha pasado
const CONOCIDAS = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "fallas-conocidas.json"), "utf8")).fallas;
const RENDIMIENTO = /cuadros por segundo|\bcps\b|\bfps\b/i;
const HOY = new Date().toISOString().slice(0, 10);
const conocida = (suite, falla, hoy = HOY) => CONOCIDAS.find((c) => basename(suite) === c.suite && falla.includes(c.falla) && hoy <= c.limite) || null;
// corre una suite y cuenta: «ok …» (o «bien …», la página de F) y «MAL …» (probar-*), «FALLA …» (captura-*) o «PRUEBA {…"ok":false}» (microscopio)
function correrSuite(suite, tanda) {
  return new Promise((listo) => {
    const t0 = Date.now(), fallas = [], largas = [], pulso = []; let bien = 0, resto = "", cola = "";
    const fuera = FUERA.find((x) => x.suite === suite);          // junto a su página: carpeta de capturas y, por tanda, su ancho
    const extra = fuera ? [join(tmpdir(), "suites", nombreDe(suite)), ...(fuera.args || []), ...(fuera.anchos && tanda ? [String(ANCHOS[tanda - 1])] : [])] : [];
    const h = spawn(process.execPath, [join(RAIZ, suite), ...extra], { cwd: fuera ? RAIZ : join(RAIZ, dirname(suite)), env: { ...process.env, ...(tanda ? { TANDA: String(tanda) } : {}), ...(fuera ? { SIN_MEDIR: "1" } : {}) } });
    const tope = setTimeout(() => { fallas.push("pasó de 40 minutos y se detuvo"); h.kill(); }, 40 * 60000);
    const lee = (trozo) => {
      process.stdout.write(trozo); resto += trozo; cola = (cola + trozo).slice(-3000); const r = resto.split(/\r?\n/); resto = r.pop() || "";
      for (const l of r) { if (/^(pulso|TIEMPO) /.test(l)) pulso.push(l.slice(0, 200));
        if (l.startsWith("PRUEBA {")) {          // captura-demo.mjs: un JSON por prueba, con «prueba» y «ok»
          let p = null; try { p = JSON.parse(l.slice(7)); } catch { /* renglón cortado */ }
          if (p && p.ok === true) bien++; else if (p && p.ok === false) { fallas.push(String(p.prueba).slice(0, 300)); largas.push(l.slice(7, 2500)); }
          continue;
        }
        const m = l.match(/^\s*(ok|bien|MAL|FALLA)\s(.*)$/); if (!m) continue; if (m[1] === "ok" || m[1] === "bien") bien++; else { fallas.push(m[2].trim().slice(0, 300)); largas.push(m[2].trim().slice(0, 2500)); } }
    };
    h.stdout.setEncoding("utf8").on("data", lee); h.stderr.setEncoding("utf8").on("data", (x) => { process.stderr.write(x); cola = (cola + x).slice(-3000); });
    h.on("close", (sale, senal) => {
      clearTimeout(tope);
      if (sale !== 0 && !fallas.length) { fallas.push(`la suite terminó con ${sale ?? senal} sin decir qué falló`); largas.push(`la suite terminó con ${sale ?? senal} sin decir qué falló. Lo último que imprimió:\n${cola}`); }
      // en GitHub: el detalle completo de cada falla y el pulso de la máquina, como anotación del trabajo («npm run github -- --detalle <trabajo>»)
      if (process.env.GITHUB_ACTIONS && (largas.length || sale !== 0)) console.log(`::notice title=detalle · ${basename(suite)}${tanda ? ` · tanda ${tanda}` : ""}::${[...largas.map((x) => "MAL " + x), ...pulso].join("\n").slice(0, 30000).replace(/%/g, "%25").replace(/\r/g, "").replace(/\n/g, "%0A")}`);
      listo({ suite, tanda, bien, min: +((Date.now() - t0) / 60000).toFixed(1), sale: sale ?? String(senal),
        // una medida de rendimiento no vale en la máquina de GitHub (sin tarjeta de video): se anota, a la vista, y no pone en rojo
        fallas: fallas.map((nombre) => { const c = conocida(suite, nombre); return c ? { nombre, conocida: `${c.tipo || "conocida"}${c.frecuencia ? `, ${c.frecuencia}` : ""}, dueño ${c.dueno}, límite ${c.limite}` } : process.env.GITHUB_ACTIONS && RENDIMIENTO.test(nombre) ? { nombre, conocida: "medida de rendimiento: solo vale en la PC" } : { nombre }; }) });
    });
  });
}
// la misma falla en dos corridas: el nombre sin su evidencia (lo que va tras « {», « [» o « (» cambia de una corrida a otra)
export const claveDe = (nombre) => nombre.split(/ [[{(]/)[0].trim();
// Regla del 23 dic (coordinador): si una suite falla con algo que no está en la lista, se repite UNA vez. Lo que falla igual las dos
// veces queda en rojo; lo que solo falló en una, en amarillo como «inestable», con su nombre a la vista. Nunca se oculta.
export function juntar(r1, r2) {
  const en = (r, f) => r.fallas.some((g) => !g.conocida && claveDe(g.nombre) === claveDe(f.nombre));
  const fallas = r1.fallas.map((f) => f.conocida || en(r2, f) ? f : { ...f, inestable: true, conocida: "inestable: falló a la primera y pasó al repetir" });
  for (const f of r2.fallas) if (!f.conocida && !en(r1, f)) fallas.push({ ...f, inestable: true, conocida: "inestable: pasó a la primera y falló al repetir" });
  return { ...r1, fallas, repetida: true, min: +(r1.min + r2.min).toFixed(1) };
}
if (process.argv.includes("--probar-juntar")) {          // autoprueba de la regla
  const r = juntar({ min: 1, fallas: [{ nombre: "a {1}" }, { nombre: "b" }, { nombre: "c", conocida: "fija" }] }, { min: 2, fallas: [{ nombre: "a {2}" }, { nombre: "d" }] });
  const s = r.fallas.map((f) => f.nombre[0] + (f.inestable ? "i" : f.conocida ? "c" : "R")).join(" ");
  if (s !== "aR bi cc di" || r.min !== 3) { console.error("juntar MAL: " + s); process.exit(1); }
  console.log("juntar bien: " + s); process.exit(0);
}
if (correr) {
  let rojo = 0;
  for (const t of trabajos) {
    const res = [];
    for (const p of t.pasos) {
      console.log(`\n=== ${p.suite}${p.tanda ? ` · tanda ${p.tanda} de ${TANDAS[p.suite]}` : ""}`);
      let r = await correrSuite(p.suite, p.tanda);
      if (r.fallas.some((f) => !f.conocida)) { console.log(`\n=== se repite una vez ${basename(p.suite)}: falló con algo que no está en la lista`); r = juntar(r, await correrSuite(p.suite, p.tanda)); }
      res.push(r);
      const nuevas = r.fallas.filter((f) => !f.conocida);
      console.log(`--- ${basename(p.suite)}: ${r.bien} bien, ${r.fallas.length} mal (${r.fallas.length - nuevas.length} conocidas), ${r.min} min`);
      rojo += nuevas.length;
    }
    if (process.env.RESULTADOS) { mkdirSync(process.env.RESULTADOS, { recursive: true }); writeFileSync(join(process.env.RESULTADOS, `resultado-${t.nombre}.json`), JSON.stringify({ trabajo: t.nombre, res }, null, 1)); }
  }
  console.log(rojo ? `\nFALLAS NUEVAS (las dos veces): ${rojo}` : "\nTODAS BIEN (o solo fallas conocidas o inestables)");
  process.exit(rojo ? 1 : 0);
}
