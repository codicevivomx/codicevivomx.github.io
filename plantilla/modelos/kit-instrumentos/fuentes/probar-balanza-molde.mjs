// Llevar a su lugar, equilibrar (solo la fina y las tres) y el botón que espera, en Chrome y con toques de verdad: interactivos/kit/ejemplos/balanza-molde.html.
//   uso, con turno: node probar-balanza-molde.mjs [carpeta de capturas] [433,360,1366,1920] [lento: solo soltar en el platillo, a 6 cuadros por segundo]
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), A = await arrancar({ raiz: RAIZ, salida: process.argv[2] || join(tmpdir(), "carril-D", "balanza-molde"), puerto: 8056, gpu: true });
const TAM = /** @type {[number, number, boolean, string][]} */ ([[433, 880, true, "alta"], [360, 640, true, "ligera"], [1366, 768, false, "alta"], [1920, 1080, false, "alta"]]).filter(([a]) => !process.argv[3] || process.argv[3].split(",").includes(String(a)));
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { if (!c) mal++; console.log(c ? "  ok " : "  MAL", t); };
const J = async (/** @type {string} */ x) => JSON.parse(await A.evalua(`JSON.stringify(${x})`)), M = "__pieza.motores";
const est = () => J(`(() => { const s = __pieza.estado(), T = ${M}.Tlamatini, L = ${M}.Tlahcuilo, z = L.hueco(), r = (q) => { const e = document.querySelector(q); if (!e || e.hidden || !e.offsetHeight) return null; const b = e.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height, ve: getComputedStyle(e).visibility === "visible" }; }; return { ...s, paso: T.id, viaja: L.moviendo, z, soltar: r("#soltar"), sigue: r("#sigue"), dice: r("#dice"), toca: ${M}.balanza.toca, llega: ${M}.lleva.llega, lleva: document.querySelector(".pz-lleva").childElementCount, zona: r("#pz-pesita") }; })()`);
const hasta = async (/** @type {(e: any) => any} */ f, ms = 12000) => { const t = Date.now(); let e = await est(); while (!f(e) && Date.now() - t < ms) { await A.w(120); e = await est(); } return e; };
const obj = (/** @type {string} */ id) => J(`(() => { const o = ${M}.mano.M.nucleo.objeto("${id}"); return { x: o.x, y: o.y, z: o.z }; })()`), px = (/** @type {number[]} */ p) => J(`${M}.Tlahcuilo.px(${p})`);
async function toma(/** @type {string} */ id) { await hasta((e) => !e.viaja); const o = await obj(id), p = await px([o.x, o.y + 0.028, o.z]); await A.toque(p[0], p[1]); return hasta((e) => e.mano_lleva === id && !e.viaja, 6000); }
async function mueve(/** @type {string} */ id, /** @type {number} */ x, /** @type {number} */ z) { await A.w(900); const o = await obj(id), a = await px([o.x, o.y, o.z]), b = await px([x, o.y, z]); await A.arrastrar(a[0], a[1] + 60, b[0] - a[0], b[1] - a[1], 14, 30); await A.w(500); return est(); }
async function suelta(/** @type {string} */ id) { const b = (await est()).soltar; await A.toque(b.x + b.w / 2, b.y + b.h / 2); return hasta((e) => !["mano", "aire"].includes(e[`${id}_en`])); }
/** con el dedo, la pesita que toca hasta tantos gramos */
async function desliza(/** @type {string} */ id, /** @type {number} */ g) { const [a, b] = await J(`[${M}.balanza.enPesita("${id}"), ${M}.balanza.enRegla("${id}", ${g}, 0.004)]`); await A.arrastrar(a[0], a[1], b[0] - a[0], b[1] - a[1], 12, 25); await A.w(350); return est(); }
/** los botones azules que se ven; y si «Soltar» es de vidrio */
const azules = () => J(`[...document.querySelectorAll("#app button")].filter((b) => b.offsetHeight && getComputedStyle(b).visibility === "visible" && +getComputedStyle(b).opacity > 0 && getComputedStyle(b).backgroundColor === "rgb(47, 75, 255)").map((b) => b.id || b.textContent)`);
const vidrio = () => J(`(() => { const c = getComputedStyle(document.querySelector("#soltar")); return /, 0\\.7/.test(c.backgroundColor) && /blur/.test(c.backdropFilter); })()`);
/** apunta, en cada dibujo, dónde está el aluminio y qué tan lejos quedó del platillo */
const vigila = () => A.evalua(`(() => { const T = ${M}.Tlahcuilo.TLA, d = T.dibujar, a = T.nodos.cilindro_aluminio, p = T.nodos.balanza_platillo; window.__v = []; T.dibujar = (...x) => { d.apply(T, x); a.updateWorldMatrix(true, false); p.updateWorldMatrix(true, false); const s = __pieza.estado(); __v.push([s.aluminio_en, s.masa_platillo_g, a.matrixWorld.elements[13] - p.matrixWorld.elements[13], p.matrixWorld.elements[13]]); }; return 1; })()`);
async function asentado(/** @type {string} */ como) {
  const v = await J("__v"), k = v.findIndex((/** @type {any[]} */ x) => x[0] === "platillo"), ya = v.slice(k), fuera = ya.filter((/** @type {any[]} */ x) => x[0] !== "platillo").length + ya.slice(1).filter((/** @type {any[]} */ x) => x[1] !== 66.3).length, h = ya.map((/** @type {any[]} */ x) => x[2]), y = ya.map((/** @type {any[]} */ x) => x[3]);
  const baila = (Math.max(...h) - Math.min(...h)) * 1000, baja = (Math.max(...y) - Math.min(...y)) * 1000; ok(k >= 0 && !fuera && baila < 0.05, `${como}: se asienta a la primera y va pegado al platillo (${fuera} de ${ya.length} cuadros fuera; el platillo se movió ${baja.toFixed(1)} mm y el aluminio se despegó ${baila.toFixed(2)})`);
}

try {
  if (process.argv[4] === "lento") for (const [ancho, alto, movil, nivel] of TAM) try {
    console.log(`== ${ancho} · ${nivel} · 6 cuadros por segundo`); await A.abrir(`interactivos/kit/ejemplos/balanza-molde.html?calidad=${nivel}&seguir=0`, { ancho, alto, movil, listo: "window.__pieza?.abierta === true && !!__pieza.motores.mano.M" });
    await hasta((q) => !q.viaja); let e = await toma("aluminio"); await mueve("aluminio", 0.1, 0.11); await A.evalua("(() => { const r = requestAnimationFrame.bind(window); window.requestAnimationFrame = (f) => window.setTimeout(() => r(f), 150); return 1; })()"); await A.w(600); await vigila();
    const t0 = Date.now(); await suelta("aluminio"); e = await hasta((q) => q.paso === "fina", 20000); const s = (Date.now() - t0) / 1000; ok(e.paso === "fina" && s < 8, `avanza (${s.toFixed(1)} s)`); await asentado("con cuadros lentos"); await A.foto(`${ancho}-lento.png`);
  } catch (err) { ok(false, `${ancho} lento se cortó: ${err}`); }
  else for (const [ancho, alto, movil, nivel] of TAM) try {
    console.log(`== ${ancho} · ${nivel}`); A.consola.length = 0; const foto = (/** @type {string} */ n) => A.foto(`${ancho}-${n}.png`);
    await A.abrir(`interactivos/kit/ejemplos/balanza-molde.html?calidad=${nivel}&seguir=0`, { ancho, alto, movil, listo: "window.__pieza?.abierta === true && !!__pieza.motores.mano.M" });
    ok(!(await J("__pieza.revisar()")).length, `los datos se entienden ${(await J("__pieza.revisar()")).join(" · ")}`);
    let e = await hasta((q) => !q.viaja); ok(e.lleva > 0 && e.soltar && !e.soltar.ve, "se señala qué tomar y a dónde va; «Soltar» todavía no se ve"); await foto("1-lleva");
    const z0 = e.z; if (ancho < 900) ok(z0.y + z0.h <= e.soltar.y, `el dibujo deja libre el lugar de «Soltar» (llega a ${(z0.y + z0.h).toFixed(0)}, el botón empieza en ${e.soltar.y.toFixed(0)})`);
    e = await toma("laton").catch(() => est()); ok(e.mano_lleva === "nada", "lo que no pide el paso no se toma");
    e = await toma("aluminio"); ok(e.mano_lleva === "aluminio" && e.soltar.ve, "un toque lo toma y sale «Soltar»"); ok(["x", "y", "w", "h"].every((k) => Math.abs(e.z[k] - z0[k]) < 40), "al tomarlo la vista no brinca"); await foto("2-en-la-mano");
    ok(!e.llega && await vidrio() && !(await azules()).length, `lejos de su lugar el aro sigue naranja, «Soltar» es de vidrio y nada es azul (${await azules()})`); e = await mueve("aluminio", 0.1, 0.11); ok(e.mano_lleva === "aluminio" && e.llega, "sobre el platillo el aro se pone verde, y sigue en la mano"); ok(String(await azules()) === "soltar", `«Soltar» se pone azul, y es el único (${await azules()})`); await foto("3-sobre-el-platillo"); await vigila();
    e = await suelta("aluminio"); ok(e.aluminio_en === "platillo" && e.masa_platillo_g === 66.3, `queda en el platillo (${e.aluminio_en}, ${e.masa_platillo_g} g)`);

    const t0 = Date.now(), c0 = await A.evalua("(window.__n = 0, (function f() { __n++; requestAnimationFrame(f); })(), 0)"); e = await hasta((q) => q.paso === "fina" && !q.viaja && q.zona); console.log(`  (avanzó en ${Date.now() - t0} ms, ${(await A.evalua("__n")) - c0} cuadros)`); ok(e.paso === "fina" && e.toca === "jinete_10" && !e.soltar && !e.lleva, "sigue la pesita fina, sin «Soltar» ni aro"); await asentado("a velocidad normal"); await A.w(500); await foto("4-fina");
    const quietas = [e.jinete_500, e.jinete_100]; e = await desliza("jinete_10", 9.4); ok(Math.abs(e.jinete_10 - 9.4) < 0.5, `la pesita va con el dedo (${e.jinete_10.toFixed(2)} de 9.4)`); await foto("5-se-paso");
    const [c1, c2] = await J(`[${M}.balanza.enPesita("jinete_100"), ${M}.balanza.enRegla("jinete_100", 20)]`); await A.arrastrar(c1[0], c1[1], c2[0] - c1[0], c2[1] - c1[1], 8, 25); e = await est(); ok(e.jinete_500 === quietas[0] && e.jinete_100 === quietas[1], `las otras no se mueven aunque las jales (${e.jinete_500} y ${e.jinete_100})`);
    e = await desliza("jinete_10", 6.3); await A.evalua(`(__pieza.poner("jinete_10", 6.3), 1)`); await A.w(200); await foto("6-equilibrada");
    e = await hasta((q) => q.paso === "lee" && !q.viaja); ok(e.paso === "lee", "en equilibrio y quieta, avanza"); await A.w(400); await foto("7-lee");
    const escala = await J(`[${M}.balanza.enEscala("leo_g", 6.3), ${M}.balanza.enPesita("jinete_10"), ${M}.balanza.enEscala("otra", 1)]`); ok(escala[0] && Math.abs((escala[0].izq[0] + escala[0].der[0]) / 2 - escala[1][0]) < 12 && escala[2] === null, "la regla está donde está la pesita, y lo ajeno no lo contesta");

    await A.evalua(`(${M}.Tlamatini.irA("cambia"), 1)`); await hasta((q) => q.paso === "cambia" && !q.viaja); await toma("aluminio"); await mueve("aluminio", 0, 0.16); e = await suelta("aluminio"); ok(e.aluminio_en === "mesa" && e.masa_platillo_g === 0, "se quita del platillo");
    await toma("laton"); await mueve("laton", 0.1, 0.11); e = await suelta("laton"); ok(e.masa_platillo_g === 207.1, `ahora el latón (${e.masa_platillo_g} g)`);
    e = await hasta((q) => q.paso === "todas" && !q.viaja && q.zona); await A.evalua(`(["jinete_500", "jinete_100", "jinete_10"].forEach((x) => __pieza.poner(x, 0)), 1)`); await A.w(300); e = await est(); ok(e.toca === "jinete_500", "con las tres, primero la más pesada"); await foto("8-las-tres");
    e = await desliza("jinete_500", 200); ok(e.jinete_500 === 200 || Math.abs(e.jinete_500 - 200) < 30, `la de 100 en 100 llega a ${e.jinete_500}`); await A.evalua(`(__pieza.poner("jinete_500", 200), 1)`); await A.w(200); e = await est(); ok(e.toca === "jinete_10", `faltan 7.1 g: toca la fina (${e.toca})`);
    await A.evalua(`(__pieza.poner("jinete_10", 7.1), 1)`); e = await hasta((q) => q.paso === "mira"); ok(e.paso === "mira" && e.sigue && !e.sigue.ve, "el botón todavía no se ve, y su lugar ya está apartado"); const s0 = e.sigue, zz = e.z; await foto("9-espera");
    await A.toque(s0.x + s0.w / 2, s0.y + s0.h / 2); await A.w(200); ok((await est()).paso === "mira", "tocar donde saldrá no se lo salta");
    e = await hasta((q) => q.sigue?.ve, 20000); ok(e.sigue.ve && e.aguja_quieta && Math.abs(e.sigue.y - s0.y) < 1 && Math.abs(e.z.h - zz.h) < 1, "sale cuando la aguja para, sin que nada brinque"); await A.w(900); await foto("10-la-vio");
    if (ancho === 433) { await A.w(9000); const n = await A.evalua(`(async () => { const T = ${M}.Tlahcuilo.TLA, d = T.dibujar; let n = 0; T.dibujar = (...a) => { n++; return d.apply(T, a); }; await new Promise((r) => setTimeout(r, 1500)); T.dibujar = d; return n; })()`); ok(n === 0, `quieta, deja de dibujar (${n} dibujos en 1.5 s)`); }
    await A.toque(e.sigue.x + e.sigue.w / 2, e.sigue.y + e.sigue.h / 2); e = await hasta((q) => q.paso === "fin"); ok(e.paso === "fin", "y al tocarlo, sigue");
    if (ancho === 433) {      // la calidad que sube sola espera a que suelte lo que lleva (bajar no espera: es para no trabarse)
      await A.evalua(`(${M}.Tlamatini.otraVez(), 1)`); await hasta((q) => q.paso === "lleva" && !q.viaja); const nivelDe = () => J(`${M}.Tlahcuilo.TLA.nivel`); await A.evalua(`(${M}.Tlahcuilo.TLA.poner("ligera", "prueba"), 1)`); await A.w(1200); await toma("aluminio");
      await A.evalua(`(${M}.Tlahcuilo.TLA.poner("alta", "prueba"), 1)`); await A.w(2500); ok(await nivelDe() === "ligera", `con algo en la mano no cambia de calidad (${await nivelDe()})`);
      await mueve("aluminio", 0.1, 0.11); await suelta("aluminio"); await A.w(1500); ok(await nivelDe() === "alta", `al soltarlo, sí (${await nivelDe()})`);
    }
    const ruido = A.consola.filter((l) => /error|warn|HTTP|RED/i.test(String(l))); ok(!ruido.length, `consola limpia ${ruido.slice(0, 3).join(" | ").slice(0, 400)}`);
  } catch (err) { ok(false, `${ancho} se cortó: ${err}`); await A.foto(`${ancho}-falla.png`); }
} finally { A.cerrar(); }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
