// navegación de la cámara del kit (kit/camara.js, 13 dic): rueda hacia el cursor, doble clic que encuadra, paneo con clic
// derecho o Shift, pellizco hacia el punto entre los dedos y «Ver todo» con marco que respeta los chips de abajo.
// uso: node probar-navegacion.mjs [raiz plantilla/interactivos] [carpeta de capturas]   (Node ≥ 22, Chrome; puerto 8011)
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), SALIDA = process.argv[3] || join(tmpdir(), "carril-A", "navegacion");
let mal = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const G = "__separacion";
// espera una condición (regla 2 de lecciones): la cámara quieta, con tope
async function hasta(A, expr, tope = 8000) { const t0 = Date.now(); while (Date.now() - t0 < tope) { if (await A.evalua(expr).catch(() => false)) return true; await A.w(100); } return false; }
const quieta = (A, g) => hasta(A, `(() => { const a = JSON.stringify(${g}.cam()); return new Promise((r) => setTimeout(() => r(a === JSON.stringify(${g}.cam()) && !${g}.viajando() && !${g}.camaraKit().viajando()), 300)); })()`);
// la balanza de la separación: el modelo entero (hijo de la escena) que encuadra el doble clic
const BAL = `(() => { const C = ${G}.camaraKit(); const de = (x) => { for (; x; x = x.parent) if (/^balanza/.test(x.name)) return true; return false; }; const m = C.mallas().find(de); if (!m) throw new Error("sin balanza: " + C.mallas().slice(0, 8).map((x) => x.name)); return C.objetoDe(m); })()`;
const caja = (A) => A.evalua(`(() => { const C = ${G}.camaraKit(), r = document.querySelector('canvas').getBoundingClientRect(), b = C.pantallaDe(${BAL});
  return { b, W: r.width, H: r.height, cx: (b[0] + b[2]) / 2, cy: (b[1] + b[3]) / 2, fx: (b[2] - b[0]) / r.width, fy: (b[3] - b[1]) / r.height, nombre: ${BAL}.name }; })()`);
const verTodo = async (A) => { const p = await A.evalua(`(() => { const b = document.querySelector('[data-vista="completa"]').getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; })()`);
  await A.cdp("Input.dispatchMouseEvent", { type: "mousePressed", x: p[0], y: p[1], button: "left", buttons: 1, clickCount: 1 });
  await A.cdp("Input.dispatchMouseEvent", { type: "mouseReleased", x: p[0], y: p[1], button: "left", buttons: 0, clickCount: 1 }); await quieta(A, G); };
const raton = (A, type, x, y, o = {}) => A.cdp("Input.dispatchMouseEvent", { type, x, y, button: "none", buttons: 0, ...o });

// ---------- PC: separación a 1280 × 800
{
  const A = await arrancar({ raiz: RAIZ, salida: SALIDA });
  try {
    console.log("== separación (PC 1280 × 800)");
    await A.abrir("separacion/index.html?captura=1", { ancho: 1280, alto: 800, movil: false, listo: `!!window.${G} && ${G}.listo()` });
    await verTodo(A);
    let c0 = await caja(A); const d0 = await A.evalua(`${G}.camaraKit().distancia()`);
    console.log(`  balanza («${c0.nombre}») desde «Ver todo»: ${(c0.fx * 100).toFixed(0)} % × ${(c0.fy * 100).toFixed(0)} % del lienzo`);
    // 1. solo la rueda, con el cursor sobre la balanza (como haría alguien: lo va siguiendo), hasta que ocupe medio lienzo
    let c = c0, n = 0;
    for (; n < 60 && Math.max(c.fx, c.fy) < 0.5; n++) {
      await raton(A, "mouseMoved", c.cx, c.cy);
      await raton(A, "mouseWheel", c.cx, c.cy, { deltaX: 0, deltaY: -120 }); await A.w(60);
      if (n % 4 === 3) { await quieta(A, G); c = await caja(A); }
    }
    await quieta(A, G); c = await caja(A);
    const dentro = c.b[0] > -2 && c.b[2] < c.W + 2 && c.b[1] > -2 && c.b[3] < c.H + 2;
    ok(Math.max(c.fx, c.fy) >= 0.5 && dentro, `solo con la rueda la balanza llega a medio lienzo (${n} vueltas; ${(c.fx * 100).toFixed(0)} % × ${(c.fy * 100).toFixed(0)} %, entera: ${dentro})`);
    await A.foto("nav-1-rueda.png");
    // 2. «Ver todo» sigue regresando a la vista completa
    await verTodo(A);
    const d1 = await A.evalua(`${G}.camaraKit().distancia()`);
    ok(Math.abs(d1 - d0) < d0 * 0.03, `«Ver todo» regresa después de la rueda (${d1.toFixed(3)} m de ${d0.toFixed(3)})`);
    // 3. doble clic sobre la balanza: la encuadra
    // un punto que sí es de la balanza (el centro de su caja es hueco: es un marco abierto)
    c = await caja(A); const e0 = await A.evalua(`${G}.camaraKit().encuadres`);
    const pt = await A.evalua(`(() => { const C = ${G}.camaraKit(), o = ${BAL}, b = C.pantallaDe(o);
      for (let fy = 0.5; fy < 1; fy += 0.05) for (let fx = 0.1; fx < 0.95; fx += 0.05) { const x = b[0] + (b[2] - b[0]) * fx, y = b[1] + (b[3] - b[1]) * fy; if (C.objetoEn(x, y) === o) return [x, y]; } return null; })()`);
    ok(!!pt, `hay un punto de la balanza para el doble clic (${pt && pt.map(Math.round)})`);
    if (pt) { c.cx = pt[0]; c.cy = pt[1]; }
    for (const k of [1, 2]) { await raton(A, "mousePressed", c.cx, c.cy, { button: "left", buttons: 1, clickCount: k }); await A.w(40); await raton(A, "mouseReleased", c.cx, c.cy, { button: "left", clickCount: k }); await A.w(80); }
    await A.w(200); await quieta(A, G); c = await caja(A);
    ok(await A.evalua(`${G}.camaraKit().encuadres`) === e0 + 1 && Math.max(c.fx, c.fy) > 0.35 && c.b[0] > 0 && c.b[2] < c.W, `doble clic encuadra la balanza (${(c.fx * 100).toFixed(0)} % × ${(c.fy * 100).toFixed(0)} %)`);
    await A.foto("nav-2-doble-clic.png");
    // 4. arrastrar con clic derecho y con Shift desplaza (el punto que se mira cambia, la distancia no)
    for (const [nombre, boton, mod] of [["clic derecho", "right", 0], ["Shift + clic", "left", 8]]) {
      await verTodo(A);
      const t0 = await A.evalua(`${G}.camaraKit().distancia()`), c1 = await caja(A), bt = boton === "right" ? 2 : 1;
      await raton(A, "mousePressed", 640, 400, { button: boton, buttons: bt, modifiers: mod, clickCount: 1 });
      for (let k = 1; k <= 10; k++) { await raton(A, "mouseMoved", 640 + k * 15, 400, { button: boton, buttons: bt, modifiers: mod }); await A.w(30); }
      await raton(A, "mouseReleased", 790, 400, { button: boton, buttons: 0, modifiers: mod, clickCount: 1 }); await quieta(A, G);
      const c2 = await caja(A), t1 = await A.evalua(`${G}.camaraKit().distancia()`);
      ok(c2.cx - c1.cx > 40 && Math.abs(c2.cy - c1.cy) < 30 && Math.abs(t1 - t0) < t0 * 0.03, `${nombre} desplaza la vista (la balanza se corre ${(c2.cx - c1.cx).toFixed(0)} px a la derecha)`);
    }
    // 5. desplazar a lo bruto: el punto que se mira no sale de la caja de la pieza
    await verTodo(A);
    for (let r = 0; r < 4; r++) {
      await raton(A, "mousePressed", 200, 400, { button: "right", buttons: 2, clickCount: 1 });
      for (let k = 1; k <= 10; k++) { await raton(A, "mouseMoved", 200 + k * 90, 400, { button: "right", buttons: 2 }); await A.w(20); }
      await raton(A, "mouseReleased", 1100, 400, { button: "right", buttons: 0, clickCount: 1 }); await A.w(200);
    }
    await quieta(A, G);
    const vis = await A.evalua(`(() => { const C = ${G}.camaraKit(), r = document.querySelector('canvas').getBoundingClientRect(); let algo = 0;
      for (const m of C.mallas()) { const b = C.pantallaDe(m); if (b[2] > 0 && b[0] < r.width && b[3] > 0 && b[1] < r.height) algo++; } return algo; })()`);
    ok(vis > 5, `tras desplazar a lo bruto la mesa sigue a la vista (${vis} piezas)`);
    const errs = await A.evalua("JSON.stringify(window.__errores||[])"); ok(errs === "[]", `sin errores (${errs})`);
  } finally { A.cerrar(); }
}

// ---------- cel: pellizco hacia el punto entre los dedos (separación, 390 × 844)
{
  const A = await arrancar({ raiz: RAIZ, salida: SALIDA });
  try {
    console.log("== separación (cel 390 × 844)");
    await A.abrir("separacion/index.html?captura=1", { ancho: 390, alto: 844, dpr: 3, listo: `!!window.${G} && ${G}.listo()` });
    await quieta(A, G);
    const c0 = await caja(A);
    await A.pellizco(c0.cx, c0.cy, 40, 200); await quieta(A, G);
    const c1 = await caja(A);
    ok(c1.fx > c0.fx * 1.3 && Math.hypot(c1.cx - c0.cx, c1.cy - c0.cy) < 0.25 * Math.hypot(c0.W, c0.H) * 0.3 + 25,
      `el pellizco acerca hacia la balanza, entre los dedos (${(c0.fx * 100).toFixed(0)} → ${(c1.fx * 100).toFixed(0)} %; se movió ${Math.hypot(c1.cx - c0.cx, c1.cy - c0.cy).toFixed(0)} px)`);
    const errs = await A.evalua("JSON.stringify(window.__errores||[])"); ok(errs === "[]", `sin errores (${errs})`);
  } finally { A.cerrar(); }
}

// ---------- «Ver todo» con marco y chips de abajo (bug de C, 13 dic): mechero a 360 × 640, DPR 3
{
  const A = await arrancar({ raiz: RAIZ, salida: SALIDA });
  try {
    console.log("== mechero (cel 360 × 640): CAM.verTodo con evitar");
    const M = "__mechero";
    await A.abrir("mechero/index.html?captura=1", { ancho: 360, alto: 640, dpr: 3, listo: `!!window.${M} && ${M}.listo()` });
    await hasta(A, `(() => { const C = ${M}.camaraKit(), a = JSON.stringify(C.marco()); return new Promise((r) => setTimeout(() => r(a === JSON.stringify(C.marco())), 400)); })()`);
    const EV = `["#preparar > summary", "#alternativos > summary"]`;
    await A.evalua(`(() => { const C = ${M}.camaraKit(); C.ir(C.verTodo({ dir: [0.42, 0.42, 1], evitar: ${EV} }), 0); })()`);
    await hasta(A, `!${M}.camaraKit().viajando()`); await A.w(150);
    const r = await A.evalua(`(() => { const C = ${M}.camaraKit(); return { mal: C.cortadas({ evitar: ${EV} }), marco: C.marco() }; })()`);
    ok(r.mal.length === 0, `con los chips en «evitar» ninguna pieza queda cortada ni bajo los chips (${JSON.stringify(r.mal)}; marco ${r.marco.a.toFixed(0)}–${r.marco.b.toFixed(0)})`);
    await A.foto("nav-3-mechero-360.png");
  } finally { A.cerrar(); }
}
console.log(mal ? `FALLARON ${mal}` : "TODO BIEN");
process.exit(mal ? 1 : 0);
