// Explorar siempre (Gato, 31 dic): durante un paso se mueve cualquier cosa, la guía espera y «Seguir con la práctica» la retoma. Cerca de un minuto. Con turno:
//   CARRIL=A node turno.mjs "probar-explorar" "ANCHO=433 node plantilla/modelos/kit-instrumentos/fuentes/probar-explorar.mjs"
//   ANCHO=360|433|1920 · CALIDAD=ligera|alta|deluxe · FUENTE=1 (sin armar) · FOTOS=carpeta
import { mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const AQUI = dirname(fileURLToPath(import.meta.url)), ANCHO = +(process.env.ANCHO || 433), ALTO = { 360: 740, 433: 872, 1920: 1080 }[ANCHO] || 872, PC = ANCHO >= 900, FOTOS = resolve(process.env.FOTOS || join(AQUI, "capturas-explorar")); mkdirSync(FOTOS, { recursive: true });
const A = await arrancar({ raiz: resolve(AQUI, "../../../interactivos"), salida: FOTOS, puerto: 8463, gpu: !process.env.SIN_GPU });
let mal = 0; const ok = (b, t, d = "") => { if (!b) mal++; console.log(`${b ? "  ok " : "  MAL"} ${t}${d !== "" ? ` · ${typeof d === "string" ? d : JSON.stringify(d)}` : ""}`); return b; };
const J = (e) => A.evalua(`JSON.stringify(${e})`).then((s) => JSON.parse(s ?? "null")), foto = async (n) => { await A.evalua("new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(1))))"); await A.foto(`explorar-${ANCHO}-${n}.png`); };
const hasta = async (e, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await A.evalua(`!!(${e})`)) return true; await A.w(60); } return false; }, llega = () => hasta("!__demo.viajando() && __demo.modo() !== 'viaje'", 9000);
const paso = () => A.evalua("__demo.ojos().paso()"), explora = () => A.evalua("__demo.ojos().P.explora"), dicho = () => A.evalua("[...document.querySelectorAll('.om-dicho, .om-texto')].map((e) => e.textContent).join(' ')");
const BOT = "[...document.querySelectorAll('.om-abajo > :not([data-fuera]) button')].filter((b) => b.getClientRects().length && b.textContent.trim())", botones = () => A.evalua(`${BOT}.map((b) => b.textContent).join('|')`);
const pulsa = async (t) => { await hasta(`${BOT}.some((b) => b.textContent.trim() === ${JSON.stringify(t)})`, 4000); await A.w(350); const r = await J(`(() => { const b = ${BOT}.find((x) => x.textContent.trim() === ${JSON.stringify(t)}); if (!b) return null; const q = b.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; })()`); if (!r) return ok(false, `está el botón «${t}»`, await botones()); await A.toque(...r); return true; };
const NODO = { diafragma: "micro_diafragma_palanca", micro: "micro_tornillo_micro", laminilla: "micro_laminilla", interruptor: "micro_interruptor", ocular: "micro_ocular", intensidad: "micro_perilla_luz", revolver: "micro_revolver" };
const donde = (id) => J(`(() => { const D = __demo, l = D.tres().renderer.domElement, P = []; for (let y = 40; y < innerHeight - 10; y += 5) for (let x = 6; x < innerWidth - 6; x += 5) { if (document.elementFromPoint(x, y) !== l || D.parteEn(x, y) !== ${JSON.stringify(NODO[id])}) continue; const c = D.controlEn(x, y); if (${JSON.stringify(id)} !== "ocular" && c !== ${JSON.stringify(id)} && c !== "huella") continue; P.push([x, y]); } if (!P.length) return null; const m = P.reduce((a, p) => [a[0] + p[0] / P.length, a[1] + p[1] / P.length], [0, 0]); return P.sort((a, b) => Math.hypot(a[0] - m[0], a[1] - m[1]) - Math.hypot(b[0] - m[0], b[1] - m[1]))[0]; })()`);
const prepara = async (k) => { await A.evalua(`(() => { const D = __demo, E = D.E; E.luz = true; D.objetos().aLaPlatina(); E.laminilla = true; E.lam = 0; E.pinza = 0; E.aceite = false; E.rev = E.revVis = ${k === 3 ? 1 : 0}; E.platina = -0.008; E.micro = 0; E.intensidad = 0.6; E.diafragma = 0.5; E.carroX = E.carroY = 0; D.cambio(); D.ojos().irAPaso(${k}); return 1; })()`); await llega(); await A.w(300); };
const SEGUIR = "Seguir con la práctica", haySeguir = () => hasta(`${BOT}.some((b) => b.textContent.trim() === "${SEGUIR}")`, 2500);
try {
  await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1&calidad=${process.env.CALIDAD || "alta"}${process.env.FUENTE ? "&fuente" : ""}`, { ancho: ANCHO, alto: ALTO, movil: !PC, dpr: PC ? 1 : 2, listo: "!!window.__demo?.ojos?.()?.P.activa" });
  await hasta("__demo.ojos().D.lista", 15000); await A.w(500); console.log(`— ${ANCHO}×${ALTO}`);
  // otra cosa que no es la del paso: se mueve, la guía espera y se ofrece seguir
  await prepara(4);
  { const p = await donde("diafragma"), a = await J("__demo.E.diafragma"); if (ok(!!p, "se ve el diafragma en «Sube la platina»", p)) { await A.arrastrar(p[0], p[1], 40, 0, 8, 25); ok(Math.abs(await J("__demo.E.diafragma") - a) > 0.05 && await explora() && await haySeguir(), "mover el diafragma: se mueve y sale «Seguir con la práctica»", await botones()); await A.w(500); await foto("explora"); } }
  { const p = await donde("interruptor"); if (p) await A.toque(...p); else await A.evalua("(__demo.E.luz = false, __demo.cambio(), 1)"); await A.w(1600); ok(!(await J("__demo.E.luz")) && await paso() === "platina" && await explora(), "apagar la luz explorando: la guía espera, no brinca sola", { dedo: !!p, paso: await paso() }); }
  await pulsa(SEGUIR); await llega(); ok(await hasta("__demo.ojos().paso() === 'luz' && !__demo.ojos().P.explora", 3000), "al seguir, pide lo primero que falta: la luz", await paso());
  { const p = await donde("interruptor"); await A.toque(...p); ok(await hasta("__demo.ojos().paso() === 'platina'", 6000), "y al prenderla, la práctica avanza sola hasta donde iba", await paso()); await llega(); }
  // el chico, en el centro del grande: se mueve y dice cuál sigue, sin sacar de la práctica
  await prepara(4); { const p = await donde("micro"), a = await J("__demo.E.micro"); if (ok(!!p, "se ve el tornillo chico", p)) { await A.arrastrar(p[0], p[1], 0, -40, 8, 25); ok(await J("__demo.E.micro") !== a && !(await explora()) && /ese es el chico/i.test(await dicho()), "tocar el chico: se mueve, dice cuál es y la práctica sigue", await dicho()); } }
  // la laminilla sujeta dice por qué no se mueve
  await prepara(4); { const p = await donde("laminilla"); if (ok(!!p, "se ve la laminilla puesta", p)) { await A.toque(...p); await A.w(300); ok(/abre la pinza/i.test(await dicho()) && await J("__demo.E.lamEn") === "platina", "la laminilla sujeta dice que primero se abre la pinza", await dicho()); } }
  // tocar el ocular en cualquier paso
  await prepara(3); { const p = await donde("ocular"); if (ok(!!p, "se ve el ocular", p)) { await A.toque(...p); ok(await hasta("__demo.modo() === 'ocular'", 7000) && await explora() && await haySeguir(), "tocar el ocular a media práctica: se asoma y ofrece seguir", await botones()); await A.w(900); await foto("ocular"); } }
  await pulsa(SEGUIR); await hasta("__demo.modo() === 'normal'", 7000); await llega(); ok(await paso() === "objetivo" && !(await explora()), "al seguir, sale del ocular y pide el objetivo de 4×", await paso());
  // el aceite, también
  await prepara(4); await A.evalua("(__demo.objetos().M.tomar('gotero'), 1)"); await A.w(1200); ok(!(await explora()) && await paso() === "platina", "tomar el gotero no saca del paso", await dicho()); await A.evalua("(__demo.objetos().soltar(false), 1)"); await hasta("!__demo.objetos().M.sostiene() && !__demo.objetos().regresa()", 6000);
  await A.evalua("(__demo.E.aceite = true, __demo.cambio(), 1)"); await llega(); await pulsa(SEGUIR); ok(await hasta("__demo.E.lamEn === 'caja' && !__demo.E.aceite && __demo.ojos().paso() === 'laminilla'", 6000), "con aceite, la laminilla regresa a su caja y se vuelve a tomar", await paso()); ok(await hasta("/Con aceite solo/.test(document.querySelector('.om').textContent)", 4000), "y dice por qué", await dicho());
  // ya nítida, la muestra se recorre completa
  await prepara(4); await A.evalua("(__demo.E.platina = -0.0001, __demo.E.micro = 0.0001, __demo.cambio(), __demo.abrirOcular(), 1)"); await hasta("__demo.modo() === 'ocular'", 8000); await llega(); await A.w(900);
  { const r = await J("(() => { const q = document.querySelector('.om-campo canvas').getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2, q.width]; })()"); for (let n = 0; n < 7; n++) await A.arrastrar(r[0] + r[2] * 0.3, r[1], -r[2] * 0.6, 0, 6, 16); const x = await J("__demo.E.carroX * 1000"); ok(Math.abs(x) > 3.9, "a 4×, arrastrando se llega a la orilla de la muestra", { mm: +x.toFixed(2) }); await A.w(1200); await foto("orilla"); }
  ok((await J("window.__errores || []")).length === 0, "sin errores en la página", await J("window.__errores || []"));
} catch (err) { mal++; console.log("  MAL se cortó:", err.message); }
console.log(mal ? `${mal} MAL` : "TODO BIEN"); A.cerrar(); process.exit(mal ? 1 : 0);
