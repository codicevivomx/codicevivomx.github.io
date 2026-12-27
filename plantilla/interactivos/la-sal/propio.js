// La sal que ya no se ve · lo que no cabe en datos: ladear la cucharadita, revolver, los granos, la regla de la predicción y la caja de escribir.
// Tomar, llevar y «Soltar» son de kit/pieza/mano.js, y la mano también: aquí solo se le dice por dónde agarra. Lo que pasa lo calcula Ollin.
import * as THREE from "three";
import { crearEscribe } from "../kit/escribe.js";
import { crearLiquido } from "../kit/liquido.js";
import { arrastra } from "../kit/pieza/marca.js";
import { crearGranosEnAgua, crearSal, granosEnHueco, granosQueCaen, SAL } from "../kit/sal.js";
import { crearEchar, crearRevolver } from "./manos.js";

const V3 = THREE.Vector3, NS = "http://www.w3.org/2000/svg", TAU = Math.PI * 2;
/** medidas de los modelos, en metros. La mesa las repite en la-sal.json («mano», «coloca») y en tacto.json (casa) */
const VASO = { x: -0.14, y: 0.161, z: 0, piso: 0.0026, radio: 0.033, agua: 0.0159, boca: 0.0874, tabla: [[0, 0.0026], [25, 0.01084], [50, 0.01852], [75, 0.02619], [100, 0.03387]] };
const FRASCO = { x: -0.1, y: 0.0535, z: 0.125 }, PALA = { hueco: 0.0134, fondo: 0.0142, mango: 0.06, giro: -0.9, metida: 1.05 }, VARILLA = { arriba: 0.164, mano: 0.021, recarga: 3.75, borde: 0.0292 };
const DOS_G = 7.9, AGUA_ML = 50;      // shortcut: el agua no sube al echar la sal (sería cerca de 1 mm); cambiarlo si Ollin llega a dar el volumen con la sal
const f1 = (/** @type {number} */ v) => v.toFixed(1), limita = (/** @type {number} */ v, /** @type {number} */ a, /** @type {number} */ b) => Math.min(b, Math.max(a, v)), suave = (/** @type {number} */ k) => k * k * (3 - 2 * k), hacia = (/** @type {number} */ v, /** @type {number} */ a, /** @type {number} */ ms, /** @type {number} */ tau) => v + (a - v) * (1 - Math.exp(-ms / tau));

/** el vidrio del vaso, más claro: encimado se veía lechoso (lo mismo que en Separación) @param {any} V */
export function vasoClaro(V) { V.percha("vaso_cuerpo").traverse((/** @type {any} */ o) => { if (o.isMesh && o.material.userData.cv_tipo === "vidrio") { o.material = o.material.clone(); o.material.name = "vaso_claro"; o.material.userData.cv_opacidad = 0.14; } }); }

export default (/** @type {any} */ P) => {
  const app = P.$("app"), TL = () => P.motores.Tlahcuilo, TM = () => P.motores.Tlamatini, MANO = () => P.motores.mano, N = () => TL().TLA.nodos, mundo = () => P.motores.Ollin.M, ladea = P.$("ladea"), lienzo = P.$("lienzo");
  const quieto = () => document.documentElement.dataset.movimientoReducido === "si" || matchMedia("(prefers-reduced-motion: reduce)").matches, e = () => parseFloat(getComputedStyle(app).getPropertyValue("--e")) || 1;
  const svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "pz-marcas pz-sal"); svg.setAttribute("aria-hidden", "true"); app.insertBefore(svg, P.$("dice"));
  /** @type {any} */ let H, R, S = {}, sal = null, agua = null, X = null, dedo = null; let nivel = "", armada = false, escrito = "", sigueSal = 0, ultimaSal = -1, vuelta = 0, sonoSal = -1e9, abre = 0;
  // cuánto está en su casa: 1 en el frasco o recargado en el vaso, 0 en la mano
  const C = { k: 1, de: null, desde: 0, recarga: -1, sobre: 0, grados: 0, presiona: 0, extra: 0, en: "mesa" }, G = { k: 1, en: "mesa" };
  const nuevo = () => { H = crearEchar({ mundo: mundo(), vaso: "vaso" }); R = crearRevolver({ mundo: mundo(), vaso: "vaso", queda: () => S.sal_a_la_vista_g ?? 1 }); };
  const lleva = () => MANO()?.M?.sostiene() || "";

  // ---------------------------------------------------------------- dónde va cada cosa
  const p0 = new V3(), q0 = new THREE.Quaternion(), q1 = new THREE.Quaternion(), UNO = new V3(1, 1, 1), M4 = new THREE.Matrix4(), I4 = new THREE.Matrix4(), EJE_X = new V3(1, 0, 0), EJE_Y = new V3(0, 1, 0), EJE_Z = new V3(0, 0, 1);
  /** pone un nodo donde se le dice, en metros del mundo, cuelgue de donde cuelgue */
  function poner(/** @type {any} */ n, /** @type {any} */ p, /** @type {any} */ q) { n.parent.updateWorldMatrix(true, false); M4.compose(p, q, UNO).premultiply(I4.copy(n.parent.matrixWorld).invert()).decompose(n.position, n.quaternion, n.scale); }
  const baja = () => N().vaso.position.y - VASO.y;      // el platillo sube y baja un poco con la aguja
  const pala = { p: new V3(FRASCO.x, FRASCO.y, FRASCO.z), q: new THREE.Quaternion(), mango: new V3(), eje: new V3(), boca: new V3() }, varilla = { punta: new V3(), arriba: new V3(), eje: new V3(0, 1, 0) };

  function moverPala(/** @type {number} */ ms) {
    const M = MANO().M, o = M.nucleo.objeto("cucharadita"), enMano = lleva() === "cucharadita", ahora = performance.now();
    if (enMano !== (C.en === "mano")) {
      C.en = enMano ? "mano" : "casa"; C.desde = ahora; C.de = enMano ? null : pala.p.clone(); C.recarga = -1; C.presiona = 0;
      if (enMano) llenar();      // sale del frasco ya con sal
    }
    if (!enMano && (o.estado === "cae" || (o.estado === "quieto" && o.sobre !== "frasco"))) M.nucleo.colocar("cucharadita", { x: FRASCO.x, y: 0.075, z: FRASCO.z, sobre: "frasco" }, { motivo: "rescate" });      // se suelta donde sea: regresa a su frasco
    const cerca = enMano ? Math.hypot(o.x - VASO.x, o.z - VASO.z) : 1; C.sobre = hacia(C.sobre, cerca < (C.sobre > 0.5 ? 0.034 : 0.026) ? 1 : 0, ms, 110);
    // otra vez al frasco, vacía: baja, se llena y sube
    if (enMano && C.recarga < 0 && !H.trae && H.enElAire === 0 && H.cayeron < DOS_G && ahora - C.desde > 500 && Math.hypot(o.x - FRASCO.x, o.z - FRASCO.z) < 0.024) C.recarga = 0;
    if (C.recarga >= 0) { const antes = C.recarga; C.recarga += ms / 900; if (antes < 0.5 && C.recarga >= 0.5) llenar(); if (C.recarga >= 1) { C.recarga = -1; M.altura(P.datos.mano.altura); } }
    const t = limita((ahora - C.desde) / (enMano ? 340 : 460), 0, 1), rapido = quieto(); C.k = enMano ? (C.recarga >= 0 ? Math.sin(Math.PI * C.recarga) : 1 - suave(rapido ? 1 : t)) : suave(rapido ? 1 : t);

    // ladearla: solo sobre el vaso; al quitar el dedo se endereza
    const puede = enMano && C.sobre > 0.93; if (!puede) C.presiona = 0;
    C.grados = hacia(C.grados, C.presiona ? limita(66 * suave(limita((ahora - C.presiona) / 650, 0, 1)) + C.extra, 0, 85) : 0, ms, 90); if (C.grados < 0.2 && !C.presiona) C.grados = 0;
    const casa = p0.set(FRASCO.x, FRASCO.y, FRASCO.z); if (enMano) { pala.p.set(o.x, Math.max(o.y + PALA.fondo, FRASCO.y), o.z); pala.p.x += (VASO.x + 0.008 - pala.p.x) * C.sobre; pala.p.z += (VASO.z - 0.006 - pala.p.z) * C.sobre; pala.p.lerp(casa, C.k); } else if (C.de) { pala.p.lerpVectors(C.de, casa, C.k); pala.p.y += 0.05 * Math.sin(Math.PI * C.k); if (C.k >= 1) C.de = null; } else pala.p.copy(casa);
    pala.q.setFromAxisAngle(EJE_Y, PALA.giro).multiply(q0.setFromAxisAngle(EJE_Z, PALA.metida * C.k)).multiply(q1.setFromAxisAngle(EJE_X, C.grados * Math.PI / 180));
    pala.mango.set(PALA.mango, 0, 0).applyQuaternion(pala.q).add(pala.p); pala.eje.copy(EJE_X).applyQuaternion(pala.q); pala.boca.set(0, 0, PALA.hueco).applyQuaternion(pala.q).add(pala.p);
    poner(N().cucharadita_cuerpo, pala.p, pala.q);

    const { sale } = H.paso(ms, { grados: C.grados, sobre: puede }); if (sale > 0 && ahora - sonoSal > 420) { sonoSal = ahora; P.momento({ que: "cae_sal", fuerza: limita(H.caudal(C.grados) / 3, 0.15, 1) }); }
    dato("sobre_vaso", puede && H.trae > 0 ? 1 : 0); dato("cucharadita_g", H.trae); dato("sal_echada_g", H.cayeron);
    return enMano || C.k < 1 || C.grados > 0 || H.enElAire > 0;
  }
  function llenar() { if (H.trae || H.cayeron > DOS_G) return; H.llena("frasco"); P.momento({ que: "toma_sal", fuerza: 0.5 }); sigueSal = performance.now() + 200; }
  const dato = (/** @type {string} */ k, /** @type {number} */ v) => { if (P.E[k] !== v) P.poner(k, v); };

  function moverVarilla(/** @type {number} */ ms) {
    const M = MANO().M, enMano = lleva() === "agitador", cero = VASO.y + baja() + VASO.piso + 0.0032, a = R.angulo, A = VARILLA.recarga; G.en = enMano ? "mano" : "vaso";
    if (enMano) M.llevar(VASO.x, VASO.z); else if (dedo) { dedo = null; R.suelta(); }      // la mano no se aleja del vaso: el agitador no sale
    const g0 = R.angulo, movio = R.paso(ms); G.k = hacia(G.k, enMano ? 0 : 1, ms, quieto() ? 1 : 95); if (Math.abs(G.k - (enMano ? 0 : 1)) < 0.002) G.k = enMano ? 0 : 1;
    // recargado: la punta en el fondo de un lado y el vidrio apoyado en la boca del otro
    const punta = p0.set(VASO.x - Math.cos(A) * 0.012, cero, VASO.z - Math.sin(A) * 0.012), borde = new V3(VASO.x + Math.cos(A) * VARILLA.borde, cero + VASO.boca - 0.003, VASO.z + Math.sin(A) * VARILLA.borde), arriba = borde.sub(punta).normalize().multiplyScalar(VARILLA.arriba).add(punta);
    varilla.punta.set(VASO.x + R.punta[0], cero, VASO.z + R.punta[1]).lerp(punta, G.k); varilla.arriba.set(VASO.x + Math.cos(a) * VARILLA.mano, cero + VARILLA.arriba, VASO.z + Math.sin(a) * VARILLA.mano).lerp(arriba, G.k);
    varilla.eje.copy(varilla.arriba).sub(varilla.punta).normalize(); poner(N().agitador_varilla, varilla.punta, q0.setFromUnitVectors(EJE_Y, varilla.eje));
    vuelta += Math.abs(R.angulo - g0); if (vuelta > TAU * 0.5) { vuelta = 0; P.momento({ que: "varilla", fuerza: limita(R.giro / 14, 0.1, 0.8) }); }
    return enMano || movio || (G.k > 0 && G.k < 1);
  }

  // ---------------------------------------------------------------- la sal y el agua: se rehacen al cambiar de calidad
  function vestir() {
    nivel = TL().TLA.nivel; for (const x of sal?.todas || []) x.soltar(); const nueva = (/** @type {number} */ gramos) => { const s = crearSal({ nivel: /** @type {any} */ (nivel), gramos }); TL().escena.add(s.grupo); return s; };
    const pala_ = nueva(4), cae = nueva(4), fondo = nueva(8); fondo.mojada(1); sal = { todas: [pala_, cae, fondo], pala: pala_, cae, fondo, vuelan: new Float32Array(4 * Math.ceil(4 * SAL.por_gramo[/** @type {"alta"} */ (nivel)] + 8)), agua: crearGranosEnAgua({ nivel: /** @type {any} */ (nivel), radio: VASO.radio - 0.0008, agua: VASO.agua, gramos: 8, semilla: 5 }), medida: -1 };
    sal.agua.paso(1, { echados: H.cayeron, quedan: S.sal_a_la_vista_g || 0, giro: 0 }); ultimaSal = -1; sigueSal = performance.now() + 400;
    /** @type {any} */ let malla = null; N().vaso_liquido.traverse((/** @type {any} */ o) => { if (o.isMesh && !malla && !o.userData.cvContorno && (!o.parent?.userData.cvNivel || o.parent.userData.cvNivel === nivel)) malla = o; });
    if (malla) { agua = crearLiquido(malla, { tabla: VASO.tabla, raiz: N().vaso }); agua.volumen = AGUA_ML; agua.pintar({ color: "9CCBEA", opacidad: 0.34 }); agua.actualizar(true); malla.raycast = () => {}; }
  }
  const qs = new THREE.Quaternion(), REPOSO = 32;
  function moverSal(/** @type {number} */ ms) {
    const ahora = performance.now(), quedan = S.sal_a_la_vista_g || 0, vuela = H.enElAire > 0; if (R.giro || vuela || C.grados > 0) sigueSal = ahora + 1600; if (Math.abs(quedan - ultimaSal) > 0.02) sigueSal = Math.max(sigueSal, ahora + 200);
    // en la cucharadita: la superficie nunca queda más empinada que la sal suelta en reposo
    if (H.trae !== sal.medida) { sal.medida = H.trae; const s = granosEnHueco({ gramos: H.trae, hueco: PALA.hueco, nivel: /** @type {any} */ (nivel) }); sal.pala.pinta(s.datos, s.cuantos, s.monton); }
    if (H.trae > 0) { const g = sal.pala.grupo; qs.setFromAxisAngle(EJE_X, -Math.max(0, C.grados - REPOSO) * Math.PI / 180); g.quaternion.copy(pala.q).multiply(qs); g.position.set(0, -PALA.hueco, 0).applyQuaternion(g.quaternion).add(pala.p); }
    if (ahora > sigueSal) return false;
    const piso = VASO.y + baja() + VASO.piso; sal.cae.pinta(sal.vuelan, granosQueCaen(H.vuelo, pala.boca, piso + 0.001, sal.vuelan, { vale: 1 / SAL.por_gramo[/** @type {"alta"} */ (nivel)] }));
    sal.agua.paso(ms, { echados: H.cayeron, quedan, giro: Math.sign(R.sentido || 1) * R.giro }); sal.fondo.grupo.position.set(VASO.x, piso, VASO.z); sal.fondo.pinta(sal.agua.datos, sal.agua.cuantos, sal.agua.monton); ultimaSal = quedan; return true;
  }

  // ---------------------------------------------------------------- el dedo
  arrastra(ladea, { toma() { C.presiona = performance.now(); C.extra = 0; }, mueve(/** @type {number} */ _x, /** @type {number} */ y) { C.extra = limita(C.extra + y * 0.5, -66, 40); }, suelta() { C.presiona = 0; }, cancela() { C.presiona = 0; } });
  ladea.addEventListener("keydown", (/** @type {KeyboardEvent} */ ev) => { if (!["ArrowDown", "Enter", " "].includes(ev.key)) return; ev.preventDefault(); if (!C.presiona) { C.presiona = performance.now(); C.extra = 0; } });
  ladea.addEventListener("keyup", () => { C.presiona = 0; }); ladea.addEventListener("blur", () => { C.presiona = 0; });
  /** el dedo, en radios del vaso, sobre su boca */
  const enBoca = (/** @type {PointerEvent} */ ev) => { const q = MANO().M.enPlano(ev.clientX, ev.clientY); return q && [(q[0] - VASO.x) / VASO.radio, (q[1] - VASO.z) / VASO.radio]; };
  function escuchar() {
    addEventListener("pointerdown", (ev) => { if (lleva() !== "agitador" || dedo || !lienzo.contains(/** @type {any} */ (ev.target))) return; const q = enBoca(ev); if (q) { dedo = ev.pointerId; R.toma(q[0], q[1]); } }, true);
    addEventListener("pointermove", (ev) => { if (lleva() !== "agitador" || (dedo !== null && dedo !== ev.pointerId) || (ev.pointerType === "mouse" && !ev.buttons)) return; const q = enBoca(ev); if (!q) return; if (dedo === null) { dedo = ev.pointerId; R.toma(q[0], q[1]); } else R.mueve(q[0], q[1]); }, true);
    for (const t of ["pointerup", "pointercancel"]) addEventListener(t, (/** @type {any} */ ev) => { if (dedo === ev.pointerId) { dedo = null; R.suelta(); } }, true);
    P.$("soltar")?.addEventListener("keydown", (/** @type {KeyboardEvent} */ ev) => { if (lleva() === "agitador" && ev.key.startsWith("Arrow")) { ev.preventDefault(); ev.stopImmediatePropagation(); R.boton(); } }, true);      // con teclado: una flecha revuelve un rato
  }
  function armar() {
    const M = MANO()?.M; if (!M || armada) return !!M; armada = true; nuevo(); escuchar();
    // la mano del molde toma cada cosa por donde se toma de verdad: el mango y lo alto del agitador
    const donde = M.puntoMano, D = { mango: [0.55, 0.25, 0.8], varilla: [0.78, 0.12, 0.62] };
    M.puntoMano = () => { const p = donde(), con = lleva(); if (!p || !con) return p; const [q, eje, desde] = con === "agitador" ? [varilla.arriba, varilla.eje, D.varilla] : [pala.mango, pala.eje, D.mango]; return { ...p, x: q.x, y: q.y, z: q.z, eje: eje.toArray(), desde, postura: "pellizco" }; };
    vestir(); return true;
  }

  // ---------------------------------------------------------------- lo que se señala encima del dibujo
  const px = (/** @type {any} */ p) => TL().px(p.x, p.y, p.z);
  const doble = (/** @type {string} */ d, /** @type {number} */ w, /** @type {number} */ E, mas = "") => `<path class="sombra" stroke-width="${f1((w + 4) * E)}"${mas} d="${d}"/><path class="flecha" stroke-width="${f1(w * E)}"${mas} d="${d}"/>`;
  function dibujar() {
    if (!armada) return; const E = e(), v = TM().v, viaja = TL().viajando, late = quieto() ? 0 : Math.sin(P.pulso / 260); let h = "";
    // la flecha de ladear: junto a la cucharadita, del lado por donde cae la sal
    const sobre = P.E.sobre_vaso === 1 && !viaja; if (ladea.hidden === sobre) ladea.hidden = !sobre;
    if (sobre) {
      const c = px(pala.p), r = 31 * E, x = limita(c[0] - 88 * E, r + 12, innerWidth), y = c[1] - 30 * E, a = C.grados / 85; Object.assign(ladea.style, { transform: `translate(${f1(x - r - 8)}px, ${f1(y - r - 8)}px)`, width: f1(r * 2 + 16) + "px", height: f1(r * 2 + 16) + "px" }); if (ladea.getAttribute("aria-valuenow") !== String(Math.round(C.grados))) ladea.setAttribute("aria-valuenow", String(Math.round(C.grados)));
      const k = r * 0.46, g = (/** @type {number} */ w) => `${f1(x + Math.cos(w) * k)} ${f1(y + Math.sin(w) * k)}`, w0 = -0.35 * Math.PI, w1 = -1.25 * Math.PI, u = [x + Math.cos(w1) * k, y + Math.sin(w1) * k];
      h += `<circle class="aro-sombra" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r + 3 + (C.presiona ? 0 : late * 3))}" stroke-width="${f1(6 * E)}"/><circle class="boton" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * (C.presiona ? 0.93 : 1))}"/><g transform="rotate(${f1(-a * 40)} ${f1(x)} ${f1(y)})"><path class="boton-raya" stroke-width="${f1(5 * E)}" d="M${g(w0)}A${f1(k)} ${f1(k)} 0 0 0 ${g(w1)}M${f1(u[0] - 9 * E)} ${f1(u[1] - 5 * E)}L${f1(u[0])} ${f1(u[1] + 4 * E)}L${f1(u[0] + 9 * E)} ${f1(u[1] - 7 * E)}"/></g>`;
    }
    if (v.revuelve && !viaja && (S.sal_a_la_vista_g ?? 1) >= 0.0005) {
      if (lleva() !== "agitador") { const [x, y] = px(varilla.arriba), r = f1((25 + late * 2) * E); h += `<circle class="aro-sombra" cx="${f1(x)}" cy="${f1(y)}" r="${r}" stroke-width="${f1(8 * E)}"/><circle class="aro" cx="${f1(x)}" cy="${f1(y)}" r="${r}" stroke-width="${f1(4.5 * E)}"/>`; }
      else if (!R.revuelve) {      // en círculos: la flecha gira alrededor de la boca hasta que el dedo empieza
        const a0 = quieto() ? 0.4 : P.pulso / 700, y = VASO.y + VASO.boca + 0.012, pt = (/** @type {number} */ a, k = 1) => TL().px(VASO.x + Math.cos(a) * 0.043 * k, y, VASO.z + Math.sin(a) * 0.043 * k), L = Array.from({ length: 25 }, (_, i) => pt(a0 + i / 24 * 4.4)), [b, c1, c2] = [L[24], pt(a0 + 4.14, 0.86), pt(a0 + 4.14, 1.14)];
        h += doble(L.map((q, i) => `${i ? "L" : "M"}${f1(q[0])} ${f1(q[1])}`).join("") + `M${f1(c1[0])} ${f1(c1[1])}L${f1(b[0])} ${f1(b[1])}L${f1(c2[0])} ${f1(c2[1])}`, 5, E);
      }
    }
    // los números de la regla completa, en grande: ahí se deja la marca
    if (TM().vista === "regla" && !viaja) for (let g = 0; g <= 10; g += 2) { const q = P.motores.balanza.enRegla("jinete_10", g); h += `<text class="palabra" x="${f1(q[0])}" y="${f1(q[1] + 52 * E)}" text-anchor="middle" font-size="${f1(17 * E)}" stroke-width="${f1(5 * E)}">${g}</text>`; }
    if (h !== escrito) { escrito = h; svg.innerHTML = h; }
  }

  return {
    nombre: "propio", get H() { return H; }, get R() { return R; }, C, G, pala, varilla, get X() { return X; },
    /** la marca de la predicción va en la regla completa; leer, en la de cerca (kit/pieza/balanza.js) @param {string} que @param {number} valor */
    enEscala: (que, valor) => (que === "marca_masa" && TM().vista === "regla" ? { izq: P.motores.balanza.enRegla("jinete_10", valor, -0.009), der: P.motores.balanza.enRegla("jinete_10", valor, 0.007) } : null),
    evaluar(/** @type {any} */ s) { S = s; },
    paso(/** @type {number} */ ms) {
      if (!armar()) return; if (TL().TLA.nivel !== nivel) vestir();
      const a = moverPala(ms), b = moverVarilla(ms), c = moverSal(ms); agua?.actualizar(); dato("en_mano", lleva() ? 1 : 0);
      const ayudas = TL().escena.getObjectByName("maitl_ayudas"); if (ayudas) ayudas.visible = lleva() !== "agitador" && C.sobre < 0.5;
      if (a || b || c) TL().pedir();
    },
    dibujar,
    alPaso(/** @type {any} */ v) {
      clearTimeout(abre); X?.cerrar(); if (!v.escribe) return;
      abre = window.setTimeout(() => {      // primero llega la vista; luego la pregunta
        X ??= crearEscribe({ cuaderno: P.motores.Amatl?.C || null });
        X.abrir({ id: "porque_sal", pregunta: v.titulo, porque: v.escribe }).then((/** @type {any} */ r) => { if (!r.cerrado) P.poner("ya_dijo", 1); });
      }, quieto() ? 0 : 900);
    },
    pausa(/** @type {boolean} */ si) { if (si) { C.presiona = 0; dedo = null; R?.suelta(); } },
    reinicio() { clearTimeout(abre); X?.cerrar(); if (!armada) return; mundo().adelantar(0, 1); nuevo(); Object.assign(C, { k: 1, de: null, recarga: -1, sobre: 0, grados: 0, presiona: 0, en: "casa" }); sal.medida = -1; sigueSal = performance.now() + 800; },
    revisar: () => ["cucharadita_cuerpo", "agitador_varilla", "vaso_liquido"].filter((n) => !N()[n]).map((n) => `propio: el modelo no tiene «${n}»`),
  };
};
