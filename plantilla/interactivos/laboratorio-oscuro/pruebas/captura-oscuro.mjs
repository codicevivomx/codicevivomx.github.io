// Capturas del escenario, siempre con el semáforo: turno.mjs captura-oscuro "node …/captura-oscuro.mjs <carpeta> <tarea> …"
//   <ancho>x<alto>[q]:<momento>   momentos: abrir, busca, tocado, a-oscuras, libre-azul, pregunta, comprueba, porque, libre-roja, solo, minimo · q: movimiento reducido
import { fileURLToPath } from "node:url"; import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
const [salida, ...T] = process.argv.slice(2), A = await arrancar({ raiz: fileURLToPath(new URL("../../../..", import.meta.url)), puerto: 8056, salida, gpu: true }), D = "plantilla/interactivos/laboratorio-oscuro/";
const HAZ = { abrir: "o.avanzar(0.6)", busca: "o.avanzar(0.5); o.tocar(-0.27, 1.4); o.avanzar(1.1)", pregunta: "o.tocar(0, 1.36); o.pregunta(); o.avanzar(1.6)", comprueba: "o.tocar(0, 1.36); o.pregunta(); o.avanzar(1.4); o.comprueba(0); o.avanzar(0.3)", porque: "o.tocar(0, 1.36); o.pregunta(); o.avanzar(1.4); o.porque(); o.avanzar(1.2)", "libre-roja": "o.porque(); o.libre(); document.querySelector('[data-n=roja]').click(); o.avanzar(1.5)", "a-oscuras": "o.tocar(0, 1.36); o.pregunta(); o.avanzar(1.4); o.porque(); o.avanzar(0.3)", "libre-azul": "o.porque(); o.avanzar(1); o.libre(); document.querySelector('[data-n=azul]').click(); o.avanzar(1.5)", tocado: "o.avanzar(0.5)", solo: "o.avanzar(24)", minimo: "o.avanzar(0.8)" };
for (const t of T) {
  const [m, cual] = t.split(":"), quieto = m.endsWith("q"), [w, h] = m.replace("q", "").split("x").map(Number); A.consola.length = 0;
  try {
    await A.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: quieto ? "reduce" : "no-preference" }] });
    await A.abrir(D + (cual === "minimo" ? "uso-minimo.html" : "index.html") + "?prueba", { ancho: w, alto: h, movil: w < 700, dpr: w < 700 ? 2 : 1, listo: "!!window.__oscuro" });
    if (cual === "tocado") { await A.toque(w < 900 ? w / 2 : w * 0.33, h * (w < 900 ? 0.46 : 0.68)); await A.evalua("window.__oscuro.avanzar(1.2)"); }
    const r = await A.evalua(`(()=>{const o=window.__oscuro;${HAZ[cual]};const v=[...document.querySelectorAll("button")].map(b=>[b.textContent,b.getBoundingClientRect()]),h=document.querySelector("#hoja");return JSON.stringify({estado:o.estado?.(),...o.medida(),chico:v.filter(([,r])=>r.height<43.9||r.width<43.9).map(([t])=>t),rueda:h?h.scrollHeight>h.clientHeight+1:false,desborda:document.documentElement.scrollWidth>innerWidth})})()`);
    await A.w(400); await A.foto(`${m}-${cual}.png`); console.log(t, r, [...new Set(A.consola)].slice(0, 3).join(" | ").slice(0, 500));
  } catch (e) { console.log(t, "FALLA", e.message.slice(0, 500), [...new Set(A.consola)].slice(0, 3).join(" | ").slice(0, 700)); }
}
A.cerrar?.(); process.exit(0);
