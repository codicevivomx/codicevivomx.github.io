// Desde arriba, la luz de las hojas que flotan no cambia de golpe al mecerse (salía una estrella verde brillante: la hoja cruzaba el nivel del agua).
//   node plantilla/interactivos/el-canal/pruebas/probar-ninfa.mjs <carpeta> [raíz de otra versión]
import { fileURLToPath } from "node:url";
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
const SAL = process.argv[2], RAIZ = process.argv[3] || fileURLToPath(new URL("../../../", import.meta.url)), A = await arrancar({ raiz: RAIZ, salida: SAL, puerto: 8076, gpu: true });
try {
  await A.abrir("interactivos/el-canal/index.html?captura=1&calidad=alta", { ancho: 433, alto: 936, dpr: 1, listo: "!!window.__canal" });
  await A.evalua("__canal.empezar().then(() => { document.getElementById('fija').hidden = true; })"); await A.w(600);
  for (let i = 0; i < 40; i++) { await A.evalua("__canal.paso(.25); new Promise((r) => requestAnimationFrame(() => r(1)))"); const r = await A.cdp("Page.captureScreenshot", { format: "jpeg", quality: 80 }); (await import("node:fs")).writeFileSync(`${SAL}/n${String(i).padStart(2, "0")}.jpg`, Buffer.from(r.result.data, "base64")); }
} finally { if (A.consola.length) console.log("consola:", A.consola.slice(0, 4).join(" | ").slice(0, 700)); await A.cerrar(); }
console.log("40 cuadros");
