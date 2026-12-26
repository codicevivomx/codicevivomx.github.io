// Graba un clip de CUALQUIER página de Amoxtli, sin tocarla: le pone un reloj de mentiras y avanza cuadro por cuadro. Siempre con el semáforo:
//   CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs graba "node plantilla/laboratorio/graba.mjs <tarea.json>"
// tarea.json: { raiz, salida, tomas: [{ nombre, url, listo, antes, cuadro, dura, vistas: ["h","v"], fotos: [segundos], tapa, desde, tam: [ancho, alto, nitidez] }] }
//   antes: código al abrir (puede ser async). cuadro: código de cada cuadro, con «t» en segundos. fotos: solo esas imágenes, sin clip. tapa: qué esconder (selector).
import { spawn } from "node:child_process"; import { readFileSync, writeFileSync } from "node:fs"; import { join } from "node:path";
import { arrancar } from "../modelos/kit-instrumentos/fuentes/probador.mjs";
const J = JSON.parse(readFileSync(process.argv[2], "utf8")), solo = process.argv[3]?.split(","), FPS = 24, TAM = { h: [1280, 720, 1.5], v: [540, 1080, 16 / 9] };      // ancho y alto de la vista, y su nitidez: salen 1920×1080 y 960×1920
const RELOJ = `(()=>{let t=0,id=0;const Q=new Map(),P=[];const raf=(f)=>{Q.set(++id,f);return id};window.requestAnimationFrame=raf;window.cancelAnimationFrame=(i)=>Q.delete(i);const d0=Date.now();performance.now=()=>t;Date.now=()=>d0+t;
  window.__reloj=(ms)=>{t+=ms;const L=[...Q.values()];Q.clear();for(const f of L)f(t)};})()`;
const A = await arrancar({ raiz: J.raiz, puerto: J.puerto || 8056, salida: J.salida, gpu: true }); await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: RELOJ });
const foto = async (q = 92) => Buffer.from((await A.cdp("Page.captureScreenshot", { format: "jpeg", quality: q })).result.data, "base64");
for (const T of J.tomas) for (const v of T.vistas || ["h", "v"]) {
  if (solo && !solo.includes(T.nombre)) continue; const t0 = Date.now(), n = `${T.nombre}-${v}`; A.consola.length = 0;
  try {
    const [ancho, alto, dpr] = T.tam || TAM[v]; await A.abrir(T.url, { ancho, alto, movil: false, dpr, listo: T.listo || "true" }); await A.w(T.espera || 800);
    await A.evalua(`(async()=>{const s=document.createElement("style");s.textContent=${JSON.stringify(`${T.tapa || ".nada"}{visibility:hidden!important}`)};document.head.append(s);${T.antes || ""};for(let i=0;i<${T.previo ?? 24};i++)__reloj(${1000 / FPS});return true})()`); await A.w(200);
    const paso = (i) => A.evalua(`(async()=>{const t=${i / FPS};${T.cuadro || ""};for(let k=0;k<4;k++)__reloj(${250 / FPS});return true})()`);
    if (T.fotos) { const S = T.fotos.map((s) => Math.round(s * FPS)); for (let i = 0; i <= Math.max(...S); i++) { await paso(i); if (S.includes(i)) writeFileSync(join(J.salida, `${n}-${(i / FPS).toFixed(2)}.jpg`), await foto()); } }
    else {      // el rango «tv»: con el completo, que sale solo de los jpg, Chrome aplasta los negros y el clip no se parece a la pieza
      const f = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-", "-an", "-vf", `scale=${Math.round(ancho * dpr)}:${Math.round(alto * dpr)}:out_range=tv:out_color_matrix=bt709,format=yuv420p`, "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:v", "libx264", "-preset", "slow", "-crf", String(T.crf || 27), "-pix_fmt", "yuv420p", "-movflags", "+faststart", join(J.salida, n + ".mp4")], { stdio: ["pipe", "inherit", "inherit"] }), fin = new Promise((r) => f.on("close", r));
      for (let i = 0; i < T.dura * FPS; i++) { await paso(i); const s = await foto(95); if (i === Math.round((T.portada || 0) * FPS)) writeFileSync(join(J.salida, n + ".jpg"), s); if (!f.stdin.write(s)) await new Promise((r) => f.stdin.once("drain", r)); } f.stdin.end(); await fin;
    }
  } catch (e) { console.log(n, "FALLA", e.message.slice(0, 500)); }
  console.log(n, ((Date.now() - t0) / 1000).toFixed(1) + " s", [...new Set(A.consola)].slice(0, 4).join(" | ").slice(0, 600));
}
await A.cerrar?.(); process.exit(0);
