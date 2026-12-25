// probar-tarjeta-lado.mjs — en PC, la tarjeta de Guíame no tapa lo que hay que tocar: la cámara del kit la cuenta de lado y centra la mesa en el hueco de la derecha (25 dic;
// la halló C en separación y mechero). En cel no cambia nada. Y con un dedo sobre una pieza la mesa no se corre, aunque cambie lo de arriba.
// uso, con turno: node probar-tarjeta-lado.mjs [carpeta de capturas] [raíz plantilla/interactivos]     PIEZAS=balanza,ph · SOLO_FOTOS=1 (puertos desde 8240)
import { arrancar } from "./probador.mjs";
import { mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const SALIDA = process.argv[2] || join(tmpdir(), "tarjeta-lado"), RAIZ = process.argv[3] || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"); mkdirSync(SALIDA, { recursive: true });
const GLOBAL = /** @type {Record<string, string>} */ ({ balanza: "__balanza", dinamometro: "__dinamometro", ph: "__ph", probeta: "__probeta", "prensa-jeringas": "__prensa", termometro: "__termometro", estereoscopio: "__estereo", mechero: "__mechero", separacion: "__separacion" });
const PIEZAS = (process.env.PIEZAS || Object.keys(GLOBAL).join(",")).split(","), TAMANOS = [[1366, 768], [1552, 762], [1920, 1080], [360, 740]];
let mal = 0, puerto = 8240; const ok = (/** @type {boolean} */ si, /** @type {string} */ que) => { if (!si) mal++; console.log(`  ${si ? "ok " : "MAL"} ${que}`); };
for (const pieza of PIEZAS) { const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: puerto++ }), G = GLOBAL[pieza];
  for (const [ancho, alto] of TAMANOS) { console.log(`== ${pieza} · ${ancho}`);
    try {
      await A.abrir(`${pieza}/index.html?captura=1`, { ancho, alto, movil: ancho < 600, dpr: ancho < 600 ? 2 : 1, listo: `document.readyState === 'complete' && !!window.${G}?.camaraKit?.()` }); await A.w(1500);
      const antes = await A.evalua(`${G}.camaraKit().marco()`);
      await A.evalua(`(document.getElementById("b-guia")?.click(), true)`); await A.w(4500); await A.foto(`${pieza}-${ancho}.png`);
      if (process.env.SOLO_FOTOS) continue;
      const v = await A.evalua(`(() => { const t = document.getElementById("pasos"), q = t && !t.hidden ? t.getBoundingClientRect() : null, l = document.querySelector("canvas").getBoundingClientRect(), x = ${G}.aLaVista?.() ?? null; return { tarjeta: q && { der: Math.round(q.right), izq: Math.round(q.left), alto: Math.round(q.height) }, lienzo: Math.round(l.width), marco: ${G}.camaraKit().marco(), x, aspecto: ${G}.camara?.aspect ?? null }; })()`);
      // el dedo cae en lo que señala el paso y lo de arriba crece 40 px, como un letrero que pasa a dos renglones
      const p = v.x && Number.isFinite(v.x.x) ? v.x : null;
      if (p && await A.evalua(`!${G}.camaraKit().libreEn(${p.x}, ${p.y})`)) {
        const barra = (/** @type {number} */ px) => A.evalua(`(document.querySelector(".barra").style.paddingBottom = "${px}px", true)`), m0 = await A.evalua(`${G}.camaraKit().marco()`);
        await A.puntero("abajo", p.x, p.y); await A.w(120); await barra(120); await A.w(900); const m1 = await A.evalua(`${G}.camaraKit().marco()`); await A.puntero("arriba", p.x, p.y); await A.w(1500);
        const m2 = await A.evalua(`${G}.camaraKit().marco()`); await barra(0); await A.w(900);
        ok(Math.abs(m1.a - m0.a) < 0.5 && Math.abs(m1.b - m0.b) < 0.5, `con el dedo puesto la mesa no se corre (${m0.a.toFixed(0)} → ${m1.a.toFixed(0)}; al soltar, ${m2.a.toFixed(0)})`);
      }
      if (ancho < 600) { ok(!v.marco.i, "en cel la tarjeta no cuenta de lado"); continue; }
      ok(!antes.i, "sin la tarjeta, la mesa va al centro"); ok(!!v.tarjeta && Math.abs(v.marco.i - (v.tarjeta.der + 12)) < 3, `con la tarjeta, la mesa va en el hueco de la derecha (${Math.round(v.marco.i)} de ${v.lienzo} px)`);
      if (v.x) ok(v.x.dentro !== false && v.x.libre !== false, `lo que hay que tocar está a la vista ${JSON.stringify(v.x).slice(0, 200)}`); else console.log("   -- el primer paso no señala una pieza");
      await A.evalua(`(document.getElementById("b-guia")?.click(), true)`); await A.w(1500);
      let d = await A.evalua(`${G}.camaraKit().marco()`); for (let k = 0; k < 20 && d.i >= 1; k++) { await A.w(400); d = await A.evalua(`${G}.camaraKit().marco()`); }      // en proyector y sin tarjeta de video van pocos cuadros por segundo
      const abierta = await A.evalua(`!document.getElementById("pasos")?.hidden`); if (!abierta) ok(d.i < 1, "al cerrar la tarjeta, la mesa regresa al centro");
    } catch (e) { ok(false, `${pieza} ${ancho}: ${/** @type {any} */ (e).message.slice(0, 200)}`); }
  }
  const er = A.consola.filter((/** @type {string} */ x) => x.startsWith("ERROR")); ok(!er.length, "consola limpia" + (er.length ? ": " + er[0].slice(0, 200) : "")); A.cerrar(); await A.w(400);
}
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
