// Hoja comparativa de Tlahcuilo (docs/tlahcuilo.md §7): los 26 cuadros de la hoja de Blender aprobada
// (docs/fidelidad/microscopio-deluxe-hoja.webp, hoja-deluxe.py) junto a lo que pinta el navegador en ligera, en alta y en deluxe,
// con las mismas cámaras, para revisar cuadro por cuadro.
//
//   node hoja-tlahcuilo.mjs [carpeta de salida] [cuadros: taller,luz,…]        (Node ≥ 22, Chrome; por el semáforo: turno.mjs)
//
// Salida (por omisión, docs/fidelidad/tlahcuilo-hoja/ en el repo: siempre los mismos nombres, cada ronda reemplaza a la
// anterior; tope de 6 MB en total, WebP calidad 80; solo capturas de la pieza, el repo es público):
//   NN-<cuadro>.webp   Blender · ligera · alta · deluxe, cada columna a 1440 × 1728 (Blender y ligera, al doble de su tamaño)
//   index.html         las 26, una debajo de otra
//
// Cómo se dibuja cada nivel, igual que en un aparato:
//   ligera  1 px por px de CSS, sin suavizado de bordes (kit/calidad.js)
//   alta    2 px por px de CSS, con suavizado
//   deluxe  2 px por px de CSS, con la pasada de tinta en pantalla (kit/tinta.js) y la luz prendida con su cono
// La cámara es la de hoja-deluxe.py (ortográfica; encuadra las mismas piezas con el mismo margen), calculada con el
// modelo de alta. El modelo va en reposo (los pivotes del manifiesto), como en Blender. La luz es la de la página.
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url)), REPO = join(AQUI, "..", "..", "..", "..");
const SALIDA = process.argv[2] || join(REPO, "docs", "fidelidad", "tlahcuilo-hoja"), TOPE_MB = 6, CALIDAD = 0.8;
const SOLO = process.argv[3] ? process.argv[3].split(",") : null;
// diagnóstico, solo por variable de entorno (no cambia la hoja normal): MEDIR=<regex del material> escribe el color que
// quedó en el centro de cada malla de ese material; VELO=0|1 fuerza uVeloLienzo (kit/npr.js); SIN_VELO=<regex> quita la pasada de brillo de esos vidrios y
// SIN_VIDRIO=<regex> los quita enteros. Sirvió el 23 dic para ver qué capa aclaraba el aceite del gotero.
const DIAG = { ...(process.env.MEDIR ? { medir: process.env.MEDIR } : {}), ...(process.env.SIN_VELO ? { sinVelo: process.env.SIN_VELO } : {}), ...(process.env.SIN_VIDRIO ? { sinVidrio: process.env.SIN_VIDRIO } : {}) };
const HOJA = join(REPO, "docs", "fidelidad", "microscopio-deluxe-hoja.webp");
mkdirSync(SALIDA, { recursive: true });

// Los cuadros de hoja-deluxe.py (CUADROS), en su orden. dir: desde dónde mira la cámara, en ejes de Blender (Z arriba).
// objs / ocultar: { todo } | { bajo: [nodos] } (todo lo que cuelga) | { propio: [nodos] } (solo lo suyo) | { menos: [nodos] } | { nombres: [...] }
const SIN_PLATINA = { bajo: ["micro_platina"] };
const ARRIBA = { bajo: ["micro_revolver", "micro_tubo", "micro_ocular", "micro_brazo"] };      // lo que tapa la platina desde arriba
const cerca = (nodo, titulo, tapan = []) => ({ titulo, objs: { bajo: [nodo] }, grabado: nodo, margen: 0.12, ocultar: { bajo: ["micro_platina", ...tapan] } });
const CUADROS = {
  frente: { titulo: "Frente", objs: { todo: 1 }, dir: [0, -1, 0.12] },
  lado: { titulo: "Lado", objs: { todo: 1 }, dir: [1, 0, 0.12] },
  taller: { titulo: "3/4 (cámara del taller)", objs: { todo: 1 }, dir: [1, -1, 0.95] },
  revolver: { titulo: "Revólver y objetivos (sin platina)", objs: { bajo: ["micro_revolver"] }, dir: [0.35, -1, -0.28], margen: 0.02, zoom: 1.15, ocultar: SIN_PLATINA },
  perillas: { titulo: "Macro y micro, con el anillo de tensión", objs: { bajo: ["micro_tornillo_macro", "micro_tornillo_micro"] }, dir: [-0.3, -1, 0.12], margen: 0.05 },
  carro: { titulo: "Perillas del carro", objs: { bajo: ["micro_carro_perilla_x", "micro_carro_perilla_y"] }, dir: [0.9, -0.8, 0.3], margen: 0.5 },
  "4x": cerca("micro_objetivo_4x", "Objetivo 4× de cerca"),
  "10x": cerca("micro_objetivo_10x", "Objetivo 10× de cerca"),
  "40x": cerca("micro_objetivo_40x", "Objetivo 40× de cerca (sin brazo)", ["micro_brazo"]),
  "100x": cerca("micro_objetivo_100x", "Objetivo 100× de cerca (sin brazo)", ["micro_brazo", "micro_guia_platina"]),
  puntas: { titulo: "Puntas de los objetivos (desde abajo)", objs: { bajo: ["micro_revolver"] }, dir: [0.1, -0.2, -1], margen: 0.06, ocultar: { menos: ["micro_revolver"] } },
  aceite: { titulo: "Aceite de inmersión (frasco gotero)", objs: { bajo: ["micro_aceite"] }, dir: [0.35, -1, 0.3], margen: 0.25 },
  aceite_abierto: { titulo: "Frasco abierto (tapa y gotero afuera)", objs: { bajo: ["micro_aceite"] }, dir: [0.35, -1, 0.3], margen: 0.25, aceiteAbierto: 1 },
  caja: { titulo: "Caja de laminillas (de aquí sale la de la práctica)", objs: { nombres: ["caja_laminillas"] }, dir: [0.5, -0.8, 0.8], margen: 0.15, ocultar: { menos: ["micro_caja_laminillas"] } },
  papel: { titulo: "Papel seda para lentes", objs: { bajo: ["micro_papel_seda"] }, dir: [0.2, -0.6, 1], margen: 0.15 },
  etiqueta: { titulo: "Etiqueta a lápiz en el esmerilado", puntos: { nodo: "micro_laminilla", xs: [0.018, 0.0375], ys: [-0.0125, 0.0125], z: 0.0012 }, dir: [0.1, -0.25, 1], margen: 0.35, ocultar: { menos: ["micro_platina"] }, muestra: "cebolla" },
  vernier_x: { titulo: "Vernier X (en la platina)", objs: { nombres: ["vernier_x"] }, dir: [0, -0.35, 1], margen: 2.2, ocultar: ARRIBA, muestra: "cebolla" },
  vernier_y: { titulo: "Vernier Y (en el carro)", objs: { nombres: ["vernier_y"] }, dir: [-0.25, -0.2, 1], margen: 1.4, ocultar: ARRIBA },
  funda: { titulo: "Funda puesta (así empieza; laminilla en su caja)", objs: { todo: 1, nombres: ["funda_puesta", "caja_laminilla_guardada"] }, dir: [1, -1, 0.5], ocultar: { nombres: ["funda_doblada"], bajo: ["micro_laminilla"] } },
  funda_doblada: { titulo: "Funda quitada y doblada en la mesa", objs: { nombres: ["funda_doblada"] }, dir: [0.4, -0.8, 0.9], margen: 0.4, ocultar: { menos: ["micro_funda"] } },
  ocular: cerca("micro_ocular", "Ocular de cerca"),
  tope: { titulo: "Tope de altura de la platina", objs: { nombres: ["tope_platina", "tope_brazo"] }, dir: [1, 0.45, 0.25], margen: 1.6 },
  luz: { titulo: "Zona de la luz (sin platina)", objs: { bajo: ["micro_condensador", "micro_luz_led"] }, dir: [0.6, -1, 0.35], margen: 0.08, ocultar: { propio: ["micro_platina"], bajo: ["micro_carro"] } },
  iris: { titulo: "Iris y portafiltros abierto (desde abajo)", objs: { bajo: ["micro_condensador"] }, dir: [0.15, -0.25, -1], margen: 0.25, ocultar: { menos: ["micro_condensador"] }, iris: 0.55, portafiltros: 1.6 },
  laminilla: { titulo: "Laminilla · cebolla con lugol", objs: { bajo: ["micro_laminilla"] }, dir: [0.3, -0.6, 1], margen: 0.06, ocultar: { menos: ["micro_platina"] }, muestra: "cebolla" },
  laminilla_azul: { titulo: "Laminilla · frotis de mejilla con azul de metileno", objs: { bajo: ["micro_laminilla"] }, dir: [-0.3, -0.6, 1], margen: 0.06, ocultar: { menos: ["micro_platina"] }, muestra: "mejilla" },
};
const ORDEN = Object.keys(CUADROS);
const COLS = 4, FILAS = Math.ceil(ORDEN.length / COLS), SEP_HOJA = Math.floor(720 / 30);
const HOJA_TAM = [720 * COLS + SEP_HOJA * (COLS + 1), 864 * FILAS + SEP_HOJA * (FILAS + 1)];

// ---------------------------------------------------------------- lo que corre dentro de la página
function enPagina() {
  const { THREE, escena, SOL, uSolVista } = window.__demo.tres(), T = window.__tlahcuilo, M = T.manifiesto;
  const ANCHO = 720, ALTO = 864, PAPEL = 0xefe3c8;
  const hacer = (antialias) => { const r = new THREE.WebGLRenderer({ antialias, alpha: false, preserveDrawingBuffer: true }); r.setClearColor(PAPEL, 1); return r; };
  const R = { ligera: hacer(false), alta: hacer(true), deluxe: hacer(false) }, ESCALA = { ligera: 1, alta: 2, deluxe: 2 };
  const NIVELES = ["ligera", "alta", "deluxe"].filter((n) => T.vestidos[n]);
  const pintor = T.vestidos.deluxe ? T.pintorDe(R.deluxe) : null;      // la tinta de deluxe va en pantalla
  R.deluxe.info.autoReset = false;
  T.luz(true, 1, 1);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 100);
  const b2g = ([x, y, z]) => new THREE.Vector3(x, z, -y);                       // de ejes de Blender (Z arriba) a glTF (Y arriba)
  const esNodo = (o) => !!o.name && T.nodos[o.name] === o;
  const nodoDe = (o) => { for (let p = o; p; p = p.parent) if (esNodo(p)) return p.name; return null; };
  const bajo = (o, nombres) => { for (let p = o; p; p = p.parent) if (nombres.includes(p.name)) return true; return false; };
  const mallas = (nivel) => T.vestidos[nivel].mallas;
  // lo de la mesa (frasco, caja, papel, funda): en la página la funda, la caja y el papel están guardados; aquí salen como en
  // Blender, solo en las vistas completas y en su cuadro. La funda puesta y la laminilla guardada, solo si el cuadro las pide.
  const MESA = ["micro_aceite", "micro_caja_laminillas", "micro_papel_seda", "micro_funda"], APARTE = ["funda_puesta", "caja_laminilla_guardada"];
  for (const n of MESA) if (T.nodos[n]) T.nodos[n].visible = true;
  function elige(sel, nivel) {
    if (!sel) return [];
    const todas = mallas(nivel), out = new Set();
    if (sel.todo) for (const o of todas) if (!bajo(o, APARTE)) out.add(o);
    if (sel.bajo) for (const o of todas) if (bajo(o, sel.bajo)) out.add(o);
    if (sel.nombres) for (const o of todas) if (bajo(o, sel.nombres) || sel.nombres.some((n) => o.name.startsWith(n))) out.add(o);
    if (sel.propio) for (const o of todas) if (sel.propio.includes(nodoDe(o))) out.add(o);
    if (sel.menos) for (const o of todas) if (!bajo(o, sel.menos)) out.add(o);
    return [...out];
  }
  // el modelo en reposo, como en Blender; y lo propio del cuadro (iris a medio cerrar, portafiltros abierto, una muestra)
  function posar(def, nivel) {
    for (const d of M.esqueleto.nodos) { const o = T.nodos[d.n]; o.position.fromArray(d.t || [0, 0, 0]); o.quaternion.fromArray(d.r || [0, 0, 0, 1]); o.scale.fromArray(d.s || [1, 1, 1]); }
    if (def.portafiltros) T.nodos.micro_portafiltros.rotation.y = def.portafiltros;
    if (def.aceiteAbierto) { for (const n of ["micro_aceite_tapa", "micro_aceite_gotero"]) T.nodos[n].position.y += 0.045; T.nodos.micro_aceite_tapa.rotateY(2.5); }
    const D = T.vestidos[nivel].datos;
    if (D.iris) D.iris.morphTargetInfluences[0] = def.iris || 0;
    for (const o of D.muestras) o.userData.cvVerMuestra = o.userData.cvMuestra === (def.muestra || "cebolla");
    T.raiz.updateMatrixWorld(true);
  }
  function camara(def) {
    posar(def, "alta");
    let d;
    if (def.grabado) {                        // de frente al grabado: cv_grabado_dir del modelo (espacio del objeto, ejes de Blender)
      let ob = null;
      T.nodos[def.grabado].traverse((o) => { if (!ob && o.userData?.cv_grabado_dir && o.parent?.userData?.cvNivel !== "ligera") ob = o; });
      if (!ob) throw new Error("sin cv_grabado_dir bajo " + def.grabado);
      d = b2g(ob.userData.cv_grabado_dir).transformDirection(ob.matrixWorld);
    } else d = b2g(def.dir).normalize();
    const pts = [], v = new THREE.Vector3();
    for (const o of elige(def.objs, "alta")) {
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      const b = o.geometry.boundingBox;
      for (let i = 0; i < 8; i++) pts.push(new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(o.matrixWorld));
    }
    if (def.puntos) { const P = def.puntos, m = T.nodos[P.nodo].matrixWorld; for (const x of P.xs) for (const y of P.ys) pts.push(new THREE.Vector3(x, P.z, -y).applyMatrix4(m)); }
    if (!pts.length) throw new Error("el cuadro no encuadra nada");
    const centro = pts.reduce((s, p) => s.add(p), new THREE.Vector3()).divideScalar(pts.length);
    cam.position.copy(centro).addScaledVector(d, 20); cam.up.set(0, 1, 0); cam.lookAt(centro); cam.updateMatrixWorld(true);
    const inv = cam.matrixWorld.clone().invert();
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const p of pts) { v.copy(p).applyMatrix4(inv); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
    const m = def.margen ?? 0.1, w = (x1 - x0) * (1 + m), h = (y1 - y0) * (1 + m);
    cam.position.copy(v.set((x1 + x0) / 2, (y1 + y0) / 2 + h * 0.04, 0).applyMatrix4(cam.matrixWorld));
    return { pos: cam.position.toArray(), quat: cam.quaternion.toArray(), esc: Math.max(h * 1.1, w * ALTO / ANCHO) / (def.zoom || 1) };
  }
  async function dibuja(nivel, c, def) {
    posar(def, nivel);
    const todas = mallas(nivel), fuera = new Set(elige(def.ocultar, nivel)), objs = new Set(elige(def.objs, nivel));
    for (const o of elige({ bajo: MESA }, nivel)) if (!objs.has(o)) fuera.add(o);
    const antes = todas.map((o) => o.visible), perchas = [];
    for (const n in T.vestidos) for (const p of T.vestidos[n].perchas.values()) { perchas.push([p, p.visible]); p.visible = n === nivel; }     // solo este nivel
    todas.forEach((o, i) => { o.visible = !fuera.has(o) && (o.userData.cvMuestra ? o.userData.cvVerMuestra : antes[i]); });
    // diagnóstico (MEDIR, SIN_VELO, SIN_VIDRIO): quitar la pasada de brillo, o el vidrio entero, de los materiales que digan
    if (def.sinVidrio) { const re = new RegExp(def.sinVidrio); for (const o of todas) if (re.test(o.material?.name || "")) o.visible = false; }
    const sinVelo = [];
    if (def.sinVelo) { const re = new RegExp(def.sinVelo); for (const o of todas) if (o.material?.userData?.brillo && re.test(o.material.name || "")) for (const h of o.children) if (h.userData.cvVidrio && h.material === o.material.userData.brillo && h.visible) { h.visible = false; sinVelo.push(h); } }
    const led = T.vestidos[nivel].led; if (led?.userData.ledOn) led.color.copy(led.userData.ledOn);      // la luz prendida, como en la hoja de Blender
    cam.position.fromArray(c.pos); cam.quaternion.fromArray(c.quat);
    cam.top = c.esc / 2; cam.bottom = -c.esc / 2; cam.right = c.esc / 2 * ANCHO / ALTO; cam.left = -cam.right; cam.near = 0.01; cam.far = 100;
    cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
    const r = R[nivel], k = ESCALA[nivel];
    r.setPixelRatio(1); r.setSize(ANCHO * k, ALTO * k, false);
    uSolVista.value.copy(SOL).transformDirection(cam.matrixWorldInverse);
    T.sombra?.(r, escena, nivel);                  // la sombra de la mesa, con lo que este cuadro deja ver
    let info;
    if (nivel === "deluxe" && pintor) { T.cono();
      // el cono solo se dibuja si el cuadro deja ver de dónde sale y a dónde llega: sin el condensador o sin el foco quedaba
      // como un velo encima de los objetivos (cuadros «puntas» e «iris»)
      const cono = T.vestidos.deluxe.cono, bajoDe = (o, n) => { for (let p = o; p; p = p.parent) if (p === T.nodos[n]) return true; return false; };
      if (cono) cono.visible = ![...fuera].some((o) => bajoDe(o, "micro_condensador") || bajoDe(o, "micro_luz_led")); r.info.reset(); pintor.dibujar(escena, cam); info = { triangulos: r.info.render.triangles - 2, llamadas: r.info.render.calls - 1 }; }
    else { r.render(escena, cam); info = { triangulos: r.info.render.triangles, llamadas: r.info.render.calls }; }
    let medida = null;
    if (def.medir) {                                // el color que quedó en el centro de cada malla de ese material (5 × 5 px)
      const re = new RegExp(def.medir), c2 = document.createElement("canvas"); c2.width = r.domElement.width; c2.height = r.domElement.height;
      const g2 = c2.getContext("2d", { willReadFrequently: true }); g2.drawImage(r.domElement, 0, 0); medida = [];
      for (const o of todas) if (o.visible && re.test(o.material?.name || "")) {
        if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
        const p = o.geometry.boundingBox.getCenter(new THREE.Vector3()).applyMatrix4(o.matrixWorld).project(cam), x = Math.round((p.x + 1) / 2 * c2.width), y = Math.round((1 - p.y) / 2 * c2.height);
        const d = g2.getImageData(x - 2, y - 2, 5, 5).data, s = [0, 0, 0]; for (let i = 0; i < d.length; i += 4) { s[0] += d[i]; s[1] += d[i + 1]; s[2] += d[i + 2]; }
        medida.push({ parte: nodoDe(o), malla: o.name, orden: o.renderOrder, x, y, rgb: s.map((v) => Math.round(v / 25)) });
      }
    }
    for (const h of sinVelo) h.visible = true;
    todas.forEach((o, i) => { o.visible = antes[i]; });
    for (const [p, v] of perchas) p.visible = v;
    return { lienzo: r.domElement, info, medida };
  }
  const img = (src) => new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => mal(new Error("no cargó la hoja de Blender")); i.src = src; });
  let hoja = null;
  return {
    async cargarHoja(src) { hoja = await img(src); return [hoja.naturalWidth, hoja.naturalHeight]; },
    // un cuadro completo: Blender · ligera · alta · deluxe, cada columna a 1440 × 1728
    async cuadro(k, clave, def) {
      const c = camara(def), W = ANCHO * 2, H = ALTO * 2, SEP = 24, CAB = 96;
      const cv = document.createElement("canvas"); cv.width = W * (NIVELES.length + 1) + SEP * (NIVELES.length + 2); cv.height = H + CAB + SEP;
      const g = cv.getContext("2d");
      g.fillStyle = "#efe3c8"; g.fillRect(0, 0, cv.width, cv.height);
      const sep = Math.floor(ANCHO / 30), fila = Math.floor(k / 4), col = k % 4;
      g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
      g.drawImage(hoja, sep + col * (ANCHO + sep), sep + fila * (ALTO + sep), ANCHO, ALTO, SEP, CAB, W, H);
      const info = {}; let medidas = null;
      for (const [i, nivel] of NIVELES.entries()) {
        const d = await dibuja(nivel, c, def); info[nivel] = d.info; if (d.medida) (medidas ||= {})[nivel] = d.medida;
        g.imageSmoothingEnabled = false;                       // ligera se ve con sus pixeles de verdad, al doble
        g.drawImage(d.lienzo, SEP * (i + 2) + W * (i + 1), CAB, W, H);
      }
      g.fillStyle = "#3a2716"; g.textBaseline = "middle";
      g.font = "600 34px system-ui, sans-serif";
      g.fillText(`${String(k + 1).padStart(2, "0")} · ${def.titulo}`, SEP, 30);
      g.font = "26px system-ui, sans-serif";
      const tri = (n) => info[n].triangulos.toLocaleString("es-MX") + " triángulos";
      const ROT = { ligera: () => `Navegador · ligera · 1 px por px, sin suavizado · ${tri("ligera")}`, alta: () => `Navegador · alta · 2 px por px · ${tri("alta")}`, deluxe: () => `Navegador · deluxe · 2 px por px, tinta en pantalla, luz prendida · ${tri("deluxe")}` };
      const rot = ["Blender · hoja aprobada (720 px, al doble)", ...NIVELES.map((n) => ROT[n]())];
      rot.forEach((t, i) => g.fillText(t, SEP * (i + 1) + W * i, 72));
      return { url: cv.toDataURL("image/webp", CALIDAD), info, medidas, ancho: cv.width, alto: cv.height };
    },
  };
}

// ---------------------------------------------------------------- la corrida
const A = await arrancar({ raiz: join(REPO, "plantilla", "interactivos"), salida: SALIDA, puerto: 8041 });
let mal = 0;
try {
  // ?fuente: módulos sin armar · ?juntar=0: cada malla suelta, para esconder piezas como en Blender
  await A.abrir("microscopio-demo/index.html?captura=1&fuente&calidad=alta&juntar=0", { ancho: 412, alto: 915, listo: "!!window.__tlahcuilo && !!__tlahcuilo.nivel" });
  // la página sube sola a alta (300 ms de transición): se espera a que termine antes de detener su dibujo
  for (let i = 0; i < 300 && !(await A.evalua(`__tlahcuilo.nivel === "alta" && !__tlahcuilo.cambiando && !!__tlahcuilo.vestidos.ligera`)); i++) await A.w(100);
  // deluxe también se viste (si el manifiesto lo trae)
  if (await A.evalua(`!!__tlahcuilo.manifiesto.niveles.deluxe`)) {
    await A.evalua(`__tlahcuilo.poner("deluxe", "hoja").then(() => true)`);
    for (let i = 0; i < 300 && !(await A.evalua(`__tlahcuilo.nivel === "deluxe" && !__tlahcuilo.cambiando`)); i++) await A.w(100);
  }
  await A.w(400);
  await A.evalua(`__demo.tres().renderer.setAnimationLoop(null); window.__hoja = (${enPagina.toString().replace("CALIDAD", String(CALIDAD))})(); true`);
  if (process.env.VELO) console.log("VELO=" + process.env.VELO + " · vidrios con ese valor: " + await A.evalua(`(() => { let n = 0; for (const n in __tlahcuilo.vestidos) for (const o of __tlahcuilo.vestidos[n].mallas) { const u = o.material?.uniforms?.uVeloLienzo; if (u) { u.value = ${Number(process.env.VELO)}; n++; } } return n; })()`));
  const tam = JSON.parse(await A.evalua(`__hoja.cargarHoja(${JSON.stringify("data:image/webp;base64," + readFileSync(HOJA).toString("base64"))}).then(JSON.stringify)`));
  if (tam[0] !== HOJA_TAM[0] || tam[1] !== HOJA_TAM[1]) throw new Error(`la hoja de Blender mide ${tam.join(" × ")}; se esperaba ${HOJA_TAM.join(" × ")} (${ORDEN.length} cuadros de 720 × 864): revisa que CUADROS siga el orden de hoja-deluxe.py`);
  const hechos = [];
  for (const [k, clave] of ORDEN.entries()) {
    if (SOLO && !SOLO.includes(clave)) continue;
    const def = { ...CUADROS[clave], ...DIAG };
    try {
      const r = JSON.parse(await A.evalua(`__hoja.cuadro(${k}, ${JSON.stringify(clave)}, ${JSON.stringify(def)}).then(JSON.stringify)`));
      const nombre = `${String(k + 1).padStart(2, "0")}-${clave}.webp`;
      writeFileSync(join(SALIDA, nombre), Buffer.from(r.url.split(",")[1], "base64"));
      if (r.medidas) for (const [n, ms] of Object.entries(r.medidas)) for (const m of ms) console.log(`     medida · ${n} · ${m.parte} / ${m.malla} (orden ${m.orden}) en ${m.x},${m.y}: rgb ${m.rgb.join(" ")}`);
      hechos.push({ nombre, titulo: def.titulo, info: r.info });
      console.log(`ok  ${nombre} · ${r.ancho} × ${r.alto} · ` + Object.entries(r.info).map(([n, v]) => `${n} ${v.triangulos} triángulos / ${v.llamadas} llamadas`).join(" · "));
    } catch (err) { mal++; console.log(`MAL ${clave}: ${err.message}`); }
  }
  if (hechos.length) {
    writeFileSync(join(SALIDA, "index.html"), `<!DOCTYPE html><html lang="es-MX"><meta charset="utf-8"><title>Tlahcuilo · hoja comparativa</title>
<style>body{margin:0;background:#efe3c8;color:#3a2716;font:16px system-ui,sans-serif}h1{font-size:20px;margin:16px}p{margin:0 16px 16px}img{display:block;width:100%;height:auto;margin-bottom:24px}</style>
<h1>Tlahcuilo · hoja comparativa del microscopio</h1>
<p>Cada cuadro: la hoja de Blender aprobada y el navegador en ligera, alta y deluxe, con la misma cámara. Abre la imagen sola para verla a tamaño completo.</p>
${hechos.map((h) => `<a href="${h.nombre}"><img src="${h.nombre}" alt="${h.titulo}: Blender, ligera, alta y deluxe" loading="lazy"></a>`).join("\n")}
</html>\n`);
    const mb = readdirSync(SALIDA).filter((n) => /^\d\d-.*\.webp$/.test(n)).reduce((t, n) => t + statSync(join(SALIDA, n)).size, 0) / 1048576;
    console.log(`hoja: ${SALIDA} (${hechos.length} cuadros) · ${mb.toFixed(2)} MB en total (tope ${TOPE_MB})`);
    if (mb > TOPE_MB) { mal++; console.log(`MAL la hoja pesa ${mb.toFixed(2)} MB: pasa del tope de ${TOPE_MB} MB`); }
  }
} finally {
  for (const l of A.consola.filter((x) => !/favicon/.test(x)).slice(0, 12)) console.log("consola:", l);
  A.cerrar();
}
console.log(mal ? `${mal} MAL` : "TODO BIEN");
process.exit(mal ? 1 : 0);
