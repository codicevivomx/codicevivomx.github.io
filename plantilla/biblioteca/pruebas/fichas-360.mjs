// Las fichas para maestros en un celular de 360 px: ningún texto se sale de su columna (las de 25 min, las de 50 y la del microscopio).
//   node plantilla/biblioteca/pruebas/fichas-360.mjs <carpeta>      (con turno: abre Chrome; menos de 1 min)
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "../../modelos/kit-instrumentos/fuentes/probador.mjs";
const BIBLIO = join(dirname(fileURLToPath(import.meta.url)), ".."), lee = (f) => JSON.parse(readFileSync(join(BIBLIO, f), "utf8"));
const paginas = [...Object.keys(lee("maestros/clase.json").fichas).map((k) => `clase.html?pieza=${k}`), ...Object.keys(lee("maestros/borradores.json").fichas).map((k) => `borrador.html?pieza=${k}`), "microscopio.html"];
const FOTOS = ["clase.html?pieza=balanza", "microscopio.html", paginas.find((p) => p.startsWith("borrador"))];
const A = await arrancar({ raiz: join(BIBLIO, "..", ".."), salida: process.argv[2], puerto: 8002 }); let mal = 0;
try {
  for (const p of paginas) {
    await A.abrir(`plantilla/biblioteca/maestros/${p}`, { ancho: 360, alto: 740, dpr: 2, movil: true, listo: `document.querySelectorAll("#f-meta dd").length > 0 && document.fonts.status === "loaded"` });
    const m = JSON.parse(await A.evalua(`JSON.stringify([...document.querySelectorAll("main :is(h1, h2, h3, p, li, dt, dd)")].filter((e) => e.checkVisibility() && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== "inline").map((e) => e.textContent.trim().slice(0, 40)).concat(document.documentElement.scrollWidth > innerWidth ? ["la página se corre de lado"] : []))`));
    if (m.length) mal++;
    console.log(m.length ? "  MAL" : "  ok ", p, m.join(" | "));
    if (FOTOS.includes(p)) await A.foto(`360-${p.replace(/\W+/g, "-")}.png`);
  }
} finally { if (A.consola.length) { mal++; console.log("consola:", JSON.stringify(A.consola).slice(0, 600)); } await A.cerrar(); }
console.log(mal ? `MAL: ${mal}` : `TODO BIEN: ${paginas.length} fichas`);
process.exitCode = mal ? 1 : 0;
