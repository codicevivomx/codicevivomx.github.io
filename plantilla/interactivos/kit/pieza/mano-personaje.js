// Molde · la mano de los personajes, en azul, para kit/pieza/mano.js (27 dic, decisión de Gato). Su forma y su pintura: manos/personaje.js.
// Aquí: cómo se acomoda a lo que toma, que el brazo salga siempre de abajo de la pantalla y qué partes se aclaran (kit/mano-zonas.js).
import * as THREE from "three";
import { tapado } from "../mano-clara.js";
import { crearZonas } from "../mano-zonas.js";
import { crearPersonaje, MANO_PERSONAJE } from "../../manos/personaje.js";

export { MANO_PERSONAJE };
const ARRIBA = new THREE.Vector3(0, 1, 0), MANGA_M = 0.31, ESTIRA = 1.9, HOLGURA = 1.12, CADA_S = 0.05;      // lo que mide la manga, cuánto se alarga a lo más, el aire alrededor de una zona y cada cuánto se revisa qué tapa
const DEDOS = ["pulgar", "indice", "medio", "anular", "menique"];

/** @param {{ lienzo: HTMLCanvasElement, camara: () => any, zonas?: boolean }} o camara: la que dibuja (la de Tlahcuilo) */
export function crearManoPersonaje({ lienzo, camara, zonas = true }) {
  const YO = crearPersonaje({ renderer: { getDrawingBufferSize: (/** @type {any} */ v) => v.set(lienzo.width, lienzo.height), getPixelRatio: () => lienzo.width / (lienzo.clientWidth || 1) }, prenda: "bata", estilo: "azul", zonas });
  const Z = crearZonas(), hombro = new THREE.Vector3(), punto = new THREE.Vector3(), desde = new THREE.Vector3(), eje = new THREE.Vector3(), derecha = new THREE.Vector3(), p1 = new THREE.Vector3(), p2 = new THREE.Vector3(), p3 = new THREE.Vector3();
  let kit = /** @type {any} */ (null), cadaT = 0, tapas = /** @type {Record<string, number>} */ ({}), ultimas = /** @type {any[]} */ ([]), va = false;
  const px = (/** @type {any} */ v) => { p3.copy(v).project(camara()); return [(p3.x + 1) / 2 * lienzo.width, (p3.y + 1) / 2 * lienzo.height]; };
  const deUnMetro = (/** @type {any} */ v) => { const c = camara(), a = px(v); derecha.setFromMatrixColumn(c.matrixWorld, 0); const b = px(p2.copy(v).addScaledVector(derecha, 0.01)); return Math.hypot(a[0] - b[0], a[1] - b[1]) * 100; };

  /** el hombro: fuera de la pantalla, abajo y más cerca de quien mira. Así el brazo entra siempre de su lado */
  function ponerHombro(/** @type {any} */ de) {
    const c = camara(), lejos = p1.copy(de).applyMatrix4(c.matrixWorldInverse).z; p1.copy(de).project(c); const x = p1.x * 0.6 + 0.3;
    p2.set(0, 0, lejos * 0.62).applyMatrix4(c.projectionMatrix); hombro.set(x, -1.7, p2.z).unproject(c);
  }
  /** la manga llega hasta la orilla de abajo aunque la mano esté muy arriba */
  function alargar() {
    const a = YO.huesos.antebrazo; if (!a) return; a.getWorldPosition(p1); const c = camara(), largo = p1.distanceTo(hombro); let t = 1;
    for (let k = 1; k <= 24; k++) if (p2.copy(p1).lerp(hombro, k / 24).project(c).y < -1.06) { t = k / 24; break; }
    a.scale.y = Math.min(ESTIRA, Math.max(1, t * largo / MANGA_M));
  }
  /** los dedos, la palma y la manga como cápsulas, para saber qué tapan */
  function partes() {
    const H = YO.huesos, en = (/** @type {any} */ b) => b.getWorldPosition(new THREE.Vector3()), l = /** @type {any[]} */ ([]); if (!H.antebrazo) return l; const m = en(H.antebrazo), mete = (/** @type {any} */ a, /** @type {any} */ b, /** @type {number} */ r) => l.push({ a: a.toArray(), b: b.toArray(), r });
    for (const d of DEDOS) { const [a, b, c] = [1, 2, 3].map((k) => H[d + k] && en(H[d + k])); if (!a || !b || !c) continue; mete(m, a, 0.013); mete(a, b, 0.0105); mete(b, c, 0.0095); mete(c, c.clone().addScaledVector(c.clone().sub(b).normalize(), 0.02), 0.0085); }
    if (H.brazo) mete(m, en(H.brazo), 0.036); return l;
  }
  /** la silueta de una cosa en la pantalla. Una escala o un cilindro, a lo largo; un platillo, acostado */
  function silueta(/** @type {any} */ q) {
    if (q.de && q.a) { const a = p1.fromArray(q.de), k = deUnMetro(a), A = px(a), B = px(p1.fromArray(q.a)); return { a: A, b: B, r: (q.radio || 0.01) * k * HOLGURA }; }
    p1.set(q.x, q.y, q.z); const k = deUnMetro(p1), C = px(p1), r = (q.radio || 0.01) * k * HOLGURA; if (!q.plano) return { a: C, b: C, r };
    const c = camara(), alto = Math.max(0.25, Math.abs(p2.setFromMatrixColumn(c.matrixWorld, 2).y)), corto = r * alto; return { a: [C[0] - (r - corto), C[1]], b: [C[0] + (r - corto), C[1]], r: corto };
  }

  return {
    YO, Z, partes, vestir: (/** @type {any} */ m, /** @type {any} */ U) => { kit = U; return YO.vestir(m, U); }, get ultimas() { return ultimas; }, get hombro() { return hombro; }, get toda() { return YO.uniformes.uToda.value; },
    /** la mano, en lo que toma. Lo redondo y parado se toma por su eje; la muñeca, hacia quien mira @param {any} MANO @param {any} M @param {any} ojos @param {any} forma */
    seguir(MANO, M, ojos, forma) {
      const p = M.puntoMano(); if (!p) { if (va) { va = false; MANO.soltar(); } return; } va = true;
      // lo delgado se toma por donde dice su agarre («desde»); el puño no: su «desde» es de la holograma, y con él los dedos se metían 5 mm y el brazo no salía de abajo
      const por = p.postura !== "puño" && p.desde, o = M.nucleo.objeto(M.sostiene()), parado = o && forma?.tipo === "cilindro" && !por; punto.set(parado ? o.x : p.x, p.y, parado ? o.z : p.z); if (p.eje) eje.set(p.eje[0], p.eje[1], p.eje[2]); else eje.copy(ARRIBA);
      ponerHombro(punto); if (por) desde.fromArray(por).normalize(); else desde.copy(hombro).sub(punto).normalize(); derecha.setFromMatrixColumn(camara().matrixWorld, 0);
      MANO.mostrar(p.postura); MANO.intensidad(0.6); MANO.colocar(punto, p.eje || parado ? MANO.orientarEje(ojos, eje, desde, derecha) : MANO.orientarDesde(ojos, desde));
    },
    /** @param {number} dt @param {any} MANO @param {any[]} cosas lo que hay que ver, en metros y por importancia @param {boolean} leer */
    paso(dt, MANO, cosas, leer) {
      YO.brazo(hombro); YO.paso(dt, MANO); if (!MANO.visible) { Z.reiniciar(); YO.zonas([], 0); return; } alargar();
      const ojo = p1.setFromMatrixPosition(camara().matrixWorld).toArray();
      if ((cadaT -= dt) <= 0) { cadaT = CADA_S; const P = partes(); tapas = Object.fromEntries(cosas.map((q) => [q.id, tapado(ojo, q, P)])); }      // la curva de cada zona lo suaviza
      ultimas = cosas.map((q) => ({ id: q.id, fuera: !!q.fuera, tapa: tapas[q.id] || 0, ...silueta(q) }));
      const d = kit?.uDedo.value; if (d && d.x > -1e3 && !ultimas.some((q) => q.tapa > 0.15 && Math.hypot((q.a[0] + q.b[0]) / 2 - d.x, (q.a[1] + q.b[1]) / 2 - d.y) < q.r)) ultimas.push({ id: "dedo", fuera: true, tapa: 1, a: [d.x, d.y], b: [d.x, d.y], r: kit.uHueco.value });
      const { zonas: l, toda } = Z.paso(dt, ultimas, { leer }); YO.zonas(l, zonas ? toda : Math.max(toda, ...l.map((q) => (q.id === "dedo" ? 0 : q.w))));
    },
  };
}
