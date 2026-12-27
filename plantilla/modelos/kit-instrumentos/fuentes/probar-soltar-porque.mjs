// probar-soltar-porque.mjs — «Soltar» (kit/maitl.js) y «¿Por qué…?» (kit/por-que.js) no se enciman: cerrado, «¿Por qué…?» se esconde; abierto, «Soltar» sube encima del panel
// (25 dic; lo halló C en la balanza). Necesita una pieza que tenga los dos botones.
// uso, con turno: node probar-soltar-porque.mjs [carpeta de capturas] [raíz plantilla/interactivos]     PIEZA=balanza
import { arrancar } from "./probador.mjs";
import { mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const SALIDA = process.argv[2] || join(tmpdir(), "soltar-porque"), RAIZ = process.argv[3] || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"); mkdirSync(SALIDA, { recursive: true });
const PIEZA = process.env.PIEZA || "balanza"; let mal = 0; const ok = (/** @type {boolean} */ si, /** @type {string} */ que) => { if (!si) mal++; console.log(`  ${si ? "ok " : "MAL"} ${que}`); };
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8280 });
const CAJAS = `(() => { const c = (s) => { const e = document.querySelector(s); if (!e || e.hidden) return null; const q = e.getBoundingClientRect(); return { x: q.left, y: q.top, der: q.right, ab: q.bottom, v: getComputedStyle(e).visibility }; }; const s = c(".maitl-soltar"), p = c(".cv-porque"), barra = c(".barra"); return { s, p, barra, choca: !!s && !!p && p.v !== "hidden" && s.x < p.der && p.x < s.der && s.y < p.ab && p.y < s.ab }; })()`;
for (const [ancho, alto] of [[360, 740], [412, 915], [433, 938], [1366, 768], [1920, 1080]]) { console.log(`== ${PIEZA} · ${ancho}`);
  try {
    await A.abrir(`${PIEZA}/index.html?captura=1`, { ancho, alto, movil: ancho < 600, dpr: ancho < 600 ? 2 : 1, listo: `document.readyState === 'complete' && !!document.querySelector(".cv-porque") && !!document.querySelector(".maitl-soltar")` }); await A.w(2500);
    const hay = await A.evalua(`(async () => { const P = document.querySelector(".cv-porque").porQue; await P.listo; const m = P.momentos().slice().sort((a, b) => b.regla.length - a.regla.length)[0], [campo, v] = Object.entries(m.sale)[0]; await P.ocurrio(campo, Array.isArray(v) ? v[0] : v); return P.estado().id === m.id ? "" : "no salió " + m.id + " " + JSON.stringify(P.estado()); })()`);
    if (hay) { ok(false, hay); continue; }
    const pon = (/** @type {boolean} */ v) => A.evalua(`(document.querySelector(".maitl-soltar").hidden = ${!v}, true)`);
    await pon(true); await A.w(200); const cerrado = await A.evalua(CAJAS); ok(cerrado.p?.v === "hidden", "cerrado: «¿Por qué…?» se esconde");
    await pon(false); await A.evalua(`(document.querySelector(".porque-boton").click(), true)`); await A.w(500); await pon(true); await A.w(300); const n = await A.evalua(`document.querySelectorAll(".porque-escalones button").length`);
    for (let k = 0; k < n; k++) { await A.evalua(`(document.querySelectorAll(".porque-escalones button")[${k}].click(), true)`); await A.w(350); const c = await A.evalua(CAJAS); ok(c.p.v !== "hidden" && c.p.ab > c.p.y && !c.choca && c.s.y > 0, `abierto, escalón ${k + 1}: los dos se ven y no se tapan ${JSON.stringify({ panel_se_ve: c.p.v !== "hidden", soltar: [c.s.x, c.s.y, c.s.der, c.s.ab].map(Math.round), panel: [c.p.x, c.p.y, c.p.der, c.p.ab].map(Math.round) })}`); if (k === 0 || k === n - 1) await A.foto(`${PIEZA}-${ancho}-${k + 1}.png`); }
    await A.evalua(`(document.querySelector(".porque-boton").click(), true)`); await A.w(400); ok(await A.evalua(`!document.querySelector(".escena").style.getPropertyValue("--porque-alto")`), "al cerrar, «Soltar» regresa a su lugar");
  } catch (e) { ok(false, `${ancho}: ${/** @type {any} */ (e).message.slice(0, 220)}`); }
}
const er = A.consola.filter((/** @type {string} */ x) => x.startsWith("ERROR")); ok(!er.length, "consola limpia" + (er.length ? ": " + er[0].slice(0, 200) : "")); A.cerrar();
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
