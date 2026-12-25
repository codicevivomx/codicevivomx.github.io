// Lo que hace cada alumno. Aquí se dice a dónde va cada mano, qué mira y cuándo; los resortes de actuacion.js ponen el peso.
// Reglas: los ojos llegan antes que la mano · la mano toca lo que agarra (la cosa sigue a la mano, no al revés) · nada aparece ni vuela.
import * as THREE from "three";
import { pon, MANO } from "../../pagina/actuacion.js";
import { PERSONAS } from "../../pagina/personas.js";
import { suave, limitar, ruido, mezcla, azar } from "../../pagina/ritmo.js";
import { V } from "../../pagina/formas.js";
import { PERCHERO, GANCHO, GANCHO_BAJO, GANCHO_LENTES, LENTES_BAJO } from "./lugar.js";
import { LARGO } from "./bata.js";

const LADOS = [1, -1], de = (l) => (l > 0 ? "i" : "d"), entre = (t, a, b) => suave((t - a) / (b - a)), Y = V(0, 1, 0), PINZA = 0.072, NEUTRO = new THREE.Quaternion();
/** Los momentos de la bata, en segundos: descolgarla (0 a 2.4), ponérsela (2.4 a 5.2), acomodarla y abrocharla (5.2 a 7.6). */
export const B = { llega: 1.05, sale: 1.5, frente: 2.3, entra1: 2.75, sale1: 3.45, atras: 4.2, entra2: 4.35, sale2: 5.15, hombros: 5.85, botones: [6.05, 6.45, 6.85], fin: 7.6 };
/** Los de los lentes (y la banda): descolgarlos, traerlos al frente, abrir la correa, a la cara, la correa atrás y ajustarla. */
export const C = { llega: 0.80, sale: 1.05, frente: 1.48, abre: 1.70, cara: 2.22, atras: 2.72, fin: 3.45 }; const CH = { fin: 3.60 }, TR = { fin: 3.45 };
export const DURA = { bata: B.fin, lentes: C.fin, listo: 0.9 };

export function crearGestos({ L, quieto, IDS, A, camara0 }) {
  const v = V(), v2 = V(), v3 = V(), v4 = V(), q = new THREE.Quaternion(); let elegido = null;
  const lado = (P, l) => (l > 0 ? P.brazoI : P.brazoD);
  /** x va hacia afuera del cuerpo en los dos lados; la altura es la de alguien de pie */
  function brazo(a, P, l, mano, dedos, dorso, cierra, codo = [0.7, -0.6, -0.3], hombro = 0) { const M = lado(P, l); M.mano.set(mano[0] * l, mano[1] + a.y0, mano[2]); M.dedos.set(dedos[0] * l, dedos[1], dedos[2]); M.dorso.set(dorso[0] * l, dorso[1], dorso[2]); M.codo.set(codo[0] * l, codo[1], codo[2]); M.hombro = hombro; Object.assign(M.cierra, cierra); }
  const alegre = (P, k = 1) => pon(P.cara, { ancho: 2.5 + 0.5 * k, curva: 1.4, abre: 1.1 * k, feliz: 0.35 * k, cejaI: 0.9, cejaD: 0.9, cierreI: 0, cierreD: 0 });
  /** El punto que pellizcan el índice y el pulgar, como está ahora (o en la pose que se pide, si se da «M»). */
  function pellizco(a, l, sale) { const n = "mano_" + de(l), K = a.al.lados[de(l)]; return sale.copy(K.da).multiplyScalar(PINZA).addScaledVector(v3.copy(K.dorso), -0.012).applyQuaternion(a.al.mundo[n]).add(a.al.donde[n]); }
  /** Lleva la muñeca a donde haga falta para que el pellizco quede en «p» (espacio del alumno). */
  function pellizca(P, l, p, dedos, dorso, cierra, codo, hombro) { const M = lado(P, l); M.dedos.set(dedos[0] * l, dedos[1], dedos[2]).normalize(); M.dorso.set(dorso[0] * l, dorso[1], dorso[2]).addScaledVector(M.dedos, -M.dorso.dot(M.dedos)).normalize(); M.mano.copy(p).addScaledVector(M.dedos, -PINZA).addScaledVector(M.dorso, 0.012); M.codo.set(codo[0] * l, codo[1], codo[2]); M.hombro = hombro; Object.assign(M.cierra, cierra); }
  /** Pasa de una pose de brazo a otra poco a poco: k de 0 a 1. */
  const CUATRO = ["mano", "dedos", "dorso", "codo"], G1 = { mano: V(), dedos: V(), dorso: V(), codo: V() }; function guarda(M) { for (const k of CUATRO) G1[k].copy(M[k]); G1.hombro = M.hombro; G1.cierra = { ...M.cierra }; }
  function hacia(P, l, k, hace) { const M = lado(P, l); if (k <= 0) return; if (k >= 1) return hace(); guarda(M); hace(); for (const n of CUATRO) M[n].lerpVectors(G1[n], M[n], k); M.hombro = mezcla(G1.hombro, M.hombro, k); for (const n in M.cierra) M.cierra[n] = mezcla(G1.cierra[n], M.cierra[n], k); }

  // ---- el perchero, visto desde cada quien
  const bajo = (a) => a.id === "corto", sitio = (a) => (bajo(a) ? { x: PERCHERO.x + 0.45, z: PERCHERO.z + 0.16, giro: -0.30 } : { x: PERCHERO.x + 0.40, z: PERCHERO.z + 0.12, giro: -0.34 });
  const gancho = (a, sale = V()) => { sale.set(0.0875, (bajo(a) ? GANCHO_BAJO : GANCHO) + 0.026, 0); L.perchero.localToWorld(sale); return a.g.worldToLocal(sale); };

  // ---------------------------------------------------------------- la bata
  const estado = (a) => (a.tela ||= { pos: V(), antes: V(), vel: V(), mece: V(), vm: V(), cola: V(), vc: V(), cad: V(), cadAntes: V(), con: "gancho", suelto: 0, giro: 0 });
  function sinBata(a) { const E = a.bata.E, S = estado(a); a.actor.firme = 1; E.baja = E.recarga = 0; E.toma.i.k = E.toma.d.k = 0; a.puesta.visible = false; a.viste.uBata.value = 0; a.viste.uManga.value.set(9, 9); a.viste.uCierra.value = 0; S.con = "gancho"; S.nuevo = true; Object.assign(E, { junta: 1, ancho: 1, cierra: 0, fin: 0 }); for (const l of ["i", "d"]) { E.abre[l] = 0; E.puesta[l] = 0; E.d[l] = LARGO; E.entra[l] = 0; } a.bata.malla.visible = false; }
  function conBata(a) { a.actor.firme = 1; a.bata.malla.visible = false; a.puesta.visible = true; a.viste.uBata.value = 1; a.viste.uManga.value.set(-9, -9); a.viste.uCierra.value = 1; estado(a).con = "cuerpo"; }

  function bata(a, t, P) {
    if (quieto) { const l = t < 0.5 ? -1 : 0, H = gancho(a, v2).clone(); a.actor.mira(t < 0.5 ? H : camara0(a)); if (l) pellizca(P, -1, H, [0.86, 0.42, 0.18], [0.1, 0.35, 1], MANO.pinza, [0.6, -0.8, 0.1], 0.16); else alegre(P, 0.8); return; }      // corta y clara: toca su bata y ya la trae
    const E = a.bata.E, S = estado(a), H = gancho(a, v2).clone(), sil = !!a.silla;
    // el cuerpo: se va hacia el perchero, regresa, deja pasar la bata por la espalda y se sacude los hombros
    const ve = entre(t, 0.25, 0.9) * (1 - entre(t, B.sale - 0.1, B.frente - 0.1)), mete1 = entre(t, B.frente + 0.1, B.entra1 + 0.2) * (1 - entre(t, B.sale1, B.atras)), tuerce = entre(t, B.sale1 - 0.15, B.atras) * (1 - entre(t, B.sale2 - 0.35, B.sale2 + 0.15)), sac = Math.sin(limitar((t - B.sale2 - 0.12) / 0.55) * Math.PI), abro = entre(t, B.hombros, B.botones[0]) * (1 - entre(t, B.fin - 0.45, B.fin - 0.15));
    P.cuerpo.gira = -0.34 * ve - 0.14 * mete1 + 0.34 * tuerce; P.cuerpo.ladea = (sil ? -0.20 : -0.10) * ve * -1 + 0.05 * tuerce; P.cuerpo.inclina += 0.05 * ve + (sil ? 0.24 : 0.09) * tuerce + 0.05 * abro - 0.05 * sac; if (!sil) { P.cuerpo.x = -0.030 * ve + 0.016 * mete1 - 0.018 * tuerce; P.cuerpo.y -= 0.006 * ve + 0.010 * tuerce; P.pieI.punta = 0.55 * ve; P.pieI.y = 0.018 * ve; P.pieD.punta = 0.35 * mete1; P.pieD.y = 0.010 * mete1; } P.cuerpo.y += 0.007 * sac;
    // la mirada va por delante de la mano
    if (t < B.sale) { a.actor.mira(H); P.cabeza.y = -0.50 * entre(t, 0.05, 0.4); P.cabeza.x = bajo(a) ? 0.12 : -0.06; } else if (t < B.entra1 + 0.15) { a.actor.mira(v.copy(E.pos).add(v3.set(0, -0.05, 0))); P.cabeza.y = -0.22; P.cabeza.x = 0.10; } else if (t < B.sale1 - 0.1) { a.actor.mira(v.copy(a.al.donde.mano_d)); P.cabeza.y = -0.30; P.cabeza.x = 0.12; } else if (t < B.entra2 + 0.45) { a.actor.mira(v.set(0.32, 0.45 + a.y0, -0.05)); P.cabeza.y = 0.52 * entre(t, B.sale1 - 0.1, B.sale1 + 0.4); P.cabeza.x = 0.16; P.cabeza.z = -0.05; } else if (t < B.hombros - 0.1) { P.cabeza.x = -0.05; P.cabeza.z = 0.06 * Math.sin(t * 9) * (1 - entre(t, B.hombros - 0.4, B.hombros)); a.actor.mira(camara0(a)); } else if (t < B.fin - 0.4) { a.actor.mira(v.set(0, 0.42 + a.y0, 0.30)); P.cabeza.x = 0.24; } else { a.actor.mira(camara0(a)); alegre(P, 0.8); }
    if (t < B.fin - 0.4) pon(P.cara, t > B.sale1 && t < B.sale2 ? { curva: 0.5, ancho: 2.0, cejaI: 0.9, cejaD: 0.5, bocaX: 0.3 } : { curva: 1.1, ancho: 2.3, cejaI: 0.6, cejaD: 0.6 });

    // ---- mano derecha: descuelga, pasa la bata a la izquierda, entra por su manga y luego sostiene la orilla
    const D = (k, f) => hacia(P, -1, k, f), I = (k, f) => hacia(P, 1, k, f), pin = MANO.pinza, casi = { ...MANO.pinza, ind: 0.25, med: 0.35, pul: 0.35, abre: 0.3 }, y0 = a.y0;
    const toma = (l, x, y, z, k) => { const T = E.toma[de(l)]; T.k = k; T.p.set(x * l, y, z); }; E.toma.i.k = E.toma.d.k = 0; a.actor.firme = 1.9;
    const ALTA = [0.86, 0.42, 0.18], ARR = [0.1, 0.35, 1], FR = V(-0.180, 0.585 + y0, 0.120);      // la sostiene a su derecha, de canto: nunca le tapa el cuerpo ni la cara
    D(entre(t, 0.28, 0.72), () => pellizca(P, -1, v.copy(H).add(v3.set(0.035, 0.012, 0.045)), ALTA, ARR, casi, [0.6, -0.8, 0.1], 0.12));
    D(entre(t, 0.66, 0.90), () => pellizca(P, -1, H, ALTA, ARR, t > B.llega - 0.10 ? pin : casi, [0.6, -0.8, 0.1], 0.16));
    D(entre(t, B.llega + 0.1, B.sale), () => pellizca(P, -1, v.copy(H).add(v3.set(0.05, 0.055, 0.05)), [0.78, 0.45, 0.42], ARR, pin, [0.7, -0.7, 0], 0.2));
    D(entre(t, B.sale - 0.05, B.frente), () => pellizca(P, -1, FR, [0.05, 0.62, 0.78], [0.75, 0.5, -0.2], pin, [0.9, -0.5, -0.4], 0.08));
    // la mano baja a la sisa y desde ahí se estira: la tela le corre por el brazo
    if (t > B.frente + 0.12) { D(entre(t, B.frente + 0.12, B.entra1 - 0.04), () => { const h = v.copy(a.bata.hueco.d); pellizca(P, -1, h, [0.35, -0.35, 0.86], [0.5, 0.8, 0.1], MANO.puno, [0.8, -0.4, -0.5], 0.05); });
      D(entre(t, B.entra1, B.sale1), () => brazo(a, P, -1, [0.205, 0.500, 0.205], [0.25, -0.12, 0.95], [0.35, 0.92, 0], t < B.sale1 - 0.1 ? MANO.puno : MANO.abierta, [0.75, -0.65, -0.2], 0.12)); }
    D(entre(t, B.sale1 + 0.1, B.atras), () => brazo(a, P, -1, [0.095, 0.50, 0.165], [-0.45, 0.70, 0.45], [0.6, 0.2, 0.75], pin, [0.95, -0.35, 0.05], 0.06));
    // ---- mano izquierda: recibe el cuello, lo pasa por el hombro, busca su manga por atrás
    const cuello = v2.copy(FR).lerp(v3.set(-0.115, 0.618 + y0, 0.095), entre(t, B.entra1 + 0.1, B.sale1 + 0.05)).clone();
    I(entre(t, B.sale + 0.05, B.frente - 0.12), () => pellizca(P, 1, cuello, [-0.80, 0.45, 0.30], [0.3, 0.2, 0.9], t > B.frente - 0.2 ? pin : casi, [0.75, -0.6, 0.35], 0.06));
    // suelta el cuello cuando la bata ya se sostiene en el otro hombro, abre el brazo por fuera y busca la manga atrás
    if (t > B.sale1 + 0.16) { I(entre(t, B.sale1 + 0.16, B.sale1 + 0.46), () => brazo(a, P, 1, [0.195, 0.500, 0.105], [0.10, 0.10, 0.99], [0.6, 0.8, 0], MANO.suelta, [0.95, -0.2, -0.3], 0.05));
      I(entre(t, B.sale1 + 0.38, B.entra2 - 0.08), () => { const h = v.copy(a.bata.hueco.i); pellizca(P, 1, h, [-0.22, -0.48, -0.84], [0.9, 0.1, -0.3], MANO.puno, [0.9, 0.15, -0.55], 0.04); });
      I(entre(t, B.entra2, B.entra2 + 0.45), () => brazo(a, P, 1, [0.225, 0.355, -0.085], [0.30, -0.90, -0.15], [0.9, 0.2, -0.1], MANO.puno, [0.6, 0.0, -0.9], 0.02)); I(entre(t, B.entra2 + 0.35, B.sale2), () => brazo(a, P, 1, [0.245, 0.465, 0.155], [0.35, -0.20, 0.90], [0.3, 0.95, 0], t < B.sale2 - 0.1 ? MANO.puno : MANO.abierta, [0.75, -0.65, -0.2], 0.10)); }
    // ---- las dos: jalan las solapas, acomodan el cuello y abrochan de arriba abajo
    if (t > B.sale2) { const k = entre(t, B.sale2 - 0.05, B.sale2 + 0.28), jala = Math.sin(limitar((t - B.sale2 - 0.2) / 0.5) * Math.PI), i = B.botones.findLastIndex((x, j) => t > x - (j ? 0.12 : 0.24)), n = B.botones.length, alto = [0.505, 0.445, 0.385], aprieta = i >= 0 ? Math.sin(limitar((t - B.botones[i]) / 0.28) * Math.PI) : 0;
      for (const l of LADOS) { hacia(P, l, k, () => { a.bata.punto(0.040 * l, 0.545 + 0.018 * jala, 0.088, v); toma(l, 0.040, 0.545, 0.088, entre(t, B.sale2 + 0.26, B.sale2 + 0.38) * (1 - entre(t, B.botones[0] - 0.2, B.botones[0] - 0.08))); pellizca(P, l, v.add(v3.set(0, 0, 0.004 + 0.018 * jala)), [-0.42, 0.80, -0.25], [0.55, 0.15, 0.85], pin, [0.95, -0.35, 0.15], 0.10 + 0.22 * jala); });
        if (i >= 0) hacia(P, l, entre(t, B.botones[0] - 0.24, B.botones[0] - 0.04), () => { const y = mezcla(alto[Math.max(0, i - 1)], alto[i], entre(t, B.botones[i] - 0.12, B.botones[i] + 0.04)); a.bata.punto(0.016 * l, y, 0.108, v); if (t > B.botones[0] - 0.06) toma(l, 0.016, y, 0.108, entre(t, B.botones[0] - 0.04, B.botones[0] + 0.05) * (1 - entre(t, B.fin - 0.55, B.fin - 0.45))); pellizca(P, l, v.add(v3.set(0.004 * l, 0.004 * (l > 0 ? aprieta : -aprieta), 0.004)), [-0.80, 0.30, -0.20], [0.35, 0.30, 0.90], pin, [0.95, -0.30, 0.1], 0.04); });
        hacia(P, l, entre(t, B.fin - 0.5, B.fin - 0.1), () => (sil ? brazo(a, P, l, [0.115, 0.400, 0.13], [-0.1, -0.2, 0.95], [0.25, 0.95, 0], MANO.suelta) : brazo(a, P, l, [0.165, 0.345, 0.075], [-0.05, -0.92, 0.35], [0.95, 0.05, 0.1], MANO.suelta, [0.6, -0.2, -0.8]))); }
      S.i = i; void n; }
  }
  /** La tela, después de mover el cuerpo: cuelga de lo que la sostiene y llega un poquito tarde. */
  /** Colgada, la pieza va entera, como péndulo: doblarla punto por punto cuesta 7 ms por cuadro y solo hace falta cuando la toman. H: su gancho, en el espacio del alumno. */
  const mR = new THREE.Matrix4(), mT = new THREE.Matrix4(), wH = V(), wV = V(), ejeZ = V(0, 0, 1);
  /** A qué velocidad va el gancho en el cuarto, visto desde el alumno: si quien camina o se voltea es él, lo colgado no se mece. */
  function deGancho(o, S, H, a, h) { wH.copy(H).applyMatrix4(o.malla.parent.matrixWorld); const w = (S.enCuarto ||= wH.clone()), s = wV.copy(wH).sub(w).divideScalar(h).applyAxisAngle(Y, -a.g.rotation.y); w.copy(wH); return s; }
  function cuelga(o, S, H, libre) {
    const m = o.malla, M = m.parent.matrixWorld; m.matrixAutoUpdate = false; m.matrixWorldNeedsUpdate = true; if (libre) { S.fija = null; m.matrix.identity(); o.cuadro(); return; }
    mR.makeRotationFromQuaternion(qa.setFromAxisAngle(ejeZ, S.mece.x)).multiply(mT.makeRotationX(-S.mece.z)); wH.copy(H).applyMatrix4(M); if (!S.fija) { o.cuadro(); S.fija = { M: M.clone(), W: wH.clone(), R: mR.clone().invert() }; }
    m.matrix.makeTranslation(H.x, H.y, H.z).multiply(mR).multiply(S.fija.R).multiply(mT.makeTranslation(-H.x, -H.y, -H.z)).multiply(mT.copy(M).invert()).multiply(mT.makeTranslation(wH.sub(S.fija.W))).multiply(S.fija.M);
  }
  function tela(a, t, dt) {
    const E = a.bata.E, S = estado(a), en = a.estado === "bata"; if (S.con === "cuerpo") return;
    if (en && t >= (quieto ? 0.5 : B.fin)) { conBata(a); return; }
    a.bata.malla.visible = !!a.conBata || en; if (!a.bata.malla.visible) return;
    const H = gancho(a, v), yaw = -Math.PI / 2 - a.g.rotation.y; let giro = yaw; E.pos.copy(H);
    if (en && !quieto) {
      const pd = pellizco(a, -1, v2), k = entre(t, B.llega + 0.05, B.llega + 0.18); E.pos.lerp(pd, k); if (t > B.llega + 0.12 && !S.jalon) { S.jalon = true; L.empuja(0.55, 0.16); }
      const pi = pellizco(a, 1, v4); E.pos.lerp(pi, entre(t, B.frente - 0.15, B.frente + 0.1)); const cu = a.al.mundo.pecho, nuca = v2.set(0, 0.628, -0.052).sub(a.al.reposo.pecho).applyQuaternion(cu).add(a.al.donde.pecho);
      const pasa = entre(t, B.sale1 + 0.12, B.atras); let rodea = 0; if (pasa > 0) { const ang = mezcla(Math.atan2(E.pos.x, E.pos.z), -Math.PI, pasa); if (!S.r0) S.r0 = 1; const r = mezcla(Math.hypot(E.pos.x - nuca.x, E.pos.z), 0.125, Math.min(1, pasa * 2)); E.pos.set(mezcla(Math.sin(ang) * r, nuca.x, pasa ** 3), mezcla(E.pos.y, nuca.y + 0.012 * Math.sin(pasa * Math.PI), pasa), mezcla(Math.cos(ang) * r, nuca.z, pasa ** 3)); rodea = ang + Math.PI; }      // siempre de cara a la espalda: así el lado suelto viene detrás y nunca cruza por enfrente
      giro = mezcla(mezcla(yaw, 1.50, entre(t, B.sale - 0.1, B.frente)), 1.75, entre(t, B.entra1, B.sale1)); if (pasa > 0) giro = mezcla(giro, rodea + a.actor.X.cuerpo.gira * pasa, entre(t, B.sale1 + 0.12, B.sale1 + 0.34));
      E.junta = 1 - 0.25 * entre(t, B.sale, B.frente) - 0.75 * entre(t, B.entra1 + 0.3, B.atras); E.entra.d = entre(t, B.entra1 - 0.10, B.entra1 + 0.06); E.d.d = LARGO * (1 - entre(t, B.entra1, B.sale1 + 0.1)); E.entra.i = entre(t, B.entra2 - 0.10, B.entra2 + 0.06); E.d.i = LARGO * (1 - entre(t, B.entra2, B.sale2)); E.recarga = entre(t, B.sale1 + 0.02, B.sale1 + 0.32); E.baja = entre(t, B.sale1 + 0.1, B.atras) * (1 - entre(t, B.entra2 + 0.25, B.sale2)); for (const l of LADOS) if (E.toma[de(l)].k) pellizco(a, l, E.toma[de(l)].a); E.puesta.d = entre(t, B.sale1 + 0.05, B.atras); E.puesta.i = entre(t, B.entra2 + 0.35, B.sale2 + 0.1);
      const c = S.i === undefined ? 0 : B.botones.reduce((s, b) => s + entre(t, b, b + 0.26) / 3, 0); E.cierra = c; const ab = entre(t, B.sale - 0.1, B.entra1) * (1 - 0.55 * entre(t, B.sale2, B.hombros)) * (1 - entre(t, B.botones[0] - 0.1, B.botones[1])); E.abre.i = E.abre.d = ab; E.fin = entre(t, B.fin - 0.35, B.fin - 0.05);
      a.viste.uBata.value = entre(t, B.sale1, B.sale2); a.viste.uManga.value.set(E.entra.i > 0.9 ? (E.d.i < 0.004 ? -9 : E.d.i) : 9, E.entra.d > 0.9 ? (E.d.d < 0.004 ? -9 : E.d.d) : 9);
    }
    E.giro.setFromAxisAngle(Y, giro);
    // el péndulo: la tela se queda atrás de quien la sostiene y luego se pasa tantito
    if (S.nuevo) { S.fija = null; S.antes.copy(E.pos); S.cadAntes.copy(a.al.donde.raiz); S.nuevo = false; S.mece.set(0, 0, 0); S.vm.set(0, 0, 0); S.cola.set(0, 0, 0); S.vc.set(0, 0, 0); S.jalon = false; }
    const h = Math.max(dt, 1e-3); S.vel.copy(E.pos).sub(S.antes).divideScalar(h); S.antes.copy(E.pos); deGancho(a.bata, S, E.pos, a, h); if (!en) S.vel.copy(wV);
     S.cad.copy(a.al.donde.raiz).sub(S.cadAntes).divideScalar(h); S.cadAntes.copy(a.al.donde.raiz);
    for (const k of ["x", "z"]) { const m = limitar(-S.vel[k] * 0.42, -0.55, 0.55) + 0.012 * ruido(t * 1.3, k === "x" ? 2 : 7), c = limitar(-S.cad[k] * 0.16, -0.03, 0.03); for (let r = h; r > 0; r -= 0.008) { const p = Math.min(r, 0.008); S.vm[k] += (70 * (m - S.mece[k]) - 5.2 * S.vm[k]) * p; S.mece[k] += S.vm[k] * p; S.vc[k] += (90 * (c - S.cola[k]) - 7 * S.vc[k]) * p; S.cola[k] += S.vc[k] * p; } }
    E.mece.set(S.mece.x, 0, S.mece.z).applyQuaternion(q.copy(E.giro).invert()); E.cola.copy(S.cola); cuelga(a.bata, S, E.pos, en);
  }

  // ---------------------------------------------------------------- lentes y banda: se descuelgan por la correa, se abren con las dos manos, se apoyan al frente y la correa pasa por atrás
  const ganchoL = (a, sale = V()) => { sale.set(GANCHO_LENTES.x, (bajo(a) ? LENTES_BAJO : GANCHO_LENTES.y) + 0.012, GANCHO_LENTES.z + 0.004); L.perchero.localToWorld(sale); return a.g.worldToLocal(sale); };
  const LENTES = { S: V(0.172, 0.757, 0.022), T: V(0, 0.785, -0.196), cuelga: [1.57, 0.50, 0.72], alza: 1.30, corre: V(), baja: 0 }, BANDA = { S: V(0.154, 0.908, 0.070), T: V(0, 0.838, -0.209), cuelga: [1.57, 0.72, 0.62], alza: 1.30, corre: V(0, -0.040, 0.016), baja: 1 }, qa = new THREE.Quaternion(), giroX = V(1, 0, 0);
  const cosa = (a, k) => (k === "lentes" ? a.goggles : a.banda), dato = (k) => (k === "lentes" ? LENTES : BANDA);
  /** Cómo van cuando ya los sostienen las dos manos: del pecho a la cara, y la correa por encima de la cabeza hacia atrás. */
  function pose(a, k, t) {
    const E = cosa(a, k).E, D = dato(k), k1 = entre(t, C.abre - 0.06, C.cara - 0.16), k2 = entre(t, C.cara - 0.30, C.cara), k3 = entre(t, C.cara + 0.04, C.atras), jala = Math.sin(limitar((t - C.atras - 0.06) / 0.42) * Math.PI);
    E.pos.set(0, mezcla(0.468, 0.665, k1) + a.y0, mezcla(0.235, 0.290, k1)); E.giro.setFromAxisAngle(giroX, mezcla(0.10, 0, k1)); E.alza = mezcla(mezcla(D.cuelga[0], D.alza, k1), 0, k3); E.junta = mezcla(D.cuelga[2], 0.10, k1) * (1 - k2); E.largo = mezcla(D.cuelga[1], 1, k1) + (a.peinado && a.id === "chongo" && k === "lentes" ? 0.55 : 0.10) * Math.sin(Math.PI * limitar(k3)) + 0.035 * jala;
    cosa(a, k).enCabeza(k2, v3.copy(D.corre).multiplyScalar(1 - (D.baja ? entre(t, C.cara + 0.10, C.atras) : 1))); return k2;
  }
  function poneAro(a, k, t, P) {
    const D = dato(k), O = cosa(a, k), H = ganchoL(a, v2).clone(), sil = !!a.silla, pin = MANO.pinza, casi = { ...MANO.pinza, ind: 0.25, med: 0.35, pul: 0.35, abre: 0.3 };
    if (quieto) { a.actor.mira(t < 0.5 ? H : camara0(a)); if (t < 0.5) pellizca(P, -1, H, [0.80, 0.45, 0.35], [0.1, 0.35, 1], pin, [0.6, -0.8, 0.1], 0.16); else alegre(P, 0.8); return; }
    const ve = entre(t, 0.12, 0.70) * (1 - entre(t, C.sale - 0.05, C.frente)), sube = entre(t, C.abre, C.cara) * (1 - entre(t, C.atras, C.fin - 0.3)), jala = Math.sin(limitar((t - C.atras - 0.06) / 0.42) * Math.PI); a.actor.firme = 2.1;
    P.cuerpo.gira = -0.30 * ve; P.cuerpo.ladea = (sil ? 0.20 : 0.11) * ve; P.cuerpo.inclina += 0.06 * ve - 0.03 * sube; if (!sil) { P.cuerpo.x = -0.040 * ve; P.pieI.punta = 0.5 * ve; P.pieI.y = 0.016 * ve; }
    if (t < C.sale) { a.actor.mira(H); P.cabeza.y = -0.48 * entre(t, 0.05, 0.35); } else if (t < C.cara - 0.35) { a.actor.mira(v.copy(O.E.pos)); P.cabeza.x = 0.20; } else { P.cabeza.x = mezcla(0.10, -0.06, entre(t, C.cara, C.atras)) - 0.05 * jala + 0.34 * D.baja * (1 - entre(t, C.atras + 0.34, C.fin - 0.02));      // la banda va más arriba: agacha la cabeza para alcanzarla
      a.actor.mira(camara0(a)); }
    const cierra = entre(t, C.cara - 0.34, C.cara - 0.18) * (1 - entre(t, C.cara + 0.22, C.cara + 0.40)) * (k === "lentes" ? 1 : 0.7); pon(P.cara, { curva: 1.0, ancho: 2.3, cejaI: 0.6, cejaD: 0.6, cierreI: cierra, cierreD: cierra }); if (t > C.atras + 0.25) alegre(P, 0.9);
    // la derecha la descuelga por la correa y la trae al frente; luego se pasa a su lado
    const manoD = (kk, f) => hacia(P, -1, kk, f), manoI = (kk, f) => hacia(P, 1, kk, f), CU = [0.80, 0.42, 0.42], DO = [0.1, 0.45, 0.9], FR = v4.set(-0.006, 0.622 + a.y0, 0.226).clone();
    manoD(entre(t, 0.22, 0.62), () => pellizca(P, -1, v.copy(H).add(v3.set(0.035, -0.004, 0.030)), CU, DO, casi, [0.6, -0.8, 0.1], 0.12)); manoD(entre(t, 0.56, C.llega - 0.04), () => pellizca(P, -1, v.copy(H).add(v3.set(0, -0.012, 0)), CU, DO, t > C.llega - 0.12 ? pin : casi, [0.6, -0.8, 0.1], 0.16));
    manoD(entre(t, C.llega + 0.06, C.sale), () => pellizca(P, -1, v.copy(H).add(v3.set(0.03, 0.030, 0.055)), CU, DO, pin, [0.7, -0.7, 0], 0.18)); manoD(entre(t, C.sale - 0.06, C.frente - 0.02), () => pellizca(P, -1, FR, [-0.72, 0.30, 0.45], [0.35, 0.55, 0.7], pin, [0.95, -0.5, -0.1], 0.06));
    if (t > C.sale + 0.1) {
      const g = { p: O.E.pos.clone(), q: O.E.giro.clone(), a: O.E.alza, l: O.E.largo, j: O.E.junta }, s = { i: V(), d: V() }; pose(a, k, t + (D.baja ? 0.09 : 0.03)); for (const l of LADOS) O.punto(D.S.x * l, D.S.y, D.S.z, s[de(l)]); O.E.pos.copy(g.p); O.E.giro.copy(g.q); O.E.alza = g.a; O.E.largo = g.l; O.E.junta = g.j;
      const alta = entre(t, C.cara - 0.2, C.atras), dd = [mezcla(-0.42, -0.20, alta), mezcla(0.80, 0.72, alta), mezcla(0.30, D.baja ? 0.22 : -0.50, alta)], od = [0.88, 0.25, 0.25], co = [0.95, -0.40, mezcla(0.1, -0.35, alta)], ho = 0.04 + (D.baja ? 0.72 : 0.26) * sube;
      manoI(entre(t, C.sale + 0.12, C.frente - 0.02), () => pellizca(P, 1, s.i, dd, od, t > C.frente - 0.1 ? pin : casi, co, ho)); manoD(entre(t, C.frente + 0.02, C.abre), () => pellizca(P, -1, s.d, dd, od, t > C.abre - 0.06 ? pin : casi, co, ho));
      for (const l of LADOS) hacia(P, l, entre(t, C.atras + 0.36, C.fin - 0.08), () => (sil ? brazo(a, P, l, [0.115, 0.400, 0.13], [-0.1, -0.2, 0.95], [0.25, 0.95, 0], MANO.suelta) : brazo(a, P, l, [0.165, 0.345, 0.075], [-0.05, -0.92, 0.35], [0.95, 0.05, 0.1], MANO.suelta, [0.6, -0.2, -0.8])));
    }
    if (k === "banda") a.suelto.pon(1 - entre(t, C.cara + 0.08, C.atras - 0.04));
  }
  /** Después de mover el cuerpo: van con la mano que los lleva y se quedan colgando tantito atrás. */
  function trasAro(a, k, t, dt) {
    const O = cosa(a, k), D = dato(k), E = O.E, S = (O.S ||= { mece: V(), vm: V(), antes: V(), nuevo: true }), en = a.estado === (k === "lentes" ? "lentes" : "pelo"), ya = k === "lentes" ? a.lentes.on : a.peinado; if (ya) { O.malla.visible = false; return; }
    if (en && t >= (quieto ? 0.5 : C.fin)) { if (k === "lentes") lentesYa(a); else peinado(a); return; }
    O.malla.visible = !!a.conBata || en; if (!O.malla.visible) return; const H = ganchoL(a, v), T0 = v2; if (k === "banda") H.add(v3.set(0, -0.004, -0.010));
    E.pos.set(0, 0, 0); E.giro.setFromAxisAngle(Y, mezcla(-a.g.rotation.y, 0, en ? entre(t, C.sale, C.frente) : 0)); [E.alza, E.largo, E.junta] = D.cuelga; E.toma.i.k = E.toma.d.k = 0; let k2 = 0;
    const pd = pellizco(a, -1, v4), toma = en && !quieto ? entre(t, C.llega - 0.02, C.llega + 0.08) : 0; H.lerp(pd, toma); if (toma > 0.5 && !S.jalon) { S.jalon = true; L.empuja(0.30, 0.10); }
    if (S.nuevo) { S.fija = null; S.antes.copy(H); S.nuevo = false; S.mece.set(0, 0, 0); S.vm.set(0, 0, 0); S.jalon = false; } const h = Math.max(dt, 1e-3); deGancho(O, S, H, a, h); for (const e of ["x", "z"]) { const m = limitar(-(en ? (H[e] - S.antes[e]) / h : wV[e]) * 0.40, -0.6, 0.6); for (let r = h; r > 0; r -= 0.008) { const p = Math.min(r, 0.008); S.vm[e] += (95 * (m - S.mece[e]) - 5.5 * S.vm[e]) * p; S.mece[e] += S.vm[e] * p; } } S.antes.copy(H);
    E.giro.premultiply(qa.setFromAxisAngle(giroX, -S.mece.z)).premultiply(qa.setFromAxisAngle(v3.set(0, 0, 1), S.mece.x)); O.forma(D.T.x, D.T.y, D.T.z, T0); E.pos.copy(H).sub(T0);
    if (en && !quieto && t > C.frente - 0.04) {
      const w = entre(t, C.frente, C.abre), g = { p: E.pos.clone(), q: E.giro.clone(), a: E.alza, l: E.largo, j: E.junta }; k2 = pose(a, k, t); E.pos.lerpVectors(g.p, E.pos.clone(), w); E.giro.copy(g.q.slerp(E.giro.clone(), w)); E.alza = mezcla(g.a, E.alza, w); E.largo = mezcla(g.l, E.largo, w); E.junta = mezcla(g.j, E.junta, w);
      const suelta = 1 - entre(t, C.atras + 0.30, C.atras + 0.40), ci = entre(t, C.frente - 0.02, C.frente + 0.06) * suelta, cd = entre(t, C.abre - 0.04, C.abre + 0.04) * suelta; let nx = V(); for (const [l, c] of [[1, ci], [-1, cd]]) if (c) nx.addScaledVector(pellizco(a, l, V()).sub(O.punto(D.S.x * l, D.S.y, D.S.z)), c * 0.5 * (1 - entre(t, C.cara, C.cara + (D.baja ? 0.45 : 0.18)))); E.pos.add(nx.clampLength(0, 0.04)); for (const [l, c] of [[1, ci], [-1, cd]]) { const M = E.toma[de(l)]; M.k = c; M.p.set(D.S.x * l, D.S.y, D.S.z); if (c) pellizco(a, l, M.a); }
    }
    cuelga(O, S, H, en);
  }
  /** El cristal va pegado al marco: en la mano, en el gancho o en la cara. */
  function cristal(a) { const O = a.goggles, m = a.cristal; m.visible = a.lentes.on || O.malla.visible; if (!m.visible) return; if (a.lentes.on) O.enCabeza(1); m.quaternion.copy(O.E.giro); m.position.copy(O.E.pos).sub(v.copy(O.C).applyQuaternion(O.E.giro)); }
  function lentesYa(a) { a.lentes.on = true; a.lentes.ver(true); a.goggles.malla.visible = false; if (a.al.mallas.lentes) a.al.mallas.lentes[1].visible = false; }

  // ---------------------------------------------------------------- el cabello: se junta con las dos manos, la liga sale de la muñeca y da las vueltas
  function peinado(a) { a.peinado = true; a.suelto?.pon(0); a.atado?.pon(1); if (a.melena) { a.melena.S.malla.visible = false; if (a.melena.A) a.melena.A.malla.visible = false; a.liga.visible = false; } if (a.banda) a.banda.malla.visible = false; }
  function sinPeinar(a) { a.peinado = false; if (a.melena) { a.melena.S.malla.visible = false; if (a.melena.A) a.melena.A.malla.visible = false; Object.assign(a.melena.E, { junta: 0, frente: 0, vuelta: 0, trenza: 0, encoge: 0 }); a.liga.visible = true; } if (a.banda) { a.banda.malla.visible = false; if (a.banda.S) a.banda.S.nuevo = true; } a.goggles.malla.visible = false; if (a.goggles.S) a.goggles.S.nuevo = true; }
  /** Los números del cabello en cada momento. */
  function melena(a, t) {
    const E = a.melena.E; if (a.id === "chongo") { E.junta = entre(t, 0.32, 1.18); E.vuelta = limitar((t - 1.42) / 1.05); E.vuelta = mezcla(E.vuelta, suave(E.vuelta), 0.3); E.encoge = entre(t, 2.34, 2.62); E.sube = entre(t, 2.46, 2.98) + 0.06 * Math.sin(Math.PI * limitar((t - 2.86) / 0.34)); }
    else { E.junta = entre(t, 0.26, 1.10); E.frente = entre(t, 0.72, 1.30) * (1 - entre(t, 2.72, 3.14)); E.trenza = 0.66 * entre(t, 1.22, 2.05) + 0.40 * entre(t, 2.15, 2.45); }
  }
  const enCara = (a, x, y, z) => { v.set(x, y, z).sub(a.al.reposo.cabeza).applyQuaternion(a.al.mundo.cabeza).add(a.al.donde.cabeza); return v; };
  function pelo(a, t, P) {
    if (a.banda) return poneAro(a, "banda", t, P);
    if (quieto) { if (t < 0.5) for (const l of LADOS) brazo(a, P, l, [0.175, 0.765, -0.05], [-0.45, 0.72, -0.5], [0.75, 0.25, -0.2], MANO.agarra, [0.95, -0.1, 0.1], 0.35); else alegre(P, 0.8); a.actor.mira(camara0(a)); return; }
    const baja = (d) => { for (const l of LADOS) hacia(P, l, entre(t, d, d + 0.42), () => (a.silla ? brazo(a, P, l, [0.115, 0.400, 0.13], [-0.1, -0.2, 0.95], [0.25, 0.95, 0], MANO.suelta) : brazo(a, P, l, [0.165, 0.345, 0.075], [-0.05, -0.92, 0.35], [0.95, 0.05, 0.1], MANO.suelta, [0.6, -0.2, -0.8]))); };
    a.actor.firme = 2.1; pon(P.cara, { curva: 0.9, ancho: 2.1, cejaI: 0.5, cejaD: 0.5 });
    if (!a.recoge) {      // el corto se lo peina hacia atrás con las dos manos
      const k = entre(t, 0.05, 0.42), pasa = entre(t, 0.45, 0.95) - entre(t, 0.95, 1.05) + entre(t, 1.10, 1.50); for (const l of LADOS) hacia(P, l, k, () => { enCara(a, 0.150 * l, 0.850 - 0.03 * pasa, 0.085 - 0.17 * pasa); const M = lado(P, l); M.mano.copy(v); M.dedos.set(-0.45 * l, 0.80, mezcla(-0.1, -0.5, pasa)); M.dorso.set(0.85 * l, 0.35, 0.1); M.codo.set(0.95 * l, -0.25, 0.1); M.hombro = 0.32; Object.assign(M.cierra, MANO.plana); });
      const c = entre(t, 0.35, 0.5) * (1 - entre(t, 1.45, 1.6)); P.cabeza.x = 0.22 * k * (1 - entre(t, 1.45, 1.7)); pon(P.cara, { cierreI: c, cierreD: c }); baja(1.50); if (t > 1.55) { alegre(P, 0.9); a.actor.mira(camara0(a)); } return;
    }
    const M = a.melena, E = M.E; melena(a, t + 0.03); const ch = a.id === "chongo", lados = (l, j) => { const an = mezcla(1.45, ch ? 2.86 : 2.5, j), r = mezcla(0.192, ch ? 0.19 : 0.15, j); return ch ? enCara(a, l * Math.sin(an) * r, 0.80, Math.cos(an) * r - 0.012) : enCara(a, l * Math.sin(an) * r, mezcla(0.79, 0.715, j), Math.cos(an) * r - 0.01); };
    const j = entre(t, 0.44, 1.02), T1 = [[-0.30, 0.90, -0.20], [0.90, 0.20, 0.10], [0.95, -0.20, 0.10]], AT = [[-0.62, 0.60, -0.45], [0.45, 0.50, -0.70], [0.95, 0.10, -0.25]];
    for (const l of LADOS) hacia(P, l, entre(t, 0.04, 0.42), () => { lados(l, j); pellizca(P, l, v, T1[0], T1[1], t > 0.42 ? MANO.agarra : MANO.abierta, T1[2], 0.34); });
    if (ch) {
      P.cabeza.x = 0.20 * entre(t, 0.35, 0.95) * (1 - entre(t, 2.75, 3.05)); const u0 = E.vuelta, g = M.cola(Math.min(1, u0 + 0.18), V()), dere = suave(limitar(0.5 - g.x / 0.07)), gira = entre(t, 1.05, 1.30); P.pieI.y = 0.022 * Math.max(0, Math.sin((t - 0.10) * 13)) * (t < 0.6 ? 1 : 0) + 0.022 * Math.max(0, Math.sin((t - 2.75) * 13)) * (t > 2.75 && t < 3.25 ? 1 : 0); P.pieD.y = 0.022 * Math.max(0, -Math.sin((t - 0.10) * 13)) * (t < 0.6 ? 1 : 0) + 0.022 * Math.max(0, -Math.sin((t - 2.75) * 13)) * (t > 2.75 && t < 3.25 ? 1 : 0); a.metaGiro = sitio(a).giro + (t > 0.08 && t < 2.72 ? 2.30 : 0);
      for (const l of LADOS) { const w = l > 0 ? 1 - dere : dere; hacia(P, l, gira, () => { M.nudo(v, 0.056 * l, -0.012, 0.004); v.lerp(g, w); pellizca(P, l, v, AT[0], AT[1], w > 0.5 ? MANO.pinza : MANO.agarra, AT[2], 0.26); }); if (t > 2.36) hacia(P, l, entre(t, 2.36, 2.52), () => { M.nudo(v, 0.060 * l, -0.030, 0.030); v.y = Math.min(v.y, 0.875 + a.y0); pellizca(P, l, v, AT[0], AT[1], MANO.agarra, AT[2], 0.32); }); }
      if (t < 2.7) a.actor.mira(v.set(0.35, 0.60 + a.y0, 0.60)); baja(2.84); if (t > 2.95) { P.cabeza.y = 0.16 * Math.sin((t - 2.95) * 12) * Math.exp(-(t - 2.95) * 4); alegre(P, 0.9); a.actor.mira(camara0(a)); }
    } else {
      // la izquierda la trae al frente; la derecha cruza y entre las dos la trenzan hacia abajo
      const f = entre(t, 0.72, 1.30), lleva = M.cola(0.46, V()), b = limitar(E.trenza, 0.42, 0.80), oc = Math.sin(t * 15); P.cabeza.y = 0.30 * f * (1 - entre(t, 2.6, 3.0)); P.cabeza.x = 0.20 * f * (1 - entre(t, 2.6, 3.0)); P.cabeza.z = -0.07 * f * (1 - entre(t, 2.6, 3.0)); P.cuerpo.gira = -0.10 * f * (1 - entre(t, 2.6, 3.1));
      hacia(P, 1, entre(t, 0.74, 0.98), () => pellizca(P, 1, lleva, mezclaV(T1[0], [-0.55, 0.55, 0.25], f), mezclaV(T1[1], [0.55, 0.35, 0.75], f), MANO.agarra, [0.95, -0.45, 0.1], 0.20)); hacia(P, -1, entre(t, 0.95, 1.28), () => { M.cola(0.52, v); v.x -= 0.02; pellizca(P, -1, v, [-0.78, 0.35, 0.10], [0.35, 0.35, 0.85], MANO.pinza, [0.90, -0.60, 0.2], 0.04); });
      const tz = entre(t, 1.20, 1.34) * (1 - entre(t, 2.58, 2.72)); for (const l of LADOS) hacia(P, l, tz, () => { M.cola(b, v); v.x += l * (0.020 + 0.010 * oc * l); v.y += 0.010 * oc * l; v.z += 0.010 * Math.max(0, -oc * l); pellizca(P, l, v, l > 0 ? [-0.55, 0.45, 0.10] : [-0.80, 0.30, 0.05], l > 0 ? [0.55, 0.35, 0.75] : [0.30, 0.40, 0.85], MANO.pinza, [0.92, -0.55, 0.15], 0.05); });
      hacia(P, -1, entre(t, 2.62, 2.95), () => brazo(a, P, -1, [0.165, 0.345, 0.075], [-0.05, -0.92, 0.35], [0.95, 0.05, 0.1], MANO.suelta, [0.6, -0.2, -0.8])); hacia(P, 1, entre(t, 2.60, 2.72) * (1 - entre(t, 2.98, 3.20)), () => { M.cola(0.40, v); const x = Math.max(0.12, v.x); v.x = x; v.z = Math.max(-0.10, v.z); pellizca(P, 1, v, [-0.30, 0.70, -0.20], [0.85, 0.2, 0.4], MANO.plana, [0.95, -0.3, -0.2], 0.22); }); hacia(P, 1, entre(t, 2.98, 3.35), () => brazo(a, P, 1, [0.165, 0.345, 0.075], [-0.05, -0.92, 0.35], [0.95, 0.05, 0.1], MANO.suelta, [0.6, -0.2, -0.8]));
      if (t > 0.8 && t < 2.7) a.actor.mira(M.cola(0.7, v)); else if (t >= 2.7) { alegre(P, 0.9); a.actor.mira(camara0(a)); }
    }
  }
  const mezclaV = (p, q2, k) => p.map((x, i) => mezcla(x, q2[i], k)), e1 = V(), e2 = V();
  function trasPelo(a, t) {
    if (a.banda || !a.recoge) return; const M = a.melena, en = a.estado === "pelo", F = a.id === "chongo" ? CH.fin : TR.fin; if (a.peinado) return;
    if (en && t >= (quieto ? 0.5 : F)) { peinado(a); return; }
    // la liga, en la muñeca derecha hasta que hace falta
    const w = a.al.mundo.antebrazo_d, da = e1.copy(a.al.lados.d.da).applyQuaternion(w); a.liga.position.copy(a.al.donde.mano_d).addScaledVector(da, 0.004); a.liga.quaternion.setFromUnitVectors(Y, da); let r = 0.040; a.liga.visible = true; if (!en || quieto) { a.liga.scale.setScalar(r); return; }
    melena(a, t); const ch = a.id === "chongo"; a.suelto.pon(0); M.S.malla.visible = t < (ch ? 3.10 : 2.60); M.A.malla.visible = ch ? M.E.encoge > 0.02 : M.E.trenza > 0;
    const k = ch ? entre(t, 1.06, 1.40) : entre(t, 2.02, 2.34); if (k > 0) { const p = pellizco(a, -1, e2), base = ch ? M.cola(0, v).clone() : M.cola(0.77, v).clone(); if (ch) M.nudo(base, 0, 0, 0.004); const q1 = Math.min(1, k * 2), q3 = Math.max(0, k * 2 - 1); a.liga.position.lerp(p, suave(q1)).lerp(base, suave(q3)); const eje = ch ? M.eje(v2) : v2.copy(M.cola(0.72, v3)).sub(M.cola(0.82, v)).normalize(); qa.setFromUnitVectors(Y, eje); a.liga.quaternion.slerp(qa, suave(q3)); r = mezcla(0.040, ch ? 0.040 : 0.021, suave(q3)); } a.liga.scale.setScalar(r); a.liga.visible = t < (ch ? 2.62 : 2.42); M.cuadro();
  }

  // ---------------------------------------------------------------- todo lo demás
  const cabezaDe = (a, b) => { v.copy(b.al.donde.cabeza); v.y += 0.13; b.g.localToWorld(v); return a.g.worldToLocal(v).clone(); };
  const GESTOS = {
    // platican: uno habla y los demás lo ven; de vez en cuando alguien voltea contigo
    platica(a, t, P, T) {
      const i = IDS.indexOf(a.id), n = Math.floor(T / 3.1), habla = IDS[[0, 3, 1, 2, 3, 0, 2, 1][n % 8]], yo = !elegido && habla === a.id, s = a.actor.semilla, c = (T / 3.1) % 1, g = Math.sin(limitar(c / 0.92) * Math.PI) ** 0.5;
      P.cuerpo.gira += 0.05 * ruido(T * 0.27, s + 4); P.cabeza.y += 0.07 * ruido(T * 0.3, s + 8); P.cabeza.z += 0.05 * ruido(T * 0.33, s + 2); pon(P.cara, { curva: 1.2, ancho: 2.4, cejaI: 0.5, cejaD: 0.5 });
      if (a.id === "trenza") { P.cuerpo.z = -0.045; P.cuerpo.y -= 0.006; P.cuerpo.inclina = -0.05; for (const l of LADOS) brazo(a, P, l, [0.172, 0.352, -0.112], [0.30, -0.16, -0.94], [0.1, 0.99, -0.1], MANO.plana, [0.8, 0.1, -0.6]); P.pieI.z = 0.075; P.pieD.z = 0.055; P.pieI.x = -0.012; }
      if (a.id === "rizos") { brazo(a, P, 1, [0.128, 0.405, 0.05], [-0.75, -0.55, 0.35], [0.7, 0, 0.6], MANO.puno, [1, 0.1, -0.35], 0.04); P.cuerpo.x = 0.014; P.pieD.x = -0.012; P.pieD.z = 0.03; P.cuerpo.ladea = 0.03; }
      if (a.id === "chongo") for (const l of LADOS) brazo(a, P, l, [0.075, 0.405, 0.165], [-0.55, -0.25, 0.80], [0.2, 0.95, 0.25], MANO.suelta, [0.9, 0, -0.4]);
      if (yo) { const m = Math.max(0, Math.sin(T * 10.5) * 0.6 + 0.4 * Math.sin(T * 6.1)) * g, l = i % 2 ? 1 : -1; brazo(a, P, l, [0.185, 0.50 + 0.022 * Math.sin(T * 4.3) * g, 0.165], [0.30, 0.42 + 0.2 * Math.sin(T * 3.1), 0.85], [0.25, 0.85, -0.4], MANO.abierta, [0.8, -0.6, -0.2], 0.06); pon(P.cara, { abre: 0.3 + 1.2 * m, curva: 1.3, ancho: 2.5, cejaI: 0.9, cejaD: 0.9 }); P.cabeza.x -= 0.05 * m; a.actor.mira(Math.sin(T * 1.1) > 0.2 ? camara0(a) : cabezaDe(a, A[IDS[(i + 1 + (n % 3)) % 4]])); }
      else { const b = A[elegido || habla], z = b === a ? camara0(a) : cabezaDe(a, b), r = azar(n * 1.7 + i) > 0.72; a.actor.mira(r && !elegido ? camara0(a) : z); const d = limitar(Math.atan2(z.x, z.z), -1, 1); P.cabeza.y += r && !elegido ? 0 : 0.42 * d; if (c > 0.6 && azar(n + i * 5) > 0.5) { P.cabeza.x += 0.06 * Math.sin(T * 9); alegre(P, 0.45); } }
    },
    // primero se agacha tantito, brinca y luego saluda; sentados, lo mismo sin despegarse
    saluda(a, t, P, T) {
      const baja = a.sentado > 0.5, salta = baja ? 0.010 * Math.max(0, Math.sin(t * 9)) * Math.exp(-t * 2) : t < 0.16 ? -0.035 * suave(t / 0.1) : 0.05 * Math.max(0, Math.sin((t - 0.16) * 9)) * Math.exp(-(t - 0.16) * 2.2), va = t < 2.6 ? 1 : 0; P.cuerpo.y += salta; P.cuerpo.ladea = -0.06 * va; P.cabeza.z = 0.13 * va; if (baja && a.id === "chongo") brazo(a, P, 1, [0.075, 0.405, 0.165], [-0.55, -0.25, 0.80], [0.2, 0.95, 0.25], MANO.suelta, [0.9, 0, -0.4]);
      if (va && t > 0.12) { const o = Math.sin((t - 0.12) * 12.5); brazo(a, P, -1, [0.238 + 0.014 * o, 0.742, 0.08], [0.18 + 0.42 * o, 1, 0.1], [0, 0.05, -1], MANO.abierta, [0.9, -0.5, 0], 0.18); }
      alegre(P, va ? 1 : 0.25); a.actor.mira(camara0(a));
    },
    // camina: el pie apoyado se queda en su lugar mientras el cuerpo pasa. En la silla, las manos empujan el aro y se regresan por el aire
    va(a, t, P, T) {
      pon(P.cara, { curva: 1.2, ancho: 2.4, cejaI: 0.5, cejaD: 0.5 }); const v0 = a.viaje?.v || 0, k = suave(v0 / 0.55), X = a.actor.X, G0 = a.viaje ? 0 : 1;
      if (a.silla) { const c = ((a.fase * 0.30 / Math.PI) / 0.46) % 1, em = c < 0.48, u = em ? c / 0.48 : 1 - suave((c - 0.48) / 0.52), an = mezcla(-0.75, 0.85, u), le = em ? 0 : 0.035 * Math.sin((c - 0.48) / 0.52 * Math.PI), R = 0.166; for (const l of LADOS) { const M = lado(P, l); hacia(P, l, Math.max(k, v0 > 0.02 ? 0.4 : 0), () => { M.dedos.set(-0.12 * l, -Math.sin(an) * 0.9 - 0.25, Math.cos(an)).normalize(); M.dorso.set(0.55 * l, Math.cos(an), Math.sin(an) * 0.6).normalize(); M.mano.set(0.176 * l, 0.169 + (R + le) * Math.cos(an) + 0.020, -0.035 + (R + le) * Math.sin(an) - 0.030); M.codo.set(0.8 * l, 0.1, -0.8); Object.assign(M.cierra, MANO.agarra); }); if (k > 0.5) X[l > 0 ? "brazoI" : "brazoD"].mano.copy(M.mano); } P.cuerpo.inclina += k * mezcla(-0.02, 0.17, em ? u : u * 0.8); P.cuerpo.ladea = 0; }
      else for (const l of LADOS) { const f = (((a.fase / Math.PI + (l > 0 ? 0 : 1)) % 2) + 2) % 2, ap = f < 1, u = ap ? f : f - 1, pi = l > 0 ? P.pieI : P.pieD, z = 0.15 * k * (ap ? 1 - 2 * u : -1 + 2 * suave(u)), y = ap ? 0 : 0.038 * k * Math.sin(u * Math.PI); pi.z = z; pi.y = y + (ap && u > 0.6 ? 0.03 * k * (u - 0.6) / 0.4 : 0); pi.punta = ap ? (u > 0.6 ? 0.75 * k * (u - 0.6) / 0.4 : 0) : k * mezcla(0.75, -0.18, suave(u * 1.3)); if (k > 0.05) Object.assign(X[l > 0 ? "pieI" : "pieD"], { z: pi.z, y: pi.y, punta: pi.punta }); brazo(a, P, l, [0.160, 0.350 + 0.01 * k, 0.045 - 0.55 * z], [0.05, -0.95, 0.20 - 1.6 * z], [0.95, 0.05, 0.1], MANO.suelta, [0.5, -0.2, -0.9]); }
      if (!a.silla) { P.cuerpo.y -= k * (0.012 - 0.010 * Math.abs(Math.sin(a.fase))); P.cuerpo.gira = 0.10 * k * Math.cos(a.fase); P.cuerpo.x = 0.008 * k * Math.sin(a.fase); P.cuerpo.inclina += 0.05 * k; P.cabeza.y = -0.08 * k * Math.cos(a.fase); }
      if (G0) { P.cabeza.y = -0.35; } a.actor.mira(gancho(a, v).clone());
    },
    atento(a, t, P, T) { pon(P.cara, { curva: 1.1, ancho: 2.4, cejaI: 0.7, cejaD: 0.7 }); if (!a.silla) P.cuerpo.x = 0.010 * Math.sin(T * 0.9); const ve = a.siguiente && a.siguiente !== "pelo" && Math.sin(T * 0.9) > 0.1; if (ve) { P.cabeza.y = -0.38; P.cuerpo.gira = -0.08; a.actor.mira(gancho(a, v).clone()); } else { P.cabeza.y = 0.22; a.actor.mira(camara0(a)); } },
    pelo, bata, lentes: (a, t, P) => poneAro(a, "lentes", t, P),
    listo(a, t, P) { const b = a.silla ? 0 : t < 0.14 ? -0.03 * suave(t / 0.1) : 0.04 * Math.max(0, Math.sin((t - 0.14) * 9)) * Math.exp(-(t - 0.14) * 3); P.cuerpo.y += b; for (const l of LADOS) brazo(a, P, l, [0.128, 0.405, 0.05], [-0.75, -0.55, 0.35], [0.7, 0, 0.6], MANO.puno, [1, 0.1, -0.35], 0.06); P.cuerpo.inclina = -0.05; alegre(P, 0.9); a.actor.mira(camara0(a)); },
    // se queda quieto y ve a la cámara: por ahí entra uno
    ojos(a, t, P) { pon(P.cara, { curva: 1, ancho: 2.2, cejaI: 1.1, cejaD: 1.1, cierreI: -0.08, cierreD: -0.08, miraX: 0, miraY: 0 }); P.cabeza.x = -0.02; if (a.enMesa) for (const l of LADOS) brazo(a, P, l, [0.138, 0.378 - a.y0, 0.166], [-0.12, -0.16, 0.98], [0.1, 0.98, 0.16], MANO.suelta, [0.9, 0, -0.4]); },
    // se congela, la cara se da cuenta y al final se le va el cuerpo; luego se ríe y lo señala
    sorpresa(a, t, P) {
      const m = V(0.24, 0.5, 0.42);
      if (t < 0.3) { a.actor.mira(m); pon(P.cara, { cejaI: 1.6, cejaD: 1.5, abre: 0.3, ancho: 1.4 }); if (t > 0.16) { P.cuerpo.y -= 0.02; P.cuerpo.inclina += 0.07; } return; }
      if (t < 1.5) { const k = suave((t - 0.3) / 0.2); P.cuerpo.z = -0.05; P.cuerpo.inclina = -0.14; P.cabeza.estira = 0.03; P.cabeza.y = 0.12; for (const l of LADOS) brazo(a, P, l, [0.235, 0.56, 0.13], [0.35, 0.9, 0.25], [0.35, 0.2, -0.95], MANO.abierta, [0.7, -0.7, -0.3], 0.22); pon(P.cara, { cierreI: -0.12, cierreD: -0.12, cejaI: 1.9 * k, cejaD: 1.9 * k, inclina: 0.08, ancho: 1.45, abre: 2.3 * k, redonda: 1, curva: 0 }); a.actor.mira(m); return; }
      const c = (t - 1.5) % 6.4;
      if (c < 1.5) { const b = Math.abs(Math.sin(c * 8.5)) * (1 - c / 1.7); P.cuerpo.y += -0.012 + 0.03 * b; P.cuerpo.inclina = 0.05; P.cabeza.x = -0.1; P.cabeza.z = 0.09; for (const l of LADOS) brazo(a, P, l, [0.045, 0.5, 0.165], [-0.35, 0.85, 0], [0.6, 0, 0.9], MANO.puno, [0.8, -0.6, 0], 0.3); pon(P.cara, { ancho: 3.1, abre: 1.9, curva: 1.7, feliz: 0.5, cejaI: 1.3, cejaD: 1.3, cierreI: 0, cierreD: 0 }); }
      else { const w = c > 3.6 && c < 5.6, l = w ? -1 : 1, h = Math.max(0, Math.sin(t * 11)) * (c < 5 ? 1 : 0); brazo(a, P, l, [0.22, 0.52 + 0.012 * Math.sin(t * 5), 0.17], [0.25, -0.1, 1], [0.1, 1, 0.1], MANO.apunta, [0.8, -0.6, -0.2], 0.08); P.cuerpo.gira = 0.1 * l; P.cabeza.z = 0.05 * l; pon(P.cara, { ancho: 2.7, abre: 0.6 + 1.1 * h, curva: 1.4, feliz: 0.2, cejaI: 1.1, cejaD: 1.1, cierreI: 0, cierreD: 0 }); if (Math.sin(t * 1.9) > 0) a.actor.mira(camara0(a)); else a.actor.mira(V(0.24 * l, 0.5, 0.42)); }
    },
  };
  function vive(a, t, P, T) {
    const s = a.sentado; a.y0 = -0.085 * s; P.cuerpo.y = a.y0; if (s > 0) { const y = a.silla ? 0.055 : 0, z = (a.silla ? 0.17 : 0.135) * s, g = a.silla ? 0.1 : 0.2; pon(P, { pieI: { z, x: 0, y: y * s, gira: g }, pieD: { z: z - (a.silla ? 0 : 0.02 * s), x: 0, y: y * s, gira: -g } }); P.cuerpo.z = a.silla ? 0 : -0.02 * s; P.cuerpo.inclina = a.silla ? 0 : 0.03; }
    if (a.silla) for (const l of LADOS) brazo(a, P, l, [0.115, 0.395, 0.13], [-0.1, -0.2, 0.95], [0.25, 0.95, 0], MANO.suelta); GESTOS[a.estado](a, t, P, T);
  }
  return { vive, tras: (a, t, dt) => { tela(a, t, dt); trasAro(a, "lentes", t, dt); cristal(a); if (a.banda) trasAro(a, "banda", t, dt); trasPelo(a, t); }, sitio, sinBata, conBata, sinPeinar, peinado, C, CH, TR, ganchoL, dura: (a, k) => (quieto ? (k === "bata" ? 1.3 : 1.2) : k === "pelo" ? (a.id === "chongo" ? CH.fin : a.id === "trenza" ? TR.fin : a.banda ? C.fin : 2.0) : DURA[k]) + 0.05, miran(id) { elegido = id; }, DURA: quieto ? { ...DURA, bata: 1.3 } : DURA, B, gancho, pellizco,
    /** Dónde van los botones de cada cosa, en el mundo. */
    donde: { bata: (a) => a.g.localToWorld(gancho(a).add(v2.set(-0.02, -0.40, 0.05))), lentes: (a) => a.g.localToWorld(ganchoL(a).add(v2.set(0, -0.14, 0.05))), pelo: (a) => a.g.localToWorld(V(0.16, 0.99 + a.y0, 0)) } };
}
