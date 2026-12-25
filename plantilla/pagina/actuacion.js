// Actuación: qué hace cada alumno y cuándo. El guion dice a dónde quiere llegar; unos resortes lo llevan, cada parte con
// su peso: los ojos llegan primero, luego la cabeza, el torso al último y el pelo se queda atrás. Sin cuadros clave.
import * as THREE from "three";
import { REPOSADA } from "./cara.js";
import { azar, ruido, suave, limitar, mezcla } from "./ritmo.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
/** Cuánto se cierra cada dedo (0 estirado, 1 cerrado) y cuánto se separan. */
export const MANO = {
  suelta: { ind: 0.22, med: 0.3, anu: 0.38, pul: 0.2, abre: 0.1 }, plana: { ind: 0.04, med: 0.02, anu: 0.05, pul: 0, abre: 0.5 },
  perilla: { ind: 0.42, med: 0.46, anu: 0.55, pul: 0.55, abre: 0.25 }, pinza: { ind: 0.5, med: 0.66, anu: 0.8, pul: 0.7, abre: 0 },
  agarra: { ind: 0.5, med: 0.52, anu: 0.54, pul: 0.5, abre: 0.1 }, puno: { ind: 0.95, med: 0.95, anu: 0.95, pul: 0.9, abre: 0 },
  abierta: { ind: -0.06, med: -0.03, anu: -0.03, pul: -0.15, abre: 1 }, apunta: { ind: 0, med: 0.9, anu: 0.95, pul: 0.7, abre: 0 },
};
export const NEUTRA = () => ({
  cuerpo: { x: 0, y: 0, z: 0, inclina: 0, gira: 0, ladea: 0, aire: 0 }, cabeza: { x: 0, y: 0, z: 0, estira: 0 }, copete: { x: 0, z: 0 },
  brazoI: { mano: V(0.165, 0.33, 0.04), codo: V(0.5, -0.2, -0.9), dedos: V(0.05, -0.97, 0.18), dorso: V(0.95, 0.05, 0.1), hombro: 0, cierra: { ...MANO.suelta } },
  brazoD: { mano: V(-0.165, 0.33, 0.04), codo: V(-0.5, -0.2, -0.9), dedos: V(-0.05, -0.97, 0.18), dorso: V(-0.95, 0.05, 0.1), hombro: 0, cierra: { ...MANO.suelta } },
  pieI: { x: 0, y: 0, z: 0, punta: 0, gira: 0.18 }, pieD: { x: 0, y: 0, z: 0, punta: 0, gira: -0.18 },
  cara: { ...REPOSADA },
});

// rapidez (rad/s) y amortiguamiento de cada parte: lo pesado, lento y sin rebote; lo ligero, rápido y con rebote
const PESO = { cuerpo: [7.5, 0.72], cabeza: [11, 0.6], copete: [15, 0.2], mano: [11, 0.74], codo: [7, 0.9], dedos: [13, 0.8], dorso: [13, 0.8], cierra: [17, 0.72], hombro: [10, 0.55], pieI: [12, 0.75], pieD: [12, 0.75], cara: [26, 0.75], mira: [34, 0.9] };

/** Junta un gesto sobre la pose meta: solo lo que el gesto dice. */
export function pon(meta, gesto) { for (const k in gesto) { const v = gesto[k]; if (v?.isVector3) meta[k].copy(v); else if (Array.isArray(v)) meta[k].fromArray(v); else if (typeof v === "object") pon(meta[k], v); else meta[k] = v; } return meta; }

export function crearActor(alumno, acto, { semilla = 1, fase = 0 } = {}) {
  const meta = NEUTRA(), X = NEUTRA(), canales = [], base = NEUTRA();
  (function junta(m, x, b, peso, camino) {
    for (const k in x) {
      const p = PESO[k] || peso, v = x[k];
      if (typeof v === "number") canales.push({ m, x, b, k, v: 0, brazo: camino.startsWith("brazo"), w: (/^mira/.test(k) ? PESO.mira : p)[0], z: (/^mira/.test(k) ? PESO.mira : p)[1] });
      else junta(m[k], v, b[k], p, camino + k);
    }
  })(meta, X, base, PESO.cuerpo, "");
  let t = 0, n = -1, desde = 0, momento = null, s = 0, parpado = 1.2 + azar(semilla), miraA = null, primera = true; const mira = { x: 0, y: 0 }, vieja = { x: 0, z: 0 }, u = V(0, 0, 0), q = new THREE.Quaternion();
  const r = (k) => azar(semilla * 13.7 + n * 3.1 + k), A = { alumno, meta, X, r, semilla, t: 0, mira: (p) => { miraA = p; }, hechos: {} };

  /** Alguien cerca hizo algo: en cuanto termine su momento (o ya, si puede) voltea a ver ese punto. */
  A.llamar = (punto, tarda = 0.4) => { if (acto.voltea) A.llamado = { punto, t: t + tarda }; };
  function avanzar(dt, foco) {
    t += dt; A.t = t; s += dt;
    if (A.llamado && t > A.llamado.t && momento && momento.nombre !== "voltea" && s > 0.6) { momento = { nombre: "voltea", dura: 1.7 + azar(n + semilla), punto: A.llamado.punto }; A.llamado = null; s = 0; n++; A.hechos = {}; }
    while (!momento || s >= momento.dura) { if (momento) s -= momento.dura; else s = fase; n++; desde = t; momento = acto.sigue(A, n, momento?.nombre); momento.dura ??= 2; A.hechos = {}; }
    for (const c of canales) c.m[c.k] = c.b[c.k];
    miraA = null; A.foco = foco; acto[momento.nombre](A, s, momento, meta);
    // la mirada: un punto en el espacio del alumno; los ojos van solos y la cabeza ayuda con lo que falta
    if (miraA) {
      u.copy(alumno.donde.cabeza); u.y += 0.13; u.subVectors(miraA, u); q.copy(alumno.mundo.cabeza).invert(); u.applyQuaternion(q).normalize();
      const salto = Math.floor(t * 1.7 + 0.5 * ruido(t * 0.8, semilla));                                   // los ojos nunca se quedan clavados
      mira.x = limitar(u.x * 2.6, -0.95, 0.95) + (azar(salto + semilla) - 0.5) * 0.22; mira.y = limitar(u.y * 3, -1.1, 0.8) + (azar(salto * 1.3 + semilla) - 0.5) * 0.14;
      meta.cara.miraX = mira.x; meta.cara.miraY = mira.y;
    }
    if (primera) { primera = false; for (const c of canales) c.x[c.k] = c.m[c.k]; }
    const pasos = Math.max(1, Math.ceil(dt * 120 - 1e-6)), h = dt / pasos, firme = A.firme || 1;      // firme: los brazos llegan más pronto (cuando la mano tiene que tocar algo)
    for (let i = 0; i < pasos; i++) for (const c of canales) { const w = c.brazo ? c.w * firme : c.w; c.v += (w * w * (c.m[c.k] - c.x[c.k]) - 2 * c.z * w * c.v) * h; c.x[c.k] += c.v * h; }
    // lo que siempre está vivo, encima de la actuación
    const P = X, f = 0.23 + 0.03 * azar(semilla + 5), aire = Math.sin(t * f * Math.PI * 2 + semilla * 2 + 0.6 * ruido(t * 0.2, semilla)), guarda = [P.cuerpo.aire, P.cuerpo.y, P.cabeza.x, P.cabeza.z, P.cara.cierreI, P.cara.cierreD, P.brazoI.hombro, P.brazoD.hombro, P.copete.x, P.copete.z, P.cuerpo.ladea];
    P.cuerpo.aire += aire; P.brazoI.hombro += 0.045 * aire; P.brazoD.hombro += 0.045 * aire; P.cuerpo.y += 0.0012 * aire; const suelto = momento.suelto ?? 1;
    P.cabeza.x += (0.02 * ruido(t * 0.5, semilla) - 0.012 * aire) * suelto; P.cabeza.z += 0.025 * ruido(t * 0.37, semilla + 1) * suelto; P.cuerpo.ladea += 0.012 * ruido(t * 0.21, semilla + 2) * suelto;
    if (t > parpado + 0.17) parpado = t + 0.9 + 3.6 * azar(Math.floor(t * 10) + semilla) ** 1.5 * (azar(t + semilla) > 0.15 ? 1 : 0.05);      // a veces, dos seguidos
    const b = t > parpado ? Math.sin(limitar((t - parpado) / 0.17) * Math.PI) ** 0.7 : 0; P.cara.cierreI = Math.max(P.cara.cierreI, b); P.cara.cierreD = Math.max(P.cara.cierreD, b);
    // el pelo se queda atrás de la cabeza
    const gx = (P.cabeza.x - vieja.x) / Math.max(dt, 1e-3), gz = (P.cabeza.z - vieja.z) / Math.max(dt, 1e-3); vieja.x = P.cabeza.x; vieja.z = P.cabeza.z; for (const c of canales) if (c.x === X.copete) c.v -= limitar(c.k === "x" ? gx : gz, -6, 6) * dt * 9;
    alumno.poner(P); acto.tras?.(A, dt);
    [P.cuerpo.aire, P.cuerpo.y, P.cabeza.x, P.cabeza.z, P.cara.cierreI, P.cara.cierreD, P.brazoI.hombro, P.brazoD.hombro, P.copete.x, P.copete.z, P.cuerpo.ladea] = guarda;
  }
  A.avanzar = avanzar; Object.defineProperty(A, "momento", { get: () => momento?.nombre }); return A;
}

/** Mueve el cuerpo para que un ojo quede justo en «punto» con esa inclinación. Devuelve { x, y, z } para cuerpo. */
export function acercarOjo(alumno, pose, lado, punto) {
  const p = NEUTRA(); pon(p, pose); alumno.poner(p);
  const o = V(lado * 0.0555, 0.1335, 0.148).applyQuaternion(alumno.mundo.cabeza).add(alumno.donde.cabeza);
  return { x: p.cuerpo.x + punto.x - o.x, y: p.cuerpo.y + punto.y - o.y, z: p.cuerpo.z + punto.z - o.z };
}

// ---------------------------------------------------------------- actos
/** Mirar por el microscopio, descubrir algo y contarlo.
 *  sitio (en el espacio del alumno): { ocular, perilla, mesa, orilla }; alGirar(cuánto): la perilla y la platina se mueven con su mano */
export function actoMicroscopio(alumno, sitio, { alGirar } = {}) {
  const O = sitio.ocular, K = sitio.perilla, M = sitio.mesa, doblado = { cuerpo: { inclina: 0.4, gira: 0.05, ladea: 0.05 }, cabeza: { x: 0.56, y: -0.03, z: 0.07 } };
  const cae = acercarOjo(alumno, doblado, 0.45, V(O.x, O.y + 0.006, O.z - 0.008));
  const enPerilla = (g) => ({ mano: V(K.x - 0.066, K.y + 0.012, K.z - 0.082), codo: V(-0.8, -0.5, -0.4), dedos: V(0.55, -0.12 + 0.16 * g, 0.82), dorso: V(-0.75, 0.55 - 0.5 * g, 0.4), cierra: { ...MANO.perilla, ind: 0.4 - 0.16 * g, med: 0.44 - 0.1 * g, pul: 0.5 + 0.2 * g } });
  const enMesa = { mano: V(0.215, M + 0.034, sitio.orilla + 0.05), codo: V(0.9, 0.1, -0.5), dedos: V(-0.25, -0.1, 0.96), dorso: V(0.1, 1, 0.1), cierra: { ...MANO.plana } };
  let giro = 0, antes = 0;
  function gira(A, s, dt) { const g = ruido(s * 0.9, A.semilla + 3) * suave(s / 0.8); giro += (g - antes) * 2; antes = g; alGirar?.(giro, dt); return g; }
  return {
    sigue(A, n, previo) {
      if (previo === "mira") return azar(A.semilla + n * 1.7) > 0.3 ? { nombre: "hallazgo", dura: 2.1 } : { nombre: "duda", dura: 2.8 };
      if (previo === "hallazgo") return { nombre: "cuenta", dura: 2.2 + 1.2 * azar(n + A.semilla) };
      return { nombre: "mira", dura: 4.2 + 4.5 * azar(n * 2.3 + A.semilla), suelto: 0.25 };
    },
    mira(A, s, _m, P) {
      const g = gira(A, A.t), aprieta = 0.5 + 0.5 * ruido(A.t * 0.6, 9);
      pon(P, doblado); pon(P.cuerpo, cae); P.cabeza.z += 0.03 * g;
      pon(P.brazoD, enPerilla(g)); pon(P.brazoI, enMesa); P.pieD.y = 0.03 * suave(ruido(A.t * 0.23, 5) * 3); P.pieD.punta = P.pieD.y * 14; P.pieD.z = -0.05; P.pieI.z = 0.03;
      pon(P.cara, { cierreD: 0.93 + 0.07 * aprieta, cierreI: 0.02, feliz: 0, cejaD: -0.75, cejaI: 0.55, inclina: -0.05, ancho: 1.7, curva: 0.35 + 0.35 * aprieta, bocaX: -0.35, miraX: 0.1 * g, miraY: 0 });
    },
    // primero se congela, luego la cara se da cuenta y al final se le va el cuerpo hacia atrás
    hallazgo(A, s, _m, P) {
      if (s < 0.34) { this.mira(A, s, _m, P); pon(P.cara, { cierreD: s > 0.16 ? 0 : 0.8, cejaI: 1.6, cejaD: s > 0.16 ? 1.5 : 0, abre: 0.25, ancho: 1.4 }); if (s > 0.2) { P.cuerpo.y -= 0.018; P.cuerpo.inclina += 0.06; } return; }
      const k = suave((s - 0.34) / 0.2);
      pon(P, { cuerpo: { x: cae.x * 0.3, y: 0.004, z: cae.z * 0.25 - 0.05, inclina: -0.14, gira: 0, ladea: -0.03 }, cabeza: { x: -0.04, y: 0.06, z: -0.07, estira: 0.02 }, pieD: { z: -0.05 }, pieI: { z: 0.03 } });
      pon(P.brazoD, { mano: V(-0.185, 0.5, 0.17), codo: V(-0.7, -0.7, -0.3), dedos: V(-0.3, 0.9, 0.3), dorso: V(-0.35, 0.2, -0.95), hombro: 0.22, cierra: MANO.abierta });
      pon(P.brazoI, { mano: V(0.25, 0.52, 0.1), codo: V(0.7, -0.7, -0.3), dedos: V(0.45, 0.85, 0.2), dorso: V(0.35, 0.2, -0.95), hombro: 0.22, cierra: MANO.abierta });
      pon(P.cara, { cierreI: -0.12, cierreD: -0.12, cejaI: 1.9 * k, cejaD: 1.9 * k, inclina: 0.08, ancho: 1.45, abre: 2.3 * k, redonda: 1, curva: 0 }); A.mira(V(O.x, O.y - 0.06, O.z + 0.06));
      if (s > 1.25) {                                         // se le escapa la risa: sube los hombros y junta las manos
        pon(P.cara, { redonda: 0, ancho: 3.1, abre: 1.9, curva: 1.7, feliz: 0.45, cejaI: 1.3, cejaD: 1.3 }); const b = Math.abs(Math.sin((s - 1.25) * 8.5));
        pon(P, { cuerpo: { inclina: 0.04, y: -0.012 + 0.03 * b }, cabeza: { x: -0.1, z: 0.08 } }); pon(P.brazoD, { mano: V(-0.03, 0.5, 0.17), dedos: V(0.35, 0.85, 0), dorso: V(-0.6, 0, 0.9), hombro: 0.3, cierra: MANO.puno }); pon(P.brazoI, { mano: V(0.045, 0.505, 0.165), dedos: V(-0.35, 0.85, 0), dorso: V(0.6, 0, 0.9), hombro: 0.3, cierra: MANO.puno });
      }
    },
    // voltea a contarlo a quien tenga cerca: la mano de ese lado platica y la otra señala el microscopio
    cuenta(A, s, _m, P) {
      const f = Math.floor(s / 0.85), va = Math.sin(limitar((s - f * 0.85) / 0.5) * Math.PI) * (0.4 + 0.6 * A.r(f)), otra = f % 2 ? 1 : -1;      // un ademán por frase, cada uno de distinto tamaño
      const habla = Math.max(0, Math.sin(s * 11 + 2 * ruido(s * 2, 4))) * (s < _m.dura - 0.6 ? 1 : 0), brinca = Math.exp(-s * 1.6) * Math.abs(Math.sin(s * 9));
      const a = A.foco || V(0.7, 0.8, 0.5), l = a.x > 0 ? 1 : -1, platica = l > 0 ? P.brazoI : P.brazoD, senala = l > 0 ? P.brazoD : P.brazoI;
      pon(P, { cuerpo: { x: cae.x * 0.2 + 0.012 * otra, y: -0.012 + 0.035 * brinca, z: -0.03, inclina: 0.05, gira: 0.12 * l, ladea: 0.05 * l }, cabeza: { z: 0.1 * otra }, pieI: { z: 0.03, gira: l > 0 ? 0.4 : 0 }, pieD: { z: -0.05, gira: l > 0 ? 0 : -0.4 } });
      pon(senala, { mano: V(K.x - 0.03 * l, K.y + 0.15 + 0.02 * va, K.z - 0.19), codo: V(-0.7 * l, -0.7, 0), dedos: V(0.12 * l, 0.05, 1), dorso: V(-0.35 * l, 0.95, 0), cierra: MANO.apunta });
      pon(platica, { mano: V(l * (0.2 + 0.03 * va), 0.44 + 0.1 * va, 0.09 + 0.03 * va), codo: V(0.8 * l, -0.6, -0.2), dedos: V(0.6 * l, 0.4 + 0.5 * va, 0.6), dorso: V(0.2 * l, -0.75 + 0.5 * va, 0.3), hombro: 0.1, cierra: { ...MANO.plana, abre: 0.7 } });
      pon(P.cara, { ancho: 2.7, abre: 0.7 + 1.5 * habla, curva: 1.4, feliz: 0.3, cejaI: 0.9, cejaD: 0.9, cierreI: 0, cierreD: 0 });
      if (f % 3 === 1) { pon(P.cabeza, { x: 0.15, y: 0.1 * l }); A.mira(V(O.x, O.y - 0.1, O.z)); } else { const z = P.cabeza.z; voltear(A, P, a); P.cabeza.z = z; P.cabeza.x -= 0.05 * habla + 0.06 * va; }
    },
    voltea(A, s, m, P) { pon(P.brazoD, { ...enPerilla(0) }); pon(P.brazoI, enMesa); pon(P, { cuerpo: { x: cae.x * 0.3, z: cae.z * 0.3, inclina: 0.06 } }); pon(P.cara, { ancho: 2.4, curva: 1.2, cejaI: 0.9, cejaD: 0.9 }); voltear(A, P, m.punto); },
    duda(A, s, _m, P) {
      pon(P, { cuerpo: { x: cae.x * 0.35, z: cae.z * 0.35, inclina: 0.1, gira: 0.05, ladea: 0.06 }, cabeza: { x: 0.12, y: 0.02, z: s > 1.3 ? -0.2 : 0.22 }, pieD: { z: -0.05 }, pieI: { z: 0.03 } });
      pon(P.brazoD, { mano: V(-0.2, 0.42 + 0.02 * Math.sin(s * 3), 0.13), codo: V(-0.8, -0.6, -0.3), dedos: V(-0.5, 0.35, 0.75), dorso: V(-0.2, -0.85, 0.2), cierra: MANO.abierta }); pon(P.brazoI, enMesa);
      pon(P.cara, { cejaI: 1.3, cejaD: -0.5, inclina: -0.12, ancho: 1.3, curva: -0.5, bocaX: 0.5, cierreD: 0.22 }); A.mira(s > 1.3 ? V(0.5, 1.1, 0.8) : V(O.x, O.y - 0.1, O.z + 0.08));
    },
  };
}

/** Gira cabeza y ojos hacia un punto (en el espacio del alumno); el torso acompaña un poco. */
function voltear(A, P, punto, cuanto = 1) {
  const c = A.alumno.donde.cabeza, dx = punto.x - c.x, dy = punto.y - c.y - 0.13, dz = punto.z - c.z, g = limitar(Math.atan2(dx, dz), -1.25, 1.25);
  P.cabeza.y = g * 0.8 * cuanto; P.cabeza.x = limitar(-Math.atan2(dy, Math.hypot(dx, dz)), -0.4, 0.5) * 0.8; P.cuerpo.gira += g * 0.22 * cuanto; A.mira(punto);
}
const v1 = V(0, 0, 0), v2 = V(0, 0, 0), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), EY = V(0, 1, 0);
/** Pone un objeto en el puño de una mano, parado y con la inclinación que se pida. baja: cuánto cuelga debajo del puño. */
function enPuno(alumno, l, objeto, baja, ix = 0, iz = 0) {
  const m = alumno.mundo["mano_" + l], L = alumno.lados[l];
  v1.copy(L.da).applyQuaternion(m).multiplyScalar(0.064); v2.copy(L.dorso).applyQuaternion(m).multiplyScalar(-0.034);
  objeto.position.copy(alumno.donde["mano_" + l]).add(v1).add(v2); qa.setFromAxisAngle(v2.set(1, 0, 0), ix); qb.setFromAxisAngle(v2.set(0, 0, 1), iz); objeto.quaternion.copy(qa).multiply(qb);
  objeto.position.sub(v1.copy(EY).multiplyScalar(baja).applyQuaternion(objeto.quaternion));
}

/** Mezclar: gira el matraz, le pone gotas y lo levanta a la luz para ver el color. objetos: { matraz, gotero }; alCambiar(color 0..1, ola, gota) */
export function actoMatraz(alumno, sitio, { matraz, gotero, alCambiar }) {
  let color = 0, meta = 0; const ORILLA = sitio.orilla, M = sitio.mesa;
  const sostiene = (P, x, y, z) => pon(P.brazoD, { mano: V(x, y, z), codo: V(-0.8, -0.7, -0.2), dedos: V(0.62, 0.02, 0.78), dorso: V(-0.78, 0.05, 0.62), cierra: MANO.agarra });
  const apoya = (P) => pon(P.brazoI, { mano: V(0.2, M + 0.034, ORILLA + 0.05), codo: V(0.9, 0.1, -0.5), dedos: V(-0.35, -0.08, 0.93), dorso: V(0.1, 1, 0.1), cierra: MANO.plana });
  let ix = 0, iz = 0, gota = -1, agarre = sitio.cuello;
  const A = {
    sigue(a, n, previo) {
      if (previo === "agita") return a.r(3) > 0.45 ? { nombre: "levanta", dura: 2.8 + a.r(4) } : { nombre: "gotea", dura: 3.4 };
      if (previo === "gotea") { return { nombre: "agita", dura: 2.6 + 2 * a.r(5) }; }
      return { nombre: previo === "levanta" ? "gotea" : "agita", dura: 3.4 };
    },
    agita(a, s, _m, P) {
      const f = suave(s / 0.4) * suave((_m.dura - s) / 0.5), w = s * 7.4; sostiene(P, -0.1 + 0.022 * f * Math.cos(w), 0.435 + 0.004 * f * Math.sin(w * 2), 0.255 + 0.018 * f * Math.sin(w)); ix = 0.2 * f * Math.sin(w + 0.6); iz = -0.2 * f * Math.cos(w + 0.6);
      apoya(P); pon(P, { cuerpo: { inclina: 0.02, ladea: -0.03, x: 0.012 }, cabeza: { x: 0.36, y: -0.1, z: 0.05 * Math.sin(w) * f + 0.05 } }); pon(P.cara, { curva: 0.7, ancho: 2, cierreI: 0.14, cierreD: 0.14 }); a.mira(v2.copy(matraz.position).setY(matraz.position.y + 0.04).clone());
      if (s > 0.8 && a.hechos.mezcla === undefined) { a.hechos.mezcla = 1; meta = a.pendiente ?? meta; }
    },
    gotea(a, s, _m, P) {
      sostiene(P, -0.1, 0.39, 0.27); ix = iz = 0; const baja = suave((s - 0.4) / 0.4) * suave((_m.dura - s) / 0.4), aprieta = s > 1 && s < 2.7 ? Math.max(0, Math.sin((s - 1) * 5.6)) : 0;
      pon(P.brazoI, { mano: V(0.04, 0.555 + 0.03 * (1 - baja), 0.265), codo: V(0.9, -0.6, -0.3), dedos: V(-0.85, -0.12, 0.5), dorso: V(0.3, 0.75, -0.1), cierra: { ...MANO.pinza, ind: 0.46 + 0.12 * aprieta, pul: 0.62 + 0.1 * aprieta } });
      pon(P, { cuerpo: { inclina: -0.03, ladea: 0.04 }, cabeza: { x: 0.3, y: -0.06, z: -0.1 } }); pon(P.cara, { ancho: 1.3, curva: 0.1, bocaX: 0.2, cejaI: -0.3, cejaD: -0.3, inclina: -0.05 }); a.mira(v2.copy(matraz.position).setY(matraz.position.y + 0.14).clone());      // concentrada
      const u = (s - 1.2) * 5.6 / (Math.PI * 2); gota = u > 0 && u < 1.6 ? u % 1 : -1; if (s > 1.6) a.pendiente = 0.2 + Math.floor(a.r(1) * 3) * 0.4;
    },
    levanta(a, s, _m, P) {
      const w = Math.sin(s * 2.6) * 0.09; sostiene(P, -0.235, 0.5, 0.235); ix = w; iz = -0.08;      // a contraluz, con el brazo estirado: se mira, no se huele
      apoya(P);
      pon(P.brazoI, { mano: V(0.13, 0.46, 0.14), dedos: V(-0.55, 0.75, 0.4), dorso: V(0.6, 0.2, 0.75), cierra: MANO.suelta });
      pon(P, { cuerpo: { inclina: -0.06, gira: -0.08, ladea: 0.05 }, cabeza: { x: 0.14, y: -0.55, z: s > 1.3 ? -0.14 : 0.1 } }); a.mira(v2.copy(matraz.position).setY(matraz.position.y + 0.03).clone());
      pon(P.cara, s > 0.7 ? { ancho: 2.7, abre: 1.3, curva: 1.5, cejaI: 1.2, cejaD: 1.2 } : { ancho: 1.5, curva: 0.2, cejaI: 0.9 });
    },
    voltea(a, s, m, P) { sostiene(P, -0.12, 0.42, 0.25); ix = iz = 0; apoya(P); pon(P.cara, { ancho: 2.6, curva: 1.3, abre: s > 0.7 ? 1.1 : 0.2, cejaI: 1, cejaD: 1 }); voltear(a, P, m.punto); },
    tras(a, dt) {      // después de posar: el matraz sigue a la mano y el agua se queda atrás
      agarre += (sitio.cuello - (a.momento === "gotea" ? 0.058 : 0.012) - agarre) * (1 - Math.exp(-dt * 7)); enPuno(alumno, "d", matraz, agarre, ix, iz); color += (meta - color) * (1 - Math.exp(-dt * 1.6));
      const hay = a.momento === "gotea"; gotero.visible = hay; if (hay) enPuno(alumno, "i", gotero, 0.1, 0, 0); alCambiar(color, iz, ix, hay ? gota : -1);
    },
  };
  return A;
}

/** Equilibrar: recorre el jinete, se agacha a ver el fiel al ras y asiente. objetos: alMover(jinete 0..1, inclinación del brazo) */
export function actoBalanza(alumno, sitio, { alMover }) {
  const M = sitio.mesa, B = sitio.brazo; let jinete = 0.4, va = 0.4, brazo = 0.05, vel = 0;       // B: { x0, x1, y, z, fiel } del brazo graduado
  const apoya = (P, l) => pon(P["brazo" + l.toUpperCase()], { mano: V(l === "i" ? 0.24 : -0.24, M + 0.034, sitio.orilla + 0.04), codo: V(l === "i" ? 0.9 : -0.9, 0.1, -0.5), dedos: V(l === "i" ? -0.3 : 0.3, -0.08, 0.95), dorso: V(0, 1, 0.1), cierra: MANO.plana });
  const mueve = (P) => { const x = mezcla(B.x0, B.x1, jinete); pon(P.brazoD, { mano: V(x - 0.035, B.y + 0.092, B.z - 0.075), codo: V(-0.8, -0.3, -0.4), dedos: V(0.28, -0.62, 0.72), dorso: V(-0.25, 0.75, 0.55), cierra: MANO.pinza }); return x; };
  return {
    sigue(a, n, previo) {
      if (previo === "ajusta") return a.r(2) > 0.35 ? { nombre: "agacha", dura: 2.4 + 1.2 * a.r(3) } : { nombre: "ajusta", dura: 1.8 };
      if (previo === "agacha") return a.r(6) > 0.4 ? { nombre: "listo", dura: 2.5 } : { nombre: "ajusta", dura: 2.2 };
      return { nombre: "ajusta", dura: 2.4 + 1.6 * a.r(4) };
    },
    ajusta(a, s, m, P) {
      if (a.hechos.va === undefined) { a.hechos.va = 1; va = limitar(0.5 + (a.r(8) - 0.5) * (m.dura < 2.3 ? 0.4 : 1.1), 0.08, 0.92); }
      jinete += (va - jinete) * 0.05 * suave((s - 0.5) / 0.3); const x = mueve(P); apoya(P, "i");
      pon(P, { cuerpo: { inclina: 0.2, ladea: 0.03, gira: 0.05 }, cabeza: { x: 0.36, y: 0.05, z: 0.04 } }); pon(P.cara, { ancho: 1.6, curva: 0.3, bocaX: -0.3, cejaI: -0.2, cejaD: 0.3 }); a.mira(V(x, B.y, B.z));
    },
    // al ras del brazo: así se lee sin error
    agacha(a, s, _m, P) {
      apoya(P, "i"); apoya(P, "d"); const t = 0.5 + 0.5 * Math.sin(s * 1.7);
      pon(P, { cuerpo: { y: -0.12 * suave(s / 0.4), z: -0.035, inclina: 0.16, ladea: 0.05 }, cabeza: { x: 0.02, y: 0.2, z: 0.12 } }); pon(P.brazoI, { hombro: 0.35 }); pon(P.brazoD, { hombro: 0.35 });
      pon(P.cara, { cierreI: 0.3, cierreD: 0.3 + 0.5 * t, cejaI: -0.4, cejaD: -0.6, ancho: 1.2, curva: -0.1 }); a.mira(V(B.fiel, B.y, B.z));
    },
    // quedó: asiente y aprieta el puño
    listo(a, s, _m, P) {
      const si = Math.sin(limitar((s - 0.2) / 0.9) * Math.PI * 4) * 0.13; apoya(P, "i"); apoya(P, "d");
      if (s > 0.9 && s < 2) pon(P.brazoD, { mano: V(-0.2, 0.47, 0.17), codo: V(-0.8, -0.6, 0), dedos: V(0.2, 0.85, 0.4), dorso: V(-0.6, 0.1, -0.75), hombro: 0.12, cierra: MANO.puno });
      pon(P, { cuerpo: { inclina: 0.02 }, cabeza: { x: 0.12 + si, z: -0.05 } }); pon(P.cara, { ancho: 2.8, curva: 1.5, abre: s > 0.5 ? 0.9 : 0, feliz: 0.35, cejaI: 0.8, cejaD: 0.8 }); a.mira(s > 1.9 ? V(-0.7, 0.8, 0.8) : V(0, B.y + 0.05, B.z));
    },
    voltea(a, s, m, P) { mueve(P); apoya(P, "i"); pon(P, { cuerpo: { inclina: 0.1 } }); pon(P.cara, { ancho: 2.2, curva: 1.1, cejaI: 1, cejaD: 1 }); voltear(a, P, m.punto); },
    tras(a, dt) { const o = (jinete - 0.5) * 0.16; vel += (-(brazo - o) * 30 - vel * 1.5) * dt; brazo += vel * dt; alMover(jinete, limitar(brazo, -0.07, 0.07)); },
  };
}

/** Anotar: escribe, piensa con el lápiz en el aire y curiosea. */
export function actoCuaderno(alumno, sitio, { lapiz, sentado = 0 }) {
  const M = sitio.mesa, Z = sitio.orilla + 0.11, silla = { cuerpo: { y: -sentado, z: 0 }, pieI: { z: 0.17, x: 0, y: 0.055 }, pieD: { z: 0.17, x: 0, y: 0.055 } };
  let renglon = 0;
  const hoja = (P) => pon(P.brazoI, { mano: V(0.1, M + 0.036, Z - 0.02), codo: V(0.9, 0, -0.5), dedos: V(-0.55, -0.1, 0.82), dorso: V(0.1, 1, 0.15), cierra: MANO.plana });
  const escribe = (P, x, z, y = 0) => pon(P.brazoD, { mano: V(-0.085 + x, M + 0.052 + y, Z - 0.045 + z), codo: V(-0.9, 0.1, -0.4), dedos: V(0.6, -0.28, 0.72), dorso: V(-0.45, 0.8, 0.2), cierra: MANO.pinza });
  return {
    sigue(a, n, previo) {
      if (previo === "anota") return a.r(3) > 0.4 ? { nombre: "piensa", dura: 2.4 + 2 * a.r(1) } : { nombre: "curiosea", dura: 2.2 + 1.5 * a.r(2) };
      return { nombre: "anota", dura: 3 + 3 * a.r(4), suelto: 0.6 };
    },
    anota(a, s, _m, P) {
      const u = (s / 1.5) % 1, v = s / 1.5 | 0; pon(P, silla); renglon = (v + (a.hechos.r ??= Math.floor(a.r(7) * 3))) % 4;
      hoja(P); escribe(P, u < 0.86 ? 0.07 * u / 0.86 + 0.004 * Math.sin(s * 23) : 0.07 * (1 - (u - 0.86) / 0.14), 0.03 - 0.02 * renglon + 0.006 * Math.sin(s * 31), u < 0.86 ? 0.003 * Math.max(0, Math.sin(s * 15)) : 0.014);
      P.cuerpo.inclina = 0.3; P.cuerpo.ladea = 0.05; pon(P.cabeza, { x: 0.45, y: 0.02, z: 0.1 + 0.03 * Math.sin(s * 1.3) }); pon(P.cara, { ancho: 1.7, curva: 0.4, bocaX: 0.25, cierreI: 0.15, cierreD: 0.15 }); a.mira(V(-0.02 + 0.07 * u, M, Z + 0.03));
    },
    piensa(a, s, _m, P) {
      pon(P, silla); hoja(P); pon(P.brazoD, { mano: V(-0.2, 0.5 - sentado + 0.008 * Math.sin(s * 5), 0.17), codo: V(-0.7, -0.8, 0), dedos: V(0.1, 0.9, 0.35), dorso: V(-0.8, 0.1, -0.4), cierra: MANO.pinza }); P.cuerpo.inclina = 0.04;
      pon(P.cabeza, { x: -0.12, y: 0.2, z: 0.12 }); pon(P.cara, { ancho: 1.3, curva: -0.2, bocaX: -0.4, cejaI: 1.2, cejaD: 0.2, inclina: 0.05 }); a.mira(s % 2.4 > 1.2 ? V(0.6, 1.3, 0.9) : V(0.2, 1.35, 0.8)); if (s > _m.dura - 0.6) pon(P.cara, { cejaI: 1.6, cejaD: 1.6, ancho: 2.4, curva: 1.3 });
    },
    curiosea(a, s, _m, P) { pon(P, silla); hoja(P); escribe(P, 0.02, 0, 0.02); P.cuerpo.inclina = 0.06; pon(P.cara, { ancho: 2.1, curva: 0.9, cejaI: 0.8, cejaD: 0.8 }); voltear(a, P, sitio.vecino); },
    voltea(a, s, m, P) { pon(P, silla); hoja(P); escribe(P, 0.02, 0, 0.02); P.cuerpo.inclina = -0.04; pon(P.cara, { ancho: 2.7, curva: 1.4, abre: s > 0.5 ? 1.2 : 0.3, cejaI: 1.4, cejaD: 1.4 }); voltear(a, P, m.punto); },
    tras() {
      const m = alumno.mundo.mano_d, L = alumno.lados.d; v1.copy(L.da).applyQuaternion(m); v2.copy(L.dorso).applyQuaternion(m);
      lapiz.position.copy(alumno.donde.mano_d).addScaledVector(v1, 0.105).addScaledVector(v2, -0.035); lapiz.quaternion.setFromUnitVectors(EY, v1.multiplyScalar(-0.75).addScaledVector(v2, 0.75).normalize());      // el lápiz sale entre el índice y el pulgar
    },
  };
}
