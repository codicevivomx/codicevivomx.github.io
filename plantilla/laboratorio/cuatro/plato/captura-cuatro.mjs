// Graba los clips y toma las capturas de las cuatro pruebas. Siempre con el semáforo:
//   CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs captura-cuatro "node plantilla/laboratorio/cuatro/plato/captura-cuatro.mjs <carpeta> <tarea> ..."
//   ver:<escena>:<h|v>:<segundos,…>   clip:<escena>:<h|v>[:desde:hasta]   recorte:<pieza>:<giro>   dia:<h|v>:<desde>:<hasta>[:ver]   pagina:<ancho>x<alto>:<consulta>[:<js>]
// DIA_CLARO=<carpeta con la rama historia/estilos-3d sacada con git archive>, solo para «dia».
import { fileURLToPath } from "node:url"; import { spawn } from "node:child_process"; import { writeFileSync } from "node:fs"; import { join } from "node:path";
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
const [salida, ...tareas] = process.argv.slice(2), dia = tareas.some((t) => t.startsWith("dia:")), raiz = dia ? process.env.DIA_CLARO : fileURLToPath(new URL("../../../..", import.meta.url)), A = await arrancar({ raiz, puerto: 8056, salida, gpu: true });
const FPS = 24, TAM = { h: { ancho: 1280, alto: 720 }, v: { ancho: 540, alto: 1080 } }, jpg = (s) => Buffer.from(s.split(",")[1], "base64");
/** Cuadros .jpg por la tubería de ffmpeg → mp4 y su primera imagen. */
const graba = (nombre, llave) => { const f = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-", "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-pix_fmt", "yuv420p", "-movflags", "+faststart", ...(llave ? ["-force_key_frames", llave] : []), join(salida, nombre + ".mp4")], { stdio: ["pipe", "inherit", "inherit"] }), fin = new Promise((r) => f.on("close", r)); return { async pon(b) { if (!f.stdin.write(b)) await new Promise((r) => f.stdin.once("drain", r)); }, async fin() { f.stdin.end(); await fin; } }; };
for (const t of tareas) {
  const [que, ...p] = t.split(":"); A.consola.length = 0; const t0 = Date.now();
  try {
    if (que === "ver" || que === "clip") {
      const [n, f, a, b] = p; await A.abrir("plantilla/laboratorio/cuatro/plato/", { ...TAM[f], movil: false, dpr: 1, listo: "!!window.__plato" }); const dura = await A.evalua(`__plato.poner(${JSON.stringify(n)})`), N = Math.round(dura * FPS);
      if (que === "ver") { const S = a.split(",").map((s) => Math.round(+s * FPS)), tope = Math.max(...S); for (let i = 0; i <= tope; i++) { const s = await A.evalua(S.includes(i) ? `__plato.cuadro(${1 / FPS})` : `(__plato.cuadro(${1 / FPS}),0)`); if (S.includes(i)) writeFileSync(join(salida, `${n}-${f}-${(i / FPS).toFixed(1)}.jpg`), jpg(s)); } }
      else { const de = Math.round(+(a || 0) * FPS), hasta = b ? Math.round(+b * FPS) : N, nombre = a ? `${n}-${a}-${f}` : `${n}-${f}`, G = graba(nombre, n.startsWith("mesa") ? "3" : n === "salon" ? "4,7,11,14" : ""); for (let i = 0; i < hasta; i++) { const s = jpg(await A.evalua(`__plato.cuadro(${1 / FPS})`)); if (i < de) continue; const foto = i === de ? nombre : n.startsWith("mesa") && i === hasta - 1 ? `${n}-fin-${f}` : n === "salon" && [2, 9, 16].includes(i / FPS) ? `salon-${(i / FPS - 2) / 7}-${f}` : ""; if (foto) writeFileSync(join(salida, foto + ".jpg"), s); await G.pon(s); } await G.fin(); }
    } else if (que === "recorte") {
      const [n, g] = p; await A.abrir("plantilla/laboratorio/cuatro/plato/", { ancho: 1000, alto: 1000, movil: false, dpr: 1, listo: "!!window.__plato" }); const r = await A.evalua(`__plato.recorte(${JSON.stringify(n)}, ${g})`); writeFileSync(join(salida, n + ".png"), jpg(r.png)); console.log(n, "mide de ancho", r.metros.toFixed(4), "m");
    } else if (que === "dia") {
      const [f, a, b, solo] = p; await A.abrir("historia/tenochtitlan/dia-claro/?captura&nivel=deluxe", { ...TAM[f], movil: false, dpr: 1, listo: `!!window.__dia && __dia.estado().fase === "lista"` });
      for (let i = 0; i < 200; i++) { if (await A.evalua("(()=>{const d=window.__dia?.d;if(!d?.listo)return false;for(let i=0;i<40;i++)d.cola.shift()?.();return d.partes===d.J.partes.length})()")) break; await A.w(200); }
      const pinta = (s, i) => A.evalua(`(()=>{const d=__dia.d;for(let v=0;v<${i ? 1 : 30};v++)d.cuadro({t:${s},gira:0,alza:0,reloj:${40 + s},d:${1 / FPS}});return document.querySelector("#lienzo").toDataURL("image/jpeg",0.95)})()`);
      if (solo) for (const s of [a, b]) writeFileSync(join(salida, `dia-${f}-${s}.jpg`), jpg(await pinta(+s, 0)));
      else { const G = graba(`tenochtitlan-${a}-${f}`), N = Math.round((b - a) * FPS); for (let i = 0; i < N; i++) { const s = jpg(await pinta(+a + i / FPS, i)); if (!i) writeFileSync(join(salida, `tenochtitlan-${a}-${f}.jpg`), s); await G.pon(s); } await G.fin(); }
    } else {
      const [m, q, ...js] = p, [w, h] = m.split("x").map(Number), quieto = q.includes("quieto"); await A.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: quieto ? "reduce" : "no-preference" }] });
      await A.abrir(`plantilla/laboratorio/cuatro/?${q}`, { ancho: w, alto: h, movil: w < 700, dpr: w < 700 ? 2 : 1, listo: "!!window.__cuatro" }); if (js.length) { await A.evalua(js.join(":")); await A.w(1600); } await A.w(1200); const n = `${m}-${q.replace(/\W+/g, "-")}${js.length ? "-" + js.join("").replace(/\W+/g, "").slice(-16) : ""}`; await A.foto(n + ".png");
      console.log(t, await A.evalua(`(()=>{const v=[...document.querySelectorAll("button,a,input")].filter(e=>e.checkVisibility({visibilityProperty:true,opacityProperty:true})&&!e.closest("[inert]")).map(e=>[e,e.getBoundingClientRect()]).filter(([e,r])=>r.width&&r.right>0&&r.left<innerWidth);const chico=v.filter(([e,r])=>r.width<43.9||r.height<43.9).map(([e,r])=>(e.textContent||e.ariaLabel).trim().slice(0,20)+" "+Math.round(r.width)+"x"+Math.round(r.height)),corta=[...document.querySelectorAll("h1,h2,p,button,a,span,small,b")].filter(e=>e.checkVisibility()&&e.scrollWidth>e.clientWidth+1&&e.clientWidth&&getComputedStyle(e).overflowX!=="visible").map(e=>e.textContent.slice(0,30));return JSON.stringify({chico,corta,desborda:document.documentElement.scrollWidth>innerWidth,kb:Math.round(performance.getEntriesByType("resource").reduce((s,r)=>s+r.encodedBodySize,0)/1024)})})()`));
    }
  } catch (e) { console.log(t, "FALLA", e.message.slice(0, 600)); }
  console.log(t, ((Date.now() - t0) / 1000).toFixed(1) + " s", [...new Set(A.consola)].slice(0, 4).join(" | ").slice(0, 700));
}
A.cerrar?.(); process.exit(0);
