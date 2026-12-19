// probeta: ¿cam() se vuelve NaN al abrir «Leer de cerca»? ¿vuelve al regresar a la mesa? ¿y si se pellizca con la lectura abierta?
import { arrancar } from "./probador.mjs";
import { fileURLToPath } from "node:url"; import { tmpdir } from "node:os"; import { join } from "node:path";
const RAIZ = fileURLToPath(new URL("../../../interactivos", import.meta.url)), SAL = join(tmpdir(), "carril-A", "mono");
const A = await arrancar({ raiz: RAIZ, salida: SAL, puerto: 8041 });
const toca = (type, pts) => A.cdp("Input.dispatchTouchEvent", { type, touchPoints: pts.map((p, i) => ({ x: Math.round(p.x), y: Math.round(p.y), id: i })) });
const centro = (sel) => A.evalua(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; const r = e.getBoundingClientRect(); return r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; })()`);
const toque = async (sel) => { const p = await centro(sel); if (!p) { console.log("   (no está", sel, ")"); return; } await toca("touchStart", [p]); await A.w(50); await toca("touchEnd", []); await A.w(1500); };
const lee = (t) => A.evalua(`JSON.stringify({ cam: __probeta.cam(), obj: __probeta.objetivo(), ocular: !document.getElementById("ocular").hidden, lienzo: (() => { const c = document.querySelector("#lienzo canvas"); return [c.clientWidth, c.clientHeight]; })(), errores: window.__errores || [] })`).then((r) => console.log(t, r));
const hasta = async (e, tope = 30000) => { const t = Date.now(); while (Date.now() - t < tope) { if (await A.evalua(e).catch(() => false)) return true; await A.w(100); } return false; };
try {
  for (const q of ["bienvenida=0", "bienvenida=0&fuente"]) {
    console.log("==", q);
    await A.abrir(`probeta/index.html?${q}`, { ancho: 360, alto: 640, dpr: 3, listo: "document.readyState === 'complete'" });
    await toque("#empezar"); await hasta("!!window.__probeta && __probeta.listo() && document.getElementById('cargando').hidden"); await A.w(1500);
    await lee("1 en la mesa            ");
    await toque("#b-ocular"); await lee("2 «Leer de cerca» abierta");
    await toque("#o-volver"); await lee("3 de vuelta en la mesa  ");
    // dos dedos sobre la mesa (giro corto), como el gesto del mono
    await toca("touchStart", [{ x: 231, y: 225 }, { x: 274, y: 351 }]); await toca("touchMove", [{ x: 240, y: 224 }, { x: 262, y: 352 }]); await toca("touchMove", [{ x: 256, y: 222 }, { x: 249, y: 354 }]); await toca("touchEnd", []);
    await A.w(1500); await lee("4 tras 2 dedos en la mesa");
    await toque("#b-ocular"); await lee("5 lectura abierta otra vez");
    await toca("touchStart", [{ x: 150, y: 150 }, { x: 220, y: 200 }]); for (let k = 1; k <= 5; k++) await toca("touchMove", [{ x: 150 - 8 * k, y: 150 }, { x: 220 + 8 * k, y: 200 }]); await toca("touchEnd", []);
    await A.cdp("Emulation.setPageScaleFactor", { pageScaleFactor: 1 }); await A.w(800); await lee("6 tras pellizcar la lectura");
    await toque("#o-volver"); await lee("7 de vuelta en la mesa   ");
    await A.foto(`repro-probeta-${q.replace(/\W+/g, "-")}.png`);
    await toca("touchStart", [{ x: 40, y: 330 }]); for (let k = 1; k <= 8; k++) { await toca("touchMove", [{ x: 40 + 10 * k, y: 330 }]); await A.w(16); } await toca("touchEnd", []); await A.w(800);
    await lee("8 tras arrastrar 1 dedo  ");
  }
} finally { A.cerrar(); }
