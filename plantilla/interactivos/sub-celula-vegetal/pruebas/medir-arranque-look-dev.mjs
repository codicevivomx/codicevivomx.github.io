// Tiempo de carga y peso de un sub-simulador (por omisión la célula vegetal, c/; el paramecio: «sub-paramecio») con red «4G lenta» (como el preajuste de Chrome: 1.6 Mbps
// de bajada, 750 kbps de subida, 150 ms de latencia), sin caché, en un cel de 412 px DPR 3, por nivel. El tiempo es
// hasta que la página dice que está lista (mesa pintada y el ocular ya a 40×; el acercamiento de 10× a 40× dura 1.6 s
// y va incluido). El servidor de la prueba no comprime: los KB son los de los archivos.
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs --medida "medir-arranque-look-dev" "node plantilla/interactivos/sub-celula-vegetal/pruebas/medir-arranque-look-dev.mjs [sub-paramecio]"
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const PAGINA = process.argv[2] || "sub-celula-vegetal/c";
const CORRIDAS = Number(process.env.CORRIDAS || 2);
const filas = [];
for (const v of [PAGINA]) for (const nivel of ["ligera", "alta", "deluxe"]) {
  const ms = [], kb = [];
  for (let i = 0; i < CORRIDAS; i++) {
    const A = await arrancar({ raiz: RAIZ, salida: join(tmpdir(), "carril-B", "look-dev-sub"), puerto: 8062 });
    try {
      await A.cdp("Network.setCacheDisabled", { cacheDisabled: true });
      await A.cdp("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 });
      await A.abrir(`${v}/index.html?calidad=${nivel}`, { ancho: 412, alto: 915, dpr: 3, listo: "!!window.__sub && __sub.listo()" });
      const r = JSON.parse(await A.evalua(`JSON.stringify({ listo: __sub.estado().listoEn, kb: (performance.getEntriesByType("resource").reduce((s, e) => s + (e.transferSize || e.encodedBodySize || 0), 0) + (performance.getEntriesByType("navigation")[0]?.transferSize || 0)) / 1024, n: performance.getEntriesByType("resource").length })`));
      ms.push(r.listo); kb.push(r.kb);
      if (i === 0) console.log(`  ${v} ${nivel}: ${r.n} archivos`);
    } finally { A.cerrar(); await A.w(500); }
  }
  const med = (a) => a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)];
  filas.push({ version: v, nivel, s: +(med(ms) / 1000).toFixed(1), peor_s: +(Math.max(...ms) / 1000).toFixed(1), kb: Math.round(med(kb)) });
  console.log(JSON.stringify(filas.at(-1)));
}
console.log("\nresumen: " + JSON.stringify(filas));
