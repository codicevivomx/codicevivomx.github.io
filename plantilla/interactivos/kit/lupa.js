// Kit · lectura de cerca en 2D (pedido del carril C: la lupa de la pesita de 10 g la dibujó el dinamómetro a mano).
// Una regla ampliada con su marcador: se ve un tramo de la escala (`ventana` unidades) alrededor del valor, con rayas
// chicas, medias y grandes numeradas. Si se da `alMover`, se ajusta arrastrando de lado o con las flechas ← →.
// Es un <canvas> que la página coloca con CSS (clase «kit-lupa»; mide lo que mida su caja).
//
//   const lupa = crearLupa({ contenedor: $("escena"), titulo: "Lupa del brazo de adelante: cada raya es 0.1 g",
//     etiqueta: "Lupa del brazo de adelante…",        // para el lector de pantalla
//     min: 0, max: 10, ventana: 1.2, menor: 0.1, media: 0.5, mayor: 1, unidad: "g",
//     valor: () => E.jinete_10, alMover: (v, soltando) => moverPesa("jinete_10", v, soltando) });
//   lupa.mostrar(vista === "balanza"); lupa.pintar();   // pintar: cada vez que cambie el valor
//   lupa.xDe(v) → x en la ventana de esa marca (para las pruebas y para la flecha de Guíame: senal.apuntar2D)
//   dibujar(g, geo): opcional, para pintar algo más encima (geo: { x0, x1, y, alto, ppu, u, xDe })
import { contexto2d } from "./lienzo-seguro.js";

const limitar = (v, a, b) => Math.min(b, Math.max(a, v));

export function crearLupa({ contenedor, titulo = "", etiqueta = titulo, min = 0, max = 10, ventana = 1.2, menor = 0.1, media = 0.5, mayor = 1, unidad = "",
  valor, alMover = null, pasoTecla = menor, arrastre = "escala", dibujar = null,
  colores = { tinta: "#1c2333", regla: "#d9d7d0", marca: "#d9694f", titulo: "#3d4558" } }) {
  const el = document.createElement("canvas");
  el.className = "kit-lupa"; el.hidden = true;
  el.setAttribute("role", alMover ? "slider" : "img"); el.setAttribute("aria-label", etiqueta);
  if (alMover) { el.tabIndex = 0; el.setAttribute("aria-valuemin", String(min)); el.setAttribute("aria-valuemax", String(max)); el.style.touchAction = "none"; }
  contenedor?.appendChild(el);
  const dec = Math.max(0, -Math.floor(Math.log10(menor) + 1e-9));
  const redondo = (v) => +(Math.round(v / menor) * menor).toFixed(dec + 2);
  const multiplo = (k, de) => Math.abs(k * menor / de - Math.round(k * menor / de)) < 1e-6;
  let geo = null;

  function pintar() {
    if (el.hidden) return;
    const r = el.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    if (!r.width || !r.height) return;
    const W = Math.round(r.width * dpr), H = Math.round(r.height * dpr);
    if (el.width !== W || el.height !== H) { el.width = W; el.height = H; }
    const g = contexto2d(el), u = H / 74, v = valor();
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
    const y = H * 0.62, alto = H * 0.62, x0 = 6 * u, x1 = W - 6 * u;
    const c0 = max - min > ventana ? limitar(v, min + ventana / 2, max - ventana / 2) : (min + max) / 2, izq = c0 - ventana / 2, ppu = (x1 - x0) / ventana;
    const xDe = (q) => x0 + (q - izq) * ppu;
    geo = { x0: x0 / dpr, x1: x1 / dpr, y: y / dpr, alto: alto / dpr, ppu: ppu / dpr, izq };
    g.save();
    g.beginPath(); g.roundRect(x0, y - alto / 2, x1 - x0, alto, 10 * u); g.fillStyle = colores.regla; g.fill(); g.strokeStyle = colores.tinta; g.lineWidth = 1.6 * u; g.stroke(); g.clip();
    g.fillStyle = colores.tinta; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `700 ${Math.round(14 * u)}px system-ui, sans-serif`;
    for (let k = Math.ceil(Math.max(min, izq) / menor - 1e-9); k <= Math.floor(Math.min(max, izq + ventana) / menor + 1e-9); k++) {
      const x = xDe(k * menor), grande = multiplo(k, mayor), medio = multiplo(k, media);
      g.lineWidth = (grande ? 2.2 : 1.2) * u;
      g.beginPath(); g.moveTo(x, y + alto / 2); g.lineTo(x, y + alto / 2 - alto * (grande ? 0.5 : medio ? 0.38 : 0.26)); g.stroke();
      if (grande) g.fillText(String(+(k * menor).toFixed(dec)), x, y - alto * 0.2);
    }
    const x = xDe(v);
    g.fillStyle = colores.marca; g.lineWidth = 1.4 * u;
    g.beginPath(); g.moveTo(x - 7 * u, y - alto / 2); g.lineTo(x + 7 * u, y - alto / 2); g.lineTo(x, y - alto / 2 + 13 * u); g.closePath(); g.fill(); g.stroke();
    g.restore();
    if (titulo) { g.font = `700 ${Math.round(11 * u)}px system-ui, sans-serif`; g.fillStyle = colores.titulo; g.textAlign = "left"; g.textBaseline = "alphabetic"; g.fillText(titulo, x0 + 2 * u, 12 * u); }
    dibujar?.(g, { x0, x1, y, alto, ppu, u, xDe });
    if (alMover) { el.setAttribute("aria-valuenow", String(redondo(v))); el.setAttribute("aria-valuetext", `${redondo(v).toFixed(dec)}${unidad ? ` ${unidad}` : ""}`); }
  }
  const mover = (v, soltando) => { alMover(limitar(soltando ? redondo(v) : v, min, max), soltando); pintar(); };
  let arr = null;
  const abajo = (ev) => { if (arr) return; arr = { x0: ev.clientX, v0: valor(), pid: ev.pointerId }; try { el.setPointerCapture(ev.pointerId); } catch { /* punteros sintéticos */ } };
  const alMoverDedo = (ev) => { if (!arr || ev.pointerId !== arr.pid || !geo) return; const d = (ev.clientX - arr.x0) / geo.ppu; mover(arrastre === "escala" ? arr.v0 - d : arr.v0 + d, false); };
  const fin = (ev) => { if (!arr || ev.pointerId !== arr.pid) return; arr = null; mover(valor(), true); };
  const tecla = (e) => { const s = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0; if (!s) return; e.preventDefault(); mover(valor() + s * pasoTecla, true); };
  /** @type {[string, any][]} */
  const EVS = alMover ? [["pointerdown", abajo], ["pointermove", alMoverDedo], ["pointerup", fin], ["pointercancel", fin], ["keydown", tecla]] : [];
  for (const [t, f] of EVS) el.addEventListener(t, f);
  const alTamano = () => pintar();
  addEventListener("resize", alTamano);

  return {
    el, pintar,
    mostrar(si = true) { if (el.hidden === !si) return; el.hidden = !si; if (si) pintar(); },
    visible: () => !el.hidden,
    arrastrando: () => !!arr,
    geo: () => geo,
    // dónde cae un valor de la escala, en pixeles de la ventana (el centro de la regla en vertical)
    xDe(v) { if (!geo) return null; const r = el.getBoundingClientRect(); return { x: r.left + geo.x0 + (v - geo.izq) * geo.ppu, y: r.top + geo.y }; },
    quitar() { for (const [t, f] of EVS) el.removeEventListener(t, f); removeEventListener("resize", alTamano); el.remove(); },
  };
}
