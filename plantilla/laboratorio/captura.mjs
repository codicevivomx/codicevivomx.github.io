// Capturas y medidas del laboratorio. Siempre con el semáforo:
//   CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs captura "node plantilla/laboratorio/captura.mjs <carpeta> <ancho>x<alto>:<consulta>[:<js>] ..."
// «quieto» en la consulta: movimiento reducido. La llegada solo sale con ?llegada.
import { fileURLToPath } from "node:url"; import { arrancar } from "../modelos/kit-instrumentos/fuentes/probador.mjs";
const [salida, ...tareas] = process.argv.slice(2), A = await arrancar({ raiz: fileURLToPath(new URL("../..", import.meta.url)), puerto: 8056, salida, gpu: true });
await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: `if(!/llegada/.test(location.search))localStorage.setItem("amoxtli-laboratorio-llegada","1")` });
for (const t of tareas) {
  const [m, q, ...js] = t.split(":"), [w, h] = m.split("x").map(Number); A.consola.length = 0; await A.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: q.includes("quieto") ? "reduce" : "no-preference" }] });
  try {
    await A.abrir(`plantilla/laboratorio/?${q}`, { ancho: w, alto: h, movil: w < 700, dpr: w < 700 ? 2 : 1, listo: "!!window.__lab" }); await A.w(1500); if (js.length) { await A.evalua(js.join(":")); await A.w(900); }
    await A.foto(`${m}-${q.replace(/\W+/g, "-")}${js.length ? "-" + js.join("").replace(/\W+/g, "").slice(-14) : ""}.png`);
    console.log(t, await A.evalua(`(async()=>{const V=[...document.querySelectorAll("button,a,input")].filter(e=>e.checkVisibility({visibilityProperty:true,opacityProperty:true})&&!e.closest("[inert]")).map(e=>[e,e.getBoundingClientRect()]).filter(([e,r])=>r.width&&r.right>0&&r.left<innerWidth);const chico=V.filter(([e,r])=>r.width<43.9||r.height<43.9).map(([e,r])=>(e.textContent||e.ariaLabel).trim().slice(0,20)+" "+Math.round(r.width)+"x"+Math.round(r.height)),corta=[...document.querySelectorAll("h1,h2,p,button,a,span,small,b")].filter(e=>e.checkVisibility()&&e.scrollWidth>e.clientWidth+1&&e.clientWidth&&getComputedStyle(e).overflowX!=="visible").map(e=>e.textContent.slice(0,30));let n=0,t0=performance.now();await new Promise(r=>{const f=()=>{n++;performance.now()-t0<1000?requestAnimationFrame(f):r()};f()});const a=performance.now();for(let i=0;i<20;i++)__lab.orilla.paso(.016);const ms=(performance.now()-a)/20;return JSON.stringify({chico,corta,desborda:document.documentElement.scrollWidth>innerWidth,cuadros:n,orilla_ms:+ms.toFixed(2),kb:Math.round(performance.getEntriesByType("resource").reduce((s,r)=>s+r.encodedBodySize,0)/1024)})})()`));
  } catch (e) { console.log(t, "FALLA", e.message.slice(0, 500)); }
  if (A.consola.length) console.log("  consola:", [...new Set(A.consola)].slice(0, 4).join(" | ").slice(0, 600));
}
await A.cerrar?.(); process.exit(0);
