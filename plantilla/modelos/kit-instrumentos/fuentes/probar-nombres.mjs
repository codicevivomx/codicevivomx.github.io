// probar-nombres.mjs — los nombres de los objetos (kit/rotulos-auto.js) en cada vista, donde hay menos espacio: ninguno encima de un botón ni de la ayuda;
// el que no cupo sale al tocar su objeto. El del paso se revisa en el Guíame completo de cada pieza (window.__rotulos.fallas). Con turno:
//   CARRIL=<carril> node turno.mjs "probar-nombres" "node probar-nombres.mjs <carpeta> [ph,dinamometro,prensa-jeringas]"
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const RAIZ = process.env.RAIZ || resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), SALIDA = process.argv[2] || join(tmpdir(), "carril-D", "nombres"), PIEZAS = (process.argv[3] || "ph,dinamometro,prensa-jeringas").split(",");
let mal = 0; const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8076, gpu: true });
const LISTA = `!!(document.readyState === "complete" && window.__rotulos && (!document.getElementById("cargando") || document.getElementById("cargando").hidden))`;
const ENCIMA = `(() => { const v = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true }), B = [...document.querySelectorAll(".acciones > *, #pista")].filter((e) => v(e) && e.textContent.trim()).map((e) => [e, e.getBoundingClientRect()]), R = [...document.querySelectorAll("#rotulos .rotulo")].filter((e) => !e.hidden && e.style.display !== "none");
  return JSON.stringify({ ven: R.filter(v).map((e) => e.textContent), ocultos: R.filter((e) => e.classList.contains("kit-encimado")).map((e) => e.textContent), movidos: R.filter((e) => v(e) && e.style.translate).map((e) => e.textContent + " " + e.style.translate), malos: R.filter(v).flatMap((e) => { const r = e.getBoundingClientRect(); return B.filter(([, b]) => r.left < b.right && r.right > b.left && r.top < b.bottom && r.bottom > b.top).map(([b]) => e.textContent + " sobre " + b.textContent.trim().slice(0, 20)); }) }); })()`;
for (const p of PIEZAS) for (const [ancho, alto] of [[360, 640], [412, 915]]) try {
  console.log(`== ${p} · ${ancho} × ${alto}`);
  await A.abrir(`interactivos/${p}/index.html?calidad=ligera&bienvenida=0`, { ancho, alto, listo: LISTA });
  await A.evalua(`(() => { const e = document.getElementById("empezar"); if (e?.offsetParent) e.click(); for (const d of document.querySelectorAll("dialog[open]")) d.close(); })()`); await A.w(1500);
  await A.evalua(`(() => { for (const d of document.querySelectorAll("dialog[open]")) d.close(); const p = document.getElementById("pasos"); if (p) p.hidden = true; })()`);
  for (const v of JSON.parse(await A.evalua(`JSON.stringify([...new Set([...document.querySelectorAll("button[data-vista]")].map((b) => b.dataset.vista))])`))) {
    await A.evalua(`document.querySelector('button[data-vista="${v}"]').click()`); await A.w(2200);
    const r = JSON.parse(await A.evalua(ENCIMA)); await A.foto(`${p}-${ancho}-${v}.png`);
    ok(!r.malos.length, `${v}: ${r.ven.length} nombres a la vista, ninguno encima de un botón${r.malos.length ? " → " + r.malos.join("; ") : ""}${r.movidos.length ? " · movidos: " + r.movidos.join("; ") : ""}${r.ocultos.length ? " · sin lugar: " + r.ocultos.join(", ") : ""}`);
    for (const t of r.ocultos) {      // se toca donde está su objeto
      const sale = JSON.parse(await A.evalua(`(async () => { const e = [...document.querySelectorAll("#rotulos .rotulo")].find((x) => x.textContent === ${JSON.stringify(t)}), r = e.getBoundingClientRect(); dispatchEvent(new PointerEvent("pointerdown", { clientX: r.x + r.width / 2 - (e.__kx || 0), clientY: r.y - 20 - (e.__ky || 0) })); await new Promise((f) => setTimeout(f, 500)); return JSON.stringify(e.checkVisibility({ visibilityProperty: true })); })()`));
      ok(sale, `${v}: al tocar el objeto sale «${t}»`); if (t === r.ocultos[0]) await A.foto(`${p}-${ancho}-${v}-tocado.png`); await A.w(4200);
    }
  }
  const f = JSON.parse(await A.evalua("JSON.stringify(window.__rotulos.fallas)")); ok(!f.length, "ninguno se quedó encima de algo " + f.join("; "));
} catch (e) { ok(false, `${p} ${ancho}: se cortó: ${String(e.message || e).slice(0, 200)}`); }
await A.cerrar(); console.log(mal ? `MAL: ${mal}` : "todo bien"); process.exit(mal ? 1 : 0);
