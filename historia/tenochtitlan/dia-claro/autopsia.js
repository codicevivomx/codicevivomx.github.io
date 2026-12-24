// autopsia.js — cuántos milisegundos tarda un cuadro del vuelo y cuánto baja al quitarle cada parte. Solo necesita esta carpeta y ../agua/.
// Cómo mide: dibuja varios cuadros seguidos sin mostrarlos y al final le pide un píxel a la tarjeta, que no contesta hasta terminarlos todos. Así no estorba el tope de 60 o 120 de la pantalla.
// Cada prueba se repite tres veces y se toma la de en medio. El cuadro completo se mide al empezar, a la mitad y al terminar cada segundo, para que el calor o el cambio de velocidad de la tarjeta se note y no se confunda con una ganancia.
import { Dia, sirve, LLAVES } from "./dibuja.js";
const $ = i => document.getElementById(i), q = new URLSearchParams(location.search), lista = (k, x) => q.has(k) ? q.get(k).split(",") : x, SEG = lista("s", [0, 9, 14, 18, 22, 27]).map(Number), NIV = lista("niveles", ["alta", "deluxe"]), META = +(q.get("tanda") || 150);
const TRUCOS = q.get("prueba") === "trucos";      // autopsia.html?prueba=trucos: en vez de quitar partes, cambia un truco de rendimiento a la vez
const PARTES = TRUCOS ? [["Sombra de antes", { horno: false }], ["Agua de antes", { mar: false }], ["Sin «piel»", { piel: false }], ["Sin «previa»", { previa: false }], null, ["Sin «aniR»", { aniR: null }], ["Con «unido»", { unido: true }], ["Con «seco»", { seco: true }], ["Cuatro muestras", { muestras: 4 }]] : [      // nombre, qué se le hace al dibujante. «prog»: definición extra de los sombreadores; lo demás, interruptores
  ["Sin sombra", { prog: "SIN_SOMBRA" }], ["Sin material", { prog: "SIN_MATERIAL" }], ["Sin reflejo", { reflejo: false }], ["Sin agua", { agua: false }], null, ["Sin hojas", { hojas: false }], ["Sin brillo", { brillo: false }], ["Una muestra", { muestras: 0 }], ["Media resolución", { escala: .5 }]];
const TITULO = { alta: "Alta", deluxe: "Deluxe", ligera: "Ligera" }, medio = l => [...l].sort((a, b) => a - b)[l.length >> 1], cede = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0))), entre = (x, a, b) => Math.min(b, Math.max(a, x));
let d = null, datos = null;
const punto = new Uint8Array(4), termina = () => { const gl = d.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, punto); };
/** Milisegundos por cuadro de n cuadros seguidos. */
function tanda(n, cuadro) { termina(); const a = performance.now(); for (let i = 0; i < n; i++) cuadro(i); const b = performance.now(); termina(); return [(performance.now() - a) / n, (b - a) / n]; }
async function mide(s) { const c = () => d.cuadro({ t: s, reloj: 40 + (mide.k = (mide.k || 0) + 1) / 60, d: 0 }), [uno] = tanda(2, c), n = entre(Math.round(META / uno), 3, 60), v = []; for (let i = 0; i < 3; i++) { await cede(); v.push(tanda(n, c)); } return { ms: medio(v.map(x => x[0])), pc: medio(v.map(x => x[1])) }; }
/** Lleva la cámara a un segundo y espera a que sus sombras estén completas. */
function lleva(s) { d.salto = true; for (let i = 0, bien = 0; i < 200 && bien < 6; i++) bien = d.cuadro({ t: s, reloj: 40, d: 0 }) && !d.obra ? bien + 1 : 0; d.calma = 0; }
/** Un segundo de vuelo alrededor de s, con todo lo que se rehace al avanzar: sombras y listas. */
async function volando(s) { const a = entre(s - .5, 0, d.dura - 1); lleva(a); let suma = 0, n = 0; while (n < 60) { const m = Math.min(6, 60 - n), [ms] = tanda(m, i => d.cuadro({ t: a + (n + i + 1) / 60, reloj: 40 + n / 60, d: 1 / 60 })); suma += ms * m; n += m; await cede(); } return suma / 60; }
const dice = (x, v) => { $("dice").textContent = x; if (v !== undefined) $("barra").value = v; };
async function autopsia() {
  const t0 = performance.now(); let guardia = null; try { guardia = await navigator.wakeLock?.request("screen"); } catch { /* sin permiso: no pasa nada */ }
  if (!d) {
    const [cfg, ruta] = await Promise.all(["escenas.json", "ruta.json"].map(async n => (await fetch(n)).json())); d = new Dia($("lienzo"), cfg, ruta); d.sinRed = e => { throw e; }; window.__d = d; dice("Cargando el vuelo…", 0);
    await d.carga(NIV[0]); while (d.partes < d.J.partes.length || d.cola.length) { d.cola.shift()?.(); dice(`Cargando el vuelo: parte ${d.partes} de ${d.J.partes.length}`, d.partes / d.J.partes.length * .1); await new Promise(r => setTimeout(r, 15)); }
  }
  const sal = { cuando: new Date().toISOString().slice(0, 16), pantalla: `${innerWidth}×${innerHeight} ×${devicePixelRatio.toFixed(2)}`, tarjeta: tarjeta(), niveles: {} }, pasos = NIV.length * SEG.length * (PARTES.length + 3); let hechos = 0; const va = x => dice(x, .1 + .9 * hechos++ / pasos);
  for (const n of NIV) {
    dice(`${TITULO[n]}: preparando sombreadores…`); await cede(); d.op = { ...LLAVES }; await d.carga(n); const base = d.pr, prog = {}; for (const [, o] of PARTES.filter(Boolean)) if (o.prog) prog[o.prog] = { ...base, ...await d.arma(d.receta(n, o.prog)) };
    const N = sal.niveles[n] = { escena: d.vivo.E.join("×"), seg: {} };
    for (const s of SEG) {
      const S = N.seg[s] = { todo: [], pc: [], partes: {} }, pone = async o => { const { prog: p, ...ll } = o, antes = d.op; if (TRUCOS) { d.op = { ...LLAVES, ...ll }; await d.carga(n); lleva(s); return; } d.op = { ...LLAVES, ...ll }; d.pr = p ? prog[p] : base; if (antes.muestras !== d.op.muestras || antes.escala !== d.op.escala) d.talla(true); };
      va(`${TITULO[n]} · segundo ${s} · volando`); await cede(); S.volando = await volando(s); lleva(s); const todo = async () => { await pone({}); va(`${TITULO[n]} · segundo ${s} · completo`); await cede(); const r = await mide(s); S.todo.push(r.ms); S.pc.push(r.pc); };
      await todo(); for (const p of PARTES) { if (!p) { await todo(); continue; } await pone(p[1]); va(`${TITULO[n]} · segundo ${s} · ${p[0].toLowerCase()}`); await cede(); S.partes[p[0]] = (await mide(s)).ms; } await todo(); S.triangulos = d.toca.n;
    }
  }
  sal.error = d.gl.getError(); sal.tardo = (performance.now() - t0) / 1000; guardia?.release?.(); return sal;
}
function tarjeta() { const gl = d.gl, e = gl.getExtension("WEBGL_debug_renderer_info"); return String(gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER)).replace(/^ANGLE \((.*)\)$/, "$1").replace(/, (OpenGL|Direct3D|D3D|Vulkan).*$/, "").slice(0, 60); }
const prom = l => l.reduce((a, b) => a + b, 0) / l.length, f1 = x => x.toFixed(1);
function pinta(sal) {
  const T = $("tablas"); T.replaceChildren(); let ruido = 0; const el = (e, x, c, en) => { const y = document.createElement(e); if (x !== undefined) y.textContent = x; if (c) y.className = c; en?.append(y); return y; };
  for (const [n, N] of Object.entries(sal.niveles)) {
    const t = el("table", undefined, "", T), cap = el("caption", `${TITULO[n]} `, "", t); el("span", `· escena de ${N.escena} puntos`, "", cap); const h = el("tr", undefined, "", el("thead", undefined, "", t)), S = Object.keys(N.seg); el("th", "Segundo", "", h); for (const s of S) el("th", s, "", h); const b = el("tbody", undefined, "", t);
    const fila = (x, v, c) => { const r = el("tr", undefined, c, b); el("th", x, "", r); return v.map(y => el("td", y, "", r)); }; const base = S.map(s => prom(N.seg[s].todo)); S.forEach(s => { const l = N.seg[s].todo; ruido = Math.max(ruido, (Math.max(...l) - Math.min(...l)) / 2); });
    fila("Volando, todo", S.map(s => f1(N.seg[s].volando)), "todo"); fila("Quieto, todo", base.map(f1), "todo corte"); const filas = PARTES.filter(Boolean).map(([p]) => [p, S.map((s, i) => N.seg[s].partes[p] - base[i])]), min = S.map((_, i) => Math.min(...filas.slice(0, 7).map(x => x[1][i])));
    filas.forEach(([p, v], j) => fila(p, v.map(x => (x > 0 ? "+" : "−") + f1(Math.abs(x)))).forEach((c, i) => { if (j < 7 && v[i] === min[i]) c.className = "mas"; else if (Math.abs(v[i]) < .3) c.className = "nada"; }));
  }
  const m = Math.floor(sal.tardo / 60), s = Math.round(sal.tardo % 60); $("pie").textContent = `Milisegundos por cuadro; 16.7 son 60 cuadros por segundo. ${TRUCOS ? "Las filas de abajo dicen cuánto cambia con ese ajuste: con + tarda más." : "Las filas de abajo dicen cuánto cambia al quitar esa parte; en naranja, la que más baja."} Variación entre medidas: ±${f1(ruido)}. ${sal.tarjeta}. Pantalla ${sal.pantalla}. Tardó ${m}:${String(s).padStart(2, "0")}.${sal.error ? ` Error de la tarjeta: ${sal.error}.` : ""}`;
}
if (TRUCOS) dice("Prueba de trucos: cambia un ajuste a la vez, en Alta y en Deluxe. Tarda unos minutos. No cambies de aplicación ni gires el celular.");
$("medir").onclick = async () => {
  $("medir").hidden = true; $("barra").hidden = false; if (!sirve()) return dice("Este aparato no puede dibujar el vuelo en 3D.");
  try { datos = window.__autopsia = await autopsia(); pinta(datos); $("inicio").hidden = true; $("sale").hidden = false; scrollTo(0, 0); } catch (e) { console.error(e); window.__falla = String(e?.stack || e); dice("No se pudo terminar la medición. Recarga la página e inténtalo otra vez."); }
};
$("otra").onclick = () => { $("sale").hidden = true; $("inicio").hidden = false; $("medir").onclick(); };
$("copia").onclick = async () => { const x = JSON.stringify(datos, (k, v) => typeof v === "number" ? +v.toFixed(2) : v); try { await navigator.clipboard.writeText(x); } catch { const a = document.createElement("textarea"); a.value = x; document.body.append(a); a.select(); document.execCommand("copy"); a.remove(); } $("copia").textContent = "Copiado"; setTimeout(() => { $("copia").textContent = "Copiar números"; }, 1500); };
$("lienzo").addEventListener("webglcontextlost", () => { dice("La tarjeta de video se detuvo. Recarga la página e inténtalo otra vez."); });
