// Prueba del recorrido de la unidad «Lo vivo de cerca» con toques reales (lección 1), a 360, 390 y 412 px, DPR 3, con
// captura de cada paso. Espera condiciones, no tiempos fijos (lección 2). La misión solo trae las dos laminillas rosas.
// NADA se simula: en los tres anchos el microscopio se enfoca con el dedo siguiendo su guía corta (luz, 4×, subir la
// platina, enfocar, 10×, afinar) y el paso se da por hecho con el aviso de verdad (muestra-enfocada / guia-terminada);
// y la plasmólisis se hace dentro de la célula con sus controles alternativos (a 360 × 640, en su página aparte).
// Para saber dónde poner el dedo en el microscopio se abre con captura=frio (deja la portada y da el gancho __demo):
// el gancho solo se usa para LEER posiciones y estado, nunca para mover nada.
// El misterio, los sonidos y el cuaderno por dentro los revisa probar-motores.mjs (con captura= el misterio no sale).
//   desde la raíz del repo:
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-unidad" "node plantilla/interactivos/unidad-lo-vivo-de-cerca/pruebas/probar-unidad.mjs <carpeta> 360,390,412 [corto]"
//   «corto»: solo los tres primeros pasos (cabe en un turno de 10 minutos); la suite completa dura unos 18.
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");   // plantilla/: la unidad enlaza plantilla/interfaz/
const SALIDA = process.argv[2] || join(tmpdir(), "carril-B", "unidad-lo-vivo");
const TODOS = [[360, 640, "cebolla-rosa"], [390, 844, "mejilla-rosa"], [412, 915, "cebolla-rosa"]];   // la misión solo trae las dos rosas
const ANCHOS = process.argv[3] ? TODOS.filter(([a]) => process.argv[3].split(",").map(Number).includes(a)) : TODOS;
const BIEN = { "cebolla-clara": ["planta", "pared", "cebolla"], "cebolla-rosa": ["planta", "pared", "cebolla"], "mejilla-rosa": ["animal", "membrana", "mejilla"] };
const OBS = { planta: { acomodo: "hileras", orilla: "gruesa", forma: "pareja" }, animal: { acomodo: "sueltas", orilla: "delgada", forma: "distinta" } };
let mal = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; return c; };
const URL_ = "interactivos/unidad-lo-vivo-de-cerca/index.html";

for (const [ancho, alto, muestra] of ANCHOS) {
  console.log(`== unidad · ${ancho} px · ${muestra}`);
  const [reino, razon, que] = BIEN[muestra], otro = reino === "planta" ? "animal" : "planta";
  const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8066 });
  const est = async () => JSON.parse(await A.evalua("JSON.stringify(__unidad.estado())"));
  const hasta = async (cond, ms, que_) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await A.evalua(cond)) return true; } catch { /* la página cambia */ } await A.w(200); } console.log("  (no llegó: " + que_ + ")"); return false; };
  const foto = (n) => A.foto(`${ancho}-${n}.png`);
  // dónde poner el dedo: el centro del elemento, ya a la vista. «en»: dentro del marco (suma dónde está el marco)
  const BUSCA = (sel, texto) => texto ? `[...d.querySelectorAll(${JSON.stringify(sel)})].find((b) => b.textContent.trim() === ${JSON.stringify(texto)})` : `d.querySelector(${JSON.stringify(sel)})`;
  const centro = async (sel, { texto = "", en = false } = {}) => JSON.parse(await A.evalua(`(async () => { const f = document.getElementById("marco-pieza"), d = ${en ? "f.contentDocument" : "document"};
    const el = ${BUSCA(sel, texto)}; if (!el) return "null"; el.scrollIntoView({ block: "center" }); await new Promise((r) => setTimeout(r, 120));
    const r = el.getBoundingClientRect(), o = ${en ? "f.getBoundingClientRect()" : "{ left: 0, top: 0 }"};
    return JSON.stringify({ x: o.left + r.left + r.width / 2, y: o.top + r.top + r.height / 2, w: r.width, h: r.height, apagado: !!el.disabled || !el.getClientRects().length }); })()`));
  const tocar = async (sel, op = {}) => { const c = await centro(sel, op); if (!c) { ok(false, `no encontré ${sel} ${op.texto || ""}`); return null; } await A.toque(c.x, c.y, op.espera ?? 250); return c; };
  const opcion = (id) => tocar(`[data-op="${id}"]`);
  const texto = (sel) => A.evalua(`document.querySelector(${JSON.stringify(sel)})?.textContent || ""`);
  const seguir = async (a) => { await hasta(`!document.getElementById("mando").hidden`, 4000, "botón para seguir"); await tocar("#seguir"); return ok((await est()).pasoId === a, `«Seguir» lleva a «${a}»`); };
  const cabe = async (donde) => { const r = JSON.parse(await A.evalua(`JSON.stringify({ w: document.documentElement.scrollWidth, v: innerWidth, chicos: [...document.querySelectorAll("button, summary")].filter((b) => b.getClientRects().length && b.getBoundingClientRect().height < 43.5).map((b) => b.textContent.trim().slice(0, 18)) })`));
    ok(r.w <= r.v + 1, `${donde}: nada se sale a lo ancho (${r.w} de ${r.v})`); ok(!r.chicos.length, `${donde}: ningún botón mide menos de 44 px${r.chicos.length ? " (" + r.chicos.join(", ") + ")" : ""}`);
    const ac = await A.evalua(`[...document.querySelectorAll(".principal, .ahora")].filter((b) => b.getClientRects().length).length`); ok(ac <= 1, `${donde}: un solo acento (${ac})`); };
  const apagado = async () => (await centro("#seguir")).apagado;

  await A.abrir(`${URL_}?nuevo&muestra=${muestra}&captura=frio`, { ancho, alto, dpr: 3, listo: "!!window.__unidad" });
  let e = await est();
  ok(e.pasoId === "misterio" && e.muestra === muestra, "abre en el misterio, con su laminilla");
  await cabe("misterio"); await foto("01-misterio");

  // ---- microscopio: se sigue la guía corta con el dedo, dentro del marco, hasta que avisa
  await seguir("microscopio");
  ok((await texto("#seguir")) === "Abrir el microscopio" && !!(await est()).falta, "sin enfocar, el botón de abajo abre el microscopio: no se puede seguir");
  ok(!(await A.evalua(`[...document.querySelectorAll("#paso button")].some((b) => /No pude/.test(b.textContent))`)), "antes de abrir el microscopio no hay salida «No pude enfocar»");
  ok(!(await A.evalua(`!!document.querySelector("#paso .hueco")`)), "el alumno no ve ningún letrero de hueco");
  await cabe("microscopio"); await foto("02-microscopio");
  {
    const F = `document.getElementById("marco-pieza")`, W = F + ".contentWindow";
    const jw = async (x) => JSON.parse(await A.evalua(`JSON.stringify((() => { const w = ${W}, D = w.__demo; return ${x}; })())`));
    await tocar("#seguir");
    ok(await hasta(`!document.getElementById("marco").hidden && /microscopio-demo.*incognita=1.*muestra=charco.*guia=enfocar/.test(${F}.src) && !/[?&]m=/.test(${F}.src)`, 4000, "marco del microscopio"), "«Abrir el microscopio» lo abre dentro de la unidad con ?incognita=1, ?muestra=charco y ?guia=enfocar (sin ?m=)");
    ok(await hasta(`!!${F}.contentDocument.getElementById("empezar")?.getClientRects().length`, 40000, "portada del microscopio"), "el microscopio carga");
    await A.w(400); await foto("02b-microscopio-portada");
    await tocar("#empezar", { en: true, espera: 300 });
    ok(await hasta(`!!(${W}.__demo && ${W}.__tlahcuilo && ${W}.__tlahcuilo.nivel && ${W}.__demo.guia())`, 60000, "guía corta lista"), "al tocar «Empezar» arranca la guía corta");
    await A.w(1200); await foto("02c-microscopio-guia");
    const quieto = async () => { for (let i = 0; i < 80 && (await A.evalua(`${W}.__demo.viajando()`)); i++) await A.w(50); await A.w(300); };
    // el punto del control que de verdad responde al dedo (si algo lo tapa, se busca alrededor)
    const punto = (c) => jw(`(() => { const p = D.pantallaControl(${JSON.stringify(c)}); if (!p) return null; for (let r = 0; r <= 48; r += 6) for (let k = 0; k < (r ? 12 : 1); k++) { const x = p.x + r * Math.cos(k * Math.PI / 6), y = p.y + r * Math.sin(k * Math.PI / 6); if (D.controlEn(x, y) === ${JSON.stringify(c)}) return { x: Math.round(x), y: Math.round(y) }; } return null; })()`);
    let pasos = new Set(), acciones = 0, giros = 0, conBoton = false; const traza = [];
    for (; acciones < 90 && !(await est()).micro; acciones++) {
      await quieto();
      const s = await jw(`({ paso: D.paso(), c: D.guia(), modo: D.modo(), mm: D.estadoFoco().focoT * D.estadoFoco().tol * 1000, rev: +D.E.rev.toFixed(2), micro: D.E.micro * 1000, o: (() => { const r = ${F}.getBoundingClientRect(); return [r.left, r.top]; })() })`);
      if (!pasos.has(s.paso)) { pasos.add(s.paso); await foto(`02d-guia-paso${s.paso + 1}`); }
      let c = s.c; traza.push(`${s.paso + 1}:${c}:${s.modo}:${s.mm.toFixed(3)}mm:rev${s.rev}`); if (!c) { await A.w(500); continue; }
      if (c === "micro" && s.modo !== "ocular") { await tocar("#b-ocular", { en: true, espera: 400 }); continue; }
      // el tornillo chico solo recorre ±0.3 mm: si falta más (o ya topó), se vuelve al grande, como haría un alumno
      if (c === "micro" && (Math.abs(s.mm) > 0.2 || Math.abs(s.micro) >= 0.29)) c = "macro";
      // el revólver: primero con el dedo, como pide la guía. Mirando por el ocular su tarjeta de texto lo tapa (pedido a A):
      // si no giró, se usa «Girar revólver» de los controles alternativos, que es lo que le queda al alumno
      if (c === "revolver" && giros >= 1) {
        if (!(await jw(`w.document.getElementById("alternativos").open`))) await tocar("#alternativos summary", { en: true, espera: 500 });
        await tocar("#o-revolver", { en: true, espera: 1500 }); conBoton = true; continue;
      }
      const p = await punto(c); if (!p) { await A.w(600); continue; }
      const X = s.o[0] + p.x, Y = s.o[1] + p.y;
      if (c === "interruptor") { await A.toque(X, Y, 500); continue; }
      // el revólver da un objetivo cada 110 px y al soltar encaja en el más cercano: con menos de medio paso se regresa
      if (c === "revolver") { giros++; await A.arrastrar(X, Y, Math.min(100, ancho - 8 - X), 0, 25, 30); await A.w(400); continue; }
      const sube = s.mm < 0 ? 1 : -1, px = c === "macro" ? Math.max(4, Math.min(100, Math.abs(s.mm) / 0.03)) : Math.max(24, Math.min(70, Math.abs(s.mm) / 0.0016));   // menos de ~20 px el tornillo lo toma como toque, no como giro
      await A.arrastrar(X, Y, 0, -px * sube, 10, 20); await A.w(250);
    }
    e = await est();
    ok(e.micro, `siguiendo la guía con el dedo, el microscopio avisa y el paso queda hecho (${acciones} gestos, pasos de la guía vistos: ${[...pasos].map((n) => n + 1).join(", ")})`);
    ok(/Enfocaste|Terminaste|Ya puedes volver/.test(await A.evalua(`document.getElementById("marco-estado").textContent`)), "la barra de la unidad dice que ya se puede volver");
    console.log(conBoton ? "  --  el revólver NO giró con el dedo mirando por el ocular: se usó «Girar revólver» de los controles alternativos (pedido a A)" : "  --  el revólver giró con el dedo");
    if (!e.micro) console.log("  (últimos gestos: " + traza.slice(-14).join(" | ") + ")");
    await foto("02e-microscopio-enfocado");
    await tocar("#marco-volver");
    ok(await hasta(`document.getElementById("marco").hidden`, 3000, "marco cerrado"), "«Volver a la unidad» cierra el microscopio");
    if (!e.micro) {      // no se simula nada: para poder probar el resto se toma la salida que tendría el alumno (y ya quedó contado como MAL)
      await tocar("button", { texto: "No pude enfocar: seguir" });
    }
    ok((await texto("#seguir")) === "Seguir" && !(await est()).falta, "ya se puede seguir");
  }

  // ---- muestra: enfocar con el dedo, recorrer, marcar lo que se ve
  await seguir("muestra");
  ok(await apagado(), "con la laminilla borrosa no se puede seguir");
  const blur = async () => parseFloat(await A.evalua(`getComputedStyle(document.querySelector(".lente img")).filter.replace(/[^0-9.]/g, "")`)) || 0;
  const b0 = await blur();
  ok(b0 > 2 && !(await A.evalua(`!!document.querySelector("[data-op^='acomodo']")`)), `empieza borrosa (${b0.toFixed(1)} px) y sin preguntas`);
  await cabe("muestra"); await foto("03-borrosa");
  e = await est();
  const r = await centro("[data-enfoque]"), xDe = (v) => r.x - r.w / 2 + 17 + (v / 100) * (r.w - 34);
  await A.arrastrar(xDe(e.foco), r.y, xDe(e.focoBueno) - xDe(e.foco), 0, 10, 30); await A.w(300);
  for (let k = 0; k < 20 && (await A.evalua(`!!document.querySelector("[data-enfoque]")`)); k++) { e = await est(); await tocar(`button[aria-label="Enfocar un poco hacia ${e.foco < e.focoBueno ? "arriba" : "abajo"}"]`, { espera: 120 }); }
  e = await est();
  ok(e.foco === e.focoBueno && await hasta(`/blur\\(0/.test(document.querySelector(".lente img").style.filter)`, 2000, "nítida"), `arrastrando el enfoque (y con los botones) queda nítida, y el enfoque se quita (${e.foco} de ${e.focoBueno})`);
  const hay = (k) => A.evalua(`!!document.querySelector("[data-op^='${k}:']")`);
  ok(await hay("acomodo") && !(await hay("orilla")) && !(await hay("forma")), "ya enfocada sale UNA pregunta (la del acomodo), no las tres");
  const t0 = await A.evalua(`document.querySelector(".lente").style.transform`), oc = await centro(".ocular");
  await A.arrastrar(oc.x, oc.y, -60, 40, 8, 25);
  ok((await A.evalua(`document.querySelector(".lente").style.transform`)) !== t0, "arrastrar la imagen la recorre");
  // la pregunta junto a la foto: sin desplazar nada, el ocular entero y todas las opciones están a la vista
  const junto = async (k) => { await A.evalua("scrollTo(0, 0), true"); await A.w(200); return JSON.parse(await A.evalua(`(() => { const o = document.querySelector(".ocular").getBoundingClientRect(), b = [...document.querySelectorAll("[data-op^='${k}:']")].map((x) => x.getBoundingClientRect());
    return JSON.stringify({ q: Math.round(document.querySelector(".panel").getBoundingClientRect().top), arriba: Math.round(o.top), abajo: Math.round(o.bottom), op0: Math.round(Math.min(...b.map((x) => x.top))), op1: Math.round(Math.max(...b.map((x) => x.bottom))), alto: innerHeight }); })()`)); };
  let j = await junto("acomodo");
  ok(j.arriba >= -1 && j.abajo <= j.q && j.op1 <= j.alto, `la foto y la pregunta caben juntas en la pantalla (foto ${j.arriba}–${j.abajo}, pregunta en ${j.q}, opciones ${j.op0}–${j.op1} de ${j.alto})`);
  await foto("03b-enfocada");
  await opcion(`acomodo:${OBS[otro].acomodo}`);
  e = await est();
  ok(!e.obs.acomodo && e.zoom === 2 && /Todavía no\. /.test(await texto("#haz")) && await A.evalua(`!!document.querySelector(".opcion.casi")`) && await hay("acomodo"), "marcar algo que no se ve ahí: no se guarda, acerca la vista, pide mirar otra vez y la pregunta sigue ahí");
  j = await junto("acomodo"); ok(j.abajo <= j.q && j.op1 <= j.alto, "con la pista también cabe todo sin desplazar"); await foto("03c-todavia-no");
  await opcion(`acomodo:${OBS[reino].acomodo}`);
  ok(await A.evalua(`!!document.querySelector(".opcion.si")`), "al acertar dice «Correcto»");
  ok(await hasta(`!!document.querySelector("[data-op^='orilla:']")`, 4000, "segunda pregunta") && !(await hay("acomodo")), "y pasa sola a la segunda pregunta");
  j = await junto("orilla");
  ok(j.arriba >= -1 && j.abajo <= j.q && j.op1 <= j.alto, `la segunda pregunta también queda junto a la foto (foto ${j.arriba}–${j.abajo}, pregunta en ${j.q}, opciones ${j.op0}–${j.op1} de ${j.alto})`);
  await foto("03d-segunda-pregunta");
  const espera = (op) => hasta(`!!document.querySelector('[data-op="${op}"]')`, 4000, op);
  await opcion(`orilla:${OBS[reino].orilla}`); await espera(`forma:${OBS[reino].forma}`); await opcion(`forma:${OBS[reino].forma}`); await hasta(`!document.getElementById("mando").hidden`, 4000, "botón para seguir");
  e = await est();
  ok(Object.keys(e.obs).length === 3 && !e.falta && /tres pistas/.test(await texto("#titulo")), "con las tres observaciones bien se puede seguir");
  await cabe("muestra con preguntas"); await foto("03e-observaciones");

  if (process.argv[4] === "corto") { await A.cerrar(); continue; }      // turno corto del semáforo: solo misterio, microscopio y muestra
  // ---- respuesta y etiqueta
  await seguir("respuesta");
  await opcion(`reino:${otro}`); await opcion(`razon:nucleo`);
  ok(!(await est()).resuelta && /núcleo/.test(await texto("#haz")), "«tienen núcleo» no alcanza: dice que las dos lo tienen");
  await cabe("razón"); await foto("04-razon-que-no-distingue");
  await opcion(`razon:${razon}`);
  e = await est(); ok(!e.resuelta && !e.reino && /del otro reino/.test(await texto("#haz")), "una razón cierta con el reino equivocado: regresa a decidir el reino y dice por qué");
  await opcion(`reino:${reino}`); await opcion("razon:color");
  ok(!(await est()).resuelta && /colorante/.test(await texto("#haz")), "«por su color»: explica que el color es del colorante");
  await opcion(`razon:${razon}`);
  ok(await hasta("__unidad.estado().resuelta", 4000, "resuelta"), "reino y razón correctos: resuelta");
  ok(await espera(`que:${que}`) && await apagado(), "sin etiqueta no se puede seguir");
  await opcion(`que:${que === "cebolla" ? "mejilla" : "cebolla"}`);
  ok(/Ya sabes que es de/.test(await texto("#haz")) && !!(await est()).falta, "una etiqueta que no cuadra lo dice y no deja seguir");
  await opcion(`que:${que}`); await hasta(`!document.getElementById("mando").hidden`, 4000, "botón para seguir");
  ok(!(await est()).falta && /resuelto/.test(await texto("#titulo")), "con la etiqueta bien se puede seguir");
  await tocar("#paso .boton"); ok(await A.evalua(`!!document.querySelector("#porque[open] .escalon")`), "«¿Por qué?» abre su primer escalón"); await foto("04c-porque");
  await tocar("#porque .escalon-sigue"); await tocar("#porque .escalon-sigue"); await tocar("#porque .escalon-sigue");
  ok(!(await A.evalua(`!!document.querySelector("#porque[open]")`)), "sube los tres escalones y «Entendido» lo cierra");
  await cabe("respuesta"); await foto("04b-etiqueta");

  // ---- salir y volver: mismo paso, mismas respuestas
  await A.abrir(URL_, { ancho, alto, dpr: 3, listo: "!!window.__unidad" });
  e = await est();
  ok(e.pasoId === "respuesta" && e.muestra === muestra && e.resuelta && e.etiqueta.que === que, "al salir y volver se cae en el mismo paso, con lo ya hecho");

  // ---- predicción
  await seguir("prediccion");
  ok(await apagado(), "sin predicción no se puede seguir");
  await opcion("prediccion:hincha");
  ok((await est()).prediccion === "hincha", "la predicción se anota sin calificarla");
  await cabe("predicción"); await foto("05-prediccion");

  // ---- célula
  await seguir("celula");
  ok((await texto("#seguir")) === "Abrir la célula" && !!(await est()).falta, "sin probarlo en la célula no se puede seguir");
  await foto("06-celula");
  ok(!(await A.evalua(`[...document.querySelectorAll("#paso button")].some((b) => /No pude/.test(b.textContent))`)), "antes de abrirla no hay botón para saltársela");
  const aparte = alto < 700;                               // pantalla baja: la célula abre en su propia página
  const W = aparte ? "window" : `document.getElementById("marco-pieza").contentWindow`, en = !aparte;
  ok((await est()).baja === aparte, `a ${ancho} × ${alto} la célula abre ${aparte ? "en su propia página" : "dentro de la unidad"}`);
  await tocar("#seguir");
  if (aparte) {
    ok(await hasta(`/sub-celula-vegetal/.test(location.pathname) && !!window.__sub && __sub.listo()`, 60000, "célula lista en su página"), "«Abrir la célula» lleva a la página de la célula y carga");
    ok(await A.evalua(`!!document.getElementById("volver-unidad")?.getClientRects().length && !document.getElementById("b-cuaderno")?.getClientRects().length`), "ahí hay «Regresar a la unidad» en lugar del cuaderno");
  } else {
    ok(await hasta(`!document.getElementById("marco").hidden && !!${W}.__sub && ${W}.__sub.listo()`, 60000, "célula lista"), "«Abrir la célula» la abre dentro de la unidad y carga");
    ok(await hasta(`/Falta/.test(document.getElementById("marco-estado").textContent)`, 4000, "estado del marco"), "la barra dice qué falta");
  }
  const sobre = async () => JSON.parse(await A.evalua(`(() => { const d = ${W}.document, m = d.getElementById("escena").getBoundingClientRect(), g = d.getElementById("pista").getBoundingClientRect(); return JSON.stringify({ mesa: Math.round(m.bottom), guia: Math.round(g.top), fin: Math.round(g.bottom), alto: ${W}.innerHeight }); })()`));
  let s = await sobre();
  ok(s.mesa <= s.guia + 1, `la mesa no tapa la guía (la mesa acaba en ${s.mesa} y la guía empieza en ${s.guia})`);
  await A.w(500); await foto("06b-celula-abierta");
  // de verdad: con los controles alternativos de la célula (toques reales en sus botones)
  await tocar(".alternativos summary", { en });
  await tocar(`[data-hacer="cargar-sal"]`, { en });
  for (let k = 0; k < 6; k++) await tocar(`[data-hacer="gota"]`, { en, espera: 700 });
  await A.w(900);                                           // el gotero ya regresó a su frasco
  const guia = await A.evalua(`${W}.document.getElementById("pista").textContent`);
  ok(!/Gotero lleno/.test(guia), `después de echar gotas la guía no se queda en «Gotero lleno» (dice: «${guia.slice(0, 60)}…»)`);
  await tocar(`[data-hacer="papel"]`, { en });
  let listo = false;
  for (let v = 0; v < 12 && !listo; v++) {
    listo = await hasta(`${W}.__sub.estado().despegada`, 12000, "plasmólisis (sigo echando gotas)");
    if (!listo) for (let k = 0; k < 4; k++) await tocar(`[data-hacer="gota"]`, { en, espera: 700 });
  }
  ok(listo, "plasmólisis hecha de verdad, con toques");
  s = await sobre();
  ok(s.mesa <= s.guia + 1, `con los controles abiertos la mesa tampoco tapa la guía (${s.mesa} y ${s.guia})`);
  await foto("06c-celula-despegada");
  if (aparte) {
    ok(JSON.parse(await A.evalua(`localStorage.getItem("cv-unidad-lo-vivo-celula-v1") || "{}"`)).despegada === true, "la célula deja dicho en el almacén que se despegó");
    await A.evalua(`document.getElementById("volver-unidad").scrollIntoView({ block: "center" }), true`); await A.w(200);
    const v = JSON.parse(await A.evalua(`(() => { const r = document.getElementById("volver-unidad").getBoundingClientRect(); return JSON.stringify({ x: r.left + r.width / 2, y: r.top + r.height / 2, h: r.height }); })()`));
    ok(v.h >= 44, `«Volver a la unidad» mide ${Math.round(v.h)} px de alto`);
    await A.toque(v.x, v.y, 300);
    ok(await hasta(`!!window.__unidad && __unidad.estado().pasoId === "celula"`, 15000, "de vuelta en la unidad"), "«Volver a la unidad» regresa al mismo paso");
    ok((await est()).celula.despegada, "y la unidad ya sabe que se despegó");
  } else {
    ok(await hasta("__unidad.estado().celula.despegada", 3000, "aviso de la célula"), "la unidad se entera desde el marco");
    await tocar("#marco-volver");
    ok(await hasta(`document.getElementById("marco").hidden`, 3000, "marco cerrado"), "«Volver a la unidad» cierra la célula");
  }
  ok(/Predijiste: .*Pasó: /.test(await A.evalua(`document.getElementById("haz").textContent`)) && /Por/.test(await texto("#paso .boton")), "de vuelta compara con la predicción y ofrece el porqué");
  await cabe("célula hecha"); await foto("06d-comparacion");

  // ---- cuaderno (Amatl) y ponte a prueba
  await seguir("cuaderno");
  ok(await A.evalua(`!document.querySelector(".hueco") && /pared celular|membrana/.test(document.querySelector(".resumen").textContent)`), "el cuaderno muestra el resumen; el alumno no ve ningún letrero de hueco");
  ok((await texto("#seguir")) === "Guardar en mi cuaderno", "el botón de abajo guarda"); await tocar("#seguir");
  ok(await hasta(`typeof __unidad.estado().guardado === "string"`, 8000, "página guardada"), "«Guardar en mi cuaderno» guarda la página"); await hasta(`document.getElementById("seguir").textContent === "Seguir"`, 4000, "botón Seguir");
  await cabe("cuaderno"); await foto("07-cuaderno");
  await seguir("prueba");
  e = await est();
  ok(e.retoMuestra !== muestra, `el reto trae otra laminilla (${e.retoMuestra})`);
  const [rr, rz] = BIEN[e.retoMuestra];
  await opcion(`reto-reino:${rr === "planta" ? "animal" : "planta"}`); ok(/Todavía no/.test(await texto("#haz")), "si falla el reto, da una pista y se puede repetir");
  await opcion(`reto-reino:${rr}`); await espera(`reto-razon:${rz}`); await opcion(`reto-razon:${rz}`);
  const correctas = [1, 2, 1, 0, 2];
  for (let i = 0; i < 5; i++) {
    await espera(`p${i}:0`);
    if (i === 1) { await opcion("p1:0"); ok(/Todavía no/.test(await texto("#haz")) && await apagado(), "si falla una pregunta, da una pista y no pasa a la siguiente"); await foto("08a-todavia-no"); }      // mal a propósito
    await opcion(`p${i}:${correctas[i]}`); if (i === 3) { await cabe("pregunta contestada"); await foto("08b-pregunta"); } await tocar("#seguir");
  }
  ok(/4 de 6 a la primera/.test(await texto("#haz")), "una pregunta a la vez; al final dice cuántas salieron a la primera (4 de 6), sin puntos ni reloj");
  await cabe("ponte a prueba"); await foto("08-prueba");
  await tocar("#atras"); ok((await est()).pasoId === "cuaderno", "«Atrás» regresa un paso");

  // ---- vista del maestro: ahí sí están los letreros de hueco
  await A.abrir(URL_ + "?maestro=1", { ancho, alto, dpr: 3, listo: "!!window.__unidad" });
  e = await est();
  ok(e.pasoId === "cuaderno" && e.maestro && !(await A.evalua(`!!document.querySelector("#paso .hueco")`)), "el cuaderno ya no es un hueco, ni para el maestro");
  await tocar(`button[aria-label^="Paso 2 "]`);
  ok(await A.evalua(`/Para el maestro/.test(document.querySelector("#paso .hueco")?.textContent || "")`), "con ?maestro=1 el paso del microscopio enseña su hueco, dicho para el maestro");
  await foto("07b-microscopio-maestro");
  await tocar(`button[aria-label^="Paso 7 "]`);
  await A.abrir(URL_, { ancho, alto, dpr: 3, listo: "!!window.__unidad" });

  // ---- empezar de nuevo: pide confirmar
  await tocar(".mas summary"); await tocar("#de-nuevo"); ok((await est()).pasoId === "cuaderno", "«Empezar de nuevo» no borra hasta confirmar");
  await tocar("#de-nuevo-si"); e = await est();
  ok(e.pasoId === "misterio" && !e.resuelta, "al confirmar vuelve al misterio, sin avance");

  if (ancho === 412) {       // proyector: 1920 × 1080 con mouse, en modo clase (solo capturas y que nada se salga)
    await A.abrir(`${URL_}?nuevo&muestra=mejilla-rosa`, { ancho: 1920, alto: 1080, movil: false, dpr: 1, listo: "!!window.__unidad" });
    await A.evalua(`document.documentElement.dataset.modoClase = "si", true`);
    await cabe("proyector, misterio"); await A.foto("proyector-01-misterio.png");
    await A.evalua(`(() => { const s = JSON.parse(localStorage.getItem("cv-unidad-lo-vivo-v1")); s.paso = 2; s.llego = 2; s.micro = true; s.foco = s.focoBueno; localStorage.setItem("cv-unidad-lo-vivo-v1", JSON.stringify(s)); return true; })()`);
    await A.abrir(URL_, { ancho: 1920, alto: 1080, movil: false, dpr: 1, listo: "!!window.__unidad" });
    await A.evalua(`document.documentElement.dataset.modoClase = "si", true`); await A.w(400);
    await cabe("proyector, muestra"); await A.foto("proyector-03-muestra.png");
  }
  await A.cerrar();
}
console.log(mal ? `\n${mal} MAL` : "\ntodo bien");
process.exit(mal ? 1 : 0);
