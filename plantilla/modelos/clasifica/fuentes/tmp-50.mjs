// temporal: 50 toques en «Mi cuaderno» en condiciones distintas
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";
import { join, dirname } from "node:path"; import { fileURLToPath } from "node:url"; import { tmpdir } from "node:os";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const A = await arrancar({ raiz: RAIZ, salida: join(tmpdir(), "carril-D", "cuaderno50"), puerto: 8071 });
await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: `window.__ev=[];for(const n of ["pointerdown","pointerup","pointercancel","touchcancel","click","contextmenu"])addEventListener(n,(e)=>{__ev.push([Math.round(performance.now()),n,(e.target.id||e.target.className||e.target.nodeName||"").toString().slice(0,40),Math.round(e.clientX||0),Math.round(e.clientY||0)]);if(__ev.length>60)__ev.shift()},{capture:true,passive:true});` });
const lugar = (s) => A.evalua(`(()=>{const e=document.querySelector(${JSON.stringify(s)});if(!e||!e.getClientRects().length)return null;const r=e.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2,q=document.elementFromPoint(x,y);return{x,y,encima:q&&(q.id||q.className||q.nodeName),libre:!!q&&(q===e||e.contains(q))}})()`);
const abierto = () => A.evalua(`!!document.querySelector("dialog.cv-amatl[open]")`);
const hasta = async (f, ms = 5000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await f()) return true; await A.w(50); } return false; };
const abajo = () => A.evalua(`(()=>{const m=document.getElementById("mesa");m.scrollTo({top:m.scrollHeight,behavior:"instant"})})()`);
const COND = ["quieto", "aviso visible", "aviso que se va", "tras guardar", "tras desplazar con el dedo", "aviso que llega a medio toque", "aviso que se va a medio toque"];
for (const freno of [1, 6]) for (const [ancho, alto] of [[390, 844], [360, 640]]) {
  await A.cdp("Emulation.setCPUThrottlingRate", { rate: freno });
  let mal = 0;
  await A.abrir("clasifica/index.html?captura=1", { ancho, alto, dpr: 3, listo: "!!window.__clasifica&&!!document.getElementById('empezar')" });
  await A.evalua(`document.getElementById("empezar").click()`); await hasta(() => A.evalua("__clasifica.listo()")); await A.w(500);
  await A.evalua(`document.querySelector(".kit-bienvenida")?.remove();(()=>{const c=__clasifica;const d=Object.keys(c.lugar());c.irA("grupos");d.slice(0,6).forEach((o)=>c.poner(o,1));c.irA("grupos")})()`).catch((e) => console.log("poner:", e.message)); await A.w(8000);
  const cuenta = {};
  for (let k = 0; k < 50; k++) {
    const c = COND[k % COND.length]; await abajo(); await A.w(120);
    if (c === "aviso visible" || c === "aviso que se va a medio toque") { await A.evalua(`__clasifica.aviso("Un aviso largo que ocupa sus dos renglones en el celular, como los de verdad.",60000)`); await A.w(400); await abajo(); await A.w(200); }
    if (c === "aviso que se va") { await A.evalua(`__clasifica.aviso("Un aviso que se va solo.",300)`); await A.w(280); }
    if (c === "tras guardar") { const g = await lugar("#b-guardar"); await A.toque(g.x, g.y, 0); }
    if (c === "tras desplazar con el dedo") { await A.puntero("abajo", ancho / 2, 420); for (let i = 1; i < 5; i++) await A.puntero("mover", ancho / 2, 420 - i * 40); await A.puntero("arriba", ancho / 2, 260); await A.w(150); }
    const p = await lugar("#b-cuaderno"); if (!p) { console.log("sin lugar", c); mal++; continue; }
    await A.evalua("__ev.length=0");
    if (/medio toque/.test(c)) { await A.puntero("abajo", p.x, p.y); await A.evalua(c.includes("llega") ? `__clasifica.aviso("Un aviso largo que llega justo ahora y ocupa dos renglones en el celular.",60000)` : `document.getElementById("aviso-cerrar").click()`); await A.w(90); await A.puntero("arriba", p.x, p.y); }
    else await A.toque(p.x, p.y, 0);
    const ok = await hasta(abierto, 4000), t = cuenta[c] ||= [0, 0]; t[ok ? 0 : 1]++;
    if (!ok) { mal++; console.log("NO ABRIÓ", k, c, JSON.stringify(p), JSON.stringify(await lugar("#b-cuaderno")), JSON.stringify(await A.evalua("__ev"))); }
    else { await A.w(k % 2 ? 0 : 300); const l = await lugar("dialog.cv-amatl [data-a=cerrar]"); await A.toque(l.x, l.y, 0); if (!await hasta(async () => !(await abierto()), 3000)) { console.log("no cerró", k); await A.evalua(`document.querySelector("dialog.cv-amatl").close()`); } }
    await A.evalua(`document.getElementById("aviso").hidden||document.getElementById("aviso-cerrar").click()`); await A.w(150);
  }
  console.log(`freno ${freno} · ${ancho}: ${mal} mal de 50`, JSON.stringify(cuenta));
  // recién cargada, sin ?captura, con el misterio
  let malr = 0;
  for (let k = 0; k < 8; k++) {
    await A.cdp("Page.navigate", { url: `http://localhost:${8071 + +(process.env.TURNO_DESFASE || 0)}/clasifica/index.html?n=${k}` });
    await hasta(() => A.evalua(`!!window.__clasifica&&document.readyState==="complete"`).catch(() => false), 20000);
    for (const s of ["#empezar", "MISTERIO", "BIENVENIDA", "#vistas button[data-vista=grupos]", "#b-cuaderno"]) {
      if (s === "MISTERIO" || s === "BIENVENIDA") { await A.w(700); await A.evalua(`document.querySelector(".kit-bienvenida")?.remove()`); const b = await A.evalua(`[...document.querySelectorAll("button")].filter((x)=>x.getClientRects().length&&/explorar|cuenta/i.test(x.textContent)).map((x)=>{const r=x.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,t:x.textContent}})[0]||null`); if (b) await A.toque(b.x, b.y, 300); continue; }
      if (s === "#b-cuaderno") await abajo();
      await hasta(() => lugar(s), 8000); const p = await lugar(s); if (!p) { console.log("falta", s); break; }
      if (s === "#b-cuaderno") { await A.evalua("__ev.length=0"); if (k === 0) await A.foto(`recien-${freno}-${ancho}.png`); } await A.toque(p.x, p.y, s === "#b-cuaderno" ? 0 : 60);
      if (s === "#b-cuaderno" && !(await hasta(abierto, 4000))) { malr++; console.log("RECIÉN NO ABRIÓ", k, JSON.stringify(p), JSON.stringify(await lugar(s)), JSON.stringify(await A.evalua("__ev"))); }
    }
  }
  console.log(`freno ${freno} · ${ancho}: recién cargada ${malr} mal de 8`);
}
A.cerrar(); process.exit(0);
