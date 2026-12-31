import { chromium } from "/opt/npm-tools/node_modules/playwright/index.mjs"; import fs from "fs";
const [piezas,niveles,pant]=process.argv.slice(2); const P={cel:{width:433,height:900,d:2},pc:{width:1366,height:768,d:1}}[pant||"cel"];
const b=await chromium.launch({executablePath:"/usr/bin/google-chrome",args:["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--no-sandbox"]});
for(const p of piezas.split(",")) for(const n of niveles.split(",")){
 const c=await b.newContext({viewport:{width:P.width,height:P.height},deviceScaleFactor:P.d}); const g=await c.newPage(); const err=[]; g.on("pageerror",e=>err.push(String(e).slice(0,160))); g.on("console",m=>{if(["error","warning"].includes(m.type())) err.push(m.type()+": "+m.text().slice(0,160))});
 await g.addInitScript(()=>{
  const S=window.__G={ll:0,tri:0,prog:0,disc:0,bufs:0,rb:0,tx:0,ctx:0,max:{ll:0,tri:0},borr:0};
  const W=WebGL2RenderingContext.prototype, w=(k,f)=>{const o=W[k];W[k]=function(...a){f.call(this,a);return o.apply(this,a)}};
  w("drawElements",function(a){S.ll++;S.tri+=a[0]==4?a[1]/3:0}); w("drawArrays",function(a){S.ll++;S.tri+=a[0]==4?a[2]/3:0}); w("drawElementsInstanced",function(a){S.ll++;S.tri+=a[1]/3*a[4]});
  w("shaderSource",function(a){if(/void main/.test(a[1])&&/gl_FragColor|pc_fragColor/.test(a[1])){S.prog++; const cuerpo=a[1]; if(/^\s*(?!\/\/).*discard;/m.test(cuerpo)) S.disc++;}});
  w("bufferData",function(a){S.bufs+=typeof a[1]=="number"?a[1]:a[1]?.byteLength||0});
  const by={35907:4,36012:4,35898:4,33189:2,33190:4,32856:4,35056:4,36013:8};
  w("renderbufferStorageMultisample",function(a){S.rb+=a[1]*(by[a[2]]||4)*a[3]*a[4]}); w("renderbufferStorage",function(a){S.rb+=(by[a[1]]||4)*a[2]*a[3]});
  w("texStorage2D",function(a){S.tx+=a[3]*a[4]*4*(a[1]>1?1.33:1)}); w("texImage2D",function(a){if(a.length>=9)S.tx+=a[3]*a[4]*4; else {const im=a[5];S.tx+=(im?.width||0)*(im?.height||0)*4}});
 });
 const t0=Date.now(); let r={};
 try{ await g.goto(`http://localhost:8123/plantilla/interactivos/${p}/?calidad=${n}`,{waitUntil:"load",timeout:60000});
  await g.locator("#empezar").click({timeout:20000}).catch(()=>err.push("sin #empezar"));
  await g.waitForFunction(q=>{const T=window.__tlahcuilo;return T&&T.nivel&&(q==="media"?T.nivel==="alta":T.nivel===q)&&!T.cambiando},n,{timeout:120000}).catch(()=>err.push("no llegó al nivel"));
  await g.waitForTimeout(2500);
  r=await g.evaluate(async()=>{const T=window.__tlahcuilo,S=window.__G; const cn=[...document.querySelectorAll("canvas")].map(c=>[c.width,c.height]); let o={nivel:T?.nivel,lienzos:cn.filter(x=>x[0]>50).slice(0,4)}; if(T){S.ll=S.tri=0; T.dibujar(); o.ll=S.ll;o.tri=Math.round(S.tri); o.vivos=Object.keys(T.vestidos);} S.ll=0; await new Promise(k=>setTimeout(k,3000)); o.llQuieta3s=S.ll; o.prog=S.prog;o.disc=S.disc;o.bufMB=+(S.bufs/1e6).toFixed(1);o.rbMB=+(S.rb/1e6).toFixed(1);o.txMB=+(S.tx/1e6).toFixed(1); return o});
  await g.screenshot({path:`/home/claude/obra/${p}-${n}-${pant||"cel"}.png`});
 }catch(e){err.push(String(e).slice(0,200))}
 console.log(p,n,pant||"cel",JSON.stringify(r),((Date.now()-t0)/1000).toFixed(0)+"s",err.slice(0,3).join(" | ")); await c.close();
}
await b.close();
