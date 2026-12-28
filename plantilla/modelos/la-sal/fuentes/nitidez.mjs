// nitidez.mjs — «La sal» en un celular de 360 en ligera: cuánto cuesta un cuadro a dos puntos por píxel, y si al aflojar regresa a uno. Con turno.
//   node nitidez.mjs <carpeta>      SIN_GPU=1: dibujando con el procesador, el peor caso
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), A = await arrancar({ raiz: RAIZ, salida: process.argv[2], puerto: 8075, gpu: !process.env.SIN_GPU }), tope = setTimeout(() => { A.cerrar(); process.exit(1); }, 100000); let mal = 0;
const T = "__pieza.motores.Tlahcuilo", J = async (/** @type {string} */ x) => JSON.parse(await A.evalua(`JSON.stringify(${x})`));
// un cuadro completo, leyendo un punto para que la tarjeta termine de verdad
const cuadro = () => J(`(() => { const c = document.querySelector("#lienzo canvas"), g = c.getContext("webgl2"), u = new Uint8Array(4), L = []; for (let i = 0; i < 24; i++) { const t = performance.now(); ${T}.TLA.dibujar(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, u); L.push(performance.now() - t); } L.sort((a, b) => a - b); return { lienzo: c.width + "x" + c.height, css: innerWidth + "x" + innerHeight, mediana_ms: Math.round(L[12] * 10) / 10, p90_ms: Math.round(L[21] * 10) / 10, dpr: ${T}.CAL.dpr() }; })()`);
try {
  for (const [w, h, movil] of /** @type {[number, number, boolean][]} */ ([[360, 640, true], [1366, 768, false]])) {
    await A.abrir("interactivos/la-sal/index.html?fuente&calidad=ligera", { ancho: w, alto: h, movil, listo: `innerWidth === ${w} && window.__pieza?.abierta === true && !!__pieza.motores.mano.M` }); await A.evalua('(__pieza.motores.Tlamatini.irA("echa"), 1)'); await A.w(2500);
    for (let k = 0; k < 4; k++) { const q = await cuadro(); console.log(`  ${w} · ${JSON.stringify(q)}`); if (w === 360 && k === 0 && q.dpr !== 2) { mal++; console.log("  MAL no abre a dos puntos por píxel"); } if (w !== 360 || !(await A.evalua(`${T}.CAL.nivel === "ligera" && ${T}.CAL.aflojar("prueba")`))) { if (w === 360 && q.dpr !== 1) { mal++; console.log(`  MAL al aflojar se queda en ${q.dpr}`); } break; } await A.w(700); }
  }
} finally { clearTimeout(tope); A.cerrar(); }
console.log(mal ? mal + " MAL" : "TODO BIEN"); process.exit(mal ? 1 : 0);
