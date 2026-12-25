// Maitl: el ejemplo del hilo con un dedo de verdad (interactivos/maitl/ejemplos/hilo.html), a 360, 433 y PC. Chrome: con turno.mjs.
// uso: node probar-maitl-hilo-pagina.mjs [carpeta de capturas]
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), A = await arrancar({ raiz: RAIZ, salida: process.argv[2] || join(tmpdir(), "carril-A", "hilo"), puerto: 8052 });
let mal = 0; const ok = (c, t) => { if (!c) mal++; console.log(c ? "  ok " : "  MAL", t); };
const H = (q) => A.evalua(`__hilo.${q}`), donde = () => A.evalua(`(() => { const r = document.querySelector("#piedra ellipse").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, px: document.querySelector("#dibujo").getScreenCTM().a }; })()`);
try {
  for (const [n, o] of /** @type {[string, any][]} */ ([["360", { ancho: 360, alto: 640 }], ["433", { ancho: 433, alto: 880 }], ["pc", { ancho: 1366, alto: 768, movil: false }]])) {
    console.log(`== ${n}`); await A.abrir("maitl/ejemplos/hilo.html", { ...o, listo: "!!window.__hilo" });
    const a = await donde(), y0 = await H("y"); await A.puntero("abajo", a.x, a.y); for (let i = 1; i <= 24; i++) { await A.puntero("mover", a.x, a.y + i * 0.9 * a.px); await A.w(25); }
    if (n !== "360") await A.foto(`hilo-${n}.png`); await A.w(900); const b = await donde(); ok(Math.abs(b.y - (a.y + 21.6 * a.px)) < 0.5 * a.px, `la piedra va con el dedo (${((b.y - a.y) / a.px).toFixed(1)} de 21.6 cm)`);
    ok(await H("bajo") === 1 && /bajo el agua|fondo/.test(await A.evalua(`document.querySelector("#dice").textContent`)), "se hunde y la página lo dice"); await A.puntero("arriba", b.x, b.y);
    await A.arrastrar(b.x, b.y, 0, -20 * a.px); await A.w(900); ok(await H("y") > y0 - 0.03 && !(await H("mojado")), "sale y queda colgada"); ok(await A.evalua(`document.documentElement.scrollWidth <= innerWidth`), "nada se sale");
    await A.evalua(`document.querySelector("#piedra").focus()`); const y1 = await H("y"); await A.cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "ArrowDown", code: "ArrowDown", windowsVirtualKeyCode: 40 }); await A.w(700); ok(Math.abs(y1 - (await H("y")) - 0.01) < 0.002, "con la flecha del teclado baja 1 cm");
  }
  ok(!A.consola.filter((l) => /error|warn/i.test(String(l))).length, "consola limpia");
} finally { A.cerrar(); }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
