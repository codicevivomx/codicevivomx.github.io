// captura-cdp.mjs — Captura de ver.html con Chrome sin ventana controlado por CDP (tiempo real). La usa captura.sh
// para las vistas héroe: con --screenshot (tiempo virtual) la carga de texturas WebP dentro del .glb no termina.
//     node captura-cdp.mjs <url completa de ver.html con ?captura…> <salida.png>
// Espera a que la página quite el aviso «Cargando…» y 3 s más. Sin dependencias (Node ≥ 22 trae WebSocket).
import { spawn } from "node:child_process"; import { mkdtempSync, writeFileSync } from "node:fs"; import { tmpdir } from "node:os"; import { join } from "node:path";
const [url, salida] = process.argv.slice(2);
const _t = setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 90000);
const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new","--remote-debugging-port=9336",`--user-data-dir=${mkdtempSync(join(tmpdir(),"cdp-"))}`,"--hide-scrollbars","--window-size=1600,1000","about:blank"],{stdio:"ignore"});
const w = (ms) => new Promise(r=>setTimeout(r,ms)); let ws;
for (let i=0;i<40&&!ws;i++){ try{const l=await (await fetch("http://127.0.0.1:9336/json")).json(); const p=l.find(x=>x.type==="page"); if(p) ws=new WebSocket(p.webSocketDebuggerUrl);}catch(e){} await w(250); }
if (ws.readyState !== 1) await new Promise(r=>ws.addEventListener("open",r));
let id=0; const pend=new Map(); const errs=[];
ws.addEventListener("message",e=>{const m=JSON.parse(e.data); if(m.id&&pend.has(m.id)){pend.get(m.id)(m);pend.delete(m.id);} if(m.method==="Runtime.exceptionThrown") errs.push(m.params.exceptionDetails.exception?.description); if(m.method==="Runtime.consoleAPICalled") errs.push(m.params.type+": "+m.params.args.map(a=>a.value??a.description).join(" "));});
const cdp=(method,params={})=>new Promise(r=>{const i=++id;pend.set(i,r);ws.send(JSON.stringify({id:i,method,params}));});
await cdp("Runtime.enable"); await cdp("Page.enable");
await cdp("Emulation.setDeviceMetricsOverride",{width:1600,height:1000,deviceScaleFactor:1,mobile:false});
await cdp("Page.navigate",{url});
for (let i=0;i<120;i++){ const r=await cdp("Runtime.evaluate",{expression:"!document.getElementById('aviso')",returnByValue:true}); if(r.result.result.value) break; await w(500); }
await w(3000);
const r = await cdp("Page.captureScreenshot",{format:"png"}); writeFileSync(salida, Buffer.from(r.result.data,"base64"));
if (errs.length) console.log("consola:", errs.join(" | ")); ws.close(); ch.kill(); process.exit(0);
