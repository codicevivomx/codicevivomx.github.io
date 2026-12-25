// Tiras de la historia completa, con reloj de mentiras: cada cuadro sale en su momento exacto. Con turno:
//   CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs captura-personajes "node plantilla/interactivos/prototipo-personajes/pruebas/captura-personajes.mjs <salida> <orden.json>"
// orden.json: [{ n: "tira", w, h, movil, quieto, id, pasos: [["js", segundos, cada]] }] · video: true, además un .mp4 a 24 por segundo (con cada = 1/24) · Si el archivo cambia en los 50 s siguientes, corre lo nuevo sin soltar el turno (tope 8 min).
import { appendFileSync, readFileSync, writeFileSync, statSync } from "node:fs"; import { join } from "node:path"; import { spawnSync } from "node:child_process";
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
const [salida, orden] = process.argv.slice(2), A = await arrancar({ raiz: process.cwd(), puerto: 8056, salida, gpu: true }), t0 = Date.now();
const RELOJ = `if(!location.search.includes("vivo")){(()=>{let t=0,id=0;const Q=new Map();window.requestAnimationFrame=(f)=>{Q.set(++id,f);return id};window.cancelAnimationFrame=(i)=>Q.delete(i);const d0=Date.now();performance.now=()=>t;Date.now=()=>d0+t;window.__reloj=(ms)=>{t+=ms;const L=[...Q.values()];Q.clear();for(const f of L)f(t)};})()}`;
await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: RELOJ });
// ?frio: como la primera vez en una PC. La tarjeta guarda lo ya preparado, así que a cada sombreador se le mete un número nuevo y tiene que prepararlo otra vez.
await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: `if(location.search.includes("frio")){const G=WebGL2RenderingContext.prototype,s0=G.shaderSource,k=(9999+Math.random()*9e5).toFixed(3);G.shaderSource=function(s,t){const i=t.lastIndexOf("}"),v=this.getShaderParameter(s,this.SHADER_TYPE)===this.VERTEX_SHADER;s0.call(this,s,t.slice(0,i)+(v?"if(gl_Position.w<-"+k+")gl_Position.x+=1.;":"if(gl_FragCoord.x<-"+k+")discard;")+t.slice(i))}}` });
const foto = async () => Buffer.from((await A.cdp("Page.captureScreenshot", { format: "jpeg", quality: 90 })).result.data, "base64");
const dice = (...x) => { console.log(...x); appendFileSync(join(salida, "registro.txt"), x.join(" ") + "\n"); };
async function una(T) {
  A.consola.length = 0; const w = T.w || 433, h = T.h || 936, movil = T.movil ?? w < 700; await A.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: T.quieto ? "reduce" : "no-preference" }] });
  try {
    const antes = Date.now(); await A.abrir(`plantilla/interactivos/prototipo-personajes/?${T.consulta || ""}`, { ancho: w, alto: h, movil, dpr: T.dpr || 1, listo: "!!window.__perso" }); while (Date.now() - antes < 340000 && !(await A.evalua("!!window.__perso").catch(() => false))) await A.w(300); let i = 0, info = [`abre en ${((Date.now() - antes) / 1000).toFixed(1)} s`];
    if ((T.consulta || "").includes("frio")) info.push(await A.evalua(`(async()=>{const t=performance.now(),c=document.getElementById("tres"),g=c.getContext("webgl2");await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));return "primer cuadro "+((performance.now()-t)/1000).toFixed(2)+" s · "+performance.getEntriesByType("mark").map(m=>m.name+" "+(m.startTime/1000).toFixed(2)).join(", ")})()`));
    for (const [js, dura, cada = 0.25] of T.pasos) {
      if (js) { const r = await A.evalua(`(async()=>{${js}})()`); if (r != null) info.push(r); } if (!dura) continue; const n = Math.round(dura / cada);
      if (T.vivo) { await A.w(dura * 1000); writeFileSync(join(salida, `${T.n}-${String(i++).padStart(3, "0")}.jpg`), await foto()); continue; }
      for (let k = 0; k < n; k++) { const m = Math.max(1, Math.round(cada * 48)); await A.evalua(`(async()=>{for(let j=0;j<${m};j++){__reloj(${cada * 1000 / m});if(j%6==5)await new Promise(r=>setTimeout(r));}await new Promise(r=>setTimeout(r));return 1})()`); writeFileSync(join(salida, `${T.n}-${String(i++).padStart(3, "0")}.jpg`), await foto()); }
    }
    if (T.video) spawnSync("ffmpeg", ["-v", "error", "-y", "-framerate", "24", "-i", join(salida, `${T.n}-%03d.jpg`), "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-crf", "19", "-preset", "fast", "-pix_fmt", "yuv420p", join(salida, `${T.n}.mp4`)]);
    if (i > 1 && T.col) spawnSync("ffmpeg", ["-v", "error", "-y", "-framerate", "1", "-i", join(salida, `${T.n}-%03d.jpg`), "-vf", `scale=${T.mini || 240}:-1,tile=${T.col}x${Math.ceil(i / T.col)}`, "-frames:v", "1", join(salida, `${T.n}.png`)]);
    dice(T.n, i, "cuadros", JSON.stringify(info), await A.evalua("JSON.stringify(__perso.ver())"));
  } catch (e) { dice(T.n, "FALLA", e.message.slice(0, 700)); }
  if (A.consola.length) dice("  consola:", [...new Set(A.consola)].slice(0, 6).join(" | ").slice(0, 1500));
}
let visto = 0, ocioso = Date.now(); while (Date.now() - t0 < 480000 && Date.now() - ocioso < (+process.env.OCIO || 50000)) { const m = statSync(orden).mtimeMs; if (m !== visto) { visto = m; let L = []; try { L = JSON.parse(readFileSync(orden, "utf8")); } catch { dice("orden mal escrita"); } for (const T of L) await una(T); dice("LISTO", new Date().toISOString().slice(11, 19)); ocioso = Date.now(); } await A.w(700); }
await A.cerrar?.(); process.exit(0);
