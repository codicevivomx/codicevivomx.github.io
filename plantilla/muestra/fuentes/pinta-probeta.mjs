// Pinta la probeta de «Cómo funciona» para jugarla en 2D (juego-probeta.js): con el agua y el vidrio de verdad (kit/agua-recipiente.js) y la piedra de la práctica, un cuadro por cada altura.
// Todo sale en clips/piedra.bin: un índice y las imágenes una tras otra. En el celular no se abre nada en 3D. Abre Chrome: con turno.
//   CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs pinta-probeta "node plantilla/muestra/fuentes/pinta-probeta.mjs <carpeta de clips>"
import { readFileSync, writeFileSync } from "node:fs"; import { join } from "node:path"; import { fileURLToPath } from "node:url";
import { arrancar } from "../../modelos/kit-instrumentos/fuentes/probador.mjs";
const salida = process.argv[2], raiz = fileURLToPath(new URL("../../..", import.meta.url)), piedra = JSON.parse(readFileSync(join(raiz, "plantilla/interactivos/probeta-modelo/probeta-modelo.json"), "utf8")).mesa.cosas.find((c) => c.id === "t1");
const CM = 1 / (Math.PI * 1.29 ** 2), PPC = 110, OJO = 10.9, ARRIBA = 24.75, ABAJO = (piedra.con.agua_mL + piedra.volumen_mL) * CM - piedra.arriba_cm - 0.85;      // PPC: puntos por cm · OJO: a la altura en la que se lee, para que la escala diga la verdad
/** cuántos mL marca el agua con la piedra a esa altura */
const metido = (h) => { const P = piedra.con.perfil; if (h <= 0) return 0; const i = P.findIndex((p) => p[0] >= h); if (i < 0) return piedra.volumen_mL; const [a, b] = [P[i - 1], P[i]]; return a[1] + (b[1] - a[1]) * (h - a[0]) / (b[0] - a[0]); };
const nivel = (y) => { let a = piedra.con.agua_mL, b = a + piedra.volumen_mL; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (piedra.con.agua_mL + metido(m * CM - y - piedra.abajo_cm) > m) a = m; else b = m; } return (a + b) / 2; };
// al cruzar la boca y al entrar al agua, un cuadro cada milímetro; en medio, donde solo hay vidrio, uno por centímetro que se recorre
const YS = []; for (let y = ARRIBA; y > 19.9; y -= 0.1) YS.push(y); for (let y = 19.5; y > 14; y -= 1) YS.push(y); for (let y = 13.6; y > ABAJO; y -= 0.07) YS.push(y); YS.push(ABAJO);
const A = await arrancar({ raiz, puerto: 8056, salida, gpu: true }), t0 = Date.now();
try {
  await A.abrir("plantilla/interactivos/probeta-modelo/niveles.json", { ancho: 900, alto: 900, movil: false, dpr: 1, listo: "true" });
  await A.evalua(`(async()=>{const {crearAguaRecipiente}=await import("/plantilla/interactivos/kit/agua-recipiente.js"),{figuras}=await import("/plantilla/interactivos/probeta-modelo/figuras.js");
    const l=document.createElement("canvas");document.body.append(l);const c=document.createElement("canvas"),x=c.getContext("2d",{willReadFrequently:true}),PPC=${PPC},SS=2;
    const G=crearAguaRecipiente(l,{recipiente:{radio_cm:1.29,pared_cm:0.17,boca_cm:22.4,pico_cm:0.8},figuras:[figuras[0]],niveles:{alta:{pasos:140,puntos:1}},nivel:"alta"});for(let i=0;i<600&&!G.listo;i++)await new Promise(r=>setTimeout(r,100));if(!G.listo)throw new Error("no compiló");
    window.__pinta=async([x0,x1,y0,y1],mL,y,ppc=PPC,q=.84)=>{const w=Math.round((x1-x0)*ppc),h=Math.round((y1-y0)*ppc);l.width=w*SS;l.height=h*SS;l.style.width=w*SS+"px";l.style.height=h*SS+"px";
      G.dibuja({centro:[-x0*ppc*SS,(y1-${OJO})*ppc*SS],k:ppc*SS,dist:70,t:40,ojo:[0,${OJO}],alto:0,recipientes:[{x:0,nivel:mL*${CM},tipo:y==null?0:1,y:y??0,ola:[0,0,0],giro:0}],burbujas:[]});
      c.width=w;c.height=h;x.imageSmoothingQuality="high";x.drawImage(l,0,0,w,h);const D=x.getImageData(0,0,w,h),d=D.data;for(let i=0;i<d.length;i+=4)for(let j=0;j<3;j++)d[i+j]=(d[i+j]-16)*1.164;x.putImageData(D,0,0);      // el mismo tono oscuro del video que Gato aprobó
      const b=new Uint8Array(await(await new Promise(r=>c.toBlob(r,"image/webp",q))).arrayBuffer());let s="";for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s)};return 1})()`);
  const partes = [], mete = async (...a) => { const b = Buffer.from(await A.evalua(`__pinta(${a.map((v) => JSON.stringify(v ?? null)).join(",")})`), "base64"); if (b.length < 200) throw new Error("salió vacía"); partes.push(b); return partes.length - 1; };
  const I = { ppc: PPC, ojo: OJO, cm: CM, arriba: piedra.arriba_cm, abajo: piedra.abajo_cm, agua: piedra.con.agua_mL, sube: piedra.volumen_mL, tubo: [-2.4, 1.7, 2.5, 28.5], hilo: [-2.4, 1.7, 11, 28.5], pared: [-15, 15, 1, 30], ventana: [-1.6, 1.6, -3.3, 3.05] };
  await mete(I.pared, I.agua, null, 14, 0.9); await mete(I.tubo, I.agua, null); await mete(I.hilo, I.agua + I.sube, ABAJO);
  I.cuadros = []; const [x0, x1, a, b] = I.ventana; for (const y of YS) { await mete([x0, x1, y + a, y + b], nivel(y), y); I.cuadros.push([+y.toFixed(4), +nivel(y).toFixed(3)]); }
  I.largos = partes.map((p) => p.length); const cab = Buffer.from(JSON.stringify(I)), n = Buffer.alloc(4); n.writeUInt32LE(cab.length); writeFileSync(join(salida, "piedra.bin"), Buffer.concat([n, cab, ...partes]));
  writeFileSync(join(salida, "piedra-muestra.webp"), partes[3 + YS.length - 20]);
  console.log(YS.length, "cuadros,", (partes.reduce((s, p) => s + p.length, 0) / 1024).toFixed(0), "KB; paredes y tubo", partes.slice(0, 3).map((p) => (p.length / 1024).toFixed(0)).join(" + "), "KB; en", ((Date.now() - t0) / 1000).toFixed(0), "s", [...new Set(A.consola)].slice(0, 3).join(" | ").slice(0, 400));
} catch (e) { console.log("FALLA", String(e.message).slice(0, 600), A.consola.slice(0, 4).join(" | ").slice(0, 600)); }
await A.cerrar?.(); process.exit(0);
