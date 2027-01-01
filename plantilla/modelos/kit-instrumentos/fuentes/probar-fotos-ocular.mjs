// «Foto» en el ocular (Gato, 31 dic): si el aumento no tiene foto, avisa y el botón dice «Realista»; y la postura del diafragma según la platina. Cerca de un minuto. Con turno:
//   CARRIL=A node turno.mjs "probar-fotos-ocular" "ANCHO=433 node plantilla/modelos/kit-instrumentos/fuentes/probar-fotos-ocular.mjs"
//   ANCHO=360|433|1920 · CALIDAD=ligera|alta|deluxe · FUENTE=1 (sin armar) · FOTOS=carpeta
import { mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const AQUI = dirname(fileURLToPath(import.meta.url)), ANCHO = +(process.env.ANCHO || 433), ALTO = { 360: 740, 433: 872, 1920: 1080 }[ANCHO] || 872, PC = ANCHO >= 900, FOTOS = resolve(process.env.FOTOS || join(AQUI, "capturas-fotos")); mkdirSync(FOTOS, { recursive: true });
const A = await arrancar({ raiz: resolve(AQUI, "../../../interactivos"), salida: FOTOS, puerto: 8464, gpu: !process.env.SIN_GPU });
let mal = 0; const ok = (b, t, d = "") => { if (!b) mal++; console.log(`${b ? "  ok " : "  MAL"} ${t}${d !== "" ? ` · ${typeof d === "string" ? d : JSON.stringify(d)}` : ""}`); return b; };
const J = (e) => A.evalua(`JSON.stringify(${e})`).then((s) => JSON.parse(s ?? "null")), foto = async (n) => { await A.evalua("new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(1))))"); await A.foto(`fotos-${ANCHO}-${n}.png`); };
const hasta = async (e, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await A.evalua(`!!(${e})`)) return true; await A.w(60); } return false; }, llega = () => hasta("!__demo.viajando() && __demo.modo() !== 'viaje'", 9000);
const dicho = () => A.evalua("[...document.querySelectorAll('.om-dicho, .om-texto')].map((e) => e.textContent).join(' ')");
const NODO = { diafragma: "micro_diafragma_palanca", micro: "micro_tornillo_micro", laminilla: "micro_laminilla", interruptor: "micro_interruptor", ocular: "micro_ocular", intensidad: "micro_perilla_luz", revolver: "micro_revolver" };
const donde = (id) => J(`(() => { const D = __demo, l = D.tres().renderer.domElement, P = []; for (let y = 40; y < innerHeight - 10; y += 5) for (let x = 6; x < innerWidth - 6; x += 5) { if (document.elementFromPoint(x, y) !== l || D.parteEn(x, y) !== ${JSON.stringify(NODO[id])}) continue; const c = D.controlEn(x, y); if (${JSON.stringify(id)} !== "ocular" && c !== ${JSON.stringify(id)} && c !== "huella") continue; P.push([x, y]); } if (!P.length) return null; const m = P.reduce((a, p) => [a[0] + p[0] / P.length, a[1] + p[1] / P.length], [0, 0]); return P.sort((a, b) => Math.hypot(a[0] - m[0], a[1] - m[1]) - Math.hypot(b[0] - m[0], b[1] - m[1]))[0]; })()`);
const pulsaSoltar = async () => { const r = await J("(() => { const b = [...document.querySelectorAll('.om-abajo button')].find((x) => x.getClientRects().length && x.textContent.trim() === 'Soltar'), q = b.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; })()"); await A.toque(...r, 0); };
const prepara = async (k) => { await A.evalua(`(() => { const D = __demo, E = D.E; E.luz = true; D.objetos().aLaPlatina(); E.laminilla = true; E.lam = 0; E.pinza = 0; E.aceite = false; E.rev = E.revVis = ${k === 3 ? 1 : 0}; E.platina = -0.008; E.micro = 0; E.intensidad = 0.6; E.diafragma = 0.5; E.carroX = E.carroY = 0; D.cambio(); D.ojos().irAPaso(${k}); return 1; })()`); await llega(); await A.w(300); };
try {
  await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1&calidad=${process.env.CALIDAD || "alta"}${process.env.FUENTE ? "&fuente" : ""}`, { ancho: ANCHO, alto: ALTO, movil: !PC, dpr: PC ? 1 : 2, listo: "!!window.__demo?.ojos?.()?.P.activa" });
  await hasta("__demo.ojos().D.lista", 15000); await A.w(500); console.log(`— ${ANCHO}×${ALTO}`);
  const boton = () => A.evalua("document.getElementById('o-estilo-txt').textContent"), lente = async (k) => { await A.evalua(`(__demo.E.rev = __demo.E.revVis = ${k}, __demo.cambio(), 1)`); await A.w(1300); };
  const entra = async (m) => { await prepara(4); await A.evalua(`(__demo.ponerMuestra("${m}"), 1)`); await A.w(900); };
  // «Llévala a la platina»: luz en su lugar, sin silueta en la platina, y la mano que señala junto a la laminilla. Luego, cómo baja sola, cuadro por cuadro
  await A.evalua("(__demo.E.luz = true, __demo.cambio(), __demo.ojos().irAPaso(2), 1)"); await llega(); await A.w(500); await A.evalua("(__demo.objetos().M.tomar('laminilla'), 1)"); await A.w(2600);
  { const d = await J("(() => { const a = document.querySelector('.om-ayuda').getBoundingClientRect(), s = document.querySelector('[data-senal]'); return { frase: document.querySelector('.om-dicho').textContent, ayuda: !document.querySelector('.om-ayuda').hasAttribute('data-fuera'), en: [Math.round(a.left), Math.round(a.top)], senal: s?.dataset.senal, trazo: s?.querySelector('path')?.getAttribute('d')?.length }; })()");
    ok(d.ayuda && d.senal === "destino" && d.trazo < 20, "con la laminilla en la mano: sale la mano que señala y la platina no lleva silueta", d); await foto("la-tienes"); }
  await A.evalua("((m) => { __demo.objetos().M.llevar(m[0], m[2]); return 1; })(__demo.metaLaminilla())"); await A.w(1400); await foto("baja-0"); await pulsaSoltar(); for (let k = 1; k <= 12; k++) { await A.foto(`fotos-${ANCHO}-baja-${k}.png`); } await hasta("__demo.E.laminilla", 5000); ok(await J("__demo.E.lamEn") === "platina", "al soltarla baja sola y queda puesta"); await foto("baja-fin");
  // el diafragma: la postura de siempre, y la de C solo si al tomarlo la platina está hasta abajo. A media acción no cambia
  for (const [n, y, abajo] of [["enfocada", -0.0005, false], ["hasta-abajo", -0.02, true]]) {
    await prepara(4); await A.evalua(`(__demo.E.platina = ${y}, __demo.cambio(), 1)`); await A.w(500);
    const p = await donde("diafragma"); if (!ok(!!p, `se ve el diafragma con la platina ${n}`, { platina: await J("__demo.E.platina") })) continue;
    const eje = () => J("__demo.ojos().diafragmaAbajo()"); await A.puntero("abajo", ...p); for (let k = 1; k <= 6; k++) { await A.puntero("mover", p[0] + 5 * k, p[1]); await A.w(60); } await A.w(500);
    const a = await eje(); ok(a === abajo, `platina ${n}: ${abajo ? "la postura nueva de C" : "la postura de antes"}`, { abajo: a }); await foto(`diafragma-${n}`);
    await A.evalua(`(__demo.E.platina = ${abajo ? -0.0005 : -0.02}, __demo.cambio(), 1)`); for (let k = 1; k <= 4; k++) { await A.puntero("mover", p[0] + 30 - 4 * k, p[1]); await A.w(60); } ok(await eje() === abajo, "a media acción no cambia", { abajo: await eje() }); await A.puntero("arriba", p[0] + 14, p[1]); await A.w(900);
  }
  // las fotos
  await entra("cebolla"); await A.evalua("(__demo.E.platina = -0.0001, __demo.E.micro = 0.0001, __demo.cambio(), __demo.abrirOcular(), 1)"); await hasta("__demo.modo() === 'ocular'", 8000); await llega(); await lente(1);
  for (let k = 0; k < 4 && await A.evalua("__demo.vistaEstilo()") !== "foto"; k++) { await A.evalua("(document.getElementById('o-estilo-txt').closest('button').click(), 1)"); await A.w(900); }
  ok(await A.evalua("__demo.vistaEstilo()") === "foto" && await boton() === "Foto", "cebolla a 10×, en Foto: el botón dice «Foto»", await boton());
  const dice = async (r) => { for (let k = 0; k < 40 && !r.test(await dicho()); k++) await A.w(120); return r.test(await dicho()); };
  await lente(0); await dice(/A 4× no hay/); ok(await boton() === "Realista" && /A 4× no hay foto\. Esto es Realista/.test(await dicho()), "a 4× no hay foto: avisa y el botón dice «Realista»", { boton: await boton(), dicho: await dicho() }); await foto("sin-foto");
  await lente(2); await dice(/Es otra cebolla/); ok(await boton() === "Foto" && /Es otra cebolla/.test(await dicho()), "a 40×: «Foto» otra vez y su frase", { boton: await boton(), dicho: await dicho() });
  for (const [m, k, r, n] of [["maguey", 2, /Es un molde: no copia el color/, "el molde de maguey a 40×"], ["sangre", 2, /teñida con Wright/, "la sangre a 40×"], ["sangre", 1, /A 10× no hay foto/, "la sangre a 10×, sin foto"]]) {
    await A.evalua(`(__demo.ponerMuestra("${m}"), 1)`); await A.w(700); await lente(k); await dice(r); ok(r.test(await dicho()) && await boton() === (/sin foto/.test(n) ? "Realista" : "Foto"), n, { boton: await boton(), dicho: await dicho() }); await foto(`${m}-${k}`); }
  ok((await J("window.__errores || []")).length === 0, "sin errores en la página", await J("window.__errores || []"));
} catch (err) { mal++; console.log("  MAL se cortó:", err.message); }
console.log(mal ? `${mal} MAL` : "TODO BIEN"); A.cerrar(); process.exit(mal ? 1 : 0);
