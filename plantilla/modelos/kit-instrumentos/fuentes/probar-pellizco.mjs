// probar-pellizco.mjs — en cel, acercarse con dos dedos se dibuja al momento, sin esperar otro cuadro (25 dic; lo halló C en la balanza: la cámara se movía y la pantalla no),
// y «¿Por qué…?» se esconde mientras se ve «Soltar». De cerca, el renglón gris de ayuda no queda sobre la pieza y vuelve con «Ver todo»; y solo una vista se ve elegida (lo vio G).
// uso, con turno: node probar-pellizco.mjs [carpeta de capturas] [raíz plantilla/interactivos]     PIEZAS=balanza,ph (puertos desde 8260)
import { arrancar } from "./probador.mjs";
import { mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const SALIDA = process.argv[2] || join(tmpdir(), "pellizco"), RAIZ = process.argv[3] || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"); mkdirSync(SALIDA, { recursive: true });
const GLOBAL = /** @type {Record<string, string>} */ ({ balanza: "__balanza", dinamometro: "__dinamometro", ph: "__ph", probeta: "__probeta", "prensa-jeringas": "__prensa", termometro: "__termometro", estereoscopio: "__estereo", mechero: "__mechero", separacion: "__separacion" });
const PIEZAS = (process.env.PIEZAS || Object.keys(GLOBAL).join(",")).split(",");
let mal = 0, puerto = 8260; const ok = (/** @type {boolean} */ si, /** @type {string} */ que) => { if (!si) mal++; console.log(`  ${si ? "ok " : "MAL"} ${que}`); };
for (const pieza of PIEZAS) { const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: puerto++ }), G = GLOBAL[pieza]; console.log(`== ${pieza}`);
  const pinta = async () => (await A.cdp("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 290, width: 360, height: 280, scale: 1 } })).result.data, D = () => A.evalua(`${G}.camaraKit().distancia()`);
  try {
    await A.abrir(`${pieza}/index.html?captura=1`, { ancho: 360, alto: 740, movil: true, dpr: 2, listo: `document.readyState === 'complete' && !!window.${G}?.camaraKit?.()` }); await A.w(3000);
    const f0 = await pinta(); await A.w(400); const quieta = (await pinta()) === f0, d0 = await D(), y = 440, pts = (/** @type {number} */ s) => [{ x: 180 - s, y, id: 0 }, { x: 180 + s, y, id: 1 }];
    // los dedos se abren parejo: nada de giro, que con su inercia sí pide cuadros y escondería la falla
    await A.cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: pts(30) }); await A.w(200); const f1 = await pinta(), d1 = await D();
    for (let k = 1; k <= 6; k++) { await A.cdp("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: pts(30 + 7 * k) }); await A.w(40); } await A.w(400);
    const f2 = await pinta(), d2 = await D(); await A.foto(`${pieza}-dedos.png`); await A.cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await A.w(500);
    if (Math.abs(d2 / d1 - 1) < 0.03) console.log(`   -- el pellizco no acercó (${d0.toFixed(3)} → ${d2.toFixed(3)}): aquí no se puede medir`);
    else ok(f2 !== f1, `lo que se acercó se dibujó con los dedos puestos (${d1.toFixed(3)} → ${d2.toFixed(3)} m${quieta ? "" : "; ojo: la escena se mueve sola, no prueba nada"})`);
    const PISTA = "(() => { const p = document.getElementById('pista'); return !!p && !!p.textContent.trim() && p.checkVisibility({ visibilityProperty: true }); })()", TODO = '.vistas button[data-vista="completa"]';
    if (Math.abs(d2 / d1 - 1) >= 0.09) { ok(!(await A.evalua(PISTA)), "de cerca, el renglón de ayuda no queda sobre la pieza");
      if (await A.evalua(`!!document.querySelector('${TODO}')`)) { await A.evalua(`(document.querySelector('${TODO}').click(), true)`); await A.w(1200); ok(!(await A.evalua("!!document.querySelector('.escena[data-cerca]')")), "y con «Ver todo» puede volver"); } }
    const fondo = await A.evalua(`(() => { const t = document.querySelector('${TODO}'), o = [...document.querySelectorAll('.vistas button:not([data-vista="completa"])')].find((b) => b.checkVisibility()); if (!t || !o || !t.checkVisibility()) return null;
      const g = (e) => getComputedStyle(e).backgroundColor, antes = [t, o].map((b) => b.getAttribute("aria-pressed")); for (const b of [t, o]) b.style.transition = "none"; t.setAttribute("aria-pressed", "false"); o.setAttribute("aria-pressed", "true"); const r = { todo: g(t), elegida: g(o) };
      [t, o].forEach((b, i) => antes[i] === null ? b.removeAttribute("aria-pressed") : b.setAttribute("aria-pressed", antes[i])); return r; })()`);
    if (fondo) ok(fondo.todo !== fondo.elegida, `con otra vista, «Ver todo» no parece elegida ${JSON.stringify(fondo)}`);
    const s = await A.evalua(`(() => { const b = document.querySelector(".maitl-soltar"), p = document.querySelector(".cv-porque"); if (!b || !p) return null; const h = b.hidden, v = () => getComputedStyle(p).visibility; b.hidden = true; const sin = v(); b.hidden = false; const con = v(); b.hidden = h; return { sin, con }; })()`);
    if (s) ok(s.sin === "visible" && s.con === "hidden", `«¿Por qué…?» se esconde solo con «Soltar» ${JSON.stringify(s)}`); else console.log("   -- no tiene los dos botones");
  } catch (e) { ok(false, `${pieza}: ${/** @type {any} */ (e).message.slice(0, 200)}`); }
  const er = A.consola.filter((/** @type {string} */ x) => x.startsWith("ERROR")); ok(!er.length, "consola limpia" + (er.length ? ": " + er[0].slice(0, 200) : "")); A.cerrar(); await A.w(400);
}
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
