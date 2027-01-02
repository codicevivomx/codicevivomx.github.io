// Las piezas de «Ver por dentro» en la misma vista que la imagen aprobada: aprobada | dibujo de Diseño con esa cámara | las de C. Con turno.mjs.
//     node foto-dentro.mjs <carpeta> [ligera|alta|deluxe] [vista,vista…]
// Dibuja con la luz y los materiales de dentro.js (el dibujo de Diseño, en amoxtli-reunion/ver-por-dentro), sobre la página viva. No cambia la página.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";
import { cargar, THREE } from "../../manos/fuentes/mano-en-node.mjs";
import { colgar, mover } from "../../../interactivos/microscopio-demo/por-dentro-mueve.js";

const [SAL, NIVEL = "alta", SOLO] = process.argv.slice(2), DISENO = process.env.DISENO || "C:/Users/Gato/Documents/amoxtli-reunion/ver-por-dentro", AQUI = dirname(fileURLToPath(import.meta.url));
mkdirSync(SAL, { recursive: true });
// cámara de cada imagen aprobada, sacada de la posición en pantalla de 5 a 7 puntos conocidos (mm). corte: [imagen, x, y, ancho, alto]
const OB = (/** @type {number} */ y) => ({ p: [33.9, y, 94.1], t: [0, y, 0], fov: 33.3 }), lado = (/** @type {number} */ k) => [["2-cuatro-objetivos", 16 + k * 521, 106, 505, 853]];
const VISTAS = /** @type {Record<string, any>} */ ({
  "1-objetivo-4x": { rev: 0, k: 1, solo: ["obj0"], mias: ["lentes_4x"], ...OB(143.3), alto: 731, corte: lado(0)[0] }, "1-objetivo-10x": { rev: 1, k: 1, solo: ["obj1"], mias: ["lentes_10x"], ...OB(143.3), alto: 731, corte: lado(1)[0] },
  "1-objetivo-40x": { rev: 2, k: 1, solo: ["obj2"], mias: ["lentes_40x"], ...OB(143.3), alto: 731, corte: lado(2)[0] }, "1-objetivo-100x": { rev: 3, k: 1, solo: ["obj3"], mias: ["lentes_100x"], ...OB(143.3), alto: 731, corte: lado(3)[0] },
  "1-resorte-40x": { rev: 2, k: 2, solo: ["res"], mias: ["resorte_40x"], p: [137.62, 162.69, 36.37], t: [-109.63, 128.2, -28.83], corte: ["3-vistas-1-a-4", 1579, 102, 505, 1016] },
  "1-ocular": { rev: 1, k: 0, solo: ["ocular"], mias: ["ocular"], p: [151, 249, -35], t: [0, 303.5, 78], corte: ["4-vistas-5-a-10", 500, 1137, 470, 947] },
  "2-prisma": { rev: 1, k: 0, solo: ["prisma"], mias: ["prisma"], p: [99.19, 224.94, 19.83], t: [-13.89, 214.89, -6.3], corte: ["4-vistas-5-a-10", 15, 1137, 470, 947] },
  // las piezas van 9.3 mm más a la derecha (dentro de la perilla): la cámara se recorre igual
  "3-tornillo-chico": { rev: 1, k: 1, dientes: true, solo: ["chico"], mias: ["chico"], p: [165.81, 83.98, -30.69], t: [46.47, 77.88, -65.36], corre: [9.3, 0, 0], corte: ["3-vistas-1-a-4", 537, 102, 505, 1016] },
  "4-iris": { rev: 1, k: 0, solo: ["cond"], mias: ["lentes_condensador", "iris"], diafragma: 0.35, p: [90, 122.4, 150], t: [0, 113.5, 0], corte: ["4-vistas-5-a-10", 500, 95, 470, 947] },
  // sin imagen aprobada: las hojas, de arriba
  "4-iris-hojas": { rev: 1, k: 1, solo: ["cond"], mias: ["iris"], diafragma: 0.35, p: [35, 190, 45], t: [0, 92, 0] }, "4-iris-hojas-cerrado": { rev: 1, k: 1, solo: ["cond"], mias: ["iris"], diafragma: 0, p: [35, 190, 45], t: [0, 92, 0] },
  // el anillo va 27 mm más abajo sobre el eje del revólver: la cámara se recorre igual
  "4-clic": { rev: 1, k: 1, solo: ["clic"], mias: ["clic"], p: [70.02, 294.89, 7.14], t: [-2.99, 162.28, -22.38], corre: [0, -26.1, -7], corte: ["3-vistas-1-a-4", 1058, 102, 505, 1016] },
  "4-clic-medio": { rev: 1, giro: 0.2, k: 1, solo: ["clic"], mias: ["clic"], p: [70.02, 294.89, 7.14], t: [-2.99, 162.28, -22.38], corre: [0, -26.1, -7] },
  "5-base": { rev: 1, k: 3, solo: ["base"], mias: ["base", "potenciometro_eje"], p: [206.44, 140.9, 187.26], t: [-13.93, 18.1, -39.1], corte: ["4-vistas-5-a-10", 15, 95, 470, 947] },
});
/** las piezas de C donde quedan en ese estado, ya en el mundo: { material, pos, nor }[] */
async function horneado(/** @type {any} */ V) {
  const G = await cargar("interactivos/microscopio-demo/microscopio-alta.glb"), D = await cargar(`interactivos/microscopio-demo/por-dentro-${NIVEL}.glb`), N = colgar(D, (n) => G.getObjectByName(n)), q = new THREE.Quaternion(), rev = V.rev + (V.giro || 0);
  const R = G.getObjectByName("micro_revolver"); R.quaternion.multiply(q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -rev * Math.PI / 2)); G.getObjectByName("micro_perilla_luz").rotation.x = -0.5 * Math.PI * 1.6; mover(N, { micro: V.micro || 0, diafragma: V.diafragma ?? 0.5, rev, luz: true }); G.updateMatrixWorld(true);
  const o = /** @type {any[]} */ ([]), v = new THREE.Vector3(), n = new THREE.Vector3(), M = new THREE.Matrix3(), b64 = (/** @type {number[]} */ a) => Buffer.from(new Float32Array(a).buffer).toString("base64");
  for (const [k, x] of Object.entries(N)) if (x.userData.cv_cuelga_de && V.mias.some((/** @type {string} */ m) => k === "dentro_" + m || (m === "clic" && k === "dentro_clic_anillo"))) x.traverse((/** @type {any} */ m) => { if (!m.isMesh) return; const P = m.geometry.attributes.position, Q = m.geometry.attributes.normal, I = m.geometry.index, p = [], r = []; M.getNormalMatrix(m.matrixWorld); for (let i = 0; i < I.count; i++) { p.push(...v.fromBufferAttribute(P, I.getX(i)).applyMatrix4(m.matrixWorld).toArray()); r.push(...n.fromBufferAttribute(Q, I.getX(i)).applyMatrix3(M).normalize().toArray()); } let u = m; while (!u.name.startsWith("dentro_")) u = u.parent; o.push({ torneado: { dentro_chico_corona_fija: "fija", dentro_chico_corona_sale: "sale", dentro_chico_engrane: "orb", dentro_clic_anillo: "anillo" }[u.name], material: m.material.name.replace("dentro_", ""), prisma: k === "dentro_prisma", pos: b64(p), nor: b64(r) }); });
  return o;
}
const PONER = `(L) => { const D = DN, T = D.THREE, f = (s) => new Float32Array(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer), de = { azulado: "pavon", hoja: "placaIris" }; for (const g of [D.solido, D.vidrio]) for (const o of g.children) o.visible = o.visible && !!o.material?.isMeshBasicMaterial || o === D.reb && o.visible;
  for (const x of L) { const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(f(x.pos), 3)); g.setAttribute("normal", new T.BufferAttribute(f(x.nor), 3)); const v = x.material === "vidrio"; for (const m of v ? [D.M.vidA, x.prisma ? D.M.pri : D.M.vid] : [x.torneado ? D[x.torneado].material : D.M[de[x.material] || x.material]]) { const k = new T.Mesh(g, m); k.raycast = () => {}; k.frustumCulled = false; (v ? D.vidrio : D.solido).add(k); k.renderOrder = v ? (m === D.M.vidA ? 1 : 2) : -50; } if (x.prisma && v) { const a = new T.LineSegments(new T.EdgesGeometry(g, 30), D.aristas.material); a.renderOrder = 3; D.vidrio.add(a); } } __demo.cambio(); return 1; }`;

const A = await arrancar({ raiz: join(AQUI, "..", "..", "..", "interactivos"), salida: SAL, puerto: 8493, gpu: true }), quiere = SOLO ? SOLO.split(",") : null, hechas = []; let mal = 0;
for (const [n, V] of Object.entries(VISTAS)) {
  if (quiere && !quiere.some((q) => n.includes(q))) continue; const alto = V.alto || 872, L = await horneado(V);
  await A.abrir("microscopio-demo/index.html?captura=1&ojos=1&calidad=alta&fuente", { ancho: 433, alto, movil: true, dpr: 2, listo: "window.__demo?.ojos?.()?.P.activa && !__tlahcuilo.cambiando" });
  await A.evalua(`(() => { const D = __demo, E = D.E; E.luz = true; E.intensidad = 0.5; D.objetos().aLaPlatina(); E.laminilla = true; E.lam = 0; E.platina = E.micro = 0; E.diafragma = ${V.diafragma ?? 0.5}; E.rev = E.revVis = ${V.rev}; D.cambio(); D.ojos().verDentro(); return 1; })()`); await A.w(1600);
  await A.evalua(`(() => { const e = document.createElement("style"); e.textContent = ".om-cerca, .om-rotulo, .om-senal, .om-trazos, .om-frase { display: none !important }"; document.head.append(e); return 1; })()`);
  await A.evalua(readFileSync(join(DISENO, "dentro.js"), "utf8") + "; 1");
  const ojo = (/** @type {number[]} */ c) => `__demo.ojos().O.poner({ p: [${V.p.map((/** @type {number} */ x, /** @type {number} */ i) => (x + c[i]) / 1000)}], t: [${V.t.map((/** @type {number} */ x, /** @type {number} */ i) => (x + c[i]) / 1000)}] }); { const c = __demo.tres().camara; c.fov = ${V.fov || 46}; c.updateProjectionMatrix(); } __demo.cambio();`;
  const e1 = await A.evalua(`(() => { try { DN.arma(); DN.modo("A"); DN.verDientes = ${!!V.dientes}; DN.solo(${JSON.stringify(V.solo)}); DN.calla(${V.k}); ${ojo([0, 0, 0])} return "ok"; } catch (e) { return String(e.stack); } })()`); await A.w(700); await A.foto(`${n}-diseno.png`);
  const e2 = await A.evalua(`(() => { try { (${PONER})(${JSON.stringify(L)}); ${ojo(V.corre || [0, 0, 0])} return "ok"; } catch (e) { return String(e.stack); } })()`); await A.w(700); await A.foto(`${n}-c.png`);
  if (e1 !== "ok" || e2 !== "ok") { mal++; console.log("MAL", n, e1, e2); } hechas.push(n); console.log(n);
}
writeFileSync(join(SAL, "vistas.json"), JSON.stringify(Object.fromEntries(Object.entries(VISTAS).map(([n, V]) => [n, V.corte]))));
const er = A.consola.filter((/** @type {string} */ x) => /^ERROR/.test(x)); if (er.length) console.log(er[0].slice(0, 300));
A.cerrar(); process.exit(mal);
