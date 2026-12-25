// armar.mjs — Empaqueta y minifica el código de las piezas para que el celular lo baje en pocos viajes (estándar §16).
//     npm run armar              arma todas las piezas marcadas (o: npm run armar -- microscopio-demo)
//     npm run armar:revisar      no escribe: falla si algún paquete quedó viejo respecto del código fuente
//
// El código fuente NO cambia ni se mueve: sigue legible en su carpeta y la página lo carga tal cual con «?fuente» en la
// dirección (para depurar). Lo armado va en <pieza>/armado/ y sí se sube al repo: GitHub Pages sirve los archivos como
// están, sin paso de armado en el servidor. La USB (empaquetar-usb.mjs) copia la carpeta de la pieza, así que lo lleva.
//
// Una pieza se arma si su index.html trae este bloque en el <head> (las dos líneas de comentario bastan; lo de en medio
// lo escribe este script, con las precargas de los archivos que resultaron):
//     <!-- armado:inicio entrada="demo.js" -->
//     <!-- armado:fin -->
// y ya no lleva <script type="module" src="demo.js"> ni la lista de <link rel="modulepreload"> del código fuente.
//
// Qué hace: un paquete de entrada con todo lo que la página importa de forma estática (three incluido) y un archivo
// aparte por cada import() dinámico (lo que se carga después de que el alumno ya puede tocar). Lo compartido entre el
// paquete y los diferidos queda en «parte-*.js». «import.meta.url» se reescribe para que siga apuntando a la carpeta
// del archivo fuente (kit/sonido.js busca ahí sus sonidos).
import { build, version } from "esbuild";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const args = process.argv.slice(2), revisar = args.includes("--revisar");
const pedidas = args.filter((a) => !a.startsWith("--"));
const MARCA = /<!-- armado:inicio entrada="([^"]+)"[^>]*-->[\s\S]*?<!-- armado:fin -->/;
const lf = (t) => t.replace(/\r\n/g, "\n");
const barra = (r) => r.replace(/\\/g, "/");

const piezas = [...readdirSync(RAIZ), "../pagina"].filter((p) => existsSync(join(RAIZ, p, "index.html")) && MARCA.test(readFileSync(join(RAIZ, p, "index.html"), "utf8")));
const lista = pedidas.length ? pedidas : piezas;
let viejos = 0;

for (const p of lista) {
  const carpeta = join(RAIZ, p), html = join(carpeta, "index.html");
  const h = existsSync(html) ? readFileSync(html, "utf8") : "";
  const m = h.match(MARCA);
  if (!m) { console.error(`${p}: su index.html no trae el bloque «armado:inicio … armado:fin» (ver el encabezado de armar.mjs)`); process.exitCode = 1; continue; }
  const entrada = m[1], salida = join(carpeta, "armado");
  const mapa = JSON.parse((h.match(/<script type="importmap">([\s\S]*?)<\/script>/) || [null, "{}"])[1]).imports || {};

  const r = await build({
    absWorkingDir: join(RAIZ, "..", ".."),          // fijo: los nombres de las partes no dependen de dónde se corra
    entryPoints: [join(carpeta, entrada)],
    outdir: salida,
    bundle: true, splitting: true, format: "esm", minify: true, target: "es2020",
    chunkNames: "parte-[hash]", legalComments: "none", charset: "utf8",
    write: false, metafile: true, logLevel: "warning",
    plugins: [{
      name: "codice",
      setup(b) {
        // el mismo mapa de imports de la página («three» y «three/addons/»)
        b.onResolve({ filter: /^[^./]/ }, (a) => {
          for (const [k, v] of Object.entries(mapa)) {
            if (a.path === k) return { path: resolve(carpeta, v) };
            if (k.endsWith("/") && a.path.startsWith(k)) return { path: resolve(carpeta, v + a.path.slice(k.length)) };
          }
          return null;
        });
        // import.meta.url → la dirección del archivo fuente (relativa al paquete), para que sus rutas no cambien
        b.onLoad({ filter: /\.js$/ }, (a) => {
          const t = readFileSync(a.path, "utf8");
          if (!t.includes("import.meta.url")) return null;
          const rel = barra(relative(salida, a.path));
          return { contents: t.replaceAll("import.meta.url", `new URL(${JSON.stringify(rel)}, import.meta.url).href`), loader: "js" };
        });
      },
    }],
  });

  const archivos = r.outputFiles.map((f) => ({ nombre: barra(relative(salida, f.path)), texto: f.text }));
  // precargas: el paquete de entrada y lo que importa de forma estática (lo dinámico no: se pide cuando hace falta)
  const meta = r.metafile.outputs, clave = (n) => Object.keys(meta).find((k) => barra(k).endsWith(`/armado/${n}`));
  const nombreEntrada = entrada.replace(/^.*\//, "");
  const pre = [], ver = (n) => {
    if (pre.includes(n)) return;
    pre.push(n);
    for (const i of meta[clave(n)].imports) if (i.kind === "import-statement") ver(barra(i.path).replace(/^.*\/armado\//, ""));
  };
  ver(nombreEntrada);
  const bloque = [
    `<!-- armado:inicio entrada="${entrada}" · lo escribe «npm run armar»: no lo edites a mano. Con «?fuente» en la dirección carga el código fuente -->`,
    ...pre.map((n) => `<link rel="modulepreload" href="armado/${n}">`),
    `<script type="module">import(/[?&]fuente\\b/.test(location.search) ? "./${entrada}" : "./armado/${nombreEntrada}");</script>`,
    `<!-- armado:fin -->`,
  ].join(h.includes("\r\n") ? "\r\n" : "\n");
  const h2 = h.replace(MARCA, () => bloque);

  const peso = (n) => Math.round(archivos.find((a) => a.nombre === n).texto.length / 1024);
  if (revisar) {
    const mal = archivos.filter((a) => !existsSync(join(salida, a.nombre)) || lf(readFileSync(join(salida, a.nombre), "utf8")) !== lf(a.texto)).map((a) => a.nombre);
    if (lf(h2) !== lf(h)) mal.push("index.html (bloque de armado)");
    if (mal.length) { viejos++; console.log(`${p}: VIEJO → corre «npm run armar» (${mal.slice(0, 4).join(", ")}${mal.length > 4 ? "…" : ""})`); }
    else console.log(`${p}: al día`);
    continue;
  }
  // se quitan solo los .js de un armado anterior que ya no salen (los nombres de las partes cambian con su contenido)
  mkdirSync(salida, { recursive: true });
  for (const n of readdirSync(salida)) if (n.endsWith(".js") && !archivos.some((a) => a.nombre === n)) rmSync(join(salida, n));
  for (const a of archivos) writeFileSync(join(salida, a.nombre), a.texto);
  if (h2 !== h) writeFileSync(html, h2);
  console.log(`${p}: ${archivos.length} archivos en armado/ · al abrir: ${pre.map((n) => `${n} ${peso(n)} KB`).join(" + ")} · diferidos: ${archivos.length - pre.length}`);
}
if (!lista.length) console.log("ninguna pieza trae el bloque de armado");
if (revisar && viejos) { console.log(`\n${viejos} pieza(s) con el armado viejo (esbuild ${version})`); process.exitCode = 1; }
