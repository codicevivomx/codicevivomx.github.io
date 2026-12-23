// kit/demo.css en una página que se desplaza (pedido de B, 23 dic): con class="pagina-larga" en <body> la página se
// desplaza y conserva los botones del kit; sin la clase, un instrumento sigue fijo a la pantalla.
//   node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-pagina-larga" "node plantilla/modelos/kit-instrumentos/fuentes/probar-pagina-larga.mjs"
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { mkdirSync } from "node:fs";

const AQUI = dirname(fileURLToPath(import.meta.url)), RAIZ = join(AQUI, "..", "..", "..", "interactivos");
const SALIDA = process.argv[2] || join(tmpdir(), "carril-A", "pagina-larga"); mkdirSync(SALIDA, { recursive: true });
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8059 });
let mal = 0;
const ok = (c, t) => { console.log(`  ${c ? "ok " : "MAL"} ${t}`); if (!c) mal++; };
// una página de mentira sobre una del sitio (para que /kit/ se sirva igual): solo tema.css y demo.css, un botón y mucho texto
const ARMAR = (clase) => `(async () => {
  document.head.replaceChildren(); document.body.replaceChildren(); document.body.className = ${JSON.stringify(clase)}; document.body.removeAttribute("style");
  for (const h of ["/kit/tema.css", "/kit/demo.css"]) await new Promise((r) => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = h; l.onload = r; l.onerror = r; document.head.append(l); });
  const b = document.createElement("button"); b.className = "boton principal"; b.textContent = "Seguir"; b.id = "b";
  const largo = document.createElement("div"); largo.style.height = "3000px"; largo.textContent = "contenido largo";
  document.body.append(b, largo); window.scrollTo(0, 0);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  window.scrollTo(0, 600); await new Promise((r) => requestAnimationFrame(r));
  const e = getComputedStyle(document.body), eb = getComputedStyle(b), caja = b.getBoundingClientRect();
  return JSON.stringify({ desborde: e.overflowY, altoCuerpo: Math.round(document.body.getBoundingClientRect().height), ventana: innerHeight, bajo: Math.round(scrollY),
    hojas: document.styleSheets.length, botonAlto: Math.round(caja.height), botonRadio: eb.borderTopLeftRadius, botonFondo: eb.backgroundColor });
})()`;
try {
  await A.abrir("ajustes/index.html", { ancho: 390, alto: 844 });
  console.log("== 1 · sin la clase (un instrumento)");
  const fijo = JSON.parse(await A.evalua(ARMAR("")));
  ok(fijo.hojas === 2, `cargan tema.css y demo.css (${fijo.hojas})`);
  ok(fijo.desborde === "hidden" && fijo.altoCuerpo === fijo.ventana, `el cuerpo mide la pantalla y recorta lo que sobra (${JSON.stringify(fijo)})`);
  console.log("== 2 · con class=\"pagina-larga\" (una unidad)");
  const larga = JSON.parse(await A.evalua(ARMAR("pagina-larga")));
  ok(larga.desborde === "visible" && larga.altoCuerpo > 3000, `el cuerpo crece con su contenido (${larga.altoCuerpo} px, desborde ${larga.desborde})`);
  ok(larga.bajo === 600, `la página se desplaza (bajó ${larga.bajo} px de 600)`);
  ok(larga.botonAlto === fijo.botonAlto && larga.botonRadio === fijo.botonRadio && larga.botonFondo === fijo.botonFondo && larga.botonAlto >= 44,
    `el botón del kit se ve igual en las dos (${larga.botonAlto} px de alto, radio ${larga.botonRadio}, fondo ${larga.botonFondo})`);
  await A.foto("pagina-larga.png");
} catch (e) { console.log(String(e?.stack || e)); mal++; }
console.log(mal ? `\nFALLARON ${mal}` : "\nTODO BIEN");
A.cerrar();
process.exit(mal ? 1 : 0);
