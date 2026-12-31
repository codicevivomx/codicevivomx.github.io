import { chromium } from "/opt/npm-tools/node_modules/playwright/index.mjs"; import fs from "fs";
const b=await chromium.launch({executablePath:"/usr/bin/google-chrome",args:["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--no-sandbox"]});
const nivel=process.argv[2]||"deluxe", c=await b.newContext({viewport:{width:433,height:872},deviceScaleFactor:2});
await c.addInitScript(()=>{const t=setInterval(()=>{if(window.__calidad){__calidad.fija=true;clearInterval(t)}},5)});
const g=await c.newPage(); g.on("pageerror",e=>console.log("ERR",String(e).slice(0,300)));
await g.route("**/balanza/balanza.js*",async r=>{const x=await r.fetch(); let t=await x.text(); t=t.replace("window.__balanza = {","window.__piezas = { objetos, escena, camara, renderer, SOL, uSolVista, get T() { return TLA; }, THREE };\nwindow.__balanza = {"); await r.fulfill({response:x,body:t})});
await g.goto(`http://localhost:8126/plantilla/interactivos/balanza/?fuente&calidad=ligera`,{waitUntil:"load"}); await g.locator("#empezar").click({timeout:20000}); await g.waitForFunction(()=>window.__tlahcuilo?.nivel,null,{timeout:60000});
await g.evaluate(async n=>{__calidad.fija=true; if(n!=="ligera") await __tlahcuilo.elegir(n)},nivel); await g.waitForFunction(n=>__tlahcuilo.nivel===n&&!__tlahcuilo.cambiando,nivel,{timeout:60000}); await g.waitForTimeout(2000);
for(const t of ["Saltar","Por mi cuenta"]) {await g.getByText(t,{exact:true}).first().click({timeout:2500}).catch(()=>{}); await g.waitForTimeout(500);} await g.waitForTimeout(3000); await g.screenshot({path:`/tmp/o/a1-${nivel}.png`});
// de cerca: la misma cámara que usa la prueba nueva
const V=JSON.parse(fs.readFileSync("/tmp/o/vistas.json"));
for(const [nom,v] of Object.entries(V)){ const u=await g.evaluate(({mira,desde,fov,w,h,id})=>{const {objetos,escena,SOL,uSolVista,T,THREE,renderer:r}=__piezas; const p=id?objetos[id].position.clone().add(new THREE.Vector3(...mira)):new THREE.Vector3(...mira), cam=new THREE.PerspectiveCamera(fov,w/h,.01,8); cam.position.copy(p).add(new THREE.Vector3(...desde)); cam.lookAt(p); cam.updateMatrixWorld(); const s=new THREE.Vector2(); r.getSize(s); const pr=r.getPixelRatio(); r.setPixelRatio(1); r.setSize(w,h,false); uSolVista.value.copy(SOL).transformDirection(cam.matrixWorldInverse); T.dibujar(escena,cam); const d=r.domElement.toDataURL("image/png"); r.setPixelRatio(pr); r.setSize(s.x,s.y,false); return d},v); fs.writeFileSync(`/tmp/o/a-${nom}.png`,Buffer.from(u.split(",")[1],"base64")); }
const inf=await g.evaluate(()=>{let t=0,n=0;__piezas.escena.traverse(o=>{if(o.isMesh&&o.visible&&o.material.visible!==false){const G=o.geometry;t+=(G.index?G.index.count:G.attributes.position.count)/3*(o.count||1);n++}});return [Math.round(t),n]}); console.log("escena hoy tri",inf);
await g.evaluate(()=>{__balanza.ponerMuestra("moneda_10");}).catch(e=>console.log(String(e).slice(0,200))); await g.waitForTimeout(800);
console.log(await g.evaluate(()=>JSON.stringify(__balanza.E).slice(0,500)));
await g.evaluate(()=>{for(const [a,v] of [["mover_100",10],["mover_10",.3]]) try{__balanza.moverPesa(a,v)}catch(e){console.log(e)}}); await g.waitForTimeout(3000); await g.screenshot({path:`/tmp/o/a2-${nivel}.png`});
await g.evaluate(()=>__balanza.abrirOcular()); await g.waitForTimeout(3000); await g.screenshot({path:`/tmp/o/a3-${nivel}.png`}); await b.close();
