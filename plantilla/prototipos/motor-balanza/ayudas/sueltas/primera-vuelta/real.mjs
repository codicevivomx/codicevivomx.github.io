import { chromium } from "/opt/npm-tools/node_modules/playwright/index.mjs";
const b=await chromium.launch({executablePath:"/usr/bin/google-chrome",args:["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--no-sandbox"]});
const finge=(gpu)=>`(()=>{const P=WebGL2RenderingContext.prototype,o=P.getParameter;P.getParameter=function(x){return x===37446?${JSON.stringify(gpu)}:o.call(this,x)};Object.defineProperty(navigator,'deviceMemory',{get:()=>8});Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>8});})()`;
const abre=async(c,p)=>{const g=await c.newPage(); await g.goto(`http://localhost:8123/plantilla/interactivos/${p}/`,{waitUntil:"load"}); await g.evaluate(()=>{if(window.__calidad)__calidad.fija=true}); await g.locator("#empezar").click({timeout:9000}).catch(()=>{}); await g.waitForFunction(()=>window.__tlahcuilo?.nivel,null,{timeout:60000}); await g.evaluate(()=>{__calidad.fija=true}); await g.waitForTimeout(9000); return g};
const lee=g=>g.evaluate(()=>({nivel:__tlahcuilo.nivel,meta:__tlahcuilo.meta(),deteccion:__calidad.deteccion.nivel,razon:__calidad.deteccion.razon.slice(0,70),dpr:__calidad.dpr(),techo:localStorage.getItem("cv-tlahcuilo-techo")}));
for(const [n,gpu] of [["PC Intel UHD 630","ANGLE (Intel, Intel(R) UHD Graphics 630 (0x00003E92) Direct3D11 vs_5_0 ps_5_0, D3D11)"],["PC Intel UHD 770","ANGLE (Intel, Intel(R) UHD Graphics 770 (0x00004680) Direct3D11 vs_5_0 ps_5_0, D3D11)"],["PC AMD Vega 8","ANGLE (AMD, AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11)"]]){
 const c=await b.newContext({viewport:{width:1366,height:768}}); await c.addInitScript(finge(gpu)); console.log(n,JSON.stringify(await lee(await abre(c,"termometro")))); await c.close(); }
const c=await b.newContext({viewport:{width:433,height:900},deviceScaleFactor:2}); await c.addInitScript(finge("Adreno (TM) 735"));
let g=await abre(c,"termometro"); console.log("cel antes",JSON.stringify(await lee(g)));
await g.evaluate(async()=>{const cv=[...document.querySelectorAll("canvas")].find(x=>x.width>400&&x.getContext("webgl2")); const e=cv.getContext("webgl2").getExtension("WEBGL_lose_context"); e.loseContext(); await new Promise(r=>setTimeout(r,800)); e.restoreContext(); await new Promise(r=>setTimeout(r,2500));});
console.log("cel tras perder la tarjeta 0.8 s",JSON.stringify(await lee(g))); await g.close();
g=await abre(c,"estereoscopio"); console.log("OTRA pieza despues",JSON.stringify(await lee(g))); await c.close();
await b.close();
