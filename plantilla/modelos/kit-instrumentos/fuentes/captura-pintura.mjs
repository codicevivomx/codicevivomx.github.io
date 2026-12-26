// El blanco frío (kit/pintura.js) en microscopio, balanza y mechero: ligera, alta y deluxe, a 390 y a 1366. Con turno.mjs.
// Cada captura espera a que el nivel pedido sea el que se ve; si no llega, falla en vez de tomar otro.
//   node captura-pintura.mjs <microscopio-demo|balanza|mechero|estereoscopio> [carpeta]     (RAIZ=<plantilla/interactivos de otra copia>; EXTRA=sombra agrega &sombra=1 y lo pone en el nombre; NIVELES=ligera,alta; ANCHOS=433,1366; NOMBRE=antes lo pone en el nombre; SOLO=1 sin acercamientos; SIN_TLA=1 pieza sin Tlahcuilo)
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const id = process.argv[2], SAL = process.argv[3] || join(tmpdir(), "carril-A", "blanco-frio"), RAIZ = process.env.RAIZ || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const g = /** @type {Record<string, string>} */ ({ "microscopio-demo": "__demo", mechero: "__mechero", balanza: "__balanza", estereoscopio: "__estereo" })[id], PUERTO = { "microscopio-demo": 8067, balanza: 8068, mechero: 8069, estereoscopio: 8072 }[id];
let mal = 0; const A = await arrancar({ raiz: RAIZ, salida: SAL, puerto: PUERTO, gpu: true });
const hasta = async (/** @type {string} */ e, ms = 25000) => { for (let t = 0; t < ms; t += 150) { if (await A.evalua(e).catch(() => false)) return true; await A.w(150); } return false; };
const EXTRA = process.env.EXTRA || "", NIVELES = (process.env.NIVELES || "ligera,alta,deluxe").split(",");
for (const nivel of NIVELES) for (const ancho of (process.env.ANCHOS || "390,1366").split(",").map(Number)) {
  const [alto, dpr] = ancho > 800 ? [768, 1] : [ancho === 360 ? 740 : ancho === 433 ? 905 : 844, 2], SIN = process.env.SIN_TLA === "1", SOLO = process.env.SOLO === "1";
  const n = `${id}-${ancho}-${nivel}${EXTRA && "-" + EXTRA}${process.env.NOMBRE ? "-" + process.env.NOMBRE : ""}`;
  try {
    await A.abrir(`${id}/index.html?captura=1&fuente&calidad=${nivel}${EXTRA && `&${EXTRA}=1`}`, { ancho, alto, dpr, listo: `!!window.${g}${SIN ? "" : " && !!window.__tlahcuilo"}` });
    const lista = await hasta(SIN ? `document.getElementById("cargando")?.hidden !== false` : `__tlahcuilo.nivel === "${nivel}" && !__tlahcuilo.cambiando && document.getElementById("cargando")?.hidden !== false`); await A.w(900);
    if (!lista) { mal++; console.log("MAL", n, "se quedó en", await A.evalua("__tlahcuilo.nivel")); continue; }
    await A.foto(`${n}.png`);
    if (id === "balanza" && EXTRA !== "sombra" && !SOLO) { await A.evalua(`(${g}.irA("fiel", true), 1)`); await A.w(700); await A.foto(`${n}-fiel.png`); await A.evalua(`(${g}.irA("brazos", true), 1)`); await A.w(900); await A.foto(`${n}-brazos.png`);
      await A.evalua(`(document.getElementById("b-ocular").click(), 1)`); await A.w(1500); await A.foto(`${n}-leer.png`); }
    if (id === "mechero" && EXTRA !== "sombra" && !SOLO) {
      await A.evalua(`(${g}.irA("collarin", true), 1)`); await A.w(700); await A.foto(`${n}-cerca.png`);
      await A.evalua(`(${g}.empezarDe({ listo_cabello: true, listo_bata: true, listo_lentes: true, listo_mesa: true, manguera_revisada: true, encendido: true, llave: 70, collarin: 55 }), ${g}.irA("completa", true), 1)`); await A.w(1500);
      console.log("     flama:", await A.evalua(`${g}.E.tipo_de_flama + " encendido=" + ${g}.E.encendido`)); await A.foto(`${n}-flama.png`);
      await A.evalua(`(${g}.irA("flama", true), 1)`); await A.w(700); await A.foto(`${n}-flama-cerca.png`);
    }
    const er = A.consola.filter((/** @type {string} */ x) => /^ERROR|^error/.test(x)); A.consola.length = 0; if (er.length) { mal++; console.log("MAL", n, er[0].slice(0, 300)); } else console.log("ok ", n, "· nivel a la vista:", await A.evalua("window.__tlahcuilo?.nivel"));
  } catch (e) { mal++; console.log("MAL", n, String(e).slice(0, 300)); }
}
A.cerrar(); console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
