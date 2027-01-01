// Una foto por pieza en los niveles pedidos, para comparar deluxe con alta o con otra copia. Con turno.mjs.
//   node fotos-deluxe.mjs <carpeta> <nombre>     (RAIZ=<plantilla/interactivos de otra copia>; PIEZAS=balanza,ph; NIVELES=alta,deluxe; ANCHOS=433,1366)
import { arrancar } from "./probador.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const SAL = process.argv[2], NOMBRE = process.argv[3], RAIZ = process.env.RAIZ || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const lista = (/** @type {string} */ k, /** @type {string} */ si) => (process.env[k] || si).split(",");
const A = await arrancar({ raiz: RAIZ, salida: SAL, puerto: 8074, gpu: true }); let mal = 0;
for (const pieza of lista("PIEZAS", "microscopio-demo,balanza,mechero,estereoscopio,ph,termometro,separacion,dinamometro,prensa-jeringas")) for (const nivel of lista("NIVELES", "deluxe")) for (const ancho of lista("ANCHOS", "433").map(Number)) {
  const n = `${pieza}-${ancho}-${nivel}-${NOMBRE}`, [alto, dpr] = ancho > 800 ? [768, 1] : [905, 2.5];
  try {
    await A.abrir(`${pieza}/index.html?captura=1&fuente&calidad=${nivel}${pieza === "microscopio-demo" ? "&ojos=1" : ""}`, { ancho, alto, dpr, listo: "!!window.__tlahcuilo" });
    let ya = false; for (let t = 0; t < 20000 && !ya && !A.consola.some((/** @type {string} */ x) => /^ERROR/.test(x)); t += 200) { ya = await A.evalua(`__tlahcuilo.nivel === "${nivel}" && !__tlahcuilo.cambiando && document.getElementById("cargando")?.hidden !== false`).catch(() => false); await A.w(200); }
    await A.w(1000); await A.foto(`${n}.png`);
    const er = A.consola.filter((/** @type {string} */ x) => /^ERROR|^error/.test(x)); A.consola.length = 0;
    if (!ya || er.length) { mal++; console.log("MAL", n, (er[0] || "no llegó al nivel").slice(0, 300)); } else console.log("ok ", n);
  } catch (e) { mal++; console.log("MAL", n, String(e).slice(0, 300)); }
}
A.cerrar(); console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
