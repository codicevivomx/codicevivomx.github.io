// Revisa contenido/misterios/: textos cortos, pasos y variables que existen en la pieza, una sola respuesta cierta y fuentes.
//     node contenido/misterios/revisar.mjs             revisa
//     node contenido/misterios/revisar.mjs --pagina    además rehace LEER.md, la lista para leerlos en el celular
//     node contenido/misterios/revisar.mjs --piezas    además copia cada misterio a la clave «tlamatini» del archivo de su pieza
// Aquí se escriben; en las piezas solo hay copias, y esta revisión falla si una copia no es igual.
// `misterio` y `predicciones` ya van en la forma del kit («tlamatini», docs/receta-conectar-pieza.md §4). `al_comparar` es el estado
// real de la pieza al llegar a `compara_tras` y `en_la_pieza` lo cuenta: los dos son para esta revisión, no para el alumno.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { compilar } from "../../plantilla/interactivos/kit/condicion.js";
const leer = (r) => readFileSync(new URL(r, import.meta.url), "utf8"), json = (r) => JSON.parse(leer(r));
const TOPES = { titulo: 45, texto: 200, pregunta: 160, opcion: 55, porque: 160 }, PALABRAS = 20;
const REGANO = /te equivoc|est[áa] mal|error|incorrect|tont|deber[íi]as|fíjate|ten cuidado|obvi/i;
const { misterios, fuentes: propias } = json("misterios.json");
const fuentes = { ...json("../por-que/fuentes.json"), ...propias };
const sep = Object.fromEntries(json("../../plantilla/biblioteca/curriculo.json").materias.flatMap((m) => m.contenidos.map((c) => [c.id, { ...c, materia: m.nombre }])));
const mal = [], usadas = new Set(), ids = (x) => (Array.isArray(x) ? x.map((v) => v.id) : Object.keys(x || {}));
const piezas = (si) => misterios.filter((m) => m.conectado === si && !m.guardado).map((m) => m.nombre).join(", ");      // guardado: la pieza lleva otro; no se copia ni se compara
let pagina = `# Misterios · aprobados el 23 dic 2026

${misterios.length} piezas, ${misterios.reduce((n, m) => n + m.predicciones.length, 0)} preguntas. Para alumnos de 12 a 15 años. ✔ es lo que de verdad pasa en la pieza; el alumno no ve la marca.

- **Ya salen en:** ${piezas(true)}.
- **Listos, falta conectarlos (carril C):** ${piezas(false)}.
- **Guardados, sin conectar:** ${misterios.filter((m) => m.guardado).map((m) => m.nombre).join(", ")}.
`;
// la copia de cada pieza: solo lo que usa el kit
const TLAMATINI = (m) => ({ misterio: m.misterio, predicciones: m.predicciones.map(({ id, antes_de, compara_tras, pregunta, opciones, porque }) => ({ id, antes_de, compara_tras, pregunta, opciones, porque })) });
const RAIZ = "../../plantilla/interactivos/", aqui = (r) => new URL(r, import.meta.url);
function copiar(ruta, m) {
  let t = leer(ruta); const nl = t.includes("\r\n") ? "\r\n" : "\n", i = t.indexOf(`,${nl}${nl}  "tlamatini": {`);
  if (i < 0 && JSON.parse(t).tlamatini) return;                             // la pieza trae otro, escrito por su dueño: no se pisa
  t = i < 0 ? t.trimEnd().replace(/\s*\}$/, "") : t.slice(0, i);
  writeFileSync(aqui(ruta), `${t},\n\n  "tlamatini": ${JSON.stringify(TLAMATINI(m), null, 2).replace(/\n/g, "\n  ")}\n}\n`.replace(/\r?\n/g, nl));
}
misterios.forEach((m, i) => {
  const d = json(`../../${m.archivo}`), di = (t) => mal.push(`${m.pieza}: ${t}`);
  const corto = (que, t, tope) => {
    if (!t) return di(`falta ${que}`);
    if (t.length > tope) di(`${que} mide ${t.length} (máximo ${tope}): ${t}`);
    for (const f of t.split(/(?<=[.?:])\s+/)) if (f.split(/\s+/).length > PALABRAS) di(`frase de ${f.split(/\s+/).length} palabras: ${f}`);
    if (REGANO.test(t)) di(`suena a regaño: ${t}`);
  };
  const guia = d.guia.map((g) => g.id), orden = [...(d.orden_guiame || guia)], nuevos = ids(m.pasos_nuevos || []);
  const hay = new Set([...ids(d.variables), ...ids(d.derivadas)]), archivo = m.archivo.split("/").at(-1);
  const copias = [`../../${m.archivo}`, ...readdirSync(aqui(RAIZ)).map((x) => `${RAIZ}${x}/${archivo}`)].filter((r, k, l) => existsSync(aqui(r)) && l.indexOf(r) === k);
  if (!m.guardado) for (const r of copias) { if (process.argv.includes("--piezas")) copiar(r, m); if (JSON.stringify(json(r).tlamatini) !== JSON.stringify(TLAMATINI(m))) di(`la copia de ${r.replace("../../", "")} no es la aprobada: córrelo con --piezas`); }
  for (const p of m.pasos_nuevos || []) {
    if (guia.includes(p.id)) di(`el paso «${p.id}» ya existe`);
    for (const c of [p.se_cumple, ...(p.textos || []).map((x) => x.si)]) if (!compilar(c)) di(`${p.id}: no se entiende «${c}»`);
    for (const x of [p.texto, ...(p.textos || []).map((y) => y.texto)]) corto(`${p.id}`, x, 160);
  }
  corto("titulo", m.misterio.titulo, TOPES.titulo); corto("texto", m.misterio.texto, TOPES.texto);
  pagina += `\n## ${i + 1}. ${m.nombre}\n${m.guardado ? `\n*${m.guardado}*\n` : ""}\n### ${m.misterio.titulo}\n\n${m.misterio.texto}\n`;
  if (!m.predicciones.length || m.predicciones.length > 2) di("lleva una o dos predicciones");
  for (const p of m.predicciones) {
    corto("pregunta", p.pregunta, TOPES.pregunta); corto("porque", p.porque, TOPES.porque);
    for (const k of [p.antes_de, p.compara_tras]) if (!guia.includes(k) && !nuevos.includes(k)) di(`${p.id}: no existe el paso «${k}»`);
    if (!nuevos.length && orden.indexOf(p.compara_tras) < orden.indexOf(p.antes_de)) di(`${p.id}: compara antes de preguntar`);
    for (const k in p.al_comparar) if (!hay.has(k)) di(`${p.id}: la pieza no tiene «${k}»`);
    const pasa = p.opciones.map((o) => {
      corto("opcion", o.texto, TOPES.opcion);
      const f = compilar(o.si);
      if (!f) return di(`${p.id}: no se entiende «${o.si}»`);
      for (const v of o.si.match(/[a-z_]+[a-zA-Z_]*/g)) if (!hay.has(v) && !/^(y|o|no|entre|abs)$/.test(v) && !o.si.includes(`== ${v}`)) di(`${p.id}: «${v}» no es de la pieza`);
      return !!f(p.al_comparar);
    });
    if (pasa.filter(Boolean).length !== 1) di(`${p.id}: ${pasa.filter(Boolean).length} opciones ciertas, debe ser una`);
    pagina += `\n**${p.pregunta}**\n\n${p.opciones.map((o, k) => `- ${o.texto}${pasa[k] ? " ✔" : ""}`).join("\n")}\n\nAl comparar lee: «${p.porque}»\n\nEn la pieza: ${p.en_la_pieza}\n`;
  }
  const c = sep[m.sep.id];
  if (!c) di(`no existe el contenido ${m.sep.id}`);
  else pagina += `\n**SEP** · ${c.materia}, p. ${c.pagina}: ${c.contenido}${m.sep.procesos.map((n) => `\n- ${c.procesos[n - 1].texto}`).join("")}${m.sep.nota ? `\n- ${m.sep.nota}` : ""}\n`;
  pagina += `\n**De dónde sale**\n\n${m.datos.map(([t, fs]) => `- ${t}: ${fs.map((f) => { usadas.add(f); if (!fuentes[f]) { di(`fuente desconocida «${f}»`); return f; } return `[${fuentes[f].que}](${fuentes[f].url})`; }).join("; ")}`).join("\n")}\n`;
  if (m.duda) pagina += `\n**Ojo:** ${m.duda}\n`;
  if (m.nota) pagina += `\n**Para conectarlo:** ${m.nota}\n${(m.pasos_nuevos || []).map((p) => `\n- **${p.titulo}** (\`${p.id}\`): ${[p.texto, ...(p.textos || []).map((x) => x.texto)].join(" Después: ")}`).join("")}\n`;
});
for (const f in propias) if (!usadas.has(f)) mal.push(`fuentes.${f}: nadie la usa`);
if (process.argv.includes("--pagina")) writeFileSync(new URL("LEER.md", import.meta.url), pagina);
else if (leer("LEER.md").replace(/\r/g, "") !== pagina) mal.push("LEER.md no coincide con los datos: córrelo con --pagina");
console.log(mal.length ? `FALLA (${mal.length})\n  ${mal.join("\n  ")}` : `TODO BIEN: ${misterios.length} misterios, ${usadas.size} fuentes`);
process.exit(mal.length ? 1 : 0);
