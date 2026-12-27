// probar-panel.mjs — el panel de motores (kit/panel/panel.js, docs/panel-motores.md) en Chrome, con piezas de verdad.
//   apagado: no se descarga, la página queda igual · encendido: motores y versión, milisegundos medidos (contra un gasto conocido),
//   eventos que salen del uso real, avisos, no guarda y no pide nada fuera de la página.
//   node turno.mjs "probar-panel" "node probar-panel.mjs [carpeta de capturas]"        (Node ≥ 22, Chrome; puerto 8066)
import { arrancar } from "./probador.mjs";
import { readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "..");      // la raíz: el panel usa plantilla/interfaz/ y la prensa lee contenido/
const PI = "plantilla/interactivos/";
// la versión que declara cada motor en su archivo, no una escrita aquí
const suya = (/** @type {string} */ x, de = /export const VERSION = "([^"]+)"/) => de.exec(readFileSync(join(RAIZ, PI, "kit", x), "utf8"))?.[1];
const A = await arrancar({ raiz: RAIZ, salida: process.argv[2] || join(tmpdir(), "carril-D", "panel"), puerto: 8066 });
let mal = 0; const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const CEL = { ancho: 390, alto: 844, dpr: 2 };
const pedidos = `performance.getEntriesByType("resource").map((r) => r.name)`, estado = () => A.evalua("__panel.estado()"), dichos = (e) => e.eventos.map((x) => x.quien + ": " + x.que);
const conectados = (e) => e.motores.filter((m) => m.conectado).map((m) => m.motor).join(", ");
// abre la pieza, la empieza como el alumno y espera a que cree los motores que se piden
const usar = async (url, ...m) => { await A.abrir(PI + url, { ...CEL, listo: "!!window.__panel" }); await A.w(1500); await A.evalua(`document.querySelector("#empezar")?.click()`);
  e = await estado(); for (let i = 0; i < 80; i++) { if (m.every((x) => e.motores.find((y) => y.motor === x).conectado)) break; await A.w(400); e = await estado(); } };
let e = { motores: [] };
const sombra = `document.getElementById("panel-motores").shadowRoot`;
const boton = async (id) => { const p = await A.evalua(`(()=>{const r=${sombra}.getElementById("${id}").getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}})()`); await A.toque(p.x, p.y); };
// qué controles o textos que se ven quedan debajo del panel, aunque no reciban toques (como la frase de ayuda del microscopio)
const tapados = () => A.evalua(`(()=>{const p=document.getElementById("panel-motores"),b=p.getBoundingClientRect(),s=new Set(),w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),g=document.createRange();
  const pisa=(r)=>Math.min(r.right,b.right)-Math.max(r.left,b.left)>1&&Math.min(r.bottom,b.bottom)-Math.max(r.top,b.top)>1,seve=(e)=>e.checkVisibility({opacityProperty:true,visibilityProperty:true});
  for(let n;(n=w.nextNode());){if(!n.nodeValue.trim()||!seve(n.parentElement))continue;g.selectNodeContents(n);if([...g.getClientRects()].some(pisa))s.add("texto "+n.nodeValue.trim().slice(0,40))}
  for(const e of document.querySelectorAll("button,a,input,select,textarea,summary,label,[role=button],[role=slider]"))if(seve(e)&&pisa(e.getBoundingClientRect()))s.add("control "+(e.id||e.textContent.trim().slice(0,30)));
  return[...s]})()`);
const guardado = `JSON.stringify(Object.keys(localStorage).sort())`;
try {
  // ---- apagado
  await A.abrir(PI + "microscopio-demo/index.html?captura=frio", { ...CEL, listo: "!!window.__demo?.pantallaControl('diafragma')" });
  ok(await A.evalua(`!window.__panel && !document.getElementById("panel-motores") && !${pedidos}.some((n) => n.includes("/panel/"))`), "apagado: ni se descarga ni existe");
  // «requestAnimationFrame» ya no es la del navegador: la pone kit/arranque.js (el tope de 60). Tiene que ser esa, tal cual; las demás, las del navegador
  const cuadro = await A.evalua(`requestAnimationFrame + ""`), delKit = readFileSync(join(RAIZ, PI, "kit/arranque.js"), "utf8").includes("window.requestAnimationFrame = " + cuadro + ";");
  ok(delKit && await A.evalua(`[setTimeout, setInterval, EventTarget.prototype.addEventListener, EventTarget.prototype.removeEventListener].every((f) => /native code/.test(f + "")) && !document.querySelector('script[type=importmap]:not(:first-of-type)')?.textContent.includes("panel")`), "apagado: la página corre con las funciones de siempre");
  const antes = await A.evalua(guardado);

  // ---- microscopio
  await A.abrir(PI + "microscopio-demo/index.html?panel&captura=frio", { ...CEL, listo: "!!window.__demo?.pantallaControl('diafragma')" });
  await A.evalua(`document.querySelector("#empezar")?.click()`); await A.w(2500);
  e = await estado();
  ok(["Maitl", "Tlahcuilo", "Caquiztli"].every((m) => e.motores.find((x) => x.motor === m).conectado), "microscopio: motores conectados: " + conectados(e));
  ok(e.cuadros > 5 && e.total.media > 0 && e.motores.find((x) => x.motor === "Tlahcuilo").media > 0, `microscopio: ms medidos por cuadro: total ${e.total.media.toFixed(2)}, Tlahcuilo ${e.motores.find((x) => x.motor === "Tlahcuilo").media.toFixed(2)}, Maitl ${e.motores.find((x) => x.motor === "Maitl").media.toFixed(3)}, página ${e.pagina.media.toFixed(2)}; entre cuadros ${e.hueco.toFixed(1)}`);
  ok(Math.abs(e.motores.reduce((a, m) => a + m.media, 0) + e.pagina.media - e.total.media) < 0.01 && e.total.media <= e.hueco + 1, "microscopio: las partes suman el total y caben entre cuadro y cuadro");
  // en celular empieza en un renglón, y no le cae encima a la tarjeta ni a un botón
  { const b = await A.evalua(`(()=>{const r=document.getElementById("panel-motores").getBoundingClientRect();return[r.width,r.height]})()`), t = await tapados();
    ok(await A.evalua(`${sombra}.querySelector("section").hidden`) && b[1] <= 60, "celular: empieza reducido a un renglón de " + b.map(Math.round).join(" × ") + " px"); ok(!t.length, "celular: el renglón no tapa textos ni botones " + t.join(" | ")); }
  await A.foto("panel-microscopio.png");
  await boton("abrir"); await A.w(600); ok(await A.evalua(`!${sombra}.querySelector("section").hidden`), "un toque lo abre"); await A.foto("panel-microscopio-abierto.png");
  await boton("cerrar"); ok(await A.evalua(`${sombra}.querySelector("section").hidden`), "«Reducir» lo regresa al renglón");
  const p = await A.evalua(`__demo.pantallaControl("macro")`);
  await A.arrastrar(p.x, p.y, 0, -60); await A.w(500);
  e = await estado();
  ok(dichos(e).includes("Maitl: tomó macro") && dichos(e).includes("Maitl: soltó macro"), "microscopio: con el dedo, «tomó» y «soltó»: " + dichos(e).slice(-5).join(" | "));
  await boton("abrir"); await A.w(700);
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
  await usar("mechero/index.html?panel", "Ollin"); const termica = suya("ollin/termico.js", /id: "termico", version: "([^"]+)"/); ok(!!termica && e.motores[1].version.includes("termico " + termica), "Ollin: versión del núcleo y sus módulos: " + e.motores[1].version);
  const o = await A.evalua(`(async () => {
    const { crearMundo } = await import("/plantilla/interactivos/kit/ollin/nucleo.js"), { termico } = await import("/plantilla/interactivos/kit/ollin/termico.js"), { mesaDePrueba } = await import("/plantilla/interactivos/ollin/practica.js");
    const calibracion = await (await fetch("/plantilla/interactivos/kit/ollin/datos/calibracion.json")).json();
    const M = mesaDePrueba({ crearMundo, termico, calibracion });
    let T = 0; for (let i = 0; i < 40; i++) { M.darPasos(5); T = M.ver("capsula").temperatura_C; await new Promise((r) => setTimeout(r, 60)); }
    return { T, e: __panel.estado().eventos.filter((x) => x.quien === "Ollin").map((x) => x.que) }; })()`);
  ok(o.e.some((x) => /^capsula: \d+ °C$/.test(x)), "Ollin: la temperatura se lee en el panel: " + o.e.slice(-5).join(" | ") + " (el mundo: " + o.T.toFixed(1) + " °C)");
  // ---- Tlamatini y Amatl
  await usar("clasifica/index.html?panel", "Tlamatini", "Amatl");
  ok(!!e.motores[3].version && e.motores[3].version === suya("guiame.js") && e.motores[5].version === suya("cuaderno.js"), "Tlamatini y Amatl en Clasifica: " + e.motores[3].version + " y " + e.motores[5].version);
  // la célula conecta todos los motores, menos los que su motores.json dice que no aplican
  const noVan = Object.keys(JSON.parse(readFileSync(join(RAIZ, PI, "sub-celula-vegetal/motores.json"), "utf8")).no_aplica || {}), van = e.motores.map((m) => m.motor).filter((m) => !noVan.includes(m));
  await usar("sub-celula-vegetal/c/index.html?panel&calidad=ligera", ...van); ok(conectados(e) === van.join(", "), `célula final (arranca dentro del HTML): ${conectados(e)}; le tocan ${van.join(", ")}`);
  // ---- páginas sin portada: la unidad y la prensa hidráulica; lo que no aplica sale con su razón
  for (const [url, listo, si] of [["unidad-lo-vivo-de-cerca/index.html?panel", "document.querySelector('#paso')?.textContent.trim().length > 5", ["Tlamatini", "Amatl"]], ["prensa-hidraulica/index.html?panel", "document.querySelector('#titulo')?.textContent.length > 3", []]]) for (const v of [CEL, { ancho: 1280, alto: 720, movil: false }]) {
    const n = url.split("/")[0] + " a " + v.ancho; await A.abrir(PI + url, { ...v, listo }); await A.w(1500);
    // el misterio de la unidad es una ventana que no deja tocar nada más: primero se cierra, como el alumno
    await A.evalua(`[...document.querySelectorAll("dialog[open] button")].find((b) => /Por mi cuenta/.test(b.textContent))?.click()`); await A.w(900); e = await estado();
    ok(si.every((m) => conectados(e).includes(m)), n + ": conectados: " + (conectados(e) || "ninguno"));
    if (v === CEL) { const t = await tapados(); ok(!t.length, n + ": el renglón no tapa textos ni botones " + t.join(" | ")); await A.foto(`panel-${n.replaceAll(" ", "-")}.png`); await boton("abrir"); await A.w(500); }
    const d = JSON.parse(await A.evalua(`fetch("motores.json").then((r) => (r.ok ? r.text() : "{}"))`)).no_aplica || {}, texto = await A.evalua(`${sombra}.getElementById("todo").textContent`);
    ok(Object.entries(d).every(([m, t]) => e.motores.find((x) => x.motor === m).conectado || texto.includes("no aplica: " + t)), n + ": no aplican, con su razón: " + (Object.keys(d).join(", ") || "la pieza no declara ninguno"));
    await A.foto(`panel-${n.replaceAll(" ", "-")}-abierto.png`);
  }
  const err = A.consola.filter((x) => /^(ERROR|HTTP|RED)/.test(x) && !/(favicon\.ico|motores\.json)$/.test(x)); ok(!err.length, "sin errores en la consola " + err.slice(0, 3).join(" | "));
} catch (x) { ok(false, "la prueba tronó: " + ((x && x.message) || x)); }
finally { A.cerrar(); }
console.log(mal ? `\n${mal} MAL` : "\ntodo bien"); process.exit(mal ? 1 : 0);
