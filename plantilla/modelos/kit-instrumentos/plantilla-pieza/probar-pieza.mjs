// probar-__ID__.mjs — la prueba de «__NOMBRE__» (la escribió «npm run pieza:nueva»). Abre la pieza en Chrome sin ventana y
// comprueba que los seis motores están conectados. Espera ESTADOS, no segundos. Con el semáforo (abre Chrome):
//   CARRIL=<tu carril> node turno.mjs "probar-__ID__" "node <esta ruta> [carpeta de capturas]"
// RAIZ_INTERACTIVOS=<carpeta> la corre contra otra copia de interactivos/.
import { arrancar } from "__PROBADOR__";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ID = "__ID__", CONTROL = "perilla_N";
const INTER = process.env.RAIZ_INTERACTIVOS || resolve(dirname(fileURLToPath(import.meta.url)), "__INTER__");
const SALIDA = process.argv[2] || join(tmpdir(), "pieza-nueva", ID);
let n = 0; const mal = [];
const ok = (c, que, detalle = "") => { n++; if (!c) mal.push(que); console.log(`${c ? "ok   " : "FALLA"} ${que}${detalle !== "" ? ` · ${detalle}` : ""}`); };
// si Chrome se muere, las llamadas se quedan esperando: a los 4 min se suelta el turno (la prueba dura menos de 1)
setTimeout(() => { console.log("tiempo agotado (4 min)"); process.exit(1); }, 240000).unref();

// puerto propio (Chrome queda en +1336): dos suites a la vez en el mismo puerto se quitan la página una a otra
const A = await arrancar({ raiz: INTER, salida: SALIDA, puerto: +(process.env.PUERTO_PIEZA || 8071) });
const js = A.evalua, cad = JSON.stringify;
const hasta = async (expr, que = expr, ms = 20000) => { for (let t = 0; t < ms; t += 100) { if (await js(expr).catch(() => false)) return true; await A.w(100); } throw new Error(`no llegó: ${que}`); };
const LISTA = "!!window.__pieza && !!__pieza.TLA.nivel && document.getElementById('cargando').hidden";
// toque de verdad en el centro de un botón; antes se exige que esté en la pantalla y sin nada encima
async function tocar(sel, texto = "") {
  const busca = `[...document.querySelectorAll(${cad(sel)})].find((x) => x.getClientRects().length && (!${cad(texto)} || x.textContent.trim() === ${cad(texto)}))`;
  await hasta(`!!${busca}`, `botón ${texto || sel}`);
  const p = await js(`(() => { const b = ${busca}, r = b.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2, e = document.elementFromPoint(x, y); return { x, y, libre: !!e && b.contains(e) && r.top >= 0 && r.bottom <= innerHeight + 0.5 }; })()`);
  if (!p.libre) throw new Error(`tapado o fuera de la pantalla: ${texto || sel}`);
  await A.toque(p.x, p.y, 80);
}
const estado = () => js(`(() => { const s = __pieza.estado(); return { v: s[${cad(CONTROL)}], lectura: s.lectura_N, quieto: s.quieto, tope: s.en_tope, giro: __pieza.TLA.nodos[${cad(ID + "_perilla")}].rotation.y, dice: document.getElementById("lectura").textContent }; })()`);
const sonaron = (hecho) => js(`__caquiztli.registro().filter((r) => r.evento === ${cad(`${ID}/${hecho}`)}).length`);
const paginas = () => js(`__pieza.C.paginas().then((ps) => ps.map((p) => ({ tipo: p.tipo, titulo: p.titulo, hallazgo: p.hallazgo || "" })))`);
const paso = () => js(`document.getElementById("paso-num").textContent + " · " + document.getElementById("paso-texto").textContent`);
const arrastrarPerilla = async (dx) => { const r = await js(`(() => { const r = document.getElementById("lienzo").getBoundingClientRect(); return { x: r.x + r.width * 0.25, y: r.y + r.height / 2 }; })()`); await A.arrastrar(r.x, r.y, dx, 0); };
// quieta: Ollin ya se detuvo y la pantalla ya dice lo que marca
const QUIETA = `(() => { const s = __pieza.estado(); return s.quieto && document.getElementById("lectura").textContent.includes((Math.round(s.lectura_N * 100) / 100 + 0).toFixed(2) + " N · cal"); })()`;
const ruido = (c) => /favicon/.test(c);
const errores = () => A.consola.filter((c) => !ruido(c) && /^(ERROR|HTTP|RED|error)/.test(c));

try {
  // ---- 1 · abre limpia, sin avisos, con el selector de nivel a la vista
  await A.abrir(`${ID}/index.html?captura=1`, { ancho: 390, alto: 844, dpr: 2, listo: LISTA });
  await js(`(async () => { localStorage.clear(); await new Promise((r) => { const q = indexedDB.deleteDatabase("cv-amatl"); q.onsuccess = q.onerror = q.onblocked = r; }); })()`);
  await A.abrir(`${ID}/index.html?captura=1`, { ancho: 390, alto: 844, dpr: 2, listo: LISTA });
  ok(await js(LISTA), "la pieza abre y el modelo carga", await js(`__pieza.TLA.nivel`));
  ok(await js(`(window.__avisosError || []).length === 0`), "abre sin avisos de error", await js(`JSON.stringify(window.__avisosError || [])`));
  ok(await js(`__pieza.CT.revisar().length === 0 && __pieza.T.sinEntender.length === 0 && __pieza.T.faltan.length === 0 && __pieza.L.sinEntender.length === 0`), "los datos se entienden: tacto.json, guía y predicción");
  ok(await js(`__pieza.S.eventos().length >= 2 && Object.values(__pieza.S.eleccion()).every(Boolean)`), "Caquiztli: la pieza tiene sus eventos declarados y cada uno tiene sonido", await js(`__pieza.S.eventos().join(", ")`));
  ok(await js(`[...document.querySelectorAll(".pz-pagina button")].every((b) => { const r = b.getBoundingClientRect(); return !r.width || (r.height >= 44 && r.left >= 0 && r.right <= innerWidth + 0.5 && r.bottom <= innerHeight + 0.5); }) && document.documentElement.scrollWidth <= innerWidth`), "todos los botones caben en 390 px y miden 44 px o más");

  // ---- 2 · los tres niveles entran con el selector visible, y la MISMA interacción funciona en los tres
  const giros = {};
  for (const nivel of ["ligera", "alta", "deluxe"]) {
    await tocar(`#nivel-sel button[data-nivel="${nivel}"]`);
    await hasta(`__pieza.TLA.nivel === ${cad(nivel)} && !__pieza.TLA.cambiando && document.querySelector('#nivel-sel button[data-nivel="${nivel}"]').classList.contains("en-uso")`, `entra ${nivel}`, 60000);
    await tocar("#b-reiniciar"); await hasta(`__pieza.estado()[${cad(CONTROL)}] === 0 && ${QUIETA}`, "reinicia y Ollin vuelve a cero");
    const s0 = await estado(), g0 = await sonaron("perilla.gira");
    await arrastrarPerilla(90);
    await hasta(`__pieza.estado().lectura_N > 0.01 && ${QUIETA}`, "Ollin responde y se queda quieto");
    const s1 = await estado(); giros[nivel] = s1.v;
    ok(s0.v === 0 && s1.v > 0 && s1.giro !== s0.giro, `${nivel}: arrastrar gira la perilla (Maitl cambia el estado y el modelo lo sigue)`, `${s0.v} → ${s1.v.toFixed(3)} N`);
    ok(Math.abs(s1.lectura - s1.v) < 0.05 && s1.dice !== s0.dice && s1.dice.includes(s1.lectura.toFixed(2)), `${nivel}: lo que dice Ollin cambia con el control`, s1.dice);
    ok(await sonaron("perilla.gira") > g0, `${nivel}: girar queda en el registro de Caquiztli`);
    ok(await js(`document.querySelector("#lienzo canvas").width > 100 && (window.__avisosError || []).length === 0`), `${nivel}: se dibuja y no hay avisos`);
    await A.w(400); await A.foto(`${ID}-${nivel}.png`);
  }
  ok(Math.abs(giros.ligera - giros.alta) < 1e-9 && Math.abs(giros.alta - giros.deluxe) < 1e-9, "el mismo gesto da el mismo valor en los tres niveles", cad(giros));
  await tocar("#b-mas"); const mas = (await estado()).v; await tocar("#b-menos"); const menos = (await estado()).v;
  ok(mas > giros.deluxe && Math.abs(menos - giros.deluxe) < 1e-9, "«Controles alternativos» mueve el mismo valor", `${giros.deluxe.toFixed(3)} → ${mas.toFixed(3)} → ${menos.toFixed(3)}`);

  // ---- 3 · el misterio, Guíame de dos pasos con su predicción, y el cuaderno
  await js(`(async () => { localStorage.clear(); await new Promise((r) => { const q = indexedDB.deleteDatabase("cv-amatl"); q.onsuccess = q.onerror = q.onblocked = r; }); })()`);
  await A.abrir(`${ID}/index.html`, { ancho: 390, alto: 844, dpr: 2, listo: LISTA + " && !!document.getElementById('misterio')" });
  ok(await js(`document.getElementById("misterio")?.open === true`), "Tlamatini: el misterio sale al abrir", await js(`document.getElementById("misterio-titulo")?.textContent`));
  await A.foto(`${ID}-misterio.png`);
  await tocar("#misterio button", "Investigar");
  await hasta(`!document.getElementById("pasos").hidden`, "abre Guíame");
  ok(/^Paso 1 de 4 · Gira la perilla/.test(await paso()), "«Investigar» abre Guíame en el primer paso (2 pasos + predecir y comparar)", await paso());
  await tocar("#b-mas");
  await hasta(`/qué marcará/.test(document.getElementById("paso-texto").textContent)`, "el paso 1 se cumple con el estado y sale la predicción");
  ok(await js(`document.querySelectorAll("#paso-acciones button").length === 3`), "Tlamatini: la predicción aparece con sus opciones antes del experimento", await paso());
  await A.foto(`${ID}-prediccion.png`);
  await tocar("#paso-acciones button", "Lo mismo que jala la perilla");
  await hasta(`/^Ahora lleva/.test(document.getElementById("paso-texto").textContent)`, "ya predicho, toca el experimento");
  const t0 = await sonaron("perilla.tope");
  await arrastrarPerilla(800);
  await hasta(`/^Predijiste/.test(document.getElementById("paso-texto").textContent)`, "el paso 2 se cumple al llegar al tope y quedar quieto");
  const s2 = await estado();
  ok(s2.tope && s2.quieto && Math.abs(s2.lectura - s2.v) < 0.05, "en el tope, quieto, Ollin marca lo que jala la perilla", s2.dice);
  ok(await sonaron("perilla.tope") === t0 + 1, "llegar al tope suena una sola vez (queda en el registro de Caquiztli)");
  ok(/Predijiste: Lo mismo que jala la perilla\. Pasó: Lo mismo que jala la perilla\. Tu idea se cumplió/.test(await paso()), "Tlamatini compara lo predicho con lo que pasó", await paso());
  await hasta(`__pieza.C.paginas().then((ps) => ps.some((p) => p.tipo === "hallazgo"))`, "el hallazgo se guarda");
  await tocar("#paso-acciones button", "Guardar en mi cuaderno");
  await hasta(`__pieza.C.paginas().then((ps) => ps.length === 2)`, "la comparación se guarda");
  await tocar("#paso-acciones button", "Seguir");
  await hasta(`document.getElementById("paso-num").textContent === "¡Listo!"`, "Guíame termina");
  ok(true, "el Guíame de dos pasos se completa");
  await tocar("#b-anotar"); await hasta(`__pieza.C.paginas().then((ps) => ps.length === 3)`, "la medición se guarda");
  const ps = await paginas();
  ok(ps.filter((p) => p.tipo === "hallazgo").length === 1 && ps.filter((p) => p.tipo === "medicion").length === 2, "Amatl: el cuaderno guarda el hallazgo de la colección y dos mediciones", cad(ps.map((p) => p.tipo)));
  await A.abrir(`${ID}/index.html?captura=1`, { ancho: 390, alto: 844, dpr: 2, listo: LISTA });
  ok((await paginas()).length === 3, "tras recargar, el cuaderno sigue ahí");
  ok(await js(`(window.__avisosError || []).length === 0`) && errores().length === 0, "sin avisos ni errores en la consola en todo el recorrido", errores().join(" | ").slice(0, 300));
  const avisos = A.consola.filter((c) => !ruido(c) && !errores().includes(c)); if (avisos.length) console.log("avisos de la consola (no cuentan):\n  " + [...new Set(avisos)].join("\n  ").slice(0, 600));
} catch (e) { ok(false, "la prueba llegó al final", e.stack); await A.foto(`${ID}-falla.png`).catch(() => {}); }
A.cerrar();
console.log(`\n${n} revisiones · capturas en ${SALIDA}\n${mal.length ? `FALLARON ${mal.length}:\n  ${mal.join("\n  ")}` : "TODO BIEN"}`);
process.exit(mal.length ? 1 : 0);
