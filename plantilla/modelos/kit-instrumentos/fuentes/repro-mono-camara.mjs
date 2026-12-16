// reproducción reducida: pellizcos cerca de la orilla de abajo del lienzo → ¿el punto que se mira baja de la mesa?
import { arrancar } from "./probador.mjs";
import { fileURLToPath } from "node:url"; import { tmpdir } from "node:os"; import { join } from "node:path";
const RAIZ = fileURLToPath(new URL("../../../interactivos", import.meta.url)), SAL = join(tmpdir(), "carril-A", "mono");
const PIEZAS = (process.env.PIEZAS || "maitl,balanza,mechero").split(",");
const G = { maitl: "__maitl", balanza: "__balanza", mechero: "__mechero", dinamometro: "__dinamometro", ph: "__ph", probeta: "__probeta", separacion: "__separacion", termometro: "__termometro", estereoscopio: "__estereo", "prensa-jeringas": "__prensa", "microscopio-demo": "__demo" };
for (const p of PIEZAS) {
  const A = await arrancar({ raiz: RAIZ, salida: SAL, puerto: 8041 }), g = G[p];
  const toca = (type, pts) => A.cdp("Input.dispatchTouchEvent", { type, touchPoints: pts.map((q, i) => ({ x: Math.round(q.x), y: Math.round(q.y), id: i })) });
  const hasta = async (e, tope = 30000) => { const t = Date.now(); while (Date.now() - t < tope) { if (await A.evalua(e).catch(() => false)) return true; await A.w(100); } return false; };
  try {
    await A.abrir(`${p}/index.html${p === "microscopio-demo" ? "?captura=frio" : "?bienvenida=0"}`, { ancho: 360, alto: 640, dpr: 3, listo: "document.readyState === 'complete'" });
    const b = await A.evalua(`(() => { const b = document.getElementById("empezar"); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
    if (b) { await toca("touchStart", [b]); await A.w(50); await toca("touchEnd", []); }
    await hasta(`!!window.${g} && (${g}.listo ? ${g}.listo() : true) && (!document.getElementById("cargando") || document.getElementById("cargando").hidden)`);
    await A.w(1500);
    const lee = () => A.evalua(`(() => { const g = ${g}, c = g.cam(), C = g.camaraKit ? g.camaraKit() : g.CAM; return JSON.stringify({ cam: c.slice(0, 3), t: c.length > 3 ? c.slice(3) : g.objetivo ? g.objetivo().map((v) => +v.toFixed(4)) : null, suelo: C && C.suelo ? +C.suelo().toFixed(4) : null, bajo: C && C.bajoLaMesa ? C.bajoLaMesa() : null, dentro: C ? C.dentro() : null, pegada: C ? C.pegada() : null, rescates: C ? C.rescates : null, zoom: visualViewport.scale }); })()`);
    console.log(p, "inicio  ", await lee());
    // un punto del lienzo, abajo, donde el dedo llega al lienzo
    const pt = await A.evalua(`(() => { const c = document.querySelector("#lienzo canvas") || document.querySelector("canvas"); for (const y of [600, 560, 520, 480, 440, 400]) for (const x of [180, 120, 240]) { if (document.elementFromPoint(x - 30, y) === c && document.elementFromPoint(x + 30, y) === c) return { x, y }; } return null; })()`);
    console.log(p, "punto del pellizco", JSON.stringify(pt));
    if (pt) {
      for (let v = 1; v <= 6; v++) {
        const dos = (d) => [{ x: pt.x - d / 2, y: pt.y }, { x: pt.x + d / 2, y: pt.y }];
        await toca("touchStart", dos(40)); for (let k = 1; k <= 8; k++) { await toca("touchMove", dos(40 + 30 * k)); await A.w(16); } await toca("touchEnd", []);
        await A.w(400);
      }
      await A.w(3500);
      console.log(p, "tras 6 pellizcos de abrir (40 → 280 px) abajo:", await lee());
      await A.foto(`repro-camara-${p}.png`);
      // «Ver todo» lo arregla?
      const vt = await A.evalua(`(() => { const b = document.querySelector('[data-vista="completa"]'); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
      if (vt) { await toca("touchStart", [vt]); await A.w(50); await toca("touchEnd", []); await A.w(2500); console.log(p, "tras «Ver todo»:", await lee()); }
    }
    console.log(p, "errores:", await A.evalua("JSON.stringify(window.__errores || [])"));
  } finally { A.cerrar(); await A.w(800); }
}
