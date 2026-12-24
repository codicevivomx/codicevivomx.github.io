// Maqueta del Templo Mayor, etapa VII. Todas las medidas, en metros, son de historia/tenochtitlan/datos.json (elemento «templo_mayor») y se acomodan
// como en historia/tenochtitlan/maqueta.py. Frente al poniente: aquí es +z, así que el norte (Tláloc) queda a la izquierda de quien lo mira.
// Su «pop» no es de globo: se construye. Cada cuerpo sube de adentro del anterior y se asienta con peso.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { uSolVista } from "../interactivos/kit/npr.js";
import { caja, pinta, VS, FS } from "./formas.js";

// 45 m son el total, de la plaza a la punta de las capillas: 1.1 de plataforma, 33.2 de cuerpos y 10.7 de capilla. Van adelante, al borde de las gradas
const NS = 78, EP = 83.6, ALTO = 33.2, CUERPOS = 4, MENOS = 0.14, PL = { alto: 1.1, frente: 16, pasillo: 2.4, gradas: 4, huella: 0.35, largo: 44 }, ESC = { ancho: 16, separa: 2, sale: 9, alfarda: 2, sobre: 0.5 }, CAP = { lado: 14, x: 9, z: 9.175, muro: 6, puerta: 4, cornisa: 0.5, techo: 3, almena: 1.2, cada: 2 };
// color con fuente solo en las capillas: roja la del sur; la del norte, estuco blanco con franjas azules. Lo demás es estuco o piedra, sin adornos
const ESTUCO = "#ccd4df", PIEDRA = "#8d97a6", CLARA = "#b9c2ce", BLANCO = "#f6f9fc", ROJO = "#c8342f", AZUL = "#2f6fd0", HUECO = "#1b222c";
export const MAQUETA = { ancho: NS + 2 * PL.pasillo, alto: PL.alto + ALTO + CAP.muro + CAP.cornisa + CAP.techo + CAP.almena, fondo: EP + PL.frente + PL.pasillo };
const PELDANOS = 26;      // shortcut: son 110 a 0.4 m; a este tamaño no se distinguen y vibrarían. Subirlo si la maqueta se ve de cerca

const cara = (a, b, c, d, color) => pinta(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute([a, b, c, a, c, d].flat(), 3)), color);
/** Las etapas de la obra, de abajo hacia arriba: [desde qué altura sube, formas]. */
function etapas() {
  const y0 = PL.alto, h = ALTO / CUERPOS, cima = y0 + ALTO, f = EP / 2, L = [];
  L.push([0, [caja(0, y0 / 2, (PL.frente - PL.pasillo) / 2, NS + 2 * PL.pasillo, y0, EP + PL.frente + PL.pasillo, CLARA), ...[1, 2, 3].map((g) => { const a = y0 * (PL.gradas - g) / PL.gradas; return caja(0, a / 2, f + PL.frente + (g - 0.5) * PL.huella, PL.largo, a, PL.huella, PIEDRA); })]]);
  // la sombra de contacto al pie de cada cuerpo los separa también del lado de la luz
  for (let i = 0; i < CUERPOS; i++) { const g = caja(0, y0 + h * (i + 0.5), 0, NS * (1 - MENOS * i), h, EP * (1 - MENOS * i), ESTUCO), p = g.attributes.position, c = g.attributes.color; for (let j = 0; j < p.count; j++) if (p.getY(j) < y0 + h * (i + 0.5)) c.setXYZ(j, c.getX(j) * 0.56, c.getY(j) * 0.62, c.getZ(j) * 0.74); L.push([y0 + h * i, [g]]); }
  const zPie = f + ESC.sale, zCima = f * (1 - MENOS * (CUERPOS - 1)), dy = ALTO / PELDANOS, dz = (zPie - zCima) / PELDANOS, gradas = [];
  for (const s of [-1, 1]) {
    const xc = s * (ESC.separa + ESC.ancho) / 2, a = xc - ESC.ancho / 2 + ESC.alfarda, b = xc + ESC.ancho / 2 - ESC.alfarda;
    for (let i = 0; i < PELDANOS; i++) { const y = y0 + dy * i, z = zPie - dz * i; gradas.push(cara([a, y, z], [b, y, z], [b, y + dy, z], [a, y + dy, z], PIEDRA), cara([a, y + dy, z], [b, y + dy, z], [b, y + dy, z - dz], [a, y + dy, z - dz], CLARA)); }
    for (const x of [a - ESC.alfarda, b]) {      // alfarda: un prisma que sigue la pendiente, con su cabeza de serpiente al pie
      const X = x + ESC.alfarda, t = ESC.sobre + dy, p = [[y0, zPie + 0.6], [y0 + t, zPie + 0.6], [cima + ESC.sobre, zCima], [y0, zCima]], q = (i, w) => [w, ...p[i]];
      gradas.push(cara(q(0, x), q(0, X), q(1, X), q(1, x), ESTUCO), cara(q(1, x), q(1, X), q(2, X), q(2, x), ESTUCO), cara(q(3, x), q(0, x), q(1, x), q(2, x), ESTUCO), cara(q(0, X), q(3, X), q(2, X), q(1, X), ESTUCO), caja((x + X) / 2, y0 + 0.7, zPie + 1.2, 1.7, 1.4, 2.1, PIEDRA));
    }
  }
  L.push([y0, gradas]);
  for (const s of [-1, 1]) {
    const w = CAP.lado, x = s * CAP.x, zc = CAP.z, zf = zc + w / 2, y1 = cima + CAP.muro + CAP.cornisa, y2 = y1 + CAP.techo, c = s > 0 ? ROJO : BLANCO, e = 0.06, F = [];
    F.push(caja(x, cima + CAP.muro / 2, zc, w, CAP.muro, w, c), caja(x, y1 - CAP.cornisa / 2, zc, w + 1, CAP.cornisa, w + 1, ESTUCO), caja(x, (y1 + y2) / 2, zc, w, CAP.techo, w, c), caja(x, cima + CAP.puerta / 2, zf, CAP.puerta, CAP.puerta, 0.3, HUECO));
    if (s < 0) for (let i = 0; i < w / CAP.cada; i++) for (const [a, b] of [[cima, y1 - CAP.cornisa], [y1, y2]]) {      // franjas de 1 m cada 2, al frente y a los lados
      const u = -w / 2 + 0.5 + i * CAP.cada, x0 = x + u, z0 = zc + u, xi = x - w / 2 - e, xd = x + w / 2 + e, tapa = a === cima && Math.abs(u + 0.5) < CAP.puerta / 2 ? cima + CAP.puerta : a;
      F.push(cara([x0, tapa, zf + e], [x0 + 1, tapa, zf + e], [x0 + 1, b, zf + e], [x0, b, zf + e], AZUL), cara([xi, a, z0], [xi, a, z0 + 1], [xi, b, z0 + 1], [xi, b, z0], AZUL), cara([xd, a, z0 + 1], [xd, a, z0], [xd, b, z0], [xd, b, z0 + 1], AZUL));
    }
    for (let i = 0; i < 7; i++) { const u = (i - 3) * CAP.cada; for (const z of [zf - 0.25, zc - w / 2 + 0.25]) F.push(caja(x + u, y2 + CAP.almena / 2, z, 1, CAP.almena, 0.5, ESTUCO)); if (i && i < 6) for (const l of [-1, 1]) F.push(caja(x + l * (w / 2 - 0.25), y2 + CAP.almena / 2, zc + u, 0.5, CAP.almena, 1, ESTUCO)); }
    L.push([cima, F]);
  }
  return L;
}
export const ETAPAS = ["plataforma", "cuerpo_1", "cuerpo_2", "cuerpo_3", "cuerpo_4", "escalinata", "capilla_norte", "capilla_sur"];

export const TOPE = 3000;      // triángulos que puede traer el modelo de G
/** El modelo de G en lugar de estas formas. Pide un objeto por etapa, con los nombres de ETAPAS, en metros reales y con el color en los vértices o en el material. */
function deModelo(modelo) {
  modelo.updateWorldMatrix(true, true); let suma = 0;
  const L = ETAPAS.map((n) => {
    const o = modelo.getObjectByName(n), F = []; if (!o) throw new Error(`maqueta: falta «${n}»`);
    o.traverse((m) => {
      if (!m.isMesh) return; const q = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry, g = new THREE.BufferGeometry(), c = q.attributes.color, base = m.material.color || new THREE.Color(1, 1, 1), N = q.attributes.position.count, v = new THREE.Vector3(), pos = [], col = [];
      for (let i = 0; i < N; i++) { pos.push(...v.fromBufferAttribute(q.attributes.position, i).applyMatrix4(m.matrixWorld).toArray()); col.push(base.r * (c ? c.getX(i) : 1), base.g * (c ? c.getY(i) : 1), base.b * (c ? c.getZ(i) : 1)); }
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)).setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); suma += N / 3; F.push(g);
    });
    if (!F.length) throw new Error(`maqueta: «${n}» no trae malla`); let y = Infinity; for (const g of F) { g.computeBoundingBox(); y = Math.min(y, g.boundingBox.min.y); } return [y, F];
  });
  if (suma > TOPE) throw new Error(`maqueta: ${suma} triángulos, el tope es ${TOPE}`); return L;
}

/** ancho: cuánto mide de lado a lado, en metros de la escena · modelo: el de G, si ya está. Una sola malla (y su contorno); cada etapa se mueve en el sombreador. */
export function crearTemplo({ ancho, tinta, modelo = null }) {
  const k = ancho / MAQUETA.ancho, partes = (modelo ? deModelo(modelo) : etapas()).map(([base, F], i) => { const g = mergeGeometries(F.map((q) => { const n = q.index ? q.toNonIndexed() : q; n.computeVertexNormals(); return n; })), n = g.attributes.position.count; g.setAttribute("aObra", new THREE.Float32BufferAttribute(Array.from({ length: n }, () => [i, base * k]).flat(), 2)); return g; });
  const g = mergeGeometries(partes).scale(k, k, k).translate(0, 0, -(PL.frente - PL.pasillo) / 2 * k), uObra = { value: ETAPAS.map(() => 0) }, luz = { value: new THREE.Color(1, 1, 1) };
  const vs = "attribute vec2 aObra; uniform float uObra[8];\n" + VS.replace("vec4 mv = modelViewMatrix * vec4(position, 1.0);", "float s = uObra[int(aObra.x + 0.5)]; vec3 p = position; p.y = aObra.y + (p.y - aObra.y) * s; p.xz *= 1.0 - 0.16 * (s - 1.0); if (s < 0.01) p = vec3(0.0); vec4 mv = modelViewMatrix * vec4(p, 1.0);");
  const mat = (grosor) => new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: FS, side: grosor ? THREE.BackSide : THREE.FrontSide, uniforms: { uSol: uSolVista, uLuz: luz, uTinta: tinta, uGrosor: { value: grosor }, uObra } });
  const grupo = new THREE.Group(), filo = new THREE.Mesh(g, mat(0.0011)), malla = new THREE.Mesh(g, mat(0)); filo.frustumCulled = malla.frustumCulled = false; grupo.add(filo, malla);
  // la puerta de la capilla del sur, y desde dónde se le ve de frente: por ahí entra la cámara. La misma en las dos maquetas
  const z = CAP.z + CAP.lado / 2 - (PL.frente - PL.pasillo) / 2, puerta = (y, d) => new THREE.Vector3(CAP.x, PL.alto + ALTO + y, z + d).multiplyScalar(k);
  return { grupo, filo, luz, puerta: [puerta(2, 0), puerta(3.4, 17)], alto: MAQUETA.alto * k, ancho, fondo: MAQUETA.fondo * k, obra: uObra.value, triangulos: g.attributes.position.count / 3 };
}
