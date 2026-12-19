// ¿la cámara del microscopio arranca en NaN? Se abre como el alumno (portada → «Empezar») y se lee cam() cada 400 ms
import { arrancar } from "./probador.mjs";
import { fileURLToPath } from "node:url"; import { tmpdir } from "node:os"; import { join } from "node:path";
const RAIZ = fileURLToPath(new URL("../../../interactivos", import.meta.url)), SAL = join(tmpdir(), "carril-A", "mono");
for (const q of (process.env.Q || "captura=frio&bienvenida=1|captura=frio|captura=frio&bienvenida=1&fuente").split("|")) {
  const A = await arrancar({ raiz: RAIZ, salida: SAL, puerto: 8041 });
  const toca = (type, pts) => A.cdp("Input.dispatchTouchEvent", { type, touchPoints: pts.map((p, i) => ({ x: Math.round(p.x), y: Math.round(p.y), id: i })) });
  const lee = () => A.evalua(`JSON.stringify({ cam: (() => { try { return __demo.cam(); } catch (e) { return "truena: " + e.message; } })(), obj: (() => { try { return __demo.objetivo(); } catch (e) { return "truena: " + e.message; } })(), cargando: !document.getElementById("cargando").hidden, bienvenida: !!document.getElementById("bienvenida"), lienzo: (() => { const c = document.querySelector("#lienzo canvas"); return c ? [c.clientWidth, c.clientHeight] : null; })(), viajando: (() => { try { return __demo.viajando(); } catch (e) { return null; } })(), errores: window.__errores || [] })`);
  try {
    console.log("==", q);
    await A.abrir(`microscopio-demo/index.html?${q}`, { ancho: 360, alto: 640, dpr: 3, listo: "document.readyState === 'complete'" });
    const b = await A.evalua(`(() => { const r = document.getElementById("empezar").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
    console.log("antes de Empezar", await lee());
    await toca("touchStart", [b]); await A.w(50); await toca("touchEnd", []);
    for (let i = 0; i < 16; i++) { await A.w(400); console.log(`  +${((i + 1) * 0.4).toFixed(1)} s`, await lee()); }
    await A.foto(`repro-micro-${q.replace(/\W+/g, "-")}-1.png`);
    const s = await A.evalua(`(() => { const e = document.getElementById("bienvenida-saltar"); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
    if (s) { await toca("touchStart", [s]); await A.w(50); await toca("touchEnd", []); for (let i = 0; i < 6; i++) { await A.w(500); console.log("  tras «Saltar»", await lee()); } await A.foto(`repro-micro-${q.replace(/\W+/g, "-")}-2.png`); }
    // un arrastre: ¿gira?
    await toca("touchStart", [{ x: 60, y: 330 }]); for (let k = 1; k <= 8; k++) { await toca("touchMove", [{ x: 60 + 12 * k, y: 330 }]); await A.w(16); } await toca("touchEnd", []);
    await A.w(800); console.log("  tras arrastrar", await lee());
    console.log("  consola:", A.consola.filter((l) => !/favicon/.test(l)).slice(0, 5).join(" | "));
  } finally { A.cerrar(); await A.w(800); }
}
