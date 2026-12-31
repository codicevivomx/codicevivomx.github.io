import { chromium } from "/opt/npm-tools/node_modules/playwright/index.mjs";
const [piezas,niveles,pant]=process.argv.slice(2); const P={cel:{width:433,height:900,d:2},pc:{width:1366,height:768,d:1}}[pant||"cel"];
const b=await chromium.launch({executablePath:"/usr/bin/google-chrome",args:["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--no-sandbox"]});
for(const p of piezas.split(",")) for(const n of niveles.split(",")){
 const c=await b.newContext({viewport:{width:P.width,height:P.height},deviceScaleFactor:P.d}); const g=await c.newPage(); let e1="";
 try{ await g.goto(`http://localhost:8123/plantilla/interactivos/${p}/?calidad=ligera`,{waitUntil:"load",timeout:60000});
  await g.locator("#empezar").click({timeout:15000}).catch(()=>{e1="sin empezar"});
  await g.waitForFunction(()=>window.__tlahcuilo?.nivel,null,{timeout:90000});
  if(n!=="ligera"){ await g.evaluate(async n=>{window.__calidad.fija=true; await window.__tlahcuilo.elegir(n)},n); await g.waitForFunction(n=>__tlahcuilo.nivel===n&&!__tlahcuilo.cambiando,n,{timeout:90000}); }
  await g.waitForTimeout(5000);
  const q=await g.evaluate(()=>[__tlahcuilo.nivel,__calidad.dpr(),[...document.querySelectorAll("canvas")].map(c=>c.width).sort((a,b)=>b-a)[0]]);
  await g.screenshot({path:`foto-${p}-${n}-${pant||"cel"}.png`,timeout:60000}); console.log(p,n,JSON.stringify(q),e1);
 }catch(e){console.log(p,n,"FALLA",String(e).slice(0,150),e1)} await c.close();
}
await b.close();
