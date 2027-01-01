// B-espejo-topes.mjs <copia> <salida> — microscopio de verdad a 433 (DPR 3), una pestaña (las de atrás no atienden el mouse). En cada foto: entrada y dos topes con arrastre
// de mouse; ahí se pinta la foto con y sin copias en espejo y se compara pixel por pixel. Después, sin foto: qué se ve al bajar de objetivo con Foto puesto.
import { createServer } from "node:http"; import { readFile, writeFileSync, mkdirSync } from "node:fs"; import { extname, join } from "node:path"; import { pathToFileURL } from "node:url";
const [, , COPIA, SALE] = process.argv, PL = join(COPIA, "plantilla"), K = join(PL, "modelos/kit-instrumentos/fuentes/");
const { abrirChrome } = await import(pathToFileURL(K + "chrome-temporal.mjs").href), { rutaServida } = await import(pathToFileURL(K + "ruta-servida.mjs").href);
const PU = 8079, CDP = 9479, w = (m) => new Promise((r) => setTimeout(r, m)); mkdirSync(SALE, { recursive: true });
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const srv = createServer((q, r) => readFile(rutaServida(PL, q.url), (e, d) => { r.writeHead(e ? 404 : 200, { "Content-Type": T[extname(q.url.split("?")[0])] || "application/octet-stream" }); r.end(e ? "" : d); })).listen(PU);
const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${CDP}`, "--hide-scrollbars", "about:blank"]), t0 = Date.now(), AUM = ["4x", "10x", "40x", "100x"];
const cola = (process.env.TAREAS || "cebolla:1,hoja:2,maguey:1,sangre:2,diatomeas:2,cebolla:2,hoja:3,maguey:2,sangre:3,diatomeas:1,cebolla:3,raiz:1,maguey:3,diatomeas:3,raiz:2,sin:cebolla,sin:sangre,sin:maguey,sin:hoja,parcentra:diatomeas").split(",");
async function pestana() {
  const p = (await (await fetch(`http://127.0.0.1:${CDP}/json`)).json()).find((x) => x.type === "page"), ws = new WebSocket(p.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener("open", r));
  let n = 0; const es = new Map(); ws.addEventListener("message", (e) => { const d = JSON.parse(e.data); es.get(d.id)?.(d); es.delete(d.id); if (d.method === "Runtime.exceptionThrown") { console.log("ERROR de la página", d.params.exceptionDetails.exception?.description?.slice(0, 300)); process.exitCode = 1; } });
  const cdp = (method, params = {}) => new Promise((r) => { es.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })); }), ev = async (x) => { const r = (await cdp("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true })).result; if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description); return r.result.value; };
  const hasta = async (x, q) => { const t = Date.now(); while (!(await ev(x).catch(() => false))) { if (Date.now() - t > 30000) throw Error("no llegó: " + q); await w(80); } };
  const quieto = async () => { let a = "", t = Date.now(); const i = t; while (Date.now() - t < 700) { if (Date.now() - i > 30000) throw Error("no se queda quieto"); const b = await ev('document.getElementById("campo").toDataURL("image/webp",.5)'); if (b !== a) { a = b; t = Date.now(); } await w(120); } };
  const foto = async (f) => writeFileSync(join(SALE, f + ".png"), Buffer.from((await ev('document.getElementById("campo").toDataURL("image/png")')).split(",")[1], "base64"));
  const pantalla = async (f) => writeFileSync(join(SALE, f + ".png"), Buffer.from((await cdp("Page.captureScreenshot", { format: "png" })).result.data, "base64"));
  const carro = async () => JSON.parse(await ev("JSON.stringify([__demo.E.carroX*1e6,__demo.E.carroY*1e6])"));
  for (const d of ["Runtime", "Page"]) await cdp(d + ".enable"); await cdp("Emulation.setDeviceMetricsOverride", { width: 433, height: 936, deviceScaleFactor: 3, mobile: true });
  const abre = async (id, k) => {
    await cdp("Page.navigate", { url: `http://localhost:${PU}/interactivos/microscopio-demo/index.html?fuente&captura=ocular&k=${k}&m=${id}&calidad=alta` }); await w(200);
    await hasta(`!!window.__demo&&__demo.modo()==="ocular"&&__demo.E.muestra==="${id}"&&document.getElementById("campo").clientWidth>0&&!!__demo.laminilla()`, id);
    await ev("__demo.ponerEstilo(1)"); await ev('document.getElementById("o-estilo").click()'); await hasta('document.getElementById("o-estilo-txt").textContent==="Foto"', "Foto"); await w(200);
    await ev(`(()=>{const E=__demo.E;E.intensidad=.77;E.platina=0;E.micro=0;E.polvo=false;E.aceite=${k === 3};__demo.cambio()})()`); await quieto();
  };
  const arrastra = async (sx, sy) => {
    const c = JSON.parse(await ev('(()=>{const r=document.getElementById("campo").getBoundingClientRect();return JSON.stringify([r.x+r.width/2,r.y+r.height/2,r.width*.3])})()')); let a = null;
    for (let i = 0; i < 24; i++) { const x0 = c[0] + sx * c[2], y0 = c[1] + sy * c[2], x1 = c[0] - sx * c[2], y1 = c[1] - sy * c[2], m = (type, x, y, b = 1) => cdp("Input.dispatchMouseEvent", { type, x, y, button: "left", buttons: b, clickCount: 1 });
      await m("mousePressed", x0, y0); for (let k = 1; k <= 4; k++) await m("mouseMoved", x0 + (x1 - x0) * k / 4, y0 + (y1 - y0) * k / 4); await m("mouseReleased", x1, y1, 0); await w(40); const b = await carro(); if (i > 2 && a && Math.hypot(a[0] - b[0], a[1] - b[1]) < .01) break; a = b; }
    await quieto(); return carro();
  };
  // con y sin copias en espejo, aquí mismo: cuántos pixeles del círculo cambian
  const copias = (id, fov) => ev(`import("./celulas.js").then(async(C)=>{const m=C.muestra("${id}"),f=C.fotoDe(m,${fov}),D=900,E=__demo.E,pinta=()=>{const c=document.createElement("canvas");c.width=c.height=D;const g=c.getContext("2d",{willReadFrequently:true});C.dibujarFoto(g,D,m,${fov},E.carroX*1e6,E.carroY*1e6);return g.getImageData(0,0,D,D).data};
    if(!f.tapiz)return "una sola imagen";let a=pinta(),t=Date.now();while(Date.now()-t<600){await new Promise(r=>setTimeout(r,150));const b=pinta();if(b.some((v,i)=>v!==a[i])){a=b;t=Date.now()}}f.tapiz=false;const b=pinta();f.tapiz=true;let n=0;for(let i=0;i<a.length;i+=4){const x=i/4%D-D/2,y=(i/4/D|0)-D/2;if(x*x+y*y<D*D/4&&(a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2]))n++}return n})`);
  const dice = () => ev('JSON.stringify({vista:__demo.vistaEstilo(),boton:document.getElementById("o-estilo-txt").textContent,aviso:[...document.querySelectorAll(".aviso:not([hidden])")].map(x=>x.textContent).join(" | "),otro:document.getElementById("o-verfoto").hidden?"":document.getElementById("o-verfoto").textContent.trim()})');
  const gira = async (k) => { for (let i = 0; i < 9; i++) { if (await ev(`[4,10,40,100][${k}]===__demo.obj()[((Math.round(__demo.E.rev)%4)+4)%4]?.aum`)) break; await ev('document.getElementById("o-revolver").click()'); await w(300); await hasta('!document.getElementById("o-revolver").disabled', 'fin del giro'); await w(300); } await quieto(); };
  for (let t; (t = cola.shift());) {
    const [id, k] = t.split(":"); try {
    if (id === "sin") { const r = []; await abre(k, 2); for (const j of k === "maguey" || k === "cebolla" ? [0] : [1, 0]) { await gira(j); await ev('(()=>{const E=__demo.E;E.platina=0;E.micro=0;__demo.cambio()})()'); await quieto(); r.push(AUM[j] + " " + await dice()); await foto(`sin-${k}-${AUM[j]}`); await pantalla(`sin-${k}-${AUM[j]}-pantalla`); } console.log("sin foto ·", k, r.join("\n   ")); continue; }
    if (id === "parcentra") { await abre(k, 2); const a = await carro(), r = [a]; for (const j of [3, 2]) { await ev(`__demo.E.rev=${j};__demo.E.aceite=${j === 3};__demo.cambio()`); await w(300); await quieto(); r.push(await carro()); } console.log("diatomeas 40→100→40, carro:", JSON.stringify(r.map((c) => c.map(Math.round)))); continue; }
    const fov = [4500, 1800, 450, 180][k], b = `${id}-${AUM[k]}`; await abre(id, +k); await foto(b + "-entra"); const r = [["entra", await carro(), await copias(id, fov)]], F = JSON.parse(await ev(`import("./celulas.js").then(C=>{const f=C.fotoDe(C.MUESTRAS["${id}"],${fov});return JSON.stringify({t:f.tope||null,e:f.entrada||[0,0]})})`));
    if (F.t && Math.hypot(r[0][1][0] - F.e[0], r[0][1][1] - F.e[1]) > 1) throw Error(b + ": no entró en su entrada: " + r[0][1]);
    for (const [l, d] of [["tope", [1, 1]], ["tope2", [-1, -1]], ["tope3", [1, -1]], ["tope4", [-1, 1]]]) { const c = await arrastra(...d); if (F.t ? Math.abs(Math.abs(c[0]) - F.t[0]) > 1 || Math.abs(Math.abs(c[1]) - F.t[1]) > 1 : Math.hypot(...c) < 50) throw Error(b + ": el arrastre no llegó al tope: " + c + " · " + await ev(`(()=>{const r=document.getElementById("campo").getBoundingClientRect(),q=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return [document.visibilityState,document.hasFocus(),q?.id||q?.className,JSON.stringify(r),innerWidth,innerHeight].join(" ")})()`)); await foto(b + "-" + l); r.push([l, c, await copias(id, fov)]); }
    if (r.some((x) => x[2] > 0)) process.exitCode = 1;
    console.log(b, r.map(([l, c, n]) => `${l} ${c.map(Math.round)}: ${n} px`).join(" · "), ((Date.now() - t0) / 1000).toFixed(0) + " s");
    } catch (e) { process.exitCode = 1; console.log("MAL ·", t, e.message); await pantalla("mal-" + t.replace(":", "-")); }
  }
}
try { for (let i = 0; i < 80; i++) { try { await fetch(`http://127.0.0.1:${CDP}/json`); break; } catch { await w(150); } } await pestana(); } catch (e) { console.error(e); process.exitCode = 1; } finally { ch.kill(); srv.close(); await w(300); process.exit(process.exitCode || 0); }
