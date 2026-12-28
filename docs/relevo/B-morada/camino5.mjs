import {parchar} from "./parche.mjs";import {morada,cuanto} from "./morada.mjs";
// MUESTRA de estudio (no es del repositorio): abre una célula del Dibujo con el 3D de «Entrar a la célula». Los cambios se sirven en memoria.
import { createServer } from "node:http"; import { readFile, readFileSync, writeFileSync } from "node:fs"; import { extname, join } from "node:path"; import { pathToFileURL } from "node:url";
const R=process.argv[2],SAL=process.argv[3],ID=+(process.argv[4]||907),K=R+"/plantilla/modelos/kit-instrumentos/fuentes/";
const {abrirChrome}=await import(pathToFileURL(K+"chrome-temporal.mjs")),{rutaServida}=await import(pathToFileURL(K+"ruta-servida.mjs")),V=await import(pathToFileURL(K+"comodidad/encontrar.mjs"));
const M=await V.cargarMicroscopio(),m=M.muestra("cebolla"),g=(x,y)=>[x*Math.cos(m.giro)-y*Math.sin(m.giro),x*Math.sin(m.giro)+y*Math.cos(m.giro)],c0=m.celulas[ID],P0=[c0.wx,c0.wy];
const plano=([x,y])=>{const [a,b]=g(x,y);return [-(a-P0[0]),b-P0[1]]};                   // µm de la imagen, con la y hacia arriba (como datos.js)
const borde=(c)=>{const p=c.pts,o=[];for(let i=0;i<4;i++){const a=p[i],b=p[(i+1)%4],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(4,Math.round(l/14)),k=7/l;for(let j=0;j<=n;j++){const t=k+(1-2*k)*j/n;o.push(plano([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]))}}let s=0;o.forEach((q,i)=>{const r=o[(i+1)%o.length];s+=q[0]*r[1]-r[0]*q[1]});return s<0?o.reverse():o};
const cerca=m.celulas.filter(c=>Math.hypot(c.wx-P0[0],c.wy-P0[1])<330),nuc=plano([c0.nx,c0.ny]);
const E=R+"/plantilla/interactivos/entrar-celula/";let campo=null;c0.k=1;const DM=R+"/plantilla/interactivos/microscopio-demo/";
const datos=()=>readFileSync(E+"datos.js","utf8").replace(/export const celulas = [\s\S]*?\n}\)\);/,()=>`export const celulas = ${JSON.stringify(Object.fromEntries(cerca.map(c=>[c===c0?"A":"v"+m.celulas.indexOf(c),{id:c===c0?"A":"v"+m.celulas.indexOf(c),color:cuanto(c),contorno:borde(c),...(c===c0?{nucleo:nuc,nr:c.nr}:{})}])))};`).replace(/credito: "[^"]*"/,'credito: "Dibujo · cebolla morada sin teñir"');
const una=(t,a,b)=>{if(t.split(a).length!==2)throw Error("cambió el código: "+a.slice(0,50));return t.replace(a,()=>b)};
// lo único que cambia en el 3D: el núcleo se apoya en el piso, debajo del lugar en que se ve en el dibujo
const tres=()=>{let t=readFileSync(E+"celula3d.js","utf8");t=una(t,"const R = 8, meta","const R = datos.nr || 8, meta");
 t=una(t,"const uN = iN / NU, vN = 0.42,",`let uN = iN / NU, vN = 0.42; if (datos.nucleo) { let mejor = 1e9; for (let i = 0; i < NU; i++) for (let j = 1; j < NV / 2; j++) { const k = (j * NU + i) * 3, d = Math.hypot(pegada[k] - datos.nucleo[0], pegada[k + 1] - datos.nucleo[1]); if (d < mejor) { mejor = d; uN = i / NU; vN = j / (NV - 1); } } } const`);
 return una(t,"q = centro.clone().sub(p).setZ(0).normalize();","q = datos.nucleo ? new THREE.Vector3(0, 0, 1) : centro.clone().sub(p).setZ(0).normalize();")};
const T={".html":"text/html",".js":"text/javascript",".css":"text/css",".webp":"image/webp",".json":"application/json",".woff2":"font/woff2",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg"},RAIZ=R+"/plantilla";
const srv=createServer((q,r)=>{const u=q.url.split("?")[0],da=(t,d)=>{r.writeHead(200,{"Content-Type":t,"Cache-Control":"no-store"});r.end(d)};
 if(u==="/lienzo.html")return da("text/html","<!DOCTYPE html><meta charset=utf-8>");if(u.endsWith("/entrar-celula/datos.js"))return da(T[".js"],datos());if(u.endsWith("/entrar-celula/celula3d.js"))return da(T[".js"],tres());if(u==="/interactivos/microscopio-demo/morada.js")return da(T[".js"],morada(readFileSync(DM+"celulas.js","utf8").replace(/\r/g,"")));if(u.endsWith("/microscopio-demo/demo.js")&&!u.includes("armado"))return da(T[".js"],parchar(readFileSync(DM+"demo.js","utf8").replace(/\r/g,"")));if(u.endsWith("/entrar-celula/entrar.js")&&!u.includes("armado"))return da(T[".js"],readFileSync(E+"entrar.js","utf8").replace("400× · foto real","400× · dibujo"));if(campo&&/entrar-celula\/fotos\/campo-/.test(u))return da("image/png",campo);
 const f=rutaServida(RAIZ,q.url);readFile(f,(e,d)=>{r.writeHead(e?404:200,{"Content-Type":T[extname(f)]||"application/octet-stream"});r.end(e?"":d)})}).listen(8074);
if(process.env.SECO){campo=Buffer.from("x");for(const u of ["microscopio-demo/morada.js","microscopio-demo/demo.js","entrar-celula/entrar.js","entrar-celula/datos.js","entrar-celula/celula3d.js","entrar-celula/fotos/campo-1600.webp","entrar-celula/index.html","microscopio-demo/index.html"]){const r=await fetch("http://localhost:8074/interactivos/"+u),x=await r.text();console.log(u,r.status,x.length,x.includes("400× · dibujo"),x.includes("pintarLugol"),x.includes("topeFoto"),x.includes("datos.nr"));if(u.endsWith("datos.js"))writeFileSync("t-datos.mjs",x)}process.exit()}
const ch=abrirChrome(["--headless=new","--remote-debugging-port=9474","--hide-scrollbars","about:blank"]);
const w=ms=>new Promise(r=>setTimeout(r,ms));let ws;for(let i=0;i<60&&!ws;i++){try{const p=(await(await fetch("http://127.0.0.1:9474/json")).json()).find(x=>x.type==="page");if(p)ws=new WebSocket(p.webSocketDebuggerUrl)}catch{}await w(250)}
if(ws.readyState!==1)await new Promise(r=>ws.addEventListener("open",r));let id=0;const pend=new Map();ws.addEventListener("message",e=>{const m=JSON.parse(e.data);if(pend.has(m.id)){pend.get(m.id)(m);pend.delete(m.id)}if(m.method==="Runtime.exceptionThrown")console.log("ERROR",m.params.exceptionDetails.exception?.description?.slice(0,300))});
const cdp=(method,params={})=>new Promise(r=>{const i=++id;pend.set(i,r);ws.send(JSON.stringify({id:i,method,params}))}),ev=async x=>{const r=(await cdp("Runtime.evaluate",{expression:x,returnByValue:true,awaitPromise:true})).result;if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description);return r.result.value};
try{await cdp("Runtime.enable");await cdp("Page.enable");
 await cdp("Page.navigate",{url:"http://localhost:8074/lienzo.html"});await w(500);

 const lienzo=(fov,D)=>ev("(async()=>{const C=await import(\"/interactivos/microscopio-demo/morada.js\"),m=C.muestra(\"cebolla\"),c0=m.celulas["+ID+"];c0.k=1;const c=document.createElement(\"canvas\");c.width=c.height="+D+";C.dibujarCampo(c.getContext(\"2d\"),"+D+",m,"+fov+",-c0.wx,-c0.wy,{estilo:\"dibujo\"});return c.toDataURL(\"image/png\")})()").then(u=>Buffer.from(u.split(",")[1],"base64"));
 for(const [n,fov] of [[4,4500],[10,1800],[40,450]])writeFileSync(join(SAL,"m"+n+".png"),await lienzo(fov,1200));
 campo=await lienzo(459,1600);writeFileSync(join(SAL,"campo.png"),campo);
 await cdp("Emulation.setDeviceMetricsOverride",{width:433,height:936,deviceScaleFactor:2,mobile:true});
 const d={etapa:"dentro",p:1,e:1,foco:0,V:1,modo:"",flujo:0};
 await cdp("Page.navigate",{url:"http://localhost:8074/interactivos/entrar-celula/index.html?fuente&captura=1&calidad=alta"});for(let i=0;i<80;i++){await w(150);if(await ev("!!window.__entrar?.empezar").catch(()=>0))break}
 await ev("__entrar.empezar().then(()=>true)");for(let i=0;i<60&&!(await ev("document.getElementById(\"fija\").hidden"));i++)await w(100);
 for(const [s,o] of Object.entries({campo:{etapa:"campo",p:1,e:0,foco:0},dentro:{...d,mira:{yaw:0,pitch:0,avance:.17}},seca:{...d,V:.43,modo:"seca",mira:{yaw:0,pitch:0,avance:.035}}})){
  await ev("(()=>{__entrar.poner("+JSON.stringify(o)+");__entrar.paso(0.016);__entrar.paso(0.016)})()");await w(150);
  writeFileSync(join(SAL,"e-"+s+".png"),Buffer.from((await cdp("Page.captureScreenshot",{format:"png"})).result.data,"base64"));}
 // espejo: el microscopio con el tope puesto (en memoria)
 await cdp("Emulation.setDeviceMetricsOverride",{width:360,height:800,deviceScaleFactor:2,mobile:true});
 const est=()=>ev("JSON.stringify({v:__demo.vistaEstilo(),x:Math.round(__demo.E.carroX*1e6),y:Math.round(__demo.E.carroY*1e6),t:document.getElementById(\"o-estilo-txt\").textContent,b:document.getElementById(\"o-verfoto\").hidden?null:document.getElementById(\"o-verfoto\").textContent.trim(),cred:document.getElementById(\"o-texturas\").textContent,err:(window.__errores||[]).length})");
 const cap=async n=>{const c=await ev("(()=>{const r=document.getElementById(\"campo\").getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,scale:1}})()");writeFileSync(join(SAL,"f-"+n+".png"),Buffer.from((await cdp("Page.captureScreenshot",{format:"png",clip:c})).result.data,"base64"))};
 for(const k of [0,1,2,3]){
  await cdp("Page.navigate",{url:"http://localhost:8074/interactivos/microscopio-demo/index.html?fuente&captura=ocular&k="+k+"&m=cebolla&calidad=ligera"});
  for(let i=0;i<80;i++){await w(200);if(await ev("!!window.__demo&&__demo.modo()===\"ocular\"&&document.getElementById(\"campo\").clientWidth>0").catch(()=>false))break}
  await w(1500);await ev("(()=>{const d=__demo;d.E.platina=0;d.E.micro=0;d.E.carroX=9e-4;d.E.carroY=-3e-4;d.ponerEstilo(1);d.cambio()})()");await w(700);
  const pasos=[await est()];await ev("document.getElementById(\"o-estilo\").click()");await w(2000);pasos.push(await est());await cap(k+"-entra");
  if(k){for(const [sx,sy,n] of [[-1,-1,"a"],[1,1,"b"]]){
    // de verdad, con el dedo: arrastra la imagen mucho más allá del tope
    const r=await ev("(()=>{const r=document.getElementById(\"campo\").getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()");
    for(let v=0;v<4;v++){await cdp("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x:r[0]+sx*60,y:r[1]+sy*60}]});for(let q=1;q<=6;q++){await cdp("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x:r[0]+sx*(60-20*q),y:r[1]+sy*(60-20*q)}]});await w(16)}await cdp("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});await w(60)}
    await w(1200);pasos.push(await est());await cap(k+"-tope-"+n);}
   await ev("document.getElementById(\"o-estilo\").click()");await w(500);pasos.push(await est());}
  console.log("k",k,pasos.join("\n    "));
 }
}catch(e){console.error(e);process.exitCode=1}finally{ch.kill();srv.close();await w(600);setTimeout(()=>process.exit(process.exitCode||0),300)}
