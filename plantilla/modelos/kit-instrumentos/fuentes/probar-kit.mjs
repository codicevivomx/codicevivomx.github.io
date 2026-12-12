// probar-kit.mjs — Pruebas del kit (plantilla/interactivos/kit/) que no dependen de un instrumento (Node ≥ 22, sin dependencias).
//   node plantilla/modelos/kit-instrumentos/fuentes/probar-kit.mjs [carpeta de capturas]
//   env: PLANTILLA_C = la carpeta plantilla/ del carril C (modelos y datos-instrumentos; por defecto ../biblioteca-C/plantilla)
//        PUERTO (8001, carril A)
// 1. En node: gramática de condicion.js, mezcla.js y leerDatos con todos los archivos de datos del carril C.
// 2. En Chrome sin ventana (CDP): dom.html (Guíame con respuesta escrita, varios retos, barajar, errores vigilados) y
//    liquidos.html (recorte, nivel contra la tabla del carril C, verter con chorro, tira de pH y gotas, con capturas) y
//    mesa.html (varios modelos en una mesa, arrastrar a un destino, lupa 2D, arrastre y flecha 2D, encuadre con la tarjeta) y
//    tiempo.html (sostener para verter, reloj acelerado y clic fantasma con toques reales) y
//    pulido.html (12 dic: toques con prioridad y zona de 40 px, rescate de piezas, un panel a la vez, etiquetas, «Ver todo»).
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFile, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url)), PLANTILLA = join(AQUI, "..", "..", "..");
const KIT = join(PLANTILLA, "interactivos", "kit");
const C = process.env.PLANTILLA_C || join(PLANTILLA, "..", "..", "biblioteca-C", "plantilla");
const PUERTO = +(process.env.PUERTO || 8001);
const SALIDA = process.argv[2] || join(tmpdir(), "carril-A", "kit-capturas");
mkdirSync(SALIDA, { recursive: true });
const res = [];
const caso = (nombre, ok, detalle = "") => { res.push({ nombre, ok: !!ok }); console.log(`${ok ? "ok   " : "FALLA"} ${nombre}${detalle !== "" ? ` · ${detalle}` : ""}`); };
const imp = (f) => import(pathToFileURL(join(KIT, f)).href);

// ---------------------------------------------------------------- 1 · node
const { compilar } = await imp("condicion.js");
for (const [t, s, esp] of [
  ["35.1 == 35 (± 0.1)", {}, true], ["35.11 == 35 (± 0.1)", {}, false], ["0.1 + 0.2 <= 0.3", {}, true], ["10_pesos == 3", { "10_pesos": 3 }, true],
  ["x == 10 g", { x: 10 }, true], ["x == 10g", { x: 10 }, true], ["agarrado == null", { agarrado: null }, true], ["agarrado == nada", { agarrado: "nada" }, true],
  ["no luz o aumento == 40", { luz: true, aumento: 40 }, true], ["agua entre 45 y 50", { agua: 50 }, true],
  ["jinete_100 == piso(carga − jinete_500, 10)", { jinete_100: 20, carga: 123, jinete_500: 100 }, true], ["respuesta == carga − 18.4 (± 0.1 g)", { respuesta: 25, carga: 43.4 }, true],
]) { const f = compilar(t); caso(`condición «${t}»`, f && !!f(s) === esp); }
{
  const d = compilar("no x durante 1 s"), s = { x: false, __t: 0 };
  const seq = [d(s), (s.__t = 1000, d(s)), (s.x = true, d(s)), (s.x = false, s.__t = 1500, d(s)), (s.__t = 2600, d(s))];
  caso("«no x durante 1 s» es «(no x) durante 1 s»", seq.join() === "false,true,false,false,true" && d.durante && !compilar("x").durante, seq.join());
  caso("«durante 1s» pegado", !!compilar("en_cero durante 1s"));
}
const M = await imp("mezcla.js");
if (existsSync(join(C, "datos-instrumentos"))) {
  const S = M.indiceSustancias(JSON.parse(readFileSync(join(C, "datos-instrumentos", "sustancias.json"), "utf8")));
  const vaso = M.crearContenido(S, { sustancia: "agua_con_arena_y_sal", mL: 150, gramos: { arena: 20, sal: 10 } });
  caso("mezcla: identifica agua con arena y sal", vaso.identificar() === "agua_con_arena_y_sal");
  const t0 = vaso.apariencia().turbidez; for (let i = 0; i < 40; i++) vaso.paso(1);
  caso("mezcla: turbia al agitar, se aclara en reposo_s", t0 > 0.7 && vaso.apariencia().turbidez < 0.01 && Math.abs(vaso.sedimento() - 20) < 0.3, `${t0.toFixed(2)} → ${vaso.apariencia().turbidez.toFixed(3)}`);
  const emb = M.crearContenido(S); emb.agregar(vaso.sacar(140));
  caso("mezcla: verter conserva volumen y sal", Math.abs(vaso.volumen + emb.volumen - 150) < 1e-9 && Math.abs((vaso.disuelto.sal || 0) + (emb.disuelto.sal || 0) - 10) < 1e-9);
  const fil = M.crearContenido(S); vaso.agitar(); fil.agregar(vaso.sacar(10, { solidos: "ninguno" })); fil.agregar(emb.sacar(140, { solidos: "ninguno" }));
  caso("mezcla: filtrado sano = agua con sal", fil.identificar() === "agua_con_sal", fil.identificar());
  const cap = M.crearContenido(S); cap.agregar(fil.sacar(50)); const sal = cap.disuelto.sal;
  let t = 0; while (!cap.seco() && t < 3000) { cap.calentar(1, 300); t++; }
  caso("mezcla: evaporar deja la sal (costra)", Math.abs(cap.costra() - sal) < 1e-9, `${t} s a 300 W, ${sal.toFixed(2)} g`);
  // pH (sustancias.json trae acido_neto_mol_L): cada sustancia sola da el pH de su ficha, aunque sea débil
  const solo = (id) => M.crearContenido(S, { sustancia: id, mL: 5 }).ph();
  caso("mezcla: pH de cada sustancia sola = el de su ficha (vinagre 2.9, bicarbonato 8.5, agua 7…)",
    Object.values(S).filter((x) => x.ph != null).every((x) => Math.abs(solo(x.id) - x.ph) < 0.005) && Math.abs(M.phDeMezcla([[7, 3]]) - 7) < 1e-6,
    `vinagre ${solo("vinagre").toFixed(2)} · bicarbonato ${solo("bicarbonato").toFixed(2)}`);
  // vinagre con bicarbonato: los equivalentes se neutralizan (5 mL × 0.83 = 4.15 mmol ↔ 18 mL × 0.23 = 4.14 mmol)
  const vb = (mL) => { const c = M.crearContenido(S, { sustancia: "vinagre", mL: 5 }); if (mL) c.agregar("bicarbonato", mL); return c.ph(); };
  const curva = [0, 5, 10, 17, 18, 19, 25, 60].map(vb);
  caso("mezcla: vinagre + bicarbonato se neutraliza (sube sin brincos y cruza 7 al igualar equivalentes)",
    curva.every((p, k) => !k || p > curva[k - 1]) && curva[3] < 7 && curva[5] > 7 && curva[0] < 3 && curva.at(-1) < 8.5 && curva.at(-1) > 7.5,
    curva.map((p) => p.toFixed(2)).join(" → "));
  const fr = M.crearContenido(S, { sustancia: "vinagre", mL: 30 }); fr.agregar("agua", 270);
  caso("mezcla: diluir el vinagre no lo neutraliza (sigue ácido, sube poco)", fr.ph() > 2.9 && fr.ph() < 4, fr.ph().toFixed(2));
  caso("mezcla: ácido y base fuertes en partes iguales dan 7", Math.abs(M.phDeMezcla([[2, 1], [12, 1]]) - 7) < 0.01, M.phDeMezcla([[2, 1], [12, 1]]).toFixed(2));
  const tt = M.crearContenido(S, { sustancia: "agua", mL: 50, temperatura: 80 }); tt.agregar("agua", 50);
  caso("mezcla: temperatura de equilibrio", Math.abs(tt.temperatura - 50) < 1e-9);

  // leerDatos con todos los archivos del carril C (y los del carril A)
  const { leerDatos } = await imp("datos.js");
  const archivos = readdirSync(join(C, "datos-instrumentos")).filter((f) => f.endsWith(".json") && f !== "sustancias.json").map((f) => join(C, "datos-instrumentos", f));
  for (const f of [join(C, "interactivos", "balanza", "balanza.json"), join(PLANTILLA, "interactivos", "estereoscopio", "estereoscopio.json")]) if (existsSync(f)) archivos.push(f);
  let sinEnt = 0, conErrores = 0, conRetos = 0;
  for (const f of archivos) {
    const L = leerDatos(JSON.parse(readFileSync(f, "utf8")), { nivel: "examen" });
    sinEnt += L.sinEntender.length; conErrores += L.errores.filter((e) => e.f).length; conRetos += L.retos.flatMap((r) => r.condiciones).filter((c) => c.f).length;
  }
  caso("leerDatos: lee todos los archivos del carril C", true, `${archivos.length} archivos · ${conErrores} errores y ${conRetos} condiciones de reto compiladas · ${sinEnt} sin entender`);
  const B = join(C, "interactivos", "balanza", "balanza.json");
  if (existsSync(B)) {
    const L = leerDatos(JSON.parse(readFileSync(B, "utf8")));
    caso("balanza: orden_guiame con 13 pasos o más y «leer» pide gramos", L.guiame.length >= 13 && L.guiame.find((p) => p.id === "leer")?.pide?.unidad === "g");
    caso("balanza: todos los errores compilados", L.errores.every((e) => e.f), L.sinEntender.filter((x) => x.startsWith("error")).join(" | "));
  }
} else console.log(`(sin ${C}: se saltan mezcla y archivos del carril C)`);

// ---------------------------------------------------------------- 2 · Chrome
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".glb": "model/gltf-binary", ".webp": "image/webp", ".json": "application/json" };
const srv = createServer((q, r) => {
  const u = decodeURIComponent(q.url.split("?")[0]);
  const f = u.startsWith("/c/") ? join(C, u.slice(3)) : join(PLANTILLA, u);
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), "cdp-"))}`, "--hide-scrollbars", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "about:blank"], { stdio: "ignore" });
const w = (ms) => new Promise((r) => setTimeout(r, ms));
setTimeout(() => { console.log("tiempo agotado"); ch.kill(); process.exit(1); }, 300000);
let ws;
for (let i = 0; i < 40 && !ws; i++) {
  try { const l = await (await fetch(`http://127.0.0.1:${PUERTO + 1336}/json`)).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {}
  await w(250);
}
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(), consola = [];
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === "Runtime.exceptionThrown") consola.push("ERROR " + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") consola.push("console.error " + m.params.args.map((a) => a.value ?? a.description).join(" "));
});
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (x) => (await cdp("Runtime.evaluate", { expression: x, awaitPromise: true, returnByValue: true })).result?.result?.value;
await cdp("Runtime.enable"); await cdp("Page.enable");
await cdp("Emulation.setDeviceMetricsOverride", { width: 900, height: 600, deviceScaleFactor: 1, mobile: false });

for (const pagina of ["dom.html", "mesa.html", "tiempo.html", "pulido.html", `liquidos.html?c=/c/modelos/`]) {
  if (pagina.startsWith("liquidos") && !existsSync(join(C, "modelos", "vaso", "vaso.glb"))) { console.log("(sin los modelos del carril C: se salta liquidos.html)"); continue; }
  consola.length = 0;
  // pulido.html prueba lo del cel (un panel a la vez, avisos, «Ver todo»): pantalla de 360 × 640
  await cdp("Emulation.setDeviceMetricsOverride", pagina === "pulido.html" ? { width: 360, height: 640, deviceScaleFactor: 1, mobile: false } : { width: 900, height: 600, deviceScaleFactor: 1, mobile: false });
  await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/modelos/kit-instrumentos/fuentes/${pagina}` });
  let n = 0;
  for (let i = 0; i < 600; i++) {
    await w(100);
    if (await ev("typeof window.__seguir === 'function'")) {         // la página pide una captura
      const nombre = await ev("window.__r.capturas[window.__r.capturas.length - 1]");
      const img = await cdp("Page.captureScreenshot", { format: "webp", quality: 82 });
      writeFileSync(join(SALIDA, `${pagina.split(".")[0]}-${++n}-${nombre}.webp`), Buffer.from(img.result.data, "base64"));
      await ev("(() => { const f = window.__seguir; window.__seguir = null; f(); })()");
    }
    if (await ev("window.__listo === true")) break;
  }
  const r = await ev("window.__r");
  for (const c of r?.casos || []) caso(`${pagina.split("?")[0]} · ${c.nombre}`, c.ok, c.detalle);
  if (pagina === "tiempo.html") await fantasma();
  caso(`${pagina.split("?")[0]} · sin errores en la consola`, consola.length === 0, consola.join(" | ").slice(0, 300));
}
// clic fantasma con toques reales: el «click» que manda el navegador tras levantar el dedo lo genera Chrome, no la página
async function fantasma() {
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
  const toque = async () => {
    const b = await ev("(() => { const r = __fantasma.abrir(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()");
    await cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: b.x, y: b.y }] }); await w(60);
    await cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await w(700);
  };
  await ev("__fantasma.arreglo = false; __fantasma.debajo = 0; __fantasma.cerrar(); true"); await toque();
  const sin = await ev("({ debajo: __fantasma.debajo, abierta: __fantasma.abierta })");
  caso("tiempo.html · sin el arreglo, el toque que abre la vista también pulsa el botón de abajo (la prueba reproduce el clic fantasma)", sin.abierta >= 1 && sin.debajo === 1, JSON.stringify(sin));
  await ev("__fantasma.arreglo = true; __fantasma.debajo = 0; __fantasma.cerrar(); true"); await toque();
  const con = await ev("({ debajo: __fantasma.debajo, abierta: __fantasma.abierta })");
  caso("tiempo.html · con abrioPorToque, el clic fantasma no pulsa el botón de abajo", con.abierta >= 2 && con.debajo === 0, JSON.stringify(con));
  await w(400);
  await cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 380, y: 90 }] }); await w(60);
  await cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await w(400);
  const luego = await ev("__fantasma.debajo");
  caso("tiempo.html · pasado el instante, tocar el botón de la vista sí funciona", luego === 1, luego);
  await ev("__fantasma.debajo = 0; __fantasma.cerrar(); document.getElementById('abrir').focus(); true"); await w(900);
  for (const t of ["keyDown", "keyUp"]) await cdp("Input.dispatchKeyEvent", { type: t, key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, ...(t === "keyDown" ? { text: "\r" } : {}) });   // con text: Chrome manda el clic del botón como un Enter real
  await w(50);
  for (const t of ["keyDown", "keyUp"]) await cdp("Input.dispatchKeyEvent", { type: t, key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, ...(t === "keyDown" ? { text: "\r" } : {}) });   // con text: Chrome manda el clic del botón como un Enter real
  await w(200);
  const tec = await ev("__fantasma.debajo");
  caso("tiempo.html · abierta con el teclado no se traga nada: el siguiente Enter pulsa el botón", tec === 1, tec);
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: false });
}
ws.close(); ch.kill(); srv.close();
const mal = res.filter((x) => !x.ok).length;
console.log(`\n${res.length - mal} ok, ${mal} fallas · capturas en ${SALIDA}`);
process.exit(mal ? 1 : 0);
