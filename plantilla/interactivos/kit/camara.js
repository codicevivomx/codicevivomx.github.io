// Kit v3 · cámara que no se pierde (docs/estandar-instrumentos.md, «Cámara»). Sobre los OrbitControls de la página:
//  · límites: no se aleja más de lo que hace falta para ver todo (ni se acerca más que `minDistance` de la página) y el
//    punto que mira nunca sale de la caja del instrumento (por si la página deja desplazar);
//  · doble toque (o doble clic) en un lugar libre → vista completa;
//  · rescate: si al soltar la cámara quedó dentro de una pieza, pegada a ella o bajo la mesa, regresa sola a la vista completa;
//  · navegación (13 dic, todas las piezas): la rueda y el pellizco acercan hacia el punto bajo el cursor / entre los dedos
//    (zoomToCursor); en PC, arrastrar con clic derecho o con Shift desplaza la vista (en cel no: dos dedos solo acercan);
//    doble clic sobre un objeto lo encuadra (sobre un lugar libre, vista completa). El punto que se mira nunca sale de la
//    caja de toda la pieza (un poco holgada). Las páginas no tocan nada de esto: lo pone el kit.
// «Ver todo» es el botón data-vista="completa" de la página (fijo en la fila de vistas: demo.css).
//
// crearCamara({ camara, controles, lienzo,
//   mallas(): las mallas del instrumento (para saber si la cámara quedó dentro o pegada),
//   lejos(): la distancia de la vista más lejana (m) · volver(): ir a la vista completa,
//   activo(): la cámara es del alumno (vista normal, sin viaje) · libre(ev): bajo el dedo no hay nada que se use,
//   marco: true → el instrumento se encuadra en la franja libre del lienzo (sin la barra, las vistas, la tarjeta de
//     Guíame ni los botones encima; estándar §12. En PC la tarjeta cuenta de lado: la mesa va en el hueco de la derecha), como ya hacía el microscopio · cambio(): pedir otro cuadro })
// → { limites() (al cambiar de tamaño), revisar(t) (cada cuadro), sinMarco(), dentro(), pegada(), rescates, encuadres,
//     objetoDe(malla) (el objeto que encuadra el doble clic), pantallaDe(objeto) → [x0, y0, x1, y1] px (pruebas),
//     agarres, selecciones, seleccion() → nombre de lo seleccionado con doble toque o null, soltarSeleccion(),
//     verTodo({ objetos, dir, margen, evitar }) → { p, t, d }: la pose de «Ver todo» en la que TODAS las piezas caben en
//       la franja libre (12 dic: en la prensa el émbolo grande salía por arriba y el soporte se cortaba a la derecha).
//       objetos: por defecto mallas(); dir: desde dónde se mira (por defecto, desde donde está la cámara);
//       evitar: selectores de más que no deben tapar (p. ej. ["#alternativos"]). La página la usa en su «Ver todo»:
//         volver: () => viajar(CAM.verTodo({ dir: [1, 0.9, 1] }))
//     cortadas({ objetos, evitar }) → nombres de las piezas cortadas por la orilla o tapadas por un panel (pruebas),
//     conMano(M): la pieza usa kit/maitl.js. Los dedos que la mano atiende (hay algo en ella, o cayeron sobre uno de sus
//       objetos) no pasan por el agarre de cosas chicas ni por la selección con doble toque de aquí: son de la mano,
//     conSolidos(f, pisoY): la misma regla de choques de la mano (kit/formas.js). f() da los sólidos de la mesa (formas
//       declaradas como dato) y pisoY la altura de la mesa: la cámara es una bolita que no entra en ningún sólido ni
//       baja de la mesa; si un gesto la mete, sale por el camino más corto en ese mismo cuadro (C.sacadas las cuenta) }
// orbitar(camara, controles, dAz, dPolar, escala): girar y acercar alrededor del punto que se mira, con los topes de los
//   controles. Lo usa la mano para mover la cámara con dos dedos mientras sostiene algo (los dedos no pasan por OrbitControls).
import * as THREE from "three";
import { contorno, materialRealce } from "./npr.js";
import { sacarPunto } from "./formas.js";

const DIRS = [new THREE.Vector3(0, 1, 0), new THREE.Vector3(1, 0.35, 0).normalize(), new THREE.Vector3(-0.3, 0.4, 1).normalize()];

const ARRIBA = ["#vistas", ".barra", "#pasos", "#b-ajustes"], ABAJO = [".acciones", "#pista", ".zona-conocer", "#reto-reloj", "#kit-reto-campo", "#pasos"];
const HUECO = 1.35;
const TARJETA = ["#pasos"];                         // lo que puede estar arriba o abajo: cuenta de UN solo lado (donde cae su centro)

/** @param {Record<string, any>} opciones */
export function crearCamara({ camara, controles, lienzo, mallas, lejos, volver, activo = () => true, libre = () => true, margen = 1.25, pegado = 0.028,
  marco = false, cambio = () => {}, dosDedosDePieza = () => false }) {
  // ---- encuadre en la franja libre: la cámara mira como si el lienzo midiera solo esa franja (setViewOffset)
  const M = { a: 0, b: 0, i: 0, ta: 0, tb: 0, ti: 0, t: -1e9, puesto: false, aspecto: 0 };      // i: lo que ocupa la tarjeta de Guíame a la izquierda, en PC
  function medirMarco() {
    const r = lienzo.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    const sobre = (sel) => {
      const el = document.querySelector(sel);
      if (!el || el.hidden || el.closest("[hidden]")) return null;
      const q = el.getBoundingClientRect(), x0 = r.left + r.width * 0.3, x1 = r.right - r.width * 0.3;   // solo estorba lo que cae al centro
      return q.width && q.height && q.right > x0 && q.left < x1 && q.bottom > r.top && q.top < r.bottom ? q : null;
    };
    // la tarjeta de Guíame crece con el texto y puede cruzar la mitad del lienzo: antes contaba arriba Y abajo, la franja
    // salía negativa y el encuadre se apagaba (a 360 px tapó el disco del dinamómetro). Ahora cuenta del lado de su centro;
    // si aun así la franja queda en menos del 30 %, se encuadra sin contar la tarjeta (las barras siguen contando).
    // 24 dic: y si tampoco alcanza, sin contar la pista (es texto y deja pasar el dedo); antes se apagaba todo el encuadre
    // y a 360 × 640 el revólver del microscopio quedaba debajo de las vistas: no se podía girar.
    const mitad = r.top + r.height * 0.5, centro = (q) => (q.top + q.bottom) / 2;
    const franja = (conTarjeta, conPista = true) => {
      let a = 0, b = r.height;
      for (const sel of ARRIBA) {
        const t = TARJETA.includes(sel); if (t && !conTarjeta) continue;
        const q = sobre(sel); if (q && (t ? centro(q) < mitad : q.top - r.top < r.height * 0.5)) a = Math.max(a, q.bottom - r.top + 6);
      }
      for (const sel of ABAJO) {
        const t = TARJETA.includes(sel); if ((t && !conTarjeta) || (sel === "#pista" && !conPista)) continue;
        const q = sobre(sel); if (q && (t ? centro(q) >= mitad : q.bottom - r.top > r.height * 0.5)) b = Math.min(b, q.top - r.top - 6);
      }
      return { a, b };
    };
    // En PC la tarjeta vive a la izquierda y casi todo el alto: contada arriba, la mesa salía chica, y sin contarla quedaba detrás
    // (25 dic, separación y mechero de C). Ahí cuenta como una franja de lado y la mesa se centra en el hueco de su derecha.
    let i = 0; const q = r.width > r.height ? document.querySelector(TARJETA[0])?.getBoundingClientRect() : null;
    if (q && q.width && q.height && q.bottom > r.top && q.top < r.bottom && q.left - r.left < r.width * 0.2) {
      const x = q.right - r.left + 12; if (x > 0 && r.width - x >= Math.max(320, r.width * 0.45)) i = x;
    }
    let f = franja(!i);
    if (f.b - f.a < r.height * 0.3) f = franja(false);
    if (f.b - f.a < r.height * 0.3) f = franja(false, false);
    if (f.b - f.a < r.height * 0.3) f = { a: 0, b: r.height };
    // de lado, el hueco es casi cuadrado y las vistas de las piezas están medidas para una franja ancha: la franja se baja (centrada)
    // hasta que el hueco sea `HUECO` veces más ancho que alto; si no, los lados quedaban bajo la tarjeta o fuera del lienzo
    if (i) { const alto = Math.min(f.b - f.a, (r.width - i) / HUECO), c = (f.a + f.b) / 2; f = { a: c - alto / 2, b: c + alto / 2 }; }
    return { ...f, i };
  }
  // de lado solo se recorre (la mitad de la tarjeta), sin cambiar camara.aspect: con menos de 1, las piezas acomodan la mesa como en cel
  function proyectar() {
    const W = lienzo.clientWidth, H = lienzo.clientHeight;
    if (!W || !H) return;
    if (M.a <= 0.5 && M.i <= 0.5 && Math.abs(M.b - H) <= 0.5) { camara.clearViewOffset(); camara.aspect = W / H; M.puesto = false; }
    else { const hf = Math.max(1, M.b - M.a); camara.aspect = W / hf; camara.setViewOffset(W, hf, -M.i / 2, -M.a, W, H); M.puesto = true; }
    M.aspecto = camara.aspect;
    camara.updateProjectionMatrix();
    cambio();
  }
  // con un dedo sobre una pieza la franja no se mueve: la mesa se corría bajo el dedo y una llave que se giraba rebotaba (25 dic, C: el letrero de
  // estado del mechero pasó de dos renglones a uno). Al levantar el último dedo, la franja alcanza suave su lugar
  const enPieza = new Set();
  if (marco) {
    lienzo.addEventListener("pointerdown", (ev) => { if (ev.isPrimary) enPieza.clear(); if (!libre(ev)) enPieza.add(ev.pointerId); }, { capture: true });
    for (const n of ["pointerup", "pointercancel"]) addEventListener(n, (/** @type {any} */ ev) => { enPieza.delete(ev.pointerId); if (!enPieza.size) cambio(); }, true);
  }
  function seguirMarco(t) {
    if (enPieza.size && M.b) { if (Math.abs(camara.aspect - M.aspecto) > 1e-6) proyectar(); return; }
    if (t - M.t > 160) { M.t = t; const m = medirMarco(); if (m) { if (!M.b) { M.a = m.a; M.b = m.b; M.i = m.i; } M.ta = m.a; M.tb = m.b; M.ti = m.i; } }
    const cerca = (x, y) => Math.abs(x - y) < 0.5;
    const a = cerca(M.a, M.ta) ? M.ta : M.a + (M.ta - M.a) * 0.22, b = cerca(M.b, M.tb) ? M.tb : M.b + (M.tb - M.b) * 0.22, i = cerca(M.i, M.ti) ? M.ti : M.i + (M.ti - M.i) * 0.22;
    if (a !== M.a || b !== M.b || i !== M.i || Math.abs(camara.aspect - M.aspecto) > 1e-6) { M.a = a; M.b = b; M.i = i; proyectar(); }
  }
  function sinMarco() { M.a = 0; M.b = 0; M.i = 0; M.t = -1e9; if (M.puesto) { camara.clearViewOffset(); M.puesto = false; } }

  const rc = new THREE.Raycaster(), v = new THREE.Vector3(), w = new THREE.Vector3(), bajo = new THREE.Vector3(), caja = new THREE.Box3();
  const C = { rescates: 0, sacadas: 0, cajasRotas: 0, dobles: 0, encuadres: 0, agarres: 0, selecciones: 0, pellizcos: 0 };
  let enGesto = false, tRev = 0, malas = 0, tCaja = -1e9, viaje = null, mano = null, suelo = -Infinity, pisoVisto = Infinity, tGesto = -1e9;
  let solidosDe = null, pisoSolidos = -Infinity; const P3 = [0, 0, 0];
  controles.zoomToCursor = true;
  // paneo: clic derecho o Shift con el mouse; con el dedo no (el segundo dedo solo acerca). Fase de captura: corre antes
  // que el pointerdown de OrbitControls en el mismo lienzo.
  lienzo.addEventListener("pointerdown", (ev) => { controles.enablePan = ev.pointerType === "mouse"; }, { capture: true });
  const pos = new THREE.Vector3(1e9, 0, 0);

  function limites() {
    controles.maxDistance = Math.max(controles.minDistance * 2, lejos() * margen);
  }
  // cuántas caras de frente cruza el rayo de a hacia b
  function cruces(a, b, lista) {
    w.subVectors(b, a); const d = w.length();
    rc.set(a, w.divideScalar(d)); rc.near = 0; rc.far = d;
    return rc.intersectObjects(lista, false).length;
  }
  // dentro de una pieza cerrada: hacia afuera hay una cara más viendo hacia afuera que hacia la cámara (en 3 direcciones)
  function dentro(lista = mallas(), p = camara.position) {
    if (!lista.length) return false;
    for (const d of DIRS) { v.copy(p).addScaledVector(d, 4); if (cruces(v, p, lista) <= cruces(p, v, lista)) return false; }
    return true;
  }
  // pegada: lo primero que ve al frente está a menos de `pegado` metros
  function pegada(lista = mallas()) {
    if (!lista.length) return false;
    camara.getWorldDirection(w);
    rc.set(camara.position, w); rc.near = 0; rc.far = pegado;
    return rc.intersectObjects(lista, false).length > 0;
  }
  // para las pruebas: una pose con la cámara dentro de una pieza cerrada (si la hay) y otra pegada a una pieza
  function posesDePrueba() {
    const lista = mallas(), b = new THREE.Box3(), c = new THREE.Vector3(), r2 = new THREE.Raycaster(), R = { dentro: null, pegada: null };
    for (const m of lista) {                               // las mallas son de una cara: se entra por arriba y por abajo
      b.setFromObject(m); if (b.isEmpty()) continue;
      const grande = b.max.x - b.min.x > 0.03 && b.max.z - b.min.z > 0.03;
      b.getCenter(c);
      r2.set(c.clone().setY(b.max.y + 0.05), new THREE.Vector3(0, -1, 0)); const h1 = r2.intersectObject(m, false)[0];
      r2.set(c.clone().setY(b.min.y - 0.05), new THREE.Vector3(0, 1, 0)); const h2 = r2.intersectObject(m, false)[0];
      if (!h1) continue;
      if (!R.pegada && grande) R.pegada = { p: [h1.point.x + 0.0005, h1.point.y + 0.012, h1.point.z], t: [h1.point.x, h1.point.y - 0.2, h1.point.z] };
      if (!R.dentro && h2 && h1.point.y - h2.point.y > 0.004) {
        const p = h1.point.clone().lerp(h2.point, 0.5);
        if (dentro(lista, p)) R.dentro = { p: p.toArray(), t: [p.x + 0.1, p.y - 0.08, p.z + 0.08] };
      }
      if (R.dentro && R.pegada) break;
    }
    return R;
  }
  const libreEn = (x, y) => !!libre({ clientX: x, clientY: y });
  const distancia = () => camara.position.distanceTo(controles.target);
  function revisar(t) {
    if (marco) seguirMarco(t);
    if (viaje) { pasoViaje(t); return; }
    // acercar al cursor y desplazar mueven el punto que se mira: nunca sale de la caja de toda la pieza (holgura del 10 %).
    // Siempre, no solo con activo(): mientras se arrastra, la página suele tener un gesto abierto (activo() da falso).
    // Hacia abajo, un gesto no baja el punto que se mira de lo más bajo de las mallas (16 dic: pellizcar cerca de la
    // orilla de abajo lo bajaba por debajo de la mesa y la cámara se iba tras él, sin rescate; lo halló probar-mono.mjs).
    // Pero la pieza sí puede mirar más abajo (18 dic, regresión que halló C): la mesa no está en mallas() y las vistas del
    // mechero y de la balanza miran hacia ella. El piso es lo más bajo entre las mallas y lo que la pieza puso por su
    // cuenta (al cargar, en sus vistas, en Guíame): `pisoVisto` solo baja cuando no hubo gesto en el último 0.6 s.
    if (!enGesto && t - tGesto > 600 && Number.isFinite(controles.target.y)) pisoVisto = Math.min(pisoVisto, controles.target.y);
    if (t - tCaja > 2000) { tCaja = t; caja.makeEmpty(); for (const m of mallas()) caja.expandByObject(m); if (!caja.isEmpty()) { suelo = caja.min.y; caja.expandByScalar(caja.getSize(v).length() * 0.1); } else suelo = -Infinity; }
    // una malla con un número roto (NaN en su giro) no debe contagiar al punto que se mira: esa vuelta no hay caja
    if (!caja.isEmpty() && !(Number.isFinite(caja.min.lengthSq()) && Number.isFinite(caja.max.lengthSq()))) { caja.makeEmpty(); suelo = -Infinity; C.cajasRotas++; }
    // el piso se pone en cada cuadro (no cada 2 s con la caja): una vista nueva de la pieza vale desde su primer cuadro
    if (!caja.isEmpty()) { bajo.copy(caja.min); bajo.y = Math.max(bajo.y, Math.min(suelo, pisoVisto)); controles.target.clamp(bajo, caja.max); }
    // con formas declaradas: la cámara no entra en ningún sólido ni baja de la mesa (también a medio gesto)
    if (solidosDe) {
      let l = null; try { l = solidosDe(); } catch { /* la página falló: este cuadro no se revisa */ }
      if (Array.isArray(l)) {
        P3[0] = camara.position.x; P3[1] = camara.position.y; P3[2] = camara.position.z;
        if (sacarPunto(P3, Math.max(0.012, (camara.near || 0.01) * 1.5), l, pisoSolidos)) { camara.position.set(P3[0], P3[1], P3[2]); camara.lookAt(controles.target); C.sacadas++; cambio(); }
      }
    }
    if (enGesto || !activo() || t - tRev < 220) return;
    tRev = t;
    if (pos.distanceToSquared(camara.position) < 1e-10 && !malas) return;      // quieta y ya revisada
    pos.copy(camara.position);
    const lista = mallas();
    if (bajoLaMesa() || dentro(lista) || pegada(lista)) { if (++malas >= 2) { malas = 0; C.rescates++; volver(); } } else malas = 0;
  }
  // bajo la mesa: la cámara quedó más abajo que lo más bajo de toda la pieza (desde ahí no se ve nada: las mallas son de una cara)
  const bajoLaMesa = () => camara.position.y < suelo - 1e-4;
  // el pellizco mueve la cámara entre dos cuadros: la página pregunta `controles.update()`, sale «no cambió» y no se dibujaba (25 dic, lo halló C en la balanza)
  controles.addEventListener("change", () => { cambio(); if (dVista !== null) acercado(); });
  // al acercarse, el renglón gris de ayuda (#pista) caía encima de la pieza y no se leía ninguno de los dos (lo vio G): se esconde mientras la vista esté
  // más cerca que donde empezó, y vuelve al alejarse o al elegir una vista. Girar no lo esconde. La regla está en demo.css
  let dVista = /** @type {number | null} */ (null);
  const marcaCerca = (/** @type {boolean} */ si) => { const e = /** @type {HTMLElement | null} */ (lienzo.closest(".escena")); if (e) e.toggleAttribute("data-cerca", si); };
  const acercado = () => marcaCerca(dVista !== null && distancia() < dVista * 0.92), otraVista = () => { dVista = null; marcaCerca(false); };
  document.addEventListener("click", (ev) => { if (/** @type {Element} */ (ev.target).closest?.("#vistas button")) otraVista(); });
  controles.addEventListener("start", () => { dVista ??= distancia(); enGesto = true; viaje = null; tGesto = performance.now(); });
  controles.addEventListener("end", () => { enGesto = false; pos.set(1e9, 0, 0); tGesto = performance.now(); });

  // doble toque: dos toques cortos, cerca uno del otro, con un solo dedo y sin arrastrar
  const dedos = new Set();
  let abajo = null, ultimo = null;
  lienzo.addEventListener("pointerdown", (ev) => {
    dedos.add(ev.pointerId);
    abajo = dedos.size === 1 ? { x: ev.clientX, y: ev.clientY, t: performance.now(), id: ev.pointerId } : null;
    if (dedos.size > 1) ultimo = null;
  });
  const fuera = (ev) => { dedos.delete(ev.pointerId); if (abajo?.id === ev.pointerId) abajo = null; };
  lienzo.addEventListener("pointercancel", fuera);
  lienzo.addEventListener("pointerup", (ev) => {
    const a = abajo; fuera(ev);
    const t = performance.now();
    if (!a || a.id !== ev.pointerId || t - a.t > 300 || Math.hypot(ev.clientX - a.x, ev.clientY - a.y) > 10) { ultimo = null; return; }
    const mouse = ev.pointerType === "mouse";
    if (ultimo && t - ultimo.t < 380 && Math.hypot(ev.clientX - ultimo.x, ev.clientY - ultimo.y) < 36) {
      ultimo = null;
      if (mano?.ocupada()) return;                                       // con algo en la mano, el doble toque es suyo (soltar)
      // se decide al terminar el evento: la página suelta su propio gesto en este mismo pointerup
      if (!mouse && sel) { soltarSel(); return; }                        // otro doble toque suelta lo seleccionado
      if (!mouse && agarra(ev.clientX, ev.clientY)) { seleccionar(ev.clientX, ev.clientY); return; }
      const o = mouse ? objetoEn(ev.clientX, ev.clientY) : null;
      if (o || libre(ev)) setTimeout(() => { if (activo() === false) return; if (o) encuadrarObjeto(o); else { C.dobles++; volver(); } }, 0);
      return;
    }
    ultimo = { x: ev.clientX, y: ev.clientY, t };
  });

  // ---- agarrar cosas chicas con el dedo (14 dic, Gato: el arrastre se lo llevaba la cámara; el cerillo y el alambre del
  // mechero no se agarraban). Todo en fase de captura de la ventana, antes que la página y OrbitControls:
  //  · el dedo que baja a menos de RADIO px de algo que se agarra (no libre y fuera de «Conocer») lo agarra: la página
  //    recibe el toque corrido hasta la pieza y todo el gesto con la misma corrida (la pieza apaga la cámara al agarrar);
  //  · doble toque sobre algo que se agarra lo selecciona (resaltado): el siguiente arrastre, empiece donde empiece, lo
  //    mueve; otro doble toque o un toque fuera lo suelta.
  // Solo con el dedo (el mouse atina) y solo eventos de verdad (los reenvíos de dedos.js pasan tal cual).
  const RADIO = 20, matSel = materialRealce("#2f7fd0");
  const enConocer = () => document.getElementById("b-conocer")?.getAttribute("aria-pressed") === "true";
  const enLienzo = (x, y) => document.elementFromPoint(x, y) === lienzo;
  const agarra = (x, y) => !enConocer() && !libreEn(x, y);
  let G = null, sel = null;                             // G: el gesto que el kit corre { ev0, dx, dy, espera }
  // D0: el primer dedo cayó directo sobre algo que se agarra y la página lo tomó { ev0, movio }. Si llega un segundo dedo
  // antes de que arrastre, es un pellizco: los dos dedos son de la cámara (23 dic: con los dos dedos sobre la balanza de
  // la separación no acercaba; la página se quedaba con el primero y con la cámara apagada). La página lo suelta con el
  // pointercancel y, mientras C.pasando() es true, no debe tomar los dos pointerdown que se le reenvían a OrbitControls.
  // Excepción: donde el pellizco es de la pieza (dosDedosDePieza(ev) → true), no se toca nada.
  let D0 = null, pasando = false;
  const abajoT = new Set();
  function cerca(x, y) {                                // el punto más cercano que se agarra, a RADIO px o menos
    for (let r = 5; r <= RADIO; r += 5) for (let a = 0; a < 12; a++) {
      const px = x + r * Math.cos(a * Math.PI / 6), py = y + r * Math.sin(a * Math.PI / 6);
      if (enLienzo(px, py) && agarra(px, py)) return [px, py];
    }
    return null;
  }
  function enviar(tipo, ev, x, y, hora = ev.timeStamp) {
    const e = new PointerEvent(tipo, { pointerId: ev.pointerId, pointerType: ev.pointerType, isPrimary: ev.isPrimary, clientX: x, clientY: y,
      button: ev.button, buttons: tipo === "pointerup" || tipo === "pointercancel" ? 0 : 1, pressure: ev.pressure, width: ev.width, height: ev.height,
      bubbles: true, cancelable: true, composed: true });
    Object.defineProperty(e, "timeStamp", { value: hora });   // la velocidad (raspar) se mide con la hora del dedo
    lienzo.dispatchEvent(e);
  }
  const corta = (ev) => { ev.stopImmediatePropagation(); if (ev.cancelable) ev.preventDefault(); };
  const deDedo = (ev) => ev.isTrusted && ev.pointerType !== "mouse";
  function soltarSel() { if (!sel) return; for (const h of sel.hulls) h.removeFromParent(); sel = null; cambio(); }
  function seleccionar(x, y) {
    const r = lienzo.getBoundingClientRect();
    rc.near = 0; rc.far = Infinity; rc.setFromCamera(new THREE.Vector2((x - r.left) / r.width * 2 - 1, -(y - r.top) / r.height * 2 + 1), camara);
    const h = rc.intersectObjects(mallas(), false)[0]; if (!h) return;
    soltarSel();
    const o = objetoDe(h.object);
    sel = { o, malla: h.object, local: h.object.worldToLocal(h.point.clone()), hulls: [] };
    o.traverse((m) => { if (m.isMesh && m.visible && m.material?.visible !== false && m.raycast === THREE.Mesh.prototype.raycast) sel.hulls.push(contorno(m, 0.0018, matSel)); });
    for (const hl of sel.hulls) hl.renderOrder = 3;
    C.selecciones++; cambio();
  }
  function ancla() {                                    // dónde está en pantalla el punto que se seleccionó
    const p = sel.malla.localToWorld(sel.local.clone()).project(camara), r = lienzo.getBoundingClientRect();
    return p.z > 1 ? null : [r.left + (p.x + 1) / 2 * r.width, r.top + (1 - p.y) / 2 * r.height];
  }
  addEventListener("pointerdown", (ev) => {
    if (!deDedo(ev)) return;
    abajoT.add(ev.pointerId);
    if (ev.target !== lienzo) return;
    if (mano?.atiende(ev)) return;                      // kit/maitl.js: ese dedo es de la mano
    if (abajoT.size === 1) D0 = null;
    if (abajoT.size > 1 && D0) {
      const d = D0; D0 = null;
      if (!d.movio && !dosDedosDePieza(ev)) {
        corta(ev);
        enviar("pointercancel", d.ev0, d.ev0.clientX, d.ev0.clientY);
        pasando = true;
        try { enviar("pointerdown", d.ev0, d.ev0.clientX, d.ev0.clientY); enviar("pointerdown", ev, ev.clientX, ev.clientY); } finally { pasando = false; }
        C.pellizcos++;
      }
      return;
    }
    if (abajoT.size > 1) {                              // segundo dedo: es de la cámara (dedos.js)
      // si el primero aún no arrastraba es un pellizco (bajan casi juntos): la pieza lo suelta y la cámara lo recibe donde está
      if (G && !G.espera && !G.movio) enviar("pointercancel", G.ev0, G.ev0.clientX + G.dx, G.ev0.clientY + G.dy);
      // 24 dic: este reenvío también va con «pasando», para que la página no vuelva a tomar la pieza con el primer dedo
      // y el segundo dedo también: si no, la página toma con él la pieza que tiene debajo y apaga la cámara (probeta)
      if (G && (G.espera || !G.movio)) { const g = G; G = null; corta(ev); pasando = true; try { enviar("pointerdown", g.ev0, g.ev0.clientX, g.ev0.clientY); enviar("pointerdown", ev, ev.clientX, ev.clientY); } finally { pasando = false; } C.pellizcos++; }
      return;
    }
    const x = ev.clientX, y = ev.clientY;
    if (agarra(x, y)) { D0 = { ev0: ev, movio: false }; return; }   // ya está encima: la página lo agarra
    const p = cerca(x, y);
    if (p) { corta(ev); C.agarres++; G = { ev0: ev, dx: p[0] - x, dy: p[1] - y, espera: false }; enviar("pointerdown", ev, p[0], p[1]); return; }
    // con algo seleccionado, el dedo que baja en otro lado lo mueve si arrastra; si solo toca, lo suelta
    if (sel) { corta(ev); G = { ev0: ev, dx: 0, dy: 0, espera: true }; }
  }, true);
  addEventListener("pointermove", (ev) => {
    if (D0 && ev.pointerId === D0.ev0.pointerId && deDedo(ev) && Math.hypot(ev.clientX - D0.ev0.clientX, ev.clientY - D0.ev0.clientY) > 6) D0.movio = true;
    if (!G || !deDedo(ev) || ev.pointerId !== G.ev0.pointerId) return;
    corta(ev);
    if (!G.movio && Math.hypot(ev.clientX - G.ev0.clientX, ev.clientY - G.ev0.clientY) > 6) G.movio = true;
    if (G.espera) {
      if (Math.hypot(ev.clientX - G.ev0.clientX, ev.clientY - G.ev0.clientY) <= 6) return;
      const a = sel && ancla(); if (!a) { G = null; return; }
      G.espera = false; G.dx = a[0] - G.ev0.clientX; G.dy = a[1] - G.ev0.clientY; C.agarres++;
      enviar("pointerdown", G.ev0, a[0], a[1], ev.timeStamp);
    }
    enviar("pointermove", ev, ev.clientX + G.dx, ev.clientY + G.dy);
  }, true);
  const arriba = (ev) => {
    if (!deDedo(ev)) return;
    abajoT.delete(ev.pointerId);
    if (D0 && ev.pointerId === D0.ev0.pointerId) D0 = null;
    if (!G || ev.pointerId !== G.ev0.pointerId) return;
    corta(ev);
    const g = G; G = null;
    if (g.espera) { if (ev.type === "pointerup") soltarSel(); return; }   // un toque fuera suelta la selección
    enviar(ev.type, ev, ev.clientX + g.dx, ev.clientY + g.dy);
  };
  addEventListener("pointerup", arriba, true);
  addEventListener("pointercancel", arriba, true);

  // ---- doble clic: el objeto bajo el cursor (el modelo entero de la mesa, p. ej. la balanza; en una pieza sola, la parte)
  const caja2 = new THREE.Box3(), tam = (o) => (caja2.setFromObject(o).isEmpty() ? 0 : caja2.getSize(v).length());
  function objetoDe(m) {
    caja2.makeEmpty(); for (const x of mallas()) caja2.expandByObject(x);
    const total = caja2.isEmpty() ? 0 : caja2.getSize(v).length();
    let o = m;
    while (o.parent && !o.parent.isScene) o = o.parent;                          // el modelo: hijo directo de la escena
    if (total && tam(o) > total * 0.6) { o = m; while (o.parent && !o.parent.isScene && tam(o.parent) < total * 0.3) o = o.parent; }
    return o;
  }
  function objetoEn(x, y) {
    const r = lienzo.getBoundingClientRect();
    rc.near = 0; rc.far = Infinity;
    rc.setFromCamera(new THREE.Vector2((x - r.left) / r.width * 2 - 1, -(y - r.top) / r.height * 2 + 1), camara);
    const h = rc.intersectObjects(mallas(), false)[0];
    return h ? objetoDe(h.object) : null;
  }
  // viaje corto del kit (doble clic): posición y punto que se mira, con salida suave; lo corta cualquier gesto
  function pasoViaje(t) {
    const V = viaje; if (V.inicio == null) V.inicio = t;
    const k = V.dur ? Math.min(1, (t - V.inicio) / V.dur) : 1, e = 1 - Math.pow(1 - k, 3);
    camara.position.lerpVectors(V.p0, V.p, e); controles.target.lerpVectors(V.t0, V.t, e); camara.lookAt(controles.target);
    if (k >= 1) { viaje = null; quitarInercia(controles); }
    cambio();
  }
  function encuadrarObjeto(o) {
    const P = verTodo({ objetos: [o], margen: 0.8 }); if (!P) return;
    const d = Math.max(P.d, controles.minDistance * 1.02), u = camara.position.clone().sub(controles.target).normalize();
    C.encuadres++;
    ir({ p: P.t.clone().addScaledVector(u, d), t: P.t });
  }
  // la página lo cuenta como un movimiento del alumno (start/end, como un gesto): si no, su «Ver todo» automático lo deshace
  function ir(P, dur = 450) { controles.dispatchEvent({ type: "start" }); controles.dispatchEvent({ type: "end" }); viaje = { p0: camara.position.clone(), t0: controles.target.clone(), p: P.p.clone(), t: P.t.clone(), inicio: null, dur }; cambio(); }
  function pantallaDe(o) {
    const r = lienzo.getBoundingClientRect(); let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    camara.updateMatrixWorld();
    for (const e of esquinasDe([o])) { esq.copy(e).project(camara); const x = r.left + (esq.x + 1) / 2 * r.width, y = r.top + (1 - esq.y) / 2 * r.height;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    return [x0, y0, x1, y1];
  }

  // ---- «Ver todo» encuadra todo: las 8 esquinas de la caja de cada pieza, dentro de la franja libre
  const cam2 = new THREE.PerspectiveCamera(), esq = new THREE.Vector3(), cj = new THREE.Box3();
  function franjaCon(evitar = []) {
    const r = lienzo.getBoundingClientRect(), f = medirMarco() || { a: 0, b: r.height, i: 0 };
    for (const sel of evitar) for (const el of document.querySelectorAll(sel)) {
      if (el.hidden || el.closest("[hidden]")) continue;
      const q = el.getBoundingClientRect(); if (!q.width || !q.height || q.bottom <= r.top || q.top >= r.bottom || q.left >= r.right || q.right <= r.left) continue;   // en PC vive en la hoja derecha, fuera del lienzo: no estorba
      if ((q.top + q.bottom) / 2 < r.top + r.height / 2) f.a = Math.max(f.a, q.bottom - r.top + 6); else f.b = Math.min(f.b, q.top - r.top - 6);
    }
    return f.b - f.a < r.height * 0.3 ? { a: 0, b: r.height, i: f.i } : f;
  }
  const esquinasDe = (objetos) => {
    const out = [];
    for (const o of objetos) { if (!o) continue; cj.setFromObject(o); if (cj.isEmpty()) continue;
      for (let i = 0; i < 8; i++) out.push(new THREE.Vector3(i & 1 ? cj.max.x : cj.min.x, i & 2 ? cj.max.y : cj.min.y, i & 4 ? cj.max.z : cj.min.z)); }
    return out;
  };
  function verTodo({ objetos = mallas(), dir = null, margen = 0.92, evitar = [] } = {}) {
    const es = esquinasDe(objetos); if (!es.length) return null;
    const todo = new THREE.Box3().setFromPoints(es), t = todo.getCenter(new THREE.Vector3());
    const u = dir ? new THREE.Vector3(...dir).normalize() : camara.position.clone().sub(controles.target).normalize();
    const W = lienzo.clientWidth, H = lienzo.clientHeight, f = franjaCon(evitar), hf = Math.max(1, f.b - f.a);
    cam2.fov = camara.fov; cam2.aspect = Math.max(1, W - (marco ? f.i : 0)) / hf; cam2.near = 0.005; cam2.far = 50; cam2.updateProjectionMatrix();
    // el centro de lo que se ve no siempre es el centro de la caja (perspectiva): se corrige el punto que se mira
    const pose = (c) => {
      const cabe = (d) => { cam2.position.copy(c).addScaledVector(u, d); cam2.lookAt(c); cam2.updateMatrixWorld();
        return es.every((e) => { esq.copy(e).project(cam2); return esq.z < 1 && Math.abs(esq.x) <= margen && Math.abs(esq.y) <= margen; }); };
      let a = 0.02, b = 20;
      for (let k = 0; k < 36; k++) { const m = (a + b) / 2; if (cabe(m)) b = m; else a = m; }
      cabe(b);
      return b;
    };
    let c = t.clone(), d = pose(c);
    for (let k = 0; k < 4; k++) {                         // centrar la silueta en la franja y volver a medir
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (const e of es) { esq.copy(e).project(cam2); x0 = Math.min(x0, esq.x); x1 = Math.max(x1, esq.x); y0 = Math.min(y0, esq.y); y1 = Math.max(y1, esq.y); }
      const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
      if (Math.abs(mx) < 0.01 && Math.abs(my) < 0.01) break;
      const alto = 2 * Math.tan(THREE.MathUtils.degToRad(cam2.fov) / 2) * d;
      const der = new THREE.Vector3().setFromMatrixColumn(cam2.matrixWorld, 0), arr = new THREE.Vector3().setFromMatrixColumn(cam2.matrixWorld, 1);
      c.addScaledVector(der, mx * alto * cam2.aspect / 2).addScaledVector(arr, my * alto / 2);
      d = pose(c);
    }
    // la cámara de verdad no proyecta en f sino en su propia franja: todo el lienzo sin marco, o la franja del marco (sin
    // `evitar`). Si f es más chica, se aleja en proporción y el punto que se mira se corre para que la silueta caiga en f.
    // 13 dic: con marco se medía con f pero se centraba en la franja del marco; a 360 px la caja de cerillos del mechero
    // quedaba bajo el chip «Prepárate».
    const g = marco ? (medirMarco() || { a: 0, b: H }) : { a: 0, b: H }, hg = Math.max(1, g.b - g.a);
    if (Math.abs(f.a - g.a) > 0.5 || Math.abs(f.b - g.b) > 0.5) {
      d = d * hg / hf;
      const arr = new THREE.Vector3().setFromMatrixColumn(cam2.matrixWorld, 1), alto = 2 * Math.tan(THREE.MathUtils.degToRad(camara.fov) / 2) * d;
      c.addScaledVector(arr, ((f.a + f.b) / 2 - (g.a + g.b) / 2) / hg * alto);
    }
    if (d * 1.02 > controles.maxDistance) controles.maxDistance = d * 1.05;
    return { p: c.clone().addScaledVector(u, d), t: c, d };
  }
  // piezas cortadas por la orilla del lienzo o tapadas por un panel, con la cámara como está (pruebas)
  function cortadas({ objetos = mallas(), evitar = [], holgura = 2 } = {}) {
    const r = lienzo.getBoundingClientRect(), f = franjaCon(evitar), mal = [];
    camara.updateMatrixWorld();
    for (const o of objetos) {
      if (!o) continue;
      for (const e of esquinasDe([o])) {
        esq.copy(e).project(camara);
        const x = (esq.x + 1) / 2 * r.width, y = (1 - esq.y) / 2 * r.height;
        if (esq.z > 1 || x < (marco ? f.i : 0) - holgura || x > r.width + holgura || y < f.a - holgura || y > f.b + holgura) { mal.push(o.name || "(sin nombre)"); break; }
      }
    }
    return mal;
  }

  limites();
  return Object.assign(C, { limites, revisar, sinMarco, dentro, pegada, bajoLaMesa, suelo: () => suelo, posesDePrueba, libreEn, distancia, marco: () => ({ a: M.a, b: M.b, i: M.i }), medirMarco, verTodo, cortadas,
    mallas, objetoDe, objetoEn, pantallaDe, ir, viajando: () => !!viaje, seleccion: () => sel?.o.name ?? null, soltarSeleccion: soltarSel,
    redibujar: () => cambio(), pasando: () => pasando, conMano: (m) => { mano = m; }, conSolidos: (f, pisoY) => { solidosDe = typeof f === "function" ? f : null; pisoSolidos = typeof pisoY === "number" ? pisoY : -Infinity; } });
}

const esfera = new THREE.Spherical(), brazo = new THREE.Vector3();
export function orbitar(camara, controles, dAz = 0, dPolar = 0, escala = 1) {
  if (![dAz, dPolar, escala].every(Number.isFinite) || escala <= 0) return;
  esfera.setFromVector3(brazo.copy(camara.position).sub(controles.target));
  esfera.theta += dAz;
  esfera.phi = Math.min(Math.min(controles.maxPolarAngle ?? Math.PI, Math.PI - 0.01), Math.max(Math.max(controles.minPolarAngle ?? 0, 0.01), esfera.phi + dPolar));
  esfera.radius = Math.min(controles.maxDistance ?? Infinity, Math.max(controles.minDistance ?? 0, esfera.radius * escala));
  camara.position.copy(controles.target).add(brazo.setFromSpherical(esfera));
  camara.lookAt(controles.target);
}

// la inercia del dedo (OrbitControls con amortiguación) sigue empujando la cámara después de un viaje o de «Ver todo»:
// se gasta de una vez sin amortiguar y se regresa la cámara adonde estaba
export function quitarInercia(controles) {
  const cam = controles.object, p = cam.position.clone(), t = controles.target.clone(), am = controles.enableDamping;
  controles.enableDamping = false; controles.update();
  cam.position.copy(p); controles.target.copy(t); controles.update(); cam.lookAt(t);
  controles.enableDamping = am;
}

// encuadre que deja completas unas piezas (p. ej. todos los controles de la vista de cerca), mida lo que mida el lienzo:
// mirando desde `dir`, la distancia mínima a la que las 8 esquinas de su caja caben en `margen` del lienzo (1 = orilla)
const camPrueba = new THREE.PerspectiveCamera();
export function encuadrar(camara, objetos, dir, margen = 0.9) {
  const caja = new THREE.Box3();
  for (const o of objetos) if (o) caja.expandByObject(o);
  if (caja.isEmpty()) return null;
  const t = caja.getCenter(new THREE.Vector3()), u = new THREE.Vector3(...dir).normalize(), esquinas = [];
  for (let i = 0; i < 8; i++) esquinas.push(new THREE.Vector3(i & 1 ? caja.max.x : caja.min.x, i & 2 ? caja.max.y : caja.min.y, i & 4 ? caja.max.z : caja.min.z));
  camPrueba.fov = camara.fov; camPrueba.aspect = camara.aspect; camPrueba.near = 0.005; camPrueba.far = 20; camPrueba.updateProjectionMatrix();
  const v = new THREE.Vector3();
  const cabe = (d) => {
    camPrueba.position.copy(t).addScaledVector(u, d); camPrueba.lookAt(t); camPrueba.updateMatrixWorld();
    return esquinas.every((e) => { v.copy(e).project(camPrueba); return v.z < 1 && Math.abs(v.x) <= margen && Math.abs(v.y) <= margen; });
  };
  let a = 0.02, b = 5;
  for (let k = 0; k < 32; k++) { const m = (a + b) / 2; if (cabe(m)) b = m; else a = m; }
  return { p: t.clone().addScaledVector(u, b), t, d: b };
}

// ---- los ojos del personaje (27 dic, Gato: «mirar desde los ojos del personaje y usar sus manos»). La cabeza se mueve; el ángulo no cambia: acercarse
// es acercar la cabeza, nunca un zoom, y el horizonte queda derecho. Cada cuadro es una pose escrita como dato:
//   crearOjos({ camara, controles, lienzo, cuadros: { luz: { p: [x, y, z], t: [x, y, z], corre: [0, 0] } }, dePie: "llegas",
//     ocupado(): hay un dedo abajo en un objeto · reducido(): «menos movimiento»,
//     cerca: { gotero: [{ id: "gota", punto: [x, y, z] o función, direccion: [x, y, z], distancia: 0.2, … }] }, cambio })
//   corre: cuánto se recorre la imagen, en partes de la pantalla (0.08: 8 % a la derecha; el segundo, hacia abajo)
//   O.ir("luz", { dur, al }) → la cabeza va (0.5 s). NUNCA con el dedo abajo en un objeto: espera a que se levante; si el dedo baja a medio camino, se detiene ahí
//   O.paso(t) en cada cuadro → true si se movió · O.dibujado() después de dibujar (con «menos movimiento» funde un cuadro en el otro en 0.25 s)
//   regresaA(): a qué cuadro vuelve después de ver de cerca (sin ella, al de antes) · proyecta(): la página encuadra por su cuenta (y llama a O.proyectar cuando le toca)
//   O.proyectar(ladoPx) pone el ángulo y lo recorrido · O.verTodo() lo pone de pie · O.girado: el alumno giró la vista (ahí sale «Ver todo»)
// «De cerca», para lo delicado de cualquier pieza: solo se declara a dónde se va (`punto`), desde dónde se mira (`direccion`) y a qué distancia.
//   O.llevar(t, { id, x, z } o null, dedo) en cada cuadro: al levantar el dedo donde se usa, los ojos se acercan y la cosa SIGUE en la mano;
//   O.enCerca() → "gota" cuando ya se ve de cerca (Soltar se pone azul). Lo importante pasa después, y la vista regresa sola a los 1.5 s.
//   Opcionales de cada lugar: `lugar` (dónde se usa, si no es el punto que se mira), `corre`, `entra`/`sale` (m), `hecho()` (si no se suelta: el gotero).
//   mueve(): en cada cuadro del viaje, en vez de cambio() (sin ella, la misma). Solo se mueve la cámara: basta con volver a dibujar. cambio() llega al salir
//   y al llegar. 1 ene: en el microscopio, cambio() pone al día toda la interfaz; repetirlo en cada cuadro trababa todos los viajes en un celular sencillo.
export const OJOS = { grados: 46, viaje_ms: 500, funde_ms: 250, cerca_ms: 700, resultado_ms: 1500, entra_m: 0.045, sale_m: 0.085 };

/** @param {Record<string, any>} o */
export function crearOjos({ camara, controles, lienzo, cuadros = {}, dePie = Object.keys(cuadros)[0], ocupado = () => false, reducido = () => false, cerca = {}, regresaA = null, proyecta = null, cambio = () => {}, mueve = cambio }) {
  const vec = (/** @type {any} */ q) => { const r = typeof q === "function" ? q() : q; return Array.isArray(r) ? new THREE.Vector3(...r) : r.clone(); };
  const pose = (/** @type {any} */ que) => { let c = typeof que === "string" ? cuadros[que] : que; if (typeof c === "function") c = c(); if (!c) throw new Error(`ojos: no hay cuadro «${que}»`); return { id: typeof que === "string" ? que : c.id || "", p: vec(c.p), t: vec(c.t), corre: [...(c.corre || [0, 0])] }; };
  let viaje = /** @type {any} */ (null), espera = /** @type {any} */ (null), funde = /** @type {any} */ (null), velo = /** @type {HTMLCanvasElement | null} */ (null), lado = 0;
  // el tamaño del lienzo se guarda: preguntarlo a medio viaje obliga al navegador a acomodar la página en cada cuadro
  const mide = { w: 0, h: 0 }, olvida = () => { mide.w = 0; }; globalThis.addEventListener?.("resize", olvida); if (typeof ResizeObserver !== "undefined" && lienzo instanceof Element) new ResizeObserver(olvida).observe(lienzo);
  const corre = [0, 0], CE = { en: "", ya: "", id: "", antes: "", hecho: 0, vio: false };
  const O = { actual: "", girado: false, viajes: 0, detenidos: 0, corre, ir, paso, dibujado, proyectar, poner, detener, verTodo, llevar, viajando: () => !!viaje || !!espera || !!funde, pendiente: () => espera?.P.id ?? null,
    enCerca: () => (CE.en && !viaje && !espera && !funde ? CE.en : ""), cerca: CE, alejarse };

  function poner(/** @type {any} */ que) { const P = pose(que); aplicar(P.p, P.t, P.corre); O.actual = P.id; O.girado = false; viaje = espera = funde = null; quitarInercia(controles); camara.position.copy(P.p); controles.target.copy(P.t); camara.lookAt(P.t); cambio(); }
  function aplicar(/** @type {any} */ p, /** @type {any} */ t, /** @type {number[]} */ c) { camara.position.copy(p); controles.target.copy(t); camara.up.set(0, 1, 0); camara.lookAt(t); if (c[0] !== corre[0] || c[1] !== corre[1]) { corre[0] = c[0]; corre[1] = c[1]; (proyecta || proyectar)(); } }
  /** el ángulo es siempre el mismo, a lo alto de la pantalla. `px`: lo que ocupa a la izquierda la columna que se lee, en PC */
  function proyectar(px = lado) {
    lado = px; if (!mide.w || !mide.h) { mide.w = lienzo.clientWidth; mide.h = lienzo.clientHeight; } const W = mide.w, H = mide.h; if (!W || !H) return;
    camara.fov = OJOS.grados; camara.aspect = W / H; const x = -corre[0] * W - lado / 2, y = -corre[1] * H;
    if (Math.abs(x) < 0.01 && Math.abs(y) < 0.01) camara.clearViewOffset(); else camara.setViewOffset(W, H, x, y, W, H);
    camara.updateProjectionMatrix(); (viaje ? mueve : cambio)();
  }
  /** @param {any} que @param {{ dur?: number, al?: () => void }} [o] */
  function ir(que, { dur = OJOS.viaje_ms, al } = {}) {
    const P = pose(que), viejo = viaje?.al || espera?.al || funde?.al; viaje = espera = funde = null; viejo?.();      // un viaje nuevo no deja colgado al anterior
    if (ocupado()) { espera = { P, dur, al }; return false; }
    empezar(P, dur, al); return true;
  }
  function empezar(/** @type {any} */ P, /** @type {number} */ dur, /** @type {any} */ al) {
    O.viajes++; O.actual = P.id; O.girado = false; cambio();
    if (dur && reducido()) { funde = { P, al }; return; }
    if (!dur) { poner(P); al?.(); return; }
    viaje = { P, dur, al, p0: camara.position.clone(), t0: controles.target.clone(), c0: [...corre], inicio: null };
  }
  const vp = new THREE.Vector3(), vt = new THREE.Vector3();
  function paso(/** @type {number} */ t) {
    if (espera && !ocupado()) { const e = espera; espera = null; empezar(e.P, e.dur, e.al); }
    if (!viaje) return false;
    if (ocupado()) { espera = { P: viaje.P, dur: viaje.dur, al: viaje.al }; viaje = null; O.detenidos++; return false; }      // el dedo bajó en un objeto: la cabeza se queda quieta y sigue al levantarlo
    if (viaje.inicio === null) viaje.inicio = t;
    const V = viaje, k = Math.min(1, (t - V.inicio) / V.dur), e = k * k * k * (k * (6 * k - 15) + 10);
    aplicar(vp.lerpVectors(V.p0, V.P.p, e), vt.lerpVectors(V.t0, V.P.t, e), [V.c0[0] + (V.P.corre[0] - V.c0[0]) * e, V.c0[1] + (V.P.corre[1] - V.c0[1]) * e]);
    if (k >= 1) { viaje = null; quitarInercia(controles); camara.position.copy(V.P.p); controles.target.copy(V.P.t); camara.lookAt(V.P.t); V.al?.(); cambio(); } else mueve();
    return true;
  }
  /** «menos movimiento»: lo que se veía se queda encima y se va en 0.25 s; la cámara ya está en su lugar. Va justo después de dibujar, cuando el lienzo todavía tiene la imagen */
  function dibujado() {
    if (!funde) return; const F = funde; if (ocupado()) { espera = { P: F.P, dur: OJOS.viaje_ms, al: F.al }; funde = null; return; }
    if (!velo) { velo = document.createElement("canvas"); velo.className = "ojos-velo"; velo.setAttribute("aria-hidden", "true"); velo.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"; }
    if (lienzo.parentElement && velo.parentElement !== lienzo.parentElement) lienzo.after(velo);
    velo.width = lienzo.width; velo.height = lienzo.height; velo.getContext("2d")?.drawImage(lienzo, 0, 0);
    velo.getAnimations?.().forEach((a) => a.cancel()); velo.style.opacity = "0"; velo.animate?.([{ opacity: 1 }, { opacity: 0 }], { duration: OJOS.funde_ms, easing: "ease-out" });
    funde = null; const P = F.P; poner(P); F.al?.();
  }
  /** la página va a mover la cámara por su cuenta: los ojos se quedan donde están */
  function detener() { const f = viaje?.al || espera?.al || funde?.al; viaje = espera = funde = null; O.actual = ""; alejarse(); f?.(); }
  function verTodo() { alejarse(); return ir(dePie); }
  function alejarse() { CE.en = CE.ya = CE.id = CE.antes = ""; CE.hecho = 0; }
  // girar en un lugar vacío: la vista es del alumno y sale «Ver todo». Un toque que no mueve nada no cuenta, y a medio viaje el dedo no pelea con la cabeza
  let gira = false;
  controles.addEventListener?.("start", () => { gira = !viaje && !funde; }); controles.addEventListener?.("end", () => { gira = false; });
  controles.addEventListener?.("change", () => { if (!gira || viaje || funde) return; O.girado = true; O.actual = ""; });

  const listaDe = (/** @type {string} */ id) => /** @type {any[]} */ (cerca[id] || []), donde = (/** @type {any} */ z) => vec(z.lugar || z.punto);
  const lejos = (/** @type {any} */ z, /** @type {any} */ o) => { const q = donde(z); return Math.hypot(o.x - q.x, o.z - q.z); };
  const regresa = () => { const a = regresaA?.() || CE.antes; CE.ya = CE.en; CE.en = ""; CE.hecho = 0; ir(a && cuadros[a] ? a : dePie); };
  /** @param {number} t @param {{ id: string, x: number, z: number } | null} o lo que se lleva @param {boolean} dedo hay un dedo abajo */
  function llevar(t, o, dedo) {
    if (o && o.id !== CE.id) { if (CE.en) regresa(); CE.id = o.id; CE.ya = ""; }
    if (dedo) return CE.en;
    if (CE.en) {
      const z = listaDe(CE.id).find((q) => q.id === CE.en), ya = z?.hecho ? !!z.hecho() : !o;
      if (ya && !CE.vio) { CE.vio = true; CE.hecho = 0; }
      if (O.actual !== `cerca_${CE.en}`) { CE.ya = CE.en; CE.en = ""; CE.hecho = 0; return ""; }      // la página u otro botón movió la vista: ya no es de aquí
      if (ya || !o) { CE.hecho ||= t; if (t - CE.hecho > OJOS.resultado_ms) { const fue = !o; regresa(); if (fue) CE.id = CE.ya = ""; } }
      else { CE.hecho = 0; if (z && lejos(z, o) > (z.sale ?? OJOS.sale_m)) { if (!CE.vista || !(viaje || espera || funde || z.seVe(o))) regresa(); } else CE.vista = false; }
      return CE.en;
    }
    if (!o) { CE.id = CE.ya = ""; return ""; }
    if (CE.ya && !listaDe(o.id).some((q) => q.id === CE.ya && lejos(q, o) < (q.sale ?? OJOS.sale_m))) CE.ya = "";
    const z = listaDe(o.id).find((q) => q.id !== CE.ya && (lejos(q, o) < (q.entra ?? OJOS.entra_m) || q.seVe?.(o)) && !q.hecho?.()); if (!z) return ""; CE.vista = lejos(z, o) >= (z.entra ?? OJOS.entra_m);      // `seVe(o)`, opcional: en la pantalla ya está encima, aunque en metros le falte
    const p = vec(z.punto), d = new THREE.Vector3(...z.direccion).normalize();
    if (!CE.antes || O.actual) CE.antes = O.actual || dePie; CE.en = z.id; CE.hecho = 0; CE.vio = false; ir({ id: `cerca_${z.id}`, p: p.clone().addScaledVector(d, z.distancia), t: p, corre: z.corre }, { dur: OJOS.cerca_ms });
    return CE.en;
  }
  return O;
}
