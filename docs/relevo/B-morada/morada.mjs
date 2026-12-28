// MUESTRA de estudio, en memoria: la misma piel del Dibujo, de cebolla morada viva y sin teñir
export const ABS=[0.0040,0.0135,0.0030],UM=46;
export const cuanto=c=>c.k??=(()=>{const a=Math.sin(c.wx*12.9898+c.wy*78.233)*43758.5453,h=a-Math.floor(a);return h<.36?.06:.55+(h-.36)/.64*.8})();
export function morada(t){const una=(a,b)=>{if(t.split(a).length!==2)throw Error("celulas.js: "+a.slice(0,50));t=t.replace(a,()=>b)};
 una("function pintarCebolla(ctx, s, vis, extra, lim) {",`const cuanto=${cuanto.toString()};
function pintarCebolla(ctx, s, vis, extra, lim) {
  const A=${JSON.stringify(ABS)},tinte=(k,um)=>"rgb("+A.map((a,i)=>Math.round([238,238,243][i]*Math.exp(-a*um*k))).join()+")", cerca=lim<520;
  const ruta=(c,d)=>{const x=c.pts.reduce((q,p)=>q+p[0],0)/4,y=c.pts.reduce((q,p)=>q+p[1],0)/4,R=Math.min(13,(c.pts[3][1]-c.pts[0][1])*.24),P=c.pts.map(([a,b])=>[a+Math.sign(x-a)*d,b+Math.sign(y-b)*d]);
    ctx.beginPath();ctx.moveTo((P[3][0]+P[0][0])/2,(P[3][1]+P[0][1])/2);P.forEach((p,i)=>ctx.arcTo(p[0],p[1],P[(i+1)%4][0],P[(i+1)%4][1],R));ctx.closePath()};
  ctx.lineJoin="round";ctx.lineCap="round";
  for(const c of vis){ruta(c,0);ctx.fillStyle="#e4e3ea";ctx.fill();ruta(c,3.2);ctx.fillStyle=tinte(cuanto(c),${UM});ctx.fill();}          // citoplasma claro junto a la pared; el color, solo en la vacuola
  for(const c of vis){ruta(c,0);ctx.strokeStyle="#6b6577";ctx.lineWidth=Math.max(3.6,.8/s);ctx.stroke();}
  if(s>.1)for(const c of vis){ruta(c,0);ctx.strokeStyle="#f3f1f6";ctx.lineWidth=1.5;ctx.stroke();}
  for(const c of vis){const k=cuanto(c);
    if(cerca){ctx.strokeStyle="rgba(250,247,252,.5)";ctx.lineWidth=.9;const x0=Math.min(c.pts[0][0],c.pts[3][0])+4,x1=Math.max(c.pts[1][0],c.pts[2][0])-4,y0=Math.min(c.pts[0][1],c.pts[1][1])+4,y1=Math.max(c.pts[2][1],c.pts[3][1])-4;ctx.beginPath();
      for(let j=0;j<4;j++){const u=azarDe(c,20+j),hx=x0+(x1-x0)*u,hy=j%2?y1:y0;ctx.moveTo(c.nx,c.ny);ctx.quadraticCurveTo((c.nx+hx)/2+(azarDe(c,30+j)-.5)*30,(c.ny+hy)/2,hx,hy)}ctx.stroke();
      ctx.fillStyle="rgba(84,74,100,.4)";ctx.beginPath();for(let j=0;j<40;j++){let u=azarDe(c,40+j),v=azarDe(c,80+j);if(j%3===0)v*=.12;else if(j%3===1)v=1-v*.12;const gx=x0+(x1-x0)*u,gy=y0+(y1-y0)*v,gr=.4+azarDe(c,120+j)*.6;ctx.moveTo(gx+gr,gy);ctx.arc(gx,gy,gr,0,7)}ctx.fill();}
    ctx.beginPath();ctx.ellipse(c.nx,c.ny,c.nr*1.45,c.nr*1.2,0,0,7);ctx.fillStyle=tinte(k,${UM}*.55);ctx.fill();               // el núcleo ocupa sitio: ahí hay menos vacuola
    ctx.beginPath();ctx.ellipse(c.nx,c.ny,c.nr*1.25,c.nr,0,0,7);ctx.fillStyle=s>.1?"rgba(150,142,166,.55)":"rgba(120,108,140,.7)";ctx.fill();
    if(s>.3){ctx.strokeStyle="rgba(92,82,110,.85)";ctx.lineWidth=1;ctx.stroke();ctx.fillStyle="rgba(92,82,112,.6)";ctx.beginPath();for(let j=0;j<16;j++){const a=azarDe(c,160+j)*6.283,d=Math.sqrt(azarDe(c,190+j))*c.nr*.8,gx=c.nx+Math.cos(a)*d*1.2,gy=c.ny+Math.sin(a)*d,gr=.4+azarDe(c,220+j)*.6;ctx.moveTo(gx+gr,gy);ctx.arc(gx,gy,gr,0,7)}ctx.fill();
      ctx.beginPath();ctx.arc(c.nx+c.nr*.25,c.ny-c.nr*.15,c.nr*.3,0,7);ctx.fillStyle="rgba(84,72,104,.8)";ctx.fill();}
  }
}
function pintarLugol(ctx, s, vis, extra, lim) {`);
 una("    capas: { 1: granosArriba, 2: capaAtrasNitida },\n    // foto en el campo","    // foto en el campo");
 return t.replace('tincion: "Lugol (yodo)", fondo: ["#ffffff", "#e6ebf1"]','tincion: "Sin teñir", fondo: ["#f2f2f6", "#dcdde6"]')}
