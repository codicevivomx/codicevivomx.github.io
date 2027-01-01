// microscopio de verdad (?fuente) con la morada, y la misma célula abierta con el 3D de «Entrar a la célula». Lo de la célula abierta se sirve en memoria: no es del sitio.
import {createServer} from "node:http";import {readFile,readFileSync,writeFileSync} from "node:fs";import {extname} from "node:path";import {pathToFileURL} from "node:url";
const [R,SAL]=process.argv.slice(2),ID=+(process.env.ID||907),K=R+"/plantilla/modelos/kit-instrumentos/fuentes/";
const {abrirChrome}=await import(pathToFileURL(K+"chrome-temporal.mjs")),{rutaServida}=await import(pathToFileURL(K+"ruta-servida.mjs")),V=await import(pathToFileURL(K+"comodidad/encontrar.mjs"));
await V.cargarMicroscopio();const C=await import(pathToFileURL(R+"/plantilla/interactivos/microscopio-demo/celulas.js")),m=C.muestra("morada"),c0=m.celulas[ID],E=R+"/plantilla/interactivos/entrar-celula/";
const g=(x,y)=>[x*Math.cos(m.giro)-y*Math.sin(m.giro),x*Math.sin(m.giro)+y*Math.cos(m.giro)],plano=([x,y])=>{const [a,b]=g(x,y);return [-(a-c0.wx),b-c0.wy]};
const borde=c=>{const p=c.pts,o=[];for(let i=0;i<4;i++){const a=p[i],b=p[(i+1)%4],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(4,Math.round(l/14)),k=7/l;for(let j=0;j<=n;j++){const t=k+(1-2*k)*j/n;o.push(plano([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]))}}let s=0;o.forEach((q,i)=>{const r=o[(i+1)%o.length];s+=q[0]*r[1]-r[0]*q[1]});return s<0?o.reverse():o};
const cerca=m.celulas.filter(c=>Math.hypot(c.wx-c0.wx,c.wy-c0.wy)<330),una=(t,a,b)=>{if(t.split(a).length!==2)throw Error("cambió el código: "+a.slice(0,50));return t.replace(a,()=>b)};
const datos=()=>readFileSync(E+"datos.js","utf8").replace(/export const celulas = [\s\S]*?\n}\)\);/,()=>`export const celulas = ${JSON.stringify(Object.fromEntries(cerca.map(c=>{const id=c===c0?"A":"v"+m.celulas.indexOf(c);return [id,{id,color:C.cuantoMorado(c),contorno:borde(c),...(c===c0?{nucleo:plano([c.nx,c.ny]),nr:c.nr}:{})}]})))};`).replace(/credito: "[^"]*"/,'credito: "Dibujo · cebolla morada"');
const tres=()=>{let t=readFileSync(E+"celula3d.js","utf8").replace(/\r/g,"");t=una(t,"const R = 8, meta","const R = datos.nr || 8, meta");
 t=una(t,"const uN = iN / NU, vN = 0.42,",`let uN = iN / NU, vN = 0.42; if (datos.nucleo) { let mejor = 1e9; for (let i = 0; i < NU; i++) for (let j = 1; j < NV / 2; j++) { const k = (j * NU + i) * 3, d = Math.hypot(pegada[k] - datos.nucleo[0], pegada[k + 1] - datos.nucleo[1]); if (d < mejor) { mejor = d; uN = i / NU; vN = j / (NV - 1); } } } const`);
 return una(t,"q = centro.clone().sub(p).setZ(0).normalize();","q = datos.nucleo ? new THREE.Vector3(0, 0, 1) : centro.clone().sub(p).setZ(0).normalize();")};
const TT={".html":"text/html",".js":"text/javascript",".css":"text/css",".webp":"image/webp",".json":"application/json",".woff2":"font/woff2",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg"};
const D3=tres(),DA=datos();if(process.env.SECO){console.log("seco: bien",cerca.length,"células; color de la que se abre",C.cuantoMorado(c0).toFixed(2));process.exit()}
const srv=createServer((q,r)=>{const u=q.url.split("?")[0],da=(t,d)=>{r.writeHead(200,{"Content-Type":t,"Cache-Control":"no-store"});r.end(d)};
 if(u.endsWith("/entrar-celula/datos.js"))return da(TT[".js"],DA);if(u.endsWith("/entrar-celula/celula3d.js"))return da(TT[".js"],D3);
 const f=rutaServida(R+"/plantilla",q.url);readFile(f,(e,d)=>{r.writeHead(e?404:200,{"Content-Type":TT[extname(f)]||"application/octet-stream"});r.end(e?"":d)})}).listen(8077);
const ch=abrirChrome(["--headless=new","--remote-debugging-port=9477","--hide-scrollbars","about:blank"]),w=ms=>new Promise(r=>setTimeout(r,ms));
try{let ws;for(let i=0;i<60&&!ws;i++){try{const p=(await(await fetch("http://127.0.0.1:9477/json")).json()).find(x=>x.type==="page");if(p)ws=new WebSocket(p.webSocketDebuggerUrl)}catch{}await w(200)}
if(ws.readyState!==1)await new Promise(r=>ws.addEventListener("open",r));let id=0;const pend=new Map();ws.addEventListener("message",e=>{const d=JSON.parse(e.data);pend.get(d.id)?.(d);pend.delete(d.id);if(d.method==="Runtime.exceptionThrown")console.log("ERROR",d.params.exceptionDetails.exception?.description?.slice(0,300))});
const cdp=(method,params={})=>new Promise(r=>{pend.set(++id,r);ws.send(JSON.stringify({id,method,params}))}),ev=async x=>{const r=(await cdp("Runtime.evaluate",{expression:x,returnByValue:true,awaitPromise:true})).result;if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description);return r.result.value};
const shot=async n=>writeFileSync(`${SAL}/${n}.png`,Buffer.from((await cdp("Page.captureScreenshot",{format:"png"})).result.data,"base64"));
await cdp("Runtime.enable");await cdp("Page.enable");const B="http://localhost:8077/interactivos/";
await cdp("Emulation.setDeviceMetricsOverride",{width:433,height:936,deviceScaleFactor:3,mobile:true});
for(const k of [0,1,2]){await cdp("Page.navigate",{url:`${B}microscopio-demo/index.html?fuente&captura=ocular&k=${k}&m=morada&calidad=alta`});
 for(let i=0;i<100;i++){await w(150);if(await ev('!!window.__demo&&__demo.modo()==="ocular"&&document.getElementById("campo").clientWidth>0&&!!__demo.laminilla()').catch(()=>false))break}
 await w(900);
 for(const [v,n] of [[0,"d"],[1,"r"]]){await ev(`(()=>{const d=__demo;d.E.intensidad=.85;d.E.platina=0;d.E.micro=0;d.E.carroX=${-c0.wx}*1e-6;d.E.carroY=${-c0.wy}*1e-6;d.ponerEstilo(${v});d.cambio()})()`);
  await w(1500);const u=await ev('document.getElementById("campo").toDataURL("image/png")');writeFileSync(`${SAL}/c${n}${[4,10,40][k]}.png`,Buffer.from(u.split(",")[1],"base64"));if(k===2)await shot("p433-"+n)}
 await ev('document.getElementById("o-senalar").click()').catch(()=>{});await w(500);if(k===2)await shot("p433-senalar");for(const z of k===2?[0,2]:[0]){await ev(`(()=>{const f=__demo.estadoFoco();__demo.E.micro=-(${z})*f.tol-__demo.E.platina;__demo.cambio()})()`);await w(400);console.log("señales "+[4,10,40][k]+"× plano "+z,await ev("JSON.stringify(__demo.senales())"));if(z)await shot("p433-arriba")}
 console.log(k,await ev('JSON.stringify({vista:__demo.vistaEstilo(),D:document.getElementById("campo").width,cajon:[...document.querySelectorAll("#cajon [data-muestra]")].map(b=>b.dataset.muestra).join(),err:(window.__errores||[]).length})'))}
await cdp("Page.navigate",{url:B+"entrar-celula/index.html?fuente&captura=1&calidad=alta"});for(let i=0;i<80;i++){await w(150);if(await ev("!!window.__entrar?.empezar").catch(()=>0))break}
await ev("__entrar.empezar().then(()=>true)");for(let i=0;i<60&&!(await ev('document.getElementById("fija").hidden'));i++)await w(100);
await ev('(()=>{__entrar.poner({etapa:"dentro",p:1,e:1,foco:0,V:1,modo:"",flujo:0,mira:{yaw:0,pitch:0,avance:.17}});__entrar.paso(0.016);__entrar.paso(0.016)})()');await w(200);await shot("abierta");console.log("abierta bien");
}catch(e){console.error(e);process.exitCode=1}finally{ch.kill();srv.close();await w(500);process.exit(process.exitCode||0)}
