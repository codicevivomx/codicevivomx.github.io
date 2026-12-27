// La página de ejemplo de Tlahcuilo (interactivos/tlahcuilo/), a 360 y 412 px: carga, el selector cambia de nivel con el
// dedo, el modelo se ve en los tres y la platina se queda donde la dejó el alumno al cambiar de nivel.
//   node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-ejemplo-tlahcuilo" "node plantilla/modelos/kit-instrumentos/fuentes/probar-ejemplo-tlahcuilo.mjs"
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import { arrancar } from "./probador.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const A = await arrancar({ raiz: RAIZ, salida: process.argv[2] || join(tmpdir(), "carril-A", "tlahcuilo-ejemplo"), puerto: 8064 });
let mal = 0;
const ok = (c, t) => { console.log(`  ${c ? "ok " : "MAL"} ${t}`); if (!c) mal++; };
const j = async (e) => JSON.parse(await A.evalua(`JSON.stringify(${e})`));
const espera = async (e, ms) => { for (let t = 0; t < ms; t += 100) { if (await A.evalua(e)) return true; await A.w(100); } return false; };
const centro = (sel) => j(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width, r.height]; })()`);
// cuántos puntos del lienzo tienen algo dibujado (la foto se toma en el mismo cuadro en que se pinta)
const PINTADO = `new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => { const c = document.querySelector("#lienzo canvas"), d = document.createElement("canvas"); d.width = d.height = 64;
  const x = d.getContext("2d"); x.drawImage(c, 0, 0, 64, 64); const p = x.getImageData(0, 0, 64, 64).data; let n = 0; for (let i = 3; i < p.length; i += 4) if (p[i] > 40) n++; r(n); })))`;
try {
  for (const ancho of [360, 412]) {
    console.log(`== ${ancho} px`);
    await A.abrir("tlahcuilo/index.html", { ancho, alto: 780, dpr: 3, listo: "!!window.__ejemplo && !!__ejemplo.T.nivel" });
    ok(/^Versión \d+\.\d+\.\d+ · se ve en/.test(await A.evalua(`document.getElementById("estado").textContent`)), `dice su versión y su nivel («${await A.evalua(`document.getElementById("estado").textContent`)}»)`);
    ok(await A.evalua("document.documentElement.scrollWidth <= innerWidth && document.documentElement.scrollHeight <= innerHeight + 1"), "cabe sin desplazarse");
    const b = await centro("#platina"); await A.toque(b[0] + b[2] * 0.35, b[1], 300);
    const y0 = await j(`{ barra: +document.getElementById("platina").value, nodo: __ejemplo.T.nodos.micro_platina.position.y }`);
    ok(y0.barra > -0.008, `la barra sube la platina con el dedo (${y0.barra} m)`);
    for (const nivel of ["alta", "deluxe", "ligera"]) {
      const p = await centro(`#niveles [data-nivel="${nivel}"]`); await A.toque(p[0], p[1], 200);
      ok(p[3] >= 44 && await espera(`__ejemplo.T.nivel === "${nivel}" && !__ejemplo.T.cambiando`, 60000), `«${nivel}» entra al tocarlo`); await A.w(600);
      const c = await j(`(() => { const L = (t) => { const [r, g, b] = t.match(/[\\d.]+/g).map((v) => { v = +v / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }, s = getComputedStyle(document.querySelector('#niveles [aria-pressed="true"]')), a = L(s.color), b = L(s.backgroundColor); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); })()`);
      ok(c >= 4.5, `el botón elegido se lee (contraste ${c.toFixed(1)})`);
      const y = await j("__ejemplo.T.nodos.micro_platina.position.y");
      ok(Math.abs(y - y0.nodo) < 1e-9, "y la platina sigue donde estaba");
      const n = await A.evalua(PINTADO); ok(n > 200, `el modelo se ve (${n} de 4096 puntos con dibujo)`);
      await A.foto(`${ancho}-${nivel}.png`);
    }
  }
  const errores = [...new Set(A.consola.filter((x) => /^(ERROR|HTTP)/.test(x) && !/favicon/.test(x)))];
  ok(!errores.length, `sin errores en la página ${errores.slice(0, 4).join(" | ")}`);
} finally { A.cerrar(); }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN");
process.exit(mal ? 1 : 0);
