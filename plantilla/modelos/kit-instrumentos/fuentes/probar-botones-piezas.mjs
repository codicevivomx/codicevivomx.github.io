// En cada pieza, a 360 px y DPR 3: no se ve ningún botón de sonido, el de Ajustes sí, no se encima con nada, abre con el
// volumen a la vista y cierra; y ningún botón de la barra de abajo corta ni parte su texto (pedidos de B y Gato, 23 dic).
//   node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-botones-piezas" "node plantilla/modelos/kit-instrumentos/fuentes/probar-botones-piezas.mjs"
//   PIEZAS=clasifica,vacunas para unas cuantas · SITIO=<carpeta interactivos> para otra copia
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import { arrancar } from "./probador.mjs";

const RAIZ = process.env.SITIO || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const PIEZAS = process.env.PIEZAS ? process.env.PIEZAS.split(",") : readdirSync(RAIZ).filter((p) => { const f = join(RAIZ, p, "index.html"); return existsSync(f) && /class="sonido-btn"/.test(readFileSync(f, "utf8")); });
const A = await arrancar({ raiz: RAIZ, salida: process.argv[2] || join(tmpdir(), "carril-A", "botones"), puerto: 8063 });
let mal = 0;
const ok = (c, t) => { console.log(`  ${c ? "ok " : "MAL"} ${t}`); if (!c) mal++; };
const j = async (e) => JSON.parse(await A.evalua(`JSON.stringify(${e})`));
// texto cortado: no cabe en su botón, o una palabra quedó partida en dos renglones
const CORTADOS = `[...document.querySelectorAll(".acciones > .boton, .acciones > * > .boton, .acciones summary")].filter((b) => b.getBoundingClientRect().height).filter((b) => {
  if (b.scrollWidth > b.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1) return true;
  const caja = b.getBoundingClientRect(), w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) for (const m of n.data.matchAll(/\\S+/g)) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const q = r.getBoundingClientRect();
    if (new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size > 1 || (q.width && (q.left < caja.left - 0.5 || q.right > caja.right + 0.5))) return true; }
  return false; }).map((b) => b.textContent.trim())`;
const CAJA = `(() => { const v = document.getElementById("b-sonido"), b = document.getElementById("b-ajustes"), p = b && b.getBoundingClientRect(); if (!p || !p.height) return { sonido: false, ajustes: false };
  const caja = (e) => { if (e.matches("button, [role=button]")) return e.getBoundingClientRect(); const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); };
  const choca = [...document.querySelectorAll("h1, .estado, button, [role=button]")].filter((e) => e.offsetParent && e !== b && !e.closest(".cv-aj")).filter((e) => { const q = caja(e); return q.width && q.right > p.left + 2 && q.left < p.right - 2 && q.bottom > p.top + 2 && q.top < p.bottom - 2; }).map((e) => e.id || e.className || e.tagName);
  return { sonido: !!v && v.getBoundingClientRect().height > 0, ajustes: true, x: p.left + p.width / 2, y: p.top + p.height / 2, alto: p.height, choca, nombre: b.getAttribute("aria-label") }; })()`;
const espera = async (e, ms = 6000) => { for (let t = 0; t < ms; t += 100) { if (await A.evalua(e)) return true; await A.w(100); } return false; };
try {
  for (const p of PIEZAS) {
    console.log(`== ${p}`);
    await A.abrir(`${p}/index.html?captura=1`, { ancho: 360, alto: 740, dpr: 3, listo: `!!window.__avisosInstalados && !!document.querySelector(".acciones")` });
    if (!await espera(`!document.getElementById("escena").hidden`, 4000)) await A.evalua(`document.getElementById("empezar").click()`);   // clasifica y vacunas se quedan en la portada
    await espera(`!document.getElementById("escena").hidden`, 20000); await A.w(1500);
    const c = await j(CAJA);
    ok(!c.sonido && c.ajustes && c.alto >= 44, `sin botón de sonido; el de Ajustes se ve (${Math.round(c.alto)} px, «${c.nombre}»)`);
    ok(c.ajustes && !c.choca.length, `no se encima con nada ${JSON.stringify(c.choca)}`);
    const cortes = await j(CORTADOS); ok(!cortes.length, `ningún botón de la barra corta su texto ${JSON.stringify(cortes)}`);
    const vistas = await j(`[...document.querySelectorAll("#vistas button")].map((b) => b.dataset.vista)`);
    if (!/microscopio|estereo/.test(p)) for (const v of vistas) {   // el texto del principal cambia con la vista
      await A.evalua(`document.querySelector('#vistas button[data-vista="${v}"]').click()`); await A.w(900);
      const q = await j(CORTADOS), t = await A.evalua(`document.querySelector(".acciones > .principal")?.textContent.trim() || ""`);
      if (q.length) ok(false, `vista «${v}»: corta ${JSON.stringify(q)}`); else if (t) console.log(`      vista «${v}»: «${t}» cabe`);
    }
    await A.foto(`${p}-360.png`);
    if (c.ajustes) {
      await A.toque(c.x, c.y, 200);
      ok(await espera(`!!document.querySelector(".cv-aj.abierto [data-vol]")`), "un toque abre Ajustes"); await A.w(500);
      const r = await j(`(() => { const q = document.querySelector(".cv-aj [data-vol]")?.getBoundingClientRect(); return q ? { h: q.height, dentro: q.top > 0 && q.bottom < innerHeight } : {}; })()`);
      ok(r.h >= 40 && r.dentro, "con la barra del volumen a la vista");
      if (["microscopio-demo", "clasifica"].includes(p)) await A.foto(`${p}-ajustes.png`);
      const l = await j(`(() => { const q = document.querySelector(".cv-aj-listo").getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; })()`);
      await A.toque(l[0], l[1], 400); ok(await espera(`document.querySelector(".cv-aj").hidden`, 1500), "«Listo» la cierra");
    }
  }
  const errores = [...new Set(A.consola.filter((x) => /^(ERROR|HTTP)/.test(x) && !/favicon\.ico/.test(x)))];
  ok(!errores.length, `sin errores en las páginas ${errores.slice(0, 4).join(" | ")}`);
} finally { A.cerrar(); }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN");
process.exit(mal ? 1 : 0);
