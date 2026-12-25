// Antes y después de la pintura fría (kit/pintura.js, ?pintura=fria): microscopio, mechero y balanza, en cel y PC, con la misma luz. Con turno.mjs.
//   node captura-pintura.mjs [carpeta] [ids separados por coma]
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const R = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), SAL = process.argv[2] || join(tmpdir(), "carril-A", "pintura");
const G = /** @type {Record<string, string>} */ ({ "microscopio-demo": "__demo", mechero: "__mechero", balanza: "__balanza" });
let mal = 0;
const A = await arrancar({ raiz: R, salida: SAL, puerto: 8067, gpu: true });
for (const id of (process.argv[3] || Object.keys(G).join(",")).split(",")) for (const [tam, ancho, alto, dpr] of /** @type {[string, number, number, number][]} */ ([["cel", 433, 880, 2], ["pc", 1366, 768, 1]])) for (const que of ["antes", "despues"]) {
  try {
    await A.abrir(`${id}/index.html?captura=1&calidad=alta${que === "despues" ? "&pintura=fria" : ""}`, { ancho, alto, dpr, listo: `!!window.${G[id]} && !!document.querySelector("canvas[data-engine]")` });
    await A.w(4500); await A.foto(`${id}-${tam}-${que}.png`);
    const er = A.consola.filter((/** @type {string} */ x) => /^ERROR|^error/.test(x)); if (er.length) { mal++; console.log("MAL", id, tam, que, er[0].slice(0, 300)); A.consola.length = 0; } else console.log("ok ", id, tam, que);
  } catch (e) { mal++; console.log("MAL", id, tam, que, String(e).slice(0, 300)); }
}
A.cerrar(); console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
