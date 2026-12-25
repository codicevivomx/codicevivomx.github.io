// Escenas que se graban. Cada una: { alto y ancho que deben caber, de dónde se mira, qué se mueve }. Nada se modela aquí: son los .glb de las piezas.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { uSolVista, uTiempo, materialNPR, contornoTinta, materiales, halo } from "../../../interactivos/kit/npr.js";
import { crearFlama } from "../../../interactivos/mechero/flama.js";
import { crearCuarto, MESA } from "../../../pagina/cuarto.js";
import { crearManta } from "../../../pagina/manta.js";
import { crearTemplo } from "../../../pagina/templo.js";
import { caja } from "../../../pagina/formas.js";
import { crearTaller } from "../../escenas.js";
import { suave } from "../../../pagina/ritmo.js";

const SOL = new THREE.Vector3(-0.72, 0.66, 0.2).normalize(), tinta = { value: new THREE.Color("#1d1712") }, I = "../../../interactivos/", M = "../../../modelos/", GRANDE = 1.5;      // GRANDE: la misma escala que las herramientas del salón
const perfil = { id: "plato", bandas: true, facetado: false, grano: true, tinta, vela: { value: new THREE.Vector2(1, 1) } };
const R = new THREE.WebGLRenderer({ canvas: document.getElementById("c"), alpha: true, antialias: true, preserveDrawingBuffer: true }), E = new THREE.Scene(), C = new THREE.PerspectiveCamera(20, 1, 0.1, 22);
const cargador = new GLTFLoader(); cargador.setMeshoptDecoder(MeshoptDecoder); const trae = async (u) => (await cargador.loadAsync(new URL(u, import.meta.url).href)).scene, imagenes = new THREE.TextureLoader();
let cuarto = null, flama = null, salon = null; const sigue = [];

/** luz: cuánto hay en el cuarto; a media luz luce la flama. */
async function ponCuarto(luz = 1) {
  const N = ["frente", "luz", "sol", "cielo", "arboles", "patio"], mapas = Object.fromEntries(await Promise.all(N.map(async (n) => { const t = await imagenes.loadAsync(new URL(`../../../pagina/horneado/${n}.webp`, import.meta.url).href); t.flipY = false; t.anisotropy = 8; if (n !== "sol") t.colorSpace = THREE.SRGBColorSpace; return [n, t]; })));
  cuarto = crearCuarto({ tinta, mapas }); for (const o of cuarto.enseres) o.visible = false; E.add(cuarto.grupo); cuarto.prender([luz, luz, luz, luz], 0); sigue.push((dt, t) => cuarto.avanzar(dt, t));
  const T = crearTaller({ tinta, grosor: 0.0012 }), g = new THREE.Group(); T.pieza(g, [caja(0, MESA + 0.003, 1.34, 1.786, 0.006, 0.946, "#4a5a74")]); T.luz.value.setScalar(luz); g.fijo = true; E.add(g);      // cubre las sombras horneadas de lo que ya no está
}
const PISO = MESA + 0.006;
/** Un modelo real, pintado como en la portada. quitar: nodos que no salen. */
async function pieza(u, { quitar = [], solo = null, x = 0, y = 0, z = 1.34, giro = 0, e = GRANDE, sombra = 0.09 } = {}) {
  let g = await trae(u); if (solo) g = g.getObjectByName(solo); for (const n of quitar) g.getObjectByName(n)?.removeFromParent();
  if (/microscopio/.test(u)) { const f = []; g.updateMatrixWorld(true); g.getObjectByName("micro_base").traverse((m) => { if (m.isMesh && new THREE.Box3().setFromObject(m).min.z < -0.2) f.push(m); }); f.forEach((m) => m.removeFromParent()); }
  const L = []; g.traverse((o) => o.isMesh && L.push(o)); for (const m of L) { m.material = materialNPR(m.material, perfil); if (["toon", "metal", "coral"].includes(m.material.userData.tipo) && !m.material.transparent) { m.geometry.computeBoundingSphere(); if (m.geometry.boundingSphere.radius > 0.006) contornoTinta(m, 0.0011, perfil); } }
  const c = new THREE.Group(); c.add(g); c.scale.setScalar(e); c.rotation.y = giro; c.position.set(x, PISO + y, z); E.add(c); c.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(c); if (!y) c.position.y += PISO - b.min.y;
  if (sombra) { const s = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: halo(), color: "#0b1220", transparent: true, opacity: 0.62, depthWrite: false })); s.scale.set(b.max.x - b.min.x + sombra, 1, b.max.z - b.min.z + sombra); s.position.set((b.min.x + b.max.x) / 2 + 0.02, PISO + 0.0012, (b.min.z + b.max.z) / 2 + 0.01); E.add(s); c.sombra = s; }
  c.g = g; c.nodo = (n) => g.getObjectByName(n); return c;
}
const MICRO = ["micro_aceite", "micro_caja_laminillas", "micro_papel_seda", "micro_funda", "clavija", "micro_laminilla_lapiz"], MECHERO = ["mechero_flama_amarilla", "mechero_flama_azul", "mechero_flama_cono", "mechero_cerillo", "mechero_manguera_grieta"];
/** La flama de verdad del mechero. mezcla(t): 0 amarilla, 1 azul. */
function prende(c, mezcla, k = 1, desde = 0) {
  const F = crearFlama({ base: 0.0085 * k }), p = new THREE.Vector3(); E.add(F.malla); const luz = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo(), color: "#ff9a3c", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); E.add(luz);
  sigue.push((dt, t) => { const v = suave((t - desde) / 0.4); F.malla.visible = luz.visible = v > 0; if (!v) return; const m = mezcla(t); c.nodo("mechero_canon").localToWorld(p.set(0, 0.1035, 0)); F.poner({ base: p, alto: k * v * (0.17 - 0.055 * m), ancho: k * v * (0.022 - 0.004 * m), mezcla: m, cono: m, conoAlto: 0.05 * k * v, tms: t * 1000, camara: C }); luz.position.copy(p); luz.position.y += 0.08 * k; luz.scale.setScalar((0.5 - 0.2 * m) * k); luz.material.opacity = (0.42 - 0.3 * m) * v; luz.material.color.set(m > 0.6 ? "#5b8cff" : "#ff9a3c"); });
}
/** Una manta de la portada encima de lo que haya; en «cuando» se la llevan. */
function tapa(color, cuerpos, { x = 0, z = 1.34, lado = 0.8, cuando = 0.55, hacia = 1 }) {
  const bajo = E.children.filter((o) => o !== cuarto.grupo && !o.isLight && !o.fijo), m = crearManta({ n: 30, lado, color, cuerpos: cuerpos.map((c) => ({ escala: 1, ...c })), radio: 9, giro: 0.3, piso: [-9, -8], tinta: tinta.value, alto: Math.max(...cuerpos.map((c) => c.alto)) + 0.03 }); m.grupo.position.set(x, PISO, z); E.add(m.grupo);
  for (let i = 0; i < 420; i++) m.cuadro(1 / 120, { fuerza: 0, semilla: 0 }); let ya = false; for (const o of bajo) o.visible = false;
  sigue.push((dt, t) => { if (!ya && t >= cuando) { ya = true; m.jalar(hacia, 0.25); } if (m.asoma) for (const o of bajo.splice(0)) o.visible = true; if (m.lista) m.grupo.visible = false; else m.cuadro(dt, { fuerza: 0.5, semilla: 1 }); });
}
const SEPARACION = M + "separacion/separacion-alta.glb";
/** El equipo completo de separar: filtrar a la izquierda y evaporar a la derecha. */
async function equipoSeparar(x = 0, z = 1.34, desde = 0) {
  const de = (solo, o) => pieza(SEPARACION, { solo, ...o }), K = GRANDE * 0.72, a = x - 0.2, b = x + 0.17;
  await de("soporte", { x: a, z: z - 0.02, e: K, quitar: ["soporte_pinza", "soporte_tela"] }); const emb = await de("embudo", { x: a, z: z - 0.02 - 0.0, e: K, y: 0.001, sombra: 0 }), vaso = await de("vaso", { x: a, z, e: K, quitar: ["vaso_arena", "vaso_sal"] });
  const cj = new THREE.Box3().setFromObject(emb), alto = cj.max.y - cj.min.y; const sop = 0.24 * K; emb.position.y = PISO + sop - alto * 0.62 - (cj.min.y - emb.position.y);
  const tri = await de("tripie", { x: b, z, e: K }), cap = await de("capsula", { x: b, z, e: K, y: 0.001, quitar: ["capsula_liquido"], sombra: 0 }); cap.position.y = PISO + 0.2125 * K; void tri; void vaso;
  const mec = await pieza(M + "mechero/mechero-ligera.glb", { x: b, z, e: K * 0.86, quitar: [...MECHERO, "mechero_caja_cerillos", "mechero_llave_gas", "mechero_manguera"] }); prende(mec, () => 1, K * 0.42, desde);
  await de("pinzas", { x: x + 0.02, z: z + 0.16, e: K, giro: 0.7 });
}

//   mira: [x, y, z] · w, h: lo que debe caber · az, el: ángulos · dura: segundos · vaiven: cuánto gira la cámara de ida y vuelta (así el clip se repite sin salto)
const ESCENAS = {
  async microscopio() { await ponCuarto(); await pieza(I + "microscopio-demo/microscopio-deluxe.glb", { quitar: MICRO, giro: -0.62 }); if (materiales.led) materiales.led.color.set("#fff3c4"); return { mira: [0, PISO + 0.27, 1.34], w: 0.6, h: 0.68, az: 0, el: 0.16, dura: 6, vaiven: 0.16 }; },
  async mechero() { await ponCuarto(0.5); const c = await pieza(M + "mechero/mechero-deluxe.glb", { quitar: MECHERO, x: -0.06, giro: 0.35 }); prende(c, (t) => 0.5 - 0.5 * Math.cos(Math.min(1, Math.max(0, (Math.abs(t - 3) - 0.6) / 1.8)) * Math.PI + Math.PI), 1.25); return { mira: [0.02, PISO + 0.21, 1.34], w: 0.48, h: 0.46, az: 0, el: 0.13, dura: 6, vaiven: 0.1 }; },
  async separacion() { await ponCuarto(); await equipoSeparar(); return { mira: [0, PISO + 0.25, 1.34], w: 0.78, h: 0.66, az: 0, el: 0.15, dura: 6, vaiven: 0.13 }; },
  // ---- la mesa: la cámara no se mueve; primero la manta y luego el equipo
  async "mesa-microscopio"() { const V = await mesa(); await pieza(I + "microscopio-demo/microscopio-deluxe.glb", { quitar: MICRO, giro: -0.62 }); tapa("#19A394", [{ x: 0, z: 0, ax: 0.12, az: 0.15, alto: 0.12 }, { x: 0, z: -0.02, ax: 0.05, az: 0.06, alto: 0.56 }], {}); return V; },
  async "mesa-mechero"() { const V = await mesa(); const c = await pieza(M + "mechero/mechero-deluxe.glb", { quitar: MECHERO, x: -0.08, giro: 0.35 }); prende(c, (t) => suave((t - 3) / 1.2), 1, 2); tapa("#8a55e0", [{ x: -0.08, z: 0, ax: 0.06, az: 0.06, alto: 0.22 }, { x: 0.2, z: -0.2, ax: 0.05, az: 0.05, alto: 0.12 }], { lado: 0.86 }); return V; },
  async "mesa-separacion"() { const V = await mesa(); await equipoSeparar(0, 1.34, 2); tapa("#8a55e0", [{ x: -0.2, z: -0.1, ax: 0.08, az: 0.05, alto: 0.5 }, { x: -0.2, z: 0, ax: 0.06, az: 0.06, alto: 0.3 }, { x: 0.17, z: 0, ax: 0.09, az: 0.09, alto: 0.26 }], { lado: 1.0 }); return V; },
  async "mesa-clasifica"() { const V = await mesa(); await pieza("../../../pagina/modelos/estereoscopio.glb", { quitar: ["estereo_tapa_objetivos", "funda_doblada", "funda_puesta"], giro: -0.5 }); tapa("#19A394", [{ x: 0, z: 0, ax: 0.12, az: 0.14, alto: 0.08 }, { x: 0, z: 0, ax: 0.06, az: 0.08, alto: 0.38 }], {}); return V; },
  async "mesa-vacunas"() { const V = await mesa(); await pieza(I + "microscopio-demo/microscopio-deluxe.glb", { quitar: MICRO, giro: 0.75 }); tapa("#19A394", [{ x: 0, z: 0, ax: 0.12, az: 0.15, alto: 0.12 }, { x: 0, z: -0.02, ax: 0.05, az: 0.06, alto: 0.56 }], { hacia: -1 }); return V; },
  async "mesa-tenochtitlan"() { const V = await mesa(), T = crearTemplo({ ancho: 0.46, tinta, modelo: await trae("../../../pagina/modelos/templo.glb") }), g = new THREE.Group(); T.obra.fill?.(1); for (let i = 0; i < 8; i++) T.obra[i] = 1; g.add(T.grupo); g.position.set(0, PISO, 1.36); g.rotation.y = 0.45; E.add(g); tapa("#d8327f", [{ x: 0, z: 0, ax: 0.2, az: 0.2, alto: 0.1 }, { x: 0, z: 0, ax: 0.1, az: 0.1, alto: 0.25 }], { z: 1.36, lado: 0.86 }); return V; },
  // ---- la llegada: todo el salón y, sin corte, hasta el ocular del microscopio (ahí se abre la primera cartelera)
  async llegada() {
    await ESCENAS.salon(); const o = new THREE.Vector3(); E.updateMatrixWorld(true); E.getObjectByName("micro_ocular").getWorldPosition(o);
    const de = { x: -0.02, y: -0.72, z: 0.9, w: 2.7, h: 1.75, az: 0.12, el: 0.2 }, a = { x: o.x, y: o.y, z: o.z, w: 0.2, h: 0.24, az: 0.3, el: 0.3 };
    const va = (q) => (q = Math.min(1, Math.max(0, q)), q * q * q * (q * (q * 6 - 15) + 10));      // primero voltea hacia el microscopio y luego se acerca
    return { dura: 5.5, centrada: true, camara(t) { const q = (t - 0.9) / 4.4, r = Object.fromEntries(Object.keys(de).map((n) => [n, de[n] + (a[n] - de[n]) * va(q * 1.45)])); for (const n of ["w", "h"]) r[n] = de[n] * (a[n] / de[n]) ** va(q); return r; } };
  },
  // ---- el salón de la portada, con sus alumnos
  async salon() {
    const { crearSalon } = await import("../../../pagina/salon.js"); salon = await crearSalon({ E, perfil, cargador, R, C, actores: [], manguera: () => new THREE.Group() }); salon.prender(1);
    const T = crearTemplo({ ancho: 0.24, tinta, modelo: await trae("../../../pagina/modelos/templo.glb") }), g = new THREE.Group(); for (let i = 0; i < 8; i++) T.obra[i] = 1; g.add(T.grupo); g.position.set(0.62, MESA + 0.002, 1.62); g.rotation.y = 0.5; E.add(g);
    const de = (solo, o) => pieza(SEPARACION, { solo, x: 0.14, z: 1.42, e: 1, sombra: 0, ...o }), k = 0.86; await de("tripie"); const cap = await de("capsula", { y: 0.001, quitar: ["capsula_liquido"] }); cap.position.y = PISO + 0.2125; prende(await pieza(M + "mechero/mechero-ligera.glb", { x: 0.14, z: 1.42, e: k, sombra: 0, quitar: [...MECHERO, "mechero_caja_cerillos", "mechero_llave_gas", "mechero_manguera"] }), () => 1, 0.45);
    for (let i = 0; i < 240; i++) salon.avanzar(1 / 30); sigue.push((dt) => salon.avanzar(dt)); const P = PARADAS;
    return { dura: 18, camara(t) { const i = t < 4 ? 0 : t < 7 ? 1 : t < 11 ? 1 : t < 14 ? 2 : 2, de = P[Math.max(0, i - (t >= 4 && t < 7 || t >= 11 && t < 14 ? 1 : 0))], a = P[i], q = t >= 4 && t < 7 ? (t - 4) / 3 : t >= 11 && t < 14 ? (t - 11) / 3 : 1, s = q * q * q * (q * (q * 6 - 15) + 10); return Object.fromEntries(["x", "y", "z", "w", "h", "az", "el"].map((n) => [n, de[n] + (a[n] - de[n]) * s])); } };
  },
};
const PARADAS = [{ x: -0.8, y: -0.95, z: 1.35, w: 0.95, h: 1.15, az: -0.35, el: 0.12 }, { x: 0.34, y: -0.95, z: 1.0, w: 0.95, h: 1.15, az: 0.05, el: 0.14 }, { x: 0.85, y: -1.0, z: 1.45, w: 0.95, h: 1.1, az: 0.42, el: 0.16 }];
async function mesa() { await ponCuarto(); return { mira: [0, PISO + 0.27, 1.34], w: 0.74, h: 0.76, az: 0, el: 0.2, dura: 6, vaiven: 0 }; }

let V = null, vida = 0;
function camara(t) {
  const c = V.camara ? V.camara(t) : { x: V.mira[0], y: V.mira[1], z: V.mira[2], w: V.w, h: V.h, az: V.az + V.vaiven * Math.sin(t / V.dura * Math.PI * 2), el: V.el }, W = innerWidth, H = innerHeight, f = Math.tan(THREE.MathUtils.degToRad(10)), parado = H > W, k = parado ? 0.56 : 0.86;      // k: qué parte de la altura ocupa la escena; lo demás es para el letrero
  const d = Math.max(c.h / 2 / f / k, c.w / 2 / f / (W / H) / 0.94); C.position.set(c.x + Math.sin(c.az) * Math.cos(c.el) * d, c.y + Math.sin(c.el) * d, c.z + Math.cos(c.az) * Math.cos(c.el) * d); C.lookAt(c.x, c.y, c.z);
  C.aspect = W / H; C.near = Math.max(0.05, d * 0.1); C.far = d + 9; C.setViewOffset(W, H, parado || V.centrada ? 0 : -W * 0.17, parado && !V.centrada ? H * 0.15 : 0, W, H); C.updateMatrixWorld(); uSolVista.value.copy(SOL).transformDirection(C.matrixWorldInverse);
}
function paso(dt) { vida += dt; uTiempo.value = vida; camara(vida); for (const f of sigue) f(dt, vida); }
window.__plato = {
  lista: false,
  async poner(n) { V = await ESCENAS[n](); R.setPixelRatio(1); R.setSize(innerWidth, innerHeight, false); paso(0); R.render(E, C); this.lista = true; return V.dura; },
  cuadro(dt) { R.render(E, C); const s = R.domElement.toDataURL("image/jpeg", 0.95); for (let i = 0; i < 2; i++) paso(dt / 2); return s; },
  /** Un recorte sin fondo y a escala: devuelve la imagen y cuántos metros reales mide de ancho. */
  async recorte(n, giro, el = 0.12) { const O = { microscopio: () => pieza(I + "microscopio-demo/microscopio-deluxe.glb", { quitar: MICRO, giro, e: 1, sombra: 0 }), mechero: async () => { const c = await pieza(M + "mechero/mechero-deluxe.glb", { quitar: [...MECHERO, "mechero_caja_cerillos", "mechero_llave_gas", "mechero_manguera"], giro, e: 1, sombra: 0 }); prende(c, () => 1); return c; }, separacion: async () => { const g = new THREE.Group(), antes = new Set(E.children); await equipoSeparar(0, 1.34, 0); for (const o of [...E.children]) if (!antes.has(o)) { if (o.sombra) o.sombra.visible = false; g.add(o); } E.add(g); g.k = GRANDE * 0.72; return g; } }; const c = await O[n](); sigue.forEach((f) => f(1, 1)); E.traverse((o) => { if (o.isSprite) o.visible = false; }); const b = new THREE.Box3().setFromObject(c), m = (n === "mechero" && (b.max.y += 0.135), b.getCenter(new THREE.Vector3())), h = (b.max.y - b.min.y) * 1.12, H = innerHeight, d = 40; V = {}; C.fov = 2 * Math.atan(h / 2 / d) * 180 / Math.PI; C.near = 30; C.far = 50; C.position.set(m.x, m.y + Math.sin(el) * d, m.z + Math.cos(el) * d); C.lookAt(m); C.aspect = innerWidth / H; C.clearViewOffset(); C.updateProjectionMatrix(); C.updateMatrixWorld(); uSolVista.value.copy(SOL).transformDirection(C.matrixWorldInverse); sigue.forEach((f) => f(0.1, 1.4)); R.setPixelRatio(1); R.setSize(innerWidth, H, false); R.render(E, C); return { metros: h / (c.k || 1) * innerWidth / H, png: R.domElement.toDataURL("image/png") }; },
};
