// comodidad/frases.mjs — reglas 1, 2 y 5: cada frase dice dónde, se lee en 5 segundos y solo nombra lo que se ve en su cuadro. Sin Chrome.
// Lo llama revisar:comodidad con el comodidad.json de cada pieza (CONTRATO.md); revisar-frases.mjs lo corre suelto. Las reglas del texto son de kit/frases.js.
// Lo que se ve se mide con el modelo de verdad y las cámaras de la práctica: rayos desde el ojo a cada parte, a 360, 433 y 1920.
// No sabe de la mano, la laminilla en el aire ni lo que dibuja la interfaz encima: eso lo mide revisar-tapado.js (F) en la página.
import { readFileSync } from "node:fs";
import * as nodo from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { leePaso, LIMITES, palabras, revisaOficio, revisaPaso } from "../../../../interactivos/kit/frases.js";

const VENDOR = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "..", "interactivos", "microscopio-demo", "vendor");
export const PANTALLAS = [[360, 740], [433, 872], [1920, 1080]];
/** parte: cuánto de la pieza se ve · px: su lado más corto · lado: qué tan separadas están dos partes para decir «a la derecha de», en partes del lado corto de la pantalla */
const MINIMO = { parte: 0.3, px: 10, lado: 0.03 };

let listo = /** @type {any} */ (null);
async function tres() {
  if (listo) return listo;
  const T = pathToFileURL(join(VENDOR, "three.module.min.js")).href, puente = `export async function resolve(s, c, n) { return s === "three" ? { url: ${JSON.stringify(T)}, shortCircuit: true } : n(s, c); }`;
  nodo.register("data:text/javascript," + encodeURIComponent(puente)); /** @type {any} */ (globalThis).self ??= globalThis;
  const de = (/** @type {string} */ f) => import(pathToFileURL(join(VENDOR, f)).href), THREE = await de("three.module.min.js"), { GLTFLoader } = await de("addons/loaders/GLTFLoader.js"), { MeshoptDecoder } = await de("addons/libs/meshopt_decoder.module.js");
  await MeshoptDecoder.ready; return (listo = { THREE, GLTFLoader, MeshoptDecoder });
}
/** el .glb sin sus imágenes: aquí no hay con qué abrirlas y no hacen falta @param {Buffer} b */
function sinPintura(b) {
  const n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n).toString()), resto = b.subarray(20 + n), h = Buffer.from(b.subarray(0, 20));
  j.materials = (j.materials || []).map((/** @type {any} */ m) => ({ name: m.name })); delete j.textures; delete j.images;
  let s = Buffer.from(JSON.stringify(j)); s = Buffer.concat([s, Buffer.alloc((4 - (s.length % 4)) % 4, 32)]); h.writeUInt32LE(20 + s.length + resto.length, 8); h.writeUInt32LE(s.length, 12); return Buffer.concat([h, s, resto]);
}
/** las cámaras de la práctica, leídas de su código para no copiarlas aquí.
 *  shortcut: lee «CUADROS», «espejo» y «cuadros: {…}» de ojos.js; cuando el contrato traiga los cuadros como datos, se leen de ahí @param {string} archivo */
function leeCuadros(archivo) {
  const s = readFileSync(archivo, "utf8"), C = s.match(/export const CUADROS = (\{[\s\S]*?\n\});/)?.[1], e = s.match(/const espejo = ([\s\S]*?\}\));/)?.[1], q = s.match(/cuadros: (\{ \.\.\.CUADROS[\s\S]*?\}), dePie:/)?.[1];
  if (!C || !e || !q) throw new Error(`no encontré las cámaras en ${archivo}`);
  return (/** @type {string} */ id, /** @type {number} */ innerWidth, /** @type {boolean} */ zurdo) => { const c = new Function("innerWidth", "zurdo", "X", `const CUADROS = ${C}; const espejo = ${e}; return (${q});`)(innerWidth, () => zurdo, {})[id]; return typeof c === "function" ? c() : c; };
}

/** mide partes del modelo desde los ojos de cada cuadro @param {string} dir @param {any} vista */
export async function crearVista(dir, vista) {
  const { THREE, GLTFLoader, MeshoptDecoder } = await tres(), b = sinPintura(readFileSync(join(dir, vista.modelo))), L = new GLTFLoader(); L.setMeshoptDecoder(MeshoptDecoder);
  const E = (await new Promise((si, no) => L.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), "", si, no))).scene, N = /** @type {Record<string, any>} */ ({}), M = /** @type {any[]} */ ([]), cuadro = leeCuadros(join(dir, vista.cuadros_de));
  E.traverse((/** @type {any} */ o) => { N[o.name] = o; o.userData = { q: o.quaternion.clone(), y: o.position.y }; if (o.isMesh) { o.material.side = THREE.DoubleSide; M.push(o); } });
  for (const n of vista.escondidos || []) N[n].visible = false;
  const bajo = (/** @type {any} */ o, /** @type {any} */ r) => { for (; o; o = o.parent) if (o === r) return true; return false; }, sale = (/** @type {any} */ o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; }, rayo = new THREE.Raycaster(), v = new THREE.Vector3(), giro = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), hecho = new Map();
  function acomoda(/** @type {string} */ id) {
    for (const p of Object.values(vista.posiciones)) for (const n in p) { N[n].quaternion.copy(N[n].userData.q); N[n].position.y = N[n].userData.y; N[n].visible = true; }
    for (const [n, p] of Object.entries(vista.posiciones[id] || {})) { if (p.gira_y) N[n].quaternion.multiply(giro.setFromAxisAngle(Y, p.gira_y * Math.PI / 180)); if (p.y != null) N[n].position.y = p.y; if (p.ve === false) N[n].visible = false; }
    E.updateMatrixWorld(true);
  }
  /** { ve: parte que se ve (0 a 1), px: su lado más corto, x, y: dónde, en partes de la pantalla } @param {string} nombre nodo @param {any} paso @param {number[]} pantalla @param {boolean} zurdo */
  return function mide(nombre, paso, [W, H], zurdo = false) {
    const clave = [nombre, paso.cuadro, paso.posicion, W, zurdo].join(); if (hecho.has(clave)) return hecho.get(clave); if (!N[nombre]) throw new Error(`el modelo no tiene «${nombre}»`);
    acomoda(paso.posicion); const c = cuadro(paso.cuadro, W, zurdo), cam = new THREE.PerspectiveCamera(46, W / H, 0.01, 10), k = c.corre || [0, 0], col = W >= 900 ? W * 0.25 : 0;      // 46° y la columna de PC: OJOS (kit/camara.js) y columna() de la pieza
    cam.position.set(...c.p); cam.lookAt(...c.t); cam.setViewOffset(W, H, -k[0] * W - col / 2, -k[1] * H, W, H); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const todas = M.filter(sale), mias = todas.filter((o) => bajo(o, N[nombre])); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, toda = 0, ve = 0, sx = 0, sy = 0, a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
    for (const o of mias) { const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).project(cam); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
    const paso_px = Math.max(1, Math.max(x1 - x0, y1 - y0) / 32), esVidrio = (/** @type {any} */ o) => /vidrio|agua|lente/i.test(o.material.name);
    for (let x = x0; x <= x1; x += paso_px) for (let y = y0; y <= y1; y += paso_px) {
      rayo.setFromCamera({ x: x / W * 2 - 1, y: 1 - y / H * 2 }, cam); if (!rayo.intersectObjects(mias, false).length) continue; toda++; if (x < 0 || y < 0 || x > W || y > H) continue;
      const t = rayo.intersectObjects(todas, false).find((/** @type {any} */ q) => mias.includes(q.object) || !esVidrio(q.object)); if (!t || !mias.includes(t.object)) continue;
      ve++; sx += x; sy += y; a0 = Math.min(a0, x); a1 = Math.max(a1, x); b0 = Math.min(b0, y); b1 = Math.max(b1, y);
    }
    const r = { ve: toda ? ve / toda : 0, px: ve ? Math.min(a1 - a0, b1 - b0) + paso_px : 0, x: ve ? sx / ve / W : NaN, y: ve ? sy / ve / H : NaN }; hecho.set(clave, r); return r;
  };
}

/** las partes que nombra una frase, sin los letreros «…» de la pantalla @param {string} t @param {Record<string, string>} nombres */
export function nombradas(t, nombres) {
  let s = ` ${t.toLowerCase().replace(/«[^»]*»/g, " ")} `; const r = [];
  for (const n of Object.keys(nombres).sort((a, b) => b.length - a.length)) { const i = s.indexOf(n); if (i < 0 || /\p{L}/u.test(s[i - 1]) || /\p{L}/u.test(s[i + n.length] || " ")) continue; r.push(n); s = s.replace(n, " ".repeat(n.length)); }
  return r;
}

/** las preguntas de «encontrar»: cada una con su respuesta corta y su fuente, que sale solo si se pide; si la imagen no basta, lo dice @param {any} C */
export function revisaRespuestas(C) {
  const mal = /** @type {{ regla: number, dice: string, sinDato?: boolean }[]} */ ([]), Q = C.preguntas, P = Object.entries(C.encontrar || {}).flatMap(([m, x]) => (/** @type {any} */ (x)?.puntos || []).map((/** @type {any} */ p) => ({ ...p, de: `${m} · ${p.id}`, no: /** @type {any} */ (x).no_esta || [] })));
  if (!P.length) return mal; if (!Q) return [{ regla: 9, dice: "trae preguntas sin respuesta: falta «preguntas»", sinDato: true }];
  if (Q.respuesta !== "al_pedirla" || !Q.boton) mal.push({ regla: 9, dice: "la respuesta sale solo cuando el alumno la pide: falta «respuesta»: «al_pedirla», o su «boton»" });
  for (const p of P) {
    if (!p.respuesta) { mal.push({ regla: 9, dice: `${p.de}: no trae respuesta` }); continue; }
    if (palabras(p.respuesta) > LIMITES.para) mal.push({ regla: 9, dice: `${p.de}: la respuesta lleva ${palabras(p.respuesta)} palabras, máximo ${LIMITES.para}` });
    if (!p.fuente?.length || p.fuente.some((/** @type {string} */ f) => !Q.fuentes?.[f]?.url)) mal.push({ regla: 9, dice: `${p.de}: la respuesta no dice de dónde sale` });
    for (const n of p.no) {      // no puede contar como visto algo que B anotó que ahí no se ve; «no tiene pared» sí se vale
      const que = n.que.split(" ")[0].toLowerCase(), con = [...n.que.matchAll(/(\d+)×/g)].map((x) => +x[1]); if (!n.vista.includes(p.vista) || (con.length && !con.includes(p.aumento)) || p.alcanza === false) continue;
      if (p.respuesta.split(/(?<=[.;])\s/).some((/** @type {string} */ f) => new RegExp(`(?<!\\p{L})${que}(?!\\p{L})`, "iu").test(f) && !/no (es|hay|tiene)/i.test(f))) mal.push({ regla: 9, dice: `${p.de}: la respuesta cuenta con «${que}», y en «no_esta» dice que ahí no se ve` });
    }
    if ((p.alcanza === false) !== /no alcanza/.test(p.respuesta)) mal.push({ regla: 9, dice: `${p.de}: si la imagen no alcanza para contestar, se marca y se dice` });
  }
  return mal;
}

/** @param {{ id: string, dir: string, C: any }} o @returns {Promise<{ regla: number, dice: string, sinDato?: boolean }[]>} */
export async function revisar({ dir, C }) {
  const mal = /** @type {{ regla: number, dice: string, sinDato?: boolean }[]} */ ([]), pasos = C.pasos || [], controles = C.controles || {}, ya = new Set();
  if (!pasos.length) return [{ regla: 1, dice: "no trae pasos: nadie puede revisar sus frases", sinDato: true }];
  for (const p of pasos) {
    for (const d of revisaPaso(p)) mal.push({ regla: /botón principal/.test(d) ? 2 : 1, dice: `pasos.${p.id}: ${d}` });      // con las mismas palabras que el contrato: no sale dos veces
    for (const c of p.usa || []) { if (ya.has(c)) continue; ya.add(c); if (!controles[c]) mal.push({ regla: 5, dice: `«${p.accion}»: usa «${c}», que no está en controles` }); else for (const d of revisaOficio(controles[c])) mal.push({ regla: 5, dice: `«${p.accion}»: ${controles[c].nombre || c}, ${d}` }); }
  }
  for (const [id, c] of Object.entries(controles)) if (!ya.has(id)) for (const d of revisaOficio(c)) mal.push({ regla: 5, dice: `${c.nombre || id}: ${d}` });
  for (const [id, V] of Object.entries(C.por_muestra || {})) { const p = pasos.find((/** @type {any} */ x) => x.id === id); if (id === "nota") continue; if (!p) { mal.push({ regla: 1, dice: `por_muestra: el paso «${id}» no existe` }); continue; }
    for (const [m, v] of Object.entries(/** @type {any} */ (V))) for (const d of revisaPaso({ ...p, .../** @type {any} */ (V).otras, .../** @type {any} */ (v) })) mal.push({ regla: 1, dice: `${id}, con ${m}: ${d}` }); }
  mal.push(...revisaRespuestas(C));
  if (C.vista?.molde) return mal;      // la cámara la pone el molde: que la parte se vea lo mide pantalla.mjs
  if (!C.vista || !C.nombres) return [...mal, { regla: 1, dice: "no trae «vista» ni «nombres»: no se puede medir si lo que nombra se ve", sinDato: true }];
  const mide = await crearVista(dir, C.vista), fuente = readFileSync(join(dir, C.vista.cuadros_de), "utf8");
  for (const p of pasos) for (const zurdo of p.lado?.espeja ? [false, true] : [false]) {
    const t = leePaso(p, { zurdo }), dicho = `${t.accion} ${t.donde}`, en = zurdo ? " con zurdos" : "";
    const aqui = (C.letreros?.[p.id] || C.letreros?.[p.cuadro] || []).flatMap((/** @type {any} */ x) => [{ dice: x.hace, x }, { dice: x.que, x }]), botones = [p.boton?.dice, ...pasos.map((/** @type {any} */ q) => q.boton?.dice)];      // un letrero de ese cuadro, o un botón de la práctica
    for (const l of dicho.match(/«[^»]*»/g) || []) { const n = l.slice(1, -1), en1 = aqui.find((/** @type {any} */ y) => y.dice === n)?.x, dl = en1 && (zurdo && en1.espeja ? (en1.lado === "derecha" ? "izquierda" : "derecha") : en1.lado);
      if (!en1 && !botones.includes(n) && !zurdo && !fuente.includes(`"${n}"`)) mal.push({ regla: 1, dice: `«${p.accion}»: nombra el letrero ${l}, que no está en ese cuadro` });
      if (en1 && t.lado && dl !== t.lado) mal.push({ regla: 1, dice: `«${p.accion}»: dice «${t.lado}» y el letrero ${l}${en} va a la ${dl}` }); }
    const oye = nombradas(dicho, C.nombres).map((n) => [n, p.nombra?.[n] || n]).filter(([, a]) => !a.startsWith("«"));      // «laminilla» puede estar dentro de otra cosa, o ser un letrero
    for (const [n, a] of oye) {
      const peor = PANTALLAS.map((w) => ({ w, m: mide(C.nombres[a], p, w, zurdo) })).filter(({ m }) => m.ve < MINIMO.parte || m.px < MINIMO.px).sort((x, y) => x.m.ve - y.m.ve)[0];
      if (peor) mal.push({ regla: 1, dice: `«${p.accion}»: nombra «${n}» y a ${peor.w[0]}${en} se ve ${Math.round(peor.m.ve * 100)} %, de ${Math.round(peor.m.px)} px` });
    }
    const L = p.lado; if (!L || L.de === "pantalla") continue;      // el lado de un letrero lo pone la interfaz: lo mide la prueba de F
    const quien = C.nombres[L.parte || ""] || controles[p.senala]?.nodo, de = C.nombres[L.de]; if (!quien || !de) { mal.push({ regla: 1, dice: `«${p.accion}»: «lado» no dice de qué partes habla` }); continue; }
    for (const w of PANTALLAS) { const d = (mide(quien, p, w, zurdo).x - mide(de, p, w, zurdo).x) * w[0] / Math.min(...w), es = d > 0 ? "derecha" : "izquierda"; if (!(Math.abs(d) >= MINIMO.lado) || es !== t.lado) { mal.push({ regla: 1, dice: `«${p.accion}»: dice «${t.lado}» y a ${w[0]}${en} está ${Math.abs(d) >= MINIMO.lado ? `a la ${es}` : "en medio"}` }); break; } }
  }
  return mal;
}
