// Ninguna pieza atraviesa su manta: al armarse la portada, al regresar, en el salón y al asomarse. Sin Chrome: node plantilla/pagina/pruebas/probar-mantas.mjs
// Corre la escena de verdad con un dibujador de mentiras y cuenta, cuadro por cuadro, los puntos de cada instrumento que quedan delante de su tela.
// Con un caso corre solo ese; con carpeta guarda además sus cuadros: ... probar-mantas.mjs entrada carpeta 6.2 8.0   (desde, hasta)
const CASOS = ["entrada", "entrada-30", "entrada-20", "entrada-b", "entrada-c", "entrada-d", "regreso-balanza", "regreso-estereoscopio", "salon"];
if (!process.argv[2]) {      // todos, de cuatro en cuatro
  let mal = 0; const cola = [...CASOS], yo = fileURLToPath(import.meta.url), uno = () => { const c = cola.shift(); return c && new Promise((r) => { let s = ""; const h = spawn(process.execPath, [yo, c]); h.stdout.on("data", (d) => { s += d; }); h.stderr.on("data", (d) => { s += d; }); h.on("close", (n) => { if (n) mal++; process.stdout.write(s); r(uno()); }); }); };
  await Promise.all([uno(), uno(), uno(), uno()]); console.log(mal ? mal + " casos con fallas" : "TODO BIEN"); process.exit(mal ? 1 : 0);
}
import { registerHooks } from "node:module";
import { writeFileSync, mkdirSync } from "node:fs";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
const V = new URL("../../interactivos/microscopio-demo/vendor/", import.meta.url).href, REAL = V + "three.module.min.js", CARGA = V + "addons/loaders/GLTFLoader.js", mod = (t) => "data:text/javascript," + encodeURIComponent(t);
// three, con un dibujador que no dibuja y archivos leídos del disco
const TRES = mod(`export * from "${REAL}"; import * as T from "${REAL}";
export class WebGLRenderer { constructor() { this.info = { memory: {}, render: {} }; this.capabilities = { getMaxAnisotropy: () => 1 }; this.domElement = {}; } getContext() { return null; } setPixelRatio() {} getPixelRatio() { return 1; } setSize() {} setClearColor() {} setScissor() {} setScissorTest() {} render() {} compile() {} async compileAsync() {} }
export class TextureLoader extends T.Loader { async loadAsync() { return new T.Texture(); } load(u, si) { const t = new T.Texture(); si?.(t); return t; } }`);
const GLTF = mod(`import { GLTFLoader as G } from "${CARGA}"; import { readFileSync } from "node:fs"; import { fileURLToPath } from "node:url";
export class GLTFLoader extends G { async loadAsync(u) { const b = readFileSync(fileURLToPath(u)); return this.parseAsync(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength), ""); } }`);
registerHooks({ resolve: (s, c, n) => s === "three" ? { url: TRES, shortCircuit: true } : s === "three/addons/loaders/GLTFLoader.js" ? { url: GLTF, shortCircuit: true } : s.startsWith("three/addons/") ? { url: V + "addons/" + s.slice(13), shortCircuit: true } : n(s, c) });
const nada = () => new Proxy(function () {}, { get: (_, k) => k === Symbol.toPrimitive ? () => 0 : nada(), apply: () => nada(), set: () => true });
globalThis.self = globalThis.window = globalThis; globalThis.addEventListener ??= () => {}; globalThis.location ??= { search: "", href: "http://localhost/" }; globalThis.document = { createElement: () => ({ style: {}, getContext: (q) => q === "2d" ? nada() : null }), hidden: false }; globalThis.devicePixelRatio = 1; globalThis.innerWidth = +process.env.ANCHO || 433;      // en celular la tela lleva menos nudos: ANCHO=1366 prueba la de PC
 globalThis.innerHeight = 900;
const THREE = await import("three"), { crearEscena } = await import("../escena.js"), { REPOSO } = await import("../elenco.js");

const W = 700, H = 700, marco = { getBoundingClientRect: () => ({ left: 0, top: 0, x: 0, y: 0, width: W, height: H }) };
const nueva = async () => { const S = await crearEscena({ lienzo: { ...marco, width: W, height: H, style: {} }, marco }); await S.cargar(); return S; };

// ---- dibujo por software: un número por punto (0 nada, 1 tela, 2 en adelante las piezas) y su profundidad
const prof = new Float32Array(W * H), quien = new Uint8Array(W * H), luz = new Uint8Array(W * H), cerca = new Float32Array(W * H), detras = new Uint8Array(W * H), rojo = new Uint8Array(W * H), p3 = new THREE.Vector3(), n3 = new THREE.Vector3(), q3 = new THREE.Vector3(), k3 = new THREE.Vector3();
function puntos(m, C) {
  const P = m.geometry.attributes.position, N = m.geometry.attributes.normal, O = m.geometry.attributes.aObra, u = m.material.uniforms || m.userData.u, r = new Float32Array(P.count * 3), ade = u?.uAdelante ? +(process.env.ADELANTE ?? u.uAdelante.value) : 0, g = m.material.uniforms?.uBola ? m.material.uniforms : null;
  for (let i = 0; i < P.count; i++) {
    p3.fromBufferAttribute(P, i);
    if (O && u?.uObra) { const s = u.uObra.value[Math.round(O.getX(i))], b = O.getY(i); if (s < 0.01) p3.set(0, 0, 0); else { p3.y = b + (p3.y - b) * s; } }
    if (g) {      // la misma cuenta de globo.js
      n3.fromBufferAttribute(N, i); q3.copy(p3).applyMatrix4(g.uAPieza.value).sub(g.uCentroGlobo.value); n3.transformDirection(g.uAPieza.value); k3.copy(q3).divide(g.uMitad.value); const l = Math.max(k3.length(), 1e-6); k3.divideScalar(l);
      n3.lerp(k3, g.uBola.value * 0.98).normalize(); const R = g.uRadio.value * (0.8 + 0.2 * Math.min(l, 1)); q3.lerp(k3.multiplyScalar(R), g.uBola.value).addScaledVector(n3, g.uInflado.value).add(g.uCentroGlobo.value); p3.copy(q3).applyMatrix4(g.uDePieza.value);
    }
    p3.applyMatrix4(m.matrixWorld); if (ade) { k3.copy(p3).applyMatrix4(C.matrixWorldInverse); k3.z += ade; k3.applyMatrix4(C.projectionMatrix); } p3.project(C); if (ade) p3.z = k3.z; r[i * 3] = (p3.x + 1) / 2 * W; r[i * 3 + 1] = (1 - p3.y) / 2 * H; r[i * 3 + 2] = p3.z;
  }
  return r;
}
// el recorte de globo.js, punto por punto
const c3 = new THREE.Vector3(); let camara; function seCorta(q, x, y, r, a, b, c, D) { const u = ((x + 0.5 - r[a]) * (r[c + 1] - r[a + 1]) - (r[c] - r[a]) * (y + 0.5 - r[a + 1])) / D, w = ((r[b] - r[a]) * (y + 0.5 - r[a + 1]) - (x + 0.5 - r[a]) * (r[b + 1] - r[a + 1])) / D; if (u < 0 || w < 0 || u + w > 1) return false; c3.set((x + 0.5) / W * 2 - 1, 1 - (y + 0.5) / H * 2, r[a + 2] + u * (r[b + 2] - r[a + 2]) + w * (r[c + 2] - r[a + 2])).unproject(camara); return q.x * c3.x + q.y * c3.y + q.z * c3.z + q.w < 0; }
function pinta(m, id, C) { camara = C;
  const r = puntos(m, C), corte = m.material.corte?.value, I = m.geometry.index, n = I ? I.count : r.length / 3;
  for (let t = 0; t < n; t += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => (I ? I.getX(t + k) : t + k) * 3), x0 = r[a], y0 = r[a + 1], x1 = r[b], y1 = r[b + 1], x2 = r[c], y2 = r[c + 1], D = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0); if (Math.abs(D) < 1e-9) continue;
    if (id > 1 && D > 0 && m.material.side === THREE.FrontSide) continue;      // cara de atrás
    const xa = Math.max(0, Math.ceil(Math.min(x0, x1, x2) - 0.5)), xb = Math.min(W - 1, Math.floor(Math.max(x0, x1, x2) - 0.5)), ya = Math.max(0, Math.ceil(Math.min(y0, y1, y2) - 0.5)), yb = Math.min(H - 1, Math.floor(Math.max(y0, y1, y2) - 0.5)), e = [x1 - x0, y1 - y0, (r[b + 2] - r[a + 2]) * 4000, x2 - x0, y2 - y0, (r[c + 2] - r[a + 2]) * 4000], N = [e[1] * e[5] - e[2] * e[4], e[2] * e[3] - e[0] * e[5], D], claro = 70 + 170 * Math.abs(N[0] * 0.5 + N[1] * 0.6 + N[2] * 0.6) / Math.hypot(...N);
    for (let y = ya; y <= yb; y++) for (let x = xa; x <= xb; x++) {
      if (corte && seCorta(corte, x, y, r, a, b, c, D)) continue; const px = x + 0.5, py = y + 0.5, u = ((px - x0) * (y2 - y0) - (x2 - x0) * (py - y0)) / D, w = ((x1 - x0) * (py - y0) - (px - x0) * (y1 - y0)) / D; if (u < 0 || w < 0 || u + w > 1) continue;
      const z = r[a + 2] + u * (r[b + 2] - r[a + 2]) + w * (r[c + 2] - r[a + 2]), k = y * W + x; if (id === 1 && quien[k] > 1 && z > prof[k] && z < cerca[k]) { cerca[k] = z; detras[k] = D < 0; } if (z < prof[k]) { prof[k] = z; quien[k] = id; luz[k] = claro; }
    }
  }
}
const seVe = (o, raiz) => { if (o.material?.visible === false || !(o.layers.mask & 1)) return false; for (let q = o; q; q = q.parent) { if (!q.visible) return false; if (q === raiz) return true; } return true; };
// la tela vista desde arriba, en cuadritos de 4 mm: hasta dónde llega en cada lugar
const G = 256, PASO = 0.004, techo = new Float32Array(G * G), centro = new THREE.Vector3(), cubo = (x, z) => { const i = Math.round((x - centro.x) / PASO) + G / 2, j = Math.round((z - centro.z) / PASO) + G / 2; return i < 0 || j < 0 || i >= G || j >= G ? -1 : j * G + i; };
function techar(malla) {
  techo.fill(-9); malla.getWorldPosition(centro); const D = malla.geometry.attributes.position, n = Math.sqrt(D.count), P = Array.from({ length: D.count }, (_, i) => new THREE.Vector3().fromBufferAttribute(D, i).applyMatrix4(malla.matrixWorld)), F = 5;
  for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const [a, b, c, d] = [P[j * n + i], P[j * n + i + 1], P[(j + 1) * n + i], P[(j + 1) * n + i + 1]]; for (let u = 0; u <= F; u++) for (let w = 0; w <= F; w++) { const s = u / F, t = w / F, m = (k) => (a[k] * (1 - s) + b[k] * s) * (1 - t) + (c[k] * (1 - s) + d[k] * s) * t, q = cubo(m("x"), m("z")); if (q >= 0) techo[q] = Math.max(techo[q], m("y")); } }
}
/** Lo que se ve de unas mallas y su tela: cuántos puntos la atraviesan (quedan encima de toda la tela, o apenas delante de su cara de afuera) y cuántos asoman por fuera o por debajo de la orilla. */
function mide(mallas, manta, C, limpia = true) {
  if (limpia) { prof.fill(9); quien.fill(0); } detras.fill(0); cerca.fill(9); const nombres = [];
  for (const [m, n] of mallas) if (seVe(m) && m.material.side !== THREE.BackSide) { let i = nombres.indexOf(n); if (i < 0) i = nombres.push(n) - 1; pinta(m, i + 2, C); }
  for (const m of manta.grupo.children) if (m.material.side === THREE.DoubleSide && seVe(m)) pinta(m, 1, C);      // al final: así se sabe qué capa de tela queda justo detrás de la pieza
  const r = { cruza: 0, asoma: 0, de: {} }, me = (z) => C.near * C.far / (C.far - (z + 1) / 2 * (C.far - C.near)), tela = manta.grupo.children.find((m) => m.material.side === THREE.DoubleSide), ade = +(process.env.ADELANTE ?? tela.material.uniforms.uAdelante.value); if (seVe(tela)) techar(tela); else techo.fill(-9);
  for (let k = 0; k < W * H; k++) if (quien[k] > 1) { p3.set(((k % W) + 0.5) / W * 2 - 1, 1 - (Math.floor(k / W) + 0.5) / H * 2, prof[k]).unproject(C); const q = cubo(p3.x, p3.z); if ((q >= 0 && techo[q] > -9 && p3.y > techo[q] + 0.003) || (detras[k] && me(cerca[k]) + ade - me(prof[k]) < 0.04)) { r.cruza++; rojo[k] = 1; const n = nombres[quien[k] - 2]; r.de[n] = (r.de[n] || 0) + 1; } else r.asoma++; } return r;
}
const mallasDe = (raiz, A) => { const L = []; raiz.traverse((o) => { if (!o.isMesh) return; let n = "suelta"; for (let q = o; q && q !== raiz; q = q.parent) if (A?.piezas.some((P) => P.o === q)) { n = q.name; break; } L.push([o, n]); }); return L; };
const COLOR = [[40, 46, 60], [61, 125, 224], [255, 255, 255], [255, 210, 60], [190, 110, 255], [120, 255, 140], [255, 140, 255], [140, 255, 255]];
function foto(ruta) { const b = Buffer.alloc(W * H * 3); for (let k = 0; k < W * H; k++) { const c = rojo[k] ? [255, 0, 0] : COLOR[Math.min(quien[k], 7)], l = quien[k] ? luz[k] / 240 : 1; for (let e = 0; e < 3; e++) b[k * 3 + e] = c[e] * l; } writeFileSync(ruta, Buffer.concat([Buffer.from(`P6 ${W} ${H} 255\n`), b])); }

// ---- los casos
const [soloCaso, carpeta, desde = 0, hasta = 99] = process.argv.slice(2); if (carpeta) mkdirSync(carpeta, { recursive: true });
const NOTA = {}; let mal = 0, reloj = 0;
/** Mide todas las mantas de este cuadro; con carpeta, además lo guarda. */
function cuadro(S, caso) {
  S.dibujar(0); S.E.updateMatrixWorld(true); const foto1 = carpeta && reloj >= +desde && reloj <= +hasta, L = S.actores.filter((A) => A.manta && A.raiz.visible && A.manta.grupo.visible).map((A) => [A.def.id, mallasDe(A.raiz, A), A.manta]);
  for (const k of S.salon?.grupo.visible ? S.salon.secretos : []) if (!k.especial && k.manta.grupo.visible) L.push([k.id, mallasDe(k.pieza), k.manta]);
  for (const [id, m, manta] of L) { const c = caso + " · " + id; (NOTA[c] ||= []).push([reloj, mide(m, manta, S.C)]); }
  if (foto1) { prof.fill(9); quien.fill(0); rojo.fill(0); for (const [, m, manta] of L) mide(m, manta, S.C, false); foto(`${carpeta}/${reloj.toFixed(3)}.ppm`); }
}
const corre = (S, caso, seg, dt, cada) => { for (const fin = reloj + seg; reloj < fin; reloj += dt) { cada?.(); S.avanzar(dt); cuadro(S, caso); } }, va = (n) => soloCaso === n;
// al armarse: con otro viento cada vez (el viento corre mientras se bajan los modelos) y a 60, 30 y 20 cuadros por segundo
for (const [n, dt, tarda] of [["entrada", 1 / 60, 0], ["entrada-30", 1 / 30, 0.7], ["entrada-20", 1 / 20, 0], ["entrada-b", 1 / 60, 1.9], ["entrada-c", 1 / 60, 4.3], ["entrada-d", 1 / 30, 7.7]]) if (va(n)) {
  const S = await nueva(), p = S.actores[0].piezas; S.actores[0].piezas = null; for (let t = 0; t < tarda; t += dt) S.avanzar(dt); S.actores[0].piezas = p; while (S.T < 5.3) S.avanzar(dt); reloj = S.T; corre(S, n, REPOSO + 1 - S.T, dt);
}
// quien regresa: ya armada, y a los 0.7 s se destapa la balanza (o el estereoscopio, otro día)
for (const id of ["balanza", "estereoscopio"]) if (va("regreso-" + id)) { const S = await nueva(), n = "regreso-" + id; S.armar(); reloj = 0; corre(S, n, 0.7, 1 / 60); S.tocar(id); corre(S, n, 2.5, 1 / 60); }
// el viaje al salón con todo tapado, asomarse a las dos del salón y el regreso
if (va("salon")) {
  const S = await nueva(); S.armar(); await S.cargarSalon(); reloj = 0; S.viaje.meta = 0; corre(S, "salon", 0.3, 1 / 60); S.viaje.meta = 1; corre(S, "salon", 3.5, 1 / 60);
  for (const k of S.salon.secretos) if (!k.especial) S.salon.tocar(k.id); corre(S, "salon", 3.5, 1 / 60); S.viaje.meta = 0; corre(S, "salon", 3, 1 / 60);
}
for (const k in NOTA) {
  const cuadros = NOTA[k], L = cuadros.filter(([, r]) => r.cruza > 8), p = L.reduce((m, c) => c[1].cruza > (m?.[1].cruza || 0) ? c : m, null), fin = cuadros.at(-1)[1];
  console.log(`${L.length ? "FALLA " : "bien  "}${k}: ${L.length} de ${cuadros.length} cuadros${p ? `, de ${L[0][0].toFixed(2)} a ${L.at(-1)[0].toFixed(2)} s; el peor ${p[1].cruza} puntos en ${p[0].toFixed(2)} s ${JSON.stringify(p[1].de)}` : ""}; al final asoma ${fin.asoma}`); if (L.length) mal++;
}
process.exitCode = mal ? 1 : 0;
