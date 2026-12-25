// Capturas y video de la muestra, en vivo y con el dedo de verdad. Abre Chrome: con turno.
//   CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs captura-muestra "node plantilla/muestra/pruebas/captura-muestra.mjs <salida> <orden.json>"
// orden.json: [{ n, w, h, movil, dpr, quieto, cinta: true, pasos: [["baja", pantallas, seg] | ["ve", centésimas desde el acto, "id"] | ["js", código] | ["toca", selector] | ["espera", seg] | ["foto", nombre] | ["juega"]] }]
// Si el archivo cambia en los 50 s siguientes, corre lo nuevo sin soltar el turno (tope 8 min).
import { appendFileSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs"; import { join } from "node:path"; import { spawnSync } from "node:child_process"; import { fileURLToPath } from "node:url";
import { arrancar } from "../../modelos/kit-instrumentos/fuentes/probador.mjs"; import { juega } from "./juega-probeta.mjs";
const [salida, orden] = process.argv.slice(2); mkdirSync(salida, { recursive: true }); const A = await arrancar({ raiz: fileURLToPath(new URL("../../..", import.meta.url)), puerto: 8056, salida, gpu: true }), t0 = Date.now();
const dice = (...x) => { console.log(...x); appendFileSync(join(salida, "registro.txt"), x.join(" ") + "\n"); }, jpg = async () => Buffer.from((await A.cdp("Page.captureScreenshot", { format: "jpeg", quality: 90 })).result.data, "base64");
async function una(T) {
  A.consola.length = 0; const w = T.w || 433, h = T.h || 936, dir = join(salida, T.n + "-cinta"); await A.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: T.quieto ? "reduce" : "no-preference" }] });
  const C = [];
  try {
    const a0 = Date.now(); await A.abrir("plantilla/muestra/index.html" + (T.consulta || ""), { ancho: w, alto: h, movil: T.movil ?? w < 700, dpr: T.dpr || (w < 700 ? 2 : 1), listo: "!!window.__muestra" }); dice(T.n, "lista en", Date.now() - a0, "ms · primer dibujo", await A.evalua("Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime||0)"), "ms");
    let corre = !!T.cinta; const toma = (async () => { if (!corre) return; rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true }); while (corre) { const t = Date.now(); const j = await jpg(); writeFileSync(join(dir, String(C.length).padStart(4, "0") + ".jpg"), j); C.push(t); } })();
    const foto = async (n) => writeFileSync(join(salida, `${T.n}-${n}.jpg`), await jpg());
    for (const [que, a, b] of T.pasos) {
      if (que === "espera") await A.w(a * 1000);
      else if (que === "js") { const r = await A.evalua(`(async()=>{${a}})()`); if (r != null) dice("  ", typeof r === "string" ? r : JSON.stringify(r)); }
      else if (que === "baja") await A.evalua(`(async()=>{const y=scrollY,d=${a}*innerHeight,T=${(b || 1) * 1000},t0=performance.now();await new Promise(r=>{const f=()=>{const p=Math.min(1,(performance.now()-t0)/T);scrollTo({top:y+d*(p*p*(3-2*p)),behavior:"instant"});p<1?requestAnimationFrame(f):r()};f()});return 1})()`);
      else if (que === "ve") await A.evalua(`(()=>{const e=document.getElementById("${b || ""}"),l=document.querySelector(".fija").offsetHeight/100;scrollTo({top:(e?e.getBoundingClientRect().top+scrollY:0)+${a}*l,behavior:"instant"});return 1})()`);
      else if (que === "toca") { const r = JSON.parse(await A.evalua(`(()=>{const r=document.querySelector(${JSON.stringify(a)}).getBoundingClientRect();return JSON.stringify([r.left+r.width/2,r.top+r.height/2])})()`)); await A.toque(r[0], r[1], 100); }
      else if (que === "foto") await foto(a);
      else if (que === "juega") await juega(A, foto, dice);
    }
    corre = false; await toma;
    if (C.length > 2) { writeFileSync(join(dir, "lista.txt"), C.map((t, i) => `file '${String(i).padStart(4, "0")}.jpg'\nduration ${(((C[i + 1] ?? t + 60) - t) / 1000).toFixed(3)}`).join("\n")); const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-i", join(dir, "lista.txt"), "-vf", "fps=30,scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-crf", "22", "-preset", "fast", "-pix_fmt", "yuv420p", "-movflags", "+faststart", join(salida, T.n + ".mp4")]); dice("  cinta:", C.length, "cuadros en", ((C.at(-1) - C[0]) / 1000).toFixed(1), "s", String(r.stderr).slice(0, 300)); }
    dice("  ", JSON.stringify(await A.evalua("JSON.stringify(__muestra.ver())")));
  } catch (e) { dice(T.n, "FALLA", e.message.slice(0, 700)); }
  if (A.consola.length) dice("  consola:", [...new Set(A.consola)].slice(0, 6).join(" | ").slice(0, 1500));
}
let visto = 0, ocioso = Date.now(); while (Date.now() - t0 < 480000 && Date.now() - ocioso < 50000) { const m = statSync(orden).mtimeMs; if (m !== visto) { visto = m; let L = []; try { L = JSON.parse(readFileSync(orden, "utf8")); } catch { dice("orden mal escrita"); } for (const T of L) await una(T); dice("LISTO", new Date().toISOString().slice(11, 19)); ocioso = Date.now(); } await A.w(700); }
await A.cerrar?.(); process.exit(0);
