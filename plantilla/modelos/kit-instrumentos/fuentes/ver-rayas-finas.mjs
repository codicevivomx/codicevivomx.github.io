// Tlahcuilo: las escalas en ligera con y sin las líneas de rayasFinas (kit/npr.js), en cada vista de las piezas que lo usan, a 433 y en PC.
// Con turno.mjs. Solo toma las capturas (…-con.png y …-sin.png) y cuenta las líneas; no decide si se leen mejor.
//   node ver-rayas-finas.mjs [carpeta] [ids separados por coma]
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const R = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), SAL = process.argv[2] || join(tmpdir(), "carril-A", "rayas-finas"), ids = (process.argv[3] || "termometro,ph,microscopio-demo,separacion,mechero").split(",");
// prende o apaga las líneas y dice cuántas mallas las llevan
const lineas = (ver) => `(() => { let r = Object.values(__tlahcuilo.nodos)[0]; while (r && r.parent) r = r.parent; let n = 0; r?.traverse((o) => { if (o.userData.cvRayas) { o.visible = ${ver}; n++; } }); return n; })()`;
let mal = 0;
for (const id of ids) for (const [n, o] of /** @type {[string, any][]} */ ([["433", { ancho: 433, alto: 880, dpr: 2 }], ["pc", { ancho: 1366, alto: 768, movil: false }]])) {
  const A = await arrancar({ raiz: R, salida: SAL, puerto: 8059 });
  try {
    await A.abrir(`${id}/index.html?captura=1&calidad=ligera`, { ...o, listo: "!!window.__tlahcuilo && !!__tlahcuilo.nivel" }); await A.w(2500);
    const nivel = await A.evalua("__tlahcuilo.nivel"), cuantas = await A.evalua(lineas(true)), vistas = await A.evalua(`[...document.querySelectorAll("[data-vista]")].map((b) => b.dataset.vista)`);
    console.log(`== ${id} ${n}: nivel ${nivel} · ${cuantas} mallas con líneas · vistas ${vistas.join(", ")}`); if (nivel !== "ligera") mal++;
    for (const v of vistas) for (const [como, ver] of [["sin", false], ["con", true]]) {
      await A.evalua(lineas(ver)); await A.evalua(`(document.querySelector('[data-vista="${v}"]').click(), 1)`); await A.w(1600); await A.foto(`${id}-${n}-${v}-${como}.png`);
    }
  } catch (e) { mal++; console.log("  MAL ", id, n, String(e).slice(0, 200)); } finally { A.cerrar(); }
}
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
