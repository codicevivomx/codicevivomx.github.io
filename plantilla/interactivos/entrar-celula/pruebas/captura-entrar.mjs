// Capturas de «Entrar a la célula» a tamaño completo: cada momento del viaje, en cel (390 × 844, DPR 3), PC y proyector.
// Mueve el tiempo a mano (?captura): el gancho __entrar pone el momento y la página lo dibuja como lo haría sola.
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "captura-entrar" "node plantilla/interactivos/entrar-celula/pruebas/captura-entrar.mjs <carpeta> [390,1366,1920] [momentos] [calidad]"
import { fileURLToPath } from "node:url";
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";

const RAIZ = fileURLToPath(new URL("../../../", import.meta.url));
const SAL = process.argv[2], CUALES = (process.argv[3] || "390,1366,1920").split(",").map(Number), SOLO = process.argv[4] && process.argv[4] !== "todo" ? process.argv[4].split(",") : null, CALIDAD = process.argv[5] || "alta";
const T = { 360: [360, 640, 3, true], 390: [390, 844, 3, true], 433: [433, 936, 2.5, true], 1366: [1366, 768, 1, false], 1920: [1920, 1080, 1, false] };
const dentro = { etapa: "dentro", p: 1, e: 1, foco: 0 };
const M = {
  "00-portada": { etapa: "viaje", p: 0 },                       // sin letras ni botones: de aquí salen portada.webp y portada-ancha.webp
  "01-lejos": { etapa: "viaje", p: 0 }, "02-viaje": { etapa: "viaje", p: 0.4 }, "03-viaje": { etapa: "viaje", p: 0.7 }, "04-lente": { etapa: "viaje", p: 0.9 }, "05-casi": { etapa: "viaje", p: 0.985 },
  "06-borroso": { etapa: "campo", p: 1, foco: 9.2 }, "07-campo": { etapa: "campo", p: 1, foco: 0 },
  "08-baja": { etapa: "entra", p: 1, e: 0.25, foco: 0 }, "09-abre": { etapa: "entra", p: 1, e: 0.42, foco: 0 }, "10-cruza": { etapa: "entra", p: 1, e: 0.6, foco: 0 }, "11-gira": { etapa: "entra", p: 1, e: 0.8, foco: 0 },
  "12-dentro": { ...dentro }, "13-nucleo": { ...dentro, mira: { yaw: 0.32, pitch: 0.05 } }, "14-lado": { ...dentro, mira: { yaw: 1.25, pitch: 0 } }, "15-atras": { ...dentro, mira: { yaw: 2.9, pitch: 0.15 } }, "16-abajo": { ...dentro, mira: { yaw: 0.2, pitch: -0.7 } },
  "17-sale": { ...dentro, V: 0.8, modo: "sal", flujo: 0.9, mira: { yaw: 0.15, pitch: 0 } }, "18-seca": { ...dentro, V: 0.43, modo: "seca", flujo: 0, mira: { yaw: 0, avance: 0.035, avanceMeta: 0.035 } }, "19-seca-lado": { ...dentro, V: 0.43, modo: "seca", mira: { yaw: 0.9, pitch: 0.1, avance: 0.035, avanceMeta: 0.035 } }, "20-vuelve": { ...dentro, V: 0.6, modo: "agua", flujo: -0.9, mira: { yaw: 0, pitch: 0, avance: 0.06, avanceMeta: 0.06 } },
  "21-seca-dentro": { ...dentro, V: 0.43, modo: "seca", mira: { yaw: 0.25, pitch: 0, avance: 0.3, avanceMeta: 0.3 } },
};
const A = await arrancar({ raiz: RAIZ, salida: SAL, puerto: 8073, gpu: true });
for (const n of CUALES) {
  const [ancho, alto, dpr, movil] = T[n];
  await A.abrir(`interactivos/entrar-celula/index.html?fuente&captura=1&calidad=${CALIDAD}`, { ancho, alto, dpr, movil, listo: "!!window.__entrar" });
  await A.evalua("__entrar.empezar().then(() => true)");
  for (let i = 0; i < 100 && !(await A.evalua(`getComputedStyle(document.getElementById("lienzo")).opacity === "1" && document.getElementById("fija").hidden`)); i++) await A.w(50);      // el microscopio aparece con un fundido: la foto espera a que termine
  for (const [k, o] of Object.entries(M)) {
    if (SOLO && !SOLO.some((s) => k.startsWith(s))) continue;
    await A.evalua(`(()=>{const o=${JSON.stringify({ V: 1, modo: "", flujo: 0, e: 0, ...o, mira: { yaw: 0, pitch: 0, avance: 0.17, avanceMeta: 0.17, ...(o.mira || {}) } })};__entrar.poner(o);__entrar.paso(0);return true})()`);
    await A.evalua(`(()=>{for(const q of [".arriba",".abajo","#senal"])document.querySelector(q).style.display=${k.startsWith("00")}?"none":"";if(${k > "12-"})document.getElementById("letrero").hidden=true;return true})()`);
    await A.w(120); await A.foto(`${n}-${k}.png`);
    console.log(n, k, JSON.stringify(await A.evalua("JSON.stringify(__entrar.estado().dibuja)")));
  }
  console.log(n, await A.evalua("JSON.stringify(__entrar.estado().tri)"));
}
if (A.consola.length) console.log("consola:", A.consola.slice(0, 12).join("\n"));
await A.cerrar();
