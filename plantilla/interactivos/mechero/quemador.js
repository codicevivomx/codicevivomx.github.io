// El mechero de Bunsen como en la vida real (carril C, 9 dic). Lo usan el termómetro y la página del mechero.
// Reglas y nombres de plantilla/datos-instrumentos/mechero.json: llave (0–90°), collarín (0–90°), cerillo, gas suelto,
// tipo de flama (apagada · luminosa · azul · calada · sopla), tubo caliente. Nodos de mechero.glb: mechero_llave_palanca,
// mechero_collarin, mechero_canon, mechero_esprea, mechero_flama_{azul,cono,amarilla}, mechero_caja_cerillos, mechero_cerillo.
//
// Se usa con la mano, sin botones: la palanca roja de la llave se gira arrastrándola en arco (o con un toque, un cuarto
// de vuelta); el collarín se gira arrastrándolo de lado (o con un toque); la caja de cerillos se toca para raspar uno y
// el cerillo encendido se arrastra a la boca del tubo (o se toca el tubo). Los botones equivalentes (encenderCerillo,
// acercarCerillo, gas, aire, mechero) son para «Controles alternativos».
//
// Errores con consecuencia (las banderas duran 1.5 s para que la página los cuente una vez): llamarada (llega el cerillo y el
// gas que se juntó prende de golpe, según Ollin), cerillo_consumido (se apaga en los dedos),
// flama_calada (demasiado aire con poco gas: arde dentro del tubo), flama_sopla (demasiado aire con mucho gas: se
// despega y se apaga, el gas sigue), quemadura (tocar el tubo caliente).
// huele_a_gas (23 dic) no dura 1.5 s: CUALQUIER gas sin flama lo prende, con la llave poco o muy abierta, y bloquea el cerillo
// hasta que la llave está cerrada y Ollin dice que el gas se dispersó. La apertura solo cambia cuánto se junta y la llamarada.
import * as THREE from "three";
import { vibrar } from "../kit/sonido.js";
import { crearSonido, deOllin } from "../kit/caquiztli.js";
import { crearMundo } from "../kit/ollin/nucleo.js";
import { termico } from "../kit/ollin/termico.js";
import calibracion from "../kit/ollin/datos/calibracion.json" with { type: "json" };
import { crearFlama } from "./flama.js";
import { brilloCalor } from "./fisica.js";
// 17 dic · Caquiztli (docs/sonido.md §0): el mechero dice qué pasó y el motor elige el sonido (kit/sonidos/eventos.js).
// Aquí, y no en mechero.js, porque el termómetro y la separación también usan este mechero.
const S = crearSonido({ pieza: "mechero" });

// °C · un solo lugar para mechero y separación (Gato, 16 dic: docs/referencias/calor.md, que sube A; con Ollin saldrá de ahí)
// (en valores.js, para que separación los lea sin bajar todo el quemador)
import { CALOR, TIBIO, LLAVE_0, INICIAL, VIDA_CERILLO, GAS } from "./valores.js";
export { CALOR, TIBIO, LLAVE_0, INICIAL };
const AIRE_AZUL = calibracion.termico.flama.lambda_1;   // con menos aire que esto la flama es amarilla (luminosa): el corte de Ollin
const LIE = calibracion.termico.flama.llamarada.limite_inferior, LSE = calibracion.termico.flama.llamarada.limite_superior;
const DISPERSO = 0.1 * LIE;         // ya no hay atmósfera peligrosa: menos del 10 % del límite inferior (OSHA, 29 CFR 1910.146)
const DENSA = 3 * LIE;              // fracción de gas con que la nube y la llamarada se ven más grandes (dibujo)
// la tela de alambre sobre la flama (°C y s: verificar): con la azul entera el centro llega al rojo cereza; con la amarilla, no
const TELA_MAX = 800, TELA_SUBE = 9, TELA_BAJA = 6, TELA_RADIO = 0.034;
const MARCA = 1.5;                  // s que dura una bandera de evento
const RITMO = 30;                   // al adelantar el tiempo, 1 s son 30 s
const FRIO_S = 120;                 // s que el tubo del mechero sigue caliente después de apagar (verificar)
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));

function texturaSuave(color = "255,255,255") {          // mancha redonda suave (vapor, gas, llamarada)
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const g = c.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, `rgba(${color},1)`); r.addColorStop(0.45, `rgba(${color},.45)`); r.addColorStop(1, `rgba(${color},0)`);
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
export { texturaSuave };

// rodear(agarre) (opcional, 16 dic): lo que hay que mover la mano que lleva el cerillo para que no pase por encima de la flama
// (null si no hace falta). El mechero lo da; el termómetro y la separación no.
// obstaculo() (22 dic): lo que hay ahora encima de la boca, o null: { y, abre?, tela? } en m del mundo. y: su cara de abajo
// (la flama topa ahí y se abre a los lados hasta `abre`); tela: y de la cara de arriba, si es una tela de alambre: se calienta
// y se pone al rojo en el centro según su temperatura (telaC).
// mesa(OL) (23 dic): lo demás que la página calienta con esta flama (el tubo de ensayo del mechero, tubo.js). Se llama antes del primer
// paso, para declararlo en la misma mesa de Ollin; regresa { reponer() }, que se llama cuando la mesa vuelve a su principio.
// viva (24 dic): la flama con volumen y el paso de amarilla a azul sin ningún brinco; hoy solo el mechero, que está en penumbra.
export function crearQuemador({ partes, escena, camara, lienzo, contenedor, aviso = () => {}, cambio = () => {}, activo = () => true, rodear = null, obstaculo = () => null, mesa = null, viva = false }) {
  const Q = { ...INICIAL };
  // paso() le pasa a Ollin la llave, el collarín y si arde. De ahí salen el tipo de flama, cuándo se apaga la que sopla
  // (23 dic), el gas que se junta y se dispersa, y los sonidos continuos (19 dic, recetas de docs/sonido.md §0).
  // El gas que sale y el gas suelto son un mismo sonido (gas · sisear; dos continuos con el mismo archivo se pisan): suena
  // el mayor. La flama y su rugido, la potencia útil. Si paso() deja de correr, callan.
  const OL = crearMundo({ modulos: [termico], calibracion, semilla: 1 });
  OL.flama("mechero", { gas: "lp", llave_grados: 0, collarin_grados: 0, encendida: false });
  const MESA = mesa?.(OL) || null;
  const OL0 = OL.guardar();                             // recién armado, sin gas: a esto vuelve reiniciar()
  let tOllin = 0, soplo = false, pasado = "", fr = 0;   // fr: fracción de gas suelto junto a la boca (Ollin)
  OL.cuando("se_apaga", "mechero", (ev) => { if (ev.dato === 4) soplo = true; });   // 4: soplaba
  const vivo = () => performance.now() - tOllin < 300, VER = { ver: (id) => (vivo() ? OL.ver(id) : null) };
  const gasSale = deOllin(VER, "mechero", "gas_sale"), gasSuelto = deOllin(VER, "mechero", "gas_suelto_g");
  S.seguir("gas.sale", () => Math.max(gasSale(), Math.min(1, gasSuelto() / 0.09)));
  S.seguir("flama.arde", deOllin(VER, "mechero", "potencia_W"), { curva: [0, 0, 250, 1] });
  const marcas = {};                                    // bandera → segundos que le quedan
  const P = partes;
  let vidaCerillo = 0, tFlama = 0, tFrio = 1e9, tEncendido = -1, anim = null, caida = null, animLlave = null, animAire = null;
  const flamaAzul = [P.mechero_flama_azul, P.mechero_flama_cono], flamaAmarilla = P.mechero_flama_amarilla;
  const yAzul = P.mechero_flama_azul.position.y, yCono = P.mechero_flama_cono.position.y, yAmarilla = flamaAmarilla.position.y;

  // ---- piezas que pone la página: flama del cerillo, flama calada, brillo del tubo, nube de gas, llamarada
  const cerillo = P.mechero_cerillo, caja = P.mechero_caja_cerillos;
  // la grieta de la manguera (nodo del modelo desde el 15 dic) solo la muestra el mechero en su reto: en las demás páginas no se ve
  const grietaM = P.mechero_manguera_grieta || escena.getObjectByName("mechero_manguera_grieta"); if (grietaM) grietaM.visible = false;
  const reposo = { p: cerillo.position.clone(), q: cerillo.quaternion.clone(), padre: cerillo.parent };
  // 18:25: las flamas son de shader (flama.js); las del .glb (polígonos) quedan ocultas. Una para el mechero, una chica
  // para el cerillo y otra para la flama calada (adentro del tubo, junto a la boquilla)
  const FL = crearFlama({ base: 0.0052, viva }), FLc = crearFlama({ base: 0.0012, viva }), FLk = crearFlama({ base: 0.002, viva });
  escena.add(FL.malla, FLc.malla, FLk.malla);
  const flamaCerillo = FLc.malla, calada = FLk.malla;
  for (const f of [...flamaAzul, flamaAmarilla]) f.visible = false;
  const brilloMat = new THREE.MeshBasicMaterial({ color: "#ff4a1c", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const brillo = new THREE.Mesh(new THREE.CylinderGeometry(0.0061, 0.0061, 0.05, 20, 1, true), brilloMat);
  brillo.visible = false; brillo.raycast = () => {}; escena.add(brillo);
  // la tela al rojo: una mancha por cada cara, con el color de su temperatura (escala de fisica.js)
  const matRojo = new THREE.MeshBasicMaterial({ map: texturaSuave(), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const rojoTela = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.CircleGeometry(TELA_RADIO, 32).rotateX(-Math.PI / 2), matRojo); m.name = "tela_al_rojo"; m.visible = false; m.raycast = () => {}; escena.add(m); return m; });
  let telaC = 20, mezcla = 1, tDibujo = 0;
  const texGas = texturaSuave("120,142,176"), texFuego = texturaSuave("255,170,60");
  const nube = [];
  for (let i = 0; i < 7; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texGas, transparent: true, opacity: 0, depthWrite: false }));
    s.userData.f = i / 7; s.visible = false; escena.add(s); nube.push(s);
  }
  const bola = new THREE.Sprite(new THREE.SpriteMaterial({ map: texFuego, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  bola.visible = false; escena.add(bola);
  let llamaradaT = -1, llamaradaTam = 0.05;
  const destello = document.createElement("div");
  Object.assign(destello.style, { position: "absolute", inset: "0", pointerEvents: "none", background: "radial-gradient(circle at 50% 60%, rgba(255,190,90,.75), rgba(255,120,40,.25) 55%, rgba(255,120,40,0) 80%)", opacity: "0", transition: "opacity .5s ease-out", zIndex: "3" });
  destello.className = "destello-llamarada";
  contenedor?.appendChild(destello);

  const boca = new THREE.Vector3(), vT = new THREE.Vector3();
  function puntoBoca() { const c = P.mechero_flama_azul.parent; c.updateMatrixWorld(true); return boca.set(0, yAzul, 0).applyMatrix4(c.matrixWorld); }   // la boca del tubo (origen de las flamas)
  // 18:25 (Gato: «con poco gas, flama chiquita; la palanca se ve cruzada solo en 0»): la palanca de cuarto de vuelta no deja
  // pasar gas en sus primeros LLAVE_0 grados (ahí todavía se ve cruzada) y al soltarla ahí cae a 0; con poco gas, flama chica
  const gas = () => Math.max(0, Q.llave - LLAVE_0) / (90 - LLAVE_0), aire = () => Q.collarin / 90;
  // el tipo de flama según Ollin (su «amarilla» aquí se llama luminosa); si algo cambió, se lo dice y da un paso para leerlo ya
  function tipo() {
    const ahora = `${Q.llave}|${Q.collarin}|${Q.encendido}`;
    if (ahora !== pasado) { pasado = ahora; OL.flama("mechero", { llave_grados: gas() * 90, collarin_grados: Q.collarin, encendida: Q.encendido, boca_m: MESA ? puntoBoca().toArray() : undefined }); OL.darPasos(1); }
    const t = OL.ver("mechero").tipo_de_flama; return t === "amarilla" ? "luminosa" : t;
  }
  function marcar(n) { Q[n] = true; marcas[n] = MARCA; parar(); cambio(); }
  // «Adelantar el tiempo»: corre todo el mundo (la mesa de Ollin y los relojes de aquí), no solo lo que se espera. Ollin lo detiene si algo
  // pide atención (hierve, se seca, riesgo de que brinque…) y marcar(), si pasa un error
  function adelantar(s) { OL.adelantar(s, RITMO); }
  const adelantando = () => OL.factor > 1;
  function parar() { if (adelantando()) OL.adelantar(0, 1); }
  const alturaFlama = () => 0.12 + 0.88 * gas();
  const calor = () => (Q.tipo_de_flama === "azul" ? 1 : Q.tipo_de_flama === "luminosa" ? 0.35 : Q.tipo_de_flama === "sopla" ? 0.5 : Q.tipo_de_flama === "calada" ? 0.1 : 0);
  // qué tan azul se ve (0 amarilla … 1 azul): cambia parejo con el aire, pero se decide con el mismo límite que tipo() (22 dic:
  // con el collarín a 25° se leía «flama azul» y todavía se veía una punta naranja)
  // viva: una sola curva, sin corte; la última punta amarilla se apaga justo en el límite de Ollin (0.85 en flama.js)
  const mezclaDe = viva ? (a) => 0.85 * THREE.MathUtils.smoothstep(a, 0, AIRE_AZUL) + 0.15 * THREE.MathUtils.smoothstep(a, AIRE_AZUL, 0.6)
    : (a) => (Q.tipo_de_flama === "luminosa" ? 0.45 * THREE.MathUtils.smoothstep(a, 0.05, AIRE_AZUL) : 0.88 + 0.12 * THREE.MathUtils.smoothstep(a, AIRE_AZUL, 0.6));
  const altoLibre = (m) => THREE.MathUtils.lerp(0.150, 0.062, m) * alturaFlama();   // m: la flama sin nada encima

  // ---- el cerillo: en la caja, encendido en la mano, en la boca
  const vMano = new THREE.Vector3();
  function poseMano() {                                 // arriba de la caja, como sostenido con los dedos
    caja.updateMatrixWorld(true);
    return vMano.set(0, 0.06, 0).applyMatrix4(caja.matrixWorld);
  }
  const qMano = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.55));   // la cabeza hacia arriba, inclinado
  const qBoca = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.4, 0.25));
  const cabeza = new THREE.Vector3(0.0225, 0, 0);       // la cabeza, en el sistema del cerillo (a lo largo de +X)
  function ponerCerillo(p, q) {
    if (cerillo.parent !== escena) escena.attach(cerillo);
    cerillo.quaternion.copy(q);
    cerillo.updateMatrixWorld(true);
    const h = cabeza.clone().applyQuaternion(q);
    cerillo.position.copy(p).sub(h);                    // p es donde queda la cabeza
  }
  function cabezaMundo(v = new THREE.Vector3()) { cerillo.updateMatrixWorld(true); return v.copy(cabeza).applyMatrix4(cerillo.matrixWorld); }
  function guardarCerillo() {
    caida = null; reposo.padre.attach(cerillo);
    cerillo.position.copy(reposo.p); cerillo.quaternion.copy(reposo.q);
    Q.cerillo = "guardado"; vidaCerillo = 0; flamaCerillo.visible = false;
  }
  // enMano (ronda 2 de manos, mechero): el alumno ya lo sacó y lo raspó con el dedo en la lija; prende donde está
  function encenderCerillo({ enMano = false } = {}) {
    if (Q.huele_a_gas) { aviso(gas() > 0 ? GAS.huele : GAS.ventila); vibrar(30); return false; }
    if (Q.cerillo !== "guardado") return false;
    if (Q.encendido) { aviso("El mechero ya está encendido."); return false; }
    if (caida) guardarCerillo();
    // raspar: el cerillo sale de la caja, se pasa por la lija del costado y prende
    S.suena("cerillo.prende"); vibrar(12);
    escena.attach(cerillo);
    if (enMano) { anim = null; Q.cerillo = "encendido_lejos"; vidaCerillo = VIDA_CERILLO; cambio(); return true; }
    // sin el dedo («Controles alternativos»): sale del cajón, pasa por la lija del costado que se ve y prende
    caja.updateMatrixWorld(true); camara.updateMatrixWorld();
    const lado = Math.sign(caja.worldToLocal(camara.position.clone()).z) || 1;
    anim = { t0: performance.now(), dur: 650, de: cabezaMundo(), q0: cerillo.quaternion.clone(), lija: caja.localToWorld(new THREE.Vector3(-0.012, 0.0075, lado * 0.0195)) };
    Q.cerillo = "encendido_lejos"; vidaCerillo = VIDA_CERILLO;
    cambio();
    return true;
  }
  function acercarCerillo() {
    if (Q.cerillo === "guardado") return false;
    anim = null;
    ponerCerillo(puntoBoca().clone().add(vT.set(0.007, 0.003, 0.002)), qBoca);
    Q.cerillo = "encendido_en_la_boca";
    cambio();
    return true;
  }

  // ---- la llave y el collarín (con un toque se animan; con arrastre siguen al dedo)
  function ponerLlave(v, sonido = true, vibra = true) {
    const a = Q.llave; v = limitar(v, 0, 90);
    if (Math.abs(v - a) < 1e-3) return;
    Q.llave = v;
    if (sonido) S.mueve("llave.gira", v - a, 120);
    if ((v === 0 || v === 90) && a !== v) { S.suena("llave.tope", { fuerza: 0.5 }); if (vibra) vibrar(10); }
    cambio();
  }
  // el collarín se gira siempre, también con la flama prendida (es el paso normal); solo el cañón quema (13 dic)
  function ponerAire(v, sonido = true, vibra = true) {
    const a = Q.collarin; v = limitar(v, 0, 90);
    if (Math.abs(v - a) < 1e-3) return;
    Q.collarin = v;
    if (sonido) S.mueve("collarin.gira", v - a, 120);
    if ((v === 0 || v === 90) && a !== v) { S.suena("collarin.tope", { fuerza: 0.4 }); if (vibra) vibrar(8); }
    cambio();
  }
  function quemarse() {
    if (Q.quemadura) return;
    marcar("quemadura"); vibrar(40);
    aviso("¡Quema! El tubo del mechero sigue caliente. No lo toques hasta que se enfríe; el collarín sí se puede girar.");
    destello.style.transition = "none"; destello.style.opacity = "0.35"; requestAnimationFrame(() => { destello.style.transition = "opacity .5s ease-out"; destello.style.opacity = "0"; });
  }
  const gasA = (v) => { animLlave = { meta: v === undefined ? (Q.llave > 45 ? 0 : 90) : v }; cambio(); };
  const aireA = (v) => { animAire = { meta: v === undefined ? (Q.collarin > 30 ? 0 : 60) : v }; cambio(); };

  // ---- gestos (la página decide qué control quedó bajo el dedo)
  const rc = new THREE.Raycaster(), ndc = new THREE.Vector2(), plano = new THREE.Plane(), golpe = new THREE.Vector3();
  function rayo(ev) { const r = lienzo.getBoundingClientRect(); ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1); rc.setFromCamera(ndc, camara); }
  let g = null;
  function anguloLlave(ev) {
    const piv = P.mechero_llave_palanca.getWorldPosition(new THREE.Vector3());
    rayo(ev); plano.set(new THREE.Vector3(0, 1, 0), -piv.y);
    if (!rc.ray.intersectPlane(plano, golpe)) return null;
    return THREE.MathUtils.radToDeg(Math.atan2(golpe.z - piv.z, golpe.x - piv.x));
  }
  function empezar(control, ev) {
    if (!activo()) return false;
    if (control === "gas") { g = { control, a0: anguloLlave(ev), v0: Q.llave, x0: ev.clientX }; animLlave = null; return true; }
    if (control === "aire") { g ={ control, x0: ev.clientX, v0: Q.collarin }; animAire = null; return true; }
    if (control === "cerillo" && Q.cerillo !== "guardado") { g = { control, x0: ev.clientX, y0: ev.clientY, movio: false }; anim = null; return true; }
    return false;
  }
  function mover(ev) {
    if (!g) return;
    if (g.control === "gas") {
      const a = anguloLlave(ev);
      if (a === null || g.a0 === null) { ponerLlave(g.v0 + (ev.clientX - g.x0) * 0.7); return; }
      let d = a - g.a0; d = ((d + 540) % 360) - 180;
      ponerLlave(g.v0 + d);
    } else if (g.control === "aire") ponerAire(g.v0 + (ev.clientX - g.x0) * 0.6);
    else if (g.control === "cerillo") {
      // el cerillo sigue al dedo en un plano de frente a la cámara, a la profundidad de la boca del tubo
      const b = puntoBoca().clone();
      rayo(ev); camara.getWorldDirection(vT); plano.setFromNormalAndCoplanarPoint(vT, b);
      if (rc.ray.intersectPlane(plano, golpe)) {
        // la mano toma el cerillo por la cola (1 cm más allá): si el dedo lo lleva por encima de la flama, mano y cerillo la rodean
        const d = rodear?.(golpe.clone().sub(cabeza.clone().multiplyScalar(1.45).applyQuaternion(qMano)));
        if (d) golpe.add(d);
        ponerCerillo(golpe, qMano); Q.cerillo = "encendido_lejos"; g.movio = true; cambio();
      }
    }
  }
  function soltar() {
    if (!g) return;
    const c = g; g = null;
    if (c.control === "cerillo" && c.movio) {
      if (cabezaMundo(vT).distanceTo(puntoBoca()) < 0.03) acercarCerillo();
      else soltarCerillo();
    }
  }
  // 15 dic (manos holograma): soltar el cerillo encendido lejos de la boca lo tira; cae a la mesa y se apaga
  function soltarCerillo() {
    caja.updateMatrixWorld(true);
    caida = { t0: performance.now(), de: cabezaMundo().clone(), q0: cerillo.quaternion.clone(), y: caja.getWorldPosition(new THREE.Vector3()).y + 0.002 };
    Q.cerillo = "guardado"; vidaCerillo = 0; flamaCerillo.visible = false; vibrar(15); S.suena("cerillo.cae", { fuerza: 0.6 });
    aviso("Se te cayó el cerillo y se apagó. Raspa otro y llévalo sin soltarlo hasta la boca del tubo.", 3500);
    cambio();
  }
  // un toque (sin arrastre) sobre una pieza del mechero
  function tocarPieza(control) {
    if (!activo()) return false;
    if (control === "cerillo") { if (Q.cerillo === "guardado") return encenderCerillo(); return false; }
    if (control === "gas") { gasA(); return true; }
    if (control === "aire") { aireA(); return true; }
    if (control === "mechero") {
      if (Q.cerillo === "encendido_lejos") return acercarCerillo();
      if (Q.tubo_caliente) { quemarse(); return true; }
      return false;
    }
    return false;
  }

  // el gas que se juntó prende de golpe: la bola es más grande cuanto más gas había
  function flamazo() {
    llamaradaT = 0; llamaradaTam = 0.05 + 0.12 * Math.min(1, fr / DENSA);
    marcar("llamarada"); vibrar(60);
    S.suena("flama.llamarada");
    destello.style.transition = "none"; destello.style.opacity = "1"; requestAnimationFrame(() => { destello.style.transition = "opacity .6s ease-out"; destello.style.opacity = "0"; });
    aviso("¡Llamarada! Se juntó gas antes de acercar el cerillo. Cierra la llave y espera a que se ventile; luego, primero el cerillo encendido en la boca y después el gas.");
  }
  // ---- cada cuadro
  let dtMundo = 0;                                      // s que pasaron en la mesa en este cuadro (más que los reales si se adelanta el tiempo)
  function paso(dt) {                                   // dt en s; devuelve si hay que dibujar
    let mueve = false; const dM = dtMundo = dt * OL.factor;
    for (const n of Object.keys(marcas)) { marcas[n] -= dt; if (marcas[n] <= 0) { delete marcas[n]; if (n !== "huele_a_gas") Q[n] = false; mueve = true; } }
    if (animLlave) { const d = animLlave.meta - Q.llave, s = 220 * dt; ponerLlave(Math.abs(d) <= s ? animLlave.meta : Q.llave + Math.sign(d) * s); if (Q.llave === animLlave.meta) animLlave = null; mueve = true; }
    if (animAire) { const d = animAire.meta - Q.collarin, s = 160 * dt; ponerAire(Math.abs(d) <= s ? animAire.meta : Q.collarin + Math.sign(d) * s); if (Q.collarin === animAire.meta) animAire = null; mueve = true; }
    const gs = gas();
    // el gas: si sale y no arde, Ollin lo junta (más mientras más abierta la llave) y lo dispersa; gas_suelto_s cuenta los segundos
    const v = OL.ver("mechero"), enBoca = Q.cerillo === "encendido_en_la_boca"; fr = v.gas_fraccion;
    if (gs > 0 && !Q.encendido) Q.gas_suelto_s += dM;
    else if (gs === 0) Q.gas_suelto_s = Math.max(0, Q.gas_suelto_s - dM / 2);
    else Q.gas_suelto_s = 0;
    if (gs > 0 && !Q.encendido && !enBoca && !Q.huele_a_gas) { Q.huele_a_gas = true; parar(); aviso(GAS.huele); vibrar(30); mueve = true; }
    if (Q.huele_a_gas && gs === 0 && fr < DISPERSO) { Q.huele_a_gas = false; aviso(GAS.listo); mueve = true; }
    // cerrar la llave no quita el gas que ya salió: si el cerillo llega antes de que se disperse, también prende
    if (gs === 0 && enBoca && v.gas_inflamable && llamaradaT < 0) { flamazo(); guardarCerillo(); mueve = true; }
    // prende: gas saliendo y el cerillo en la boca
    if (gs > 0 && !Q.encendido && enBoca) {
      Q.encendido = true; tEncendido = 0;
      // shortcut: por arriba del límite superior Ollin todavía no da llamarada (pedido 12 a D); ahí sigue la regla de antes (más de 3 s
      // de gas). Cuando D lo cambie, basta el evento «llamarada»
      if (v.gas_inflamable || (fr > LSE && Q.gas_suelto_s > 3)) flamazo();
      else {
        S.suena("flama.enciende", { fuerza: 0.4 });
        if (Q.huele_a_gas) aviso("Prendió, pero antes salió gas sin flama, y eso siempre es peligroso. Cierra la llave, espera a que se ventile y empieza por el cerillo.");
      }
      Q.gas_suelto_s = 0;
      mueve = true;
    }
    if (Q.encendido && gs === 0) { Q.encendido = false; tFrio = 0; mueve = true; }
    // el cerillo: se aleja solo un momento después de prender el mechero; si arde hasta el final, quema los dedos
    if (Q.cerillo !== "guardado") {
      vidaCerillo -= dM;
      if (Q.encendido && tEncendido >= 0 && (tEncendido += dt) > 1.2) { guardarCerillo(); tEncendido = -1; mueve = true; }
      else if (vidaCerillo <= 0) { guardarCerillo(); marcar("cerillo_consumido"); vibrar(30); aviso("¡Ay! El cerillo se consumió hasta los dedos. Enciéndelo solo cuando ya vayas a abrir el gas."); mueve = true; }
      else mueve = true;
    }
    // tipo de flama y lo que pasa con cada una
    const antes = Q.tipo_de_flama;
    soplo = false; tipo(); OL.cuadro(dt * 1000); tOllin = performance.now();
    Q.tipo_de_flama = tipo();
    if (Q.tipo_de_flama === "calada" && antes !== "calada") { marcar("flama_calada"); S.suena("flama.cala", { fuerza: 0.5 }); aviso("La flama se metió al tubo (se «caló»): arde abajo, junto a la boquilla, y el tubo se pone al rojo. Cierra el gas y vuelve a encender con menos aire."); }
    // la bandera se pone aquí y no en el cuadro siguiente: «Huele a gas» tapaba este aviso y parecía que se apagó sola
    if (soplo && Q.encendido && Q.tipo_de_flama === "apagada") {
      Q.encendido = false; marcar("flama_sopla"); tFrio = 0; Q.huele_a_gas = true; aviso("Demasiado aire: la flama se despegó de la boca y se apagó, pero el gas sigue saliendo. Cierra la llave y espera a que se ventile.");
    }
    if (antes !== Q.tipo_de_flama) mueve = true;
    // el tubo se calienta: desde 20 s de flama (3 s si está calada) y hasta FRIO_S después de apagar
    if (Q.encendido) { tFlama += dM * (Q.tipo_de_flama === "calada" ? 7 : 1); tFrio = 0; } else { tFrio += dM; if (tFrio > FRIO_S) tFlama = 0; }
    const cal = Q.encendido ? tFlama >= 20 : tFlama >= 20 && tFrio <= FRIO_S;
    if (cal !== Q.tubo_caliente) { Q.tubo_caliente = cal; mueve = true; }
    // la tela se calienta con la flama que la alcanza y se enfría sola
    { const o = obstaculo(), llega = o?.tela !== undefined && Q.encendido ? Math.min(1, 1.25 * altoLibre(mezclaDe(aire())) / Math.max(0.001, o.y - puntoBoca().y)) : 0;
      const meta = 20 + (TELA_MAX - 20) * calor() * llega ** 3;   // llega: el gas de arriba de la punta sigue caliente un 25 % más allá
      telaC += (meta - telaC) * (1 - Math.exp(-dM / (meta > telaC ? TELA_SUBE : TELA_BAJA)));
      if (telaC > 500) mueve = true; }
    if (Q.encendido || Q.huele_a_gas || fr > 1e-4 || llamaradaT >= 0 || anim || caida) mueve = true;
    return mueve;
  }

  // ---- dibujo (cada cuadro que se dibuja)
  function dibujar(tms) {
    const t = Q.tipo_de_flama, a = aire(), h = alturaFlama(), obs = obstaculo(), techo = obs ? obs.y : Infinity, parpadeo = (k) => 1 + k * Math.sin(tms / 53) * Math.sin(tms / 31);
    P.mechero_llave_palanca.rotation.y = -THREE.MathUtils.degToRad(Q.llave);
    P.mechero_collarin.rotation.y = THREE.MathUtils.degToRad(Q.collarin);
    // 18:25: la flama cambia de forma continua con el aire (collarín) y el tamaño con la llave (gas): cerrado, amarilla,
    // alta, ondulante y luminosa; al abrir, cada vez más azul, corta y firme, con el cono interior más marcado; muy
    // abierto con mucho gas se despega de la boca (sopla). Medidas: gotas del .glb (azul 62 mm, cono 27 mm, amarilla 150 mm).
    const meta = mezclaDe(a), nueva = !FL.malla.visible, dtD = Math.min(0.1, Math.max(0, (tms - tDibujo) / 1000)); tDibujo = tms;
    mezcla = nueva ? meta : mezcla + (meta - mezcla) * (1 - Math.exp(-dtD / 0.12));   // el cambio de color, en ~0.3 s
    FL.malla.visible = t === "azul" || t === "luminosa" || t === "sopla";
    if (FL.malla.visible) {
      const m = mezcla, sopla = t === "sopla" ? 1 : 0;
      FL.poner({ base: puntoBoca(), tms, camara, mezcla: m, sopla, techo, abre: obs?.abre,
        alto: altoLibre(m) * (1 - 0.2 * sopla),
        ancho: THREE.MathUtils.lerp(0.0125, 0.0082, m) * (0.75 + 0.25 * h),
        cono: THREE.MathUtils.smoothstep(a, viva ? 0.12 : 0.15, viva ? 0.5 : 0.7) * (1 - 0.3 * sopla), conoAlto: 0.027 * h,
        despegue: sopla ? 0.01 + 0.004 * Math.sin(tms / 40) + 0.002 * Math.sin(tms / 17) : 0 });
    }
    { const k = brilloCalor(telaC, matRojo.color); matRojo.opacity = 0.9 * k;
      rojoTela.forEach((m, i) => { m.visible = k > 0.005 && obs?.tela !== undefined; if (m.visible) m.position.copy(puntoBoca()).setY(i ? obs.tela + 0.0004 : obs.y - 0.0003); }); }
    // flama calada: chica, adentro del tubo junto a la boquilla; el tubo brilla al rojo
    calada.visible = t === "calada";
    if (calada.visible) FLk.poner({ base: P.mechero_esprea.getWorldPosition(vT).add(new THREE.Vector3(0, 0.003, 0)), tms, camara, mezcla: 1, alto: 0.012 * parpadeo(0.1), ancho: 0.003, cono: 0.7, conoAlto: 0.005 });
    const calor = Q.tubo_caliente ? (t === "calada" ? 0.55 : Q.encendido ? 0.12 : 0.12 * Math.max(0, 1 - tFrio / FRIO_S)) : 0;
    brillo.visible = calor > 0.01;
    if (brillo.visible) { P.mechero_canon.getWorldPosition(brillo.position); brillo.position.y += 0.035; brilloMat.opacity = calor; }
    // el cerillo: raspado (animación), encendido en la mano o en la boca
    if (anim) {
      const k = Math.min(1, (tms - anim.t0) / anim.dur), e = k * k * (3 - 2 * k), meta = poseMano();
      // hasta la mitad va a la lija (la flama sale al 55 %, ya raspado); luego sube a la mano
      const p = k < 0.5 ? anim.de.clone().lerp(anim.lija, Math.min(1, k * 2.2)) : anim.lija.clone().lerp(meta, (k - 0.5) * 2); if (k > 0.5) p.y += Math.sin((k - 0.5) * 2 * Math.PI / 2) * 0.02;
      const q = anim.q0.clone().slerp(qMano, e);
      ponerCerillo(p, q);
      if (k >= 1) anim = null;
    } else if (caida) {               // cae (0.35 s), queda en la mesa un momento y vuelve a la caja
      const k = Math.min(1, (tms - caida.t0) / 350), p = caida.de.clone();
      p.y += (caida.y - p.y) * k * k;
      ponerCerillo(p, caida.q0.clone().slerp(qBoca.clone().set(0, 0, 0, 1), k));
      if (tms - caida.t0 > 1400) guardarCerillo();
    } else if (Q.cerillo === "encendido_lejos" && !g && cerillo.parent === escena && cabezaMundo(vT).distanceTo(poseMano()) > 0.2) ponerCerillo(poseMano(), qMano);
    flamaCerillo.visible = Q.cerillo !== "guardado" && (!anim || (tms - anim.t0) > anim.dur * 0.55);
    if (flamaCerillo.visible) { const k = Math.max(0.35, vidaCerillo / VIDA_CERILLO), p = cabezaMundo(); p.y -= 0.002;
      FLc.poner({ base: p, tms, camara, mezcla: 0.12, alto: 0.024 * k, ancho: 0.0042 * (0.7 + 0.3 * k), cono: 0, conoAlto: 0 }); }
    // gas que sale sin arder: nube tenue que crece desde la boca y, al cerrar, se va haciendo chica hasta que se dispersa
    const n = Q.encendido ? 0 : Math.min(1, Math.sqrt(fr / DENSA));
    const b = puntoBoca();
    nube.forEach((s, i) => {
      s.visible = n > 0.02;
      if (!s.visible) return;
      const f = (s.userData.f + tms / 4200) % 1;
      s.position.set(b.x + Math.sin(i * 2.1 + tms / 1800) * 0.012 * f, b.y + 0.004 + 0.06 * f, b.z + Math.cos(i * 1.7) * 0.01 * f);
      const tam = 0.02 + 0.07 * f * (0.5 + n);
      s.scale.set(tam, tam, 1);
      s.material.opacity = 0.5 * n * Math.sin(f * Math.PI);
    });
    // la llamarada: una bola de fuego breve
    if (llamaradaT >= 0) {
      llamaradaT += 16;
      const k = llamaradaT / 700;
      bola.visible = k < 1;
      if (bola.visible) { bola.position.copy(b).add(vT.set(0, 0.02 + 0.03 * k, 0)); const s = llamaradaTam * (0.4 + 1.4 * Math.sqrt(k)); bola.scale.set(s, Math.min(s * 1.2, Math.max(0.004, 2 * (techo - bola.position.y))), 1); bola.material.opacity = 0.95 * (1 - k); }
      else llamaradaT = -1;
    }
  }

  function reiniciar(arr = {}) {
    anim = null; animLlave = null; animAire = null; g = null; llamaradaT = -1; bola.visible = false;
    for (const n of Object.keys(marcas)) delete marcas[n];
    Object.assign(Q, INICIAL, Object.fromEntries(Object.entries(arr).filter(([k]) => k in INICIAL)));
    telaC = 20; tFlama = Q.tubo_caliente ? 25 : 0; tFrio = 1e9; tEncendido = -1; OL.cargar(OL0); MESA?.reponer(); pasado = ""; fr = 0;
    if (Q.encendido && Q.llave === 0) Q.llave = 90;
    guardarCerillo();
    Q.tipo_de_flama = tipo();
    cambio();
  }
  // atajos para «Controles alternativos» y pruebas: encender completo (cerillo, gas, aire → azul) o apagar
  function mechero(v = !Q.encendido) {
    if (!v) { animLlave = null; ponerLlave(0); if (Q.encendido) { Q.encendido = false; Q.tipo_de_flama = "apagada"; tFrio = 0; } cambio(); return; }
    if (Q.encendido) return;
    if (Q.huele_a_gas) { encenderCerillo(); return; }
    Q.gas_suelto_s = 0;
    if (Q.cerillo === "guardado") { encenderCerillo(); anim = null; }
    acercarCerillo(); ponerLlave(90, false); ponerAire(60, false);
    // prende en el acto (sin esperar al siguiente cuadro): el cerillo ya está en la boca y el gas sale
    Q.encendido = true; tEncendido = 0; Q.tipo_de_flama = tipo(); S.suena("flama.enciende", { fuerza: 0.4 }); cambio();
  }

  return {
    Q, paso, dibujar, reiniciar, flama: () => (FL.malla.visible ? FL.malla : null), cayendo: () => !!caida, empezar, mover, soltar, arrastrando: () => !!g, tocarPieza,
    encenderCerillo, acercarCerillo, ponerCerillo, guardarCerillo, gas: gasA, aire: aireA, mechero, puntoBoca, cabezaMundo,
    // girar con el dedo (mandos.js): llevan la llave o el collarín a un ángulo y cortan la animación del toque; el tope lo vibra Maitl
    ponerLlave: (v) => { animLlave = null; ponerLlave(v, true, false); }, ponerAire: (v) => { animAire = null; ponerAire(v, true, false); },
    asentarLlave: () => { if (Q.llave > 0 && Q.llave < LLAVE_0) ponerLlave(0); else if (Q.llave > 87 && Q.llave < 90) ponerLlave(90); },   // al soltar la palanca casi cerrada cae a 0; casi abierta, a su tope
    // (física visible, 17 dic) el cerillo: si arde, cuánto se ha quemado (0…1, de su vida) y dónde está la cabeza
    cerilloEstado: () => ({ prendido: Q.cerillo !== "guardado" && flamaCerillo.visible, quemado: Q.cerillo === "guardado" ? 0 : Math.min(1, Math.max(0, 1 - vidaCerillo / VIDA_CERILLO)), cabeza: cabezaMundo() }),
    // el tiempo de la mesa: s de este cuadro, adelantar y parar, y cuánto falta (s) para que el tubo del mechero se enfríe
    mundo: OL, dtMundo: () => dtMundo, adelantar, adelantando, parar, faltaEnfriar: () => (Q.tubo_caliente && !Q.encendido ? Math.max(0, FRIO_S - tFrio) : 0),
    calor, techo: () => obstaculo()?.y ?? Infinity,
    // cuánta luz da la flama que se está dibujando (luz.js): la de hollín, la azul y su alto (m)
    brillo: () => { const v = FL.malla.visible, h = alturaFlama(), am = 1 - THREE.MathUtils.smoothstep(mezcla, 0, 0.85);
      return calada.visible ? { amarilla: 0, azul: 0.15, alto: 0.01 } : { amarilla: v ? am : 0, azul: v ? (1 - am) * h * (Q.tipo_de_flama === "sopla" ? 0.7 : 1) : 0, alto: v ? altoLibre(mezcla) : 0.02 }; },
    // lo que se ve de la flama, para las pruebas: la malla (m del mundo), su altura libre, cuánto se abre, qué tan azul y la tela
    flamaMedidas: () => { const v = FL.malla.visible; FL.malla.updateMatrixWorld(true); const c = v ? new THREE.Box3().setFromObject(FL.malla) : null;
      return { visible: v, arriba: v ? c.max.y : null, boca: puntoBoca().y, alto: FL.U.uAlto.value, abre: FL.U.uAbre.value, mezcla, techo: obstaculo()?.y ?? null, tela_c: telaC, rojo: rojoTela[1].visible ? matRojo.opacity : 0 }; },
  };
}
