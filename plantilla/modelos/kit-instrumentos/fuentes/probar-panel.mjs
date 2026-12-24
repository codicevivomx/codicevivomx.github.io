// probar-panel.mjs — el panel de motores (kit/panel/panel.js, docs/panel-motores.md) en Chrome, con piezas de verdad.
//   apagado: no se descarga, la página queda igual · encendido: motores y versión, milisegundos medidos (contra un gasto conocido),
//   eventos que salen del uso real, avisos, no guarda y no pide nada fuera de la página.
//   node turno.mjs "probar-panel" "node probar-panel.mjs [carpeta de capturas]"        (Node ≥ 22, Chrome; puerto 8066)
import { arrancar } from "./probador.mjs";
import { readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const A = await arrancar({ raiz: RAIZ, salida: process.argv[2] || join(tmpdir(), "carril-D", "panel"), puerto: 8066 });
let mal = 0; const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const CEL = { ancho: 390, alto: 844, dpr: 2 };
const pedidos = `performance.getEntriesByType("resource").map((r) => r.name)`, estado = () => A.evalua("__panel.estado()"), dichos = (e) => e.eventos.map((x) => x.quien + ": " + x.que);
const conectados = (e) => e.motores.filter((m) => m.conectado).map((m) => m.motor).join(", ");
// abre la pieza, la empieza como el alumno y espera a que cree los motores que se piden
const usar = async (url, ...m) => { await A.abrir(url, { ...CEL, listo: "!!window.__panel" }); await A.w(1500); await A.evalua(`document.querySelector("#empezar")?.click()`);
  e = await estado(); for (let i = 0; i < 80; i++) { if (m.every((x) => e.motores.find((y) => y.motor === x).conectado)) break; await A.w(400); e = await estado(); } };
let e = { motores: [] };
const guardado = `JSON.stringify(Object.keys(localStorage).sort())`;
try {
  // ---- apagado
  await A.abrir("microscopio-demo/index.html?captura=frio", { ...CEL, listo: "!!window.__demo?.pantallaControl('diafragma')" });
  ok(await A.evalua(`!window.__panel && !document.getElementById("panel-motores") && !${pedidos}.some((n) => n.includes("/panel/"))`), "apagado: ni se descarga ni existe");
  ok(await A.evalua(`/native code/.test(requestAnimationFrame + "") && /native code/.test(EventTarget.prototype.addEventListener + "") && !document.querySelector('script[type=importmap]:not(:first-of-type)')?.textContent.includes("panel")`), "apagado: la página corre con las funciones de siempre");
  const antes = await A.evalua(guardado);

  // ---- microscopio
  await A.abrir("microscopio-demo/index.html?panel&captura=frio", { ...CEL, listo: "!!window.__demo?.pantallaControl('diafragma')" });
  await A.evalua(`document.querySelector("#empezar")?.click()`); await A.w(2500);
  e = await estado();
  ok(["Maitl", "Tlahcuilo", "Caquiztli"].every((m) => e.motores.find((x) => x.motor === m).conectado), "microscopio: motores conectados: " + conectados(e));
  ok(e.cuadros > 5 && e.total.media > 0 && e.motores.find((x) => x.motor === "Tlahcuilo").media > 0, `microscopio: ms medidos por cuadro: total ${e.total.media.toFixed(2)}, Tlahcuilo ${e.motores.find((x) => x.motor === "Tlahcuilo").media.toFixed(2)}, Maitl ${e.motores.find((x) => x.motor === "Maitl").media.toFixed(3)}, página ${e.pagina.media.toFixed(2)}; entre cuadros ${e.hueco.toFixed(1)}`);
  ok(Math.abs(e.motores.reduce((a, m) => a + m.media, 0) + e.pagina.media - e.total.media) < 0.01 && e.total.media <= e.hueco + 1, "microscopio: las partes suman el total y caben entre cuadro y cuadro");
  await A.foto("panel-microscopio.png");
  await A.evalua(`document.getElementById("panel-motores").shadowRoot.getElementById("cerrar").click()`);
  const p = await A.evalua(`__demo.pantallaControl("macro")`);
  await A.arrastrar(p.x, p.y, 0, -60); await A.w(500);
  e = await estado();
  ok(dichos(e).includes("Maitl: tomó macro") && dichos(e).includes("Maitl: soltó macro"), "microscopio: con el dedo, «tomó» y «soltó»: " + dichos(e).slice(-5).join(" | "));
  await A.evalua(`document.getElementById("panel-motores").shadowRoot.getElementById("abrir").click()`); await A.w(700);
  ok(await A.evalua(`/Maitl: soltó macro/.test(document.getElementById("panel-motores").shadowRoot.getElementById("todo").textContent)`), "microscopio: el evento se lee en la ventana");
  ok(await A.evalua(`[...document.getElementById("panel-motores").shadowRoot.querySelectorAll("button")].filter((b) => b.offsetParent || b.getClientRects().length).every((b) => b.getBoundingClientRect().height >= 44)`), "la ventana: botones de 44 px");
  await A.foto("panel-microscopio-uso.png");
  ok(await A.evalua(`${pedidos}.every((n) => n.startsWith(location.origin) || n.startsWith("data:") || n.startsWith("blob:"))`), "no pide nada fuera de la página");
  ok(antes === await A.evalua(guardado), "no guarda nada nuevo en el aparato");

  // ---- el cronómetro contra un gasto conocido: 20 ms de Maitl por cuadro, de los que 8 son de la pieza (su aviso)
  const c = await A.evalua(`(async () => {
    const gasta = (ms) => { const t = performance.now(); while (performance.now() - t < ms); };
    const M = __panel.puerta(0, (d, op) => ({ paso() { gasta(12); op.alMuesca("tubo_ensayo", 2); }, version: "9.9" }), {})([], { alMuesca() { gasta(8); } });
    const n = 70; for (let i = 0; i < n; i++) { M.paso(); await new Promise(requestAnimationFrame); }
    return __panel.estado(); })()`);
  const mt = c.motores.find((x) => x.motor === "Maitl");
  ok(mt.media > 11.5 && mt.media < 14.5, `cronómetro: 12 ms de Maitl se leen como ${mt.media.toFixed(1)} (los 8 de la pieza van a «Página»: ${c.pagina.media.toFixed(1)})`);
  ok(c.avisos.some((x) => x.startsWith("La página usa")), "aviso al pasar de 16 ms por cuadro: " + c.avisos.join(" | "));
  ok(dichos(c).some((x) => x === "Maitl: tubo ensayo encajó en 2"), "los nombres se leen en palabras");
  ok(mt.version.includes("9.9"), "la versión sale del motor");

  // ---- Ollin en el mechero: su versión, y una mesa de verdad (la práctica de la prueba del motor) que calienta agua
  await usar("mechero/index.html?panel", "Ollin"); ok(/^1\.0\.0 \(.*termico 1\.4\.0/.test(e.motores[1].version), "Ollin: versión del núcleo y sus módulos: " + e.motores[1].version);
  const o = await A.evalua(`(async () => {
    const { crearMundo } = await import("/kit/ollin/nucleo.js"), { termico } = await import("/kit/ollin/termico.js"), { mesaDePrueba } = await import("/ollin/practica.js");
    const calibracion = await (await fetch("/kit/ollin/datos/calibracion.json")).json();
    const M = mesaDePrueba({ crearMundo, termico, calibracion });
    let T = 0; for (let i = 0; i < 40; i++) { M.darPasos(5); T = M.ver("capsula").temperatura_C; await new Promise((r) => setTimeout(r, 60)); }
    return { T, e: __panel.estado().eventos.filter((x) => x.quien === "Ollin").map((x) => x.que) }; })()`);
  ok(o.e.some((x) => /^capsula: \d+ °C$/.test(x)), "Ollin: la temperatura se lee en el panel: " + o.e.slice(-5).join(" | ") + " (el mundo: " + o.T.toFixed(1) + " °C)");
  // ---- Tlamatini y Amatl
  await usar("clasifica/index.html?panel", "Tlamatini", "Amatl"); const suya = (x) => /export const VERSION = "([^"]+)"/.exec(readFileSync(join(RAIZ, "kit", x), "utf8"))?.[1];      // la que declara el motor, no una escrita aquí
  ok(!!e.motores[3].version && e.motores[3].version === suya("guiame.js") && e.motores[5].version === suya("cuaderno.js"), "Tlamatini y Amatl en Clasifica: " + e.motores[3].version + " y " + e.motores[5].version);
  await usar("sub-celula-vegetal/c/index.html?panel&calidad=ligera", "Tlamatini", "Caquiztli", "Amatl"); ok(conectados(e) === "Tlamatini, Caquiztli, Amatl", "célula final (arranca dentro del HTML): " + conectados(e));
  const err = A.consola.filter((x) => /^(ERROR|HTTP|RED)/.test(x) && !/favicon\.ico$/.test(x)); ok(!err.length, "sin errores en la consola " + err.slice(0, 3).join(" | "));
} catch (x) { ok(false, "la prueba tronó: " + ((x && x.message) || x)); }
finally { A.cerrar(); }
console.log(mal ? `\n${mal} MAL` : "\ntodo bien"); process.exit(mal ? 1 : 0);
