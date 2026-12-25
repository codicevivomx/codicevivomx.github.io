// probar-paneles-lectura.mjs — en celular, ni la × de un cajón ni un aviso tapan lo que se lee (24 dic; lo vieron C y G). En varias piezas a 360 y 390 px:
// cada cajón arriba, a media altura y abajo; y un aviso corto y uno largo con el primer paso de Guíame abierto.
// La × la mueve kit/paneles.js al oír el «scroll»: con el dibujo lento de la prueba tarda. Se espera a que llegue (2 s como mucho) y se dice cuánto tardó.
// uso, con turno: node probar-paneles-lectura.mjs [carpeta de capturas]     PIEZAS=balanza,mechero para menos     (puertos desde 8160)
import { arrancar } from "./probador.mjs";
import { mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), SALIDA = process.argv[2] || join(tmpdir(), "paneles-lectura"); mkdirSync(SALIDA, { recursive: true });
const PIEZAS = (process.env.PIEZAS || "balanza,mechero,separacion,dinamometro,prensa-jeringas,termometro,microscopio-demo").split(",");
let mal = 0; const ok = (/** @type {boolean} */ si, /** @type {string} */ que) => { if (!si) mal++; console.log(`  ${si ? "ok " : "MAL"} ${que}`); };
// renglones con alguna parte a la vista debajo de «encima». Lo que ya quedó detrás de la franja del cajón (arriba de «corte») no se ve: no cuenta. Antes se
// contaba el renglón entero si asomaba por debajo de la franja, aunque lo que asoma no lo toca la ×
const RENGLONES = `(raiz, encima, corte) => { const x = encima.getBoundingClientRect(), t = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT), malos = [];
  while (t.nextNode()) { const n = t.currentNode; if (!n.data.trim() || encima.contains(n) || !n.parentElement.checkVisibility?.({ visibilityProperty: true })) continue; const r = document.createRange(); r.selectNodeContents(n);
    for (const c of r.getClientRects()) if (c.width > 1 && c.right > x.left + 1 && c.left < x.right - 1 && Math.min(c.bottom, x.bottom) > Math.max(c.top, x.top, corte) + 1) { malos.push(n.data.trim().slice(0, 40)); break; } } return malos; }`;
let puerto = 8160;
for (const pieza of PIEZAS) { const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: puerto++ }); for (const ancho of (process.env.ANCHOS || "360,390").split(",").map(Number)) {      // sin gestos de dos dedos: cabe un solo Chrome por pieza
  console.log(`== ${pieza} · ${ancho}`);
  try {
    await A.abrir(`${pieza}/index.html?captura=1`, { ancho, alto: ancho === 360 ? 640 : ancho === 433 ? 938 : 844, dpr: 2, listo: "document.readyState === 'complete' && !!window.__paneles" }); await A.w(800);
    // con más de cinco vistas (el microscopio) la fila se desliza a propósito: no se pide que quepan
    const corta = await A.evalua(`(() => { const v = document.querySelector(".vistas"); if (!v || !v.checkVisibility() || v.querySelectorAll("button").length > 5) return null; const c = v.getBoundingClientRect(); return [...v.querySelectorAll("button")].filter((b) => { const r = b.getBoundingClientRect(); return r.width && (r.right > c.right + 1 || r.left < c.left - 1); }).map((b) => b.textContent.trim()); })()`);
    if (corta) ok(!corta.length, `las vistas se leen completas sin deslizar${corta.length ? " · cortadas: " + corta.join(", ") : ""}`);
    for (const id of await A.evalua(`[...document.querySelectorAll(".cajon")].filter((c) => c.querySelector(":scope > .cajon-panel > .cerrar")).map((c) => c.id)`)) {
      const r = await A.evalua(`(async () => { const c = document.getElementById(${JSON.stringify(id)}), p = c.querySelector(".cajon-panel"), x = p.querySelector(":scope > .cerrar"), sale = [], antes = c.hidden; c.hidden = false; const falta = document.createElement("div");
        falta.innerHTML = "<p>Renglón de prueba que llega de un lado al otro del cajón para ver si el botón lo tapa al bajar.</p>".repeat(20); p.append(falta); const espera = () => new Promise((s) => setTimeout(s, 350)); await espera(); let tardo = 0;
        const llega = async () => { const t0 = performance.now(); for (;;) { const d = Math.abs(x.getBoundingClientRect().top - p.getBoundingClientRect().top - 12), ya = d < 2 && p.classList.contains("bajado") === p.scrollTop > 0, t = performance.now() - t0; if (ya) { tardo = Math.max(tardo, Math.round(t)); return; } if (t > 2000) { sale.push("la × no llegó a su lugar: " + Math.round(d) + " px"); return; } await new Promise((s) => setTimeout(s, 16)); } };
        for (const k of [0, 0.03, 0.4, 1]) { p.scrollTop = k * (p.scrollHeight - p.clientHeight); await llega(); const z = getComputedStyle(p, "::before"), hay = p.classList.contains("bajado") && z.position === "sticky" && z.backgroundColor !== "rgba(0, 0, 0, 0)", f = hay ? p.getBoundingClientRect().top + parseFloat(z.height) : 0; sale.push(...(${RENGLONES})(p, x, f).map((t) => k + ": " + t)); }
        p.scrollTop = 0.4 * (p.scrollHeight - p.clientHeight); await espera(); return { sale, tardo, falta: (window.__quita = () => { falta.remove(); p.scrollTop = 0; c.hidden = antes; }, 0) }; })()`);
      if (id === "resumen") { await A.foto(`${pieza}-${ancho}-resumen.png`); await A.evalua(`(document.querySelector("#resumen .cajon-panel").scrollTop = 24, true)`); await A.w(700); await A.foto(`${pieza}-${ancho}-resumen-poco.png`); }
      await A.evalua("(__quita(), true)"); ok(!r.sale.length, `la × de «${id}» no tapa texto (llega en ${r.tardo} ms)${r.sale.length ? " · " + r.sale.slice(0, 3).join(" | ") : ""}`);
    }
    await A.evalua(`(document.getElementById("b-guia")?.click(), true)`); await A.w(1500);
    if (!(await A.evalua(`(() => { const p = document.getElementById("pasos"); return !!p && !p.hidden; })()`))) { console.log("   (Guíame no abrió: no se revisa el aviso)"); continue; }
    const lista = await A.evalua(`(() => { const l = document.querySelector(".preparar-lista"); if (!l || !l.checkVisibility()) return null; const b = [...l.querySelectorAll("button")]; return { malos: (${RENGLONES})(document.getElementById("pasos"), l, 0), cortados: b.filter((x) => x.scrollWidth > x.clientWidth + 1 || x.scrollHeight > x.clientHeight + 1).map((x) => x.textContent.trim()) }; })()`);
    if (lista) ok(!lista.malos.length && !lista.cortados.length, `«Prepárate» abierto no tapa el paso y se lee completo${[...lista.malos, ...lista.cortados].length ? " · " + [...lista.malos, ...lista.cortados].join(" | ") : ""}`);
    for (const [largo, texto] of [["corto", "Así no se puede."], ["largo", "Esto es un aviso largo de prueba: ocupa varios renglones para ver si todavía le queda lugar en la pantalla."]]) {
      const r = await A.evalua(`(async () => { const a = document.getElementById("aviso"), t = document.getElementById("paso-texto"); a.hidden = false; const s = [...a.childNodes].find((n) => n.nodeType === 3) ?? a.querySelector("span, p") ?? a; if (s.nodeType === 3) s.data = ${JSON.stringify(texto)}; else s.textContent = ${JSON.stringify(texto)};
        await new Promise((r) => setTimeout(r, 400)); const x = a.getBoundingClientRect(); return { malos: (${RENGLONES})(document.getElementById("pasos"), a, 0), tapa: (() => { const c = document.querySelector(".kit-senal")?.__caja; return c ? Math.round(Math.max(0, Math.min(c.bottom, x.bottom) - Math.max(c.top, x.top)) * Math.max(0, Math.min(c.right, x.right) - Math.max(c.left, x.left))) : null; })(), sinHueco: __paneles.sinHueco, dentro: x.top >= 0 && x.bottom <= innerHeight, alto: Math.round(x.height), sobra: Math.round(x.height - Math.max(...[...a.childNodes].filter((n) => !n.classList?.contains("aviso-x")).map((n) => { const q = document.createRange(); q.selectNodeContents(n); return q.getBoundingClientRect().height; }))), y: Math.round(x.top) }; })()`);
      await A.foto(`${pieza}-${ancho}-aviso-${largo}.png`); ok(!r.malos.length && r.dentro && r.alto > 0, `aviso ${largo} con Guíame: no tapa el paso y cabe (y ${r.y}, alto ${r.alto})${r.malos.length ? " · " + r.malos.slice(0, 2).join(" | ") : ""}`);
      ok(r.sobra <= 34, `aviso ${largo}: mide lo que su texto, no se estira (sobran ${r.sobra} px)`);
      if (r.tapa !== null) { if (r.tapa && r.sinHueco) console.log(`   (aviso ${largo}: no hay hueco libre y queda sobre la pieza señalada)`); else ok(!r.tapa, `aviso ${largo}: no tapa la pieza que señala la flecha`); }
      if (r.tapa !== null && largo === "corto") {      // la pieza se corre y queda debajo del aviso que ya estaba: se quita solo
        const pon = (/** @type {string} */ caja, /** @type {number} */ ms) => A.evalua(`(async () => { const a = document.getElementById("aviso"), s = document.querySelector(".kit-senal"), x = a.getBoundingClientRect(), c = ${caja}, antes = s.__caja, n = __paneles.sinHueco; Object.defineProperty(s, "__caja", { configurable: true, get: () => c, set() {} }); await new Promise((r) => setTimeout(r, ${ms})); const y = a.getBoundingClientRect(), sigue = c.bottom > y.top && c.top < y.bottom; delete s.__caja; s.__caja = antes; return { sigue, sinHueco: __paneles.sinHueco - n }; })()`);
        const q = await pon("{ left: x.left + 20, right: x.left + 60, top: x.top + 6, bottom: x.bottom - 6 }", 900);
        if (q.sigue && q.sinHueco) console.log("   (no hay hueco libre: se queda)"); else ok(!q.sigue, "si la pieza señalada queda debajo del aviso, el aviso se quita solo");
        const z = await pon("{ left: 0, right: innerWidth, top: 0, bottom: innerHeight }", 1600);      // llena la pantalla: nunca hay hueco
        ok(z.sinHueco === 1, `sin hueco libre se intenta una sola vez, no cuatro por segundo (${z.sinHueco})`);
      }
    }
  } catch (e) { ok(false, "se cortó: " + /** @type {Error} */ (e).message.slice(0, 160)); }
} A.cerrar(); await A.w(300); }
console.log(mal ? `FALLARON ${mal}` : "TODO BIEN"); process.exit(mal ? 1 : 0);
