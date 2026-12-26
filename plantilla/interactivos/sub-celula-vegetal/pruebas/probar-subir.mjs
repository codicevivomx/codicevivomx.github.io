// La página sube al ocular cuando sale la tarjeta que compara: solo si no se ve, una vez, suave, y manda el alumno. Toques reales; lo
// único que se salta es la espera de la ósmosis (se le dice a la guía que la célula ya se despegó; la práctica completa: probar-motores.mjs).
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-subir" "node plantilla/interactivos/sub-celula-vegetal/pruebas/probar-subir.mjs <carpeta>"
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), SALIDA = process.argv[2] || join(tmpdir(), "carril-B", "subir");
const SOLO = process.argv[3] || "";   // 360, 360l, 433, 433l (letra grande), llave o manda: solo esa parte
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8068 });
const lee = async (/** @type {string} */ e) => JSON.parse(await A.evalua(`JSON.stringify(${e})`));
const VE = `(() => { const o = document.getElementById("ocular").getBoundingClientRect(), t = document.getElementById("pasos").getBoundingClientRect(); return { y: Math.round(document.scrollingElement.scrollTop), arriba: Math.round(o.top), abajo: Math.round(o.bottom), tarjeta: Math.round(t.top), fin: Math.round(t.bottom - innerHeight), sale: !document.getElementById("pasos").hidden, texto: document.getElementById("pasos").scrollHeight - document.getElementById("pasos").clientHeight, e: __sub.SUBE.estado() }; })()`;
const juntos = (/** @type {any} */ v) => v.sale && v.arriba >= -1 && v.abajo <= v.tarjeta + 1 && v.fin <= 1;
const boton = async (/** @type {string} */ t) => { const p = await lee(`(() => { const b = [...document.querySelectorAll("#pasos button")].find((x) => x.textContent.trim() === ${JSON.stringify(t)}); b.scrollIntoView({ block: "nearest" }); const r = b.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`); await A.toque(p[0], p[1], 350); };
const dedo = (/** @type {string} */ type, /** @type {number[][]} */ q) => A.cdp("Input.dispatchTouchEvent", { type, touchPoints: q.map(([x, y], id) => ({ x, y, id })) });
/** abre, predice y deja la página recorrida con los botones a la vista */
async function prepara(/** @type {number} */ ancho, /** @type {number} */ alto, { letra = false, quieto = false, abiertos = true } = {}) {
  await A.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: quieto ? "reduce" : "no-preference" }] });
  await A.abrir("interactivos/sub-celula-vegetal/c/index.html?calidad=ligera", { ancho, alto, dpr: 2, listo: "!!window.__sub && __sub.listo()" });
  await A.evalua(`(() => { const d = document.documentElement.dataset; ${letra ? 'd.letraGrande = "si";' : ""} [...document.querySelectorAll("#misterio button")].find((b) => b.textContent.trim() === "Investigar").click(); return true; })()`); await A.w(500);
  await boton("Se hincha");
  if (abiertos) { await A.evalua(`(() => { document.getElementById("alternativos").open = true; return true; })()`); await A.w(1100); await A.evalua("(scrollTo(0, 1e5), true)"); await A.w(500); }
}
const compara = (r = false) => A.evalua(`(() => { __sub.GUIA.evaluar({ V: ${r ? 1 : 0.5}, minimo: 0.5, despegada: true, recuperada: ${r} }); return true; })()`);
const mira = async (/** @type {number} */ ms) => JSON.parse(await A.evalua(`(async () => { const t0 = performance.now(), l = []; while (performance.now() - t0 < ${ms}) { l.push(Math.round(document.scrollingElement.scrollTop)); await new Promise(requestAnimationFrame); } return JSON.stringify(l); })()`));

for (const [ancho, alto, letra] of /** @type {[number, number, boolean][]} */ ([[360, 640, false], [360, 640, true], [433, 900, false], [433, 900, true]]).filter((x) => !SOLO || SOLO === `${x[0]}${x[2] ? "l" : ""}`)) {
  console.log(`== ${ancho} × ${alto}${letra ? " · letra grande" : ""}`); const n = `${ancho}${letra ? "-letra" : ""}`;
  await prepara(ancho, alto, { letra }); const a = await lee(VE); await compara(); const l = await mira(1700), v = await lee(VE);
  const salto = Math.max(...l.slice(1).map((y, i) => Math.abs(y - l[i]))), idas = l.slice(1).filter((y, i) => y > l[i]).length;
  ok(a.y > 40, `antes, la página estaba recorrida ${a.y} px (el ocular acababa en ${a.abajo})`);
  ok(juntos(v), `ocular y tarjeta juntos: ${JSON.stringify(v)}`); ok(salto < Math.max(60, (a.y - v.y) * 0.3) && !idas, `sube sin saltos ni regresar (el paso más grande, ${salto} px de ${a.y - v.y})`);
  await A.foto(`subir-${n}.png`);
  await A.evalua("(scrollTo(0, 1e5), true)"); await A.w(900); const otra = await lee(VE); ok(otra.y > 40, "en la misma comparación no vuelve a subir sola"); await A.evalua("(scrollTo(0, 0), true)");
  await prepara(ancho, alto, { letra, abiertos: false }); await compara(); await A.w(900); const c = await lee(VE); ok(juntos(c), `con los botones cerrados, juntos sin mover la página: ${JSON.stringify(c)}`); await A.foto(`subir-${n}-cerrado.png`);
  const TIT = `(() => { const b = document.querySelector(".barra"), r = b.getBoundingClientRect(); return { fondo: Math.round(r.bottom), ve: getComputedStyle(b).visibility, ocular: Math.round(document.getElementById("ocular").getBoundingClientRect().top) }; })()`, chico = letra && alto <= 700, t1 = await lee(TIT);
  ok(chico ? t1.fondo <= 1 && t1.ve === "hidden" : t1.fondo > 30 && t1.ve === "visible", `${chico ? "el título se fue" : "el título se queda"} con la tarjeta abierta: ${JSON.stringify(t1)}`);
  if (chico) {      // el título y sus botones regresan siempre: al girar el cel, al cambiar de letra y al cerrar la tarjeta en cualquiera de los dos
    const TOCA = `["b-cuaderno", "b-ajustes"].every((i) => { const e = document.getElementById(i), r = e.getBoundingClientRect(); return getComputedStyle(e).visibility === "visible" && r.top >= 0 && r.width > 20 && e.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)); })`;
    const tam = async (/** @type {number} */ w, /** @type {number} */ h) => { await A.cdp("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 2, mobile: true }); await A.w(900); }, pon = async (/** @type {string} */ v) => { await A.evalua(`(document.documentElement.dataset.letraGrande = "${v}", true)`); await A.w(700); };
    await tam(alto, ancho); ok(await lee(TOCA), "al girar el cel, regresan el título y sus botones"); await A.foto(`subir-${n}-girado.png`);
    await tam(ancho, alto); const g = await lee(TIT); ok(g.fondo <= 1 && g.ve === "hidden", `al enderezarlo se va otra vez, completo: ${JSON.stringify(g)}`);
    await pon("no"); ok(await lee(TOCA), "al volver a la letra normal, regresan"); await pon("si"); ok((await lee(TIT)).ve === "hidden", "con letra grande otra vez, se va");
    await tam(alto, ancho); await boton("Seguir"); ok(await lee("!document.body.classList.contains('compara')"), "con el cel girado, «Seguir» se alcanza y cierra la tarjeta"); await tam(ancho, alto); ok(await lee(TOCA), "si cierra la tarjeta con el cel girado y lo endereza, están en su lugar");
    await prepara(ancho, alto, { letra, abiertos: false }); await compara(); await A.w(900);
  }
  await boton("Seguir"); const ida = JSON.parse(await A.evalua(`(async () => { const l = [], t0 = performance.now(); while (performance.now() - t0 < 700) { l.push(Math.round(document.querySelector(".barra").getBoundingClientRect().bottom)); await new Promise(requestAnimationFrame); } return JSON.stringify(l); })()`));
  const t2 = await lee(TIT), guia = await lee("({ tarjeta: !document.getElementById('pasos').hidden, compara: document.body.classList.contains('compara') })"); ok(t2.fondo > 30 && t2.ve === "visible" && !guia.compara, `al cerrarla, el título está en su lugar: ${JSON.stringify([t2, guia, Math.min(...ida)])}`);
}
if (!SOLO || SOLO === "llave") for (const letra of [false, true]) {
  console.log(`== la segunda comparación, agua de la llave · 433${letra ? " · letra grande" : ""}`);
  await prepara(433, 900, { letra }); await compara(); await A.w(1500); await boton("Seguir"); await compara(); await A.w(300); await boton("Se vuelve a llenar"); await A.w(400);
  await A.evalua("(scrollTo(0, 1e5), true)"); await A.w(500); const a = await lee(VE); await compara(true); const l = await mira(1700), v = await lee(VE);
  ok(a.y > 40, `antes, la página estaba recorrida ${a.y} px (el ocular acababa en ${a.abajo})`); ok(juntos(v), `ocular y tarjeta juntos: ${JSON.stringify(v)}`);
  ok(await lee(`/Paso 6/.test(document.getElementById("pasos").textContent) && document.body.classList.contains("compara")`), "es la tarjeta del paso 6"); ok(!l.slice(1).some((y, i) => y > l[i]), "sube sin regresar");
  await A.foto(`subir-433${letra ? "-letra" : ""}-llave.png`);
}
if (!SOLO || SOLO === "manda") {
console.log("== manda el alumno · 433");
// el dedo va en la instrucción: sobre la mesa podría tomar un gotero, y con una pieza en la mano la tarjeta no sale
const PISTA = "(() => { const r = document.getElementById(\"pista\").getBoundingClientRect(); return [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)]; })()";
await prepara(433, 900); const aqui = await lee(PISTA); await dedo("touchStart", [aqui]); await compara(); await A.w(900); let v = await lee(VE); ok(v.y > 40 && v.e === "esperando", `con el dedo en la pantalla espera (${v.e})`);
await dedo("touchEnd", []); await A.w(1500); v = await lee(VE); ok(juntos(v), "al levantar el dedo, sube");
await prepara(433, 900); await compara(); await A.w(330 + 60); let en = await lee(VE);
for (let k = 0; k < 20 && en.e !== "subiendo"; k++) { await A.w(20); en = await lee(VE); }
await dedo("touchStart", [[200, 300]]); const p1 = (await lee(VE)).y; await A.w(700); v = await lee(VE); await dedo("touchEnd", []); await A.w(900); const p2 = await lee(VE); ok(en.e === "subiendo" && Math.abs(v.y - p1) <= 2 && Math.abs(p2.y - p1) <= 2, `si la toca a media subida, se queda ahí (${p1} → ${p2.y}, ${p2.e})`);
await prepara(433, 900); const [ax, ay] = await lee(PISTA); await dedo("touchStart", [[ax, ay]]); await compara(); await dedo("touchEnd", []); await dedo("touchStart", [[ax, ay - 200]]); for (let k = 1; k <= 6; k++) { await dedo("touchMove", [[ax, ay - 200 + k * 8]]); await A.w(16); } await dedo("touchEnd", []); await A.w(1500); v = await lee(VE); ok(v.sale && v.e !== "llegó", `si la mueve antes, ya no sube sola (${v.e}, ${v.y} px)`);
await prepara(433, 900, { quieto: true }); await compara(); const q = await mira(900); v = await lee(VE); ok(juntos(v) && new Set(q).size <= 2, `con movimiento reducido llega de una vez (${[...new Set(q)].join(" → ")})`);
await prepara(1366, 768, { abiertos: false }); await compara(); await A.w(700); v = await lee(VE); ok(v.y === 0 && v.arriba >= 0, `en PC no se mueve (${v.e})`);
}
ok(!A.consola.length, "consola limpia " + A.consola.slice(0, 2).join(" | ")); await A.cerrar(); console.log(mal ? mal + " MAL" : "TODO BIEN"); process.exit(mal ? 1 : 0);
