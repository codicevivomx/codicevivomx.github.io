// Encuadres a comparar (28 dic): fotos del mismo cuadro con la imagen recorrida distinto. Con turno.  FOTOS=carpeta · FUENTE=1
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const A = await arrancar({ raiz: resolve(dirname(fileURLToPath(import.meta.url)), "../../../interactivos"), salida: process.env.FOTOS || ".", puerto: 8464, gpu: true }), J = (e) => A.evalua(e);
const hasta = async (e, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await A.evalua(`!!(${e})`)) return true; await A.w(60); } return false; };
for (const [ancho, alto, cuadro, variantes] of [[360, 740, "platina", [[0.12, 0], [0.06, 0], [0.06, 0.03], [0.08, -0.04]]], [1366, 768, "enfocas", [[0, 0.2], [0, 0.28], [0, 0.36]]], [1920, 1080, "enfocas", [[0, 0.28], [0, 0.36]]]]) {
  await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1&calidad=alta${process.env.FUENTE ? "&fuente" : ""}`, { ancho, alto, movil: ancho < 900, dpr: 1, listo: "!!window.__demo?.ojos?.()?.P.activa" });
  await hasta("__demo.ojos().D.lista", 15000); await J("(() => { const D = __demo; D.E.luz = true; D.objetos().aLaPlatina(); D.E.laminilla = true; D.E.lam = 0; D.E.rev = D.E.revVis = 0; D.cambio(); D.ojos().irAPaso(4); return 1; })()"); await A.w(1300);
  if (cuadro === "enfocas") { await J("(() => { __demo.E.platina = -0.0003; __demo.cambio(); __demo.abrirOcular(); return 1; })()"); await hasta("__demo.modo() === 'ocular'", 5000); await A.w(1200); }
  for (const c of variantes) { await J(`(() => { const o = __demo.ojos(); o.CUADROS.${cuadro}.corre = [${c}]; o.O.actual = ""; o.O.ir("${cuadro}", { dur: 60 }); __demo.cambio(); return 1; })()`); await A.w(700); await A.foto(`enc-${ancho}-${c.join("_")}.png`); }
}
A.cerrar(); process.exit(0);
