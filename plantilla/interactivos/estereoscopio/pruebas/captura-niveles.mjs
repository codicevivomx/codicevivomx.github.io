// Capturas del instrumento en cada nivel de Tlahcuilo (o de otra versión, para comparar), con lo que cuesta dibujar cada uno.
//   node plantilla/interactivos/estereoscopio/pruebas/captura-niveles.mjs <carpeta> [ligera,alta,deluxe] [raíz de otra versión]
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const SALIDA = process.argv[2], NIVELES = (process.argv[3] || "ligera,alta,deluxe").split(","), OTRA = process.argv[4];
const RAIZ = OTRA || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8063, gpu: true }); let mal = 0;
const hasta = async (c, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await A.evalua(c)) return true; } catch { /* cambia la página */ } await A.w(100); } mal++; console.log("  MAL no llegó:", c); return false; };
try {
  for (const n of NIVELES) for (const [ancho, alto, dpr] of [[433, 961, 2], [1366, 768, 1]]) {
    await A.abrir(`interactivos/estereoscopio/index.html?captura=1&calidad=${n}`, { ancho, alto, dpr, movil: ancho < 800, listo: "!!window.__estereo" });
    await A.evalua(`document.getElementById("empezar").click()`);
    if (!await hasta("__estereo.listo()", 20000)) continue;
    if (!OTRA) await hasta(`__estereo.tla().nivel === "${n}" && !__estereo.tla().cambiando`, 15000);
    await A.evalua(`document.querySelectorAll(".kit-bienvenida").forEach((x) => x.remove()); document.querySelectorAll("dialog[open]").forEach((d) => d.close()); __estereo.luz("arriba", true)`);
    await A.w(900); await A.foto(`${n}-${ancho}.png`);
    if (!OTRA) console.log(n, ancho, await A.evalua(`(() => { const T = __estereo.tla(), V = T.vestidos[T.nivel]; let ll = 0; T.raiz.traverseVisible((o) => { if (o.isMesh && o.material.visible !== false) ll++; }); return JSON.stringify({ nivel: T.nivel, faltan: V.faltan, difieren: V.difieren, juntas: V.juntas, llamadas: ll, tocables: V.datos.tocables.length, colores: Object.keys(V.datos.mats), tinta: T.tinta() }); })()`));
    await A.evalua("__estereo.abrirOcular()"); await A.w(1800); await A.foto(`${n}-${ancho}-ocular.png`);
  }
} finally { const e = A.consola.filter((x) => !/favicon/.test(x)); if (e.length) { mal++; console.log("consola:", JSON.stringify(e).slice(0, 900)); } await A.cerrar(); }
console.log(mal ? `MAL: ${mal}` : "TODO BIEN");
