import { arrancar } from "./probador.mjs";
const SP = "C:/Users/Gato/AppData/Local/Temp/claude/s/244424731381/scratchpad";
for (const [cual, dir] of [["antes", "wt-prueba"], ["ahora", "wt-obj"]]) for (const alto of [640, 780]) {
  const A = await arrancar({ raiz: `${SP}/${dir}/plantilla/interactivos`, puerto: 8071, salida: "C:/Users/Gato/AppData/Local/Temp/carril-A/sonda3" });
  try {
    await A.abrir("microscopio-demo/index.html?captura=1", { ancho: 360, alto, movil: true, listo: "!!window.__demo && !!window.__tlahcuilo && !!__tlahcuilo.nivel" }); await A.w(800);
    await A.evalua('__demo.irA("revolver", true); 0'); await A.w(1500);
    const j = async (e) => JSON.parse(await A.evalua(`JSON.stringify(${e})`));
    const p = await j('__demo.pantallaControl("revolver")'); await A.foto(`${cual}-${alto}.png`);
    const q = await j(`__demo.controlEn(${p.x}, ${p.y})`);
    for (const px of [90, 140, -90]) { const v0 = (await j("__demo.maitl()")).estados.revolver.valor;
      await A.evalua("__demo.borrarAvisosMaitl(); window.__v=[]; window.__k=1; (function f(){ __v.push(__demo.maitl().estados.revolver.valor); if (__k) requestAnimationFrame(f); })(); 0");
      await A.arrastrar(p.x, p.y, px, 0, 14, 20); await A.w(1500); await A.evalua("window.__k=0;0");
      const m = await j("__demo.maitl()"), vs = await j("[Math.min(...__v), Math.max(...__v)]");
      console.log(cual, alto, JSON.stringify({ p, q, px, v0, v1: m.estados.revolver.valor, vs, av: m.avisos.slice(0, 6) })); }
  } catch (e) { console.log(cual, alto, "ERROR", e.message); } A.cerrar();
}
