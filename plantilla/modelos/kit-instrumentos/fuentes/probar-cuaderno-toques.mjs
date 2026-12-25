// «Mi cuaderno» en Clasifica: 50 toques de verdad por tamaño, en siete condiciones. La que fallaba: con la lista en movimiento,
// Chrome usa el toque para detenerla y el botón no recibe «click» (lo resuelve kit/toque-firme.js). También: un toque cuenta una sola vez.
//   node turno.mjs "probar-cuaderno-toques" "node probar-cuaderno-toques.mjs [carpeta]" · RAIZ=<otra copia de interactivos/> · FRENO=6 (cel lento)
import { arrancar } from "./probador.mjs"; import { tmpdir } from "node:os"; import { join } from "node:path";
const RAIZ = process.env.RAIZ || join(import.meta.dirname, "..", "..", "..", "interactivos");
const A = await arrancar({ raiz: RAIZ, salida: process.argv[2] || join(tmpdir(), "carril-D", "cuaderno-toques"), puerto: 8071 });
let total = 0;
await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: `window.__ev=[];for(const n of ["pointerdown","pointerup","pointercancel","touchcancel","click","scroll"])addEventListener(n,(e)=>{if(n==="scroll"&&__ev.at(-1)?.[1]==="scroll")return;__ev.push([Math.round(performance.now()),n,String(e.target.id||e.target.nodeName||"")])},{capture:true,passive:true})` });
const lugar = (s) => A.evalua(`(()=>{const e=document.querySelector(${JSON.stringify(s)});if(!e||!e.getClientRects().length)return null;const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,q=document.elementFromPoint(x,y);return{x:Math.round(x),y:Math.round(y),suyo:!!q&&(e===q||e.contains(q)),encima:q&&(q.id||q.nodeName)}})()`);
const abierto = () => A.evalua(`!!document.querySelector("dialog.cv-amatl[open]")`), hasta = async (f, ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (await f()) return true; await A.w(40); } return false; };
const abajo = () => A.evalua(`(()=>{const m=document.getElementById("mesa");m.scrollTo({top:m.scrollHeight,behavior:"instant"})})()`);
const COND = ["quieto", "tras guardar", "aviso a la vista", "aviso que se va solo", "con la lista en movimiento", "aviso que llega a medio toque", "aviso que se va a medio toque"];
const largo = `__clasifica.aviso("Un aviso largo que ocupa sus dos renglones en el celular, como los de verdad.",60000)`;
for (const [ancho, alto] of [[390, 844], [360, 640]]) {
  await A.cdp("Emulation.setCPUThrottlingRate", { rate: +(process.env.FRENO || 1) });
  await A.abrir("clasifica/index.html?captura=1", { ancho, alto, dpr: 3, listo: "!!window.__clasifica&&!!document.getElementById('empezar')" });
  await A.evalua(`document.getElementById("empezar").click()`); await hasta(() => A.evalua("__clasifica.listo()"), 30000); await A.w(500);
  await A.evalua(`document.querySelector(".kit-bienvenida")?.remove();(()=>{const c=__clasifica,d=Object.keys(c.lugar());c.irA("grupos");d.slice(0,8).forEach((o)=>c.poner(o,1));c.irA("grupos")})()`).catch((e) => console.log("poner:", e.message)); await A.w(1500);
  await A.evalua(`window.__veces=0;document.getElementById("b-cuaderno").addEventListener("click",()=>__veces++)`);
  const cuenta = {}; let mal = 0;
  for (let k = 0; k < 50; k++) {
    const c = COND[k % COND.length]; await abajo(); await A.w(120);
    if (c === "aviso a la vista" || c === "aviso que se va a medio toque") { await A.evalua(largo); await A.w(400); await abajo(); await A.w(150); }
    if (c === "aviso que se va solo") { await A.evalua(`__clasifica.aviso("Un aviso que se va solo.",300)`); await A.w(280); }
    if (c === "tras guardar") { const g = await lugar("#b-guardar"); if (g) await A.toque(g.x, g.y, 0); }
    if (c === "con la lista en movimiento") { await A.puntero("abajo", ancho / 2, alto * .45); for (let i = 1; i < 6; i++) await A.puntero("mover", ancho / 2, alto * .45 + i * 30); await A.puntero("arriba", ancho / 2, alto * .45 + 150); await A.w(30); }
    const p = await lugar("#b-cuaderno"); if (!p) { console.log("sin lugar", c); mal++; continue; }
    await A.evalua("__ev.length=0;__veces=0"); await A.puntero("abajo", p.x, p.y);
    if (c.endsWith("a medio toque")) await A.evalua(c.includes("llega") ? largo : `document.querySelector("#aviso button").click()`);
    await A.w(60); await A.puntero("arriba", p.x, p.y);
    let ok = await hasta(abierto, 2500);
    if (ok) { await A.w(200); const n = await A.evalua("__veces"); if (n !== 1) { ok = false; console.log(`el toque contó ${n} veces`); } } (cuenta[c] ||= [0, 0])[ok ? 0 : 1]++;
    if (!ok) { mal++; console.log("NO ABRIÓ", k, c, JSON.stringify(p), "después", JSON.stringify(await lugar("#b-cuaderno")), JSON.stringify(await A.evalua("__ev"))); }
    else { await A.evalua(`document.querySelector("dialog.cv-amatl").close()`); await hasta(async () => !(await abierto()), 2000); }
    await A.evalua(`document.getElementById("aviso").hidden||document.querySelector("#aviso button").click()`); await A.w(100);
  }
  total += mal; console.log(`  ${mal ? "MAL" : "ok "} ${ancho} × ${alto}: «Mi cuaderno» abrió con un solo toque ${50 - mal} de 50`, JSON.stringify(cuenta));
  await A.foto(`cuaderno-${ancho}.png`);
}
A.cerrar(); console.log(total ? `${total} MAL` : "TODO BIEN"); process.exit(total ? 1 : 0);
