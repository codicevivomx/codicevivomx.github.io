globalThis.document=new EventTarget();globalThis.window=globalThis;globalThis.location={search:""};globalThis.Path2D=class{moveTo(){}lineTo(){}arc(){}quadraticCurveTo(){}};
const ctx=()=>new Proxy({},{get:()=>()=>({addColorStop(){}}),set:()=>true});document.createElement=()=>({width:0,height:0,getContext:ctx});
const fs=await import("fs");fs.writeFileSync("wt-cel/plantilla/interactivos/microscopio-demo/_t.js",fs.readFileSync("t-morada.mjs"));
try{const C=await import("./wt-cel/plantilla/interactivos/microscopio-demo/_t.js"),m=C.muestra("cebolla"),c=m.celulas[907];c.k=1;for(const f of [4500,1800,450])C.dibujarCampo(ctx(),1200,m,f,-c.wx,-c.wy,{estilo:"dibujo"});console.log("dibujo corre")}finally{fs.unlinkSync("wt-cel/plantilla/interactivos/microscopio-demo/_t.js")}
