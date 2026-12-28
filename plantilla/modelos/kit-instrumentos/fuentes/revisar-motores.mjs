// revisar-motores.mjs — «npm run revisar:motores» (docs/motores.md): qué pieza usa qué motor, sacado del código.
// Por cada página de plantilla/interactivos/ sigue los import desde su entrada (sin entrar al kit) y mira dos cosas por motor:
//   usa      la página importa la puerta del motor (crearTlahcuilo, crearControles/crearMano, kit/ollin/, crearTlamatini, …)
//   declara  la página trae los datos que ese motor pide (niveles.json, tacto.json, la mesa, "tlamatini", eventos, coleccion)
// Tlahcuilo tiene dos puertas: kit/tlahcuilo.js, para piezas con three, y crearAguaRecipiente de kit/agua-recipiente.js, que no carga three:
// así una pieza de pura agua y vidrio abre rápido en un celular. Las dos piden niveles.json.
// conectado = usa y declara · a medias = solo una de las dos · falta = ninguna.
// no aplica = la pieza lo declara con su razón en <pieza>/motores.json: { "no_aplica": { "Ollin": "por qué esta pieza no lo necesita" } }.
// Sin razón (menos de 10 letras) sigue contando como falta; si el código sí usa el motor, manda el código.
// «Aprobada por Gato» sale de docs/aprobadas-por-gato.json, y pide fecha y sus palabras: conectada o en verde no quiere decir aprobada.
// Con --json da lo mismo en datos, con los archivos que lee cada página: lo usa panel-piezas.mjs (docs/panel-piezas.md).
// No pone en rojo: es un tablero. En GitHub escribe la tabla en el resumen de la corrida (GITHUB_STEP_SUMMARY).
// Autoprueba al final: si el mechero deja de salir con Tlahcuilo, Ollin y Caquiztli conectados (o el microscopio con Maitl), el revisor está roto y falla.
import { appendFileSync, existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
const OTRA = process.argv.slice(2).find((a) => !a.startsWith("--")), RAIZ = OTRA || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), KIT = join(RAIZ, "kit");
const lee = (f) => { try { return readFileSync(f, "utf8"); } catch { return ""; } };
const EJEMPLOS = ["amatl", "maitl", "ollin", "por-que", "sala-sonidos", "ajustes", "tlahcuilo"];   // páginas de prueba de los motores, no piezas
// la página que se usa, cuando no es <pieza>/index.html (pedido 13 de B): en la célula, index.html es el prototipo viejo
// láminas viejas: están publicadas pero ya no se van a conectar (Gato, 24 dic). No cuentan como pendientes
const LAMINAS = ["prensa-hidraulica"];
const PAGINA = /** @type {Record<string, string>} */ ({ "sub-celula-vegetal": "c" });
const MOTORES = ["Maitl", "Ollin", "Tlahcuilo", "Tlamatini", "Caquiztli", "Amatl"];
const EVENTOS = lee(join(KIT, "sonidos", "eventos.js")), datosSonido = (/** @type {string} */ id) => { try { return lee(join(KIT, "..", id, `${id}.json`)); } catch { return ""; } };      // las piezas de la fábrica traen los suyos en sus datos
/** @type {string[]} */ const avisos = [];
/** @type {Record<string, { fecha?: string, dijo?: string }>} */ let APROBADAS = {};
try { APROBADAS = JSON.parse(lee(join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "..", "docs", "aprobadas-por-gato.json"))).piezas || {}; } catch { avisos.push("- docs/aprobadas-por-gato.json no se pudo leer: todas salen en «no»"); }
const aprobada = (/** @type {string} */ id) => { const a = APROBADAS[id]; return a?.fecha && a.dijo ? `sí (${a.fecha})` : "no"; };

/** el código de la página: su entrada y lo que importa fuera del kit; y qué puertas del kit toca */
function leerPagina(dir) {
  const html = lee(join(dir, "index.html"));
  const entradas = [...html.matchAll(/entrada="([^"]+\.js)"|<script[^>]+type="module"[^>]+src="([^"]+\.js)"/g)].map((m) => m[1] || m[2]).filter((e) => !/^https?:/.test(e));
  const vistos = new Set(), cola = entradas.map((e) => resolve(dir, e)), kit = [];
  const casa = join(RAIZ, relative(RAIZ, dir).split(sep)[0]);
  let codigo = "";
  const mira = (/** @type {string} */ s, /** @type {string} */ desde) => {
    codigo += "\n" + s;
    // los que se piden al tocar algo, import("./x.js"): también son código de la página. Los de los comentarios (tipos) no cuentan,
    // ni los de otra pieza: separación pide la flama del mechero y no por eso está conectada a su motor
    const alTocar = [...s.replace(/\/\*[^]*?\*\//g, "").matchAll(/(\{[^{}]*\}\s*=\s*await\s+)?\bimport\(\s*["'](\.[^"']+)["']\s*\)([^;\n]{0,120})/g)].map((m) => ["", `${m[1] || ""} ${m[3]}`, m[2]]).filter((m) => [KIT, casa].some((c) => resolve(desde, m[2]).startsWith(c + sep)));
    for (const m of [...s.matchAll(/import\s+(?:([^"']*?)\s+from\s+)?["'](\.[^"']+)["']/g), ...alTocar]) {
      const dest = resolve(desde, m[2]);
      if (dest.startsWith(KIT)) { const archivo = relative(KIT, dest).replace(/\\/g, "/"); kit.push({ archivo, nombres: m[1] || "" }); if (/^pieza\/|^pieza\.js$/.test(archivo)) cola.push(dest); }      // el molde: sus conectores se siguen por dentro
      else if (/\.js$/.test(dest)) cola.push(dest);
    }
  };
  // el módulo escrito dentro del propio HTML (la célula y el paramecio arrancan así)
  for (const m of html.matchAll(/<script type="module">([^]*?)<\/script>/g)) { entradas.push("index.html"); mira(m[1], dir); }
  while (cola.length) {
    const f = /** @type {string} */ (cola.pop()); if (vistos.has(f) || !existsSync(f)) continue; vistos.add(f);
    mira(lee(f), dirname(f));
  }
  return { html, entradas, codigo, kit, archivos: [...vistos], datos: readdirSync(dir).filter((n) => n.endsWith(".json")).map((n) => lee(join(dir, n))).join("\n") };
}
function motoresDe(dir, pieza) {          // dir: la carpeta de la página; pieza: donde vive motores.json
  const P = leerPagina(dir), usaKit = (re, nombre) => P.kit.some((k) => re.test(k.archivo) && (!nombre || nombre.test(k.nombres)));
  const sonido = P.codigo.match(/crearSonido\(\{\s*pieza:\s*"([^"]+)"/)?.[1] ?? P.codigo.match(/crearPieza\(\{\s*id:\s*"([^"]+)"/)?.[1];
  const r = {
    Maitl: [usaKit(/^maitl(-controles)?\.js$/, /crearControles|crearMano/), existsSync(join(dir, "tacto.json"))],
    Ollin: [usaKit(/^ollin\//), /crearMundo\(/.test(P.codigo)],
    Tlahcuilo: [usaKit(/^tlahcuilo\.js$/) || usaKit(/^agua-recipiente\.js$/, /crearAguaRecipiente/), existsSync(join(dir, "niveles.json"))],
    Tlamatini: [usaKit(/^guiame\.js$/, /crearTlamatini/), /["']?tlamatini["']?\s*:/.test(P.datos + P.codigo)],
    Caquiztli: [usaKit(/^caquiztli\.js$/), !!sonido && (EVENTOS.includes(`"${sonido}/`) || /"eventos"\s*:\s*\{\s*"/.test(datosSonido(sonido)))],
    Amatl: [usaKit(/^cuaderno\.js$/), /["']?coleccion["']?\s*:/.test(P.codigo + P.datos)],
  };
  let na = {}; try { na = JSON.parse(lee(join(pieza, "motores.json")) || "{}").no_aplica || {}; } catch { avisos.push(`- \`${relative(RAIZ, pieza)}\`: motores.json no se pudo leer`); }
  for (const m of Object.keys(na)) {
    if (!r[m]) avisos.push(`- \`${relative(RAIZ, pieza)}\`: motores.json nombra «${m}», que no es un motor`);
    else if (String(na[m]).trim().length < 10) avisos.push(`- \`${relative(RAIZ, pieza)}\` · ${m}: «no aplica» sin razón; sigue contando como falta`);
    else if (r[m][0] || r[m][1]) avisos.push(`- \`${relative(RAIZ, pieza)}\` · ${m}: declara «no aplica» pero el código lo usa; se muestra lo del código`);
  }
  const noAplica = (m) => !r[m][0] && !r[m][1] && String(na[m] || "").trim().length >= 10 ? String(na[m]).trim() : "";
  return { dir, kit: P.kit, archivos: P.archivos, entradas: P.entradas, razones: Object.fromEntries(MOTORES.map((m) => [m, noAplica(m)]).filter(([, t]) => t)), motores: Object.fromEntries(Object.entries(r).map(([m, [usa, declara]]) => [m, noAplica(m) ? "no aplica" : usa && declara ? "conectado" : usa ? "a medias (usa el motor, faltan sus datos)" : declara ? "a medias (trae los datos, no usa el motor)" : "falta"])) };
}
const paginas = readdirSync(RAIZ, { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== "kit" && !LAMINAS.includes(d.name) && existsSync(join(RAIZ, d.name, "index.html"))).map((d) => ({ id: d.name, ...motoresDe(join(RAIZ, d.name, PAGINA[d.name] || ""), join(RAIZ, d.name)) })).filter((p) => p.entradas.length);
if (process.argv.includes("--json")) { console.log(JSON.stringify(paginas.filter((p) => !EJEMPLOS.includes(p.id)).map((p) => ({ ...p, aprobada: aprobada(p.id) })))); process.exit(0); }
const corto = (e) => (e === "conectado" || e === "falta" || e === "no aplica" ? e : "a medias");
const aplican = (p) => MOTORES.filter((m) => p.motores[m] !== "no aplica").length;
const tabla = (lista, conVisto = false) => [`| Pieza | ${MOTORES.join(" | ")} | Conectados |${conVisto ? " Aprobada por Gato |" : ""}`, `|---|${MOTORES.map(() => "---|").join("")}---|${conVisto ? "---|" : ""}`,
  ...lista.map((p) => `| \`${p.id}\` | ${MOTORES.map((m) => corto(p.motores[m])).join(" | ")} | ${MOTORES.filter((m) => p.motores[m] === "conectado").length} de ${aplican(p)} |${conVisto ? ` ${aprobada(p.id)} |` : ""}`)].join("\n");
const piezas = paginas.filter((p) => !EJEMPLOS.includes(p.id)), ejemplos = paginas.filter((p) => EJEMPLOS.includes(p.id));
for (const id of Object.keys(APROBADAS)) if (!piezas.some((p) => p.id === id)) avisos.push(`- docs/aprobadas-por-gato.json nombra «${id}», que no es una pieza`);
const medias = paginas.flatMap((p) => MOTORES.filter((m) => p.motores[m].startsWith("a medias")).map((m) => `- \`${p.id}\` · ${m}: ${p.motores[m]}`));
const razones = paginas.flatMap((p) => Object.entries(p.razones).map(([m, t]) => `- \`${p.id}\` · ${m}: ${t}`));
const completas = piezas.filter((p) => MOTORES.every((m) => p.motores[m] === "conectado" || p.motores[m] === "no aplica")).length;
const total = (lista, n) => lista.filter((p) => MOTORES.filter((m) => p.motores[m] === "conectado").length >= n).length;
const texto = [`## Piezas por motores`, ``, `${piezas.length} piezas · con todos los motores que le aplican: ${completas} · con tres o más: ${total(piezas, 3)} · sin ninguno: ${piezas.length - total(piezas, 1)} · aprobadas por Gato: ${piezas.filter((p) => aprobada(p.id) !== "no").length}`, ``, tabla(piezas, true), ``,
  `### Páginas de ejemplo de los motores`, ``, tabla(ejemplos), ...(medias.length ? [``, `### A medias`, ``, ...medias] : []), ...(razones.length ? [``, `### No aplica (razón declarada en la pieza)`, ``, ...razones] : []), ...(avisos.length ? [``, `### Avisos`, ``, ...avisos] : []), ``].join("\n");
console.log(texto);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, texto + "\n");
// autoprueba (solo con el repo de verdad): lo que se sabe conectado debe salir conectado
if (!OTRA) {
  const de = (id) => paginas.find((p) => p.id === id)?.motores || {};
  const mal = [["mechero", "Tlahcuilo"], ["microscopio-demo", "Maitl"], ["mechero", "Ollin"], ["mechero", "Caquiztli"], ["microscopio-demo", "Tlahcuilo"], ["amatl", "Amatl"], ["amatl", "Tlamatini"], ["sub-celula-vegetal", "Tlamatini"], ["sub-celula-vegetal", "Amatl"], ["sub-celula-vegetal", "Caquiztli"]].filter(([p, m]) => de(p)[m] !== "conectado");
  if (mal.length) { console.error("revisar-motores: el revisor no reconoce lo que se sabe conectado: " + mal.map((x) => x.join(" · ")).join(", ")); process.exit(1); }
}
