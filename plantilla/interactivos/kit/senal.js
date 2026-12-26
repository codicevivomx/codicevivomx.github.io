// Kit v3 · la flecha de Guíame sobre la pieza (docs/estandar-instrumentos.md §3): además del contorno, una flecha que
// brinca encima de la pieza del paso, para que se vea DÓNDE está aunque sea chica. Si la pieza queda fuera de la
// pantalla, la flecha se pega a la orilla y apunta hacia ella.
//
// crearSenal({ contenedor, camara, lienzo }) → { apuntar(objetos | null), apuntar2D(que | null, { hacia }), colocar(), el }
//   objetos: Object3D[] de la pieza (p. ej. las mallas de su contorno) · colocar(): después de cada render
//   apuntar(objetos, { lado: "izquierda" }): la flecha entra de lado, para no tapar lo que se lee (lo pidió G: el disco del dinamómetro). Si a la izquierda no cabe, va arriba.
//
// En 2D (pedido del carril C: la lectura de cerca, la carta de colores, la lupa): apuntar2D(que, { hacia })
//   que: un elemento de la página, o una función que da { x, y } en pixeles de la ventana (o un elemento, o null)
//   hacia: igual; si se da, la flecha VIAJA de `que` a `hacia` una y otra vez: «arrastra esto hasta allá»
//   La flecha se coloca sola en cada cuadro mientras apunta a algo 2D (ahí no hay render que llame a colocar()).
//   Sin 3D basta crearSenal({ contenedor }): la flecha no se sale de la caja del contenedor.
// el.__caja: lo que ocupa en la ventana la pieza señalada (3D). kit/paneles.js la usa para no poner un aviso encima; al cambiar de pieza sale «kit-senal».
import * as THREE from "three";

export function crearSenal({ contenedor, camara, lienzo }) {
  const el = /** @type {HTMLDivElement & { __caja?: { left: number, right: number, top: number, bottom: number } | null }} */ (document.createElement("div"));
  el.className = "kit-senal"; el.hidden = true; el.setAttribute("aria-hidden", "true");
  el.innerHTML = '<svg viewBox="0 0 40 48"><path d="M20 4v30M8 24l12 14 12-14"/></svg>';
  contenedor.appendChild(el);
  const v = new THREE.Vector3(), esquinas = [], reserva = [];   // reserva: vectores que se reusan cada cuadro
  let objetos = null, dos = null, cuadro = 0, primero = null, nueva = false, deLado = false;

  function apuntar(lista, { lado = "arriba" } = {}) { deLado = lado === "izquierda"; dos = null; cancelAnimationFrame(cuadro); delete el.dataset.viaja; objetos = lista && lista.length ? lista : null; if ((objetos?.[0] ?? null) !== primero) { primero = objetos?.[0] ?? null; nueva = true; } if (!objetos) { el.hidden = true; el.__caja = null; } }
  // un punto de la ventana: el centro de arriba de un elemento, o lo que dé la función
  function punto(q) {
    const v = typeof q === "function" ? q() : q;
    if (!v) return null;
    if (v.getBoundingClientRect) { if (v.hidden || v.closest?.("[hidden]")) return null; const r = v.getBoundingClientRect(); return r.width || r.height ? { x: r.left + r.width / 2, y: r.top } : null; }
    return Number.isFinite(v.x) && Number.isFinite(v.y) ? v : null;
  }
  function apuntar2D(que, { hacia = null, ciclo = 1700 } = {}) {
    objetos = null; primero = null; el.__caja = null; cancelAnimationFrame(cuadro);
    dos = que ? { que, hacia, ciclo, t0: performance.now() } : null;
    if (!dos) { el.hidden = true; delete el.dataset.viaja; return; }
    el.dataset.viaja = hacia ? "1" : "0";
    const paso = () => { if (!dos) return; colocar2D(); cuadro = requestAnimationFrame(paso); };
    paso();
  }
  function colocar2D(ahora = performance.now()) {
    const a = punto(dos.que), b = dos.hacia ? punto(dos.hacia) : null;
    if (!a) { el.hidden = true; return; }
    let x = a.x, y = a.y - 6;
    if (b) {                                             // viaja: espera, va, espera y regresa de golpe
      const k = ((ahora - dos.t0) % dos.ciclo) / dos.ciclo, s = Math.min(1, Math.max(0, (k - 0.15) / 0.6)), e = s * s * (3 - 2 * s);
      x = a.x + (b.x - a.x) * e; y = a.y - 6 + (b.y - a.y) * e;
    }
    const c = (el.parentElement || contenedor).getBoundingClientRect(), m = 22;
    x = Math.min(c.right - m, Math.max(c.left + m, x)); y = Math.min(c.bottom - 4, Math.max(c.top + 50, y));
    el.hidden = false;
    el.style.left = `${x - c.left}px`; el.style.top = `${y - c.top}px`;
    el.style.setProperty("--giro", "0deg");
  }
  function colocar() {
    if (dos) { colocar2D(); return; }
    if (!objetos || !camara || !lienzo) { el.hidden = true; return; }
    // esquinas de la caja PROPIA de cada malla (gira con la pieza): la caja alineada al mundo de un tubo inclinado, vista
    // desde arriba, sube mucho más que el tubo y la flecha quedaba sobre otra pieza (10 dic, tubos del estereoscópico)
    esquinas.length = 0;
    for (const o of objetos) o.traverse((m) => {     // el contorno mismo (su «madre» puede ser una pieza mayor: el interruptor cuelga de la base)
      const g = m.geometry; if (!g?.attributes?.position) return;
      if (!g.boundingBox) g.computeBoundingBox();
      const bb = g.boundingBox; if (bb.isEmpty()) return;
      m.updateWorldMatrix(true, false);
      for (let i = 0; i < 8; i++) { const q = reserva[esquinas.length] ||= new THREE.Vector3(); esquinas.push(q.set(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z).applyMatrix4(m.matrixWorld)); }
    });
    if (!esquinas.length) { el.hidden = true; return; }
    const r = lienzo.getBoundingClientRect(), b = (el.parentElement || contenedor).getBoundingClientRect();
    if (!r.width || !r.height) { el.hidden = true; return; }
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, detras = 0;
    for (const e of esquinas) {
      v.copy(e).project(camara);
      if (v.z > 1) { detras++; continue; }
      const x = (v.x + 1) / 2 * r.width, y = (1 - v.y) / 2 * r.height;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    if (detras === esquinas.length) { el.hidden = true; el.__caja = null; return; }
    el.__caja = { left: r.left + Math.max(0, x0), right: r.left + Math.min(r.width, x1), top: r.top + Math.max(0, y0), bottom: r.top + Math.min(r.height, y1) };
    // la punta sobre la orilla de arriba, pero nunca a más de 24 px del centro: en una pieza inclinada (un anillo, un tubo)
    // la esquina más alta de su caja queda muy arriba de la pieza y la flecha parecía señalar otra cosa (10 dic)
    let x = (x0 + x1) / 2, y = Math.max(y0 - 10, (y0 + y1) / 2 - 24), giro = 0;
    const m = 30;
    if (deLado && x0 - 24 - 48 >= 0) { x = x0 - 24; y = (y0 + y1) / 2; giro = -90; }       // mide 48 px de largo
    if (x < m || x > r.width - m || y < m + 26 || y > r.height - m) {     // fuera (o al ras): a la orilla, apuntando hacia la pieza
      const cx = r.width / 2, cy = r.height / 2, px = Math.min(r.width - m, Math.max(m, x)), py = Math.min(r.height - m, Math.max(m + 26, y));
      if (px !== x || py !== y + 0) giro = Math.atan2(y - cy, x - cx) * 180 / Math.PI - 90;
      x = px; y = py;
    }
    el.hidden = false;
    el.style.left = `${r.left - b.left + x}px`;
    el.style.top = `${r.top - b.top + y}px`;
    el.style.setProperty("--giro", `${giro}deg`);
    if (nueva) { nueva = false; el.dispatchEvent(new CustomEvent("kit-senal", { bubbles: true })); }
  }
  return { apuntar, apuntar2D, colocar, el, en2D: () => !!dos };
}
