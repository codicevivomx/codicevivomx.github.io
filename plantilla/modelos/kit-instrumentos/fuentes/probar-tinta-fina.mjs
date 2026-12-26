// El contorno de deluxe en pantallas de un punto por pixel (kit/tinta.js, uFina): foto de antes y después, y cuánto cuesta. Con turno.mjs.
//   node probar-tinta-fina.mjs <pieza> [carpeta]     (RAIZ=<plantilla/interactivos de otra copia>)
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const id = process.argv[2], SAL = process.argv[3] || join(tmpdir(), "carril-A", "tinta-fina"), RAIZ = process.env.RAIZ || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const A = await arrancar({ raiz: RAIZ, salida: SAL, puerto: 8071, gpu: true }); let mal = 0;
const di = (/** @type {boolean} */ si, /** @type {string} */ t) => { if (!si) mal++; console.log(si ? "ok " : "MAL", t); };
const hasta = async (/** @type {string} */ e, ms = 25000) => { for (let t = 0; t < ms; t += 150) { if (await A.evalua(e).catch(() => false)) return true; await A.w(150); } return false; };
// el costo de un cuadro: tandas de 20 seguidos y al final leer un pixel, que obliga a la tarjeta a terminar todos
const COSTO = `(() => { const gl = document.querySelector("canvas").getContext("webgl2"), p = new Uint8Array(4), ms = []; for (let i = 0; i < 9; i++) { const t = performance.now(); for (let k = 0; k < 20; k++) __tlahcuilo.dibujar(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p); ms.push((performance.now() - t) / 20); } ms.sort((a, b) => a - b); return ms[4].toFixed(2) + " ms por cuadro (de " + ms[0].toFixed(2) + " a " + ms[8].toFixed(2) + ")"; })()`;
// y los cuadros por segundo de verdad, dibujando sin parar 2.5 s como cuando se gira
const CUADROS = `new Promise((si) => { let n = 0, t0 = 0; const f = (t) => { t0 ||= t; __tlahcuilo.dibujar(); n++; t - t0 > 2500 ? si(((n - 1) * 1000 / (t - t0)).toFixed(1) + " cuadros/s") : requestAnimationFrame(f); }; requestAnimationFrame(f); })`;
for (const [ancho, alto, dpr] of [[1366, 768, 1], [1920, 1080, 1], [390, 844, 2]]) {
  await A.abrir(`${id}/index.html?captura=1&fuente&calidad=deluxe`, { ancho, alto, dpr, listo: "!!window.__tlahcuilo" });
  di(await hasta(`__tlahcuilo.nivel === "deluxe" && !__tlahcuilo.cambiando && document.getElementById("cargando")?.hidden !== false`), `${id} ${ancho}: deluxe a la vista`); await A.w(900);
  for (const fina of [false, true, false, true]) {      // dos vueltas: si la PC está ocupada, se nota
    await A.evalua(`(__tlahcuilo.tintaAjustes({ ...__tlahcuilo.tintaAjustes(), fina: ${fina} }), __tlahcuilo.dibujar(), 1)`); await A.w(500);
    await A.foto(`${id}-${ancho}-${fina ? "despues" : "antes"}.png`); console.log("    ", ancho, fina ? "después" : "antes  ", await A.evalua(COSTO), "·", await A.evalua(CUADROS));
  }
  const er = A.consola.filter((/** @type {string} */ x) => /^ERROR|^error|tinta-deluxe/.test(x)); A.consola.length = 0; di(!er.length, `${id} ${ancho}: sin errores ni avisos ${er[0]?.slice(0, 300) || ""}`);
}
A.cerrar(); console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
