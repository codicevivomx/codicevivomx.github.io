// probar-dedo.mjs — ¿responde sin retraso al dedo? Toques y arrastres de verdad (CDP). Con turno: abre Chrome con la tarjeta gráfica.
//   node probar-dedo.mjs <ph|termometro|probeta-modelo> [433|360|pc]      env: CPU=4 (cuántas veces más lento el procesador) · RAIZ (otra copia del repo) · PARAM (calidad=ligera) · PUERTO
// Por cada control dice:
//   primero: ms desde que el dedo toca, suelta o se mueve hasta que termina el primer cuadro donde la pieza ya cambió (falla si pasa de 100)
//   sordo:   px que el dedo avanza antes de que algo se mueva · atrás: ms que el objeto va detrás del dedo a media carrera (mediana y p95)
//   cps y peor: cuadros por segundo y el cuadro más largo mientras se arrastra
// Y en reposo: cuántos cuadros se siguen dibujando sin que nadie toque, y cuánto trabajan.
// No lo dice: lo que tarda la pantalla en encender el cuadro (un cuadro más) ni la tarjeta gráfica de un celular, que aquí es la de la PC.
import "./armado-al-dia.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";

const CUAL = process.argv[2], TAM = process.argv[3] || "433", CPU = +(process.env.CPU || (TAM === "pc" ? 1 : 4)), META = 100;
const PANTALLA = { 360: { ancho: 360, alto: 740, dpr: 2, movil: true }, 433: { ancho: 433, alto: 872, dpr: 2, movil: true }, pc: { ancho: 1366, alto: 768, dpr: 1, movil: false } }[TAM];
const A = await arrancar({ raiz: process.env.RAIZ || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", ".."), puerto: +(process.env.PUERTO || 8005), salida: join(tmpdir(), "probar-dedo"), gpu: true }), { cdp, evalua, w } = A;
await cdp("Page.addScriptToEvaluateOnNewDocument", { source: `(() => {
  try { localStorage.clear(); } catch {}
  const D = window.__dedo = { ev: [], cu: [], sonda: () => 0 }, raf = window.requestAnimationFrame.bind(window), canal = new MessageChannel();
  let dentro = false, t0 = 0, dib = 0;
  canal.port1.onmessage = () => { dentro = false; let v = null; const t1 = performance.now(); try { v = +D.sonda(); } catch {} D.cu.push([t0, t1, v, dib]); dib = 0; };
  window.requestAnimationFrame = (f) => raf((t) => { if (!dentro) { dentro = true; t0 = performance.now(); canal.port2.postMessage(0); } f(t); });
  for (const [G, m] of [[WebGL2RenderingContext, ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"]], [CanvasRenderingContext2D, ["fillRect", "stroke", "fill", "drawImage"]]]) for (const k of m) { const o = G.prototype[k]; G.prototype[k] = function (...a) { dib++; return o.apply(this, a); }; }
  for (const t of ["pointerdown", "pointermove", "pointerup"]) addEventListener(t, (e) => D.ev.push([t, e.timeStamp, performance.now(), e.clientX, e.clientY]), true);
})()` });
const js = async (x) => { const t = await evalua(`JSON.stringify(${x})`); return t === undefined ? undefined : JSON.parse(t); };
const espera = async (cond, ms = 15000) => { for (let t = 0; t < ms; t += 80) { if (await evalua(cond).catch(() => false)) return true; await w(80); } console.log("      no llegó:", cond); return false; };
const mide = async (sonda) => { await evalua(`(__dedo.sonda = () => (${sonda}), __dedo.ev = [], __dedo.cu = [], true)`); await w(150); };
const lee = () => js("({ ev: __dedo.ev, cu: __dedo.cu })");
const n0 = (x) => (Number.isFinite(x) ? Math.round(x) : "?"), pct = (a, p) => { const o = [...a].sort((x, y) => x - y); return o[Math.min(o.length - 1, Math.floor(o.length * p))]; };
let mal = 0;
/** el dedo no espera a la página: los avisos salen cada 16 ms, conteste o no */
const mueve = (x, y) => { A.puntero("mover", x, y); return w(16); };
/** primer cuadro dibujado, desde t, donde la sonda ya no vale lo mismo */
const cambia = (cu, t, eps) => { const antes = cu.filter((c) => c[1] <= t).at(-1)?.[2]; return cu.find((c) => c[1] > t && c[3] > 0 && Math.abs(c[2] - antes) > eps); };
function dice(que, r) { const falla = !(r.primero <= META); if (falla) mal++; console.log(falla ? "MAL  " : "ok   ", `${CUAL} ${TAM} · ${que}:`, Object.entries(r).map(([k, v]) => `${k} ${typeof v === "number" ? n0(v) : v}`).join(" · ")); }

/** un toque. desde: «pointerup» o «pointerdown», lo que debe mover la pieza */
async function toque(que, p, sonda, { desde = "pointerup", eps = 1e-6, listo = "" } = {}) {
  if (!p) { mal++; console.log("MAL  ", que, "no hay dónde tocar"); return; }
  await mide(sonda); await A.puntero("abajo", p.x, p.y); await w(70); await A.puntero("arriba", p.x, p.y);
  const t0 = Date.now(); if (listo) await espera(listo); const tardo = Date.now() - t0; await w(700);
  const { ev, cu } = await lee(), e = ev.find((x) => x[0] === desde), c = e && cambia(cu, e[1], eps);
  dice(que, { primero: c ? c[1] - e[1] : NaN, peor: Math.max(...cu.map((x) => x[1] - x[0])), ...(listo ? { "listo a los": tardo } : {}) });
}
/** un arrastre en dos tramos con pausa: los dos descansos dicen a qué punto del dedo corresponde cada valor, y el segundo tramo mide el atraso */
async function arrastre(que, p, sonda, [dx, dy], { eps = 1e-6, recto = true, pasos = 24 } = {}) {
  if (!p) { mal++; console.log("MAL  ", que, "no hay dónde tocar"); return; }
  const en = (k) => [p.x + dx * k, p.y + dy * k];
  await mide(sonda); await A.puntero("abajo", p.x, p.y); await w(120);
  for (let k = 1; k <= pasos; k++) await mueve(...en(k / pasos / 2));
  await w(700); const vm = (await lee()).cu.at(-1)[2];
  for (let k = 1; k <= pasos; k++) await mueve(...en(0.5 + k / pasos / 2));
  await w(700); const { ev, cu } = await lee(), vf = cu.at(-1)[2];
  await A.puntero("arriba", p.x + dx, p.y + dy); await w(500);
  const L = Math.hypot(dx, dy), av = (e) => ((e[3] - p.x) * dx + (e[4] - p.y) * dy) / L, mv = ev.filter((e) => e[0] === "pointermove");
  if (!mv.length) { mal++; console.log("MAL  ", que, "el dedo no llegó a la página"); return; }
  // lo que movió la pieza es el último aviso que alcanzó a entrar en ese cuadro; antes de él, la pieza estaba sorda
  const c = cambia(cu, mv[0][1], eps), culpable = c && mv.filter((e) => e[2] <= c[1]).at(-1), t2 = mv.find((e) => av(e) > L / 2 + 0.5)?.[1], t3 = mv.at(-1)[1];
  const tramo = (a, b) => cu.filter((x) => x[0] >= a && x[0] <= b), t1 = mv.filter((e) => e[1] < t2).at(-1)?.[1], durante = [tramo(mv[0][1], t1), tramo(t2, t3)], todos = durante.flat(), atras = [], sep = [];
  if (recto && Math.abs(vf - vm) > eps) for (const x of cu) if (x[3] > 0 && x[1] > t2 + 60 && x[1] < t3) {
    const donde = L / 2 + (x[2] - vm) / (vf - vm) * L / 2, i = mv.findIndex((e) => e[1] >= t2 && av(e) >= donde); if (i < 1) continue;
    const a = mv[i - 1], b = mv[i], f = av(b) - av(a) > 0.01 ? Math.min(1, Math.max(0, (donde - av(a)) / (av(b) - av(a)))) : 1;
    atras.push(x[1] - (a[1] + (b[1] - a[1]) * f)); sep.push(av(mv.filter((e) => e[1] <= x[1]).at(-1)) - donde);
  }
  const seg = durante.reduce((s, d) => s + (d.length > 1 ? d.at(-1)[0] - d[0][0] : 0), 0) / 1000;
  dice(que, { primero: c ? c[1] - culpable[1] : NaN, sordo: culpable ? n0(av(culpable)) + " px" : "?", ...(recto ? { atrás: `${n0(pct(atras, 0.5))} ms (p95 ${n0(pct(atras, 0.95))}), ${n0(pct(sep, 0.5))} px` } : {}), cps: (todos.length - 2) / seg, dibujados: `${todos.filter((x) => x[3]).length}/${todos.length}`, peor: Math.max(...todos.map((x) => x[1] - x[0])), valores: [vm, vf].map((v) => +(+v).toFixed(4)).join("→") });
}
/** nadie toca: ¿qué sigue trabajando? */
async function reposo(que, ms = 5000) { await w(ms); await mide("0"); await w(3000); const { cu } = await lee(); console.log(`       ${CUAL} ${TAM} · reposo, ${que}: ${cu.filter((c) => c[3]).length} de ${cu.length} cuadros dibujan · ${n0(cu.reduce((s, c) => s + c[1] - c[0], 0) / (cu.at(-1)[1] - cu[0][0]) * 100)} % del tiempo ocupado`); }
/** un punto de la mesa sin nada que agarrar: ahí el dedo gira la cámara */
const vacio = (P) => js(`(() => { const r = document.querySelector('#lienzo canvas').getBoundingClientRect(); for (let y = r.top + r.height * .9; y > r.top; y -= 12) for (let x = r.left + 30; x < r.right - 150; x += 20) if (!${P}.bajo(x, y) && document.elementFromPoint(x, y)?.tagName === 'CANVAS') return { x, y }; return null; })()`);
/** el primer toque de un alumno es «Empezar», y ahí se prepara el sonido: aquí se da en un lugar vacío, para no cargárselo al primer control */
const despierta = async (P) => { const p = await vacio(P); if (p) await A.toque(p.x, p.y, 800); };

const PIEZAS = {
  async ph() {
    await A.abrir("plantilla/interactivos/ph/index.html?captura=1&cuaderno=1&" + (process.env.PARAM || ""), { ...PANTALLA, listo: "!!window.__ph?.listo()" }); await w(3000); await cdp("Emulation.setCPUThrottlingRate", { rate: CPU }); await w(1500);
    const P = (q) => js(`__ph.pantalla("${q}")`), quieto = () => espera("__ph.quieto()"), gotero = (e) => `__ph.FR.vinagre.tapa.position.${e}`;
    await reposo("recién abierta"); await despierta("__ph");
    await toque("sacar una tira", await P("envase"), "__ph.T.t0", { listo: "__ph.quieto()" });
    await toque("sacar el gotero", await P("frasco:vinagre"), gotero("y"), { eps: 1e-5, listo: "__ph.quieto()" });
    await toque("apretar el gotero", await P("gotero"), "__ph.G.gota ? 1 : 0", { desde: "pointerdown", listo: "__ph.E.gotas_en_la_tira > 0" }); await quieto();
    await arrastre("llevar el gotero de lado", await P("gotero"), gotero("x"), [-90, 0], { eps: 1e-5 }); await quieto();
    await toque("regresar el gotero", await P("frasco:vinagre"), gotero("y"), { eps: 1e-5, listo: "__ph.quieto()" });
    await arrastre("llevar la tira", await P("tira"), '__ph.pantalla("punto_tira").x', [-80, 0], { eps: 0.3 }); await quieto();
    await toque("abrir la carta", await P("tira"), "+(__ph.E.modo === 'ocular')"); await w(900);
    const a = await js("__ph.pantallaCarta('tira')"), b = await js("__ph.pantallaCarta(3)"); if (a && b) await arrastre("tira en la carta", a, "__ph.pantallaCarta('tira').y", [b.x - a.x, b.y - a.y], { eps: 0.3 });
    await reposo("carta abierta", 2000); await evalua("document.getElementById('o-volver').click()"); await w(1500);
    await arrastre("girar la mesa", await vacio("__ph"), "__ph.cam()[0]", [110, 0], { eps: 1e-5, recto: false }); await reposo("de regreso en la mesa");
  },
  async termometro() {
    await A.abrir("plantilla/interactivos/termometro/index.html?captura=1&cuaderno=1&" + (process.env.PARAM || ""), { ...PANTALLA, listo: "!!window.__termometro?.listo()" }); await w(3000); await cdp("Emulation.setCPUThrottlingRate", { rate: CPU }); await w(1500);
    const P = (q) => js(`__termometro.pantalla("${q}")`), vista = async (n) => { await evalua(`(__termometro.irA("${n}", true), true)`); await w(1200); };
    await reposo("recién abierta"); await vista("completa"); await despierta("__termometro");
    await arrastre("bajar el termómetro", await P("termo"), "__termometro.E.alto", [0, 36]); await w(500);
    await toque("sacarlo a la mano", await P("termo"), "+(__termometro.E.sujeto === 'mano')"); await w(1200);
    await toque("regresarlo a la pinza", await P("termo"), "+(__termometro.E.sujeto === 'mano')"); await w(1200);
    await evalua("__termometro.llenar('vaciar')"); await w(1500); await toque("servir agua", await P("vaso"), "__termometro.E.volumen_del_vaso", { eps: 0.01 }); await evalua("__termometro.llenar('llave')"); await w(2500);
    await vista("mechero"); await toque("raspar el cerillo", await P("caja"), "+(__termometro.E.cerillo !== 'guardado')");
    const k = await P("cerillo"), b = await P("boca"); await arrastre("llevar el cerillo", k, "__termometro.mq().cabezaMundo().x", [b.x - k.x, b.y - k.y], { eps: 1e-5, recto: false });
    await arrastre("abrir el gas", await P("palanca"), "__termometro.E.llave", [70, 0], { recto: false });
    if (!(await js("__termometro.E.encendido"))) { await evalua("(__termometro.mq().ponerLlave(90), __termometro.cambio(), true)"); await w(1500); }
    console.log("       encendido:", await js("__termometro.E.encendido"));
    await arrastre("girar el aire", await P("collarin"), "__termometro.E.collarin", [90, 0], { recto: false });
    await vista("completa"); await evalua("__termometro.moverAlto(40, true)"); await w(900); await arrastre("mover el termómetro con la flama prendida", await P("termo"), "__termometro.E.alto", [0, -36]); await reposo("con la flama", 2000);
    await evalua("__termometro.abrirOcular()"); await w(1200); const r = await js("(() => { const q = document.getElementById('campo').getBoundingClientRect(); return { x: q.x + q.width * .25, y: q.y + q.height * .4 }; })()");
    await arrastre("mover los ojos", r, "__termometro.E.ojos", [0, 70]); await evalua("(__termometro.cerrarOcular(), __termometro.mq().ponerLlave(0), __termometro.cambio(), true)"); await w(1500);
    await arrastre("girar la mesa", await vacio("__termometro"), "__termometro.cam()[0]", [110, 0], { eps: 1e-5, recto: false }); await reposo("flama apagada");
  },
  async "probeta-modelo"() {
    await A.abrir("plantilla/interactivos/probeta-modelo/index.html?" + (process.env.PARAM || ""), { ...PANTALLA, listo: "!!window.__pieza?.abierta" }); await espera("document.getElementById('app').dataset.agua === 'lista'", 60000); await w(1500); await cdp("Emulation.setCPUThrottlingRate", { rate: CPU }); await w(1500);
    const V = "__pieza.motores.Tlahcuilo", id = "__pieza.motores.Tlamatini.id", caja = (s) => js(`(() => { const r = document.querySelector("${s}").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`), en = async (x, mL) => { const q = await js(`${V}.px(${x}, ${mL} * 0.19128)`); return { x: q[0], y: q[1] }; }, ojo = () => js(`${V}.ojoEn(${V}.tubos()[0])`), leFalta = () => js(`__pieza.E.ojos * ${V}.pxOjo()`);
    await reposo("primer paso");
    await arrastre("subir la liga", await en(0, 48), "__pieza.E.liga_t1", [0, -80]); await espera(id + " === 'baja_t1'"); await w(900);
    await arrastre("bajar la piedra", await caja("#cuelga0"), "__pieza.E.hilo_t1", [0, 90], { eps: 0.005 });
    await evalua("__pieza.poner('hilo_t1', 50 * 0.19128 - __pieza.motores.hilos.COSAS.t1.abajo_cm * 0.5)"); await w(1500); await arrastre("bajar la piedra en el agua", await caja("#cuelga0"), "__pieza.E.hilo_t1", [0, 24], { eps: 0.005, pasos: 12 });
    for (let n = 0; n < 8 && !(await js("__pieza.estado().cubierto_t1")); n++) { const q = await caja("#cuelga0"); await A.arrastrar(q.x, q.y, 0, 110, 10, 16); }
    await espera(id + " === 'lee_t1'"); await w(1500); await arrastre("bajar el ojo", await ojo(), `${V}.px(0, 10, 1.4)[1]`, [0, (await leFalta()) * 0.8], { eps: 0.05 });
    { const q = await ojo(); await A.arrastrar(q.x, q.y, 0, await leFalta(), 10, 20); } await w(1800);
    await reposo("paso de leer"); await toque("botón de seguir", await caja("#sigue"), "document.getElementById('titulo').textContent.length + document.getElementById('texto').textContent.length");
    await reposo("después de seguir");
  },
};
if (!PIEZAS[CUAL]) { console.log("¿cuál? " + Object.keys(PIEZAS).join(" | ")); A.cerrar(); process.exit(2); }
try {
  console.log(`== ${CUAL} · ${TAM} · procesador ${CPU} veces más lento`); await PIEZAS[CUAL]();
  console.log("       calidad:", JSON.stringify(await js("window.__calidad ? { nivel: __calidad.nivel, cps: __calidad.cps, historia: __calidad.historia.map((h) => h.nivel + ': ' + h.razon) } : null")));
} catch (e) { mal++; console.log("MAL  ", String(e).slice(0, 400)); }
for (const c of A.consola.slice(0, 6)) console.log("      consola:", c.slice(0, 260));
A.cerrar(); console.log(mal ? `${mal} por revisar` : "todo responde en menos de 100 ms"); process.exit(mal ? 1 : 0);
