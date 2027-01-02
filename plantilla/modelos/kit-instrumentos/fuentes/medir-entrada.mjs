// medir-entrada.mjs — la entrada al ocular, desde el toque en «Mirar por el ocular» hasta ver el campo quieto (Gato, 1 ene: en un celular sencillo se trababa).
// Con la CPU frenada y la calidad «media», la que la página le pone a un celular de 3 o 4 GB. De cada entrada: el cuadro más lento, cuántos pasan
// de 33 ms y de 50, y cuántas imágenes de la muestra se hicieron en ese rato (debe ser 0: se preparan antes, con la laminilla puesta).
//   node medir-entrada.mjs   env: QUE=abre (recién abierta) | muestras (GRUPO=1..3) | estilos | repite (Dibujo, seis seguidas: moviendo la muestra, enfocando y con otro objetivo entre una y otra) · CALIDAD=media|ligera|auto (auto: la que se pone sola y puede bajar, como en un celular de 4 GB) · CPU=6 · ANCHO=433 · PERFIL=1 (qué función trabajaba; con FUENTE=1, nombres completos)
//   RAIZ: carpeta «interactivos» de otra copia, para comparar con la de antes
//   PRISA=800: con «muestras», se asoma a los 800 ms de puesta la laminilla, sin esperar a que su imagen esté lista
//   REVISA=1: sale con 1 si una entrada hace imágenes, si un cuadro pasa de TOPE ms (150; la primera entrada de la página, TOPE1: 380), si la calidad cambia a medio viaje o si la página recalcula estilos más de 2 veces por cuadro
import { tmpdir } from "node:os";
import { arrancar } from "./probador.mjs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const AQUI = dirname(fileURLToPath(import.meta.url)), QUE = process.env.QUE || "abre", CALIDAD = process.env.CALIDAD || "media", CPU = +(process.env.CPU || 6), ANCHO = +(process.env.ANCHO || 433), TOPE = +(process.env.TOPE || 150), TOPE1 = +(process.env.TOPE1 || 380);      // la primera de la página arma lo que el ocular usa por primera vez: 250 a 310 ms, y antes 435
const A = await arrancar({ raiz: resolve(process.env.RAIZ || join(AQUI, "../../../interactivos")), salida: tmpdir(), puerto: 8471, gpu: !process.env.SIN_GPU });
const ev = (e) => A.evalua(e), J = (e) => ev(`JSON.stringify(${e})`).then((s) => JSON.parse(s ?? "null"));
const hasta = async (e, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await ev(`!!(${e})`)) return true; await A.w(60); } return false; };
const BOT = "[...document.querySelectorAll('.om-abajo > :not([data-fuera]) button')].find((b) => b.getClientRects().length && !b.hidden && b.textContent.trim() === 'Mirar por el ocular')";
const filas = []; let mal = 0;
async function entrada(nombre) {
  if (!(await hasta(BOT))) { console.log(`  MAL ${nombre}: no sale «Mirar por el ocular»`); mal++; return; }
  const r = await J(`(() => { const q = ${BOT}.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; })()`);
  await ev(`(() => { const R = window.__ent = { t: [], n0: __demo.baldosas()[1], p0: __demo.planosHechos?.() ?? 0, t0: 0, fin: 0 }; addEventListener("pointerdown", () => { R.t0 = performance.now(); }, { once: true, capture: true }); let antes = performance.now(); const f = () => { const n = performance.now(); if (R.t0) R.t.push([Math.round(n - R.t0), Math.round((n - antes) * 10) / 10]); antes = n; if (R.t0 && !R.fin && __demo.modo() === "ocular" && !__demo.viajando()) R.fin = n - R.t0; if (!R.t0 || !R.fin || n - R.t0 < R.fin + 300) requestAnimationFrame(f); else R.ya = 1; }; requestAnimationFrame(f); return 1; })()`);
  if (process.env.PERFIL) { await A.cdp("Profiler.enable"); await A.cdp("Profiler.setSamplingInterval", { interval: 1000 }); await A.cdp("Profiler.start"); await ev("(function marcaDeReloj() { window.__marca = performance.now(); while (performance.now() - __marca < 40); return 1; })()"); }
  const mide = async () => Object.fromEntries((await A.cdp("Performance.getMetrics")).result.metrics.map((x) => [x.name, x.value])), w0 = await mide();
  await A.toque(...r, 0); const llego = await hasta("__ent.ya", 15000), w1 = await mide(), cpu = Math.round((w1.TaskDuration - w0.TaskDuration) * 1000), estilos = w1.RecalcStyleCount - w0.RecalcStyleCount; const perfil = process.env.PERFIL ? (await A.cdp("Profiler.stop")).result.profile : null;
  const d = await J("({ t: __ent.t, fin: Math.round(__ent.fin), n: __demo.baldosas()[1] - __ent.n0, p: (__demo.planosHechos?.() ?? 0) - __ent.p0, c: globalThis.__calidad?.historia.filter((h) => h.t > __ent.t0 && h.t < __ent.t0 + __ent.fin - 20).map((h) => h.razon) || [] })"), ms = d.t.map((x) => x[1]), peor = Math.max(...ms), cuando = d.t[ms.indexOf(peor)][0];
  // qué trabajaba en los tres cuadros más lentos: lo propio de cada función y, entre paréntesis, con todo lo que llamó
  let quien = "";
  if (perfil) {
    const N = new Map(perfil.nodes.map((n) => [n.id, n])), papa = new Map(); for (const n of perfil.nodes) for (const h of n.children || []) papa.set(h, n.id);
    const ts = []; let t = perfil.startTime; for (const x of perfil.timeDeltas) ts.push(t += x); const i0 = perfil.samples.findIndex((s) => N.get(s).callFrame.functionName === "marcaDeReloj"), reloj = await J("[__marca, __ent.t0]"), cero = ts[i0] / 1000 - reloj[0] + reloj[1];
    for (const [cuando, ms] of [...d.t].sort((a, b) => b[1] - a[1]).slice(0, 3)) {
      const propio = {}, todo = {}; ts.forEach((x, i) => { const en = x / 1000 - cero; if (en < cuando - ms || en > cuando) return; const q = perfil.timeDeltas[i] / 1000, vistos = new Set(); for (let n = perfil.samples[i], k = 0; n; n = papa.get(n), k++) { const c = N.get(n).callFrame, a = `${c.functionName || "anónima"}:${c.url.split("/").pop().split("?")[0]}:${c.lineNumber + 1}`; if (!k) propio[a] = (propio[a] || 0) + q; if (!vistos.has(a)) { vistos.add(a); todo[a] = (todo[a] || 0) + q; } } });
      const lista = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => `${k} ${Math.round(v)}`).join(" · "); quien += `\n      a los ${cuando}, ${ms} ms — propio: ${lista(propio, 7)}\n        con lo que llamó: ${lista(todo, 16)}`;
    }
  }
  const porCuadro = estilos / ms.length; const f = { nombre, peor: Math.round(peor), cuando, mas33: ms.filter((x) => x > 34).length, mas50: ms.filter((x) => x > 50).length, cuadros: ms.length, dura: d.fin, cpu, imagenes: d.n, planos: d.p }; filas.push(f);
  const b = llego && (!process.env.REVISA || (peor <= (filas.length > 1 ? TOPE : TOPE1) && !d.n && porCuadro <= 2 && !d.c.length)); if (!b) mal++;
  console.log(`  ${b ? "ok " : "MAL"} ${nombre.padEnd(26)} peor ${String(f.peor).padStart(4)} ms (a los ${cuando}) · >33: ${f.mas33} · >50: ${f.mas50} · de ${f.cuadros} cuadros · dura ${f.dura} ms · procesador ${cpu} ms · estilos ${porCuadro.toFixed(1)} por cuadro · imágenes ${d.n}${d.c.length ? ` · la calidad cambió en el viaje: ${d.c.join(", ")}` : ""}${QUE === "repite" ? ` · ${await ev("`${__calidad.nivel} ×${__calidad.dpr().toFixed(2)}`")}` : ""}${quien}`);
  await ev("__demo.cerrarOcular().then(() => 1)"); await hasta("__demo.modo() === 'normal' && !__demo.viajando()"); await A.w(700);
}
const pon = async (id) => { await ev(`(__demo.ponerMuestra(${JSON.stringify(id)}), 1)`); await hasta("!__demo.cambiando() && __demo.E.lam < 0.01"); const t = Date.now(); if (process.env.PRISA) { await A.w(+process.env.PRISA); return; } await A.w(+(process.env.ESPERA || 2500)); if (await ev("!!__demo.adelantando")) { await hasta("!__demo.adelantando()", 15000); console.log(`  ver  ${id}: lista ${Date.now() - t <= 2600 ? "antes de " : "a los "}${((Date.now() - t) / 1000).toFixed(1)} s de puesta`); } };
try {
  if (CALIDAD === "auto") { await A.cdp("Page.enable"); await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: "Object.defineProperty(navigator, 'deviceMemory', { get: () => 4 });" }); }
  await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1${CALIDAD === "auto" ? "" : `&calidad=${CALIDAD}`}${process.env.FUENTE ? "&fuente" : ""}`, { ancho: ANCHO, alto: 872, movil: true, dpr: 2, listo: "!!window.__demo?.ojos?.()?.P.activa" });
  await A.cdp("Performance.enable"); await hasta("__demo.ojos().D.lista", 15000); await A.cdp("Emulation.setCPUThrottlingRate", { rate: CPU });
  await A.toque(ANCHO * 0.5, 200, 1500);      // el primer toque de la página prepara el sonido: aquí no cuenta, a esta altura ya se tocó otra cosa
  await ev("(() => { const D = __demo, E = D.E; E.luz = true; D.ojos().modo('libre'); D.ponerLaminilla(); E.rev = E.revVis = 0; E.platina = -0.0001; E.micro = 0.0001; D.cambio(); return 1; })()"); await hasta("!__demo.cambiando() && !__demo.viajando()");
  await ev("(() => { const M = window.__mesa = []; let a = performance.now(); const f = () => { const n = performance.now(); if (__demo.modo() === 'normal') M.push(Math.round(n - a)); a = n; requestAnimationFrame(f); }; requestAnimationFrame(f); return 1; })()");
  console.log(`— entrada al ocular · ${QUE} · ${CALIDAD} · CPU ×${CPU} · ${ANCHO}${process.env.GRUPO ? ` · grupo ${process.env.GRUPO}` : ""}`);
  if (QUE === "abre") { const m = await ev("__demo.E.muestra"); await A.w(+(process.env.ESPERA || 2500)); for (const n of [1, 2, 3]) await entrada(`${m} · ${n}.ª`); }
  if (QUE === "muestras") { const ids = await J("Object.keys(__demo.muestras())"), g = +(process.env.GRUPO || 1); for (const id of ids.slice((g - 1) * 3, g === 3 ? undefined : g * 3)) { await pon(id); for (const n of [1, 2]) await entrada(`${id} · ${n}.ª`); } }
  if (QUE === "repite") {
    await A.w(2500); const haz = async (/** @type {string} */ e) => { await ev(`(() => { const E = __demo.E; ${e}; __demo.cambio(); return 1; })()`); await A.w(1500); };
    await entrada("1.ª"); await entrada("2.ª, igual"); await haz("E.carroX += 0.0009; E.carroY -= 0.0006"); await entrada("3.ª, muestra movida"); await haz("E.micro += 0.00002"); await entrada("4.ª, otro enfoque"); await haz("E.rev = E.revVis = 1"); await entrada("5.ª, con 10×"); await haz("E.rev = E.revVis = 0"); await entrada("6.ª, otra vez 4×");
    console.log("  ver  calidad:", await ev("__calidad.historia.map((h) => h.nivel + ' (' + h.razon + ')').join(' → ')"));
  }
  if (QUE === "estilos") { await ev("(__demo.E.rev = __demo.E.revVis = 1, __demo.cambio(), 1)"); for (const n of ["dibujo", "realista", "foto"]) { for (let k = 0; k < 4 && (await ev("__demo.vistaEstilo()")) !== n; k++) { await ev("(document.getElementById('o-estilo').click(), 1)"); await A.w(900); } await A.w(3000); const es = await ev("__demo.vistaEstilo()"); if (es !== n) { mal++; console.log("  MAL no se puso", n, es); continue; } for (const k of [1, 2]) await entrada(`10× ${n} · ${k}.ª`); } }
  const mesa = (await J("__mesa")).sort((a, b) => b - a); console.log(`  ver  en la mesa: los 6 cuadros más lentos ${mesa.slice(0, 6).join(", ")} ms, de ${mesa.length}`);
  const err = A.consola.filter((c) => /^ERROR|^error/.test(c)); if (err.length) { mal++; console.log("  MAL errores en la página", err.slice(0, 2)); }
} finally { A.cerrar(); }
console.log(`${filas.length} entradas · peor cuadro ${Math.max(...filas.map((f) => f.peor))} ms · imágenes hechas al entrar ${filas.reduce((n, f) => n + f.imagenes, 0)} · ${mal} MAL`); process.exit(mal ? 1 : 0);
