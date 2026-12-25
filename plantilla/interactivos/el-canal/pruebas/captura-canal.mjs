// Capturas de «El canal»: cada momento de los primeros 20 segundos. Mueve el tiempo a mano (?captura).
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "captura-canal" "node plantilla/interactivos/el-canal/pruebas/captura-canal.mjs <carpeta> [360,433,1366,1920] [momentos|todo] [calidad] [vivo|pintado|ilustrado]"
import { fileURLToPath } from "node:url";
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
const RAIZ = fileURLToPath(new URL("../../../", import.meta.url)), SAL = process.argv[2], CUALES = (process.argv[3] || "433").split(",").map(Number), SOLO = process.argv[4] && process.argv[4] !== "todo" ? process.argv[4].split(",") : null, CALIDAD = process.argv[5] || "alta", ESTILO = process.argv[6] || "";
const T = { 360: [360, 640, 3, true], 390: [390, 844, 3, true], 433: [433, 936, 2.5, true], 1366: [1366, 768, 1, false], 1920: [1920, 1080, 1, false] };
const M = [["00-portada", { etapa: "orilla", p: 0 }], ["01-orilla", { etapa: "orilla", p: 0 }], ["02-baja", { etapa: "orilla", p: 0.3 }], ["03-ras", { etapa: "orilla", p: 0.47 }], ["04-cruza", { etapa: "orilla", p: 0.505 }], ["04b-cruza", { etapa: "orilla", p: 0.52 }], ["04c-cruza", { etapa: "orilla", p: 0.54 }], ["05-bajo", { etapa: "orilla", p: 0.58 }], ["05b-bajo", { etapa: "orilla", p: 0.64 }], ["06-arriba", { etapa: "orilla", p: 0.7 }], ["06b-peces", { etapa: "orilla", p: 0.78 }], ["07-baja", { etapa: "orilla", p: 0.86 }], ["08-busca", { etapa: "busca" }], ["09-lado", { etapa: "busca", yaw: 0.9, pitch: 0.05 }], ["10-techo", { etapa: "busca", yaw: -0.3, pitch: 0.75 }], ["11-halla", 1], ["12-halla", 2.4], ["13-halla", 3.1], ["14-visto", 4.4], ["15-visto", 9]];
const A = await arrancar({ raiz: RAIZ, salida: SAL, puerto: 8074, gpu: true });
for (const n of CUALES) {
  const [ancho, alto, dpr, movil] = T[n]; await A.abrir(`interactivos/el-canal/index.html?captura=1&calidad=${CALIDAD}${ESTILO && "&estilo=" + ESTILO}`, { ancho, alto, dpr, movil, listo: "!!window.__canal" });
  console.log(n, "arranque ms", await A.evalua("(async()=>{const t=performance.now();await __canal.empezar();return Math.round(performance.now()-t)})()"));
  for (const [k, o] of M) {
    if (SOLO && !SOLO.some((s) => k.startsWith(s))) continue;
    if (typeof o === "number") await A.evalua(`(()=>{const c=__canal;c.dormir();c.poner({etapa:"busca"});c.hallar();for(let i=0;i<${Math.round(o * 30)};i++)c.paso(1/30,true);c.paso(1/30);return true})()`);
    else await A.evalua(`(()=>{const c=__canal,o=${JSON.stringify(o)};c.dormir();c.poner(o);if(o.p>.5&&o.p<.9){c.poner({p:.5});while(c.estado().p<o.p&&c.estado().etapa==="orilla"){c.poner;c.paso(1/30,true)}}for(let i=0;i<8;i++)c.paso(1/60,true);c.paso(0);return true})()`);
    await A.evalua(`(()=>{for(const q of [".arriba",".abajo","#senal"])document.querySelector(q).style.display=${k.startsWith("00")}?"none":"";document.getElementById("fija").hidden=true;document.getElementById("lienzo").style.transition="none";document.getElementById("lienzo").style.opacity=1;for(const a of document.getAnimations())try{a.finish()}catch{};return true})()`);
    await A.w(120); await A.foto(`${ESTILO && ESTILO + "-"}${n}-${k}.png`); console.log(n, k, await A.evalua("JSON.stringify(__canal.estado().dibuja)"));
  }
  console.log(n, "triángulos", await A.evalua("__canal.estado().tri"));
}
if (A.consola.length) console.log("consola:", A.consola.slice(0, 14).join("\n")); await A.cerrar();
