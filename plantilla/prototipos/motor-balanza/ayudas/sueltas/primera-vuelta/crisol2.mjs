import { chromium } from "/opt/npm-tools/node_modules/playwright/index.mjs";
const b=await chromium.launch({executablePath:"/usr/bin/google-chrome",args:["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--no-sandbox"]});
for(const modo of ["causa","apagado"]){ const c=await b.newContext({viewport:{width:433,height:900},deviceScaleFactor:1}); const g=await c.newPage();
 await g.route("**/balanza/balanza.js*",async r=>{const x=await r.fetch(); let t=await x.text();
  t=t.replace("const cambio = () => { sucio = true; };","const cambio = () => { sucio = true; const k=(new Error().stack.split('\\n')[2]||'').trim().slice(0,120); (window.__Q||={})[k]=(window.__Q[k]||0)+1; };");
  t=t.replace("if (TEMBLOR.pintar(escena, camara)) sucio = true;",`const __tp=TEMBLOR.pintar(escena, camara); window.__TP=(window.__TP||0)+(__tp?1:0); window.__CR=objetos.crisol_caliente&&{v:objetos.crisol_caliente.visible,c:E.crisol_c,muestra:E.muestra,pos:objetos.crisol_caliente.position.toArray(),padre:!!objetos.crisol_caliente.parent}; ${modo==="apagado"?"":"if (__tp) sucio = true;"}`);
  await r.fulfill({response:x,body:t})});
 await g.goto("http://localhost:8123/plantilla/interactivos/balanza/?calidad=alta&fuente",{waitUntil:"load"}); await g.locator("#empezar").click({timeout:15000}); await g.waitForFunction(()=>window.__tlahcuilo?.nivel==="alta",null,{timeout:60000}); await g.waitForTimeout(12000);
 console.log(modo,JSON.stringify(await g.evaluate(async()=>{const d=__calidad.dibujados,tp=window.__TP; window.__Q={}; await new Promise(r=>setTimeout(r,6000)); return {dibujos:__calidad.dibujados-d,temblor:window.__TP-tp,quien:window.__Q,crisol:window.__CR}})));
 for (const t of ["Saltar","Por mi cuenta"]) await g.getByText(t,{exact:true}).first().click({timeout:2500}).catch(()=>{}); await g.waitForTimeout(1500); await g.screenshot({path:`/home/claude/obra/crisol-${modo}.png`}); await c.close(); }
await b.close();
