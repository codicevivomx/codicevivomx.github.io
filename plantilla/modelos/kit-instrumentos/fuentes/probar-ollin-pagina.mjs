// Ollin en el navegador: la página de prueba interactivos/ollin/ («¿Dónde estás?» conectado a un mundo) a 360 × 640.
// Comprueba: la Ciudad de México por omisión (≈ 92.6 °C), la lista sin internet, «Usar mi ubicación» (sin guardar ni enviar nada),
// que el agua hierva a la temperatura del lugar y que la huella de la práctica de referencia sea la misma que en node.
// uso: node probar-ollin-pagina.mjs [raiz plantilla/interactivos] [carpeta de capturas]   (Node ≥ 22, Chrome; con turno.mjs)
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), SALIDA = process.argv[3] || join(tmpdir(), "carril-A", "ollin");
const HUELLA_NODE = "6351b26e7b7e8dd7";                    // la misma de probar-ollin.mjs
let mal = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8051 });
const ev = (e) => A.evalua(e);
async function hasta(expr, tope = 8000) { const t0 = Date.now(); while (Date.now() - t0 < tope) { if (await ev(expr).catch(() => false)) return true; await A.w(60); } return false; }
const centro = (sel) => ev(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
const tocar = async (sel) => { await ev(`document.querySelector(${JSON.stringify(sel)}).scrollIntoView({ block: "center" })`); const p = await centro(sel); await A.toque(p.x, p.y, 250); };
const lectura = () => ev(`document.querySelector(".ollin-donde__lectura").textContent`);
const aviso = () => ev(`(() => { const a = document.querySelector(".ollin-donde__aviso"); return a.hidden ? "" : a.textContent; })()`);
const elegir = (v) => ev(`(() => { const s = document.querySelector(".ollin-donde__lista"); s.value = ${JSON.stringify(v)}; s.dispatchEvent(new Event("change", { bubbles: true })); return true; })()`);
const recursos = () => ev(`performance.getEntriesByType("resource").map((r) => r.name)`);

try {
  await A.abrir("ollin/", { ancho: 360, alto: 640, dpr: 3, listo: "!!window.__ollin" });
  console.log("1. Por omisión: Ciudad de México");
  const l0 = await lectura(), v0 = await ev(`__ollin.donde.valor()`);
  ok(v0.id === "ciudad-de-mexico" && v0.altitud_m === 2240 && Math.abs(v0.ebullicion_C - 92.6) < 0.1, `lugar por omisión: ${v0.nombre}, ${v0.altitud_m} m → ${v0.ebullicion_C.toFixed(2)} °C`);
  ok(/2240 m/.test(l0) && /92\.6 °C/.test(l0), `lectura: «${l0}»`);
  ok(Math.abs((await ev(`__ollin.mundo().ver("ambiente").ebullicion_agua_C`)) - 92.6) < 0.1, "el mundo ya usa esa presión (ebullición del agua: 92.6 °C)");

  console.log("2. La lista, sin internet");
  const n = await ev(`document.querySelectorAll(".ollin-donde__lista option").length`), grupos = await ev(`[...document.querySelectorAll(".ollin-donde__lista optgroup")].map((g) => g.label + ":" + g.children.length)`);
  ok(n === 78 && grupos.length === 4, `${n - 1} lugares y «Otra altitud…» (${grupos.join(" · ")})`);
  const antes = await recursos();
  await elegir("veracruz-edo-veracruz-puerto"); await A.w(200);
  ok(/100\.0 °C/.test(await lectura()) && !/no a 100/.test(await lectura()), `Veracruz: «${await lectura()}»`);
  ok(Math.abs((await ev(`__ollin.mundo().ver("ambiente").ebullicion_agua_C`)) - 100) < 0.05, "… y el mundo cambió con el lugar");
  await elegir("mexico-toluca-de-lerdo"); await A.w(200);
  ok(/2671 m/.test(await lectura()) && /91\.1 °C/.test(await lectura()), `Toluca: «${await lectura()}»`);
  await elegir("otra"); await ev(`(() => { const i = document.querySelector(".ollin-donde__fila input"); i.value = "1500"; i.dispatchEvent(new Event("change", { bubbles: true })); return true; })()`); await A.w(200);
  ok(/1500 m/.test(await lectura()) && /95\.\d °C/.test(await lectura()), `otra altitud, 1500 m: «${await lectura()}»`);
  await ev(`(() => { const i = document.querySelector(".ollin-donde__fila input"); i.value = "99999"; i.dispatchEvent(new Event("change", { bubbles: true })); return true; })()`); await A.w(200);
  ok(/Escribe una altitud/.test(await aviso()) && (await ev(`__ollin.donde.valor().altitud_m`)) === 1500, "una altitud imposible se rechaza con aviso y no cambia nada");

  console.log("3. «Usar mi ubicación» (opcional): solo la altitud, en el aparato");
  await ev(`__ollin.donde.conPosicion({ coords: { latitude: 19.4326, longitude: -99.1332, altitude: 2251.4, altitudeAccuracy: 12 } })`); await A.w(200);
  const vu = await ev(`__ollin.donde.valor()`);
  ok(vu.origen === "ubicacion" && vu.altitud_m === 2251 && /2251 m/.test(await aviso()) && !("latitude" in vu) && !JSON.stringify(vu).includes("19.43"), `con altitud del aparato: ${vu.altitud_m} m → ${vu.ebullicion_C.toFixed(1)} °C (el valor no guarda latitud ni longitud)`);
  await ev(`__ollin.donde.conPosicion({ coords: { latitude: 19.4326, longitude: -99.1332, altitude: null, altitudeAccuracy: null } })`); await A.w(200);
  ok(/no dio la altitud/.test(await aviso()) && (await ev(`__ollin.donde.valor().altitud_m`)) === 2251, "si el aparato no da la altitud, se pide elegir la ciudad (y no cambia nada)");
  await ev(`__ollin.donde.sinPosicion()`);
  ok(/elige tu ciudad/.test(await aviso()), "sin permiso: aviso amable, la página sigue");
  // el botón de verdad, con la ubicación que da Chrome sin ventana (sin altitud): no debe quedarse trabado
  await A.cdp("Browser.grantPermissions", { permissions: ["geolocation"] });
  await A.cdp("Emulation.setGeolocationOverride", { latitude: 19.4326, longitude: -99.1332, accuracy: 20 });
  const hayBoton = await ev(`!!document.querySelector(".ollin-donde__ubicacion")`);
  if (hayBoton) {
    await tocar(".ollin-donde__ubicacion");
    ok(await hasta(`!document.querySelector(".ollin-donde__ubicacion").disabled`, 20000), "el botón «Usar mi ubicación» contesta y se vuelve a habilitar");
    ok((await aviso()).length > 0 || (await ev(`__ollin.donde.valor().origen`)) === "ubicacion", `resultado del botón: «${await aviso()}»`);
  } else ok(true, "sin geolocalización en este contexto: el botón no se muestra");
  const despues = await recursos(), guardado = await ev(`({ claves: Object.keys(localStorage).sort(), ajustes: JSON.parse(localStorage.getItem("codice-ajustes") || "{}"), sesion: sessionStorage.length, galletas: document.cookie })`);
  // 17 dic (Gato): la ciudad elegida se recuerda SOLO en el aparato (kit/ajustes.js); la ubicación nunca se guarda
  const PERMITIDAS = ["codice-ajustes", "codice-volumen", "cv-manos-estilo", "codice-manos" /* 28 dic: kit/ajustes.js todavía la escribe para «Ojos y manos» */];
  ok(guardado.claves.every((k) => PERMITIDAS.includes(k)) && guardado.sesion === 0 && guardado.galletas === "", `en el aparato solo quedan los ajustes (${guardado.claves.join(", ") || "nada"}); nada en sessionStorage ni cookies`);
  ok(!/lat|lon|coord|precis|accura/i.test(JSON.stringify(guardado.ajustes)), "la ubicación no se guarda: en los ajustes no hay latitud, longitud ni coordenadas");
  ok(guardado.ajustes.altitud === 1500 && guardado.ajustes.ciudad === null, `se recuerda la altitud escrita a mano (1500 m), no la que dio la ubicación (${JSON.stringify({ ciudad: guardado.ajustes.ciudad, altitud: guardado.ajustes.altitud })})`);
  const sinSonidos = (l) => l.filter((u) => !/\.mp3$|\/sonidos\//.test(u)).length;      // los sonidos y su lista se bajan con el primer toque (A, 23 dic)
  ok(sinSonidos(despues) === sinSonidos(antes) && despues.every((u) => u.startsWith("http://localhost:")), `no se envió nada: ${despues.length} archivos, todos de la propia página, ninguno nuevo al elegir lugar o usar la ubicación ${despues.filter((u) => !antes.includes(u) && !/\.mp3$|\/sonidos\//.test(u)).join(" ")}`);

  console.log("4. El agua hierve a la temperatura del lugar");
  await elegir("ciudad-de-mexico"); await tocar("#reiniciar"); await tocar("#parrilla");
  ok((await ev(`document.querySelector("#parrilla").getAttribute("aria-pressed")`)) === "true", "parrilla encendida con un toque");
  for (let k = 0; k < 12 && !(await ev(`__ollin.mundo().ver("vaso").hierve`)); k++) { await tocar("#adelantar"); await hasta(`!__ollin.mundo().adelantando`, 15000); }
  const v = await ev(`(() => { const v = __ollin.mundo().ver("vaso"); return { hierve: v.hierve, T: v.temperatura_liquido_C, eb: v.ebullicion_C, t: __ollin.mundo().t_s, fallas: __ollin.mundo().fallas }; })()`);
  ok(v.hierve && Math.abs(v.T - v.eb) < 1e-6 && Math.abs(v.eb - 92.6) < 0.1 && v.fallas === 0, `en la Ciudad de México hierve a ${v.T.toFixed(2)} °C a los ${(v.t / 60).toFixed(1)} min de mundo (no a 100)`);
  ok(/92\.6 °C/.test(await ev(`document.querySelector("#mensaje").textContent`)) && /92\.6 °C/.test(await ev(`document.querySelector("#l-agua").textContent`)), `la página lo dice: «${await ev(`document.querySelector("#mensaje").textContent`)}»`);
  await A.foto("ollin-hierve.png");
  // 18 dic · Caquiztli: el hervor sigue al «burbujeo» de Ollin (qué tan fuerte hierve, 0–1) (el sonido nace prendido desde el 23 dic: se anota que sonó)
  {
    await A.w(300);
    const reg = await ev(`window.__caquiztli.registro().filter((r) => r.evento === "ollin/vaso.hierve")`);
    ok(reg.length >= 1 && reg[0].sono === true && reg[0].nivel > 0.05 && reg[0].nivel <= 1, `sonido: el hervor entra cuando Ollin dice que hierve, con su fuerza (${JSON.stringify(reg.slice(0, 2))})`);
    await tocar("#parrilla");
    for (let k = 0; k < 6 && (await ev(`__ollin.mundo().ver("vaso").hierve`)); k++) { await tocar("#adelantar"); await hasta(`!__ollin.mundo().adelantando`, 15000); }
    await A.w(400);
    const fin = await ev(`window.__caquiztli.registro().filter((r) => r.evento === "ollin/vaso.hierve").at(-1)`);
    ok(fin && fin.motivo === "termina", `sonido: al apagar la parrilla y dejar de hervir, el hervor termina (${JSON.stringify(fin)})`);
  }

  console.log("5. Cabe en el cel");
  const cabe = await ev(`(() => { const w = innerWidth; const fuera = [...document.querySelectorAll("#app *")].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.left < -0.5 || r.right > w + 0.5); }).map((e) => e.tagName + "." + e.className);
    const chicos = [...document.querySelectorAll("button, select, input")].filter((e) => e.offsetParent && e.getBoundingClientRect().height < 44).map((e) => e.tagName + "#" + e.id);
    return { ancho: document.documentElement.scrollWidth, w, fuera, chicos }; })()`);
  ok(cabe.ancho <= cabe.w && cabe.fuera.length === 0, `nada se sale de los ${cabe.w} px de ancho (${cabe.fuera.join(", ") || "todo dentro"})`);
  ok(cabe.chicos.length === 0, `todo lo que se toca mide 44 px o más (${cabe.chicos.join(", ") || "bien"})`);

  console.log("6. Determinismo entre motores");
  const h = await ev(`__ollin.huellaDePractica()`);
  ok(h.huella === HUELLA_NODE && h.pasos === 8000 && h.fallas === 0 && h.libros < 1e-9, `huella de la práctica en Chrome: ${h.huella} (node: ${HUELLA_NODE})`);
  const cons = A.consola.filter((l) => !/favicon/.test(l));          // el servidor de prueba no tiene favicon: no es de la página
  ok(cons.length === 0, `consola limpia (${cons.slice(0, 3).join(" | ") || "sin avisos"})`);
} catch (e) { mal++; console.log("  MAL la prueba se cayó:", e.message); }
A.cerrar();
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN");
process.exit(mal ? 1 : 0);
