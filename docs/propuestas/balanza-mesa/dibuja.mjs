// uso: node --import ./gancho.mjs dibuja.mjs cel|pc
import fs from "node:fs"; import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js"; import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
const I="file:///C:/Users/Gato/Documents/biblioteca-C-bal/plantilla/interactivos/";
const { FORMAS }=await import(I+"balanza/muestras.js");
const cual=process.argv[2], SS=2, [w0,h0]=cual==="cel"?[866,1744]:[1920,1080], W=w0*SS, H=h0*SS;
const lin=(v)=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4, srgb=(v)=>v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055, lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), sm=(a,b,x)=>{x=lim((x-a)/(b-a));return x*x*(3-2*x)};
const LIN=Float32Array.from({length:256},(_,i)=>lin(i/255));
// ---- escena
const esc=new THREE.Scene(), g=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(fs.readFileSync("C:/Users/Gato/Documents/biblioteca-C-bal/plantilla/interactivos/balanza/balanza-alta.glb").buffer.slice(0),"");
esc.add(g.scene);
const pon=(id,x,z)=>{const o=FORMAS[id].hacer();o.position.set(x,0,z);esc.add(o);o.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(o);o.position.y=-b.min.y+.0002;return o};
if(cual==="cel"){pon("vidrio_reloj",-.105,.135);pon("moneda_10",-.02,.15);pon("moneda_1",.022,.162);}else{pon("vidrio_reloj",-.17,.12);pon("moneda_10",-.075,.14);pon("moneda_1",-.035,.152);}
const j=g.scene.getObjectByName("balanza_jinete_100g");if(j)j.position.x+=.018;
esc.updateMatrixWorld(true);
// ---- cámara
const cam=new THREE.PerspectiveCamera(cual==="cel"?34:24,W/H,.01,20), dir=new THREE.Vector3(.2,.36,1).normalize();
const mira=cual==="cel"?new THREE.Vector3(.012,.075,.03):new THREE.Vector3(.03,.075,.02), dist=cual==="cel"?1.62:.98;
cam.position.copy(mira).addScaledVector(dir,dist);cam.lookAt(mira);
if(cual==="cel")cam.setViewOffset(W,H,0,-H*.045,W,H);
cam.updateMatrixWorld(true);cam.updateProjectionMatrix();
const VP=new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
// ---- mallas
const T=[];let nid=1;const v=new THREE.Vector3(),nm=new THREE.Matrix3();
esc.traverse((o)=>{if(!o.isMesh||o.userData.cvContorno||!o.visible)return;let p=o;while(p){if(!p.visible)return;p=p.parent}
 const u=o.material.userData||{},tipo=u.cv_tipo||u.tipo||"toon",hex=u.cv_hex||u.hex||"888888",G=o.geometry,P=G.attributes.position,N=G.attributes.normal,ix=G.index,n=P.count;
 const pos=new Float32Array(n*3),nor=new Float32Array(n*3);nm.getNormalMatrix(o.matrixWorld);
 for(let i=0;i<n;i++){v.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld);pos.set([v.x,v.y,v.z],i*3);v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();nor.set([v.x,v.y,v.z],i*3)}
 const idx=ix?Uint32Array.from({length:ix.count},(_,i)=>ix.getX(i)):Uint32Array.from({length:n},(_,i)=>i);
 const c=new THREE.Color("#"+hex);T.push({id:nid++,name:o.material.name,tipo,hex,c:[c.r,c.g,c.b],pos,nor,idx,vidrio:tipo==="vidrio"})});
console.log(T.map(t=>t.name+":"+t.tipo+":"+t.idx.length/3).join("  "));
// ---- triángulos → búfer
function raster(ancho,alto,M,lista,cb){const e=M.elements;for(const t of lista){const n=t.pos.length/3,sx=new Float32Array(n),sy=new Float32Array(n),sz=new Float32Array(n),sw=new Float32Array(n);
 for(let i=0;i<n;i++){const x=t.pos[i*3],y=t.pos[i*3+1],z=t.pos[i*3+2],q=e[3]*x+e[7]*y+e[11]*z+e[15];sw[i]=1/q;sx[i]=((e[0]*x+e[4]*y+e[8]*z+e[12])/q+1)/2*ancho;sy[i]=(1-(e[1]*x+e[5]*y+e[9]*z+e[13])/q)/2*alto;sz[i]=(e[2]*x+e[6]*y+e[10]*z+e[14])/q}
 for(let k=0;k<t.idx.length;k+=3){const a=t.idx[k],b=t.idx[k+1],c=t.idx[k+2],ar=(sx[b]-sx[a])*(sy[c]-sy[a])-(sx[c]-sx[a])*(sy[b]-sy[a]);if(!ar)continue;
  const x0=Math.max(0,Math.floor(Math.min(sx[a],sx[b],sx[c]))),x1=Math.min(ancho-1,Math.ceil(Math.max(sx[a],sx[b],sx[c]))),y0=Math.max(0,Math.floor(Math.min(sy[a],sy[b],sy[c]))),y1=Math.min(alto-1,Math.ceil(Math.max(sy[a],sy[b],sy[c])));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const X=x+.5,Y=y+.5,l1=((X-sx[a])*(sy[c]-sy[a])-(sx[c]-sx[a])*(Y-sy[a]))/ar,l2=((sx[b]-sx[a])*(Y-sy[a])-(X-sx[a])*(sy[b]-sy[a]))/ar,l0=1-l1-l2;if(l0<-1e-4||l1<-1e-4||l2<-1e-4)continue;cb(t,y*ancho+x,l0*sz[a]+l1*sz[b]+l2*sz[c],a,b,c,l0*sw[a],l1*sw[b],l2*sw[c])}}}}
const Z=new Float32Array(W*H).fill(9),ID=new Uint16Array(W*H),NX=new Float32Array(W*H*3),PX=new Float32Array(W*H*3);
const sobre=T.filter(t=>t.tipo==="plano"),base=T.filter(t=>t.tipo!=="plano"&&!t.vidrio),vid=T.filter(t=>t.vidrio);
const llena=(sesgo)=>(t,i,z,a,b,c,p,q,r)=>{z-=sesgo;if(z>=Z[i])return;Z[i]=z;ID[i]=t.id;const s=1/(p+q+r);for(let d=0;d<3;d++){NX[i*3+d]=(t.nor[a*3+d]*p+t.nor[b*3+d]*q+t.nor[c*3+d]*r)*s;PX[i*3+d]=(t.pos[a*3+d]*p+t.pos[b*3+d]*q+t.pos[c*3+d]*r)*s}};
raster(W,H,VP,base,llena(0));raster(W,H,VP,sobre,llena(2e-6));
// ---- sombra del sol (tibia, por la izquierda) y sombra de contacto
const SOL=new THREE.Vector3(-.62,.78,.35).normalize(),NS=2400,R=.42,lc=new THREE.OrthographicCamera(-R,R,R,-R,.1,3);lc.position.copy(SOL).multiplyScalar(1.4).add(new THREE.Vector3(.02,0,.03));lc.lookAt(.02,0,.03);lc.updateMatrixWorld(true);
const LM=new THREE.Matrix4().multiplyMatrices(lc.projectionMatrix,lc.matrixWorldInverse),SZ=new Float32Array(NS*NS).fill(9);raster(NS,NS,LM,[...base],(t,i,z)=>{if(z<SZ[i])SZ[i]=z});
const le=LM.elements,VOG=Array.from({length:24},(_,k)=>{const r=Math.sqrt((k+.5)/24),a=k*2.39996;return[Math.cos(a)*r,Math.sin(a)*r]});
function sombra(x,y,z,blur,sesgo){const X=((le[0]*x+le[4]*y+le[8]*z+le[12])+1)/2*NS,Y=(1-(le[1]*x+le[5]*y+le[9]*z+le[13]))/2*NS,D=le[2]*x+le[6]*y+le[10]*z+le[14]-sesgo;
 let s=0,dm=0,dn=0;for(const[a,b]of VOG){const px=(X+a*30)|0,py=(Y+b*30)|0;if(px<0||py<0||px>=NS||py>=NS)continue;const q=SZ[py*NS+px];if(q<D){dm+=D-q;dn++}}if(!dn)return 0;const rad=lim(dm/dn*(1.45)*blur*NS/(2*R),2,46);for(const[a,b]of VOG){const px=(X+a*rad)|0,py=(Y+b*rad)|0;if(px<0||py<0||px>=NS||py>=NS)continue;if(SZ[py*NS+px]<D)s++}return s/24}
const NC=900,CC=new Float32Array(NC*NC),tc=new THREE.OrthographicCamera(-R,R,R,-R,.1,3);tc.position.set(0,1,0);tc.up.set(0,0,-1);tc.lookAt(0,0,0);tc.updateMatrixWorld(true);
raster(NC,NC,new THREE.Matrix4().multiplyMatrices(tc.projectionMatrix,tc.matrixWorldInverse),T,(t,i,z,a,b,c,p,q,r)=>{const y=(t.pos[a*3+1]*p+t.pos[b*3+1]*q+t.pos[c*3+1]*r)/(p+q+r);CC[i]=Math.max(CC[i],Math.exp(-Math.max(0,y)/.012))});
function borra(A,n,r){for(let paso=0;paso<3;paso++)for(const h of[1,0]){const B=A.slice();for(let i=0;i<n;i++){let s=0;const at=(k)=>B[h?i*n+k:k*n+i];for(let k=-r;k<=r;k++)s+=at(lim(k,0,n-1));for(let k=0;k<n;k++){A[h?i*n+k:k*n+i]=s/(2*r+1);s+=at(Math.min(n-1,k+r+1))-at(Math.max(0,k-r))}}}return A}
const C1=borra(CC.slice(),NC,4),C2=borra(CC.slice(),NC,16);
// ---- fondo: el laboratorio de día de la página, con su patio en la ventana, desenfocado
const lee=(f,w,h)=>({w,h,d:fs.readFileSync(f+".rgba")}),FR=lee("frente",2048,964),PA=lee("patio",640,820);const ta=(n)=>{const d=fs.readFileSync(n+".rgba");return d};
const cielo=ta("cielo"),arb=ta("arboles");const dims=JSON.parse(fs.readFileSync("dims.json"));
const muestra=(d,w,h,u,q)=>{const x=lim((u*w)|0,0,w-1),y=lim((q*h)|0,0,h-1),i=(y*w+x)*4;return[LIN[d[i]],LIN[d[i+1]],LIN[d[i+2]],d[i+3]/255]};
const lab=new Float32Array(2048*964*3);for(let y=0;y<964;y++)for(let x=0;x<2048;x++){const i=y*2048+x;let c=[LIN[FR.d[i*4]],LIN[FR.d[i*4+1]],LIN[FR.d[i*4+2]]];
 const u=(x-1229)/173,q=(y-379)/225;if(u>0&&u<1&&q>0&&q<1&&Math.abs(x-1314.5)>3&&Math.abs(y-466)>3){let o=muestra(cielo,...dims.cielo,.14+.72*u,.14+.72*q);for(const[d,k]of[[arb,"arboles"],[PA.d,"patio"]]){const a=muestra(d,...dims[k],.14+.72*u,.14+.72*q);o=o.map((e,m)=>e*(1-a[3])+a[m]*a[3])}c=o.slice(0,3).map(e=>e*1.35)}
 lab.set(c,i*3)}
const bw=cual==="cel"?300:480,bh=Math.round(bw*h0/w0);
const rec=cual==="cel"?{x:1120,y:60,w:600}:{x:560,y:338,w:1150};      // qué pedazo de la pared se ve
let F=new Float32Array(bw*bh*3);for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){let s=[0,0,0];for(let a=0;a<3;a++)for(let b=0;b<3;b++){const X=lim((rec.x+(x+(a+.5)/3)*rec.w/bw)|0,0,2047),Y=lim((rec.y+(y+(b+.5)/3)*rec.w/bw)|0,0,940);for(let d=0;d<3;d++)s[d]+=lab[(Y*2048+X)*3+d]/9}F.set(s,(y*bw+x)*3)}
{const n=Math.max(bw,bh),r=cual==="cel"?3:3;for(let d=0;d<3;d++){const A=new Float32Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++)A[y*n+x]=F[(Math.min(y,bh-1)*bw+Math.min(x,bw-1))*3+d];borra(A,n,r);for(let y=0;y<bh;y++)for(let x=0;x<bw;x++)F[(y*bw+x)*3+d]=A[y*n+x]}}
for(let i=0;i<bw*bh;i++){const x=(i%bw)/bw,y=((i/bw)|0)/bh;const sol=.55*Math.exp(-(((x-.18+y*.35)/.22)**2))*(1-y*.6);F[i*3]=F[i*3]*1.28*(1+sol)+.01;F[i*3+1]=F[i*3+1]*1.28*(1+sol*.93);F[i*3+2]=F[i*3+2]*1.28*(1+sol*.8)}
const fondo=(u,q)=>{const x=lim(u*bw-.5,0,bw-1.001),y=lim(q*bh-.5,0,bh-1.001),a=x|0,b=y|0,s=x-a,t=y-b,o=[0,0,0];for(let d=0;d<3;d++){const g=(X,Y)=>F[(Y*bw+X)*3+d];o[d]=(g(a,b)*(1-s)+g(a+1,b)*s)*(1-t)+(g(a,b+1)*(1-s)+g(a+1,b+1)*s)*t}return o};
{const b=Buffer.alloc(bw*bh*3);for(let i=0;i<b.length;i++)b[i]=Math.round(255*lim(srgb(lim(F[i]))));fs.writeFileSync(`fondo-${cual}.rgb`,b);console.log("fondo",bw,bh)}
// ---- pintar
const O=new Float32Array(W*H*3),inv=VP.clone().invert(),a0=new THREE.Vector3(),a1=new THREE.Vector3(),ojo=cam.position,Zmesa=-.36,ruido=(x,y)=>{const f=(i,j)=>{const s=Math.sin(i*41.3+j*289.1)*43758.5;return s-Math.floor(s)},a=Math.floor(x),b=Math.floor(y),s=sm(0,1,x-a),t=sm(0,1,y-b);return(f(a,b)*(1-s)+f(a+1,b)*s)*(1-t)+(f(a,b+1)*(1-s)+f(a+1,b+1)*s)*t};
const refl=(rx,ry,rz)=>{const u=.5+Math.atan2(rx,-rz)*.32,q=.42-ry*.55;return fondo(((u%1)+1)%1,lim(q))};
const bici=(A,x,z)=>{const X=lim((x+R)/(2*R)*NC-.5,0,NC-1.01),Y=lim((z+R)/(2*R)*NC-.5,0,NC-1.01),a=X|0,b=Y|0,s=X-a,t=Y-b;return(A[b*NC+a]*(1-s)+A[b*NC+a+1]*s)*(1-t)+(A[(b+1)*NC+a]*(1-s)+A[(b+1)*NC+a+1]*s)*t};
const vo=new THREE.Vector3(0,0,Zmesa).project(cam),orillaY=(1-vo.y)/2;console.log('orilla',orillaY.toFixed(3));
const porId=new Map(T.map(t=>[t.id,t]));
function luz(t,n,p,vx){let nl=n[0]*SOL.x+n[1]*SOL.y+n[2]*SOL.z;const s=nl>0?sombra(p[0]+n[0]*.0012,p[1]+n[1]*.0012,p[2]+n[2]*.0012,.05,.0012):1,sol=sm(0,.55,nl)*(1-s);
 const cie=.5+.5*n[1],ao=1-.35*Math.exp(-Math.max(0,p[1])/.02);let c=t.c;const amb=[.40+.22*cie,.46+.25*cie,.58+.28*cie];
 let o=c.map((e,d)=>e*(amb[d]*ao*.92+sol*[.92,.86,.74][d]));
 const vn=n[0]*vx[0]+n[1]*vx[1]+n[2]*vx[2],r=[2*vn*n[0]-vx[0],2*vn*n[1]-vx[1],2*vn*n[2]-vx[2]],f=(1-Math.max(0,vn))**4,rs=r[0]*SOL.x+r[1]*SOL.y+r[2]*SOL.z;
 if(t.tipo==="metal"||/oro|plata/.test(t.name)){const e=refl(...r),k=/oro/.test(t.name)?[1,.78,.42]:[.92,.95,1];o=o.map((q,d)=>q*.38+e[d]*k[d]*.95+sm(.93,.99,rs)*(1-s)*.8)}
 else if(t.tipo!=="plano"){const e=refl(...r);o=o.map((q,d)=>q*(1-f*.4)+e[d]*(.05+f*.4)+sm(.95,.995,rs)*(1-s)*.22)}
 return o}
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;let o;
 if(ID[i]){const t=porId.get(ID[i]);let n=[NX[i*3],NX[i*3+1],NX[i*3+2]];const l=Math.hypot(...n)||1,p=[PX[i*3],PX[i*3+1],PX[i*3+2]];let vx=[ojo.x-p[0],ojo.y-p[1],ojo.z-p[2]];const vl=Math.hypot(...vx);vx=vx.map(e=>e/vl);n=n.map(e=>e/l);if(n[0]*vx[0]+n[1]*vx[1]+n[2]*vx[2]<0)n=n.map(e=>-e);o=luz(t,n,p,vx)}
 else{a0.set((x+.5)/W*2-1,1-(y+.5)/H*2,-1).applyMatrix4(inv);a1.set((x+.5)/W*2-1,1-(y+.5)/H*2,1).applyMatrix4(inv).sub(a0);const k=-a0.y/a1.y,px=a0.x+a1.x*k,pz=a0.z+a1.z*k;const f=fondo((x+.5)/W,(y+.5)/H);
  if(k>0&&pz>Zmesa){const s=Math.abs(px)<R&&pz<R?sombra(px,0,pz,.05,.0006):0,c1=Math.abs(px)<R&&Math.abs(pz)<R?bici(C1,px,pz):0,c2=Math.abs(px)<R&&Math.abs(pz)<R?bici(C2,px,pz):0;
   const gr=.965+.05*ruido(px*900,pz*900)+.03*ruido(px*60,pz*60),lejos=sm(-.02,Zmesa,pz),sol=1.0-.25*sm(.1,.5,Math.abs(px+.05));      // cubierta de laboratorio: azul grisáceo claro, mate, un poco pulida
   // el sol entra por la ventana: dos hojas de luz suave sobre la mesa, con la sombra del marco
   const qx=px*.86+pz*.5,qz=pz*.92-px*.34,hoja=(a,b,c,d,s)=>sm(a-s,a+s,qx)*(1-sm(b-s,b+s,qx))*sm(c-s,c+s,qz)*(1-sm(d-s,d+s,qz)),vent=cual==="cel"?Math.min(1,hoja(-.30,-.02,-.14,.10,.016)+hoja(.012,.30,-.14,.10,.016)+hoja(-.30,-.02,.13,.40,.02)+hoja(.012,.30,.13,.40,.02)):Math.min(1,hoja(-.34,-.03,-.16,.075,.012)+hoja(.0,.31,-.16,.075,.012)+hoja(-.34,-.03,.10,.34,.014)+hoja(.0,.31,.10,.34,.014));
   const cb=[.235,.30,.375],q=cb.map((e,d)=>e*gr*((.78+[-.05,0,.09][d])*(1-.6*c1)*(1-.42*c2)+[1.12,1.02,.86][d]*(.16+.84*vent)*sol*(1-s*.96)));
   const v1=new THREE.Vector3(px-ojo.x,-ojo.y,pz-ojo.z).normalize(),fr=(1+v1.y)**5*.55+.05,yb=lim(((y+.5)/H)*-1+2*orillaY-.02),e=fondo((x+.5)/W,yb);o=q.map((a,d)=>a*(1-fr*.5)+e[d]*fr*(1-.5*c1));const bor=sm(Zmesa+.006,Zmesa,pz);o=o.map((a,d)=>a*(1-bor)+[.8,.88,.95][d]*bor)
  }else o=f}
 O.set(o,i*3)}
// vidrio: se ve lo de atrás, con orilla y brillo
raster(W,H,VP,vid,(t,i,z,a,b,c,p,q,r)=>{if(z>=Z[i])return;const s=1/(p+q+r),m=(A,d)=>(A[a*3+d]*p+A[b*3+d]*q+A[c*3+d]*r)*s;let n=[m(t.nor,0),m(t.nor,1),m(t.nor,2)],P=[m(t.pos,0),m(t.pos,1),m(t.pos,2)],V=[ojo.x-P[0],ojo.y-P[1],ojo.z-P[2]];const l=Math.hypot(...V),nl=Math.hypot(...n)||1;V=V.map(e=>e/l);n=n.map(e=>e/nl);let vn=n[0]*V[0]+n[1]*V[1]+n[2]*V[2];if(vn<0){n=n.map(e=>-e);vn=-vn}const f=.13+.6*(1-vn)**2.5,rr=n.map((e,d)=>2*vn*e-V[d]),e=refl(...rr),b1=sm(.975,.997,rr[0]*SOL.x+rr[1]*SOL.y+rr[2]*SOL.z);for(let d=0;d<3;d++)O[i*3+d]=O[i*3+d]*(1-f)*[.95,.98,1][d]+e[d]*f*1.1+b1*.9});
// contorno gris azulado muy oscuro, fino
const E=new Float32Array(W*H);for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x,q=(j)=>{const a=ID[i],b=ID[j],ta=porId.get(a),tb=porId.get(b);if(a!==b&&ta?.tipo!=="plano"&&tb?.tipo!=="plano")return 1;if(a&&b&&Math.abs(Z[i]-Z[j])>.0016*(1-Z[i])*8)return 1;return 0};E[i]=Math.max(q(i+1),q(i+W),q(i-1),q(i-W))}
const sal=Buffer.alloc(w0*h0*3);const tono=(v)=>{v=Math.max(0,v*.96);return v<.72?v:.72+.28*(1-Math.exp(-(v-.72)/.28))};
for(let y=0;y<h0;y++)for(let x=0;x<w0;x++){const s=[0,0,0];for(let a=0;a<SS;a++)for(let b=0;b<SS;b++){const i=((y*SS+a)*W+x*SS+b),e=E[i]*.72;for(let d=0;d<3;d++)s[d]+=(tono(O[i*3+d])*(1-e)+[.018,.028,.05][d]*e)/(SS*SS)}for(let d=0;d<3;d++)sal[(y*w0+x)*3+d]=Math.round(255*lim(srgb(s[d])))}
fs.writeFileSync(`${cual}.rgb`,sal);console.log("listo",w0,h0);
