// Kit · gestos reales (carril C, 12 dic; Gato: «tocar y mantener el dedo es práctico pero quita puntos»).
// Regla: el gesto copia el movimiento real de la mano. Aquí solo se reconoce el gesto (px y ms de pantalla, sin 3D):
// la página decide qué pieza quedó bajo el dedo, le pasa los eventos del puntero y lee el resultado. Cada gesto vibra
// en el cel donde la mano sentiría algo (llegar al sitio, un tope, el raspón, el clic de las pinzas); la vibración va
// por kit/sonido.js (navigator.vibrate si existe; nunca truena). Los «Controles alternativos» de cada página siguen
// igual: mueven el mismo estado sin pasar por aquí.
//
//   crearInclinar  llevar el recipiente (o la cuchara) a su sitio e inclinarlo deslizando de lado: sale según el ángulo;
//                  de golpe se derrama de más
//   crearGiro      perillas, tornillos y llaves: el dedo da vuelta alrededor del eje; los topes se sienten
//   crearRaspar    un deslizamiento rápido (cerillo); lento no funciona
//   crearPellizco  tomar con pinzas cerrando dos dedos; con poca presión, se resbala
//   crearFrotar    ir y venir con el dedo (frotar con papel, mover un tubo de lado a lado en la flama): cuenta las
//                  pasadas (cada vuelta de sentido tras ≥ `minimo` px) y dice si el dedo se quedó quieto
//   crearFino      cerca de una marca lo mismo que se arrastra avanza lento y sale una lupa sobre la escala
//
// Todos: tomar(ev) al bajar el dedo, mover(ev) al moverlo, soltar(ev) al levantarlo (o al cancelarse).
import { vibrar } from "./sonido.js";
import { contexto2d } from "./lienzo-seguro.js";

const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
const ahora = () => performance.now();
// el tiempo del dedo, no el del cuadro: en un cel lento el navegador junta varios movimientos en un solo evento
// (getCoalescedEvents) y los entrega tarde; la velocidad se mide con la hora de cada movimiento real
const hora = (ev) => (ev?.timeStamp > 0 ? ev.timeStamp : ahora());
const trozos = (ev) => { const c = ev.getCoalescedEvents?.(); return c && c.length > 1 ? c : [ev]; };
const llamar = (f, ...a) => { try { return f?.(...a); } catch (err) { console.warn("gestos:", err); return undefined; } };

// ---------------------------------------------------------------- inclinar
// Dos tiempos con el mismo dedo, como la mano: 1) LLEVAR: el recipiente sigue al dedo por su camino (de su lugar al
// sitio donde se vierte) y al llegar se asienta (vibra); 2) INCLINAR: desde ahí, deslizar de lado lo inclina; regresar
// el dedo lo endereza. Soltar lo deja derecho en el sitio (la página decide cuándo vuelve a su lugar).
//
//   const I = crearInclinar({
//     camino: () => ({ de: { x, y }, a: { x, y } }),   // en px de la ventana: dónde está y dónde se vierte
//     recorrido: 120,        // px de lado para inclinarlo del todo (u = 1)
//     eje: "x",              // "x": de lado (verter) · "y": hacia abajo (apretar una piseta)
//     sentido: -1,           // −1: hacia la izquierda (o arriba) · 1: derecha (o abajo) · 0: a cualquier lado; o una función
//                            // que lo dice al asentarse (depende de cómo se vea la pieza desde la cámara)
//     umbral: 0.25,          // u desde el que empieza a salir (flujo > 0)
//     golpe: 4,              // u por segundo: más rápido que eso al pasar el umbral es «de golpe»
//     alLlegar, alVerter(si), alGolpe(vel) });
//   I.tomar(ev, { enSitio })  · I.mover(ev) · I.soltar()
//   I.k      0…1 avance por el camino          I.u      0…1 inclinación
//   I.flujo  0…1 (0 abajo del umbral)          I.vel    u por segundo        I.golpe  true un momento tras el golpe
//   I.fase   null | "llevar" | "inclinar"
export function crearInclinar({ camino = null, recorrido = 120, eje = "x", sentido = 0, umbral = 0.25, golpe = 4, llegada = 0.9,
  alLlegar, alVerter, alGolpe } = /** @type {Record<string, any>} */ ({})) {
  const I = { k: 0, u: 0, vel: 0, flujo: 0, golpe: false, fase: null, tomar, mover, soltar, poner };
  let ancla = 0, cam = null, k0 = 0, p0 = null, muestras = [], vertia = false, tGolpe = 0, golpeado = false, sgn = 0, tramo = 0;
  const coord = (ev) => (eje === "y" ? ev.clientY : ev.clientX);
  function anclar(ev) { sgn = typeof sentido === "function" ? sentido() : sentido; ancla = coord(ev) - (sgn || 1) * I.u * recorrido; muestras = [[hora(ev), I.u]]; }
  function tomar(ev, { enSitio = false } = {}) {
    p0 = { x: ev.clientX, y: ev.clientY }; k0 = enSitio ? 1 : I.k; I.golpe = false; golpeado = false;
    if (enSitio || !camino) { I.k = 1; I.fase = "inclinar"; anclar(ev); return; }
    cam = camino(); I.fase = "llevar";
  }
  function mover(ev) {
    if (!I.fase) return I.u;
    if (I.fase === "llevar") {
      // un camino muy corto en pantalla (vista lejana) pide de todos modos unos 40 px de dedo
      const dx = cam.a.x - cam.de.x, dy = cam.a.y - cam.de.y, l = Math.hypot(dx, dy) || 1, l2 = l * Math.max(l, 40);
      I.k = limitar(k0 + ((ev.clientX - p0.x) * dx + (ev.clientY - p0.y) * dy) / l2, 0, 1);
      if (I.k >= llegada) { I.k = 1; I.fase = "inclinar"; I.u = 0; anclar(ev); vibrar(12); llamar(alLlegar); }
      return I.u;
    }
    const medir = (e) => { const q = (coord(e) - ancla) / recorrido; return limitar(sgn ? q * sgn : Math.abs(q), 0, 1); };
    const partes = trozos(ev);
    for (let i = 0; i < partes.length - 1; i++) muestras.push([hora(partes[i]), medir(partes[i])]);
    let crudo = (coord(ev) - ancla) / recorrido;
    crudo = sgn ? crudo * sgn : Math.abs(crudo);
    // el dedo que se pasa del tope (o regresa de más) no «acumula»: el ancla se corre y la vuelta responde enseguida
    if (sgn && crudo < 0) { ancla = coord(ev); crudo = 0; }
    if (crudo > 1) { if (sgn) ancla = coord(ev) - sgn * recorrido; crudo = 1; }
    const t = hora(ev);
    I.u = crudo;
    muestras.push([t, crudo]); while (muestras.length > 2 && t - muestras[0][0] > 90) muestras.shift();
    // si el dedo venía quieto (la muestra anterior es vieja), el movimiento cupo en el último cuadro: a lo más 50 ms
    const [t0, u0] = muestras[0];
    I.vel = (crudo - u0) / (limitar(t - t0, 8, muestras.length > 2 ? 90 : 50) / 1000);
    tramo = crudo - u0;
    actualizar();
    return I.u;
  }
  function actualizar() {
    I.flujo = I.u <= umbral ? 0 : (I.u - umbral) / (1 - umbral);
    const vierte = I.flujo > 0;
    if (vierte && !vertia) vibrar(6);
    // de golpe = rápido Y largo: dos eventos casi a la misma hora dan una velocidad enorme con un movimiento mínimo
    if (vierte && I.vel >= golpe && tramo >= 0.2 && !golpeado) { golpeado = true; I.golpe = true; tGolpe = ahora(); vibrar(40); llamar(alGolpe, I.vel); }
    if (I.u < umbral * 0.5) golpeado = false;
    if (I.golpe && ahora() - tGolpe > 450) I.golpe = false;
    if (vierte !== vertia) { vertia = vierte; llamar(alVerter, vierte); }
  }
  function soltar() {
    if (!I.fase) return;
    const llevaba = I.fase === "llevar";
    I.fase = null; I.u = 0; I.vel = 0; tramo = 0; muestras = [];
    if (llevaba && I.k < 1) I.k = 0;                 // a medio camino: regresa a su lugar
    actualizar(); I.golpe = false;
  }
  // la página lo mueve sin dedo (animación de regreso, «Controles alternativos»)
  function poner(k, u = 0) { I.k = limitar(k, 0, 1); I.u = limitar(u, 0, 1); I.flujo = I.u <= umbral ? 0 : (I.u - umbral) / (1 - umbral); }
  return I;
}

// ---------------------------------------------------------------- giro circular
// El dedo da vuelta alrededor del eje de la pieza (su centro en pantalla) y la pieza gira con él. Con topes: al llegar
// vibra una vez y no pasa de ahí aunque el dedo siga; al regresar responde enseguida. Cada `muesca` grados, un toquecito.
//
//   const G = crearGiro({
//     centro: () => ({ x, y }),      // el eje en px de la ventana
//     angulo: (ev) => grados,        // opcional: la página mide el ángulo en su propio plano (p. ej. el de la mesa en 3D)
//     min: 0, max: 90, ganancia: 1,  // grados de la pieza por grado del dedo (0.5: media vuelta de dedo = un cuarto)
//     sentido: 1,                    // 1: el giro del reloj en pantalla sube el valor · −1: lo baja
//     valor: () => E.llave, poner: (v) => { … },
//     muesca: 15, alTope(cual) });   // cual: "min" | "max"
//   G.tomar(ev) · G.mover(ev) · G.soltar()      G.tope: null | "min" | "max"      G.girado: grados que dio el dedo
export function crearGiro({ centro, angulo = null, min = 0, max = 90, ganancia = 1, sentido = 1, valor, poner, muesca = 15, zonaMuerta = 14, alTope } = /** @type {Record<string, any>} */ ({})) {
  const G = { tope: null, girado: 0, activo: false, tomar, mover, soltar };
  let a0 = null;
  function medir(ev) {
    if (angulo) return angulo(ev);
    const c = centro(), dx = ev.clientX - c.x, dy = ev.clientY - c.y;
    return Math.hypot(dx, dy) < zonaMuerta ? null : Math.atan2(dy, dx) * 180 / Math.PI;   // muy cerca del eje el ángulo brinca: no cuenta
  }
  function tomar(ev) { G.activo = true; G.girado = 0; a0 = medir(ev); const v = valor(); G.tope = v <= min ? "min" : v >= max ? "max" : null; }
  function mover(ev) {
    if (!G.activo) return;
    const a = medir(ev);
    if (a === null) { a0 = null; return; }
    if (a0 === null) { a0 = a; return; }
    let d = ((a - a0 + 540) % 360) - 180; a0 = a;
    // 12:40 (Gato, flama que se apagaba sola): junto al eje un solo movimiento (o varios que el cel junta) cambia el ángulo
    // hasta 180° y el collarín brincaba de 59° a 90°. Un dedo no da media vuelta en un movimiento: más de 90° es ruido (no
    // cuenta) y cada movimiento aporta a lo más 30°.
    if (!d || Math.abs(d) > 90) return;
    d = limitar(d, -30, 30);
    G.girado += Math.abs(d);
    const v0 = valor(), v = limitar(v0 + d * ganancia * sentido, min, max);
    const tope = v <= min ? "min" : v >= max ? "max" : null;
    if (v !== v0) {
      poner(v);
      if (!tope && muesca && Math.floor(v0 / muesca) !== Math.floor(v / muesca)) vibrar(4);
    }
    if (tope && tope !== G.tope) { vibrar(18); llamar(alTope, tope); }
    G.tope = tope;
  }
  function soltar() { G.activo = false; a0 = null; }
  return G;
}

// ---------------------------------------------------------------- raspar
// Un jalón rápido: cuenta cuando el dedo recorre al menos `largo` px a `vMin` px/ms o más (medido en los últimos
// `ventana` ms). Despacio no funciona: al soltar avisa alFallar("lento"); si casi no se movió, alFallar("corto").
//
//   const R = crearRaspar({ vMin: 0.55, largo: 26, alRaspar(v) { … }, alFallar(motivo) { … } });
//   R.tomar(ev) · R.mover(ev) · R.soltar(ev)      R.hecho: ya prendió en este jalón      R.vMax: px/ms
export function crearRaspar({ vMin = 0.55, largo = 26, ventana = 120, alRaspar, alFallar } = /** @type {Record<string, any>} */ ({})) {
  const R = { hecho: false, vMax: 0, activo: false, tomar, mover, soltar };
  let pts = [], total = 0;
  function tomar(ev) { R.activo = true; R.hecho = false; R.vMax = 0; total = 0; pts = [[hora(ev), ev.clientX, ev.clientY]]; }
  function mover(evento) {
    for (const ev of trozos(evento)) uno(ev);
  }
  function uno(ev) {
    if (!R.activo || R.hecho) return;
    const t = hora(ev), u = pts.at(-1);
    total += Math.hypot(ev.clientX - u[1], ev.clientY - u[2]);
    pts.push([t, ev.clientX, ev.clientY]);
    while (pts.length > 2 && t - pts[0][0] > ventana) pts.shift();
    // si el dedo venía quieto desde que bajó, el primer movimiento cupo en el último cuadro (a lo más 50 ms)
    const p = pts[0], d = Math.hypot(ev.clientX - p[1], ev.clientY - p[2]), dt = Math.max(1, pts.length > 2 ? t - p[0] : Math.min(t - p[0], 50)), v = d / dt;
    if (d >= 8) R.vMax = Math.max(R.vMax, v);
    if (d >= largo && v >= vMin) { R.hecho = true; vibrar(22); llamar(alRaspar, v); }
  }
  function soltar() {
    if (!R.activo) return;
    R.activo = false;
    if (!R.hecho) { const motivo = total >= largo * 0.5 ? "lento" : "corto"; if (motivo === "lento") vibrar([4, 40, 4]); llamar(alFallar, motivo, R.vMax); }
  }
  return R;
}

// ---------------------------------------------------------------- frotar (ir y venir)
// Como la mano al frotar con un papel o al mover el tubo de lado a lado en la flama (16 dic): cada vez que el dedo cambia
// de sentido después de recorrer al menos `minimo` px en el mismo sentido, es una pasada. El sentido se mide sobre la
// dirección principal del movimiento (sirve de lado, arriba-abajo o en diagonal: no depende de la cámara).
//
//   const F = crearFrotar({ minimo: 14, alPasar(n) { … } });
//   F.tomar(ev) · F.mover(ev) · F.soltar()
//   F.pasadas   cuántas idas o vueltas         F.recorrido  px en total
//   F.quieto    ms desde el último movimiento de ≥ 3 px (el dedo puede estar abajo y quieto)
//   F.vel       px/ms en los últimos 300 ms
/** @param {{ minimo?: number, alPasar?: (n: number) => void }} [op] */
export function crearFrotar({ minimo = 14, alPasar } = {}) {
  const F = { activo: false, pasadas: 0, recorrido: 0, vel: 0, get quieto() { return F.activo ? ahora() - tMov : 0; }, tomar, mover, soltar };
  let ult = null, eje = null, signo = 0, tramo = 0, tMov = 0, hist = [];
  function tomar(ev) { F.activo = true; F.pasadas = 0; F.recorrido = 0; F.vel = 0; ult = { x: ev.clientX, y: ev.clientY }; eje = null; signo = 0; tramo = 0; tMov = hora(ev); hist = [[tMov, ev.clientX, ev.clientY]]; }
  function mover(evento) { for (const ev of trozos(evento)) uno(ev); }
  function uno(ev) {
    if (!F.activo) return;
    const dx = ev.clientX - ult.x, dy = ev.clientY - ult.y, d = Math.hypot(dx, dy), t = hora(ev);
    if (d < 3) return;
    tMov = t; F.recorrido += d; ult = { x: ev.clientX, y: ev.clientY };
    hist.push([t, ev.clientX, ev.clientY]); while (hist.length > 2 && t - hist[0][0] > 300) hist.shift();
    const h = hist[0]; F.vel = Math.hypot(ev.clientX - h[1], ev.clientY - h[2]) / Math.max(16, t - h[0]);
    if (!eje) { eje = { x: dx / d, y: dy / d }; signo = 1; tramo = d; return; }
    const p = dx * eje.x + dy * eje.y;
    // la dirección principal se va ajustando (frotar en diagonal también vale)
    const s = Math.sign(p) || signo;
    if (s === signo) { tramo += Math.abs(p); const k = signo * 0.15; eje = { x: eje.x + dx / d * k, y: eje.y + dy / d * k }; const n = Math.hypot(eje.x, eje.y); eje.x /= n; eje.y /= n; return; }
    if (tramo >= minimo) { F.pasadas++; vibrar(6); llamar(alPasar, F.pasadas); }
    signo = s; tramo = Math.abs(p);
  }
  function soltar() { F.activo = false; }
  return F;
}

// ---------------------------------------------------------------- pellizcar
// Dos dedos que se cierran, como al apretar unas pinzas. El apriete (0…1) es cuánto se cerraron desde que cayó el
// segundo dedo. Poco apriete = agarre «flojo»; con suficiente, «firme» (se siente un clic). Con el agarre hecho, mover
// los dos dedos lleva lo que se tomó; abrirlos (o levantar uno) lo suelta. Flojo, se resbala a los `resbala` px.
//
//   const P = crearPellizco({ flojo: 0.25, firme: 0.7, resbala: 60,
//     alAgarrar(nivel), alCambiar(nivel), alMover({ x, y }), alResbalar(), alSoltar(nivel, { x, y }) });
//   P.dedo(ev) al bajar cada dedo (devuelve true cuando ya hay dos) · P.mover(ev) · P.levantar(ev)
//   P.activo (dos dedos) · P.apriete 0…1 · P.agarre: null | "flojo" | "firme" · P.centro { x, y }
export function crearPellizco({ flojo = 0.25, firme = 0.7, resbala = 60, alAgarrar, alCambiar, alMover, alResbalar, alSoltar } = /** @type {Record<string, any>} */ ({})) {
  const P = { activo: false, apriete: 0, agarre: null, centro: { x: 0, y: 0 }, dedo, mover, levantar, cancelar, ids: () => [...dedos.keys()] };
  const dedos = new Map();
  let d0 = 0, rec = 40, andado = 0, pend = 0;
  const dist = () => { const [a, b] = [...dedos.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  const medio = () => { const [a, b] = [...dedos.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
  function dedo(ev) {
    if (dedos.size >= 2 && !dedos.has(ev.pointerId)) return false;
    dedos.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (dedos.size < 2) return false;
    d0 = dist(); rec = limitar(d0 * 0.45, 28, 70); P.activo = true; P.apriete = 0; P.agarre = null; P.centro = medio(); andado = 0;
    return true;
  }
  function mover(ev) {
    if (!dedos.has(ev.pointerId)) return;
    dedos.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (!P.activo) return;
    // los dos dedos se mueven a la vez, pero sus eventos llegan uno tras otro: si se midiera con cada uno, al llevar lo
    // tomado la separación «brincaría» (un dedo ya avanzó y el otro no) y el agarre se soltaría solo. Se mide una vez por cuadro.
    if (pend) return;
    pend = (typeof requestAnimationFrame === "function" ? requestAnimationFrame : (g) => setTimeout(g, 16))(medir);
  }
  function medir() {
    pend = 0;
    if (!P.activo || dedos.size < 2) return;
    const d = dist(), c = medio();
    if (d > d0) d0 = d;                              // si primero los abrió, el cierre se mide desde lo más abierto
    P.apriete = limitar((d0 - d) / rec, 0, 1);
    const antes = P.agarre;
    // con histéresis: firme desde `firme`, aguanta hasta la mitad entre flojo y firme; se suelta abajo de la mitad de flojo
    let nivel = antes;
    if (P.apriete >= firme) nivel = "firme";
    else if (antes === "firme" && P.apriete >= (flojo + firme) / 2) nivel = "firme";
    else if (P.apriete >= flojo) nivel = "flojo";
    else if (antes && P.apriete >= flojo / 2) nivel = "flojo";
    else nivel = null;
    if (nivel !== antes) {
      P.agarre = nivel;
      if (!antes && nivel) { andado = 0; vibrar(nivel === "firme" ? 15 : 5); llamar(alAgarrar, nivel); }
      else if (nivel === "firme") { vibrar(15); llamar(alCambiar, nivel); }
      else if (nivel === "flojo") { andado = 0; vibrar(5); llamar(alCambiar, nivel); }   // lo andado con agarre firme no cuenta para resbalar
      else { llamar(alSoltar, antes, c); }
    }
    if (P.agarre) {
      if (P.agarre === "flojo") andado += Math.hypot(c.x - P.centro.x, c.y - P.centro.y);
      P.centro = c;
      llamar(alMover, c);
      if (P.agarre === "flojo" && andado > resbala) { P.agarre = null; vibrar([10, 30, 30]); llamar(alResbalar, c); fin(); }
    } else P.centro = c;
  }
  function fin() { P.activo = false; P.apriete = 0; }
  function levantar(ev) {
    if (!dedos.has(ev.pointerId)) return;
    if (pend) medir();                               // lo último que se movieron, antes de soltar
    const c = dedos.size >= 2 ? medio() : P.centro;
    dedos.delete(ev.pointerId);
    if (!P.activo) return;
    const nivel = P.agarre; P.agarre = null; fin();
    if (nivel) llamar(alSoltar, nivel, c);
  }
  function cancelar() { dedos.clear(); P.agarre = null; fin(); }
  return P;
}

// ---------------------------------------------------------------- modo fino
// Cerca de una marca (a `radio` unidades), lo que se arrastra avanza `factor` veces (más lento) y aparece una lupa
// redonda sobre la escala: se ven las rayas, la marca buscada y por dónde va el valor (en vertical, como líquido con su
// menisco). Vibra al entrar a la zona y al tocar la marca.
//
//   const F = crearFino({ contenedor: $("escena"), marcas: [50], radio: 6, factor: 0.2, menor: 1, mayor: 10, unidad: "mL",
//     vertical: true, valor: () => E.agua_probeta, etiqueta: "Lupa de la probeta" });
//   delta = F.arrastre(delta)          // o  flujo *= F.factor()
//   F.ver(si, { x, y })                // cada cuadro: mostrarla (solo sale si además está cerca) sobre ese punto de la ventana
//   F.cerca · F.visible() · F.quitar()
export function crearFino({ contenedor, marcas = [], radio = 5, factor = 0.2, menor = 1, mayor = 10, unidad = "", vertical = true, valor,
  etiqueta = "Lupa de la escala", tam = 108, ventana = radio * 2.2,
  colores = { papel: "#ffffff", tinta: "#0d1015", marca: "#2f4bff", liquido: "rgba(110, 178, 232, .55)", menisco: "#3f7fb8" } } = /** @type {Record<string, any>} */ ({})) {
  const el = document.createElement("canvas");
  el.className = "kit-fino"; el.hidden = true;
  el.setAttribute("role", "img"); el.setAttribute("aria-label", etiqueta);
  Object.assign(el.style, { position: "absolute", width: `${tam}px`, height: `${tam}px`, borderRadius: "50%", pointerEvents: "none", zIndex: "6",
    boxShadow: "0 6px 18px rgba(20, 26, 40, .35)", border: `3px solid ${colores.tinta}`, boxSizing: "border-box", background: colores.papel });
  contenedor?.appendChild(el);
  const dec = Math.max(0, -Math.floor(Math.log10(menor) + 1e-9));
  const F = { cerca: false, marca: null, el, factor: fac, arrastre: (d) => d * fac(), ver, visible: () => !el.hidden, pintar, quitar: () => el.remove() };
  let lado = 0, antes = null;
  function cercana(v) { let m = null; for (const q of marcas) if (m === null || Math.abs(q - v) < Math.abs(m - v)) m = q; return m; }
  function fac(v = valor()) {
    const m = cercana(v); if (m === null) return 1;
    const d = Math.abs(v - m);
    return d >= radio ? 1 : factor + (1 - factor) * Math.max(0, (d / radio - 0.6) / 0.4);   // lento en el 60 % de adentro; rampa al salir
  }
  function ver(si, punto = null) {
    const v = valor(), m = cercana(v), cerca = m !== null && Math.abs(v - m) < radio;
    if (cerca && !F.cerca && si) vibrar(6);
    if (si && cerca && antes !== null && m !== null && (antes - m) * (v - m) <= 0 && antes !== v) vibrar(14);   // tocó (o cruzó) la marca
    antes = v; F.cerca = cerca; F.marca = m;
    const mostrar = !!si && cerca;
    if (el.hidden === mostrar) el.hidden = !mostrar;
    if (!mostrar) return;
    if (punto && contenedor) {
      const r = contenedor.getBoundingClientRect();
      const x = limitar(punto.x - r.left - tam / 2, 6, r.width - tam - 6), y = limitar(punto.y - r.top - tam / 2, 6, r.height - tam - 6);
      el.style.left = `${Math.round(x)}px`; el.style.top = `${Math.round(y)}px`;
    }
    pintar();
  }
  function pintar() {
    if (el.hidden) return;
    const dpr = Math.min(devicePixelRatio || 1, 2), L = Math.round(tam * dpr);
    if (lado !== L) { el.width = el.height = lado = L; }
    const g = contexto2d(el), u = L / 108, v = valor(), m = cercana(v);
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, L, L);
    g.save(); g.beginPath(); g.arc(L / 2, L / 2, L / 2, 0, Math.PI * 2); g.clip();
    g.fillStyle = colores.papel; g.fillRect(0, 0, L, L);
    // la escala se centra en la marca: el valor se ve llegar a ella
    const c = m ?? v, ppu = L / ventana;
    const pos = (q) => (vertical ? L / 2 - (q - c) * ppu : L / 2 + (q - c) * ppu);
    if (vertical) {                                  // el líquido hasta el valor, con su menisco (se lee lo más bajo de la curva)
      const y = pos(v);
      g.fillStyle = colores.liquido; g.beginPath(); g.moveTo(0, L); g.lineTo(0, y - 5 * u); g.quadraticCurveTo(L / 2, y + 5 * u, L, y - 5 * u); g.lineTo(L, L); g.closePath(); g.fill();
      g.strokeStyle = colores.menisco; g.lineWidth = 2 * u; g.beginPath(); g.moveTo(0, y - 5 * u); g.quadraticCurveTo(L / 2, y + 5 * u, L, y - 5 * u); g.stroke();
    }
    g.strokeStyle = colores.tinta; g.fillStyle = colores.tinta; g.textBaseline = "middle"; g.textAlign = vertical ? "left" : "center";
    g.font = `700 ${Math.round(15 * u)}px system-ui, sans-serif`;
    const k0 = Math.ceil((c - ventana / 2) / menor - 1e-9), k1 = Math.floor((c + ventana / 2) / menor + 1e-9);
    for (let k = k0; k <= k1; k++) {
      const q = +(k * menor).toFixed(dec + 2), p = pos(q), grande = Math.abs(q / mayor - Math.round(q / mayor)) < 1e-6, medio = Math.abs(q / (mayor / 2) - Math.round(q / (mayor / 2))) < 1e-6;
      const largo = (grande ? 34 : medio ? 26 : 18) * u, esMarca = marcas.some((x) => Math.abs(x - q) < 1e-6);
      g.strokeStyle = esMarca ? colores.marca : colores.tinta; g.lineWidth = (esMarca ? 3.4 : grande ? 2.4 : 1.4) * u;
      g.beginPath();
      if (vertical) { g.moveTo(10 * u, p); g.lineTo(10 * u + largo, p); } else { g.moveTo(p, L - 10 * u); g.lineTo(p, L - 10 * u - largo); }
      g.stroke();
      if (grande || esMarca) { g.fillStyle = esMarca ? colores.marca : colores.tinta; if (vertical) g.fillText(q.toFixed(dec), 50 * u, p); else g.fillText(q.toFixed(dec), p, L - 56 * u); }
    }
    if (!vertical) {                                 // el valor: una aguja
      const p = pos(v); g.strokeStyle = colores.menisco; g.lineWidth = 3 * u; g.beginPath(); g.moveTo(p, 12 * u); g.lineTo(p, L - 12 * u); g.stroke();
    }
    g.restore();
    el.setAttribute("aria-label", `${etiqueta}: ${v.toFixed(dec)}${unidad ? ` ${unidad}` : ""}`);
  }
  return F;
}
