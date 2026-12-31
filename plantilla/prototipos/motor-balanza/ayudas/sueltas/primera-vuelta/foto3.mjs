import { chromium } from "/opt/npm-tools/node_modules/playwright/index.mjs"; import fs from "fs";
// variante: base | piso (contorno de al menos 1 px) | aa (con bordes suavizados) | pisoaa
const [piezas,vars,niveles="ligera"]=process.argv.slice(2);
const b=await chromium.launch({executablePath:"/usr/bin/google-chrome",args:["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--no-sandbox"]});
for(const p of piezas.split(",")) for(const v of vars.split(",")) for(const n of niveles.split(",")){
 const c=await b.newContext({viewport:{width:1366,height:768},deviceScaleFactor:1}); const g=await c.newPage(); const er=[]; g.on("pageerror",e=>er.push(String(e).slice(0,120))); let toc=0;
 if(v.includes("piso")) await g.route("**/*.js",async r=>{const x=await r.fetch(); let t=await x.text(); const t2=t.replace(/(grosor = min\(grosor, [^;]*;)/g,"$1\n  grosor = max(grosor, PISO_PX * (projectionMatrix[2][3] < -0.5 ? -mv.z : 1.0) / projectionMatrix[1][1] * 2.0 / 700.0);"); if(t2!==t) toc++; await r.fulfill({response:x,body:t2.replaceAll("PISO_PX","0.95")});});
 if(v.includes("aa")) await g.addInitScript(()=>{const o=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,a){return o.call(this,t,/webgl/.test(t)?{...a,antialias:true}:a)}});
 try{ await g.goto(`http://localhost:8123/plantilla/interactivos/${p}/?calidad=${n}`,{waitUntil:"load",timeout:60000}); await g.locator("#empezar").click({timeout:15000});
  await g.waitForFunction(n=>window.__tlahcuilo?.nivel===n||(n!=="ligera"&&window.__tlahcuilo?.nivel),n,{timeout:90000}); await g.waitForTimeout(3500);
  await g.getByText("Saltar",{exact:true}).first().click({timeout:3000}).catch(()=>{}); await g.waitForTimeout(800); await g.getByText("Por mi cuenta",{exact:true}).first().click({timeout:3000}).catch(()=>{}); await g.waitForTimeout(3000);
  const q=await g.evaluate(async()=>{const G=WebGL2RenderingContext.prototype; let k=0; const a=G.drawElements; G.drawElements=function(...x){k++;return a.apply(this,x)}; let f=0,on=true; const L=()=>{f++; if(on) requestAnimationFrame(L)}; L(); await new Promise(r=>setTimeout(r,300)); on=false; G.drawElements=a; return {llamadas6s:k,cuadros:f,nivel:__tlahcuilo.nivel}});
  await g.screenshot({path:`pc-${p}-${n}-${v}.png`}); console.log(p,v,n,JSON.stringify(q),"parches",toc,er.join("|"));
 }catch(e){console.log(p,v,n,"FALLA",String(e).slice(0,140))} await c.close();
}
await b.close();
