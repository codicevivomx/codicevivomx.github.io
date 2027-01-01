// probar-letra-grande.mjs — «Letra grande» en una pieza con lector (window.__comodidad o el de comodidad/en-pagina.js), a 360 y 433: el interruptor de
// Ajustes tocado con el dedo, y luego cada paso, con y sin «Mover con botones», la explicación, el menú, sus páginas y Ajustes. Lo que mide: letra-grande.mjs.
// Las piezas del molde ya lo traen en su propia prueba (molde-pruebas.mjs). Va con turno:
//   CARRIL=<tuyo> node turno.mjs "probar-letra-grande" "node probar-letra-grande.mjs [microscopio-demo] [--anchos 360] [--solo interruptor,pasos,botones,hojas] [--salida <carpeta>]"
import { readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { medirLetra, ponAjuste, ponLetra } from "./letra-grande.mjs";
import { arrancar } from "./probador.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url)), a = process.argv.slice(2), i = a.indexOf("--salida"), salida = i >= 0 ? a.splice(i, 2)[1] : join(tmpdir(), "letra-grande"), saca = (/** @type {string} */ k, /** @type {string} */ o) => { const j = a.indexOf(k); return (j >= 0 ? a.splice(j, 2)[1] : o).split(","); }, anchos = saca("--anchos", "360,433").map(Number), solo = saca("--solo", "interruptor,pasos,botones,hojas"), piezas = a.length ? a : ["microscopio-demo"];
const DENTRO = readFileSync(join(AQUI, "comodidad", "en-pagina.js"), "utf8"), cad = JSON.stringify;
const A = await arrancar({ raiz: join(AQUI, "..", "..", "..", ".."), salida, puerto: 8083 }); let n = 0; const fallas = /** @type {string[]} */ ([]);
const ok = (/** @type {any} */ c, /** @type {string} */ que, /** @type {string[]} */ d = []) => { n++; if (!c) fallas.push(que); console.log(`${c ? "ok   " : "FALLA"} ${que}`); for (const x of d) console.log(`        ${x}`); };
try {
  await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: DENTRO });
  for (const id of piezas) for (const ancho of anchos) {
    const js = A.evalua, micro = id === "microscopio-demo", abre = () => A.abrir(`plantilla/interactivos/${id}/index.html${micro ? "?captura=1&ojos=1&calidad=alta" : ""}`, { ancho, alto: ancho === 360 ? 740 : 872, movil: true, dpr: 1, listo: micro ? "!!window.__demo?.ojos?.()?.P.activa" : "window.__pieza?.abierta === true" });
    await abre(); await A.w(1500); if (!(await js("!!window.__comodo?.L"))) { ok(false, `${id} ${ancho}: no presta su lector`); continue; }
    const quieta = async () => { for (let t = 0; t < 6000 && !(await js("__comodo.L.quieta()")); t += 80) await A.w(80); await A.w(450); };
    const iconos = new Set(), ya = new Map(), crecio = { frase: [9, 0], letrero: [9, 0], "botón": [9, 0] };
    const mira = async (/** @type {string} */ donde) => { const r = await medirLetra(A, { foto: `${id}-${ancho}-${donde.replace(/[^\wáéíóúñ]+/gi, "-")}.png` }); for (const x of r.iconos) iconos.add(x); for (const x of r.yaEstaba) ya.set(x, donde);
      for (const x of r.G) { const c = crecio[/** @type {"frase"} */ (x.tipo)], k = x.a / x.de; c[0] = Math.min(c[0], k); c[1] = Math.max(c[1], k); }
      ok(r.n > 0 && !r.mal.length, `${id} ${ancho} · ${donde}: ${r.n} textos crecen y nada se encima`, [...r.mal, ...(r.faltan.length ? [`(ya no estaban al medir: ${r.faltan.join(" · ")})`] : [])]); };
    const clic = async (/** @type {string} */ s) => { const b = `[...document.querySelectorAll(${cad(s)})].find((x) => x.checkVisibility({ visibilityProperty: true }))`; if (!(await js(`!!${b}`))) return false; await js(`(${b}.click(), 0)`); await A.w(900); return true; };
    const cierra = () => js("(document.querySelectorAll('dialog[open]').forEach((d) => d.close()), 0)").then(() => A.w(500));
    // ---- el interruptor de verdad
    await js("__comodo.L.irA(__comodo.L.pasos()[1])"); await quieta();
    if (solo.includes("interruptor") && await clic(".om-ajustes")) {
      const px = () => js(`parseFloat(getComputedStyle(document.querySelector(".om")).fontSize)`), de = await px(), B = `[...document.querySelectorAll("dialog[open] .om-inter")].find((x) => /^Letra grande/.test(x.textContent.trim()))`;
      const toca = async () => { await js(`(${B}.scrollIntoView({ block: "center" }), 0)`); await A.w(900); await A.foto(`${id}-${ancho}-interruptor.png`); const p = await js(`(() => { const r = ${B}.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + r.height / 2, e = document.elementFromPoint(x, y); return { x, y, hay: e ? e.tagName + "." + e.className : "nada" }; })()`); console.log("        se toca", JSON.stringify(p)); await A.toque(p.x, p.y, 700); };
      await toca(); const a1 = await px(), si = await js("document.documentElement.dataset.letraGrande"); ok(si === "si" && a1 > de, `${id} ${ancho} · el interruptor de Ajustes, con el dedo, agranda la letra (${de} → ${a1.toFixed(1)} px, «${si}»)`);
      await cierra(); await abre(); await A.w(1500); ok(await js("document.documentElement.dataset.letraGrande") === "si" && Math.abs(await px() - a1) < 0.1, `${id} ${ancho} · al volver a abrir sigue grande`); await ponLetra(A, false);
    }
    // ---- cada paso, sin botones y con «Mover con botones»
    for (const botones of [false, true]) { if (!solo.includes(botones ? "botones" : "pasos")) continue;
      await ponAjuste(A, "botones", botones); await A.w(300);
      for (const p of await js(botones ? "__comodo.L.acciones()" : "__comodo.L.pasos()")) { await js(`__comodo.L.irA(${cad(p)})`); await quieta(); await mira(`${p}${botones ? " con botones" : ""}`);
        if (!botones && await js(`(() => { const b = document.querySelector(".om-frase > button"); return !!b && !b.disabled; })()`)) { await clic(".om-frase > button"); await mira(`${p}, explicación abierta`); await clic(".om-frase > button"); } }
    }
    await ponAjuste(A, "botones", false); await js("__comodo.L.irA(__comodo.L.pasos()[1])"); await quieta();
    // ---- las hojas: arriba y hasta abajo
    const hoja = async (/** @type {string} */ que) => { await mira(que); if (await js("(() => { const d = document.querySelector('dialog[open]'); if (!d || d.scrollHeight <= d.clientHeight + 4) return false; d.scrollTop = 9e3; return true; })()")) { await A.w(200); await mira(`${que}, hasta abajo`); } };
    if (!solo.includes("hojas")) continue;
    if (await clic(".om-ajustes")) { await hoja("Ajustes"); await cierra(); }
    for (const [k, que] of [["", "Menú"], ["practicas", "Prácticas"], ["muestras", "Muestras"], ["trata", "De qué trata"], ["partes", "Conocer las partes"], ["dentro", "Ver por dentro"]]) { if (!(await js("document.querySelector('.om-esquina')?.dataset.modo === 'menu'"))) { await clic(".om-esquina"); await quieta(); } if (!(await clic(".om-esquina"))) break; if (k && !(await clic(`dialog[open] [data-de="${k}"]`))) { await cierra(); continue; } await quieta(); await hoja(que); await cierra(); }
    for (const [t, c] of Object.entries(crecio)) if (c[1]) console.log(`      ${ancho} · ${t}: crece de ${((c[0] - 1) * 100).toFixed(0)} a ${((c[1] - 1) * 100).toFixed(0)} %`);
    if (iconos.size) console.log(`      ${ancho} · botones de puro dibujo que no crecen: ${[...iconos].join(", ")}`);
    for (const [x, d] of ya) console.log(`      ${ancho} · ya pasaba sin letra grande (${d}): ${x}`);
  }
} catch (e) { ok(false, "la prueba llegó al final", [String(/** @type {any} */ (e).stack).slice(0, 600)]); await A.foto("falla.png").catch(() => {}); }
A.cerrar(); console.log(`\n${n} revisiones · ${fallas.length ? `FALLARON ${fallas.length}` : "TODO BIEN"} · capturas en ${salida}`); process.exit(fallas.length ? 1 : 0);
