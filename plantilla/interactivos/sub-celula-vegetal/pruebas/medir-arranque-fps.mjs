// Cuadros por segundo del peor caso de un sub-simulador (lección 4): nivel ligera, CPU ×6, GPU por software y la página
// repintando todo en cada cuadro (__sub.peorCaso), a 360, 390 y 412 px con DPR 3. Varias corridas por ancho (3 por
// omisión; cada una abre la página de nuevo) y de ellas la mediana y la peor.
// SOLO vale con la PC quieta: si existe pc-ocupada.txt, turno.mjs espera; si alguien está usando la PC sin avisar, los
// números no cuentan. (El nombre empieza con «medir-arranque» para que turno.mjs de los otros carriles la vea como suite.)
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs --medida "medir-arranque-fps" "node plantilla/interactivos/sub-celula-vegetal/pruebas/medir-arranque-fps.mjs [sub-celula-vegetal/c | sub-paramecio]"
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");   // plantilla/: las piezas usan ../../interfaz/
const PAGINA = process.argv[2] || "interactivos/sub-celula-vegetal/c";
const CORRIDAS = Number(process.env.CORRIDAS || 3);
const MEDIR = `new Promise(r => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 3000) requestAnimationFrame(f); else r(n / ((performance.now() - t0) / 1000)); }; requestAnimationFrame(f); })`;
const filas = [];
for (const [ancho, alto] of [[360, 640], [390, 844], [412, 915]]) {
  const fps = [];
  for (let i = 0; i < CORRIDAS; i++) {
    const A = await arrancar({ raiz: RAIZ, salida: join(tmpdir(), "carril-B", "fps"), puerto: 8062 });
    try {
      await A.abrir(`${PAGINA}/index.html?captura=1&calidad=ligera`, { ancho, alto, dpr: 3, listo: "!!window.__sub && (__sub.completo ? __sub.completo() : __sub.listo())" });
      await A.w(800);                                       // que termine de acomodarse
      await A.evalua("__sub.peorCaso(true)");
      await A.cdp("Emulation.setCPUThrottlingRate", { rate: 6 });
      fps.push(Number(await A.evalua(MEDIR)));
      await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
    } finally { A.cerrar(); await A.w(500); }
  }
  const o = fps.slice().sort((a, b) => a - b);
  filas.push({ pagina: PAGINA, ancho, corridas: fps.map((f) => Math.round(f)), mediana: Math.round(o[Math.floor(o.length / 2)]), peor: Math.round(o[0]) });
  console.log(JSON.stringify(filas.at(-1)));
}
console.log("\nresumen: " + JSON.stringify(filas));
process.exit(filas.every((f) => f.peor >= 30) ? 0 : 1);
