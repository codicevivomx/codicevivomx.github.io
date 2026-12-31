import {nav,ctx,abre} from "./lib.mjs"; import fs from "fs"; const b=await nav(); const O="/home/claude/obra/p/";
const foto=async(g,n)=>{const d=await g.evaluate(()=>{const T=__tlahcuilo; const cv=[...document.querySelectorAll("canvas")].map(c=>[c,c.width*c.height]).sort((a,b)=>b[1]-a[1])[0][0]; return null}); await g.screenshot({path:O+n+".png"});};
const mide=(g)=>g.evaluate(async()=>{const T=__tlahcuilo; const P=WebGL2RenderingContext.prototype; let gl=null; const o=P.drawElements; P.drawElements=function(...a){gl=this;return o.apply(this,a)}; T.dibujar(); P.drawElements=o; const px=new Uint8Array(4),h=[]; for(let i=0;i<45;i++){const t=performance.now(); T.dibujar(); gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.readPixels(5,5,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px); h.push(performance.now()-t);} h.sort((a,b)=>a-b); return +h[22].toFixed(1)});
const casos=[ // pieza, nivel, [nombre, sin, puerto]
 ["balanza","ligera",[["original","todos",8123],["todos","todos"],["aa","2,3,4,5,6,7"],["piso","2b,3,4,5,6,7"],["pisoaa","3,4,5,6,7"],["vela","3,4,5"]]],
 ["microscopio-demo","ligera",[["original","todos",8123],["todos","todos"],["pisoaa","3,4,5,6,7"],["vela","3,4,5"]]],
 ["microscopio-demo","deluxe",[["original","todos",8123],["todos","todos"],["pulso","1,2,2b,3,4,5,6"],["vela","1,2,2b,3,4,5,7"],["limpia","1,2,2b,3,5,6,7"],["todo","5"]]],
 ["balanza","deluxe",[["original","todos",8123],["todos","todos"],["limpia","1,2,2b,3,5,6,7"],["todo","5"]]],
 ["balanza","alta",[["todos","todos"],["piso","2b,3,4,5,6,7"],["vela","2,2b,3,4,5,7"]]],
];
const T={};
for(let v=0;v<2;v++) for(const [p,n,l] of casos) for(const [nom,sin,port] of (v?[...l].reverse():l)){ const c=await ctx(b,{pant:"pc"}); const g=await abre(c,p,{q:`&sin=${sin}`+(n==="ligera"?"&calidad=ligera":""),nivel:n==="ligera"?null:n,port:port||8124}); await g.evaluate(()=>{__calidad.fija=true}); const k=`${p} ${n} ${nom}`; if(!v) await foto(g,`${p}-${n}-${nom}`); (T[k]||=[]).push(await mide(g)); if(g.err.length&&!v) console.log(k,"AVISOS",g.err.slice(0,2).join(" | ")); await c.close(); }
for(const k in T) console.log(k.padEnd(40),T[k].join(" / "),"ms"); await b.close();
