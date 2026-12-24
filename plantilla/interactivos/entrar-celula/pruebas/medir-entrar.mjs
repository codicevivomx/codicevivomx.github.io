// ¿En qué momento bajan los cuadros? Cuánto tarda la tarjeta en pintar cada momento, y cuánto cuesta cada capa (se esconde
// una y se vuelve a medir). Son milisegundos de esta PC: sirven para comparar momentos, no dicen los cuadros de un celular.
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "medir-entrar" "node plantilla/interactivos/entrar-celula/pruebas/medir-entrar.mjs <carpeta> [calidad]"
import { fileURLToPath } from "node:url";
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
const RAIZ = fileURLToPath(new URL("../../../", import.meta.url)), A = await arrancar({ raiz: RAIZ, salida: process.argv[2], puerto: 8076, gpu: true });
await A.abrir(`interactivos/entrar-celula/index.html?${process.env.FUENTE ? "fuente&" : ""}captura=1&calidad=${process.argv[3] || "alta"}`, { ancho: 433, alto: 936, dpr: 2.5, movil: true, listo: "!!window.__entrar" });
await A.evalua("__entrar.empezar().then(() => true)");
await A.evalua(`(()=>{window.__med=(n=24)=>{const c=document.getElementById("lienzo"),gl=c.getContext("webgl2"),q=new Uint8Array(4),t=[];for(let i=0;i<n;i++){const a=performance.now();__entrar.paso(0.016);const b=performance.now();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,q);t.push([performance.now()-a,b-a]);}const s=(k)=>t.map(x=>x[k]).sort((a,b)=>a-b);return [t[0][0],s(0)[n>>1],s(0)[n-1],s(1)[n>>1]].map(x=>+x.toFixed(2))};return true})()`);
const CAPAS = ["pared", "corte", "hilos", "membrana", "granos", "profundidad", "quita luz", "da luz", "cordones", "viajeros", "núcleo", "funda", "de fuera", "agua"];
const M = { lente: { etapa: "viaje", p: 0.9 }, campo: { etapa: "campo", p: 1, foco: 0 }, abre: { etapa: "dentro", p: 1, e: 0.42 }, dentro: { etapa: "dentro", p: 1, e: 1 }, "agua sale": { etapa: "dentro", p: 1, e: 1, V: 0.8, modo: "sal", flujo: 0.9 }, "membrana cerca": { etapa: "dentro", p: 1, e: 1, V: 0.72, modo: "sal", flujo: 0.9, mira: { avance: 0.035, avanceMeta: 0.035 } }, "ya afuera": { etapa: "dentro", p: 1, e: 1, V: 0.55, modo: "sal", flujo: 0.6, mira: { avance: 0.035, avanceMeta: 0.035 } }, encogida: { etapa: "dentro", p: 1, e: 1, V: 0.43, modo: "seca", mira: { avance: 0.035, avanceMeta: 0.035 } } };
console.log("momento · primer cuadro · mediana · peor · de eso, CPU (ms)");
for (const [k, o] of Object.entries(M)) { await A.evalua(`(()=>{__entrar.poner(${JSON.stringify({ V: 1, modo: "", flujo: 0, e: 0, foco: 0, ...o })});return true})()`); console.log(k, JSON.stringify(await A.evalua("__med()")), JSON.stringify(await A.evalua("__entrar.estado().dibuja"))); }
if (await A.evalua("!!__entrar.capas")) for (const k of ["dentro", "agua sale", "encogida"]) {
  await A.evalua(`(()=>{__entrar.poner(${JSON.stringify({ V: 1, modo: "", flujo: 0, foco: 0, ...M[k] })});return true})()`);
  const n = await A.evalua("__entrar.capas()"), todo = (await A.evalua("__med(40)"))[1], sal = [];
  for (let i = 0; i < n; i++) { await A.evalua(`__entrar.capas(${i})`); sal.push([CAPAS[i], +(todo - (await A.evalua("__med(40)"))[1]).toFixed(2)]); }
  await A.evalua("__entrar.capas(-1)"); console.log(`${k}: ${todo} ms; cuesta cada capa:`, JSON.stringify(sal));
}
if (A.consola.length) console.log("consola:", A.consola.slice(0, 5).join(" | "));
await A.cerrar();
