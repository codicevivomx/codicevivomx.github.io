// Dos clips cortos, cuadro por cuadro y con toques reales de Chrome: «gota» (cae afuera, rodea, el agua sale; y de regreso con
// agua sola) y «movimiento» (tocar, pellizcar, resbalar, volver al centro). El dedo se dibuja encima. También deja fotos sueltas.
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "grabar-entrar" "node plantilla/interactivos/entrar-celula/pruebas/grabar-entrar.mjs <carpeta> [gota,movimiento] [433] [cuadros por segundo] [calidad]"
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
const RAIZ = fileURLToPath(new URL("../../../", import.meta.url)), SAL = process.argv[2], CLIPS = (process.argv[3] || "gota,movimiento").split(","), n = Number(process.argv[4] || 433), FPS = Number(process.argv[5] || 20), CALIDAD = process.argv[6] || "alta";
const [ancho, alto, dpr, movil] = { 360: [360, 640, 2, true], 433: [433, 936, 1.5, true], 1366: [1366, 768, 1, false], 1920: [1920, 1080, 1, false] }[n];
const A = await arrancar({ raiz: RAIZ, salida: SAL, puerto: 8077, gpu: true });
for (const clip of CLIPS) {
  const dir = `${SAL}/${clip}-${n}`; mkdirSync(dir, { recursive: true }); let k = 0, dedos = [];
  await A.abrir(`interactivos/entrar-celula/index.html?${process.env.FUENTE ? "fuente&" : ""}${process.env.EXTRA ? process.env.EXTRA + "&" : ""}captura=1&calidad=${CALIDAD}`, { ancho, alto, dpr, movil, listo: "!!window.__entrar" });
  await A.evalua("__entrar.empezar().then(() => true)");
  await A.evalua(`(()=>{const v={etapa:"dentro",p:1,e:1,foco:0,V:1,modo:"",flujo:0,mira:{yaw:0,pitch:0,avance:.17}};__entrar.poner(v);for(const i of [0,1]){const d=document.createElement("i");d.className="dedo-prueba";d.style.cssText="position:fixed;left:0;top:0;width:44px;height:44px;margin:-22px;border-radius:50%;background:#ffffff59;box-shadow:0 0 0 3px #fff,0 0 12px #000a;pointer-events:none;z-index:9;display:none";document.body.append(d);}return true})()`);
  /** un cuadro: avanza el tiempo, espera a que se vea y lo guarda */
  const cuadro = async () => {
    await A.evalua(`(()=>{__entrar.paso(${1 / FPS});const d=document.querySelectorAll(".dedo-prueba"),q=${JSON.stringify(dedos)};d.forEach((x,i)=>{x.style.display=q[i]?"":"none";if(q[i])x.style.transform="translate("+q[i][0]+"px,"+q[i][1]+"px)"});return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))})()`);
    const r = await A.cdp("Page.captureScreenshot", { format: "jpeg", quality: 88 }); writeFileSync(`${dir}/${String(k++).padStart(4, "0")}.jpg`, Buffer.from(r.result.data, "base64"));
  };
  const deja = async (s) => { for (let i = 0; i < s * FPS; i++) await cuadro(); };
  const estado = async () => JSON.parse(await A.evalua("JSON.stringify(__entrar.estado())"));
  const manda = (tipo) => A.cdp("Input.dispatchTouchEvent", { type: tipo, touchPoints: tipo === "touchEnd" ? [] : dedos.map(([x, y], id) => ({ x, y, id })) });
  const toca = async (x, y, veces = 1) => { for (let i = 0; i < veces; i++) { dedos = [[x, y]]; await manda("touchStart"); await cuadro(); await cuadro(); await manda("touchEnd"); dedos = []; await cuadro(); } };
  const pellizca = async (a, b, s = 0.6) => { const y = alto * 0.42, q = (d) => [[ancho / 2 - d * 0.7, y + d * 0.7], [ancho / 2 + d * 0.7, y - d * 0.7]], m = Math.round(s * FPS); dedos = q(a); await manda("touchStart"); await cuadro(); for (let i = 1; i <= m; i++) { dedos = q(a + ((b - a) * i) / m); await manda("touchMove"); await cuadro(); } await manda("touchEnd"); dedos = []; };
  const arrastra = async (x, y, dx, dy, s = 0.7) => { const m = Math.round(s * FPS); dedos = [[x, y]]; await manda("touchStart"); for (let i = 1; i <= m; i++) { dedos = [[x + (dx * i) / m, y + (dy * i) / m]]; await manda("touchMove"); await cuadro(); } await manda("touchEnd"); dedos = []; };
  const boton = async () => { const [x, y] = JSON.parse(await A.evalua('(()=>{const r=document.getElementById("b-haz").getBoundingClientRect();return JSON.stringify([r.x+r.width/2,r.y+r.height/2])})()')); await toca(x, y); };
  const hasta = async (modo, s) => { for (let t = 0; t < s && (await estado()).modo !== modo; t += 0.5) await deja(0.5); };
  if (clip === "sal") { await deja(0.4); await boton(); await deja(7.5); }
  else if (clip === "gota") { await deja(0.8); await boton(); await hasta("seca", 16); await deja(2); await boton(); await hasta("llena", 14); await deja(1); }
  else {
    await deja(0.6); const nuc = JSON.parse(await A.evalua("JSON.stringify(__entrar.donde())")); await toca(...nuc); await deja(1.7);
    await arrastra(ancho * 0.3, alto * 0.4, ancho * 0.45, 0); await deja(0.4); await pellizca(35, 130); await deja(1.1); await pellizca(35, 130); await deja(1.4);      // hacia la pared: resbala
    await toca(ancho * 0.7, alto * 0.35); await deja(1.4); await pellizca(130, 35); await deja(1); await toca(ancho * 0.5, alto * 0.25, 2); await deja(1.8);
  }
  console.log(clip, n, k, "cuadros", JSON.stringify(await estado()).slice(0, 260));
  const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", `${dir}/%04d.jpg`, "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "21", "-movflags", "+faststart", `${SAL}/${clip}-${n}.mp4`]); if (r.status) console.log(String(r.stderr));
}
if (A.consola.length) console.log("consola:", A.consola.slice(0, 6).join(" | "));
await A.cerrar();
