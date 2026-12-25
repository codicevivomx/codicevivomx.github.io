// probar-lectura-kit.mjs — lo que el kit le pone a TODAS las piezas se lee en cel, PC y proyector (25 dic; lo halló E en el pH y el termómetro): el título y la
// ayuda con fondo, los números de los pasos sin cortar, el aviso sin tapar el título ni un botón de arriba, y en proyector nada de esto con letra chica.
// uso, con turno: node probar-lectura-kit.mjs [carpeta de capturas]     PIEZAS=balanza,ph · TAMANOS=360,1366,1920     (puertos desde 8190)
import { arrancar } from "./probador.mjs";
import { mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), SALIDA = process.argv[2] || join(tmpdir(), "lectura-kit"); mkdirSync(SALIDA, { recursive: true });
const PIEZAS = (process.env.PIEZAS || "balanza,mechero,separacion,dinamometro,prensa-jeringas,termometro,ph,probeta,estereoscopio,microscopio-demo").split(",");
const ALTO = { 360: 740, 433: 938, 1366: 768, 1920: 1080 }, TAMANOS = (process.env.TAMANOS || "360,1366,1920").split(",").map(Number);
let mal = 0, puerto = 8190; const ok = (/** @type {boolean} */ si, /** @type {string} */ que) => { if (!si) mal++; console.log(`  ${si ? "ok " : "MAL"} ${que}`); };
// lo que está a la vista: caja, letra, contraste del color contra su propio fondo (o contra el claro del tema si no tiene) y si tiene fondo
const MIRA = `(sel) => [...document.querySelectorAll(sel)].filter((e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && e.getBoundingClientRect().width > 0).map((e) => { const s = getComputedStyle(e), r = e.getBoundingClientRect(), g = document.createElement("canvas").getContext("2d", { willReadFrequently: true }),
  rgba = (c) => { g.clearRect(0, 0, 1, 1); g.fillStyle = c; g.fillRect(0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data]; }, lum = (c) => { const f = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  let fondo = null; for (let p = e; p && !fondo; p = p.parentElement) { const c = rgba(getComputedStyle(p).backgroundColor); if (c[3] > 200) fondo = c; } fondo ||= rgba(getComputedStyle(document.documentElement).getPropertyValue("--crema") || "#fff"); const [x, y] = [lum(rgba(s.color)), lum(fondo)].sort((p, q) => q - p);
  return { t: e.textContent.trim().slice(0, 30), px: parseFloat(s.fontSize), propio: rgba(s.backgroundColor)[3], contraste: +((x + 0.05) / (y + 0.05)).toFixed(2), caja: [r.left, r.top, r.right, r.bottom].map(Math.round), estado: e.classList.contains("estado"), corta: e.scrollWidth > e.clientWidth + 1 }; })`;
const cruza = (/** @type {number[]} */ a, /** @type {number[]} */ b) => a[2] > b[0] + 1 && a[0] < b[2] - 1 && a[3] > b[1] + 1 && a[1] < b[3] - 1;
for (const pieza of PIEZAS) { const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: puerto++ }); const mira = (/** @type {string} */ sel) => A.evalua(`(${MIRA})(${JSON.stringify(sel)})`);
  try { for (const ancho of TAMANOS) { console.log(`== ${pieza} · ${ancho}`);
    try {
      await A.abrir(`${pieza}/index.html?captura=1`, { ancho, alto: ALTO[/** @type {360} */ (ancho)], movil: ancho < 600, dpr: ancho < 600 ? 2 : 1, listo: "document.readyState === 'complete' && !!window.__paneles" }); await A.w(1200);
      const [h] = await mira(".barra h1"), [p] = await mira("#pista"); ok(!h || h.propio > 180, "el título lleva fondo"); if (p?.t) { ok(p.propio > 180, "la ayuda lleva fondo"); ok(p.contraste >= 4.5, `la ayuda se lee (${p.contraste} a 1)`); }
      const enc = await A.evalua(`(() => { const p = document.getElementById("pista"); if (!p?.checkVisibility({ visibilityProperty: true })) return []; const a = p.getBoundingClientRect(); return [...document.querySelectorAll("#rotulos .rotulo")].filter((e) => { const b = e.getBoundingClientRect(); return e.checkVisibility({ visibilityProperty: true }) && b.width && b.right > a.left + 1 && b.left < a.right - 1 && b.bottom > a.top + 1 && b.top < a.bottom - 1; }).map((e) => e.textContent); })()`);
      ok(!enc.length, "ningún rótulo cae sobre la ayuda" + (enc.length ? ": " + enc.join(", ") : ""));
      await A.foto(`${pieza}-${ancho}-1.png`);
      const cn = await A.evalua(`(document.getElementById("b-conocer")?.click(), !!document.getElementById("b-conocer"))`); if (cn) { await A.w(900); if (ancho >= 1600) for (const x of await mira(".conocer-banda, .conocer-banda button, .etiqueta, .escena .ficha dt, .escena .ficha dd")) ok(x.px >= 16, `en proyector, «${x.t}» mide ${x.px} px`); await A.foto(`${pieza}-${ancho}-2-conocer.png`); await A.evalua(`(document.getElementById("b-conocer").click(), true)`); await A.w(500); }
      await A.evalua(`(document.getElementById("b-guia")?.click(), true)`); await A.w(1500);
      if (ancho >= 600) { const n = await A.evalua(`[...document.querySelectorAll(".pasos-lista li")].filter((e) => e.checkVisibility()).map((e) => ({ corta: e.scrollWidth > e.clientWidth + 1, px: parseFloat(getComputedStyle(e, "::before").fontSize), nombre: parseFloat(getComputedStyle(e).fontSize) }))`); if (n.length) { ok(n.every((/** @type {any} */ x) => !x.corta && !x.nombre), `los ${n.length} números de los pasos caben`); ok(n.every((/** @type {any} */ x) => x.px >= (ancho >= 1600 ? 16 : 14)), `y miden ${n[0].px} px`); } }
      const hay = await A.evalua(`(() => { const a = document.getElementById("aviso"); if (!a) return false; a.hidden = false; const s = [...a.childNodes].find((n) => n.nodeType === 3 && n.data.trim()) ?? a.querySelector("span, p") ?? a; if (s.nodeType === 3) s.data = "Así no se puede: primero regresa la pieza a su lugar."; else s.textContent = "Así no se puede: primero regresa la pieza a su lugar."; return true; })()`);
      // «Prepárate» abierto a 360 llena la pantalla y no queda hueco: ahí el aviso puede tapar el letrero de estado, nunca el título ni un botón
      if (hay) { await A.w(700); const lleno = await A.evalua(`!!document.querySelector(".preparar-lista")?.checkVisibility()`); const [a] = await mira("#aviso"), arriba = await mira(".barra h1, .sonido-btn, #b-ajustes, .kit-ajustes-btn, .laminilla-btn, .estado, .vistas button, .paso-texto, .pasos-lista li"); if (a) { const tapa = arriba.filter((/** @type {any} */ x) => cruza(a.caja, x.caja) && !(lleno && ancho < 600 && x.estado)).map((/** @type {any} */ x) => x.t); ok(!tapa.length, "el aviso no tapa nada de arriba" + (tapa.length ? ": " + tapa.join(", ") : "")); ok(!a.corta && a.px >= (ancho >= 1600 ? 18 : 13), `el aviso se lee completo (${a.px} px)`); } }
      const b = await mira(".acciones .boton, .alternativos > summary"), enc2 = b.flatMap((/** @type {any} */ x, /** @type {number} */ i) => b.slice(i + 1).filter((/** @type {any} */ y) => cruza(x.caja, y.caja)).map((/** @type {any} */ y) => `${x.t} y ${y.t}`)); ok(!enc2.length, "ningún botón de abajo se encima en otro" + (enc2.length ? ": " + enc2.join(", ") : ""));
      await A.foto(`${pieza}-${ancho}-3-guia-aviso.png`);
      // la lectura de cerca: letra y corte de su fila de botones
      if (await A.evalua(`(document.getElementById("b-guia")?.click(), document.getElementById("b-ocular")?.click(), !!document.getElementById("b-ocular"))`)) { await A.w(1600); const o = await A.evalua(`[...document.querySelectorAll(".o-fila .o-btn span")].filter((e) => e.checkVisibility()).map((e) => { const s = e.getBoundingClientRect(), b = e.closest(".o-btn").getBoundingClientRect(); return { t: e.textContent.trim(), px: parseFloat(getComputedStyle(e).fontSize), sale: s.left < b.left - 0.5 || s.right > b.right + 0.5 || s.bottom > b.bottom + 0.5 || e.scrollWidth > e.clientWidth + 1 }; })`);
        for (const x of o) ok(!x.sale && x.px >= (ancho >= 1600 ? 16 : ancho >= 600 ? 14 : 12), `el botón «${x.t}» de la lectura cabe y mide ${x.px} px`); await A.foto(`${pieza}-${ancho}-4-lectura.png`); }
    } catch (e) { ok(false, `${pieza} ${ancho}: ${/** @type {any} */ (e).message}`); }
  } } finally { await A.cerrar?.(); }
}
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
