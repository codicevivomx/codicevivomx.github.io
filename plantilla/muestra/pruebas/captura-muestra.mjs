// Capturas y video de la muestra, en vivo y con el dedo de verdad. Abre Chrome: con turno.
//   CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs captura-muestra "node plantilla/muestra/pruebas/captura-muestra.mjs <salida> <orden.json>"
// orden.json: [{ n, w, h, movil, dpr, quieto, cinta: true, pasos: [["baja", pantallas, seg] | ["hacia", "id", paso, seg] | ["ve", centésimas desde el acto, "id"] | ["js", código] | ["toca", selector] | ["espera", seg] | ["foto", nombre] | ["juega"]] }]
// Adentro de la práctica abierta: ["en", selector] lo toca (con «a >>> b» entra a una raíz aparte) · ["punto", x, y] toca en partes de la pantalla · ["punto", código] toca donde diga · ["arrastra", x0, y0, x1, y1, seg] · ["jala", selector, dx, dy, seg] desde ese control · ["hasta", código, seg] espera a que se cumpla
// Si el archivo cambia en los 50 s siguientes, corre lo nuevo sin soltar el turno (tope 8 min).
import { appendFileSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs"; import { join } from "node:path"; import { spawnSync } from "node:child_process"; import { fileURLToPath } from "node:url";
import { arrancar } from "../../modelos/kit-instrumentos/fuentes/probador.mjs"; import { juega } from "./juega-probeta.mjs";
const [salida, orden] = process.argv.slice(2); mkdirSync(salida, { recursive: true }); const A = await arrancar({ raiz: fileURLToPath(new URL("../../..", import.meta.url)), puerto: 8056, salida, gpu: true }), t0 = Date.now();
// ?mide: apunta qué llamada a la tarjeta tarda más de 30 ms (en la página y en la práctica) y cuándo se piden los sombreadores. ?frio: les mete un número nuevo, para que se preparen como la primera vez
await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: `{const q=(()=>{try{return top.location.search}catch{return""}})(),G=WebGL2RenderingContext.prototype;
if(q.includes("frio")){const s0=G.shaderSource,k=(9999+Math.random()*9e5).toFixed(3);G.shaderSource=function(s,t){const i=t.lastIndexOf("}"),v=this.getShaderParameter(s,this.SHADER_TYPE)===this.VERTEX_SHADER;s0.call(this,s,t.slice(0,i)+(v?"if(gl_Position.w<-"+k+")gl_Position.x+=1.;":"if(gl_FragCoord.x<-"+k+")discard;")+t.slice(i))}}
if(q.includes("mide")){const L=top.__gl||=[],ya=()=>Math.round(performance.timeOrigin+performance.now()-top.performance.timeOrigin),de=location.pathname.split("/").at(-2);for(const n in Object.getOwnPropertyDescriptors(G)){const d=Object.getOwnPropertyDescriptor(G,n);if(typeof d.value!=="function")continue;const f=d.value;G[n]=function(...a){const t=performance.now(),r=f.apply(this,a),dt=performance.now()-t;if(dt>30)L.push([ya(),de,n,Math.round(dt)]);else if(n==="linkProgram")L.push([ya(),de,n]);return r}}}}` });
const dice = (...x) => { console.log(...x); appendFileSync(join(salida, "registro.txt"), x.join(" ") + "\n"); }, jpg = async () => Buffer.from((await A.cdp("Page.captureScreenshot", { format: "jpeg", quality: 90 })).result.data, "base64");
// La grabación: Chrome manda cada cuadro que pinta. Con fotos seguidas salía a tirones y movía los toques.
async function graba(dir) {
  rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true }); const p = (await (await fetch("http://127.0.0.1:9392/json")).json()).find((x) => x.type === "page"), ws = new WebSocket(p.webSocketDebuggerUrl), C = []; let id = 0;
  const manda = (method, params = {}) => ws.send(JSON.stringify({ id: ++id, method, params })); await new Promise((r) => ws.addEventListener("open", r));
  ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.method !== "Page.screencastFrame") return; manda("Page.screencastFrameAck", { sessionId: m.params.sessionId }); writeFileSync(join(dir, String(C.length).padStart(4, "0") + ".jpg"), Buffer.from(m.params.data, "base64")); C.push(m.params.metadata.timestamp * 1000); });
  manda("Page.startScreencast", { format: "jpeg", quality: 88 }); return { C, async para() { manda("Page.stopScreencast"); await A.w(300); ws.close(); } };
}
const MARCO = 'document.querySelector("#practica iframe.va")', adentro = async (x) => JSON.parse(await A.evalua(`JSON.stringify((${MARCO}.contentWindow.eval(${JSON.stringify(x)}))??null)`));
const HONDO = (s) => s.split(" >>> ").map((q, i) => (i ? ".shadowRoot" : "document") + `.querySelector(${JSON.stringify(q)})`).join(""), medio = (s) => adentro(`(()=>{const e=${HONDO(s)},r=e?.getBoundingClientRect();return r&&r.width?[r.left+r.width/2,r.top+r.height/2]:null})()`);
async function dedo(x0, y0, x1, y1, seg = 0.6) { const n = Math.max(6, Math.round(seg * 60)); await A.puntero("abajo", x0, y0); for (let k = 1; k <= n; k++) { await A.puntero("mover", x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n); await A.w(12); } await A.puntero("arriba", x1, y1); await A.w(120); }
async function una(T) {
  A.consola.length = 0; const w = T.w || 433, h = T.h || 936, dir = join(salida, T.n + "-cinta"); await A.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: T.quieto ? "reduce" : "no-preference" }] });
  try {
    if (T.limpia) { await A.cdp("Page.navigate", { url: "about:blank" }); await A.w(500); await A.cdp("Storage.clearDataForOrigin", { origin: "http://localhost:8056", storageTypes: "local_storage" }); }      // como la primera visita: la portada se arma
    const a0 = Date.now(); await A.abrir((T.pagina || "plantilla/muestra/index.html") + (T.consulta || ""), { ancho: w, alto: h, movil: T.movil ?? w < 700, dpr: T.dpr || (w < 700 ? 2 : 1), listo: "!!(window.__muestra||window.__lab)" }); dice(T.n, "lista en", Date.now() - a0, "ms · primer dibujo", await A.evalua("Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime||0)"), "ms");
    if (T.escala) await A.cdp("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: T.dpr, mobile: true, scale: T.escala });      // la grabación sale en px de CSS: así sale más grande
    const toma = T.cinta ? await graba(dir) : null, C = toma?.C || []; let falla = null;
    const foto = async (n) => writeFileSync(join(salida, `${T.n}-${n}.jpg`), await jpg());
    const marco = async () => JSON.parse(await A.evalua(`(()=>{const r=${MARCO}.getBoundingClientRect();return JSON.stringify([r.left,r.top,r.width,r.height])})()`));
    try { for (const [que, a, b, c, d, e] of T.pasos) {
      if (que === "espera") await A.w(a * 1000);
      else if (que === "js") { const r = await A.evalua(`(async()=>{${a}})()`); if (r != null) dice("  ", typeof r === "string" ? r : JSON.stringify(r)); }
      else if (que === "baja") await A.evalua(`(async()=>{const y=scrollY,d=${a}*innerHeight,T=${(b || 1) * 1000},t0=performance.now();await new Promise(r=>{const f=()=>{const p=Math.min(1,(performance.now()-t0)/T);scrollTo({top:y+d*(p*p*(3-2*p)),behavior:"instant"});p<1?requestAnimationFrame(f):r()};f()});return 1})()`);
      else if (que === "hacia") await A.evalua(`(async()=>{const y=scrollY,Y=__muestra.lugar("${a}",${b}),T=${(c || 1.4) * 1000},t0=performance.now();await new Promise(r=>{const f=()=>{const p=Math.min(1,(performance.now()-t0)/T);scrollTo({top:y+(Y-y)*(p*p*(3-2*p)),behavior:"instant"});p<1?requestAnimationFrame(f):r()};f()});return 1})()`);
      else if (que === "ve") await A.evalua(`(()=>{const e=document.getElementById("${b || ""}"),l=document.querySelector(".fija").offsetHeight/100;scrollTo({top:(e?e.getBoundingClientRect().top+scrollY:0)+${a}*l,behavior:"instant"});return 1})()`);
      else if (que === "toca") { const r = JSON.parse(await A.evalua(`(()=>{const r=document.querySelector(${JSON.stringify(a)}).getBoundingClientRect();return JSON.stringify([r.left+r.width/2,r.top+r.height/2])})()`)); await A.toque(r[0], r[1], 100); }
      else if (que === "foto") await foto(a);
      else if (que === "en" || que === "jala") { const q = await medio(a); if (!q) throw new Error("no se ve " + a); const [x, y] = await marco(); if (que === "en") await A.toque(q[0] + x, q[1] + y, 100); else await dedo(q[0] + x, q[1] + y, q[0] + x + b, q[1] + y + c, d); }
      else if (que === "punto") { const [x, y, W, H] = await marco(), q = typeof a === "string" ? await adentro(a) : [a * W, b * H]; await A.toque(q[0] + x, q[1] + y, 100); }
      else if (que === "arrastra") { const [x, y, W, H] = await marco(); await dedo(x + a * W, y + b * H, x + c * W, y + d * H, e); }
      else if (que === "hasta") { const t = Date.now(); while (!(await adentro(a).catch(() => false))) { if (Date.now() - t > (b || 10) * 1000) throw new Error("no llegó a: " + a); await A.w(80); } }
      else if (que === "juega") await juega(A, foto, dice);
    } } catch (e) { falla = e; if (T.cinta) await foto("falla"); }
    await toma?.para();
    if (C.length > 2) { writeFileSync(join(dir, "lista.txt"), C.map((t, i) => [t, i]).sort((a, b) => a[0] - b[0]).map(([t, i], k, O) => `file '${String(i).padStart(4, "0")}.jpg'\nduration ${(((O[k + 1]?.[0] ?? t + 60) - t) / 1000).toFixed(3)}`).join("\n")); const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-i", join(dir, "lista.txt"), "-vf", "fps=30,scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-crf", "22", "-preset", "fast", "-pix_fmt", "yuv420p", "-movflags", "+faststart", join(salida, T.n + ".mp4")]); dice("  cinta:", C.length, "cuadros en", ((C.at(-1) - C[0]) / 1000).toFixed(1), "s", String(r.stderr).slice(0, 300)); }
    if (falla) throw falla; dice("  ", JSON.stringify(await A.evalua("JSON.stringify(window.__muestra?.ver())")));
  } catch (e) { dice(T.n, "FALLA", e.message.slice(0, 700)); }
  if (A.consola.length) dice("  consola:", [...new Set(A.consola)].slice(0, 6).join(" | ").slice(0, 1500));
}
let visto = 0, ocioso = Date.now(); while (Date.now() - t0 < 480000 && Date.now() - ocioso < (+process.env.OCIO || 50000)) { const m = statSync(orden).mtimeMs; if (m !== visto) { visto = m; let L = []; try { L = JSON.parse(readFileSync(orden, "utf8")); } catch { dice("orden mal escrita"); } for (const T of L) await una(T); dice("LISTO", new Date().toISOString().slice(11, 19)); ocioso = Date.now(); } await A.w(700); }
await A.cerrar?.(); process.exit(0);
