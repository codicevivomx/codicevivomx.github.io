import { arrancar } from "./probador.mjs";
const SP = "C:/Users/Gato/AppData/Local/Temp/claude/s/244424731381/scratchpad", P = "__maitl";
for (const [cual, dir] of [["antes", "wt-prueba"], ["ahora", "wt-obj"]]) {
  const A = await arrancar({ raiz: `${SP}/${dir}/plantilla/interactivos`, puerto: 8072, salida: "C:/Users/Gato/AppData/Local/Temp/carril-A/sonda5" }), ev = (e) => A.evalua(e);
  try {
    await A.abrir("maitl/index.html", { ancho: 360, alto: 640, movil: true, listo: "!!window.__maitl" }); await A.w(1200);
    const toca = (type, pts) => A.cdp("Input.dispatchTouchEvent", { type, touchPoints: pts.map((p, i) => ({ x: Math.round(p.x), y: Math.round(p.y), id: i })) });
    const est = async () => JSON.parse(await ev(`JSON.stringify(${P}.M.estado())`));
    const mide = async (n) => { const p = JSON.parse(await ev(`JSON.stringify(${P}.M.pantalla("pesa"))`)); console.log(cual, n, JSON.stringify(p), await ev(`(() => { const p = ${P}.M.pantalla("pesa"), e = document.elementFromPoint(p.x, p.y), o = ${P}.M.objetoEn(p.x, p.y); return JSON.stringify({ el: e && (e.tagName + "#" + e.id + "." + e.className), obj: o && (o.id || String(o)) }); })()`)); return p; };
    const tomar = async (n) => { const p = await mide(n); await toca("touchStart", [p]); await A.w(50); await toca("touchEnd", []); await A.w(1500); const e = await est(); console.log(cual, n, "mano:", e.mano?.id ?? null, "avisos:", await ev(`JSON.stringify(${P}.E.avisos.slice(-3))`)); };
    await ev(`(${P}.reiniciar(), ${P}.ponerCam("completa"), true)`); await A.w(800);
    await tomar("primera"); await ev(`(${P}.M.llevar(-0.05, 0.14), true)`); await A.w(1500); await ev(`(${P}.M.soltar(), true)`); await A.w(2000);
    await A.foto(`${cual}-soltada.png`); await tomar("segunda"); await A.foto(`${cual}-segunda.png`); await tomar("tercera");
  } catch (e) { console.log(cual, "ERROR", e.message); } A.cerrar();
}
