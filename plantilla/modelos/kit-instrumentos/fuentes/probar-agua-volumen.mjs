// Tlahcuilo: el agua que dobla y los volúmenes que se atraviesan, en Chrome (interactivos/tlahcuilo/ejemplos/). Con turno.mjs.
// uso: node probar-agua-volumen.mjs [carpeta] [--gpu]. Con --gpu mide también lo que tarda un cuadro en la tarjeta de esta PC.
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), gpu = process.argv.includes("--gpu"), dir = process.argv.slice(2).find((a) => !a.startsWith("--")) || join(tmpdir(), "carril-A", "agua-volumen"), A = await arrancar({ raiz: RAIZ, salida: dir, puerto: 8057, gpu });
let mal = 0; const ok = (c, t) => { if (!c) mal++; console.log(c ? "  ok " : "  MAL", t); };
// cuenta los puntos de un renglón que cumplen algo. Se dibuja y se lee en el mismo cuadro
const lee = (g, y, si) => A.evalua(`(() => { ${g}.cuadro(1/60); const c = document.createElement("canvas"), o = ${g}.renderer.domElement; c.width = o.width; c.height = o.height; const x = c.getContext("2d"); x.drawImage(o, 0, 0); const d = x.getImageData(0, Math.round(o.height * ${y}), o.width, 1).data; let n = 0; for (let i = 0; i < d.length; i += 4) if ((${si})(d[i], d[i + 1], d[i + 2])) n++; return n / o.width; })()`);
const alto = (g, x, y, z) => A.evalua(`(() => { const p = ${g}.camara.position.clone().set(${x}, ${y}, ${z}).project(${g}.camara); return .5 - p.y / 2; })()`);
const tarda = (g) => A.evalua(`(() => { const gl = ${g}.renderer.getContext(), px = new Uint8Array(4), una = () => { ${g}.cuadro(1/60); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); }; for (let i = 0; i < 5; i++) una(); const t = performance.now(); for (let i = 0; i < 30; i++) una(); return Math.round((performance.now() - t) / 3) / 10; })()`);
const CEL = { ancho: 433, alto: 880 }, PC = { ancho: 1366, alto: 768, movil: false };
try {
  for (const [n, o, c] of /** @type {[string, any, string][]} */ ([["agua-433", CEL, "alta"], ["agua-pc", PC, "alta"], ["agua-ligera-433", CEL, "ligera"]])) {
    console.log(`== ${n}`); await A.abrir(`tlahcuilo/ejemplos/agua.html?quieto&calidad=${c}`, { ...o, listo: "!!window.__agua" });
    const g = "__agua", piedra = "(r, g, b) => Math.abs(r - g) < 34 && Math.abs(g - b) < 40 && r > 70", ancho = async (y) => { await A.evalua(`(${g}.H.poner({ x: 0, y: ${y} }), 1)`); for (let i = 0; i < 8; i++) await A.evalua(`(${g}.cuadro(1/60), 1)`); return lee(g, await alto(g, 0, y, 0.0125), piedra); };
    const seca = await ancho(0.19), mojada = await ancho(0.05); ok(mojada > seca * 1.15 && mojada < seca * 1.6, `bajo el agua la piedra se ve ${(mojada / seca).toFixed(2)} veces más ancha`); await A.foto(`${n}-abajo.png`);
    // cae de lo alto: los primeros cuadros después de tocar el agua, uno por uno
    await A.evalua(`(${g}.H.poner({ x: 0, y: 0.19 }), ${g}.H.arrastrar(0, -0.12), 1)`); for (let i = 0; i < 40; i++) { await A.evalua(`(${g}.cuadro(1/60), 1)`); if (n === "agua-433" ? i % 3 === 2 && i > 4 && i < 34 : i === 14) await A.foto(`${n}-cae-${String(i).padStart(2, "0")}.png`); }
    ok(await A.evalua(`${g}.A.quieta() === false`), "el agua se mece con el golpe"); for (let i = 0; i < 200; i++) await A.evalua(`(${g}.cuadro(1/30), 1)`); ok(await A.evalua(`${g}.A.quieta()`), "y termina quieta");
    if (gpu) console.log(`     un cuadro tarda ${await tarda(g)} ms`);
  }
  for (const [n, o, c, que] of /** @type {[string, any, string, string][]} */ ([["flama-433", CEL, "alta", ""], ["flama-pc", PC, "alta", ""], ["flama-ligera-433", CEL, "ligera", ""], ["vapor-433", CEL, "alta", "vapor"]])) {
    console.log(`== ${n}`); await A.abrir(`tlahcuilo/ejemplos/volumen.html?quieto&calidad=${c}&que=${que}`, { ...o, listo: "!!window.__volumen" }); const g = "__volumen";
    for (const k of [0, 0.3, 0.5, 0.7, 0.8, 0.9, 1]) { await A.evalua(`(${g}.va(${k}), ${Array(24).fill(`${g}.cuadro(1/30)`).join(", ")}, 1)`); const blanco = await lee(g, 0.4, "(r, g, b) => r > 250 && g > 250 && b > 250"); if (blanco > 0.02) ok(false, `mancha blanca en ${k}: ${blanco}`); await A.foto(`${n}-${k}.png`); }
    ok(await A.evalua(`${g}.V.adentro() > 0.9`), "la cámara llegó adentro"); ok(await lee(g, 0.45, "(r, g, b) => r + g + b > 90") > 0.3, "adentro se sigue viendo");
    await A.evalua(`(${g}.va(0), ${g}.V.fuerza(0), 1)`); for (let i = 0; i < 90; i++) await A.evalua(`(${g}.cuadro(1/30), 1)`); ok(await A.evalua(`!${g}.V.nodo.visible`), "se apaga y deja de costar"); await A.evalua(`(${g}.V.fuerza(1), 1)`); if (gpu) console.log(`     un cuadro tarda ${await tarda(g)} ms`);
  }
  ok(!A.consola.filter((l) => /error|warn/i.test(String(l))).length, `consola limpia ${A.consola.slice(0, 2).join(" ").slice(0, 900)}`);
} finally { A.cerrar(); }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
