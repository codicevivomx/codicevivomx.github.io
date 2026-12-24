// revisar-motores.mjs — «npm run revisar:motores» (docs/motores.md): qué pieza usa qué motor, sacado del código.
// Por cada página de plantilla/interactivos/ sigue los import desde su entrada (sin entrar al kit) y mira dos cosas por motor:
//   usa      la página importa la puerta del motor (crearTlahcuilo, crearControles/crearMano, kit/ollin/, crearTlamatini, …)
//   declara  la página trae los datos que ese motor pide (niveles.json, tacto.json, la mesa, "tlamatini", eventos, coleccion)
// conectado = usa y declara · a medias = solo una de las dos · falta = ninguna.
// No pone en rojo: es un tablero. En GitHub escribe la tabla en el resumen de la corrida (GITHUB_STEP_SUMMARY).
// Autoprueba al final: si el mechero deja de salir con Tlahcuilo, Ollin y Caquiztli conectados (o el microscopio con Maitl), el revisor está roto y falla.
import { appendFileSync, existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), KIT = join(RAIZ, "kit");
const lee = (f) => { try { return readFileSync(f, "utf8"); } catch { return ""; } };
const EJEMPLOS = ["amatl", "maitl", "ollin", "por-que", "sala-sonidos", "ajustes"];   // páginas de prueba de los motores, no piezas
const MOTORES = ["Maitl", "Ollin", "Tlahcuilo", "Tlamatini", "Caquiztli", "Amatl"];
const EVENTOS = lee(join(KIT, "sonidos", "eventos.js"));

/** el código de la página: su entrada y lo que importa fuera del kit; y qué puertas del kit toca */
function leerPagina(dir) {
  const html = lee(join(dir, "index.html"));
  const entradas = [...html.matchAll(/entrada="([^"]+\.js)"|<script[^>]+type="module"[^>]+src="([^"]+\.js)"/g)].map((m) => m[1] || m[2]).filter((e) => !/^https?:/.test(e));
  const vistos = new Set(), cola = entradas.map((e) => resolve(dir, e)), kit = [];
  let codigo = "";
  while (cola.length) {
    const f = /** @type {string} */ (cola.pop()); if (vistos.has(f) || !existsSync(f)) continue; vistos.add(f);
    const s = lee(f); codigo += "\n" + s;
    for (const m of s.matchAll(/import\s+(?:([^"']*?)\s+from\s+)?["'](\.[^"']+)["']/g)) {
      const dest = resolve(dirname(f), m[2]);
      if (dest.startsWith(KIT)) kit.push({ archivo: relative(KIT, dest).replace(/\\/g, "/"), nombres: m[1] || "" });
      else if (/\.js$/.test(dest)) cola.push(dest);
    }
  }
  return { html, entradas, codigo, kit, datos: readdirSync(dir).filter((n) => n.endsWith(".json")).map((n) => lee(join(dir, n))).join("\n") };
}
function motoresDe(dir) {
  const P = leerPagina(dir), usaKit = (re, nombre) => P.kit.some((k) => re.test(k.archivo) && (!nombre || nombre.test(k.nombres)));
  const sonido = P.codigo.match(/crearSonido\(\{\s*pieza:\s*"([^"]+)"/)?.[1];
  const r = {
    Maitl: [usaKit(/^maitl(-controles)?\.js$/, /crearControles|crearMano/), existsSync(join(dir, "tacto.json"))],
    Ollin: [usaKit(/^ollin\//), /crearMundo\(/.test(P.codigo)],
    Tlahcuilo: [usaKit(/^tlahcuilo\.js$/), existsSync(join(dir, "niveles.json"))],
    Tlamatini: [usaKit(/^guiame\.js$/, /crearTlamatini/), /["']?tlamatini["']?\s*:/.test(P.datos + P.codigo)],
    Caquiztli: [usaKit(/^caquiztli\.js$/), !!sonido && EVENTOS.includes(`"${sonido}/`)],
    Amatl: [usaKit(/^cuaderno\.js$/), /coleccion\s*:/.test(P.codigo + P.datos)],
  };
  return { entradas: P.entradas, motores: Object.fromEntries(Object.entries(r).map(([m, [usa, declara]]) => [m, usa && declara ? "conectado" : usa ? "a medias (usa el motor, faltan sus datos)" : declara ? "a medias (trae los datos, no usa el motor)" : "falta"])) };
}
const paginas = readdirSync(RAIZ, { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== "kit" && existsSync(join(RAIZ, d.name, "index.html"))).map((d) => ({ id: d.name, ...motoresDe(join(RAIZ, d.name)) })).filter((p) => p.entradas.length);
const corto = (e) => (e === "conectado" ? "conectado" : e === "falta" ? "falta" : "a medias");
const tabla = (lista) => [`| Pieza | ${MOTORES.join(" | ")} | Conectados |`, `|---|${MOTORES.map(() => "---|").join("")}---|`,
  ...lista.map((p) => `| \`${p.id}\` | ${MOTORES.map((m) => corto(p.motores[m])).join(" | ")} | ${MOTORES.filter((m) => p.motores[m] === "conectado").length} de 6 |`)].join("\n");
const piezas = paginas.filter((p) => !EJEMPLOS.includes(p.id)), ejemplos = paginas.filter((p) => EJEMPLOS.includes(p.id));
const medias = paginas.flatMap((p) => MOTORES.filter((m) => p.motores[m].startsWith("a medias")).map((m) => `- \`${p.id}\` · ${m}: ${p.motores[m]}`));
const total = (lista, n) => lista.filter((p) => MOTORES.filter((m) => p.motores[m] === "conectado").length >= n).length;
const texto = [`## Piezas por motores`, ``, `${piezas.length} piezas · con los seis motores: ${total(piezas, 6)} · con tres o más: ${total(piezas, 3)} · sin ninguno: ${piezas.length - total(piezas, 1)}`, ``, tabla(piezas), ``,
  `### Páginas de ejemplo de los motores`, ``, tabla(ejemplos), ...(medias.length ? [``, `### A medias`, ``, ...medias] : []), ``].join("\n");
console.log(texto);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, texto + "\n");
// autoprueba (solo con el repo de verdad): lo que se sabe conectado debe salir conectado
if (!process.argv[2]) {
  const de = (id) => paginas.find((p) => p.id === id)?.motores || {};
  const mal = [["mechero", "Tlahcuilo"], ["microscopio-demo", "Maitl"], ["mechero", "Ollin"], ["mechero", "Caquiztli"], ["microscopio-demo", "Tlahcuilo"], ["amatl", "Amatl"], ["amatl", "Tlamatini"]].filter(([p, m]) => de(p)[m] !== "conectado");
  if (mal.length) { console.error("revisar-motores: el revisor no reconoce lo que se sabe conectado: " + mal.map((x) => x.join(" · ")).join(", ")); process.exit(1); }
}
