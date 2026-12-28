// Kit · el oficio de cada mano (regla 5 de comodidad, 28 dic 2026). La pieza dice «esto es una perilla» y aquí sale qué mano la toma, con qué
// postura ya medida, por dónde llega y qué no debe tapar. La tabla: kit/datos/oficios.json. Las posturas: manos/posturas.json.
//
//   En comodidad.json de la pieza:
//     "controles": { "luz": { "nombre": "Perilla de la luz", "tipo": "perilla", "nodo": "x_perilla", "sale": [1, 0, 0],
//                             "oficio": { "hace": "Cambia la luz", "mueve": "la luz", "para": "…", "cuando": "…" } } }
//     sale: hacia dónde sale el control, en el mundo (una palanca, hacia dónde apunta) · dos_lados: true si hay uno igual en cada lado
//     forma: "hoja" si es delgado y se dobla (un papel): se pellizca por las caras · lo que se lleva gira con la mano: su «sale» va en el sistema de su nodo
//     punto: dónde se toma, en su nodo, si no es donde sale solo · distingue: { "otro": "en qué se distinguen" }
//
//   const OF = crearOficios({ controles, nodo: (n) => TLA.nodos[n], zurdo });
//   en cada cuadro:  D.poner("luz", OF.de("luz", { gira }));      D: crearDosManos (kit/pieza/mano-personaje.js)
//     ocular: true mientras se mira por el ocular: ahí los dos tornillos son de la izquierda, también para zurdos (la derecha lleva el carro)
//     gira: cuánto se ha torcido la mano con él, en radianes, sobre «sale» · ve: lo que además no debe tapar
//   OF.sigue(id, t, { … }), con t en segundos: lo mismo que «de», pero si esa mano ya tenía otro control sale de él, cambia de postura afuera y entra
//     al nuevo. Así pasa del tornillo chico al grande sin atravesarlos y sin brincar.
//   OF.problemas: lo que falta declarar o no tiene postura de su tamaño.
import * as THREE from "three";
import { CON_MANO, SIN_MANO } from "./contrato.js";
import TABLA from "./datos/oficios.json" with { type: "json" };
import { giroEn, MANO_PERSONAJE } from "../manos/personaje.js";
import POSTURAS from "../manos/posturas.json" with { type: "json" };

export { TABLA };
/** los controles que no llevan mano: una tarjeta o un botón de la práctica (la lista está en contrato.js) */
/** @param {any} C */ export const llevaMano = (C) => !SIN_MANO.includes(C?.tipo);
const MANO_ESCALA = 0.176 / 0.1545 /* LARGO_M entre la malla, como en kit/pieza/mano-personaje.js */, FUERA_M = 0.03, SALE_S = 0.2, ACOMODA_S = 0.34, ENTRA_S = 0.26;
const LADO_M = 0.04 /* a partir de aquí, algo ya está de un lado */, HACIA = { de_lado: [1, 0, 0], abajo: [0, -1, 0], arriba: [0, 1, 0] };      // cómo estaba el control donde se midió
const largo = (/** @type {any} */ v) => Math.hypot(...v), uni = (/** @type {number[]} */ v) => { const l = largo(v) || 1; return v.map((x) => x / l); };
const caraDe = (/** @type {number[]} */ s) => (s[1] > 0.7 ? "arriba" : s[1] < -0.7 ? "abajo" : "de_lado");
const tiene = (/** @type {any} */ t) => typeof t === "string" && t.trim().length > 0;

/** Qué mano y qué postura. Solo números. @param {any} C el control declarado @param {{ x?: number, radio?: number | null, zurdo?: boolean, ocular?: boolean }} [o] x: dónde está, en metros desde el centro del instrumento · radio: el suyo, en metros
 *  @returns {{ lado: string, sale: number[], volteado: boolean, postura: any, eje: number[], desde: number[] | null, aviso: string }} */
export function manoDe(C, { x = 0, radio = null, zurdo = false, ocular = false } = {}) {
  const T = /** @type {any} */ (TABLA.tipos)[C.tipo]; if (!T) throw new Error(`el tipo «${C.tipo}» no existe: ${Object.keys(TABLA.tipos).join(", ")}`);
  const sale0 = uni(C.sale), otra = (/** @type {string} */ m) => (m === "izq" ? "der" : "izq"), costumbre = (ocular && T.en_ocular) || (zurdo ? otra(T.costumbre) : T.costumbre);
  // de qué lado está: por hacia dónde sale, y si no sale a un lado, por dónde queda
  const de = Math.abs(sale0[0]) > 0.5 ? sale0[0] : Math.abs(x) > LADO_M ? x : 0, lado = C.dos_lados || !de ? costumbre : de > 0 ? "der" : "izq";
  const volteado = !!C.dos_lados && Math.sign(sale0[0]) === (lado === "der" ? -1 : 1), sale = volteado ? [-sale0[0], sale0[1], sale0[2]] : sale0, s = lado === "der" ? 1 : -1, cara = caraDe(sale);
  const lejos = (/** @type {any} */ p) => (radio && p.radio_mm ? Math.abs(radio * 1000 - p.radio_mm) : 0), sirven = T.posturas.filter((/** @type {any} */ p) => (p.forma || "") === (C.forma || "") && (!p.cara || p.cara === cara) && (!p.ocular || ocular) && (!p.mano || p.mano === lado) && (p.eje === "punta" || p.eje === cara)).sort((/** @type {any} */ a, /** @type {any} */ b) => lejos(a) - lejos(b) || (b.cara || b.ocular ? 1 : 0) - (a.cara || a.ocular ? 1 : 0));      // cara: la que se midió para algo que se empuja desde ahí · ocular: la que libra el carro cuando se recorre la muestra
  const postura = sirven[0] || T.posturas.find((/** @type {any} */ p) => !p.mano || p.mano === lado) || T.posturas[0], eje = postura.llega ? uni([postura.llega[0] * s, postura.llega[1], postura.llega[2]]) : sale;
  const aviso = !sirven.length ? `«${T.nombre}» que sale hacia ${cara.replace("_", " ")}: no hay postura medida` : lejos(postura) > TABLA.radio_tolera_mm ? `mide ${(radio * 1000).toFixed(0)} mm de radio y la postura más cercana (${postura.id}) es de ${postura.radio_mm}` : "";
  // la muñeca llega por donde se midió; si el control mira hacia otro lado, por abajo y del lado de esa mano
  const como = /** @type {any} */ (HACIA)[postura.eje], medida = como && sale[0] * como[0] * s + sale[1] * como[1] > 0.8;
  return { lado, sale, volteado, postura, eje, desde: medida && !postura.muneca ? null : postura.muneca ? [postura.muneca[0] * s, postura.muneca[1], postura.muneca[2]] : [0.7 * s, -0.5, 0.5], aviso };
}

/** Lo que falta declarar. Sin 3D: también la corre la prueba de datos. @param {Record<string, any>} controles @returns {string[]} */
export function revisarControles(controles) {
  const mal = /** @type {string[]} */ ([]), L = Object.entries(controles || {}), FAMILIA = /** @type {Record<string, string>} */ ({ tornillo_grande: "tornillo", tornillo_chico: "tornillo" });
  if (!L.length) mal.push("no declara ningún control");
  for (const [id, C] of L) {
    if (SIN_MANO.includes(C.tipo)) continue;
    if (!CON_MANO.includes(C.tipo) || !(C.tipo in TABLA.tipos)) { mal.push(`«${id}»: su tipo es «${C.tipo}»; usa uno de ${CON_MANO.join(", ")}`); continue; }
    if (!tiene(C.nombre)) mal.push(`«${id}» no tiene nombre`); if (!tiene(C.nodo)) mal.push(`«${id}» no dice qué parte del modelo es (nodo)`);
    if (!Array.isArray(C.sale) || C.sale.length !== 3 || !C.sale.every(Number.isFinite) || !largo(C.sale)) mal.push(`«${id}» no dice hacia dónde sale`); else { const { aviso } = manoDe(C); if (aviso) mal.push(`«${id}»: ${aviso}`); }
    for (const [k, que] of [["hace", "qué hace"], ["mueve", "qué mueve"], ["para", "para qué"], ["cuando", "cuándo se usa"]]) if (!tiene(C.oficio?.[k])) mal.push(`«${id}» no dice ${que}`);
    if ("mano" in C || "postura" in C) mal.push(`«${id}» escribe su mano: la decide el kit`);
    // basta con que uno de los dos lo diga
    for (const [otro, O] of L) if (otro > id && (FAMILIA[O.tipo] || O.tipo) === (FAMILIA[C.tipo] || C.tipo) && !["boton", "se_lleva"].includes(C.tipo) && !tiene(C.distingue?.[otro]) && !tiene(O.distingue?.[id])) mal.push(`«${id}» y «${otro}» se parecen y nadie dice en qué se distinguen`);
    for (const otro of Object.keys(C.distingue || {})) if (!controles[otro]) mal.push(`«${id}» se distingue de «${otro}», que no existe`);
  }
  return mal;
}

/** Dónde se toma y qué tan grande es, medido en su propia malla, en el sistema del nodo: así la mano lo sigue cuando el instrumento se mueve
 *  @param {any} n @param {any} C @param {ReturnType<typeof manoDe>} M */
export function medirControl(n, C, M) {
  n.updateWorldMatrix(true, true); const s = M.sale, P = /** @type {number[][]} */ ([]), v = new THREE.Vector3(), por = (/** @type {number[]} */ p) => p[0] * s[0] + p[1] * s[1] + p[2] * s[2];
  n.traverse((/** @type {any} */ m) => { const a = m.isMesh && m.geometry.attributes.position; if (a) for (let k = 0; k < a.count; k++) P.push(v.fromBufferAttribute(a, k).applyMatrix4(m.matrixWorld).toArray()); });
  if (!P.length) return { punto: n.worldToLocal(n.getWorldPosition(v)).clone(), radio: null };
  const fin = P.reduce((m, p) => Math.max(m, por(p)), -1e9), punta = M.postura.eje === "punta", L = punta ? P.filter((p) => por(p) > fin - 0.003) : P, medio = [0, 1, 2].map((e) => { let a = 1e9, b = -1e9; for (const p of L) { a = Math.min(a, p[e]); b = Math.max(b, p[e]); } return (a + b) / 2; });
  const sube = fin - (M.postura.hondo_mm || 0) / 1000 - por(medio), c = medio.map((x, e) => x + s[e] * sube), radio = punta ? null : Math.min(...[0, 1, 2].filter((e) => Math.abs(s[e]) < 0.7).map((e) => { let m = 0; for (const p of P) m = Math.max(m, Math.abs(p[e] - medio[e])); return m; }));
  if (C.punto) { v.fromArray(C.punto); if (M.volteado) v.x = -v.x; } else n.worldToLocal(v.fromArray(c));
  return { punto: v.clone(), radio };
}

/** @param {{ controles: Record<string, any>, nodo: (n: string) => any, zurdo?: () => boolean }} o */
export function crearOficios({ controles, nodo, zurdo = () => false }) {
  const YA = /** @type {Record<string, any>} */ ({}), problemas = revisarControles(controles), p = new THREE.Vector3();
  /** se mide una vez por mano, no en cada cuadro */
  function lista(/** @type {string} */ id, ocular = false) {
    const z = zurdo(), k = `${id} ${z} ${ocular}`; if (YA[k]) return YA[k]; const C = controles[id], n = C && llevaMano(C) && C.tipo in TABLA.tipos && nodo(C.nodo); if (!n) return null;
    const x = medirControl(n, C, manoDe(C, { zurdo: z, ocular })), en = n.localToWorld(p.copy(x.punto)).x, M = manoDe(C, { x: en, radio: x.radio, zurdo: z, ocular }), m = medirControl(n, C, M); if (M.aviso && !problemas.includes(`«${id}»: ${M.aviso}`)) problemas.push(`«${id}»: ${M.aviso}`);
    return (YA[k] = { M, C, n, ...m });
  }
  const TIENE = /** @type {Record<string, { id: string, t: number, de?: string, t0?: number, va?: any }>} */ ({}), suave = (/** @type {number} */ k) => { k = Math.min(1, Math.max(0, k)); return k * k * (3 - 2 * k); };
  const giroDe = (/** @type {any} */ d) => giroEn(d.postura, { eje: d.eje, lado: d.lado, vuelta: d.gira, ...(d.llega ? { desde: d.llega } : {}) });
  /** de la muñeca al punto donde toma esa postura, en el mundo */
  const alcance = (/** @type {any} */ d, postura = d.postura) => { const a = MANO_PERSONAJE.puntos[postura]; return new THREE.Vector3(a[0] * (d.lado === "izq" ? 1 : -1), a[1], a[2]).multiplyScalar(MANO_ESCALA).applyQuaternion(giroDe(d)); };
  /** la misma mano, girada en el mundo: así pasa de un giro al otro de a poco */
  const girada = (/** @type {any} */ d, /** @type {any} */ g) => { const p = /** @type {any} */ (POSTURAS.posturas)[d.postura].desde, llega = d.llega || [p[0] * (d.lado === "izq" ? -1 : 1), p[1], p[2]], v = (/** @type {number[]} */ u) => new THREE.Vector3(...u).applyQuaternion(g).toArray(); return { ...d, eje: v(d.eje), llega: v(llega) }; };
  const afuera = (/** @type {any} */ d, k = 1) => d.punto.clone().addScaledVector(new THREE.Vector3(...d.eje).normalize(), FUERA_M * k);
  const OF = {
    problemas, tabla: TABLA, lista,
    /** Como «de», y si la mano viene de otro control, por afuera @param {string} id @param {number} t segundos @param {any} [o] */
    sigue(id, t, o = {}) {
      const d = OF.de(id, o); if (!d) return null; const h = TIENE[d.lado];
      if (!h || t - h.t > 0.5 || t < h.t) { TIENE[d.lado] = { id, t }; return d; }      // esa mano no estaba: llega por su camino de siempre
      h.t = t; if (h.id !== id) { h.de = h.t0 !== undefined && t - h.t0 < SALE_S ? h.de : h.id; h.id = id; h.t0 = t; h.va = null; }
      if (h.t0 === undefined) return d; const s = t - h.t0, viejo = h.de && h.de !== id && s < SALE_S ? OF.de(h.de, o) : null;
      if (viejo) return { ...viejo, punto: afuera(viejo, suave(s / SALE_S)), queda_s: d.queda_s };
      // al cambiar de postura cambia el punto por donde se toma: se empieza donde ya está la muñeca, para que no brinque
      if (!h.va && h.de && h.de !== id) { const v = OF.de(h.de, o); if (v) h.va = { punto: afuera(v).sub(alcance(v)).add(alcance(v, d.postura)), giro: giroDe(v).multiply(giroDe(d).invert()) }; }
      const k = s - SALE_S; if (k < ACOMODA_S && h.va) { const u = suave(k / ACOMODA_S); return { ...girada(d, h.va.giro.clone().slerp(new THREE.Quaternion(), u)), punto: h.va.punto.clone().lerp(afuera(d), u) }; }
      const e = suave((k - ACOMODA_S) / ENTRA_S); if (e >= 1) { h.t0 = undefined; h.de = undefined; return d; } return { ...d, punto: afuera(d, 1 - e) };
    },
    /** Listo para D.poner(…); null si el modelo no tiene esa parte @param {string} id @param {{ gira?: number, ve?: any[], queda_s?: number, ocular?: boolean }} [o] */
    de(id, { gira = 0, ve = [], queda_s = 0.4, ocular = false } = {}) {
      const L = lista(id, ocular); if (!L) return null; const { M, C } = L, lleva = C.tipo === "se_lleva", gq = lleva && L.n.getWorldQuaternion(new THREE.Quaternion()), con = (/** @type {number[]} */ u) => (gq ? new THREE.Vector3(...u).applyQuaternion(gq).toArray() : u), e = con(M.eje), sep = (M.postura.separa_mm || 0) / 1000; L.n.localToWorld(p.copy(L.punto)); const el = { id, x: p.x, y: p.y, z: p.z, radio: Math.min(0.016, Math.max(0.009, L.radio || 0)) };
      return { lado: M.lado, mide: true, postura: M.postura.id, tipo: C.tipo, punto: p.clone().addScaledVector(new THREE.Vector3(...e), -sep), eje: e, llega: M.desde && (C.forma ? con(M.desde) : M.desde), gira: M.volteado ? -gira : gira, queda_s, ve: [el, ...ve] };
    },
  }; return OF;
}
