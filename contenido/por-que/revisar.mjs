// Revisa contenido/por-que/: cada texto completo y corto, sus fuentes, y que el paso o error al que se ata exista en la pieza.
//     node contenido/por-que/revisar.mjs             revisa
//     node contenido/por-que/revisar.mjs --pagina    además rehace LEER.md, la página para leerlos en el celular
import { readFileSync, writeFileSync } from "node:fs";
const leer = (r) => readFileSync(new URL(r, import.meta.url), "utf8"), json = (r) => JSON.parse(leer(r));
const DATOS = "../../plantilla/datos-instrumentos/", PAG = "../../plantilla/interactivos/", TOPE = 160;
const deJson = (d) => ({ pasos: [d.guia, ...Object.values(d.practicas || {}).map((p) => p?.guia || [])].flat().map((g) => g.id), errores: d.errores.map((e) => e.id) });
const demo = leer(PAG + "microscopio-demo/demo.js");                       // el microscopio trae sus pasos en el código, sin id
const PIEZAS = {
  microscopio: { pasos: [...demo.matchAll(/titulo: "([^"]+)", (?:corto: "[^"]+", )?texto/g)].map((m) => m[1]), errores: [...demo.matchAll(/error\("(\w+)"\)/g)].map((m) => m[1]) },
  estereoscopio: deJson(json(PAG + "estereoscopio/estereoscopio.json")),
  balanza: deJson(json(DATOS + "balanza.json")), mechero: deJson(json(DATOS + "mechero.json")), separacion: deJson(json(DATOS + "separacion.json")),
};
const fuentes = json("fuentes.json"), mal = [], usadas = new Set();
let n = 0, dudas = 0, pagina = "# ¿Por qué? · textos para leer\n\nPara alumnos de 12 a 15 años. Anota el número del que quieras cambiar.\n";
for (const [pieza, hay] of Object.entries(PIEZAS)) {
  const vistos = new Set();
  const datos = json(`${pieza}.json`);
  pagina += `\n## ${datos.nombre}\n`;
  for (const m of datos.momentos) {
    const di = (t) => mal.push(`${pieza}.${m.id}: ${t}`);
    n++; if (m.verificar) dudas++;
    pagina += `\n### ${n}. ${m.titulo}\n\n${m.que_paso}\n\n**¿Por qué?** ${m.por_que}\n\n**La regla:** ${m.regla}\n`;
    if (vistos.has(m.id)) di("id repetido"); vistos.add(m.id);
    for (const k of ["titulo", "que_paso", "por_que", "regla"]) if (!m[k]) di(`falta ${k}`); else if (m[k].length > TOPE) di(`${k} mide ${m[k].length} (máximo ${TOPE})`);
    if (!Object.keys(m.sale || {}).length) di("no dice cuándo sale");
    if (m.sale.paso && !hay.pasos.includes(m.sale.paso)) di(`no existe el paso «${m.sale.paso}»`);
    if (m.sale.error && !hay.errores.includes(m.sale.error)) di(`no existe el error «${m.sale.error}»`);
    for (const f of m.fuentes) { usadas.add(f); if (!fuentes[f]) di(`fuente desconocida «${f}»`); }
    if ((!m.fuentes.length || m.fuentes.some((f) => fuentes[f]?.leida.startsWith("NO"))) && !m.verificar) di("sin fuente leída y sin «verificar»");
  }
}
if (process.argv.includes("--pagina")) writeFileSync(new URL("LEER.md", import.meta.url), pagina);
else if (leer("LEER.md").replace(/\r/g, "") !== pagina) mal.push("LEER.md no coincide con los textos: córrelo con --pagina");
for (const f in fuentes) if (!usadas.has(f)) mal.push(`fuentes.${f}: nadie la usa`);
console.log(mal.length ? `FALLA (${mal.length})\n  ${mal.join("\n  ")}` : `TODO BIEN: ${n} momentos, ${dudas} con algo por verificar, ${usadas.size} fuentes`);
process.exit(mal.length ? 1 : 0);
