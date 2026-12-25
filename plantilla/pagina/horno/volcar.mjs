// Saca del navegador la geometría del salón, ya acomodada, para hornear su luz en Blender (laboratorio.py). Con el semáforo:
//   node …/turno.mjs captura-volcar "node plantilla/pagina/horno/volcar.mjs <carpeta>"     deja salon.json, salon.bin y gis.png
import { arrancar } from "../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { writeFileSync } from "node:fs"; import { join } from "node:path"; import { fileURLToPath } from "node:url";
/** Dibujo de gis del pizarrón: una célula vegetal, trazada a mano por alguien. Corre dentro de la página. */
function gis() { const tiembla = (a, b) => 0.6 * Math.sin(a * 2.1 + b * 7.3) + 0.4 * Math.sin(a * 5.3 + b * 3.1);
  const c = document.createElement("canvas"); c.width = 1024; c.height = 768; const g = c.getContext("2d"); g.scale(2, 2); g.fillStyle = "#22343c"; g.fillRect(0, 0, 512, 384); g.lineCap = g.lineJoin = "round";
  g.globalAlpha = 0.1; g.strokeStyle = "#cfe0ea"; g.lineWidth = 26; for (const [x, y] of [[70, 300], [300, 60], [380, 330]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 60, y - 26, x + 110, y + 8); g.stroke(); } g.globalAlpha = 0.95;      // lo que quedó de otro día
  const traza = (pts, color, w = 5, cierra = true) => { g.strokeStyle = color; g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], i) => { const X = x + 2.6 * tiembla(i * 1.7, x), Y = y + 2.6 * tiembla(i * 1.3, y); if (i) g.lineTo(X, Y); else g.moveTo(X, Y); }); if (cierra) g.closePath(); g.stroke(); }, ovalo = (x, y, a, b, r = 0, n = 26) => Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2, u = Math.cos(t) * a, v = Math.sin(t) * b; return [x + u * Math.cos(r) - v * Math.sin(r), y + u * Math.sin(r) + v * Math.cos(r)]; });
  traza([[62, 110], [150, 70], [262, 64], [350, 92], [372, 190], [340, 292], [226, 318], [104, 296], [58, 214]], "#eef5fa", 7); traza([[78, 120], [156, 86], [260, 80], [338, 104], [356, 190], [328, 278], [224, 302], [114, 282], [74, 210]], "#8fd8a8", 4);
  traza(ovalo(232, 190, 74, 58), "#8fc4f2", 4); traza(ovalo(124, 170, 30, 28), "#f6c7de", 5); traza(ovalo(124, 170, 9, 8, 0, 9), "#f6c7de", 5); for (const [x, y, r] of [[176, 104, 0.2], [286, 108, 0.5], [316, 234, -1], [176, 268, 0.1], [104, 238, 0.9]]) { traza(ovalo(x, y, 19, 11, r, 12), "#8fd8a8", 4); traza([[x - 8, y], [x + 8, y]], "#8fd8a8", 3, false); }
  for (const [x, y, X, Y, a] of [[146, 152, 412, 60, 74], [300, 184, 412, 170, 58], [330, 236, 412, 282, 80]]) { traza([[x, y], [X - 12, Y]], "#eef5fa", 2.6, false); traza([[X, Y - 7], [X + a, Y - 7]], "#eef5fa", 4.5, false); traza([[X, Y + 9], [X + a * 0.62, Y + 9]], "#eef5fa", 4.5, false); }
  return c;
}
const salida = process.argv[2], A = await arrancar({ raiz: fileURLToPath(new URL("../../..", import.meta.url)), puerto: 8056, salida, gpu: true });
await A.abrir("plantilla/pagina/?prueba&fuente&calidad=alta", { ancho: 1920, alto: 1080, movil: false, listo: "!!window.__pagina?.completa" });
const r = await A.evalua(`(async()=>{const S=__pagina;while(S.T<11.4)S.avanzar(1/30);await S.cargarSalon();S.saltar(1);for(let i=0;i<90;i++)S.avanzar(1/30);S.dibujar();
  const V=S.E.position.constructor,v=new V(),L=[],P=[],I=[];let n=0;
  const cuelga=(o)=>{for(;o;o=o.parent)if(!o.visible)return false;return true},manta=(o)=>{const u=o.material.uniforms||{};return !!u.uPiso&&!u.uSombra};
  S.E.traverse((o)=>{if(!o.isMesh||o.isInstancedMesh||!cuelga(o)||o.layers.mask!==1||o.material.side===1||o.parent?.name==='reloj')return;const u=o.material.uniforms||{},g=o.geometry;if(u.uZ||u.uAgua||manta(o)||o.material.blending===2)return;
    o.updateWorldMatrix(true,false);const p=g.attributes.position,c=g.attributes.color,q=u.uColor?.value||o.material.color,i=g.index;for(let k=0;k<p.count;k++){o.getVertexPosition(k,v).applyMatrix4(o.matrixWorld);P.push(v.x,v.y,v.z);const r=c?[c.getX(k),c.getY(k),c.getZ(k)]:q?.isColor?[q.r,q.g,q.b]:[.6,.6,.6];P.push(...r)}
    const m=i?i.count:p.count;for(let k=0;k<m;k++)I.push(n+(i?i.getX(k):k));n+=p.count;L.push({nombre:o.name||o.parent?.name||'',hasta:I.length,vidrio:!!o.material.transparent})});
  const b=(a)=>{const u=new Uint8Array(a.buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
  return {L,n,p:b(new Float32Array(P)),i:b(new Uint32Array(I))}})()`);
writeFileSync(join(salida, "salon.json"), JSON.stringify({ vertices: r.n, indices: r.L.at(-1).hasta, mallas: r.L })); writeFileSync(join(salida, "salon.bin"), Buffer.concat([Buffer.from(r.p, "base64"), Buffer.from(r.i, "base64")]));
console.log(r.L.length, "mallas,", r.n, "vértices"); writeFileSync(join(salida, "gis.png"), Buffer.from(await A.evalua(`(()=>{${gis};return gis().toDataURL().split(',')[1]})()`), "base64"));
if (A.consola.length) console.log([...new Set(A.consola)].slice(0, 6).join("\n")); A.cerrar(); process.exit(0);
