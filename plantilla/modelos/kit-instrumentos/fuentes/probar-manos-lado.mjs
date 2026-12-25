// Izquierda y derecha de la mano del kit, en Chrome (interactivos/maitl/ejemplos/lados.html). Con turno.mjs.
// La malla es una mano izquierda y crearManos refleja la derecha (24 dic): esta prueba cuida que no se vuelvan a cruzar.
// Con los dedos arriba: por el dorso, el pulgar de la derecha sale a la izquierda de la pantalla y el de la izquierda, a la
// derecha; por la palma, al revés. Y al cerrar el puño los dedos se van hacia la palma (lejos de quien mira el dorso).
// uso: node probar-manos-lado.mjs [carpeta de capturas]
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), A = await arrancar({ raiz: RAIZ, salida: process.argv[2] || join(tmpdir(), "carril-A", "manos-lado"), puerto: 8068 });
let mal = 0; const ok = (c, t) => { if (!c) mal++; console.log(c ? "  ok " : "  MAL", t); };
const mide = () => A.evalua(`__lados.mide()`), toca = (id) => A.evalua(`(document.querySelector("#${id}").click(), 1)`);
try {
  for (const [n, url, o] of /** @type {[string, string, any][]} */ ([["alta-433", "?calidad=alta", { ancho: 433, alto: 880 }], ["ligera-433", "?calidad=ligera", { ancho: 433, alto: 880 }], ["solida-433", "?mano=solida", { ancho: 433, alto: 880 }],
    ["alta-360", "?calidad=alta", { ancho: 360, alto: 740 }], ["alta-pc", "?calidad=alta", { ancho: 1366, alto: 768, movil: false }], ["ligera-pc", "?calidad=ligera", { ancho: 1366, alto: 768, movil: false }]])) {
    console.log(`== ${n}`); await A.abrir(`maitl/ejemplos/lados.html${url}`, { ...o, listo: "!!window.__lados" }); await A.w(3200);
    if (!(await A.evalua("!!window.__lados"))) { ok(false, `la página no cargó: ${A.consola.join(" | ").slice(0, 600)}`); continue; }
    let m = await mide(); ok(m.izq.lista && m.der.lista && m.izq.visible && m.der.visible && m.izq.n > 50, `las dos manos se ven (${m.izq.n} y ${m.der.n} puntos)`);
    ok(m.der.pulgar === -1 && m.der.sale > 1.15, `dorso: el pulgar de la DERECHA sale a la izquierda (${JSON.stringify(m.der)})`);
    ok(m.izq.pulgar === 1 && m.izq.sale > 1.15, `dorso: el pulgar de la IZQUIERDA sale a la derecha (${JSON.stringify(m.izq)})`); await A.foto(`${n}-dorso.png`);
    const abierta = m; await toca("puno"); await A.w(1800); m = await mide();
    for (let i = 0; i < 8 && !(m.der.fondo < abierta.der.fondo - 3); i++) { await A.w(800); m = await mide(); }   // con la PC cargada el puño tarda en dibujarse await A.foto(`${n}-dorso-puno.png`);
    ok(m.der.fondo < abierta.der.fondo - 3 && m.izq.fondo < abierta.izq.fondo - 3, `dorso: al cerrar, los dedos se alejan de quien mira (der ${abierta.der.fondo} → ${m.der.fondo} mm, izq ${abierta.izq.fondo} → ${m.izq.fondo} mm)`);
    await toca("puno"); await toca("palma"); await A.w(1800); m = await mide();
    ok(m.der.pulgar === 1 && m.der.sale > 1.15, `palma: el pulgar de la DERECHA sale a la derecha (${JSON.stringify(m.der)})`);
    ok(m.izq.pulgar === -1 && m.izq.sale > 1.15, `palma: el pulgar de la IZQUIERDA sale a la izquierda (${JSON.stringify(m.izq)})`); await A.foto(`${n}-palma.png`);
    const abierta2 = m; await toca("puno"); await A.w(1800); m = await mide(); await A.foto(`${n}-palma-puno.png`);
    ok(m.der.fondo > abierta2.der.fondo + 3 && m.izq.fondo > abierta2.izq.fondo + 3, `palma: al cerrar, los dedos se acercan a quien mira (der ${abierta2.der.fondo} → ${m.der.fondo} mm, izq ${abierta2.izq.fondo} → ${m.izq.fondo} mm)`);
  }
  // abrir(): con las pinzas abiertas (10 mm por lado) el pulgar y el medio se separan; la mano de ligera no tiene huesos y no cambia
  console.log("== abrir"); const sep = async (/** @type {string} */ url, /** @type {string} */ n) => { await A.abrir(`maitl/ejemplos/lados.html${url}`, { ancho: 433, alto: 880, listo: "!!window.__lados" }); await A.w(2500); await toca("puno"); await A.w(1800); await A.evalua("(__lados.encuadra(), 1)"); await A.w(400); await A.foto(`${n}.png`);
    return A.evalua(`(() => { const d = (M) => { const h = M.huesos(), a = h.pulgar3, b = h.medio3; return a && b ? Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) * 1000 : -1; }; return { izq: d(__lados.IZQ), der: d(__lados.DER) }; })()`); };
  for (const m of ["holograma", "solida"]) { const c = await sep(`?mano=${m}&pose=aros&abre=0`, `aros-${m}-cerrada`), a = await sep(`?mano=${m}&pose=aros&abre=10`, `aros-${m}-abierta`);
    ok(a.der - c.der > 16 && a.der - c.der < 24 && Math.abs((a.izq - c.izq) - (a.der - c.der)) < 1, `${m}: al abrir 10 mm por lado, pulgar y medio se separan unos 20 mm, igual en las dos manos (der ${c.der.toFixed(1)} → ${a.der.toFixed(1)}, izq ${c.izq.toFixed(1)} → ${a.izq.toFixed(1)})`); }
  ok(!A.consola.filter((l) => /error|warn/i.test(String(l))).length, `consola limpia ${A.consola.slice(0, 2).join(" ")}`);
} finally { A.cerrar(); }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
