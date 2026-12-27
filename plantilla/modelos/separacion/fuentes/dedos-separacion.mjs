// dedos-separacion.mjs — el dedo del alumno para los gestos reales de la separación (kit/gestos.js): llevar e inclinar,
// apretar la piseta, raspar, girar en círculo y pellizcar con dos dedos. Todo con toques de verdad (CDP, multitoque);
// nada llama funciones de la página: solo lee su estado para saber cuándo parar, como el alumno que mira la mesa.
// Lo usan captura-separacion.mjs (Guíame completo) y captura-gestos.mjs (uso real de cada gesto, con video).
//
//   const D = crearDedos({ cdp, S, PC, P, w });
//   const pos = await D.llevar("A", "vaso_mezcla");            // deja el dedo abajo, ya en el sitio
//   await D.dosificar("A", pos, { u: 0.6, hasta: async () => … });   // inclina, espera y endereza
//   await D.sube();
// raton(): en PC, un solo dedo es el ratón
export function crearDedos({ cdp, S, PC, P, w, raton = () => false }) {
  const abajo = new Map(); let ultimo = { x: 0, y: 0 };
  // ts (s): la hora del dedo, puesta aquí y no por Chrome: con la PC cargada los toques llegan amontonados y, con la hora de
  // llegada, un dedo lento parecería «de golpe». Los gestos rápidos (raspar, de golpe) mandan la suya: CDP tarda más que un dedo
  const enviar = (type, ts) => (ultimo = abajo.get(0) || ultimo, raton()) ? cdp("Input.dispatchMouseEvent", { timestamp: ts || Date.now() / 1000, type: { touchStart: "mousePressed", touchMove: "mouseMoved", touchEnd: "mouseReleased" }[type], ...ultimo, button: "left", buttons: type === "touchEnd" ? 0 : 1, clickCount: 1 }) : cdp("Input.dispatchTouchEvent", { timestamp: ts || Date.now() / 1000, type, touchPoints: type === "touchEnd" ? [] : [...abajo].map(([id, p]) => ({ x: p.x, y: p.y, id })) });
  const EJE = { piseta: "y" };
  const D = {
    abajo, sinTomar: null,
    async baja(id, x, y) { abajo.set(id, { x, y }); await enviar("touchStart"); },
    async mueve(id, x, y, ts) { abajo.set(id, { x, y }); await enviar("touchMove", ts); },
    async mueven(pts) { for (const [id, x, y] of pts) abajo.set(id, { x, y }); await enviar("touchMove"); },
    async sube(espera = 350) { abajo.clear(); await enviar("touchEnd"); await w(espera); },
    async linea(id, de, a, pasos = 10, ms = 28) {
      for (let k = 1; k <= pasos; k++) { await D.mueve(id, de.x + (a.x - de.x) * k / pasos, de.y + (a.y - de.y) * k / pasos); await w(ms); }
      return { x: a.x, y: a.y };
    },
    // dedo quieto sobre una pieza (lo que antes vertía): no debe pasar nada
    async sostener(c, ms = 1800) { const p = await PC(c); if (!p) return false; await D.baja(0, p.x, p.y); await w(ms); await D.sube(); return true; },
    // LLEVAR: baja el dedo en la pieza y sigue su camino hasta que se asienta en el sitio. Deja el dedo abajo.
    async llevar(m, c, { ms = 26 } = {}) {
      const p = await PC(c); if (!p) return null;
      const enSitio = (await S(`manos().${m}.k`)) >= 0.999;
      await D.baja(0, p.x, p.y); await w(70);
      let pos = { x: p.x, y: p.y };
      if (enSitio) {                                   // ya estaba en su sitio: un movimiento chico (de través) lo toma
        pos = EJE[m] === "y" ? { x: p.x + 8, y: p.y } : { x: p.x, y: p.y + 8 };
        await D.mueve(0, pos.x, pos.y); await w(60);
        return (await S(`camino("${m}")`)).fase === "inclinar" ? pos : null;
      }
      const c0 = await S(`camino("${m}")`), d0 = Math.hypot(c0.a.x - c0.de.x, c0.a.y - c0.de.y) || 1;
      pos = { x: p.x + 8 * (c0.a.x - c0.de.x) / d0, y: p.y + 8 * (c0.a.y - c0.de.y) / d0 };
      await D.mueve(0, pos.x, pos.y); await w(60);
      let cam = await S(`camino("${m}")`);
      if (!cam.fase) {                                 // la página no lo dejó tomar (avisó por qué): queda anotado para el reporte
        D.sinTomar = { m, p, pos, c0, cam, gesto: await S("gesto()"), ultimo: await S("ultimoGesto()"), bajo: await S(`bajo(${p.x}, ${p.y})`) };
        return null;
      }
      const vx = cam.a.x - cam.de.x, vy = cam.a.y - cam.de.y, largo = Math.max(40, Math.hypot(vx, vy)), n = Math.ceil(largo * 1.15 / 9);
      for (let k = 1; k <= n && cam.fase === "llevar"; k++) {
        pos = { x: pos.x + vx / Math.hypot(vx, vy) * 9, y: pos.y + vy / Math.hypot(vx, vy) * 9 };
        await D.mueve(0, pos.x, pos.y); await w(ms);
        cam = await S(`camino("${m}")`);
      }
      return cam.fase === "inclinar" ? pos : null;
    },
    // INCLINAR (o apretar): desliza el dedo de a poco hasta que el gesto llegue a u. → posición
    async inclinar(m, pos, u, { paso = 3, ms = 30 } = {}) {
      let cam = await S(`camino("${m}")`);
      const s = cam.sentido || 1;
      for (let k = 0; k < 120 && cam.u < u - 0.005; k++) {
        pos = EJE[m] === "y" ? { x: pos.x, y: pos.y + s * paso } : { x: pos.x + s * paso, y: pos.y };
        await D.mueve(0, pos.x, pos.y); await w(ms);
        cam = await S(`camino("${m}")`);
      }
      return pos;
    },
    // enderezar: el dedo regresa hasta que el gesto queda en cero
    async enderezar(m, pos, { paso = 12, ms = 16 } = {}) {
      let cam = await S(`camino("${m}")`);
      const s = cam.sentido || 1;
      // de regreso, lento al final: una pieza que se inclina a cualquier lado (la cuchara) se volvería a inclinar si el dedo se pasa
      for (let k = 0; k < 80 && cam.u > 0.001; k++) {
        const d = cam.u > 0.2 ? paso : 2, antes = cam.u;
        pos = EJE[m] === "y" ? { x: pos.x, y: pos.y - s * d } : { x: pos.x - s * d, y: pos.y };
        await D.mueve(0, pos.x, pos.y); await w(ms);
        cam = await S(`camino("${m}")`);
        if (cam.u > antes) { pos = EJE[m] === "y" ? { x: pos.x, y: pos.y + s * d } : { x: pos.x + s * d, y: pos.y }; await D.mueve(0, pos.x, pos.y); await w(ms); break; }
      }
      return pos;
    },
    // inclina hasta u, espera a que se cumpla `hasta` (mirando la mesa) y endereza
    async dosificar(m, pos, { u, hasta, max = 30000, cada = 40 }) {
      pos = await D.inclinar(m, pos, u);
      let ok = false;
      for (let t = 0; t < max; t += cada) { if (await hasta()) { ok = true; break; } await w(cada); }
      pos = await D.enderezar(m, pos);
      return { pos, ok };
    },
    // de golpe: todo el recorrido en un par de cuadros
    async golpe(m, pos, px = 110) {
      const s = (await S(`camino("${m}")`)).sentido || 1, y = EJE[m] === "y";
      const t0 = Date.now() / 1000; let n = 0;
      for (const f of [0.35, 0.7, 1]) { const q = y ? { x: pos.x, y: pos.y + s * px * f } : { x: pos.x + s * px * f, y: pos.y }; await D.mueve(0, q.x, q.y, t0 + 0.016 * n++); await w(14); }
      return y ? { x: pos.x, y: pos.y + s * px } : { x: pos.x + s * px, y: pos.y };
    },
    // RASPAR (16 dic, el cerillo del mechero): sacar el cerillo del cajón y, tomándolo por la cabeza, llevarlo despacio al
    // inicio de la lija y dar el jalón (la lija de punta a punta en `ms`), con la hora del dedo
    async sacar() {
      const p = await P("sacar"); if (!p) return false;
      await D.baja(0, p.x, p.y); await w(40);
      for (let k = 1; k <= 10; k++) { await D.mueve(0, p.x + p.dx * 1.2 * k / 10, p.y + p.dy * 1.2 * k / 10); await w(30); }
      await D.sube(700); return true;
    },
    async raspar(c, { ms = 70, pasos = 6 } = {}) {
      if (!(await S("estado().cerillo_afuera")) && !(await D.sacar())) return false;
      for (let t = 0; t < 30 && (await S("viajando()")); t++) await w(100);   // la cámara se acerca a la lija
      await w(300);
      const l = await P("lija"), h = await P("cabeza"); if (!l || !h) return false;
      await D.baja(0, h.x, h.y); await w(40);
      const t0 = Date.now() / 1000;
      for (let k = 1; k <= 8; k++) { await D.mueve(0, h.x + (l.de.x - h.x) * k / 8, h.y + (l.de.y - h.y) * k / 8, t0 + 0.7 * k / 8); await w(60); }
      for (let k = 1; k <= pasos; k++) { await D.mueve(0, l.de.x + (l.a.x - l.de.x) * k / pasos, l.de.y + (l.a.y - l.de.y) * k / pasos, t0 + 0.73 + ms / 1000 * k / pasos); await w(Math.max(8, ms / pasos)); }
      await D.sube(500); return true;
    },
    // GIRO: el dedo cae en la pieza, sale a un radio y da la vuelta alrededor del centro (grados de dedo; + = hacia la derecha por abajo)
    async girarAlrededor(c, centro, grados, { radio = 36, pasos = 16, ms = 28 } = {}) {
      const p = await PC(c), o = await P(centro); if (!p || !o) return false;
      await D.baja(0, p.x, p.y); await w(50);
      const en = (a) => ({ x: o.x + radio * Math.cos(a * Math.PI / 180), y: o.y + radio * Math.sin(a * Math.PI / 180) });
      await D.linea(0, p, en(90), 4, ms);
      for (let k = 1; k <= pasos; k++) { const q = en(90 - grados * k / pasos); await D.mueve(0, q.x, q.y); await w(ms); }
      await D.sube(450); return true;
    },
    // PELLIZCAR: dos dedos a los lados del centro, que se cierran de d0 a d1 px. Deja los dos abajo.
    async pellizcar(centro, { d0 = 96, d1 = 52, pasos = 8, ms = 30 } = {}) {
      await D.baja(0, centro.x - d0 / 2, centro.y); await w(80);
      await D.baja(1, centro.x + d0 / 2, centro.y + 2); await w(80);
      for (let k = 1; k <= pasos; k++) { const d = d0 + (d1 - d0) * k / pasos; await D.mueven([[0, centro.x - d / 2, centro.y], [1, centro.x + d / 2, centro.y + 2]]); await w(ms); }
      return { c: { ...centro }, d: d1 };
    },
    // con los dedos cerrados, los dos van juntos hasta otro punto
    async llevarPellizco(ag, a, { pasos = 16, ms = 30 } = {}) {
      const c0 = ag.c;
      for (let k = 1; k <= pasos; k++) { const x = c0.x + (a.x - c0.x) * k / pasos, y = c0.y + (a.y - c0.y) * k / pasos; await D.mueven([[0, x - ag.d / 2, y], [1, x + ag.d / 2, y + 2]]); await w(ms); }
      return { c: { ...a }, d: ag.d };
    },
    async abrir(ag, d = 110, { pasos = 6, ms = 30 } = {}) {
      for (let k = 1; k <= pasos; k++) { const q = ag.d + (d - ag.d) * k / pasos; await D.mueven([[0, ag.c.x - q / 2, ag.c.y], [1, ag.c.x + q / 2, ag.c.y + 2]]); await w(ms); }
      await D.sube(500);
    },
  };
  return D;
}
