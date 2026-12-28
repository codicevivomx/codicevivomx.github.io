// probar-pieza-nueva.mjs — la prueba de «npm run pieza:nueva» sin Chrome (la de Chrome es probar-molde.mjs): crea piezas en una carpeta
// temporal y revisa archivos, datos, los tres .glb, el esqueleto, los eventos, los motores de cada tipo, que cada error de datos se
// note, y que el comando se niegue cuando debe. Nada se escribe en el repo.
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { comodidadDeEjemplo, generar } from "./pieza-nueva.mjs";
import TABLA from "../../../interactivos/kit/datos/oficios.json" with { type: "json" };
import { completa, CON_MANO, revisarPasos, VACIO } from "../../../interactivos/kit/contrato.js";
import { leerDedo } from "../../../interactivos/kit/maitl-dedo.js";
import { pasosEn } from "./comodidad/pasos.mjs";
import { funcionesDe, revisarConectores, tapadosEn } from "./conectores.mjs";
import { delMolde, revisarLectura, revisarPieza } from "./revisar-piezas.mjs";
import { revisar } from "./revisar-manifiesto.mjs";
import { leerTacto } from "../../../interactivos/kit/tacto.js";
import { llenar, MOTORES, revisarDatos } from "../../../interactivos/kit/pieza/datos.js";
import { conPalabras, hojaEnBlanco, revisarConDatos, revisarContrato } from "../../../interactivos/kit/pieza/comodidad.js";
import { etiqueta, ACCIONES } from "../../../interactivos/kit/caquiztli-nucleo.js";

const FUENTES = dirname(fileURLToPath(import.meta.url));
let n = 0; const mal = [];
const ok = (c, que, detalle = "") => { n++; if (!c) mal.push(que); console.log(`${c ? "ok   " : "FALLA"} ${que}${detalle !== "" ? ` · ${detalle}` : ""}`); };
const niega = (o, que) => { try { generar({ comodidad: comodidadDeEjemplo(ID), ...o }); ok(false, que, "no se negó"); } catch (e) { ok(true, que, e.message.slice(0, 70)); } };
const lee = (f) => readFileSync(f, "utf8"), json = (f) => JSON.parse(lee(f));

ok(llenar("Marca {a:2} N, {b}, {c}, {d:1}", { a: 1.005 + 0.001, b: "rojo", d: -0.01 }) === "Marca 1.01 N, rojo, —, 0.0", "llenar: decimales, textos, lo que falta y nunca «-0.0»");

// ---- 1 · sin Chrome: una raíz temporal con un eventos.js mínimo, para ver que nadie lo toca
const tmp = mkdtempSync(join(tmpdir(), "pieza-nueva-")), raiz = join(tmp, "interactivos"), ID = "pieza-de-prueba";
writeFileSync(join(tmp, "package.json"), '{ "type": "module" }');
const EV = join(raiz, "kit", "sonidos", "eventos.js"), EV0 = 'export const EVENTOS = {\r\n  "otra/cosa.suena": "metal · clic",\r\n};\r\n';
mkdirSync(dirname(EV), { recursive: true }); cpSync(join(FUENTES, "..", "..", "..", "interactivos", "kit", "pieza"), join(raiz, "kit", "pieza"), { recursive: true });      // el tablero sigue los conectores
 writeFileSync(EV, EV0);
try {
  for (const id of ["Con-Mayusculas", "con espacio", "9empieza", "doble--guion", "kit", "termina-", ""]) niega({ id, raiz }, `se niega con el id «${id}»`);
  niega({ id: ID, raiz, nombre: 'Con <b>"marcas"</b>' }, "se niega con un nombre que rompería el HTML");
  niega({ id: ID, raiz, tipo: "juego" }, "se niega con un tipo que no existe");
  niega({ id: ID, raiz, impresion: "bonita" }, "se niega con un nivel de impresión que no existe");
  niega({ id: ID, raiz, sin: { maitl: "" } }, "no deja quitar un motor sin su razón");
  niega({ id: ID, raiz, sin: { motorcito: "una razón suficientemente larga" } }, "se niega con un motor que no existe");
  niega({ id: ID, raiz, sin: { tlahcuilo: "una razón suficientemente larga" } }, "se niega a dejar la mano sin nada dibujado");
  niega({ id: ID, raiz: join(tmp, "sin-kit") }, "se niega si la raíz no trae el kit");
  // el contrato de comodidad: sin él no hay pieza, y cada hueco se nota con su regla
  niega({ id: ID, raiz, comodidad: undefined }, "sin contrato de comodidad no crea la pieza");
  niega({ id: ID, raiz, comodidad: hojaEnBlanco() }, "con la hoja en blanco tampoco");
  ok(!revisarContrato(comodidadDeEjemplo(ID)).length, "el contrato de ejemplo está completo", revisarContrato(comodidadDeEjemplo(ID)).map((x) => x.dice).join(" | "));
  ok([1, 2, 3, 4, 5, 6, 7, 9].every((n) => revisarContrato(null).some((x) => x.regla === n)), "sin nada declarado faltan las ocho reglas que son de datos");
  for (const [que, regla, espera, daña] of /** @type {[string, number, RegExp, (c: any) => void][]} */ ([
    ["una frase sin su lugar", 1, /no dónde/, (c) => { delete c.pasos[0].donde; }], ["una frase que no se lee en 5 segundos", 1, /palabras/, (c) => { c.pasos[0].donde = "Está arriba, en medio del aparato, junto a la base negra de metal."; }],
    ["un botón que hace la acción", 2, /control alternativo/, (c) => { c.pasos[0].boton = { dice: "Un poco más", hace: "confirma" }; }], ["un botón que «hace» otra cosa", 2, /solo puede ser/, (c) => { c.pasos[0].boton = { dice: "Girar", hace: "gira" }; }],
    ["algo que no se mueve y no dice por qué", 3, /por qué no se mueve/, (c) => { c.dedo.todavia_no.push({ control: "perilla_N", pasos: ["tope"] }); }], ["una zona vacía que mueve un control por su nombre", 4, /no se conoce «perilla_N»/, (c) => { c.dedo.vacio.tope = "perilla_N"; }], ["una frase sin decir qué parte es cada palabra", 1, /«nombres»/, (c) => { delete c.nombres; }], ["una palabra del lado que nadie sabe qué es", 1, /no está en «nombres»/, (c) => { c.pasos[0].donde = "A la {lado} de la base."; c.pasos[0].lado = { dice: "derecha", de: "base" }; }],
    ["un control que no se sabe dónde está", 4, /«nodo»/, (c) => { delete c.controles.perilla_N.nodo; }],
    ["un control sin decir para qué", 5, /«para»/, (c) => { delete c.controles.perilla_N.oficio.para; }], ["dos perillas iguales", 5, /se parecen/, (c) => { c.controles.otra = structuredClone(c.controles.perilla_N); }],
    ["dos tornillos sin en qué se distinguen", 5, /se parecen/, (c) => { const k = c.controles, p = structuredClone(k.perilla_N); k.a = { ...p, tipo: "tornillo_grande" }; k.b = { ...p, tipo: "tornillo_chico" }; }],
    ["un control que no dice hacia dónde sale", 5, /«sale»/, (c) => { delete c.controles.perilla_N.sale; }],
    ["algo que se lleva y no dice nada al esperar", 6, /en_la_mano/, (c) => { c.controles.vidrio = { ...structuredClone(c.controles.perilla_N), tipo: "se_lleva" }; }], ["un paso sin lo que hay que mirar", 7, /«mira»/, (c) => { c.pasos[0].mira = []; }],
    ["nada que encontrar", 9, /encontrar/, (c) => { delete c.encontrar; }], ["solo dos cosas que encontrar", 9, /hacen falta 3/, (c) => { c.encontrar = { m: { puntos: [{ nombre: "a", pregunta: "¿b?" }, { nombre: "a", pregunta: "¿b?" }] } }; }],
    ["un «no aplica» sin razón", 9, /di por qué/, (c) => { c.encontrar = { no_aplica: "no" }; }]])) {
    const c = comodidadDeEjemplo(ID); daña(c); const x = revisarContrato(c); ok(x.some((m) => m.regla === regla && espera.test(m.dice)), `se nota: ${que} (regla ${regla})`, x[0]?.dice || "nada"); niega({ id: ID, raiz, comodidad: c }, `y no crea la pieza: ${que}`);
  }
  { const c = comodidadDeEjemplo(ID); delete c.vista; delete c.nombres; ok(!revisarContrato(completa(c)).length && completa(c).nombres.perilla === `${ID}_perilla`, "la cámara y el nombre de cada control los pone la fábrica"); }
  // una sola lista: quien crea, quien revisa, quien mueve y quien pone la mano aceptan lo mismo
  { const T = { controles: { a: {}, b: {} }, objetos: {} }, abre = (q) => { try { leerDedo({ vacio: { p: q } }, T); return true; } catch { return false; } }; ok(VACIO.every(abre) && !abre("a"), "Maitl abre con lo mismo que acepta el contrato"); ok(CON_MANO.slice().sort().join() === Object.keys(TABLA.tipos).sort().join(), "cada tipo que lleva mano está en la tabla de oficios, y ninguno sobra", Object.keys(TABLA.tipos).join(" ")); }
  { const C = comodidadDeEjemplo(ID), ids = C.pasos.map((p) => p.id); ok(!revisarPasos(C, ids).length && revisarPasos(C, ids.slice(1)).length === 1 && revisarPasos(C, [...ids, "otro"]).length === 1 && !revisarPasos({ pasos: [{ id: "x", de: ids[0] }, { id: ids[1] }] }, ids).length, "un paso que está en un lado y no en el otro es falla"); }
  ok(pasosEn('const f = () => { const PASOS = [{ id: "a" }, { id: "b" }]; return { paso: () => (z() ? "dentro" : PASOS[0].id) }; };')?.join() === "a,b,dentro" && pasosEn("const x = 1;") === null, "los pasos de una pieza vieja se leen de su código");
  ok(!existsSync(join(raiz, ID)) && lee(EV) === EV0, "al negarse no escribe nada");

  const r = generar({ id: ID, comodidad: comodidadDeEjemplo(ID), nombre: "Pieza de prueba", raiz }), dir = r.dir;
  const esperados = ["index.html", `${ID}.css`, `${ID}.js`, `${ID}.json`, "motores.json", "comodidad.json", "tacto.json", "niveles.json", `${ID}-ligera.glb`, `${ID}-alta.glb`, `${ID}-deluxe.glb`];
  ok(esperados.every((f) => existsSync(join(dir, f))) && readdirSync(dir).length === esperados.length && existsSync(r.prueba), "escribe los once archivos de la pieza y su prueba", readdirSync(dir).join(" "));
  const textos = [...esperados.filter((f) => !f.endsWith(".glb")).map((f) => join(dir, f)), r.prueba].map(lee).join("\n");
  ok(!/__[A-Z]+__/.test(textos) && !/<!--(si|no|fin):/.test(textos) && textos.includes("Pieza de prueba"), "no queda ningún marcador sin llenar");
  const codigo = lee(join(dir, `${ID}.js`)).split("\n").filter((l) => l.trim() && !l.startsWith("//"));
  ok(codigo.length <= 18 && codigo.filter((l) => !l.startsWith("import ")).length === 1, "la pieza no trae código propio: solo nombra sus motores y sus datos", `${codigo.length} renglones`);
  const N = json(join(dir, "niveles.json"));

  // los datos se entienden, y cada error se nota
  const { EVENTOS: SUYOS } = await import(pathToFileURL(EV).href), R = revisarPieza(raiz, ID, SUYOS), CO = json(join(dir, "comodidad.json")), D0 = json(join(dir, `${ID}.json`)), D = conPalabras(D0, CO), T = json(join(dir, "tacto.json"));
  ok(!R.mal.length && R.ejemplo.length > 5 && delMolde(raiz).join() === ID, "los datos de ejemplo pasan la revisión y se sabe qué es ejemplo", R.mal.join(" | ") || R.ejemplo.length);
  ok(!D0.guia.some((g) => g.titulo || g.texto) && D.guia[0].titulo === CO.pasos[0].accion && D.guia[0].texto === CO.pasos[0].donde, "las palabras de cada paso están una sola vez, en comodidad.json");
  ok(!revisarConDatos({ ...CO, controles: { ...CO.controles, cuchara: {} } }, { ...D, mano: { objetos: { cuchara: {} } } }, T).length, "lo que se lleva en la mano también cuenta como control");
  ok(!revisarConDatos(CO, D, T).length && revisarConDatos({ ...CO, pasos: CO.pasos.slice(1) }, D, T).length === 1 && revisarConDatos({ ...CO, controles: {} }, D, T).length === 1, "se nota un paso o un control que está en los datos y no en el contrato");
  ok(Object.keys(leerTacto(T).controles).join() === D.variables[0].id, "tacto.json: el control tiene el id de su variable");
  const L = json(r.lectura), leer = (x) => revisarLectura(x, D);
  ok(existsSync(join(tmp, "contenido", "lectura", `${ID}.json`)) && Object.keys(L.vistas).join() === "al_abrir,primer_paso,menu" && !/captura/.test(L.parametros) && R.ejemplo.includes("lectura"), "nace diciendo qué debe leerse, y mientras no se revise cuenta como ejemplo");
  ok(!leer(L).length && leer(undefined).length === 1 && leer({ vistas: {} }).length === 1 && leer({ vistas: { a: { toca: "[data-accion=nada]" } } }).length === 1 && leer({ vistas: { a: { debe: [{ que: "Números" }] } } }).length === 1, "lectura: se nota si falta, si no trae vistas, si toca un botón que no existe o si una marca está incompleta");
  const con = (cambia) => { const d = structuredClone(D), o = { id: ID, datos: d, tacto: structuredClone(T), niveles: structuredClone(N), eventos: SUYOS, noAplica: {} }; cambia(d, o); return revisarDatos(/** @type {any} */ (o)); };
  for (const [que, cambia, espera] of /** @type {[string, (d: any, o: any) => void, RegExp][]} */ ([
    ["un motor sin conectar y sin razón", (d) => { delete d.coleccion; }, /falta Amatl/], ["una razón de más", (_d, o) => { o.noAplica = { Ollin: "no hace falta en esta pieza de prueba" }; }, /Ollin: motores\.json/],
    ["una condición que nombra algo que no existe", (d) => { d.guia[0].se_cumple = "lecturra_N > 0"; }, /lecturra_N/], ["una condición mal escrita", (d) => { d.guia[0].se_cumple = "lectura_N >"; }, /no se entiende/],
    ["un número que no existe en un texto", (d) => { d.lecturas[0].texto = "Marca {peso:1}"; }, /\{peso\}/], ["un nodo que el modelo no tiene", (d) => { d.cuerpo.mueve[0].nodo = "otra"; }, /no tiene «otra»/],
    ["un sonido sin declarar", (d) => { d.sonidos.tope.perilla_N = "campana"; }, /campana/], ["una predicción sin su porqué", (d) => { delete d.tlamatini.predicciones[0].porque; }, /porqué/],
    ["nada que mover", (d) => { d.gestos = []; d.acciones = []; }, /nada que mover/], ["un dato sin fuente", (d) => { d.fuentes[0].fuente = "verificar"; }, /no tiene fuente/], ["«verificar» a la vista del alumno", (d) => { d.guia[0].texto = "Pesa 3 g (verificar)."; }, /lo leería el alumno/],
    ["sin nivel de impresión", (d) => { delete d.impresion; }, /impresion/], ["demasiadas acciones", (d) => { d.recorrido = Array(7).fill({ toca: "mas" }); }, /tope es 6/], ["un control sin variable", (_d, o) => { o.tacto.controles[0].id = "otro"; }, /«otro»/],
    ["una cosa que no está en la mesa", (d) => { d.mesa.mano[0].cosa = "imán"; }, /imán/], ["un botón que no hace nada", (d) => { d.acciones.push({ id: "x" }); }, /no hace nada/]])) { const x = con(cambia); ok(x.some((m) => espera.test(m)), `se nota: ${que}`, x.slice(0, 2).join(" | ")); }

  // modelos: cabecera válida, mismos nodos, más triángulos en cada nivel, dentro del tope
  const glb = (nivel) => { const b = readFileSync(join(dir, N.niveles[nivel].archivo)), largoJson = b.readUInt32LE(12);
    return { b, bien: b.readUInt32LE(0) === 0x46546c67 && b.readUInt32LE(4) === 2 && b.readUInt32LE(8) === b.length && b.readUInt32LE(16) === 0x4e4f534a && b.readUInt32LE(20 + largoJson + 4) === 0x004e4942 && largoJson % 4 === 0,
      j: JSON.parse(b.subarray(20, 20 + largoJson).toString("utf8")) }; };
  const G = Object.fromEntries(["ligera", "alta", "deluxe"].map((k) => [k, glb(k)]));
  ok(Object.values(G).every((g) => g.bien), "los tres .glb tienen cabecera, largo y bloques válidos (glTF 2, JSON + BIN)");
  ok(Object.values(G).every((g) => g.j.nodes.map((x) => x.name).join() === `${ID},${ID}_base,${ID}_perilla` && g.j.materials.every((m) => m.name && m.extras?.cv_tipo && /^[0-9A-F]{6}$/.test(m.extras.cv_hex)) && !g.j.images && !g.j.extensionsUsed),
    "cada .glb trae los nodos con nombre, materiales cv_* y ninguna textura ni extensión");
  ok(Object.values(G).every((g) => g.j.bufferViews.every((v) => v.byteOffset % 4 === 0 && v.byteOffset + v.byteLength <= g.j.buffers[0].byteLength) && g.j.accessors.every((a) => a.count > 0)), "los bloques binarios están alineados y dentro del archivo");
  const rev = revisar(dir, { registro: () => {} }), tri = (k) => rev.medidas[k].triangulos;
  ok(rev.mal.length === 0 && rev.nodos === 3 && N.esqueleto.nodos.length === 3, "revisar-manifiesto: el esqueleto de niveles.json es el de los tres paquetes", rev.mal.join("; "));
  ok(tri("ligera") < tri("alta") && tri("alta") < tri("deluxe") && ["ligera", "alta", "deluxe"].every((k) => tri(k) <= N.topes[k].triangulos && rev.medidas[k].kb <= N.topes[k].kb), "triángulos: ligera < alta < deluxe, dentro del tope",
    ["ligera", "alta", "deluxe"].map((k) => `${k} ${tri(k)} tri ${G[k].b.length} B`).join(" · "));

  // sonido: van en los datos de la pieza, con etiquetas del vocabulario; el kit no se toca
  const nuevos = Object.entries(D0.sonidos.eventos);
  ok(nuevos.length >= 2 && nuevos.every(([, v]) => !!ACCIONES[etiqueta(v).accion]), "los sonidos de la pieza van en sus datos, con etiquetas que existen", nuevos.map((m) => m.join(" = ")).join(" · "));
  ok(con((d) => { d.sonidos.eventos["perilla.gira"] = "queso · girar"; }).some((m) => /material desconocido/.test(m)), "se nota un sonido que no existe en el vocabulario");

  // ningún conector tapa una función del molde (28 dic: «paso» como dato tumbaba la pieza al tocar «Empezar»)
  const DEL_KIT = join(FUENTES, "..", "..", "..", "interactivos"), FN = funcionesDe(join(DEL_KIT, "kit", "pieza.js")), caso = (dentro) => tapadosEn(`const mide = () => 1; export const con = () => (P) => { return { nombre: "x", ${dentro} }; };`, FN);
  ok(!revisarConectores(DEL_KIT).length, "ningún conector del kit tapa una función del molde", revisarConectores(DEL_KIT).join(" | "));
  ok([caso("get paso() { return 3; }"), caso("paso: P.id"), caso('dibujar: "si"'), caso("abre")].every((r) => r.length === 1), "si uno la tapa con un dato, se nota");
  ok(!caso("paso(ms) {}, dibujar: (t) => t, abre: mide, pausa: null, pasoId: 3").length, "y una función con su nombre pasa");

  // F6 y F7 · una pieza que no es la de muestra nace de su contrato, con el modelo de otra que ya existe
  const MOL = join(raiz, "modelo-de-otra"), CJ = () => { const c = comodidadDeEjemplo("modelo-de-otra"); c.controles = { jalon_N: { nombre: "Gancho", oficio: { hace: "Jala", mueve: "el gancho", para: "ver cuánto cede", cuando: "en los dos pasos" }, tope: "Hasta ahí llega.", tipo: "desliza", nodo: "modelo-de-otra_perilla", sale: [0, -1, 0], recorrido: { min: 0, max: 5, unidad: "N", cada: 0.1 }, suena: { mueve: "metal · estirar" } } }; c.pasos = c.pasos.map((p, i) => ({ ...p, id: ["jala", "fuerte"][i], senala: "jalon_N", usa: ["jalon_N"] })); return c; };
  generar({ id: "modelo-de-otra", raiz, comodidad: comodidadDeEjemplo("modelo-de-otra") });
  niega({ id: "sin-su-modelo", raiz, comodidad: CJ() }, "si el contrato nombra partes que el modelo de muestra no tiene, pide el modelo");
  const antes = readdirSync(MOL).map((f) => readFileSync(join(MOL, f)).toString("base64")).join("|"), J = generar({ id: "nace-del-contrato", raiz, comodidad: CJ(), modelo: "modelo-de-otra" }), JD = json(join(J.dir, "nace-del-contrato.json")), JT = json(join(J.dir, "tacto.json")), JN = json(join(J.dir, "niveles.json"));
  ok(JD.guia.map((g) => g.id).join() === "jala,fuerte" && JD.variables[0].id === "jalon_N" && JD.variables[0].max === 5 && JT.controles[0].tipo === "desliza" && JT.controles[0].muescas.cada === 0.1 && JD.gestos[0].eje === "y" && JD.gestos[0].sentido === -1, "nace con los pasos, el control y el recorrido de su contrato, no con los de otra práctica", JD.guia.map((g) => g.se_cumple).join(" · "));
  ok(JD.sonidos.eventos["jalon-n.mueve"] === "metal · estirar", "el sonido se escoge en el contrato", Object.values(JD.sonidos.eventos).join(" / "));
  ok(!/resorte|perilla_N/i.test(JSON.stringify(JD).replaceAll("modelo-de-otra_perilla", "")), "no trae nada del resorte de muestra");
  ok(JN.niveles.alta.archivo === "../modelo-de-otra/modelo-de-otra-alta.glb" && !readdirSync(J.dir).some((f) => f.endsWith(".glb")) && !revisar(J.dir, { registro: () => {} }).mal.length, "usa el modelo de la otra pieza sin copiarlo");
  const JR = revisarPieza(raiz, "nace-del-contrato", SUYOS); ok(!JR.mal.length && JR.ejemplo.length > 5, "sus datos se entienden, y lo que falta escribir está en la lista", JR.mal.join(" | ") || JR.ejemplo.join(", "));
  // F9 · crear una pieza no toca ni el kit ni las otras
  ok(readdirSync(MOL).map((f) => readFileSync(join(MOL, f)).toString("base64")).join("|") === antes && lee(EV) === EV0, "crear una pieza no cambia ni el kit ni otra pieza");
  ok(/join\(FUENTES, "armar\.mjs"\), id\]/.test(lee(join(FUENTES, "pieza-nueva.mjs"))), "y en el repo solo se arma la nueva");
  rmSync(J.dir, { recursive: true }); rmSync(J.prueba); rmSync(J.lectura); rmSync(MOL, { recursive: true }); rmSync(join(raiz, "..", "pruebas", "probar-modelo-de-otra.mjs")); rmSync(join(tmp, "contenido", "lectura", "modelo-de-otra.json"));

  // los tres tipos, según el tablero del proyecto
  const tipos = { "pieza-simulador": { tipo: "simulador", van: 5 }, "pieza-actividad": { tipo: "actividad", van: 3 }, "pieza-sin-sonido": { sin: { Caquiztli: "Pieza de prueba: se usa donde no puede sonar" }, van: 5 } };
  for (const [id, o] of Object.entries(tipos)) generar({ id, raiz, comodidad: comodidadDeEjemplo(id, o.tipo !== "actividad"), ...(o.tipo ? { tipo: o.tipo } : {}), ...(o.sin ? { sin: o.sin } : {}) });
  const tablero = spawnSync(process.execPath, [join(FUENTES, "revisar-motores.mjs"), raiz], { encoding: "utf8" }), todos = spawnSync(process.execPath, [join(FUENTES, "revisar-piezas.mjs"), raiz, "--con-ejemplo"], { encoding: "utf8" });
  for (const [id, van] of [[ID, MOTORES.length], ...Object.entries(tipos).map(([k, o]) => [k, o.van])]) { const fila = tablero.stdout.split("\n").find((l) => l.includes(`\`${id}\``)) || ""; ok(fila.includes(`${van} de ${van}`), `revisar-motores: ${id} sale completa con ${van}`, fila); }
  ok(todos.status === 0, "revisar-piezas: las cuatro pasan", todos.stdout.trim().split("\n").at(-1));
  ok(spawnSync(process.execPath, [join(FUENTES, "revisar-piezas.mjs"), raiz], { encoding: "utf8" }).status === 1, "y sin permiso para el ejemplo, falla");
  ok(!existsSync(join(raiz, "pieza-actividad", "niveles.json")) && !/three/.test(lee(join(raiz, "pieza-actividad", "index.html")) + lee(join(raiz, "pieza-actividad", "pieza-actividad.js"))), "una actividad no baja three ni modelos");
  const du = spawnSync(process.execPath, [join(FUENTES, "revisar-duenos.mjs"), raiz], { encoding: "utf8" });
  ok(/pieza/.test(du.stdout + du.stderr) && !(du.stdout + du.stderr).includes(`${ID}/`), "revisar-duenos: la pieza no hace por su cuenta lo que le toca al kit", (du.stdout + du.stderr).split("\n").filter((l) => l.includes(`${ID}/`)).join(" | ").slice(0, 200));
  niega({ id: ID, raiz }, "un segundo intento con el mismo id se niega"); ok(lee(EV) === EV0, "y el kit sigue igual");
} catch (e) { ok(false, "la prueba llegó al final", e.stack); }
rmSync(tmp, { recursive: true, force: true });
console.log(`\n${n} revisiones\n${mal.length ? `FALLARON ${mal.length}:\n  ${mal.join("\n  ")}` : "TODO BIEN"}`);
process.exit(mal.length ? 1 : 0);
