// El cerillo con las dos manos, como lo aprobó Gato en el mechero (ronda 2 y 18:25): la izquierda levanta la caja, la
// derecha saca un cerillo del cajón, lo toma y lo raspa sobre la lija; prende solo con un jalón rápido de la cabeza sobre
// la lija. Una sola copia para el mechero y la separación (16 dic; antes vivía dentro de mechero.js).
//   const C = crearCerillo({ partes, escena, camara, E, MQ: () => MQ, MANO: () => MANO, aPantalla, rayo, rc, aviso, tocoAlgo,
//     puede: () => true | false (falta prepararse: la página da la consecuencia), alPrender(), quiereCaja(): la guía pide
//     la caja en alto, alQuedarAfuera(): el cerillo quedó afuera, listo para raspar })
//   C.iniciar() con el quemador ya creado · C.reiniciar() · C.paso(dt) y C.pasoChispa(dt) cada cuadro → true si hay que pintar
//   puntero: C.toma(ev) (¿el dedo cayó sobre el cerillo que está afuera?) · C.empezar(g, ev) · C.mover(g, ev) · C.soltar(g, ev) · C.cancelar()
//   manos: C.mano() → { punto, int } | null (la derecha, pose «cerillo», con C.qCerillo()) · C.izquierda(MANO_IZQ) · C.demos.sacar / .raspar
import * as THREE from "three";
import { vibrar } from "../kit/sonido.js";
import { crearSonido } from "../kit/caquiztli.js";
const S = crearSonido({ pieza: "mechero" });   // el cerillo es del mechero también en la separación y el termómetro

const suave = (k) => k * k * (3 - 2 * k);
export function crearCerillo({ partes, escena, camara, E, MQ, MANO, aPantalla, rayo, rc, aviso, tocoAlgo, puede = () => true, alPrender, quiereCaja = () => false, alQuedarAfuera }) {
  const plano = new THREE.Plane(), golpe = new THREE.Vector3(), vM = new THREE.Vector3();
  let enGesto = false, tPrende = 0;
  // raspar el cerillo: si falta prepararse, la consecuencia (y no se enciende)
  function rasparCerillo(enMano = false) {
    if (!puede()) return false;
    const ok = MQ().encenderCerillo({ enMano });
    if (ok) tPrende = setTimeout(() => chispa(true), enMano ? 0 : 300);   // cuando la cabeza pasa por la lija
    if (ok) alPrender?.();
    return ok;
  }
  // el cerillo se raspa (18:25, Gato: «prende sin raspar»). Antes contaba todo lo frotado en el gesto y prendía con cualquier
  // tramo rápido, aunque fuera lejos de la lija; y tocar a 60 px de la lija ya empezaba el raspado. Ahora, como la mano: se
  // toma el cerillo (el dedo sobre él), la cabeza sigue a la mano y solo cuenta lo que la cabeza recorre SOBRE la lija y
  // rápido: LIJA_PX (o el 30 % del largo de la lija en pantalla) en los últimos VENTANA ms, a VMIN o más. Frotar
  // despacio no se guarda para un jalón después; tocar la lija sin tomar el cerillo no hace nada.
  const LIJA_PX = 30, VENTANA = 150;   // 30 px ≈ 2 cm de lija a 360 px (un raspón real: 2–4 cm)
  // tope de 60 px (revisión de A, #2): en VENTANA ms a VMIN caben 67 px; con la lija grande en pantalla (PC, tableta) pedía
  // un trazo más rápido que VMIN y decía «¡Casi!» a un raspón bueno
  const largoLija = (L) => Math.min(60, Math.max(LIJA_PX, 0.3 * Math.hypot(L.b.x - L.a.x, L.b.y - L.a.y)));
  const RASPA = { hecho: false, vMax: 0, vLija: 0, dLija: 0, dLento: 0, activo: false, tr: [], off: { x: 0, y: 0 } };
  const horaEv = (ev) => (ev?.timeStamp > 0 ? ev.timeStamp : performance.now());
  function tomarRaspar(ev) {
    const h = aPantalla(MQ().cabezaMundo());
    Object.assign(RASPA, { hecho: false, vMax: 0, vLija: 0, dLija: 0, dLento: 0, activo: true, tr: [], off: { x: h.x - ev.clientX, y: h.y - ev.clientY }, u: [ev.clientX, ev.clientY, horaEv(ev)], primero: true });
  }
  function pasoRaspar(ev) {            // un movimiento del dedo: ¿la cabeza pasó rápido sobre la lija?
    if (!RASPA.activo || RASPA.hecho) return;
    const t = horaEv(ev), [x0, y0, t0] = RASPA.u, x = ev.clientX, y = ev.clientY, d = Math.hypot(x - x0, y - y0);
    // si el dedo venía quieto desde que bajó, el primer movimiento cupo en el último cuadro (a lo más 50 ms)
    const dt = Math.max(1, RASPA.primero ? Math.min(t - t0, 50) : t - t0); RASPA.primero = false; RASPA.u = [x, y, t];
    if (d < 0.5) return;
    // el tramo se parte en pedazos de ~10 px (revisión de A, #3): un tramo largo (Safari sin eventos intermedios, cuadro
    // atrasado) cruzaba la lija con su punto medio afuera y no contaba
    const L = lijaPantalla(), n = Math.max(1, Math.ceil(d / 10));
    for (let k = 0; k < n; k++) {
      const m = (k + 0.5) / n, q = sobreLija(L, x0 + (x - x0) * m + RASPA.off.x, y0 + (y - y0) * m + RASPA.off.y), en = q.dentro && q.d <= L.media;
      RASPA.tr.push([t - dt + dt * k / n, t - dt + dt * (k + 1) / n, d / n, en]);
      if (en) { CER.sobre += d / n; RASPA.dLento += d / n; }   // todo lo frotado sobre la lija, a cualquier velocidad (solo para el aviso)
    }
    while (RASPA.tr.length && t - RASPA.tr[0][1] > VENTANA) RASPA.tr.shift();
    // el trazo en curso: los últimos tramos seguidos sin pausa (lo que se acercó despacio antes del jalón no cuenta)
    let i = RASPA.tr.length; while (i > 0 && RASPA.tr[i - 1][2] / Math.max(1, RASPA.tr[i - 1][1] - RASPA.tr[i - 1][0]) >= VMIN * 0.5) i--;
    const run = RASPA.tr.slice(i); if (!run.length) return;
    const dRun = run.reduce((a, s) => a + s[2], 0), v = dRun / Math.max(1, t - run[0][0]), dL = run.reduce((a, s) => a + (s[3] ? s[2] : 0), 0);
    if (dRun >= 8) RASPA.vMax = Math.max(RASPA.vMax, v);
    if (dL >= 8) { RASPA.vLija = Math.max(RASPA.vLija, v); RASPA.dLija = Math.max(RASPA.dLija, dL); }
    if (dL >= largoLija(L) && v >= VMIN) {
      RASPA.hecho = true; vibrar(22);
      if (rasparCerillo(true)) { MANO().destello(); CER.fase = null; } else { CER.fase = null; CER.s = 0; }
      tocoAlgo();
    }
  }
  function soltarRaspar() {
    if (!RASPA.activo) return;
    RASPA.activo = false;
    if (RASPA.hecho || E.cerillo !== "guardado" || E.encendido) return;
    // casi: la cabeza rozó la lija con algo de velocidad: una chispa sin prender y la mano enseña el trazo
    if (RASPA.dLija >= largoLija(lijaPantalla()) * 0.5 && RASPA.vLija >= VMIN * CASI) { chispa(); MANO().demo(demos.raspar()); aviso("¡Casi! Salió una chispa: hazlo un poco más rápido.", 3200); return; }
    if (RASPA.dLija >= 8) { vibrar([4, 40, 4]); aviso("Muy despacio: así no prende. Raspa el cerillo de un jalón rápido sobre la lija.", 3200); return; }
    // un trazo lento de punta a punta nunca entra al «trazo en curso»: lo frotado despacio también dice «Muy despacio»
    if (RASPA.vMax < VMIN && RASPA.dLento >= 8) { vibrar([4, 40, 4]); aviso("Muy despacio: así no prende. Raspa el cerillo de un jalón rápido sobre la lija.", 3200); return; }
    aviso(RASPA.vMax >= VMIN ? "Fuera de la lija no prende: pasa la cabeza del cerillo rápido sobre el costado oscuro de la caja." : "Raspa el cerillo: pasa su cabeza rápido sobre la lija, el costado oscuro de la caja.", 3200);
  }
  // ---------------------------------------------------------------- el cerillo con las dos manos (ronda 2; docs/carriles/C.md)
  // La izquierda levanta la caja y la sostiene; la derecha jala un cerillo apagado fuera del cajón (a lo largo de la caja) y
  // lo raspa sobre la lija del costado que se ve: prende solo si el jalón es rápido Y la cabeza pasó por la lija. Prendido,
  // la izquierda baja la caja a la mesa y la suelta. Todo en el sistema de la caja: no importa que suba o baje.
  const CER = { fase: null /* null | "sacando" | "afuera" */, s: 0, k: 0, sobre: 0, cab: null, lado: 1, puesto: false, casa: null, cab0: null, q0: null };
  const SACAR = 0.035, SUBE = 0.05;   // m: lo que se jala para que salga del cajón · lo que la izquierda levanta la caja
  const APARTA = new THREE.Vector3(0.035, SUBE, 0.015);   // 12:40 (Gato): en alto quedaba delante de la base del mechero
  // raspar (12:40, Gato: con un trazo natural no prendía). La lija es una franja en pantalla de al menos 40 px (aunque se vea
  // más delgada) y cuenta cualquier trazo rápido que la cruce, en cualquier dirección. VMIN: verificar con trazos reales de
  // dedo en el cel (?trazos=1 los muestra y guarda en el teléfono); 0.45 px/ms provisional.
  const BANDA = 20, VMIN = 0.45, CASI = 0.6;
  const LIJA = { x: 0.026, y0: 0.001, y1: 0.014, z: 0.0185 };   // la lija en la caja (52 × 36 × 15 mm; mechero.py)
  const qRaspar = new THREE.Quaternion();
  function ladoLija() { const c = partes.mechero_caja_cerillos; c.updateMatrixWorld(true); return Math.sign(c.worldToLocal(camara.position.clone()).z) || 1; }
  function cabezaEnLija(ev) {          // el dedo sobre el plano del costado con lija → la cabeza del cerillo, en la caja
    const c = partes.mechero_caja_cerillos; c.updateMatrixWorld(true);
    const n = new THREE.Vector3(0, 0, CER.lado).transformDirection(c.matrixWorld), p0 = c.localToWorld(new THREE.Vector3(0, 0.0075, CER.lado * LIJA.z));
    rayo(ev); plano.setFromNormalAndCoplanarPoint(n, p0);
    return rc.ray.intersectPlane(plano, golpe) ? c.worldToLocal(golpe.clone()) : null;
  }
  const enLija = (v) => Math.abs(v.x) <= LIJA.x && v.y >= LIJA.y0 && v.y <= LIJA.y1;
  function empezarCerillo(g, ev) {
    g.cer = true; enGesto = true;
    if (CER.fase === "afuera") { entrarRaspar(ev); return; }
    CER.fase = "sacando"; CER.s = 0;
    const c = partes.mechero_caja_cerillos, a = aPantalla(c.localToWorld(CER.cab0.clone())), b = aPantalla(c.localToWorld(CER.cab0.clone().add(new THREE.Vector3(0.04, 0, 0))));
    const L = Math.hypot(b.x - a.x, b.y - a.y) || 1; g.dir = { x: (b.x - a.x) / L, y: (b.y - a.y) / L, ppm: L / 0.04 };
  }
  function entrarRaspar(ev) { CER.fase = "afuera"; CER.lado = ladoLija(); CER.sobre = 0; tomarRaspar(ev); }
  function moverCerillo(g, ev) {
    if (CER.fase === "sacando") {
      CER.s = Math.min(0.04, Math.max(0, ((ev.clientX - g.x0) * g.dir.x + (ev.clientY - g.y0) * g.dir.y) / g.dir.ppm));
      // afuera: el jalón que lo sacó no lo raspa (18:25); la mano lo vuelve a tomar y lo pasa por la lija en otro trazo
      if (CER.s >= SACAR) { vibrar(10); S.suena("cerillo.sale", { fuerza: 0.4 }); CER.fase = "afuera"; CER.lado = ladoLija(); CER.cab = null; g.sacado = true; }
      tocoAlgo(); return;
    }
    if (CER.fase === "afuera" && !g.sacado) { for (const e of ev.getCoalescedEvents?.()?.length > 1 ? ev.getCoalescedEvents() : [ev]) { moverRaspar(e); pasoRaspar(e); if (RASPA.hecho) break; } tocoAlgo(); }
  }
  // la lija en pantalla: de punta a punta y su media altura (al menos BANDA px a cada lado de la línea)
  function lijaPantalla() {
    const l = CER.lado, z = l * (LIJA.z + 0.001), a = aPantalla(enCaja(LIJA.x, 0.0075, z)), b = aPantalla(enCaja(-LIJA.x, 0.0075, z)), c = aPantalla(enCaja(0, LIJA.y1, z)), d = aPantalla(enCaja(0, 0.0075, z));
    return { a, b, media: Math.max(BANDA, Math.hypot(c.x - d.x, c.y - d.y)) };
  }
  function sobreLija(L, x, y) {        // { t 0…1 a lo largo, d px a la línea }; se vale 10 px más allá de cada punta
    const dx = L.b.x - L.a.x, dy = L.b.y - L.a.y, n = Math.hypot(dx, dy) || 1, u = ((x - L.a.x) * dx + (y - L.a.y) * dy) / n;
    const t = Math.max(-10, Math.min(n + 10, u)) / n;
    return { t: Math.max(0, Math.min(1, t)), d: Math.hypot(x - L.a.x - dx * t, y - L.a.y - dy * t), dentro: u >= -10 && u <= n + 10 };
  }
  function moverRaspar(ev) {           // la cabeza va donde la lleva la mano (el dedo más lo que había del dedo a la cabeza)
    const x = ev.clientX + RASPA.off.x, y = ev.clientY + RASPA.off.y, L = lijaPantalla(), q = sobreLija(L, x, y);
    if (q.dentro && q.d <= L.media) CER.cab = new THREE.Vector3(LIJA.x * (1 - 2 * q.t), 0.0075, CER.lado * (LIJA.z + 0.001));   // la cabeza roza la lija
    else { const v = cabezaEnLija({ clientX: x, clientY: y }); if (v) { v.z = CER.lado * (LIJA.z + 0.004); CER.cab = v; } }
  }
  // chispa sin prender: unos puntos naranjas que saltan de la cabeza y se apagan (0.3 s)
  const CHISPA = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(new Float32Array(30), 3)),
    new THREE.PointsMaterial({ color: "#ffb347", size: 4, sizeAttenuation: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  CHISPA.visible = false; CHISPA.frustumCulled = false; let tChispa = 0, chispas = 0;
  // prende = true (17 dic, física visible): al prender también saltan chispas (el fósforo de la lija con el clorato de la
  // cabeza: U. de Bristol); esas no cuentan como «casi»
  let chispasPrende = 0;
  function chispa(prende = false) {
    const p = MQ().cabezaMundo(), a = CHISPA.geometry.attributes.position;
    for (let i = 0; i < 10; i++) a.setXYZ(i, p.x + (Math.random() - 0.5) * 0.012, p.y + Math.random() * 0.01, p.z + (Math.random() - 0.5) * 0.012);
    a.needsUpdate = true; if (!CHISPA.parent) escena.add(CHISPA); CHISPA.visible = true; tChispa = 0.3; vibrar(6);
    if (prende) chispasPrende++; else { chispas++; S.suena("cerillo.raspa", { fuerza: 0.12 }); }
  }
  // trazos reales para calibrar VMIN (?trazos=1): se guardan en el teléfono y se ven en una tira
  const TRAZOS = /[?&]trazos=1\b/.test(location.search);
  function anotarTrazo(prendio) {
    if (!TRAZOS) return;
    let l = []; try { l = JSON.parse(localStorage.getItem("cv-trazos") || "[]"); } catch { /* vacío */ }
    l.unshift({ v: +RASPA.vLija.toFixed(2), lija: Math.round(CER.sobre), prendio }); l = l.slice(0, 20);
    try { localStorage.setItem("cv-trazos", JSON.stringify(l)); } catch { /* sin almacenamiento */ }
    let el = document.getElementById("trazos"); if (!el) { el = document.createElement("pre"); el.id = "trazos"; Object.assign(el.style, { position: "fixed", left: "8px", top: "8px", zIndex: 50, margin: 0, padding: "6px 8px", font: "11px/1.3 monospace", background: "rgba(255,255,255,.9)", borderRadius: "8px", pointerEvents: "none" }); document.body.appendChild(el); }
    el.textContent = "px/ms en la lija  px  prendió\n" + l.map((t) => `${t.v.toFixed(2).padStart(5)}  ${String(t.lija).padStart(4)}  ${t.prendio ? "sí" : "no"}`).join("\n");
  }
  // con el cerillo afuera, raspar empieza tomándolo: el dedo sobre el cerillo (cabeza a cola, 36 px de holgura para el dedo).
  // 18:25: antes bastaba tocar cerca de la lija, y un toque ahí ya contaba como raspar.
  function tomaElCerillo(ev) {
    if (CER.fase !== "afuera" || E.cerillo !== "guardado") return false;
    const c = partes.mechero_cerillo, a = aPantalla(MQ().cabezaMundo()), b = aPantalla(c.localToWorld(new THREE.Vector3(-0.0225, 0, 0)));
    const dx = b.x - a.x, dy = b.y - a.y, t = Math.max(0, Math.min(1, ((ev.clientX - a.x) * dx + (ev.clientY - a.y) * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(ev.clientX - a.x - dx * t, ev.clientY - a.y - dy * t) < 36;
  }
  function soltarCerillo(g, ev) {
    enGesto = false;
    if (CER.fase === "sacando") {
      if (Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) < 6) aviso("Saca un cerillo: jálalo con el dedo hacia afuera de la caja.", 3000);
      CER.fase = null; CER.s = 0;               // a medio camino regresa al cajón
    } else if (CER.fase === "afuera") {
      if (!g.sacado) { soltarRaspar(); anotarTrazo(E.cerillo !== "guardado"); }   // se queda en la mano, listo para otro jalón
      if (E.cerillo === "guardado") alQuedarAfuera?.();   // ya afuera: de cerca, para ver la lija
    }
  }
  // cada cuadro: la caja sube/baja con la izquierda y el cerillo apagado va donde lo tiene la derecha
  function pasoCerillo(dt) {
    if (!CER.casa) return false;
    const caja = partes.mechero_caja_cerillos, guardado = E.cerillo === "guardado" && !MQ().cayendo();
    const quiere = guardado && !E.encendido && (CER.fase || quiereCaja()) ? 1 : 0;
    document.body.classList.toggle("raspando", CER.fase === "afuera");   // raspando, el aviso entero deja pasar el trazo (su × caía sobre la lija)
    const k0 = CER.k; CER.k += (quiere - CER.k) * Math.min(1, dt * 7); if (Math.abs(CER.k - quiere) < 0.004) CER.k = quiere;
    if (CER.k !== k0) caja.position.copy(CER.casa).addScaledVector(APARTA, suave(CER.k));   // sube y se aparta del mechero (nunca delante de la base)
    if (!guardado) { CER.puesto = false; return CER.k !== k0; }
    if (CER.k > 0 || CER.fase) {
      caja.updateMatrixWorld(true); const qc = caja.getWorldQuaternion(new THREE.Quaternion());
      if (CER.fase === "afuera") {
        const cab = CER.cab || new THREE.Vector3(LIJA.x * 0.7, 0.0075, CER.lado * (LIJA.z + 0.001));
        qRaspar.setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(-0.4, -0.3, -CER.lado).normalize());   // la cabeza contra la lija; la cola hacia el dedo
        MQ().ponerCerillo(caja.localToWorld(cab.clone()), qc.multiply(qRaspar));
      } else MQ().ponerCerillo(caja.localToWorld(CER.cab0.clone().add(vM.set(CER.s, CER.s * 0.25, 0))), qc.multiply(CER.q0));
      const nuevo = CER.k !== k0 || !CER.puesto || enGesto; CER.puesto = true; return nuevo;
    }
    if (CER.puesto) { MQ().guardarCerillo(); CER.puesto = false; return true; }   // la caja ya está en la mesa: el cerillo, en su lugar
    return CER.k !== k0;
  }
  const enCaja = (x, y, z) => partes.mechero_caja_cerillos.localToWorld(new THREE.Vector3(x, y, z));
  // 18 dic, una postura por objeto (Gato: «la mano toma cada cosa como en la vida real»). El cerillo va atravesado entre
  // las yemas del pulgar, el índice y el medio, tomado por la cola; la muñeca queda del lado de afuera de la flama
  const MUNECA = new THREE.Vector3(0.3, -0.12, 0.95).normalize(), ARRIBA = new THREE.Vector3(0, 1, 0), IZQ = new THREE.Vector3(-0.8, -0.25, 0.9);   // IZQ: la muñeca izquierda, del lado del alumno; así libra el tripié
  function qCerillo() {
    // la muñeca llega siempre del lado del alumno y de abajo (MUNECA, fija): con la dirección radial a la boca, al pasar junto
    // al tubo la mano brincaba de un lado al otro, y con el cerillo apuntando a la boca salía por la izquierda (18 dic)
    const m = MQ().cabezaMundo().sub(partes.mechero_cerillo.localToWorld(new THREE.Vector3(-0.0225, 0, 0))).normalize();
    const e = m.clone().cross(MUNECA); if (e.lengthSq() < 0.01) e.copy(m).cross(ARRIBA);   // las yemas aprietan de lado: ni a lo largo del palito ni de la muñeca
    return MANO().orientarEje(camara, e.normalize(), MUNECA, ARRIBA, m);
  }
  const demos = {
    sacar: () => ({ pose: "cerillo", ms: 1600, cuadro: (k) => { const p = enCaja(CER.cab0.x - 0.0325 + 0.04 * suave(k), CER.cab0.y + 0.01 * suave(k), CER.cab0.z); MANO().colocar(p, qCerillo(p)); } }),
    raspar: () => { const l = ladoLija(); return { pose: "cerillo", ms: 1400, cuadro: (k) => { const p = enCaja(0.035 - 0.04 * suave(Math.min(1, k * 1.6)), 0.019, l * 0.057); MANO().colocar(p, qCerillo(p)); } }; },   // la cola, con la cabeza sobre la lija
  };
  // la derecha: toma el cerillo por la cola; brilla más al sacarlo, al raspar rápido sobre la lija y al acercarlo a la boca
  function mano() {
    if (!(enGesto || CER.fase || E.cerillo !== "guardado")) return null;
    return { punto: partes.mechero_cerillo.localToWorld(vM.set(-0.015, 0, 0)),
      int: E.cerillo !== "guardado" ? 1 - Math.min(1, MQ().cabezaMundo().distanceTo(MQ().puntoBoca()) / 0.15)
        : CER.fase === "afuera" ? Math.min(1, RASPA.vMax / 0.55) * (CER.sobre > 0 ? 1 : 0.5) : 0.3 + 0.7 * CER.s / SACAR };
  }
  // la izquierda sostiene la caja mientras está en alto
  function izquierda(M) {
    if (CER.k > 0.05 && !MANO().enDemo()) {
      M.mostrar("cerillo"); M.intensidad(0.4); M.abrir(0.004);
      M.colocar(enCaja(-0.018, 0.0075, 0), M.orientarEje(camara, ARRIBA, IZQ, ARRIBA));   // por el extremo izquierdo: el pulgar abajo y los dedos arriba, sin tapar la lija
    } else if (M.visible && CER.k <= 0.05) { M.abrir(0); M.soltar(); }                   // la caja ya está en la mesa: la suelta
  }
  function pasoChispa(dt) {
    if (tChispa <= 0) return false;
    tChispa -= dt; CHISPA.material.opacity = Math.max(0, tChispa / 0.3); CHISPA.position.y += dt * 0.02; if (tChispa <= 0) { CHISPA.visible = false; CHISPA.position.y = 0; }
    return true;
  }
  function iniciar() {
    const caja = partes.mechero_caja_cerillos; caja.updateMatrixWorld(true);
    CER.casa = caja.position.clone(); CER.cab0 = caja.worldToLocal(MQ().cabezaMundo());
    CER.q0 = caja.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(partes.mechero_cerillo.getWorldQuaternion(new THREE.Quaternion()));
  }
  function reiniciar() { CER.fase = null; CER.s = 0; CER.k = 0; CER.puesto = false; enGesto = false;
    // (revisión de A, #4) nada queda vivo: ni el raspado, ni la chispa pendiente de «Raspar un cerillo», ni los contadores
    clearTimeout(tPrende); RASPA.activo = false; CER.cab = null; CER.sobre = 0; CHISPA.visible = false; tChispa = 0; chispas = 0; chispasPrende = 0;
    if (CER.casa) partes.mechero_caja_cerillos.position.copy(CER.casa); }
  function cancelar() { enGesto = false; RASPA.activo = false; if (CER.fase === "sacando") { CER.fase = null; CER.s = 0; } }
  // (pruebas) de dónde a dónde va el dedo: sacar el cerillo, la lija que se ve y la cabeza
  function pantalla(que) {
    if (que === "sacar") { const c = partes.mechero_caja_cerillos, a = aPantalla(c.localToWorld(CER.cab0.clone())), b = aPantalla(c.localToWorld(CER.cab0.clone().add(new THREE.Vector3(SACAR + 0.004, 0, 0)))); return { x: a.x, y: a.y, dx: b.x - a.x, dy: b.y - a.y }; }
    if (que === "lija") { const l = ladoLija(), z = l * (LIJA.z + 0.001); return { de: aPantalla(enCaja(LIJA.x * 0.85, 0.0075, z)), a: aPantalla(enCaja(-LIJA.x * 0.85, 0.0075, z)), fuera: aPantalla(enCaja(LIJA.x * 0.85, 0.035, z)), fueraA: aPantalla(enCaja(-LIJA.x * 0.85, 0.035, z)) }; }
    if (que === "cabeza") return aPantalla(MQ().cabezaMundo());
    return null;
  }
  return { pantalla, CER, RASPA, LIJA, SACAR, rasparCerillo, toma: tomaElCerillo, empezar: empezarCerillo, mover: moverCerillo, soltar: soltarCerillo, cancelar,
    paso: pasoCerillo, pasoChispa, iniciar, reiniciar, ladoLija, lijaPantalla, enCaja, qCerillo, demos, mano, izquierda, chispa,
    cuenta: () => ({ chispas, chispasPrende }) };
}
