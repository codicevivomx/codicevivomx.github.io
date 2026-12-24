// pieza-nueva.mjs — «npm run pieza:nueva -- <id>»: escribe una PIEZA MÍNIMA que ya abre conectada a los seis motores del kit
// (Tlahcuilo, Maitl, Ollin, Caquiztli, Tlamatini y Amatl), con interfaz por variables, tres niveles de dibujo, Guíame de
// dos pasos, cuaderno y su prueba. Sigue docs/receta-conectar-pieza.md; la plantilla está en ../plantilla-pieza/.
//
//   npm run pieza:nueva -- <id> [--nombre "Nombre visible"] [--raiz <carpeta interactivos>] [--pruebas <carpeta>]
//
//   <id>       minúsculas, números y guiones (p. ej. «plano-inclinado»). Se niega si no es válido o si la carpeta ya existe.
//   --raiz     dónde va la pieza (por omisión plantilla/interactivos/). Con otra raíz se edita el kit/sonidos/eventos.js de
//              ESA raíz: así se prueba en una carpeta temporal sin tocar el repo (la raíz debe traer su copia del kit).
//   --pruebas  dónde va probar-<id>.mjs (por omisión esta carpeta; con --raiz, «pruebas» junto a la raíz).
//
// Qué escribe en <raiz>/<id>/: index.html, <id>.css, <id>.js, <id>.json (guía, misterio, predicción y colección), tacto.json,
// niveles.json (con el esqueleto sacado del .glb por revisar-manifiesto.mjs) y tres .glb de ejemplo (ligera, alta, deluxe:
// una base y una perilla de 8, 24 y 48 lados), hechos aquí mismo, sin Blender. Además agrega los eventos de sonido de la
// pieza a kit/sonidos/eventos.js: es lo ÚNICO que toca del kit.
// Antes de escribir revisa todo; si algo falla a medias, borra lo que alcanzó a escribir.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { revisar } from "./revisar-manifiesto.mjs";

const FUENTES = dirname(fileURLToPath(import.meta.url));
const PLANTILLA = join(FUENTES, "..", "plantilla-pieza"), INTER = resolve(FUENTES, "..", "..", "..", "interactivos");
const ID = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;
const LADOS = { ligera: 8, alta: 24, deluxe: 48 };
// los eventos de la pieza de ejemplo, con etiquetas que ya existen en el vocabulario (así pasa «npm run revisar:sonido»)
const EVENTOS = { "perilla.gira": "metal · girar", "perilla.tope": "metal · golpe" };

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
    asset: { version: "2.0", generator: "Códice Vivo · pieza-nueva.mjs" }, scene: 0, scenes: [{ nodes: [0] }],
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

/**
 * Escribe la pieza. Lanza un Error (sin haber escrito nada) si el id no sirve, si algo ya existe o si la raíz no trae el kit.
 * @param {{ id: string, nombre?: string, raiz?: string, pruebas?: string }} o
 * @returns {{ dir: string, prueba: string, eventos: string, archivos: string[] }}
 */
export function generar({ id, nombre, raiz, pruebas }) {
  if (typeof id !== "string" || !ID.test(id) || id.length > 40 || id === "kit") throw new Error(`el id «${id}» no sirve: minúsculas, números y guiones, empezando con letra (p. ej. «plano-inclinado»)`);
  nombre = (nombre ?? nombreDe(id)).trim();
  if (!nombre || /[<>&"\\\n]/.test(nombre) || nombre.length > 60) throw new Error(`el nombre «${nombre}» no sirve: hasta 60 letras, sin < > & " ni \\`);
  const propia = !raiz;
  raiz = resolve(raiz || INTER);
  pruebas = resolve(pruebas || (propia ? FUENTES : join(raiz, "..", "pruebas")));
  const dir = join(raiz, id), prueba = join(pruebas, `probar-${id}.mjs`), eventos = join(raiz, "kit", "sonidos", "eventos.js");
  if (existsSync(dir)) throw new Error(`ya existe ${dir}: elige otro id o borra esa carpeta`);
  if (existsSync(prueba)) throw new Error(`ya existe ${prueba}`);
  if (!existsSync(eventos)) throw new Error(`no encuentro ${eventos}: la raíz debe traer el kit (copia plantilla/interactivos/kit)`);
  const ev = readFileSync(eventos, "utf8"), fin = ev.lastIndexOf("};");
  if (!/export const EVENTOS\s*=\s*\{/.test(ev) || fin < 0) throw new Error(`${eventos} no tiene la forma esperada (export const EVENTOS = { … };)`);
  if (ev.includes(`"${id}/`)) throw new Error(`${eventos} ya trae eventos de «${id}»`);

  const poner = (t) => t.split("__ID__").join(id).split("__NOMBRE__").join(nombre);
  const plantilla = (n) => poner(readFileSync(join(PLANTILLA, n), "utf8"));
  const archivos = [];
  const escribir = (ruta, datos) => { mkdirSync(dirname(ruta), { recursive: true }); writeFileSync(ruta, datos); archivos.push(ruta); };
  try {
    for (const [de, a] of [["index.html", "index.html"], ["pieza.css", `${id}.css`], ["pieza.js", `${id}.js`], ["pieza.json", `${id}.json`], ["tacto.json", "tacto.json"], ["niveles.json", "niveles.json"]]) escribir(join(dir, a), plantilla(de));
    for (const [nivel, lados] of Object.entries(LADOS)) escribir(join(dir, `${id}-${nivel}.glb`), hacerGlb(id, lados));
    // el esqueleto sale del .glb, como en cualquier pieza (y de paso se revisa que los tres niveles lo compartan)
    const r = revisar(dir, { escribir: true, registro: () => {} });
    if (r.mal.length) throw new Error("el modelo de ejemplo no pasa revisar-manifiesto: " + r.mal.join("; "));
    const relProbador = pruebas === FUENTES ? "./probador.mjs" : pathToFileURL(join(FUENTES, "probador.mjs")).href;
    escribir(prueba, plantilla("probar-pieza.mjs").split("__PROBADOR__").join(relProbador).split("__INTER__").join(posix(relative(pruebas, raiz))));
    // lo único que se toca del kit: los eventos de sonido de la pieza, al final de la lista y con el mismo fin de renglón
    const nl = ev.includes("\r\n") ? "\r\n" : "\n";
    writeFileSync(eventos, ev.slice(0, fin) + `  // ${id} (pieza nueva: «npm run pieza:nueva»)${nl}` + Object.entries(EVENTOS).map(([k, v]) => `  "${id}/${k}": "${v}",${nl}`).join("") + ev.slice(fin));
  } catch (err) {
    rmSync(dir, { recursive: true, force: true }); rmSync(prueba, { force: true });      // nada a medias (eventos.js es lo último que se escribe)
    throw err;
  }
  return { dir, prueba, eventos, archivos };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), op = {};
  for (const k of ["nombre", "raiz", "pruebas"]) { const i = args.indexOf("--" + k); if (i >= 0) { op[k] = args[i + 1]; args.splice(i, 2); } }
  if (args.length !== 1 || args[0].startsWith("--")) { console.error('uso: npm run pieza:nueva -- <id> [--nombre "Nombre visible"] [--raiz <carpeta interactivos>] [--pruebas <carpeta>]'); process.exit(2); }
  try {
    const r = generar({ id: args[0], ...op }), id = args[0], rel = (f) => posix(relative(process.cwd(), f)) || ".";
    console.log(`Pieza «${id}» creada en ${rel(r.dir)} (${r.archivos.length} archivos) y sus eventos de sonido en ${rel(r.eventos)}.\n\nPasos siguientes:
  1. Ábrela: sirve la carpeta plantilla/ y entra a interactivos/${id}/ (carga su código fuente directo, sin armado).
  2. npm run armar: eventos.js es del kit, así que las piezas ya armadas que traen sonido quedaron viejas (armar:revisar falla).
  3. Corre su prueba con el semáforo (abre Chrome), desde plantilla/modelos/kit-instrumentos/fuentes:
       CARRIL=<tu carril> node turno.mjs "probar-${id}" "node ${posix(relative(FUENTES, r.prueba))}"
     y revisa: npm run revisar:manifiesto · npm run revisar:sonido · npm run revisar:motores · npm run revisar:duenos
  4. Cambia el ejemplo por tu pieza: la pregunta, la mesa de Ollin, los controles de tacto.json y los modelos reales
     (al cambiar un .glb: node plantilla/modelos/kit-instrumentos/fuentes/revisar-manifiesto.mjs --escribir ${id}).
  5. Agrégala a docs/medidas-pendientes.md (página, nivel, qué medir y tope) y a «Estado» de docs/metodo-piezas.md.
  6. Antes de publicarla: portada con imagen de Blender y «Empezar» (el 3D solo al tocar) y el bloque de armado (npm run armar).`);
  } catch (err) { console.error("pieza:nueva: " + (err instanceof Error ? err.message : err)); process.exit(1); }
}
