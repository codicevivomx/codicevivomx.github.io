import {createServer} from "node:http";import {readFile,writeFileSync} from "node:fs";import {pathToFileURL} from "node:url";
const [R,SAL]=process.argv.slice(2),K=R+"/plantilla/modelos/kit-instrumentos/fuentes/";
const {abrirChrome}=await import(pathToFileURL(K+"chrome-temporal.mjs")),{rutaServida}=await import(pathToFileURL(K+"ruta-servida.mjs"));
const html=`<!DOCTYPE html><meta charset=utf-8><style>body{margin:0;background:#0e1420;width:3120px;height:1180px;display:flex;gap:30px;padding:30px;box-sizing:border-box;font:600 52px "Segoe UI",sans-serif;color:#fff;text-align:center}canvas{width:1000px;height:1000px;border-radius:50%;display:block;margin-bottom:14px}</style><script type=module>
try{const C=await import("/interactivos/microscopio-demo/celulas.js"),m=C.muestra("morada"),c0=m.celulas[907],ms=[];
for(const [n,f] of [[4,4500],[10,1800],[40,450]]){const d=document.createElement("div"),c=document.createElement("canvas");c.width=c.height=1000;const t=performance.now();C.dibujarCampo(c.getContext("2d"),1000,m,f,-c0.wx,-c0.wy,{estilo:"dibujo"});c.getContext("2d").getImageData(0,0,1,1);ms.push(Math.round(performance.now()-t));d.append(c,n+"×");document.body.append(d)}window.listo="ms "+ms.join(" / ")}catch(e){window.listo="ERROR "+e.stack}</script>`;
const srv=createServer((q,r)=>{if(q.url==="/t.html"){r.writeHead(200,{"Content-Type":"text/html"});return r.end(html)}const f=rutaServida(R+"/plantilla",q.url);readFile(f,(e,d)=>{r.writeHead(e?404:200,{"Content-Type":/\.m?js$/.test(f)?"text/javascript":"application/octet-stream"});r.end(e?"":d)})}).listen(8076);
const ch=abrirChrome(["--headless=new","--remote-debugging-port=9476","--hide-scrollbars","about:blank"]),w=ms=>new Promise(r=>setTimeout(r,ms));
try{let ws;for(let i=0;i<60&&!ws;i++){try{const p=(await(await fetch("http://127.0.0.1:9476/json")).json()).find(x=>x.type==="page");if(p)ws=new WebSocket(p.webSocketDebuggerUrl)}catch{}await w(200)}
if(ws.readyState!==1)await new Promise(r=>ws.addEventListener("open",r));let id=0;const pend=new Map();ws.addEventListener("message",e=>{const m=JSON.parse(e.data);pend.get(m.id)?.(m.result);pend.delete(m.id)});
const cdp=(method,params={})=>new Promise(r=>{pend.set(++id,r);ws.send(JSON.stringify({id,method,params}))});
await cdp("Page.enable");await cdp("Emulation.setDeviceMetricsOverride",{width:3120,height:1180,deviceScaleFactor:1,mobile:false});await cdp("Page.navigate",{url:"http://localhost:8076/t.html"});
let v;for(let i=0;i<100&&!v;i++){await w(150);v=(await cdp("Runtime.evaluate",{expression:"window.listo"})).result?.value}
console.log(v||"no terminó");writeFileSync(SAL,Buffer.from((await cdp("Page.captureScreenshot",{format:"png"})).data,"base64"))}finally{ch.kill();srv.close();await w(500);process.exit()}
