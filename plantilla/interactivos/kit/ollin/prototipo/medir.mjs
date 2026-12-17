// Ollin · PROTOTIPO · medición. Uso (con el semáforo de pruebas tomado: lección 13):
//   node medir.mjs                 pruebas y costo en node
//   node medir.mjs --navegadores   además Chrome (CPU ×1 y ×6, por CDP) y Firefox, con la misma página medir.html
// Escribe resultados.json junto a este archivo. Chrome se abre solo con abrirChrome (lección 15).
import { createServer } from "node:http";
import { readFileSync, writeFileSync, mkdtempSync, rmSync, existsSync } from "node:fs";
import { spawn, execFileSync } from "node:child_process";
import { tmpdir, cpus } from "node:os";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { PerformanceObserver } from "node:perf_hooks";
import { todo, mundo } from "./pruebas.js";
import { mesaSeparacion, bitacoraSeparacion } from "./mesas.js";
import { veredicto } from "./criterio.js";

const AQUI = dirname(fileURLToPath(import.meta.url)), w = (ms) => new Promise((r) => setTimeout(r, ms));
const salida = { fecha: new Date().toISOString(), pc: cpus()[0].model.trim(), resultados: {} };

// --- node
{
  const r = todo(() => performance.now()); r.motor = "node " + process.version + " (V8 " + process.versions.v8 + ")";
  // paso por paso: cuántos pasos de más de 1 ms y cuántas recolecciones de memoria en 100 000 pasos
  let gc = 0; const obs = new PerformanceObserver((l) => { gc += l.getEntries().length; }); obs.observe({ entryTypes: ["gc"] });
  { const C = mundo(mesaSeparacion(), bitacoraSeparacion()); C.darPasos(20000); }
  await w(50); gc = 0;
  const M = mundo(mesaSeparacion(), bitacoraSeparacion()), us = new Float64Array(100000); let lentos = 0;
  for (let k = 0; k < us.length; k++) { const t0 = performance.now(); M.darPasos(1); const d = (performance.now() - t0) * 1000; us[k] = d; if (d > 1000) lentos++; }
  await w(50); obs.disconnect();
  const o = Array.from(us).sort((a, b) => a - b);
  r.paso_por_paso = { pasos: us.length, mediana_us: o[50000], p95_us: o[95000], p999_us: o[99900], max_us: o[99999], pasos_de_mas_de_1_ms: lentos, recolecciones_de_memoria: gc };
  r.veredicto = veredicto(r, { x6: false });
  salida.resultados.node = r;
  console.log("node:", r.veredicto.pasa ? "pasa (el tope de costo se juzga con CPU ×6)" : "NO PASA"); console.table(r.veredicto.filas);
  console.log("paso por paso:", JSON.stringify(r.paso_por_paso));
}

// --- navegadores
if (process.argv.includes("--navegadores")) {
  const PUERTO = 8041, TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8" }, espera = new Map();
  const srv = createServer((req, res) => {
    const u = new URL(req.url, "http://x");
    if (req.method === "POST" && u.pathname === "/resultado") {
      let b = ""; req.on("data", (d) => (b += d)); req.on("end", () => { res.end("ok"); const f = espera.get(u.searchParams.get("nombre")); if (f) f(JSON.parse(b)); });
      return;
    }
    const arch = join(AQUI, u.pathname.replace(/[^\w.-]/g, ""));
    if (!existsSync(arch) || !TIPOS[extname(arch)]) { res.statusCode = 404; return res.end(); }
    res.setHeader("content-type", TIPOS[extname(arch)]); res.setHeader("cache-control", "no-store"); res.end(readFileSync(arch));
  }).listen(PUERTO, "127.0.0.1");
  const recibir = (nombre, ms) => new Promise((ok, no) => { const t = setTimeout(() => no(new Error("sin respuesta de " + nombre)), ms); espera.set(nombre, (r) => { clearTimeout(t); ok(r); }); });
  const url = (nombre) => `http://127.0.0.1:${PUERTO}/medir.html?auto=1&informe=${nombre}`;

  // Chrome, con y sin freno de CPU
  try {
    const { abrirChrome } = await import("../../../../modelos/kit-instrumentos/fuentes/chrome-temporal.mjs");
    const CDP = 9351, ch = abrirChrome(["--headless=new", `--remote-debugging-port=${CDP}`, "--disable-gpu", "about:blank"]);
    let pag; for (let i = 0; i < 100 && !pag; i++) { await w(200); try { pag = (await (await fetch(`http://127.0.0.1:${CDP}/json`)).json()).find((t) => t.type === "page"); } catch {} }
    const ws = new WebSocket(pag.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
    let id = 0; const cdp = (method, params = {}) => ws.send(JSON.stringify({ id: ++id, method, params }));
    for (const [nombre, freno] of [["chrome", 1], ["chrome_x6", 6]]) {
      cdp("Emulation.setCPUThrottlingRate", { rate: freno }); await w(200);
      const p = recibir(nombre, 900000); cdp("Page.navigate", { url: url(nombre) });
      const r = await p; r.veredicto = veredicto(r, { x6: freno === 6 }); salida.resultados[nombre] = r;
      console.log(nombre + ":", r.veredicto.pasa ? "pasa" : "NO PASA"); console.table(r.veredicto.filas);
    }
    ws.close(); ch.kill();
  } catch (e) { salida.resultados.chrome_error = String(e); console.error("Chrome:", e); }

  // Firefox (perfil temporal propio, se borra al terminar)
  const FIREFOX = process.env.FIREFOX || "C:/Program Files/Mozilla Firefox/firefox.exe";
  if (existsSync(FIREFOX)) {
    const perfil = mkdtempSync(join(tmpdir(), "ollin-ff-")); let ff;
    try {
      const p = recibir("firefox", 900000);
      ff = spawn(FIREFOX, ["-headless", "-no-remote", "-profile", perfil, url("firefox")], { stdio: "ignore" });
      const r = await p; r.veredicto = veredicto(r, { x6: false }); salida.resultados.firefox = r;
      console.log("firefox:", r.veredicto.pasa ? "pasa (sin freno de CPU)" : "NO PASA"); console.table(r.veredicto.filas);
    } catch (e) { salida.resultados.firefox_error = String(e); console.error("Firefox:", e); }
    if (ff) { try { execFileSync("taskkill", ["/PID", String(ff.pid), "/T", "/F"], { stdio: "ignore" }); } catch {} }
    await w(1500); try { rmSync(perfil, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 }); } catch {}
  } else salida.resultados.firefox_error = "no hay Firefox instalado";
  srv.close();

  const R = salida.resultados, h = (x) => x && x.pruebas && x.pruebas.determinismo.huella, hm = (x) => x && x.pruebas && x.pruebas.determinismo_con_Math_exp,
    he = (x) => x && x.pruebas && x.pruebas.exponencial.huella_Math_exp;
  salida.entre_motores = {
    huella_exp_propia: { node: h(R.node), chrome: h(R.chrome), chrome_x6: h(R.chrome_x6), firefox: h(R.firefox) },
    huella_con_Math_exp: { node: hm(R.node), chrome: hm(R.chrome), firefox: hm(R.firefox) },
    tabla_de_Math_exp: { node: he(R.node), chrome: he(R.chrome), firefox: he(R.firefox) },
  };
  const iguales = (o) => new Set(Object.values(o).filter(Boolean)).size === 1;
  salida.entre_motores.misma_huella_con_exp_propia = iguales(salida.entre_motores.huella_exp_propia);
  salida.entre_motores.Math_exp_igual_entre_motores = iguales(salida.entre_motores.tabla_de_Math_exp);
  console.log("entre motores:", JSON.stringify(salida.entre_motores, null, 1));
}
writeFileSync(join(AQUI, "resultados.json"), JSON.stringify(salida, null, 1) + "\n");
process.exit(0);
