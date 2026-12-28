// probar-ajustes.mjs — kit/ajustes.js sin navegador (localStorage de mentira). npm run revisar:ajustes
const mem = new Map();
globalThis.localStorage = /** @type {any} */ ({ getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) });
mem.set("codice-volumen", "0.35");                     // lo que ya había de antes
mem.set("cv-manos-estilo", "cristal");
const A = await import("../../../interactivos/kit/ajustes.js");
const fallas = [];
let ok = 0;
const revisa = (c, t) => { if (c) ok++; else fallas.push(t); };
const avisoOrig = console.warn; let avisos = 0; console.warn = () => { avisos++; };

revisa(A.leer("volumen") === 0.35, "migra el volumen de «codice-volumen»");
revisa(A.leer("estiloMano") === "cristal", "migra el estilo de «cv-manos-estilo»");
revisa(A.leer("calidad") === "auto" && A.leer("altitud") === null && A.leer("modoClase") === false, "lo de fábrica");
const oidos = [];
const quitar = A.alCambiar((c) => oidos.push(c));
const soloVol = [];
A.alCambiar((c) => soloVol.push(c), "volumen");
revisa(A.poner("volumen", 0.8) === true && A.leer("volumen") === 0.8, "poner volumen");
revisa(oidos.length === 1 && oidos[0].clave === "volumen" && oidos[0].antes === 0.35 && oidos[0].valor === 0.8 && oidos[0].de === "aqui", "avisa el cambio con antes y después");
revisa(A.poner("volumen", 0.8) === false && oidos.length === 1, "lo mismo otra vez no avisa");
revisa(A.poner("volumen", 3) === false && A.leer("volumen") === 0.8 && avisos === 1, "fuera de rango se ignora con aviso");
revisa(A.poner("calidad", "ultra") === false, "valor fuera de la lista se ignora");
revisa(A.poner("calidad", "deluxe") === true && A.leer("calidad") === "deluxe" && A.poner("calidad", "auto") === true, "«deluxe» se acepta y se recuerda (23 dic)");
revisa(A.leer("mano") === "personaje" && A.poner("mano", "holograma") === true && A.poner("mano", "garra") === false && A.poner("mano", "personaje") === true, "la mano: azul de fábrica, u holograma (27 dic)");
revisa(A.poner("altitud", 2240) && A.leer("altitud") === 2240, "altitud en metros");
revisa(A.poner("altitud", 9000) === false, "altitud fuera de −100…5000 se ignora");
revisa(A.poner("sonidosVetados", ["sala-sonidos/candidatos/microscopio-pinza-d"]) && A.leer("sonidosVetados").length === 1, "vetar un sonido");
A.leer("sonidosVetados").push("x");
revisa(A.leer("sonidosVetados").length === 1, "leer da una copia: no se cambia por fuera");
revisa(A.poner("sonidosVetados", ["<script>"]) === false, "un veto con caracteres raros se ignora");
let truena = false; try { A.leer("correo"); } catch { truena = true; }
revisa(truena, "leer una clave que no existe truena (error de programación)");
revisa(A.poner("correo", "a@b.c") === false && !("correo" in A.todos()), "no guarda claves desconocidas (nada personal)");
revisa(soloVol.length === 1, "el oyente de una sola clave oye solo esa");
const cambio = A.ponerVarios({ letraGrande: true, altoContraste: true, modoClase: true });
revisa(cambio.length === 3, "ponerVarios cambia varias");
const g = JSON.parse(mem.get("codice-ajustes"));
revisa(g.v === 1 && g.letraGrande === true && g.altitud === 2240 && Object.keys(g).length === 1 + Object.keys(A.ESQUEMA).length, "se guarda todo junto con versión");
revisa(mem.get("codice-volumen") === "0.8" && mem.get("cv-manos-estilo") === "cristal", "sigue escribiendo las claves viejas");
A._recargar();
revisa(A.leer("letraGrande") === true && A.leer("volumen") === 0.8, "sobrevive a recargar");
mem.set("codice-ajustes", "{basura");
A._recargar();
revisa(A.leer("calidad") === "auto", "almacenamiento roto: vuelve a lo de fábrica sin tronar");
mem.set("codice-ajustes", JSON.stringify({ volumen: "fuerte", calidad: "alta" }));
A._recargar();
revisa(A.leer("calidad") === "alta" && A.leer("volumen") === 0.8, "lo inválido guardado se descarta campo por campo");
revisa(A.poner("reducirMovimiento", "si") && A.movimientoReducido() === true, "reducir movimiento: sí");
A.poner("reducirMovimiento", "auto");
revisa(A.movimientoReducido() === false, "reducir movimiento: auto sin sistema = no");
A.poner("modoClase", false);
revisa(A.manoVisible() === true && A.poner("modoClase", true) && A.manoVisible() === false, "modo clase («Preparar para proyector», un solo ajuste) quita la mano");
revisa(!("proyector" in A.ESQUEMA), "«proyector» ya no es un ajuste aparte");
mem.set("codice-ajustes", JSON.stringify({ v: 1, proyector: true }));
A._recargar();
revisa(A.leer("modoClase") === true, "lo guardado como «proyector» pasa a modo clase");
revisa(A.poner("ciudad", "cdmx-coyoacan") && A.leer("ciudad") === "cdmx-coyoacan" && A.poner("ciudad", "Calle Falsa 123") === false, "ciudad: solo un id de la tabla de lugares");
revisa(A.ESQUEMA.calidad.avanzado === true && Object.values(A.ESQUEMA).every((r) => typeof r.grupo === "string"), "cada campo dice su grupo; forzar calidad va en Avanzadas");
{
  const { readFileSync } = await import("node:fs");
  const fuente = readFileSync(new URL("../../../interactivos/kit/ajustes.js", import.meta.url), "utf8").replace(/\/\/.*$/gm, "");
  revisa(!/\b(fetch|XMLHttpRequest|sendBeacon|WebSocket|EventSource|import\s*\()/.test(fuente), "ajustes.js no usa red: nada sale del aparato");
}
{   // 28 dic: lo de las manos y el contraste, en un solo lugar
  const lee = (/** @type {string} */ k) => JSON.parse(mem.get(k) || "null");
  mem.set("codice-ajustes", JSON.stringify({ v: 1, volumen: 0.4, altoContraste: false })); mem.set("codice-manos", JSON.stringify({ verManos: false, zurdo: true, botones: true, luzSalon: true }));
  A._recargar();
  revisa(A.leer("verManos") === false && A.leer("zurdo") && A.leer("botones") && A.leer("altoContraste") && A.leer("volumen") === 0.4, "lo elegido en «codice-manos» pasa sin perderse");
  revisa(lee("codice-ajustes").zurdo === true && lee("codice-ajustes").altoContraste === true && !("luzSalon" in lee("codice-manos")), "y queda guardado en «codice-ajustes»");
  const g = lee("codice-ajustes"); for (const k of ["verManos", "zurdo", "botones"]) delete g[k]; mem.set("codice-ajustes", JSON.stringify({ ...g, altoContraste: false }));   // así guarda una pieza sin rearmar
  A._recargar();
  revisa(A.leer("verManos") === false && A.leer("zurdo") && A.leer("botones"), "una pieza sin rearmar no borra lo de las manos");
  revisa(A.leer("altoContraste") === false, "apagar el contraste en otra pieza se respeta: no se vuelve a prender");
  A.poner("zurdo", false); A._recargar();
  revisa(A.leer("zurdo") === false && lee("codice-manos").zurdo === false, "lo último que se elige manda en los dos lugares");
  mem.set("codice-manos", "{basura"); mem.delete("codice-ajustes"); A._recargar();
  revisa(A.leer("verManos") === true && A.leer("zurdo") === false && A.leer("altoContraste") === false, "«codice-manos» roto: lo de fábrica");
}
revisa(A.leer("colores") === "normal" && A.poner("colores", "rojo-verde") && A.poner("colores", "morado") === false && A.leer("colores") === "rojo-verde", "colores: normal | rojo-verde | azul-amarillo (pedido de B)");
A.restablecer();
revisa(JSON.stringify(A.todos()) === JSON.stringify(Object.fromEntries(Object.entries(A.ESQUEMA).map(([k, r]) => [k, r.omision]))), "restablecer todo");
quitar();
const n = oidos.length; A.poner("modoClase", true);
revisa(oidos.length === n, "quitar el oyente");
revisa(A.manoVisible() === false && (A.conservarMano(), A.manoVisible()) === true, "donde la mano explica, el modo clase no la quita");
console.warn = avisoOrig;
if (fallas.length) { console.error("FALLA:\n  " + fallas.join("\n  ")); process.exit(1); }
console.log(`ajustes: TODO BIEN (${ok} revisiones)`);
