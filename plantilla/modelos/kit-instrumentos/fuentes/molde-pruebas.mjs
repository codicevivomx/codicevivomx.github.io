// molde-pruebas.mjs — la prueba que llevan todas las piezas del molde (docs/molde.md). La pieza solo dice quién es; lo demás sale de sus datos:
//   1. los datos se entienden, cada motor está o trae su razón, y no queda nada del ejemplo (revisar-piezas)
//   2. se lee y se toca en 360, 433, PC y proyector: nada se sale, nada tapa nada, 44 px por botón, letra y contraste suficientes
//   2b. «Letra grande» agranda frases, letreros y botones a 360 y 433, y nada se encima (letra-grande.mjs)
//   3. la mano: el mismo gesto da el mismo valor en los tres niveles de dibujo, se ve en el modelo y suena
//   4. la práctica completa siguiendo «recorrido»: misterio, predicción, pasos, descubrimiento y cuaderno
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { arrancar } from "./probador.mjs";
import { medirLetra } from "./letra-grande.mjs";
import { VIGIA } from "./vigia-cuadros.mjs";
import { revisarPieza } from "./revisar-piezas.mjs";

export const PANTALLAS = [{ n: "360", ancho: 360, alto: 640, movil: true, letra: 13 }, { n: "433", ancho: 433, alto: 940, movil: true, letra: 13 },
  { n: "pc", ancho: 1366, alto: 768, movil: false, letra: 14 }, { n: "proyector", ancho: 1920, alto: 1080, movil: false, letra: 24 }];
const cad = JSON.stringify;
/** al fallar una espera: qué se estaba viendo */
const SE_VE = '(() => { const i = window.__pieza?.motores.interfaz; return i ? " · se ve «" + (document.querySelector(".om-titulo")?.textContent.trim() || "") + "», modo " + i.modo + ", paso " + i.pasoId + ", " + JSON.stringify(__pieza.estado()) : ""; })()';

/** en la página: textos chicos o de poco contraste, cosas fuera de la pantalla y botones tapados o chicos */
export const LECTURA = (/** @type {number} */ letra) => `(() => {
  const malos = [], ve = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.visibility !== "hidden" && +s.opacity > 0.05; };
  const nombre = (e) => (e.id ? "#" + e.id : e.tagName.toLowerCase()) + " «" + e.textContent.trim().slice(0, 28) + "»";
  const c2d = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const rgba = (c) => { c2d.clearRect(0, 0, 1, 1); c2d.fillStyle = c; c2d.fillRect(0, 0, 1, 1); return [...c2d.getImageData(0, 0, 1, 1).data]; };
  const luz = (c) => { const f = (x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const fondo = (e) => { const capas = []; for (; e; e = e.parentElement) { const azul = e.matches(".om-decide.principal") && e.firstElementChild, c = rgba(getComputedStyle(azul || e).backgroundColor); capas.push(c); if (c[3] === 255) break; } let b = [255, 255, 255]; for (const c of capas.reverse()) b = b.map((x, i) => x + (c[i] - x) * c[3] / 255); return b; };
  const capa = document.querySelector("dialog[open]") || document.body;
  const w = document.createTreeWalker(capa, NodeFilter.SHOW_TEXT), vistos = new Set();
  while (w.nextNode()) { const e = w.currentNode.parentElement; if (!w.currentNode.data.trim() || vistos.has(e) || !ve(e) || e.closest("script, style, select, .solo-lector, [hidden]")) continue; vistos.add(e);
    const s = getComputedStyle(e), px = parseFloat(s.fontSize), r = e.getBoundingClientRect(), a = luz(rgba(s.color)), b = luz(fondo(e)), k = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    if (px < ${letra}) malos.push(nombre(e) + " mide " + px.toFixed(1) + " px"); if (k < 4.5 && !e.closest(":disabled")) malos.push(nombre(e) + " contraste " + k.toFixed(1));
    if (r.left < -0.5 || r.right > innerWidth + 0.5) malos.push(nombre(e) + " se sale de lado"); }
  for (const b of capa.querySelectorAll("button, input[type=range]")) { if (!ve(b) || b.disabled) continue; const r = b.getBoundingClientRect(); if (b.offsetHeight < 44) malos.push(nombre(b) + " mide " + b.offsetHeight + " px de alto");
    if (r.top < innerHeight && r.bottom > 0) { const e = document.elementFromPoint(r.x + r.width / 2, Math.min(innerHeight - 1, r.y + r.height / 2)); if (e && !b.contains(e) && !e.contains(b)) malos.push(nombre(b) + " tapado por " + nombre(e)); } }
  if (document.documentElement.scrollWidth > innerWidth) malos.push("la página se desliza de lado");
  return malos; })()`;

/** @param {{ id: string, raiz: string, salida?: string, puerto?: number }} o @returns {Promise<number>} 0 si todo está bien */
export async function probarPieza({ id, raiz, salida = join(tmpdir(), "molde", id), puerto = +(process.env.PUERTO_PIEZA || 8071) }) {
  let n = 0; const mal = /** @type {string[]} */ ([]);
  const ok = (/** @type {any} */ c, /** @type {string} */ que, /** @type {any} */ detalle = "") => { n++; if (!c) mal.push(que); console.log(`${c ? "ok   " : "FALLA"} ${que}${detalle !== "" ? ` · ${detalle}` : ""}`); };
  const { EVENTOS } = await import(pathToFileURL(join(raiz, "kit", "sonidos", "eventos.js")).href + `?${Date.now()}`), R = revisarPieza(raiz, id, EVENTOS);
  ok(!R.mal.length, "los datos se entienden y cada motor está o trae su razón", R.mal.join(" | "));
  ok(!R.ejemplo.length || process.env.CON_EJEMPLO === "1", "no queda nada del ejemplo con el que nació", R.ejemplo.join(", "));

  const tope = setTimeout(() => { console.log("tiempo agotado (4 min)"); process.exit(1); }, 240000);      // si Chrome se muere, se suelta el turno
  const A = await arrancar({ raiz, salida, puerto }), js = A.evalua;
  const hasta = async (/** @type {string} */ expr, que = expr, ms = 20000) => { for (let t = 0; t < ms; t += 100) { if (await js(expr).catch(() => false)) return true; await A.w(100); } throw new Error(`no llegó: ${que}${await js(SE_VE).catch(() => "")}`); };
  const LISTA = "window.__pieza?.abierta === true", errores = () => A.consola.filter((c) => /^(ERROR|HTTP|RED|error)/.test(c));
  const abrir = async (/** @type {any} */ p, captura = true) => { await A.abrir(`${id}/index.html${captura ? "?captura=1" : ""}`, { ...p, dpr: 1, listo: LISTA }); await hasta(LISTA, "la pieza abre", 40000); };
  const limpiar = () => js(`(async () => { localStorage.clear(); await new Promise((r) => { const q = indexedDB.deleteDatabase("cv-amatl"); q.onsuccess = q.onerror = q.onblocked = r; }); })()`);
  // toque de verdad en el centro de un botón: antes se exige que esté en la pantalla y sin nada encima
  async function tocar(/** @type {string} */ sel, texto = "") {
    const busca = `[...document.querySelectorAll(${cad(sel)})].find((x) => x.getClientRects().length && !x.disabled && (!${cad(texto)} || x.textContent.trim() === ${cad(texto)}))`;
    await hasta(`!!${busca}`, `botón ${texto || sel}`); await js(`${busca}.scrollIntoView({ block: "nearest" })`);
    // lo que sale difuminado todavía no se puede tocar (visibility): se espera a que termine de aparecer, él y lo que lo contiene. Si no termina, se dice
    const listo = `(() => { for (let e = ${busca}; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.visibility !== "visible" || +s.opacity < 0.99) return false; } return true; })()`; await hasta(listo, `termina de aparecer: ${texto || sel}`, 5000);
    const p = await js(`(() => { const b = ${busca}, r = b.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2, e = document.elementFromPoint(x, y); return { x, y, libre: !!e && b.contains(e) }; })()`);
    if (!p.libre) throw new Error(`tapado o fuera de la pantalla: ${texto || sel}`);
    await A.toque(p.x, p.y, 120);
  }
  const hace = async (/** @type {string} */ id) => { if (await NUEVA()) await js(`(__pieza.hacer(${cad(id)}), 0)`); else await tocar(`[data-accion="${id}"]`); };
  const E = () => js("__pieza.estado()"), sonaron = () => js("window.__caquiztli ? __caquiztli.registro().length : 0"), paginas = () => js("__pieza.motores.Amatl ? __pieza.motores.Amatl.C.paginas().then((ps) => ps.map((p) => p.tipo)) : []");
  // las piezas que nacen con la interfaz de «Ojos y manos» (kit/pieza/interfaz.js): lo mismo, con sus botones
  const NUEVA = () => js("!!window.__pieza?.motores.interfaz"), frase = () => js(`[...document.querySelectorAll(".om-titulo, .om-texto:not(.om-aviso)")].map((x) => x.textContent.trim()).join(". ")`);
  const TITULO = `(document.querySelector(".om-titulo")?.textContent.trim() || "")`;
  const D = await (await import("node:fs/promises")).readFile(join(raiz, id, `${id}.json`), "utf8").then(JSON.parse);

  try {
    // ---- 2 · se lee y se toca en las cuatro pantallas
    for (const p of PANTALLAS) {
      await abrir(p); if (p.n === "360") { await limpiar(); await abrir(p); ok(!(await js("__pieza.revisar()")).length, "cada gancho de la página tiene quien le conteste", (await js("__pieza.revisar()")).join(" | ")); }
      const m = await js(LECTURA(p.letra)); ok(!m.length, `${p.n}: todo se lee y se puede tocar`, m.slice(0, 6).join(" | ")); await A.foto(`${id}-${p.n}.png`);
    }
    // ---- 2b · «Letra grande»: la primera pantalla, Ajustes y cada paso. En la prueba del molde se fija la escala a propósito, como en la mesa Pesar: tiene que fallar
    for (const p of PANTALLAS.slice(0, 2)) {
      await abrir(p); const malas = /** @type {string[]} */ ([]); let n = 0;
      const mira = async (/** @type {string} */ donde) => { const r = await medirLetra(A, { foto: `${id}-letra-${p.n}-${donde}.png` }); n += r.n; malas.push(...r.mal.map((x) => `${donde}: ${x}`)); return r; };
      await mira("abre");
      if (p.n === "360" && process.env.CON_EJEMPLO === "1") { const pon = (/** @type {string} */ v) => js(`(document.querySelectorAll(".ax").forEach((x) => ${v ? `x.style.setProperty("--e", "${v}")` : 'x.style.removeProperty("--e")'}), document.querySelectorAll(".ax").length)`); if (await pon("1")) { const r = await medirLetra(A); ok(r.mal.some((x) => /no crece/.test(x)), "si la página fija la escala, la prueba de «Letra grande» lo encuentra", r.mal[0] || "no lo vio"); await pon(""); } }
      if (await NUEVA()) { for (const x of await js("(__pieza.comodidad?.pasos || []).filter((p) => p.tipo === 'accion').map((p) => p.id)")) { await js(`(__pieza.motores.interfaz.irA(${cad(x)}), 0)`); await A.w(700); await mira(x); }
        await js('(document.querySelector(".om-ajustes")?.click(), 0)'); await A.w(700); if (await js('!!document.querySelector("dialog[open]")')) await mira("ajustes"); }
      ok(n > 0 && !malas.length, `${p.n}: «Letra grande» agranda todo y nada se encima`, malas.slice(0, 6).join(" | ") || `${n} textos`);
    }
    // ---- 3 · la mano, en los tres niveles
    const g = (D.gestos || [])[0], niveles = D.cuerpo ? ["ligera", "alta", "deluxe"] : [];
    if (D.cuerpo) {
      await abrir(PANTALLAS[1]); const valores = /** @type {Record<string, number>} */ ({}), que = g?.control || D.cuerpo.mueve[0].con, M = D.cuerpo.mueve || [], nodo = (M.find((/** @type {any} */ m) => m.con === que) || M.find((/** @type {any} */ m) => m.nodo === g?.nodo) || M[0])?.nodo;      // si el modelo sigue a la física y no al dedo, el nodo que se toma
      for (const nivel of niveles) {
        if (await NUEVA()) await js(`(__pieza.motores.Tlahcuilo.TLA.elegir(${cad(nivel)}), 0)`); else await tocar(`#nivel-sel button[data-nivel="${nivel}"]`);
        await hasta(`__pieza.motores.Tlahcuilo.TLA.nivel === ${cad(nivel)} && !__pieza.motores.Tlahcuilo.TLA.cambiando`, `entra ${nivel}`, 60000);
        await js("__pieza.reiniciar()"); await A.w(200);
        const pose = () => js(`(() => { const n = __pieza.motores.Tlahcuilo.TLA.nodos[${cad(nodo)}]; return [...n.position.toArray(), n.rotation.x, n.rotation.y, n.rotation.z].join(); })()`), v0 = (await E())[que], p0 = await pose(), s0 = await sonaron();
        if (g) { const o = await js(`(() => { const p = ${g.nodo ? `__pieza.motores.Tlahcuilo.vista.enPantalla(${cad(g.nodo)})` : "null"}, r = document.getElementById("lienzo").getBoundingClientRect(); return p || { x: r.x + r.width / 4, y: r.y + r.height / 2 }; })()`), d = 90 * (g.sentido || 1); await A.arrastrar(o.x, o.y, g.eje === "y" ? 0 : d, g.eje === "y" ? -d : 0); }
        else await hace(`${D.acciones.find((/** @type {any} */ a) => a.cambia === que && a.suma > 0).id}`);
        await hasta(`__pieza.estado()[${cad(que)}] !== ${v0}`, `${nivel}: la mano cambia «${que}»`); await A.w(300); for (let t = 0; t < 2500 && (await pose()) === p0; t += 100) await A.w(100);      // un resorte tarda en llegar
        const v1 = (await E())[que]; valores[nivel] = v1;
        ok(v1 !== v0 && (await pose()) !== p0, `${nivel}: la mano cambia el valor y el modelo lo sigue`, `${v0} → ${v1}`);
        if (D.sonidos) ok(await sonaron() > s0, `${nivel}: moverlo suena (registro de Caquiztli)`);
        await A.foto(`${id}-${nivel}.png`);
      }
      ok(new Set(niveles.map((k) => valores[k].toFixed(6))).size === 1, "el mismo gesto da el mismo valor en los tres niveles", cad(valores));
    }
    // ---- 3b · ningún cuadro vacío: ni al bajar la calidad sola ni al cambiar el alto (la barra del navegador), tampoco en pausa
    if (D.cuerpo) {
      const guion = (await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: VIGIA })).result.identifier; await abrir(PANTALLAS[0]);
      const alto = async (/** @type {number} */ h) => { await A.cdp("Emulation.setDeviceMetricsOverride", { width: PANTALLAS[0].ancho, height: h, deviceScaleFactor: 1, mobile: true }); await A.w(500); };
      const cuenta = async (/** @type {string} */ que) => { const v = await js("({ vacios: __vigia.vacios, cambios: __vigia.cambios })"); ok(v.cambios > 0 && v.vacios === 0, `${que}, ningún cuadro vacío`, `${v.vacios} vacíos, ${v.cambios} cambios de tamaño`); };
      await js("__calidad.forzada = false; __calidad.poner('alta', 'prueba'); 0"); await A.w(500);
      ok(await js("__vigia.empezar()"), "encuentra el lienzo 3D");
      // baja paso por paso hasta ligera, como en un celular lento. No todos cambian el lienzo (de deluxe a alta, no): se cuentan los cuadros de todo el camino
      const paso = () => js("[__pieza.motores.Tlahcuilo.TLA.nivel, __calidad.nivel, __calidad.escala].join(' ')"), camino = [await paso()];
      for (let k = 0; k < 6 && !/ ligera /.test(camino[k]); k++) {
        await js("__vigia.lento()"); let ya = camino[k]; for (let t = 0; t < 5000 && (ya === camino[k] || await js("!!__pieza.motores.Tlahcuilo.TLA.cambiando")); t += 100) { await A.w(100); ya = await paso(); }
        if (ya === camino[k]) break; await A.w(700); camino.push(await paso());
      }
      ok(/^ligera ligera /.test(camino[camino.length - 1]), "la calidad baja sola hasta ligera", camino.join(" → ")); await cuenta("al bajar la calidad sola");
      await js("__vigia.empezar()"); await alto(PANTALLAS[0].alto - 56); await cuenta("al cambiar el alto");
      await js("__pieza.pausar(); __vigia.empezar()"); await alto(PANTALLAS[0].alto); await cuenta("en pausa, al cambiar el alto"); await js("__pieza.seguir(); 0");
      await A.cdp("Page.removeScriptToEvaluateOnNewDocument", { identifier: guion });
    }
    // ---- 4 · la práctica, siguiendo «recorrido»
    await limpiar(); await abrir(PANTALLAS[0], false);
    const nueva = await NUEVA();
    if (nueva && D.tlamatini) {
      await hasta(`${TITULO} === ${cad(D.tlamatini.misterio.titulo)}`, "abre con la pregunta"); await A.w(900); const m = await js(LECTURA(13)); ok(!m.length, "la pregunta se lee en 360", m.slice(0, 4).join(" | ")); await A.foto(`${id}-misterio.png`);
      await tocar(".om-decide.principal", "Empezar"); await hasta("!!__pieza.motores.interfaz.pasoId", "empieza la práctica"); await A.w(900);
      const x = await js("__pieza.comodidad.pasos.find((p) => p.id === __pieza.motores.interfaz.pasoId)"), t = await frase(); ok(t.includes(x.accion) && t.includes(x.donde), "el paso dice qué hacer y dónde", t);
      if (D.cuerpo && x.senala) { await hasta("!!document.querySelector('.om-trazos > g[data-senal]:not([data-fuera])')", "se señala la parte", 3000); ok(true, "la parte se señala desde el principio"); await A.foto(`${id}-paso.png`); }
    } else if (D.tlamatini) {
      await hasta(`document.getElementById("misterio")?.open === true`, "sale el misterio al abrir"); const m = await js(LECTURA(13)); ok(!m.length, "el misterio se lee en 360", m.slice(0, 4).join(" | ")); await A.foto(`${id}-misterio.png`);
      await tocar("#misterio button", "Investigar"); await hasta(`!document.getElementById("pasos").hidden`, "abre Guíame");
      // la primera acción se lee completa: qué hacer y dónde (G, 28 dic: solo salía el lugar)
      const q = JSON.parse(await js(`JSON.stringify((() => { const P = __pieza, C = P.comodidad, t = document.getElementById("paso-texto").textContent, x = C?.pasos.find((p) => p.id === P.motores.Tlamatini.pasoId?.()); return x ? { t, accion: x.accion, donde: x.donde || "" } : null; })())`)); if (q) ok(q.t.includes(q.accion.replace(/[.\s]+$/, "")) && q.t.includes(q.donde), "el paso dice qué hacer y dónde", q.t);
    }
    for (const x of D.recorrido) {
      if (x.toca) await hace(x.toca);
      if (x.predice && nueva) { await hasta(`document.getElementById("app").dataset.modo === "predice"`, `sale la predicción con «${x.predice}»`); await tocar(".om-respuestas button", x.predice); await A.w(700); continue; }
      if (x.predice) { await hasta(`[...document.querySelectorAll("#paso-acciones button")].some((b) => b.textContent.trim() === ${cad(x.predice)})`, `sale la predicción con «${x.predice}»`); const m = await js(LECTURA(13)); ok(!m.length, "la predicción se lee en 360", m.slice(0, 4).join(" | ")); await A.foto(`${id}-prediccion.png`); await tocar("#paso-acciones button", x.predice); }
      if (x.lleva) for (const [k, v] of Object.entries(x.lleva)) await js(`__pieza.poner(${cad(k)}, ${cad(v)})`);
    }
    if (nueva && D.tlamatini) {
      for (const p of D.tlamatini.predicciones || []) { await hasta(`document.getElementById("app").dataset.modo === "compara" && /^(¡Así fue!|Pasó otra cosa)/.test(${TITULO})`, `Tlamatini compara «${p.id}» con lo que pasó`); await A.w(700); const m = await js(LECTURA(13)); ok(!m.length, "la comparación se lee en 360", m.slice(0, 4).join(" | ") || await frase()); await A.foto(`${id}-comparacion.png`); await tocar(".om-decide.principal", "Seguir"); }
      await hasta(`document.getElementById("app").dataset.modo === "fin"`, "la práctica termina"); await A.w(700); ok(true, "la práctica se completa con «recorrido»", await frase()); await A.foto(`${id}-fin.png`);
    } else if (D.tlamatini) {
      await hasta(`/Predijiste/.test(document.getElementById("paso-texto").textContent)`, "Tlamatini compara lo predicho con lo que pasó"); ok(true, "la comparación sale", await js(`document.getElementById("paso-texto").textContent`)); await A.foto(`${id}-comparacion.png`);
      if (await js(`[...document.querySelectorAll("#paso-acciones button")].some((b) => b.textContent.trim() === "Guardar en mi cuaderno")`)) await tocar("#paso-acciones button", "Guardar en mi cuaderno");
      await tocar("#paso-acciones button", "Seguir"); await hasta(`document.getElementById("paso-num").textContent === "¡Listo!"`, "Guíame termina"); ok(true, "la práctica se completa con «recorrido»");
    }
    if (D.coleccion) {
      await hasta(`__pieza.motores.Amatl.C.paginas().then((ps) => ps.some((p) => p.tipo === "hallazgo"))`, "el descubrimiento se guarda"); const antes = (await paginas()).length;
      const nota = (D.acciones || []).find((/** @type {any} */ a) => a.anota); if (nota) { if (nueva) await tocar(".om-decide.principal", "Guardar en mi cuaderno"); else await tocar(`[data-accion="${nota.id}"]`); await hasta(`__pieza.motores.Amatl.C.paginas().then((ps) => ps.length === ${antes + 1})`, "anotar guarda una página"); }
      const total = (await paginas()).length; await abrir(PANTALLAS[0]); ok((await paginas()).length === total, "tras recargar, el cuaderno sigue ahí", `${total} páginas`);
    }
    ok(await js("(window.__avisosError || []).length === 0") && !errores().length, "sin avisos ni errores en todo el recorrido", errores().join(" | ").slice(0, 300));
  } catch (e) { ok(false, "la prueba llegó al final", /** @type {any} */ (e).stack); await A.foto(`${id}-falla.png`).catch(() => {}); console.log(errores().join("\n").slice(0, 900)); }
  clearTimeout(tope); A.cerrar();
  console.log(`\n${n} revisiones · capturas en ${salida}\n${mal.length ? `FALLARON ${mal.length}:\n  ${mal.join("\n  ")}` : "TODO BIEN"}`);
  return mal.length ? 1 : 0;
}
