// revisar-precargas.mjs — módulos que una página importa (todo el árbol) y no precarga con <link rel="modulepreload">.
// Con 3G cada import que se descubre tarde es un viaje más (≈ 0.6 s): el arranque crece en cascada (estándar §16).
//   node revisar-precargas.mjs [pieza …]   (carpetas de plantilla/interactivos; por defecto las 8 piezas)
//   --escribir agrega las que falten antes de la primera precarga existente
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const args = process.argv.slice(2), escribir = args.includes("--escribir");
const piezas = args.filter((a) => !a.startsWith("--"));
const LISTA = piezas.length ? piezas : ["microscopio-demo", "estereoscopio", "balanza", "termometro", "probeta", "ph", "dinamometro", "clasifica"];
let faltan = 0;
for (const p of LISTA) {
  const html = join(RAIZ, p, "index.html"), h = readFileSync(html, "utf8");
  const mapa = JSON.parse((h.match(/<script type="importmap">([\s\S]*?)<\/script>/) || [, "{}"])[1]).imports || {};
  const entrada = (h.match(/<script type="module" src="([^"]+)"/) || [])[1];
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
    for (const m of s.matchAll(/(?:^|[;\n}])\s*(?:import|export)\s[^'"`]*?from\s*["']([^"']+)["']|(?:^|[;\n])\s*import\s*["']([^"']+)["']/g)) {
      const r = resolver(f, m[1] || m[2]); if (r) cola.push(r);
    }
  }
  const pre = new Set([...h.matchAll(/<link rel="modulepreload" href="([^"]+)"/g)].map((m) => resolve(join(RAIZ, p), m[1])));
  const sin = [...vistos].filter((f) => !pre.has(f)).map((f) => relative(join(RAIZ, p), f).replace(/\\/g, "/"));
  faltan += sin.length;
  console.log(`${p}: ${vistos.size} módulos, ${pre.size} precargados${sin.length ? `, faltan: ${sin.join(", ")}` : ""}`);
  if (escribir && sin.length) {
    const primera = h.indexOf('<link rel="modulepreload"');
    if (primera < 0) { console.log("  (no tiene precargas: se deja a mano)"); continue; }
    const fin = h.includes("\r\n") ? "\r\n" : "\n";
    const nuevo = h.slice(0, primera) + sin.map((x) => `<link rel="modulepreload" href="${x}">${fin}`).join("") + h.slice(primera);
    writeFileSync(html, nuevo); console.log("  agregadas");
  }
}
process.exit(faltan && !escribir ? 1 : 0);
