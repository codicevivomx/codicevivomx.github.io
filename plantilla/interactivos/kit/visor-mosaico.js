// Visor de una foto real en mosaico (estándar §5, «Zoom de verdad»): la foto entra completa en su marco y se acerca
// con dos dedos, la rueda, doble toque o los botones − / +, hasta el detalle de la foto original (1 px del original =
// 1 px de la pantalla); se recorre arrastrando. Solo se bajan los cuadros que se ven (kit/mosaico.js).
//
//   const v = visorMosaico(lienzo, { menos, mas, nivel, alCambiar });   // botones y texto opcionales
//   v.abrir("fotos/mosaicos/cebolla-4x")  ·  v.cerrar()  ·  v.estado() → { listo, zoom, max, dir }
import { mosaico } from "./mosaico.js";

export function visorMosaico(lienzo, { menos, mas, nivel, alCambiar } = /** @type {Record<string, any>} */ ({})) {
  const g = lienzo.getContext("2d");
  const V = { m: null, dir: "", zoom: 1, cx: 0.5, cy: 0.5, pedido: 0 };   // zoom 1 = la foto completa en el marco; (cx, cy) = centro visto (0–1)
  const dpr = () => Math.min(devicePixelRatio || 1, 2);
  const ajuste = () => V.m?.listo ? Math.min(lienzo.width / V.m.w, lienzo.height / V.m.h) : 1;   // px de pantalla por px del original con zoom 1
  const maximo = () => V.m?.listo ? Math.max(1, 1 / ajuste()) : 1;
  function medir() {
    const r = lienzo.getBoundingClientRect(), W = Math.round(r.width * dpr()), H = Math.round(r.height * dpr());
    if (W && H && (lienzo.width !== W || lienzo.height !== H)) { lienzo.width = W; lienzo.height = H; }
  }
  function limitar() {
    V.zoom = Math.min(maximo(), Math.max(1, V.zoom));
    if (!V.m?.listo) return;
    const z = ajuste() * V.zoom, mx = lienzo.width / (2 * z * V.m.w), my = lienzo.height / (2 * z * V.m.h);   // media ventana en fracción de la foto
    V.cx = mx >= 0.5 ? 0.5 : Math.min(1 - mx, Math.max(mx, V.cx));
    V.cy = my >= 0.5 ? 0.5 : Math.min(1 - my, Math.max(my, V.cy));
  }
  function pintar() {
    V.pedido = 0;
    if (V.m?.listo && lienzo.dataset.forma !== V.dir) {            // el marco toma la forma de la foto (sin pasar de 56vh de alto)
      lienzo.dataset.forma = V.dir;
      lienzo.style.aspectRatio = `${V.m.w} / ${V.m.h}`;
      lienzo.style.width = `min(100%, calc(56vh * ${(V.m.w / V.m.h).toFixed(4)}))`;
    }
    medir(); limitar();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, lienzo.width, lienzo.height);
    if (V.m?.listo) {
      const z = ajuste() * V.zoom;
      g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
      V.m.dibujar(g, { z, ox: lienzo.width / 2 - V.cx * V.m.w * z, oy: lienzo.height / 2 - V.cy * V.m.h * z, W: lienzo.width, H: lienzo.height });
    }
    const max = maximo();
    if (nivel) nivel.textContent = V.zoom > 1.05 ? `×${V.zoom.toFixed(1)}` : "Completa";
    if (menos) menos.disabled = V.zoom <= 1.001;
    if (mas) mas.disabled = V.zoom >= max - 1e-3;
    lienzo.dataset.zoom = V.zoom.toFixed(2); lienzo.dataset.listo = V.m?.listo ? "1" : "";
    alCambiar?.(V);
  }
  const repintar = () => { V.pedido ||= requestAnimationFrame(pintar); };
  // acercar alrededor de un punto del lienzo (px de CSS): lo que está bajo el dedo se queda bajo el dedo
  function acercar(f, px = lienzo.clientWidth / 2, py = lienzo.clientHeight / 2) {
    if (!V.m?.listo) return;
    const z0 = ajuste() * V.zoom, ux = V.cx + (px * dpr() - lienzo.width / 2) / (z0 * V.m.w), uy = V.cy + (py * dpr() - lienzo.height / 2) / (z0 * V.m.h);
    V.zoom = Math.min(maximo(), Math.max(1, V.zoom * f));
    const z1 = ajuste() * V.zoom;
    V.cx = ux - (px * dpr() - lienzo.width / 2) / (z1 * V.m.w); V.cy = uy - (py * dpr() - lienzo.height / 2) / (z1 * V.m.h);
    repintar();
  }
  // dedos: uno arrastra, dos pellizcan; doble toque acerca ×2 (o regresa a completa si ya está al máximo)
  const dedos = new Map();
  let pellizco = null, ultimoToque = 0;
  const local = (ev) => { const r = lienzo.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; };
  lienzo.addEventListener("pointerdown", (ev) => {
    dedos.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    try { lienzo.setPointerCapture(ev.pointerId); } catch { /* prueba */ }
    if (dedos.size === 2) { const [a, b] = [...dedos.values()]; pellizco = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1 }; }
    else if (dedos.size === 1) {
      const t = performance.now();
      if (t - ultimoToque < 320) { const [x, y] = local(ev); acercar(V.zoom >= maximo() - 1e-3 ? 1 / V.zoom : 2, x, y); ultimoToque = 0; }
      else ultimoToque = t;
    }
  });
  lienzo.addEventListener("pointermove", (ev) => {
    const d = dedos.get(ev.pointerId);
    if (!d || !V.m?.listo) return;
    const dx = ev.clientX - d.x, dy = ev.clientY - d.y;
    d.x = ev.clientX; d.y = ev.clientY;
    if (pellizco && dedos.size >= 2) {
      const [a, b] = [...dedos.values()], dist = Math.hypot(a.x - b.x, a.y - b.y) || 1, r = lienzo.getBoundingClientRect();
      acercar(dist / pellizco.d, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
      pellizco.d = dist;
      return;
    }
    const z = ajuste() * V.zoom;
    V.cx -= dx * dpr() / (z * V.m.w); V.cy -= dy * dpr() / (z * V.m.h);
    if (Math.abs(dx) + Math.abs(dy) > 3) ultimoToque = 0;
    repintar();
  });
  const fin = (ev) => { dedos.delete(ev.pointerId); if (dedos.size < 2) pellizco = null; };
  lienzo.addEventListener("pointerup", fin); lienzo.addEventListener("pointercancel", fin);
  lienzo.addEventListener("wheel", (ev) => { ev.preventDefault(); const [x, y] = local(ev); acercar(Math.exp(-ev.deltaY * 0.0015), x, y); }, { passive: false });
  menos?.addEventListener("click", () => acercar(V.zoom / 2 < 1.15 ? 1 / V.zoom : 0.5));
  mas?.addEventListener("click", () => acercar(2));
  addEventListener("resize", repintar);
  return {
    abrir(dir) {
      if (dir !== V.dir) { V.dir = dir; V.m = mosaico(dir, repintar); }
      V.zoom = 1; V.cx = V.cy = 0.5;
      repintar();
    },
    cerrar() { V.dir = ""; V.m = null; },
    acercar,
    estado: () => ({ listo: !!V.m?.listo, zoom: V.zoom, max: maximo(), dir: V.dir, w: V.m?.w || 0, h: V.m?.h || 0 }),
    aspecto: () => (V.m?.listo ? V.m.w / V.m.h : 0),
  };
}
