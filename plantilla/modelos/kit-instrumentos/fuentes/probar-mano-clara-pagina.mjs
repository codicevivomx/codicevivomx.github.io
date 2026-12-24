// La mano transparente sola, en Chrome (interactivos/maitl/ejemplos/mano-clara.html). Con turno.mjs. uso: node probar-mano-clara-pagina.mjs [carpeta de capturas]
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), A = await arrancar({ raiz: RAIZ, salida: process.argv[2] || join(tmpdir(), "carril-A", "mano-clara"), puerto: 8053 });
let mal = 0; const ok = (c, t) => { if (!c) mal++; console.log(c ? "  ok " : "  MAL", t); };
const va = (x, y) => A.evalua(`(__mano.meta.set(${x}, ${y}, 0.1), 1)`), est = () => A.evalua(`(({ clara, tapa, visible, peligro }) => ({ clara, tapa, visible, peligro }))(__mano.MANO.estado())`);
try {
  for (const [n, url, o] of /** @type {[string, string, any][]} */ ([["solida-433", "", { ancho: 433, alto: 880 }], ["holograma-433", "?mano=holograma", { ancho: 433, alto: 880 }], ["solida-pc", "", { ancho: 1366, alto: 768, movil: false }]])) {
    console.log(`== ${n}`); await A.abrir(`maitl/ejemplos/mano-clara.html${url}`, { ...o, listo: "!!window.__mano" }); await A.w(1500);
    await va(0.1, 0.05); await A.w(1500); let e = await est(); ok(e.visible && e.clara === 0, `a un lado, sólida (${JSON.stringify(e)})`); await A.foto(`${n}-lado.png`);
    await va(0.005, 0.12); await A.w(1500); e = await est(); ok(e.clara === 1 && e.tapa > 0.05, `frente al agua, transparente (tapa ${e.tapa})`); await A.foto(`${n}-frente.png`);
    await A.evalua(`document.querySelector("#sola").click()`); for (let i = 0; i < 16; i++) { await A.w(500); if ((e = await est()).clara === 0) break; } ok(e.clara === 0, "sin la regla, no cambia: apagada por omisión"); await A.foto(`${n}-sin.png`); await A.evalua(`document.querySelector("#sola").click()`); await A.w(900);
    await A.evalua(`__mano.MANO.peligro(3000)`); await A.w(700); e = await est(); ok(e.clara === 0 && e.peligro, "en peligro, sólida y roja"); await A.foto(`${n}-peligro.png`);
    await A.w(3200); await va(0.1, 0.05); await A.w(1500); e = await est(); ok(e.clara === 0, "al quitarse, vuelve");
  }
  ok(!A.consola.filter((l) => /error|warn/i.test(String(l))).length, `consola limpia ${A.consola.slice(0, 2).join(" ")}`);
} finally { A.cerrar(); }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
