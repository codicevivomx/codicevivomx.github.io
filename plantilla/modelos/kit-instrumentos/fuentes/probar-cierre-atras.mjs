// Volver con «atrás» a una página que tiene la pieza en un marco: la pieza no debe quedarse muda ni congelada (kit/cierre.js 1.0.1).
//   node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "cierre atrás" "node plantilla/modelos/kit-instrumentos/fuentes/probar-cierre-atras.mjs <carpeta> el-canal,entrar-celula"
// Si Chrome no guardó la página en memoria, lo dice: entonces la página se carga completa y este caso no se probó.
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const A = await arrancar({ raiz: fileURLToPath(new URL("../../../", import.meta.url)), salida: process.argv[2], puerto: 8083, gpu: process.env.GPU !== "0" }); let mal = 0;
const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "bien ·" : "MAL  ·", t); if (!c) mal++; };
const hasta = async (/** @type {string} */ que, ms = 20000) => { const t = Date.now(); do { try { if (await A.evalua(que)) return true; } catch { /* la página está cambiando */ } await A.w(150); } while (Date.now() - t < ms); return false; };
const ETAPA = '(()=>{const w=document.querySelector("iframe")?.contentWindow,g=w&&(w.__canal||w.__entrar);return !!g&&g.estado().etapa!=="portada"})()', EMPIEZA = '(()=>{const d=document.querySelector("iframe")?.contentDocument,b=d&&d.getElementById("b-haz");if(!b||!b.getClientRects().length)return false;b.click();return true})()';
for (const p of (process.argv[3] || "el-canal").split(",")) {
  await A.abrir(`interactivos/${p}/index.html`, { ancho: 360, alto: 640, dpr: 2, movil: true, listo: "document.readyState==='complete'" });
  await A.evalua('(()=>{document.body.replaceChildren();const f=document.createElement("iframe");f.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:0";f.src=location.href.split("?")[0]+"?calidad=ligera";document.body.append(f);window.volvio="";addEventListener("pageshow",(e)=>{window.volvio=e.persisted?"memoria":"carga"});return true})()');
  await hasta('document.querySelector("iframe").contentDocument?.readyState==="complete"'); await A.w(500); await hasta(EMPIEZA); ok(await hasta(ETAPA, 40000), `${p}: funciona en el marco`);
  await A.evalua('(()=>{document.querySelector("iframe").contentWindow.marca=1;setTimeout(()=>{location.href="/interactivos/kit/versiones.js"},50);return true})()'); await hasta('location.pathname.endsWith("versiones.js")'); await A.w(600);
  await A.evalua("(()=>{setTimeout(()=>history.back(),50);return true})()"); await hasta(`location.pathname.includes("${p}")&&document.readyState==="complete"`); await A.w(1200);
  const v = await A.evalua('window.volvio||"nada"'); if (v !== "memoria") { console.log("SIN PROBAR ·", `${p}: Chrome no guardó la página en memoria (${v}); motivo:`, await A.evalua('JSON.stringify(performance.getEntriesByType("navigation")[0]?.notRestoredReasons??null)').catch(() => "")); continue; }
  ok(await hasta('document.querySelector("iframe").contentWindow.marca===undefined&&document.querySelector("iframe").contentDocument.readyState==="complete"'), `${p}: al volver de la memoria, la pieza se abre de nuevo`); await A.w(500);
  await hasta(EMPIEZA); ok(await hasta(ETAPA, 40000), `${p}: y vuelve a funcionar`); await A.foto(`atras-${p}.png`);
}
await A.cerrar(); console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
