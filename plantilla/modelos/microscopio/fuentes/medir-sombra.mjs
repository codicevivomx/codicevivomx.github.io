// Costo de la sombra de la mesa (kit/sombra.js), por nivel: cuadros por segundo con y sin ella, girando la vista (la
// sombra no se redibuja: solo se pinta su cuadro) y moviendo la platina sin parar (la silueta se redibuja), y cuánto
// tarda un redibujo. Medida: solo en modo noche, por el semáforo con --medida.
//   node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs --medida "medir-sombra" "node plantilla/modelos/microscopio/fuentes/medir-sombra.mjs"
//   env: CPU (por omisión 6) · SIN_GPU=1 · NIVELES=ligera,alta,deluxe
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), PIEZA = "microscopio-demo";
const CPU = +(process.env.CPU || 6), NIVELES = (process.env.NIVELES || "ligera,alta,deluxe").split(","), SEG = 3500;
const A = await arrancar({ raiz: RAIZ, salida: join(tmpdir(), "carril-A", "sombra"), puerto: 8058, gpu: !process.env.SIN_GPU });
const j = async (x) => JSON.parse(await A.evalua(x));
const hasta = async (e, ms = 60000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await A.evalua(e).catch(() => false)) return true; await A.w(100); } return false; };
const EN_PAGINA = `(() => {
  const T = __tlahcuilo, S = T.sombraMesa, act = S.actualizar, usar = S.usar;
  window.__ms = {
    t: [], on: false, mover: false,
    sombra(v) { S.malla.visible = v; S.actualizar = v ? act : () => {}; S.usar = v ? usar : () => {}; __demo.cambio(); },
    ir(mover) { this.t = []; this.on = true; this.mover = mover; this.s0 = T.sombras; const p0 = __demo.E.platina;
      const f = (t) => { if (!this.on) { __demo.E.platina = p0; __demo.cambio(); return; } this.t.push(t);
        if (this.mover) { __demo.E.platina = p0 + 0.004 * Math.sin(t / 300); __demo.cambio(); } requestAnimationFrame(f); }; requestAnimationFrame(f); },
    alto() { this.on = false; const a = this.t, d = a.slice(1).map((v, i) => v - a[i]).sort((x, y) => x - y);
      return JSON.stringify({ fps: +((a.length - 1) / (a.at(-1) - a[0]) * 1000).toFixed(1), p95: +d[Math.floor(d.length * 0.95)].toFixed(1), max: +d.at(-1).toFixed(1), redibujos: T.sombras - this.s0 }); },
    // un redibujo de la silueta, con la tarjeta ya vacía antes y después (gl.finish)
    redibujo(n = 40) { const { renderer, escena } = __demo.tres(), gl = renderer.getContext(); gl.finish(); const t0 = performance.now();
      for (let i = 0; i < n; i++) act.call(S, renderer, escena); gl.finish(); return +((performance.now() - t0) / n).toFixed(2); },
  };
  return true;
})()`;
const filas = [];
try {
  for (const nv of NIVELES) {
    await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
    await A.abrir(`${PIEZA}/index.html?captura=1&calidad=${nv}`, { ancho: 390, alto: 844, dpr: 3, listo: "!!window.__tlahcuilo && !!__tlahcuilo.nivel && !!window.__demo" });
    if (!(await hasta(`__tlahcuilo.nivel === "${nv}" && !__tlahcuilo.cambiando && !!__tlahcuilo.sombraMesa`))) { console.log(`MAL no entró ${nv} o no hay sombra`); continue; }
    await A.evalua(EN_PAGINA); await A.w(500);
    if (filas.length === 0) console.log("gráficos:", await A.evalua(`(() => { const g = __demo.tres().renderer.getContext(), x = g.getExtension("WEBGL_debug_renderer_info"); return x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : "?"; })()`));
    const lienzo = await j(`JSON.stringify((() => { const r = __demo.tres().renderer.domElement.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; })())`);
    const fila = { nivel: nv, redibujo_ms: await j(`__ms.redibujo()`) };
    await A.cdp("Emulation.setCPUThrottlingRate", { rate: CPU }); await A.w(400);
    fila.redibujo_ms_cpu = await j(`__ms.redibujo(20)`);
    for (const caso of ["girar", "mover"]) for (const con of [true, false, true, false]) {      // dos vueltas alternadas: se promedian
      await A.evalua(`__ms.sombra(${con}); true`); await A.w(300);
      const x0 = lienzo.x + lienzo.w * 0.12, y0 = lienzo.y + lienzo.h * 0.8, ida = lienzo.w * 0.7;
      if (caso === "girar") await A.puntero("abajo", x0, y0);
      await A.evalua(`__ms.ir(${caso === "mover"}); true`);
      const t0 = Date.now(); let k = 0;
      while (Date.now() - t0 < SEG) { k++; if (caso === "girar") { const f = (k % 60) / 60, u = f < 0.5 ? f * 2 : 2 - f * 2; await A.puntero("mover", x0 + ida * u, y0 - 30 * u); } await A.w(8); }
      const r = await j("__ms.alto()"); if (caso === "girar") await A.puntero("arriba", x0, y0);
      (fila[`${caso}_${con ? "con" : "sin"}`] ||= []).push(r);
    }
    await A.evalua(`__ms.sombra(true); true`);
    await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
    filas.push(fila);
    const med = (k, c) => +(fila[k].reduce((s, r) => s + r[c], 0) / fila[k].length).toFixed(1);
    console.log(`${nv} · un redibujo de la silueta: ${fila.redibujo_ms} ms (CPU ×${CPU}: ${fila.redibujo_ms_cpu} ms)`);
    for (const caso of ["girar", "mover"]) {
      const c = med(`${caso}_con`, "fps"), s = med(`${caso}_sin`, "fps");
      console.log(`${nv} · ${caso === "girar" ? "girando la vista" : "moviendo la platina"} (CPU ×${CPU}): ${c} fps con sombra, ${s} sin · cuesta ${(1000 / c - 1000 / s).toFixed(2)} ms por cuadro · p95 ${med(`${caso}_con`, "p95")} / ${med(`${caso}_sin`, "p95")} ms · redibujos con sombra: ${fila[`${caso}_con`].map((r) => r.redibujos).join(", ")}`);
    }
  }
  console.log("JSON " + JSON.stringify(filas));
} finally { A.cerrar(); }
process.exit(filas.length === NIVELES.length ? 0 : 1);
