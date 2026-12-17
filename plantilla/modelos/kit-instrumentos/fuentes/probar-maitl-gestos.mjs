// Maitl (kit/maitl.js): un gesto nunca se queda abierto y cancelar() vacía la mano sin avisos (revisión de B, riesgos 2 y 3
// de docs/revision-maitl.md). Con mouse (PC) y con dedos (cel), en la página de prueba interactivos/maitl/.
// uso: node probar-maitl-gestos.mjs [raiz plantilla/interactivos] [carpeta de capturas]   (Node ≥ 22, Chrome) · ~1 min
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), SALIDA = process.argv[3] || join(tmpdir(), "carril-A", "maitl-gestos");
let mal = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const P = "__maitl";
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8044 });
const ev = (e) => A.evalua(e), est = () => ev(`${P}.M.estado()`);
const obj = async (id) => (await est()).objetos.find((o) => o.id === id);
async function hasta(expr, tope = 6000) { const t0 = Date.now(); while (Date.now() - t0 < tope) { if (await ev(expr).catch(() => false)) return true; await A.w(60); } return false; }
const foto = `JSON.stringify([${P}.M.estado().objetos, ${P}.M.estado().mano, ${P}.cam()])`;
const quieto = () => hasta(`(() => { if (${P}.M.gesto()) return false; const a = ${foto}; return new Promise((r) => setTimeout(() => r(a === ${foto}), 200)); })()`);
const pantalla = (id) => ev(`${P}.M.pantalla("${id}")`);
const reiniciar = async () => { await ev(`(${P}.reiniciar(), ${P}.ponerCam("completa"), true)`); await quieto(); };
// un punto del lienzo sin nada encima desde el que cabe un arrastre de dx px
const libre = (dx) => ev(`(() => { const c = document.querySelector("canvas"), r = c.getBoundingClientRect(), es = (x, y) => document.elementFromPoint(x, y) === c;
  for (const fy of [0.62, 0.7, 0.5, 0.78, 0.42]) for (const fx of [0.5, 0.35, 0.65, 0.2]) { const x = r.left + r.width * fx, y = r.top + r.height * fy; if (es(x, y) && es(x + ${dx}, y) && es(x + ${dx} / 2, y)) return { x, y }; }
  return null; })()`);
const raton = (type, p, botones = 1) => A.cdp("Input.dispatchMouseEvent", { type, x: Math.round(p.x), y: Math.round(p.y), button: type === "mouseMoved" && !botones ? "none" : "left", buttons: botones, clickCount: type === "mouseMoved" ? 0 : 1, pointerType: "mouse" });
const toca = (type, pts) => A.cdp("Input.dispatchTouchEvent", { type, touchPoints: pts.map((p, i) => ({ x: Math.round(p.x), y: Math.round(p.y), id: i })) });
const mano = async () => (await est()).mano?.id ?? null, gesto = () => ev(`${P}.M.gesto()`);
const LISTO = `!!window.${P} && ${P}.listo()`;
try {
  console.log("== mouse (PC, 1280 × 800)");
  await A.abrir("maitl/index.html", { ancho: 1280, alto: 800, dpr: 1, movil: false, listo: LISTO });
  await reiniciar();
  let p = await pantalla("tubo");
  await raton("mousePressed", p); await raton("mouseReleased", p, 0); await hasta(`${P}.M.sostiene() === "tubo"`, 2000); await quieto();
  ok(await mano() === "tubo", "un clic sobre el tubo lo toma");
  // arrastre normal: lo mueve y al soltar el botón el gesto se cierra
  let s = await libre(120), o0 = await obj("tubo");
  await raton("mousePressed", s); for (let k = 1; k <= 8; k++) { await raton("mouseMoved", { x: s.x + 15 * k, y: s.y }); await A.w(16); }
  ok(await gesto() === "lleva" && await ev(`document.querySelector("canvas").hasPointerCapture(1)`), "con el botón apretado el gesto está abierto y el lienzo tiene la captura del puntero");
  await raton("mouseReleased", { x: s.x + 120, y: s.y }, 0); await quieto();
  let o1 = await obj("tubo");
  ok(await gesto() === null && o1.x > o0.x + 0.02 && await mano() === "tubo", `arrastrar con el mouse lo mueve y al soltar el botón el gesto se cierra (x ${o0.x.toFixed(3)} → ${o1.x.toFixed(3)})`);
  // la ventana pierde el foco a medio gesto
  await raton("mousePressed", s); await raton("mouseMoved", { x: s.x + 20, y: s.y });
  ok(await gesto() === "lleva", "(gesto abierto)");
  await ev(`(window.dispatchEvent(new Event("blur")), true)`);
  ok(await gesto() === null && await mano() === "tubo", "la ventana pierde el foco: el gesto se cierra y el tubo sigue en la mano");
  await raton("mouseReleased", { x: s.x + 20, y: s.y }, 0); await quieto();
  // un botón de la página que pierde el foco no cierra nada
  await raton("mousePressed", s); await raton("mouseMoved", { x: s.x + 20, y: s.y });
  await ev(`(document.querySelector("button").dispatchEvent(new FocusEvent("blur")), true)`);
  ok(await gesto() === "lleva", "que un botón de la página pierda el foco no cierra el gesto");
  // el botón se soltó fuera de la ventana: no llega «arriba»; el mouse vuelve sin botón apretado
  await raton("mouseMoved", { x: s.x + 40, y: s.y }, 0);
  ok(await gesto() === null && await mano() === "tubo", "el mouse vuelve sin botón apretado (se soltó fuera de la ventana): el gesto se cierra");
  o0 = await obj("tubo"); await raton("mouseMoved", { x: s.x + 100, y: s.y }, 0); await quieto(); o1 = await obj("tubo");
  ok(Math.abs(o1.x - o0.x) < 1e-6, "y el mouse suelto ya no arrastra nada");
  await raton("mousePressed", s); for (let k = 1; k <= 6; k++) { await raton("mouseMoved", { x: s.x + 12 * k, y: s.y }); await A.w(16); } await raton("mouseReleased", { x: s.x + 72, y: s.y }, 0); await quieto();
  ok((await obj("tubo")).x > o1.x + 0.01 && await gesto() === null, "después el mouse sigue sirviendo: el siguiente arrastre mueve el tubo");
  // el navegador le quita el puntero al lienzo
  await raton("mousePressed", s); await raton("mouseMoved", { x: s.x + 20, y: s.y });
  // (el navegador avisa «lostpointercapture» al procesar el siguiente evento del puntero, no al soltar la captura)
  await ev(`(document.querySelector("canvas").releasePointerCapture(1), true)`); await raton("mouseMoved", { x: s.x + 24, y: s.y }); await A.w(80);
  ok(await gesto() === null && await mano() === "tubo", "el lienzo pierde la captura del puntero (lostpointercapture): el gesto se cierra");
  await raton("mouseReleased", { x: s.x + 20, y: s.y }, 0); await quieto();
  // un «abajo» del mismo puntero con el gesto todavía abierto (se perdió su «arriba»)
  await raton("mousePressed", s); await raton("mouseMoved", { x: s.x + 20, y: s.y });
  await ev(`(document.querySelector("canvas").dispatchEvent(new PointerEvent("pointerdown", { pointerId: 1, pointerType: "mouse", button: 0, buttons: 1, clientX: ${s.x}, clientY: ${s.y}, bubbles: true })), true)`);
  ok(await gesto() === "lleva", "un «abajo» repetido del mismo puntero abre un gesto nuevo, no se atora");
  await raton("mouseReleased", s, 0); await quieto();
  ok(await gesto() === null, "y se cierra al soltar");

  console.log("== cancelar(): vaciar la mano sin avisos");
  const antes = await ev(`({ caidas: ${P}.E.caidas, rotas: ${P}.E.rotas, puestas: ${P}.E.puestas.length, sueltas: ${P}.M.nucleo.sueltas })`);
  await raton("mousePressed", s); await raton("mouseMoved", { x: s.x + 20, y: s.y });
  const id = await ev(`${P}.M.cancelar()`); await A.w(600);
  const des = await ev(`({ caidas: ${P}.E.caidas, rotas: ${P}.E.rotas, puestas: ${P}.E.puestas.length, sueltas: ${P}.M.nucleo.sueltas, pista: document.getElementById("pista").textContent })`);
  const t = await obj("tubo"), e = await est();
  ok(id === "tubo" && !e.mano && e.gesto === null && !e.flecha && !e.boton, "cancelar() con algo en la mano y un gesto abierto: mano vacía, gesto cerrado, sin flecha ni «Soltar»");
  ok(des.caidas === antes.caidas && des.rotas === antes.rotas && des.puestas === antes.puestas && des.sueltas === antes.sueltas && !/cay|rompi/i.test(des.pista), `sin avisos de soltar, caer ni poner (pista: «${des.pista.slice(0, 50)}»)`);
  ok(t.estado === "quieto" && (await ev(`${P}.M.nucleo.revisar().length`)) === 0, `el tubo queda quieto, apoyado en lo que tenía abajo (y ${(t.y * 100).toFixed(1)} cm, sobre «${t.sobre}»)`);
  await raton("mouseReleased", s, 0);
  await reiniciar(); p = await pantalla("tubo");
  await raton("mousePressed", p); await raton("mouseReleased", p, 0); await hasta(`${P}.M.sostiene() === "tubo"`, 2000); await quieto();
  await ev(`(${P}.M.altura(0.3), true)`); await quieto();
  const r0 = await ev(`${P}.E.rotas`); await reiniciar(); await A.w(400);
  const t2 = await obj("tubo");
  ok(!(await est()).mano && t2.sobre === "gradilla" && (await ev(`${P}.E.rotas`)) === 0 && r0 === 0 && !/cay|rompi/i.test(await ev(`document.getElementById("pista").textContent`)), "«reiniciar» con el tubo a 30 cm en la mano: vuelve a su gradilla sin caerse ni romperse");

  console.log("== dedos (cel, 360 × 640)");
  await A.abrir("maitl/index.html", { ancho: 360, alto: 640, dpr: 3, listo: LISTO });
  await reiniciar(); p = await pantalla("tubo");
  await toca("touchStart", [p]); await A.w(50); await toca("touchEnd", []); await hasta(`${P}.M.sostiene() === "tubo"`, 2000); await quieto();
  s = await libre(60);
  await toca("touchStart", [s]); await toca("touchMove", [{ x: s.x + 20, y: s.y }]);
  ok(await gesto() === "lleva", "(gesto abierto con un dedo)");
  await ev(`(Object.defineProperty(document, "hidden", { value: true, configurable: true }), document.dispatchEvent(new Event("visibilitychange")), delete document.hidden, true)`);
  ok(await gesto() === null && await mano() === "tubo", "la pestaña se oculta a medio gesto: el gesto se cierra y el tubo sigue en la mano");
  await toca("touchEnd", []); await quieto();
  o0 = await obj("tubo");
  await toca("touchStart", [s]); for (let k = 1; k <= 6; k++) { await toca("touchMove", [{ x: s.x + 10 * k, y: s.y }]); await A.w(16); } await toca("touchEnd", []); await quieto();
  ok((await obj("tubo")).x > o0.x + 0.01 && await mano() === "tubo", "al volver, el dedo sigue sirviendo");
  console.log("== control fijo (el collarín): se suelta solo si el dedo se aleja más de un radio");
  await reiniciar();
  const col = await ev(`(() => { const f = ${P}.fijo(); return { x: f.px.x, y: f.px.y, r: f.r }; })()`);
  const ctl = async () => JSON.parse(await ev(`JSON.stringify({ g: ${P}.M.gesto(), e: ${P}.M.estado().control, p: ${P}.M.estado().postura, aire: ${P}.E.aire, ev: ${P}.E.controles, cam: ${P}.cam() })`));
  ok(col.r > 6, `(el collarín mide ${col.r.toFixed(1)} px de radio en pantalla)`);
  const c0 = await ctl();
  await toca("touchStart", [col]); let c1 = await ctl();
  ok(c1.g === "control" && c1.e === "collarin" && c1.p === "control" && JSON.stringify(c1.ev) === '[["toma","collarin"]]', "el dedo sobre el collarín lo agarra (gesto «control», postura «control»)");
  await toca("touchMove", [{ x: col.x + col.r * 0.9, y: col.y }]); await toca("touchMove", [{ x: col.x + col.r * 1.8, y: col.y }]); await A.w(80); c1 = await ctl();
  ok(c1.g === "control" && c1.aire > 0, `deslizar dentro de un radio de su orilla lo gira (aire ${c1.aire.toFixed(3)})`);
  await toca("touchMove", [{ x: col.x + col.r * 2.3, y: col.y }]); await A.w(80); let c2 = await ctl();   // el navegador entrega el movimiento en el siguiente cuadro
  ok(c2.g === "nada" && c2.e === null && c2.p === "neutra" && JSON.stringify(c2.ev.at(-1)) === '["suelta","collarin","alejado"]', "a más de un radio de la orilla se suelta solo, con el dedo todavía abajo, y la mano vuelve a la postura neutra");
  for (let k = 1; k <= 6; k++) { await toca("touchMove", [{ x: col.x + col.r * 2.3 + 12 * k, y: col.y - 6 * k }]); await A.w(16); }
  await toca("touchMove", [col]); const c3 = await ctl();
  ok(c3.aire === c2.aire && JSON.stringify(c3.cam) === JSON.stringify(c0.cam) && c3.ev.length === 2 && c3.e === null, "lo que falta de ese gesto ya no gira el collarín ni mueve la cámara, aunque el dedo regrese");
  await toca("touchEnd", []); await quieto();
  ok(await gesto() === null && (await ctl()).ev.length === 2, "al levantar el dedo el gesto se cierra, sin más avisos");
  await toca("touchStart", [col]); await toca("touchMove", [{ x: col.x + 4, y: col.y }]); await toca("touchEnd", []); c2 = await ctl();
  ok(c2.g === null && c2.p === "neutra" && JSON.stringify(c2.ev.at(-1)) === '["suelta","collarin","dedo"]', "tocarlo otra vez lo vuelve a agarrar; al levantar el dedo se suelta con el motivo «dedo»");
  await toca("touchStart", [col]); await toca("touchStart", [col, { x: col.x + 90, y: col.y + 60 }]); c2 = await ctl();
  ok(c2.g === "camara" && c2.e === null && JSON.stringify(c2.ev.at(-1)) === '["suelta","collarin","camara"]', "un segundo dedo lo suelta: los dos dedos son de la cámara");
  await toca("touchEnd", []); await quieto();
  await toca("touchStart", [col]); await ev(`(${P}.M.cancelar(), true)`); c2 = await ctl(); await toca("touchEnd", []);
  ok(c2.g === null && c2.e === null && JSON.stringify(c2.ev.at(-1)) === '["suelta","collarin","cancelado"]', "cancelar() a medio agarre lo suelta («cancelado»)");
  p = await pantalla("tubo"); await toca("touchStart", [p]); await A.w(50); await toca("touchEnd", []); await hasta(`${P}.M.sostiene() === "tubo"`, 2000); await quieto();
  const n0 = (await ctl()).ev.length; await toca("touchStart", [col]); await toca("touchMove", [{ x: col.x + 6, y: col.y }]); c2 = await ctl(); await toca("touchEnd", []); await quieto();
  ok(c2.e === null && c2.ev.length === n0 && c2.p === "carga", "con el tubo en la mano, el dedo sobre el collarín no lo agarra (una sola mano)");
  const errs = await ev("JSON.stringify(window.__errores||[])"); ok(errs === "[]", `sin errores (${errs})`);
  const cons = A.consola.filter((l) => !/favicon/.test(l)); ok(cons.length === 0, `consola limpia${cons.length ? ": " + cons.slice(0, 3).join(" | ") : ""}`);
} finally { A.cerrar(); }
console.log(mal ? `FALLARON ${mal}` : "TODO BIEN");
process.exit(mal ? 1 : 0);
