// cucharadita.mjs — La cucharadita de «La sal que ya no se ve», escrita con código (sin Blender): node cucharadita.mjs → ../cucharadita.glb
// Una media esfera de 5 mL (radio 13.4 mm: 2/3·π·r³) con pared de 0.8 mm y un mango de tira de acero. En metros; el centro de la media esfera
// queda en el origen, con la boca hacia +y y el mango hacia +x, al ras de la boca. Los triángulos los baja gltfpack en armar-paquetes.mjs.
import { writeFileSync } from "node:fs";
import * as THREE from "../../../interactivos/microscopio-demo/vendor/three.module.min.js";
export const HUECO = 0.0134, PARED = 0.0008, MANGO = { de: 0.0128, a: 0.094, ancho: 0.0074, grueso: 0.0012 };

/** el perfil de la media esfera: por fuera, el canto y por dentro */
function pala(lados = 44, pasos = 12) {
  const R = HUECO + PARED, p = []; for (let i = 0; i <= pasos; i++) { const a = -Math.PI / 2 + i / pasos * Math.PI / 2; p.push(new THREE.Vector2(Math.max(1e-6, R * Math.cos(a)), R * Math.sin(a))); }
  const dentro = []; for (let i = pasos; i >= 0; i--) { const a = -Math.PI / 2 + i / pasos * Math.PI / 2; dentro.push(new THREE.Vector2(Math.max(1e-6, HUECO * Math.cos(a)), HUECO * Math.sin(a))); }
  return [new THREE.LatheGeometry(p, lados), new THREE.LatheGeometry([p.at(-1), dentro[0]], lados), new THREE.LatheGeometry(dentro, lados)];
}
/** el mango: tira plana con la punta redonda y un hoyo para colgarla */
function mango() {
  const { de, a, ancho, grueso } = MANGO, m = ancho / 2, f = new THREE.Shape(); f.moveTo(de, -m); f.lineTo(a - m, -m); f.absarc(a - m, 0, m, -Math.PI / 2, Math.PI / 2, false); f.lineTo(de, m); f.closePath();
  const h = new THREE.Path(); h.absarc(a - m, 0, 0.0019, 0, Math.PI * 2, true); f.holes.push(h);
  return new THREE.ExtrudeGeometry(f, { depth: grueso, bevelEnabled: false, curveSegments: 14 }).rotateX(-Math.PI / 2).translate(0, -grueso, 0);
}
function unir(gs) {
  const pos = [], nor = [], idx = []; for (const g of gs) { const k = pos.length / 3, n = g.attributes.position.count; pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); if (g.index) for (const i of g.index.array) idx.push(k + i); else for (let i = 0; i < n; i++) idx.push(k + i); } return { pos, nor, idx };
}
function escribirGlb(ruta) {
  const partes = [], vistas = [], acc = []; let largo = 0;
  const vista = (d, target) => { const b = Buffer.from(d.buffer, d.byteOffset, d.byteLength), r = (4 - b.length % 4) % 4; vistas.push({ buffer: 0, byteOffset: largo, byteLength: b.length, target }); partes.push(b, Buffer.alloc(r)); largo += b.length + r; return vistas.length - 1; };
  const g = unir([...pala(), mango()]), p = new Float32Array(g.pos), min = [9, 9, 9], max = [-9, -9, -9]; for (let i = 0; i < p.length; i++) { min[i % 3] = Math.min(min[i % 3], p[i]); max[i % 3] = Math.max(max[i % 3], p[i]); }
  acc.push({ bufferView: vista(p, 34962), componentType: 5126, count: p.length / 3, type: "VEC3", min, max }, { bufferView: vista(new Float32Array(g.nor), 34962), componentType: 5126, count: p.length / 3, type: "VEC3" }, { bufferView: vista(new Uint16Array(g.idx), 34963), componentType: 5123, count: g.idx.length, type: "SCALAR" });
  const j = { asset: { version: "2.0", generator: "Amoxtli · cucharadita.mjs" }, scene: 0, scenes: [{ nodes: [0] }], nodes: [{ name: "cucharadita", children: [1] }, { name: "cucharadita_cuerpo", mesh: 0 }],
    meshes: [{ primitives: [{ attributes: { POSITION: 0, NORMAL: 1 }, indices: 2, material: 0, mode: 4 }] }], materials: [{ name: "acero", doubleSided: true, extras: { cv_tipo: "toon", cv_hex: "C9CED6" }, pbrMetallicRoughness: { baseColorFactor: [0.58, 0.62, 0.68, 1], metallicFactor: 0, roughnessFactor: 0.6 } }],
    accessors: acc, bufferViews: vistas, buffers: [{ byteLength: largo }] };
  let t = Buffer.from(JSON.stringify(j)); t = Buffer.concat([t, Buffer.alloc((4 - t.length % 4) % 4, 32)]); const bin = Buffer.concat(partes), cab = Buffer.alloc(20), c2 = Buffer.alloc(8);
  [0x46546c67, 2, 28 + t.length + bin.length, t.length, 0x4e4f534a].forEach((v, i) => cab.writeUInt32LE(v, i * 4)); c2.writeUInt32LE(bin.length, 0); c2.writeUInt32LE(0x004e4942, 4); writeFileSync(ruta, Buffer.concat([cab, t, c2, bin])); return { triangulos: g.idx.length / 3, bytes: 28 + t.length + bin.length };
}
console.log("cucharadita.glb", escribirGlb(new URL("../cucharadita.glb", import.meta.url)));
