// Kit · controles alternativos (docs/estandar-instrumentos.md §8): perillas grandes en pantalla que mueven el mismo
// estado que su pieza del 3D. Se giran arrastrando en círculo (empezando en el borde) o de arriba abajo; también con la
// rueda del mouse y con el teclado (flechas; Enter o espacio = tocar). Nació en la consola del ocular del microscopio.
//
// p: { id, nombre, aria, continua (marcas de vuelta completa; si no, escala de −135° a 135°) }
// o: { activo() → si responde ahora, mover(id, u) (u > 0: subir / abrir / a la derecha), empezar?(id, «mano» | «rueda» |
//      «tecla»), tocar?(id) (toque
//      corto, Enter o espacio), soltar?(id, v) (velocidad al soltar, para la inercia) }
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));

export function crearPerilla(contenedor, p, o) {
  const linea = (grados, r0, r1) => {
    const a = grados * Math.PI / 180, x = (r) => (50 + r * Math.sin(a)).toFixed(2), y = (r) => (50 - r * Math.cos(a)).toFixed(2);
    return `<line x1="${x(r0)}" y1="${y(r0)}" x2="${x(r1)}" y2="${y(r1)}"/>`;
  };
  let marcas = "", moleteado = "";
  if (p.continua) for (let k = 0; k < 24; k++) marcas += linea(k * 15, 42.5, k % 6 ? 45.5 : 48);
  else for (let k = 0; k <= 10; k++) marcas += linea(-135 + 27 * k, 42.5, k % 5 ? 45.5 : 48.5);
  for (let k = 0; k < 20; k++) moleteado += linea(k * 18, 31, 35.5);
  const el = document.createElement("div");
  el.className = "perilla";
  el.dataset.control = p.id;
  el.tabIndex = 0;
  el.setAttribute("role", "slider");
  el.setAttribute("aria-label", p.aria);
  el.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="aro" cx="50" cy="50" r="48"/><g class="marca">${marcas}</g>
      <g class="giro"><circle class="cuerpo" cx="50" cy="50" r="38"/><g class="moleteado">${moleteado}</g><line class="indice" x1="50" y1="16" x2="50" y2="28"/></g>
      <circle class="centro" cx="50" cy="50" r="7"/></svg><span class="perilla-nombre">${p.nombre}</span><span class="perilla-valor"></span>`;
  contenedor.appendChild(el);
  conectar(el, p.id, o);
  return el;
}

function conectar(el, c, o) {
  let g = null;
  const soltar = () => { g = null; el.classList.remove("activa"); };
  el.addEventListener("pointerdown", (ev) => {
    if (g || !o.activo()) return;
    ev.preventDefault();
    const r = el.querySelector("svg").getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, t = performance.now();
    g = { id: ev.pointerId, cx, cy, x0: ev.clientX, y0: ev.clientY, uy: ev.clientY, a: Math.atan2(ev.clientY - cy, ev.clientX - cx), t, tu: t, v: 0, circulo: false, movio: false };
    o.empezar?.(c, "mano");
    el.classList.add("activa");
    try { el.setPointerCapture(ev.pointerId); } catch { /* eventos sintéticos de prueba */ }
  });
  el.addEventListener("pointermove", (ev) => {
    if (!g || ev.pointerId !== g.id || !o.activo()) return;
    const ahora = performance.now(), dt = Math.max(1, ahora - g.tu);
    const a = Math.atan2(ev.clientY - g.cy, ev.clientX - g.cx);
    if (!g.movio && Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) > 6) {
      g.movio = true;                 // en círculo si empezó en el borde y se mueve de lado (tangente al borde); si no, vertical
      const rx = g.x0 - g.cx, ry = g.y0 - g.cy, rr = Math.hypot(rx, ry), mx = ev.clientX - g.x0, my = ev.clientY - g.y0;
      g.circulo = rr > 20 && Math.abs(-ry * mx + rx * my) > 1.2 * Math.abs(rx * mx + ry * my);
    }
    if (g.movio) {
      let u;
      if (g.circulo) { let d = a - g.a; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; u = d * 45; }   // a la derecha: sube
      else u = g.uy - ev.clientY;                                                                                                // hacia arriba: sube
      o.mover(c, u);
      g.v = g.v * 0.6 + (u / dt) * 0.4;
    }
    g.a = a; g.uy = ev.clientY; g.tu = ahora;
  });
  el.addEventListener("pointerup", (ev) => {
    if (!g || ev.pointerId !== g.id) return;
    const q = g;
    soltar();
    if (!q.movio) { if (o.tocar && performance.now() - q.t < 700) o.tocar(c); return; }
    if (performance.now() - q.tu < 80 && Math.abs(q.v) > 0.05) o.soltar?.(c, q.v);
  });
  el.addEventListener("pointercancel", (ev) => { if (g && ev.pointerId === g.id) soltar(); });
  el.addEventListener("lostpointercapture", (ev) => { if (g && ev.pointerId === g.id) setTimeout(() => { if (g && g.id === ev.pointerId) soltar(); }, 0); });
  el.addEventListener("wheel", (e) => {                       // rueda del mouse: hacia arriba sube / abre
    if (!o.activo()) return;
    e.preventDefault();
    o.empezar?.(c, "rueda");
    o.mover(c, limitar(-e.deltaY * (e.deltaMode === 1 ? 8 : 0.25), -40, 40));
  }, { passive: false });
  el.addEventListener("keydown", (e) => {                     // teclado: flechas giran; Enter o espacio = tocar
    const paso = { ArrowUp: 6, ArrowRight: 6, ArrowDown: -6, ArrowLeft: -6 }[e.key];
    if (paso) { e.preventDefault(); o.empezar?.(c, "tecla"); o.mover(c, paso); }
    else if (o.tocar && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); o.tocar(c); }
  });
}

// pone la perilla en su ángulo (grados) con su valor visible y su texto para lector de pantalla
export function girarPerilla(el, grados, valor, texto) {
  el.querySelector(".giro").setAttribute("transform", `rotate(${grados.toFixed(1)} 50 50)`);
  el.querySelector(".perilla-valor").textContent = valor;
  el.setAttribute("aria-valuetext", texto);
}
