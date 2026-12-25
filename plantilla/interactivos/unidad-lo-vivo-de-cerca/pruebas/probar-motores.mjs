// Prueba corta de los tres motores en la unidad «Lo vivo de cerca» (Tlamatini, Amatl y Caquiztli), con toques reales.
// No abre el microscopio ni la célula (eso lo hace probar-unidad.mjs): parte de un avance guardado con el formato de antes
// de los motores, y así comprueba también que quien ya tenía avance no lo pierde. Tarda menos de 1 minuto por ancho.
//   desde la raíz del repo:
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-motores" "node plantilla/interactivos/unidad-lo-vivo-de-cerca/pruebas/probar-motores.mjs <carpeta> 390"
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");   // plantilla/: la unidad enlaza plantilla/interfaz/
const SALIDA = process.argv[2] || join(tmpdir(), "carril-B", "unidad-motores");
const ANCHOS = [[360, 640], [390, 844], [412, 915]].filter(([a]) => !process.argv[3] || process.argv[3].split(",").map(Number).includes(a));
const URL_ = "interactivos/unidad-lo-vivo-de-cerca/index.html";
let mal = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; return c; };
// un avance como lo guardaba la unidad antes de los motores (guardado: false, predicción por su id)
const VIEJO = { v: 1, paso: 6, llego: 6, semilla: 1234567, muestra: "mejilla-rosa", foco: 50, focoBueno: 50, zoom: 1, obs: { acomodo: "sueltas", orilla: "delgada", forma: "distinta" }, reino: "animal",
  razon: "membrana", resuelta: true, etiqueta: { que: "mejilla", evidencia: "animal" }, prediccion: "hincha", micro: true, celula: { despegada: true, recuperada: true }, reto: null, prueba: {}, guardado: false };

for (const [ancho, alto] of ANCHOS) {
  console.log(`== motores · ${ancho} px`);
  const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8067 });
  const est = async () => JSON.parse(await A.evalua("JSON.stringify(__unidad.estado())"));
  const hasta = async (cond, ms, que) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await A.evalua(cond)) return true; } catch { /* la página cambia */ } await A.w(150); } console.log("  (no llegó: " + que + ")"); return false; };
  const foto = (n) => A.foto(`${ancho}-motores-${n}.png`);
  const texto = (sel) => A.evalua(`document.querySelector(${JSON.stringify(sel)})?.textContent || ""`);
  const tocar = async (sel, t = "") => {
    const c = JSON.parse(await A.evalua(`(async () => { const el = [...document.querySelectorAll(${JSON.stringify(sel)})].find((b) => !${JSON.stringify(t)} || b.textContent.trim() === ${JSON.stringify(t)}); if (!el) return "null";
      el.scrollIntoView({ block: "center" }); await new Promise((r) => setTimeout(r, 120)); const r = el.getBoundingClientRect(); return JSON.stringify({ x: r.left + r.width / 2, y: r.top + r.height / 2 }); })()`));
    if (!c) return ok(false, `no encontré ${sel} ${t}`);
    await A.toque(c.x, c.y, 300); return true;
  };
  const abrir = (cola = "") => A.abrir(URL_ + cola, { ancho, alto, dpr: 3, listo: "!!window.__unidad" });
  const poner = (cambio) => A.evalua(`(() => { localStorage.setItem("cv-unidad-lo-vivo-v1", ${JSON.stringify(JSON.stringify({ ...VIEJO, ...cambio }))}); return true; })()`);
  const sonidos = async (ev) => JSON.parse(await A.evalua(`JSON.stringify(__caquiztli.registro().filter((r) => r.evento === "clasifica/${ev}"))`));
  const paginas = async () => JSON.parse(await A.evalua(`(async () => JSON.stringify((await __unidad.C.paginas()).map((p) => ({ id: p.id, tipo: p.tipo, titulo: p.titulo, datos: p.datos, foto: !!p.imagen, hallazgo: p.hallazgo || "" }))))()`));

  // ---- Tlamatini: el misterio
  await abrir("?nuevo&muestra=mejilla-rosa");
  ok(await A.evalua(`!!document.querySelector("dialog#misterio[open]")`), "la primera vez sale el misterio, puesto por Tlamatini");
  ok(JSON.parse(await A.evalua(`JSON.stringify([__unidad.T.sinEntender, __unidad.T.faltan])`)).flat().length === 0, "Tlamatini entiende todos los datos declarados");
  await foto("01-misterio");
  const cab = JSON.parse(await A.evalua(`JSON.stringify([...document.querySelectorAll("#misterio button, #misterio h2, #misterio p")].map((b) => { const r = b.getBoundingClientRect(); return { b: b.tagName === "BUTTON", l: r.left, r: r.right, t: r.top, f: r.bottom, h: r.height }; }))`));
  ok(cab.every((r) => r.l >= 0 && r.r <= ancho && r.t >= 0 && r.f <= alto && (!r.b || r.h >= 43.5)), "el misterio cabe entero en la pantalla y sus botones miden 44 px o más");
  await tocar("#misterio button", "Por mi cuenta");
  ok(!(await A.evalua(`!!document.getElementById("misterio")`)) && (await est()).pasoId === "misterio", "«Por mi cuenta» lo cierra y se queda en el primer paso");
  await abrir("?nuevo&muestra=mejilla-rosa"); await tocar("#misterio button", "Investigar");
  ok((await est()).pasoId === "microscopio", "«Investigar» lleva al microscopio");
  await abrir();
  ok(!(await A.evalua(`!!document.getElementById("misterio")`)) && (await est()).pasoId === "microscopio", "con avance guardado no vuelve a salir: cae en su paso");

  // ---- Caquiztli: enfocar y acertar
  await poner({ paso: 2, llego: 2, foco: 46, focoBueno: 53, obs: {} }); await abrir();
  for (let k = 0; k < 6 && (await A.evalua(`!!document.querySelector("[data-enfoque]")`)); k++) await tocar(`button[aria-label="Enfocar un poco hacia arriba"]`);
  let s = await sonidos("foto.observa");
  ok(s.length === 1 && s[0].sono, `al quedar nítida suena una sola vez (${JSON.stringify(s.map((x) => [x.sono, x.motivo]))})`);
  await tocar(`[data-op="acomodo:hileras"]`); ok(!(await sonidos("respuesta.bien")).length, "al fallar no suena nada");
  await tocar(`[data-op="acomodo:sueltas"]`); s = await sonidos("respuesta.bien"); ok(s.length === 1 && s[0].sono, "al acertar suena");

  // ---- la predicción sale del motor
  await poner({ paso: 4, llego: 4, prediccion: null, celula: { despegada: false, recuperada: false } }); await abrir();
  ok((await A.evalua(`document.querySelectorAll('[data-op^="prediccion:"]').length`)) === 3, "la predicción pone las tres opciones declaradas"); await foto("02-prediccion");
  await tocar(`[data-op="prediccion:encoge"]`); ok((await est()).prediccion === "encoge", "la predicción se anota");

  // ---- Amatl: con un avance de antes de los motores
  await poner({}); await abrir();
  let e = await est();
  ok(e.pasoId === "cuaderno" && e.prediccion === "hincha" && e.etiqueta.que === "mejilla" && e.celula.despegada, "un avance guardado antes de los motores no se pierde: mismo paso, misma etiqueta y predicción");
  const res = await texto(".resumen");
  ok(/Mejilla|mejilla/.test(res) && /membrana/.test(res) && /Predijiste.*Pasó/.test(res), `el paso 7 enseña etiqueta, evidencia y la comparación de Tlamatini («${res.slice(0, 170)}…»)`);
  ok(!(await A.evalua(`!!document.querySelector("#paso input, #paso textarea, #paso [contenteditable], #paso .hueco")`)), "sin nombre, sin texto libre y sin letrero de hueco"); await foto("03-cuaderno");
  await A.w(500);
  ok((await paginas()).filter((p) => p.hallazgo).length === 2, "lo que ya había encontrado (la etiqueta y la célula despegada) queda anotado como descubrimiento");
  await tocar("#seguir", "Guardar en mi cuaderno");
  await hasta(`typeof __unidad.estado().guardado === "string"`, 8000, "página guardada");
  const pags = await paginas(), mia = pags.filter((p) => p.tipo === "foto"), claves = mia[0]?.datos.map((d) => d[0]) || [];
  ok(mia.length === 1 && mia[0].foto && ["Etiqueta", "Evidencia", "Mi predicción", "Lo que pasó"].every((k) => claves.includes(k)) && mia[0].datos.every((d) => d[1] && d[1] !== "—"), `queda una página con foto, etiqueta, evidencia, predicción y lo que pasó (${JSON.stringify(mia[0]?.datos)})`);
  s = await sonidos("tarjeta.pone"); ok(s.length === 1 && s[0].sono, "al guardar suena");
  await foto("04-guardado");
  await abrir();
  ok(await hasta(`/Ya está en tu cuaderno/.test(document.getElementById("titulo").textContent)`, 5000, "ya está"), "al volver dice que ya está en tu cuaderno, sin guardarla dos veces");
  await tocar("#paso button", "Abrir mi cuaderno");
  ok(await hasta(`!!document.querySelector("dialog.cv-amatl[open] article")`, 5000, "cuaderno abierto"), "«Abrir mi cuaderno» lo abre con su página"); await A.w(300); await foto("05-cuaderno-abierto");
  await tocar("dialog.cv-amatl button", "Terminar clase"); await tocar("dialog.cv-amatl button", "Dejar limpio"); await tocar("dialog.cv-amatl button", "Sí, borrar todo el cuaderno"); await A.w(500);
  await tocar("dialog.cv-amatl button", "Listo"); await A.w(500);
  ok(!(await paginas()).length && await hasta(`document.getElementById("seguir").textContent === "Guardar en mi cuaderno"`, 3000, "botón"), "si «Terminar clase» lo vació, se puede guardar otra vez");
  await abrir(); await A.w(500); ok(!(await paginas()).length, "y al recargar lo borrado no regresa solo");

  // ---- Ajustes en silencio
  await A.evalua(`(() => { const a = JSON.parse(localStorage.getItem("codice-ajustes") || "{}"); a.volumen = 0; localStorage.setItem("codice-ajustes", JSON.stringify(a)); return true; })()`);
  await poner({}); await abrir();
  await tocar("#seguir", "Guardar en mi cuaderno"); await hasta(`typeof __unidad.estado().guardado === "string"`, 8000, "página guardada");
  s = await sonidos("tarjeta.pone"); ok(s.length > 0 && s.every((x) => !x.sono), `con el volumen de Ajustes en 0 no suena nada (${s.map((x) => x.motivo).join(", ")})`);

  // ---- no se alcanzó a ver
  await poner({ paso: 5, llego: 5, celula: { despegada: false, recuperada: false, abierta: true, saltada: true } }); await abrir();
  ok(/No se alcanzó a ver/.test(await texto("#titulo")), "si no pudo despegarla, la comparación dice que no se alcanzó a ver, sin inventar un resultado"); await foto("06-sin-ver");
  await A.cerrar();
}
console.log(mal ? `\n${mal} MAL` : "\ntodo bien");
process.exit(mal ? 1 : 0);
