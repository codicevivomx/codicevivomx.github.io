// Una vuelta completa con toques reales: video a 433 (cuadro por cuadro, a velocidad normal), fotos sueltas y cuadros por segundo en ligera.
//   turno.mjs "grabar-sal" "node plantilla/interactivos/entrar-celula/sal-foto/pruebas/grabar-sal.mjs <carpeta>"
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { arrancar } from "../../../../modelos/kit-instrumentos/fuentes/probador.mjs";
const RAIZ = fileURLToPath(new URL("../../../../", import.meta.url)), SAL = process.argv[2], FPS = 24, dir = `${SAL}/cuadros`; mkdirSync(dir, { recursive: true });
const A = await arrancar({ raiz: RAIZ, salida: SAL, puerto: 8079, gpu: true }), url = (q) => `interactivos/entrar-celula/sal-foto/index.html?${q}`, J = async (s) => JSON.parse(await A.evalua(`JSON.stringify(${s})`));
let mal = 0; const di = (ok, t) => { console.log(ok ? "bien" : "MAL ", t); if (!ok) mal++; };
const dos = "new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))";
const foto = async (f, format = "jpeg") => { const r = await A.cdp("Page.captureScreenshot", { format, ...(format === "jpeg" ? { quality: 90 } : {}) }); writeFileSync(f, Buffer.from(r.result.data, "base64")); };
const toca = async () => { const [x, y] = await J('(()=>{const r=document.getElementById("b-haz").getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()'); await A.cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] }); await A.cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await A.evalua(dos); };
const cabe = () => J('(()=>{const a=document.querySelector(".abajo"),h=[...document.querySelectorAll(".chapa,.haz,.porque,.boton,.credito")].filter(e=>!e.hidden).map(e=>e.getBoundingClientRect());return h.every(r=>r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight+.5&&r.top>=0)&&a.scrollHeight<=a.clientHeight+1})()');

const lado = () => J('(()=>{const r=document.getElementById("lienzo").getBoundingClientRect();return Math.round(r.height)})()'), aire = () => J('(()=>{const c=document.querySelector(".chapa").getBoundingClientRect().bottom,h=[...document.querySelectorAll(".haz,.porque")].find(e=>!e.hidden).getBoundingClientRect().top;return h-c>=8})()');

// 1 · cuadros por segundo en ligera, sin captura: la página anda sola mientras la sal actúa
await A.abrir(url("calidad=ligera"), { ancho: 433, alto: 936, dpr: 2.5, movil: true, listo: "!!window.__sal" });
await toca(); const f = JSON.parse(await A.evalua('new Promise(r=>{const t=[];const q=(a)=>{t.push(a);t.length<300?requestAnimationFrame(q):r(JSON.stringify(t))};requestAnimationFrame(q)})'));
const d = f.slice(1).map((v, i) => v - f[i]).sort((a, b) => a - b); console.log(`ligera, 433: ${(1000 * d.length / (f.at(-1) - f[0])).toFixed(1)} cuadros por segundo; el peor cuadro ${d.at(-1).toFixed(0)} ms`);
for (const c of ["ligera", "alta"]) { await A.abrir(url(`captura&calidad=${c}`), { ancho: 433, alto: 936, dpr: 2.5, movil: true, listo: "!!window.__sal" }); await toca(); console.log(c, "ms por cuadro, dibujo completo:", await J('(()=>{const g=__sal.gl,q=new Uint8Array(4),t=[];for(let i=0;i<60;i++){const a=performance.now();__sal.avanza(.05);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,q);t.push(performance.now()-a)}t.sort((a,b)=>a-b);return [t[30],t[58]].map(x=>+x.toFixed(2))})()')); }

// 2 · el video
await A.abrir(url("captura&calidad=alta"), { ancho: 433, alto: 936, dpr: 2, movil: true, listo: "!!window.__sal" });
let k = 0; const cuadro = async () => { await A.evalua(`(()=>{__sal.avanza(${1 / FPS});return ${dos}})()`); await foto(`${dir}/${String(k++).padStart(4, "0")}.jpg`); }, deja = async (s) => { for (let i = 0; i < s * FPS; i++) await cuadro(); }, hasta = async (p) => { let i = 0; while ((await J("__sal.estado()")).paso !== p && i++ < 24 * FPS) await cuadro(); };
await foto(`${SAL}/433-0-foto.png`, "png"); const L0 = await lado(); di(await cabe(), "433 al empezar: todo cabe"); await deja(1.2); await toca(); di(await J('document.getElementById("chapa").classList.contains("modelo")'), "al tocar, el letrero ya dice que es un modelo");
await deja(4); await foto(`${SAL}/433-1-a-media.png`, "png"); await hasta("despegada"); await deja(3); await foto(`${SAL}/433-2-despegada.png`, "png"); di(await cabe() && await aire() && await lado() === L0, "433 despegada: todo cabe, con aire, y la foto no cambió de tamaño");
await toca(); await deja(3); await foto(`${SAL}/433-3-volviendo.png`, "png"); await hasta("foto"); await deja(2.5); await foto(`${SAL}/433-4-final.png`, "png"); di((await J("__sal.estado()")).paso === "foto", "con agua de la llave volvió a la foto"); di(await cabe() && await aire() && await lado() === L0, "433 al final: todo cabe, con aire, y la foto no cambió de tamaño");
console.log(k, "cuadros"); const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", `${dir}/%04d.jpg`, "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-movflags", "+faststart", `${SAL}/sal-sobre-foto-433.mp4`]); if (r.status) console.log(String(r.stderr));

// 3 · otras pantallas, ya despegada
for (const [ancho, alto, dpr, movil] of [[360, 640, 2, true], [1366, 768, 1, false], [1920, 1080, 1, false]]) {
  await A.abrir(url("captura&calidad=alta"), { ancho, alto, dpr, movil, listo: "!!window.__sal" }); const L1 = await lado(); await A.evalua('document.getElementById("b-haz").click(),true'); await A.evalua('(()=>{for(let i=0;i<900&&__sal.estado().paso==="sale";i++)__sal.modelo.t,__sal.avanza(1/30);return true})()'); await A.w(700); await foto(`${SAL}/${ancho}-despegada.png`, "png"); di(await cabe() && await aire() && await lado() === L1, `${ancho}: todo cabe, con aire, y la foto no cambió de tamaño`);
}
if (A.consola.length) console.log("consola:", A.consola.slice(0, 6).join(" | ")); console.log(mal ? `${mal} MAL` : "TODO BIEN");
await A.cerrar();
