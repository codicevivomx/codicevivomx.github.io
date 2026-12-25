// Maitl: soplar con el dedo de verdad, en Chrome (interactivos/maitl/ejemplos/soplar.html). Con turno.mjs. uso: node probar-maitl-soplar-pagina.mjs [carpeta]
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), A = await arrancar({ raiz: RAIZ, salida: process.argv[2] || join(tmpdir(), "carril-A", "soplar"), puerto: 8061 });
let mal = 0; const ok = (c, t) => { if (!c) mal++; console.log(c ? "  ok " : "  MAL", t); }, est = () => A.evalua(`({ f: __soplo.S.fuerza, a: __soplo.S.aire, w: __soplo.w, vivo: __soplo.vivo })`), dice = () => A.evalua(`document.querySelector("#dice").textContent`);
try {
  for (const [n, o] of /** @type {[string, any][]} */ ([["360", { ancho: 360, alto: 740 }], ["433", { ancho: 433, alto: 880 }], ["pc", { ancho: 1366, alto: 768, movil: false }]])) {
    console.log(`== ${n}`); await A.abrir("maitl/ejemplos/soplar.html", { ...o, listo: "!!window.__soplo" }); await A.foto(`${n}-quieto.png`); const x = o.ancho / 2, y = o.alto * 0.44, r = Math.min(o.ancho / 0.2, o.alto / 0.5) * 0.045;
    await A.puntero("abajo", x + r, y); await A.w(900); let e = await est(); ok(e.f > 0.9 && e.w > 0.5, `al mantener sopla y gira (fuerza ${e.f.toFixed(2)}, giro ${e.w.toFixed(1)})`); await A.foto(`${n}-sopla.png`);
    await A.w(7000); e = await est(); ok(e.a === 0 && e.f === 0 && /Se acabó/.test(await dice()), "se acaba el aire y lo dice"); await A.foto(`${n}-sin-aire.png`); const w1 = e.w;
    await A.puntero("arriba", x + r, y); await A.w(2500); e = await est(); ok(e.a === 1 && e.w < w1, "suelta: toma aire y el rehilete se va parando");
    await A.puntero("abajo", 12, o.alto - 12); await A.w(700); await A.puntero("arriba", 12, o.alto - 12); await A.w(300); const w2 = (await est()).w; ok(w2 <= e.w + 1e-3, `soplar a otro lado no lo mueve (${e.w.toFixed(3)} → ${w2.toFixed(3)})`);
  }
  for (let i = 0; i < 40 && (await est()).vivo; i++) await A.w(500); ok(!(await est()).vivo, "sin nada que mover, la página descansa");
  ok(!A.consola.filter((l) => /error|warn/i.test(String(l))).length, `consola limpia ${A.consola.slice(0, 2).join(" ")}`);
} finally { A.cerrar(); }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
