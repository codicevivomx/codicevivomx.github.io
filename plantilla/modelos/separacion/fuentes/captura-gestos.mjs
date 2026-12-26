// captura-gestos.mjs — Uso real de los GESTOS de la separación (kit/gestos.js), sin Guíame, con dedos de verdad (CDP,
// multitoque) en un cel de 360 × 800 con DPR 3. De cada gesto: una captura y un video corto (para que Gato lo vea).
//     node plantilla/modelos/separacion/fuentes/captura-gestos.mjs [carpeta de salida]
//     (por defecto docs/carriles/C-capturas/gestos; los .mp4 no se suben: *.mp4 está en .gitignore)
// env: PUERTO (8025) · SOLO=cuchara,piseta,probeta,vasoA,vasoB,cerillo,llave,collarin,pinzas,alternativos · VIDEO=0 (sin video)
// Revisa, de cada gesto: que el dedo quieto ya no hace nada, que lo lento y lo rápido dan resultados distintos
// (el flujo depende del ángulo; de golpe se derrama; raspar lento no prende; poca presión resbala), los topes del giro,
// el modo fino con su lupa, la vibración, y que los «Controles alternativos» siguen funcionando.
import "../../kit-instrumentos/fuentes/armado-al-dia.mjs";
import { spawn, spawnSync } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFile, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { crearDedos } from "./dedos-separacion.mjs";
import { abrirChrome } from "../../kit-instrumentos/fuentes/chrome-temporal.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url));
const SITIO = join(AQUI, "..", "..", "..", "interactivos");
const PUERTO = +(process.env.PUERTO || 8025);
const SALIDA = process.argv[2] || join(AQUI, "..", "..", "..", "..", "docs", "carriles", "C-capturas", "gestos");
const SOLO = (process.env.SOLO || "").split(",").filter(Boolean), va = (g) => !SOLO.length || SOLO.includes(g);
const VIDEO = process.env.VIDEO !== "0";
const [AN, AL] = [360, 800];
mkdirSync(SALIDA, { recursive: true });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".glb": "model/gltf-binary", ".webp": "image/webp", ".json": "application/json", ".woff2": "font/woff2", ".ogg": "audio/ogg", ".mp3": "audio/mpeg" };
const srv = createServer((q, r) => {
  const u = decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"), f = join(...(u.startsWith("/contenido/") ? [SITIO, "..", ".."] : /^\/(interfaz|pagina)\//.test(u) ? [SITIO, ".."] : [SITIO]), u);   // los textos de «¿Por qué?» viven en contenido/
  readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TIPOS[extname(f)] || "application/octet-stream" }); r.end(d); });
}).listen(PUERTO);
setTimeout(() => { console.log("tiempo agotado"); process.exit(1); }, 1500000);

const ch = abrirChrome(["--headless=new", `--remote-debugging-port=${PUERTO + 1336}`,
  "--hide-scrollbars", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "about:blank"]);
const w = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 240 && !ws; i++) {   // hasta 60 s: en GitHub Chrome a veces tarda más de 10 s en abrir
  try { const l = await (await fetch(`http://127.0.0.1:${PUERTO + 1336}/json`)).json(); const p = l.find((x) => x.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {}
  await w(250);
}
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map(); const consola = [];
let cuadros = null;                                   // grabación en curso: [{ t, datos }]
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === "Page.screencastFrame") { cuadros?.push({ t: m.params.metadata.timestamp, datos: m.params.data }); ws.send(JSON.stringify({ id: ++id, method: "Page.screencastFrameAck", params: { sessionId: m.params.sessionId } })); }
  if (m.method === "Runtime.exceptionThrown") consola.push("ERROR " + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  if (m.method === "Runtime.consoleAPICalled" && m.params.type !== "log") consola.push(m.params.type + ": " + m.params.args.map((a) => a.value ?? a.description).join(" "));
});
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evalua = async (expr) => {
  const r = (await cdp("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result;
  if (r.exceptionDetails) throw new Error(expr.slice(0, 80) + " → " + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
  return r.result.value;
};
await cdp("Runtime.enable"); await cdp("Page.enable");
await cdp("Page.addScriptToEvaluateOnNewDocument", { source: "try { localStorage.clear(); } catch {}" });
await cdp("Emulation.setDeviceMetricsOverride", { width: AN, height: AL, deviceScaleFactor: 3, mobile: true });
await cdp("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
await cdp("Page.navigate", { url: `http://localhost:${PUERTO}/separacion/index.html?captura=1${process.env.CALIDAD ? `&calidad=${process.env.CALIDAD}` : ""}` });
for (let i = 0; i < 80; i++) { if (await evalua("!!window.__separacion && __separacion.listo()").catch(() => false)) break; await w(400); }
await w(1500);

const S = (expr) => evalua(`JSON.stringify(__separacion.${expr})`).then((t) => (t === undefined ? undefined : JSON.parse(t)));
const E = (campo) => S(`E.${campo}`);
const ST = () => S("estado()");
const P = (que) => S(`pantalla("${que}")`);
const PC = (c) => S(`pantallaControl("${c}")`);
// 24 dic: los contenidos son de la mesa de Ollin. Aquí se pone lo que un paso anterior habría dejado; con «caliente», también el recipiente a esa temperatura
const PON = (k, { agua = 0, sal = 0, arena = 0, caliente = null } = {}) => evalua(`(() => { const { OL } = __separacion.mesa(), id = { A: "vasoA", P: "papel", B: "vasoB", C: "capsula" }["${k}"], t = ${caliente};
  OL.poner(id, { agua_g: ${agua}, disuelto_g: { sal: ${agua ? sal : 0} }, solido_g: { arena: ${arena}, sal: ${agua ? 0 : sal} }, ...(t === null ? {} : { temperatura_C: t }) });
  if (t !== null) { OL.fuente(id, { potencia_W: (t - OL.ver(id).temperatura_C) * 51 * 0.84 / (OL.dtMs / 1000) }); OL.darPasos(1); OL.fuente(id, { potencia_W: 0 }); }
  OL.darPasos(1); return true; })()`);
const VACIAR = (k) => evalua(`(__separacion.mesa().tirar("${k}"), true)`);
const errores = async (e) => (await S("sesion()")).errores[e] || 0;
const aviso = () => evalua("document.getElementById('aviso').hidden ? '' : document.getElementById('aviso-texto').textContent");
const vib = () => S("vibraciones()");
async function hastaQue(f, ms = 8000) { for (let t = 0; t < ms; t += 80) { if (await f()) return true; await w(80); } return false; }
// quieta 750 ms y con cuadros nuevos: «Ver todo» se reacomoda a los 600 ms y, con la PC lenta, un cuadro tarda más de 150
async function camaraQuieta() {
  let a = "", n = 0; const c0 = await S("cuadros()");
  for (let t = 0; t < 60 && !(n >= 5 && (await S("cuadros()")) > c0 + 1); t++) { await w(150); const b = JSON.stringify(await S("cam()")); n = b === a && !(await S("viajando()")) ? n + 1 : 0; a = b; }
}
const vista = async (n) => { await evalua(`__separacion.irA("${n}", true)`); await camaraQuieta(); };
const reinicia = async (o = {}) => { await evalua(`(__separacion.empezarDe(${JSON.stringify(o)}), __separacion.cambio(), document.getElementById('aviso-cerrar')?.click(), true)`); await w(300); };
const res = [];
const anota = (prueba, ok, extra = {}) => { res.push({ prueba, ok: !!ok, ...extra }); console.log(ok ? "ok " : "FALLA", prueba, Object.keys(extra).length ? JSON.stringify(extra) : ""); };
const D = crearDedos({ cdp, S, PC, P, w });

async function foto(nombre) {
  const r = await cdp("Page.captureScreenshot", { format: "jpeg", quality: 72, clip: { x: 0, y: 0, width: AN, height: AL, scale: 1 / 1.5 } });   // 720 × 1600
  writeFileSync(join(SALIDA, `${nombre}.jpg`), Buffer.from(r.result.data, "base64")); console.log("captura", `${nombre}.jpg`);
}
// video corto de un gesto: los cuadros de la pantalla mientras corre `f`, con su tiempo real
const FFMPEG = process.env.FFMPEG || "ffmpeg";
async function grabar(nombre, f) {
  if (!VIDEO) return f();
  cuadros = [];
  await cdp("Page.startScreencast", { format: "jpeg", quality: 70, maxWidth: AN * 2, maxHeight: AL * 2, everyNthFrame: 1 });
  let r; try { r = await f(); } finally {
    await w(500); await cdp("Page.stopScreencast");
    const fs = cuadros; cuadros = null;
    if (fs.length > 2) {
      const dir = mkdtempSync(join(tmpdir(), "gesto-")); let lista = "";
      fs.forEach((c, i) => { const a = join(dir, `c${String(i).padStart(4, "0")}.jpg`); writeFileSync(a, Buffer.from(c.datos, "base64")); lista += `file '${a.replace(/\\/g, "/")}'\nduration ${Math.min(0.6, Math.max(0.02, (fs[i + 1]?.t ?? c.t + 0.4) - c.t)).toFixed(3)}\n`; });
      writeFileSync(join(dir, "lista.txt"), lista);
      const sal = join(SALIDA, `${nombre}.mp4`);
      const q = spawnSync(FFMPEG, ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", join(dir, "lista.txt"), "-vf", "fps=24,scale=540:-2,format=yuv420p", "-c:v", "libx264", "-crf", "26", "-movflags", "+faststart", sal]);
      console.log(q.status === 0 ? `video ${nombre}.mp4 (${fs.length} cuadros)` : `sin video ${nombre}: ${String(q.stderr || q.error).slice(0, 200)}`);
      rmSync(dir, { recursive: true, force: true });
    }
  }
  return r;
}

const FILTRO = { mezcla_lista: true, dobleces: 3, papel_en_embudo: true, papel_filtro: "embudo", papel_mojado: true, altura_anillo: 0.185, agitador: "guia" };

// ---------------------------------------------------------------- inclinar · la cuchara (sal al papel del platillo)
if (va("cuchara")) {
  await reinicia({ jinete_10: 10 }); await vista("frascos");
  await D.sostener("frasco_sal", 1800);
  anota("cuchara · el dedo quieto sobre el frasco ya no echa nada (adiós al dedo sostenido)", (await E("papel_g")) === 0 && (await E("cuchara")) === "en_frasco", { g: await E("papel_g"), aviso: await aviso() });
  await grabar("gesto-1-cuchara", async () => {
    const v0 = await vib();
    let pos = await D.llevar("cuchara", "frasco_sal");
    anota("cuchara · arrastrar del frasco al papel: la cuchara llega cargada y se asienta (vibra)", !!pos && (await E("cuchara")) === "sobre_papel" && (await E("cuchara_g")) === 4 && (await E("papel_g")) === 0 && (await vib()) > v0, { cuchara: await E("cuchara"), g: await E("cuchara_g") });
    if (!pos) { await D.sube(); return; }
    // el flujo depende del ángulo: poco inclinada cae poco; más inclinada, más
    pos = await D.inclinar("cuchara", pos, 0.45); const a0 = await E("papel_g"); await w(700); const a1 = await E("papel_g");
    pos = await D.inclinar("cuchara", pos, 0.95); const b0 = await E("papel_g"); await w(700); const b1 = await E("papel_g");
    await foto("gesto-1-cuchara");
    pos = await D.enderezar("cuchara", pos); await w(200);
    const c0 = await E("papel_g"); await w(500); const c1 = await E("papel_g");
    anota("cuchara · inclinada cae sal según el ángulo (poco < mucho) y al enderezar deja de caer", a1 - a0 > 0.03 && b1 - b0 > 2 * (a1 - a0) && c1 === c0 && !(await E("echando")), { poco: +(a1 - a0).toFixed(2), mucho: +(b1 - b0).toFixed(2), derecha: +(c1 - c0).toFixed(2) });
    await D.sube(600);
    anota("cuchara · al soltarla regresa al frasco", await hastaQue(async () => (await E("cuchara")) === "en_frasco", 3000));
    // de golpe: se vacía toda
    pos = await D.llevar("cuchara", "frasco_sal"); const g0 = await E("papel_g");
    if (pos) { await D.golpe("cuchara", pos, 100); await w(300); }
    anota("cuchara · inclinarla de golpe la vacía toda de una vez (4 g: 3.4 al papel, el 15 % se tira)", Math.abs((await E("papel_g")) - g0 - 3.4) < 0.05 && (await E("cuchara_g")) === 0, { antes: +g0.toFixed(2), despues: +(await E("papel_g")).toFixed(2) });
    await D.sube(600);
    // con cuidado hasta 10 g: la última cucharada apenas inclinada, y enderezar cuando el fiel sube a la raya
    for (let k = 0; k < 6 && (await E("papel_g")) < 9.9; k++) {
      pos = await D.llevar("cuchara", "frasco_sal"); if (!pos) break;
      const falta = 10 - (await E("papel_g"));
      await D.dosificar("cuchara", pos, { u: falta > 3 ? 0.9 : 0.4, hasta: async () => (await E("papel_g")) >= 9.94 || (await E("cuchara_g")) === 0, max: 15000, cada: 25 });
      await D.sube(600);
    }
  });
  const g = await E("papel_g");
  anota("cuchara · con cuidado se llega a 10 g (entre 9.9 y 10.1) y el fiel queda en la raya", g >= 9.9 && g <= 10.1 && await hastaQue(async () => { const s = await ST(); return s.en_cero && s.fiel_quieto; }, 6000), { g: +g.toFixed(2) });
  await foto("gesto-1-cuchara-10g");
}

// ---------------------------------------------------------------- apretar · la piseta, con modo fino y lupa en la probeta
if (va("piseta")) {
  await reinicia({}); await vista("probeta");
  await D.sostener("piseta", 1800);
  anota("piseta · el dedo quieto ya no llena la probeta", (await E("agua_probeta")) === 0, { aviso: await aviso() });
  await evalua("document.getElementById('aviso-cerrar')?.click()");
  await grabar("gesto-2-piseta-fino", async () => {
    let pos = await D.llevar("piseta", "piseta");
    anota("piseta · arrastrarla a la probeta: la punta queda sobre la boca", !!pos && (await E("piseta")) === "en_probeta", { piseta: await E("piseta") });
    if (!pos) { await D.sube(); return; }
    pos = await D.inclinar("piseta", pos, 0.35); const a0 = await E("agua_probeta"); await w(600); const a1 = await E("agua_probeta");
    pos = await D.inclinar("piseta", pos, 0.95); const b0 = await E("agua_probeta"); await w(600); const b1 = await E("agua_probeta");
    anota("piseta · sale más agua mientras más se aprieta", a1 - a0 > 0.2 && b1 - b0 > 1.8 * (a1 - a0), { poco: +(a1 - a0).toFixed(2), mucho: +(b1 - b0).toFixed(2) });
    await hastaQue(async () => (await E("agua_probeta")) >= 46.6, 15000);        // ya dentro de la zona lenta (a menos de 3.6 mL de la marca)
    const f = await S("fino()"), v0 = await E("agua_probeta"); await w(600); const v1 = await E("agua_probeta");
    const m = await P("marca50");
    anota("probeta · modo fino: cerca de 50 mL sale la lupa sobre la escala, dentro de la pantalla y sin tapar la marca", f.visible && f.cerca && f.caja.x >= 0 && f.caja.x + f.caja.width <= AN && !(m.x >= f.caja.x && m.x <= f.caja.x + f.caja.width && m.y >= f.caja.y && m.y <= f.caja.y + f.caja.height), { f, m });
    anota("probeta · modo fino: con el mismo apretón el agua sube mucho más lento", f.factor < 0.5 && (v1 - v0) < 0.5 * (b1 - b0), { factor: f.factor, lento: +(v1 - v0).toFixed(2), antes: +(b1 - b0).toFixed(2) });
    await foto("gesto-2-piseta-lupa");
    await hastaQue(async () => (await E("agua_probeta")) >= 49.85, 20000);
    pos = await D.enderezar("piseta", pos);
    await w(300); await foto("gesto-2-piseta-50");
    await D.sube(400);
  });
  const a = await E("agua_probeta");
  anota("probeta · se llega a 50 mL (entre 49.5 y 50.5) apretando apenas al final", a >= 49.5 && a <= 50.5, { mL: +a.toFixed(2) });
  // de golpe: sale un chorro de más
  await reinicia({ agua_probeta: 30 }); await vista("probeta");
  { const pos = await D.llevar("piseta", "piseta"); if (pos) await D.golpe("piseta", pos, 100); await w(60); await D.sube(); }
  anota("piseta · apretarla de golpe echa un chorro de más (6 mL) y avisa", (await E("agua_probeta")) > 35.5 && (await E("agua_probeta")) < 39 && /de golpe/.test(await aviso()), { mL: await E("agua_probeta"), aviso: await aviso() });
}

// ---------------------------------------------------------------- inclinar · la probeta al vaso de la mezcla
if (va("probeta")) {
  await reinicia({ agua_probeta: 50, sal_inicial_g: 10, arena_inicial_g: 10, sal_suelta_g: 10 }); await vista("agua_vaso");
  const p = await PC("probeta"); await D.baja(0, p.x, p.y); await w(60); await D.sube();
  anota("probeta · un toque ya no la vacía: dice cómo (arrastrar e inclinar)", (await E("agua_probeta")) === 50 && /inclin/.test(await aviso()), { aviso: await aviso() });
  await grabar("gesto-3-probeta", async () => {
    let pos = await D.llevar("probeta", "probeta");
    anota("probeta · arrastrarla hasta el vaso de la mezcla", !!pos && (await E("probeta")) === "en_vaso", { probeta: await E("probeta") });
    if (!pos) { await D.sube(); return; }
    pos = await D.inclinar("probeta", pos, 0.25); await w(400);
    const sinSalir = (await E("agua_probeta")) === 50;
    pos = await D.inclinar("probeta", pos, 0.7); await w(500); await foto("gesto-3-probeta");
    await hastaQue(async () => (await E("agua_probeta")) < 0.5, 15000);
    pos = await D.enderezar("probeta", pos); await D.sube(500);
    anota("probeta · poco inclinada no sale; más inclinada el agua pasa al vaso (50 mL)", sinSalir && (await E("agua_probeta")) < 0.5 && Math.abs((await ST()).mezcla_mL - 50) < 1, { sinSalir, vaso: (await ST()).mezcla_mL });
  });
  anota("probeta · al soltarla regresa sola a su lugar", await hastaQue(async () => (await E("probeta")) === "en_mesa", 5000));
  await reinicia({ agua_probeta: 50 }); await vista("agua_vaso");
  { const pos = await D.llevar("probeta", "probeta"); if (pos) await D.golpe("probeta", pos, 115); await w(400); await D.sube(); }
  anota("probeta · de golpe salpica: al vaso llega menos (se pierden 4 mL) y avisa", Math.abs((await ST()).mezcla_mL - 46) < 1 && /salpic/.test(await aviso()), { vaso: (await ST()).mezcla_mL, aviso: await aviso() });
}

// ---------------------------------------------------------------- inclinar · el vaso de la mezcla contra el agitador
if (va("vasoA")) {
  await reinicia(FILTRO); await vista("verter");
  await D.sostener("vaso_mezcla", 2000);
  anota("vaso · el dedo quieto ya no lo inclina", Math.abs((await ST()).mezcla_mL - 60) < 12 && (await ST()).papel_mL < 3 && (await S("manos().A.k")) === 0, { mezcla: (await ST()).mezcla_mL });
  const m0 = (await ST()).mezcla_mL, igual = (v) => Math.abs(v - m0) < 0.05;      // el agua también se evapora un poquito
  const cuenta = async () => ({ mano: await S("manos().A"), agua: (await S("liquidos()")).A });
  await grabar("gesto-4-vaso-mezcla", async () => {
    let pos = await D.llevar("A", "vaso_mezcla");
    anota("vaso · arrastrarlo al embudo: el pico queda en el agitador de guía", !!pos && (await S("manos().A.k")) === 1 && igual((await ST()).mezcla_mL), await cuenta());
    if (!pos) { await D.sube(); return; }
    pos = await D.inclinar("A", pos, 0.28); await w(500);
    const nada = igual((await ST()).mezcla_mL), c28 = await cuenta();
    // inclinación chica: sale poco y se detiene sola; más inclinación: sale más
    pos = await D.inclinar("A", pos, 0.42);
    { let a = -1; await hastaQue(async () => { const b = (await ST()).mezcla_mL, q = Math.abs(b - a) < 0.05; a = b; if (!q) await w(900); return q; }, 20000); }   // hasta que deje de salir (1.2 s fijos no alcanzaban con la PC lenta)
    const s1 = m0 - (await ST()).mezcla_mL;
    await w(800); const s1b = m0 - (await ST()).mezcla_mL, c42 = await cuenta();
    pos = await D.inclinar("A", pos, 0.6); await w(1200); const s2 = m0 - (await ST()).mezcla_mL;
    await foto("gesto-4-vaso-mezcla");
    pos = await D.enderezar("A", pos); await D.sube(300);
    anota("vaso · antes del borde no sale; el flujo depende del ángulo (a más inclinación sale más, y quieto deja de salir)", nada && s1 > 0.5 && s1b - s1 < 0.1 && Math.abs(c42.agua.v - c42.agua.cap) < 1.5 && s2 > s1 + 2, { nada, a42: +s1.toFixed(1), quieto: +(s1b - s1).toFixed(1), a60: +s2.toFixed(1), c28, c42 });
    anota("vaso · con cuidado no rebasa el papel ni salpica", (await errores("rebasar_el_papel")) === 0 && (await errores("salpicar")) === 0, { nivel: (await ST()).papel_nivel_mL });
  });
  // de golpe: se derrama de más (rebasa el papel)
  await reinicia(FILTRO); await vista("verter"); const r0 = await errores("rebasar_el_papel");
  await grabar("gesto-4-vaso-de-golpe", async () => {
    const pos = await D.llevar("A", "vaso_mezcla"); if (pos) await D.golpe("A", pos, 125);
    await hastaQue(async () => (await errores("rebasar_el_papel")) > r0, 6000); await foto("gesto-4-vaso-de-golpe"); await D.sube();
  });
  anota("vaso · inclinarlo de golpe derrama de más: rebasa el papel, el filtrado sale turbio y se cuenta", (await errores("rebasar_el_papel")) > r0 && await hastaQue(() => E("filtrado_turbio"), 4000), { aviso: await aviso() });
}

// ---------------------------------------------------------------- inclinar · el filtrado a la cápsula
if (va("vasoB")) {
  await reinicia({ ...FILTRO, tela: "tripie", capsula: "tripie", filtrado_ok: true }); await VACIAR("A"); await PON("B", { agua: 46, sal: 9.5 }); await vista("evaporar");
  await grabar("gesto-5-filtrado-a-capsula", async () => {
    let pos = await D.llevar("B", "vaso_filtrado");
    anota("filtrado · arrastrar el vaso hasta la cápsula", !!pos && (await S("manos().B.k")) === 1);
    if (!pos) { await D.sube(); return; }
    for (let k = 0; k < 8 && (await ST()).filtrado_mL >= 1; k++) pos = (await D.dosificar("B", pos, { u: Math.min(1, 0.5 + 0.08 * k), hasta: async () => (await ST()).filtrado_mL < 1 || (await S("liquidos().B")).v <= (await S("liquidos().B")).cap + 0.05, max: 9000 })).pos;
    await foto("gesto-5-filtrado-a-capsula"); await D.sube();
  });
  const s = await ST();
  anota("filtrado · inclinando pasa todo a la cápsula por el pico, sin pasar de dos tercios", s.filtrado_mL < 1 && s.capsula_mL > 40 && s.capsula_mL < 53.4, { filtrado: s.filtrado_mL, capsula: s.capsula_mL });
}

// ---------------------------------------------------------------- raspar · el cerillo
if (va("cerillo")) {
  await reinicia({ tela: "tripie", capsula: "tripie" }); await vista("mechero");
  await grabar("gesto-6-raspar-cerillo", async () => {
    { const p = await PC("cerillo"); await D.baja(0, p.x, p.y); await w(60); await D.sube(); }
    anota("cerillo · un toque ya no lo prende: pide sacarlo de la caja", (await E("cerillo")) === "guardado" && /Saca/.test(await aviso()), { aviso: await aviso() });
    // la caja baja a la mesa sola: hasta que esté quieta, con cuadros nuevos (con la PC lenta el dedo caía donde ya no estaba)
    { let a = null, c = await S("cuadros()"); await hastaQue(async () => { const n = await S("cuadros()"); if (n < c + 3) return false; const b = JSON.stringify(await PC("cerillo")), q = b === a; a = b; c = n; return q; }, 20000); }
    await D.raspar("cerillo", { px: 70, ms: 1100, pasos: 22 });
    anota("cerillo · raspar lento no funciona (y avisa)", (await E("cerillo")) === "guardado" && /despacio/.test(await aviso()), { aviso: await aviso(), r: await S("raspar()") });
    await w(600);
    const v0 = await vib();
    await D.raspar("cerillo", { px: 70, ms: 70, pasos: 5 });
    anota("cerillo · un jalón rápido lo prende (y vibra)", (await E("cerillo")) !== "guardado" && (await vib()) > v0, { cerillo: await E("cerillo"), r: await S("raspar()") });
    await w(700); await foto("gesto-6-raspar-cerillo");
  });
}

// ---------------------------------------------------------------- giro circular · la llave del gas (con topes)
async function girarLlave(grados, n = 14) {
  const p = await P("llave_punta");
  await D.baja(0, p.x, p.y); await w(40);
  let q = p;
  for (let k = 1; k <= n; k++) { q = await P(`llave_punta:${p.grados + grados * k / n}`); await D.mueve(0, q.x, q.y); await w(30); }
  await D.sube(450);
}
if (va("llave")) {
  await reinicia({ tela: "tripie", capsula: "tripie" }); await vista("llave");
  { const p = await PC("gas"); await D.baja(0, p.x, p.y); await w(60); await D.sube(); }
  anota("llave · un toque ya no la abre: pide girarla", (await E("llave")) === 0 && /Gira/.test(await aviso()), { aviso: await aviso() });
  await grabar("gesto-7-llave-del-gas", async () => {
    await girarLlave(45); const medio = await E("llave");
    const v0 = await vib();
    await girarLlave(100); const tope = await E("llave"), g = await S("giros()");
    await foto("gesto-7-llave-del-gas");
    anota("llave · gira con el dedo en círculo (≈ 45° de dedo = 45° de llave)", medio > 30 && medio < 60, { medio });
    anota("llave · tope al abrir: no pasa de 90° aunque el dedo siga, y se siente (vibra)", tope === 90 && g.gas.tope === "max" && (await vib()) > v0, { tope, g });
    await girarLlave(-140);
    anota("llave · de regreso responde enseguida y tiene tope al cerrar (0°)", (await E("llave")) === 0, { llave: await E("llave") });
    await evalua("document.getElementById('aviso-cerrar')?.click()");
  });
}

// ---------------------------------------------------------------- giro circular · el collarín (aire)
if (va("collarin")) {
  await reinicia({ llave: 90, collarin: 0, encendido: true, tela: "tripie", capsula: "tripie" }); await vista("collarin");
  await grabar("gesto-8-collarin", async () => {
    await D.girarAlrededor("aire", "collarin", 50); const c1 = await E("collarin");
    await foto("gesto-8-collarin");
    anota("collarín · girar el dedo alrededor del tubo lo abre (50° de dedo = 50°) y la flama pasa a azul", c1 > 35 && c1 < 65 && (await E("tipo_de_flama")) === "azul", { collarin: c1, flama: await E("tipo_de_flama") });
    await D.girarAlrededor("aire", "collarin", 90);
    anota("collarín · tope al abrir del todo (90°)", (await E("collarin")) === 90 && (await S("giros()")).aire.tope === "max", { collarin: await E("collarin") });
    await D.girarAlrededor("aire", "collarin", -200);
    anota("collarín · girando al revés cierra hasta su tope (0°)", (await E("collarin")) === 0, { collarin: await E("collarin") });
  });
}

// ---------------------------------------------------------------- pellizcar · las pinzas y la cápsula
if (va("pinzas")) {
  // cuántos toques llegan a la página: separa «Chrome no los entregó» de «la pieza no los tomó»
  await evalua(`(window.__toques = {}, ["touchstart", "touchend", "touchcancel", "pointerdown", "pointerup", "pointercancel"].forEach((n) => addEventListener(n, (e) => { const k = n + (e.isTrusted ? "" : "*"); __toques[k] = (__toques[k] || 0) + 1; }, true)), true)`);
  // los avisos se guardan al salir: con la PC lenta ya se cerraron cuando la prueba los lee
  await evalua(`(window.__avisos = [], new MutationObserver(() => { const a = document.getElementById("aviso"), t = document.getElementById("aviso-texto").textContent; if (!a.hidden && __avisos.at(-1) !== t) __avisos.push(t); }).observe(document.getElementById("aviso"), { attributes: true, childList: true, subtree: true, characterData: true }), true)`);
  const avisos = async () => (await evalua("window.__avisos.splice(0)")).join(" | ");
  const toques = async () => ({ ...(await evalua("(() => { const t = window.__toques; window.__toques = {}; return t; })()")), gesto: await S("gesto()") });
  await reinicia({ tela: "tripie", capsula: "tripie" }); await PON("C", { caliente: 90, sal: 9.4 }); await vista("pinzas");
  await grabar("gesto-9-pinzas-acercar", async () => { const a = await PC("pinzas"), b = await P("borde"); await D.baja(0, a.x, a.y); await w(50); await D.linea(0, a, b, 30, 50); await w(200); await D.sube(600); });
  anota("pinzas · arrastrarlas a la cápsula las deja abiertas en el borde (todavía no la sujetan)", (await E("pinzas")) === "junto", { pinzas: await E("pinzas"), gesto: await S("ultimoGesto()") });
  { const m = await S("pinzasMide()"); anota("pinzas · junto: la punta llega al borde de la cápsula y están abiertas", m.mm < 8 && m.abre > 0.1 && m.a[0] !== null && m.b[0] !== null, m); }
  await foto("gesto-9-pinzas-junto"); await vista("llevar");
  { const c = await P("centro_capsula"); await D.baja(0, c.x - 20, c.y); await w(1200); await D.sube(); }
  anota("pinzas · un solo dedo no aprieta (y la cápsula caliente no se rompe: dice cómo)", (await E("pinzas")) === "junto" && (await E("capsula")) === "tripie" && /dos dedos/.test(await aviso()), { aviso: await aviso() });
  await evalua("document.getElementById('aviso-cerrar')?.click()");
  await grabar("gesto-9-pinzas-pellizco", async () => {
    const c = await P("centro_capsula"), v0 = await vib();
    let ag = await D.pellizcar(c, { d0: 100, d1: 50 });
    const pz = await S("pellizco()");
    anota("pinzas · cerrar dos dedos sobre la cápsula la toma firme (clic: vibra)", (await E("pinzas")) === "en_capsula" && pz.agarre === "firme" && !(await E("agarre_flojo")) && (await vib()) > v0, { pz });
    { const m = await S("pinzasMide()"); const [den, fue] = m.a[0] < m.b[0] ? [m.a, m.b] : [m.b, m.a];
      anota("pinzas · apretadas: una punta por dentro y otra por fuera, pegadas a la pared sin atravesarla", m.abre < 0.1 && den[1] <= 37.7 && den[1] > 34 && fue[0] >= 39.8 && fue[0] < 43, m); }
    await foto("gesto-9-pinzas-apretadas");
    const z = await P("azulejo");
    ag = await D.llevarPellizco(ag, z, { pasos: 18 });
    anota("pinzas · con los dedos cerrados la cápsula viaja con ellos", (await E("capsula")) === "pinzas", { capsula: await E("capsula") });
    await foto("gesto-9-pinzas-llevando");
    await D.abrir(ag, 120);
  });
  anota("pinzas · abrir los dedos sobre el azulejo la suelta ahí, entera", (await E("capsula")) === "azulejo" && (await E("pinzas")) === "mesa" && (await errores("agarre_flojo")) === 0 && (await errores("con_la_mano")) === 0, { capsula: await E("capsula"), pinzas: await E("pinzas") });
  await foto("gesto-9-pinzas-azulejo");
  console.log("toques hasta aquí", JSON.stringify(await toques()));
  // caza de bugs (16 dic): tomada del platillo con las pinzas deja de pesar; soltada en un lugar no válido regresa al platillo (no al tripié)
  { await reinicia({ tela: "tripie", capsula: "platillo", en_platillo: "la_capsula", pinzas: "junto" }); await vista("completa");
    const c = await P("centro_capsula"); let ag = await D.pellizcar(c, { d0: 100, d1: 50 });
    ag = await D.llevarPellizco(ag, { x: c.x + 30, y: c.y - 90 }, { pasos: 12 });
    const enMano = { capsula: await E("capsula"), platillo: await E("en_platillo") };
    await D.abrir(ag, 120); await w(300);
    const alSoltar = { capsula: await E("capsula"), platillo: await E("en_platillo") };
    anota("pinzas · tomada del platillo deja de pesar, y soltada en el aire regresa al platillo (no al tripié)", enMano.capsula === "pinzas" && enMano.platillo === "nada" && alSoltar.capsula !== "tripie" && (alSoltar.capsula === "platillo") === (alSoltar.platillo === "la_capsula"), { enMano, alSoltar, toques: await toques() });
    await evalua("document.getElementById('aviso-cerrar')?.click()"); }
  // poca presión: agarre flojo, y al llevarla se resbala
  await reinicia({ tela: "tripie", capsula: "tripie", pinzas: "junto" }); await vista("llevar");
  let dijo = "";
  await avisos();
  await grabar("gesto-9-pinzas-flojas", async () => {
    const c = await P("centro_capsula");
    let ag = await D.pellizcar(c, { d0: 100, d1: 80 });
    const pz = await S("pellizco()"); dijo = await avisos();
    anota("pinzas · con poca presión el agarre queda flojo (y avisa)", pz.agarre === "flojo" && (await E("agarre_flojo")) && /flojo/i.test(dijo), { pz, aviso: dijo, toques: await toques() });
    ag = await D.llevarPellizco(ag, await P("azulejo"), { pasos: 18 });
    await w(300); dijo = await avisos(); await foto("gesto-9-pinzas-flojas"); await D.sube();
  });
  anota("pinzas · flojas, al llevarla la cápsula se resbala, se rompe y se cuenta", (await E("capsula")) === "rota" && (await errores("agarre_flojo")) === 1 && /resbaló/.test(dijo), { capsula: await E("capsula"), aviso: dijo, errores: (await S("sesion()")).errores });
}

// ---------------------------------------------------------------- los «Controles alternativos» siguen funcionando
if (va("alternativos")) {
  const clic = async (b, n = 1, ms = 80) => { for (let i = 0; i < n; i++) { await evalua(`document.getElementById("${b}").click()`); await w(ms); } await w(300); };
  await reinicia({ jinete_10: 10 }); await vista("completa");
  await evalua("document.getElementById('alternativos').open = true"); await w(200);
  for (let i = 0; i < 40 && (await E("papel_g")) < 9.9; i++) await clic("a-echar");
  anota("alternativos · «Echar una cucharada» pesa la sal", (await E("papel_g")) >= 9.9 && (await E("papel_g")) <= 10.1, { g: await E("papel_g") });
  await clic("a-papel");
  for (let i = 0; i < 20 && (await E("agua_probeta")) < 49.5; i++) await clic("a-piseta");
  await clic("a-probeta");
  anota("alternativos · «Piseta» y «Probeta al vaso» miden y vacían el agua (la probeta va, se inclina y regresa sola)", await hastaQue(async () => (await ST()).mezcla_mL > 49 && (await E("agua_probeta")) === 0 && (await E("probeta")) === "en_mesa", 12000), { vaso: (await ST()).mezcla_mL, probeta: await E("agua_probeta") });
  await reinicia(FILTRO); const m0 = (await ST()).mezcla_mL;
  await clic("a-verter");
  const ok = await hastaQue(async () => !(await S("manos()")).auto && (await S("manos().A.k")) === 0, 15000), dif = m0 - (await ST()).mezcla_mL;
  anota("alternativos · «Verter 10 mL» lleva el vaso, vierte unos 10 mL y lo regresa", ok && dif > 8 && dif < 14, { vertio: +dif.toFixed(1) });
  await reinicia({ tela: "tripie", capsula: "tripie" });
  await clic("a-cerillo"); await w(900); await clic("a-cerillo"); await clic("a-gas"); await w(900);
  anota("alternativos · cerillo y gas encienden el mechero", (await E("encendido")) === true, { llave: await E("llave"), cerillo: await E("cerillo") });
  await clic("a-pinzas"); await clic("a-capsula");
  anota("alternativos · «Tomar con las pinzas» y «Mover la cápsula» la llevan al azulejo", (await E("capsula")) === "azulejo" && (await E("pinzas")) === "mesa", { capsula: await E("capsula") });
  await evalua("document.getElementById('alternativos').open = false");
}

anota("sin errores en la consola", !consola.length && !(await evalua("(window.__errores || []).length")), { consola: consola.slice(0, 8), pagina: await evalua("JSON.stringify(window.__errores || [])") });
const malos = res.filter((r) => !r.ok);
writeFileSync(join(SALIDA, "resultado-gestos.json"), JSON.stringify({ fecha: new Date().toISOString(), pantalla: `${AN} × ${AL} @3`, ok: res.length - malos.length, fallas: malos.length, res }, null, 2));
console.log(`\n${res.length - malos.length} ok, ${malos.length} fallas`);
ch.kill(); srv.close(); process.exit(malos.length ? 1 : 0);
