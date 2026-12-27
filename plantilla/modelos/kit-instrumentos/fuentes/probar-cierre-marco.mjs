// El aviso de cierre en Chrome, con la pieza dentro de un marco, a 360 px:
//   node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "cierre" "node plantilla/modelos/kit-instrumentos/fuentes/probar-cierre-marco.mjs <carpeta> el-canal,entrar-celula"
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const A = await arrancar({ raiz: fileURLToPath(new URL("../../../", import.meta.url)), salida: process.argv[2], puerto: 8079, gpu: process.env.GPU !== "0" }); let mal = 0;
const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "bien ·" : "MAL  ·", t); if (!c) mal++; };
for (const p of (process.argv[3] || "el-canal").split(",")) {
  await A.abrir(`interactivos/${p}/index.html`, { ancho: 360, alto: 640, dpr: 2, movil: true, listo: "document.readyState==='complete'" });
  // la página de afuera: vacía, con un marco a toda la pantalla
  const lista = await A.evalua(`(async()=>{document.body.replaceChildren();globalThis.K=await import("/interactivos/kit/cierre.js");const f=globalThis.F=document.createElement("iframe");f.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:0";const t=performance.now(),l=K.esperarLista(f);f.src=location.href.split("?")[0]+"?calidad=ligera";document.body.append(f);return JSON.stringify({l:await l,ms:Math.round(performance.now()-t)})})()`);
  ok(JSON.parse(lista).l, `${p}: avisa «lista» (${JSON.parse(lista).ms} ms)`); await A.foto(`cierre-${p}-lista.png`);
  ok(await A.evalua(`(async()=>{const w=F.contentWindow;w.document.getElementById("b-haz").click();for(let i=0;i<400;i++){await new Promise(r=>setTimeout(r,100));const g=w.__canal||w.__entrar;if(g&&g.estado().etapa!=="portada")return true}return false})()`), `${p}: funciona dentro del marco`);
  const r = JSON.parse(await A.evalua(`(async()=>{const w=F.contentWindow,t=performance.now(),r=await K.pedirCierre(F),ms=Math.round(performance.now()-t);let n=0;const G=w.WebGL2RenderingContext.prototype;for(const k of ["drawArrays","drawElements","drawArraysInstanced","drawElementsInstanced"]){const q=G[k];G[k]=function(...a){n++;return q.apply(this,a)}}await new Promise(r=>setTimeout(r,500));return JSON.stringify({...r,ms,n,otra:(await K.pedirCierre(F)).contesto})})()`));
  ok(r.contesto && r.guardado && r.otra, `${p}: contesta «cerrada» en ${r.ms} ms, y la segunda vez igual`); ok(!r.n, `${p}: el dibujo se detiene (${r.n} dibujos en medio segundo)`);
}
await A.cerrar(); console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
