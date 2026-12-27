// ¿Cuánto se traba la página al tocar «Empezar»? Con Chrome recién abierto cada vez (si no, los sombreadores ya están guardados).
//   turno.mjs "medir-arranque" "node plantilla/interactivos/entrar-celula/pruebas/medir-arranque.mjs <carpeta> [veces] [calidad] [freno de CPU: 1 o 6] [raíz de otra versión]"
// «se ve algo»: del toque al siguiente cuadro pintado, contado por el navegador (Event Timing); debe quedar bajo 500 ms aun con la CPU frenada 6x.
// El freno solo alcanza al código de la página: compilar para la tarjeta gráfica corre aparte y en un cel barato tarda más que aquí
import { fileURLToPath } from "node:url";
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
const [, , SAL, VECES = "3", CALIDAD = "alta", FRENO = "1", OTRA] = process.argv, RAIZ = OTRA || fileURLToPath(new URL("../../../", import.meta.url));
for (let i = 0; i < Number(VECES); i++) {
  const A = await arrancar({ raiz: RAIZ, salida: SAL, puerto: 8081, gpu: true });
  await A.abrir(`interactivos/entrar-celula/index.html?calidad=${CALIDAD}`, { ancho: 433, alto: 936, dpr: 2, movil: true, listo: "!!window.__entrar" }); await A.w(600);
  await A.evalua('(()=>{window.__m={largas:[],huecos:[],listo:0,ve:0};new PerformanceObserver(l=>{for(const e of l.getEntries())if(/^(pointerup|click|touchend)$/.test(e.name))__m.ve=Math.max(__m.ve,Math.round(e.duration))}).observe({type:"event",durationThreshold:16});let a=performance.now();new PerformanceObserver(l=>{for(const e of l.getEntries())__m.largas.push([Math.round(e.startTime-__m.t0),Math.round(e.duration)])}).observe({entryTypes:["longtask"]});const q=(t)=>{const h=t-a;a=t;if(__m.t0&&h>60)__m.huecos.push([Math.round(t-h-__m.t0),Math.round(h)]);if(!__m.listo&&document.getElementById("lienzo").classList.contains("listo"))__m.listo=Math.round(t-__m.t0);requestAnimationFrame(q)};requestAnimationFrame(q);document.getElementById("b-haz").addEventListener("click",()=>{__m.t0=__m.t0||performance.now()},{capture:true});return true})()');
  await A.cdp("Emulation.setCPUThrottlingRate", { rate: Number(FRENO) });
  const [x, y] = JSON.parse(await A.evalua('(()=>{const r=document.getElementById("b-haz").getBoundingClientRect();return JSON.stringify([r.x+r.width/2,r.y+r.height/2])})()'));
  await A.cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] }); await A.cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await A.w(250); if (!i) await A.foto(`arranque-${CALIDAD}-${FRENO}x-a-un-cuarto.png`);
  for (let k = 0; k < 40 && !(await A.evalua("__m.listo")); k++) await A.w(500); await A.w(2500);
  const m = JSON.parse(await A.evalua("JSON.stringify(__m)")), peor = Math.max(0, ...m.huecos.map((h) => h[1]));
  console.log(`${CALIDAD} · CPU ${FRENO}x · se ve algo a los ${m.ve || "<16"} ms · listo a los ${m.listo} ms · el rato trabado más largo ${peor} ms · [cuándo, cuánto]:`, JSON.stringify(m.huecos)); if (A.consola.length) console.log("consola:", A.consola.slice(0, 3).join(" | "));
  if (!i) await A.foto(`arranque-${CALIDAD}-${FRENO}x.png`); await A.cerrar();
}
