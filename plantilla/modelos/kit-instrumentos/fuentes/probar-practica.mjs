// probar-practica.mjs — la práctica paso a paso del molde (kit/pieza/practica.js, marca.js y hoja.js; docs/molde.md), sin Chrome: se hace completa
// con una página de mentira. Lo que se ve y se toca de verdad lo mide probar-<pieza>.mjs, en Chrome.
import { distancia, hojaDe } from "../../../interactivos/kit/pieza/hoja.js";
import { revisarDatos } from "../../../interactivos/kit/pieza/datos.js";
const nada = () => {}, CUADROS = /** @type {any[]} */ ([]), porId = /** @type {Record<string, any>} */ ({});
/** un elemento con lo justo: texto, atributos, hijos y quién lo escucha */
function elemento(/** @type {string} */ id = "") {
  const oye = /** @type {Record<string, any[]>} */ ({}), at = /** @type {Record<string, any>} */ ({});
  return /** @type {any} */ ({ id, textContent: "", innerHTML: "", hidden: false, disabled: false, dataset: {}, style: {}, hijos: [], setAttribute: (/** @type {string} */ k, /** @type {any} */ v) => { at[k] = String(v); }, getAttribute: (/** @type {string} */ k) => at[k] ?? null,
    addEventListener: (/** @type {string} */ t, /** @type {any} */ f) => (oye[t] ||= []).push(f), insertBefore(/** @type {any} */ x) { this.hijos.push(x); }, append: nada, replaceChildren(/** @type {any[]} */ ...x) { this.hijos = x; }, setPointerCapture: nada,
    da(/** @type {string} */ t, /** @type {any} */ e = {}) { for (const f of oye[t] || []) f({ type: t, pointerId: 1, timeStamp: 0, preventDefault: nada, target: { closest: () => null, dataset: {} }, ...e }); } });
}
for (const id of ["app", "dice", "titulo", "texto", "opciones", "sigue", "sigue2", "aviso"]) porId[id] = elemento(id);
const raiz = elemento(); let t = 1000;
Object.assign(globalThis, { document: { getElementById: (/** @type {string} */ x) => porId[x] || null, querySelector: () => null, querySelectorAll: () => [], addEventListener: nada, createElement: () => elemento(), createElementNS: () => elemento(), documentElement: raiz, head: raiz, body: raiz, activeElement: null },
  window: globalThis, addEventListener: nada, innerWidth: 433, matchMedia: () => ({ matches: false, addEventListener: nada }), getComputedStyle: () => ({ getPropertyValue: () => "1" }), requestAnimationFrame: (/** @type {any} */ f) => CUADROS.push(f), cancelAnimationFrame: nada, MutationObserver: class { observe() {} } });
globalThis.location ??= /** @type {any} */ ({ href: "http://x/", search: "", hash: "" }); performance.now = () => t;
const { crearPieza } = await import("../../../interactivos/kit/pieza.js"), { conMaitl } = await import("../../../interactivos/kit/pieza/maitl.js"), { conPractica } = await import("../../../interactivos/kit/pieza/practica.js"), { conMarca } = await import("../../../interactivos/kit/pieza/marca.js");

let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ q) => { console.log(c ? "  ok " : "  MAL", q); if (!c) mal++; };
// un resorte de mentira: marca 0.98 N al colgarle 100 g. La escala crece hacia abajo, como en un dinamómetro
const TACTO = { version: 1, controles: [{ id: "marca_a", tipo: "desliza", min: 0, max: 5, topes: "blandos", muescas: { cada: 0.1 }, friccion: 1 }] };
const DATOS = () => /** @type {any} */ ({
  id: "resorte-de-prueba", nombre: "Resorte", tipo: "instrumento", impresion: "impecable", practica: "un_paso", momentos: { cuelga: { suena: "x", fuerza: 0.6 } },
  variables: [{ id: "colgado", inicial: 0, min: 0, max: 1 }, { id: "otra", inicial: 0, min: 0, max: 1 }, { id: "color", inicial: "gris" }, { id: "marca_a", nombre: "hasta dónde bajará", unidad: "N", inicial: 2, min: 0, max: 5 }], derivadas: [{ id: "fuerza", formula: "colgado * 0.98" }],
  guia: [{ id: "cuelga_a", titulo: "Cuélgala", texto: "Llévala al gancho.", se_cumple: "colgado > 0.5", reposo_ms: 300, textos: [{ si: "colgado > 0", texto: "Ya casi." }], al_cuelga: { color: "azul" }, calma: "cuelga" },
    { id: "cuelga_b", titulo: "Cuelga otra", texto: "Junto a la primera.", se_cumple: "otra > 0.5" },
    { id: "fin", titulo: "Listo", texto: "Marcó {salio_peso:1} N.", boton: "Guardar en mi cuaderno", boton_hace: "guardar", boton_2: "Otra vez" }],
  tlamatini: { misterio: { titulo: "¿Cuánto jala?", texto: "Pruébalo." }, predicciones: [
    { id: "peso", antes_de: "cuelga_a", pregunta: "¿Cuánto marcará?", corto: "La pesa", resultado: "fuerza", unidad: "N", tolerancia: 0.1, cada: 0.1, porque: "La Tierra la jala.", marca: "marca_a", predice: { titulo: "¿Hasta dónde bajará?", texto: "Deja la marca." },
      compara: { titulo: "Marcó {salio_peso:1}", texto: "Quedó {lejos_peso:1} N más abajo.", textos: [{ si: "arriba_peso", texto: "Quedó {lejos_peso:1} N más arriba." }], distancia: "marca_a", boton: "Seguir" } },
    { id: "doble", antes_de: "cuelga_b", pregunta: "¿Y con dos?", opciones: [{ texto: "El doble", si: "colgado > 0" }, { texto: "Igual", si: "colgado < 0" }], porque: "Dos pesas, el doble de fuerza.", predice: { titulo: "¿Y con dos?", texto: "Elige." }, compara: { titulo: "El doble", texto: "Se suman.", textos: [{ si: "acerto_doble", titulo: "Lo viste venir" }], boton: "Seguir" } }] },
  hoja: { titulo: "Mi resorte", datos: [["Pesa", "{salio_peso:1} N"]] },
});
async function pieza() {
  const paginas = /** @type {any[]} */ ([]), pasos = /** @type {string[]} */ ([]); CUADROS.length = 0; for (const x of Object.values(porId)) { x.textContent = ""; x.dataset = {}; x.hijos = []; }
  const y = (/** @type {number} */ v) => 200 + v * 60;
  const P = /** @type {any} */ (crearPieza({ id: "resorte-de-prueba", datos: DATOS(), motores: [conMaitl(TACTO), conPractica(), conMarca(), () => ({ nombre: "Amatl", C: { guardar: async (/** @type {any} */ p) => { paginas.push(p); return p; } } }),
    () => ({ nombre: "Tlahcuilo", enEscala: (/** @type {string} */ _, /** @type {number} */ v) => ({ izq: [100, y(v)], der: [140, y(v)] }), alPaso: (/** @type {any} */ _v, /** @type {string} */ id) => pasos.push(id) })] }));
  await P.listo; const anda = (/** @type {number} */ n, ms = 16) => { for (let k = 0; k < n; k++) { t += ms; const f = CUADROS.findLast(Boolean); CUADROS.length = 0; f?.(t); } };
  anda(3); return { P, T: P.motores.Tlamatini, paginas, pasos, anda, y, zona: porId.app.hijos.findLast((/** @type {any} */ x) => x.className === "pz-zona"), svg: porId.app.hijos.findLast((/** @type {any} */ x) => x.className !== "pz-zona") };
}
const lee = () => ({ titulo: porId.titulo.textContent, texto: porId.texto.textContent });

console.log("== la práctica completa, con el dedo");
{ const Z = await pieza(), { P, T, anda, y, zona, svg } = Z;
  ok(!P.revisar().length, `todo se entiende (${P.revisar().join("; ")})`); ok(T.id === "predice_peso" && lee().titulo === "¿Hasta dónde bajará?", "abre con la predicción, no con instrucciones"); ok(!zona.hidden && /class="asa"/.test(svg.innerHTML), "la marca y su número se ven");
  zona.da("pointerdown", { clientX: 160, clientY: y(2) }); zona.da("pointerup", { clientX: 160, clientY: y(2), timeStamp: 90 }); anda(2); ok(T.id === "predice_peso" && /Arrástrala/.test(lee().texto), "tocar el número sin moverlo no cuenta, y dice qué hacer");
  zona.da("pointerdown", { clientX: 120, clientY: y(3) }); anda(1); zona.da("pointermove", { clientX: 120, clientY: y(3) + 30 }); anda(2); zona.da("pointerup", { clientX: 120, clientY: y(3) + 30, timeStamp: 900 }); anda(4);
  ok(T.id === "cuelga_a" && Math.abs(P.E.marca_a - 3.5) < 0.051, `se toca, se arrastra y al soltar queda dicha (${P.E.marca_a})`); ok(zona.hidden && /class="banda"/.test(svg.innerHTML) && !/class="asa"/.test(svg.innerHTML), "ya dicha, se queda en la escala y no se puede mover");
  P.poner("colgado", 0.3); anda(2); ok(lee().texto === "Ya casi.", "el texto responde a lo que pasa"); P.momento({ que: "cuelga" }); ok(P.E.color === "azul" && porId.app.dataset.calma === "si", "el paso responde al momento y la interfaz se aparta");
  P.poner("colgado", 1); anda(6); ok(T.id === "cuelga_a", "no brinca de paso antes de su reposo"); anda(20); ok(T.id === "compara_peso", "compara al terminar");
  ok(lee().titulo === "Marcó 1.0" && lee().texto === "Quedó 2.5 N más arriba.", `dice qué tan lejos quedó (${lee().titulo} · ${lee().texto})`); anda(40); ok(/class="falta"/.test(svg.innerHTML), "una flecha va de la marca a lo que pasó");
  P.poner("colgado", 0); anda(3); ok(lee().titulo === "Marcó 1.0", "lo que se mueva después no cambia lo que pasó"); P.poner("colgado", 1);
  porId.sigue.da("click"); anda(2); ok(T.id === "predice_doble" && porId.opciones.hijos.length === 2, "una predicción con botones muestra sus opciones"); porId.opciones.hijos[0].da("click"); anda(3);
  ok(T.id === "cuelga_b" && porId.opciones.hidden, `contestarla avanza y se quitan los botones (${T.id})`); P.poner("otra", 1); anda(4); ok(T.id === "compara_doble" && lee().titulo === "Lo viste venir", `sabe si acertó (${T.id} · ${lee().titulo})`);
  porId.sigue.da("click"); anda(2); ok(T.id === "fin" && lee().texto === "Marcó 1.0 N.", `llega al final (${T.id})`); porId.sigue.da("click"); await 0; await 0; ok(Z.paginas.length === 1 && porId.sigue.textContent === "Guardado" && porId.sigue.disabled, "guarda una página y el botón lo dice"); porId.sigue.da("click"); await 0; ok(Z.paginas.length === 1, "tocar otra vez no la repite");
  ok(Z.pasos.join() === T.LISTA.map((/** @type {any} */ x) => x.id).join(), "cada paso se avisó una vez, en orden"); }

console.log("== el cuaderno, repetir y el teclado");
{ const { P, T, anda, zona, paginas } = await pieza(); zona.da("keydown", { key: "ArrowDown" }); zona.da("keydown", { key: "PageDown" }); anda(2); ok(Math.abs(P.E.marca_a - 1.4) < 1e-6, `las flechas mueven la marca (${P.E.marca_a})`); zona.da("keydown", { key: "Enter" }); anda(2); ok(T.id === "cuelga_a", "Enter la deja");
  P.poner("colgado", 1); anda(30); porId.sigue.da("click"); T.responder("El doble"); anda(3); P.poner("otra", 1); anda(4);
  const h = hojaDe(P, T.T), f = Object.fromEntries(h.datos); ok(f["Pesa"] === "1.0 N" && f["Yo creía · La pesa"] === "1.4 N (0.4 N arriba)" && f["Yo creía · ¿Y con dos?"] === "El doble" && f["Por qué"].startsWith("Dos pesas"), `la hoja lleva lo que creyó y lo que pasó (${JSON.stringify(h.datos)})`);
  T.otraVez(); anda(2); ok(T.id === "predice_peso" && P.E.marca_a === 2 && P.E.colgado === 0 && !P.estado().hecho_cuelga_a && T.T.prediccion("peso") === null, "«Otra vez» empieza de cero"); ok(!paginas.length, "nada se guarda sin pedirlo"); }
ok(distancia(59, 59.3, "mL") === "le atiné" && distancia(56, 59, "mL") === "3 mL abajo" && distancia(1.4, 0.98, "N", 0.1) === "0.4 N arriba", "la distancia se dice en palabras");

console.log("== leer la escala y los pasos que solo salen si algo pasó");
{ const { conLectura, seLee } = await import("../../../interactivos/kit/pieza/lectura.js");
  ok(seLee(0.6, 0.65, 0.1) && seLee(0.7, 0.65, 0.1) && !seLee(0.5, 0.65, 0.1) && seLee(2, 2.03, 0.1) && !seLee(2.1, 2.03, 0.1), "vale la rayita más cercana; justo a la mitad, las dos"); ok(seLee(56, 56.4, 1) && !seLee(58, 56.4, 1) && seLee(21, 20.9, 0.5) && !seLee(NaN, 1, 1) && !seLee(1, NaN, 1), "sirve con cualquier división: 1 mL, 0.5 °C");
  const TA = { version: 1, controles: [...TACTO.controles, { id: "leo", tipo: "desliza", min: 0, max: 5, topes: "duros", muescas: { cada: 0.1 }, friccion: 1 }] }, d = DATOS();
  Object.assign(d, { variables: [...d.variables, { id: "leo", nombre: "lo que marca", inicial: 0, min: 0, max: 5 }, { id: "corrido", inicial: 0.3, min: -1, max: 1 }], derivadas: [{ id: "fuerza", formula: "colgado * 0.98 + corrido" }], tlamatini: { predicciones: [] },
    guia: [{ id: "cuelga_a", titulo: "Cuélgala", texto: "Al gancho.", se_cumple: "colgado > 0.5", desvia: [{ si: "otra > 0.5", ve_a: "se_paso", reposo_ms: 200 }] },
      { id: "lee_a", titulo: "¿Cuánto marca?", texto: "Busca el disco.", boton: "Eso marca", lee: { control: "leo", valor: "fuerza", division: 0.1, unidad: "N", que: "el disco", guarda: "leido" }, al_salir: [{ si: "abs(corrido) > 0.05", ve_a: "pon_cero" }] },
      { id: "fin", titulo: "Leíste {leido:1}", texto: "Listo.", boton: "Guardar", boton_hace: "guardar" }],
    desvios: [{ id: "se_paso", titulo: "Se pasó", texto: "Quítala.", se_cumple: "otra < 0.5", ve_a: "regresa" }, { id: "pon_cero", titulo: "No empieza en 0", texto: "Ajústalo.", se_cumple: "abs(corrido) < 0.05 y colgado < 0.5", ve_a: "cuelga_a" }] });
  CUADROS.length = 0; for (const x of Object.values(porId)) { x.textContent = ""; x.dataset = {}; x.hijos = []; } const y = (/** @type {number} */ v) => 200 + v * 60;
  const P = /** @type {any} */ (crearPieza({ id: d.id, datos: d, motores: [conMaitl(TA), conPractica(), conMarca(), conLectura(), () => ({ nombre: "Tlahcuilo", enEscala: (/** @type {string} */ _, /** @type {number} */ v) => ({ izq: [100, y(v)], der: [140, y(v)] }) })] }));
  await P.listo; const T = P.motores.Tlamatini, L = P.motores.lectura, anda = (/** @type {number} */ n) => { for (let k = 0; k < n; k++) { t += 16; const f = CUADROS.findLast(Boolean); CUADROS.length = 0; f?.(t); } }, dibujo = () => porId.app.hijos.at(-2).innerHTML; anda(3);
  ok(!P.revisar().length, `todo se entiende (${P.revisar().join("; ")})`); ok(T.id === "cuelga_a", "los desvíos no salen si no hace falta"); P.poner("otra", 1); anda(4); ok(T.id === "cuelga_a", "un desvío espera su reposo"); anda(20); ok(T.id === "se_paso", "si se pasa, se desvía"); P.poner("otra", 0); anda(3); ok(T.id === "cuelga_a", `y regresa a donde estaba (${T.id})`);
  P.poner("colgado", 1); anda(3); ok(T.id === "lee_a" && porId.sigue.textContent === "Eso marca" && !L.revisar().length && /rueda/.test(lee().texto), "llega a leer y dice cómo acercarse"); ok(!/1\.28|1\.3/.test(porId.titulo.textContent + porId.texto.textContent + dibujo()), "no dice el número antes");
  P.poner("leo", 0.8); porId.sigue.da("click"); anda(40); ok(T.id === "lee_a" && L.estado_ === "falla" && lee().titulo === "Tu marca quedó más arriba" && /Cada rayita vale 0\.1 N/.test(lee().texto), `si no coincide dice hacia dónde quedó (${lee().titulo} · ${lee().texto})`); ok(/class="real"/.test(dibujo()) && /class="banda"/.test(dibujo()) && />0\.8</.test(dibujo()) && !/>1\.3</.test(dibujo()), "su marca y el disco se ven en la escala, sin el número correcto");
  P.poner("leo", 1.6); porId.sigue.da("click"); anda(3); ok(/más abajo/.test(lee().titulo), "la segunda, igual"); P.poner("leo", 1.5); L.revisa(); anda(2); P.poner("leo", 1.3); porId.sigue.da("click"); anda(3); ok(L.estado_ === "bien" && lee().titulo === "Sí: 1.3 N" && /cercana al disco/.test(lee().texto) && porId.sigue.hidden, `la acepta (${lee().titulo})`);
  anda(120); ok(T.id === "pon_cero" && P.estado().fallas_leido === 3, `leyó bien un cero corrido: al salir se le enseña (${T.id})`); P.poner("colgado", 0); P.poner("corrido", 0); anda(3); ok(T.id === "cuelga_a" && !P.estado().hecho_lee_a, "y mide otra vez"); P.poner("colgado", 1); anda(3); P.poner("leo", 1); porId.sigue.da("click"); anda(120); ok(T.id === "fin" && lee().titulo === "Leíste 1.0", `termina con SU lectura (${T.id} · ${lee().titulo})`); porId.sigue.da("click"); }

console.log("== un toque cuenta una vez, llegue o no el «click»");
{ const { alTocar } = await import("../../../interactivos/kit/pieza/marca.js"), oyen = /** @type {any[]} */ ([]), antes = globalThis.addEventListener; Object.assign(globalThis, { addEventListener: (/** @type {string} */ q, /** @type {any} */ f) => oyen.push([q, f]), removeEventListener: (/** @type {string} */ q, /** @type {any} */ f) => { const k = oyen.findIndex((x) => x[0] === q && x[1] === f); if (k >= 0) oyen.splice(k, 1); } });
  let n = 0; const b = elemento(), en = { clientX: 5, clientY: 5, detail: 1 }; b.getBoundingClientRect = () => ({ left: 0, top: 0, right: 50, bottom: 50 }); alTocar(b, () => { n++; });
  const click = () => { let para = false; for (const [q, f] of [...oyen]) if (q === "click") f({ ...en, stopImmediatePropagation: () => { para = true; }, preventDefault: nada }); if (!para) b.da("click", en); }, dedo = (x = 5) => { for (const [q, f] of [...oyen]) if (q === "pointerdown") f({}); b.da("pointerdown", en); b.da("pointerup", { ...en, clientX: x }); };
  dedo(); ok(n === 1, "sin «click» también cuenta"); click(); ok(n === 1, "el «click» que llega después no cuenta otra vez"); dedo(); dedo(); click(); ok(n === 3, `dos toques rápidos son dos (${n})`); dedo(90); ok(n === 3, "si el dedo se salió del botón, no cuenta"); b.da("click", { detail: 0 }); ok(n === 4, "el teclado sigue sirviendo"); globalThis.addEventListener = antes; }

console.log("== los datos mal escritos se dicen sin abrir la página");
{ const base = () => ({ ...DATOS(), sonidos: { accion: { a: "x" } }, coleccion: [{ id: "c", nombre: "n", pista: "p", cuando: "hecho_cuelga_a", datos: [] }], receta: { gancho: "a", sorpresa: "b", vida_real: "c" }, recorrido: [{ toca: "x" }], fuentes: [{ dato: "d", fuente: "f" }], acciones: [{ id: "a", pone: { colgado: 1 } }], cuerpo: {}, mesa: {} });
  const r = (/** @type {(d: any) => void} */ f) => { const d = base(); f(d); return revisarDatos({ id: d.id, datos: d, tacto: TACTO, niveles: {}, eventos: { "resorte-de-prueba/x": "a · b" } }).join(" | "); }, limpio = r(() => {}); ok(limpio === "", `los del ejemplo pasan (${limpio})`);
  for (const [que, f, espera] of /** @type {[string, (d: any) => void, string][]} */ ([["un paso sin salida", (d) => { delete d.guia[0].se_cumple; }, "de aquí no se sale"], ["una marca que no existe", (d) => { d.tlamatini.predicciones[0].marca = "otra"; }, "no está en tacto.json"], ["una predicción sin comparación", (d) => { delete d.tlamatini.predicciones[1].compara; }, "«compara»: falta"], ["nadie guarda", (d) => { delete d.guia[2].boton_hace; }, "ningún paso guarda"], ["un texto que pide algo que no hay", (d) => { d.guia[1].texto = "{nadie}"; }, "«{nadie}» no existe"], ["una predicción después de guardar", (d) => { d.tlamatini.predicciones[1].antes_de = "fin"; }, "nunca saldría"], ["pasos después de guardar", (d) => { d.guia.reverse(); }, "nunca salen"], ["un desvío a ningún lado", (d) => { d.guia[0].desvia = [{ si: "colgado > 0", ve_a: "nada" }]; }, "no está en \"desvios\""], ["un desvío que nadie usa", (d) => { d.desvios = [{ id: "x", titulo: "X", texto: "Y.", boton: "Ya", ve_a: "regresa" }]; }, "ningún paso lleva aquí"], ["leer diciendo el número", (d) => { Object.assign(d.guia[1], { boton: "Eso", texto: "Son {fuerza}", lee: { control: "marca_a", valor: "fuerza", division: 0.1, que: "la aguja", guarda: "leido" } }); }, "ya dice el número"], ["leer sin división", (d) => { Object.assign(d.guia[1], { boton: "Eso", lee: { control: "marca_a", valor: "fuerza", que: "la aguja", guarda: "leido" } }); }, "la rayita más chica"], ["calma sin momento", (d) => { d.guia[0].calma = "eco"; }, "que no existe"]])) ok(r(f).includes(espera), `${que}: ${r(f).slice(0, 110)}`); }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
