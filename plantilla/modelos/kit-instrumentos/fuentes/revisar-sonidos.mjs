// revisar-sonidos.mjs [--estricto] — cada objeto, su sonido (regla de Gato, 11 dic: nada de reciclar; la jeringa sonaba
// igual que las perillas del microscopio y del estereoscópico). Sin navegador ni dependencias: lee los archivos.
//   node plantilla/modelos/kit-instrumentos/fuentes/revisar-sonidos.mjs
// FALLA si:
//   · dos objetos distintos del catálogo (kit/sonidos/catalogo.json) comparten archivo;
//   · un archivo del catálogo no existe en kit/sonidos/, pesa más de 40 KB o dura más de 1.5 s (suaves y cortos);
//   · un archivo no tiene crédito con fuente y licencia CC0 en kit/sonidos/creditos.json;
//   · una pieza declara (declararSonidos) algo distinto de lo que dice el catálogo, o toca (sonarObjeto) un objeto
//     que no declaró;
//   · una pieza del catálogo sigue usando un sonido genérico de `sonar.*` que sí es de archivo (perilla, clic,
//     interruptor, vidrio…): eso es reciclar;
//   · un objeto declarado sin archivo (sintetizado) no está en «sintetizados» del catálogo;
//   · una elección de la sala (kit/sonidos/elecciones.json) nombra un objeto o un archivo que no existe, o un candidato
//     sin autor y fuente; o un candidato de la sala (sala-sonidos/candidatos.json) no tiene archivo, pasa de 60 KB o
//     de 3.2 s (los continuos son trozos de 2.5 s), o no trae autor y fuente de freesound.
// AVISA (y con --estricto falla) de las piezas que todavía no están en el catálogo y usan los genéricos: son las
// «pendientes» que cada carril debe pasar al catálogo.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const INTER = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), SON = join(INTER, "kit", "sonidos");
const estricto = process.argv.includes("--estricto");
const cat = JSON.parse(readFileSync(join(SON, "catalogo.json"), "utf8")), cred = JSON.parse(readFileSync(join(SON, "creditos.json"), "utf8"));
const fallas = [], avisos = [];
// carpeta de cada pieza del catálogo
const CARPETA = { microscopio: "microscopio-demo", estereoscopio: "estereoscopio" };
const carpetaDe = (p) => CARPETA[p] || p;
// los genéricos de sonar.* que tocan un archivo (los demás son sintetizados puros: tope, crujido…)
const GENERICOS = { revolver: "clic", trinquete: "perilla", interruptor: "interruptor", pinza: "clic", vidrio: "vidrio", pesa: "clic", gota: "agua", chorro: "agua", verter: "agua" };

// 1. un archivo, un objeto
const porArchivo = {};
for (const [obj, arch] of Object.entries(cat.objetos)) (porArchivo[arch] ||= []).push(obj);
for (const [arch, objs] of Object.entries(porArchivo)) if (objs.length > 1) fallas.push(`«${arch}.mp3» lo comparten ${objs.join(" y ")}`);
// 2. archivo, tamaño, duración y crédito
function duracion(f) {                                 // MP3 de tasa constante: bytes × 8 / tasa (72 kbps)
  return statSync(f).size * 8 / 72000;
}
for (const arch of Object.keys(porArchivo)) {
  const f = join(SON, arch + ".mp3");
  if (!existsSync(f)) { fallas.push(`falta kit/sonidos/${arch}.mp3`); continue; }
  const kb = statSync(f).size / 1024;
  if (kb > 40) fallas.push(`${arch}.mp3 pesa ${kb.toFixed(0)} KB (máximo 40)`);
  if (duracion(f) > 1.5) fallas.push(`${arch}.mp3 dura ${duracion(f).toFixed(1)} s (máximo 1.5)`);
  const c = cred.sonidos[arch];
  if (!c) fallas.push(`${arch}.mp3 no tiene crédito en creditos.json`);
  else if (!/^https:\/\/freesound\.org\/|^https:\/\//.test(c.fuente || "") || !c.autor || !c.titulo) fallas.push(`el crédito de ${arch}.mp3 no tiene fuente, autor o título`);
}
if (!/CC0/.test(cred.licencia || "")) fallas.push("creditos.json no declara la licencia CC0");
// 3. lo que cada pieza declara y toca
const piezas = [...new Set(Object.keys(cat.objetos).map((o) => o.split("/")[0]))];
const fuentes = (dir) => readdirSync(dir).filter((f) => f.endsWith(".js")).map((f) => readFileSync(join(dir, f), "utf8")).join("\n");
for (const p of piezas) {
  const dir = join(INTER, carpetaDe(p));
  if (!existsSync(dir)) { fallas.push(`el catálogo nombra la pieza «${p}» y no existe su carpeta`); continue; }
  const js = fuentes(dir);
  if (js.includes("../kit/caquiztli.js")) continue;      // 17 dic: ya pasó a Caquiztli (lo revisa revisar-caquiztli.mjs)
  const m = js.match(new RegExp(`declararSonidos\\("${p}",\\s*\\{([\\s\\S]*?)\\n\\}\\);`));
  if (!m) { fallas.push(`${p}: está en el catálogo pero no llama a declararSonidos("${p}", …)`); continue; }
  const dec = Object.fromEntries([...m[1].matchAll(/(\w+):\s*\{\s*archivo:\s*"([^"]+)"/g)].map((x) => [`${p}/${x[1]}`, x[2]]));
  for (const [obj, arch] of Object.entries(cat.objetos)) if (obj.startsWith(p + "/") && dec[obj] !== arch) fallas.push(`${obj}: el catálogo dice «${arch}» y la página declara «${dec[obj] ?? "nada"}»`);
  for (const [obj, arch] of Object.entries(dec)) if (cat.objetos[obj] !== arch) fallas.push(`${obj}: la página declara «${arch}» y el catálogo dice «${cat.objetos[obj] ?? "nada"}»`);
  const todos = new Set([...m[1].matchAll(/^\s*"?([\w-]+)"?:\s*\{/gm)].map((x) => `${p}/${x[1]}`));
  for (const obj of todos) if (!dec[obj] && !cat.sintetizados?.[obj]) fallas.push(`${obj}: declarado sin archivo y no está en «sintetizados» del catálogo`);
  for (const x of js.matchAll(/sonarObjeto\("([^"]+)"/g)) if (!x[1].endsWith("/") && !todos.has(x[1])) fallas.push(`${p}: toca «${x[1]}» sin declararlo`);
  for (const x of js.matchAll(/sonarObjeto\("([^"/]+)\/" \+/g)) if (x[1] !== p) fallas.push(`${p}: toca sonidos de «${x[1]}»`);
  for (const x of new Set([...js.matchAll(/\bsonar\.(\w+)\(/g)].map((y) => y[1]))) if (GENERICOS[x]) fallas.push(`${p}: todavía usa el genérico sonar.${x}() («${GENERICOS[x]}.mp3», que comparten otras piezas)`);
}
// 3b. la sala de sonidos: candidatos y elecciones
const SALA = join(INTER, "sala-sonidos");
let nCand = 0, nElec = 0;
if (existsSync(join(SALA, "candidatos.json"))) {
  const sala = JSON.parse(readFileSync(join(SALA, "candidatos.json"), "utf8")), rutas = new Set();
  for (const [obj, o] of Object.entries(sala.objetos)) for (const c of o.candidatos) {
    rutas.add(c.archivo); if (c.actual) continue;
    nCand++;
    const fc = join(INTER, c.archivo + ".mp3");
    if (!existsSync(fc)) { fallas.push(`sala: falta ${c.archivo}.mp3 (${obj})`); continue; }
    const kb = statSync(fc).size / 1024;
    if (kb > 60) fallas.push(`sala: ${c.archivo}.mp3 pesa ${kb.toFixed(0)} KB (máximo 60)`);
    if (duracion(fc) > 3.2) fallas.push(`sala: ${c.archivo}.mp3 dura ${duracion(fc).toFixed(1)} s (máximo 3.2)`);
    if (!/^https:\/\/freesound\.org\//.test(c.fuente || "") || !c.autor) fallas.push(`sala: ${c.archivo} no tiene autor o fuente de freesound`);
  }
  const fe = join(SON, "elecciones.json");
  if (existsSync(fe)) for (const [obj, ruta] of Object.entries(JSON.parse(readFileSync(fe, "utf8")).elecciones || {})) {
    nElec++;
    if (!sala.objetos[obj]) fallas.push(`elecciones.json: «${obj}» no es un objeto de la sala`);
    else if (!sala.objetos[obj].candidatos.some((c) => c.archivo === ruta)) fallas.push(`elecciones.json: «${ruta}» no es candidato de ${obj}`);
    if (!existsSync(join(INTER, ruta + ".mp3"))) fallas.push(`elecciones.json: falta ${ruta}.mp3`);
  }
}
// 4. pendientes: las demás piezas que usan los genéricos (o traen sus propios archivos sin catálogo)
const pend = {};
for (const d of readdirSync(INTER)) {
  const dir = join(INTER, d);
  if (d === "kit" || !statSync(dir).isDirectory() || piezas.map(carpetaDe).includes(d) || !existsSync(join(dir, "index.html"))) continue;
  let js = ""; try { js = fuentes(dir); } catch { continue; }
  const usa = [...new Set([...js.matchAll(/\bsonar\.(\w+)\(/g)].map((y) => y[1]))].filter((x) => GENERICOS[x]);
  if (usa.length) pend[d] = usa;
}
const comparten = {};
for (const [d, usa] of Object.entries(pend)) for (const u of usa) (comparten[GENERICOS[u]] ||= new Set()).add(d);
for (const [arch, ds] of Object.entries(comparten)) avisos.push(`«${arch}.mp3» (genérico) lo usan sin catálogo: ${[...ds].join(", ")}`);

console.log(`${Object.keys(cat.objetos).length} objetos en el catálogo (${piezas.join(", ")}), ${Object.keys(porArchivo).length} archivos; sala: ${nCand} candidatos, ${nElec} elecciones`);
for (const a of avisos) console.log(`${estricto ? "FALLA" : "aviso"} · pendiente · ${a}`);
for (const f of fallas) console.log(`FALLA · ${f}`);
const mal = fallas.length + (estricto ? avisos.length : 0);
console.log(mal ? `${mal} fallas` : `sin fallas${avisos.length ? ` (${avisos.length} pendientes de otros carriles)` : ""}`);
process.exit(mal ? 1 : 0);
