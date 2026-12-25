// Prácticas 2 y 3 del mechero (carril C, 16 dic; diseño en docs/carriles/C.md «Parte 0»):
//   «combustion»: la cápsula de porcelana, tomada con las pinzas para crisol, unos segundos sobre la flama azul (queda
//                  limpia) y sobre la amarilla (se tizna de hollín: combustión incompleta); se enfría y se limpia frotando
//                  un papel. Fuentes: Flinn (hollín = carbono de la combustión incompleta), xaktly (la cápsula blanca en la
//                  zona amarilla junta hollín; en flama caliente se quema).
//   «tubo»:       el tubo de ensayo con agua, tomado con la pinza de madera, inclinado con la boca lejos de las personas y
//                  movido de lado a lado en la flama. Quieto con el fondo en la flama, el agua brinca (bumping).
//                  Fuentes: UW–Madison, Flinn SN030, Manitoba (en ../../modelos/tubo-ensayo/datos.json).
// Cada gesto copia a la persona real (lo que hace cada mano, en el carril). Nada se resuelve con un toque: el toque solo
// dice cómo. La mano holograma sostiene lo que se lleva por su punto de agarre real (los mangos), de lado: nunca por
// encima de la flama; si el dedo pasa por ahí, la mano rodea la columna caliente (la página: `rodear`).
//                  El agua (calentar, hervir, evaporar, enfriar) es de Ollin: tubo.js. Aquí se dibuja y se decide el brinco.
// Gestos reconocidos por el kit (kit/gestos.js → crearFrotar): frotar el papel y el vaivén del tubo.
import * as THREE from "three";
import { crearFrotar } from "../kit/gestos.js";
import { texturaGotas } from "./fisica.js";
import { CALOR, TIBIO } from "./quemador.js";
import { AGUA_ML } from "./tubo.js";
import { tomaDe } from "./pinzas.js";
import { crearSonido } from "../kit/caquiztli.js";
const S = crearSonido({ pieza: "mechero" });

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
const TOCAR_C = CALOR.quema;           // °C: desde aquí quema al tocarlo; desde CALOR.aviso se avisa (igual que la mano y que la separación)
const T_HOLLIN = 6;                    // s de flama amarilla para que la cápsula quede negra (ilustrativo; xaktly: ≈ 1 min, verificar)
const TAU_CAPSULA = 40;                // s: así se enfría la cápsula en el azulejo (verificar; con datos de porcelana saldrá de Ollin)
const QUIETO_S = 2.5;                  // s con el fondo quieto en la flama y el agua cerca de hervir: brinca (ilustrativo, verificar)
// dónde está cada cosa en la mesa (m; el mechero en el origen, el alumno hacia +z)
// (16 dic, primera captura: el azulejo y las pinzas caían sobre la caja de cerillos y la gradilla tapaba la base y la manguera:
// la manguera va a la derecha y atrás, así que la gradilla va a la izquierda, de canto, con el tubo del lado del alumno)
const LUGAR = { azulejo: V3(0.17, 0, 0.02), pinzas: V3(0.15, 0, 0.17), papel: V3(-0.09, 0, 0.12), gradilla: V3(-0.13, 0, 0.0), pinza: V3(-0.03, 0, 0.17) };
// hacia dónde quedan los mangos (pinzas y pinza de madera): a la derecha del alumno y un poco hacia él, lejos de la flama
// (16 dic: hacia la cámara se veían cortos y la mano tapaba la cápsula y el tubo)
const MANGO = V3(0.9, 0, 0.42).normalize();
const TOMA = tomaDe(MANGO);
const ABRIR = 0.14;                    // rad que se abren las pinzas al acercarlas a la cápsula (puntas ≈ 3 cm: verificar)

// el estado de las prácticas (también en la página desde el principio: una variable que falta, condicion.js la lee como
// su propio nombre —verdadera— y el error se contaba solo al elegir la práctica; 16 dic)
export function estado0() {
  return { pinzas: "mesa", capsula: "azulejo", capsula_c: 20, pinzas_c: 20, tubo_vaho: 0, capsula_hollin: 0, capsula_azul_s: 0, capsula_en_flama: false, papel: "mesa", respuesta_hollin: "ninguna",
    pinza: "mesa", tubo: "gradilla", tubo_inclinacion: 0, tubo_c: 20, tubo_vidrio_c: 20, tubo_hierve: false, tubo_hirvio_c: 0, tubo_en_flama: false, tubo_ml: AGUA_ML, boca_a_la_camara: false,
    soltar_en_flama: false, limpiar_caliente: false, capsula_caliente_mano: false, tubo_brinco: false, boca_hacia_alguien: false };
}

export function crearPracticas(ctx) {
  const { escena, camara, cargador, MQ, TUBO, aviso, cambio, peligro, foco, rodear, aPantalla, rayo, rc, materialNPR, contorno, vibrar, MANO, MANO_IZQ, calorEn, TEMBLOR, VAPOR, brilloCalor } = ctx;
  const P = { id: null, tocables: [], realces: {}, listo: {}, Q: estado0() };
  const raices = {}, partes = {};
  let rapidez = 0; const fondoAntes = V3();
  let g = null, tPeligroAviso = 0, tBoca = 0, sobre = 0, frotar = crearFrotar({ minimo: 12, alPasar: alPasar }), tAvisoInclina = 0;
  const pulsos = {};
  // lo que pasa en el agua lo dice Ollin: la primera vez que hierve se explica a cuántos grados y por qué
  let explicado = false, tFlama = 0;     // tFlama: s que el agua lleva en la flama sin hervir
  MQ.mundo.cuando("hierve", "tubo", () => { P.Q.tubo_hirvio_c = TUBO.ver().temperatura_liquido_C; MANO.destello(); if (!explicado) { explicado = true; aviso(TUBO.explica(), 9000); } cambio(); });
  MQ.mundo.cuando("se_seca", "tubo", () => { avisoPeligro(TEXTO.tubo_seco, bocaTubo()); cambio(); });
  // anclas de la flecha del Guíame: mallas invisibles en lo que la mano agarra (la flecha del kit mide su caja)
  const ancla = {};
  function anclaEn(padre, p, lado) { const m = new THREE.Mesh(new THREE.BoxGeometry(lado, lado * 0.3, lado), new THREE.MeshBasicMaterial({ visible: false })); m.position.copy(p); m.raycast = () => {}; m.name = "pr_ancla"; padre.add(m); return m; }
  // abrir las pinzas θ rad (el modelo: brazo A −θ/2, brazo B +θ/2 sobre el remache)
  function abrirPinzas(t) { if (partes.pinzas_brazo_a) { partes.pinzas_brazo_a.rotation.y = -t / 2; partes.pinzas_brazo_b.rotation.y = t / 2; } }
  let enDemo = false, deshacer = null, aroAcero = null;    // deshacer: regresa lo que la demo movió (también si se corta)
  function cortarDemo() { if (!enDemo) return; enDemo = false; const f = deshacer; deshacer = null; f?.(); colocar(); cambio(); }
  function pulso(k) { P.Q[k] = true; MQ.parar(); clearTimeout(pulsos[k]); pulsos[k] = setTimeout(() => { P.Q[k] = false; cambio(); }, 1500); cambio(); }

  // ---------------------------------------------------------------- objetos
  const azulejo = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.006, 0.1), materialNPR({ name: "azulejo", userData: { cv_tipo: "toon", cv_hex: "F1F0EA" } }));
  azulejo.position.copy(LUGAR.azulejo).setY(0.003); azulejo.name = "pr_azulejo";
  // la toalla de papel interdoblada, doblada en cuatro (medidas: verificar)
  const papel = new THREE.Group(); papel.name = "pr_papel";
  const hoja = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.004, 0.05), materialNPR({ name: "papel", userData: { cv_tipo: "toon", cv_hex: "F7F5EE" } }));
  hoja.position.y = 0.002; hoja.userData.nombre = "pr_papel";
  const mancha = new THREE.Mesh(new THREE.PlaneGeometry(0.04, 0.032), new THREE.MeshBasicMaterial({ color: "#2a2622", transparent: true, opacity: 0, depthWrite: false }));
  mancha.rotation.x = -Math.PI / 2; mancha.position.y = 0.0042; mancha.raycast = () => {};
  papel.add(hoja, mancha);
  // el hollín: una capa sobre el fondo de la cápsula (su mismo perfil, 0.3 mm afuera), negra según cuánto se juntó
  let hollin = null;
  const salpica = crearGotas(36), burbujas = crearBurbujas(14);
  // física visible (17 dic): todo sale de capsula_c, pinzas_c, tubo_c y tubo_vaho
  let brasa = null, puntas = null;
  const aditivo = () => new THREE.MeshBasicMaterial({ color: "#000000", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const pegadas = crearBurbujas(16); pegadas.material.size = 1.5; pegadas.material.opacity = 0.75;   // burbujitas de aire en la pared y el fondo
  const PEG = Array.from({ length: 16 }, (_, i) => ({ a: i * 2.4 + Math.random(), y: 0.002 + Math.random() * 0.03, r: i % 4 ? 0.0064 : Math.random() * 0.004 }));
  const vaho = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.085, 20, 1, true), new THREE.MeshBasicMaterial({ map: texturaGotas(), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
  vaho.material.map = texturaGotas().clone(); vaho.material.map.repeat.set(3, 5); vaho.material.map.needsUpdate = true;
  vaho.raycast = () => {}; vaho.renderOrder = 2; vaho.name = "pr_vaho"; vaho.visible = false;

  const traidos = {};
  async function traer(n) {
    if (traidos[n]) return traidos[n];   // 18 dic: se publican en raices juntos, al llegar todos los de la práctica (el ciclo usaba las pinzas con solo la cápsula cargada: «reading 'userData'»)
    const buf = await (await fetch(`${n}.glb`)).arrayBuffer();
    const sc = await new Promise((ok, mal) => cargador.parse(buf, "", (x) => ok(x.scene), mal));
    sc.traverse((o) => { if (o.name) partes[o.name] = o; });
    sc.traverse((o) => { if (o.isMesh && !o.material.isShaderMaterial) o.material = materialNPR(o.material); });
    return (traidos[n] = sc);
  }
  function nombrar(raiz, control) {
    raiz.traverse((o) => { if (o.isMesh) { o.userData.nombre = "pr_" + control; P.tocables.push(o); } });
  }
  function realzar(control, raiz, grosor, vidrio = false) {   // vidrio: el tubo es de vidrio y también lleva realce (la flecha lo busca)
    const r = P.realces[control] ||= { mallas: [] };
    const mallas = []; raiz.traverse((o) => { if (o.isMesh && !o.userData.realce && !o.userData.contorno && o.name !== "pr_ancla") mallas.push(o); });   // antes de agregar contornos: si no, se recorren a sí mismos
    for (const o of mallas) {
      const t = o.material?.userData?.tipo;
      if (t === "liquido" || (!vidrio && (t === "vidrio" || o.material?.transparent))) continue;
      if (partes.tubo_agua && (o === partes.tubo_agua || o.parent === partes.tubo_agua)) continue;     // el agua no
      if (grosor) contorno(o, grosor);
      const c = ctx.contornoRealce(o); c.visible = false; c.renderOrder = 2; c.userData.malla = o; c.userData.realce = true; r.mallas.push(c);
    }
  }

  // ---------------------------------------------------------------- elegir práctica
  async function elegir(id) {
    for (const o of [azulejo, papel, salpica, burbujas, pegadas, vaho, ...Object.values(raices), partes.tubo_vidrio, partes.tubo_pinza]) o?.parent?.remove(o);   // el tubo y su pinza cuelgan de la escena, no de su modelo: se quedaban al cambiar de práctica
    for (const k of ["capsula", "tubo"]) TEMBLOR?.fuente(k).apagar();
    P.tocables.length = 0; P.realces = {}; P.id = id; g = null;
    if (!id) { cambio(); return; }
    if (id === "combustion") {
      const [cap, pin] = await Promise.all([traer("capsula"), traer("pinzas")]);
      if (P.id !== id) return;
      raices.capsula = cap; raices.pinzas = pin;
      for (const n of ["capsula_liquido", "capsula_sal"]) if (partes[n]) partes[n].visible = false;
      escena.add(azulejo, papel, cap, pin);
      nombrar(cap, "capsula"); nombrar(pin, "pinzas"); P.tocables.push(hoja);
      if (!P.listo.combustion) {
        realzar("capsula", cap, 0.0009); realzar("pinzas", pin, 0.0008); realzar("papel", papel, 0.0006); contorno(azulejo, 0.0008);
        hollin = hacerHollin(partes.capsula_cuerpo); cap.add(hollin);
        // el fondo al rojo (solo arriba de 525 °C: punto de Draper) sobre la misma envolvente que el hollín
        brasa = new THREE.Mesh(hollin.geometry, aditivo()); brasa.raycast = () => {}; brasa.renderOrder = 2; brasa.visible = false; brasa.name = "pr_brasa"; cap.add(brasa);
        P.listo.combustion = true;
      }
      TEMBLOR?.firme(cap); TEMBLOR?.firme(pin);   // el aire caliente no deforma lo que se sostiene (18 dic)
      if (!P.realces.capsula) { realzar("capsula", cap); realzar("pinzas", pin); realzar("papel", papel); }
    } else {
      const t = await traer("tubo-ensayo");
      if (P.id !== id) return;
      raices["tubo-ensayo"] = t;
      escena.add(t, salpica, burbujas, pegadas, vaho);
      t.position.copy(LUGAR.gradilla); t.rotation.y = Math.PI / 2;    // su eje largo hacia el alumno: el hueco del tubo queda adelante
      nombrar(partes.tubo_vidrio, "tubo"); nombrar(partes.tubo_pinza, "pinza"); nombrar(partes.tubo_gradilla, "gradilla");
      if (!P.listo.tubo) {
        realzar("tubo", partes.tubo_vidrio, 0, true); realzar("pinza", partes.tubo_pinza, 0.0008); const gr = []; partes.tubo_gradilla.traverse((o) => o.isMesh && gr.push(o)); for (const o of gr) contorno(o, 0.0009);
        // el tubo y la pinza se mueven en el mundo (la gradilla se queda): se sacan del grupo
        partes.tubo_vidrio.updateMatrixWorld(true); P.tuboCasa = partes.tubo_vidrio.getWorldPosition(V3());
        escena.attach(partes.tubo_vidrio); escena.attach(partes.tubo_pinza);
        partes.tubo_vidrio.updateMatrixWorld(true); partes.tubo_pinza.updateMatrixWorld(true);
        // la mitad de abajo del tubo (de ahí lo lleva el dedo para inclinarlo; solo el fondo caía en la orilla de la pantalla)
        ancla.fondo = anclaEn(partes.tubo_vidrio, partes.tubo_vidrio.worldToLocal(P.tuboCasa.clone().add(V3(0, 0.035, 0))), 0.016); ancla.fondo.scale.set(1, 0.07 / 0.0048, 1);
        ancla.mango = anclaEn(partes.tubo_pinza, V3(0.165, 0.002, 0), 0.02);
        // 18 dic (PC): entre las dos tablitas de la pinza hay un hueco y el clic del ratón caía ahí: una zona invisible lo tapa
        { const pz = partes.tubo_pinza, inv = new THREE.Matrix4().copy(pz.matrixWorld).invert(), bx = new THREE.Box3(), v = V3();
          pz.traverse((o) => { if (!o.isMesh || o.name === "pr_ancla" || o.userData.realce || o.userData.contorno) return; o.updateMatrixWorld(true); const a = o.geometry.attributes.position;
            for (let i = 0; i < a.count; i += 3) bx.expandByPoint(v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld).applyMatrix4(inv)); });
          const t = bx.getSize(V3()), z = new THREE.Mesh(new THREE.BoxGeometry(t.x, Math.max(0.003, t.y * 0.5), t.z), new THREE.MeshBasicMaterial({ visible: false }));
          z.name = "pr_ancla"; z.userData.nombre = "pr_pinza"; bx.getCenter(z.position); pz.add(z); P.tocables.push(z); }
        P.listo.tubo = true;
      } else { realzar("tubo", partes.tubo_vidrio, 0, true); realzar("pinza", partes.tubo_pinza); }
      escena.add(partes.tubo_vidrio, partes.tubo_pinza);
      TEMBLOR?.firme(partes.tubo_vidrio); TEMBLOR?.firme(partes.tubo_pinza);   // Gato: «el tubo se ve doblado»
    }
    reiniciar(); cambio();
  }
  function reiniciar(arr = {}) {
    Object.assign(P.Q, estado0(), arr); g = null; sobre = 0; tBoca = 0; explicado = false; tFlama = 0; salpica.vivo = 0; salpica.visible = false;
    colocar();
  }

  // ---------------------------------------------------------------- dónde va cada cosa según el estado
  const vT = V3(), qT = new THREE.Quaternion(), mT = new THREE.Matrix4();
  const capPos = V3(), tuboFondo = V3(), tuboEje = V3(0, 1, 0), papelPos = V3().copy(LUGAR.papel);
  let pinzasPunta = 0.12, pinzasMango = -0.11, aroMedio = null, arosLoc = [];
  const tomaMano = V3();     // dónde queda la mano, desde el pie de la cápsula, con las pinzas en el borde
  function medirPinzas() {
    const pin = raices.pinzas; if (!pin) return;
    const q = pin.quaternion.clone(), p = pin.position.clone(); pin.position.set(0, 0, 0); pin.quaternion.identity(); pin.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(pin); pinzasPunta = b.max.x - 0.004; pinzasMango = b.min.x + 0.03;
    // el aro del brazo A (17 dic: la flecha apuntaba al hueco entre los brazos; se agarra por los aros): el centro de sus
    // vértices en los 3 cm del extremo del mango
    const c = V3(), v = V3(); let n = 0;
    partes.pinzas_brazo_a.traverse((o) => { if (!o.isMesh) return; const a = o.geometry.attributes.position;
      for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld); if (v.x < b.min.x + 0.03) { c.add(v); n++; } } });
    if (n) c.divideScalar(n); else c.set(b.min.x + 0.015, 0, 0);
    ancla.aros = anclaEn(pin, pin.worldToLocal(c.clone()), 0.024);
    // 18 dic: la mano entra en los dos aros (postura «aros»): su agarre es el punto medio entre ellos
    const cB = V3(); let nB = 0;
    partes.pinzas_brazo_b?.traverse((o) => { if (!o.isMesh) return; const a = o.geometry.attributes.position;
      for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld); if (v.x < b.min.x + 0.03) { cB.add(v); nB++; } } });
    if (nB) cB.divideScalar(nB); else cB.copy(c).setZ(-c.z);
    aroMedio = pin.worldToLocal(c.clone().add(cB).multiplyScalar(0.5)); pinzasMango = aroMedio.x; arosLoc = [[partes.pinzas_brazo_a, partes.pinzas_brazo_a.worldToLocal(c.clone())], [partes.pinzas_brazo_b, partes.pinzas_brazo_b.worldToLocal(cB.clone())]];
    tomaMano.copy(aroMedio).applyQuaternion(TOMA.q).add(TOMA.remache);
    // 18 dic (PC): la flecha apunta al aro y con el ratón el clic caía en su hueco: no agarraba nada (el dedo sí, porque el
    // kit lo desvía a la pieza). Cada aro lleva un disco invisible que tapa su hueco y se agarra como las pinzas.
    [[partes.pinzas_brazo_a, c], [partes.pinzas_brazo_b, cB]].forEach(([brazo, centro]) => {
      if (!brazo) return;
      const r = centro.x - b.min.x + 0.002;     // hasta el extremo del aro
      const z = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.006, 14), new THREE.MeshBasicMaterial({ visible: false }));
      z.name = "pr_ancla"; z.userData.nombre = "pr_pinzas"; brazo.add(z); z.position.copy(brazo.worldToLocal(centro.clone())); P.tocables.push(z);
    });
    aroAcero = pin.worldToLocal(V3(b.min.x + 0.003, c.y, c.z));
    // las puntas al rojo: una funda que brilla en los últimos 1.6 cm de los dos brazos
    if (!puntas) { puntas = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.005, (b.max.z - b.min.z) * 0.5 + 0.006), aditivo()); puntas.raycast = () => {}; puntas.renderOrder = 2; puntas.visible = false; puntas.name = "pr_puntas"; pin.add(puntas); puntas.position.copy(pin.worldToLocal(V3(b.max.x - 0.008, (b.max.y + b.min.y) / 2, (b.max.z + b.min.z) / 2))); }     // el acero del aro, en su extremo (ahí pone el dedo una persona)
    pin.position.copy(p); pin.quaternion.copy(q); pin.updateMatrixWorld(true);
  }
  function capBorde() { return V3(capPos.x + MANGO.x * 0.039, capPos.y + 0.029, capPos.z + MANGO.z * 0.039); }   // el borde del lado del alumno
  function ponerPinzas(punta, horizontal = true) {     // las puntas en `punta`, los mangos hacia MANGO (lejos de la flama)
    const pin = raices.pinzas; if (!pin) return;
    const x = MANGO.clone().negate(), y = V3(0, 1, 0), z = x.clone().cross(y);
    pin.quaternion.setFromRotationMatrix(mT.makeBasis(x, y, z));
    pin.position.copy(punta).addScaledVector(x, -pinzasPunta);
    if (!horizontal) pin.position.y = 0.002;
  }
  // en el borde: una punta por dentro y otra por fuera, con los aros hacia arriba (pinzas.js)
  function tomarPinzas() { const pin = raices.pinzas; if (!pin) return; pin.quaternion.copy(TOMA.q); pin.position.copy(TOMA.remache).add(capPos); abrirPinzas(TOMA.abre); }
  // al llevarlas a la cápsula se van parando: llegan al borde ya en su lugar, sin brincar
  function acercarPinzas(punta) {
    ponerPinzas(punta); const pin = raices.pinzas, k = suaveK(limitar(1 - (Math.hypot(punta.x - capPos.x, punta.z - capPos.z) - 0.055) / 0.09, 0, 1));
    pin.quaternion.slerp(TOMA.q, k); pin.position.lerp(vT.copy(TOMA.remache).add(capPos), k);
  }
  function pinzasMangoMundo() { const pin = raices.pinzas; pin.updateMatrixWorld(true); return pin.localToWorld(aroMedio ? aroMedio.clone() : V3(pinzasMango, 0.006, 0)); }   // donde va la mano: entre los dos aros
  // cómo está lo que la mano toma (manos.js, orientarEje): el eje de la postura sobre la pieza, de dónde llega la muñeca y
  // hacia dónde queda el dorso. Gesto real (lecciones 14):
  //  · pinzas de crisol: como tijeras, el pulgar en un aro y el medio en el otro, la palma hacia abajo y los dedos hacia las
  //    puntas; se abren y cierran separando esos dos dedos
  //  · pinza de madera: no usa postura propia; ver desdePinza
  function postura() {
    const o = raices.pinzas; o.updateMatrixWorld(true);
    const x = V3(1, 0, 0).transformDirection(o.matrixWorld), y = V3(0, 1, 0).transformDirection(o.matrixWorld), z = V3(0, 0, 1).transformDirection(o.matrixWorld);
    return { eje: z, desde: x.negate().addScaledVector(y, 0.3), dorso: y };
  }
  function colocar() {
    const Q = P.Q;
    if (P.id === "combustion" && raices.capsula) {
      if (!raices.pinzas.userData.medidas) { medirPinzas(); raices.pinzas.userData.medidas = true; }
      if (Q.capsula === "azulejo" && !enDemo) capPos.copy(LUGAR.azulejo).setY(0.006);
      else if (Q.capsula === "mesa" && capPos.y > 0.0001 && !g) capPos.y = 0;
      raices.capsula.position.copy(capPos);
      if (Q.pinzas === "en_capsula") tomarPinzas();
      else if (enDemo) { /* la mano las está enseñando (demo) */ }
      else if (!g || g.control !== "pinzas") { const p = LUGAR.pinzas.clone(); ponerPinzas(p.addScaledVector(MANGO, -0.02).setY(0), false); abrirPinzas(0); }
      if (Q.papel === "mesa") papelPos.copy(LUGAR.papel);
      papel.position.copy(papelPos);
      if (hollin) { hollin.material.opacity = 0.93 * Math.pow(Q.capsula_hollin, 0.7); hollin.visible = Q.capsula_hollin > 0.01; }
    }
    if (P.id === "tubo" && raices["tubo-ensayo"]) {
      const tv = partes.tubo_vidrio, pz = partes.tubo_pinza;
      if (Q.tubo === "gradilla" && !(g?.lleva) && !enDemo) { tuboFondo.copy(P.tuboCasa); tuboEje.set(0, 1, 0); }
      tv.position.copy(tuboFondo);
      tv.quaternion.setFromUnitVectors(V3(0, 1, 0), tuboEje);
      partes.tubo_agua.visible = Q.tubo_ml > 0.05; partes.tubo_agua.scale.y = Math.max(0.05, Q.tubo_ml) / AGUA_ML;
      if (Q.pinza === "en_tubo") {
        const y = tuboEje.clone(), x = MANGO.clone().addScaledVector(y, -MANGO.dot(y)).normalize(), z = x.clone().cross(y);
        pz.quaternion.setFromRotationMatrix(mT.makeBasis(x, y, z));
        pz.position.copy(tuboFondo).addScaledVector(tuboEje, 0.12);
      } else if (!g || g.control !== "pinza") { pz.quaternion.setFromRotationMatrix(mT.makeBasis(MANGO.clone(), V3(0, 1, 0), MANGO.clone().cross(V3(0, 1, 0)))); pz.position.copy(LUGAR.pinza).setY(0.0045); }
    }
  }
  function pinzaMangoMundo() { const pz = partes.tubo_pinza; pz.updateMatrixWorld(true); return pz.localToWorld(V3(0.165, 0.002, 0)); }
  // pinza de madera: el extremo del mango entre el pulgar y los dedos, lejos del resorte (si se aprieta, suelta el tubo). El brazo
  // sigue al mango: entra por la derecha y lejos de la flama (25 dic: con el mango atravesado en el puño entraba por el fondo; con «pellizcar» no se veía que lo sostuviera).
  // A ras de la mesa entra un poco por encima de ella
  function desdePinza() { const d = V3(1, 0, 0).transformDirection(partes.tubo_pinza.matrixWorld); d.y += 0.2 * (1 - limitar((pinzaMangoMundo().y - 0.03) / 0.1, 0, 1)); return d; }
  const bocaTubo = () => tuboFondo.clone().addScaledVector(tuboEje, 0.15);

  // ---------------------------------------------------------------- el hollín y las gotas
  function hacerHollin(cuerpo) {
    cuerpo.traverse((o) => { if (o.isMesh && !cuerpo.isMesh) cuerpo = o; });   // gltfpack deja la malla en un hijo sin nombre
    // (3 % más ancha que la porcelana: con menos, las facetas de las dos mallas se cruzaban y salían rayas)
    // el perfil de la cápsula leído de su malla: radio máximo por altura en los 21 mm de abajo (la flama amarilla envuelve
    // el fondo y sube por los lados; así el hollín se ve desde arriba, en la pared de enfrente)
    raices.capsula.updateMatrixWorld(true);      // toda la cadena (el grupo de gltfpack tiene su propia escala)
    const a = cuerpo.geometry.attributes.position, v = V3(), raiz = raices.capsula, inv = new THREE.Matrix4().copy(raiz.matrixWorld).invert(), por = new Map();
    for (let i = 0; i < a.count; i++) {
      v.fromBufferAttribute(a, i).applyMatrix4(cuerpo.matrixWorld).applyMatrix4(inv);
      if (v.y > 0.021) continue;
      const k = Math.round(v.y * 2000), r = Math.hypot(v.x, v.z);
      por.set(k, Math.max(por.get(k) || 0, r));
    }
    // la envolvente de afuera: el radio nunca baja al subir (en algunas alturas solo hay vértices de la pared de adentro y salían rayas)
    let rMax = 0;
    const pts = [...por.entries()].sort((x, y) => x[0] - y[0]).map(([k, r]) => new THREE.Vector2((rMax = Math.max(rMax, r)) * 1.03 + 0.0004, k / 2000 - 0.0003));
    if (pts.length < 2) pts.push(new THREE.Vector2(0.02, 0), new THREE.Vector2(0.035, 0.012));
    pts.unshift(new THREE.Vector2(0, pts[0].y));
    const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 48), new THREE.MeshBasicMaterial({ color: "#1d1a17", transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
    m.raycast = () => {}; m.renderOrder = 1; m.visible = false; m.name = "pr_hollin";
    return m;
  }
  function crearGotas(n) {
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const p = new THREE.Points(geo, new THREE.PointsMaterial({ color: "#a8d8ff", size: 4, sizeAttenuation: false, transparent: true, depthWrite: false }));
    p.visible = false; p.frustumCulled = false; p.vel = new Float32Array(n * 3); p.vivo = 0; p.raycast = () => {};
    return p;
  }
  function crearBurbujas(n) {
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const p = new THREE.Points(geo, new THREE.PointsMaterial({ color: "#ffffff", size: 2.5, sizeAttenuation: false, transparent: true, opacity: 0.8, depthWrite: false }));
    p.visible = false; p.frustumCulled = false; p.fase = new Float32Array(n).map(() => Math.random()); p.raycast = () => {};
    return p;
  }
  function brincar() {   // el agua sale disparada por la boca
    const a = salpica.geometry.attributes.position, b = bocaTubo();
    for (let i = 0; i < a.count; i++) {
      a.setXYZ(i, b.x, b.y, b.z);
      const v = tuboEje.clone().multiplyScalar(0.6 + Math.random() * 0.6).add(V3((Math.random() - 0.5) * 0.35, Math.random() * 0.3, (Math.random() - 0.5) * 0.35));
      salpica.vel.set([v.x, v.y, v.z], i * 3);
    }
    a.needsUpdate = true; salpica.vivo = 0.9; salpica.visible = true; salpica.material.opacity = 1;
  }

  // ---------------------------------------------------------------- gestos (la página da el control bajo el dedo)
  const plano = new THREE.Plane(), golpe = V3();
  function enPlanoVertical(ev, por) {      // el dedo en el plano vertical de frente a la cámara que pasa por `por`
    rayo(ev); const n = camara.getWorldDirection(V3()); n.y = 0; if (n.lengthSq() < 1e-6) n.set(0, 0, -1); n.normalize();
    plano.setFromNormalAndCoplanarPoint(n, por); return rc.ray.intersectPlane(plano, golpe) ? golpe.clone() : null;
  }
  // lo que se lleva a la flama va en el plano vertical que contiene la flama y el lugar de la pieza (azulejo o gradilla): así, donde el ojo la ve en la
  // flama, está en la flama (en el plano de frente a la cámara quedaba adelante o atrás). De canto a la cámara, el de frente
  function enPlanoLlevar(ev, por) {
    const b = MQ.puntoBoca(), h = V3(por.x - b.x, 0, por.z - b.z);
    if (h.lengthSq() < 1e-6) return enPlanoVertical(ev, por);
    const n = V3(-h.z, 0, h.x).normalize(), c = camara.getWorldDirection(V3());
    if (Math.abs(n.dot(c)) < 0.35) return enPlanoVertical(ev, por);
    rayo(ev); plano.setFromNormalAndCoplanarPoint(n, por); return rc.ray.intersectPlane(plano, golpe) ? golpe.clone() : null;
  }
  function enPlanoMesa(ev, y) { rayo(ev); plano.set(V3(0, 1, 0), -y); return rc.ray.intersectPlane(plano, golpe) ? golpe.clone() : null; }
  const enFlamaH = (p, r) => { const b = MQ.puntoBoca(); return Math.hypot(p.x - b.x, p.z - b.z) < r && p.y > b.y - 0.005; };
  function avisoPeligro(texto, punto) { const t = performance.now(); if (t - tPeligroAviso > 2500) { tPeligroAviso = t; peligro(texto, punto); } else foco(); }

  // para la tabla de peligro de mechero.js (18 dic): a cuánto está lo caliente de la práctica junto a p (la porcelana y el
  // vidrio guardan el calor sin verse rojos) y cuál es la punta de lo que la mano lleva
  function calorCerca(p) {
    const Q = P.Q; let c = 20;
    if (P.id === "combustion" && raices.capsula && Math.hypot(p.x - capPos.x, p.z - capPos.z) < 0.05 && Math.abs(p.y - capPos.y - 0.015) < 0.04) c = Q.capsula_c;
    if (P.id === "tubo" && raices["tubo-ensayo"]) { const t = limitar(vT.copy(p).sub(tuboFondo).dot(tuboEje), 0, 0.15); if (vT.copy(tuboFondo).addScaledVector(tuboEje, t).distanceTo(p) < 0.03) c = Math.max(c, Q.tubo_vidrio_c); }
    return c;
  }
  // (22 dic) lo que la flama tiene encima: el fondo de la cápsula. El tubo de ensayo no: es más angosto que la flama, que lo rodea
  function sobreLaFlama() {
    const b = MQ?.puntoBoca(); if (!b || P.id !== "combustion" || !raices.capsula || Math.hypot(capPos.x - b.x, capPos.z - b.z) > 0.035 || capPos.y <= b.y) return null;
    return { y: capPos.y, abre: 0.03 };
  }
  function herramienta() {
    if (P.id === "tubo" && raices["tubo-ensayo"] && (g?.lleva === "pinza" || P.Q.pinza === "en_tubo")) return { que: "pinza_madera", p: partes.tubo_pinza.position, texto: "¡La pinza de madera no va en la flama: se quema! En la flama solo va el fondo del tubo." };
    if (P.id === "combustion" && g?.lleva === "papel") return { que: "papel", p: papelPos, texto: "¡El papel se enciende! No lo acerques a la flama." };
    return null;
  }

  function empezar(control, ev) {
    const Q = P.Q;
    cortarDemo();
    if (control === "gradilla") { aviso(Q.pinza === "en_tubo" ? "La gradilla se queda en la mesa: lleva el tubo con la pinza." : "Toma el tubo con la pinza de madera: llévala al tubo, cerca de la boca.", 3000); return false; }
    if (control === "capsula" && Q.pinzas !== "en_capsula") {
      // con los dedos: caliente quema; fría, se dice cómo (para la flama va con pinzas)
      if (Q.capsula_c >= TOCAR_C) { pulso("capsula_caliente_mano"); avisoPeligro("¡Quema! La porcelana sigue caliente aunque no se vea roja. Muévela con las pinzas o espera a que se enfríe.", capPos.clone().setY(capPos.y + 0.03)); return false; }
      if (Q.capsula_c >= CALOR.aviso) aviso(TIBIO, 3200);
      else if (Q.papel !== "mano") aviso("Para ponerla en la flama, tómala con las pinzas: lleva sus puntas al borde de la cápsula.", 3200);
      return false;
    }
    if (control === "tubo" && Q.pinza !== "en_tubo") { const c = Q.tubo_vidrio_c; aviso(c >= TOCAR_C ? "¡Quema! El tubo caliente se toma con la pinza de madera." : c >= CALOR.aviso ? TIBIO : "Toma el tubo con la pinza de madera: llévala al tubo, cerca de la boca.", 3200); if (c >= TOCAR_C) avisoPeligro("¡Quema! El tubo caliente se toma con la pinza de madera.", bocaTubo()); return false; }
    g = { control, x0: ev.clientX, y0: ev.clientY, movio: false };
    if (control === "pinzas" || control === "capsula") {
      if (Q.pinzas === "en_capsula") { g.lleva = "capsula"; g.por = LUGAR.azulejo; const p = enPlanoLlevar(ev, g.por); g.off = p ? capPos.clone().sub(p) : V3(); Q.capsula = "pinzas"; }
      else {   // la mano toma los mangos: las puntas siguen al dedo a su distancia (no saltan bajo el dedo)
        g.lleva = "pinzas"; const pin = raices.pinzas; pin.updateMatrixWorld(true);
        const punta = pin.localToWorld(V3(pinzasPunta, 0, 0)), p0 = enPlanoMesa(ev, 0.035);
        g.punta0 = punta.clone(); g.offP = p0 ? punta.sub(p0).setY(0) : V3();
      }
    }
    if (control === "papel") { g.lleva = "papel"; Q.papel = "mano"; frotar.tomar(ev); g.limpio0 = Q.capsula_hollin; }
    if (control === "pinza" || control === "tubo") {
      if (Q.pinza !== "en_tubo") {   // por el mango: las quijadas siguen al dedo a su distancia
        g.lleva = "pinza"; const p0 = enPlanoVertical(ev, tuboFondo.clone().addScaledVector(tuboEje, 0.12));
        g.offZ = p0 ? partes.tubo_pinza.position.clone().sub(p0) : V3();
        g.offZ.addScaledVector(plano.normal, -g.offZ.dot(plano.normal));   // sin la profundidad: la pinza entra al plano del tubo (si no, en pantalla llega y en 3D no)
      }
      else {
        // el dedo sobre la mitad de abajo del tubo (fuera de la gradilla) lo inclina; en lo demás, lo lleva
        rayo(ev); const h = rc.intersectObject(partes.tubo_vidrio, true)[0];
        const k = h ? h.point.clone().sub(tuboFondo).dot(tuboEje) : 1;
        g.lleva = control === "tubo" && Q.tubo === "fuera" && k < 0.07 ? "inclinar" : "tubo";
        g.por = P.tuboCasa; const p = enPlanoLlevar(ev, g.por); g.off = p ? tuboFondo.clone().sub(p) : V3();
        g.off.addScaledVector(plano.normal, -g.off.dot(plano.normal));   // el fondo entra al plano de trabajo (gradilla y flama)
        frotar.tomar(ev);
      }
    }
    vibrar(6); cambio(); return true;
  }
  function mover(ev) {
    if (!g) return; const Q = P.Q;
    if (!g.movio && Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) > 6) g.movio = true;
    if (!g.movio) return;
    if (g.lleva === "pinzas") {
      const p = enPlanoMesa(ev, 0.006 + 0.029); if (!p) return; p.add(g.offP);
      const sale = suaveK(limitar(Math.hypot(p.x - g.punta0.x, p.z - g.punta0.z) / 0.02, 0, 1)); p.y = g.punta0.y + (p.y - g.punta0.y) * sale;
      acercarPinzas(rodearPunto(p, () => pinzasMangoMundo())); abrirPinzas(ABRIR * sale);   // la persona las levanta y separa los aros al acercarlas
      if (p.distanceTo(V3().copy(LUGAR.azulejo).setY(0.006)) < 0.25 && (capBordeDe(p) < 0.018 || capBordeDe(raices.pinzas.localToWorld(V3(pinzasPunta, 0, 0))) < 0.008 || enPantallaCerca(p, capBorde(), 10)) && Q.capsula !== "pinzas") {
        // la persona real cierra las pinzas en el borde y, sin soltar, levanta: el mismo arrastre sigue llevando la cápsula
        Q.pinzas = "en_capsula"; Q.capsula = "pinzas"; S.suena("pinzas-crisol.cierra", { fuerza: 0.8 }); vibrar(12);
        colocar(); g.lleva = "capsula"; g.por = LUGAR.azulejo; const q = enPlanoLlevar(ev, g.por); g.off = q ? capPos.clone().sub(q) : V3(); cambio();
      }
    } else if (g.lleva === "capsula") {
      const p = enPlanoLlevar(ev, g.por); if (!p) return; p.add(g.off);
      const b = MQ.puntoBoca(), r = Math.hypot(p.x - b.x, p.z - b.z);
      p.y = limitar(p.y, r < 0.05 ? b.y + 0.012 : 0.006, 0.35);       // no entra en el tubo del mechero
      capPos.copy(p); tomarPinzas();
      const m = pinzasMangoMundo(), d = rodear(m);
      if (d) { capPos.add(d); tomarPinzas(); avisoPeligro(TEXTO.mano_sobre_flama, m); }
    } else if (g.lleva === "papel") {
      const sobreCap = Math.hypot(papelPos.x - capPos.x, papelPos.z - capPos.z) < 0.07;   // con holgura: al frotar no salta de altura
      const p = enPlanoMesa(ev, sobreCap || Q.capsula !== "pinzas" ? capPos.y + 0.03 : 0.01); if (!p) return;
      const d = rodear(p); if (d) { p.add(d); avisoPeligro(TEXTO.mano_sobre_flama, p); }
      papelPos.copy(p); frotar.mover(ev);
    } else if (g.lleva === "pinza") {
      const meta = tuboFondo.clone().addScaledVector(tuboEje, 0.12);
      const p = enPlanoVertical(ev, meta); if (!p) return; p.add(g.offZ);
      const pz = partes.tubo_pinza; pz.position.copy(p); pz.quaternion.setFromRotationMatrix(mT.makeBasis(MANGO.clone(), V3(0, 1, 0), MANGO.clone().cross(V3(0, 1, 0))));
      // la pinza se cierra en el tubo y el mismo arrastre lo sube (la persona no suelta para volver a tomar)
      if (p.distanceTo(meta) < 0.02) { Q.pinza = "en_tubo"; S.suena("pinza-madera.cierra", { fuerza: 0.9 }); vibrar(12); colocar(); g.lleva = "tubo"; g.por = P.tuboCasa; const q = enPlanoLlevar(ev, g.por); g.off = q ? tuboFondo.clone().sub(q) : V3(); frotar.tomar(ev); cambio(); }
    } else if (g.lleva === "tubo") {
      const p = enPlanoLlevar(ev, g.por); if (!p) return; p.add(g.off); g.ultP = p.clone();     // p: a dónde va el fondo
      if (Q.tubo === "gradilla") {   // en la gradilla solo sube (sale por arriba)
        const sube = Math.max(0, p.y - P.tuboCasa.y);
        tuboFondo.copy(P.tuboCasa).setY(P.tuboCasa.y + sube);
        if (sube > SALE) { Q.tubo = "fuera"; g.saco = true; S.suena("tubo.sale", { fuerza: 0.5 }); }
      } else {
        const b = MQ.puntoBoca(), fondo = p;
        if (Math.hypot(fondo.x - b.x, fondo.z - b.z) < 0.03) fondo.y = Math.max(fondo.y, b.y + 0.006);   // no entra en el tubo del mechero
        fondo.y = Math.max(fondo.y, 0.012);
        tuboFondo.copy(fondo);
        colocar(); const m = pinzaMangoMundo(), d = rodear(m);
        if (d) { tuboFondo.add(d); avisoPeligro(TEXTO.mano_sobre_flama, m); }
      }
      frotar.mover(ev);
    } else if (g.lleva === "inclinar") {
      // la muñeca gira la pinza: el fondo va hacia donde lo lleva el dedo, en el plano de frente a quien mira (la boca queda
      // hacia un lado, no hacia la persona). Derecho = el dedo justo abajo de la pinza. (16 dic: con una esfera, desde
      // arriba «derecho» quedaba del lado de atrás y no se podía enderezar)
      const c = tuboFondo.clone().addScaledVector(tuboEje, 0.12);
      const p = enPlanoVertical(ev, c); if (!p) return;
      const dir = p.sub(c); if (dir.lengthSq() < 1e-6) return; dir.normalize();
      if (dir.y > -0.2) { dir.y = -0.2; dir.normalize(); }
      tuboEje.copy(dir).negate(); tuboFondo.copy(c).addScaledVector(dir, 0.12);
    }
    colocar(); cambio();
  }
  function capBordeDe(punta) { return punta.distanceTo(capBorde()); }
  // en un cel angosto 2 cm hacia el fondo son 3 px: si en la pantalla las puntas ya están en el borde, cierran (18 dic)
  function enPantallaCerca(a, b, px) { const p = aPantalla(a), q = aPantalla(b); return Math.hypot(p.x - q.x, p.y - q.y) < px; }
  function rodearPunto(p, mango) { acercarPinzas(p); const m = mango(), d = rodear(m); if (d) { p.add(d); avisoPeligro(TEXTO.mano_sobre_flama, m); } return p; }
  const SALE = 0.085;   // m: a esta altura el tubo ya salió de la gradilla; si lo sueltas en ese mismo gesto, no se regresa (23 dic)
  function soltar() {
    if (!g) return; const Q = P.Q, c = g; g = null; frotar.soltar();
    if (c.lleva === "capsula") {
      const b = MQ.puntoBoca(), sobreFlama = Math.hypot(capPos.x - b.x, capPos.z - b.z) < 0.04 && capPos.y > b.y;
      if (!c.movio) { Q.capsula = "pinzas"; return; }                                  // la mano la sigue sosteniendo
      if (sobreFlama) {   // soltó las pinzas sobre la flama: la cápsula cae junto al mechero
        pulso("soltar_en_flama"); Q.pinzas = "mesa"; Q.capsula = "mesa"; capPos.set(b.x + 0.07, 0, b.z + 0.05); S.suena("capsula.cae"); vibrar(40);
        aviso(TEXTO.soltar_en_flama, 6000);
      } else if (Math.hypot(capPos.x - LUGAR.azulejo.x, capPos.z - LUGAR.azulejo.z) < 0.06 && capPos.y < 0.08) { Q.capsula = "azulejo"; Q.pinzas = "mesa"; S.suena("capsula.asienta", { fuerza: 0.5 }); }
      else Q.capsula = "pinzas";                                                         // en el aire: la mano la sigue sosteniendo
    }
    if (c.lleva === "papel") { Q.papel = "mesa"; }
    if (c.lleva === "pinza") { /* regresa a la mesa (colocar) */ }
    if (c.lleva === "tubo" && Q.tubo === "fuera") {
      const casa = P.tuboCasa, ang = Math.acos(limitar(tuboEje.y, -1, 1)) * 180 / Math.PI;
      if (Math.hypot(tuboFondo.x - casa.x, tuboFondo.z - casa.z) < 0.03 && tuboFondo.y < casa.y + (c.saco ? SALE : 0.13) && ang < 25) {
        Q.tubo = "gradilla"; Q.pinza = "mesa"; S.suena("tubo.asienta", { fuerza: 0.6 }); S.suena("pinza-madera.suelta", { fuerza: 0.5 });
      }
    }
    if (c.lleva === "tubo" && Q.tubo === "gradilla" && tuboFondo.y > casaY() + 0.001) tuboFondo.y = casaY();
    if (!c.movio && c.lleva === "pinzas") aviso("Arrastra las pinzas: lleva sus puntas hasta el borde de la cápsula.", 3000);
    if (!c.movio && c.lleva === "papel") aviso("Lleva el papel a la cápsula y frótala de ida y vuelta.", 3000);
    if (!c.movio && c.lleva === "pinza") aviso("Arrastra la pinza de madera hasta el tubo, cerca de la boca.", 3000);
    if (!c.movio && c.lleva === "tubo") aviso(Q.tubo === "gradilla" ? "Súbelo con la pinza para sacarlo de la gradilla." : "Para inclinarlo, lleva el fondo del tubo con el dedo; para moverlo, arrastra cerca de la pinza.", 3200);
    colocar(); cambio();
  }
  const casaY = () => P.tuboCasa?.y ?? 0;
  function cancelar() { if (g) { g = null; frotar.soltar(); if (P.Q.papel === "mano") P.Q.papel = "mesa"; colocar(); cambio(); } }
  function alPasar() {
    const Q = P.Q;
    if (g?.lleva !== "papel") return;
    if (Math.hypot(papelPos.x - capPos.x, papelPos.z - capPos.z) > 0.055 || Q.capsula === "pinzas") return;   // la vuelta de cada pasada cae en la orilla
    if (Q.capsula_c >= TOCAR_C) { pulso("limpiar_caliente"); avisoPeligro(TEXTO.limpiar_caliente, capPos.clone().setY(capPos.y + 0.03)); return; }
    if (Q.capsula_hollin <= 0) return;
    Q.capsula_hollin = Math.max(0, Q.capsula_hollin - 0.2); mancha.material.opacity = Math.min(0.85, mancha.material.opacity + 0.12);
    S.suena("capsula.limpia", { fuerza: 0.7 }); if (Q.capsula_hollin === 0) { MANO.destello(); aviso("¡Limpia! El hollín es carbono: se quita frotando.", 3000); }
    colocar(); cambio();
  }

  // ---------------------------------------------------------------- cada cuadro
  // dt: s reales (el dedo, el dibujo); dM: s de la mesa, más si se adelanta el tiempo (todo lo que se calienta, se enfría o se tizna)
  function paso(dt, dM = dt) {
    if (!P.id) return false;
    const Q = P.Q, tipo = MQ.Q.tipo_de_flama; let sucio = false;
    if (enDemo && !MANO.enDemo()) { cortarDemo(); sucio = true; }   // la demo se cortó (otro gesto): todo a su lugar
    if (enDemo) { TUBO.llevar(null); return true; }                               // la demo no calienta, no tizna ni cuenta
    if (P.id === "combustion" && raices.capsula) {
      const fondo = capPos, calor = calorEn(fondo, 0.02);
      Q.capsula_en_flama = Q.capsula === "pinzas" && calor > 100;
      if (Q.capsula_en_flama) {
        if (tipo === "luminosa") { Q.capsula_hollin = Math.min(1, Q.capsula_hollin + dM / T_HOLLIN); }
        if (tipo === "azul") { Q.capsula_azul_s += dM; Q.capsula_hollin = Math.max(0, Q.capsula_hollin - dM / 30); }   // en flama caliente se quema (xaktly)
        Q.capsula_c += (Math.min(calor, 600) - Q.capsula_c) * (1 - Math.exp(-dM / 6));
        sucio = true;
      } else if (Q.capsula_c > 20.5) { Q.capsula_c += (20 - Q.capsula_c) * (1 - Math.exp(-dM / TAU_CAPSULA)); sucio = true; }
      if (g?.lleva === "papel") S.suena("capsula.limpia", { fuerza: Math.min(1, frotar.vel * 2) });
      // las puntas de acero, delgadas: el gas de la flama rodea la cápsula y sube por el borde donde la sujetan; se acercan al 85 % de ese calor (verificar cuánto)
      if (raices.pinzas.userData.medidas) {
        const meta = Q.pinzas === "en_capsula" && Q.capsula_en_flama ? Math.max(Q.capsula_c, calor * 0.85) : 20;
        const tau = meta > Q.pinzas_c ? 3 : 8;
        if (Math.abs(meta - Q.pinzas_c) > 0.3) { Q.pinzas_c += (meta - Q.pinzas_c) * (1 - Math.exp(-dM / tau)); sucio = true; }
      }
      dibujarCalorCombustion();
    }
    if (P.id === "tubo" && raices["tubo-ensayo"]) {
      // ¿se mueve el tubo? la rapidez del fondo en la mesa, suavizada ~0.4 s (el vaivén real: ±2 cm, ~2 veces por segundo)
      if (dt > 0) { const d = tuboFondo.distanceTo(fondoAntes) / dt; rapidez += (Math.min(d, 1) - rapidez) * (1 - Math.exp(-dt / 0.4)); fondoAntes.copy(tuboFondo); }
      const moviendo = !!g && rapidez > 0.02;
      // a Ollin, dónde está el agua (su centro) y si la mano la mueve; de Ollin, todo lo demás
      TUBO.llevar(Q.tubo === "fuera" ? tuboFondo.clone().addScaledVector(tuboEje, 0.004 + 0.02 * Q.tubo_ml / AGUA_ML).toArray() : null, moviendo);
      const v = TUBO.ver();
      Q.tubo_c = v.temperatura_liquido_C; Q.tubo_vidrio_c = v.temperatura_C; Q.tubo_ml = v.liquido_mL; Q.tubo_hierve = v.hierve;
      Q.tubo_en_flama = Q.tubo === "fuera" && v.calor_de_flama_W > 0 && v.cercania_flama >= 0.5;
      tFlama = Q.tubo_en_flama && !v.hierve && !v.seco ? tFlama + dM : 0;
      // quieto con el fondo en la flama: se sobrecalienta un punto de la pared y el agua brinca (UW–Madison, Manitoba). El riesgo es de Ollin
      sobre = v.riesgo_ebullicion_violenta ? sobre + dM : Math.max(0, sobre - dM * 2);
      if (sobre > QUIETO_S) {
        sobre = 0;
        if (TUBO.brincar()) { brincar(); pulso("tubo_brinco"); S.suena("tubo.proyecta"); vibrar([30, 40, 30]); avisoPeligro(TEXTO.tubo_quieto, bocaTubo()); }
      }
      // la boca hacia una persona (la cámara es quien mira): medio segundo seguido
      Q.tubo_inclinacion = Math.round(Math.acos(limitar(tuboEje.y, -1, 1)) * 180 / Math.PI);
      // hacia dónde apunta la boca en la mesa contra hacia dónde está quien mira (la cámara es la persona)
      const haciaCam = camara.getWorldPosition(V3()).sub(bocaTubo()).setY(0).normalize(), bocaH = V3(tuboEje.x, 0, tuboEje.z).normalize();
      Q.boca_a_la_camara = Q.tubo === "fuera" && Q.tubo_inclinacion > 15 && bocaH.dot(haciaCam) > 0.7;
      tBoca = Q.boca_a_la_camara ? tBoca + dt : 0;
      if (tBoca > 0.5) { tBoca = -4; pulso("boca_hacia_alguien"); avisoPeligro(TEXTO.boca_hacia_alguien, bocaTubo()); }
      if (tBoca < 0) tBoca = Math.min(0, tBoca + dt);
      if (Q.tubo_en_flama && Q.tubo_inclinacion < 25 && performance.now() - tAvisoInclina > 6000) { tAvisoInclina = performance.now(); aviso("Inclínalo unos 45°: lleva el fondo del tubo con el dedo, con la boca hacia la pared.", 3500); }
      // burbujas que suben: chicas poco antes de hervir y grandes al hervir (k: 0 frío, 1 en su punto de ebullición)
      const k = v.seco ? 0 : TUBO.avance();
      burbujas.visible = k > 0.8 && Q.tubo === "fuera";
      burbujas.material.size = v.hierve ? 4 : 1.5 + limitar((k - 0.8) / 0.2, 0, 1);
      if (burbujas.visible) {
        const a = burbujas.geometry.attributes.position, alto = 0.04 * Q.tubo_ml / AGUA_ML;
        for (let i = 0; i < a.count; i++) { burbujas.fase[i] = (burbujas.fase[i] + dt * (0.8 + i % 3 * 0.3)) % 1; const p = tuboFondo.clone().addScaledVector(tuboEje, 0.004 + alto * burbujas.fase[i]); a.setXYZ(i, p.x + Math.sin(i * 7.3) * 0.003, p.y, p.z + Math.cos(i * 5.1) * 0.003); }
        a.needsUpdate = true; sucio = true;
        if (Q.tubo_hierve) S.suena("tubo.hierve", { fuerza: 0.25 });
      }
      if (salpica.vivo > 0) {
        salpica.vivo -= dt; const a = salpica.geometry.attributes.position, v = salpica.vel;
        for (let i = 0; i < a.count; i++) { v[i * 3 + 1] -= 9.8 * dt * 0.3; a.setXYZ(i, a.getX(i) + v[i * 3] * dt * 0.3, Math.max(0.001, a.getY(i) + v[i * 3 + 1] * dt * 0.3), a.getZ(i) + v[i * 3 + 2] * dt * 0.3); }
        a.needsUpdate = true; salpica.material.opacity = Math.max(0, salpica.vivo / 0.9); if (salpica.vivo <= 0) salpica.visible = false; sucio = true;
      }
      if (k > 0.01) sucio = true;
      if (fisicaTubo(dt, dM, k)) sucio = true;
    }
    if (sucio) colocar();
    return sucio || !!g;
  }

  // ---------------------------------------------------------------- física visible (todo sale de la temperatura)
  const cT = new THREE.Color();
  function dibujarCalorCombustion() {
    const Q = P.Q;
    if (brasa) { const k = brilloCalor(Q.capsula_c, brasa.material.color); brasa.visible = k > 0.005; brasa.material.opacity = 0.85 * k; }
    if (puntas) { const k = brilloCalor(Q.pinzas_c, puntas.material.color); puntas.visible = k > 0.005; puntas.material.opacity = 0.95 * k; }
    // el aire tiembla sobre la cápsula caliente (también fuera de la flama, mientras se enfría)
    TEMBLOR?.fuente("capsula").poner({ base: capPos.clone().add(V3(0, 0.025, 0)), alto: 0.07, ancho: 0.08, fuerza: limitar((Q.capsula_c - 60) / 600, 0, 1) * 0.8 });
  }
  const eX = V3(), eZ = V3();
  function marcoTubo() { eX.set(1, 0, 0).addScaledVector(tuboEje, -tuboEje.x); if (eX.lengthSq() < 1e-6) eX.set(0, 0, 1); eX.normalize(); eZ.copy(eX).cross(tuboEje); }
  function fisicaTubo(dt, dM, k) {      // k: qué tan cerca está de hervir (0 a 1)
    const Q = P.Q, fuera = Q.tubo === "fuera"; let sucio = false;
    // el vidrio de arriba (más frío) se empaña con el vapor y se seca despacio (verificar ritmos)
    const v0 = Q.tubo_vaho;
    Q.tubo_vaho = limitar(Q.tubo_vaho + (k > 0.44 ? 0.12 * (k - 0.44) / 0.56 : k < 0.31 ? -0.03 : 0) * dM, 0, 1);
    if (Q.tubo_vaho !== v0) sucio = true;
    vaho.visible = Q.tubo_vaho > 0.01;
    if (vaho.visible) { vaho.material.opacity = 0.9 * Q.tubo_vaho; vaho.position.copy(tuboFondo).addScaledVector(tuboEje, 0.1025); vaho.quaternion.setFromUnitVectors(V3(0, 1, 0), tuboEje); }
    // burbujitas de aire pegadas a la pared y al fondo: salen antes que las grandes, crecen y se sueltan cerca de hervir (verificar)
    const nPeg = Math.round(16 * limitar((k - 0.31) / 0.38, 0, 1) * (1 - limitar((k - 0.85) / 0.1, 0, 1)));
    pegadas.visible = fuera && nPeg > 0; pegadas.n = nPeg;
    if (pegadas.visible) {
      marcoTubo(); const a = pegadas.geometry.attributes.position, alto = 0.04 * Q.tubo_ml / AGUA_ML;
      for (let i = 0; i < a.count; i++) {
        if (i >= nPeg) { a.setXYZ(i, 0, -10, 0); continue; }
        const b = PEG[i], p = tuboFondo.clone().addScaledVector(tuboEje, Math.min(b.y, alto - 0.002)).addScaledVector(eX, Math.cos(b.a) * b.r).addScaledVector(eZ, Math.sin(b.a) * b.r);
        a.setXYZ(i, p.x, p.y, p.z);
      }
      a.needsUpdate = true; pegadas.material.size = 1.2 + 2.4 * limitar((k - 0.38) / 0.44, 0, 1); sucio = true;
    }
    // el vapor sale por la boca: poco al acercarse a hervir, mucho al hervir
    if (fuera && k > 0.62) {
      const boca = bocaTubo(), v = tuboEje.clone().multiplyScalar(0.06).add(V3(0, 0.05, 0));
      VAPOR?.soltar(boca, (k - 0.62) / 0.38 * (Q.tubo_hierve ? 26 : 10), dt, { v: v.toArray(), tam: 0.006, vidaS: 1.6, dispersa: 0.015 });
      sucio = true;
    }
    TEMBLOR?.fuente("tubo").poner({ base: bocaTubo(), alto: 0.05, ancho: 0.04, fuerza: fuera ? limitar((k - 0.62) / 0.38, 0, 1) * 0.35 : 0 });
    return sucio;
  }
  // s que faltan de lo que solo queda esperar (0: nada): que se enfríe lo que se dejó en la mesa, o que hierva si ya lleva más de 30 s en la flama
  function espera() {
    const Q = P.Q;
    if (P.id === "combustion") return Q.capsula !== "pinzas" && Q.capsula_c > CALOR.aviso ? TAU_CAPSULA * Math.log((Q.capsula_c - 20) / (CALOR.aviso - 20)) : 0;
    if (P.id !== "tubo") return 0;
    if (tFlama > 30) return 60;
    // shortcut: con el tubo en la gradilla no se calcula cuánto falta, solo que es más de 30 s (de 50 a 44 °C ya son más de un minuto)
    return Q.tubo === "gradilla" && Q.tubo_vidrio_c > CALOR.aviso ? (Q.tubo_vidrio_c > CALOR.aviso + 5 ? 60 : 20) : 0;
  }
  const calentando = () => tFlama > 30;
  function fisica() {
    const Q = P.Q;
    return { capsula_c: Math.round(Q.capsula_c), pinzas_c: Math.round(Q.pinzas_c), brasa: brasa?.visible ? +brasa.material.opacity.toFixed(3) : 0, puntas: puntas?.visible ? +puntas.material.opacity.toFixed(3) : 0,
      colorPuntas: puntas ? "#" + puntas.material.color.getHexString() : null, tubo_c: Math.round(Q.tubo_c), tubo_vidrio_c: Math.round(Q.tubo_vidrio_c), vaho: +Q.tubo_vaho.toFixed(3), vahoVisible: vaho.visible, pegadas: pegadas.visible ? pegadas.n : 0,
      subiendo: burbujas.visible, temblorCapsula: TEMBLOR?.fuente("capsula").fuerza || 0, temblorTubo: TEMBLOR?.fuente("tubo").fuerza || 0 };
  }

  // ---------------------------------------------------------------- la mano: por los mangos, de lado
  function mano() {
    const Q = P.Q;
    if (P.id === "combustion" && raices.pinzas) {
      if (g?.lleva === "papel") return { pose: "recorrer", punto: papelPos.clone().setY(papelPos.y + 0.006), desde: V3(0.1, 0.6, 1), int: Q.capsula_c >= TOCAR_C ? 0.2 : 0.4 + 0.6 * (1 - Q.capsula_hollin) };
      if (g?.lleva === "pinzas" || Q.pinzas === "en_capsula") return { pose: "aros", post: "pinzas", punto: pinzasMangoMundo(), desde: MANGO.clone().setY(-0.25), int: Q.capsula_en_flama ? 1 : 0.5 };
    }
    if (P.id === "tubo" && partes.tubo_pinza) {
      if (g?.lleva === "pinza" || Q.pinza === "en_tubo") return { pose: "mango", punto: pinzaMangoMundo(), desde: desdePinza(), int: Q.tubo_hierve ? 1 : Q.tubo_en_flama ? 0.7 : 0.4 };
    }
    return null;
  }
  // la izquierda sostiene la cápsula mientras la derecha frota (por el borde de enfrente, lejos del papel)
  function manoIzq() {
    if (P.id !== "combustion" || g?.lleva !== "papel" || Math.hypot(papelPos.x - capPos.x, papelPos.z - capPos.z) > 0.05) return null;
    return { pose: "apretar", punto: V3(capPos.x - 0.038, capPos.y + 0.026, capPos.z + 0.012), desde: V3(-1, 0.2, 0.6) };
  }
  // la mano enseña el paso una vez (Guíame): de dónde a dónde, por los mangos
  // la mano enseña el paso y lo que lleva viaja con ella (17 dic: la mano sola, sin las pinzas ni el tubo, no se entendía);
  // al terminar todo regresa a donde estaba: la demo no cambia el estado
  const suaveK = (k) => k * k * (3 - 2 * k);
  function posDemo(x, k) { const [k0, k1] = x.tramo || [0, 1], kk = limitar((k - k0) / (k1 - k0), 0, 1); return x.de.clone().lerp(x.a, x.vaiven ? 0.5 - 0.5 * Math.cos(k * Math.PI * 2 * x.vaiven) : suaveK(kk)); }
  function demo(id) {
    cortarDemo();
    const x = demo0(id); if (!x) return null;
    x.pos ??= (k) => posDemo(x, k);
    if (x.mover) return x;
    const Q = P.Q, cap0 = capPos.clone(), f0 = tuboFondo.clone(), e0 = tuboEje.clone(), pz = partes.tubo_pinza, pz0 = pz?.position.clone();
    let mover = null;
    if (P.id === "combustion" && Q.pinzas === "en_capsula" && /^c_(azul|hollin|dejar|dejar2)$/.test(id)) mover = (h) => { capPos.copy(cap0).add(h); tomarPinzas(); raices.capsula.position.copy(capPos); };
    if (P.id === "tubo" && id === "t_tomar" && Q.pinza !== "en_tubo") mover = (h) => pz.position.copy(pz0).add(h);
    if (P.id === "tubo" && Q.pinza === "en_tubo" && /^t_(sacar|flama|mover|regresar)$/.test(id)) mover = (h) => { tuboFondo.copy(f0).add(h); ponerTubo(); };
    if (P.id === "tubo" && Q.pinza === "en_tubo" && id === "t_inclinar") mover = (h, k) => { const c = f0.clone().addScaledVector(e0, 0.12), d = x.pos(k).sub(c); if (d.lengthSq() < 1e-8) return; d.normalize(); tuboEje.copy(d).negate(); tuboFondo.copy(c).addScaledVector(d, 0.12); ponerTubo(); };
    if (!mover) return x;
    enDemo = true;
    x.mover = (k) => { if (enDemo) mover(x.pos(k).sub(x.de), k); };
    deshacer = () => { capPos.copy(cap0); tuboFondo.copy(f0); tuboEje.copy(e0); };
    x.fin = cortarDemo;
    return x;
  }
  function ponerTubo() {   // el tubo y su pinza donde dicen tuboFondo y tuboEje (sin las reglas de colocar)
    const tv = partes.tubo_vidrio, pz = partes.tubo_pinza; tv.position.copy(tuboFondo); tv.quaternion.setFromUnitVectors(V3(0, 1, 0), tuboEje);
    const y = tuboEje.clone(), x = MANGO.clone().addScaledVector(y, -MANGO.dot(y)).normalize(), z = x.clone().cross(y);
    pz.quaternion.setFromRotationMatrix(mT.makeBasis(x, y, z)); pz.position.copy(tuboFondo).addScaledVector(tuboEje, 0.12);
  }
  function demo0(id) {
    if (id === "c_tomar" || id === "c_tomar2") {
      if (P.Q.pinzas === "en_capsula") return null;
      // 17 dic (Gato no entendió qué hacer): la mano llega a los aros, las pinzas se abren y viajan con ella hasta el
      // borde de la cápsula, ahí se cierran; luego regresan a su lugar (la demo no cambia el estado)
      const pin = raices.pinzas, p0 = pin.position.clone(), q0 = pin.quaternion.clone(), a = pinzasMangoMundo(), b = capPos.clone().add(tomaMano);
      const puntaDe = pin.localToWorld(V3(pinzasPunta, 0, 0)), d = capBorde().sub(puntaDe);
      enDemo = true;
      return { pose: "aros", post: "pinzas", ms: 2600, desde: MANGO.clone().setY(-0.25), de: a, a: b, tramo: [0.15, 0.8], pos: () => pinzasMangoMundo(),   // las pinzas se paran al llegar: la mano sigue a los aros
       
        mover(k) {
          if (!enDemo) return;
          const u = limitar((k - 0.15) / 0.65, 0, 1), e = u * u * (3 - 2 * u);
          if (k < 0.15) { pin.position.copy(p0); pin.quaternion.copy(q0); abrirPinzas(ABRIR * k / 0.15); }
          else { acercarPinzas(puntaDe.clone().addScaledVector(d, e).setY(0.035 * Math.min(1, e * 3) + puntaDe.y * (1 - Math.min(1, e * 3)))); abrirPinzas(k < 0.85 ? ABRIR : ABRIR + (TOMA.abre - ABRIR) * (k - 0.85) / 0.15); }
        },
        fin: cortarDemo };
    }
    if (id === "c_azul" || id === "c_hollin") { const a = pinzasMangoMundo(), b = MQ.puntoBoca().clone().add(V3(0, 0.03, 0)).add(tomaMano); return { pose: "aros", post: "pinzas", ms: 1800, desde: MANGO.clone().setY(-0.25), de: a, a: b }; }
    if (id === "c_dejar" || id === "c_dejar2") { const a = pinzasMangoMundo(), b = V3().copy(LUGAR.azulejo).setY(0.006).add(tomaMano); return { pose: "aros", post: "pinzas", ms: 1800, desde: MANGO.clone().setY(-0.25), de: a, a: b }; }
    if (id === "c_limpiar") { const c = capPos.clone().setY(capPos.y + 0.036); return { pose: "recorrer", ms: 2000, desde: V3(0.1, 0.6, 1), de: c.clone().add(V3(-0.02, 0, 0)), a: c.clone().add(V3(0.02, 0, 0)), vaiven: 3 }; }
    if (id === "t_tomar") { const a = pinzaMangoMundo(), b = tuboFondo.clone().addScaledVector(tuboEje, 0.12).addScaledVector(MANGO, 0.165); return { pose: "mango", ms: 1800, desde: MANGO.clone().setY(0.2), de: a, a: b }; }
    if (id === "t_sacar") { const a = pinzaMangoMundo(); return { pose: "mango", ms: 1600, desde: MANGO.clone().setY(-0.3), de: a, a: a.clone().add(V3(0, 0.09, 0)) }; }
    // inclinar: el dedo lleva el fondo del tubo a un lado (la muñeca gira la pinza); regresar: derecho, a su hueco
    if (id === "t_inclinar") { const c = tuboFondo.clone().addScaledVector(tuboEje, 0.12), d = camara.getWorldDirection(V3()).setY(0).normalize(), der = V3(-d.z, 0, d.x);
      return { pose: "recorrer", ms: 1800, desde: V3(0.2, -0.3, 1), de: tuboFondo.clone(), a: c.addScaledVector(der, -0.085).add(V3(0, -0.085, 0)) }; }
    if (id === "t_regresar") { const a = pinzaMangoMundo(), b = P.tuboCasa.clone().add(V3(0, 0.12, 0)).addScaledVector(MANGO, 0.165); return { pose: "mango", ms: 2000, desde: MANGO.clone().setY(-0.3), de: a, a: b }; }
    if (id === "t_flama" || id === "t_mover") { const a = pinzaMangoMundo(), b = MQ.puntoBoca().clone().add(V3(0, 0.03, 0)).addScaledVector(MANGO, 0.2); return { pose: "mango", ms: 2000, desde: MANGO.clone().setY(-0.3), de: a, a: b, vaiven: id === "t_mover" ? 3 : 0 }; }
    return null;
  }

  // ---------------------------------------------------------------- para la página y las pruebas
  // a dónde apunta la flecha del Guíame en cada paso: a lo que la mano agarra (17 dic)
  function flecha(id) {
    if (!id) return null;
    if (/^c_(tomar|tomar2|azul|dejar|hollin|dejar2)$/.test(id)) return ancla.aros ? [ancla.aros] : null;
    if (id === "t_inclinar") return ancla.fondo ? [ancla.fondo] : null;
    if (/^t_(tomar|sacar|flama|mover|regresar)$/.test(id)) return ancla.mango ? [ancla.mango] : null;
    return null;
  }
  // marcas invisibles para «Ver todo» (kit/camara.js encuadra cajas de objetos): los puntos de puntosMarco()
  const marcas = [];
  function marco() {
    const pts = puntosMarco();
    while (marcas.length < pts.length) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.004, 0.004), new THREE.MeshBasicMaterial({ visible: false })); m.raycast = () => {}; marcas.push(m); }
    return pts.map((q, i) => { const m = marcas[i]; m.position.copy(q); m.updateMatrixWorld(true); return m; });
  }
  function centro() {
    const caja = new THREE.Box3().setFromPoints(puntosMarco());
    return { c: caja.getCenter(V3()), hw: (caja.max.x - caja.min.x) / 2 + 0.02, hh: (caja.max.y - caja.min.y) / 2 + 0.02 };
  }
  function puntosMarco() {   // lo que la vista de la práctica tiene que mostrar: el mechero y los objetos
    const b = MQ.puntoBoca(), pts = [b.clone().add(V3(0, 0.06, 0)), V3(b.x, 0, b.z)];
    // 17 dic: también los aros (y el mango de la pinza) donde quedan al usarlos: con las puntas en el borde de la cápsula o el
    // tubo en la flama, quedaban fuera de la pantalla y el dedo del alumno tendría que salirse para llegar
    if (P.id === "combustion") pts.push(LUGAR.azulejo.clone().add(V3(0, 0.04, 0)), LUGAR.pinzas.clone().addScaledVector(MANGO, pinzasPunta - pinzasMango + 0.05), LUGAR.papel, V3().copy(LUGAR.azulejo).setY(0.026).add(tomaMano), b.clone().add(V3(0, 0.1, 0)).add(tomaMano));
    if (P.id === "tubo") pts.push(LUGAR.gradilla.clone().add(V3(0.08, 0.15, 0)), LUGAR.gradilla.clone().add(V3(-0.08, 0, 0)), LUGAR.pinza.clone().addScaledVector(MANGO, 0.18), b.clone().add(V3(0, 0.1, 0)).addScaledVector(MANGO, 0.2), P.tuboCasa ? P.tuboCasa.clone().add(V3(0, 0.12, 0)).addScaledVector(MANGO, 0.2) : LUGAR.pinza);
    // las orillas de lo que está en la mesa (17 dic: con solo su centro, a 360 px el papel quedaba a medias fuera)
    const orillas = { azulejo: 0.055, papel: 0.04, gradilla: 0.07 };
    for (const [k, r] of Object.entries(orillas)) if ((P.id === "combustion") === (k !== "gradilla")) for (const [x, z] of [[-r, 0], [r, 0], [0, -r], [0, r]]) pts.push(LUGAR[k].clone().add(V3(x, 0, z)));
    // el fondo del tubo inclinado 45° a un lado, recién sacado de la gradilla (17 dic: salía por la orilla de la pantalla)
    if (P.id === "tubo" && P.tuboCasa) for (const sx of [-1, 1]) for (const sz of [-1, 1]) pts.push(P.tuboCasa.clone().add(V3(sx * 0.1, 0.12, sz * 0.06)));
    return pts;
  }
  function pantalla(que) {
    if (que === "pinzas") return aPantalla(pinzasMangoMundo().lerp(raices.pinzas.position, 0.4));
    if (que === "pinzas_punta") return aPantalla(raices.pinzas.localToWorld(V3(pinzasPunta, 0, 0)));   // la punta misma (con +6 mm, en una vista baja quedaba 3 cm corrida en profundidad)
    if (que === "capsula") return aPantalla(capPos.clone().setY(capPos.y + 0.02));
    if (que === "borde") return aPantalla(capBorde());
    if (que === "azulejo") return aPantalla(V3().copy(LUGAR.azulejo).setY(0.03));
    if (que === "papel") return aPantalla(papelPos.clone().setY(0.004));
    if (que === "pinza") return aPantalla(partes.tubo_pinza.localToWorld(V3(0.12, 0, 0)));
    if (que === "pinza_meta") return aPantalla(tuboFondo.clone().addScaledVector(tuboEje, 0.12));
    if (que === "capsula_fondo") return aPantalla(capPos);
    if (que === "pinzas_mango") return aPantalla(pinzasMangoMundo());
    if (que === "pinza_mango") return aPantalla(pinzaMangoMundo());
    if (que === "capsula_arriba") return aPantalla(capPos.clone().setY(capPos.y + 0.03));
    if (que === "papel_centro") return aPantalla(papelPos);
    if (que === "pinza_quijada") return aPantalla(partes.tubo_pinza.position);
    if (que === "tubo") return aPantalla(tuboFondo.clone().addScaledVector(tuboEje, 0.09));
    if (que === "tubo_agarre") return aPantalla(tuboFondo.clone().addScaledVector(tuboEje, 0.11));
    if (que === "tubo_fondo") return aPantalla(tuboFondo.clone().addScaledVector(tuboEje, 0.02));
    if (que.startsWith("gradilla_hueco")) return aPantalla(P.tuboCasa.clone().add(V3(0, 0.12 + (+que.split(":")[1] || 0) / 1000, 0)));   // (pruebas: «:mm» más arriba)
    if (que === "flama") return aPantalla(MQ.puntoBoca().clone().add(V3(0, 0.035, 0)));
    if (que.startsWith("flama:")) return aPantalla(MQ.puntoBoca().clone().add(V3(0, +que.slice(6) / 1000, 0)));   // (pruebas) a tantos mm sobre la boca
    return null;
  }
  // (pruebas) dónde queda en pantalla el fondo inclinado `grados` hacia un lado (+ derecha de la pantalla) en el plano de frente
  function puntoFondo(grados) {
    const c = tuboFondo.clone().addScaledVector(tuboEje, 0.12), d = camara.getWorldDirection(V3()).setY(0).normalize(), der = V3(-d.z, 0, d.x), a = grados * Math.PI / 180;
    return aPantalla(c.addScaledVector(der, Math.sin(a) * 0.12).add(V3(0, -Math.cos(a) * 0.12, 0)));
  }

  Object.assign(P, { fisica, espera, calentando, marco, calorCerca, sobreLaFlama, herramienta, postura, aros3d: () => arosLoc.map(([o, v]) => { o.updateWorldMatrix(true, false); return o.localToWorld(v.clone()).toArray(); }), abreAros: () => -pinzasMango * (partes.pinzas_brazo_b?.rotation.y || 0), manoEn: () => mano()?.punto.toArray() ?? null,
    pinza3d: () => ({ mango: pinzaMangoMundo().toArray(), quijada: partes.tubo_pinza.position.toArray() }), aBorde: () => raices.pinzas && +raices.pinzas.localToWorld(V3(pinzasPunta, 0, 0)).distanceTo(capBorde()).toFixed(4), flecha, enDemo: () => enDemo, aros: () => aroAcero && aPantalla(raices.pinzas.localToWorld(aroAcero.clone())), anclaPantalla: (k) => ancla[k] && aPantalla(ancla[k].getWorldPosition(V3())), abiertas: () => partes.pinzas_brazo_b?.rotation.y || 0, elegir, reiniciar, empezar, mover, soltar, cancelar, paso, mano, manoIzq, demo, centro, pantalla, puntoFondo, colocar,
    hollin: () => hollin && { visible: hollin.visible, op: hollin.material.opacity, n: hollin.geometry.attributes.position.count, padre: hollin.parent?.name, caja: new THREE.Box3().setFromObject(hollin), cap: new THREE.Box3().setFromObject(raices.capsula) },
    arrastrando: () => !!g, ultimo: () => g?.ultP?.toArray() || null, off: () => g?.off?.toArray() || null, gesto: () => g && { lleva: g.lleva, movio: g.movio }, frotar: () => ({ pasadas: frotar.pasadas, vel: frotar.vel, quieto: frotar.quieto }), sobre: () => sobre,
    tuboEje: () => tuboEje.toArray(), fondo: () => tuboFondo.toArray(), mangoEnPantalla: () => aPantalla(P.id === "tubo" ? pinzaMangoMundo() : pinzasMangoMundo()), mangoMundo: () => (P.id === "tubo" ? pinzaMangoMundo() : pinzasMangoMundo()) });
  return P;
}

export const TEXTO = {
  mano_sobre_flama: "¡Por encima de la flama no! Ahí sube aire a cientos de grados y quema aunque no toques el fuego: la mano se queda a un lado.",
  soltar_en_flama: "Abriste las pinzas sobre la flama: la cápsula cayó junto al mechero. Se sostiene con las pinzas hasta dejarla en el azulejo.",
  limpiar_caliente: "¡Quema! La porcelana sigue caliente aunque no se vea roja: espera a que se enfríe antes de limpiarla.",
  tubo_quieto: "¡El agua brincó! Con el fondo quieto en la flama, un punto se calienta de más y una burbuja grande avienta el agua. Mueve el tubo de lado a lado.",
  tubo_seco: "Se acabó el agua: saca el tubo de la flama. Vacío, el vidrio se calienta de más y se puede romper.",
  boca_hacia_alguien: "¡La boca del tubo apunta a una persona! Si el agua brinca, la salpica. Apúntala hacia la pared, lejos de ti y de los demás.",
};
