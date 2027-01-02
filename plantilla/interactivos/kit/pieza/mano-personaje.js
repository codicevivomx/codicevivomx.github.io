// Molde · la mano de los personajes, en azul, para kit/pieza/mano.js (27 dic, decisión de Gato). Su forma y su pintura: manos/personaje.js.
// Aquí: cómo se acomoda a lo que toma, que el brazo salga siempre de abajo de la pantalla y qué partes se aclaran (kit/mano-zonas.js).
import * as THREE from "three";
import { tapado } from "../mano-clara.js";
import { crearZonas } from "../mano-zonas.js";
import { AZUL_SUAVE, LUZ_SUAVE, crearPersonaje, giroEn, MANO_PERSONAJE } from "../../manos/personaje.js";
import { suave } from "../pintura-suave.js";

export { MANO_PERSONAJE };
const ARRIBA = new THREE.Vector3(0, 1, 0), ABAJO = new THREE.Vector3(0, -1, 0), GRUESO_M = 0.055, MANGA_M = 0.31, ESTIRA = 1.9, HOLGURA = 1.12, CADA_S = 0.05, SOBRE_MESA_M = 0.05, CRUZA_M = 0.05;      // lo que mide la manga, cuánto se alarga a lo más, el aire alrededor de una zona y cada cuánto se revisa qué tapa
const DEDOS = ["pulgar", "indice", "medio", "anular", "menique"];

/** @param {{ lienzo: HTMLCanvasElement, camara: () => any, zonas?: boolean, lado?: string, escala?: number, piso?: number | null }} o camara: la que dibuja (la de Tlahcuilo) · lado: "izq" o "der", como en crearManos */
export function crearManoPersonaje({ lienzo, camara, zonas = true, lado = "der", escala = 1, piso = null }) {
  const HACIA = lado === "izq" ? -1 : 1, MANGA = MANGA_M * escala;
  // el ancho del lienzo se guarda y se renueva solo cuando cambia: preguntarlo en cada cuadro obligaba a acomodar toda la página (1 ene)
  let ancho = 0; if (typeof ResizeObserver !== "undefined") { addEventListener("resize", () => { ancho = 0; }); new ResizeObserver(() => { ancho = lienzo.clientWidth; }).observe(lienzo); }
  const YO = crearPersonaje({ renderer: { getDrawingBufferSize: (/** @type {any} */ v) => v.set(lienzo.width, lienzo.height), getPixelRatio: () => lienzo.width / (ancho || lienzo.clientWidth || 1) }, prenda: "bata", estilo: "azul", zonas }); if (suave()) YO.uniformes.uSol = { value: LUZ_SUAVE };
  const Z = crearZonas(), hombro = new THREE.Vector3(), punto = new THREE.Vector3(), desde = new THREE.Vector3(), eje = new THREE.Vector3(), derecha = new THREE.Vector3(), p1 = new THREE.Vector3(), p2 = new THREE.Vector3(), p3 = new THREE.Vector3();
  let kit = /** @type {any} */ (null), cadaT = 0, tapas = /** @type {Record<string, number>} */ ({}), ultimas = /** @type {any[]} */ ([]), va = false;
  const px = (/** @type {any} */ v) => { p3.copy(v).project(camara()); return [(p3.x + 1) / 2 * lienzo.width, (p3.y + 1) / 2 * lienzo.height]; };
  const deUnMetro = (/** @type {any} */ v) => { const c = camara(), a = px(v); derecha.setFromMatrixColumn(c.matrixWorld, 0); const b = px(p2.copy(v).addScaledVector(derecha, 0.01)); return Math.hypot(a[0] - b[0], a[1] - b[1]) * 100; };

  /** el hombro: fuera de la pantalla, abajo y más cerca de quien mira. Así el brazo entra siempre de su lado */
  function ponerHombro(/** @type {any} */ de, adentro = 0) {
    const c = camara(), lejos = p1.copy(de).applyMatrix4(c.matrixWorldInverse).z; p1.copy(de).project(c); const x = p1.x * 0.6 + (0.3 - adentro) * HACIA;
    p2.set(0, 0, lejos * 0.62).applyMatrix4(c.projectionMatrix); hombro.set(x, -1.7, p2.z).unproject(c);
    // nunca debajo de la mesa: se recorre hacia quien mira sobre el mismo rayo, así que en la pantalla queda en el mismo punto (31 dic)
    if (piso !== null) {
      // de muy cerca y con la mano fuera del cuadro, el hombro caía del otro lado y el brazo cruzaba el instrumento: se queda del lado de su mano
      hombro.x = HACIA < 0 ? Math.min(hombro.x, de.x + CRUZA_M) : Math.max(hombro.x, de.x - CRUZA_M); p2.setFromMatrixPosition(c.matrixWorld); const alto = piso + SOBRE_MESA_M; if (hombro.y < alto && p2.y > alto + 0.01) hombro.sub(p2).multiplyScalar((alto - p2.y) / hombro.y).add(p2);
      // de cerca ese punto queda pegado a la mano y la manga seguía de largo, por abajo de la mesa: ahí manda el hombro de la persona, de su lado y hacia el frente
      const u = Math.min(1, Math.max(0, (0.5 + lejos) / 0.2)); if (u) hombro.lerp(p2.set(de.x + 0.06 * HACIA, piso + 0.16, de.z + 0.38), u * u * (3 - 2 * u));
      const d = Math.hypot(hombro.x - de.x, hombro.z - de.z); if (d < MANGA) hombro.y = Math.max(hombro.y, de.y - (de.y - alto - 0.03) * d / MANGA);      // la punta de la manga tampoco baja de la mesa
    }
  }
  /** la manga llega hasta la orilla de abajo aunque la mano esté muy arriba */
  function alargar() {
    const a = YO.huesos.antebrazo; if (!a) return; a.getWorldPosition(p1); const c = camara(), largo = p1.distanceTo(hombro); let t = 1;
    for (let k = 1; k <= 24; k++) if (p2.copy(p1).lerp(hombro, k / 24).project(c).y < -1.06) { t = k / 24; break; }
    a.scale.y = Math.min(ESTIRA, Math.max(1, t * largo / MANGA));
  }
  /** la manga nunca baja de la mesa. Se atrasa tantito cuando la mano se mueve, y con el dedo rápido la cruzaba hasta 7 cm (1 ene): si la punta quedaría abajo, se levanta lo justo */
  function librarMesa() {
    const a = YO.huesos.antebrazo; if (!a || piso === null) return; a.updateWorldMatrix(true, false); a.getWorldPosition(p1);
    p2.set(0, -1, 0).transformDirection(a.matrixWorld); const alto = (piso + GRUESO_M - p1.y) / (MANGA * a.scale.y); if (p2.y >= alto) return;
    const sube = Math.min(0.6, alto), plano = Math.hypot(p2.x, p2.z) || 1e-6, k = Math.sqrt(1 - sube * sube) / plano; p2.set(p2.x * k, sube, p2.z * k).add(p1); a.parent.worldToLocal(p2).sub(a.position).normalize(); a.quaternion.setFromUnitVectors(ABAJO, p2); a.updateMatrixWorld(true);
  }
  /** los dedos, la palma y la manga como cápsulas, para saber qué tapan */
  function partes() {
    const H = YO.huesos, en = (/** @type {any} */ b) => b.getWorldPosition(new THREE.Vector3()), l = /** @type {any[]} */ ([]); if (!H.antebrazo) return l; const m = en(H.antebrazo), mete = (/** @type {any} */ a, /** @type {any} */ b, /** @type {number} */ r) => l.push({ a: a.toArray(), b: b.toArray(), r: r * escala });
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
    YO, Z, partes, vestir: (/** @type {any} */ m, /** @type {any} */ U) => { kit = U; return YO.vestir(m, U); }, ponerHombro, get ultimas() { return ultimas; }, get hombro() { return hombro; }, get toda() { return YO.uniformes.uToda.value; },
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
      YO.brazo(hombro); YO.paso(dt, MANO); if (!MANO.visible) { Z.reiniciar(); YO.zonas([], 0); return; } alargar(); librarMesa();
      const ojo = p1.setFromMatrixPosition(camara().matrixWorld).toArray();
      if ((cadaT -= dt) <= 0) { cadaT = CADA_S; const P = partes(); tapas = Object.fromEntries(cosas.map((q) => [q.id, tapado(ojo, q, P)])); }      // la curva de cada zona lo suaviza
      ultimas = cosas.map((q) => ({ id: q.id, fuera: !!q.fuera, tapa: tapas[q.id] || 0, ...silueta(q) }));
      const d = kit?.uDedo.value; if (d && d.x > -1e3 && !ultimas.some((q) => q.tapa > 0.15 && Math.hypot((q.a[0] + q.b[0]) / 2 - d.x, (q.a[1] + q.b[1]) / 2 - d.y) < q.r)) ultimas.push({ id: "dedo", fuera: true, tapa: 1, a: [d.x, d.y], b: [d.x, d.y], r: kit.uHueco.value });
      const { zonas: l, toda } = Z.paso(dt, ultimas, { leer }); YO.zonas(l, zonas ? toda : Math.max(toda, ...l.map((q) => (q.id === "dedo" ? 0 : q.w))));
    },
  };
}

// ---- las dos manos del personaje (27 dic, Gato: «usar sus manos»). Entran y salen por abajo, del lado del alumno, y miden 17.6 cm en todas las piezas.
//   const D = crearDosManos({ escena, lienzo, camara, cargador, calidad, zurdo: () => false });   D.cargar()
//   en ratos libres, antes de que salgan:  D.preparar(renderer, dibuja, sigue) → true si hizo algo (vuelve a llamarla)
//   en cada cuadro:  D.poner("grande", { postura: "girar", punto, … })   la mano que toca eso; al dejar de ponerla, se va
//                    D.paso(dt) → true si hay que dibujar
//   Los oficios («grande», «chico» y lo demás) no saben de izquierda o derecha: la izquierda hace lo «grande» y la derecha todo lo demás; «Soy zurdo» las cambia.
//   punto: lo que tocan las yemas (mundo) · eje + cara: una perilla (la palma mira a su cara; `gira`, en rad, la tuerce con ella) · palo: algo delgado (el cerillo)
//   mide: true si la postura se midió en su control (manos/posturas.json): punto es el centro del control, eje sale hacia afuera y `gira` va sobre ese eje
//   lado: "izq" o "der" si eso siempre va con esa mano, también para zurdos
//   saca: con «mide», al llegar y al soltar los dedos primero corren sobre el eje (true) o hacia donde diga ([x, y, z], mundo), para no atravesar lo que toman ni lo de junto
//   viene: cuánto se abre hacia un lado el camino de ida y de regreso ([x, y, z], mundo), para librar lo de junto
//   llega: con «mide», por dónde llega la muñeca, si el control no mira hacia donde se midió
//   Lo más fácil: que la pieza diga qué es cada control y kit/oficio-mano.js escriba todo esto:  D.poner("luz", OF.de("luz", { gira }))
//   ve: lo que no debe tapar, como en queVer() · leer: el paso es de leer · queda_s: lo que tarda en irse
export const LARGO_M = 0.176;
const MIDE_M = 0.1545, ENTRA_S = 0.3, SALE_S = 0.32, VIENE_M = 0.2, SACA_M = 0.045;      // la malla, de la muñeca a la punta del medio, extendida (medido en las dos) · lo que tarda en entrar y en salir · desde qué tan lejos
// Valores de Diseño, por confirmar en movimiento: el azul se pinta en tres tonos (sombra, medio y luz), sin rayas de escáner
const AZUL_DE = /** @type {Record<string, string>} */ ({ mano: "#3f9df5", unas: "#a9d6ff", puno: "#2f86df", manga_ropa: "#3c97ee", manga_bata: "#7cbcfa", boton: "#cfe6ff" });
const AZUL_DE_SUAVE = /** @type {typeof AZUL_DE} */ ({ mano: "#5795f3", unas: "#b9d3ff", puno: "#5b97f0", manga_ropa: "#6ba2f4", manga_bata: "#8fb8fa", boton: "#cfe6ff" });      // con la pintura suave
const LUZ = new THREE.Vector3(-0.78, 0.5, 0.12).normalize();      // en la pantalla: de la izquierda y un poco de arriba
const PINTA = { uCuerpo: 0.78, uOrilla: 0.96, uRayas: 0, uMezcla: 0.3, uForma: 0.3 }, PINTA_SUAVE = { ...PINTA, uMezcla: AZUL_SUAVE.tinte[1], uForma: 0 }, CONTORNO = "#0a3f88";
const BAJA_HASTA_M = 0.1;      // la manga es gruesa: con la muñeca a 10 cm de la mesa, libra
const DIAGONAL = 1.2;      // en el tornillo grande el brazo entra a 57° y no a 86°, como lo dibujó Diseño: libra el microscopio por 26 mm (modelos/manos/fuentes/medir-brazo.mjs)

/** @param {{ escena: any, lienzo: HTMLCanvasElement, camara: () => any, cargador: any, crearManos: any, calidad?: string, zonas?: boolean, zurdo?: () => boolean, reducido?: () => boolean, piso?: number | null }} o piso: la altura de la mesa (m); con ella, ni la mano ni el brazo pasan por debajo */
export function crearDosManos({ escena, lienzo, camara, cargador, crearManos, calidad = "alta", zonas = true, zurdo = () => false, reducido = () => false, piso = null }) {
  const escala = LARGO_M / MIDE_M, v = new THREE.Vector3(), w = new THREE.Vector3(), eX = new THREE.Vector3(), eY = new THREE.Vector3(), eZ = new THREE.Vector3(), m4 = new THREE.Matrix4();
  const una = (/** @type {string} */ lado) => {
    const P = crearManoPersonaje({ lienzo, camara, zonas, lado, escala, piso });
    const pintadas = /** @type {[string, any][]} */ ([]);
    // personaje.js vuelve a poner el color de piel en todas cada vez que viste una malla: el azul se pone otra vez en todas
    const vestir = (/** @type {any} */ m, /** @type {any} */ U) => { const n = m.material.name || m.name, mat = P.vestir(m, U); pintadas.push([n, mat]); for (const [k, x] of pintadas) { const AZUL = suave() ? AZUL_DE_SUAVE : AZUL_DE; if (AZUL[k]) x.uniforms.uBase.value.set(AZUL[k]); } return mat; };
    const MANO = crearManos({ escena, renderer: { domElement: lienzo }, cargador, calidad, modelo: "personaje", lado, escala, particulas: 1, vestir }), U = P.YO.uniformes;
    U.uSol = { value: suave() ? LUZ_SUAVE : LUZ };      // su propia luz, de lado: con la de la mesa, que cae de arriba, el dorso salía de un solo tono y no se distinguían los dedos
    for (const [k, x] of Object.entries(suave() ? PINTA_SUAVE : PINTA)) U[k].value = x; U.uTinte.value.set("#4fb0ff"); U.uTintaClara.value.set(CONTORNO); U.uLineaClara.value.set(1, 1);
    return { lado, P, MANO, pide: /** @type {any} */ (null), D: /** @type {any} */ (null), k: 0, resta: 0, ensayada: false, q: new THREE.Quaternion(), tuerce: new THREE.Quaternion(), donde: new THREE.Vector3() };
  };
  const H = { izq: una("izq"), der: una("der") }, todas = [H.izq, H.der]; let cargando = /** @type {Promise<any> | null} */ (null), compila = 0;      // compila: 0, falta · 1, en camino · 2, ya
  const deOficio = (/** @type {string} */ oficio) => ((oficio === "grande") !== zurdo() ? H.izq : H.der);

  /** la palma mira la cara de la perilla y los dedos la rodean; la muñeca, lo más hacia el hombro. `cara`: hacia dónde sale esa cara */
  function dePerilla(/** @type {any} */ h, /** @type {any} */ cara, /** @type {any} */ desde) {
    eZ.copy(cara).normalize(); eY.copy(desde).negate(); eY.addScaledVector(eZ, -eY.dot(eZ)); if (eY.lengthSq() < 1e-6) eY.set(0, 1, 0).addScaledVector(eZ, -eZ.y); eY.normalize();
    return h.q.setFromRotationMatrix(m4.makeBasis(eX.crossVectors(eY, eZ), eY, eZ));
  }
  function acomodar(/** @type {any} */ h) {
    const D = h.D, c = camara(), desde = v; h.donde.copy(D.punto); h.P.ponerHombro(h.donde, suave() && /^girar_grande/.test(D.postura) ? DIAGONAL : 0); desde.copy(h.P.hombro).sub(h.donde).normalize(); if (D.desde) desde.lerp(w.fromArray(D.desde).normalize(), 0.6).normalize();
    let q; if (D.mide) q = giroEn(D.postura, { eje: D.eje, lado: h.lado, vuelta: D.gira || 0, ...(D.llega ? { desde: D.llega } : {}) }); else if (D.cara) q = dePerilla(h, w.fromArray(D.cara), desde); else if (D.palo) q = h.MANO.orientarEje(c, w.fromArray(D.palo), desde, eX.setFromMatrixColumn(c.matrixWorld, 0)); else q = h.MANO.orientarDesde(c, desde, (D.ladea || 0) * (h.lado === "izq" ? 1 : -1));
    if (q !== h.q) h.q.copy(q); if (D.gira && D.eje && !D.mide) h.q.premultiply(h.tuerce.setFromAxisAngle(eY.fromArray(D.eje).normalize(), D.gira));
    // entra y sale por abajo: del hombro a su lugar, frenando
    const e = 1 - (1 - h.k) ** 3; if (e < 1 && !reducido() && D.saca) {      // lo que se lleva: los dedos llegan y se separan a lo largo de él, y lo demás del camino va por afuera
      const u = (/** @type {number} */ x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); }, f = 1 - h.k;
      h.donde.addScaledVector(eY.fromArray(D.saca === true ? D.eje : D.saca).normalize(), SACA_M * u(f / 0.45)).addScaledVector(eY.copy(h.P.hombro).sub(D.punto).normalize().add(w.fromArray(D.viene || [0, 0, 0])), VIENE_M * u((f - 0.3) / 0.7)); h.P.hombro.add(eY.copy(h.donde).sub(D.punto).setY(0));      // el hombro acompaña a la mano: si no, al irse la manga se hundía
    } else if (e < 1 && !reducido()) h.donde.addScaledVector(eY.copy(h.P.hombro).sub(D.punto).normalize(), VIENE_M * (1 - e));
    if (piso !== null) h.donde.y = Math.max(h.donde.y, Math.min(D.punto.y, piso + BAJA_HASTA_M));      // del camino hacia el hombro, lo que baja no llega a la mesa: la manga la cruzaba (1 ene)
  }
  return {
    H, deOficio, cargar: () => (cargando ||= Promise.all(todas.map((h) => h.MANO.cargar()))), get lista() { return todas.every((h) => h.MANO.lista); },
    /** Deja listas las manos antes de que salgan: la primera vez, three les mide el contorno y compila sus materiales, y eso trababa medio segundo a un celular sencillo (Gato, 1 ene).
     * Hace una cosa por llamada, para ratos libres, y dice si hizo algo. @param {any} renderer @param {() => void} dibuja dibuja la escena como siempre @param {() => void} sigue avisa que ya se puede llamar otra vez */
    preparar(renderer, dibuja, sigue) {
      if (!todas.every((h) => h.MANO.lista)) return false;
      for (const h of todas) { const ya = new Map(); let falta = /** @type {any} */ (null); h.MANO.raiz.traverse((/** @type {any} */ m) => { if (!m.isSkinnedMesh || !m.visible) return; if (m.boundingSphere) ya.set(m.geometry.attributes.position, m.boundingSphere); else falta ||= m; }); if (falta) { const e = ya.get(falta.geometry.attributes.position); if (e) falta.boundingSphere = e.clone(); else falta.computeBoundingSphere(); return true; } }      // el contorno de una malla mide lo mismo que ella
      if (!compila) { compila = 1; const ya = () => { compila = 2; sigue(); }; Promise.all(todas.map((h) => renderer.compileAsync?.(h.MANO.raiz, camara(), escena))).then(ya, ya); return true; }
      // la tarjeta de video termina de armar un material hasta que lo dibuja: cada mano se dibuja una vez, 50 m abajo de la mesa, donde no se ve
      if (compila === 2) for (const h of todas) if (!h.ensayada) { h.ensayada = true; const r = h.MANO.raiz; if (r.visible) continue; const y = r.position.y; r.visible = true; r.position.y = -50; r.updateMatrixWorld(true); dibuja(); r.visible = false; r.position.y = y; r.updateMatrixWorld(true); return true; }
      return false;
    },
    /** @param {string} oficio @param {any} d */
    poner(oficio, d) { const h = d.lado ? H[/** @type {"izq" | "der"} */ (d.lado)] : deOficio(oficio); h.pide = { ...d, oficio }; h.resta = d.queda_s ?? 0.3; },
    quitarTodas() { for (const h of todas) { h.pide = null; h.resta = 0; } },
    /** ya sin espera ni camino (al cambiar de pantalla) */
    esconder() { for (const h of todas) { h.pide = h.D = null; h.k = 0; h.resta = 0; h.MANO.raiz.visible = false; if (h.MANO.visible) h.MANO.soltar(); } },
    visibles: () => todas.filter((h) => h.MANO.visible).map((h) => h.lado),
    paso(/** @type {number} */ dt) {
      let vivo = false;
      for (const h of todas) {
        if (h.pide) { if (!h.D) h.k = 0; h.D = h.pide; h.pide = null; h.k = Math.min(1, h.k + dt / ENTRA_S); } else if (h.D) { if ((h.resta -= dt) > 0) h.k = Math.min(1, h.k + dt / ENTRA_S); else { h.k -= dt / SALE_S; if (h.k <= 0) { h.D = null; h.k = 0; } } }
        if (h.D && h.MANO.lista) {
          acomodar(h); if (h.k > 0.45 || h.resta > 0) h.MANO.mostrar(h.D.postura); else if (h.MANO.visible) h.MANO.soltar(); h.MANO.colocar(h.donde, h.q);
        } else if (h.MANO.visible) h.MANO.soltar();
        if (h.MANO.paso(dt)) vivo = true;
        // las yemas van pegadas a lo que tocan: el kit suaviza la mano 40 ms, y con eso los dedos se atrasaban y lo atravesaban
        if (h.D && h.MANO.visible) { h.MANO.raiz.position.copy(h.donde).sub(w.copy(h.MANO.agarre()).multiply(h.MANO.raiz.scale).applyQuaternion(h.MANO.raiz.quaternion)); h.MANO.raiz.updateMatrixWorld(true); vivo = true; }
        if (h.MANO.visible || h.D) h.P.paso(dt, h.MANO, h.D?.ve || [], !!h.D?.leer);
      }
      return vivo;
    },
  };
}
