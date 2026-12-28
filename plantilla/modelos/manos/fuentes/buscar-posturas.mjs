// Busca los ángulos de los dedos y el lugar de la muñeca para cada control del microscopio, sin Blender: node buscar-posturas.mjs [id …] [--semillas=3] [--vueltas=400]
// La cuenta: que las yemas toquen, que la piel no se meta (contra la malla real), que ningún dedo tape al pulgar ni al índice y que el brazo salga de abajo.
// Lo que encuentra se escribe en interactivos/manos/posturas.json. Se comprueba aparte, con todas las mallas: medir-posturas.mjs.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { mano, rejilla, gira, THREE, PLANTILLA } from "./mano-en-node.mjs";
import { CONTROLES, ESCALA, escena, canon } from "./controles.mjs";
import { armar, giros, yema, DEDOS, radioDe } from "./dedos.mjs";
const SALIDA = new URL(process.env.SALIDA || "interactivos/manos/posturas.json", PLANTILLA), arg = (/** @type {string} */ n, /** @type {number} */ d) => +(process.argv.find((a) => a.startsWith(`--${n}=`))?.split("=")[1] ?? d);
const mas = (/** @type {number[]} */ a, /** @type {number[]} */ b, t = 1) => a.map((v, i) => v + b[i] * t), por = (/** @type {number[]} */ a, /** @type {number[]} */ b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], uni = (/** @type {number[]} */ a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }, fuera = (/** @type {number} */ x, /** @type {number} */ a, /** @type {number} */ b) => Math.max(0, a - x, x - b), dist = (/** @type {number[]} */ a, /** @type {number[]} */ b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const ANCHO = 0.0125 / ESCALA, GRUESO = 0.0006 / ESCALA;      // media laminilla
const LIM = [[-4, 80], [0, 95], [0, 60], [-4, 85], [0, 95], [0, 60], [0, 85], [5, 95], [0.05, 0.9], [-50, 75], [-12, 60], [-8, 65], [-12, 62], [-40, 40]];
const cruda = (/** @type {number[]} */ x) => ({ indice: x.slice(0, 3), medio: x.slice(3, 6), anular: [x[6], x[7], x[7] * 0.5], menique: [x[6] + 3, x[7], x[7] * 0.5], abre: x[8], pulgar: x.slice(9, 14) });
const GIRAR = [40, 46, 26, 44, 48, 26, 50, 52, 0.35, 45, 10, 25, 20, 0];
// de: por dónde llega la muñeca, en mundo de la derecha (se prueba alrededor); hacia: a dónde apunta la palma. toca: las yemas que hacen contacto y cuánto se separan alrededor del eje
const META = /** @type {Record<string, any>} */ ({
  girar_grande: { x0: GIRAR, toca: ["indice", "pulgar", "medio"], alto: true, abre: [115, 180], entra: true, de: [[0.45, -0.5, 0.74], [0.55, -0.6, 0.6], [0.4, -0.45, 0.8], [0.2, -0.6, 0.8]], vueltas_eje: [-0.4, 0, 0.4] },
  girar_chico: { x0: GIRAR, toca: ["indice", "pulgar"], abre: [130, 180], de: [[0.6, 0.5, 0.6], [0.6, 0.2, 0.8], [0.8, 0.4, 0.4], [0.4, 0.6, 0.7]], vueltas_eje: [-0.4, 0, 0.4] },
  girar_orilla: { x0: GIRAR, toca: ["indice", "pulgar"], abre: [55, 110], llega: [0.8, -0.2, 0.55], de: [[0.8, -0.2, 0.55], [0.9, 0, 0.3], [0.6, -0.5, 0.6], [0.7, 0.2, 0.7]], vueltas_eje: [-0.15, 0, 0.15] },
  senalar: { x0: [6, 6, 5, 66, 80, 0.4 * 80, 68, 80, 0.2, 60, 25, 35, 30, 0], toca: ["indice"], punta: true, alto: true, de: [[0.8, 0.5, 0.5], [0.9, 0.3, 0.6], [0.7, 0.6, 0.8]], fijos: { indice: [[0, 14], [0, 12], [0, 10]], medio: [[58, 80], [70, 95], [25, 60]], anular: [[60, 85], [70, 95]] }, vueltas_eje: [0] },
  // por los cantos largos, junto al extremo: pulgar del lado del alumno, índice atrás. Por las caras, el índice queda abajo del vidrio y choca con la platina
  laminilla: { x0: [40, 28, 10, 62, 60, 34, 66, 66, 0.35, 40, 10, 12, 14, 20], toca: ["indice", "pulgar"], cantos: true, llega: [0.93, 0.15, 0.33], de: [[0.93, 0.1, 0.35], [0.95, 0.3, 0.1], [0.85, 0.1, 0.5], [0.95, 0, 0]], vueltas_eje: [0] },
  // a 5 mm de la mesa: la mano baja desde arriba y de lado, y nada queda debajo de la perilla
  girar_perilla: { mesa: true, x0: [40, 40, 20, 62, 60, 34, 66, 66, 0.35, 40, 10, 12, 14, 20], toca: ["indice", "pulgar"], alto: true, abre: [110, 180], de: [[0.6, 0.7, 0.4], [0.5, 0.8, 0.2], [0.8, 0.5, 0.4], [0.4, 0.7, 0.6]], vueltas_eje: [-0.35, 0, 0.35] },
  // miden 8 mm de alto y una queda sobre la otra: las yemas llegan de lado, por la orilla
  girar_carro_y: { mesa: true, x0: [40, 28, 10, 62, 60, 34, 66, 66, 0.35, 40, 10, 12, 14, 20], toca: ["indice", "pulgar"], alto: true, abre: [90, 180], llega: [0.9, -0.05, 0.4], de: [[0.95, 0, 0.3], [0.85, -0.2, 0.5], [0.9, 0.2, 0.4], [0.7, -0.1, 0.7]], vueltas_eje: [-0.35, 0, 0.35] },
  girar_arriba: { mesa: true, x0: GIRAR, toca: ["indice", "pulgar"], alto: true, abre: [110, 180], de: [[0.5, 0.7, 0.5], [0.4, 0.5, 0.75], [0.7, 0.6, 0.3], [0.3, 0.8, 0.5]], vueltas_eje: [-0.35, 0, 0.35] },
});
// de pellizco: el pulgar de frente y el índice atrás o a los lados; la mano llega de la derecha y de abajo, y no tapa el tubo ni su escala
META.jalar = { x0: [40, 28, 10, 62, 60, 34, 66, 66, 0.35, 40, 10, 12, 14, 20], toca: ["indice", "pulgar"], alto: true, abre: [140, 180], de: [[0.95, 0, 0.3], [0.85, -0.3, 0.5], [0.8, -0.1, 0.6], [0.7, -0.4, 0.6]], vueltas_eje: [0] };
// la goma del gotero: entre las yemas del pulgar y el índice, como para apretarla
META.gotero = { mesa: true, x0: GIRAR, toca: ["indice", "pulgar"], alto: true, abre: [140, 180], de: [[0.4, -0.2, 0.9], [0.7, -0.4, 0.6], [0.1, 0.3, 0.95], [0.5, 0.3, 0.8]], vueltas_eje: [0] };
META.hoja = { x0: [40, 28, 10, 62, 60, 34, 66, 66, 0.35, 40, 10, 12, 14, 20], toca: ["indice", "pulgar"], alto: true, abre: [150, 180], de: [[0.4, -0.7, 0.6], [0.6, -0.5, 0.6], [0.2, -0.7, 0.7], [0.8, -0.4, 0.4]], vueltas_eje: [0] };
META.girar_grande_ocular = { x0: GIRAR, toca: ["indice", "pulgar"], alto: true, abre: [115, 180], de: [[0.45, -0.7, 0.5], [0.6, -0.3, 0.75], [0.7, 0.2, 0.7], [0.5, -0.85, 0.1]], vueltas_eje: [-0.36, 0, 0.36] };
META.girar_carro_x = META.girar_carro_y; META.girar_grande_der = META.girar_grande;

/** @param {(x: number[]) => number} f @param {number[]} x0 @param {number[]} s0 */
function cma(f, x0, s0, vueltas = 700, azar = Math.random) {
  const n = x0.length, L = 4 + Math.floor(3 * Math.log(n)) * 2, mu = L >> 1, w = Array.from({ length: mu }, (_, i) => Math.log(mu + 0.5) - Math.log(i + 1)), sw = w.reduce((a, b) => a + b), W = w.map((v) => v / sw), me = 1 / W.reduce((a, b) => a + b * b, 0);
  const cs = (me + 2) / (n + me + 5), ds = 1 + cs + 2 * Math.max(0, Math.sqrt((me - 1) / (n + 1)) - 1), cc = 4 / (n + 4), c1 = 2 / ((n + 1.3) ** 2 + me) * (n + 2) / 3, cm = Math.min(1 - c1, 2 * (me - 2 + 1 / me) / ((n + 2) ** 2 + me) * (n + 2) / 3), chi = Math.sqrt(n) * (1 - 1 / (4 * n) + 1 / (21 * n * n));
  // separable: cada número con su propio tamaño de paso (basta: son pocos y bien escalados)
  const nor = () => Math.sqrt(-2 * Math.log(1 - azar())) * Math.cos(2 * Math.PI * azar()); let m = [...x0], sig = 1, C = s0.map((v) => v * v), ps = Array(n).fill(0), pc = Array(n).fill(0), mejor = [...x0], e = f(x0);
  for (let g = 0; g < vueltas && sig > 1e-4; g++) {
    const D = C.map(Math.sqrt), P = Array.from({ length: L }, () => { const z = D.map(() => nor()), x = m.map((v, i) => v + sig * D[i] * z[i]); return { z, x, e: f(x) }; }).sort((a, b) => a.e - b.e); if (P[0].e < e) { e = P[0].e; mejor = P[0].x; }
    const zm = D.map((_, i) => W.reduce((a, v, k) => a + v * P[k].z[i], 0)); m = m.map((v, i) => v + sig * D[i] * zm[i]); ps = ps.map((v, i) => (1 - cs) * v + Math.sqrt(cs * (2 - cs) * me) * zm[i]); const np = Math.hypot(...ps);
    pc = pc.map((v, i) => (1 - cc) * v + Math.sqrt(cc * (2 - cc) * me) * D[i] * zm[i]); C = C.map((v, i) => (1 - c1 - cm) * v + c1 * pc[i] ** 2 + cm * W.reduce((a, q, k) => a + q * (D[i] * P[k].z[i]) ** 2, 0)); sig *= Math.exp(cs / ds * (np / chi - 1));
  }
  return { x: mejor, e };
}

async function buscar(/** @type {string} */ id, /** @type {any} */ MANO) {
  const E = await escena(id), C = E.C, Z = META[id], c = canon(C.centro), eje = canon(C.eje), ojo = canon(C.ojos[0]), a = c.map((v) => v - 0.13), b = c.map((v) => v + 0.13), FINA = process.env.MALLA === "alta", dC = rejilla(E.control, c.map((v) => v - (FINA ? 0.06 : 0.13)), c.map((v) => v + (FINA ? 0.06 : 0.13)), FINA ? 0.0007 : 0.0013), dR = E.resto.length ? rejilla(E.resto, a, b, 0.0016) : () => 0.05;
  const cam = new THREE.PerspectiveCamera(46, 433 / 872, 0.01, 5); cam.position.fromArray(ojo); cam.lookAt(...canon(C.ojos[1])); cam.updateMatrixWorld(true);
  const hombro = (/** @type {number[]} */ p) => { const v = new THREE.Vector3(...p), l = v.clone().applyMatrix4(cam.matrixWorldInverse).z; v.project(cam); const z = new THREE.Vector3(0, 0, l * 0.62).applyMatrix4(cam.projectionMatrix).z; return new THREE.Vector3(v.x * 0.6 - 0.3, -1.7, z).unproject(cam).toArray(); };
  const q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), r = new THREE.Vector3(), v = new THREE.Vector3(), dedoDe = MANO.dedoDe, detalle = /** @type {any} */ ({});
  const cuenta = (/** @type {number[]} */ x, ver = false) => {
    let e = 0; const pon = (/** @type {string} */ k, /** @type {number} */ y) => { e += y; if (ver) detalle[k] = +((detalle[k] || 0) + y).toFixed(2); };
    LIM.forEach(([p, u], i) => pon("limites", fuera(x[i], p, u) ** 2 * (i === 8 ? 900 : 0.4))); if (Z.fijos) for (const [d, k] of [["indice", 0], ["medio", 3], ["anular", 6]]) Z.fijos[d].forEach(([p, u], i) => pon("limites", fuera(x[k + i], p, u) ** 2 * 0.3));
    pon("natural", x.slice(0, 9).reduce((s, y, i) => s + ((y - Z.x0[i]) * (i === 8 ? 30 : 1)) ** 2, 0) * 0.0009 + Math.abs(x[13]) * 0.006 + (x[2] - x[1] * 0.6) ** 2 * 0.001);
    const P = cruda(x), M = armar(P), G = giros(M), S = MANO.posar(G); r.set(x[17], x[18], x[19]); const an = r.length(); q.setFromAxisAngle(an > 1e-9 ? r.multiplyScalar(1 / an) : r.set(0, 1, 0), an); const Q = q.toArray(), T = [x[14] / 1000, x[15] / 1000, x[16] / 1000], al = (/** @type {number[]} */ p) => mas(gira(Q, p), T);
    // la piel: contra el control y contra lo demás, también con la mano girada un poco sobre el eje
    const cerca = /** @type {any} */ ({}); let mete = 0, tope = 0, bajo = 0, suelo = 0;
    for (const vu of Z.vueltas_eje) {
      const g = new THREE.Quaternion().setFromAxisAngle(v.fromArray(eje), vu), GQ = g.clone().multiply(q).toArray(), GT = mas(gira(g.toArray(), mas(T, c, -1)), c), salto = vu ? (FINA ? 3 : 6) : 3, [m0, m1, m2, m3, m4, m5, m6, m7, m8] = new THREE.Matrix3().setFromMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(q2.fromArray(GQ))).elements;
      for (let k = 0; k < S.length; k += salto) { const sx = S[k], sy = S[k + 1], sz = S[k + 2], X = m0 * sx + m3 * sy + m6 * sz + GT[0], Y = m1 * sx + m4 * sy + m7 * sz + GT[1], W = m2 * sx + m5 * sy + m8 * sz + GT[2], d = dC(X, Y, W) * 1000, h = dR(X, Y, W) * 1000, f = dedoDe[k / 3]; if (!vu && f && d < (cerca[f] ?? 9e9)) cerca[f] = d; const hondo = Z.cantos && f && Math.abs(X - c[0]) < 0.02 && Math.abs(Y - c[1]) < 0.001 ? (f === "pulgar" ? ANCHO - W + c[2] : f === "indice" ? W - c[2] + ANCHO : 0) * 1000 : 0; if (Z.cantos) bajo = Math.max(bajo, (c[1] - GRUESO - Y) * 1000); if (MANO.palma[k / 3]) suelo = Math.max(suelo, ((C.viaja ? 0.0185 : 0.001) - Y) * 1000); const t = Math.max(0, Math.max(-d, hondo) - (FINA ? (Z.entra ? 0.1 : 0.05) : 0.15)), u = Math.max(0, (Z.entra ? 0.2 : 0.5) - h); mete += (t * t + u * u) * (vu ? 0.6 : 1); tope = Math.max(tope, t, u); }
    }
    pon("piel", mete * 0.5 + tope * tope * (FINA ? 60 : 14));
    pon("suelo", suelo ** 2 * (Z.entra || Z.mesa ? 4 : 0.15));      // la mano no atraviesa la mesa donde está el microscopio (el antebrazo sí sale de abajo: así entra en todas las piezas)
    // las yemas tocan, de frente
    const y = /** @type {any} */ ({}); for (const d of DEDOS) { const s = yema(M[d], d); y[d] = { p: al(s.p), n: gira(Q, s.n), punta: al(mas(M[d].pts[3], M[d].dirs[2], radioDe(d))), centro: al(M[d].pts[3]) }; }
    const ang = /** @type {any} */ ({});
    for (const d of Z.toca) {
      const u = y[d], rad = mas(u.p, c, -1), al_eje = por(rad, eje), ra = mas(rad, eje, -al_eje); pon("toca", Math.max(0, (cerca[d] ?? 30)) ** 2 * (d === "medio" ? 1.2 : 5));
      if (Z.punta) { pon("de_frente", dist(u.punta, c) ** 2 * 1e6 * 0.25 + (1 + por(gira(Q, M.indice.dirs[2]), eje)) * 8); continue; }
      if (Z.cantos) { const lado = d === "pulgar" ? 1 : -1, meta = mas(c, [eje[0] * -0.006, 0.002, lado * (radioDe(d) + ANCHO)]); pon("de_frente", dist(u.centro, meta) ** 2 * 1e6 * 0.4 + (1 + por(u.n, [0, 0, lado])) * 5); continue; }
      ang[d] = uni(ra); pon("de_frente", (1 + por(u.n, ang[d])) * (d === "medio" ? 4 : 9)); pon("centro", (al_eje * 1000) ** 2 * 0.05);
    }
    if (ang.pulgar) { const g = Math.acos(Math.max(-1, Math.min(1, por(ang.pulgar, ang.indice)))) * 57.3; pon("enfrente", fuera(g, Z.abre[0], Z.abre[1]) ** 2 * 0.03); }
    // un dedo no se mete en otro
    const caps = DEDOS.flatMap((d) => [0, 1, 2].map((i) => ({ d, i, a: M[d].pts[i], b: M[d].pts[i + 1], r: radioDe(d) })));
    for (let i = 0; i < caps.length; i++) for (let j = i + 1; j < caps.length; j++) { const A = caps[i], B = caps[j]; if (A.d === B.d || (A.i === 0 && B.i === 0)) continue; const s = Math.max(0, (A.r + B.r) * 0.93 - segmentos(A.a, A.b, B.a, B.b)) * 1000; if (s) pon("dedos", s * s * 0.5); }
    // se ven: del ojo a la yema del pulgar y del índice no se cruza nada
    for (const d of ["indice", "pulgar"]) { const o = y[d].centro, dir = uni(mas(ojo, o, -1)); let tapa = 0; for (const B of caps) { if (B.d === d) continue; const s = segmentos(o, mas(o, dir, 0.16), al(B.a), al(B.b)); tapa += Math.max(0, B.r * 0.9 - s) * 1000; } for (let k = 9; k < 40; k += 3) { const p = mas(o, dir, k / 1000 * 1.6), h = Math.min(dR(...p), dC(...p)); if (h < 0) tapa += 1; } const pal = segmentos(o, mas(o, dir, 0.16), al([0.018, 0.025, 0]), al([-0.018, 0.065, 0])); tapa += Math.max(0, 0.026 - pal) * 1000; pon("se_ve", Math.min(tapa, 14) ** 2 * (Z.punta && d === "pulgar" ? 0.005 : 0.05)); }
    // el brazo sale de abajo: la muñeca dobla lo que dobla
    const mu = al([0, -0.022, 0]), H = uni(mas(hombro(mu), mu, -1)), dobla = Math.acos(Math.max(-1, Math.min(1, -por(gira(Q, [0, 1, 0]), H)))) * 57.3; pon("brazo", fuera(dobla, 0, Z.llega || Z.alto ? 48 : 32) ** 2 * 0.04);
    // en la pantalla: la muñeca se ve, el antebrazo sale por la orilla de abajo (no por un lado) y el pulgar y el índice quedan dentro, de la yema al nudillo de en medio.
    // La palma se sale un poco: más adentro choca con la platina abajo (se probó: 3 mm)
    if (Z.entra) { const en = (/** @type {number[]} */ p) => { const w = v.fromArray(p).project(cam); return [w.x, w.y]; }, w = en(mu), px = en(al([0, 0.05, 0]))[0], ds = [M.indice.pts[1], M.indice.pts[2], M.indice.pts[3], M.pulgar.pts[1], M.pulgar.pts[2], M.pulgar.pts[3]].map((p) => en(al(p))[0]), f = (/** @type {number} */ x, /** @type {number} */ t) => Math.max(0, Math.abs(x) - t) ** 2; pon("entra", (f(w[0], 0.8) + f(px, 1.1) + ds.reduce((t, x) => t + f(x, 0.93), 0) + Math.max(0, w[1] + 0.5) ** 2) * 600); if (ver) detalle.pantalla = [...w, px, ...ds].map((t) => +t.toFixed(2)); }
    if (Z.llega) pon("llega", fuera(Math.acos(Math.max(-1, Math.min(1, -por(gira(Q, [0, 1, 0]), uni(canon(Z.llega)))))) * 57.3, 0, 22) ** 2 * 0.04);
    // la platina: nada baja más de 12 mm del vidrio, así se suelta desde poco. El hueco entre los dedos y la muestra se ven
    if (Z.cantos) { pon("mesa", Math.max(0, bajo - 12) ** 2 * 0.5); for (const [que, dx, w] of /** @type {[string, number, number][]} */ ([["hueco", 0.008, 0.05], ["muestra", 0.026, 0.4], ["muestra", 0.0375, 0.4], ["muestra", 0.049, 0.4]])) { const o = mas(c, eje, -dx / ESCALA), fin = mas(o, uni(mas(ojo, o, -1)), 0.25); let t = 0; for (const B of caps) t += Math.max(0, B.r + 0.001 - segmentos(o, fin, al(B.a), al(B.b))) * 1000; t += Math.max(0, 0.028 - segmentos(o, fin, al([0.018, 0.02, 0]), al([-0.018, 0.065, 0]))) * 1000; pon(que, Math.min(t, 25) ** 2 * w); } }
    // el índice se ve entero: el puño queda abajo de él, con el dorso a la vista
    if (Z.punta) { pon("dorso", fuera(por(gira(Q, [0, 0, 1]), [0, 1, 0]), 0.55, 1) ** 2 * 80); for (const k of [0.25, 0.6]) { const m = al(mas(M.indice.pts[1], mas(M.indice.pts[3], M.indice.pts[1], -1), k)), h = uni(mas(ojo, m, -1)); let t = 0; for (const B of caps) if (B.d !== "indice") t += Math.max(0, B.r - segmentos(m, mas(m, h, 0.25), al(B.a), al(B.b))) * 1000; pon("se_ve", Math.min(t, 20) ** 2 * 0.1); } }
    if (ver) Object.assign(detalle, { mete_mm: +tope.toFixed(2), bajo: +bajo.toFixed(1), suelo: +suelo.toFixed(1), dobla: Math.round(dobla), cerca: Object.fromEntries(Object.entries(cerca).map(([k, w]) => [k, +(/** @type {number} */ (w)).toFixed(1)])) });
    return e;
  };
  // semillas: la yema (o el centro entre yemas) en el control, con la muñeca por varios lados y varios giros
  const M0 = armar(cruda(Z.x0)), g0 = Z.punta ? mas(M0.indice.pts[3], M0.indice.dirs[2], 0.011) : yema(M0.indice, "indice").p.map((w, i) => (w + yema(M0.pulgar, "pulgar").p[i]) / 2), semillas = [];
  for (const de of arg("de", -1) < 0 ? Z.de : [Z.de[arg("de", 0)]]) for (let k = 0; k < 8; k++) { const y = uni(canon(de)).map((w) => -w), m = new THREE.Matrix4(), z = new THREE.Vector3(0.3, 0.8, 0.52).cross(new THREE.Vector3(...y)).normalize().applyAxisAngle(new THREE.Vector3(...y), k * Math.PI / 4), X = new THREE.Vector3(...y).cross(z); q.setFromRotationMatrix(m.makeBasis(X, new THREE.Vector3(...y), z)); const w = 2 * Math.acos(Math.min(1, Math.abs(q.w))), s = Math.sin(w / 2) || 1, sg = Math.sign(q.w) || 1, rv = [q.x, q.y, q.z].map((t) => t * sg / s * w), t = mas(c, gira(q.toArray(), g0), -1).map((u) => u * 1000); semillas.push([...Z.x0, ...t, ...rv]); }
  const viejo = process.env.PARTE && JSON.parse(readFileSync(process.env.PARTE, "utf8")).posturas[process.env.PARTE_ID || id];      // seguir desde una que ya se encontró
  if (viejo) { const de = (/** @type {number[]} */ u, /** @type {number[]} */ w) => new THREE.Matrix4().makeBasis(new THREE.Vector3(...u), new THREE.Vector3(...w), new THREE.Vector3(...u).cross(new THREE.Vector3(...w))); q.setFromRotationMatrix(de(eje, canon(viejo.desde)).multiply(de(viejo.eje, viejo.hacia).transpose())); if (q.w < 0) q.set(-q.x, -q.y, -q.z, -q.w); const w = 2 * Math.acos(Math.min(1, q.w)), s = Math.sin(w / 2) || 1; semillas.length = 0; for (let k = 0; k < 1; k++) semillas.push([...viejo.angulos, ...mas(c, gira(q.toArray(), viejo.punto), -1).map((u) => u * 1000), ...[q.x, q.y, q.z].map((t) => t / s * w)]); }
  const s0 = (viejo ? [3, 3, 3, 3, 3, 3, 3, 3, 0.05, 5, 4, 4, 4, 4, 4, 4, 4, 0.1, 0.1, 0.1] : [8, 8, 6, 8, 8, 6, 8, 8, 0.12, 14, 10, 10, 10, 10, 14, 14, 14, 0.35, 0.35, 0.35]), corta = semillas.map((s) => cma((x) => cuenta(x), s, s0, 130)).sort((x, y) => x.e - y.e).slice(0, arg("semillas", 3));
  let mejor = { x: /** @type {number[]} */ ([]), e: 9e9 }; for (const s of corta) { const m = cma((x) => cuenta(x), s.x, s0.map((w) => w * 0.5), arg("vueltas", 400)); process.stdout.write(` ${m.e.toFixed(1)}`); if (m.e < mejor.e) mejor = m; }
  cuenta(mejor.x, true); console.log(`\n${id}: ${mejor.e.toFixed(2)}`, JSON.stringify(detalle));
  // lo que se guarda: giros de cada hueso y, en el sistema de la mano, el centro y el eje del control y por dónde sale la muñeca
  const x = mejor.x, an = Math.hypot(x[17], x[18], x[19]); q.setFromAxisAngle(new THREE.Vector3(x[17] / an, x[18] / an, x[19] / an), an); const inv = q.clone().invert().toArray(), red = (/** @type {number[]} */ l, n = 5) => l.map((w) => +w.toFixed(n));
  const muneca = mas([x[14] / 1000, x[15] / 1000, x[16] / 1000], c, -1), w0 = uni(mas(muneca, eje, -por(muneca, eje)));
  return { nota: C.nombre, costo: +mejor.e.toFixed(1), angulos: red(x.slice(0, 14), 2), giros: Object.fromEntries(Object.entries(giros(armar(cruda(x)))).map(([k, g]) => [k, red(/** @type {number[]} */ (g))])), punto: red(gira(inv, mas(c, [x[14] / 1000, x[15] / 1000, x[16] / 1000], -1))), eje: red(gira(inv, eje)), hacia: red(gira(inv, w0)), desde: red([-w0[0], w0[1], w0[2]]) };
}
function segmentos(/** @type {number[]} */ p, /** @type {number[]} */ p2, /** @type {number[]} */ q, /** @type {number[]} */ q2) {      // distancia entre dos segmentos
  const d1 = mas(p2, p, -1), d2 = mas(q2, q, -1), r = mas(p, q, -1), a = por(d1, d1), e = por(d2, d2), f = por(d2, r), c = por(d1, r), b = por(d1, d2), den = a * e - b * b, l = (/** @type {number} */ v) => Math.max(0, Math.min(1, v)); let s = den > 1e-12 ? l((b * f - c * e) / den) : 0, t = (b * s + f) / e; if (t < 0) { t = 0; s = l(-c / a); } else if (t > 1) { t = 1; s = l((b - c) / a); }
  return dist(mas(p, d1, s), mas(q, d2, t));
}

const MANO = /** @type {any} */ (await mano(process.env.MALLA || "ligera", { densa: process.env.MALLA === "alta" }));
// en la malla fina también se miran los puntos medios de cada cara, como el medidor: un canto del control cabía entre dos vértices (daba 0.2 mm y eran 1.0)
if (MANO.medios.length) { const posar = MANO.posar, L = MANO.medios, n = MANO.posar({}).length, R = new Float64Array(n + L.length * 3); MANO.posar = (/** @type {any} */ G) => { const P = posar(G); R.set(P); L.forEach((/** @type {number[]} */ l, /** @type {number} */ i) => { for (let e = 0; e < 3; e++) { let t = 0; for (const k of l) t += P[k * 3 + e]; R[n + i * 3 + e] = t / l.length; } }); return R; }; }
const S = MANO.posar({}), ids = process.argv.slice(2).filter((a) => !a.startsWith("--"));
MANO.dedoDe = Array.from({ length: S.length / 3 }, (_, k) => { const p = [S[k * 3], S[k * 3 + 1], S[k * 3 + 2]], R = armar(null); let m = 9, n = null; for (const d of DEDOS) { const e = segmentos(p, mas(p, [1e-6, 0, 0]), R[d].pts[2], R[d].pts[3]); if (e < radioDe(d) * 1.35 && e < m) { m = e; n = d; } } return n; });
MANO.palma = Array.from({ length: S.length / 3 }, (_, k) => S[k * 3 + 1] > -0.022);
const todo = existsSync(SALIDA) ? JSON.parse(readFileSync(SALIDA, "utf8")) : { nota: "Posturas de la mano de los personajes para controles chicos. Las escribe modelos/manos/fuentes/buscar-posturas.mjs y las lee manos/personaje.js. En metros y en el sistema de la mano: punto, el centro del control; eje, su eje hacia afuera; hacia, de ese eje a la muñeca. desde: por dónde llega la muñeca en el microscopio, con la mano derecha.", posturas: {} };
for (const id of ids.length ? ids : Object.keys(CONTROLES)) { todo.posturas[id] = await buscar(id, MANO); writeFileSync(SALIDA, JSON.stringify(todo, null, 1).replace(/\[\s+([^\][]*?)\s+\]/g, (_, l) => `[${l.replace(/\s+/g, " ")}]`) + "\n"); }
