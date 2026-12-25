// El pie y la tarjeta de la célula y del paramecio: «Guardar» con aire arriba, abajo y a la orilla, con «Con botones» cerrado y abierto,
// y ningún letrero de frasco a medias detrás de la tarjeta. Es una prueba de acomodo: detiene la página y pone a mano la pista más
// larga y la tarjeta más alta. La práctica completa la revisan probar-motores.mjs y probar-paramecio.mjs.
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-pie" "node plantilla/interactivos/sub-celula-vegetal/pruebas/probar-pie.mjs <carpeta> 360,433,1366"
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const SALIDA = process.argv[2] || join(tmpdir(), "carril-B", "pie");
const ANCHOS = [[360, 640, 3, true], [433, 961, 3, true], [1366, 768, 1, false], [1920, 1080, 1, false]].filter(([a]) => !process.argv[3] || process.argv[3].split(",").map(Number).includes(a));
const PIEZAS = [["celula", "interactivos/sub-celula-vegetal/c/index.html"], ["paramecio", "interactivos/sub-paramecio/index.html"]];
const PISTA = "Con sal late más despacio: 10 por minuto. Guárdalo en tu cuaderno.";
const AIRE = 7;                                            // px libres, por lo menos, alrededor de «Guardar»
// todas las pistas, sacadas del código (la práctica no siempre pasa por todas): con dos renglones la mesa no se mueve bajo el dedo
const PISTAS = { celula: "sub-celula-vegetal/comun/practica.js", paramecio: "sub-paramecio/practica.js" }, pistasDe = (/** @type {string} */ k) => {
  const c = readFileSync(join(RAIZ, "interactivos", PISTAS[/** @type {"celula"} */ (k)]), "utf8"), trozo = c.slice(c.indexOf("// echar algo bajo") < 0 ? c.indexOf("function ahora()") : c.indexOf("// echar algo bajo"), c.indexOf("function textos()")) + (c.match(/decir\(.*$/gm) || []).join("\n");
  return [...new Set([...trozo.matchAll(/"([^"\n]*)"|`((?:\$\{[^}]*\}|[^`\n])*)`/g)].map((m) => (m[1] || m[2] || "").replace(/\$\{k === [^}]*\}/g, "del agua de la llave").replace(/\$\{NOMBRE[^}]*\}/g, "metilcelulosa").replace(/\$\{[^}]*\}/g, "10")))].filter((t) => t.length > 11 && / /.test(t) && /[.:?…]$/.test(t));
};
let mal = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const MEDIR = `(() => { const r = (x) => x.getBoundingClientRect(), g = r(document.getElementById("b-guardar")), p = document.getElementById("pista"), s = r(document.querySelector(".alternativos summary")), d = document.getElementById("alternativos"), o = r(document.getElementById("ocular"));
  const t = document.createRange(); t.selectNodeContents(p);
  return JSON.stringify({ texto: g.top - r(t).bottom, abajo: d.open ? r(document.querySelector(".mandos")).top - g.bottom : innerHeight - g.bottom, orilla: innerWidth - g.right, lado: g.left - s.right, ocular: Math.round(o.width), sale: document.documentElement.scrollWidth - innerWidth, crece: document.documentElement.scrollHeight - innerHeight, abierto: d.open }); })()`;

const LETREROS = `(() => { const e = document.getElementById("escena").getBoundingClientRect(), o = document.querySelector(".ocular-caja").getBoundingClientRect(), izq = o.right <= e.left + 1 ? o.right : 0, c = [...document.querySelectorAll(".rotulo-frasco")].filter((x) => x.getClientRects().length).map((x) => { const r = x.getBoundingClientRect(); return { n: x.textContent, l: r.left, t: r.top, r: r.right, b: r.bottom }; }), mal = [];
  c.forEach((a, i) => { if (a.l < izq - 0.5 || a.r > e.right + 0.5 || a.t < e.top - 0.5 || a.b > e.bottom + 0.5) mal.push(a.n + " se sale"); for (const b of c.slice(i + 1)) if (Math.min(a.r, b.r) - Math.max(a.l, b.l) > 0.5 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 0.5) mal.push(a.n + " encima de " + b.n); });
  return JSON.stringify({ n: c.length, mal }); })()`;
const ORILLAS = `(() => { const e = document.getElementById("escena").getBoundingClientRect(), d = document.querySelector("#escena canvas").getBoundingClientRect(), o = document.querySelector(".ocular-caja").getBoundingClientRect(), i = o.right <= e.left + e.width / 2 ? o.right : 0, n = (x) => Math.round(x * 10) / 10;
  return JSON.stringify({ izq: n(e.left - i), der: n(innerWidth - e.right), dibujoIzq: n(d.left - i), dibujoDer: n(innerWidth - d.right) }); })()`;

for (const [ancho, alto, dpr, movil] of ANCHOS) for (const [pieza, url] of PIEZAS) {
  const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8068 });
  try {
    for (const letra of ["no", "si"]) {
      console.log(`== ${pieza} · ${ancho} px${letra === "si" ? " · letra grande" : ""}`);
      await A.abrir(url + "?calidad=ligera&captura=1", { ancho, alto, dpr, movil, listo: "!!window.__sub && __sub.listo()" });
      await A.evalua(`(async () => { if (${letra === "si"}) document.documentElement.dataset.letraGrande = "si"; await document.fonts.ready; await new Promise((r) => setTimeout(r, 600)); window.requestAnimationFrame = () => 0; await new Promise((r) => setTimeout(r, 120));
        for (const x of document.querySelectorAll("dialog[open]")) x.close(); document.getElementById("pasos").hidden = true; document.getElementById("pista").textContent = ${JSON.stringify(PISTA)};
        const g = document.getElementById("b-guardar"); g.hidden = false; g.classList.add("principal"); await new Promise((r) => setTimeout(r, 400)); return true; })()`);
      const n = `${ancho}-${pieza}${letra === "si" ? "-letra" : ""}`;
      if (letra === "no") {
        const lista = pistasDe(pieza), r = JSON.parse(await A.evalua(`(() => { const p = document.getElementById("pista"), antes = p.textContent, alto = parseFloat(getComputedStyle(p).lineHeight); const largas = ${JSON.stringify(lista)}.filter((t) => { p.textContent = t; return p.getBoundingClientRect().height > alto * 2 + 1; }); p.textContent = antes; return JSON.stringify({ largas }); })()`));
        ok(lista.length >= 8 && !r.largas.length, `las ${lista.length} pistas caben en dos renglones${r.largas.length ? ": " + r.largas.join(" | ") : ""}`);
      }
      // la mesa llega a sus dos orillas con letra normal y con letra grande (25 dic: solo se medía con la normal, y a 360 con la grande quedaba una franja a cada lado).
      // Se mide el dibujo, no solo su caja. En PC la orilla izquierda es la del ocular
      const o = JSON.parse(await A.evalua(ORILLAS)); ok([o.izq, o.der, o.dibujoIzq, o.dibujoDer].every((x) => Math.abs(x) < 0.5), `la mesa y su dibujo llegan a las dos orillas ${JSON.stringify(o)}`);
      for (const abierto of [false, true]) {
        await A.evalua(`(async () => { document.getElementById("alternativos").open = ${abierto}; await new Promise((r) => setTimeout(r, 900)); if (${abierto}) scrollTo(0, document.documentElement.scrollHeight); await new Promise((r) => setTimeout(r, 200)); return true; })()`);
        const m = JSON.parse(await A.evalua(MEDIR));
        ok(m.texto >= AIRE - 3 && m.abajo >= AIRE && m.orilla >= AIRE && m.lado >= AIRE && m.sale <= 0 && (abierto || m.crece <= 0) && m.ocular >= 120, `«Guardar» con aire, botones ${abierto ? "abiertos" : "cerrados"}: ${JSON.stringify(m)}`);
        const l = JSON.parse(await A.evalua(LETREROS)); ok((l.n > 0 || (abierto && letra === "si")) && !l.mal.length, `los ${l.n} letreros, dentro de la mesa y sin encimarse${l.mal.length ? " (" + l.mal.join("; ") + ")" : ""}`);
        await A.foto(`${n}-${abierto ? "abierto" : "cerrado"}.png`);
      }
      await A.evalua(`(async () => { document.getElementById("alternativos").open = false; scrollTo(0, 0); await new Promise((r) => setTimeout(r, 500)); const s = document.getElementById("pasos");
        document.getElementById("paso-num").textContent = "Paso 5 de 7"; document.getElementById("paso-texto").textContent = "¿Y si ahora le pones agua con un poco de sal?";
        document.getElementById("paso-acciones").innerHTML = '<div class="kit-respuesta"><div class="kit-respuesta-ops">' + ["Late más despacio", "Late todavía más seguido", "Deja de latir"].map((t) => '<button class="boton">' + t + "</button>").join("") + "</div></div>";
        s.hidden = false; await new Promise((r) => setTimeout(r, 500)); return true; })()`);
      const cortados = JSON.parse(await A.evalua(`(() => { const s = document.getElementById("pasos").getBoundingClientRect(); return JSON.stringify([...document.querySelectorAll(".rotulo-frasco")].filter((x) => { const r = x.getBoundingClientRect(); return !x.hidden && getComputedStyle(x).visibility !== "hidden" && r.bottom > s.top && r.right > s.left && r.left < s.right; }).map((x) => x.textContent)); })()`));
      ok(!cortados.length, `ningún letrero a medias detrás de la tarjeta${cortados.length ? " (" + cortados.join(", ") + ")" : ""}`);
      await A.foto(`${n}-tarjeta.png`);
    }
  } catch (err) { ok(false, "la prueba tronó: " + err.message); }
  finally { await A.cerrar(); }
}
console.log(mal ? `\n${mal} MAL` : "\ntodo bien");
process.exit(mal ? 1 : 0);
