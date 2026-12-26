// El blanco frío (kit/pintura.js) en microscopio, balanza y mechero: ligera, alta y deluxe, a 390 y a 1366. Con turno.mjs.
// Cada captura espera a que el nivel pedido sea el que se ve; si no llega, falla en vez de tomar otro.
//   node captura-pintura.mjs <microscopio-demo|balanza|mechero> [carpeta]     (RAIZ=<plantilla/interactivos de otra copia>; EXTRA=sombra agrega &sombra=1 y lo pone en el nombre; NIVELES=ligera,alta)
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const id = process.argv[2], SAL = process.argv[3] || join(tmpdir(), "carril-A", "blanco-frio"), RAIZ = process.env.RAIZ || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const g = /** @type {Record<string, string>} */ ({ "microscopio-demo": "__demo", mechero: "__mechero", balanza: "__balanza" })[id], PUERTO = { "microscopio-demo": 8067, balanza: 8068, mechero: 8069 }[id];
let mal = 0; const A = await arrancar({ raiz: RAIZ, salida: SAL, puerto: PUERTO, gpu: true });
const hasta = async (/** @type {string} */ e, ms = 25000) => { for (let t = 0; t < ms; t += 150) { if (await A.evalua(e).catch(() => false)) return true; await A.w(150); } return false; };
const EXTRA = process.env.EXTRA || "", NIVELES = (process.env.NIVELES || "ligera,alta,deluxe").split(",");
for (const nivel of NIVELES) for (const [ancho, alto, dpr] of [[390, 844, 2], [1366, 768, 1]]) {
  const n = `${id}-${ancho}-${nivel}${EXTRA && "-" + EXTRA}`;
  try {
    await A.abrir(`${id}/index.html?captura=1&fuente&calidad=${nivel}${EXTRA && `&${EXTRA}=1`}`, { ancho, alto, dpr, listo: `!!window.${g} && !!window.__tlahcuilo` });
    const lista = await hasta(`__tlahcuilo.nivel === "${nivel}" && !__tlahcuilo.cambiando && document.getElementById("cargando")?.hidden !== false`); await A.w(900);
    if (!lista) { mal++; console.log("MAL", n, "se quedó en", await A.evalua("__tlahcuilo.nivel")); continue; }
    await A.foto(`${n}.png`);
    if (id === "balanza" && EXTRA !== "sombra") { await A.evalua(`(${g}.irA("fiel", true), 1)`); await A.w(700); await A.foto(`${n}-fiel.png`); }
    if (id === "mechero" && EXTRA !== "sombra") {
      await A.evalua(`(${g}.irA("collarin", true), 1)`); await A.w(700); await A.foto(`${n}-cerca.png`);
      await A.evalua(`(${g}.empezarDe({ listo_cabello: true, listo_bata: true, listo_lentes: true, listo_mesa: true, manguera_revisada: true, encendido: true, llave: 70, collarin: 55 }), ${g}.irA("completa", true), 1)`); await A.w(1500);
      console.log("     flama:", await A.evalua(`${g}.E.tipo_de_flama + " encendido=" + ${g}.E.encendido`)); await A.foto(`${n}-flama.png`);
      await A.evalua(`(${g}.irA("flama", true), 1)`); await A.w(700); await A.foto(`${n}-flama-cerca.png`);
    }
    const er = A.consola.filter((/** @type {string} */ x) => /^ERROR|^error/.test(x)); A.consola.length = 0; if (er.length) { mal++; console.log("MAL", n, er[0].slice(0, 300)); } else console.log("ok ", n, "· nivel a la vista:", await A.evalua("__tlahcuilo.nivel"));
  } catch (e) { mal++; console.log("MAL", n, String(e).slice(0, 300)); }
}
A.cerrar(); console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
