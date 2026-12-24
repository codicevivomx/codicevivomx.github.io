// ¿qué hay bajo el dedo en la pesa de 100 g después del aviso de orden? antes / ahora / ahora con el aviso transparente al dedo
import { arrancar } from "./probador.mjs";
const SP = "C:/Users/Gato/AppData/Local/Temp/claude/s/244424731381/scratchpad";
let k = 0;
for (const [nombre, wt, css] of [["antes", "wt-prueba", ""], ["ahora", "wt-e3", ""], ["ahora+", "wt-e3", ".escena .aviso{pointer-events:none}.escena .aviso .aviso-x{pointer-events:auto}"]]) {
  const A = await arrancar({ raiz: `${SP}/${wt}/plantilla/interactivos`, salida: "C:/Users/Gato/AppData/Local/Temp/carril-A/sonda", puerto: 8060 + k++ });
  for (const [ancho, alto] of [[360, 800], [390, 844], [412, 915]]) {
    await A.abrir("balanza/index.html?captura=1&calidad=ligera", { ancho, alto, dpr: 2, listo: "!!window.__balanza && __balanza.listo()" }); await A.w(1500);
    if (css) await A.evalua(`(document.head.insertAdjacentHTML("beforeend", "<style>${css}</style>"), true)`);
    const dedo = (type, x, y) => A.cdp("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
    const arr = async (p, dx) => { await dedo("touchStart", p.x, p.y); for (let i = 1; i <= 12; i++) { await dedo("touchMove", p.x + dx * i / 12, p.y); await A.w(30); } await dedo("touchEnd"); await A.w(700); };
    await A.evalua('(__balanza.ponerMuestra("piedra"), true)'); await A.w(600); await A.evalua('(__balanza.irA("brazos", true), true)'); await A.w(900);
    const p = await A.evalua('__balanza.pantallaControl("mover_10")'); await arr(p, 60);
    await A.evalua('(["mover_500","mover_100","mover_10"].forEach((c) => __balanza.moverPesa(c, 0, true)), __balanza.E.orden_mal = false, __balanza.cambio(), true)');
    const q = await A.evalua('__balanza.pantallaControl("mover_100")'), bajo = await A.evalua(`(() => { const e = document.elementFromPoint(${q.x}, ${q.y}); return e.id || e.className || e.tagName; })()`);
    await A.foto(`${nombre}-${ancho}.png`); await arr(q, 40);
    console.log(nombre, ancho, "pesa 100 en", Math.round(q.x), Math.round(q.y), "bajo el dedo:", bajo, "j100", await A.evalua("__balanza.E.jinete_100"));
  }
  A.cerrar();
}
process.exit(0);
