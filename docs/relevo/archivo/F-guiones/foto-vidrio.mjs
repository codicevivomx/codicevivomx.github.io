// La portada de la muestra ya armada, en los cuatro tamaños, y la probeta de cerca. uso: node foto-vidrio.mjs <antes|nueva> <salida> [salon]
import { writeFileSync } from "node:fs"; import { fileURLToPath } from "node:url"; import { join } from "node:path";
const [cual, salida, salon] = process.argv.slice(2), raiz = fileURLToPath(new URL(`./${cual}/`, import.meta.url));
const { arrancar } = await import(new URL("./nueva/plantilla/modelos/kit-instrumentos/fuentes/probador.mjs", import.meta.url));
const A = await arrancar({ raiz, puerto: 8056, salida, gpu: true });
const guarda = async (n, clip) => writeFileSync(join(salida, `${cual}-${n}.png`), Buffer.from((await A.cdp("Page.captureScreenshot", { format: "png", ...(clip ? { clip } : {}) })).result.data, "base64"));
for (const [n, ancho, alto, dpr] of [["360", 360, 740, 3], ["433", 433, 936, 2.8], ["pc", 1366, 768, 1], ["proyector", 1920, 1080, 1]]) {
  await A.abrir("plantilla/muestra/index.html?prueba&calidad=alta", { ancho, alto, dpr, movil: ancho < 700, listo: "!!window.__pagina?.completa&&!!window.__muestra" });
  await A.evalua("(()=>{const S=__pagina;while(S.T<14)S.avanzar(1/60);S.dibujar();return 1})()"); await A.w(500); await guarda(n);
  const r = JSON.parse(await A.evalua(`(()=>{const r=document.querySelector(".toque[data-id=probeta]").getBoundingClientRect();return JSON.stringify([r.left,r.top,r.width,r.height])})()`)), m = r[3] * 0.12;
  await guarda(n + "-cerca", { x: r[0] + r[2] / 2 - r[3] * 0.42, y: r[1] - m, width: r[3] * 0.84, height: r[3] + 2 * m, scale: Math.max(1, 900 / dpr / (r[3] * 1.24)) });
  console.log(cual, n, await A.evalua(`(()=>{const S=__pagina,g=S.R.getContext(),p=new Uint8Array(4),i=S.R.info,mide=()=>{const t=performance.now();for(let k=0;k<150;k++){S.dibujar();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,p)}return +((performance.now()-t)/150).toFixed(2)};mide();S.dibujar();return JSON.stringify({llamadas:i.render.calls,triangulos:i.render.triangles,programas:i.programs.length,ms:[mide(),mide(),mide()],lienzo:[S.R.domElement.width,S.R.domElement.height]})})()`));
  if (n === "pc" && salon) { await A.evalua("(async()=>{const S=__pagina;await S.cargarSalon();return 1})()"); for (const p of [0.08, 0.12, 0.14, 0.17, 0.2, 0.25, 0.27, 0.4, 0.7, 1]) { await A.evalua(`(()=>{const S=__pagina;S.saltar(${p});S.avanzar(1/60);S.saltar(${p});S.dibujar();return 1})()`); await A.w(250); await guarda("salon-" + p); } }
}
if (A.consola.length) console.log("CONSOLA", [...new Set(A.consola)].slice(0, 8).join(" | ").slice(0, 1200)); await A.cerrar?.(); process.exit(0);
