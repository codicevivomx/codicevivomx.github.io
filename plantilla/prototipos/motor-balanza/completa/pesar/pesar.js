// La estación Pesar, del lado de la página: tus ojos (de pie, a la altura, de cerca), cuándo se mueven, «Pesar algo», el momento del móvil y cuándo lo de atrás se calma.
// La física, los pasos y las masas son de la pieza; la interfaz, de cara.js. Reglas de Gato que se cumplen aquí:
//   · la cabeza nunca se mueve con el dedo abajo: si la pieza lo pide, espera a que se levante
//   · Soltar manda: levantar el dedo nunca suelta. Sobre el platillo, los ojos se acercan y Soltar se pone azul; al tocarlo baja, se ve 1.5 s de cerca y la vista sigue
//   · el instrumento manda: al trabajar, el laboratorio se desenfoca, pierde la mitad de su color y se detiene; el móvil queda fuera de la vista
//   · el momento del móvil (laboratorio-que-sorprende.md, 0b): la aguja se queda en la raya 0.4 s, los ojos suben, el móvil se nivela 1.5 s y los ojos bajan a la altura de la aguja, con «Seguir». Una vez en cada pesada; un toque lo salta
import DATOS from "./pesar-datos.js";
import { crearPesas, LUGAR, rueda } from "./pesar-pesas.js";
const $ = (x) => document.getElementById(x), quieto = matchMedia("(prefers-reduced-motion: reduce)"), suave = (k) => k * k * (3 - 2 * k), alto = () => innerWidth < innerHeight;
const VISTAS = [["llegada", "Al llegar"], ["completa", "De pie"], ["altura", "Altura"], ["brazos", "De cerca"], ["movil", "El móvil"]], AFUERA = ["llegada"];
/** cuánto abren los ojos, en grados: [celular, PC]. Al llegar, lo de laboratorio-que-sorprende.md; al trabajar, uno solo para toda la práctica: para ver más grande se acerca la cabeza, no se usa zoom */
const ANGULO = { llegada: [60, 52], altura: [62, 62] }, TUS_OJOS = [62, 46], VERDE = 400, SUBEN = 1500;
let pedida = "", P = null, meta = 0, raf = 0, de = 0, t0 = 0, pendiente = null, sigue = null, espera = 0, premiada = false, momento = null, dio = null, angulo = 0, abre = null, cayo = 0, alzado = 0, avisa = 0; const dedos = new Set();
const yo = () => [...globalThis.__motor.piezas].at(-1), url = (f) => new URL(f, import.meta.url).href, PS = globalThis.__pesar = {
  /** el cuarto de Diseño en imagen: desde donde se trabaja (se usa borroso) y, en seis caras, desde donde se llega */ trabajo: (n) => url(`cuarto/trabajo-${n}.webp`), cara: (k, n) => url(`cuarto/llegada-${k}-${n}.webp`),
  /** lo que declara la práctica (comodidad.json) y el círculo de las pesas */ datos: DATOS, crearPesas, LUGAR, /** cómo se gira la perilla del cero */ rueda,
  /** ¿hace cuánto que no hay un dedo en la pantalla? */ sola: (ms) => !dedos.size && performance.now() - alzado >= ms,
  falla: "", vista: "llegada", /** 0: el cuarto se ve · 1: se trabaja */ calma: 0, /** ms entre una vista y otra */ dura: 500,
  /** el móvil solo se nivela cuando se le está viendo: durante su momento, y desde ahí mientras la aguja siga en la raya */ get nivela() { return momento ? momento.fase >= 2 : premiada; },
  /** qué tan vivo está el móvil en la entrada: se mece un rato y se detiene, para que la pantalla quieta no dibuje */ get vivo() { return dio == null || quieto.matches ? 0 : 1 - suave(Math.min(1, Math.max(0, (performance.now() - dio - 9000) / 5000))); },
  tan: () => Math.tan(TUS_OJOS[alto() ? 0 : 1] * Math.PI / 360),
  /** el kit encuadra en la franja que deja libre la interfaz (franja, de H): ahí el ángulo es menor, para que la pantalla completa abra siempre lo mismo */
  lente(c, franja = innerHeight, H = innerHeight) { if (globalThis.__cara?.fuera) { c.fov = 30; c.userData.franja = [franja, H]; angulo = 0; return; } /* con la interfaz de hoy, el lente de la pieza real: ahí el kit encuadra cada paso en la franja libre, y con el de la estación la pesa que toca mover quedaba fuera de la pantalla */ angulo ||= (ANGULO[PS.vista] ?? TUS_OJOS)[alto() ? 0 : 1]; c.fov = 2 * Math.atan(Math.tan(angulo * Math.PI / 360) * franja / H) * 180 / Math.PI; c.userData.franja = [franja, H]; },
  /** por qué se movería la cámara en este cuadro: un dedo, o una vista que pidió el paso. null: por nada (visual/visual.js lo cuenta como falla) */ causa() { const c = dedos.size ? "dedo" : pedida || null; pedida = ""; return c; },
  /** cuánto avanza el mundo en este cuadro: casi nada mientras los ojos se acercan a ver lo que se soltó desde lejos */ ms: (x) => (performance.now() < espera ? x * .02 : x),
  /** la pieza quiere cambiar de vista. true: ahora no, hay un dedo abajo */ frena(n) { if (dedos.size && P && !P.viaje()) { pendiente = n; return true; } return false; },
  /** dónde van los ojos. Metros, desde el centro de la balanza; la pantalla completa es el cuadro */
  pose(n, { franja, H, ancha, escribiendo }) {
    cabeza(false); pedida = "vista: " + n;
    if (n === "guardada") n = "llegada";      // guardarla es dejarla al fondo de su mesa
    const V = P.THREE.Vector3, v = (p, t) => { franja(0, H); return { p: new V(...p), t: new V(...t) }; }, k = P.controles(); PS.vista = n; tira(); enfoca();
    if (k) { k.maxDistance = Math.max(k.maxDistance, 1.6); k.maxPolarAngle = n === "movil" ? 2.2 : n === "altura" ? 1.58 : 1.5; k.minAzimuthAngle = AFUERA.includes(n) ? -Infinity : -Math.PI / 3; k.maxAzimuthAngle = AFUERA.includes(n) ? Infinity : Math.PI / 3; }
    if (n === "llegada") return ancha ? v([.13, .62, 1.33], [-.24, .50, -.20]) : v([.06, .62, 1.26], [-.10, .51, -.10]);
    if (n === "completa" || n === "brazos" && !escribiendo) return v([0, .50, .76], [0, .05, 0]);      // «de cerca» no mueve la cabeza: salen los círculos y la balanza se sigue viendo completa. Para leer y escribir, los ojos sí bajan a los brazos
    if (n === "altura") { const x = ancha ? .236 - .2457 * innerWidth / innerHeight : .163, z = ancha ? .525 : .375; franja(0, H * (ancha ? .96 : .939)); return { p: new V(x, .108, z), t: new V(x, .108, 0) }; }      // a 0.908 m del piso, justo la altura de la aguja: a 35 cm de ella en celular y a 50 en PC, con 62° en los dos (interfaz-unica.md, 4b, y balanza-altura-1920: la torre queda a 9 % de la orilla)
    if (n === "puesta") return v([-.115, .365, .375], [-.125, .105, 0]);
    if (n === "movil") return ancha ? v([-.05, .53, 1.20], [-.09, .605, -.10]) : v([0, .53, .88], [-.04, .60, -.12]);
    if (n === "cero") return v([-.262, .222, .232], [-.176, .108, 0]);
    return null;
  },
  inicia(p) { P = p; P.controles()?.addEventListener("start", () => cabeza(true)); },
  /** la muestra ya está en el platillo: se ve 1.5 s de cerca y la vista sigue con las pesas. Si se soltó desde lejos, primero se acercan los ojos y el mundo los espera */
  puso() { const v = quieto.matches ? 250 : PS.dura; if (PS.vista !== "puesta") { espera = performance.now() + (quieto.matches ? 60 : v - 70); PS.ve("puesta"); } sigue = { t: performance.now() + (P.viaje() ? v : 0) + 1500 }; P.cambio(); },
  /** la práctica abre con la balanza lista, al fondo de su mesa */
  llega() { const { E } = P; E.lugar = 1; E.cargada = "guardada"; meta = PS.calma = 0; dio = performance.now(); angulo = 0; P.irA("llegada", true); P.cambio(); },
  /** «Pesar algo», y «Rápido»: un toque y la balanza ya está al frente, en cero. Sin viaje: lo de antes se difumina 0.4 s */
  rapido() { const { E } = P; if (P.carga3d()) return; if (!globalThis.__lab?.activo && globalThis.__lab?.fase !== "cuarto") yo().U?.E.congela(400); E.lugar = 0; E.cargada = "en_mesa"; meta = PS.calma = 1; angulo = 0; P.irA("completa", true); P.S.suena("base.asienta", { fuerza: .35 }); P.cambio(); },
  // ---- la base, con las dos manos. Levantar el dedo no la asienta: se queda en el aire, en tus manos, hasta que tocas Soltar
  base: null, asienta: 0, /** se levantó el dedo mientras la llevabas */ sostiene(g) { if (!globalThis.__lab || !g.movio || globalThis.__cara?.fuera) return false;      /* con la interfaz de hoy no hay Soltar para la base: se asienta al levantar el dedo, como en la pieza real */ PS.base = g; P.cambio(); return true; },
  /** qué tan alto va: se levanta al tomarla y hace un arco chico; al soltarla baja */ arco(l, desde) { const k = Math.abs(l - desde), b = PS.asienta ? 1 - suave(Math.min(1, (performance.now() - PS.asienta) / 200)) : 1; return (.26 * suave(Math.min(1, k * 7)) + .26 * Math.sin(l * Math.PI)) * b; },
  /** al traerla o guardarla, el dedo cae en la balanza (o a 14 px) y ya la tomó de la base */
  tomaBase(ev) { if (globalThis.__cara?.fuera) return null; const f = globalThis.__lab?.fase; if (f !== "trae" && f !== "guarda" || PS.asienta || P.carga3d() || f === "guarda" && !(P.enMesa() || PS.base)) return null; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const x of [-.225, .235]) for (const y of [0, .13]) for (const z of [-.07, .075]) { const q = P.aPantalla(new P.THREE.Vector3(x, y, z - .2 * P.E.lugar)); x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); } return ev.clientX > x0 - 14 && ev.clientX < x1 + 14 && ev.clientY > y0 - 14 && ev.clientY < y1 + 14 ? { nodo: "balanza_base" } : null; },
  sueltaBase() { const g = PS.base, q = P.llevaBase(); if (!g || !q || PS.asienta) return; PS.asienta = performance.now(); q.muestras.splice(0, 9, [0, 0, 0], [99, 0, 0]); const f = () => { P.cambio(); if (performance.now() - PS.asienta < 210) return requestAnimationFrame(f); PS.asienta = 0; PS.base = null; P.soltarLlevarBase(g); globalThis.__lab?.cuadro(); }; f(); },
  /** los ojos ya están ahí, sin viaje */ yaVista(n) { angulo = 0; meta = PS.calma = AFUERA.includes(n) ? 0 : 1; P.irA(n, true); },
  /** la aguja, a la altura de los ojos. 0: todavía no · 1: mirándola de frente, con «Seguir» · 2: ya la vio en esta pesada */ frente: 0, seguir() { PS.frente = 2; PS.ve("brazos"); },
  /** otra vista. Con «menos movimiento» no se viaja: se difumina */
  ve(n, ms = 0) { if (PS.frena(n)) return; if (quieto.matches) { yo().U?.E.congela(250); angulo = 0; P.irA(n, true); } else { const d = PS.dura; if (ms) PS.dura = ms; P.irA(n); PS.dura = d; } P.cambio(); },
  /** el momento del móvil. 0: no · 1: la aguja, en verde · 2: suben los ojos · 3: se nivela */ get momento() { return momento ? momento.fase + 1 : 0; }, /** aquí se mira más arriba que el instrumento: el kit no baja la mirada */ get alto() { return ["llegada", "movil"].includes(PS.vista); },
  /** en cada cuadro en que algo cambió. s: el estado de la pieza */
  cuadro(s, { va, vista, dedo, paso, logrado, escribiendo }) {
    calma(AFUERA.includes(PS.vista) ? 0 : 1); if (PS.calma > .995 && !AFUERA.includes(PS.vista)) PS.sueltaCaras?.(); globalThis.__lab?.cuadro(); const M = P.M(), ahora = performance.now();
    if (sigue && ahora >= sigue.t && !P.viaje() && !M?.ocupada() && !dedos.size) { sigue = null; if (PS.vista === "puesta") va("brazos"); } if (sigue) P.cambio();
    if (PS.frente && (!s.en_cero || s.carga <= 0) && !P.viaje()) { const m = PS.frente === 1; PS.frente = 0; if (m && s.carga > 0) PS.ve("brazos"); }      // se movió algo: a las pesas otra vez
    if (s.muestra === "ninguna") { premiada = false; if (PS.vista === "puesta" && !M?.sostiene() && !P.viaje() && !dedos.size) { if (ahora - (cayo ||= ahora) > 700) { cayo = 0; PS.ve("completa"); } else P.cambio(); } else cayo = 0; }      // se cayó a la mesa: los ojos regresan para volver a tomarla
    if (momento) {
      const m = momento; if (m.fase === 0) { if (dedos.size || !s.en_cero) { momento = null; premiada = false; } else if (ahora > m.t + VERDE) { m.fase = 1; m.t = ahora; va("movil"); } }      // solo con el dedo levantado y la aguja quieta
      else if (m.fase === 1) { if (ahora > m.t + (quieto.matches ? 250 : PS.dura)) { m.fase = 2; m.t = ahora; } } else if (ahora > m.t + SUBEN) termina(); P.cambio(); }
    else if (s.en_cero && s.carga > 0 && paso === "mover" && logrado === null && !premiada && !dedo && !dedos.size && !escribiendo && !P.viaje() && !AFUERA.includes(PS.vista)) { momento = { t: ahora, a: vista, fase: 0 }; premiada = true; P.cambio(); }
    if (!PS.base) document.body.dataset.soltar = sobre() ? "listo" : "lejos"; $("p-todo").hidden = !(P.enMesa() && !momento && P.orbitado() && !P.viaje());
  },
  /** la tira de prueba: recorre las vistas */ get nombre() { return VISTAS.find((x) => x[0] === PS.vista)?.[1] ?? (PS.vista === "puesta" ? "Platillo" : "De cerca"); },
  otra(va) { if (momento) return; const L = P.enMesa() ? VISTAS : VISTAS.filter((x) => AFUERA.includes(x[0])), i = L.findIndex((x) => x[0] === PS.vista); va(L[(i + 1) % L.length][0]); if (PS.vista === "llegada") PS.traeCaras?.().then(() => P.cambio()); },
};
/** se acabó el momento (o lo saltaron): antes de leer, los ojos bajan a la altura de la aguja */
function termina(ms = 0) { const a = momento?.a; momento = null; if (a && PS.vista === "movil") { PS.frente = 1; PS.ve("altura", ms); } }
/** al llegar, girar es voltear la cabeza: los ojos no se mueven de su lugar. El cuarto es una foto de 360° tomada justo desde ahí; con el giro de antes, que daba la vuelta a la mesa, los ojos se iban hasta
 *  medio metro a un lado y lo que está parado (el alumno, las patas) se veía inclinado. El mundo sigue al dedo, y también se puede mirar hacia arriba, al móvil */
let gira = null; function cabeza(si) {
  const k = P?.controles(), c = P?.camara; if (!k || si === !!gira || si && (!AFUERA.includes(PS.vista) || P.viaje())) return; const d = k.target.clone().sub(c.position), l = d.length() || 1;
  if (si) { gira = { l, a: ["rotateSpeed", "minDistance", "enableZoom", "maxPolarAngle", "minPolarAngle", "dampingFactor"].map((n) => [n, k[n]]) }; Object.assign(k, { rotateSpeed: -c.fov / 360 * innerHeight / (c.userData.franja?.[0] || innerHeight), minDistance: .01, enableZoom: false, maxPolarAngle: 1.95, minPolarAngle: 1.05, dampingFactor: .12 }); k.target.copy(c.position).addScaledVector(d, .04 / l); }
  else { for (const [n, v] of gira.a) k[n] = v; k.target.copy(c.position).addScaledVector(d, gira.l / l); gira = null; }
}
/** de un ángulo a otro no se brinca: cambia mientras los ojos viajan */
function enfoca() { const m = (ANGULO[PS.vista] ?? TUS_OJOS)[alto() ? 0 : 1], c = P.camara; if (!angulo || angulo === m) { angulo = m; PS.lente(c, ...(c.userData.franja ?? [])); c.updateProjectionMatrix(); return; } const a = angulo, t = performance.now(); cancelAnimationFrame(abre); abre = requestAnimationFrame(function f(x) { const k = Math.min(1, Math.max(0, (x - t) / PS.dura)); angulo = a + (m - a) * suave(k); PS.lente(c, ...(c.userData.franja ?? [])); c.updateProjectionMatrix(); P.cambio(); if (k < 1) abre = requestAnimationFrame(f); else angulo = m; }); }
let pintaTira = null; const tira = () => { pintaTira ??= setTimeout(() => { pintaTira = null; document.dispatchEvent(new Event("pesar-vista")); }, 0); };
function calma(m) { if (m === meta && !raf) return; if (m !== meta) { meta = m; de = PS.calma; t0 = performance.now(); } raf ||= requestAnimationFrame(function f(t) { const k = quieto.matches ? 1 : Math.min(1, Math.max(0, (t - t0) / 600)); PS.calma = de + (meta - de) * suave(k); if (k >= 1) PS.calma = meta; P.cambio(); raf = k < 1 ? requestAnimationFrame(f) : 0; }); }
/** ¿lo que trae la mano caería en el platillo? */
const sobre = () => { const M = P?.M(), q = M?.sostiene(), o = q && P.objetos[q.id ?? q]?.position, c = P?.centroPlatillo(); return !!o && Math.hypot(o.x - c.x, o.z - c.z) < .056 && o.y > c.y - .004; };      // con la misma vara que la pieza: más a la orilla se cae a la mesa
addEventListener("pointerdown", (e) => { dedos.add(e.pointerId); if (momento?.fase) { e.stopPropagation(); e.preventDefault(); termina(350); } }, true);
const alza = (e) => {
  dedos.delete(e.pointerId); if (!dedos.size) alzado = performance.now(); if (!P) return;
  if (!dedos.size && (P.M()?.sostiene() || PS.base || P.gesto()?.base)) { clearTimeout(avisa); avisa = setTimeout(() => P.cambio(), 1870); }      // si algo se quedó en la mano, a los 2 s la frase lo dice
  // se levanta el dedo con la muestra encima del platillo: sigue en la mano (falta «Soltar») y los ojos se acercan a ver cómo baja
  if (e.type === "pointerup" && P.enMesa() && P.E.muestra === "ninguna" && PS.vista === "completa" && sobre()) PS.ve("puesta");
  if (pendiente) { const n = pendiente; pendiente = null; setTimeout(() => { if (!dedos.size && PS.vista !== "puesta") PS.ve(n); }, 0); }
};
addEventListener("pointerup", alza, true); addEventListener("pointercancel", alza, true);
$("p-todo").addEventListener("click", () => PS.ve(PS.vista));
// la práctica se abre sola: lo que se ve mientras llega es la misma mesa
if (!/[?&]espera\b/.test(location.search)) document.addEventListener("DOMContentLoaded", () => $("empezar").click());
