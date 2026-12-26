// probar-escribe.mjs — «con mis palabras» (kit/escribe.js): a 360 con el teclado abierto se ve la pregunta, se puede saltar, no se califica, nada se
// manda por la red y el porqué no está en la página antes de contestar. Abre Chrome: con turno, o en la nube.
//   node probar-escribe.mjs [carpeta de capturas]      PUERTO=8005
import { readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", ".."), KIT = "plantilla/interactivos/kit/", PORQUE = "Al revolver, la sal se separó en partes tan pequeñas que ya no se ven. Todas siguen en el vaso, por eso la balanza marca lo mismo.";
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "ok   " : "MAL  ", t); if (!c) mal++; };
{ const s = readFileSync(join(RAIZ, KIT, "escribe.js"), "utf8").replace(/^\s*\/\/.*$/gm, ""); ok(!/\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket|https?:/.test(s), "escribe.js no usa red"); ok(!/innerHTML|insertAdjacentHTML/.test(s), "lo escrito nunca se lee como código"); ok(!/puntos|correct|incorrect|acert/i.test(s), "no califica"); }
const A = await arrancar({ raiz: RAIZ, puerto: +(process.env.PUERTO || 8005), salida: process.argv[2] || join(tmpdir(), "escribe") }), { evalua, w, cdp } = A, js = async (/** @type {string} */ x) => JSON.parse((await evalua(`JSON.stringify(${x})`)) ?? "null");
const caja = (/** @type {string} */ s) => js(`(() => { const e = document.querySelector(${JSON.stringify(s)}); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, arriba: r.top, abajo: r.bottom, izq: r.left, der: r.right }; })()`);
const toca = async (/** @type {string} */ s) => { const c = await caja(s); await A.toque(c.x, c.y, 350); }, escribe = (/** @type {string} */ t) => cdp("Input.insertText", { text: t });
const pon = async (/** @type {any} */ t) => {
  await A.abrir(KIT + "sonidos/elecciones.json", t);
  await evalua(`(async () => { document.body.innerHTML = '<main id="app" class="ax" data-tema="${t.tema || "oscuro"}" style="position:fixed;inset:0;background:#1f2f3f"></main>'; document.head.innerHTML = '<meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="/plantilla/interfaz/fundamentos.css"><link rel="stylesheet" href="/${KIT}cuaderno.css"><link rel="stylesheet" href="/${KIT}escribe.css">'; const { crearCuaderno } = await import("/${KIT}cuaderno.js"), { crearEscribe } = await import("/${KIT}escribe.js"); window.C = crearCuaderno({ pieza: "prueba-escribe", nombre: "Prueba", boton: null, aviso() {}, coleccion: [] }); window.X = crearEscribe({ cuaderno: C }); window.abre = () => { window.r = null; X.abrir({ id: "sal", pregunta: "¿Por qué la aguja no se movió?", porque: ${JSON.stringify(PORQUE)} }).then((r) => { window.r = r; }); }; await new Promise((s) => setTimeout(s, 700)); return true; })()`);
};
const paginas = async () => JSON.parse(await evalua("C.paginas().then((p) => JSON.stringify(p.map((q) => ({ tipo: q.tipo, titulo: q.titulo, datos: q.datos }))))"));
for (const [n, t] of /** @type {[string, any][]} */ ([["360", { ancho: 360, alto: 740, dpr: 2, movil: true }], ["433-claro", { ancho: 433, alto: 872, dpr: 2, movil: true, tema: "claro" }], ["pc", { ancho: 1366, alto: 768, dpr: 1, movil: false }]])) {
  await pon(t); const antes = (await paginas()).length; await evalua("(abre(), true)"); await w(500); await A.foto(`${n}-1-pregunta.png`);
  ok(!(await evalua(`document.documentElement.outerHTML.includes("tan pequeñas")`)), `${n} · antes de contestar, el porqué no está en la página`);
  ok(await evalua("document.querySelector('.cv-escribe .principal').disabled"), `${n} · sin escribir nada, «Listo» espera`); ok((await js("document.activeElement.tagName")) === "H2", `${n} · primero se lee la pregunta: el teclado no sale solo`);
  await toca(".cv-escribe textarea");
  if (t.movil) {                                                              // el teclado: la parte visible se queda en 380 px de alto
    await cdp("Emulation.setDeviceMetricsOverride", { width: t.ancho, height: 380, deviceScaleFactor: 2, mobile: true }); await w(700); await A.foto(`${n}-2-teclado.png`);
    for (const [q, s] of [["la pregunta", ".cv-escribe h2"], ["la caja", ".cv-escribe textarea"], ["«Saltar»", ".cv-escribe-pie button"], ["«Listo»", ".cv-escribe .principal"]]) { const c = await caja(s); ok(c.arriba >= 0 && c.abajo <= 380 && c.izq >= 0 && c.der <= t.ancho, `${n} · con el teclado abierto se ve ${q} (${Math.round(c.arriba)} a ${Math.round(c.abajo)} de 380)`); }
  }
  await escribe("La sal sigue ahí <b>aunque</b> no la vea"); await w(200); await A.foto(`${n}-3-escrito.png`); await cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 }); await w(200); ok(await evalua("X.abierta"), `${n} · «Escape» no borra lo escrito`);
  await toca(".cv-escribe .principal"); if (t.movil) await cdp("Emulation.setDeviceMetricsOverride", { width: t.ancho, height: t.alto, deviceScaleFactor: 2, mobile: true }); await w(500); await A.foto(`${n}-4-porque.png`);
  ok((await js("document.querySelector('.cv-escribe-tuyo').textContent")) === "La sal sigue ahí <b>aunque</b> no la vea" && (await js("document.querySelector('.cv-escribe-porque').textContent")) === PORQUE, `${n} · después sale el porqué junto a lo que escribió, tal cual`);
  ok((await js("window.r")) === null, `${n} · sigue abierta hasta tocar «Seguir»`); await toca(".cv-escribe .principal"); ok((await js("window.r"))?.texto?.startsWith("La sal"), `${n} · contesta { texto }`);
  const p = await paginas(), u = p.find((/** @type {any} */ q) => q.tipo === "palabras"); ok(p.length === antes + 1 && u?.titulo === "¿Por qué la aguja no se movió?", `${n} · queda una página en el cuaderno`);
  await evalua("(abre(), true)"); await w(300); await toca(".cv-escribe-pie button"); ok(!!(await caja(".cv-escribe-porque")) && !(await caja(".cv-escribe-tuyo")), `${n} · al saltar también se lee el porqué`); await A.foto(`${n}-5-salto.png`); await toca(".cv-escribe .principal"); ok((await js("window.r"))?.salto === true, `${n} · contesta { salto }`);
  await evalua("(abre(), true)"); await w(300); await toca(".cv-escribe textarea"); await escribe("a medias"); await evalua("(X.cerrar(), true)"); await w(200); ok((await js("window.r"))?.cerrado === true && !(await caja(".cv-escribe")), `${n} · cerrar() contesta { cerrado } y la quita`);
  ok((await paginas()).length === antes + 1, `${n} · ni saltar ni cerrar guardan nada`); await evalua("indexedDB.deleteDatabase('cv-amatl'), true");
}
for (const c of A.consola.slice(0, 5)) console.log("      consola:", c.slice(0, 300)); ok(!A.consola.length, "consola limpia"); A.cerrar(); console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
