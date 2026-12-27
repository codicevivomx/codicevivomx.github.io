// «Luces» en celular: el letrero «20X · 40X» y la base se ven libres, y las cinco pestañas caben enteras. También, con la luz de arriba
// prendida, la vista «Oculares» y lo que se ve por ellos, ya enfocado, en los tres niveles.
//   node plantilla/interactivos/estereoscopio/pruebas/captura-luces.mjs <carpeta> [oculares: solo esa parte]      (con turno: abre Chrome; cerca de 1 min)
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const SOLO = process.argv[3] === "oculares";
const A = await arrancar({ raiz: join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), salida: process.argv[2], puerto: 8063, gpu: true }); let mal = 0;
const ok = (c, t) => { if (!c) mal++; console.log(c ? "  ok " : "  MAL", t); };
const hasta = async (c, ms = 15000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await A.evalua(c)) return true; } catch { /* cambia la página */ } await A.w(100); } ok(false, "no llegó: " + c); return false; };
try {
  for (const n of ["ligera", "alta", "deluxe"]) for (const [ancho, alto] of n === "alta" && !SOLO ? [[360, 640], [433, 961]] : [[433, 961]]) {
    await A.abrir(`interactivos/estereoscopio/index.html?captura=1&calidad=${n}`, { ancho, alto, dpr: 2, movil: true, listo: "!!window.__estereo" });
    await A.evalua(`document.getElementById("empezar").click()`);
    if (!await hasta("__estereo.listo()", 20000) || !await hasta(`__estereo.tla().nivel === "${n}" && !__estereo.tla().cambiando`)) continue;
    await A.evalua(`document.querySelectorAll(".kit-bienvenida").forEach((x) => x.remove()); document.querySelectorAll("dialog[open]").forEach((d) => d.close()); __estereo.luz("arriba", true); __estereo.irA("luces")`);
    if (!SOLO) {
    await A.w(1500); await A.foto(`luces-${n}-${ancho}.png`);
    const m = JSON.parse(await A.evalua(`(() => { const S = __estereo.letreroLuces(), v = document.getElementById("vistas").getBoundingClientRect(), p = document.getElementById("pista").getBoundingClientRect(), u = document.querySelector('[data-vista="luces"]').getBoundingClientRect(), r = document.querySelector("#lienzo canvas").getBoundingClientRect();
      return JSON.stringify({ letrero: S.letrero, base: S.base, vistas: v.bottom, pista: p.top, pestana: u.right, fila: v.right, izq: r.left, der: r.right }); })()`));
    ok(m.letrero[1] >= m.vistas, `${n} ${ancho} · «20X · 40X» queda debajo de las pestañas (${Math.round(m.letrero[1] - m.vistas)} px)`);
    ok(m.base[3] <= m.pista && m.base[0] >= m.izq && m.base[2] <= m.der, `${n} ${ancho} · la base entera, sin tocar el letrero de abajo (${Math.round(m.pista - m.base[3])} px)`);
    ok(m.pestana <= m.fila, `${n} ${ancho} · la pestaña «Luces» entera (${Math.round(m.fila - m.pestana)} px)`);
    }
    await A.evalua(`__estereo.irA("oculares")`); await A.w(1500); await A.foto(`oculares-${n}-${ancho}.png`);
    const o = JSON.parse(await A.evalua("JSON.stringify(__estereo.tubosEnPantalla())"));
    ok(o.x[0] >= o.orilla[0] && o.x[1] <= o.orilla[1], `${n} ${ancho} · los dos tubos enteros en «Oculares» (${Math.round(o.x[0] - o.orilla[0])} y ${Math.round(o.orilla[1] - o.x[1])} px)`);
    if (ancho === 360) ok(Math.abs(o.distancia - 0.3215) < 0.002, `${n} 360 · la cámara de «Oculares» no cambió (${o.distancia.toFixed(4)} m)`);
    if (ancho !== 433) continue;
    await A.evalua(`(() => { const E = __estereo.E; E.ipd = E.ojo_alumno; E.dioptria = 0; for (E.altura = 40; E.altura < 110 && !__estereo.estado().enfocado; E.altura += 0.05); __estereo.abrirOcular(); __estereo.sincronizarControles(); })()`);
    ok(await A.evalua("__estereo.estado().enfocado"), `${n} · por los oculares, enfocado`);
    await A.w(2000); await A.foto(`mirar-${n}-${ancho}.png`);
  }
} finally { const e = A.consola.filter((x) => !/favicon/.test(x)); if (e.length) { mal++; console.log("consola:", JSON.stringify(e).slice(0, 900)); } await A.cerrar(); }
console.log(mal ? `MAL: ${mal}` : "TODO BIEN");
process.exitCode = mal ? 1 : 0;
