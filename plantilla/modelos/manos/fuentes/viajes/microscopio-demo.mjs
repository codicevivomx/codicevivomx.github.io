// El microscopio para viaje-mano.mjs: la gota de aceite, la laminilla, el papel y las dos manos en el ocular; cada uno también para zurdos.
// Otra pieza: copia este archivo, cambia los nombres y escribe lo que hace el dedo. V: corre(ms) · hasta(js) · toca(p) · dedo([p…]) · alza(p) · fase(nombre): desde la primera fase se graba.
const OBJ = "__demo.objetos()";
/** un punto de la pantalla donde el dedo sí cae en ese objeto */
const puntoDe = (V, id, p, f = "objetoEn") => V.j(`(() => { const q = __demo.pantallaDe(${p}); for (let r = 0; r <= 70; r += 3) for (let a = 0; a < 6.28; a += 0.4) { const x = q.x + r * Math.cos(a), y = q.y + r * Math.sin(a); if (document.elementFromPoint(x, y)?.tagName === "CANVAS" && document.elementFromPoint(x, Math.min(innerHeight - 1, y + 12))?.tagName === "CANVAS" && __demo.${f}(x, y) === "${id}") return { x, y }; } return null; })()`);
const toma = async (V, id, p, f, fase = "la toma") => { const q = await puntoDe(V, id, p, f); if (!q) throw new Error(`el dedo no alcanza ${id}`); V.fase(fase); await V.toca(q); await V.corre(80); await V.foto("0-aparece"); await deLado(V, "0-aparece-de-lado", "-0.9, 0.4, 0.35", "0, 0.12, -0.05"); await V.corre(170); await V.foto("0-aparece-2"); await deLado(V, "0-aparece-2-de-lado", "-0.9, 0.4, 0.35", "0, 0.12, -0.05"); await V.hasta(`${OBJ}.M.sostiene() === "${id}"`); await V.corre(700); };
/** el dedo la lleva a (x, z) en línea recta, como lo haría un alumno; si no llega de una, vuelve a empujar */
async function lleva(V, x, z, tol = 0.004) {
  for (let k = 0; k < 7; k++) {
    if (await V.ev(`(() => { const n = ${OBJ}.M.nucleo, o = n.objeto(n.mano.id); return Math.hypot(o.x - (${x}), o.z - (${z})); })()`) <= tol) return;
    const d = await V.j(`(() => { const m = ${OBJ}.M, n = m.nucleo, o = n.objeto(n.mano.id), c = document.querySelector(".lienzo canvas"), r = c.getBoundingClientRect(), es = (p) => document.elementFromPoint(p.x, p.y) === c;
      for (const k of [1, 0.6, 0.35]) for (const fy of [0.6, 0.7, 0.5, 0.42, 0.78, 0.35]) for (const fx of [0.5, 0.3, 0.7, 0.15, 0.85]) { const s = { x: r.left + r.width * fx, y: r.top + r.height * fy }, q = m.enPlano(s.x, s.y); if (!q || !es(s)) continue;
        const b = m.pantallaDe([q[0] + (${x} - o.x) * k, n.mano.meta, q[1] + (${z} - o.z) * k]); if (!b) continue; const l = Math.hypot(b.x - s.x, b.y - s.y) || 1, f = { x: b.x + (b.x - s.x) / l * 4, y: b.y + (b.y - s.y) / l * 4 }; if (es(f)) return { s, f }; } return null; })()`);
    if (!d) throw new Error("no hay dónde arrastrar"); const n = Math.max(6, Math.round(Math.hypot(d.f.x - d.s.x, d.f.y - d.s.y) / 7)), l = Array.from({ length: n + 1 }, (_, i) => ({ x: d.s.x + (d.f.x - d.s.x) * i / n, y: d.s.y + (d.f.y - d.s.y) * i / n }));
    await V.dedo(l); await V.corre(150); await V.alza(d.f); await V.corre(500);
  }
}
const suelta = async (V, id, casa) => { const b = await V.j(`(() => { const b = [...document.querySelectorAll("button")].find((x) => x.textContent.trim() === "Soltar" && x.getBoundingClientRect().height > 20); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`); if (!b) throw new Error("no está el botón Soltar"); await V.toca(b); await V.hasta(`${OBJ}.lugar("${id}") === "${casa}" && !${OBJ}.regresa()`); await V.corre(700); };
/** la práctica en «libre», con la luz puesta y el objetivo k (0: 4×, 2: 40×) */
const lista = async (V, k = 2, puesta = true) => { await V.ev(`(() => { __demo.ojos().modo("libre"); __demo.E.rev = ${k}; ${puesta ? "__demo.ponerLaminilla();" : ""} __demo.cambio(); })()`); await V.corre(1600); };
/** la misma escena desde otro lado, sin mover la cámara del alumno: para ver con los ojos lo que dicen los números */
const deLado = (V, n, p, t) => V.guarda(n, `(() => { const { THREE, renderer, escena } = __demo.tres(), c = new THREE.PerspectiveCamera(32, 433 / 872, 0.01, 10); c.position.set(${p}); c.lookAt(new THREE.Vector3(${t})); c.updateMatrixWorld(); renderer.render(escena, c); return renderer.domElement.toDataURL("image/jpeg", 0.85); })()`);
const FRASCO = [-0.115, -0.165];

const gota = (regresa) => async (/** @type {any} */ V) => {
  await lista(V); await toma(V, "gotero", `[${FRASCO[0]}, 0.06, ${FRASCO[1]}]`); await V.foto("1-en-la-mano"); V.fase("la ida");
  const g = await V.j(`(() => { const v = __demo.tres().partes.micro_laminilla.getWorldPosition(new (__demo.tres().THREE.Vector3)()); return [v.x, v.y, v.z]; })()`);
  await lleva(V, g[0], g[2] + 0.008); await V.foto("2-sobre-la-laminilla"); await deLado(V, "2-desde-la-izquierda", "-0.75, 0.25, 0.25", "0, 0.12, 0"); await deLado(V, "2-desde-la-derecha", "0.75, 0.3, 0.3", "0, 0.12, 0"); V.fase("cae la gota"); await V.corre(900); const c = { x: 216, y: 640 }; await V.dedo([c]); await V.hasta("__demo.E.aceite", 6000); await V.alza(c); await V.corre(300);      // solo gotea ya de cerca y con el dedo puesto
  V.fase("el regreso"); if (regresa === "con el dedo") { await V.corre(1500); await lleva(V, ...FRASCO, 0.006); } await suelta(V, "gotero", "frasco"); await V.foto("3-de-regreso");
};
const papel = async (/** @type {any} */ V) => {
  await V.ev("__demo.E.mancha = true"); await lista(V); await V.corre(1500); await V.foto("0-antes");      // la cabeza se hace para atrás y luego sale el botón de abajo, que tapa parte del librito
  await toma(V, "papel", "[0.008, 0.003, 0.222]"); await V.foto("1-en-la-mano"); V.fase("la ida"); await lleva(V, 0, 0.1022, 0.008); await V.foto("2-en-la-lente"); await deLado(V, "2-desde-la-derecha", "0.5, 0.45, 0.4", "0, 0.28, 0.08");
  V.fase("limpia"); await V.hasta("!__demo.E.mancha", 6000).catch(async () => { V.fase("limpia"); await V.foto("2-no-limpio"); }); V.fase("el regreso"); await suelta(V, "papel", "librito"); await V.foto("3-de-regreso");
};
const laminilla = async (/** @type {any} */ V) => {
  await lista(V, 0, false); await toma(V, "laminilla", "[0.12, 0.022, 0.1692]"); await V.foto("1-en-la-mano"); V.fase("la ida"); const m = await V.j("__demo.metaLaminilla()"); await lleva(V, m[0], m[2], 0.01); await V.corre(900); await V.foto("2-en-la-platina");
  V.fase("la deja"); await suelta(V, "laminilla", "platina"); await V.corre(1200);
  await V.ev("(Object.assign(__demo.E, { pinza: 1, lam: 1, laminilla: false }), __demo.cambio(), 1)"); await V.corre(400);      // con la pinza abierta, como lo pide la práctica
  await toma(V, "laminilla", "(() => { const v = __demo.tres().partes.micro_laminilla.getWorldPosition(new (__demo.tres().THREE.Vector3)()); return [v.x + 0.028, v.y, v.z]; })()", (await V.j(`${OBJ}.lugar("laminilla")`)) === "platina" ? "controlEn" : "objetoEn", "la quita");
  V.fase("el regreso"); await lleva(V, 0.12, 0.17, 0.01); await suelta(V, "laminilla", "caja"); await V.foto("3-de-regreso");
};
/** como de verdad empieza la práctica (1 ene): con el 10× puesto y la platina a la altura de inicio; en los demás guiones, el 4× dejaba más lugar del que hay.
 *  rapido: el dedo cruza en tres saltos, sin esperar a la mano. PLATINA=-0.014 prueba otra altura */
const empieza = (rapido = false) => async (/** @type {any} */ V) => {
  await V.hasta('__tlahcuilo.nivel === "alta" && !__tlahcuilo.cambiando', 20000);      // si el detalle cambia a media toma, lo que está quieto parece haberse movido
  await V.ev(`(() => { const D = __demo; D.E.luz = true; ${process.env.PLATINA ? `D.E.platina = D.E.macroCrudo = ${+process.env.PLATINA};` : ""} D.ojos().irAPaso(2); D.cambio(); return 1; })()`); await V.corre(2500);
  const m = await V.j("__demo.metaLaminilla()"), y = await V.j(`(() => { const { THREE, partes } = __demo.tres(), b = (n) => new THREE.Box3().setFromObject(partes[n]); return ["4x", "10x", "40x", "100x"].map((k) => { const c = b("micro_objetivo_" + k); return [k, +(c.min.y * 1000).toFixed(1), ...[c.min.x, c.max.x, c.min.z, c.max.z].map((v) => Math.round(v * 1000))]; }); })()`);
  console.log(`  platina en ${(await V.j("__demo.E.platina") * 1000).toFixed(1)} mm, su cara en ${(m[1] * 1000).toFixed(1)}; objetivos [cuál, punta, x, x, z, z] ${JSON.stringify(y)}`);
  await toma(V, "laminilla", "[0.12, 0.022, 0.1692]"); await V.foto("1-en-la-mano"); V.fase("la ida");
  if (rapido) { const a = await V.j("__demo.pantallaDe([0.12, 0.05, 0.17])"), b = await V.j(`__demo.pantallaDe([${m}])`), l = [0, 0.35, 0.7, 1].map((k) => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k })); await V.dedo(l); await V.corre(60); await V.foto("2-a-medio-camino"); await V.corre(1200); await V.alza(l[3]); } else await lleva(V, m[0], m[2], 0.01);
  await V.corre(900); await V.foto("2-en-la-platina"); await deLado(V, "2-desde-la-derecha", "0.6, 0.2, 0.25", "0, 0.13, 0"); await deLado(V, "2-de-frente", "0.05, 0.17, 0.6", "0.03, 0.13, 0");
  V.fase("la deja"); if ((await V.j(`${OBJ}.lugar("laminilla")`)) !== "platina") await suelta(V, "laminilla", "platina"); await V.corre(1500); await V.foto("3-puesta");
};
/** la bajada completa, cuadro por cuadro y desde los ojos del alumno (Gato, 1 ene): una foto cada 50 ms de la caja a la platina y cada 33 al dejarla, hasta que la pinza cierra. Es para verla, no para medirla */
const cuadros = async (/** @type {any} */ V) => {
  const N = process.env.NIVEL || "alta"; await V.hasta(`__tlahcuilo.nivel === "${N}" && !__tlahcuilo.cambiando`, 20000); await V.ev("(__demo.E.luz = true, __demo.ojos().irAPaso(2), __demo.cambio(), 1)"); await V.corre(2500); let n = 0; const ve = async (/** @type {number} */ veces, /** @type {number} */ ms) => { for (let k = 0; k < veces; k++) { await V.corre(ms); await V.foto(`c${String(n++).padStart(3, "0")}`); } };
  const q = await puntoDe(V, "laminilla", "[0.12, 0.022, 0.1692]"); V.fase("la toma"); await V.toca(q); await ve(14, 50); V.fase("la ida");
  const m = await V.j("__demo.metaLaminilla()"), a = await V.j("__demo.pantallaDe([0.12, 0.05, 0.17])"), b = await V.j(`__demo.pantallaDe([${m}])`); await V.A.puntero("abajo", a.x, a.y); for (let k = 1; k <= 18; k++) { await V.A.puntero("mover", a.x + (b.x - a.x) * k / 18, a.y + (b.y - a.y) * k / 18); await ve(1, 50); } await ve(8, 50); await V.alza(b); await ve(16, 50);
  V.fase("la deja"); const s = await V.j(`(() => { const b = [...document.querySelectorAll("button")].find((x) => x.textContent.trim() === "Soltar" && x.getBoundingClientRect().height > 20), r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`); await V.toca(s); await ve(30, 33); await ve(8, 50);
};
/** el dedo como sea (Gato, 1 ene: «lo que llevas nunca atraviesa nada, vaya como vaya el dedo»): cruza de un salto, se pasa por atrás de los objetivos, va y viene por los lados y regresa a la caja. Solo cuenta la laminilla y la mano. k y alto: con qué objetivo y a qué altura */
const loco = (k = 1, alto = -0.019) => async (/** @type {any} */ V) => {
  await V.hasta('__tlahcuilo.nivel === "alta" && !__tlahcuilo.cambiando', 20000); await V.ev(`(() => { const D = __demo; D.E.luz = true; D.E.rev = D.E.revVis = ${k}; D.E.platina = D.E.macroCrudo = ${alto}; ${k === 1 ? "D.ojos().irAPaso(2)" : 'D.ojos().modo("libre")'}; D.cambio(); return 1; })()`); await V.corre(2500);
  await toma(V, "laminilla", "[0.12, 0.022, 0.1692]"); V.fase("de un salto"); const y = 0.12 + alto + 0.03, en = async (/** @type {number} */ x, /** @type {number} */ z) => V.j(`(() => { const p = __demo.pantallaDe([${x}, ${y}, ${z}]); return { x: Math.max(4, Math.min(innerWidth - 4, p.x)), y: Math.max(130, Math.min(innerHeight - 110, p.y)) }; })()`);
  // lo que se lleva se mueve lo mismo que el dedo: el dedo sale de donde está la laminilla
  const va = async (/** @type {number[][]} */ L, /** @type {string} */ f, espera = 260) => { V.fase(f); const s = await V.j(`(() => { const o = ${OBJ}.M.nucleo.objeto("laminilla"), p = __demo.pantallaDe([o.x, o.y, o.z]); return { x: Math.max(4, Math.min(innerWidth - 4, p.x)), y: Math.max(130, Math.min(innerHeight - 110, p.y)) }; })()`); const l = [s]; for (const [x, z] of L) { const a = l[l.length - 1], b = await en(x, z); for (let k = 1; k <= 4; k++) l.push({ x: a.x + (b.x - a.x) * k / 4, y: a.y + (b.y - a.y) * k / 4 }); } await V.dedo(l); await V.corre(espera); await V.alza(l[l.length - 1]); await V.corre(120); };
  await va([[0, 0]], "de un salto", 500); await va([[0, -0.15]], "se pasa por atrás", 500); await va([[-0.15, -0.05], [0.15, -0.05], [-0.15, 0]], "de lado a lado", 350); await va([[0.15, -0.12], [0, 0.02], [0.03, -0.03]], "desde atrás", 400); await va([[0, 0.2], [0, -0.1], [0, 0.2], [0.02, 0]], "va y viene", 400);
  await V.foto("1-despues-de-todo"); V.fase("a la caja"); await suelta(V, "laminilla", "caja").catch(async () => { await V.ev("(__demo.objetos().soltar(false), 1)"); await V.corre(1500); });
};
/** lo mismo con el gotero y con el papel: lo que se lleva no atraviesa nada, sea lo que sea */
const locoCon = (/** @type {string} */ id, /** @type {string} */ donde, /** @type {string} */ casa) => async (/** @type {any} */ V) => {
  await V.hasta('__tlahcuilo.nivel === "alta" && !__tlahcuilo.cambiando', 20000); if (id === "papel") await V.ev("__demo.E.mancha = true"); await lista(V, id === "papel" ? 2 : 0); await V.corre(1000); await toma(V, id, donde);
  const de = async () => V.j(`(() => { const o = ${OBJ}.M.nucleo.objeto("${id}"); if (!o) return null; const p = __demo.pantallaDe([o.x, o.y, o.z]); return { y: o.y, sx: Math.max(4, Math.min(innerWidth - 4, p.x)), sy: Math.max(130, Math.min(innerHeight - 110, p.y)) }; })()`);
  for (const [f, L] of /** @type {[string, number[][]][]} */ ([["de un salto", [[0, 0]]], ["se pasa por atrás", [[0, -0.15]]], ["de lado a lado", [[-0.15, -0.05], [0.15, -0.05], [-0.15, 0]]], ["desde atrás", [[0.15, -0.12], [0, 0.02]]], ["va y viene", [[0, 0.2], [0, -0.1], [0, 0.2], [0.02, 0]]]])) {
    V.fase(f); const s = await de(); if (!s) break; const l = [{ x: s.sx, y: s.sy }]; for (const [x, z] of L) { const a = l[l.length - 1], b = await V.j(`(() => { const p = __demo.pantallaDe([${x}, ${s.y}, ${z}]); return { x: Math.max(4, Math.min(innerWidth - 4, p.x)), y: Math.max(130, Math.min(innerHeight - 110, p.y)) }; })()`); for (let k = 1; k <= 4; k++) l.push({ x: a.x + (b.x - a.x) * k / 4, y: a.y + (b.y - a.y) * k / 4 }); }
    await V.dedo(l); await V.corre(350); await V.alza(l[l.length - 1]); await V.corre(120);
  }
  await V.foto("1-despues-de-todo"); V.fase("el regreso"); await suelta(V, id, casa).catch(async () => { await V.ev("(__demo.objetos().soltar(false), 1)"); await V.corre(1500); });
};
const ocular = async (/** @type {any} */ V) => {
  await lista(V, 0); V.fase("se asoma"); await V.ev("(__demo.abrirOcular(), 1)"); await V.hasta('__demo.modo() === "ocular"', 6000); await V.corre(1500); await V.foto("1-las-dos-manos");
  V.fase("mueve el chico"); await V.ev("(__demo.moverMicro(0.0002), 1)"); await V.corre(500); V.fase("sale"); await V.ev("(__demo.cerrarOcular(), 1)"); await V.hasta('__demo.modo() === "normal"', 6000); await V.corre(1200);
};
const PRACTICA = "microscopio-demo/index.html?captura=1&ojos=1&nivel=alta", PC = { ancho: 1920, alto: 1080 };
const con = (/** @type {any} */ hace) => ({ hace }), zurdo = (/** @type {any} */ hace) => ({ q: "&zurdo=1", hace });
export default {
  url: "microscopio-demo/index.html?captura=enfocado&ojos=1&nivel=alta", listo: "!!window.__demo && !!__demo.objetos() && !!__demo.ojos() && !!__demo.tres().partes.micro_aceite_gotero && !document.body.innerText.includes('Cargando')",
  mesa: -0.0035, orilla: 0.37,      // el frente de la mesa (MESA.frente, mesa.js): de ahí hacia el alumno ya no hay mesa
  sin: /^(luz_|maitl_|guia_|sin nombre$|gota_aceite|grabado|vernier|hoja_sombra|sombra|agua_|cristal_|cv_sombra)/,      // luz, sombra y lo impreso: no son cuerpos
  junta: ["micro_carro_perilla_x", "micro_carro_perilla_y", "micro_pinza", "micro_diafragma_palanca", "micro_condensador", "micro_carro", "micro_platina", "micro_revolver", "micro_tornillo_macro", "micro_tornillo_micro", "micro_interruptor", "micro_perilla_luz", "micro_ocular", "micro_luz_led", "micro_base", "micro_brazo", "micro_aceite", "micro_caja_laminillas", "micro_papel_seda"],
  lleva: { gotero: /^micro_aceite_(gotero|tapa)$/, laminilla: /^micro_laminilla$/, papel: /^hoja_papel$/ },      // lo que va en la mano
  casa: { gotero: ["micro_aceite"], laminilla: ["micro_caja_laminillas"], papel: ["micro_papel_seda"] }, gira: ["gotero"],      // de ahí sale y entra derecho; la tapa del gotero da su vuelta
  punta: { gotero: { punta: [-0.115, 0.0015, -0.165], arriba: [-0.115, 0.0635, -0.165] } },      // para rodea-mano.mjs: la punta de lo que lleva y por dónde se toma, cuando está en su casa (m, mundo)
  nombres: { micro_brazo: "la columna", micro_base: "la base", micro_platina: "la platina", micro_carro: "el carro", micro_pinza: "la pinza", micro_revolver: "el revólver y los objetivos", micro_ocular: "el ocular", micro_aceite: "el frasco", micro_caja_laminillas: "la caja", micro_papel_seda: "el librito", micro_tornillo_macro: "el tornillo grande", micro_tornillo_micro: "el tornillo chico", micro_condensador: "el condensador", micro_carro_perilla_x: "la perilla del carro (x)", micro_carro_perilla_y: "la perilla del carro (y)", gotero: "el gotero", laminilla: "la laminilla", papel: "el papel" },
  guiones: { "loco-gotero": con(locoCon("gotero", `[${FRASCO[0]}, 0.06, ${FRASCO[1]}]`, "frasco")), "loco-papel": con(locoCon("papel", "[0.008, 0.003, 0.222]", "librito")), gota: con(gota("con el botón")), "gota-dedo": con(gota("con el dedo")), "gota-zurdo": zurdo(gota("con el botón")), "gota-dedo-zurdo": zurdo(gota("con el dedo")), papel: con(papel), "papel-zurdo": zurdo(papel), laminilla: con(laminilla), "laminilla-zurdo": zurdo(laminilla), empieza: { url: PRACTICA, hace: empieza() }, "empieza-rapido": { url: PRACTICA, hace: empieza(true) }, "empieza-rapido-pc": { url: PRACTICA, pantalla: PC, hace: empieza(true) }, "empieza-zurdo": { url: PRACTICA, q: "&zurdo=1", hace: empieza() }, cuadros: { url: PRACTICA, hace: cuadros }, "cuadros-pc": { url: PRACTICA, pantalla: PC, hace: cuadros }, loco: { url: PRACTICA, hace: loco() }, "loco-pc": { url: PRACTICA, pantalla: PC, hace: loco() }, "loco-arriba": { url: PRACTICA, hace: loco(1, -0.0005) }, "loco-arriba-pc": { url: PRACTICA, pantalla: PC, hace: loco(1, -0.0005) }, "loco-4x": { url: PRACTICA, hace: loco(0, 0) }, "loco-40x-pc": { url: PRACTICA, pantalla: PC, hace: loco(2, -0.008) }, ocular: con(ocular), "ocular-zurdo": zurdo(ocular) },
};
