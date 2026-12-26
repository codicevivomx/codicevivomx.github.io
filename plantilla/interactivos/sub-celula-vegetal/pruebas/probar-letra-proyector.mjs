// En el proyector (1920 × 1080) «letra grande» nunca achica un texto y nada sale de la pantalla. Con la pregunta, la mesa y la comparación.
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-letra-proyector" "node plantilla/interactivos/sub-celula-vegetal/pruebas/probar-letra-proyector.mjs <carpeta>"
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), SALIDA = process.argv[2] || join(tmpdir(), "carril-B", "letra");
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8069 });
// cada texto a la vista: su letra en px y si se sale de la pantalla
const TEXTOS = `JSON.stringify([...document.querySelectorAll("body *")].filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && !e.closest("script, style, noscript")).map((e) => { const r = e.getBoundingClientRect(); return { t: e.textContent.trim().slice(0, 28), px: +parseFloat(getComputedStyle(e).fontSize).toFixed(1), w: Math.round(r.width), fuera: r.width > 2 && (r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1) }; }).filter((x) => x.w > 2))`;
const boton = (/** @type {string} */ caja, /** @type {string} */ t) => A.evalua(`([...document.querySelectorAll("${caja} button")].find((b) => b.textContent.trim() === "${t}").click(), true)`);
/** @type {Record<string, any[][]>} */ const v = { normal: [], grande: [] };
for (const letra of ["normal", "grande"]) {
  await A.abrir("interactivos/sub-celula-vegetal/c/index.html?calidad=ligera", { ancho: 1920, alto: 1080, movil: false, dpr: 1, listo: "!!window.__sub && __sub.listo()" });
  if (letra === "grande") await A.evalua('(document.documentElement.dataset.letraGrande = "si", true)');
  const mira = async (/** @type {string} */ n) => { await A.w(900); v[letra].push(JSON.parse(await A.evalua(TEXTOS))); await A.foto(`letra-1920-${letra}-${n}.png`); };
  await mira("1-pregunta"); await boton("#misterio", "Investigar"); await A.w(500); await boton("#pasos", "Se hincha"); await mira("2-mesa");
  await A.evalua("(__sub.GUIA.evaluar({ V: 0.5, minimo: 0.5, despegada: true, recuperada: false }), true)"); await mira("3-compara");
}
["pregunta", "mesa", "comparación"].forEach((n, i) => {
  const a = v.normal[i], b = v.grande[i], menor = b.filter((x) => { const y = a.find((z) => z.t === x.t); return y && x.px < y.px - 0.1; });
  ok(a.length > 1 && !menor.length, `${n}: «letra grande» no achica ninguno de ${b.length} textos ${JSON.stringify(menor.slice(0, 4))}`);
  for (const [k, l] of /** @type {[string, any[]][]} */ ([["normal", a], ["grande", b]])) { const f = l.filter((x) => x.fuera); ok(!f.length, `${n}, ${k}: nada sale de la pantalla ${JSON.stringify(f.slice(0, 4))}; la letra más chica, ${Math.min(...l.map((x) => x.px))} px`); }
});
ok(!A.consola.length, "consola limpia " + A.consola.slice(0, 2).join(" | ")); await A.cerrar(); console.log(mal ? mal + " MAL" : "TODO BIEN"); process.exit(mal ? 1 : 0);
