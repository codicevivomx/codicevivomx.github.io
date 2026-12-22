// Medidas de Tlahcuilo (docs/tlahcuilo.md §6): fps del peor caso, carga en 4G lenta, KB y triángulos por nivel.
//   node turno.mjs "medir-tlahcuilo" "node plantilla/modelos/microscopio/fuentes/medir-tlahcuilo.mjs"     (Node ≥ 22, Chrome; puerto 8045)
//   env: CPU (por omisión 6: la CPU 6 veces más lenta) · SIN_GPU=1 (dibuja por software, SwiftShader) · SOLO=fps|carga · SIN_GZIP=1 (el servidor no comprime el texto; por omisión sí, como GitHub Pages)
//
// fps del peor caso: con la CPU ×6, en 360 × 640, 390 × 844, 412 × 915 (cel, 3 px por px) y PC 16:9 (1920 × 1080), en ligera
// y en alta, girando la vista con el dedo sin parar (cada cuadro se dibuja entero) y, en alta, lo más lento que se mide
// mientras entra el nivel (el cuadro más largo de la subida). En headless los cuadros no se topan a 60: arriba de 60 hay holgura.
// Carga: red «4G lenta» (1.6 Mbps de bajada, 150 ms), CPU ×4, sin caché: cuándo se puede tocar (ligera) y cuándo entra alta.
// Los KB son los del archivo en la red (los .glb ya van comprimidos con meshopt; gzip casi no les quita).
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";
import { gzipSync } from "node:zlib";
import { statSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), PIEZA = "microscopio-demo";
const CPU = +(process.env.CPU || 6), GPU = !process.env.SIN_GPU, SOLO = process.env.SOLO || "";
const M = JSON.parse(readFileSync(join(RAIZ, PIEZA, "niveles.json"), "utf8"));
const PANTALLAS = [["360 × 640", 360, 640, 3, true], ["390 × 844", 390, 844, 3, true], ["412 × 915", 412, 915, 2.625, true], ["PC 1920 × 1080", 1920, 1080, 1, false]];
const A = await arrancar({ raiz: RAIZ, salida: join(tmpdir(), "carril-A", "tlahcuilo"), puerto: 8045, gpu: GPU, comprimir: !process.env.SIN_GZIP });
const j = async (x) => JSON.parse(await A.evalua(x));
async function hasta(expr, ms = 60000) { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await A.evalua(expr).catch(() => false)) return true; await A.w(100); } return false; }
const LISTO = "!!window.__tlahcuilo && !!__tlahcuilo.nivel && !!window.__demo";
const MEDIDOR = `(() => { window.__fps = { t: [], on: false, ir() { this.t = []; this.on = true; const f = (t) => { if (!this.on) return; this.t.push(t); requestAnimationFrame(f); }; requestAnimationFrame(f); },
  alto() { this.on = false; const a = this.t, d = a.slice(1).map((v, i) => v - a[i]).sort((x, y) => x - y); if (d.length < 3) return JSON.stringify({ fps: 0, p95: 0, max: 0, n: d.length });
    return JSON.stringify({ fps: +((a.length - 1) / (a.at(-1) - a[0]) * 1000).toFixed(1), p95: +d[Math.floor(d.length * 0.95)].toFixed(1), max: +d.at(-1).toFixed(1), n: d.length }); } }; return true; })()`;
const NIV = Object.keys(M.niveles);
const de0 = (h, que, nv) => h.find((x) => x.que === que && x.nivel === nv);
const out = { cpu: CPU, gpu: "", niveles: {}, fps: [], carga: [] };
try {
  // -------------------------------------------------------------- KB y triángulos por nivel
  await A.abrir(`${PIEZA}/index.html?captura=1&calidad=alta`, { ancho: 390, alto: 844, dpr: 3, listo: LISTO });
  await hasta(`__tlahcuilo.nivel === "alta" && !__tlahcuilo.cambiando`);
  out.gpu = await A.evalua(`(() => { const g = __demo.tres().renderer.getContext(), x = g.getExtension("WEBGL_debug_renderer_info"); return x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : "?"; })()`);
  for (const nv of NIV) {
    await A.evalua(`__tlahcuilo.poner("${nv}", "medida", { inmediato: true }).then(() => true)`); await hasta(`!!__tlahcuilo.vestidos["${nv}"]`);
    const r = await j(`(() => { const V = __tlahcuilo.vestidos["${nv}"]; let tri = 0; for (const o of V.mallas) { const g = o.geometry; tri += (g.index ? g.index.count : g.attributes.position.count) / 3; }
      return JSON.stringify({ tri: Math.round(tri), mallas: V.mallas.length, juntas: V.juntas, faltan: V.faltan.length }); })()`);
    out.niveles[nv] = { archivo: M.niveles[nv].archivo, kb: +(statSync(join(RAIZ, PIEZA, M.niveles[nv].archivo)).size / 1024).toFixed(0), triangulos: r.tri, mallas: r.mallas, llamadas: r.juntas ? `${r.juntas.antes} → ${r.juntas.despues}` : "sin juntar", faltan: r.faltan, tope: M.topes?.[nv] };
  }
  console.log("gráficos:", out.gpu);
  console.log("niveles:", JSON.stringify(out.niveles));

  // -------------------------------------------------------------- fps del peor caso
  if (SOLO !== "carga") for (const [nombre, ancho, alto, dpr, movil] of PANTALLAS) for (const nv of NIV) {
    await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
    await A.abrir(`${PIEZA}/index.html?captura=1&calidad=${nv}`, { ancho, alto, dpr, movil, listo: LISTO });
    await hasta(`__tlahcuilo.nivel === "${nv}" && !__tlahcuilo.cambiando`);
    await A.evalua(MEDIDOR); await A.w(500);
    const lienzo = await j(`JSON.stringify((() => { const r = __demo.tres().renderer.domElement.getBoundingClientRect(), c = __demo.tres().renderer.domElement; return { x: r.x, y: r.y, w: r.width, h: r.height, px: c.width + " × " + c.height }; })())`);
    await A.cdp("Emulation.setCPUThrottlingRate", { rate: CPU }); await A.w(400);
    // girar sin parar: un dedo en un lugar libre (orilla del lienzo), ida y vuelta
    const x0 = lienzo.x + lienzo.w * 0.12, y0 = lienzo.y + lienzo.h * 0.8, ida = Math.min(lienzo.w * 0.7, 500);
    await A.puntero("abajo", x0, y0); await A.evalua("__fps.ir()");
    const t0 = Date.now(); let k = 0;
    while (Date.now() - t0 < 3500) { k++; const f = (k % 60) / 60, u = f < 0.5 ? f * 2 : 2 - f * 2; await A.puntero("mover", x0 + ida * u, y0 - 30 * u); await A.w(8); }
    const giro = await j("__fps.alto()"); await A.puntero("arriba", x0, y0);
    const fila = { pantalla: nombre, nivel: nv, lienzo: lienzo.px, giro };
    if (nv !== "ligera") {                     // el tirón de entrar al nivel: baja a ligera y vuelve a subir (el nivel ya está en memoria) girando
      await A.evalua(`__tlahcuilo.poner("ligera", "medida", { inmediato: true }).then(() => true)`); await A.w(300);
      await A.evalua("__fps.ir()"); await A.evalua(`__tlahcuilo.poner("${nv}", "medida").then(() => true)`);
      await hasta(`__tlahcuilo.nivel === "${nv}" && !__tlahcuilo.cambiando`, 15000); await A.w(300);
      fila.entrar = await j("__fps.alto()");
    }
    await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
    out.fps.push(fila);
    console.log(`fps · ${nombre} · ${nv} · lienzo ${lienzo.px} · girando: ${giro.fps} fps (p95 ${giro.p95} ms, peor ${giro.max} ms)` + (fila.entrar ? ` · al entrar ${nv}: peor cuadro ${fila.entrar.max} ms` : ""));
  }

  // -------------------------------------------------------------- carga en 4G lenta
  if (SOLO !== "fps") for (const caso of NIV) for (let v = 0; v < 2; v++) {
    await A.cdp("Network.setCacheDisabled", { cacheDisabled: true });
    await A.cdp("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 0.75e6 / 8 });
    await A.cdp("Emulation.setCPUThrottlingRate", { rate: 4 });
    const t0 = Date.now();
    await A.cdp("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 3, mobile: true });
    await A.cdp("Page.navigate", { url: `http://localhost:8045/${PIEZA}/index.html?captura=1&calidad=${caso}&v=${Date.now()}` });
    await hasta(LISTO, 120000);
    const tLigera = Date.now() - t0;
    if (caso !== "ligera") await hasta(`__tlahcuilo.nivel === "${caso}" && !__tlahcuilo.cambiando`, 120000);
    const h = await j("JSON.stringify(__tlahcuilo.historia)");
    // qué pesa la carga de ligera (primera vuelta): cada archivo pedido, cuándo empezó y cuándo terminó de llegar
    if (caso === "ligera" && v === 0) {
      const p = await j(`JSON.stringify({ nav: (() => { const n = performance.getEntriesByType("navigation")[0]; return { html_ms: Math.round(n.responseEnd), dom_ms: Math.round(n.domContentLoadedEventEnd), load_ms: Math.round(n.loadEventEnd), kb: Math.round(n.encodedBodySize / 1024) }; })(),
        pinta_ms: Math.round((performance.getEntriesByType("paint").find((x) => x.name === "first-contentful-paint") || {}).startTime || 0),
        archivos: performance.getEntriesByType("resource").map((r) => ({ url: new URL(r.name).pathname, de: Math.round(r.startTime), a: Math.round(r.responseEnd), bytes: r.encodedBodySize, tipo: r.initiatorType })) })`);
      for (const a of p.archivos) {                                     // GitHub Pages comprime el texto (gzip); este servidor no
        let gz = null; try { const b = readFileSync(join(RAIZ, decodeURIComponent(a.url.replace(/^\//, "")))); gz = /\.(js|mjs|css|html|json|svg)$/.test(a.url) ? gzipSync(b).length : b.length; } catch { /* fuera de la raíz */ }
        a.gzip = gz;
      }
      out.peso = { ...p, ligeraLista_ms: de0(h, "entra", "ligera")?.t };
      console.log(`peso de la carga · html a los ${p.nav.html_ms} ms · primer dibujo ${p.pinta_ms} ms · DOM ${p.nav.dom_ms} ms · ligera lista ${out.peso.ligeraLista_ms} ms`);
      for (const a of p.archivos.sort((x, y) => x.de - y.de)) console.log(`  ${String(a.de).padStart(5)} → ${String(a.a).padStart(5)} ms · ${String(Math.round(a.bytes / 1024)).padStart(5)} KB (gzip ${a.gzip == null ? "?" : Math.round(a.gzip / 1024)}) · ${a.url}`);
      const suma = p.archivos.reduce((t, a) => t + a.bytes, 0), sumaGz = p.archivos.reduce((t, a) => t + (a.gzip ?? a.bytes), 0);
      console.log(`  total ${p.archivos.length} archivos · ${Math.round(suma / 1024)} KB sin comprimir · ${Math.round(sumaGz / 1024)} KB con gzip`);
    }
    await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
    await A.cdp("Network.emulateNetworkConditions", { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    const de = (que, nv) => h.find((x) => x.que === que && x.nivel === nv);
    const fila = { caso, vuelta: v + 1, ligeraLista_ms: de("entra", "ligera")?.t, reloj_ms: tLigera, bajarLigera_ms: de("bajó", "ligera")?.ms,
      ...(caso !== "ligera" ? { bajar_ms: de("bajó", caso)?.ms, preparar_ms: de("listo", caso)?.ms, entra_ms: de("entra", caso)?.t } : {}) };
    out.carga.push(fila);
    console.log("carga 4G lenta · " + JSON.stringify(fila));
  }
} catch (err) { console.log("MAL", err.stack || err.message); process.exitCode = 1; } finally {
  for (const l of A.consola.filter((x) => !/favicon/.test(x)).slice(0, 8)) console.log("consola:", l);
  A.cerrar();
}
console.log("JSON " + JSON.stringify(out));
