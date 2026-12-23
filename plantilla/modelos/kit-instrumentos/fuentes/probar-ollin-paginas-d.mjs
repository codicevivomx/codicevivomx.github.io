// (22 dic: también materia.html, el prototipo de materia y causas, con su medición en ligera y CPU ×6.)
// Ollin en el navegador: las páginas de prueba de fuerzas y de óptica (interactivos/ollin/fuerzas.html y optica.html) a
// 360, 390 y 412 px con DPR 3. Comprueba que cargan sin errores, que cada control tiene su etiqueta, que mover un control
// (con su evento de verdad) cambia lo que el motor calcula y lo que la página dice, que nada se sale del ancho y que
// todo lo que se toca mide 44 px o más. Las cuentas se prueban en node (probar-ollin-fuerzas.mjs, probar-ollin-optica.mjs).
// uso: node probar-ollin-paginas-d.mjs [raiz plantilla/interactivos] [carpeta de capturas]   (Chrome; con turno.mjs)
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), SALIDA = process.argv[3] || join(tmpdir(), "carril-D", "ollin");
let mal = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8054 });
const ev = (e) => A.evalua(e);
async function hasta(expr, tope = 15000) { const t0 = Date.now(); while (Date.now() - t0 < tope) { if (await ev(expr).catch(() => false)) return true; await A.w(60); } return false; }
const pon = (id, v) => ev(`(() => { const e = document.getElementById(${JSON.stringify(id)}); if (e.type === "checkbox") e.checked = ${JSON.stringify(v)}; else e.value = ${JSON.stringify(String(v))}; e.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`);
const texto = (id) => ev(`document.getElementById(${JSON.stringify(id)}).textContent`);
const tocar = async (id) => { await ev(`document.getElementById(${JSON.stringify(id)}).scrollIntoView({ block: "center" })`); const p = await ev(`(() => { const r = document.getElementById(${JSON.stringify(id)}).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`); await A.toque(p.x, p.y, 250); };
const accesible = () => ev(`(() => {
  const sin = [...document.querySelectorAll("input, select")].filter((e) => !e.labels?.length).map((e) => e.id);
  const svg = [...document.querySelectorAll("svg")].filter((s) => s.getAttribute("role") !== "img" || !document.getElementById(s.getAttribute("aria-labelledby"))?.textContent).length;
  return { sin, svg, vivos: document.querySelectorAll("[aria-live=polite]").length, lang: document.documentElement.lang, h1: document.querySelectorAll("h1").length }; })()`);
const cabe = () => ev(`(() => { const w = innerWidth; const fuera = [...document.querySelectorAll("#app *")].filter((e) => { if (e.closest("svg") && e.tagName !== "svg") return false; const r = e.getBoundingClientRect(); return r.width > 0 && (r.left < -0.5 || r.right > w + 0.5); }).map((e) => e.tagName + "#" + e.id);
  const chicos = [...document.querySelectorAll("button, select, input")].filter((e) => e.offsetParent && e.getBoundingClientRect().height < 44 && !(e.type === "checkbox" && e.closest("label").getBoundingClientRect().height >= 44)).map((e) => e.tagName + "#" + e.id);
  return { ancho: document.documentElement.scrollWidth, w, fuera, chicos }; })()`);
async function anchos(pagina) {
  for (const ancho of [360, 390, 412]) {
    await A.abrir(pagina, { ancho, alto: 800, dpr: 3, listo: "!!window.__ollin?.mundo()" });
    const c = await cabe();
    ok(c.ancho <= c.w && c.fuera.length === 0 && c.chicos.length === 0, `${ancho} px: nada se sale (${c.fuera.join(", ") || "todo dentro"}) y todo lo que se toca mide 44 px o más (${c.chicos.join(", ") || "bien"})`);
  }
}

try {
  console.log("1. Fuerzas");
  await A.abrir("ollin/fuerzas.html", { ancho: 360, alto: 800, dpr: 3, listo: "!!window.__ollin?.mundo()" });
  let a = await accesible();
  ok(a.sin.length === 0 && a.svg === 0 && a.vivos === 3 && a.lang === "es-MX" && a.h1 === 1, `cada control con su etiqueta (${a.sin.join(", ") || "todos"}), cada dibujo con su descripción y ${a.vivos} mensajes que se anuncian`);
  ok(/quieto en la raya/.test(await texto("b-mensaje")) && /Quieto: marca 0\.00 N/.test(await texto("d-mensaje")), "empieza en reposo: balanza en la raya y dinamómetro en 0");
  ok(await ev(`[...document.querySelectorAll(".de-prueba")].filter((p) => p.getClientRects().length && /de prueba|Sin calibración/.test(p.textContent)).length`) === 3, "los valores de calibración de prueba están marcados a la vista en las tres tarjetas");
  await pon("b-carga", 10.329);
  ok(await hasta(`__ollin.mundo().ver("balanza").tope === 1`) && /tope de arriba/.test(await texto("b-mensaje")), `moneda de $10 sin pesas: «${await texto("b-mensaje")}»`);
  await pon("b-p100", 10); await pon("b-p10", 0.3);
  ok(await hasta(`__ollin.mundo().ver("balanza").tope === 0`) && /oscila/.test(await texto("b-mensaje")), `al correr las pesas a 10.3 g: «${await texto("b-mensaje")}»`);
  ok(await hasta(`__ollin.mundo().ver("balanza").en_cero`) && /la masa es 10\.3 g/.test(await texto("b-mensaje")), `se detiene solo en la raya: «${await texto("b-mensaje")}»`);
  await pon("b-p10", 0.2);
  ok(await hasta(`__ollin.mundo().ver("balanza").quieto && !__ollin.mundo().ver("balanza").en_cero`) && /faltan 0\.13 g/.test(await texto("b-mensaje")), `con 10.2 g: «${await texto("b-mensaje")}»`);
  await pon("d-colgado", 66.3);
  ok(await hasta(`__ollin.mundo().ver("dina").quieto && __ollin.mundo().ver("dina").lectura_N > 0.6`) && /0\.65 N/.test(await texto("d-lectura")), `cilindro de aluminio: oscila y marca ${await texto("d-lectura")}`);
  await pon("d-colgado", 600);
  ok(await hasta(`__ollin.mundo().ver("dina").tope === 1`) && /Sobrecarga/.test(await texto("d-mensaje")), `600 g: «${await texto("d-mensaje")}»`);
  ok(/fondo/.test(await texto("p-mensaje")), "prensa: con toda el agua en la chica, la carga descansa en el fondo");
  await pon("p-chica", 3);
  ok(await hasta(`Math.abs(__ollin.mundo().ver("prensa").chica_mL - 3) < 1e-9`) && /3\.11 kPa/.test(await texto("p-presion")) && /0\.38 N/.test(await texto("p-dedo")) && /× 2\.59/.test(await texto("p-ventaja")), `prensa 5 → 20 mL con 100 g: ${await texto("p-presion")}, dedo ${await texto("p-dedo")}, ${await texto("p-ventaja")}`);
  await pon("p-salida", "29,50");
  ok(await hasta(`Math.abs(__ollin.mundo().ver("prensa").ventaja - 5.43) < 0.01`) && /× 5\.43/.test(await texto("p-ventaja")), `al cambiar a la jeringa de 50 mL: ${await texto("p-ventaja")} (la ficha de la prensa dice 5.43)`);
  await A.foto("ollin-fuerzas.png");
  await tocar("reiniciar");
  ok(await hasta(`__ollin.mundo().ver("balanza").en_cero && __ollin.mundo().ver("dina").lectura_N === 0`) && (await ev(`document.getElementById("b-carga").value`)) === "0" && (await ev(`__ollin.mundo().fallas`)) === 0, "«Volver a empezar» con un toque: todo regresa al inicio, sin fallas");
  await anchos("ollin/fuerzas.html");

  console.log("2. Óptica");
  await A.abrir("ollin/optica.html", { ancho: 360, alto: 800, dpr: 3, listo: "!!window.__ollin?.mundo()" });
  a = await accesible();
  ok(a.sin.length === 0 && a.svg === 0 && a.vivos === 1 && a.h1 === 1, `cada control con su etiqueta (${a.sin.join(", ") || "todos"}) y el dibujo con su descripción`);
  ok(/Fuera de foco/.test(await texto("mensaje")) && /40×/.test(await texto("l-aumento")), `empieza con 4× y la platina 1 mm abajo: «${await texto("mensaje")}»`);
  ok(await ev(`[...document.querySelectorAll(".de-prueba")].filter((p) => p.getClientRects().length && /de prueba|Sin calibración/.test(p.textContent)).length`) === 1, "los valores de prueba del instrumento están marcados a la vista");
  await tocar("enfocar");
  ok(await hasta(`__ollin.mundo().ver("inst").en_foco`) && /En foco/.test(await texto("mensaje")), `«Llevar la platina al foco»: «${await texto("mensaje")}»`);
  await pon("objetivo", 2);
  ok(/400×/.test(await texto("l-aumento")) && /0\.45 mm/.test(await texto("l-campo")) && /0\.52 µm/.test(await texto("l-resolucion")) && /1\.30 µm/.test(await texto("l-profundidad")), `40×: ${await texto("l-aumento")}, campo ${await texto("l-campo")}, resolución ${await texto("l-resolucion")}, profundidad ${await texto("l-profundidad")}`);
  await pon("iris", 0.4);
  ok(/0\.58 µm/.test(await texto("l-resolucion")) && /0\.50/.test(await texto("l-condensador")), `iris a 40 %: resolución ${await texto("l-resolucion")} (pierde detalle)`);
  await pon("micro", 5);
  ok(/Fuera de foco/.test(await texto("mensaje")) && /blur\((?!0\.00)/.test(await ev(`document.getElementById("c-imagen").style.filter`)), `tornillo chico 5 µm: «${await texto("mensaje")}» y el dibujo se emborrona`);
  await pon("micro", 0); await pon("macro", 21000);
  ok(/tocó la laminilla/.test(await texto("mensaje")) && /0\.00 µm/.test(await texto("l-libre")), `subir la platina de más: «${await texto("mensaje")}»`);
  await tocar("enfocar"); await pon("objetivo", 3); await pon("iris", 1);
  ok(/sin aceite/.test(await texto("mensaje")) && /1\.00 \(aire\)/.test(await texto("l-apertura")), `100× sin aceite: apertura ${await texto("l-apertura")} y aviso`);
  await pon("aceite", true); await pon("aceite-cond", true);
  ok(/1\.25 \(aceite\)/.test(await texto("l-apertura")) && /0\.27 µm/.test(await texto("l-resolucion")), `con aceite arriba y abajo: apertura ${await texto("l-apertura")}, resolución ${await texto("l-resolucion")}`);
  await pon("objetivo", 2);
  ok(/manchado/.test(await texto("mensaje")), `regresar al 40× con aceite: «${await texto("mensaje")}»`);
  await pon("aceite", false); await tocar("limpiar");
  ok(await hasta(`!__ollin.mundo().ver("inst").manchado`) && !/manchado/.test(await texto("mensaje")), "quitar el aceite y limpiar con un toque: ya no está manchado");
  await pon("lampara", 0);
  ok(/oscuro/.test(await texto("mensaje")) && (await ev(`document.getElementById("c-imagen").style.opacity`)) === "0", "lámpara en 0: campo oscuro y la página lo dice");
  await A.foto("ollin-optica.png");
  await pon("instrumento", "estereoscopio");
  ok(await hasta(`__ollin.mundo().ver("inst").apertura_condensador === null`) && /20×/.test(await texto("l-aumento")) && /10\.00 mm/.test(await texto("l-campo")) && /no tiene/.test(await texto("l-condensador")) && (await ev(`document.getElementById("iris").hidden && document.getElementById("aceite").closest(".botones").hidden`)), `estereoscopio: ${await texto("l-aumento")}, campo ${await texto("l-campo")}, sin iris ni aceite a la vista`);
  ok((await ev(`__ollin.mundo().fallas`)) === 0, "ningún paso falló");
  await anchos("ollin/optica.html");

  console.log("3. Materia y causas (22 dic)");
  const LISTO = "!!window.__ollin?.mundo()", vaso = "__ollin.mundo().ver('vaso')";
  await A.abrir("ollin/materia.html", { ancho: 360, alto: 800, dpr: 3, listo: LISTO });
  a = await accesible();
  ok(a.sin.length === 0 && a.svg === 0 && a.vivos === 2 && a.h1 === 1, `cada control con su etiqueta (${a.sin.join(", ") || "todos"}), el dibujo con su descripción y dos avisos en vivo (mensaje y causa)`);
  ok(await ev(`[...document.querySelectorAll(".de-prueba")].filter((p) => p.getClientRects().length && /de prueba/.test(p.textContent)).length`) >= 1, "los valores de prueba están marcados a la vista");
  ok(/100\.2 mL/.test(await texto("l-agua")) && /Todavía no pasa nada/.test(await texto("c-evento")), `empieza con 100 g de agua (${await texto("l-agua")}) y sin causa`);
  // llenar de más: 100 + 8 × 25 = 300 g; al vaso de la página (64 × 90 mm) le caben 289.5 mL
  for (let k = 0; k < 8; k++) await tocar("verter");
  ok(await hasta(`__ollin.causa()?.causa === "mas_de_lo_que_cabe"`) && /mas_de_lo_que_cabe/.test(await texto("c-evento")) && /cabe_mL/.test(await texto("c-datos")) && /liquido_mL > cabe_mL/.test(await texto("c-regla")), `verter de más: el panel dice «${await texto("c-evento")}» con sus datos y su regla`);
  ok(await hasta(`!${vaso}.derramando`) && Math.abs(await ev(`(() => { const M = __ollin.mundo(); let vapor = 0; for (const id of ["vaso:contenido", "mesa:contenido"]) for (const r of M.balance(id)) if (r.libro.startsWith("masa") && r.a === "ambiente") vapor += r.cantidad * 1e3; return M.masa_g("vaso") - 100 + M.masa_g("mesa") - 5000 + vapor - __ollin.puesto(); })()`)) < 1e-6, `la masa cuadra después de derramar: ${await texto("m-detalle")}`);
  await A.foto("ollin-materia.png");
  // un golpe con el vaso casi lleno: derrame por oleaje
  await tocar("reiniciar"); for (let k = 0; k < 7; k++) await tocar("verter"); await tocar("sacudir");
  ok(await hasta(`__ollin.mundo().porque("derrame", "vaso")?.causa === "oleaje" && __ollin.mundo().masa_g("mesa") > 5000.5`), `sacudir el vaso con 275 g derrama por oleaje (en la mesa: ${await texto("l-mesa")}; el panel muestra el último evento: «${await texto("c-evento")}»)`);
  ok(await hasta(`${vaso}.en_calma`, 20000), "el oleaje se calma solo");
  // revolver con arena: se enturbia y, al dejar de revolver, se aclara
  await tocar("reiniciar"); await tocar("echar-arena"); await pon("revolver", 2);
  ok(await hasta(`${vaso}.turbio && ${vaso}.hundimiento_mm > 1`) && /turbia/.test(await texto("mensaje")), `revolver con arena: «${await texto("mensaje")}»`);
  await pon("revolver", 0);
  ok(await hasta(`__ollin.causa()?.evento === "se_aclara"`, 30000), `dejar de revolver: «${await texto("c-evento")}»`);
  ok((await ev(`__ollin.mundo().fallas`)) === 0 && (await ev(`document.getElementById("falla").hidden`)), "ningún paso falló");
  await anchos("ollin/materia.html");
  // «reducir movimiento»: la superficie se dibuja plana aunque el motor sí tenga oleaje
  await A.abrir("ollin/materia.html?movimiento=reducido", { ancho: 360, alto: 800, dpr: 3, listo: LISTO });
  await tocar("sacudir");
  const plano = await ev(`(() => { const ys = document.getElementById("liquido").getAttribute("d").split("L").slice(1).map((p) => p.split(" ")[1].replace("Z", "")); return { plana: new Set(ys).size === 1, ola: ${vaso}.ola_mm }; })()`);
  ok(plano.plana && plano.ola > 1 && await ev(`document.getElementById("agitador").hidden`), `reducir movimiento: superficie plana en el dibujo con ${plano.ola.toFixed(1)} mm de oleaje en el motor`);
  // rendimiento: calidad ligera con la CPU frenada 6 veces, revolviendo y con oleaje. Mínimo 30 cuadros por segundo
  await A.abrir("ollin/materia.html?calidad=ligera", { ancho: 360, alto: 800, dpr: 3, listo: LISTO });
  await tocar("echar-arena"); await tocar("echar-sal"); await pon("revolver", 2);
  await A.cdp("Emulation.setCPUThrottlingRate", { rate: 6 });
  await A.w(1500); let peor = 1e9; for (let k = 0; k < 5; k++) { await ev("document.getElementById('sacudir').click()"); await A.w(1100); const c = await ev("__ollin.cps()"); if (c < peor) peor = c; }
  await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
  ok(peor >= 30, `ligera con CPU ×6, revolviendo y sacudiendo: ${peor.toFixed(1)} cuadros por segundo en el peor segundo de 5 (mínimo 30; Chrome sin ventana de esta PC, no un cel)`);

  const cons = A.consola.filter((l) => !/favicon/.test(l));          // el servidor de prueba no tiene favicon: no es de la página
  ok(cons.length === 0, `consola limpia (${cons.slice(0, 3).join(" | ") || "sin avisos"})`);
} catch (e) { mal++; console.log("  MAL la prueba se cayó:", e.message); }
A.cerrar();
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN");
process.exit(mal ? 1 : 0);
