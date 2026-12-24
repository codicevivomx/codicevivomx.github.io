// una sola ficha para muchas capturas: mientras vive, corre cada pedido (.mjs) que aparece en la carpeta, uno por uno
//   node sesion-mechero.mjs <raiz del repo> <carpeta de pedidos> <minutos>
import { readdirSync, writeFileSync, existsSync, renameSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
const [raiz, dir, min] = process.argv.slice(2), FIN = Date.now() + min * 60e3;
const { arrancar } = await import(pathToFileURL(join(raiz, "plantilla/modelos/kit-instrumentos/fuentes/probador.mjs")).href);
mkdirSync(join(dir, "hechos"), { recursive: true });
let actual = null, cual = "", puerto = 8033;
async function chrome(q, otra = raiz) {
  if (q + otra === cual) return actual;
  actual?.cerrar(); await new Promise((r) => setTimeout(r, 800));
  actual = await arrancar({ raiz: join(otra, "plantilla"), puerto: puerto += 2, salida: dir + "/../cap", gpu: q === "gpu", comprimir: false }); cual = q + otra;
  await actual.cdp("Network.setCacheDisabled", { cacheDisabled: true });
  return actual;
}
console.log("sesión lista", new Date().toTimeString().slice(0, 8));
while (Date.now() < FIN && !existsSync(join(dir, "fin"))) {
  const p = readdirSync(dir).filter((f) => f.endsWith(".mjs")).sort()[0];
  if (!p) { await new Promise((r) => setTimeout(r, 300)); continue; }
  const t0 = Date.now(), log = [], anota = (...a) => log.push(a.map((x) => (typeof x === "string" ? x : JSON.stringify(x))).join(" "));
  const listo = join(dir, "hechos", Date.now() + "-" + p); renameSync(join(dir, p), listo);
  try {
    const m = await import(pathToFileURL(listo).href);
    await Promise.race([m.default({ chrome, anota }), new Promise((_, mal) => setTimeout(() => mal(new Error("tope de 150 s")), 150e3))]);
  } catch (e) { anota("ERROR", e.stack || String(e)); }
  if (actual) for (const c of actual.consola.splice(0).slice(0, 12)) anota("consola:", c.slice(0, 400));
  writeFileSync(join(dir, p.replace(/\.mjs$/, ".txt")), log.join("\n") + `\n[${((Date.now() - t0) / 1000).toFixed(1)} s]\n`);
}
actual?.cerrar(); console.log("fin", new Date().toTimeString().slice(0, 8)); process.exit(0);
