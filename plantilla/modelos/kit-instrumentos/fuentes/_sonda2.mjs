// mechero en PC, práctica combustión con Guíame: ¿los aros de las pinzas quedan bajo la franja? (antes / ahora / sin contar «Controles alternativos»)
import { arrancar } from "./probador.mjs";
const SP = "C:/Users/Gato/AppData/Local/Temp/claude/s/244424731381/scratchpad"; let k = 0;
for (const [n, wt, css] of [["antes", "wt-prueba", ""], ["ahora", "wt-obj", ""], ["sinalt", "wt-obj", "#alternativos{display:none!important}"]]) {
  const A = await arrancar({ raiz: `${SP}/${wt}/plantilla/interactivos`, salida: "C:/Users/Gato/AppData/Local/Temp/carril-A/sonda2", puerto: 8070 + k++ });
  for (const [ancho, alto] of [[1552, 762], [1280, 720], [1920, 1080]]) {
    await A.abrir("mechero/index.html?captura=1&calidad=ligera", { ancho, alto, dpr: 1, movil: false, listo: "!!window.__mechero && (!__mechero.listo || __mechero.listo())" }); await A.w(1500);
    if (css) await A.evalua(`(document.head.insertAdjacentHTML("beforeend", "<style>${css}</style>"), true)`);
    await A.evalua('(__mechero.practica("combustion"), true)'); await A.w(2000); await A.evalua('(__mechero.abrirGuia(true), true)'); await A.w(1200);
    await A.evalua('(__mechero.pasoGuia("c_tomar2"), true)'); await A.w(2500);
    const r = await A.evalua(`(() => { const p = __mechero.pr().aros(), q = document.getElementById("pasos").getBoundingClientRect(), a = document.querySelector("#alternativos > summary")?.getBoundingClientRect(), e = document.elementFromPoint(p.x, p.y);
      return { aros: [Math.round(p.x), Math.round(p.y)], franja: [Math.round(q.left), Math.round(q.top), Math.round(q.right), Math.round(q.bottom)], alt: a && [Math.round(a.left), Math.round(a.top), Math.round(a.bottom)], bajo: e && (e.id || e.className || e.tagName) }; })()`);
    console.log(n, ancho, JSON.stringify(r)); await A.foto(`${n}-${ancho}.png`);
  }
  A.cerrar();
}
process.exit(0);
