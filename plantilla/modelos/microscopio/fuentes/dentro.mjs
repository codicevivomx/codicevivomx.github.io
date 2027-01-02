// Las piezas de «Ver por dentro», por código (sin Blender): lentes, prisma, engranes del tornillo chico, iris, clic y base.
//     node plantilla/modelos/microscopio/fuentes/dentro.mjs [ligera|alta|deluxe]      escribe interactivos/microscopio-demo/por-dentro-<nivel>.glb
// Formas y medidas: el dibujo aprobado de Diseño (31 dic 2026). Donde su dibujo chocaba con el microscopio, aquí dice «Diseño: …» con lo que traía.
// ESQUEMA: no hay plano interior del modelo de referencia (VE-M5). Tamaño y lugar de las lentes, a ojo para que quepan. Medidas en mm; y hacia arriba.
// Cada grupo cuelga de una parte del microscopio (extras.cv_cuelga_de) y se mueve con ella; lo demás lo mueve por-dentro-mueve.js. Lo revisa medir-dentro.mjs.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { cargar, PLANTILLA, THREE } from "../../manos/fuentes/mano-en-node.mjs";
import { cierra } from "../../kit-instrumentos/fuentes/cambiar-malla.mjs";
import { compactar } from "../../kit-instrumentos/fuentes/compactar-glb.mjs";

const { PI, sin, cos, hypot, atan2, max, min, abs, sqrt, sign, asin, floor } = Math, V3 = THREE.Vector3, Q = THREE.Quaternion;
// vuelta: lados de lo redondo · arco: pasos de la curva de una lente · tubo: lados del cable · paso: puntos por vuelta del resorte y tramos del cable · bisel: pasos · diente: cuánto se puede mover la orilla al adelgazar
const NIVELES = { ligera: { vuelta: 20, arco: 4, tubo: 5, paso: 12, bisel: 0, hoja: 9, diente: 0.03 }, alta: { vuelta: 36, arco: 7, tubo: 8, paso: 18, bisel: 1, hoja: 16, diente: 0.012 }, deluxe: { vuelta: 56, arco: 9, tubo: 10, paso: 26, bisel: 2, hoja: 28, diente: 0.004 } };
const COLOR = { laton: "#e8b02c", acero: "#98a4af", oscuro: "#5b636d", cobre: "#c96a3e", hoja: "#8d969f", azulado: "#6484a6", espejo: "#9aa5b0", vidrio: "#6be0d6", placa: "#1f9a7f", rojo: "#e5484d", azul: "#3b6fe0", negro: "#39405a", lila: "#8d7bf0", blanco: "#f4f6ff" }, METAL = ["laton", "acero", "oscuro", "cobre", "hoja", "azulado", "espejo"];

export async function construye(nivel) {
  const L = NIVELES[nivel], modelo = await cargar("interactivos/microscopio-demo/microscopio-alta.glb");
  // ---- sólidos: listas de triángulos [x, y, z, …] cerradas y con la cara hacia afuera
  const cerrado = (t) => { let v = 0; for (let i = 0; i < t.length; i += 9) v += t[i] * (t[i + 4] * t[i + 8] - t[i + 5] * t[i + 7]) + t[i + 1] * (t[i + 5] * t[i + 6] - t[i + 3] * t[i + 8]) + t[i + 2] * (t[i + 3] * t[i + 7] - t[i + 4] * t[i + 6]); if (v < 0) for (let i = 0; i < t.length; i += 9) for (let e = 0; e < 3; e++) [t[i + 3 + e], t[i + 6 + e]] = [t[i + 6 + e], t[i + 3 + e]];
    // puntos a menos de 0.0015 mm son el mismo; luego cada orilla debe tener su par al revés
    const C = new Map(), ids = [], q = (x) => floor(x / 0.004); for (let i = 0; i < t.length; i += 3) { const p = [t[i], t[i + 1], t[i + 2]]; let id; for (let m = 0; m < 8 && id === undefined; m++) id = (C.get(p.map((x, e) => q(x + (m >> e & 1 ? 0.0015 : -0.0015))).join()) || []).find((j) => abs(t[j] - p[0]) + abs(t[j + 1] - p[1]) + abs(t[j + 2] - p[2]) < 0.0015); if (id === undefined) { id = i; const c = p.map(q).join(); C.has(c) ? C.get(c).push(i) : C.set(c, [i]); } else for (let e = 0; e < 3; e++) t[i + e] = t[id + e]; ids.push(id); }
    const E = new Map(); for (let i = 0; i < ids.length; i += 3) for (let e = 0; e < 3; e++) { const u = ids[i + e], w = ids[i + (e + 1) % 3]; if (u !== w) E.set(u + "|" + w, (E.get(u + "|" + w) || 0) + 1); } for (const [k, n] of E) { const [u, w] = k.split("|"); if (E.get(w + "|" + u) !== n) throw new Error("sólido abierto en " + t.slice(+u, +u + 3)); } return t; };
  const de = (geo) => { const g = geo.index ? geo.toNonIndexed() : geo; return [...g.attributes.position.array]; };
  const mueve = (t, x, y, z) => t.map((v, i) => v + [x, y, z][i % 3]), gira = (t, eje, a) => { const v = new V3(), q = new Q().setFromAxisAngle(new V3(...eje), a), o = []; for (let i = 0; i < t.length; i += 3) o.push(...v.set(t[i], t[i + 1], t[i + 2]).applyQuaternion(q).toArray()); return o; }, aX = (t) => gira(t, [0, 0, 1], -PI / 2), aZ = (t) => gira(t, [1, 0, 0], PI / 2);      // de eje y a eje x · de eje y a eje z
  const plana = (c, h = []) => THREE.ShapeUtils.triangulateShape(c.map((p) => new THREE.Vector2(...p)), h.map((q) => q.map((p) => new THREE.Vector2(...p))));
  /** sólido de torno: contorno cerrado [radio, alto]; con `largo` menor a una vuelta queda partido y con tapas */
  function torno(C, ini = 0, largo = 2 * PI, n = L.vuelta) {
    const t = [], todo = largo > 6.28, N = max(3, Math.ceil(n * largo / (2 * PI))), p = ([r, y], j) => { const a = ini + largo * (todo ? j % N : j) / N; return r < 1e-9 ? [0, y, 0] : [r * sin(a), y, r * cos(a)]; };
    for (let j = 0; j < N; j++) C.forEach((a, i) => { const b = C[(i + 1) % C.length], q = [p(a, j), p(b, j), p(b, j + 1), p(a, j + 1)]; if (b[0] > 1e-9) t.push(...q[0], ...q[1], ...q[2]); if (a[0] > 1e-9) t.push(...q[0], ...q[2], ...q[3]); });
    if (!todo) { const sentido = C.reduce((s, a, i) => { const b = C[(i + 1) % C.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) > 0; for (const f of plana(C)) { const [a, b, c] = f, pos = (C[b][0] - C[a][0]) * (C[c][1] - C[a][1]) - (C[b][1] - C[a][1]) * (C[c][0] - C[a][0]) > 0, g = pos === sentido ? [a, b, c] : [a, c, b]; for (const i of [g[0], g[2], g[1]]) t.push(...p(C[i], 0)); for (const i of g) t.push(...p(C[i], N)); } }
    return cerrado(t);
  }
  const CH = L.bisel ? 1 : 0, chaf = (r0, r1, y0, y1, c) => { c *= CH; const q = c ? [[r1, y0 + c], [r1, y1 - c]] : []; return c ? [[r0, y0], [r1 - c, y0], ...q, [r1 - c, y1], [r0, y1]] : [[r0, y0], [r1, y0], [r1, y1], [r0, y1]]; };
  const cil = (r, h, c = 0.2, r0 = 0) => torno(chaf(r0, r, -h / 2, h / 2, c));
  /** lámina de contorno C con hoyos, de grueso h a lo largo de z, centrada */
  const extr = (C, h, b = 0, hoyos = []) => { const s = new THREE.Shape(C.map((p) => new THREE.Vector2(...p))); for (const q of hoyos) s.holes.push(new THREE.Path(q.map((p) => new THREE.Vector2(...p)))); b = L.bisel ? b : 0; return cerrado(mueve(de(new THREE.ExtrudeGeometry(s, { depth: h - 2 * b, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: L.bisel, steps: 1 })), 0, 0, -h / 2 + b)); };
  const caja = (x, y, z, b = 0.25) => extr([[-x / 2, -y / 2], [x / 2, -y / 2], [x / 2, y / 2], [-x / 2, y / 2]], z, min(b, x / 4, y / 4, z / 4)), en = (x, y, z, ...a) => mueve(caja(...a), x, y, z);
  const circulo = (r, n = L.vuelta, x = 0, y = 0) => Array.from({ length: n }, (_, i) => [x + r * cos(i / n * 2 * PI), y + r * sin(i / n * 2 * PI)]);
  /** tubo por unos puntos, con tapas */
  function tubo(P, r, n, suave = true) {
    const c = suave ? new THREE.CatmullRomCurve3(P.map((p) => new V3(...p))) : Object.assign(new THREE.Curve(), { getPoint: P }), p = new THREE.TubeGeometry(c, n, r, L.tubo).attributes.position, t = [], v = (f, j) => { const i = f * (L.tubo + 1) + j % L.tubo; return [p.getX(i), p.getY(i), p.getZ(i)]; };
    for (let j = 0; j < L.tubo; j++) { for (let f = 0; f < n; f++) t.push(...v(f, j), ...v(f + 1, j), ...v(f + 1, j + 1), ...v(f, j), ...v(f + 1, j + 1), ...v(f, j + 1)); t.push(...c.getPointAt(0).toArray(), ...v(0, j), ...v(0, j + 1), ...c.getPointAt(1).toArray(), ...v(n, j + 1), ...v(n, j)); }
    return cerrado(t);
  }

  // ---- el árbol: pieza(nombre, { material: [sólidos] }, lugar, giro, hijos)
  const pieza = (nombre, mallas = {}, t = [0, 0, 0], q = new Q(), hijos = [], extras) => ({ nombre, mallas, t, q, hijos, extras });
  const grupos = [], cuelga = (nombre, de_, t, q, hijos, extras = {}) => { const p = modelo.getObjectByName(de_); if (!p) throw new Error("no hay " + de_); const M = new THREE.Matrix4().compose(new V3(...t).multiplyScalar(0.001), q, new V3(1, 1, 1)).premultiply(p.matrixWorld.clone().invert()), a = new V3(), b = new Q(), s = new V3(); M.decompose(a, b, s); if (abs(s.x - 1) + abs(s.y - 1) + abs(s.z - 1) > 1e-4) throw new Error(de_ + " trae escala"); grupos.push(pieza(nombre, {}, a.multiplyScalar(1000).toArray(), b, hijos, { cv_cuelga_de: de_, ...extras })); };
  const SIN = new Q(), Y = new V3(0, 1, 0), EJE_R = new V3(0, 0.9659, 0.2588).normalize(), CEN = new V3(0, 171.1, -18.4);      // el eje del revólver

  // ==== 1. Lentes ====
  // curvas sb (abajo, + hacia abajo) y sa (arriba, + hacia arriba), canto e; y = 0 en medio
  const arco = (r, s) => { const o = []; for (let i = 0; i <= L.arco; i++) { const x = r * sin(i / L.arco * PI / 2) , R = (r * r + s * s) / (2 * abs(s) || 1); o.push([x, abs(s) > 0.01 ? sign(s) * (sqrt(max(0, R * R - x * x)) - (R - abs(s))) : 0]); } return abs(s) > 0.01 ? o : [o[0], o.at(-1)]; };
  const lente = (r, sb, sa, e) => ({ vidrio: [torno([...arco(r, sb).map(([x, y]) => [x, -e / 2 - y]), ...arco(r, sa).map(([x, y]) => [x, e / 2 + y]).reverse()])] });
  // aro partido a la mitad, para que se vea el vidrio (así lo aprobó Gato)
  // por dentro va holgado lo que un círculo de pocos lados se mete: así no corta la lente en ningún nivel
  const aro = (ri, re, h, m = "oscuro") => ({ [m]: [torno(chaf(ri / cos(PI * 0.49 / Math.ceil(L.vuelta * 0.49)), re, -h / 2, h / 2, 0.15), PI * 0.62, PI * 0.98)] });
  const PEGA = 0.02;      // entre los dos vidrios de un doblete pegado
  // f: lente sola [radio, alto, sb, sa, canto] · p: doblete pegado [radio, alto, lentes] · d: doblete [radio, alto]. El alto es desde la punta del objetivo
  // Diseño: dobletes de arriba a 17.5 (40×) y 18 (100×). Salían de la punta y cortaban el resorte; aquí caben enteros en la punta y se mueven con ella
  const OBJ = [["4x", "", 28, [["p", 3.3, 2, [[0, 0.4, 1.6], [-0.4, -0.38, 1.4]]], ["p", 5.8, 21, [[0.4, -0.95, 1.5], [0.95, 1, 2.9]]]]], ["10x", "", 37, [["f", 2.7, 1.9, 0.2, 1.7, 0.5], ["d", 4.1, 11], ["d", 5, 20]]], ["40x", "_punta", 43.5, [["f", 1.7, 1.3, 0.1, 1.5, 0.2], ["d", 3.4, 9], ["d", 4.6, 15]]], ["100x", "_punta", 44.3, [["f", 1.3, 1.1, 0.05, 1.25, 0.1], ["f", 2.1, 3.6, -0.5, 1.1, 0.7], ["d", 3.4, 10], ["d", 4.4, 15.8]]]];
  OBJ.forEach(([n, punta, largo, ls], k) => {
    const H = []; let i = 0, j = 0; const l = (g, y) => H.push(pieza(`dentro_${n}_lente_${++i}`, g, [0, y, 0])), a = (g, y) => H.push(pieza(`dentro_${n}_aro_${++j}`, g, [0, y, 0]));
    for (const q of ls) {
      const [que, r, h] = q;
      if (que === "f") { l(lente(r, q[3], q[4], q[5]), h); a(aro(r + 0.05, r + 1, 1.2), h); }
      else if (que === "p") { let y = h; for (const [sb, sa, ce] of q[3]) { const e = ce - sb - sa; l(lente(r, sb, sa, e), y + e / 2 + sb + (y > h ? PEGA : 0)); y += ce; } a(aro(r + 0.05, r + 1.2, y - h + 0.2), (y + h) / 2); }
      else { l(lente(r, r * 0.28, r * 0.28, 0.8), h); l(lente(r, -r * 0.28, r * 0.06, 1.1 + r * 0.56), h + r * 0.56 + 0.55); a(aro(r + 0.05, r + 1.3, r * 0.9 + 2), h + r * 0.3); }
    }
    // cada uno se arma en su lugar de trabajo y se gira a su lugar en el revólver
    const giro = new Q().setFromAxisAngle(EJE_R, k * PI / 2), lugar = (y) => new V3(0, y, 0).sub(CEN).applyQuaternion(giro).add(CEN).toArray();
    cuelga(`dentro_lentes_${n}`, `micro_objetivo_${n}${punta}`, lugar(166.2 - largo), giro, H, { cv_vista: "objetivo" });
    // el resorte del 40× y del 100×, suelto: el del modelo se junta con el cuerpo al vestirlo. Mismo radio, alambre y vueltas; baja hasta la espalda de la punta (la del modelo se le metía 0.3)
    if (punta) { const arriba = n === "40x" ? 148.93 : 148.63, abajo = n === "40x" ? 143.25 : 142.95, al = 0.36, vu = 5, hh = arriba - abajo - 2 * al; cuelga(`dentro_resorte_${n}`, `micro_objetivo_${n}`, lugar(arriba), giro, [], { cv_vista: "resorte", cv_largo_mm: +(arriba - abajo).toFixed(2) }); grupos.at(-1).mallas = { acero: [tubo((t, o = new V3()) => o.set(6.02 * cos(t * vu * 2 * PI), -al - hh * (1 - t), 6.02 * sin(t * vu * 2 * PI)), al, vu * L.paso, false)] }; }
  });
  // condensador de Abbe, dos lentes. Diseño: aros hasta 15; por atrás cortaban el soporte de la platina
  cuelga("dentro_lentes_condensador", "micro_condensador", [0, 91.6, 0], SIN, [pieza("dentro_condensador_lente_1", lente(12.5, 1.2, 4.2, 2), [0, 5.6, 0]), pieza("dentro_condensador_aro_1", aro(12.55, 13.5, 3), [0, 5.6, 0]), pieza("dentro_condensador_lente_2", lente(8.6, 0.3, 4.4, 1.8), [0, 14, 0]), pieza("dentro_condensador_aro_2", aro(8.7, 13.5, 2.4), [0, 14, 0])], { cv_vista: "diafragma" });
  // ocular. Diseño: lente de campo de 10.6 y aros hasta 13; el tubo del ocular mide 10.8 por ahí, así que se angostan
  const aOcular = new Q().setFromUnitVectors(Y, new V3(0, Math.SQRT1_2, Math.SQRT1_2));
  cuelga("dentro_ocular", "micro_ocular", [0, 295.2, 72.2], aOcular, [pieza("dentro_ocular_lente_campo", lente(9.2, 2.95, 0.26, 1.8), [0, -7, 0]), pieza("dentro_ocular_aro_1", aro(9.25, 10.4, 3), [0, -7, 0]), pieza("dentro_ocular_lente_ojo", lente(8.6, 0.3, 3.2, 1.8), [0, 26.4, 0]), pieza("dentro_ocular_aro_2", aro(8.7, 13, 3), [0, 26.4, 0]), pieza("dentro_ocular_aro_campo", aro(7.6, 10.6, 1, "laton"), [0, 9, 0]), pieza("dentro_ocular_puntero", { negro: [en(0, 0, -4.3, 0.5, 0.3, 8.6, 0.1)] }, [0, 9.68, 0])], { cv_vista: "ocular" });
  const GRUPO = +(process.env.GRUPO || 5);      // para subir por partes

  // ==== 2. Prisma ====
  if (GRUPO >= 2) {
    const r = 7.2, d = r * Math.SQRT2, a = d + 0.4142 * r, costado = (C, ancho, b) => gira(extr(C.map(([z, y]) => [-z, y]), ancho, b), [0, 1, 0], PI / 2), P = [[r, -r - 2], [-r, -r - 2], [-r, -r], [-a, r], [-d, d], [r, -r]];
    // Diseño: la placa estaba a 0.4 del prisma sin tocarlo; ahora a 0.05, pegada. Y mide 1.5 menos por abajo: rozaba el cuello del revólver
    const placa = mueve(costado([[-15, -11], [9, -11], [9, 11.5], [-15, 11.5]], 1.6, 0.25), -9.35, 0, 0);
    cuelga("dentro_prisma", "micro_brazo", [0, 223 - d, 0], SIN, [pieza("dentro_prisma_vidrio", { vidrio: [costado(P, 17, 0.2)] }), pieza("dentro_prisma_espejo", { espejo: [mueve(costado([P[2], P[3], [P[3][0] - 1.2, P[3][1] - 0.5], [P[2][0] - 1.2, P[2][1] - 0.5]], 17, 0), 0, 0, -0.3)] }), pieza("dentro_prisma_montura", { oscuro: [placa, mueve(caja(17.3, 1.6, 5), 0.1, -r - 3, -r - 3.4)] })], { cv_vista: "prisma" });
  }

  // ==== 3. Tornillo chico (esquema de la patente US 3,019,705) ====
  // Diseño: coronas de 49 y 50 dientes (número suyo; la patente no lo da), engrane de 46, módulo 0.58, excéntrica de 1.16, todo de 7 de grueso y en x = 15. Ahí atravesaba el frente del brazo:
  // ahora va dentro de la perilla grande (x de 23 a 28.5), el único hueco donde cabe ese radio, y mide 5.4 de grueso
  // Los dientes de las coronas del dibujo se encimaban con los del engrane: aquí los talla el propio engrane al rodar, como en el piñón
  if (GRUPO >= 3) {
    const MO = 0.58, NE = 46, EC = 1.16, RE = NE * MO / 2, JUEGO = 0.03, dientes = []; for (let i = 0; i < NE; i++) for (const [f, R] of [[-0.25, RE - 1.1 * MO], [-0.12, RE + 0.9 * MO], [0.12, RE + 0.9 * MO], [0.25, RE - 1.1 * MO]]) { const g = (i + f) / NE * 2 * PI; dientes.push([R * cos(g), R * sin(g)]); }
    function corona(N, sale) {
      const B = 72, R = new Float64Array(B), pa = 2 * PI / N, F = 2400, pts = dientes.flatMap((a, i) => { const b = dientes[(i + 1) % dientes.length]; return Array.from({ length: 12 }, (_, k) => [a[0] + (b[0] - a[0]) * k / 12, a[1] + (b[1] - a[1]) * k / 12]); });
      for (let q = 0; q < F; q++) { const f = q / F * 2 * PI, ro = f * (1 - 49 / 46), c = cos(ro), s = sin(ro), cx = EC * cos(f), cy = EC * sin(f), gs = sale ? f / 50 : 0; for (const [u, v] of pts) { const x = cx + u * c - v * s, y = cy + u * s + v * c; let g = (atan2(y, x) - gs) / pa; g -= floor(g); const b = floor(g * B), h = hypot(x, y); if (h > R[b]) R[b] = h; } }
      // cada punto cubre a sus vecinos: la orilla nunca queda por dentro de lo barrido
      const S = [...R].map((_, i) => max(R[(i + B - 1) % B], R[i], R[(i + 1) % B]) + JUEGO), P = S.map((h, i) => [h, (i + 0.5) / B]); P.push([S[0], 1 + 0.5 / B]);
      const fina = (p) => { if (p.length < 3) return p; const xy = p.map(([h, g]) => [h, g * pa * 15]), A = xy[0], Z = xy.at(-1), l = hypot(Z[0] - A[0], Z[1] - A[1]) || 1; let m = 0, k = 0; xy.forEach((q, i) => { const e = abs((Z[0] - A[0]) * (A[1] - q[1]) - (A[0] - q[0]) * (Z[1] - A[1])) / l; if (e > m) { m = e; k = i; } }); return m <= L.diente ? [p[0], p.at(-1)] : [...fina(p.slice(0, k + 1)).slice(0, -1), ...fina(p.slice(k))]; };
      const uno = fina(P).slice(0, -1).map(([h, g]) => [h + L.diente, g]); return Array.from({ length: N }, (_, i) => uno.map(([h, g]) => [h, (i + g) * pa])).flat();
    }
    const aCarta = (p) => p.map(([h, g]) => [h * cos(g + PI / 2), h * sin(g + PI / 2)]), perfil = (t) => gira(t, [0, 1, 0], PI / 2), pa = PI / 2, C49 = corona(49, false), C50 = corona(50, true), F = 25.75, NV = L.vuelta * 2;      // perfil: del papel (x, y) a mirar desde +x
    // la corona que sale trae una ventana de 30 % para que se vea la fija atrás
    const w0 = 0.3 * 2 * PI, den = C50.filter(([, g]) => g >= w0), afuera = []; for (let i = 0; i <= NV; i++) afuera.push([17.34, 2 * PI - (2 * PI - w0) * i / NV]);
    const engrane = extr(dientes.map(([x, y]) => [-y, x]), 5.3, 0, [circulo(5.9)]), exc = extr(circulo(5.8, L.vuelta, 0, EC), 5.3, 0.15, [circulo(2.05)]);
    cuelga("dentro_chico", "micro_brazo", [0, 75, -76], SIN, [pieza("dentro_chico_corona_fija", { acero: [perfil(extr(circulo(18.25, NV), 2.4, 0, [aCarta(C49)]))] }, [24.3, 0, 0]), pieza("dentro_chico_corona_sale", { laton: [perfil(extr(aCarta([...den, ...afuera]), 2.4, 0))] }, [27.1, 0, 0]),
      pieza("dentro_chico_giro", {}, [0, 0, 0], SIN, [pieza("dentro_chico_excentrica", { azulado: [perfil(exc)] }, [F, 0, 0]), pieza("dentro_chico_engrane", { cobre: [perfil(engrane)] }, [F, EC, 0]), pieza("dentro_chico_eje", { acero: [aX(cil(2, 15.3, 0.2))] }, [30.73, 0, 0]), pieza("dentro_chico_collar", { laton: [aX(torno(chaf(2.05, 3.4, -4.7, 4.7, 0.3)))] }, [33.4, 0, 0]), pieza("dentro_chico_marca", { blanco: [caja(0.3, 1.4, 1.1, 0.08)] }, [28.63, 4.2, 0])])], { cv_vista: "tornillo chico" });
  }

  // ==== 4. Iris y clic ====
  if (GRUPO >= 4) {
    // diez hojas iguales. Cada una sube en hélice alrededor de su arco: así pasa sobre la anterior y bajo la siguiente sin tocarlas, abierta o cerrada. Giran en su perno (radio 13.8)
    // Diseño: a 91.6 de alto; ahí cruzaba el cuello del condensador, que acaba en 93. Aquí empieza en 93.1
    const ri = 9.2, ro = 14.8, perno = 13.8, lar = 2.6, cola = 0.1, sube = 0.65, gr = 0.04, t = [], n = L.hoja * 2, pt = (j, r, h) => { const f = cola - (lar + cola) * j / n, rr = r === ri ? ri : ro - (j === n ? 0.6 : 0); return [rr * cos(f) - perno, sube * (cola - f) + h, -rr * sin(f)]; }, cara = (a, b, c, d) => t.push(...a, ...b, ...c, ...a, ...c, ...d);
    for (let j = 0; j < n; j++) { const A = [pt(j, ri, 0), pt(j, ro, 0), pt(j, ro, gr), pt(j, ri, gr)], B = [pt(j + 1, ri, 0), pt(j + 1, ro, 0), pt(j + 1, ro, gr), pt(j + 1, ri, gr)]; for (let e = 0; e < 4; e++) cara(A[e], A[(e + 1) % 4], B[(e + 1) % 4], B[e]); if (!j) cara(A[3], A[2], A[1], A[0]); if (j === n - 1) cara(...B); }
    const hoja = [{ hoja: [cerrado(t)] }, { acero: [t] }], hojas = Array.from({ length: 10 }, (_, i) => pieza(`dentro_iris_hoja_${i}`, hoja[i % 2], [perno * cos(i * PI / 5), 0.6, -perno * sin(i * PI / 5)], new Q().setFromAxisAngle(Y, i * PI / 5)));
    cuelga("dentro_iris", "micro_condensador", [0, 92.5, 0], SIN, [pieza("dentro_iris_corona", { oscuro: [torno([[10.2, 0], [16.4, 0], [16.4, 2.6], [15.55, 2.6], [15.55, 0.5], [10.2, 0.5]], 0, 2 * PI, L.vuelta * 2)] }), ...hojas], { cv_vista: "diafragma" });

    // el clic. Diseño: anillo de 27 de radio arriba del revólver; ahí se salía por los dos lados del brazo. Aquí va dentro del revólver, que es donde cabe: radio 26, hueco de 21.7 (la luz pasa por el hueco), balín de 2.4 y lámina de 17
    const R0 = 26, HONDO = 2.9, MEDIA = 8 * PI / 180, RB = 2.4, LB = 14.5, radio = (g) => { const c = abs(((g / (PI / 2) + 100.5) % 1) - 0.5) * PI / 2; return R0 - max(0, HONDO * (1 - c / MEDIA)); };
    const orilla = [], arc = L.vuelta / 2; for (let m = 0; m < 4; m++) { const g = m * PI / 2; orilla.push(g); for (let i = 0; i <= arc; i++) orilla.push(g + MEDIA + (PI / 2 - 2 * MEDIA) * i / arc); }
    const C = orilla.map((g) => [radio(g) * cos(g), radio(g) * sin(g)]), lado = (p, a, b) => { const u = [b[0] - a[0], b[1] - a[1]], k = max(0, min(1, ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / (u[0] ** 2 + u[1] ** 2))); return hypot(p[0] - a[0] - u[0] * k, p[1] - a[1] - u[1] * k); };
    const x0 = R0 - HONDO + (RB + 0.02) / sin(atan2(R0 * sin(MEDIA), HONDO - R0 * (1 - cos(MEDIA)))), LX = x0 + RB + 0.02;      // el balín en el fondo de la muesca · cara de adentro de la lámina
    // cuánto se abre la lámina a cada grado del anillo: lo justo para que el balín ruede sobre la orilla
    const giro = Array.from({ length: 46 }, (_, g) => { const D = Array.from({ length: 720 }, (_, i) => { const a = (i - 360) / 720 * PI / 1.5 + g * PI / 180, r = radio(a), b = a - g * PI / 180; return [r * cos(b), r * sin(b)]; }); let a = 0, b = 0.4; for (let k = 0; k < 30; k++) { const m = (a + b) / 2, dx = x0 - LX, px = LX + dx * cos(m) + LB * sin(m), pz = -LB - dx * sin(m) + LB * cos(m); let d = 9; for (let i = 0; i + 1 < D.length; i++) d = min(d, lado([px, pz], D[i], D[i + 1])); if (d < RB + 0.04 || px < 24) a = m; else b = m; } return +b.toFixed(4); });
    const aRev = new Q().setFromUnitVectors(Y, EJE_R), de_ = CEN.clone().toArray();
    cuelga("dentro_clic_anillo", "micro_revolver", de_, aRev, [], { cv_vista: "clic" }); grupos.at(-1).mallas = { acero: [mueve(aZ(extr(C, 3, 0.3, [circulo(21.7, L.vuelta * 2)])), 0, 5, 0)] };
    const bola = (() => { const m = L.arco * 2, p = []; for (let i = 0; i <= m; i++) p.push([i % m ? RB * sin(i / m * PI) : 0, -RB * cos(i / m * PI)]); return torno(p); })();
    cuelga("dentro_clic", "micro_brazo", de_, aRev, [pieza("dentro_clic_lamina", { azulado: [en(0.3, 0, 7.5, 0.6, 3, 17, 0.1)] }, [LX, 5, -LB], SIN, [pieza("dentro_clic_balin", { laton: [bola] }, [x0 - LX, 0, LB])], { cv_giro: giro }), pieza("dentro_clic_remache", { oscuro: [aX(cil(1.3, 1, 0.2))] }, [LX + 1.35, 5, -LB])], { cv_vista: "clic" });
  }

  // ==== 5. Base ====
  if (GRUPO >= 5) {
    const suma = (...g) => { const o = {}; for (const q of g) for (const [m, l] of Object.entries(q)) (o[m] ??= []).push(...l); return o; }, cable = (c, P, r = 0.9) => ({ [c]: [tubo(P, r, (P.length - 1) * max(3, L.paso / 2))] });
    // foco. Diseño: 0.85 más arriba; el chip atravesaba la tapa de la base. El disco lleva una ranura para que salgan los dos cables
    const disco = circulo(15, L.vuelta * 2).filter(([x, y]) => !(x > 9 && abs(y) < 3.9)), corte = disco.findIndex(([x, y]) => x > 9 && y < 0 && y > -6 && !disco.some(([u, v]) => u > 9 && v < 0 && v > y)), bo = sqrt(225 - 3.2 ** 2), ranura = [...disco.slice(0, corte + 1), [bo, -3.2], [9, -3.2], [9, 3.2], [bo, 3.2], ...disco.slice(corte + 1)];
    const aletas = []; for (let i = -4; i <= 4; i++) aletas.push(en(i * 3, 22.45, 0, 1.1, 7, 2 * sqrt(196 - i * i * 9)));
    const pila = (x, alReves) => pieza(`dentro_pila_${Math.round((x + 46) / 16.5) + 1}`, { lila: [mueve(aZ(torno(chaf(0, 7.25, -24.75, 19.75, 0.4))), 0, 0, 0)], acero: [aZ(torno([[0, 19.77], [7.25, 19.77], [7.25, 24.35], [6.85, 24.75], [2.75, 24.75], [2.75, 25.75], [0, 25.75]]))] }, [x, 11, -53.5], new Q().setFromAxisAngle(Y, alReves ? PI : 0));      // AA (LR6): 14.5 × 50.5
    const u = [[-10, -6.5], [10, -6.5], [10, 6.5], [9, 6.5], [9, -5.5], [-9, -5.5], [-9, 6.5], [-10, 6.5]];
    cuelga("dentro_base", "micro_base", [0, 0, 0], SIN, [
      pieza("dentro_foco_disipador", { acero: [mueve(aZ(extr(ranura, 3, 0.2)), 0, 27.35, 0), ...aletas] }), pieza("dentro_foco_placa", { blanco: [cil(12.5, 1.3, 0.15)] }, [0, 29.55, 0]), pieza("dentro_foco_chip", { lila: [caja(7.5, 1.1, 7.5, 0.15)] }, [0, 30.8, 0]),
      pieza("dentro_tarjeta", suma({ placa: [en(36, 13, 0, 24, 1.6, 34, 0.15)] }, ...[[-6, 8, 6, 4, 6, "negro"], [5, 10, 4, 3, 5, "negro"], [6, -4, 3, 2, 3, "blanco"], [-5, -8, 7, 3, 5, "negro"], [3, -12, 3, 2, 3, "acero"]].map(([a, b, x, h, z, m]) => ({ [m]: [en(36 + a, 13.85 + h / 2, b, x, h, z)] })), { azul: [mueve(cil(3, 7, 0.4), 30.5, 17.35, 1)] })),
      pila(-46, false), pila(-29.5, true), pila(-13, false),
      pieza("dentro_pilas_charola", { negro: [en(-29.5, 2.6, -53.5, 53, 1.4, 58), en(-29.5, 8.6, -82, 53, 11, 1), en(-29.5, 8.6, -25, 53, 11, 1)] }),
      pieza("dentro_pilas_contactos", { cobre: [en(-46, 11, -26.5, 9, 9, 0.5, 0.1), en(-21.25, 11, -26.5, 25.5, 9, 0.5, 0.1), en(-37.75, 11, -80.5, 25.5, 9, 0.5, 0.1), en(-13, 11, -80.5, 9, 9, 0.5, 0.1)] }),
      pieza("dentro_interruptor_caja", { negro: [mueve(gira(extr(u, 11, 0.2), [0, 1, 0], PI / 2), 55, 16, -45)] }), pieza("dentro_interruptor_terminales", { cobre: [en(49.3, 16, -40, 10.6, 1, 4, 0.1), en(50.2, 16, -50, 12.4, 1, 4, 0.1), en(55.9, 16, -46.45, 1, 1, 3, 0.1)] }), pieza("dentro_interruptor_hoja", { cobre: [caja(0.8, 4, 14, 0.15)] }, [57.1, 16, -45]),
      pieza("dentro_potenciometro", { acero: [mueve(aX(cil(9, 8, 0.5)), 55.05, 16, 45)], placa: [en(50.1, 14, 45, 1.5, 14, 16, 0.15)], cobre: [40, 45, 50].map((z) => en(48.65, 5.5, z, 1, 7, 1.4, 0.15)) }),
      pieza("dentro_cable_foco_rojo", cable("rojo", [[10, 27.4, -1.6], [14, 27.4, -1.7], [18.5, 25.4, -3.2], [22, 19.5, -5.6], [25.2, 15.6, -6.6], [27.4, 15.5, -6.6]])), pieza("dentro_cable_foco_negro", cable("negro", [[10, 27.4, 1.6], [14, 27.4, 1.7], [18.5, 25.4, 3.6], [22, 20, 6.4], [24.8, 16.2, 8], [26.9, 16, 8]])),
      pieza("dentro_cable_interruptor", cable("rojo", [[39, 15, -13.6], [39, 15.1, -17], [40, 17.5, -27], [40.6, 17, -36], [41.8, 16.1, -39.9], [43.9, 16, -40]])), pieza("dentro_cable_pila_mas", cable("rojo", [[-8.4, 11, -80.5], [-4, 11, -80.3], [8, 9, -74], [24, 9, -58], [38, 15, -50.4], [41.6, 16, -50], [43.9, 16, -50]])), pieza("dentro_cable_pila_menos", cable("negro", [[-46, 15.6, -26.5], [-46, 17.6, -26.4], [-45.6, 17, -22], [-42, 13, -14], [-20, 11, -10], [8, 10, -11], [20, 15, -9.9], [24.4, 15.6, -9.4], [27.4, 15.6, -9.4]])),
      pieza("dentro_cable_perilla_azul", cable("azul", [[41, 13.9, 15], [41.05, 15.6, 15.3], [42, 16.4, 18], [44, 13, 26], [45.5, 7, 35], [46.2, 4.7, 39.8], [48.05, 4.6, 40]])), pieza("dentro_cable_perilla_blanco", cable("blanco", [[35, 13.9, 15], [35.05, 15.6, 15.3], [35.6, 16.4, 18], [38, 11, 30], [42, 6.4, 41], [45.6, 4.7, 44.9], [48.05, 4.6, 45]])),
    ], { cv_vista: "foco" });
    // el eje gira con la perilla porque cuelga de ella; va limado de un lado, como los de verdad
    const lim = circulo(3, L.vuelta).filter(([, y]) => y < 1.5), bx = sqrt(5), q = lim.findIndex(([x, y], i) => x > 0 && y > 0 && (lim[i + 1]?.[0] ?? -1) < 0), D_ = q < 0 ? circulo(3) : [...lim.slice(0, q + 1), [bx, 2], [-bx, 2], ...lim.slice(q + 1)];
    cuelga("dentro_potenciometro_eje", "micro_perilla_luz", [61.52, 16, 45], SIN, [], { cv_vista: "foco" }); grupos.at(-1).mallas = { laton: [gira(extr(D_, 4.85, 0.2), [0, 1, 0], PI / 2)] };
  }
  return grupos;
}

// ---- a .glb: normales con orilla viva donde el doblez pasa de 35°, y todo lo repetido una sola vez
function malla(t, vivo = cos(35 * PI / 180)) {
  const N = t.length / 9, n = [], K = new Map(), k = (i) => [0, 1, 2].map((e) => Math.round(t[i + e] * 1e4)).join();
  for (let f = 0; f < N; f++) { const i = f * 9, a = [t[i + 3] - t[i], t[i + 4] - t[i + 1], t[i + 5] - t[i + 2]], b = [t[i + 6] - t[i], t[i + 7] - t[i + 1], t[i + 8] - t[i + 2]], c = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l = hypot(...c); n.push(l > 1e-9 ? c.map((x) => x / l) : null); n[f] && (n[f].area = l); if (n[f]) for (let e = 0; e < 3; e++) { const q = k(i + e * 3); K.has(q) ? K.get(q).push(f) : K.set(q, [f]); } }
  const pos = [], nor = [], idx = [], ya = new Map();
  for (let f = 0; f < N; f++) { if (!n[f]) continue; for (let e = 0; e < 3; e++) { const i = f * 9 + e * 3, s = [0, 0, 0]; for (const g of K.get(k(i))) { const d = n[g][0] * n[f][0] + n[g][1] * n[f][1] + n[g][2] * n[f][2]; if (d > vivo) for (let u = 0; u < 3; u++) s[u] += n[g][u] * n[g].area; } const l = hypot(...s), v = s.map((x) => x / l), c = k(i) + "/" + v.map((x) => Math.round(x * 250)).join(); if (!ya.has(c)) { ya.set(c, pos.length / 3); pos.push(t[i] / 1000, t[i + 1] / 1000, t[i + 2] / 1000); nor.push(...v); } idx.push(ya.get(c)); } }
  return { pos, nor, idx };
}
export function aGlb(grupos) {
  const j = { asset: { version: "2.0", generator: "dentro.mjs" }, scene: 0, scenes: [{ nodes: [] }], nodes: [], meshes: [], materials: [], accessors: [], bufferViews: [], buffers: [] }, B = []; let largo = 0; const ya = new Map(), mats = {}, lineal = (h) => [1, 3, 5].map((i) => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return +(c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4).toFixed(4); });
  const mete = (A, target, type, comp, lim) => { const b = Buffer.from(A.buffer); j.bufferViews.push({ buffer: 0, byteOffset: largo, byteLength: b.length, target }); B.push(b); largo += b.length; const a = { bufferView: j.bufferViews.length - 1, componentType: comp, count: A.length / (type === "VEC3" ? 3 : 1), type }; if (lim) { a.min = [0, 1, 2].map((e) => A.reduce((m, v, i) => (i % 3 === e && v < m ? v : m), 9)); a.max = [0, 1, 2].map((e) => A.reduce((m, v, i) => (i % 3 === e && v > m ? v : m), -9)); } j.accessors.push(a); return j.accessors.length - 1; };
  const material = (m) => (mats[m] ??= j.materials.push({ name: "dentro_" + m, pbrMetallicRoughness: { baseColorFactor: [...lineal(COLOR[m]), m === "vidrio" ? 0.35 : 1], metallicFactor: METAL.includes(m) ? 1 : 0, roughnessFactor: m === "vidrio" ? 0.05 : METAL.includes(m) ? 0.35 : 0.6 }, ...(m === "vidrio" ? { alphaMode: "BLEND" } : {}) }) - 1);
  const pon = (p) => { const nodo = { name: p.nombre }; if (hypot(...p.t)) nodo.translation = p.t.map((x) => x / 1000); if (abs(p.q.w) < 1 - 1e-12) nodo.rotation = p.q.toArray(); if (p.extras) nodo.extras = p.extras; const i = j.nodes.push(nodo) - 1, H = [];
    for (const [m, solidos] of Object.entries(p.mallas)) { const c = p.mallas; let k = ya.get(c)?.[m]; if (k === undefined) { const g = malla(solidos.flat()); k = j.meshes.push({ primitives: [{ attributes: { POSITION: mete(new Float32Array(g.pos), 34962, "VEC3", 5126, true), NORMAL: mete(new Float32Array(g.nor), 34962, "VEC3", 5126) }, indices: mete(new Uint32Array(g.idx), 34963, "SCALAR", 5125), material: material(m) }] }) - 1; ya.set(c, { ...ya.get(c), [m]: k }); } H.push(j.nodes.push({ mesh: k }) - 1); }
    for (const h of p.hijos) H.push(pon(h)); if (H.length) nodo.children = H; return i; };
  for (const g of grupos) j.scenes[0].nodes.push(pon(g)); const bin = Buffer.concat(B); j.buffers.push({ byteLength: bin.length }); return cierra(j, bin);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const nivel of process.argv[2] ? [process.argv[2]] : Object.keys(NIVELES)) {
    const f = fileURLToPath(new URL(`interactivos/microscopio-demo/por-dentro-${nivel}.glb`, PLANTILLA)); writeFileSync(f, aGlb(await construye(nivel)));
    // -vpf: las posiciones siguen en decimales y compactar las pasa a 14 bits en la caja de cada pieza (con la caja de todo, las hojas del iris perdían su grueso)
    execFileSync(`npx --yes gltfpack@1.3.0 -i "${f}" -o "${f}" -cc -kn -km -ke -vpf`, { shell: true, stdio: ["ignore", "ignore", "inherit"] }); const suelto = readFileSync(f).length; writeFileSync(f, await compactar(readFileSync(f))); console.log(nivel, suelto, "→", readFileSync(f).length, "bytes");
  }
}
