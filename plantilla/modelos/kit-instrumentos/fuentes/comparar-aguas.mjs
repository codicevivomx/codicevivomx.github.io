// Tlahcuilo: las dos aguas (kit/agua-recipiente.js y kit/agua.js) en la misma vista, para verlas juntas y medir lo que tarda un cuadro de cada una
// (interactivos/tlahcuilo/ejemplos/dos-aguas.html). Con turno.mjs. No decide cuál se ve mejor: deja las capturas para verlas a tamaño completo.
// uso: node comparar-aguas.mjs [carpeta] [--gpu]
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), gpu = process.argv.includes("--gpu"), dir = process.argv.slice(2).find((a) => !a.startsWith("--")) || join(tmpdir(), "carril-A", "dos-aguas"), A = await arrancar({ raiz: RAIZ, salida: dir, puerto: 8058, gpu });
let mal = 0; const ok = (c, t) => { if (!c) mal++; console.log(c ? "  ok " : "  MAL", t); };
const cuadros = async (n, dt = "1/60") => { for (let i = 0; i < n; i++) await A.evalua(`(__dos.cuadro(${dt}), 1)`); };
try {
  for (const [n, o, c] of /** @type {[string, any, string][]} */ ([["433", { ancho: 433, alto: 880 }, "alta"], ["pc", { ancho: 1366, alto: 768, movil: false }, "alta"], ["ligera-433", { ancho: 433, alto: 880 }, "ligera"]])) {
    console.log(`== ${n}`); const t0 = Date.now(); await A.abrir(`tlahcuilo/ejemplos/dos-aguas.html?quieto&calidad=${c}`, { ...o, listo: "!!window.__dos && (__dos.E === null || __dos.E.listo || __dos.estado.fallaE)" });
    ok(await A.evalua("!!__dos.E && __dos.E.listo && !__dos.estado.fallaE"), `el agua sin three quedó lista (${Date.now() - t0} ms desde abrir)`);
    for (const y of [14.5, 11, 6]) { await A.evalua(`(__dos.pon(${y}), 1)`); await cuadros(40); await A.foto(`dos-${n}-y${y}.png`); }
    const ms = await A.evalua("__dos.mide(30)"); console.log(`     un cuadro tarda: sin three ${ms[0].toFixed(2)} ms · 3D ${ms[1].toFixed(2)} ms (promedio de 30, con la piedra adentro${gpu ? "" : "; sin --gpu no es la tarjeta"})`);
    ok(ms[0] > 0 && ms[1] > 0, "se midieron las dos");
    await A.evalua("(__dos.golpe(), 1)"); for (let i = 1; i <= 36; i++) { await cuadros(1); if ([3, 6, 10, 15, 22, 36].includes(i) && n !== "ligera-433") await A.foto(`dos-${n}-golpe-${String(i).padStart(2, "0")}.png`); }
    await cuadros(240, "1/30"); ok(await A.evalua("__dos.A.quieta() && __dos.olaE.quieta"), "las dos terminan quietas");
  }
  ok(!A.consola.filter((l) => /error|warn/i.test(String(l))).length, `consola limpia ${A.consola.slice(0, 2).join(" ").slice(0, 900)}`);
} finally { A.cerrar(); }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
