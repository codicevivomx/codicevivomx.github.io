// revisar-precargas.mjs — módulos que una página importa (todo el árbol) y no precarga con <link rel="modulepreload">.
// Con 3G cada import que se descubre tarde es un viaje más (≈ 0.6 s): el arranque crece en cascada (estándar §16).
//   node revisar-precargas.mjs [pieza …]   (carpetas de plantilla/interactivos; por defecto las 11 piezas)
//   --escribir agrega las que falten antes de la primera precarga existente
// También avisa (sin fallar; con --estricto, sí falla) de la receta de arranque rápido del estándar §16:
//   · precargas que sobran (módulos que la página ya no importa: un viaje de más);
//   · la portada sin <link rel="preload" as="image" … fetchpriority="high"> (con 3G queda en la cola detrás del código);
//   · un modelo .glb que el código de la pieza pide y la página no adelanta con <link rel="preload" as="fetch" … crossorigin>.
// Una pieza armada (bloque «armado:inicio» en su index.html, ver armar.mjs) no lleva precargas del código fuente: aquí se
// revisa que su paquete esté al día (si quedó viejo, falla) y lo demás de la receta.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const args = process.argv.slice(2), escribir = args.includes("--escribir"), estricto = args.includes("--estricto");
const piezas = args.filter((a) => !a.startsWith("--"));
const LISTA = piezas.length ? piezas : ["microscopio-demo", "estereoscopio", "balanza", "termometro", "probeta", "ph", "dinamometro", "mechero", "separacion", "clasifica", "vacunas"];
let faltan = 0, avisos = 0;
for (const p of LISTA) {
  const html = join(RAIZ, p, "index.html"), h = readFileSync(html, "utf8");
  const mapa = JSON.parse((h.match(/<script type="importmap">([\s\S]*?)<\/script>/) || [null, "{}"])[1]).imports || {};
  const armada = (h.match(/<!-- armado:inicio entrada="([^"]+)"/) || [])[1];
  const entrada = armada || (h.match(/<script type="module" src="([^"]+)"/) || [])[1];
  if (!entrada) { console.log(p, ": sin módulo de entrada"); continue; }
  const resolver = (desde, esp) => {
    for (const [k, v] of Object.entries(mapa)) {
      if (esp === k) return resolve(join(RAIZ, p), v);
      if (k.endsWith("/") && esp.startsWith(k)) return resolve(join(RAIZ, p), v + esp.slice(k.length));
    }
    if (esp.startsWith(".") || esp.startsWith("/")) return resolve(dirname(desde), esp);
    return null;
  };
  const vistos = new Set(), cola = [resolve(join(RAIZ, p), entrada)];
  while (cola.length) {
    const f = cola.pop();
    if (vistos.has(f) || !existsSync(f)) continue;
    vistos.add(f);
    const s = readFileSync(f, "utf8");
    // solo imports estáticos (los dinámicos se piden cuando hacen falta)
    for (const m of s.matchAll(/(?:^|[;\n}])\s*(?:import|export)\s*[^'"`]*?from\s*["']([^"']+)["']|(?:^|[;\n])\s*import\s*["']([^"']+)["']/g)) {
      const r = resolver(f, m[1] || m[2]); if (r) cola.push(r);
    }
  }
  const pre = new Set([...h.matchAll(/<link rel="modulepreload" href="([^"]+)"/g)].map((m) => resolve(join(RAIZ, p), m[1])));
  const sin = armada ? [] : [...vistos].filter((f) => !pre.has(f)).map((f) => relative(join(RAIZ, p), f).replace(/\\/g, "/"));
  faltan += sin.length;
  if (armada) {
    const r = spawnSync(process.execPath, [join(dirname(fileURLToPath(import.meta.url)), "armar.mjs"), "--revisar", p], { encoding: "utf8" });
    const viejo = r.status !== 0;
    if (viejo) faltan++;
    console.log(`${p}: ${vistos.size} módulos, armada${viejo ? " — PAQUETE VIEJO: corre «npm run armar»" : " (paquete al día)"}`);
  } else console.log(`${p}: ${vistos.size} módulos, ${pre.size} precargados${sin.length ? `, faltan: ${sin.join(", ")}` : ""}`);
  // receta de arranque rápido
  const rel = (f) => relative(join(RAIZ, p), f).replace(/\\/g, "/"), nota = [];
  const sobran = armada ? [] : [...pre].filter((f) => !vistos.has(f)).map(rel);
  if (sobran.length) nota.push("sobran precargas: " + sobran.join(", "));
  if (/<img[^>]+src="portada\./.test(h) && !/<link rel="preload" as="image" href="portada\.[a-z]+"[^>]*fetchpriority="high"/.test(h)) nota.push("la portada no se precarga con prioridad alta");
  const aqui = resolve(join(RAIZ, p)), propios = [...vistos].filter((f) => dirname(f) === aqui);
  const glb = new Set(propios.flatMap((f) => [...readFileSync(f, "utf8").replace(/^\s*\/\/.*$/gm, "").matchAll(/["'`]([\w./-]+\.glb)["'`]/g)].map((m) => m[1])));
  // lista de modelos que se piden con plantilla: const MODELOS = ["a", "b"] … fetch(`${id}.glb`)
  for (const f of propios) { const t = readFileSync(f, "utf8"), m = t.match(/const MODELOS = \[([^\]]+)\]/); if (m && /\$\{\w+\}\.glb/.test(t)) for (const n of m[1].matchAll(/["']([\w-]+)["']/g)) glb.add(n[1] + ".glb"); }
  const adelantados = new Set([...h.matchAll(/<link rel="preload" as="fetch" href="([^"]+)"[^>]*crossorigin/g)].map((m) => resolve(aqui, m[1])));
  const sinAdelantar = [...glb].filter((g) => existsSync(resolve(aqui, g)) && !adelantados.has(resolve(aqui, g)));
  if (sinAdelantar.length) nota.push("modelos sin adelantar: " + sinAdelantar.join(", "));
  avisos += nota.length;
  for (const n of nota) console.log("  aviso (arranque rápido, §16):", n);
  if (escribir && sin.length) {
    const primera = h.indexOf('<link rel="modulepreload"');
    if (primera < 0) { console.log("  (no tiene precargas: se deja a mano)"); continue; }
    const fin = h.includes("\r\n") ? "\r\n" : "\n";
    const nuevo = h.slice(0, primera) + sin.map((x) => `<link rel="modulepreload" href="${x}">${fin}`).join("") + h.slice(primera);
    writeFileSync(html, nuevo); console.log("  agregadas");
  }
}
process.exit((faltan && !escribir) || (estricto && avisos) ? 1 : 0);
