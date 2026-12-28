// Siempre hay salida (G, 28 dic): cada control empieza al mínimo, a la mitad y al máximo, y la práctica se termina solo con el dedo. Con turno:
//   CARRIL=A node turno.mjs "probar-salidas" "ANCHO=433 node plantilla/modelos/kit-instrumentos/fuentes/probar-salidas.mjs"
//   ANCHO=360|433|1920 · CALIDAD=ligera|alta · MODO=mano|zurdo · FUENTE=1 (sin armar) · FOTOS=carpeta · SOLO=macro,micro (de cuáles)
// También: tocar la platina dice con qué se sube, y pellizcar la imagen no corre la muestra.
import { mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const AQUI = dirname(fileURLToPath(import.meta.url)), ANCHO = +(process.env.ANCHO || 433), MODO = process.env.MODO || "mano", ALTO = { 360: 740, 433: 872, 1920: 1080 }[ANCHO] || 872, PC = ANCHO >= 900, FOTOS = resolve(process.env.FOTOS || join(AQUI, "capturas-dedo")); mkdirSync(FOTOS, { recursive: true });
const A = await arrancar({ raiz: resolve(AQUI, "../../../interactivos"), salida: FOTOS, puerto: 8462, gpu: !process.env.SIN_GPU });
let mal = 0; const ok = (b, t, d = "") => { if (!b) mal++; console.log(`${b ? "  ok " : "  MAL"} ${t}${d !== "" ? ` · ${typeof d === "string" ? d : JSON.stringify(d)}` : ""}`); return b; };
const J = (e) => A.evalua(`JSON.stringify(${e})`).then((s) => JSON.parse(s ?? "null")), hasta = async (e, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await A.evalua(`!!(${e})`)) return true; await A.w(60); } return false; }, llega = () => hasta("!__demo.viajando() && __demo.modo() !== 'viaje'");
const dicho = () => A.evalua("[...document.querySelectorAll('.om-dicho, .om-texto')].map((e) => e.textContent).join(' ')");
const MITAD = { macro: MODO === "zurdo" ? 1 : -1, micro: -1 };      // en el ocular, el chico va a la izquierda para todos
/** un punto vacío de ese lado, con lugar para arrastrar */
const vacio = (lado) => J(`(() => { const D = __demo, l = D.tres().renderer.domElement, P = []; for (let y = innerHeight * 0.3; y < innerHeight - 130; y += 14) for (let x = 10; x < innerWidth - 10; x += 14) if ((${lado} < 0 ? x < innerWidth * 0.42 : x > innerWidth * 0.7) && document.elementFromPoint(x, y) === l && !D.controlEn(x, y) && !D.parteEn(x, y)) P.push([x, y]); return P[P.length >> 1] || null; })()`);
const boton = (t) => J(`(() => { const b = document.querySelector('.om-decide:not([data-fuera] *)'); if (!b || !b.textContent.includes('${t}')) return null; const r = b.getBoundingClientRect(); return r.width ? [r.left + r.width / 2, r.top + r.height / 2] : null; })()`);
const VE = "({ paso: __demo.ojos().paso(), pl: __demo.E.platina, mi: __demo.E.micro, guardada: __demo.ojos().P.guardada, frase: document.querySelector('.om-frase')?.textContent || '' })";
const LIM = { macro: ["platina", -0.02, -0.01, 0.002], micro: ["micro", -0.0003, 0, 0.0003], intensidad: ["intensidad", 0, 0.5, 1], diafragma: ["diafragma", 0, 0.5, 1], carroX: ["carroX", -0.025, 0, 0.025], carroY: ["carroY", -0.015, 0, 0.015], revolver: ["rev", 0, 1, 3] };
async function arrastra(lado, px) { const p = await vacio(lado); if (!p) return false; await A.arrastrar(p[0], p[1], 0, px, 8, 25); await A.w(150); return true; }
async function juega(nombre, campo, valor) {
  await A.evalua(`(() => { const D = __demo, E = D.E; E.luz = true; D.objetos().aLaPlatina(); E.laminilla = true; E.lam = 0; E.pinza = 0; E.rev = E.revVis = 0; E.platina = -0.008; E.micro = -0.0003; E.intensidad = 0.6; E.diafragma = 0.5; E.carroX = E.carroY = 0.0005; E.${campo} = ${valor}; ${campo === "rev" ? "E.revVis = E.rev;" : ""} D.ojos().P.guardada = false; D.cambio(); D.ojos().irAPaso(4); return 1; })()`); await llega(); await A.w(250);
  const px = { macro: 0, micro: 0 }, por = []; let v;
  for (let k = 0; k < 34; k++) {
    v = await J(VE); if (por.at(-1) !== v.paso) por.push(v.paso);
    if (v.guardada) break;
    if (v.paso === "objetivo") { const p = await J("__demo.pantallaControl('revolver')"); if (p) await A.toque(p.x, p.y, 100); await hasta("__demo.ojos().paso() !== 'objetivo'", 2200); await llega(); continue; }
    if (v.paso === "platina") { const b = await boton("Mirar"); if (b) { await A.toque(...b, 300); await hasta("__demo.modo() === 'ocular' && !__demo.viajando()", 5000); await A.w(500); continue; } const f = 0.0000 - v.pl, d = Math.sign(f) * Math.max(14, Math.min(130, Math.abs(f) / 0.0000769)); px.macro += Math.abs(d); if (!(await arrastra(MITAD.macro, -d))) { por.push("sin lugar vacío"); break; } continue; }
    if (v.paso === "enfocar" && /Se ve oscuro/.test(v.frase)) { const de = (s) => J(`(() => { const r = document.querySelector('${s}').getBoundingClientRect(); return r.width ? [r.left, r.top + r.height / 2, r.width] : null; })()`), s = await de(".om-sol"); if (!s) { por.push("no se ve el botón de sol"); break; } await A.toque(s[0] + s[2] / 2, s[1], 300); await A.w(400); const q = await de(".om-luz input[data-de=luz]"), va = await J("__demo.E.intensidad"); if (!q) { por.push("el sol no abre"); break; } if (process.env.FOTOS) await A.foto(`falta-luz-${MODO}-${ANCHO}.png`); por.push("sol"); const x = (k) => q[0] + 12 + k * (q[2] - 24); await A.arrastrar(x(va), q[1], x(0.9) - x(va), 0, 8, 25); await A.w(300); await A.toque(s[0] + s[2] / 2, s[1], 300); await A.w(500); continue; }
    if (v.paso === "enfocar") { const sale = /Regresa al 4×/.test(v.frase) ? await J("(() => { const r = document.querySelector('.om-esquina').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()") : null; if (sale) { await A.toque(...sale, 300); await hasta("__demo.modo() === 'normal' && !__demo.viajando()", 5000); await A.w(400); continue; } if (/Ya se ve/.test(v.frase)) { await A.w(700); continue; } const b = await boton("Guardar"); if (b) { if (process.env.FOTOS) await A.foto(`salida-${MODO}-${ANCHO}-${nombre}.png`); await A.toque(...b, 300); await hasta("__demo.ojos().P.guardada", 4000); continue; } const f = -v.pl - v.mi, d = Math.sign(f) * (Math.abs(v.pl) > 0.00024 ? 30 : Math.abs(f) > 0.0002 ? 45 : 12); px.micro += Math.abs(d); if (!(await arrastra(MITAD.micro, -d))) { por.push("sin lugar vacío"); break; } continue; }
    await A.w(400);
  }
  v = await J(VE); ok(v.guardada, `${nombre}: se termina`, { pasos: por.join(" → "), px: { macro: Math.round(px.macro), micro: Math.round(px.micro) }, ...(v.guardada ? {} : { frase: v.frase, platina_mm: v.pl * 1000, micro_mm: v.mi * 1000 }) });
  if (await A.evalua("__demo.modo() === 'ocular'")) { await A.evalua("(__demo.cerrarOcular(), 1)"); await hasta("__demo.modo() === 'normal'", 5000); await llega(); }
}
try {
  await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1&calidad=${process.env.CALIDAD || "alta"}${process.env.FUENTE ? "&fuente" : ""}${MODO === "zurdo" ? "&zurdo=1" : ""}`, { ancho: ANCHO, alto: ALTO, movil: !PC, dpr: PC ? 1 : 2, listo: "!!window.__demo?.ojos?.()?.P.activa" });
  await hasta("__demo.ojos().D.lista", 15000); await A.w(600); console.log(`— ${MODO} · ${ANCHO}×${ALTO}`);
  const SOLO = process.env.SOLO?.split(","); for (const [c, [campo, ...tres]] of Object.entries(LIM)) if (!SOLO || SOLO.includes(c)) for (const [k, x] of tres.entries()) await juega(`${c}-${["minimo", "mitad", "maximo"][k]}`, campo, x);
  // tocar la platina: dice con qué se sube
  await A.evalua("(__demo.ojos().P.guardada = false, __demo.E.rev = __demo.E.revVis = 0, __demo.E.luz = true, __demo.E.platina = -0.008, __demo.cambio(), __demo.ojos().irAPaso(4), 1)"); await llega(); await A.w(900);
  { const p = await J("(() => { const D = __demo, l = D.tres().renderer.domElement, P = []; for (let y = 60; y < innerHeight - 20; y += 6) for (let x = 8; x < innerWidth - 8; x += 6) if (document.elementFromPoint(x, y) === l && D.parteEn(x, y) === 'micro_platina' && [[0, 0], [26, 0], [-26, 0], [0, 26], [0, -26]].every(([a, b]) => !D.controlEn(x + a, y + b))) P.push([x, y]); return P[P.length >> 1] || null; })()"); if (!p) ok(false, "no se encontró la platina"); else { await A.toque(p[0], p[1], 300); const d = await dicho(); ok(/se mueve con el tornillo grande/i.test(d), "tocar la platina dice con qué se sube", { d, p, paso: await A.evalua("__demo.ojos().paso()"), parte: await A.evalua(`__demo.parteEn(${p})`) }); await A.foto(`platina-${MODO}-${ANCHO}.png`); } }
  // pellizcar la imagen
  await A.evalua("(__demo.E.platina = -0.0001, __demo.E.carroX = 0.0005, __demo.E.carroY = 0.0005, __demo.cambio(), __demo.abrirOcular(), 1)"); await hasta("__demo.modo() === 'ocular' && !__demo.viajando()", 6000); await A.w(900);
  { const r = await J("(() => { const q = document.querySelector('.om-campo canvas').getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2, q.width]; })()"), a = await J("[__demo.E.carroX, __demo.E.carroY]"), T = (type, n) => A.cdp("Input.dispatchTouchEvent", { type, touchPoints: n === null ? [] : [{ x: r[0] - 30 - n, y: r[1] + n, id: 1 }, { x: r[0] + 30 + n, y: r[1] - n, id: 2 }] });
    await A.cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: r[0] - 30, y: r[1], id: 1 }] }); await A.cdp("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: r[0] - 38, y: r[1] + 6, id: 1 }] }); await A.w(40); await T("touchStart", 8); for (let n = 1; n <= 8; n++) { await T("touchMove", 8 + n * 6); await A.w(30); } await T("touchEnd", null); await A.w(250);
    const b = await J("[__demo.E.carroX, __demo.E.carroY]"), d = await dicho(); ok(a.every((x, k) => Math.abs(x - b[k]) < 1e-9), "pellizcar no corre la muestra", [a, b]); ok(/cambia de objetivo/i.test(d), "y dice cómo se ve más de cerca", d); await A.foto(`pellizco-${MODO}-${ANCHO}.png`);
    await A.arrastrar(r[0], r[1], -40, 0, 8, 30); ok(Math.abs(await A.evalua("__demo.E.carroX") - a[0]) > 1e-6, "después, con un dedo, la muestra vuelve a moverse"); }
  ok((await J("window.__errores || []")).length === 0, "sin errores en la página", await J("window.__errores || []"));
} catch (err) { mal++; console.log("  MAL se cortó:", err.message); }
console.log(mal ? `${mal} MAL` : "TODO BIEN"); A.cerrar(); process.exit(mal ? 1 : 0);
