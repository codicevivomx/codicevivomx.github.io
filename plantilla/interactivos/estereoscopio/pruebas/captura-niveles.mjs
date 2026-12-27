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
  for (const n of NIVELES) for (const [ancho, alto, dpr] of [[360, 640, 2], [433, 961, 2], [1366, 768, 1]]) {
    await A.abrir(`interactivos/estereoscopio/index.html?captura=1&calidad=${n}`, { ancho, alto, dpr, movil: ancho < 800, listo: "!!window.__estereo" });
    await A.evalua(`document.getElementById("empezar").click()`);
    if (!await hasta("__estereo.listo()", 20000)) continue;
    if (!OTRA) await hasta(`__estereo.tla().nivel === "${n}" && !__estereo.tla().cambiando`, 15000);
    await A.evalua(`document.querySelectorAll(".kit-bienvenida").forEach((x) => x.remove()); document.querySelectorAll("dialog[open]").forEach((d) => d.close()); __estereo.luz("arriba", true)`);
    await A.w(900); await A.foto(`${n}-${ancho}.png`);
    if (!OTRA) {      // «Ver todo»: el instrumento entero, sin tocar las orillas ni el letrero de abajo
      const m = JSON.parse(await A.evalua(`(() => { const r = document.querySelector("#lienzo canvas").getBoundingClientRect(), s = __estereo.silueta(), q = document.getElementById("pista").getBoundingClientRect(), v = document.getElementById("vistas").getBoundingClientRect(); return JSON.stringify({ izq: Math.round(s[0] - r.left), der: Math.round(r.right - s[2]), arriba: Math.round(s[1] - (v.left < r.right && v.bottom < r.top + r.height / 2 ? v.bottom : r.top)), abajo: Math.round((q.width ? q.top : r.bottom) - s[3]) }); })()`));
      const cabe = Object.values(m).every((x) => x >= 6); if (!cabe) mal++; console.log(cabe ? "  ok " : "  MAL", `${n} ${ancho} · aire alrededor, px:`, JSON.stringify(m)); }
    if (!OTRA) console.log(n, ancho, await A.evalua(`(() => { const T = __estereo.tla(), V = T.vestidos[T.nivel]; let ll = 0; T.raiz.traverseVisible((o) => { if (o.isMesh && o.material.visible !== false) ll++; }); return JSON.stringify({ nivel: T.nivel, faltan: V.faltan, difieren: V.difieren, juntas: V.juntas, llamadas: ll, tocables: V.datos.tocables.length, colores: Object.keys(V.datos.mats), tinta: T.tinta() }); })()`));
    // los dos letreros de la base, con las luces apagadas y prendidas
    if (!OTRA && n === "alta") for (const on of [false, true]) { await A.evalua(`__estereo.irA("luces"); __estereo.luz("arriba", ${on}); __estereo.luz("abajo", ${on})`); await A.w(1200); await A.foto(`luces-${ancho}-${on ? "prendidas" : "apagadas"}.png`); }
    await A.evalua(`__estereo.luz("abajo", false); __estereo.luz("arriba", true)`);
    if (ancho !== 360) { await A.evalua("__estereo.abrirOcular()"); await A.w(1800); await A.foto(`${n}-${ancho}-ocular.png`); }
  }
} finally { const e = A.consola.filter((x) => !/favicon/.test(x)); if (e.length) { mal++; console.log("consola:", JSON.stringify(e).slice(0, 900)); } await A.cerrar(); }
console.log(mal ? `MAL: ${mal}` : "TODO BIEN");
