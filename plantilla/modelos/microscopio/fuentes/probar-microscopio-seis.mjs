// El microscopio con los seis motores (23 dic; docs/receta-conectar-pieza.md): lo que agregan Ollin (óptica), Tlamatini
// (misterio y predicciones) y Amatl (cuaderno). Maitl, Tlahcuilo y Caquiztli tienen sus suites (captura-demo, probar-tlahcuilo,
// probar-sonido). Falla si el campo o el contacto con la laminilla no salen de Ollin, si una predicción no se compara contra
// lo que Ollin calculó, o si una foto, una medición o un descubrimiento no llegan al cuaderno.
//   node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-microscopio-seis" "node plantilla/modelos/microscopio/fuentes/probar-microscopio-seis.mjs"
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { mkdirSync } from "node:fs";

const AQUI = dirname(fileURLToPath(import.meta.url)), RAIZ = join(AQUI, "..", "..", "..", "interactivos");
const SALIDA = process.argv[2] || join(tmpdir(), "carril-A", "microscopio-seis"); mkdirSync(SALIDA, { recursive: true });
const CAL = process.env.CALIDAD || "", Q = CAL ? `&calidad=${CAL}` : "";
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8061, gpu: process.env.GPU === "1" });
let mal = 0;
const ok = (c, t) => { console.log(`  ${c ? "ok " : "MAL"} ${t}`); if (!c) mal++; };
const j = async (e) => JSON.parse(await A.evalua(e));
const hasta = async (e, ms = 8000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await A.evalua(e).catch(() => false)) return true; await A.w(60); } return false; };
const LISTO = "!!window.__tlahcuilo && !!__tlahcuilo.nivel && !!window.__demo";
const PAGINAS = `__demo.cuaderno.paginas().then((p) => JSON.stringify(p.map((x) => ({ tipo: x.tipo, titulo: x.titulo, hallazgo: x.hallazgo || null, datos: x.datos, foto: x.imagen ? (x.imagen.size || x.imagen.length || 0) : 0 }))))`;
const paginas = async () => JSON.parse(await A.evalua(PAGINAS));
const choques = () => j(`JSON.stringify(__sesion.datos().errores?.choque ?? __sesion.datos().choque ?? 0)`);
const texto = () => A.evalua(`document.getElementById("paso-texto").textContent`);
const cerca = (a, b, t = 1e-9) => Math.abs(a - b) <= t;
try {
  // ------------------------------------------------------------ 1 · Ollin: el campo, el aumento y el contacto con la laminilla
  console.log("== 1 · Ollin (?captura=inicio&misterio=1)");
  await A.abrir(`microscopio-demo/index.html?captura=inicio&misterio=1${Q}`, { ancho: 390, alto: 844, listo: LISTO });
  await A.w(1200);
  const obj = await j(`JSON.stringify(__demo.obj())`);
  ok(obj.map((o) => o.fov).join() === "4500,1800,450,180", `el campo de cada objetivo sale de Ollin (${obj.map((o) => o.fov).join()} µm)`);
  ok(obj.map((o) => o.total).join() === "40,100,400,1000", `y el aumento total (${obj.map((o) => o.total).join()})`);
  ok(obj.map((o) => o.max).join() === "0.004,0.003,0.0006,0.00014", `tope de la platina: el del modelo con 4× y 10×, el contacto de la ficha con 40× y 100× (${obj.map((o) => o.max).join()} m)`);
  await A.evalua(`(() => { const E = __demo.E; E.luz = true; E.intensidad = 0.5; E.diafragma = 0.7; E.rev = E.revVis = 1; E.platina = -0.001; E.micro = 0; __demo.cambio(); return true; })()`); await A.w(300);
  let v = await j(`JSON.stringify(__demo.ollin())`);
  ok(v.aumento_total === 100 && cerca(v.campo_mm, 1.8) && cerca(v.platina_um, 19000, 1e-6) && v.iris === 0.7 && v.lampara === 0.5,
    `la mano llega al mundo: 10×, platina 1 mm bajo el foco, iris 0.7, lámpara 0.5 (${v.aumento_total}×, ${v.platina_um} µm, ${v.iris}, ${v.lampara})`);
  await A.evalua(`(() => { __demo.E.luz = false; __demo.cambio(); return true; })()`); await A.w(200);
  ok((await j(`JSON.stringify(__demo.ollin())`)).lampara === 0, "luz apagada = lámpara 0 en Ollin");
  // con 10× el tornillo grande llega al tope del modelo y no cuenta choque
  const c0 = await choques();
  await A.evalua(`(() => { __demo.E.luz = true; __demo.moverPlatina(1); return true; })()`); await A.w(200);
  ok(cerca(await j(`__demo.E.platina`), 0.003) && await choques() === c0, "10×: la platina se detiene en el tope del modelo (3 mm) sin contar choque");
  // con 40× el objetivo toca la laminilla: lo detiene Ollin y avisa una vez por llegada
  await A.evalua(`(() => { const E = __demo.E; E.platina = -0.001; E.micro = 0; E.rev = E.revVis = 2; __demo.cambio(); return true; })()`); await A.w(300);
  await A.evalua(`__demo.moverPlatina(0.005); true`); await A.w(200);
  const p40 = await j(`__demo.E.platina`), c1 = await choques(), av = await A.evalua(`document.getElementById("aviso-texto").textContent`);
  ok(cerca(p40, 0.0006) && c1 === c0 + 1 && /40×/.test(av), `40×: Ollin detiene la platina a 0.6 mm sobre el foco y cuenta un choque (${p40} m, ${c1 - c0} choque, «${av.slice(0, 40)}…»)`);
  v = await j(`JSON.stringify(__demo.ollin())`);
  ok(v.choca === true && cerca(v.distancia_libre_um, 0, 1e-2), `Ollin: choca, distancia libre ${v.distancia_libre_um} µm`);
  await A.evalua(`__demo.moverPlatina(0.006); true`); await A.w(100);
  ok(await choques() === c1, "seguir empujando en el tope no cuenta otro choque");
  await A.evalua(`__demo.moverPlatina(0); __demo.moverPlatina(0.002); true`); await A.w(100);
  ok(await choques() === c1 + 1, "bajar y volver a subir hasta tocar sí cuenta otro");
  await A.evalua(`(() => { __demo.moverPlatina(0.0005); __demo.moverMicro(0.0003); return true; })()`); await A.w(100);
  ok(cerca(await j(`__demo.E.micro`), 0.0001) && await choques() === c1 + 1, "con el tornillo chico la platina se detiene al ras y no cuenta choque");
  await A.evalua(`(() => { const E = __demo.E; E.platina = -0.001; E.micro = 0; E.rev = E.revVis = 3; __demo.cambio(); __demo.moverPlatina(0.001); return true; })()`); await A.w(200);
  ok(cerca(await j(`__demo.E.platina`), 0.00014), `100×: toca a 0.14 mm (${await j(`__demo.E.platina`)} m)`);

  // ------------------------------------------------------------ 2 · Tlamatini: predicciones dentro del Guíame
  console.log("== 2 · Tlamatini");
  const pasos = await j(`JSON.stringify(__demo.pasos())`);
  ok(pasos.length === 17 && pasos.indexOf("predice_campo") === 5 && pasos.indexOf("predice_aumento") === 6 && pasos.indexOf("obj10") === 7 && pasos.indexOf("compara_campo") === 9 && pasos.indexOf("compara_aumento") === 10,
    `13 pasos + 2 predicciones y sus 2 comparaciones, alrededor de «Objetivo 10×» (${pasos.length}): ${pasos.join(" ")}`);
  ok(await j(`document.querySelectorAll("#pasos-lista li").length`) === 17 && /17 pasos/.test(await A.evalua(`document.getElementById("pasos-barra").getAttribute("aria-label")`)), "la lista y la barra dicen 17 pasos");
  await A.evalua(`(() => { const E = __demo.E; E.luz = true; E.intensidad = 0.5; E.diafragma = 0.5; E.rev = E.revVis = 0; E.platina = 0; E.micro = 0; __demo.abrirGuia(true); __demo.irPaso(5); return true; })()`); await A.w(500);
  ok(/del objetivo de 4× al de 10×/.test(await texto()), `paso «Predice»: «${(await texto()).slice(0, 60)}…»`);
  const ops = await j(`JSON.stringify([...document.querySelectorAll("#paso-acciones .kit-respuesta-ops button")].map((b) => b.textContent))`);
  ok(ops.length === 3, `con sus 3 opciones (${ops.length})`);
  await A.foto("predice-opciones.png");
  await A.evalua(`document.querySelector("#paso-acciones .kit-respuesta-ops button").click(); true`); await A.w(400);      // «Veré un pedazo más grande» (no es)
  ok(await j(`__demo.paso()`) === 6 && /aumentos habrá en total/.test(await texto()), "al responder pasa a la segunda predicción (un número)");
  await A.foto("predice-numero.png");
  await A.evalua(`(() => { const f = document.querySelector("#paso-acciones form.kit-respuesta"), i = f.querySelector("input"); i.value = "90"; f.requestSubmit(); return true; })()`); await A.w(400);
  ok(await j(`__demo.paso()`) === 7, "y sigue «Objetivo 10×»");
  await A.evalua(`(() => { const E = __demo.E; E.rev = E.revVis = 1; __demo.cambio(); return true; })()`); await A.w(500);
  ok(await j(`__demo.paso()`) === 9, `con el 10× puesto y enfocado, llega a «Compara» (paso ${await j(`__demo.paso()`) + 1})`);
  let t = await texto();
  ok(/Predijiste: Veré un pedazo más grande/.test(t) && /Pasó: Veré un pedazo más chico/.test(t) && /así se descubre/.test(t) && /1\.8 mm/.test(t), `compara contra lo que calculó Ollin: «${t.slice(0, 110)}…»`);
  await A.foto("compara.png");
  const e0 = await j(`JSON.stringify(__sesion.datos())`);
  await A.evalua(`[...document.querySelectorAll("#paso-acciones button")].find((b) => /cuaderno/.test(b.textContent)).click(); true`);
  ok(await hasta(`${PAGINAS}.then((p) => JSON.parse(p).some((x) => x.tipo === "medicion"))`), "«Guardar en mi cuaderno» deja una página de medición");
  await A.evalua(`[...document.querySelectorAll("#paso-acciones button")].find((b) => b.textContent === "Seguir").click(); true`); await A.w(400);
  t = await texto();
  ok(await j(`__demo.paso()`) === 10 && /Predijiste: 90 aumentos/.test(t) && /Pasó: 100 aumentos/.test(t) && /Te faltaron 10 aumentos/.test(t), `la numérica: «${t.slice(0, 90)}…»`);
  await A.evalua(`[...document.querySelectorAll("#paso-acciones button")].find((b) => b.textContent === "Seguir").click(); true`); await A.w(400);
  ok(await j(`__demo.paso()`) === 11 && (await j(`JSON.stringify(__demo.pasos())`))[11] === "bajar", "y la guía sigue con «Baja la platina»");
  ok(JSON.stringify((await j(`JSON.stringify(__sesion.datos())`)).errores ?? null) === JSON.stringify(e0.errores ?? null), "fallar una predicción no se anota como error");

  // ------------------------------------------------------------ 3 · Amatl: foto, descubrimiento y el cuaderno
  console.log("== 3 · Amatl");
  ok(await A.evalua(`document.getElementById("b-cuaderno")?.getAttribute("aria-label")`) === "Mi cuaderno", "botón «Mi cuaderno» junto al selector de calidad");
  const btn = await j(`(() => { const b = document.getElementById("b-cuaderno"), r = b.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return JSON.stringify({ w: Math.round(r.width), h: Math.round(r.height), der: Math.round(r.right), ancho: innerWidth, libre: e === b || b.contains(e) }); })()`);
  ok(btn.h >= 44 && btn.w >= 44 && btn.der <= btn.ancho && btn.libre, `mide ${btn.w} × ${btn.h} px, no se sale de la pantalla (${btn.der} de ${btn.ancho}) y nada lo tapa (${btn.libre})`);
  await A.abrir(`microscopio-demo/index.html?captura=inicio&misterio=1${Q}`, { ancho: 360, alto: 740, listo: LISTO }); await A.w(600);
  const b360 = await j(`(() => { const b = document.getElementById("b-cuaderno"), r = b.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return JSON.stringify({ der: Math.round(r.right), libre: e === b || b.contains(e) }); })()`);
  ok(b360.der <= 360 && b360.libre, `también en un cel de 360 px (${b360.der} de 360)`);
  await A.foto("barra-cuaderno-360.png");
  await A.abrir(`microscopio-demo/index.html?captura=inicio&misterio=1${Q}`, { ancho: 390, alto: 844, listo: LISTO }); await A.w(600);
  await A.foto("barra-cuaderno.png");
  await A.evalua(`(() => { const E = __demo.E; __demo.abrirGuia(false); E.rev = E.revVis = 1; E.platina = 0; E.micro = 0; E.luz = true; __demo.abrirOcular(true); return true; })()`); await A.w(1800);
  ok(await hasta(`${PAGINAS}.then((p) => JSON.parse(p).some((x) => x.hallazgo === "primera_nitida"))`, 6000), "al enfocar por el ocular se guarda el descubrimiento «primera_nitida»");
  const o = await j(`(() => { const r = document.getElementById("o-cuaderno").getBoundingClientRect(); return JSON.stringify({ w: Math.round(r.width), h: Math.round(r.height), der: Math.round(r.right), ancho: innerWidth }); })()`);
  ok(o.h >= 40 && o.w >= 40 && o.der <= o.ancho, `«Al cuaderno» en la fila del ocular: ${o.w} × ${o.h} px, dentro de la pantalla`);
  await A.foto("ocular-al-cuaderno.png");
  await A.evalua(`document.getElementById("o-cuaderno").click(); true`);
  ok(await hasta(`${PAGINAS}.then((p) => JSON.parse(p).some((x) => x.tipo === "foto"))`), "«Al cuaderno» guarda la foto del ocular");
  const pp = await paginas(), foto = pp.find((x) => x.tipo === "foto");
  ok(!!foto && /a 100×$/.test(foto.titulo) && foto.foto > 2000 && JSON.stringify(foto.datos) === JSON.stringify([["Objetivo", "10×"], ["Aumento total", "100×"], ["Campo que se ve", "1.8 mm"]]),
    `con su título y los datos de Ollin: «${foto?.titulo}», ${foto?.foto} bytes, ${JSON.stringify(foto?.datos)}`);
  await A.evalua(`(() => { __demo.E.luz = false; __demo.cambio(); return true; })()`); await A.w(300);
  const n0 = (await paginas()).length;
  await A.evalua(`document.getElementById("o-cuaderno").click(); true`); await A.w(500);
  ok((await paginas()).length === n0 && /Prende la luz/.test(await A.evalua(`document.getElementById("o-pista-nota").textContent`)), "con la luz apagada no guarda una foto negra: lo dice");
  await A.evalua(`(() => { __demo.abrirOcular(false); return true; })()`); await A.w(600);
  await A.evalua(`document.getElementById("b-cuaderno").click(); true`); await A.w(700);
  ok(await j(`!!document.querySelector("dialog.cv-amatl[open]")`), "«Mi cuaderno» abre el cuaderno");
  await A.foto("cuaderno-abierto.png");
  console.log("  páginas:", (await paginas()).map((x) => `${x.tipo}${x.hallazgo ? ":" + x.hallazgo : ""} «${x.titulo.slice(0, 40)}»`).join(" · "));
  let errores = await j(`JSON.stringify(window.__errores || [])`);
  ok(!errores.length, "sin errores en la página" + (errores.length ? ": " + errores.slice(0, 3).join(" | ") : ""));

  // ------------------------------------------------------------ 4 · como la abre el alumno: bienvenida, misterio, guía
  console.log("== 4 · sin ?captura (como la abre el alumno)");
  await A.abrir(`microscopio-demo/index.html?bienvenida=0${Q}`, { ancho: 390, alto: 844, listo: `!!document.getElementById("empezar")` });
  await A.evalua(`document.getElementById("empezar").click(); true`);
  ok(await hasta(`!!document.querySelector("dialog#misterio[open]")`, 30000), "al terminar de cargar sale la tarjeta del misterio");
  ok(/acercarte más ves menos/.test(await A.evalua(`document.getElementById("misterio-titulo").textContent`)), "con su pregunta");
  await A.w(400); await A.foto("misterio.png");
  await A.evalua(`document.querySelector('#misterio button[value="investigar"]').click(); true`); await A.w(600);
  ok(await j(`!document.getElementById("pasos").hidden`) && /de 17/.test(await A.evalua(`document.getElementById("paso-num").textContent`)), `«Investigar» abre el Guíame de 17 pasos («${await A.evalua(`document.getElementById("paso-num").textContent`)}»)`);
  await A.foto("guia-desde-misterio.png");

  // ------------------------------------------------------------ 5 · en capturas y en la unidad de B, la guía de siempre
  console.log("== 5 · ?captura=inicio y ?guia=enfocar: sin predicciones");
  await A.abrir(`microscopio-demo/index.html?captura=inicio${Q}`, { ancho: 390, alto: 844, listo: LISTO }); await A.w(600);
  ok((await j(`JSON.stringify(__demo.pasos())`)).length === 13, "con ?captura= el Guíame tiene sus 13 pasos");
  await A.abrir(`microscopio-demo/index.html?captura=inicio&misterio=1&guia=enfocar${Q}`, { ancho: 390, alto: 844, listo: LISTO }); await A.w(600);
  ok((await j(`JSON.stringify(__demo.pasos())`)).length === 6, "la guía corta de la unidad sigue con 6");
  errores = await j(`JSON.stringify(window.__errores || [])`);
  ok(!errores.length, "sin errores en la página" + (errores.length ? ": " + errores.slice(0, 3).join(" | ") : ""));
} finally {
  for (const l of A.consola.filter((x) => !/favicon/.test(x)).slice(0, 8)) console.log("consola:", l);
  A.cerrar();
}
console.log(mal ? `\nFALLARON ${mal}` : "\nTODO BIEN");
process.exit(mal ? 1 : 0);
