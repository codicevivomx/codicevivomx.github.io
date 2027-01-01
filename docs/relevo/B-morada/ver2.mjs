import {createCanvas,Path2D,DOMMatrix} from "@napi-rs/canvas";import fs from "fs";import {lab,dE} from "./mide.mjs";
const EST=process.argv[4]||"dibujo",S=process.argv[2],B=process.argv[3];
globalThis.document=Object.assign(new EventTarget(),{createElement:()=>createCanvas(16,16)});globalThis.window=globalThis;globalThis.location={search:""};globalThis.Path2D=Path2D;globalThis.DOMMatrix=DOMMatrix;globalThis.Image=class{};
const C=await import("file:///"+B+"/plantilla/interactivos/microscopio-demo/celulas.js"),m=C.muestra("morada"),c0=m.celulas[907];
const dib=(D,fov,dx,dy)=>{const c=createCanvas(D,D);C.dibujarCampo(c.getContext("2d"),D,m,fov,dx,dy,{estilo:EST});return c};
for(const [n,f] of [[4,4500],[10,1800],[40,450]]){const t=performance.now(),c=dib(1200,f,-c0.wx,-c0.wy);fs.writeFileSync(`${S}/${EST[0]}${n}.png`,c.toBuffer("image/png"));console.log(n,(performance.now()-t).toFixed(0)+" ms")}
m.burbujas=[];m.basura=[];m.pliegues=[];   // solo la célula: sin burbujas ni dobleces encima
// núcleos: la misma cuenta que con las 8 células de la foto, a la misma escala (µm por píxel)
const um=225/600.35*1300/1600,D=600,filas=[];
for(const c of m.celulas.filter(c=>Math.hypot(c.wx-c0.wx,c.wy-c0.wy)<900)){
 const P=c.pts,cg=Math.cos(m.giro),sg=Math.sin(m.giro),dentro=(u,v)=>{const X=c.nx-(u*cg+v*sg)*um,Y=c.ny-(-u*sg+v*cg)*um,f=(X-P[0][0])/(P[1][0]-P[0][0]);return f>0&&f<1&&X>Math.max(P[0][0],P[3][0])+6&&X<Math.min(P[1][0],P[2][0])-6&&Y>P[0][1]+(P[1][1]-P[0][1])*f+6&&Y<P[3][1]+(P[2][1]-P[3][1])*f-6};
 const g=m.giro,wx=c.nx*Math.cos(g)-c.ny*Math.sin(g),wy=c.nx*Math.sin(g)+c.ny*Math.cos(g),k=dib(D,D*um,-wx,-wy),p=k.getContext("2d").getImageData(0,0,D,D).data;
 const med=(a,b)=>{let s=[0,0,0],n=0,l=[];for(let j=-b;j<=b;j++)for(let i=-b;i<=b;i++){const q=Math.hypot(i,j);if(q>=a&&q<=b&&dentro(i,j)){const o=((300+j)*D+300+i)*4,v=[p[o],p[o+1],p[o+2]];v.forEach((z,h)=>s[h]+=z);l.push(lab(...v)[0]);n++}}const L=l.reduce((x,y)=>x+y)/n;return {lab:lab(...s.map(z=>z/n)),sd:Math.sqrt(l.reduce((x,y)=>x+(y-L)**2,0)/n)}};
 const d=med(0,22),a=med(42,56),o=med(24,31);filas.push([C.cuantoMorado(c),dE(d.lab,a.lab),d.lab[0]-a.lab[0],d.sd,a.sd,o.lab[0]-a.lab[0]]);}
const r=(i,f=filas)=>{const v=f.map(x=>x[i]).sort((a,b)=>a-b);return v.length?`${v[0].toFixed(1)} a ${v.at(-1).toFixed(1)} (media ${(v.reduce((a,b)=>a+b)/v.length).toFixed(1)})`:"-"};
for(const [n,f] of [["moradas",filas.filter(x=>x[0]>.3)],["claras",filas.filter(x=>x[0]<=.3)]])console.log(n,f.length,"| ΔE",r(1,f),"| dL",r(2,f),"| textura núcleo",r(3,f),"| alrededor",r(4,f),"| aro dL",r(5,f));
console.log("más de 5.5:",filas.filter(x=>x[1]>5.5).length,"de",filas.length);// color promedio de la vacuola contra el de la fórmula
const e=[];for(const c of m.celulas.filter(c=>Math.hypot(c.wx-c0.wx,c.wy-c0.wy)<700)){const k=dib(500,400,-c.wx,-c.wy).getContext("2d").getImageData(0,0,500,500).data,cg=Math.cos(m.giro),sg=Math.sin(m.giro),P=c.pts,u=.8;let s=[0,0,0],n=0,L=[];for(let j=0;j<500;j+=3)for(let i=0;i<500;i+=3){const a=-(i-250)*u+c.wx,b=-(j-250)*u+c.wy,X=a*cg+b*sg,Y=-a*sg+b*cg,f=(X-P[0][0])/(P[1][0]-P[0][0]);if(f<.06||f>.94||Y<P[0][1]+(P[1][1]-P[0][1])*f+7||Y>P[3][1]+(P[2][1]-P[3][1])*f-7||Math.hypot(X-c.nx,Y-c.ny)<c.nr*1.4)continue;const o=(j*500+i)*4;for(let h=0;h<3;h++)s[h]+=k[o+h];n++;L.push(lab(k[o],k[o+1],k[o+2])[0])}
const q=C.cuantoMorado(c),F=[238,238,243].map((v,i)=>v*Math.exp(-[.004,.0135,.003][i]*46*q));L.sort((a,b)=>a-b);e.push([dE(lab(...s.map(v=>v/n)),lab(...F)),q>.3?L[Math.floor(L.length*.95)]-L[Math.floor(L.length*.05)]:0])}
console.log("vacuola: ΔE del promedio contra la fórmula",r(0,e),"| de claro a oscuro dentro de la célula morada, L",r(1,e.filter(x=>x[1])));process.exit()
