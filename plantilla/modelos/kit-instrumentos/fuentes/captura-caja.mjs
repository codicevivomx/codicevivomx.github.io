// captura-caja.mjs — la caja común de los instrumentos (kit/caja.css): fotos de cada pantalla y las dos pruebas de la interfaz, revisaLugar y revisaLuz (plantilla/interfaz/pruebas/).
// Con turno:  PIEZAS=termometro TAMANOS=360,1366,1920 node captura-caja.mjs <carpeta>     SITIO=<otra copia>/plantilla/interactivos  para las fotos de «antes» · FOTOS=si solo fotos
//   QUE=portada,mesa,conocer,guia,aviso,lectura,prueba,material
// Regresar todavía no existe en estas piezas (espera al acomodo nuevo): eso no se pide. Lo que se mira en cada paso lo cuida la cámara del kit.
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const AQUI = dirname(fileURLToPath(import.meta.url)), PLANTILLA = join(AQUI, "..", "..", ".."), SITIO = process.env.SITIO || join(PLANTILLA, "interactivos"), SALIDA = process.argv[2] || "caja", SOLO_FOTOS = !!process.env.FOTOS; mkdirSync(SALIDA, { recursive: true });
{ const css = readFileSync(join(PLANTILLA, "interactivos", "kit", "caja.css"), "utf8"), n = (/** @type {string} */ c) => css.split(c).length; if (n("{") !== n("}") || n("[") !== n("]") || n("(") !== n(")")) { console.log("MAL kit/caja.css: una llave, corchete o paréntesis no cierra; lo que sigue no se aplica"); process.exit(1); } }
// lo que hace falta para poder abrir la lectura de cerca
const ANTES = /** @type {Record<string, string>} */ ({ ph: "__ph.empezarDe({ tira: 'mojada', tira_de: 'vinagre' })" });
// lo que estas pruebas marcan y aquí está bien: se dice como nota, no se calla
const APARTE = /** @type {[RegExp, string][]} */ ([[/^sin vidrio: Ocular en vivo/, "es la imagen redonda del ocular"], [/Foto real: USGS/, "es el renglón de crédito de la foto"], [/^sin vidrio: Acercar la foto/, "va dentro del vidrio de «− Foto +»"], [/^juntos: .* y Guía de la laminilla$/, "la laminilla y su guía son una sola tarjeta"], [/^orilla: «Mirar por el ocular» se pierde/, "el azul lleno sobre el instrumento negro; su letra sí se lee"]]);
const PIEZAS = (process.env.PIEZAS || "termometro,ph,balanza,mechero,separacion,prensa-jeringas,estereoscopio,microscopio-demo").split(","), TAMANOS = (process.env.TAMANOS || "360,1366,1920").split(",").map(Number), QUE = (process.env.QUE || "portada,mesa,conocer,guia,aviso,lectura,prueba,material").split(",");
const ALTO = /** @type {Record<number, number>} */ ({ 360: 740, 433: 872, 1366: 768, 1920: 1080 }), PRUEBAS = ["revisar-lugar.js", "revisar-luz.js"].map((f) => readFileSync(join(PLANTILLA, "interfaz", "pruebas", f), "utf8")).join("\n");
const A = await arrancar({ raiz: SITIO + "/../..", salida: SALIDA, puerto: 8290, gpu: process.env.GPU !== "0" }); let mal = 0; const js = (/** @type {string} */ x) => A.evalua(x), clic = (/** @type {string} */ id) => js(`(() => { const b = document.getElementById("${id}"); if (!b || b.hidden) return false; b.click(); return true; })()`);
// para las dos pruebas: las hojas del kit cuentan como hoja (.superficie) y no se mide lo que no se ve: lo plegado, lo que queda detrás de una tarjeta o de la lectura, y lo que falta deslizar
const PREPARA = `(() => { document.querySelectorAll(".superficie-prueba").forEach((e) => e.classList.remove("superficie", "superficie-prueba")); document.querySelectorAll("[data-nomide]").forEach((e) => delete e.dataset.nomide); const q = (s) => [...document.querySelectorAll(s)], ve = (id) => { const e = document.getElementById(id); return !!e && !e.hidden; };
  for (const e of q(".pasos:not(.minimizada), .cajon-panel, .ficha, .conocer-banda, .kit-reto-campo, .reto-campo, .mandos, .preparar-lista, .nivel-sel, .vistas, .aviso, .o-zona-mandos, .cv-porque.abierto, .kit-bienvenida-panel")) if (!e.classList.contains("superficie")) e.classList.add("superficie", "superficie-prueba");
  const fuera = [...q("details:not([open]) > :not(summary)"), ...(q(".cajon:not([hidden])").length ? q("#escena, #ocular, .sonido-btn") : ve("ocular") ? q("#escena") : [])];
  for (const c of q(".ficha, .cajon-panel, .vistas, .mandos")) { const r = c.getBoundingClientRect(); for (const e of c.querySelectorAll("*")) { const k = e.getBoundingClientRect(); if (k.height && !e.querySelector("button") && (k.bottom > r.bottom + 1 || k.top < r.top - 1 || k.right > r.right + 1 || k.left < r.left - 1)) fuera.push(e); } }
  for (const e of fuera) e.dataset.nomide = ""; if (!document.getElementById("nomide")) document.head.insertAdjacentHTML("beforeend", '<style id="nomide">html.midiendo [data-nomide], html.midiendo [data-nomide] * { visibility: hidden !important; }</style>'); })(), 0`;
const foto = async () => "data:image/png;base64," + (await A.cdp("Page.captureScreenshot", { format: "png" })).result.data;
for (const pieza of PIEZAS) for (const ancho of TAMANOS) { const e = ancho >= 1600 ? 1.65 : 1, movil = ancho < 600, t0 = Date.now(), abre = (/** @type {string} */ q) => A.abrir(`plantilla/interactivos/${pieza}/index.html${q}`, { ancho, alto: ALTO[ancho], movil, dpr: movil ? 2 : 1, listo: "document.readyState === 'complete' && !!window.__paneles" });
  const mira = async (/** @type {string} */ que, protegidas = "[]") => { await A.foto(`${pieza}-${ancho}-${que}.png`); if (SOLO_FOTOS) return;
    await js(PREPARA); await js("document.documentElement.classList.add('midiendo')"); const l = await js(`revisaLugar({ protegidas: ${protegidas}, e: ${e}, regresar: false, textos: ".barra h1, .estado, #pasos, .ficha, .aviso" })`); await js("document.documentElement.classList.remove('midiendo')"); await js("document.documentElement.classList.add('sin-letras')"); await A.w(120); const f = await foto(); await js("document.documentElement.classList.remove('sin-letras')");
    await js("document.documentElement.classList.add('midiendo')"); const z = await js(`revisaLuz({ foto: ${JSON.stringify(f)}, e: ${e} })`); await js("document.documentElement.classList.remove('midiendo')"); const todas = [...l.mal, ...z.mal].map((/** @type {string[]} */ x) => x.join(": ")), porque = (/** @type {string} */ x) => APARTE.find(([r]) => /** @type {RegExp} */ (r).test(x))?.[1], fallas = todas.filter((x) => !porque(x)), notas = todas.filter(porque); mal += fallas.length;
    console.log(`${fallas.length ? "MAL" : "ok "} ${pieza} ${ancho} ${que} · ${l.botones} botones${fallas.map((x) => "\n      " + x).join("")}${notas.map((x) => `\n      nota: ${x} · ${porque(x)}`).join("")}`); };
  try {
    if (QUE.includes("portada")) { await abre(""); await A.w(700); await js(PRUEBAS + ";0"); await mira("0-portada"); }
    await abre("?captura=1"); await js("(async () => { for (let i = 0; i < 100 && !(document.getElementById('cargando')?.hidden); i++) await new Promise((r) => setTimeout(r, 100)); })()"); await A.w(1500); await js(PRUEBAS + ";0");
    if (QUE.includes("mesa")) await mira("1-mesa");
    if (QUE.includes("conocer") && await clic("b-conocer")) { await A.w(500); await mira("2-conocer"); await clic("b-recorrido"); await A.w(1500); await mira("2-ficha"); await clic("b-conocer"); await A.w(500); }
    if (QUE.includes("guia") && await clic("b-guia")) { await A.w(1500); await mira("3-guia"); if (QUE.includes("aviso")) { await js("(() => { const a = document.getElementById('aviso'); if (!a) return; (a.querySelector('span') || a).textContent = 'Así no se puede: primero regresa la pieza a su lugar.'; a.hidden = false; })()"); await A.w(500); await mira("4-aviso"); await js("(document.getElementById('aviso').hidden = true, 0)"); } await clic("b-guia"); await A.w(400); }
    if (QUE.includes("lectura") && ANTES[pieza]) { await js(ANTES[pieza] + ", 0"); await A.w(400); }
    if (QUE.includes("lectura") && await clic("b-ocular")) { await A.w(1600); await mira("5-lectura"); await clic("o-volver"); await A.w(900); }
    if (QUE.includes("prueba") && await clic("b-prueba")) { await A.w(500); await mira("6-prueba"); await clic("prueba-cerrar"); await A.w(300); }
    if (QUE.includes("material") && await clic("b-laminilla")) { await A.w(500); await mira("7-material"); await clic("cajon-cerrar"); }
    console.log(`   ${pieza} ${ancho}: ${Math.round((Date.now() - t0) / 1000)} s`);
  } catch (x) { mal++; console.log(`MAL ${pieza} ${ancho}: ${/** @type {any} */ (x).message.slice(0, 300)}`); } }
if (A.consola.some((/** @type {string} */ c) => c.startsWith("ERROR"))) { mal++; console.log([...new Set(A.consola)].slice(0, 5).join("\n").slice(0, 900)); }
A.cerrar(); console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal && !SOLO_FOTOS ? 1 : 0);
