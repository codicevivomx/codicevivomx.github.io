// probar-probeta-modelo.mjs — la práctica completa, hecha con un dedo de verdad (CDP), en cada pantalla. Con turno: abre Chrome.
//   node probar-probeta-modelo.mjs [carpeta de capturas] [360,433,pc,proyector] [parámetros de la dirección, p. ej. calidad=ligera]
//   TECLADO=si hace la práctica sin tocar la pantalla. QUIETO=si la hace con «reducir movimiento».
//   GPU=si usa la tarjeta gráfica (para mirar o medir cuadros); sin ella corre como en GitHub.
import { mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", ".."), SALIDA = process.argv[2] || join(tmpdir(), "probeta-modelo"), CUALES = (process.argv[3] || "433").split(","), PARAM = process.argv[4] || "";
const TAM = { 360: { ancho: 360, alto: 740, dpr: 2, movil: true }, 433: { ancho: 433, alto: 872, dpr: 2, movil: true }, pc: { ancho: 1366, alto: 768, dpr: 1, movil: false }, proyector: { ancho: 1920, alto: 1080, dpr: 1, movil: false } };
mkdirSync(SALIDA, { recursive: true });
const A = await arrancar({ raiz: RAIZ, puerto: +(process.env.PUERTO || 8005), salida: SALIDA, gpu: process.env.GPU === "si" }), { evalua, cdp, w } = A;
const TECLADO = process.env.TECLADO === "si", QUIETO = process.env.QUIETO === "si"; if (QUIETO) await cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
/** una tecla sobre lo que tenga el foco */
const tecla = async (/** @type {string} */ key) => { for (const type of ["keyDown", "keyUp"]) await cdp("Input.dispatchKeyEvent", { type, key, code: key }); await w(40); };
let mal = 0; const anota = (/** @type {boolean} */ si, /** @type {string} */ q) => { console.log(si ? "ok   " : "MAL  ", q); if (!si) mal++; };
const js = async (/** @type {string} */ x) => JSON.parse(await evalua(`JSON.stringify(${x})`));
const paso = () => js("__pieza.motores.Tlamatini.id"), estado = () => js("__pieza.estado()");
const espera = async (/** @type {string} */ cond, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await evalua(cond)) return true; await w(60); } return false; };
const caja = (/** @type {string} */ s) => js(`(() => { const e = document.querySelector("${s}"), r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: e.hidden ? 0 : r.width, h: r.height, izq: r.left, der: r.right }; })()`);
for (const t of CUALES) {
  const foto = async (/** @type {string} */ n) => writeFileSync(join(SALIDA, `${t}-${n}.webp`), Buffer.from((await cdp("Page.captureScreenshot", { format: "webp", quality: 88 })).result.data, "base64"));
  const t0 = Date.now(), quita = () => { const c = A.consola.splice(0); for (const x of c) console.log("      consola:", x.slice(0, 500)); return c.length; };
  const deja = async (/** @type {string} */ id, ms = 9000) => { const si = await espera(`__pieza.motores.Tlamatini.id === "${id}"`, ms); anota(si, `${t} · llega a «${id}»${si ? "" : ` (está en ${await paso()})`}`); if (!si) { await foto(`atorado-${id}`); quita(); throw new Error("atorado"); } return si; };
  /** baja lo que cuelga por tramos, como una mano, hasta que quede cubierto. pasos: qué tan rápido */
  const baja = async (/** @type {number} */ i, /** @type {string} */ id, tramo = 9) => {
    if (TECLADO) { await evalua(`document.getElementById("cuelga${i}").focus()`); for (let n = 0; n < 40; n++) { if ((await estado())[`cubierto_${id}`]) return; await tecla(n < 3 ? "PageDown" : "ArrowDown"); await w(120); } return; }
    for (let n = 0; n < 14; n++) { if ((await estado())[`cubierto_${id}`]) return; const c = await caja("#cuelga" + i); if (!c.w) return; const y = c.y; await A.puntero("abajo", c.x, y); for (let j = 1; j <= 8; j++) { await A.puntero("mover", c.x + j % 3, y + j * tramo); await w(16); } await A.puntero("arriba", c.x, y + 8 * tramo); await w(90); }
  };
  /** la predicción: tocar el tubo a esa altura, o mover la liga con las flechas y Enter */
  const pon = async (/** @type {string} */ id, /** @type {number} */ mL) => {
    if (TECLADO) { await evalua("document.getElementById('liga').focus()"); for (let n = 0; n < 40 && Math.round(await js("__pieza.E." + id)) !== mL; n++) await tecla("ArrowUp"); await foto("03-" + id); await tecla("Enter"); return; }
    const q = await js(`__pieza.motores.Tlahcuilo.px(__pieza.motores.Tlahcuilo.tubos().at(-1).x, ${mL} * 0.19128)`); await A.puntero("abajo", q[0], q[1]); await w(120); await foto("03-" + id); await A.puntero("arriba", q[0], q[1]);
  };
  const rafaga = async (/** @type {string} */ n, cuantas = 8) => { for (let k = 0; k < (t === "433" ? cuantas : 1); k++) await foto(`${n}-r${k}`); };      // cuadro por cuadro, en movimiento
  try {
  await A.abrir("plantilla/interactivos/probeta-modelo/index.html?" + PARAM, { ...TAM[t], listo: "!!window.__pieza?.abierta" }); const usable = (Date.now() - t0) / 1000, bosquejo = await evalua("document.getElementById('app').dataset.agua !== 'lista' && !!document.querySelector('#marcas .boceto') && !!document.querySelector('#marcas .asa')"); if (bosquejo) { await foto("00-boceto"); console.log(`      ${t}: ya se puede poner la liga a los ${usable.toFixed(1)} s, sobre el boceto`); } const listo = await espera("document.getElementById('app').dataset.agua === 'lista'", 170000), seg = (Date.now() - t0) / 1000; anota(listo && seg < 12, `${t} · el agua ya se ve a los ${seg.toFixed(1)} s${t === CUALES[0] ? " (Chrome recién nacido: compila desde cero)" : ""}`); await w(900); await foto("01-abre");
  anota((await js("__pieza.revisar()")).length === 0, `${t} · los datos se entienden ${JSON.stringify(await js("__pieza.revisar()")).slice(0, 600)}`);
  let c = await caja("#cuelga0"); await A.arrastrar(c.x, c.y, 0, 90, 8, 16); await w(200); anota((await paso()) === "predice_nivel_piedra", `${t} · jalar la piedra antes de predecir no se atora`); await foto("02-antes");
  c = await js(`(() => { const r = document.querySelector("#marcas .asa").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`); await A.toque(c.x, c.y, 300); anota((await paso()) === "predice_nivel_piedra", `${t} · tocar el número de la liga sin moverla no la deja dicha`); await foto("02b-toco-numero"); await w(2900);
  await pon("liga_t1", 56); await deja("baja_t1"); let s = await estado(); anota(Math.abs((await js("__pieza.E.liga_t1")) - 56) < 1.1, `${t} · la liga se queda donde se tocó (${(await js("__pieza.E.liga_t1")).toFixed(1)})`);
  await evalua("window.__m = []; __pieza.motores.hilos.momento = (m) => window.__m.push([m.que, m.donde, +m.fuerza.toFixed(2)])"); await baja(0, "t1"); await rafaga("04-baja", 6); await deja("lee_t1"); const fps = await evalua("new Promise((s) => { let n = 0; const t0 = performance.now(), f = () => { n++; performance.now() - t0 < 1500 ? requestAnimationFrame(f) : s(Math.round(n / 1.5)); }; requestAnimationFrame(f); })"); console.log(`      ${t}: ${fps} cuadros por segundo, calidad ${await evalua("__pieza.motores.Tlahcuilo.Q.nivel")}`); await foto("05-desde-arriba"); s = await estado(); anota(Math.abs(s.parece - 62) < 0.7 && Math.abs(s.nivel_t1 - 59) < 0.05, `${t} · desde arriba parece ${s.parece.toFixed(1)} y son ${s.nivel_t1.toFixed(2)}`);
  const o = await js("__pieza.motores.Tlahcuilo.ojoEn(__pieza.motores.Tlahcuilo.tubos()[0])"), baja_px = await js("__pieza.E.ojos * __pieza.motores.Tlahcuilo.pxOjo()"); if (TECLADO) { await evalua("document.getElementById('ojo').focus()"); for (let n = 0; n < 40 && (await js("__pieza.E.ojos")) > 0.5; n++) await tecla(n < 2 ? "PageDown" : "ArrowDown"); } else await A.arrastrar(o.x, o.y, 0, baja_px, 14, 24); await deja("son_t1"); await w(900); await foto("06-a-la-altura");
  await evalua("document.getElementById('sigue').click()"); await deja("compara_nivel_piedra"); await w(1300); await foto("07-compara");
  await evalua("document.getElementById('sigue').click()"); await deja("predice_nivel_tornillo"); await w(1500); await foto("08-tornillo"); await pon("liga_t2", 64); await deja("baja_t2");
  await evalua("window.__calma = ''; new MutationObserver(() => { if (document.getElementById('app').dataset.calma) window.__calma = 'si'; }).observe(document.getElementById('app'), { attributes: true })");      // se anota cuando pasa: en un equipo lento, al preguntar ya terminó
  await baja(1, "t2", 16); await espera("window.__calma === 'si'", 1500); const calma = await js("window.__calma"); await rafaga("09-calma"); anota(calma === "si", `${t} · la calma empieza cuando el tornillo toca el agua`); await deja("compara_nivel_tornillo"); s = await estado(); anota(Math.abs(s.nivel_t2 - 53.98) < 0.05, `${t} · el tornillo sube el agua a ${s.nivel_t2.toFixed(2)}`); anota(await espera("!document.getElementById('app').dataset.calma", 4200), `${t} · la calma termina sola`); await w(1200); await foto("10-sorpresa");
  await evalua("document.getElementById('sigue').click()"); await deja("oro_mete"); await w(1500); await foto("11-oro"); await baja(0, "t3"); await foto("12-pirita"); await baja(1, "t4"); await deja("oro_elige"); await w(1300); await foto("13-elige");
  if (TECLADO) { await evalua("document.getElementById('cuelga1').focus()"); await foto("13b-foco"); await tecla("Enter"); } else { const q = await js("__pieza.motores.Tlahcuilo.px(__pieza.motores.Tlahcuilo.tubos()[1].x, 10)"); await A.puntero("abajo", q[0], q[1]); await w(60); await A.puntero("arriba", q[0], q[1]); } await deja("oro_fin"); await w(1300); await foto("14-oro-fin"); s = await estado(); anota(s.eleccion === "t4" && Math.abs(s.nivel_t3 - 52) < 0.05 && Math.abs(s.nivel_t4 - 58.07) < 0.05, `${t} · pirita ${s.nivel_t3.toFixed(2)}, oro ${s.nivel_t4.toFixed(2)}`);
  await evalua("document.getElementById('sigue').click()"); await deja("fin"); await w(600); await foto("15-fin"); await evalua("document.getElementById('sigue').click()"); anota(await espera("document.getElementById('sigue').textContent === 'Guardado'", 3000), `${t} · se guarda en el cuaderno`); await w(900);
  { const antes = await js("__pieza.estado()"), ancho = {}, nivel0 = await js("__pieza.motores.Tlahcuilo.Q.nivel"); for (const n of ["ligera", "media", "alta"]) { await evalua(`__pieza.motores.Tlahcuilo.Q.poner("${n}")`); await w(500); ancho[n] = await evalua("document.getElementById('agua').width"); await foto("17-nivel-" + n); }
    await evalua(`__pieza.motores.Tlahcuilo.Q.poner("${nivel0}")`); anota(ancho.ligera < ancho.media && ancho.media <= ancho.alta && JSON.stringify(await js("__pieza.estado()")) === JSON.stringify(antes), `${t} · los tres niveles cambian sin recargar y no se pierde nada (${Object.values(ancho).join(", ")} puntos de ancho)`); }
  await evalua("__pieza.motores.Amatl.C.abrir()"); await w(900); await foto("16-cuaderno"); await evalua("document.querySelector('dialog[open]')?.close()");
  await w(3500); anota(await evalua("!__pieza.motores.Tlahcuilo.dibujando"), `${t} · cuando nada se mueve, deja de dibujar`);
  const entran = (await js("window.__m")).filter((/** @type {any} */ m) => m[0] === "entra_al_agua"); console.log("      momentos:", JSON.stringify(await js("window.__m")).slice(0, 600)); if (!TECLADO) anota(entran.length >= 2 && entran[1][2] > entran[0][2] * 1.3, `${t} · despacio y rápido avisan distinta fuerza (${entran.map((/** @type {any} */ m) => m[2]).join(" y ")})`);
  await evalua("document.getElementById('sigue2').click()"); await deja("predice_nivel_piedra"); anota(quita() === 0, `${t} · sin avisos en la consola (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  } catch (e) { quita(); anota(false, `${t} · ${String(/** @type {any} */ (e).message).slice(0, 300)}`); }
}
await A.cerrar(); console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
