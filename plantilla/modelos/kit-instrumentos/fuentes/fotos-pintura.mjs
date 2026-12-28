// Fotos de una página con la pintura de hoy y con la suave, lado a lado. Con turno:  node fotos-pintura.mjs <salida> <nombre> <url> <listo> [preparar]
// CALIDAD=ligera,alta,deluxe · PINTURA=hoy,suave · ESPERA=1500
import { fileURLToPath } from "node:url"; import { resolve } from "node:path";
import { arrancar } from "./probador.mjs";
const [sal, nombre, url, listo, prep] = process.argv.slice(2), A = await arrancar({ raiz: process.env.RAIZ || fileURLToPath(new URL("../../../", import.meta.url)), salida: resolve(sal), puerto: +(process.env.PUERTO || 8023), gpu: true });
// la página enseña primero el nivel ligero y luego cambia: sin esperarlo, la foto sale con otro modelo y otros contornos
const NIVEL = `(() => { for (const k of Object.keys(window)) if (k.startsWith("__")) try { const n = window[k].tla().nivel; if (n) return n; } catch {} return ""; })()`;
try {
  for (const cal of (process.env.CALIDAD || "alta").split(",")) for (const pin of (process.env.PINTURA || "hoy,suave").split(",")) {
    const q = `calidad=${cal}${pin === "suave" ? "&pintura=suave" : ""}`, desde = A.consola.length; await A.abrir(url + (url.includes("?") ? "&" : "?") + q, { ancho: +(process.env.ANCHO || 433), alto: 872, movil: true, dpr: 2, listo: `location.search.endsWith(${JSON.stringify(q)}) && (${listo})` });
    if (prep) { const r = await A.evalua(prep); if (r !== undefined) console.log(cal, pin, JSON.stringify(r)?.slice(0, 300)); } let nivel = ""; for (let i = 0; i < 60 && (nivel = await A.evalua(NIVEL)) !== cal; i++) await A.w(250); if (nivel !== cal) console.log("MAL", nombre, cal, pin, "la foto salió en:", nivel || "no lo dice");
    await A.w(+(process.env.ESPERA || 1500)); await A.foto(`${nombre}-${cal}-${pin}.png`);
    const raros = A.consola.slice(desde).filter((x) => !/favicon/.test(x)); console.log(cal, pin, "foto", raros.slice(0, 3).join("\n").slice(0, 900));
  }
} catch (e) { console.log("MAL", /** @type {any} */ (e).message, A.consola.slice(0, 6).join("\n").slice(0, 2000)); process.exitCode = 1; } finally { A.cerrar(); }
process.exit(process.exitCode || 0);
