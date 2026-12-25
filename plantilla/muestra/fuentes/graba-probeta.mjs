// Graba «Cómo funciona» con la probeta de verdad, jugada con un dedo: una sola toma, con reloj de mentiras para que cada cuadro salga en su momento. Abre Chrome: con turno.
//   CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs graba-probeta "node plantilla/muestra/fuentes/graba-probeta.mjs <salida> [cel,pc]"
// Los pasos empiezan en los segundos de TRAMOS, los mismos de muestra.js. Se esconden los textos de la pieza: en la muestra los dice la página.
import { spawn, spawnSync } from "node:child_process"; import { mkdirSync } from "node:fs"; import { join } from "node:path"; import { fileURLToPath } from "node:url";
import { arrancar } from "../../modelos/kit-instrumentos/fuentes/probador.mjs";
const salida = process.argv[2], CUALES = (process.argv[3] || "cel,pc").split(","), FPS = 24, TRAMOS = [0, 3, 6.5, 13.5, 20], TAM = { cel: { ancho: 433, alto: 876, movil: true, dpr: 1.67, w: 720 }, pc: { ancho: 1366, alto: 768, movil: false, dpr: 1.2, w: 1600 } };
mkdirSync(salida, { recursive: true });
// el tono oscuro que Gato aprobó: con el de la práctica se nota el recuadro contra el fondo de la página
const TONO = "lutrgb=r='(val-16)*1.164':g='(val-16)*1.164':b='(val-16)*1.164'";
// el dedo va como ratón: con toques de mentiras y el reloj parado, un aviso llega con la altura equivocada y la liga brinca
const A = await arrancar({ raiz: fileURLToPath(new URL("../../..", import.meta.url)), puerto: 8056, salida, gpu: true });
await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: `(()=>{let t=0,id=0;const Q=new Map();window.requestAnimationFrame=(f)=>{Q.set(++id,f);return id};window.cancelAnimationFrame=(i)=>Q.delete(i);const d0=Date.now();performance.now=()=>t;Date.now=()=>d0+t;window.__reloj=(ms)=>{t+=ms;const L=[...Q.values()];Q.clear();for(const f of L)f(t)};})()` });
const js = async (x) => JSON.parse(await A.evalua(`JSON.stringify(${x})`)), suave = (v) => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); }, dedoEn = (q, x, y) => A.cdp("Input.dispatchMouseEvent", { type: { abajo: "mousePressed", mover: "mouseMoved", arriba: "mouseReleased" }[q], x, y, button: "left", buttons: q === "arriba" ? 0 : 1, clickCount: 1 }), T_ = "__pieza.motores.Tlahcuilo", paso = () => js("__pieza.motores.Tlamatini.id");
for (const c of CUALES) {
  const V = TAM[c], t0 = Date.now(); A.consola.length = 0;
  await A.abrir("plantilla/interactivos/probeta-modelo/index.html?calidad=alta", { ...V, listo: "!!window.__pieza" });
  await A.evalua(`(async()=>{const s=document.createElement("style");s.textContent="#dice,#barra,#botones,#aviso,#espera,.ficha{visibility:hidden!important}#dedo{position:fixed;left:-26px;top:-26px;width:52px;height:52px;border-radius:50%;z-index:99;pointer-events:none;opacity:0;background:radial-gradient(circle,#ffffff8c,#ffffff40 62%,#fff0 71%);box-shadow:0 0 0 2px #ffffffb3,0 6px 18px #0008}";document.head.append(s);const d=document.createElement("div");d.id="dedo";document.body.append(d);
    for(let i=0;i<6000&&!(window.__pieza.abierta&&document.getElementById("app").dataset.agua==="lista");i++){__reloj(16);await new Promise(r=>setTimeout(r,10))}for(let i=0;i<60;i++)__reloj(16);return true})()`);
  const f = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-", "-an", "-vf", `${TONO},scale=${V.w}:-2:flags=lanczos:out_range=tv:out_color_matrix=bt709,format=yuv420p`, "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:v", "libx264", "-preset", "slow", "-crf", "21", "-x264-params", "aq-mode=3:aq-strength=1.2", "-pix_fmt", "yuv420p", "-g", "24", "-movflags", "+faststart", join(salida, `probeta-${c}.mp4`)], { stdio: ["pipe", "inherit", "inherit"] }), listo = new Promise((r) => f.on("close", r));
  let k = 0, dedo = { x: 0, y: 0, o: 0, a: 1 }; const t = () => k / FPS;
  const cuadro = async () => {
    await A.evalua(`(()=>{const d=document.getElementById("dedo");d.style.opacity=${dedo.o};d.style.transform="translate(${dedo.x.toFixed(1)}px,${dedo.y.toFixed(1)}px) scale(${dedo.a})";for(let i=0;i<3;i++)__reloj(${1000 / FPS / 3});return 1})()`);
    const j = Buffer.from((await A.cdp("Page.captureScreenshot", { format: "jpeg", quality: 94 })).result.data, "base64"); if (k === 12) spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "mjpeg", "-i", "-", "-vf", `${TONO},scale=${V.w}:-2`, "-c:v", "libwebp", "-quality", "82", join(salida, `probeta-${c}.webp`)], { input: j }); if (!f.stdin.write(j)) await new Promise((r) => f.stdin.once("drain", r)); k++;
  };
  const hasta = async (s) => { if (t() > s + 0.02) console.log(`  ${c}: el paso anterior se pasó, va en ${t().toFixed(2)} y debía ser ${s}`); while (t() < s) await cuadro(); };
  /** el dedo aparece, aprieta, se mueve y se va. mueve(p) da el punto; termina cuando «ya» dice que sí */
  const arrastra = async (x, y, dura, donde, ya) => {
    Object.assign(dedo, { x, y: y + 26, o: 0, a: 1.15 }); for (let i = 1; i <= 7; i++) { dedo.o = i / 7; dedo.y = y + 26 * (1 - suave(i / 7)); await cuadro(); }
    dedo.a = 0.9; await dedoEn("abajo", x, y); await cuadro(); await cuadro();
    for (let i = 1; i <= dura * FPS; i++) { const [a, b] = await donde(suave(i / (dura * FPS))); Object.assign(dedo, { x: a, y: b }); await dedoEn("mover", a, b); await cuadro(); if (ya && (await ya())) break; }
    for (let i = 0; i < 4; i++) await cuadro(); await dedoEn("arriba", dedo.x, dedo.y); dedo.a = 1.15; for (let i = 6; i >= 0; i--) { dedo.o = i / 7; await cuadro(); }
  };
  try {
    if ((await js('document.getElementById("app").dataset.agua')) !== "lista") throw new Error("no llegó el agua de verdad");
    await hasta(TRAMOS[1]);                                                                              // 1. la piedra cuelga
    { const l = await js(`(()=>{const r=document.querySelector("#marcas .asa").getBoundingClientRect(),V=${T_},q=V.tubos()[0].x;return{x:r.left+r.width/2,y:r.top+r.height/2,dy:V.px(q,56*.19128)[1]-V.px(q,__pieza.E.liga_t1*.19128)[1]}})()`); await arrastra(l.x, l.y, 1.4, (p) => [l.x, l.y + l.dy * p]); }
    await hasta(TRAMOS[2]); if ((await paso()) !== "baja_t1" || Math.round(await js("__pieza.E.liga_t1")) !== 56) throw new Error("la liga no quedó: " + (await paso()) + " " + (await js("__pieza.E.liga_t1")));
    { const r = await js(`(()=>{const r=document.getElementById("cuelga0").getBoundingClientRect(),k=${T_}.k;return{x:r.left+r.width/2,y:r.top+r.height/2,k}})()`); let y = r.y, antes = 0; await arrastra(r.x, r.y, 3.4, async (p) => { y += 17 * (await js(`${T_}.k`)) * (p - antes); antes = p; return [r.x + 5 * Math.sin(p * 5), y]; }, () => js("!!__pieza.estado().cubierto_t1")); }      // la cámara se acerca al bajar: cada tramo se mide con la escala de ese cuadro
    await hasta(TRAMOS[3]); if ((await paso()) !== "lee_t1") throw new Error("la piedra no quedó: " + (await paso()));
    { const o = await js(`(()=>{const V=${T_},o=V.ojoEn(V.tubos()[0]);return{x:o.x,y:o.y,dy:__pieza.E.ojos*V.pxOjo()}})()`); await arrastra(o.x, o.y, 1.3, (p) => [o.x, o.y + o.dy * p]); }
    for (let i = 0; i < FPS * 2 && (await paso()) !== "son_t1"; i++) await cuadro(); for (let i = 0; i < FPS * 0.7; i++) await cuadro(); await A.evalua("document.getElementById('sigue').click()"); await hasta(TRAMOS[4]); if ((await paso()) !== "compara_nivel_piedra") throw new Error("no compara: " + (await paso()));
  } catch (e) { console.log(c, "FALLA", e.message.slice(0, 500)); }
  f.stdin.end(); await listo; console.log(c, t().toFixed(2) + " s grabados en", ((Date.now() - t0) / 1000).toFixed(0) + " s", [...new Set(A.consola)].slice(0, 4).join(" | ").slice(0, 600));
}
await A.cerrar?.(); process.exit(0);
