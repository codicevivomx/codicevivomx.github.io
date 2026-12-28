// La sal que ya no se ve · lo que no cabe en datos: ladear la cucharadita, revolver, los granos, la regla de la predicción y la caja de escribir.
// Tomar, llevar y «Soltar» son de kit/pieza/mano.js, y la mano también: aquí solo se le dice por dónde agarra. Lo que pasa lo calcula Ollin.
import * as THREE from "three";
import { ESCALAS } from "../kit/calidad.js";
import { crearEscribe } from "../kit/escribe.js";
import { crearLiquido } from "../kit/liquido.js";
import { arrastra } from "../kit/pieza/marca.js";
import { crearGranosEnAgua, crearSal, granosEnHueco, granosQueCaen, SAL } from "../kit/sal.js";
import { crearEchar, crearRevolver, NADA_G, seDibujan } from "./manos.js";
import DATOS from "./la-sal.json" with { type: "json" };

const V3 = THREE.Vector3, NS = "http://www.w3.org/2000/svg", TAU = Math.PI * 2;
/** medidas de los modelos, en metros. La mesa las repite en la-sal.json («mano», «coloca») y en tacto.json (casa) */
const VASO = { x: -0.14, y: 0.161, z: 0, piso: 0.0026, radio: 0.033, agua: 0.0159, boca: 0.0874, tabla: [[0, 0.0026], [25, 0.01084], [50, 0.01852], [75, 0.02619], [100, 0.03387]] };
const FRASCO = { x: -0.1, y: 0.0535, z: 0.125 }, PALA = { hueco: 0.0134, fondo: 0.0142, mango: 0.072, giro: -0.9, metida: 1.05 }, VARILLA = { arriba: 0.164, mano: 0.021, recarga: 3.75, borde: 0.0292 };
const DOS_G = 2 * DATOS.echar.gramos - 0.1, AGUA_ML = /** @type {any} */ (DATOS.mesa.cosas.find((c) => c.id === "vaso")).trae.agua_g, VIAJE = { arriba: 0.262, abajo: 0.09, z: 0.055 };      // shortcut: el agua no sube al echar la sal (sería cerca de 1 mm); cambiarlo si Ollin llega a dar el volumen con la sal
const f1 = (/** @type {number} */ v) => v.toFixed(1), limita = (/** @type {number} */ v, /** @type {number} */ a, /** @type {number} */ b) => Math.min(b, Math.max(a, v)), suave = (/** @type {number} */ k) => k * k * (3 - 2 * k), hacia = (/** @type {number} */ v, /** @type {number} */ a, /** @type {number} */ ms, /** @type {number} */ tau) => v + (a - v) * (1 - Math.exp(-ms / tau));

/** el agua, aparte: el molde junta en una sola malla lo que está quieto y se la llevaba (se pidió a D poder decirle cuál no). Es el interior del vaso (vaso_liquido), con 48 lados en los tres niveles: con los 15 de ligera, de cerca se veían las esquinas */
const interior = () => new THREE.LatheGeometry([[0, 0.0003], [0.025, 0.0003], [0.029, 0.0008], [0.0312, 0.003], [0.032, 0.0065], [0.032, 0.0799], [0, 0.0799]].map(([x, y]) => new THREE.Vector2(x, y)), 48);
/** Antes de vestir cada nivel: el vidrio del vaso, más claro (encimado se veía lechoso, como en Separación); el del agitador, más lleno, porque hay que tomarlo; y el agua se saca @param {any} V */
export function alArmar(V) {
  for (const [n, k, hex] of /** @type {[string, number, string][]} */ ([["vaso_cuerpo", 0.14, ""], ["agitador_varilla", 0.72, "D3E9F6"]])) V.percha(n).traverse((/** @type {any} */ o) => { if (!o.isMesh || o.material.userData.cv_tipo !== "vidrio") return; o.material = o.material.clone(); o.material.name = n + "_vidrio"; o.material.userData.cv_opacidad = k; if (hex) o.material.userData.cv_hex = hex; });
  // la cara del platillo es plana, pero sus normales van un poco inclinadas y de cerca la sombra salía en picos
  V.percha("balanza_platillo").traverse((/** @type {any} */ o) => { const n = o.isMesh && o.geometry.attributes.normal; if (!n) return; o.geometry = o.geometry.clone(); const g = o.geometry.attributes.normal; for (let i = 0; i < g.count; i++) if (g.getY(i) > 0.9) g.setXYZ(i, 0, 1, 0); });
  // en deluxe la tinta rodeaba cada grano del frasco y la sal parecía con pimienta: ahí van pintados, sin relieve
  if (V.nivel === "deluxe") for (const p of V.perchas.values()) p.traverse((/** @type {any} */ o) => { if (!o.isMesh || o.material.name !== "balanza_sal_grano") return; o.material = o.material.clone(); o.material.userData.cv_tipo = "plano"; });
  /** @type {any[]} */ const fuera = []; V.percha("vaso_liquido").traverse((/** @type {any} */ o) => { if (o.isMesh) fuera.push(o); }); for (const o of fuera) o.removeFromParent();
}

export default (/** @type {any} */ P) => {
  const app = P.$("app"), TL = () => P.motores.Tlahcuilo, TM = () => P.motores.Tlamatini, MANO = () => P.motores.mano, N = () => TL().TLA.nodos, mundo = () => P.motores.Ollin.M, ladea = P.$("ladea"), lienzo = P.$("lienzo");
  const quieto = () => document.documentElement.dataset.movimientoReducido === "si" || matchMedia("(prefers-reduced-motion: reduce)").matches, e = () => parseFloat(getComputedStyle(app).getPropertyValue("--e")) || 1;
  const svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "pz-marcas pz-sal"); svg.setAttribute("aria-hidden", "true"); app.insertBefore(svg, P.$("dice"));
  /** @type {any} */ let H, R, S = {}, sal = null, agua = null, X = null, dedo = null; let nivel = "", armada = false, escrito = "", sigueSal = 0, ultimaSal = -1, vuelta = 0, sonoSal = -1e9, abre = 0;
  // cuánto está en su casa: 1 en el frasco o recargado en el vaso, 0 en la mano
  const C = { k: 1, de: null, desde: 0, recarga: -1, sobre: 0, grados: 0, presiona: 0, extra: 0, en: "mesa" }, G = { k: 1, en: "mesa" };
  const nuevo = () => { H = crearEchar({ mundo: mundo(), vaso: "vaso" }); R = crearRevolver({ mundo: mundo(), vaso: "vaso", queda: () => S.sal_a_la_vista_g ?? 1 }); };
  const lleva = () => MANO()?.M?.sostiene() || "";

  // ---------------------------------------------------------------- dónde queda el dedo en el dibujo
  const rayo = new THREE.Raycaster(), ndc = new THREE.Vector2(); /** @type {any} */ let viaje = null;
  const lanza = (/** @type {number} */ x, /** @type {number} */ y) => { const b = lienzo.getBoundingClientRect(); ndc.set((x - b.left) / b.width * 2 - 1, 1 - (y - b.top) / b.height * 2); rayo.setFromCamera(ndc, TL().camara); return rayo.ray; };
  /** el punto del rayo donde y = h + k·z */
  const corta = (/** @type {any} */ R, /** @type {number} */ h, k = 0) => { const d = R.direction.y - k * R.direction.z; return Math.abs(d) < 1e-6 ? null : R.origin.clone().addScaledVector(R.direction, (h + k * R.origin.z - R.origin.y) / d); };
  // La cucharadita va por la línea que une las dos bocas, siempre bajo el dedo: pareja sobre el vaso, y baja al salir de él hacia el frasco (antes no: lo cruzaría)
  const PEND = (VIAJE.abajo - VIAJE.arriba) / (FRASCO.z - VIAJE.z), alturaEn = (/** @type {number} */ z) => VIAJE.arriba + PEND * (limita(z, VIAJE.z, FRASCO.z) - VIAJE.z);
  function enCamino(/** @type {number} */ x, /** @type {number} */ y) { const R = lanza(x, y), a = corta(R, VIAJE.arriba); if (a && a.z <= VIAJE.z) return a; const b = corta(R, VIAJE.arriba - PEND * VIAJE.z, PEND); return b && b.z <= FRASCO.z ? b : corta(R, VIAJE.abajo); }

  function alDedo() { const q = enCamino(viaje.x + viaje.dx, viaje.y + viaje.dy), M = MANO().M; if (q) { M.llevar(q.x, q.z); M.altura(alturaEn(q.z)); } }

  // ---------------------------------------------------------------- dónde va cada cosa
  const p0 = new V3(), q0 = new THREE.Quaternion(), q1 = new THREE.Quaternion(), UNO = new V3(1, 1, 1), M4 = new THREE.Matrix4(), I4 = new THREE.Matrix4(), EJE_X = new V3(1, 0, 0), EJE_Y = new V3(0, 1, 0), EJE_Z = new V3(0, 0, 1);
  /** pone un nodo donde se le dice, en metros del mundo, cuelgue de donde cuelgue */
  function poner(/** @type {any} */ n, /** @type {any} */ p, /** @type {any} */ q) { n.parent.updateWorldMatrix(true, false); M4.compose(p, q, UNO).premultiply(I4.copy(n.parent.matrixWorld).invert()).decompose(n.position, n.quaternion, n.scale); }
  const baja = () => N().vaso.position.y - VASO.y;      // el platillo sube y baja un poco con la aguja
  const pala = { p: new V3(FRASCO.x, FRASCO.y, FRASCO.z), q: new THREE.Quaternion(), mango: new V3(), boca: new V3() }, varilla = { punta: new V3(), arriba: new V3(), eje: new V3(0, 1, 0) };

  function moverPala(/** @type {number} */ ms) {
    const M = MANO().M, o = M.nucleo.objeto("cucharadita"), enMano = lleva() === "cucharadita", ahora = performance.now();
    if (enMano !== (C.en === "mano")) {
      C.en = enMano ? "mano" : "casa"; C.desde = ahora; C.de = enMano ? null : pala.p.clone(); C.recarga = -1; C.presiona = 0;
      if (enMano) llenar();      // sale del frasco ya con sal
    }
    if (!enMano && (o.estado === "cae" || (o.estado === "quieto" && o.sobre !== "frasco"))) M.nucleo.colocar("cucharadita", { x: FRASCO.x, y: 0.075, z: FRASCO.z, sobre: "frasco" }, { motivo: "rescate" });      // se suelta donde sea: regresa a su frasco
    if (enMano && viaje) alDedo(); else if (enMano && Math.abs(M.nucleo.mano.meta - alturaEn(o.z)) > 5e-4) M.altura(alturaEn(o.z));
    const cerca = enMano ? Math.hypot(o.x - VASO.x, o.z - VASO.z) : 1; C.sobre = hacia(C.sobre, cerca < (C.sobre > 0.5 ? 0.044 : 0.034) ? 1 : 0, ms, 110);
    // otra vez al frasco, vacía: baja, se llena y sube
    if (enMano && C.recarga < 0 && !H.trae && H.enElAire === 0 && H.cayeron < DOS_G && ahora - C.desde > 500 && Math.hypot(o.x - FRASCO.x, o.z - FRASCO.z) < 0.024) C.recarga = 0;
    if (C.recarga >= 0) { const antes = C.recarga; C.recarga += ms / 900; if (antes < 0.5 && C.recarga >= 0.5) llenar(); if (C.recarga >= 1) C.recarga = -1; }
    const t = limita((ahora - C.desde) / (enMano ? 340 : 460), 0, 1), rapido = quieto(); C.k = enMano ? (C.recarga >= 0 ? Math.sin(Math.PI * C.recarga) : 1 - suave(rapido ? 1 : t)) : suave(rapido ? 1 : t);

    // ladearla: solo sobre el vaso; al quitar el dedo se endereza
    const puede = enMano && C.sobre > 0.93; if (!puede) C.presiona = 0;
    C.grados = hacia(C.grados, C.presiona ? limita(66 * suave(limita((ahora - C.presiona) / 650, 0, 1)) + C.extra, 0, 85) : 0, ms, 90); if (C.grados < 0.2 && !C.presiona) C.grados = 0;
    const casa = p0.set(FRASCO.x, FRASCO.y, FRASCO.z); if (enMano) { pala.p.set(o.x, Math.max(o.y + PALA.fondo, FRASCO.y), o.z); pala.p.x += (VASO.x + 0.008 - pala.p.x) * C.sobre; pala.p.z += (VASO.z - 0.006 - pala.p.z) * C.sobre; pala.p.lerp(casa, C.k); } else if (C.de) { pala.p.lerpVectors(C.de, casa, C.k); pala.p.y += 0.05 * Math.sin(Math.PI * C.k); if (C.k >= 1) C.de = null; } else pala.p.copy(casa);
    pala.q.setFromAxisAngle(EJE_Y, PALA.giro).multiply(q0.setFromAxisAngle(EJE_Z, PALA.metida * C.k)).multiply(q1.setFromAxisAngle(EJE_X, C.grados * Math.PI / 180));
    pala.mango.set(PALA.mango, 0, 0).applyQuaternion(pala.q).add(pala.p); pala.boca.set(0, 0, PALA.hueco).applyQuaternion(pala.q).add(pala.p);
    poner(N().cucharadita_cuerpo, pala.p, pala.q);

    const { sale } = H.paso(ms, { grados: C.grados, sobre: puede }); if (sale > 0 && ahora - sonoSal > 420) { sonoSal = ahora; P.momento({ que: "cae_sal", fuerza: limita(H.caudal(C.grados) / 3, 0.15, 1) }); }
    dato("sobre_vaso", puede && H.trae > 0 ? 1 : 0); dato("cucharadita_g", H.trae); dato("sal_echada_g", H.cayeron);
    return enMano || C.k < 1 || C.grados > 0 || H.enElAire > 0;
  }
  function llenar() { if (H.trae || H.cayeron > DOS_G) return; H.llena("frasco"); P.momento({ que: "toma_sal", fuerza: 0.5 }); sigueSal = performance.now() + 200; }
  /** la mano del molde sigue suave a su punto; lo que gira dentro del vaso se le adelantaba. Aquí se mueve lo mismo que lo que tiene agarrado */
  const agarre = new V3(), objeto = new V3(), v1 = new V3(), v2 = new V3(); let agarrado = "";
  function manoPegada() {
    const con = lleva(), raiz = MANO().MANO?.raiz, o = con && MANO().M.nucleo.objeto(con); if (!o) { agarrado = ""; return; }
    v1.copy(con === "agitador" ? varilla.arriba : pala.mango); v2.set(o.x, o.y, o.z); if (agarrado === con && raiz?.visible) raiz.position.add(v1.clone().sub(agarre)).sub(v2.clone().sub(objeto)); agarrado = con; agarre.copy(v1); objeto.copy(v2);
  }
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
    { const k = ESCALAS.indexOf(0.5), falta = TL().CAL.nivel === "ligera"; if (falta && k < 0) ESCALAS.push(0.5); else if (!falta && k >= 0) ESCALAS.splice(k, 1); }      // en ligera, un escalón más: de dos puntos por píxel regresa a uno
    nivel = TL().TLA.nivel; for (const x of sal?.todas || []) x.soltar(); const nueva = (/** @type {number} */ gramos) => { const s = crearSal({ nivel: /** @type {any} */ (nivel), gramos }); TL().escena.add(s.grupo); return s; };
    const pala_ = nueva(4), cae = nueva(4), fondo = nueva(8); fondo.mojada(1); sal = { todas: [pala_, cae, fondo], pala: pala_, cae, fondo, vuelan: new Float32Array(4 * Math.ceil(4 * SAL.por_gramo[/** @type {"alta"} */ (nivel)] + 8)), agua: crearGranosEnAgua({ nivel: /** @type {any} */ (nivel), radio: VASO.radio - 0.0008, agua: VASO.agua, gramos: 8, semilla: 5 }), medida: -1 };
    sal.agua.paso(1, { echados: H.cayeron, quedan: seDibujan(S.sal_a_la_vista_g || 0, H.cayeron), giro: 0 }); ultimaSal = -1; sigueSal = performance.now() + 400;
  }
  const qs = new THREE.Quaternion(), REPOSO = 32;
  function moverSal(/** @type {number} */ ms) {
    const ahora = performance.now(), quedan = S.sal_a_la_vista_g || 0, vuela = H.enElAire > 0; if (R.giro || vuela || C.grados > 0) sigueSal = ahora + 1600; if (Math.abs(quedan - ultimaSal) > 0.02) sigueSal = Math.max(sigueSal, ahora + 200);
    // en la cucharadita: la superficie nunca queda más empinada que la sal suelta en reposo
    if (H.trae !== sal.medida) { sal.medida = H.trae; const s = granosEnHueco({ gramos: H.trae, hueco: PALA.hueco, nivel: /** @type {any} */ (nivel) }); sal.pala.pinta(s.datos, s.cuantos, s.monton); }
    if (H.trae > 0) { const g = sal.pala.grupo; qs.setFromAxisAngle(EJE_X, -Math.max(0, C.grados - REPOSO) * Math.PI / 180); g.quaternion.copy(pala.q).multiply(qs); g.position.set(0, -PALA.hueco, 0).applyQuaternion(g.quaternion).add(pala.p); }
    if (ahora > sigueSal) return false;
    const piso = VASO.y + baja() + VASO.piso; sal.cae.pinta(sal.vuelan, granosQueCaen(H.vuelo, pala.boca, piso + 0.001, sal.vuelan, { vale: 1 / SAL.por_gramo[/** @type {"alta"} */ (nivel)] }));
    sal.agua.paso(ms, { echados: H.cayeron, quedan: seDibujan(quedan, H.cayeron), giro: Math.sign(R.sentido || 1) * R.giro }); sal.fondo.grupo.position.set(VASO.x, piso, VASO.z); sal.fondo.pinta(sal.agua.datos, sal.agua.cuantos, sal.agua.monton); ultimaSal = quedan; return true;
  }

  // ---------------------------------------------------------------- el dedo
  arrastra(ladea, { toma() { C.presiona = performance.now(); C.extra = 0; }, mueve(/** @type {number} */ _x, /** @type {number} */ y) { C.extra = limita(C.extra + y * 0.5, -66, 40); }, suelta() { C.presiona = 0; }, cancela() { C.presiona = 0; } });
  ladea.addEventListener("keydown", (/** @type {KeyboardEvent} */ ev) => { if (!["ArrowDown", "Enter", " "].includes(ev.key)) return; ev.preventDefault(); if (!C.presiona) { C.presiona = performance.now(); C.extra = 0; } });
  ladea.addEventListener("keyup", () => { C.presiona = 0; }); ladea.addEventListener("blur", () => { C.presiona = 0; });
  // El dedo llega por el núcleo de Maitl, que es quien lo atiende (en la ventana corta el evento y no le llega a nadie más): aquí solo se decide a dónde va cada cosa
  /** dónde corta el rayo una altura, en radios del vaso */
  const enRadios = (/** @type {any} */ q) => (q ? [(q.x - VASO.x) / VASO.radio, (q.z - VASO.z) / VASO.radio] : [9, 9]); let plano = 0;
  function tomaVarilla(/** @type {any} */ R3) { const y = VASO.y + baja(), L = [y + VASO.boca, y + VASO.piso + VARILLA.arriba].map((h) => ({ h, q: enRadios(corta(R3, h)) })).sort((a, b) => Math.hypot(...a.q) - Math.hypot(...b.q))[0]; plano = L.h; dedo = true; R.toma(L.q[0], L.q[1]); }      // en círculos sobre la boca del vaso o donde está la mano: sirven los dos
  function escuchar(/** @type {any} */ nucleo) {
    const { apuntar, mover, desapuntar } = nucleo, r3 = (/** @type {any} */ r) => new THREE.Ray(new V3(...r.o), new V3(...r.d).normalize()), enPx = (/** @type {any} */ r) => TL().px(r.o[0] + r.d[0], r.o[1] + r.d[1], r.o[2] + r.d[2]);
    nucleo.apuntar = (/** @type {any} */ r) => {
      const ya = apuntar(r), con = lleva(); if (!ya) return ya;
      if (con === "agitador") tomaVarilla(r3(r)); else if (con === "cucharadita" && !viaje) { const o = nucleo.objeto(con), q = TL().px(o.x, o.y, o.z), [x, y] = enPx(r); viaje = { x, y, dx: q[0] - x, dy: q[1] - y }; }      // conserva su distancia al dedo: no brinca. Maitl apunta otra vez cuando el dedo arranca: se mide solo la primera, o se quedaba 35 mm atrás
      return ya;
    };
    nucleo.mover = (/** @type {any} */ r) => { const con = lleva(); if (con === "agitador" && dedo) { R.mueve(.../** @type {[number, number]} */ (enRadios(corta(r3(r), plano)))); return true; } if (con === "cucharadita" && viaje) { [viaje.x, viaje.y] = enPx(r); alDedo(); return true; } return mover(r); };
    nucleo.desapuntar = () => { viaje = null; if (dedo) { dedo = null; R.suelta(); } desapuntar(); };
    P.$("soltar")?.addEventListener("keydown", (/** @type {KeyboardEvent} */ ev) => { if (lleva() === "agitador" && ev.key.startsWith("Arrow")) { ev.preventDefault(); ev.stopImmediatePropagation(); R.boton(); } }, true);      // con teclado: una flecha revuelve un rato
  }
  function armar() {
    const M = MANO()?.M; if (!M || armada) return !!M; armada = true; nuevo(); escuchar(M.nucleo);
    // la mano del molde toma cada cosa por donde se toma de verdad: el mango y lo alto del agitador
    const donde = M.puntoMano, D = { mango: [0.6, -0.42, 0.72], varilla: [0.72, -0.35, 0.6] };      // de lo que agarra a la muñeca: el brazo entra desde abajo y por la derecha
    // La azul es más gruesa y con ese giro el mango le atravesaba los dedos. Aquí va hacia dónde aprietan sus yemas y de qué lado queda la muñeca, buscado sobre su malla:
    // nada atraviesa un dedo, se ve el pellizco, el brazo sale de abajo y ni la mano ni la manga tapan el vaso, tampoco al revolver (a 360, 433 y 1280). corre: metros más atrás en el mango. shortcut: se quita si el kit gira «pellizco» según lo que toma
    const AZUL = { mango: { corre: 0.008, eje: [-0.238, 0.486, -0.841], desde: [-0.156, -0.744, 0.65] }, varilla: { corre: 0, eje: [-0.949, -0.035, -0.312], desde: [0.712, -0.255, 0.655] } }, qi = new THREE.Quaternion(), vl = new V3(), ve = new V3(), vd = new V3();
    const deAzul = (/** @type {any} */ p, /** @type {boolean} */ esVarilla) => {
      const { corre, eje, desde } = esVarilla ? AZUL.varilla : AZUL.mango, q = esVarilla ? varilla.arriba : pala.mango; ve.fromArray(eje); vd.fromArray(desde); vl.set(0, 0, 0);
      if (!esVarilla) { vl.copy(pala.mango).sub(pala.p).setLength(corre); qi.setFromAxisAngle(EJE_Y, PALA.giro); qi.setFromAxisAngle(new V3(0, 0, 1).applyQuaternion(qi), PALA.metida * C.k); ve.applyQuaternion(qi); vd.applyQuaternion(qi); }      // al meterla al frasco, la mano se inclina con el mango
      return { ...p, x: q.x + vl.x, y: q.y + vl.y, z: q.z + vl.z, eje: ve.toArray(), desde: vd.toArray(), postura: "lapiz" };
    };
    M.puntoMano = () => { const p = donde(), con = lleva(); if (!p || !con) return p; if (MANO().YO) return deAzul(p, con === "agitador"); const [q, desde] = con === "agitador" ? [varilla.arriba, D.varilla] : [pala.mango, D.mango]; return { ...p, x: q.x, y: q.y, z: q.z, eje: null, desde, postura: "pellizco" }; };
    { const g = new THREE.Group(), m = new THREE.Mesh(interior(), new THREE.MeshBasicMaterial()); g.name = "agua_vaso"; m.position.y = VASO.piso; m.raycast = () => {}; g.position.copy(N().vaso.position); g.add(m); TL().escena.add(g); g.updateMatrixWorld(true); agua = crearLiquido(m, { tabla: VASO.tabla, raiz: g }); agua.volumen = AGUA_ML; agua.pintar({ color: "4F9FD8", opacidad: 0.5 }); agua.grupo = g; agua.actualizar(true); }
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
      const c = px(pala.p), r = 31 * E, x = limita(c[0] - 88 * E, r + 12, innerWidth), y = Math.max(c[1] - 30 * E, innerWidth < 900 ? P.$("dice").getBoundingClientRect().bottom - 10 * E + r : 0), a = C.grados / 85; Object.assign(ladea.style, { transform: `translate(${f1(x - r - 8)}px, ${f1(y - r - 8)}px)`, width: f1(r * 2 + 16) + "px", height: f1(r * 2 + 16) + "px" }); if (ladea.getAttribute("aria-valuenow") !== String(Math.round(C.grados))) ladea.setAttribute("aria-valuenow", String(Math.round(C.grados)));
      const k = r * 0.46, g = (/** @type {number} */ w) => `${f1(x + Math.cos(w) * k)} ${f1(y + Math.sin(w) * k)}`, w0 = -0.35 * Math.PI, w1 = -1.25 * Math.PI, u = [x + Math.cos(w1) * k, y + Math.sin(w1) * k];
      h += `<circle class="aro-sombra" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r + 3 + (C.presiona ? 0 : late * 3))}" stroke-width="${f1(6 * E)}"/><circle class="boton" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * (C.presiona ? 0.93 : 1))}"/><g transform="rotate(${f1(-a * 40)} ${f1(x)} ${f1(y)})"><path class="boton-raya" stroke-width="${f1(5 * E)}" d="M${g(w0)}A${f1(k)} ${f1(k)} 0 0 0 ${g(w1)}M${f1(u[0] - 9 * E)} ${f1(u[1] - 5 * E)}L${f1(u[0])} ${f1(u[1] + 4 * E)}L${f1(u[0] + 9 * E)} ${f1(u[1] - 7 * E)}"/></g>`;
    }
    if (v.revuelve && !viaja && (S.sal_a_la_vista_g ?? 1) >= NADA_G) {
      if (lleva() !== "agitador") { const [x, y] = px(varilla.arriba), r = f1((25 + late * 2) * E); h += `<circle class="aro-sombra" cx="${f1(x)}" cy="${f1(y)}" r="${r}" stroke-width="${f1(8 * E)}"/><circle class="aro" cx="${f1(x)}" cy="${f1(y)}" r="${r}" stroke-width="${f1(4.5 * E)}"/>`; }
      else if (!R.revuelve) {      // en círculos: la flecha gira alrededor de la boca hasta que el dedo empieza
        const a0 = quieto() ? 0.4 : P.pulso / 700, y = VASO.y + VASO.boca + 0.012, pt = (/** @type {number} */ a, k = 1) => TL().px(VASO.x + Math.cos(a) * 0.043 * k, y, VASO.z + Math.sin(a) * 0.043 * k), L = Array.from({ length: 25 }, (_, i) => pt(a0 + i / 24 * 4.4)), [b, c1, c2] = [L[24], pt(a0 + 4.14, 0.86), pt(a0 + 4.14, 1.14)];
        h += doble(L.map((q, i) => `${i ? "L" : "M"}${f1(q[0])} ${f1(q[1])}`).join("") + `M${f1(c1[0])} ${f1(c1[1])}L${f1(b[0])} ${f1(b[1])}L${f1(c2[0])} ${f1(c2[1])}`, 5, E);
      }
    }
    // los números de la regla completa, en grande: ahí se deja la marca
    if (TM().vista === "regla" && !viaja) for (let g = 0; g <= 10; g += 2) { const R = P.motores.balanza.enRegla, q = R("jinete_10", g), y = Math.max(q[1] + 52 * E, R("jinete_10", g, -0.0155)[1] + 20 * E); h += `<text class="palabra" x="${f1(q[0])}" y="${f1(y)}" text-anchor="middle" font-size="${f1(17 * E)}" stroke-width="${f1(5 * E)}">${g}</text>`; }
    // la etiqueta impresa mide unos 45 px: lo mismo que dice, a su lado y en letra que se lee
    if (TM().vista === "mesa" && !viaja) { const [x, y] = TL().px(FRASCO.x - 0.031, 0.026, FRASCO.z); DATOS.etiqueta.forEach((t, i) => { h += `<text class="palabra" x="${f1(x - 8 * E)}" y="${f1(y + (i * 19 - 4) * E)}" text-anchor="end" font-size="${f1(15 * E)}" stroke-width="${f1(4 * E)}">${t}</text>`; }); }
    // ya echó las dos: al soltar la cucharadita, el camino de puntos no vuelve a salir (parpadeaba un instante)
    const guia = app.querySelector(".pz-lleva"), sobra = H.cayeron > DOS_G && !lleva() ? "hidden" : ""; if (guia && guia.style.visibility !== sobra) guia.style.visibility = sobra;
    h += marca(E, late);
    if (h !== escrito) { escrito = h; svg.innerHTML = h; }
    rotulo(E);
  }
  /** su marca, de pie sobre la regla, con el número arriba. shortcut: kit/pieza/marca.js solo sabe escalas paradas; de ella quedan el número y el dedo, y su raya y sus flechas se esconden (la-sal.css). Se quita cuando sepa las acostadas (pedido a D, 27 dic) */
  function marca(/** @type {number} */ E, /** @type {number} */ late) {
    const asa = app.querySelector(".pz-marcas:has(+ .pz-zona) rect.asa"), q = asa && enEscala("marca_masa", P.E.marca_masa); if (!q) return "";
    const [x, y] = q.der, abajo = q.izq[1], ancho = Number(asa.getAttribute("width")), a = limita(x - ancho / 2, 8, innerWidth - 8 - ancho), b = a + ancho, s = P.estado().salio_masa; asa.ownerSVGElement.style.transform = `translateX(${f1(a - Number(asa.getAttribute("x")))}px)`;      // el número, centrado en su raya
    let h = `<path class="aro-sombra" stroke-width="${f1(9 * E)}" d="M${f1(x)} ${f1(y + 23 * E)}V${f1(abajo)}"/><path class="aro" stroke-width="${f1(5 * E)}" d="M${f1(x)} ${f1(y + 23 * E)}V${f1(abajo)}"/>`;      // empieza donde acaba su número
    if (TM().v.marca && !P.motores.marca.toco) { const u = 5 + late * 3; h += doble(`M${f1(a - (u + 3) * E)} ${f1(y - 8 * E)}l${f1(-8 * E)} ${f1(8 * E)}l${f1(8 * E)} ${f1(8 * E)}M${f1(b + (u + 3) * E)} ${f1(y - 8 * E)}l${f1(8 * E)} ${f1(8 * E)}l${f1(-8 * E)} ${f1(8 * E)}`, 4, E); }
    else if (TM().id === "compara_masa" && s !== undefined) { const [fin, pesita] = P.motores.balanza.enRegla("jinete_10", s, 0.0055), n = Math.sign(fin - x), de = n > 0 ? b + 5 * E : a - 5 * E; h += Math.abs(fin - x) < 6 * E ? "" : doble((n * (fin - de) > 12 * E ? `M${f1(de)} ${f1(y)}H${f1(fin)}` : `M${f1(fin)} ${f1(y)}`) + `V${f1(pesita - 2 * E)}m${f1(-7 * E)} ${f1(-8 * E)}l${f1(7 * E)} ${f1(8 * E)}l${f1(7 * E)} ${f1(-8 * E)}`, 4, E); }      // de lo que creyó a lo que marca
    return h;
  }
  /** abajo, las rayitas de la regla fina; arriba, donde cabe el número sin tapar las pesitas */
  const enEscala = (/** @type {string} */ que, /** @type {number} */ valor) => { if (que !== "marca_masa" || TM().vista !== "regla") return null; const R = P.motores.balanza.enRegla, [x, y] = R("jinete_10", valor, -0.009); return { izq: [x, y], der: [x, R("jinete_10", valor, 0, "jinete_100")[1] - 46 * e()] }; };
  // shortcut: en celular, «La aguja, de cerca» caía sobre el vaso, donde cae la sal; aquí va en dos renglones, arriba de su círculo. Se quita cuando lo haga kit/pieza/balanza.js (pedido a D, 27 dic)
  function rotulo(/** @type {number} */ E) {
    if (innerWidth >= 900 || TM().vista !== "mesa") return; const t = [...app.querySelectorAll(".pz-marcas text")].find((x) => x.textContent === "La aguja, de cerca"), c = t?.parentElement?.querySelector("circle.lente"); if (!t || !c || t.firstElementChild) return;
    const [x, cy, R] = ["cx", "cy", "r"].map((q) => Number(c.getAttribute(q))), bajo = cy - R - 50 * E < P.$("barra").getBoundingClientRect().bottom, y = bajo ? cy + R + 17 * E : cy - R - 32 * E;      // en una pantalla baja, arriba están los botones: va abajo
    t.setAttribute("text-anchor", "middle"); t.innerHTML = `<tspan x="${f1(x)}" y="${f1(y)}">La aguja,</tspan><tspan x="${f1(x)}" y="${f1(y + 18 * E)}"> de cerca</tspan>`;
  }

  // mientras se lleva algo, el lugar de los textos no se encoge: si se encogía, la cámara se reacomodaba con el dedo a medio camino
  let lugar = 0;
  function alTexto() {
    const d = P.$("dice"), antes = lugar; if (!lleva() || innerWidth >= 900) lugar = 0; else lugar = Math.max(lugar, d.offsetHeight);
    if (lugar === antes) return; d.style.minHeight = lugar ? lugar + "px" : ""; TL().alTexto();
  }

  return {
    nombre: "propio", alTexto, get H() { return H; }, get R() { return R; }, C, G, pala, varilla, get X() { return X; },
    /** la marca de la predicción va en la regla completa; leer, en la de cerca (kit/pieza/balanza.js) */
    enEscala,
    evaluar(/** @type {any} */ s) { S = s; },
    paso(/** @type {number} */ ms) {
      if (!armar()) return; if (TL().TLA.nivel !== nivel) vestir();
      const a = moverPala(ms), b = moverVarilla(ms), c = moverSal(ms); manoPegada(); if (agua) { agua.grupo.position.copy(N().vaso.position); agua.actualizar(); } dato("en_mano", lleva() ? 1 : 0);
      const ayudas = TL().escena.getObjectByName("maitl_ayudas"); if (ayudas) ayudas.visible = false;      // su sombra y su línea estorban: aquí lo que se lleva ya va bajo el dedo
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
    pausa(/** @type {boolean} */ si) { if (si) { C.presiona = 0; dedo = viaje = null; R?.suelta(); } },
    reinicio() { clearTimeout(abre); X?.cerrar(); if (!armada) return; mundo().adelantar(0, 1); nuevo(); Object.assign(C, { k: 1, de: null, recarga: -1, sobre: 0, grados: 0, presiona: 0, en: "casa" }); sal.medida = -1; sigueSal = performance.now() + 800; },
    revisar: () => ["cucharadita_cuerpo", "agitador_varilla", "vaso_liquido"].filter((n) => !N()[n]).map((n) => `propio: el modelo no tiene «${n}»`),
  };
};
