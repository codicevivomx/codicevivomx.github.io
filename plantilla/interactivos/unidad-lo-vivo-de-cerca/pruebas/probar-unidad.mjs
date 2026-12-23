// Prueba del recorrido de la unidad «Lo vivo de cerca» con toques reales (lección 1), a 360, 390 y 412 px, DPR 3, con
// captura de cada paso. Espera condiciones, no tiempos fijos (lección 2). A cada ancho le toca una laminilla distinta.
// Lo que se toca de verdad: todos los botones y opciones de la unidad, el enfoque (arrastre y botones), recorrer la foto,
// abrir y cerrar el microscopio y la célula. A 412 px la plasmólisis se hace de verdad dentro de la célula, con sus
// controles alternativos. A 360 y 390 el aviso de la célula se SIMULA (se dice en cada renglón), igual que el aviso
// «célula encontrada» del microscopio a 360 (a 390 se usa el botón «Ya enfoqué»): enfocar el microscopio completo es
// la suite del carril dueño.
//   desde la raíz del repo:
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-unidad" "node plantilla/interactivos/unidad-lo-vivo-de-cerca/pruebas/probar-unidad.mjs <carpeta> 360,390,412"
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const SALIDA = process.argv[2] || join(tmpdir(), "carril-B", "unidad-lo-vivo");
const TODOS = [[360, 640, "cebolla-clara"], [390, 844, "mejilla-azul"], [412, 915, "cebolla-rosa"]];
const ANCHOS = process.argv[3] ? TODOS.filter(([a]) => process.argv[3].split(",").map(Number).includes(a)) : TODOS;
const BIEN = { "cebolla-clara": ["planta", "pared", "cebolla"], "cebolla-rosa": ["planta", "pared", "cebolla"], "mejilla-azul": ["animal", "membrana", "mejilla"] };
const OBS = { planta: { acomodo: "hileras", orilla: "gruesa", forma: "pareja" }, animal: { acomodo: "sueltas", orilla: "delgada", forma: "distinta" } };
let mal = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; return c; };
const URL_ = "unidad-lo-vivo-de-cerca/index.html";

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
    return JSON.stringify({ x: o.left + r.left + r.width / 2, y: o.top + r.top + r.height / 2, w: r.width, h: r.height, apagado: !!el.disabled }); })()`));
  const tocar = async (sel, op = {}) => { const c = await centro(sel, op); if (!c) { ok(false, `no encontré ${sel} ${op.texto || ""}`); return null; } await A.toque(c.x, c.y, op.espera ?? 250); return c; };
  const opcion = (id) => tocar(`[data-op="${id}"]`);
  const seguir = async (a) => { await tocar("#seguir"); return ok((await est()).pasoId === a, `«Seguir» lleva a «${a}»`); };
  const cabe = async (donde) => { const r = JSON.parse(await A.evalua(`JSON.stringify({ w: document.documentElement.scrollWidth, v: innerWidth, chicos: [...document.querySelectorAll("button")].filter((b) => b.offsetParent && b.getBoundingClientRect().height < 43.5).map((b) => b.textContent.trim().slice(0, 18)) })`));
    ok(r.w <= r.v + 1, `${donde}: nada se sale a lo ancho (${r.w} de ${r.v})`); ok(!r.chicos.length, `${donde}: ningún botón mide menos de 44 px${r.chicos.length ? " (" + r.chicos.join(", ") + ")" : ""}`); };
  const apagado = async () => (await centro("#seguir")).apagado;

  await A.abrir(`${URL_}?nuevo&muestra=${muestra}`, { ancho, alto, dpr: 3, listo: "!!window.__unidad" });
  let e = await est();
  ok(e.pasoId === "misterio" && e.muestra === muestra, "abre en el misterio, con su laminilla");
  await cabe("misterio"); await foto("01-misterio");

  // ---- microscopio
  await seguir("microscopio");
  ok(await apagado(), "sin enfocar no se puede seguir");
  await cabe("microscopio"); await foto("02-microscopio");
  if (ancho !== 390) {
    await tocar("button.grande");
    ok(await hasta(`!document.getElementById("marco").hidden && /microscopio-demo/.test(document.getElementById("marco-pieza").src)`, 4000, "marco del microscopio"), "«Abrir el microscopio» lo abre dentro de la unidad");
    ok(await hasta(`document.getElementById("marco-pieza").contentDocument.readyState === "complete" && !!document.getElementById("marco-pieza").contentDocument.__unidad`, 40000, "microscopio cargado"), "el microscopio carga y la unidad lo escucha");
    await A.w(600); await foto("02b-microscopio-abierto");
    await A.evalua(`document.getElementById("marco-pieza").contentDocument.dispatchEvent(new CustomEvent("celula-encontrada", { detail: { muestra: "charco", aumento: 10 } })), true`);
    ok(await hasta("__unidad.estado().micro", 3000, "aviso del microscopio"), "con el aviso «célula encontrada» (SIMULADO aquí) el paso queda hecho");
    await tocar("#marco-volver");
    ok(await hasta(`document.getElementById("marco").hidden`, 3000, "marco cerrado"), "«Volver a la unidad» cierra el microscopio");
  } else {
    await tocar("button", { texto: "Ya enfoqué con el microscopio" });
    ok((await est()).micro, "el botón «Ya enfoqué con el microscopio» deja seguir");
  }

  // ---- muestra: enfocar con el dedo, recorrer, marcar lo que se ve
  await seguir("muestra");
  ok(await apagado(), "con la laminilla borrosa no se puede seguir");
  const blur = async () => parseFloat(await A.evalua(`getComputedStyle(document.querySelector(".lente img")).filter.replace(/[^0-9.]/g, "")`)) || 0;
  const b0 = await blur();
  ok(b0 > 2 && !(await A.evalua(`!!document.querySelector("[data-op^='acomodo']")`)), `empieza borrosa (${b0.toFixed(1)} px) y sin preguntas`);
  await cabe("muestra"); await foto("03-borrosa");
  e = await est();
  const r = await centro("#enfoque"), xDe = (v) => r.x - r.w / 2 + 12 + (v / 100) * (r.w - 24);
  await A.arrastrar(xDe(e.foco), r.y, xDe(e.focoBueno) - xDe(e.foco), 0, 10, 30); await A.w(200);
  for (let k = 0; k < 20; k++) { e = await est(); if (Math.abs(e.foco - e.focoBueno) <= 2) break; await tocar(`button[aria-label="Enfocar un poco hacia ${e.foco < e.focoBueno ? "arriba" : "abajo"}"]`, { espera: 80 }); }
  e = await est();
  ok(Math.abs(e.foco - e.focoBueno) <= 4 && (await blur()) < b0, `arrastrando el enfoque y con los botones queda nítida (${e.foco} de ${e.focoBueno})`);
  ok(await A.evalua(`!!document.querySelector("[data-op^='acomodo']")`), "ya enfocada salen las preguntas de lo que se ve");
  const t0 = await A.evalua(`document.querySelector(".lente").style.transform`), oc = await centro(".ocular");
  await A.arrastrar(oc.x, oc.y, -60, 40, 8, 25);
  ok((await A.evalua(`document.querySelector(".lente").style.transform`)) !== t0, "arrastrar la imagen la recorre");
  await foto("03b-enfocada");
  await opcion(`acomodo:${OBS[otro].acomodo}`);
  e = await est();
  ok(!e.obs.acomodo && e.zoom === 2 && /Mira otra vez/.test(await A.evalua(`document.querySelector("#paso .aviso").textContent`)), "marcar algo que no se ve ahí: no se guarda, acerca la vista y pide mirar otra vez");
  await foto("03c-mira-otra-vez");
  for (const k of ["acomodo", "orilla", "forma"]) await opcion(`${k}:${OBS[reino][k]}`);
  e = await est();
  ok(Object.keys(e.obs).length === 3 && !e.falta, "con las tres observaciones bien se puede seguir");
  await cabe("muestra con preguntas"); await foto("03d-observaciones");

  // ---- respuesta y etiqueta
  await seguir("respuesta");
  await opcion(`reino:${otro}`); await opcion("razon:nucleo");
  ok(!(await est()).resuelta && /núcleo/.test(await A.evalua(`document.querySelector("#paso .aviso").textContent`)), "«tiene núcleo» no alcanza: explica que las dos lo tienen");
  await foto("04-razon-que-no-distingue");
  await opcion(`reino:${reino}`); await opcion("razon:color");
  ok(!(await est()).resuelta && /colorante/.test(await A.evalua(`document.querySelector("#paso .aviso").textContent`)), "«por el color»: explica que el color es del colorante");
  await opcion(`razon:${razon}`);
  ok((await est()).resuelta && await A.evalua(`!!document.querySelector("#paso .porque")`), "reino y razón correctos: resuelta, con su porqué");
  await tocar(".porque > details > summary");
  ok(await A.evalua(`document.querySelector(".porque > details").open`), "«¿Por qué?» abre el segundo escalón");
  ok(await apagado(), "sin etiqueta no se puede seguir");
  await opcion(`que:${que === "cebolla" ? "mejilla" : "cebolla"}`); await opcion(`evidencia:${reino}`);
  ok(/no cuadra/.test(await A.evalua(`document.querySelector(".etiqueta-caja").textContent`)) && !!(await est()).falta, "una etiqueta que no cuadra lo dice y no deja seguir");
  await opcion(`que:${que}`);
  ok(!(await est()).falta, "con la etiqueta bien se puede seguir");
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
  ok(await apagado(), "sin probarlo en la célula no se puede seguir");
  await foto("06-celula");
  await tocar("button.grande");
  ok(await hasta(`!document.getElementById("marco").hidden && !!document.getElementById("marco-pieza").contentWindow.__sub && document.getElementById("marco-pieza").contentWindow.__sub.listo()`, 60000, "célula lista"), "«Abrir la célula» la abre dentro de la unidad y carga");
  ok(await hasta(`/Falta/.test(document.getElementById("marco-estado").textContent)`, 4000, "estado del marco"), "la barra dice qué falta");
  await A.w(500); await foto("06b-celula-abierta");
  if (ancho === 412) {       // de verdad: con los controles alternativos de la célula
    await tocar(".alternativos summary", { en: true });
    await tocar(`[data-hacer="cargar-sal"]`, { en: true });
    for (let k = 0; k < 6; k++) await tocar(`[data-hacer="gota"]`, { en: true, espera: 700 });
    await tocar(`[data-hacer="papel"]`, { en: true });
    let listo = false;
    for (let v = 0; v < 12 && !listo; v++) {
      listo = await hasta("__unidad.estado().celula.despegada", 12000, "plasmólisis (sigo echando gotas)");
      if (!listo) for (let k = 0; k < 4; k++) await tocar(`[data-hacer="gota"]`, { en: true, espera: 700 });
    }
    ok(listo, "plasmólisis hecha de verdad dentro del marco: la unidad se entera");
    await foto("06c-celula-despegada");
  } else {
    await A.evalua(`(() => { const w = document.getElementById("marco-pieza").contentWindow, de = w.__sub.estado; w.__sub.estado = () => ({ ...de(), despegada: true }); return true; })()`);
    ok(await hasta("__unidad.estado().celula.despegada", 3000, "aviso de la célula"), "cuando la célula dice «despegada» (SIMULADO aquí) el paso queda hecho");
  }
  await tocar("#marco-volver");
  ok(await hasta(`document.getElementById("marco").hidden`, 3000, "marco cerrado"), "«Volver a la unidad» cierra la célula");
  ok(/Dijiste/.test(await A.evalua(`document.getElementById("paso").textContent`)), "de vuelta compara con la predicción y da el porqué");
  await cabe("célula hecha"); await foto("06d-comparacion");

  // ---- cuaderno (hueco) y ponte a prueba
  await seguir("cuaderno");
  ok(await A.evalua(`!!document.querySelector("#paso .hueco") && /pared celular|membrana/.test(document.querySelector(".resumen").textContent)`), "el cuaderno muestra el resumen y dice claro que es un hueco");
  await cabe("cuaderno"); await foto("07-cuaderno");
  await seguir("prueba");
  e = await est();
  ok(e.retoMuestra !== muestra, `el reto trae otra laminilla (${e.retoMuestra})`);
  const [rr, rz] = BIEN[e.retoMuestra];
  await opcion(`reto-reino:${rr}`); await opcion(`reto-razon:${rz}`);
  ok(/Bien: es de/.test(await A.evalua(`document.getElementById("paso").textContent`)), "el reto se contesta en un intento y dice el resultado");
  const correctas = [1, 2, 1, 0, 2];
  for (let i = 0; i < 5; i++) await opcion(`p${i}:${i === 1 ? 0 : correctas[i]}`);      // la segunda, mal a propósito
  ok(/4 de 5 preguntas bien/.test(await A.evalua(`document.getElementById("paso").textContent`)), "cinco preguntas con su explicación; dice cuántas salieron bien (4 de 5), sin puntos ni reloj");
  await cabe("ponte a prueba"); await foto("08-prueba");
  await tocar("#atras"); ok((await est()).pasoId === "cuaderno", "«Atrás» regresa un paso");

  // ---- empezar de nuevo: pide confirmar
  await tocar("#de-nuevo"); ok((await est()).pasoId === "cuaderno", "«Empezar de nuevo» no borra hasta confirmar");
  await tocar("#de-nuevo-si"); e = await est();
  ok(e.pasoId === "misterio" && !e.resuelta, "al confirmar vuelve al misterio, sin avance");

  if (ancho === 412) {       // proyector: 1920 × 1080 con mouse, en modo clase (solo capturas y que nada se salga)
    await A.abrir(`${URL_}?nuevo&muestra=mejilla-azul`, { ancho: 1920, alto: 1080, movil: false, dpr: 1, listo: "!!window.__unidad" });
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
