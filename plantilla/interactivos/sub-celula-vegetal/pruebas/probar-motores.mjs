// Prueba corta de los motores en la célula vegetal (Maitl, Ollin, Tlamatini, Amatl y Caquiztli), con toques reales. La plasmólisis se
// hace de verdad, con los controles alternativos. La práctica con el dedo la revisa probar-look-dev.mjs.
//   desde la raíz del repo:
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-motores" "node plantilla/interactivos/sub-celula-vegetal/pruebas/probar-motores.mjs <carpeta> 390"
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");   // plantilla/: las piezas usan ../../interfaz/
const SALIDA = process.argv[2] || join(tmpdir(), "carril-B", "celula-motores");
const ANCHOS = [[360, 640], [390, 844], [412, 915], [433, 961]].filter(([a]) => !process.argv[3] || process.argv[3].split(",").map(Number).includes(a));
const URL_ = "interactivos/sub-celula-vegetal/c/index.html?calidad=ligera";
let mal = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; return c; };

for (const [ancho, alto] of ANCHOS) {
  console.log(`== célula, motores · ${ancho} px`);
  const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8068 });
  const hasta = async (cond, ms, que) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await A.evalua(cond)) return true; } catch { /* la página cambia */ } await A.w(150); } console.log("  (no llegó: " + que + ")"); return false; };
  const foto = (n) => A.foto(`${ancho}-celula-${n}.png`);
  const tocar = async (sel, t = "", espera = 300) => {
    const c = JSON.parse(await A.evalua(`(async () => { const el = [...document.querySelectorAll(${JSON.stringify(sel)})].find((b) => b.getClientRects().length && (!${JSON.stringify(t)} || b.textContent.trim() === ${JSON.stringify(t)})); if (!el) return "null";
      el.scrollIntoView({ block: "center" }); await new Promise((r) => setTimeout(r, 120)); const r = el.getBoundingClientRect(); return JSON.stringify({ x: r.left + r.width / 2, y: r.top + r.height / 2 }); })()`));
    if (!c) return ok(false, `no encontré ${sel} ${t}`);
    await A.toque(c.x, c.y, espera); return true;
  };
  const abrir = (cola = "") => A.abrir(URL_ + cola, { ancho, alto, dpr: 3, listo: "!!window.__sub" });
  const texto = (sel) => A.evalua(`document.querySelector(${JSON.stringify(sel)})?.textContent || ""`);
  const tarjeta = () => A.evalua(`!document.getElementById("pasos").hidden`);
  const cabe = async (sel, que) => { const m = JSON.parse(await A.evalua(`JSON.stringify([...document.querySelectorAll(${JSON.stringify(sel)})].filter((b) => b.getClientRects().length).map((b) => { const r = b.getBoundingClientRect(); return { n: b.textContent.trim().slice(0, 24), l: r.left, r: r.right, t: r.top, b: r.bottom, h: r.height, boton: b.tagName === "BUTTON" }; }).filter((r) => r.l < -0.5 || r.r > ${ancho} + 0.5 || r.t < -0.5 || r.b > ${alto} + 0.5 || (r.boton && r.h < 43.5)).map((r) => r.n))`)); ok(!m.length, `${que}: cabe entero y sus botones miden 44 px o más${m.length ? " (" + m.join(", ") + ")" : ""}`); };
  const paginas = async () => JSON.parse(await A.evalua(`__sub.C.paginas().then((ps) => JSON.stringify(ps.map((p) => ({ id: p.id, tipo: p.tipo, d: Object.fromEntries(p.datos), foto: !!p.imagen, hallazgo: p.hallazgo || "" }))))`));
  const suenan = async (ev) => JSON.parse(await A.evalua(`JSON.stringify(__caquiztli.registro().filter((r) => r.evento === "ph/${ev}").map((r) => r.sono))`));
  const hacer = (que, espera) => tocar(`[data-hacer="${que}"]`, "", espera);
  // gotas y papel con los botones, hasta que se cumpla
  const practicar = async (cual, cond) => {
    await hacer("cargar-" + cual);
    for (let v = 0; v < 14; v++) {
      if (await A.evalua(cond)) return true;
      const e = JSON.parse(await A.evalua("JSON.stringify(__sub.estado())"));
      if (e.papel.mojado >= 1) { await hacer("papel"); await hasta("__sub.estado().papel.mojado < 1", 15000, "la tira empapada con las usadas"); }
      if (e.charco < 1) await hacer("gota", 500);   // una basta; otra solo si se acabó
      if (JSON.parse(await A.evalua("JSON.stringify(__sub.estado().papel.enPila)"))) { await hacer("papel"); await hasta("__sub.estado().papel.puesto && __sub.estado().charco >= 1", 15000, "la gota y el papel en su lugar"); }
      await hasta(`${cond} || __sub.estado().charco < 1 || __sub.estado().papel.mojado >= 1`, 30000, "charco o papel");
    }
    return A.evalua(cond);
  };
  try {
    // una página de antes de los motores
    await abrir("&captura=1");
    await A.evalua(`(() => { localStorage.setItem("cv-cuaderno", JSON.stringify([{ pieza: "sub-celula-vegetal", titulo: "Célula de cebolla", fecha: 1766000000000, dibujo: "", partes: ["Núcleo"], plasmolisis: true, recuperada: false, ahora: 62, minimo: 60, gotas: 9 }])); return true; })()`);
    await abrir();
    ok(await A.evalua(`!!document.querySelector("dialog#misterio[open]")`), "abierta sola, sale su propio misterio");
    ok(JSON.parse(await A.evalua(`JSON.stringify([__sub.T.sinEntender, __sub.T.faltan])`)).flat().length === 0, "Tlamatini entiende todos los datos declarados");
    await cabe("#misterio button, #misterio h2, #misterio p", "misterio"); await foto("01-misterio");
    await tocar("#misterio button", "Investigar");
    ok(await hasta("__sub.listo()", 20000, "lista") && await tarjeta() && /agua con sal/.test(await texto("#paso-texto")), "«Investigar» pide la predicción antes de tocar la sal");
    await cabe("#pasos button, #paso-texto", "predicción");
    ok(await A.evalua(`document.getElementById("ocular").getBoundingClientRect().bottom <= document.getElementById("pasos").getBoundingClientRect().top + 24`), "la tarjeta no tapa el ocular"); await foto("02-prediccion");
    await tocar("#pasos button", "Se hincha");
    ok(!(await tarjeta()), "al contestar se quita y se puede practicar"); await foto("03-practica");
    await tocar(".alternativos summary");
    ok(await practicar("sal", "__sub.estado().despegada"), "plasmólisis hecha de verdad, con los botones");
    ok(await hasta(`!document.getElementById("pasos").hidden`, 3000, "comparación") && /Predijiste: Se hincha.*Pasó: Lo de adentro se encoge/.test(await texto("#paso-texto")), "compara lo predicho con lo que pasó en la célula");
    await A.w(300); await cabe("#pasos button, #paso-texto", "comparación"); await foto("04-compara");
    await tocar("#pasos button", "Guardar en mi cuaderno", 600); await tocar("#pasos button", "Seguir");
    ok(/agua de la llave/.test(await texto("#paso-texto")) && await tarjeta(), "sigue la segunda predicción");
    await tocar("#pasos button", "Se vuelve a llenar");
    ok(await practicar("llave", "__sub.estado().recuperada"), "con agua de la llave se vuelve a llenar");
    ok(await hasta(`!document.getElementById("pasos").hidden`, 3000, "comparación") && /Tu idea se cumplió/.test(await texto("#paso-texto")), "la segunda comparación dice que la idea se cumplió"); await foto("05-compara-llave");
    await tocar("#pasos button", "Seguir"); ok(!(await tarjeta()), "al terminar no queda ninguna tarjeta");
    // Maitl y Ollin: toda la práctica pasó por ellos
    const m = JSON.parse(await A.evalua(`JSON.stringify({ mano: __sub.MANO.revisar(), perilla: __sub.RUEDA.revisar(), t: __sub.MUNDO.t_s })`));
    ok(!m.mano.length && !m.perilla.length, `Maitl: ninguna pieza brincó de lugar y las perillas están bien declaradas ${JSON.stringify([m.mano, m.perilla])}`);
    ok(m.t > 5, `Ollin: el mundo corrió toda la práctica (${m.t.toFixed(0)} s)`);
    let ps = await paginas();
    const mia = ps.filter((p) => p.tipo === "foto" && p.d["Mi predicción"]);
    ok(mia.length === 1 && mia[0].foto && mia[0].d["Lo que pasó"] && mia[0].d["Plasmólisis"] === "sí", `la comparación quedó una vez en el cuaderno, con foto (${JSON.stringify(mia[0]?.d)})`);
    ok(ps.filter((p) => p.hallazgo).length === 2, "los dos descubrimientos quedaron anotados");
    ok(ps.some((p) => p.id.startsWith("cv:") && p.d["Mínimo"] === "60 %"), "la página guardada antes de los motores sigue ahí");
    await tocar("#b-guardar", "", 600); ok((await paginas()).length === ps.length + 1, "«Guardar página» guarda cuando el alumno quiere");
    await tocar("#b-cuaderno", "", 500); ok(await A.evalua(`document.querySelectorAll("dialog.cv-amatl[open] article").length`) >= 3, "«Cuaderno» abre el de Amatl"); await foto("06-cuaderno");
    for (const [ev, que] of [["gota.cae", "la gota"], ["gotero.asienta", "el gotero"], ["tira.sale", "el papel"], ["tabla.anota", "guardar"]]) { const l = await suenan(ev); ok(l.length && l.some(Boolean), `suena ${que} (${l.filter(Boolean).length} de ${l.length})`); }

    // desde la unidad: ni misterio, ni predicción, ni cuaderno
    const antes = (await paginas()).length;
    await abrir("&unidad=lo-vivo-de-cerca"); await hasta("__sub.listo()", 20000, "lista");
    ok(!(await A.evalua(`!!document.getElementById("misterio")`)) && !(await tarjeta()) && await A.evalua(`!document.getElementById("b-cuaderno") && !document.getElementById("b-guardar") && !!document.getElementById("volver-unidad")`), "desde la unidad no repite el misterio ni la predicción, y no hay dónde guardar dos veces");
    await foto("07-desde-la-unidad");
    await A.evalua(`(() => { const a = JSON.parse(localStorage.getItem("codice-ajustes") || "{}"); a.volumen = 0; localStorage.setItem("codice-ajustes", JSON.stringify(a)); return true; })()`);
    await abrir("&unidad=lo-vivo-de-cerca"); await hasta("__sub.listo()", 20000, "lista"); await tocar(".alternativos summary");
    ok(await practicar("sal", "__sub.estado().despegada"), "desde la unidad la práctica es la misma");
    ok(!(await tarjeta()) && (await paginas()).length === antes, "y al despegarse no compara ni guarda nada");
    const l = await suenan("gota.cae"); ok(l.length && !l.some(Boolean), "con el volumen de Ajustes en 0 no suena");
    const errs = await A.evalua("JSON.stringify(window.__avisosError || [])"); ok(errs === "[]", `sin avisos de error (${errs})`);
  } catch (err) { ok(false, "la prueba tronó: " + err.message); await foto("error").catch(() => {}); }
  finally { await A.cerrar(); }
}
console.log(mal ? `\n${mal} MAL` : "\ntodo bien");
process.exit(mal ? 1 : 0);
