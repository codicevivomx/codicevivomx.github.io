import { chromium } from "/opt/npm-tools/node_modules/playwright/index.mjs";
const b=await chromium.launch({executablePath:"/usr/bin/google-chrome",args:["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--no-sandbox"]});
for(const [p,n] of [["balanza","alta"],["microscopio-demo","ligera"],["mechero","ligera"],["separacion","ligera"],["termometro","ligera"],["ph","ligera"],["prensa-jeringas","ligera"],["dinamometro-molde","ligera"],["estereoscopio","ligera"]]){
 const c=await b.newContext({viewport:{width:433,height:900},deviceScaleFactor:1}); const g=await c.newPage(); const av=[]; g.on("console",m=>{if(m.type()=="warning"&&/npr|tinta|tlahcuilo/.test(m.text()))av.push(m.text().slice(0,140))});
 try{ await g.goto(`http://localhost:8123/plantilla/interactivos/${p}/?calidad=${n}`,{waitUntil:"load"}); await g.locator("#empezar").click({timeout:6000}).catch(()=>{});
 await g.waitForFunction(n=>window.__tlahcuilo?.nivel===n,n,{timeout:60000}); await g.waitForTimeout(3000); await g.getByText("Saltar",{exact:true}).first().click({timeout:2500}).catch(()=>{}); await g.waitForTimeout(12000);
 const q=await g.evaluate(async()=>{const T=__tlahcuilo; let k=0; const G=WebGL2RenderingContext.prototype,a=G.drawElements; G.drawElements=function(...x){k++;return a.apply(this,x)}; const d0=__calidad.dibujados; await new Promise(r=>setTimeout(r,10000)); return {llamadas10s:k,dibujos10s:__calidad.dibujados-d0,nivelCal:__calidad.nivel}});
 console.log(p,n,JSON.stringify(q),av.join(" | ")); }catch(e){console.log(p,n,"FALLA",String(e).slice(0,120))} await c.close(); }
await b.close();
