// probar-pieza-nueva.mjs — la prueba de «npm run pieza:nueva» sin Chrome (la de Chrome es probar-molde.mjs): crea piezas en una carpeta
// temporal y revisa archivos, datos, los tres .glb, el esqueleto, los eventos, los motores de cada tipo, que cada error de datos se
// note, y que el comando se niegue cuando debe. Nada se escribe en el repo.
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { generar } from "./pieza-nueva.mjs";
import { delMolde, revisarLectura, revisarPieza } from "./revisar-piezas.mjs";
import { revisar } from "./revisar-manifiesto.mjs";
import { leerTacto } from "../../../interactivos/kit/tacto.js";
import { llenar, MOTORES, revisarDatos } from "../../../interactivos/kit/pieza/datos.js";
import { etiqueta, ACCIONES } from "../../../interactivos/kit/caquiztli-nucleo.js";

const FUENTES = dirname(fileURLToPath(import.meta.url));
let n = 0; const mal = [];
const ok = (c, que, detalle = "") => { n++; if (!c) mal.push(que); console.log(`${c ? "ok   " : "FALLA"} ${que}${detalle !== "" ? ` · ${detalle}` : ""}`); };
const niega = (o, que) => { try { generar(o); ok(false, que, "no se negó"); } catch (e) { ok(true, que, e.message.slice(0, 70)); } };
const lee = (f) => readFileSync(f, "utf8"), json = (f) => JSON.parse(lee(f));

ok(llenar("Marca {a:2} N, {b}, {c}, {d:1}", { a: 1.005 + 0.001, b: "rojo", d: -0.01 }) === "Marca 1.01 N, rojo, —, 0.0", "llenar: decimales, textos, lo que falta y nunca «-0.0»");

// ---- 1 · sin Chrome: una raíz temporal con un eventos.js mínimo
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
  ok(!existsSync(join(raiz, ID)) && lee(EV) === EV0, "al negarse no escribe nada");

  const r = generar({ id: ID, nombre: "Pieza de prueba", raiz }), dir = r.dir;
  const esperados = ["index.html", `${ID}.css`, `${ID}.js`, `${ID}.json`, "motores.json", "tacto.json", "niveles.json", `${ID}-ligera.glb`, `${ID}-alta.glb`, `${ID}-deluxe.glb`];
  ok(esperados.every((f) => existsSync(join(dir, f))) && readdirSync(dir).length === esperados.length && existsSync(r.prueba), "escribe los diez archivos de la pieza y su prueba", readdirSync(dir).join(" "));
  const textos = [...esperados.filter((f) => !f.endsWith(".glb")).map((f) => join(dir, f)), r.prueba].map(lee).join("\n");
  ok(!/__[A-Z]+__/.test(textos) && !/<!--(si|no|fin):/.test(textos) && textos.includes("Pieza de prueba"), "no queda ningún marcador sin llenar");
  const codigo = lee(join(dir, `${ID}.js`)).split("\n").filter((l) => l.trim() && !l.startsWith("//"));
  ok(codigo.length <= 16 && codigo.filter((l) => !l.startsWith("import ")).length === 1, "la pieza no trae código propio: solo nombra sus motores y sus datos", `${codigo.length} renglones`);
  const N = json(join(dir, "niveles.json"));

  // los datos se entienden, y cada error se nota
  const { EVENTOS: SUYOS } = await import(pathToFileURL(EV).href), R = revisarPieza(raiz, ID, SUYOS), D = json(join(dir, `${ID}.json`)), T = json(join(dir, "tacto.json"));
  ok(!R.mal.length && R.ejemplo.length > 5 && delMolde(raiz).join() === ID, "los datos de ejemplo pasan la revisión y se sabe qué es ejemplo", R.mal.join(" | ") || R.ejemplo.length);
  ok(Object.keys(leerTacto(T).controles).join() === D.variables[0].id, "tacto.json: el control tiene el id de su variable");
  const L = json(r.lectura), leer = (x) => revisarLectura(x, D);
  ok(existsSync(join(tmp, "contenido", "lectura", `${ID}.json`)) && Object.keys(L.vistas).join() === "al_abrir,guiame,sin_guia" && !/captura/.test(L.parametros) && R.ejemplo.includes("lectura"), "nace diciendo qué debe leerse, y mientras no se revise cuenta como ejemplo");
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

  // sonido: solo se agregan los eventos de la pieza, con etiquetas del vocabulario y el mismo fin de renglón
  const ev = lee(EV), nuevos = [...ev.matchAll(new RegExp(`"${ID}/([^"]+)": "([^"]+)"`, "g"))];
  const { EVENTOS } = await import("../../../interactivos/kit/sonidos/eventos.js");
  ok(nuevos.length >= 2 && nuevos.every((m) => { const e = etiqueta(m[2]); return !!ACCIONES[e.accion] && Object.values(EVENTOS).includes(m[2]); }), "eventos.js: los eventos de la pieza usan etiquetas que ya existen", nuevos.map((m) => `${m[1]} = ${m[2]}`).join(" · "));
  ok(ev.startsWith(EV0.slice(0, -5)) && ev.endsWith("};\r\n") && !/[^\r]\n/.test(ev), "eventos.js: lo que había sigue igual y no se mezclan fines de renglón");

  // los tres tipos, según el tablero del proyecto
  const tipos = { "pieza-simulador": { tipo: "simulador", van: 5 }, "pieza-actividad": { tipo: "actividad", van: 3 }, "pieza-sin-sonido": { sin: { Caquiztli: "Pieza de prueba: se usa donde no puede sonar" }, van: 5 } };
  for (const [id, o] of Object.entries(tipos)) generar({ id, raiz, ...(o.tipo ? { tipo: o.tipo } : {}), ...(o.sin ? { sin: o.sin } : {}) });
  const tablero = spawnSync(process.execPath, [join(FUENTES, "revisar-motores.mjs"), raiz], { encoding: "utf8" }), todos = spawnSync(process.execPath, [join(FUENTES, "revisar-piezas.mjs"), raiz, "--con-ejemplo"], { encoding: "utf8" });
  for (const [id, van] of [[ID, MOTORES.length], ...Object.entries(tipos).map(([k, o]) => [k, o.van])]) { const fila = tablero.stdout.split("\n").find((l) => l.includes(`\`${id}\``)) || ""; ok(fila.includes(`${van} de ${van}`), `revisar-motores: ${id} sale completa con ${van}`, fila); }
  ok(todos.status === 0, "revisar-piezas: las cuatro pasan", todos.stdout.trim().split("\n").at(-1));
  ok(spawnSync(process.execPath, [join(FUENTES, "revisar-piezas.mjs"), raiz], { encoding: "utf8" }).status === 1, "y sin permiso para el ejemplo, falla");
  ok(!existsSync(join(raiz, "pieza-actividad", "niveles.json")) && !/three/.test(lee(join(raiz, "pieza-actividad", "index.html")) + lee(join(raiz, "pieza-actividad", "pieza-actividad.js"))), "una actividad no baja three ni modelos");
  const du = spawnSync(process.execPath, [join(FUENTES, "revisar-duenos.mjs"), raiz], { encoding: "utf8" });
  ok(/pieza/.test(du.stdout + du.stderr) && !(du.stdout + du.stderr).includes(`${ID}/`), "revisar-duenos: la pieza no hace por su cuenta lo que le toca al kit", (du.stdout + du.stderr).split("\n").filter((l) => l.includes(`${ID}/`)).join(" | ").slice(0, 200));
  const ev2 = lee(EV); niega({ id: ID, raiz }, "un segundo intento con el mismo id se niega");
  ok(lee(EV) === ev2, "y no vuelve a tocar eventos.js");
  rmSync(dir, { recursive: true }); rmSync(r.prueba); rmSync(r.lectura);
  niega({ id: ID, raiz }, "se niega si eventos.js ya trae eventos de ese id"); ok(lee(EV) === ev2 && !existsSync(dir) && !existsSync(r.lectura), "y no deja la carpeta a medias");
} catch (e) { ok(false, "la prueba llegó al final", e.stack); }
rmSync(tmp, { recursive: true, force: true });
console.log(`\n${n} revisiones\n${mal.length ? `FALLARON ${mal.length}:\n  ${mal.join("\n  ")}` : "TODO BIEN"}`);
process.exit(mal.length ? 1 : 0);
