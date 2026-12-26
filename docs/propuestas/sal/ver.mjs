// dibuja sal.js con los mismos cálculos de sus sombreadores. Fondo parejo gris azulado
import fs from "node:fs"; import { execFileSync } from "node:child_process"; import * as THREE from "three";
const S=await import("file:///C:/Users/Gato/Documents/biblioteca-C-bal/plantilla/interactivos/kit/sal.js");
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sm=(a,b,x)=>{x=lim((x-a)/(b-a));return x*x*(3-2*x)},fr=x=>x-Math.floor(x),mix=(a,b,t)=>a.map((e,i)=>e+(b[i]-e)*t),srgb=v=>v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055,lin=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4;
export function ver(nombre,{datos,cuantos,monton,malla,liso,piso=()=>0,mojada=0,mmpx,w=433,h=300,alt=30,fondo=[.62,.68,.75],vidrio=0,SS=3}){
 const W=w*SS,H=h*SS,O=new Float32Array(W*H*3),Z=new Float32Array(W*H).fill(-9);const F=fondo.map(lin);for(let i=0;i<W*H;i++)O.set(F,i*3);
 const e=alt*Math.PI/180,k=1000/mmpx*SS;const V=(x,y,z)=>[x,y*Math.cos(e)-z*Math.sin(e),y*Math.sin(e)+z*Math.cos(e)];
 const sol=new THREE.Vector3(...(globalThis.SOLM||[-.5,.78,.55])).normalize();
 const mk=new Float32Array(fr(0)+cuantos);const sv=V(sol.x,sol.y,sol.z);
 const tri=(A,B,C,col,write)=>{const p=[A,B,C].map(q=>{const v=V(...q.p);return[W/2+v[0]*k,H*.6-v[1]*k,v[2]]});const ar=(p[1][0]-p[0][0])*(p[2][1]-p[0][1])-(p[2][0]-p[0][0])*(p[1][1]-p[0][1]);if(!(ar<0))return;
  const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);for(let y=Math.max(0,Math.floor(Math.min(...ys)));y<=Math.min(H-1,Math.ceil(Math.max(...ys)));y++)for(let x=Math.max(0,Math.floor(Math.min(...xs)));x<=Math.min(W-1,Math.ceil(Math.max(...xs)));x++){const X=x+.5,Y=y+.5,l1=((X-p[0][0])*(p[2][1]-p[0][1])-(p[2][0]-p[0][0])*(Y-p[0][1]))/ar,l2=((p[1][0]-p[0][0])*(Y-p[0][1])-(X-p[0][0])*(p[1][1]-p[0][1]))/ar,l0=1-l1-l2;if(l0<0||l1<0||l2<0)continue;const z=l0*p[0][2]+l1*p[1][2]+l2*p[2][2],i=y*W+x;if(z<Z[i]-1e-7)continue;const c=col(l0,l1,l2);if(c[3]<.01)continue;Z[i]=z;for(let d=0;d<3;d++)O[i*3+d]=O[i*3+d]*(1-c[3])+c[d]*c[3]}};
 const I=(A,B,C,q,a,b,c)=>A[q]*a+B[q]*b+C[q]*c;
 const luz=(n,a,b)=>sm(a,b,(n[0]*sv[0]+n[1]*sv[1]+n[2]*sv[2])*.5+.5);
 if(monton||malla){let P=new Float32Array(S.VERTICES*3),T=new Float32Array(S.VERTICES*2);if(malla){P=malla.attributes.position.array;T=malla.attributes.tono.array}else S.llenarBulto(monton,piso,P,T);const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(P,3));const caras=liso?[...malla.index.array]:S.carasDelBulto();g.setIndex(caras);g.computeVertexNormals();const N=g.attributes.normal.array,ix=caras;
  const vt=i=>{const nn=V(N[i*3],N[i*3+1],N[i*3+2]),s=luz(nn,.3,.95),t=T[i*2+1];let c=mix([.40,.47,.60],[.80,.84,.90],s);c=mix(c,c.map((q,d)=>q*[.72,.79,.86][d]),mojada);c=mix(c,[.05,.075,.13],t);return{p:[P[i*3],P[i*3+1],P[i*3+2]],c:[...c,T[i*2]*(1+(1-mojada*.7-1)*t)],s:1-t}};
  const vs=Array.from({length:P.length/3},(_,i)=>vt(i));const hh=(a,b)=>[fr(Math.sin(a*41.3+b*289.1)*43758.5),fr(Math.sin(a*269.5+b*83.3)*43758.5)],q0=S.SAL.lado*.85,lejos=liso?0:sm(2,.7,mmpx/1000/2/q0);
  for(let q=0;q<ix.length;q+=3){const[A,B,C]=[vs[ix[q]],vs[ix[q+1]],vs[ix[q+2]]];tri(A,B,C,(a,b,c)=>{const x=I(A.p,B.p,C.p,0,a,b,c)/q0,z=I(A.p,B.p,C.p,2,a,b,c)/q0,sal=A.s*a+B.s*b+C.s*c;let al=I(A.c,B.c,C.c,3,a,b,c),f=1;
   if(sal>.01){let d1=9,d2=9,su;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const X=Math.floor(x)+i,Y=Math.floor(z)+j,o=hh(X,Y),r=[Math.abs(x-X-o[0]),Math.abs(z-Y-o[1])],d=Math.max(...r)+.35*Math.min(...r);if(d<d1){d2=d1;d1=d;su=[X,Y]}else if(d<d2)d2=d}
    const g=hh(su[0]+17,su[1]+17);f=1+sal*lejos*((g[0]-.5)*.36-.24*sm(.16,0,d2-d1));if(sal>.5)al+=(sm(0,.08,al-.12-.76*g[1])-al)*lejos}
   return[...[0,1,2].map(d=>I(A.c,B.c,C.c,d,a,b,c)*f),al]})}}
 let s0=99;const azar=()=>{s0=(s0+0x6d2b79f5)|0;let t=Math.imul(s0^(s0>>>15),1|s0);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296};
 const cubo=new THREE.BoxGeometry(1,1,1),cp=cubo.attributes.position.array,cn=cubo.attributes.normal.array,ci=[...cubo.index.array],pl=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),pp=pl.attributes.position.array,pi=[...pl.index.array];
 for(let i=0;i<cuantos;i++){const tu=azar(),[gx,gy,gz,gl]=datos.subarray(i*4,i*4+4);if(gl<=0)continue;const a=tu*6.283,t=(fr(tu*7.31)-.5)*.9,h=fr(tu*13.7);
  // mat2(cos,-sin,sin,cos) en GLSL va por columnas
  const R=(q,x,y)=>[Math.cos(q)*x+Math.sin(q)*y,-Math.sin(q)*x+Math.cos(q)*y];
  const pv=[];for(let j=0;j<4;j++){const x=pp[j*3],z=pp[j*3+2];pv.push({p:[gx+(x*2.3+.42)*gl,gy-.44*gl,gz+(z*2.3-.46)*gl],q:[x,z]})}
  for(let q=0;q<6;q+=3){const[A,B,C]=[pv[pi[q]],pv[pi[q+1]],pv[pi[q+2]]];tri(A,B,C,(a,b,c)=>{const l=Math.hypot(I(A.q,B.q,C.q,0,a,b,c),I(A.q,B.q,C.q,1,a,b,c));return[.05,.075,.13,(1-mojada)*.5*sm(.5,.12,l)]})}
  const cv=[];for(let j=0;j<24;j++){let[x,y,z]=[cp[j*3],cp[j*3+1]*(.72+.4*h),cp[j*3+2]*(.8+.35*fr(h*5))],[nx,ny,nz]=[cn[j*3],cn[j*3+1],cn[j*3+2]];[x,y]=R(t,x,y);[nx,ny]=R(t,nx,ny);[x,z]=R(a,x,z);[nx,nz]=R(a,nx,nz);let c=mix([.36,.43,.56],[.93,.95,.98],luz(V(nx,ny,nz),.25,.92)).map(q=>q*(.9+.1*h));c=mix(c,c.map((q,d)=>q*[.72,.79,.86][d]),mojada);cv.push({p:[gx+x*gl,gy+y*gl,gz+z*gl],c})}
  for(let q=0;q<36;q+=3){const A=cv[ci[q]];tri(A,cv[ci[q+1]],cv[ci[q+2]],()=>[...A.c,1])}}
 const b=Buffer.alloc(w*h*4*3);const E=2,w2=w*E,h2=h*E;const out=Buffer.alloc(w2*h2*3);const st=SS/E;
 for(let y=0;y<h2;y++)for(let x=0;x<w2;x++)for(let d=0;d<3;d++){let s=0,n=0;for(let yy=Math.floor(y*st);yy<(y+1)*st;yy++)for(let xx=Math.floor(x*st);xx<(x+1)*st;xx++){s+=O[(yy*W+xx)*3+d];n++}out[(y*w2+x)*3+d]=Math.round(255*lim(srgb(s/n)))}
 fs.writeFileSync("t.rgb",out);execFileSync("ffmpeg",["-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",`${w2}x${h2}`,"-i","t.rgb",nombre+".png"]);
}
if(process.argv[2]==="1"){
 const m=S.granosDeMonton({gramos:25}),r=S.granosRegados({gramos:25,radio:.05});
 ver("cerca",{...m,mmpx:.25,SS:4});ver("lejos",{...m,mmpx:1.0,w:200,h:120,SS:6});ver("reg",{...r,mmpx:.28,SS:4});ver("reglejos",{...r,mmpx:1.0,w:200,h:120,SS:6});
 const a=S.granosDeMonton({gramos:25,nivel:"deluxe"});ver("deluxe",{...a,mmpx:.25,SS:4});
 execFileSync("ffmpeg",["-v","error","-y","-i","cerca.png","-i","deluxe.png","-i","reg.png","-i","lejos.png","-i","reglejos.png","-filter_complex","[3]pad=433:300:0:0:gray[l];[4]pad=433:300:0:0:gray[m];[l][m]hstack[n];[n]scale=866:600[n2];[0][1]hstack[a];[2][n2]hstack[b];[a][b]vstack","hoja.png"]);
}
