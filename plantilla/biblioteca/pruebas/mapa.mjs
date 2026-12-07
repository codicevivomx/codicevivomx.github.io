// mapa.mjs — Prueba del mapa curricular (curriculo.json y la página mapa/). Carril B: puerto 8002.
//     node plantilla/biblioteca/pruebas/mapa.mjs [carpeta de salida]
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const fallas = [];
const revisa = (ok, texto) => { console.log((ok ? "  ok  " : "  FALLA  ") + texto); if (!ok) fallas.push(texto); };
const cat = JSON.parse(readFileSync(join(AQUI, "..", "catalogo.json"), "utf8"));
const cur = JSON.parse(readFileSync(join(AQUI, "..", "curriculo.json"), "utf8"));
const todos = cur.materias.flatMap((m) => m.contenidos.map((c) => ({ ...c, materia: m.nombre, grado: m.grado })));

// ---------- 1. El currículo (sin navegador) ----------
console.log("currículo");
revisa(cur.materias.map((m) => `${m.nombre} ${m.grado} ${m.contenidos.length}`).join() === "Biología 1 9,Física 2 10,Química 3 12" && todos.length === 31,
  "tres materias con su grado: 9 + 10 + 12 = 31 contenidos");
revisa(cur.materias.map((m) => m.contenidos.reduce((s, c) => s + c.procesos.length, 0)).join() === "21,31,37", "procesos de desarrollo de aprendizaje: 21 + 31 + 37 = 89");
revisa(cur.materias.map((m) => m.paginas.join("-")).join() === "63-65,66-68,69-72" && cur.materias.every((m) => m.contenidos.every((c) => c.pagina >= m.paginas[0] && c.pagina <= m.paginas[1] && c.procesos.every((p) => p.pagina >= c.pagina && p.pagina <= m.paginas[1] && p.pagina - c.pagina <= 1))),
  "cada contenido y cada proceso con su página, dentro de las páginas de su materia (63-65, 66-68, 69-72)");
revisa(todos.every((c, i) => i === 0 || c.pagina >= todos[i - 1].pagina) && todos.every((c) => c.procesos.every((p, i) => i === 0 || p.pagina >= c.procesos[i - 1].pagina)), "en el orden del documento");
revisa(todos.filter((c) => c.procesos.some((p) => p.pagina !== c.pagina)).map((c) => c.id).join() === "bio-4,fis-9", "los dos contenidos que siguen en la página siguiente (bio-4 y fis-9) lo dicen en sus procesos");
revisa(new Set(todos.map((c) => c.id)).size === 31 && todos.every((c) => /^(bio|fis|qui)-\d+$/.test(c.id)), "ids únicos");
{ const textos = todos.flatMap((c) => [c.contenido, ...c.procesos.map((p) => p.texto)]);
  revisa(textos.every((t) => t === t.trim() && t.endsWith(".") && !/\s{2}|- | -[a-záéíóú]|\n/.test(t) && /^[A-ZÁÉÍÓÚ]/.test(t)), "textos limpios: empiezan con mayúscula, terminan en punto, sin guiones de corte ni espacios dobles");
  revisa(textos.length === 120 && textos.every((t) => t.length > 20), "120 textos oficiales (31 contenidos + 89 procesos), ninguno vacío"); }
revisa(cur.fuente.url === cat.fuente.url && cur.fuente.documento === cat.fuente.documento && cur.fuente.paginas === "63-72" && cur.campo === "Saberes y Pensamiento Científico", "misma fuente que el catálogo (Programa Sintético de la Fase 6), pp. 63-72");
revisa(cat.piezas.every((p) => { const c = todos.find((x) => x.contenido === p.sep.contenido); return c && c.pagina === p.sep.pagina && c.materia === p.materia && c.grado === p.grado; }),
  "el Contenido SEP de cada pieza del catálogo es, letra por letra, uno del currículo (misma página, materia y grado)");
// muestras leídas directamente en las páginas del PDF (imagen), para atar la extracción al documento
revisa(todos.find((c) => c.id === "bio-5").procesos[1].texto.startsWith("Clasifica organismos de acuerdo con características comunes") && todos.find((c) => c.id === "bio-6").procesos[0].texto.startsWith("Analiza información acerca del estado de la biodiversidad local")
  && todos.find((c) => c.id === "fis-8").procesos.length === 4 && todos.find((c) => c.id === "fis-9").procesos[2].texto.startsWith("Relaciona e interpreta las características y dinámica del Sistema Solar") && todos.find((c) => c.id === "fis-9").procesos[2].pagina === 68
  && todos.find((c) => c.id === "bio-4").procesos[1].pagina === 64 && todos.find((c) => c.id === "qui-12").contenido === "Las reacciones de óxido-reducción (redox): identificación del número de oxidación y de agentes oxidantes y reductores.",
  "las filas siguen las líneas de la tabla del PDF (comprobado en las filas dudosas de las pp. 64, 67 y 68)");

// ---------- 2. Relación con las piezas del catálogo ----------
console.log("relaciones");
const pieza = (id) => cat.piezas.find((p) => p.id === id);
const estadoDe = (c) => !c.piezas.length ? "sin pieza" : c.piezas.some((r) => pieza(r.id)?.estado === "listo") ? "cubierto" : "en camino";
const rels = todos.flatMap((c) => c.piezas.map((r) => ({ ...r, c })));
revisa(todos.every((c) => Array.isArray(c.piezas)) && rels.every((r) => pieza(r.id)), "cada relación apunta a una pieza que existe en el catálogo");
revisa(rels.every((r) => ["principal", "apoyo"].includes(r.tipo) && typeof r.como === "string" && r.como.length >= 30 && r.como.length <= 200 && r.como.endsWith(".")), "cada relación dice cómo, en una frase");
revisa(rels.every((r) => Array.isArray(r.procesos) && r.procesos.every((n) => Number.isInteger(n) && n >= 1 && n <= r.c.procesos.length) && new Set(r.procesos).size === r.procesos.length), "los procesos que atiende cada pieza existen en ese contenido");
revisa(cat.piezas.every((p) => { const pr = rels.filter((r) => r.id === p.id && r.tipo === "principal"); return pr.length === 1 && pr[0].c.contenido === p.sep.contenido && pr[0].c.pagina === p.sep.pagina; }),
  "toda pieza del catálogo tiene una sola relación principal, y es con el Contenido que declara en su «sep»");
revisa(rels.filter((r) => r.tipo === "apoyo").every((r) => r.c.contenido !== pieza(r.id).sep.contenido) && todos.every((c) => new Set(c.piezas.map((r) => r.id)).size === c.piezas.length), "los apoyos son con otros contenidos; ninguna pieza se repite en un contenido");
revisa(rels.every((r) => (pieza(r.id).estado === "listo") === !/(ará|erá|irá|arán|erán|irán)(?![a-záéíóúñ])/.test(r.como)), "lo listo se cuenta en presente y lo que viene, en futuro");
const cuenta = { cubierto: 0, "en camino": 0, "sin pieza": 0 }; todos.forEach((c) => cuenta[estadoDe(c)]++);
revisa(todos.filter((c) => estadoDe(c) === "cubierto").map((c) => c.id).join() === "bio-8" && todos.filter((c) => estadoDe(c) === "en camino").map((c) => c.id).join() === "fis-2,fis-5,qui-2,qui-10",
  `estado calculado: ${cuenta.cubierto} cubierto (bio-8), ${cuenta["en camino"]} en camino (fis-2, fis-5, qui-2, qui-10) y ${cuenta["sin pieza"]} sin pieza`);

export { pieza, estadoDe, cuenta, AQUI, cat, cur, todos, revisa, fallas };
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1] && !process.env.MAPA_PAGINA) { console.log(fallas.length ? `\n${fallas.length} falla(s)` : "\nTodo bien"); process.exit(fallas.length ? 1 : 0); }
