// PROPUESTA B · LA MESA DE LOS MUNDOS. El laboratorio de día y, en su mesa, cuatro islas en miniatura: una por materia, con sus temas vivos en el terreno.
// Primero se ve la mesa entera; se toca una isla y la cámara baja a ella. En el celular se empieza ya dentro de una isla. Todo en metros del cuarto.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { crearTaller, crearEscena, crearTapado } from "../escenas.js";
import { crearTemplo } from "../../pagina/templo.js";
import { crearCuarto, MESA, REPISA } from "../../pagina/cuarto.js";
import { caja, torno, bola, pinta } from "../../pagina/formas.js";
import { suave } from "../../pagina/ritmo.js";

const R = 0.212, ALTURA = 0.05, SUELO = MESA + ALTURA, TINTA = { value: new THREE.Color("#1d1712") }, LUGAR = [[-0.665, 1.29], [-0.222, 1.42], [0.222, 1.29], [0.665, 1.42]];
const COLOR = { biologia: ["#74cf7c", "#25b0a0"], fisica: ["#8fb9f2", "#3d7de0"], quimica: ["#c3a8f2", "#8a55e0"], historia: ["#2ba6c6", "#ff7350"] };
//             dónde va cada tema listo en su isla (x, z) y de qué tamaño
const SITIOS = { biologia: [[0, -0.07, 0.15], [-0.092, 0.085, 0.142], [0.088, 0.088, 0.142]], fisica: [[0, -0.085, 0.165], [-0.098, 0.066, 0.145], [0.094, 0.07, 0.145]], quimica: [[0, -0.085, 0.148], [-0.122, 0.06, 0.135], [0.0, 0.09, 0.135], [0.118, 0.062, 0.12]], historia: [[0, 0, 0.196]] };

export async function crear({ E, D, S }) {
  const imagenes = new THREE.TextureLoader(), nombres = ["frente", "luz", "sol", "cielo", "arboles", "patio"], mapas = Object.fromEntries((await Promise.all(nombres.map((n) => imagenes.loadAsync(new URL(`../../pagina/horneado/${n}.webp`, import.meta.url).href)))).map((t, i) => { t.flipY = false; t.anisotropy = 4; if (nombres[i] !== "sol") t.colorSpace = THREE.SRGBColorSpace; return [nombres[i], t]; }));
  const cuarto = crearCuarto({ tinta: TINTA, mapas }); E.add(cuarto.grupo); for (const o of cuarto.enseres) o.visible = false; const lugares = [], titulos = [], islas = [];
  D.materias.forEach((M, i) => {
    const g = new THREE.Group(), [x, z] = LUGAR[i], [suelo, fuerte] = COLOR[M.id], T = crearTaller({ tinta: TINTA, grosor: 0.0009 }), hist = M.id === "historia"; g.position.set(x, SUELO, z); E.add(g); islas.push({ grupo: g, x, z, T });
    // el terreno: una rebanada con su orilla irregular, sobre una base redonda
    const orilla = (a) => 1 + 0.022 * Math.sin(a * 5 + i) + 0.014 * Math.sin(a * 9 + i * 2), tierra = new THREE.CylinderGeometry(R, R * 0.9, 0.032, 56, 2).translate(0, -0.016, 0), p = tierra.attributes.position; for (let j = 0; j < p.count; j++) { const a = Math.atan2(p.getZ(j), p.getX(j)), k = orilla(a); p.setX(j, p.getX(j) * k); p.setZ(j, p.getZ(j) * k); } tierra.computeVertexNormals();
    const F = [pinta(tierra, suelo), torno([[0, -ALTURA], [R * 1.02, -ALTURA], [R * 1.02, -ALTURA + 0.012], [R * 0.93, -0.028], [0, -0.028]], "#2f3947", 0, 0, 0, 48)];
    if (M.id === "biologia") for (let j = 0; j < 16; j++) { const a = j * 2.4, q = R * (0.5 + 0.42 * ((j * 7) % 10) / 10); if (Math.sin(a) > 0.3) continue; F.push(bola(q * Math.cos(a), 0.008, q * Math.sin(a), 0.011 + 0.004 * (j % 3), j % 2 ? "#3aa35c" : "#2f8f53", 7)); }
    if (M.id === "fisica") for (const [a, b] of [[-0.03, 0.02], [0.03, 0.12], [-0.03, 0.13]]) F.push(caja(a, 0.003, b, 0.05, 0.006, 0.02, "#dfeafc"));
    if (M.id === "quimica") for (let j = 0; j < 9; j++) { const a = Math.PI + 0.35 + j * 0.31, q = R * 0.86, h = 0.02 + 0.018 * (j % 3); F.push(pinta(new THREE.ConeGeometry(0.008, h, 5).rotateZ(0.3 * Math.cos(j)).translate(q * Math.cos(a), h / 2, q * Math.sin(a)), j % 2 ? "#8a55e0" : "#ff8fc7")); }
    T.pieza(g, F.map((f) => (f.index ? f : mergeGeometries([f]))));
    titulos.push([x, SUELO + 0.2, z]); const pon = (t, x0, z0, w, h, cosa, mas) => { cosa.grupo.position.set(x0, 0, z0); g.add(cosa.grupo); lugares.push({ tema: t, materia: i, cosa, caja: [[-w / 2, 0], [w / 2, h]].flatMap(([a, b]) => [[x + x0 + a, SUELO + b, z + z0], [x + x0 + a, SUELO, z + z0 + (mas.abajo ? w * 0.3 : 0)]]), ...mas }); };
    M.temas.filter((t) => t.listo).forEach((t, j) => { const [a, b, e] = SITIOS[M.id][j], c = crearEscena(t.escena, T); c.grupo.scale.setScalar(e); pon(t, a, b, e * (c.ancho === 2 ? 1.85 : 0.96), e * (hist ? 0.68 : t.escena === "luna" ? 1.08 : 0.96), c, { grande: c.ancho === 2, abajo: b > 0, maximo: M.id === "quimica" && b > 0 ? 96 : 146 }); });
    const F2 = M.temas.filter((t) => !t.listo); F2.forEach((t, j) => { const n = F2.length, a = Math.PI * (1.0 + 1.0 * (j + 0.5) / n), q = R * 0.84, canal = t.corto === "El canal de Xochimilco", c = crearTapado(T, { color: canal ? "#ff5fa2" : fuerte, ancho: 0.05, alto: 0.034 + 0.012 * (j % 3), semilla: j * 2.1 + i, asoma: canal ? [caja(0.032, 0.008, 0.008, 0.036, 0.008, 0.02, "#ffd23e")] : [] }); pon(t, q * Math.cos(a), q * Math.sin(a) * 0.98, 0.06, 0.05, c, {}); });
  });
  // un tapete liso: junta los cuatro mundos y deja la mesa sin sombras de cosas que no están
  const tapete = crearTaller({ tinta: TINTA, grosor: 0.0012 }), base = new THREE.Group(); E.add(base); tapete.pieza(base, [caja(0, MESA + 0.003, 1.34, 1.786, 0.006, 0.946, "#4a5a74")]); tapete.pieza(base, LUGAR.map(([x, z]) => pinta(new THREE.CylinderGeometry(R * 1.02, R * 1.02, 0.001, 40).translate(x + 0.008, MESA + 0.0068, z + 0.03), "#38455b")), { tintada: false }); islas.push({ grupo: base, T: tapete });
  const cargador = new GLTFLoader(); cargador.setMeshoptDecoder(MeshoptDecoder); const h = lugares.find((L) => L.tema.escena === "templo"); if (h) { let modelo = null; try { modelo = (await cargador.loadAsync(new URL("../../pagina/modelos/templo.glb", import.meta.url).href)).scene; } catch (e) { console.error(e); } h.cosa.vive.poner(crearTemplo({ ancho: 0.78, tinta: TINTA, modelo })); }

  return {
    lugares, titulos, letra: 0, inicio: (ancha) => (ancha ? -1 : 0), elegir: true,
    vista({ tema, materia, ancha }) {
      if (tema) { const L = lugares.find((l) => l.tema === tema), [a, , b] = L.caja, w = Math.max(b[0] - a[0], 0.15); return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, z: a[2], w: w * 1.3, h: Math.max(b[1] - a[1], 0.12) * 1.45, el: 0.42, az: 0.12 }; }
      if (materia < 0) return { x: 0, y: SUELO + 0.05, z: 1.34, w: 1.86, h: 0.86, el: 0.46 };
      const I = islas[materia]; return ancha ? { x: I.x, y: SUELO + 0.075, z: I.z, w: 0.62, h: 0.42, el: 0.52 } : { x: I.x, y: SUELO + 0.05, z: I.z, w: 0.455, h: 0.56, el: 0.7 };
    },
    arriba: (m, ancha) => (ancha && m >= 0 ? -1 : undefined), pestanas: () => true, conRotulo: (i, m) => m < 0, seVe: (L, m) => L.materia === m, dibuja: () => true,
    avanzar({ u, dt, vida }) {
      const q = suave(u / 0.8); cuarto.grupo.visible = q > 0; cuarto.prender([q, q, q, q], 0); cuarto.avanzar(dt, vida); for (const I of islas) { I.grupo.visible = q > 0; I.T.luz.value.setScalar(q); }
      if (S && u < 1) for (const A of S.actores) { const P = A.piedra.material.uniforms.uPiso.value, e = suave(u / 0.1), y = A.def.columna.y; P.set((y - 0.36) * (1 - e) + (REPISA - 0.03) * e, (y - 0.07) * (1 - e) + (REPISA - 0.028) * e); }
    },
  };
}
