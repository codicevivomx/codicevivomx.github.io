// grabar-dinamometro-molde.mjs — la práctica de principio a fin en video, en un celular de 433 × 961, con su sonido y a paso de persona: lee cada texto
// antes de tocar. A propósito cuelga de más, olvida el cero y falla una lectura, para que se vea qué pasa. El círculo blanco es el dedo: lo pone este guion.
// Deja el video, los sonidos que tocó cada quien con su fuerza (sonidos.json) y una hoja de cuadros de cada movimiento, para revisarlos uno por uno.
//   CARRIL=D node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "grabar-dinamometro-molde" "node plantilla/modelos/dinamometro-molde/fuentes/grabar-dinamometro-molde.mjs <carpeta>"
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), SALIDA = process.argv[2] || join(tmpdir(), "carril-D", "video-dinamometro"), CUADROS = join(SALIDA, "cuadros");
mkdirSync(CUADROS, { recursive: true });
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8073, gpu: true }), J = async (x) => JSON.parse(await A.evalua(`JSON.stringify(${x})`));
const errores = [], hasta = async (c, ms, que) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await A.evalua(c).catch(() => false)) return; await A.w(60); } throw new Error("no llegó: " + que); };
// lo que sale por la bocina se graba aparte, sin cambiarlo; y el dedo se dibuja encima de todo
await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: `(() => { window.__cuando = []; for (const [k, q] of [["__sonidos", "suena"], ["__vibraciones", "vibra"]]) { const l = window[k] = []; l.push = function (x) { window.__cuando.push([Date.now(), q, x]); return Array.prototype.push.call(l, x); }; } const con = AudioNode.prototype.connect; AudioNode.prototype.connect = function (a, ...r) { if (a instanceof AudioDestinationNode && !window.__graba) { const s = this.context.createMediaStreamDestination(), g = new MediaRecorder(s.stream, { audioBitsPerSecond: 160000 }); window.__trozos = []; g.ondataavailable = (e) => window.__trozos.push(e.data); g.onstart = () => { window.__audioDesde = Date.now(); }; window.__graba = g; con.call(this, s); g.start(1000); } return con.call(this, a, ...r); };
  addEventListener("DOMContentLoaded", () => { const d = document.createElement("div"); d.style.cssText = "position:fixed;left:0;top:0;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:#ffffff66;border:3px solid #fff;box-shadow:0 0 0 2px #0008;z-index:99999;pointer-events:none;opacity:0;transition:opacity .18s"; document.body.append(d);
    const pon = (e) => { d.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)"; d.style.opacity = 1; }; for (const t of ["pointerdown", "pointermove"]) addEventListener(t, pon, true); for (const t of ["pointerup", "pointercancel"]) addEventListener(t, () => { d.style.opacity = 0; }, true); }); })();` });
await A.abrir("interactivos/dinamometro-molde/index.html?calidad=alta&seguir=0&conoce=0", { ancho: 433, alto: 961, movil: true, dpr: 2, listo: "window.__pieza?.abierta === true" });

const cuadros = [], marcas = [], t0 = Date.now(); let vivo = true;
A.escuchar((m) => {                                                       // cada cuadro que Chrome pinta, con su hora
  if (m.method !== "Page.screencastFrame") return; A.cdp("Page.screencastFrameAck", { sessionId: m.params.sessionId }); if (!vivo) return;
  const f = `c${String(cuadros.length).padStart(5, "0")}.jpg`; writeFileSync(join(CUADROS, f), Buffer.from(m.params.data, "base64")); cuadros.push({ t: m.params.metadata.timestamp * 1000, f });
});
await A.cdp("Page.startScreencast", { format: "jpeg", quality: 80, maxWidth: 866, maxHeight: 1922, everyNthFrame: 2 });
const marca = (n) => marcas.push({ n, t: Date.now() }), paso = () => A.evalua("__pieza.motores.Tlamatini.id"), llega = (id, ms = 20000) => hasta(`__pieza.motores.Tlamatini.id === "${id}"`, ms, id), quieta = () => hasta("!__pieza.motores.Tlahcuilo.moviendo", 6000, "la cámara");
/** lo que tarda un alumno en leer lo que dice la pantalla: unas 3 palabras por segundo, y un momento para mirar */
const lee = async (extra = 900) => { await quieta(); const n = await A.evalua('(titulo.textContent + " " + texto.textContent).trim().split(/\\s+/).length'); await A.w(n * 330 + extra); };
const centro = (s) => J(`(() => { const r = document.querySelector("${s}").getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, r.width]; })()`), meta = (id, a) => J(`(() => { const p = __pieza.motores.propio; return p.px(p.base("${id}", "${a}")); })()`);
const lleva = async (a, b, ms = 900) => { const n = Math.round(ms / 24), s = (k) => k * k * (3 - 2 * k); await A.puntero("abajo", a[0], a[1]); await A.w(180); for (let k = 1; k <= n; k++) { await A.puntero("mover", a[0] + (b[0] - a[0]) * s(k / n), a[1] + (b[1] - a[1]) * s(k / n)); await A.w(14); } await A.w(160); await A.puntero("arriba", b[0], b[1]); };
const toca = async (s) => { const c = await centro(s); await A.puntero("abajo", c[0], c[1]); await A.w(110); await A.puntero("arriba", c[0], c[1]); await A.w(200); };
const alCero = async () => { for (let k = 0; k < 6 && Math.abs(await A.evalua("__pieza.E.cero_mm")) > 0.4; k++) { const c = await centro("#tuerca"), d = Math.max(-115, Math.min(115, -(await A.evalua("__pieza.E.cero_mm")) * 38)); await lleva([c[0] - d / 2, c[1]], [c[0] + d / 2, c[1]], 850); await A.w(260); } };
const pone = async (v) => {
  const id = await A.evalua("__pieza.motores.lectura.lee.control"), [max, u] = await J(`(() => { const m = __pieza.datos.variables.find((x) => x.id === "${id}").max; return [m, Math.min(16, Math.max(9, 900 / (m / 0.1)))]; })()`), c = await centro(".pz-lee-cinta"); void max;
  for (let k = 0; k < 9; k++) { const d = (v - await A.evalua("__pieza.E." + id)) / 0.1 * u; if (Math.abs(d) < u * 2.5) break; const m = Math.max(-250, Math.min(250, d)); await lleva([c[0] + m / 2, c[1]], [c[0] - m / 2, c[1]], 620); await A.w(160); }
  for (let k = 0; k < 8; k++) { const q = Math.round((v - await A.evalua("__pieza.E." + id)) / 0.1); if (!q) break; await toca(q > 0 ? ".pz-lee-num + .pz-lee-boton" : ".pz-lee-boton"); await A.w(220); }
};
const deVerdad = async (que) => Math.round((await J("__pieza.estado()." + que)) * 10) / 10;

try {
  marca("abre"); await lee(1400); await toca("#sigue"); marca("se-acerca"); await llega("cero"); await lee(1200); marca("sin-ajustar"); await toca("#sigue"); await llega("cuelga_aluminio"); await lee();
  marca("pasarse"); await lleva(await centro("#mano2"), await meta("pesa_1kg", "gancho"), 1300); await llega("quita_pesa"); await lee(); marca("quita-pesa"); await lleva(await centro("#mano"), await meta("pesa_1kg", "mesa"), 1200); await llega("arregla_cero"); await lee(); marca("tuerca"); await alCero(); await llega("cuelga_aluminio");
  await A.evalua('__pieza.poner("cero_mm", 6, "reinicio")'); await lee(300);      // para enseñar también el cero olvidado: el disco vuelve a quedar corrido
  marca("aluminio"); await lleva(await centro("#mano"), await meta("aluminio", "gancho"), 1200); await llega("lee_aluminio"); marca("lee-aluminio"); await lee(1500); let v = await deVerdad("marca_N");
  marca("dos-dedos"); const z = await J("(() => { const h = __pieza.motores.Tlahcuilo.hueco(); return [h.x + h.w / 2, h.y + h.h / 2]; })()"); await A.pellizco(z[0], z[1], 100, 210, 26); await A.w(1300); await A.pellizco(z[0], z[1], 210, 100, 26); await A.w(500);
  await pone(+(v - 0.4).toFixed(1)); marca("falla"); await toca("#sigue"); await lee(900); await pone(v); marca("bien"); await toca("#sigue"); await llega("quita_aluminio"); await lee(300); marca("quita-aluminio"); await lleva(await centro("#mano"), await meta("aluminio", "mesa"), 1100); await llega("descubre_cero"); await lee(900); marca("tuerca-otra"); await alCero();
  await llega("cuelga_aluminio"); await lee(300); await lleva(await centro("#mano"), await meta("aluminio", "gancho"), 1100); await llega("lee_aluminio"); await lee(500); v = await deVerdad("marca_N"); await pone(v); await toca("#sigue");
  await llega("predice_peso"); await lee(1500); marca("predice"); const y = (q) => J(`__pieza.motores.propio.enEscala('marca_peso', ${q}).der`); await lleva(await y(1), await y(1.5), 1100); await llega("cuelga_laton"); await lee(500); marca("laton"); await lleva(await centro("#mano"), await meta("laton", "gancho"), 1200); await llega("lee_laton"); await lee(700); v = await deVerdad("marca_N"); await pone(v); marca("bien-laton"); await toca("#sigue");
  await llega("compara_peso"); marca("compara"); await lee(2500); await hasta("!document.querySelector('#app[data-calma]')", 5000, "la interfaz"); await A.w(400); await toca("#sigue"); await llega("predice_masa"); await lee(2200); await toca("#opciones button"); await llega("al_platillo"); await lee(500); marca("platillo"); await lleva(await centro("#mano"), await meta("laton", "platillo"), 1300); await llega("equilibra"); marca("equilibra"); await lee(900);
  const desliza = async (id, a, ms) => { const p = await J(`__pieza.motores.propio.enPesita("${id}")`), [l, m, de] = await J(`[__pieza.motores.propio.largoPx(), __pieza.motores.propio.BRAZOS.${id}.max, __pieza.E.${id}]`); await lleva(p, [p[0] + (a - de) / m * l, p[1]], ms); };
  await desliza("jinete_500", 200, 1300); await A.w(1100); await desliza("jinete_10", 5.4, 1000); await A.w(900); await desliza("jinete_10", 7.1, 900); await llega("lee_masa", 40000); marca("lee-masa"); await lee(1300); v = await deVerdad("jinete_10"); await pone(v); await toca("#sigue"); await llega("compara_masa"); marca("compara-masa"); await lee(2600); await toca("#sigue"); await llega("fin"); marca("fin"); await lee(1800); await toca("#sigue"); await A.w(2600);
} catch (e) { errores.push(String(e.message || e)); console.log("  MAL se cortó en", await paso().catch(() => "?"), e.message); }
marca("termina"); vivo = false; await A.cdp("Page.stopScreencast"); const seg = (Date.now() - t0) / 1000; await A.w(200);
const audio = await A.evalua(`new Promise((ok) => { const g = window.__graba; if (!g) return ok(""); g.onstop = () => { const f = new FileReader(); f.onload = () => ok(String(f.result).split(",")[1]); f.readAsDataURL(new Blob(window.__trozos)); }; g.stop(); })`), desde = await A.evalua("window.__audioDesde || 0"), vibra = await J("window.__vibraciones || []"), cuando = await J("window.__cuando");
if (audio) writeFileSync(join(SALIDA, "audio.webm"), Buffer.from(audio, "base64"));
ok2(!A.consola.filter((x) => /ERROR|error|HTTP/.test(x)).length, "sin errores en la consola " + A.consola.slice(0, 3).join(" | ")); ok2(!!audio, "el sonido se grabó"); ok2(vibra.length > 3, `vibró ${vibra.length} veces`); A.cerrar();
function ok2(c, t) { console.log(c ? "  ok " : "  MAL", t); if (!c) errores.push(t); }

cuadros.sort((a, b) => a.t - b.t);                                        // Chrome a veces los entrega en desorden
writeFileSync(join(SALIDA, "lista.txt"), cuadros.map((c, k) => `file 'cuadros/${c.f}'\nduration ${(((cuadros[k + 1]?.t ?? c.t + 200) - c.t) / 1000).toFixed(6)}`).join("\n"));
writeFileSync(join(SALIDA, "sonidos.json"), JSON.stringify(cuando.map(([t, q, x]) => ({ s: +((t - cuadros[0].t) / 1000).toFixed(2), [q]: x }))).replaceAll("},", "},\n"));
writeFileSync(join(SALIDA, "marcas.json"), JSON.stringify(marcas.map((m) => ({ n: m.n, s: +((m.t - cuadros[0].t) / 1000).toFixed(2) })), null, 1));
const corre = (...a) => { const r = spawnSync("ffmpeg", ["-y", "-v", "error", ...a], { cwd: SALIDA, encoding: "utf8" }); if (r.status) { errores.push("ffmpeg"); console.log("  MAL ffmpeg", (r.stderr || "").slice(0, 400)); } };
const corrido = desde ? (desde - cuadros[0].t) / 1000 : 0;
corre("-f", "concat", "-safe", "0", "-i", "lista.txt", ...(audio ? ["-itsoffset", corrido.toFixed(3), "-i", "audio.webm"] : []), "-vf", "fps=30,scale=720:-2", "-c:v", "libx264", "-preset", "veryfast", "-crf", "25", "-pix_fmt", "yuv420p", ...(audio ? ["-af", "aresample=async=1:first_pts=0", "-c:a", "aac", "-b:a", "128k"] : []), "-movflags", "+faststart", "video.mp4");
// ¿se oyó cada sonido cuando pasó? el pico de la grabación, justo después de pedirlo
if (audio) {
  const pcm = spawnSync("ffmpeg", ["-v", "error", "-i", "video.mp4", "-ac", "1", "-ar", "8000", "-f", "f32le", "-"], { cwd: SALIDA, maxBuffer: 1e9 }).stdout, d = new Float32Array(pcm.buffer.slice(pcm.byteOffset, pcm.byteOffset + (pcm.length & ~3))), G = {};
  for (const [t, q, x] of cuando) if (q === "suena") { const s = (t - cuadros[0].t) / 1000; let m = 1e-5; for (let i = Math.max(0, Math.round((s - 0.05) * 8000)); i < (s + 0.35) * 8000; i++) m = Math.max(m, Math.abs(d[i] || 0)); (G[x] ||= []).push(20 * Math.log10(m)); }
  for (const [k, v] of Object.entries(G)) { const mudos = v.filter((b) => b < -45).length; ok2(!mudos, `${k}: ${v.length} veces, de ${Math.min(...v).toFixed(0)} a ${Math.max(...v).toFixed(0)} dB${mudos ? ` — ${mudos} no se oyeron` : ""}`); }
}
console.log(`     ${cuadros.length} cuadros en ${seg.toFixed(0)} s (${(cuadros.length / seg).toFixed(1)} por segundo) · el audio empieza en ${corrido.toFixed(1)} s`);
console.log(errores.length ? `\n${errores.length} MAL` : "\nTODO BIEN"); process.exit(errores.length ? 1 : 0);
