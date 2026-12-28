// pieza-nueva.mjs — «npm run pieza:nueva -- <id>»: el molde (docs/molde.md). Escribe una pieza que ya abre, hecha de DATOS: el código
// vive en kit/pieza.js y en un conector por motor, así que un arreglo llega a todas. La plantilla está en ../plantilla-pieza/.
//
//   npm run pieza:nueva -- --hoja comodidad.json                    escribe la hoja en blanco: llénala primero
//   npm run pieza:nueva -- <id> --comodidad <hoja llena.json> [--nombre "Nombre visible"] [--tipo instrumento|simulador|actividad] [--impresion woow|detalle|impecable]
//                               [--modelo <pieza que ya existe>] [--sin motor:"por qué no aplica"]… [--raiz <carpeta interactivos>] [--pruebas <carpeta>]
//
//   <id>         minúsculas, números y guiones (p. ej. «plano-inclinado»). Se niega si no es válido o si la carpeta ya existe.
//   --comodidad  el contrato de comodidad (docs/comodidad.md): qué se mueve y para qué, la frase con su lugar y qué hay que encontrar.
//                Sin él, o si le falta algo, la pieza no se crea y se lista lo que falta.
//                De él salen sus controles, su tacto, sus sonidos y sus pasos (molde-contrato.mjs). Lo que él no sabe queda en «Escribe…».
//   --modelo     usa el modelo de otra pieza, sin copiarlo (p. ej. dinamometro-molde): se esconde lo que el contrato no nombra. Sin él, el resorte de muestra.
//   --tipo       qué motores lleva (por omisión, instrumento: los seis). simulador: sin Maitl. actividad: Tlamatini, Caquiztli y Amatl.
//   --impresion  el nivel de la regla 13 (por omisión, impecable).
//   --sin        quita un motor. La razón es obligatoria y queda en motores.json. Se puede repetir.
//   --raiz       dónde va la pieza (por omisión plantilla/interactivos/). Con otra raíz se prueba en una carpeta temporal sin
//                tocar el repo (la raíz debe traer su copia del kit).
//   --pruebas    dónde va probar-<id>.mjs (por omisión esta carpeta; con --raiz, «pruebas» junto a la raíz).
//
// Qué escribe en <raiz>/<id>/: index.html, <id>.css (casi vacío: la interfaz es la del kit), <id>.js (solo qué motores lleva), <id>.json (los datos),
// motores.json, tacto.json si lleva Maitl, y si lleva Tlahcuilo niveles.json y tres .glb de ejemplo hechos aquí mismo, sin Blender.
// Fuera de su carpeta: probar-<id>.mjs y contenido/lectura/<id>.json, qué debe leerse y en qué vista (lo mide revisar-lectura.mjs).
// No toca el kit ni a ninguna otra pieza: los sonidos van en sus datos («sonidos.eventos») y, en el repo, solo se arma ella (F9, 28 dic).
// Antes de escribir revisa todo; si algo falla a medias, borra lo que alcanzó a escribir.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { IMPRESIONES, MOTORES, TIPOS } from "../../../interactivos/kit/pieza/datos.js";
import { completa } from "../../../interactivos/kit/contrato.js";
import { hojaEnBlanco, revisarContrato } from "../../../interactivos/kit/pieza/comodidad.js";
import { datosDelContrato, modeloDe, pendientes, tactoDe } from "./molde-contrato.mjs";
import { revisar } from "./revisar-manifiesto.mjs";
import { carpetaLectura } from "./revisar-piezas.mjs";

const FUENTES = dirname(fileURLToPath(import.meta.url));
const PLANTILLA = join(FUENTES, "..", "plantilla-pieza"), INTER = resolve(FUENTES, "..", "..", "..", "interactivos");
const ID = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;
const LADOS = { ligera: 8, alta: 24, deluxe: 48 };

// ---------------------------------------------------------------- el modelo de ejemplo (.glb escrito a mano: JSON + binario)
// medidas en metros, «y» hacia arriba; cada figura trae posiciones, normales e índices
function caja(ancho, alto, fondo, [x0, y0, z0] = [0, 0, 0]) {
  const pos = [], nor = [], idx = [], a = ancho / 2, f = fondo / 2;
  const cara = (n, u, v) => {                                           // un cuadro en el plano de normal n, con lados u y v
    const k = pos.length / 3;
    for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { pos.push(...[0, 1, 2].map((i) => (n[i] + s * u[i] + t * v[i]))); nor.push(...n); }
    idx.push(k, k + 1, k + 2, k, k + 2, k + 3);
  };
  cara([1, 0, 0], [0, 0, -1], [0, 1, 0]); cara([-1, 0, 0], [0, 0, 1], [0, 1, 0]); cara([0, 1, 0], [1, 0, 0], [0, 0, -1]);
  cara([0, -1, 0], [1, 0, 0], [0, 0, 1]); cara([0, 0, 1], [1, 0, 0], [0, 1, 0]); cara([0, 0, -1], [-1, 0, 0], [0, 1, 0]);
  for (let i = 0; i < pos.length; i += 3) { pos[i] = pos[i] * a + x0; pos[i + 1] = (pos[i + 1] + 1) * alto / 2 + y0; pos[i + 2] = pos[i + 2] * f + z0; }
  return { pos, nor, idx };
}
function cilindro(radio, alto, lados) {
  const pos = [], nor = [], idx = [], ang = (i) => (i / lados) * Math.PI * 2;
  for (let i = 0; i < lados; i++) {                                     // el costado: normales suaves
    const c = Math.cos(ang(i)), s = Math.sin(ang(i)), j = (i + 1) % lados;
    pos.push(radio * c, 0, radio * s, radio * c, alto, radio * s); nor.push(c, 0, s, c, 0, s);
    idx.push(2 * i, 2 * i + 1, 2 * j + 1, 2 * i, 2 * j + 1, 2 * j);
  }
  for (const [y, ny] of [[alto, 1], [0, -1]]) {                         // las tapas: planas, con su centro
    const k = pos.length / 3; pos.push(0, y, 0); nor.push(0, ny, 0);
    for (let i = 0; i < lados; i++) { pos.push(radio * Math.cos(ang(i)), y, radio * Math.sin(ang(i))); nor.push(0, ny, 0); }
    for (let i = 0; i < lados; i++) { const p = k + 1 + i, q = k + 1 + (i + 1) % lados; idx.push(...(ny > 0 ? [k, q, p] : [k, p, q])); }
  }
  return { pos, nor, idx };
}
/** El .glb de un nivel: raíz «<id>» con dos hijos, «<id>_base» y «<id>_perilla» (los nodos del esqueleto de niveles.json). */
export function hacerGlb(id, lados) {
  const ALTO_BASE = 0.02, RADIO = 0.024, ALTO = 0.018;
  // materiales: Tlahcuilo los pinta con los extras cv_* del modelo (kit/npr.js); cada uno con su nombre
  const material = (nombre, hex) => ({ name: `${id}_${nombre}`, extras: { cv_tipo: "toon", cv_hex: hex },
    pbrMetallicRoughness: { baseColorFactor: [...[0, 2, 4].map((i) => +(parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(4)), 1], metallicFactor: 0, roughnessFactor: 0.8 } });
  const materials = [material("cuerpo", "4A4D55"), material("perilla", "B8A46A"), material("marca", "2B2D33")];
  const partes = [], vistas = [], accesores = [];
  let largo = 0;
  const vista = (datos, target) => {                                    // cada bloque empieza en múltiplo de 4
    const b = Buffer.from(datos.buffer, datos.byteOffset, datos.byteLength), relleno = (4 - (b.length % 4)) % 4;
    vistas.push({ buffer: 0, byteOffset: largo, byteLength: b.length, target }); partes.push(b, Buffer.alloc(relleno)); largo += b.length + relleno;
    return vistas.length - 1;
  };
  const primitiva = (g, mat) => {
    const p = new Float32Array(g.pos), min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < p.length; i++) { min[i % 3] = Math.min(min[i % 3], p[i]); max[i % 3] = Math.max(max[i % 3], p[i]); }
    const n = accesores.length;
    accesores.push({ bufferView: vista(p, 34962), componentType: 5126, count: p.length / 3, type: "VEC3", min, max },
      { bufferView: vista(new Float32Array(g.nor), 34962), componentType: 5126, count: g.nor.length / 3, type: "VEC3" },
      { bufferView: vista(new Uint16Array(g.idx), 34963), componentType: 5123, count: g.idx.length, type: "SCALAR" });
    return { attributes: { POSITION: n, NORMAL: n + 1 }, indices: n + 2, material: mat, mode: 4 };
  };
  const json = {
    asset: { version: "2.0", generator: "Amoxtli · pieza-nueva.mjs" }, scene: 0, scenes: [{ nodes: [0] }],
    nodes: [{ name: id, children: [1, 2] }, { name: `${id}_base`, mesh: 0 }, { name: `${id}_perilla`, mesh: 1, translation: [0, ALTO_BASE, 0] }],
    // ni la escena ni las mallas llevan nombre: GLTFLoader no repite nombres y le pondría «_1» al nodo del esqueleto
    meshes: [
      { primitives: [primitiva(caja(0.14, ALTO_BASE, 0.09), 0)] },
      // la perilla lleva una marca encima: sin ella no se vería girar
      { primitives: [primitiva(cilindro(RADIO, ALTO, lados), 1), primitiva(caja(RADIO * 0.8, 0.0015, 0.004, [RADIO * 0.5, ALTO, 0]), 2)] },
    ],
    materials, accessors: accesores, bufferViews: vistas, buffers: [{ byteLength: 0 }],
  };
  json.buffers[0].byteLength = largo;
  let texto = Buffer.from(JSON.stringify(json), "utf8");
  texto = Buffer.concat([texto, Buffer.alloc((4 - (texto.length % 4)) % 4, 0x20)]);
  const bin = Buffer.concat(partes), cab = Buffer.alloc(12), cj = Buffer.alloc(8), cb = Buffer.alloc(8);
  cab.writeUInt32LE(0x46546c67, 0); cab.writeUInt32LE(2, 4); cab.writeUInt32LE(12 + 8 + texto.length + 8 + bin.length, 8);
  cj.writeUInt32LE(texto.length, 0); cj.writeUInt32LE(0x4e4f534a, 4); cb.writeUInt32LE(bin.length, 0); cb.writeUInt32LE(0x004e4942, 4);
  return Buffer.concat([cab, cj, texto, cb, bin]);
}

// ---------------------------------------------------------------- generar
const posix = (r) => r.replace(/\\/g, "/");
const nombreDe = (id) => { const t = id.replace(/-/g, " "); return t[0].toUpperCase() + t.slice(1); };

/** los motores que lleva y la razón de cada uno que no; se niega si se quita uno sin decir por qué */
export function elegirMotores(tipo, sin = {}) {
  const T = TIPOS[tipo]; if (!T) throw new Error(`el tipo «${tipo}» no existe: ${Object.keys(TIPOS).join(", ")}`);
  const razones = { ...T.razones };
  for (const [k, r] of Object.entries(sin)) {
    const m = MOTORES.find((x) => x.toLowerCase() === k.toLowerCase()); if (!m) throw new Error(`«${k}» no es un motor: ${MOTORES.join(", ")}`);
    if (String(r || "").trim().length < 20) throw new Error(`para quitar ${m} di por qué no aplica (20 letras o más): --sin ${m.toLowerCase()}:"…"`);
    razones[m] = String(r).trim();
  }
  const lleva = MOTORES.filter((m) => !razones[m]);
  if (lleva.includes("Maitl") && !lleva.includes("Tlahcuilo")) throw new Error("Maitl necesita a Tlahcuilo: la mano toma algo dibujado. Quita los dos o deja los dos");
  return { lleva, razones };
}
/** el .js de la pieza: solo nombra sus motores y sus datos */
function entrada(id, lleva) {
  const mano = lleva.includes("Tlahcuilo") && lleva.includes("Maitl");
  const ARG = { Tlahcuilo: "niveles", Maitl: "tacto", Ollin: "{ modulos: [mecanica], calibracion }" }, json = (n, f) => `import ${n} from "${f}" with { type: "json" };`;
  return [`// ${id} · hecha con el molde (docs/molde.md): esta pieza son datos (${id}.json); el código vive en kit/pieza.js. Si algo no cabe en datos,`,
    "// va en propio.js, un conector más: export default (P) => ({ nombre: \"propio\", … }), y se agrega al final de «motores».",
    `import { crearPieza } from "../kit/pieza.js";`, ...lleva.map((m) => `import { con${m} } from "../kit/pieza/${m.toLowerCase()}.js";`),
    ...(mano ? [`import { conOficio } from "../kit/pieza/oficio.js";`] : []), `import { conInterfaz } from "../kit/pieza/interfaz.js";`,
    ...(lleva.includes("Ollin") ? [`import { mecanica } from "../kit/ollin/mecanica.js";`, json("calibracion", "../kit/ollin/datos/calibracion-mecanica.json")] : []),
    json("datos", `./${id}.json`), json("comodidad", "./comodidad.json"), ...(lleva.includes("Tlahcuilo") ? [json("niveles", "./niveles.json")] : []), ...(lleva.includes("Maitl") ? [json("tacto", "./tacto.json")] : []),
    "", `crearPieza({ id: "${id}", datos, comodidad, motores: [${[...lleva.map((m) => `con${m}(${ARG[m] || ""})`), ...(mano ? ["conOficio(comodidad)"] : []), "conInterfaz()"].join(", ")}] });`, ""].join("\n");
}
const DUENO = { Tlahcuilo: ["cuerpo"], Maitl: ["gestos"], Caquiztli: ["sonidos"], Tlamatini: ["guia", "guia_lista", "tlamatini"], Amatl: ["coleccion"] };      // qué claves de los datos son de cada motor
function datosDe(texto, lleva, comodidad) {
  const d = typeof texto === "string" ? JSON.parse(texto) : structuredClone(texto);
  for (const g of d.guia || []) if (comodidad.pasos.some((p) => p.id === g.id)) { delete g.titulo; delete g.texto; }      // sus palabras viven en comodidad.json, una sola vez
  for (const [m, claves] of Object.entries(DUENO)) if (!lleva.includes(m)) for (const k of claves) delete d[k];
  if (!lleva.includes("Amatl")) d.acciones = d.acciones.filter((a) => !a.anota);
  if (!lleva.includes("Maitl") && d.sonidos) { d.sonidos.tope = {}; if (!lleva.includes("Amatl")) d.sonidos.accion = {}; }
  if (!lleva.includes("Tlamatini")) d.recorrido = d.recorrido.filter((x) => !x.predice);
  if (d.sonidos?.accion && !lleva.includes("Amatl")) delete d.sonidos.accion.anotar;
  d.ejemplo = d.ejemplo.filter((k) => k in d);
  return JSON.stringify(d, null, 2) + "\n";
}
/** los trozos de la página que son de un motor: <!--si:Motor--> … <!--fin:Motor--> y <!--no:Motor--> … <!--fin:Motor--> */
const recortar = (html, lleva) => html.replace(/<!--(si|no):(\w+)-->\n([^]*?)<!--fin:\2-->\n/g, (_, q, m, x) => (lleva.includes(m) === (q === "si") ? x : ""));

/** qué debe leerse al nacer: como abre (con su misterio), con Guíame y sin nada encima. Los textos se miden solos; las marcas del modelo se declaran @param {string[]} lleva */
function lecturaDe(lleva) {
  const vistas = /** @type {Record<string, any>} */ ({ al_abrir: {} });
  if (lleva.includes("Tlamatini")) { vistas.primer_paso = { toca: ".om-decide.principal" }; vistas.menu = { toca: ".om-esquina" }; }
  return { ...(lleva.includes("Tlahcuilo") ? { ejemplo: "Si tu modelo trae números, rayas o letreros, decláralos en «debe» de su vista (LEER.md). Luego borra este renglón." } : {}),
    parametros: "lectura=1", listo: "window.__pieza?.abierta === true", vistas };
}

/** el contrato de la pieza de ejemplo (el resorte), para las pruebas del molde @param {string} id @param {boolean} [conMesa] */
export function comodidadDeEjemplo(id, conMesa = true) {
  const C = JSON.parse(readFileSync(join(PLANTILLA, "comodidad.json"), "utf8").replaceAll("__ID__", id).replaceAll("__CONTROL__", conMesa ? "perilla_N" : "lado")); if (conMesa) return C;
  // sin mesa, el ejemplo es un cuadrado que crece (datos/sin-mesa.json)
  C.controles.lado.oficio = { hace: "Agranda el cuadrado", mueve: "el lado del cuadrado", para: "ver cuántos cuadritos caben", cuando: "en los dos pasos" };
  Object.assign(C.pasos[0], { id: "crece", accion: "Haz más grande el cuadrado", donde: "Con la perilla, al centro.", para: "Al crecer el lado caben más cuadritos." });
  Object.assign(C.pasos[1], { id: "doble", accion: "Lleva el lado hasta 4", donde: "Con la misma, al centro.", para: "Cuenta los cuadritos: el lado creció 4 veces y ellos más." });
  C.encontrar.no_aplica = "Es un cuadrado de muestra: lo que se descubre es cuántas veces crece, no un lugar."; return C;
}

/**
 * Escribe la pieza. Lanza un Error (sin haber escrito nada) si el id no sirve, si algo ya existe o si la raíz no trae el kit.
 * @param {{ id: string, comodidad?: any, nombre?: string, tipo?: string, impresion?: string, modelo?: string, sin?: Record<string, string>, raiz?: string, pruebas?: string }} o
 * @returns {{ dir: string, prueba: string, lectura: string, archivos: string[], lleva: string[], pendientes: string[] }}
 */
export function generar({ id, comodidad, nombre, tipo = "instrumento", impresion = "impecable", modelo, sin = {}, raiz, pruebas }) {
  if (typeof id !== "string" || !ID.test(id) || id.length > 40 || id === "kit") throw new Error(`el id «${id}» no sirve: minúsculas, números y guiones, empezando con letra (p. ej. «plano-inclinado»)`);
  const sinNombre = !(nombre ?? comodidad?.nombre); nombre = (nombre ?? comodidad?.nombre ?? nombreDe(id)).trim();
  if (!nombre || /[<>&"\\\n]/.test(nombre) || nombre.length > 60) throw new Error(`el nombre «${nombre}» no sirve: hasta 60 letras, sin < > & " ni \\`);
  if (!IMPRESIONES.includes(impresion)) throw new Error(`la impresión «${impresion}» no existe: ${IMPRESIONES.join(", ")}`);
  const { lleva, razones } = elegirMotores(tipo, sin);
  const propia = !raiz;
  raiz = resolve(raiz || INTER);
  pruebas = resolve(pruebas || (propia ? FUENTES : join(raiz, "..", "pruebas")));
  const dir = join(raiz, id), prueba = join(pruebas, `probar-${id}.mjs`), lectura = join(carpetaLectura(raiz), `${id}.json`);
  if (existsSync(dir)) throw new Error(`ya existe ${dir}: elige otro id o borra esa carpeta`);
  for (const f of [prueba, lectura]) if (existsSync(f)) throw new Error(`ya existe ${f}`);
  if (!existsSync(join(raiz, "kit"))) throw new Error(`no encuentro ${join(raiz, "kit")}: la raíz debe traer el kit (copia plantilla/interactivos/kit)`);

  if (!comodidad) throw new Error("falta el contrato de comodidad: --comodidad <archivo.json>. La hoja en blanco sale con: npm run pieza:nueva -- --hoja comodidad.json (docs/comodidad.md)");
  comodidad = completa(comodidad); const huecos = revisarContrato(comodidad);      // la cámara y el nombre de cada control salen solos
  if (huecos.length) throw new Error(`al contrato de comodidad le falta (${huecos.length}); la pieza no se creó:\n` + huecos.map((x) => `  regla ${x.regla} · ${x.dice}`).join("\n"));

  // la pieza de prueba del molde es el resorte (o el cuadrado, sin mesa); cualquier otra nace de su contrato
  const RES = lleva.includes("Ollin") ? "perilla_N" : "lado", muestra = Object.keys(comodidad.controles).join() === RES && comodidad.pasos.every((p) => ["tensar", "tope", "crece", "doble"].includes(p.id)), k1 = Object.keys(comodidad.controles)[0], c1 = comodidad.controles[k1];
  let M = null;
  if (modelo && lleva.includes("Tlahcuilo")) { const f = join(raiz, modelo, "niveles.json"); if (!existsSync(f)) throw new Error(`--modelo: no encuentro ${f}`); M = modeloDe(modelo, JSON.parse(readFileSync(f, "utf8")), comodidad); }
  else if (!muestra && lleva.includes("Tlahcuilo")) { const N = { esqueleto: { nodos: [{ n: id, p: null }, { n: `${id}_base`, p: id }, { n: `${id}_perilla`, p: id }], de: "" }, niveles: {} }; try { modeloDe("muestra", N, comodidad); } catch (e) { throw new Error(`${e.message}. Si las partes son de una pieza que ya existe, di cuál: --modelo <pieza>`, { cause: e }); } }
  const control = muestra ? (RES === "perilla_N" ? { MIN: "0", MAX: "4" } : { MIN: "1", MAX: "4" }) : { MIN: String(c1.recorrido?.min ?? 0), MAX: String(c1.recorrido?.max ?? 1) };
  const marcas = { ID: id, NOMBRE: nombre, TIPO: tipo, IMPRESION: impresion, CONTROL_NOMBRE: c1.nombre, CONTROL: k1, ...control };
  const poner = (t) => Object.entries(marcas).reduce((s, [k, v]) => s.split(`__${k}__`).join(v), t);
  // en una copia recién bajada, git deja la plantilla con \r\n: sin esto no se recortaban los bloques de los motores que no van
  const plantilla = (n) => poner(readFileSync(join(PLANTILLA, n), "utf8").replace(/\r\n/g, "\n"));
  const archivos = [];
  const escribir = (ruta, datos) => { mkdirSync(dirname(ruta), { recursive: true }); writeFileSync(ruta, datos); archivos.push(ruta); };
  try {
    escribir(join(dir, "index.html"), recortar(plantilla("index.html"), lleva));
    escribir(join(dir, `${id}.css`), plantilla("pieza.css"));
    escribir(join(dir, `${id}.js`), entrada(id, lleva));
    escribir(join(dir, `${id}.json`), datosDe(muestra ? plantilla(lleva.includes("Ollin") ? "datos/con-mesa.json" : "datos/sin-mesa.json") : datosDelContrato(comodidad, { id, nombre, tipo, impresion, oculta: M?.oculta }), lleva, comodidad));
    escribir(join(dir, "comodidad.json"), JSON.stringify(comodidad, null, 2) + "\n");
    escribir(join(dir, "motores.json"), JSON.stringify({ no_aplica: razones }, null, 2) + "\n");
    if (lleva.includes("Maitl")) escribir(join(dir, "tacto.json"), muestra ? plantilla("tacto.json") : JSON.stringify(tactoDe(comodidad, id, nombre), null, 2) + "\n");
    if (M) { escribir(join(dir, "niveles.json"), JSON.stringify(M.niveles, null, 2) + "\n"); const r = revisar(dir, { registro: () => {} }); if (r.mal.length) throw new Error(`el modelo de «${modelo}» no pasa revisar-manifiesto: ${r.mal.join("; ")}`); }
    else if (lleva.includes("Tlahcuilo")) {
      escribir(join(dir, "niveles.json"), plantilla("niveles.json"));
      for (const [nivel, lados] of Object.entries(LADOS)) escribir(join(dir, `${id}-${nivel}.glb`), hacerGlb(id, lados));
      const r = revisar(dir, { escribir: true, registro: () => {} });            // el esqueleto sale del .glb, y se revisa que los tres niveles lo compartan
      if (r.mal.length) throw new Error("el modelo de ejemplo no pasa revisar-manifiesto: " + r.mal.join("; "));
    }
    const molde = pruebas === FUENTES ? "./molde-pruebas.mjs" : pathToFileURL(join(FUENTES, "molde-pruebas.mjs")).href;
    escribir(prueba, plantilla("probar-pieza.mjs").split("__MOLDE__").join(molde).split("__INTER__").join(posix(relative(pruebas, raiz))));
    escribir(lectura, JSON.stringify(lecturaDe(lleva), null, 2) + "\n");
  } catch (err) {
    rmSync(dir, { recursive: true, force: true }); for (const f of [prueba, lectura]) rmSync(f, { force: true });      // nada a medias
    throw err;
  }
  return { dir, prueba, lectura, archivos, lleva, pendientes: [...(sinNombre ? [`el nombre: nació como «${nombre}», sacado del id, sin acentos ni signos. Así sale en la portada y en el cuaderno. Lo mejor es crearla con --nombre "…" o con «nombre» en el contrato; si ya la trabajaste, cámbialo en ${id}.json y en su index.html`] : []), ...(muestra ? [] : pendientes(comodidad))] };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), op = /** @type {any} */ ({ sin: {} });
  const h = args.indexOf("--hoja");
  if (h >= 0) { const f = resolve(args[h + 1] || "comodidad.json"); if (existsSync(f)) { console.error(`pieza:nueva: ya existe ${f}`); process.exit(1); } writeFileSync(f, JSON.stringify(hojaEnBlanco(), null, 2) + "\n"); console.log(`Hoja en blanco: ${f}\nLlénala y luego: npm run pieza:nueva -- <id> --comodidad <esa hoja>`); process.exit(0); }
  for (let i; (i = args.indexOf("--sin")) >= 0;) { const x = String(args[i + 1] || ""), k = x.indexOf(":"); op.sin[k < 0 ? x : x.slice(0, k)] = k < 0 ? "" : x.slice(k + 1); args.splice(i, 2); }
  for (const k of ["comodidad", "nombre", "tipo", "impresion", "modelo", "raiz", "pruebas"]) { const i = args.indexOf("--" + k); if (i >= 0) { op[k] = args[i + 1]; args.splice(i, 2); } }
  if (args.length !== 1 || args[0].startsWith("--")) { console.error('uso: npm run pieza:nueva -- <id> --comodidad <hoja.json> [--nombre "Nombre visible"] [--tipo instrumento|simulador|actividad] [--impresion woow|detalle|impecable] [--modelo <pieza>] [--sin motor:"razón"] [--raiz <carpeta>] [--pruebas <carpeta>]'); process.exit(2); }
  try {
    if (op.comodidad) { try { op.comodidad = JSON.parse(readFileSync(resolve(op.comodidad), "utf8")); } catch (e) { throw new Error(`no pude leer ${op.comodidad}: ${e instanceof Error ? e.message : e}`, { cause: e }); } }
    const r = generar({ id: args[0], ...op }), id = args[0], rel = (f) => posix(relative(process.cwd(), f)) || ".";
    console.log(`Pieza «${id}» creada en ${rel(r.dir)} (${r.archivos.length} archivos). Motores: ${r.lleva.join(", ")}.`);
    if (!op.raiz) { console.log("Armando…"); const a = spawnSync(process.execPath, [join(FUENTES, "armar.mjs"), id], { encoding: "utf8" }); if (a.status) console.error(a.stderr || `npm run armar -- ${id} falló: córrelo a mano`); }
    if (r.pendientes.length) console.log(`\nFalta a mano:\n${r.pendientes.map((x) => `  ${x}`).join("\n")}`);
    console.log(`
Pasos siguientes:
  1. Ábrela: sirve la carpeta plantilla/ y entra a interactivos/${id}/.
  2. En ${id}.json escribe lo que dice «Escribe…» y revisa lo demás. Al dejar lista una parte, quita su nombre de la lista «ejemplo».
     Al cambiar un .glb: node plantilla/modelos/kit-instrumentos/fuentes/revisar-manifiesto.mjs --escribir ${id}
  3. npm run revisar:piezas dice qué falta, sin abrir Chrome. Mientras quede ejemplo, falla.
  4. npm run armar -- ${id}, y su prueba con el semáforo (abre Chrome), desde plantilla/modelos/kit-instrumentos/fuentes:
       CARRIL=<tu carril> node turno.mjs "probar-${id}" "node ${posix(relative(FUENTES, r.prueba))}"
     GitHub la corre sola: no hay que anotarla.
  5. ¿Se lee? Si el modelo trae números, rayas o letreros, decláralos en contenido/lectura/${id}.json (cómo: LEER.md, ahí mismo). Con turno:
       node revisar-lectura.mjs ${id}
  6. ¿Se usa a la primera? npm run revisar:comodidad -- ${id} (abre Chrome: con el semáforo).
  7. Agrégala a docs/medidas-pendientes.md y a «Estado» de docs/metodo-piezas.md.`);
  } catch (err) { console.error("pieza:nueva: " + (err instanceof Error ? err.message : err)); process.exit(1); }
}
