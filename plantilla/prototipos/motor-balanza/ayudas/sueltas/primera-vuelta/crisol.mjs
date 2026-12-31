import { chromium } from "/opt/npm-tools/node_modules/playwright/index.mjs";
const b=await chromium.launch({executablePath:"/usr/bin/google-chrome",args:["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--no-sandbox"]});
for(const arreglo of [false,true]){ const c=await b.newContext({viewport:{width:433,height:900},deviceScaleFactor:1}); const g=await c.newPage(); let toc=0;
 await g.route("**/balanza/balanza.js*",async r=>{const x=await r.fetch(); let t=await x.text(); const t2=arreglo?t.replace("fuerza: limitar((E.crisol_c - CALOR.aviso) / 300, 0, 1) * 0.8","fuerza: (cr.visible ? 1 : 0) * limitar((E.crisol_c - CALOR.aviso) / 300, 0, 1) * 0.8"):t; if(t2!==t)toc++; await r.fulfill({response:x,body:t2})});
 await g.goto("http://localhost:8123/plantilla/interactivos/balanza/?calidad=alta&fuente",{waitUntil:"load"}); await g.locator("#empezar").click({timeout:15000}); await g.waitForFunction(()=>window.__tlahcuilo?.nivel==="alta",null,{timeout:60000}); await g.waitForTimeout(12000);
 const q=await g.evaluate(async()=>{const d=__calidad.dibujados; await new Promise(r=>setTimeout(r,8000)); return __calidad.dibujados-d}); console.log("arreglo",arreglo,"parche",toc,"dibujos en 8 s quieta:",q); await c.close(); }
await b.close();
